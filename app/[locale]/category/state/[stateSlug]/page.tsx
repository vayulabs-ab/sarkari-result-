import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllStateSlugs, getCyclesByState, getStateBySlug } from "@/lib/data/queries";
import { ExamCard } from "@/components/ExamCard";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";

export async function generateStaticParams() {
  const slugs = await getAllStateSlugs();
  return slugs.map((stateSlug) => ({ stateSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; stateSlug: string };
}): Promise<Metadata> {
  const state = await getStateBySlug(params.stateSlug);
  if (!state) return {};
  const name = withFallback(params.locale, state.name, state.name_hi);
  return {
    title: `${name} ${params.locale === "hi" ? "सरकारी नौकरियां" : "Government Jobs"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/category/state/${params.stateSlug}`) },
  };
}

export default async function CategoryStatePage({
  params,
}: {
  params: { locale: Locale; stateSlug: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const state = await getStateBySlug(params.stateSlug);
  if (!state) notFound();

  const cycles = await getCyclesByState(params.stateSlug);
  const stateName = withFallback(locale, state.name, state.name_hi);
  const breadcrumbItems = [{ label: dict.common.home, href: localizedPath(locale, "/") }, { label: stateName }];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(breadcrumbItems.filter((i): i is { label: string; href: string } => Boolean(i.href)))
          ),
        }}
      />
      <Breadcrumbs items={breadcrumbItems} />
      <h1 className="text-2xl font-bold text-ink">{stateName}</h1>
      {cycles.length === 0 ? (
        <p className="text-sm text-ink-muted">{dict.common.noData}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cycles.map((c) => (
            <ExamCard key={c.id} cycle={c} exam={c.exam} body={c.body} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
