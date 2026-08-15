// Supabase Edge Function: translate-on-write
//
// Deploy: supabase functions deploy translate-on-write
// Trigger: a Supabase Database Webhook on INSERT/UPDATE of exams, exam_cycles,
// bodies, categories, states, stages, key_dates, cycle_links, updates —
// pointing at this function's URL. See section 6 of merasafar_build_instructions.md.
//
// This function reads the row that changed, finds English fields whose
// matching `_hi` column is still NULL, translates them, and writes the
// result back with the service-role key (bypasses RLS, same as n8n).
//
// The translation provider is abstracted behind `translateText()` so it can
// be swapped later (starts with Google Cloud Translation API) without
// touching the rest of this file.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const GOOGLE_TRANSLATE_API_KEY = Deno.env.get("GOOGLE_TRANSLATE_API_KEY");

const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

// Plain string fields with a `_hi` sibling column, per table.
const SIMPLE_FIELDS: Record<string, string[]> = {
  exams: ["name", "description"],
  exam_cycles: ["title", "summary", "posts"],
  bodies: ["name", "description"],
  categories: ["name"],
  states: ["name"],
  stages: ["name"],
  key_dates: ["label"],
  cycle_links: ["label"],
  updates: ["text"],
};

// JSON columns on `exams` whose nested string values have a `_hi` sibling key.
const JSON_FIELDS = ["syllabus", "pattern", "fees", "faqs"] as const;

interface WebhookPayload {
  type: "INSERT" | "UPDATE";
  table: string;
  schema: string;
  record: Record<string, unknown>;
  old_record: Record<string, unknown> | null;
}

async function translateText(text: string, targetLang: "hi"): Promise<string> {
  if (!text.trim()) return text;

  if (!GOOGLE_TRANSLATE_API_KEY) {
    // No provider configured — leave untranslated so the frontend falls
    // back to English (per section 6, never block rendering on this).
    return text;
  }

  const res = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_TRANSLATE_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text, target: targetLang, source: "en", format: "text" }),
  });

  if (!res.ok) return text;
  const data = await res.json();
  return data?.data?.translations?.[0]?.translatedText ?? text;
}

async function translateJsonValue(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    return Promise.all(value.map(translateJsonValue));
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const out: Record<string, unknown> = { ...obj };
    for (const key of Object.keys(obj)) {
      if (key.endsWith("_hi")) continue;
      const hiKey = `${key}_hi`;
      if (!(hiKey in obj)) continue;
      const currentHi = obj[hiKey];
      if (currentHi) continue; // already translated

      const englishValue = obj[key];
      if (typeof englishValue === "string") {
        out[hiKey] = await translateText(englishValue, "hi");
      } else if (Array.isArray(englishValue)) {
        out[hiKey] = await Promise.all(
          englishValue.map((v) => (typeof v === "string" ? translateText(v, "hi") : v))
        );
      } else if (englishValue && typeof englishValue === "object") {
        out[key] = await translateJsonValue(englishValue);
      }
    }
    return out;
  }
  return value;
}

async function handleRow(table: string, record: Record<string, unknown>) {
  const updates: Record<string, unknown> = {};

  for (const field of SIMPLE_FIELDS[table] ?? []) {
    const hiField = `${field}_hi`;
    const englishValue = record[field];
    const hiValue = record[hiField];
    if (typeof englishValue === "string" && englishValue && !hiValue) {
      updates[hiField] = await translateText(englishValue, "hi");
    }
  }

  if (table === "exams") {
    for (const field of JSON_FIELDS) {
      const value = record[field];
      if (value) {
        updates[field] = await translateJsonValue(value);
      }
    }
  }

  if (Object.keys(updates).length === 0) return;

  const primaryKey = "slug" in record ? "slug" : "id" in record ? "id" : "cycle_id" in record ? "id" : null;
  const idColumn = table === "exam_cycles" ? "id" : "slug" in record ? "slug" : "id";
  const idValue = record[idColumn];
  if (idValue == null) return;

  await supabaseAdmin.from(table).update(updates).eq(idColumn as string, idValue);
}

Deno.serve(async (req) => {
  try {
    const payload = (await req.json()) as WebhookPayload;
    if (!SIMPLE_FIELDS[payload.table] && payload.table !== "exams") {
      return new Response(JSON.stringify({ skipped: true }), { status: 200 });
    }
    await handleRow(payload.table, payload.record);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
