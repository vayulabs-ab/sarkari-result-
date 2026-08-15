import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllBodySlugs, getBodyBySlug, getCyclesForBody, getKeyDatesForBodyMonth } from "@/lib/data/queries";
import { SearchFilterForm } from "@/components/SearchFilterForm";
import { ExamCard } from "@/components/ExamCard";
import { MonthCalendar } from "@/components/MonthCalendar";
import { PageViewTracker } from "@/components/PageViewTracker";

export async function generateStaticParams() {
  const slugs = await getAllBodySlugs();
  return slugs.map((bodySlug) => ({ bodySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; bodySlug: string };
}): Promise<Metadata> {
  const body = await getBodyBySlug(params.bodySlug);
  if (!body) return {};

  const name = withFallback(params.locale, body.name, body.name_hi);
  const title = `${name} (${body.short_name}) — ${siteConfig.name}`;
  const description = body.description
    ? withFallback(params.locale, body.description, body.description_hi)
    : `${name} exam notifications, results, and updates.`;

  return {
    title,
    description,
    alternates: { languages: hreflangAlternates(`/body/${params.bodySlug}`) },
  };
}

export default async function BodyPage({
  params,
  searchParams,
}: {
  params: { locale: Locale; bodySlug: string };
  searchParams: { y?: string; m?: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const body = await getBodyBySlug(params.bodySlug);
  if (!body) notFound();

  const now = new Date();
  const year = searchParams.y ? Number(searchParams.y) : now.getFullYear();
  const month = searchParams.m ? Number(searchParams.m) : now.getMonth() + 1;

  const [cycles, monthItems] = await Promise.all([
    getCyclesForBody(params.bodySlug),
    getKeyDatesForBodyMonth(params.bodySlug, year, month),
  ]);

  const active = cycles.filter((c) => c.application_state === "active");
  const upcoming = cycles.filter((c) => c.application_state === "upcoming");
  const other = cycles.filter((c) => c.application_state === "other");

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <PageViewTracker entityType="body" entityId={body.slug} />

      <div className="flex items-start gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
          style={{ backgroundColor: body.color }}
        >
          {body.short_name.slice(0, 2).toUpperCase()}
        </span>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{withFallback(locale, body.name, body.name_hi)}</h1>
          <p className="text-sm text-slate-500">{body.short_name}</p>
          {body.description && (
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              {withFallback(locale, body.description, body.description_hi)}
            </p>
          )}
          {body.official_url && (
            <a
              href={body.official_url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:underline"
            >
              {dict.common.officialWebsite} →
            </a>
          )}
        </div>
      </div>

      <SearchFilterForm locale={locale} bodySlug={body.slug} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">{dict.common.active}</h2>
          {active.length === 0 ? (
            <p className="text-sm text-slate-500">{dict.common.noData}</p>
          ) : (
            <div className="space-y-3">
              {active.map((c) => (
                <ExamCard key={c.id} cycle={c} exam={c.exam} body={c.body} locale={locale} />
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">{dict.common.upcoming}</h2>
          {upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">{dict.common.noData}</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map((c) => (
                <ExamCard key={c.id} cycle={c} exam={c.exam} body={c.body} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </div>

      {other.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
            {locale === "hi" ? "अन्य" : "Other"}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {other.map((c) => (
              <ExamCard key={c.id} cycle={c} exam={c.exam} body={c.body} locale={locale} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-900">{dict.nav.calendar}</h2>
        <MonthCalendar
          year={year}
          month={month}
          items={monthItems}
          locale={locale}
          basePath={`/body/${body.slug}`}
        />
      </div>
    </div>
  );
}
