import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { signSession, sessionCookieOptions } from "@/lib/auth/session";
import type { ContactType } from "@/lib/auth/otp";

const VALID_CONTACT_TYPES: ContactType[] = ["whatsapp", "sms", "telegram"];

export async function POST(request: NextRequest) {
  let body: { contact_type?: string; contact_value?: string; code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { contact_type, contact_value, code } = body;

  if (!contact_type || !VALID_CONTACT_TYPES.includes(contact_type as ContactType)) {
    return NextResponse.json({ error: "Invalid contact_type" }, { status: 400 });
  }
  if (!contact_value || !code) {
    return NextResponse.json({ error: "contact_value and code are required" }, { status: 400 });
  }

  const { data: otpRow, error: otpError } = await supabaseAdmin
    .from("otp_codes")
    .select("*")
    .eq("contact_type", contact_type)
    .eq("contact_value", contact_value.trim())
    .eq("code", code)
    .eq("consumed", false)
    .gt("expires_at", new Date().toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (otpError || !otpRow) {
    return NextResponse.json({ error: "Invalid or expired code" }, { status: 401 });
  }

  await supabaseAdmin.from("otp_codes").update({ consumed: true }).eq("id", otpRow.id);

  const { data: userRow, error: userError } = await supabaseAdmin
    .from("app_users")
    .upsert(
      { contact_type, contact_value: contact_value.trim(), verified: true },
      { onConflict: "contact_type,contact_value" }
    )
    .select("*")
    .single();

  if (userError || !userRow) {
    return NextResponse.json({ error: "Could not create/verify user" }, { status: 500 });
  }

  const token = await signSession({
    userId: userRow.id,
    contactType: contact_type as ContactType,
    contactValue: contact_value.trim(),
  });

  const response = NextResponse.json({ ok: true, userId: userRow.id });
  response.cookies.set(sessionCookieOptions.name, token, {
    httpOnly: sessionCookieOptions.httpOnly,
    secure: sessionCookieOptions.secure,
    sameSite: sessionCookieOptions.sameSite,
    path: sessionCookieOptions.path,
    maxAge: sessionCookieOptions.maxAge,
  });
  return response;
}
