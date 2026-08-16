-- ============================================================================
-- MeraSafar — Migration v2 (redesign pass)
-- Run in Supabase Dashboard -> SQL Editor -> New query -> paste -> Run
-- Safe to re-run (idempotent). No destructive changes, no data loss.
-- ============================================================================


-- ============================================================================
-- 1. UPDATES — add an optional short label for the redesigned feed cards.
--    Nullable, so nothing breaks if your automations don't set it yet.
--    Frontend falls back to a generic label generated from `kind` when this
--    is null (see redesign instructions section 4).
-- ============================================================================

alter table public.updates
  add column if not exists short_label text;

comment on column public.updates.short_label is
  'Short 2-5 word label for the updates feed card (e.g. "Extended to 19 Aug"). '
  'Falls back to a kind-based generic label on the frontend when null.';


-- ============================================================================
-- 2. NOTIFICATION CHANNELS — drop SMS, WhatsApp + Telegram only.
--    Postgres has no "alter check constraint" — drop and recreate.
--    Constraint names below match what Postgres auto-generates for the
--    original `check (... in (...))` inline definitions in the base schema.
--    If either name doesn't match on your instance, the DO block below finds
--    and drops the correct constraint by inspecting its definition instead.
-- ============================================================================

do $$
declare
  con record;
begin
  -- app_users.contact_type
  for con in
    select conname from pg_constraint
    where conrelid = 'public.app_users'::regclass
      and pg_get_constraintdef(oid) ilike '%contact_type%'
      and contype = 'c'
  loop
    execute format('alter table public.app_users drop constraint %I', con.conname);
  end loop;

  -- otp_codes.contact_type
  for con in
    select conname from pg_constraint
    where conrelid = 'public.otp_codes'::regclass
      and pg_get_constraintdef(oid) ilike '%contact_type%'
      and contype = 'c'
  loop
    execute format('alter table public.otp_codes drop constraint %I', con.conname);
  end loop;
end $$;

alter table public.app_users
  add constraint app_users_contact_type_check
  check (contact_type in ('whatsapp','telegram'));

alter table public.otp_codes
  add constraint otp_codes_contact_type_check
  check (contact_type in ('whatsapp','telegram'));

-- NOTE: if any existing rows have contact_type = 'sms', the constraint adds
-- above will fail with a validation error. Check first if you suspect this:
--   select * from public.app_users where contact_type = 'sms';
--   select * from public.otp_codes where contact_type = 'sms';
-- Given the account system hasn't been live-launched yet per the build
-- instructions, this should return zero rows. If it doesn't, decide with
-- Abhi whether to delete or migrate those rows before re-running section 2.


-- ============================================================================
-- Done. No changes to RLS policies, indexes, or any other table — everything
-- else in the original schema is untouched.
-- ============================================================================
