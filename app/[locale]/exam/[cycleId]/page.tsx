import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import {
  getExamCycleById,
  getKeyDatesForCycle,
  getPreviousCycleCutoffs,
  getCutoffsForCycle,
  getSimilarCycles,
  getStagesForCycle,
  getVacancyHistory,
  getVisibleUpdatesForCycle,
} from "@/lib/data/queries";
import { examTabPath } from "@/lib/tabs";
import { countdownLabel, daysUntil, isRecent, resolveShortLabel, timeAgo } from "@/lib/utils";
import { ExamTabBar } from "@/components/ExamTabBar";
import { TimelineStepper } from "@/components/TimelineStepper";
import { KeyDatesTable } from "@/components/KeyDatesTable";
import { QuickStatTile } from "@/components/QuickStatTile";
import { VacancyTrendChart } from "@/components/VacancyTrendChart";
import { CutoffComparisonChart } from "@/components/CutoffComparisonChart";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SimilarExams } from "@/components/SimilarExams";
import { ExamBadge } from "@/components/ExamBadge";
import { AdSlot } from "@/components/AdSlot";
import Link from "next/link";

const CTA_STATUSES = new Set(["application_open", "closing_soon"]);

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}): Promise<Metadata> {
  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) return {};
  const title = withFallback(params.locale, cycle.title, cycle.title_hi);
  return {
    title: `${title} — ${siteConfig.name}`,
    description: cycle.summary ? withFallback(params.locale, cycle.summary, cycle.summary_hi) : title,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}`) },
  };
}

export default async function ExamOverviewPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const [stages, keyDates, updates, cutoffs, vacancyHistory, similar, previousCutoffs] = await Promise.all([
    getStagesForCycle(cycle.id),
    getKeyDatesForCycle(cycle.id),
    getVisibleUpdatesForCycle(cycle.id),
    getCutoffsForCycle(cycle.id),
    cycle.exam_slug ? getVacancyHistory(cycle.exam_slug) : Promise.resolve([]),
    getSimilarCycles(cycle.id, cycle.exam?.category_slug, cycle.body_slug, 4),
    cycle.exam_slug ? getPreviousCycleCutoffs(cycle.exam_slug, cycle.id) : Promise.resolve(null),
  ]);

  const lowestFee = cycle.exam?.fees?.length
    ? cycle.exam.fees.reduce((min, f) => (f.amount < min.amount ? f : min))
    : null;
  const daysLeft = daysUntil(cycle.application_end);
  const currentYear = cycle.application_start ? new Date(cycle.application_start).getFullYear() : null;
  const showCta = CTA_STATUSES.has(cycle.status);
  const countdown = countdownLabel(cycle.application_end, locale);

  const faqs = cycle.exam?.faqs ?? [];
  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: locale === "hi" && faq.q_hi ? faq.q_hi : faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: locale === "hi" && faq.a_hi ? faq.a_hi : faq.a,
            },
          })),
        }
      : null;

  return (
    <div className="space-y-8">
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <ExamTabBar cycleId={cycle.id} active="overview" locale={locale} />

      {cycle.summary && (
        <p className="max-w-3xl text-sm leading-relaxed text-ink">
          {withFallback(locale, cycle.summary, cycle.summary_hi)}
        </p>
      )}

      {/* 2. Quick-stat tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <QuickStatTile
          label={dict.common.vacancies}
          value={cycle.vacancy > 0 ? String(cycle.vacancy) : "—"}
          sub={cycle.vacancy_note ?? undefined}
        />
        <QuickStatTile
          label={locale === "hi" ? "आयु सीमा" : "Age Limit"}
          value={cycle.age_min != null || cycle.age_max != null ? `${cycle.age_min ?? "—"}–${cycle.age_max ?? "—"}` : "—"}
        />
        <QuickStatTile
          label={locale === "hi" ? "आवेदन शुल्क" : "Application Fee"}
          value={lowestFee ? `₹${lowestFee.amount}` : "—"}
          sub={
            cycle.exam && cycle.exam.fees.length > 1
              ? locale === "hi"
                ? "सभी देखें"
                : "view all"
              : undefined
          }
        />
        <QuickStatTile
          label={locale === "hi" ? "दिन शेष" : "Days Left"}
          value={daysLeft != null && daysLeft >= 0 ? String(daysLeft) : "—"}
        />
      </div>

      {/* 3. Big countdown / CTA block */}
      {showCta && cycle.apply_url && (
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-accent p-6 text-white shadow-md sm:flex-row">
          <div>
            <p className="font-heading text-2xl font-extrabold">{countdown}</p>
            <p className="text-sm text-white/90">
              {locale === "hi" ? "आवेदन की अंतिम तिथि" : "Application deadline"}: {cycle.application_end}
            </p>
          </div>
          <a
            href={cycle.apply_url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="whitespace-nowrap rounded-xl bg-white px-6 py-3 text-sm font-bold text-accent shadow transition hover:brightness-95"
          >
            {dict.common.applyNow} →
          </a>
        </div>
      )}

      <AdSlot slot="exam-in-content" minHeight={100} />

      {cycle.posts && (
        <div>
          <h2 className="mb-1 text-sm font-bold text-ink">{locale === "hi" ? "पद" : "Posts"}</h2>
          <p className="text-sm text-ink-muted">{withFallback(locale, cycle.posts, cycle.posts_hi)}</p>
        </div>
      )}

      {/* 4. Timeline stepper */}
      <div>
        <h2 className="mb-4 text-sm font-bold text-ink">{locale === "hi" ? "समय-सारिणी" : "Timeline"}</h2>
        <TimelineStepper stages={stages} locale={locale} />
      </div>

      {/* 5. Key dates card grid */}
      <div>
        <h2 className="mb-3 text-sm font-bold text-ink">{locale === "hi" ? "मुख्य तिथियां" : "Key Dates"}</h2>
        <KeyDatesTable keyDates={keyDates} locale={locale} />
      </div>

      {/* 6/7. Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <VacancyTrendChart history={vacancyHistory} currentYear={currentYear} locale={locale} />
        <CutoffComparisonChart current={cutoffs} previous={previousCutoffs} locale={locale} />
      </div>

      {/* 8. Updates feed, scoped to this cycle */}
      <div>
        <h2 className="mb-3 text-sm font-bold text-ink">{locale === "hi" ? "नवीनतम अपडेट" : "Latest Updates"}</h2>
        {updates.length === 0 ? (
          <p className="text-sm text-ink-muted">{dict.common.noData}</p>
        ) : (
          <ul className="divide-y divide-stone-100 rounded-2xl bg-white shadow-sm">
            {updates.map((u) => (
              <li key={u.id} className="flex items-start gap-2.5 p-4">
                <ExamBadge body={cycle.body} size="sm" className="mt-0.5" />
                <Link
                  href={localizedPath(locale, examTabPath(cycle.id, u.tab_link))}
                  className="min-w-0 flex-1 group"
                >
                  <p className="text-sm font-medium text-ink group-hover:text-primary-dark">
                    {resolveShortLabel(u, locale)}
                    {isRecent(u.published_at) && (
                      <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary-dark">
                        🆕 {locale === "hi" ? "नया" : "New"}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{timeAgo(u.published_at, locale)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 9. FAQ accordion */}
      {faqs.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">FAQs</h2>
          <FaqAccordion faqs={faqs} locale={locale} />
        </div>
      )}

      <SimilarExams
        cycles={similar}
        locale={locale}
        title={locale === "hi" ? "समान परीक्षाएं" : "Similar Exams"}
      />
    </div>
  );
}
