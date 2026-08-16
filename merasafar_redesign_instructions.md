# MeraSafar — Redesign Instructions for Claude Code

This is an **incremental change to a live site**, not a rebuild. Do not restructure
routes, components, or the database beyond what's specified here. Reference the
existing route/component structure from `merasafar_build_instructions.md` (sections
5 and 7) — extend it, don't replace it.

Run `merasafar_migration_v2.sql` against Supabase **before** starting on items 4 and 6
below (they depend on the new `short_label` column and tightened `contact_type`
constraint).

---

## 1. Design system — apply site-wide first

This is the foundation everything else sits on. Set it up once in
`app/globals.css` / `tailwind.config.ts`, then use it everywhere — don't
hand-pick colors per component.

**Fonts** (add via `next/font/google`):
- Headings: `Sora` or `Plus Jakarta Sans` — bold weights (600/700), rounded-geometric feel
- Body/data: `Inter` — stays readable in dense tables (key dates, cutoffs)

**Color tokens** (Tailwind config `theme.extend.colors`):
```
primary:    #4F46E5  (electric indigo — nav, headings, primary buttons)
primary-dark: #3730A3
accent:     #F59E0B  (amber — reserved ONLY for countdowns, "apply now" CTAs,
                        urgency states. Do not use accent color for anything else,
                        or urgency signals lose meaning)
accent-alt: #84CC16  (lime — "verified" / success states only)
bg:         #FAFAF9  (warm off-white, not pure white)
ink:        #1C1917  (body text)
ink-muted:  #78716C
```
Per-exam category colors: continue using the existing `bodies.color` column for
badge/pill backgrounds — do not hardcode a separate color map in the frontend.

**Component styling rules:**
- Cards: `rounded-2xl`, soft shadow (`shadow-sm` resting, `shadow-md` on hover),
  generous internal padding (`p-5`/`p-6`) — no boxed/bordered government-form look.
- Badges/pills: `rounded-full`, small bold text, colored background at ~15%
  opacity of the body's brand color with full-opacity text in that color.
- Buttons: primary CTA uses `accent` color, filled, `rounded-xl`, medium shadow.
  Secondary actions use `primary` outline style.
- Motion: subtle only — 150-200ms ease-out transitions on hover/tap, a slow
  pulse on "live"/"active" status dots, a fill animation on progress bars when
  they enter viewport. No bouncing, no confetti, no auto-playing carousels
  that can't be paused — this is a studying tool, not a game.
- Trust/status chips used consistently everywhere an update or exam status
  shows: `✅ Verified` (accent-alt), `⏳ Unverified` (muted grey), `🔥 Trending`,
  `🆕 New` (< 24h), `⏰ Closing Soon` (accent, when `application_end` within 7 days).

---

## 2. Exam recognition — badges

Build a shared `ExamBadge` component (used in updates feed, search results,
popular grid, category pages — anywhere an exam is referenced in a list):
- Circular/rounded-square avatar using `bodies.logo_url` (fallback: colored
  circle with `bodies.short_name` initials if no logo)
- Colored ring/background using `bodies.color`
- Bold exam short name next to it
- No new database columns needed — this only uses `bodies.logo_url`,
  `bodies.color`, `bodies.short_name`, `exams.name` which already exist.

---

## 3. SEO implementation (build on top of section 11 of the original spec)

