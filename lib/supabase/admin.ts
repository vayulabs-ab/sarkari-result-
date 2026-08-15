import "server-only";
import { createClient } from "@supabase/supabase-js";

// See the matching comment in lib/supabase/client.ts — same reasoning for
// falling back to a placeholder URL instead of throwing at import time.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-service-role-key";

/**
 * Service-role client. Bypasses RLS — server-only, and only for
 * `/app/api/*` routes that write to app_users / otp_codes / follows /
 * notification_log. Never import this from a Client Component or any
 * module that could end up in a browser bundle (the `server-only` import
 * above makes that a build-time error if it happens by accident).
 */
export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});
