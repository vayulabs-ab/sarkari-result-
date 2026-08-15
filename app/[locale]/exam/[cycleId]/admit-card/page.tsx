import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getExamCycleById, getLinksForCycle, getVisibleUpdatesForCycle } from "@/lib/data/queries";
import { timeAgo } from "@/lib/utils";
import { ExamTabBar } from "@/components/ExamTabBar";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}): Promise<Metadata> {
  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) return {};
  const title = withFallback(params.locale, cycle.title, cycle.title_hi);
  return {
    title: `${title} ${params.locale === "hi" ? "प्रवेश पत्र" : "Admit Card"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}/admit-card`) },
  };
}

export default async function ExamAdmitCardPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const [links, updates] = await Promise.all([
    getLinksForCycle(cycle.id, ["admit_card"]),
    getVisibleUpdatesForCycle(cycle.id, ["admit_card", "city_intimation"]),
  ]);

  return (
    <div className="space-y-8">
      <ExamTabBar cycleId={cycle.id} active="admit_card" locale={locale} />

      {links.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {withFallback(locale, link.label, link.label_hi)} {link.verified ? "✓" : ""} →
            </a>
          ))}
        </div>
      )}

      <div>
        <h2 className="mb-3 text-sm font-bold text-slate-900">
          {locale === "hi" ? "प्रवेश पत्र और शहर की जानकारी अपडेट" : "Admit Card & City Info Updates"}
        </h2>
        {updates.length === 0 ? (
          <p className="text-sm text-slate-500">{dict.common.noData}</p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {updates.map((u) => (
              <li key={u.id} className="p-3">
                <p className="text-sm text-slate-700">{withFallback(locale, u.text, u.text_hi)}</p>
                <p className="mt-0.5 text-xs text-slate-400">{timeAgo(u.published_at, locale)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
