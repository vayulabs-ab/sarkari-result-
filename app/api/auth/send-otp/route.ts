import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { generateOtpCode, sendOtp, OTP_TTL_MINUTES, type ContactType } from "@/lib/auth/otp";

const VALID_CONTACT_TYPES: ContactType[] = ["whatsapp", "sms", "telegram"];

export async function POST(request: NextRequest) {
  let body: { contact_type?: string; contact_value?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { contact_type, contact_value } = body;

  if (!contact_type || !VALID_CONTACT_TYPES.includes(contact_type as ContactType)) {
    return NextResponse.json({ error: "Invalid contact_type" }, { status: 400 });
  }
  if (!contact_value || typeof contact_value !== "string" || contact_value.trim().length < 3) {
    return NextResponse.json({ error: "Invalid contact_value" }, { status: 400 });
  }

  const code = generateOtpCode();
  const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000).toISOString();

  const { error: insertError } = await supabaseAdmin.from("otp_codes").insert({
    contact_type,
    contact_value: contact_value.trim(),
    code,
    expires_at: expiresAt,
  });

  if (insertError) {
    return NextResponse.json({ error: "Could not create OTP" }, { status: 500 });
  }

  try {
    await sendOtp(contact_type as ContactType, contact_value.trim(), code);
  } catch {
    return NextResponse.json({ error: "Could not send OTP" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
