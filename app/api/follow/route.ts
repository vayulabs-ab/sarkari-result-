import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSessionFromCookies } from "@/lib/auth/getSession";

export async function GET(request: NextRequest) {
  const cycleId = request.nextUrl.searchParams.get("cycle_id");
  if (!cycleId) return NextResponse.json({ error: "cycle_id is required" }, { status: 400 });

  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ following: false });

  const { data } = await supabaseAdmin
    .from("follows")
    .select("id")
    .eq("user_id", session.userId)
    .eq("cycle_id", cycleId)
    .maybeSingle();

  return NextResponse.json({ following: Boolean(data) });
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  let body: { cycle_id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const cycleId = body.cycle_id;
  if (!cycleId) return NextResponse.json({ error: "cycle_id is required" }, { status: 400 });

  const { data: existing } = await supabaseAdmin
    .from("follows")
    .select("id")
    .eq("user_id", session.userId)
    .eq("cycle_id", cycleId)
    .maybeSingle();

  if (existing) {
    await supabaseAdmin.from("follows").delete().eq("id", existing.id);
    return NextResponse.json({ following: false });
  }

  const { error } = await supabaseAdmin.from("follows").insert({ user_id: session.userId, cycle_id: cycleId });
  if (error) return NextResponse.json({ error: "Could not follow" }, { status: 500 });

  return NextResponse.json({ following: true });
}
