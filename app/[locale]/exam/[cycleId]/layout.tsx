import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllExamCycleIds, getCategoryBySlug, getExamCycleById, getStagesForCycle } from "@/lib/data/queries";
import { ageRangeLabel, statusColor, statusLabel } from "@/lib/utils";
import { PageViewTracker } from "@/components/PageViewTracker";
import { FollowButton } from "@/components/FollowButton";
import { ExamAlertPopup } from "@/components/ExamAlertPopup";
import { ExamBadge } from "@/components/ExamBadge";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";

const LIVE_STATUSES = new Set(["application_open", "closing_soon"]);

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

  const [category, stages] = await Promise.all([
    cycle.exam?.category_slug ? getCategoryBySlug(cycle.exam.category_slug) : Promise.resolve(null),
    getStagesForCycle(cycle.id),
  ]);

  const title = withFallback(locale, cycle.title, cycle.title_hi);
  const isLive = LIVE_STATUSES.has(cycle.status);
  const examDateStage = stages.find((s) => s.date && /exam|test/i.test(s.name));

  const jobPostingJsonLd = {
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

  const eventJsonLd = examDateStage
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: `${title} — ${withFallback(locale, examDateStage.name, examDateStage.name_hi)}`,
        startDate: examDateStage.date,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: cycle.body?.state_slug
          ? { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IN" } }
          : { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IN" } },
        organizer: cycle.body
          ? { "@type": "Organization", name: cycle.body.name, url: cycle.body.official_url ?? undefined }
          : undefined,
        url: siteUrl(`/exam/${cycle.id}`),
      }
    : null;

  const breadcrumbItems = [
    { label: dict.common.home, href: localizedPath(locale, "/") },
    ...(category
      ? [{ label: withFallback(locale, category.name, category.name_hi), href: localizedPath(locale, `/category/type/${category.slug}`) }]
      : []),
    ...(cycle.body
      ? [{ label: withFallback(locale, cycle.body.name, cycle.body.name_hi), href: localizedPath(locale, `/body/${cycle.body.slug}`) }]
      : []),
    { label: title },
  ];

  const breadcrumbLd = breadcrumbJsonLd(
    breadcrumbItems.filter((i): i is { label: string; href: string } => Boolean(i.href))
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <PageViewTracker entityType="exam_cycle" entityId={cycle.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }} />
      {eventJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumbs items={breadcrumbItems} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <ExamBadge body={cycle.body} size="lg" className="mt-1" />
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${statusColor(cycle.status)}`}>
                {isLive && <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-current" />}
                {statusLabel(cycle.status, locale)}
              </span>
              {cycle.body && <span className="text-xs text-ink-muted">{cycle.body.short_name}</span>}
            </div>
            <h1 className="text-2xl font-bold text-ink">{title}</h1>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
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
