import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase/client";
import { localizedPath } from "@/lib/i18n/config";
import { examTabPath } from "@/lib/tabs";
import type { UpdateTabLink, CycleLinkKind } from "@/lib/supabase/types";

interface SupabaseWebhookPayload {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  schema: string;
  record: Record<string, unknown> | null;
  old_record: Record<string, unknown> | null;
}

function revalidateBoth(path: string) {
  revalidatePath(localizedPath("en", path));
  revalidatePath(localizedPath("hi", path));
}

function revalidateExamCycle(cycleId: string, tabLink?: UpdateTabLink) {
  revalidateBoth(examTabPath(cycleId, "overview"));
  if (tabLink && tabLink !== "overview") {
    revalidateBoth(examTabPath(cycleId, tabLink));
  }
}

const linkKindToTab: Partial<Record<CycleLinkKind, UpdateTabLink>> = {
  apply: "apply",
  admit_card: "admit_card",
  result: "result",
  answer_key: "result",
};

async function handleChange(payload: SupabaseWebhookPayload) {
  const row = payload.record ?? payload.old_record;
  if (!row) return;

  switch (payload.table) {
    case "exam_cycles": {
      const id = row.id as string | undefined;
      if (id) revalidateExamCycle(id);
      revalidateBoth("/");
      revalidateBoth("/search");
      revalidateBoth("/calendar");
      break;
    }
    case "updates": {
      const cycleId = row.cycle_id as string | undefined;
      const tabLink = row.tab_link as UpdateTabLink | undefined;
      if (cycleId) revalidateExamCycle(cycleId, tabLink);
      revalidateBoth("/");
      break;
    }
    case "key_dates": {
      const cycleId = row.cycle_id as string | undefined;
      if (cycleId) revalidateExamCycle(cycleId);
      revalidateBoth("/calendar");
      break;
    }
    case "stages": {
      const cycleId = row.cycle_id as string | undefined;
      if (cycleId) revalidateExamCycle(cycleId);
      break;
    }
    case "cutoffs": {
      const cycleId = row.cycle_id as string | undefined;
      if (cycleId) revalidateBoth(examTabPath(cycleId, "cutoff"));
      break;
    }
    case "cycle_links": {
      const cycleId = row.cycle_id as string | undefined;
      const kind = row.kind as CycleLinkKind | undefined;
      const tab = kind ? linkKindToTab[kind] : undefined;
      if (cycleId) revalidateExamCycle(cycleId, tab);
      break;
    }
    case "bodies": {
      const slug = row.slug as string | undefined;
      if (slug) revalidateBoth(`/body/${slug}`);
      revalidateBoth("/bodies");
      revalidateBoth("/");
      break;
    }
    case "exams": {
      const slug = row.slug as string | undefined;
      if (slug) {
        const { data: cycles } = await supabase.from("exam_cycles").select("id").eq("exam_slug", slug);
        for (const cycle of cycles ?? []) {
          const cycleId = cycle.id as string;
          revalidateBoth(examTabPath(cycleId, "syllabus"));
          revalidateBoth(examTabPath(cycleId, "pattern"));
          revalidateExamCycle(cycleId);
        }
      }
      break;
    }
    default:
      break;
  }
}

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-revalidate-secret");
  if (!secret || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: SupabaseWebhookPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    await handleChange(payload);
  } catch (err) {
    return NextResponse.json({ error: "Revalidation failed", detail: String(err) }, { status: 500 });
  }

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
