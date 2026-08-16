# MeraSafar

A Vayulabs company. Government exam information platform for India — Next.js 14
(App Router, TypeScript, Tailwind), Supabase, deployed on Vercel.

This project was built from [merasafar_build_instructions.md](merasafar_build_instructions.md)
against the schema in [merasafar_supabase_schema.sql](merasafar_supabase_schema.sql), then
redesigned per `merasafar_redesign_instructions.md` on top of
`merasafar_migration_v2.sql`. Keep all of these — they're the spec, not
scaffolding, and nothing here should contradict them.

**Run the migration before deploying this version**: `merasafar_migration_v2.sql`
(Supabase Dashboard → SQL Editor) adds `updates.short_label` and tightens
`contact_type` to `('whatsapp','telegram')` on `app_users`/`otp_codes`. The
code in this repo assumes that migration has been applied — the short-label
feed cards and WhatsApp/Telegram-only sign-in depend on it.

## 1. Local setup

```bash
npm install
cp .env.local.example .env.local
# fill in .env.local — see section 2 below
npm run dev
```

Open http://localhost:3000. The site renders correctly with **empty Supabase
credentials** (every query fails soft to an empty state — "No data available
yet") so you can confirm layout/routing before wiring a real database.

## 2. Environment variables

See `.env.local.example` for the full list. Required to see real content:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from your
  Supabase project settings.
- `SUPABASE_SERVICE_ROLE_KEY` — **server-only**, powers `/api/*` routes that
  write to `app_users` / `otp_codes` / `follows` / `notification_log`. Never
  expose this to the browser.
- `REVALIDATE_SECRET` — any random string; also set as a header value in the
  Supabase Database Webhook config (section 5 below).
- `SESSION_JWT_SECRET` — any random 32+ byte string, signs the follow/login
  session cookie.
- `WHATSAPP_API_KEY` / `TELEGRAM_BOT_TOKEN` — OTP delivery (WhatsApp + Telegram only; SMS was dropped in the redesign pass).
  Leave unset in development: `lib/auth/otp.ts` logs the code to the server
  console instead of sending it, so the full sign-in flow is testable without
  live credentials.
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID` — optional. Without it, `AdSlot` renders an
  empty reserved-height placeholder instead of loading AdSense.

## 3. Database setup

1. Supabase Dashboard → SQL Editor → paste and run
   [merasafar_supabase_schema.sql](merasafar_supabase_schema.sql) (idempotent,
   safe to re-run). Confirm the 5 example rows landed (`states`, `categories`,
   `bodies`, `exams`, `exam_cycles`).
2. Enable `pg_cron` (Dashboard → Database → Extensions) and schedule the
   popularity refresh:
   ```sql
   select cron.schedule('refresh-popularity', '0 * * * *',
                         'select public.refresh_popularity()');
   ```
   If `pg_cron` isn't available on your plan, have an n8n scheduled workflow
   call `refresh_popularity()` via RPC hourly instead.

## 4. Translation Edge Function

`supabase/functions/translate-on-write/index.ts` fills `_hi` columns
automatically. Deploy it and wire a webhook:

```bash
supabase functions deploy translate-on-write
supabase secrets set GOOGLE_TRANSLATE_API_KEY=your-key
```

Then in Supabase Dashboard → Database → Webhooks, add an INSERT/UPDATE
webhook on each of `exams`, `exam_cycles`, `bodies`, `categories`, `states`,
`stages`, `key_dates`, `cycle_links`, `updates`, pointing at the deployed
function's URL. Without `GOOGLE_TRANSLATE_API_KEY` set, the function is a
no-op and the frontend simply falls back to the English value — nothing
breaks, translations just don't happen yet.

## 5. On-demand revalidation webhook (core freshness mechanism)

This is what makes a Supabase edit show up on the live site in seconds
without a full rebuild — see section 4 of the build instructions.

1. Deploy to Vercel first (revalidation needs a real deployed URL).
2. Supabase Dashboard → Database → Webhooks → add one for INSERT/UPDATE on
   each of: `exam_cycles`, `updates`, `key_dates`, `stages`, `cutoffs`,
   `cycle_links`, `bodies`, `exams`.
3. Each webhook POSTs to `https://<your-domain>/api/revalidate` with header
   `x-revalidate-secret: <REVALIDATE_SECRET>` (must match the Vercel env var).
4. Test: edit a row in the Supabase table editor, then check the
   corresponding page — it should update within a few seconds, no redeploy.

## 6. Deployment

**Must be Vercel** — the freshness strategy depends on Vercel's on-demand
ISR (`revalidatePath`). Static export / GitHub Pages will not work.

```bash
vercel deploy
```

Set all env vars from section 2 in the Vercel project settings, then point
the Supabase webhooks (section 5) at the deployed domain.

## 7. Project structure

```
app/[locale]/          Every user-facing page. English has no visible /en
                        prefix (handled by middleware.ts rewriting to the
                        [locale] segment); Hindi is /hi/...
app/api/                revalidate, auth (send-otp/verify-otp), follow
app/sitemap.xml/        Hand-written sitemap index + 4 sub-sitemaps
                        (static/bodies/categories/exams) as Route Handlers —
                        see the note in middleware.ts on why these aren't
                        Next's generateSitemaps() metadata convention.
lib/site-config.ts       Brand name/domain/email — the ONLY place these are
                        hardcoded. Every component imports from here.
lib/supabase/            client.ts (anon, public reads) / admin.ts
                        (service-role, /api/* only, never import client-side)
lib/data/queries.ts       All Supabase read queries, one place per page's
                        data requirements (build instructions section 10)
lib/auth/                 OTP generation/delivery + JWT session cookie
lib/i18n/                 locale path helpers, hreflang builder, UI string
                        dictionary (en/hi), _hi-fallback helper
components/               Shared components from section 7 of the build
                        instructions — reused across pages, not duplicated
supabase/functions/       translate-on-write Edge Function (section 4 above)
```

## 8. Redesign pass (v2) — what changed

On top of the original build, per `merasafar_redesign_instructions.md`:

- **Design system**: Plus Jakarta Sans (headings) + Inter (body) via
  `next/font/google`, new color tokens (`primary`, `accent`, `accent-alt`,
  `bg`, `ink`/`ink-muted`) in `tailwind.config.ts` — every component was
  migrated onto these, no more one-off colors per component.
- **`ExamBadge`** (`components/ExamBadge.tsx`) — logo/initials avatar used
  everywhere an exam or body is referenced (feeds, cards, search, dashboard
  header).
- **Homepage**: `ClosingSoonStrip` countdown carousel, and the updates feed
  now shows short labels (`updates.short_label`, falling back to a
  kind-based generic label) instead of full update text — see
  `lib/utils.ts#resolveShortLabel`.
- **Exam dashboard** (`app/[locale]/exam/[cycleId]/page.tsx`): quick-stat
  tiles, an accent-colored countdown/CTA block, a responsive timeline
  stepper, a key-dates card grid, a vacancy trend chart and cutoff
  comparison chart (both `recharts`, both need data in `vacancy_history` /
  `cutoffs` to render), an FAQ accordion, and a "Similar Exams" module.
  `stages`/`key_dates` now query `order by date asc nulls last, sort_order
  asc`.
- **SEO**: `FAQPage` + `Event` + `BreadcrumbList` JSON-LD added alongside
  the existing `JobPosting`; `Organization`/`WebSite` (with a working
  `SearchAction` — `/search` now accepts a free-text `q` param) added
  site-wide in the true root layout (`app/layout.tsx`). About-blurb copy
  was rewritten for natural sarkari-result/exam-update phrasing.
- **Notification channels**: SMS dropped everywhere (API validation,
  `AuthModal`, `sendOtp()`, env docs, legal copy) — WhatsApp/Telegram only,
  matching the tightened `contact_type` constraint from
  `merasafar_migration_v2.sql`.

**Not something code can fix**: body/category/state `description` copy is
still whatever's in the database — the redesign instructions are explicit
that if a body's `description` is empty, that's a content-writing task for
Abhi, not something to invent facts for here.

## 9. What's deliberately not built yet

Per the build instructions, these need real credentials/decisions from Abhi
before they can go further than the abstractions already in place:

- **OTP providers** (`lib/auth/otp.ts`) — WhatsApp/Telegram send
  functions are wired to their real APIs but gated behind env vars; without
  keys they log to the console so the flow is still testable end-to-end.
- **Translation provider** (`supabase/functions/translate-on-write`) —
  defaults to Google Cloud Translation, abstracted behind one function.
- **Notification sending** — intentionally not built here; per section 9 of
  the build instructions this is an n8n workflow reading `follows` /
  `updates` / `notification_log`, not website code.