- Add `JobPosting` JSON-LD to every exam overview page (title, description,
  `datePosted` = `exam_cycles.created_at`, `validThrough` = `application_end`,
  `hiringOrganization` from the body, `jobLocation` = India or body's state).
  Add a secondary `Event` schema block for the exam date itself when known.
- Add `FAQPage` JSON-LD wherever `exams.faqs` has entries, and render those
  FAQs visibly as an accordion on the overview tab (dual benefit: rich
  snippets + more crawlable unique content per page).
- Add `BreadcrumbList` JSON-LD site-wide (Home > Category > Body > Exam).
- Add `Organization` + `WebSite` (with `SearchAction` for a sitelinks search
  box) JSON-LD in the root layout.
- Rewrite short description fields shown on body/category/state pages to be
  150-250 words of real, unique, keyword-natural copy (not templated,
  not stuffed) — pull structure from the existing `description`/`description_hi`
  fields on `bodies`; if empty, this is a content-writing task, flag it back to
  Abhi rather than inventing exam facts.
- Homepage top + bottom About blurbs: real copy targeting natural phrasing
  around "sarkari result," "latest government exam updates," "SSC railway
  banking exam notifications" etc. — write for humans first.
- Add a "Similar Exams" module at the bottom of the exam overview tab
  (same `category_slug` or `body_slug`, excluding current cycle, limit 4) for
  internal linking.
- Enforce `next/image` everywhere, `strategy="lazyOnload"` on AdSense script,
  `font-display: swap` on the custom fonts above.

---

## 4. Homepage — countdown bar + updates feed redesign

**Countdown bar** (new component, `ClosingSoonStrip`, placed directly under the
hero/About blurb, above the 3-column Latest Updates):
- Query: cycles from `cycle_application_state` where `application_state = 'active'`,
  ordered by `application_end` ascending, limit 6.
- Horizontally scrollable row of cards (snap-scroll on mobile). Each card:
  `ExamBadge`, big countdown ("12 days left"), a slim progress bar showing
  elapsed vs. total application window
  (`(today - application_start) / (application_end - application_start)`),
  small "Apply" link.
- If fewer than 3 cycles are currently active, fall back to soonest-upcoming
  cycles instead so the strip is never empty/sparse.

**Latest Updates feed** — replace the current full-text rendering:
- Each item shows: `ExamBadge` (small) + a **short label**, not `updates.text`.
  Short label resolution: use `updates.short_label` if set, otherwise fall
  back to a generated label from `updates.kind`:
  ```
  notification    -> "New Notice"
  date_change     -> "Date Updated"
  city_intimation -> "Exam City Released"
  admit_card      -> "Admit Card Out"
  answer_key      -> "Answer Key Released"
  result          -> "Result Declared"
  info            -> "Update"
  ```
- Plus relative time ("2h ago") from `published_at`, and the verified/unverified
  chip from section 1.
- The full `updates.text` is never shown in the feed card — only after the
  student clicks through to `tab_link`.
- Same short-label pattern applies to the Admit Card/City Info and
  Answer Key/Result columns, and to the updates feed on the exam overview tab.

---

## 5. Exam dashboard (overview tab) — main focus of this pass

**Ordering fix (do this first, it's cheap and high-impact):**
Change the `stages` and `key_dates` queries to:
```sql
order by date asc nulls last, sort_order asc
```
instead of whatever ordering is currently used. This alone fixes "nothing
comes in order" regardless of how automations write rows.

**Layout, top to bottom:**
1. Header: body logo + exam title + live status pill + `ExamBadge` styling
   applied at large size.
2. Quick-stat tiles (4-across on desktop, 2x2 on mobile): Vacancy, Age Limit,
   Application Fee (lowest category shown, "view all" for the rest), Days Left
   — each a small rounded card, not a table row.
3. Big countdown/CTA block using `accent` color: days left + "Apply Now"
   button (`apply_url`), only shown when status is `application_open` or
   `closing_soon`.
4. Timeline stepper (`stages`, ordered per above) — horizontal on desktop,
   vertical on mobile, checkmark icons for `done = true`, pulsing dot on the
   current stage, greyed-out future stages.
5. Key dates — styled as a card grid, not a plain HTML table (each date gets
   its own small card: label, date, "days away" or "passed").
6. **Vacancy trend chart** — bar chart (use `recharts`) from `vacancy_history`
   for this `exam_slug`, year on x-axis, seats on y-axis. Highlight the
   current cycle's year.
7. **Cutoff comparison chart** — grouped bar chart from `cutoffs` for this
   cycle, category on x-axis (UR/OBC/SC/ST/EWS), marks on y-axis. If a
   previous cycle of the same `exam_slug` has cutoff data, overlay it as a
   second series ("This year" vs "Last year") so the trend is visible at a
   glance — this is the single feature competitors don't have.
8. `visible_updates` feed scoped to this cycle, same short-label card style
   as section 4.
9. FAQ accordion (from `exams.faqs`) — see SEO section.

Use `recharts` (already compatible with the existing Next.js/React stack) —
`npm install recharts`.

---

## 6. Notification channels — drop SMS

- Remove the SMS option from `AuthModal` — contact-method picker becomes
  WhatsApp / Telegram only.
- `sendOtp()` abstraction: remove the SMS branch entirely.
- Remove `SMS_API_KEY` from `.env` references and deployment docs.
- This depends on `merasafar_migration_v2.sql` being run first (tightens the
  `contact_type` check constraints on `app_users` and `otp_codes` to
  `('whatsapp','telegram')`).

---

## 7. What NOT to change in this pass

- No route/folder restructuring.
- No changes to the ISR/revalidation architecture.
- No changes to the bilingual URL strategy.
- No new AdSense units beyond the existing 3-per-page cap.
- Don't touch the account/OTP flow logic itself, only the channel list.

---

## 8. After Claude Code finishes

Push to the connected GitHub repo — auto-deploys to the live Vercel site. No
manual redeploy needed unless `.env` changed (removing `SMS_API_KEY` counts —
redeploy from the Vercel dashboard after removing it there too).
