# MeraSafar

A Vayulabs company. Government exam information platform for India — Next.js 14
(App Router, TypeScript, Tailwind), Supabase, deployed on Vercel.

This project was built from [merasafar_build_instructions.md](merasafar_build_instructions.md)
against the schema in [merasafar_supabase_schema.sql](merasafar_supabase_schema.sql). Keep
both files — they're the spec, not scaffolding, and nothing here should contradict them.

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
- `WHATSAPP_API_KEY` / `TELEGRAM_BOT_TOKEN` / `SMS_API_KEY` — OTP delivery.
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

## 8. What's deliberately not built yet

Per the build instructions, these need real credentials/decisions from Abhi
before they can go further than the abstractions already in place:

- **OTP providers** (`lib/auth/otp.ts`) — WhatsApp/Telegram/SMS send
  functions are wired to their real APIs but gated behind env vars; without
  keys they log to the console so the flow is still testable end-to-end.
- **Translation provider** (`supabase/functions/translate-on-write`) —
  defaults to Google Cloud Translation, abstracted behind one function.
- **Notification sending** — intentionally not built here; per section 9 of
  the build instructions this is an n8n workflow reading `follows` /
  `updates` / `notification_log`, not website code.
