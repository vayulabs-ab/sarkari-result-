import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllExamCycleIds, getExamCycleById } from "@/lib/data/queries";
import { ageRangeLabel, statusColor, statusLabel } from "@/lib/utils";
import { PageViewTracker } from "@/components/PageViewTracker";
import { FollowButton } from "@/components/FollowButton";
import { ExamAlertPopup } from "@/components/ExamAlertPopup";

export async function generateStaticParams() {
  const ids = await getAllExamCycleIds();
  return ids.map((cycleId) => ({ cycleId }));
}

export default async function ExamLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);
  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const title = withFallback(locale, cycle.title, cycle.title_hi);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description: cycle.summary ? withFallback(locale, cycle.summary, cycle.summary_hi) : title,
    datePosted: cycle.created_at,
    validThrough: cycle.application_end ?? undefined,
    employmentType: "FULL_TIME",
    hiringOrganization: cycle.body
      ? {
          "@type": "Organization",
          name: cycle.body.name,
          sameAs: cycle.body.official_url ?? undefined,
        }
      : undefined,
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressCountry: "IN" },
    },
    url: siteUrl(`/exam/${cycle.id}`),
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <PageViewTracker entityType="exam_cycle" entityId={cycle.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusColor(cycle.status)}`}>
              {statusLabel(cycle.status, locale)}
            </span>
            {cycle.body && <span className="text-xs text-slate-500">{cycle.body.short_name}</span>}
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
            {cycle.exam && <span>{cycle.exam.qualification_code}</span>}
            {(cycle.age_min != null || cycle.age_max != null) && (
              <span>{ageRangeLabel(cycle.age_min, cycle.age_max, locale)}</span>
            )}
            {cycle.vacancy > 0 && (
              <span>
                {cycle.vacancy} {dict.common.vacancies}
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <FollowButton cycleId={cycle.id} locale={locale} />
        </div>
      </div>

      {children}

      <ExamAlertPopup cycleId={cycle.id} cycleTitle={title} locale={locale} />
    </div>
  );
}
