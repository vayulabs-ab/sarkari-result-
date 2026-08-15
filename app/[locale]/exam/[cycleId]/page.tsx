import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getExamCycleById, getKeyDatesForCycle, getStagesForCycle, getVisibleUpdatesForCycle } from "@/lib/data/queries";
import { examTabPath } from "@/lib/tabs";
import { timeAgo } from "@/lib/utils";
import { ExamTabBar } from "@/components/ExamTabBar";
import { TimelineStepper } from "@/components/TimelineStepper";
import { KeyDatesTable } from "@/components/KeyDatesTable";
import { AdSlot } from "@/components/AdSlot";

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

  const [stages, keyDates, updates] = await Promise.all([
    getStagesForCycle(cycle.id),
    getKeyDatesForCycle(cycle.id),
    getVisibleUpdatesForCycle(cycle.id),
  ]);

  return (
    <div className="space-y-6">
      <ExamTabBar cycleId={cycle.id} active="overview" locale={locale} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {cycle.summary && (
            <p className="text-sm leading-relaxed text-slate-700">
              {withFallback(locale, cycle.summary, cycle.summary_hi)}
            </p>
          )}

          {cycle.posts && (
            <div>
              <h2 className="mb-1 text-sm font-bold text-slate-900">{locale === "hi" ? "पद" : "Posts"}</h2>
              <p className="text-sm text-slate-600">{withFallback(locale, cycle.posts, cycle.posts_hi)}</p>
            </div>
          )}

          <AdSlot slot="exam-in-content" minHeight={100} />

          <div>
            <h2 className="mb-3 text-sm font-bold text-slate-900">{locale === "hi" ? "समय-सारिणी" : "Timeline"}</h2>
            <TimelineStepper stages={stages} locale={locale} />
          </div>

          <div>
            <h2 className="mb-3 text-sm font-bold text-slate-900">
              {locale === "hi" ? "नवीनतम अपडेट" : "Latest Updates"}
            </h2>
            {updates.length === 0 ? (
              <p className="text-sm text-slate-500">{dict.common.noData}</p>
            ) : (
              <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                {updates.map((u) => (
                  <li key={u.id} className="p-3">
                    <Link
                      href={localizedPath(locale, examTabPath(cycle.id, u.tab_link))}
                      className="text-sm text-slate-700 hover:text-brand-700"
                    >
                      {withFallback(locale, u.text, u.text_hi)}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-400">{timeAgo(u.published_at, locale)}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {cycle.apply_url && (
            <a
              href={cycle.apply_url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="block rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-brand-700"
            >
              {dict.common.applyNow} →
            </a>
          )}
          <div>
            <h2 className="mb-3 text-sm font-bold text-slate-900">{locale === "hi" ? "मुख्य तिथियां" : "Key Dates"}</h2>
            <KeyDatesTable keyDates={keyDates} locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
