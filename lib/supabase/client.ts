import { createClient } from "@supabase/supabase-js";

// Falls back to a syntactically valid placeholder so createClient() never
// throws at build/import time when env vars aren't set yet (e.g. a fresh
// `cp .env.local.example .env.local`). Queries against the placeholder
// simply fail and are handled by the try/catch-free error checks already
// in lib/data/queries.ts, so the site still renders empty states.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

/**
 * Anon-key client. Safe to use in Server Components, Route Handlers, and
 * the browser. RLS restricts it to public reads plus inserts into
 * `page_views`. Never use this client to touch app_users / otp_codes /
 * follows / notification_log — use `lib/supabase/admin.ts` for those.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});
