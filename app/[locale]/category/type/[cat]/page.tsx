import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllCategorySlugs, getCategoryBySlug, getCyclesByCategory } from "@/lib/data/queries";
import { ExamCard } from "@/components/ExamCard";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return slugs.map((cat) => ({ cat }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; cat: string };
}): Promise<Metadata> {
  const category = await getCategoryBySlug(params.cat);
  if (!category) return {};
  const name = withFallback(params.locale, category.name, category.name_hi);
  return {
    title: `${name} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/category/type/${params.cat}`) },
  };
}

export default async function CategoryTypePage({
  params,
}: {
  params: { locale: Locale; cat: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const category = await getCategoryBySlug(params.cat);
  if (!category) notFound();

  const cycles = await getCyclesByCategory(params.cat);
  const categoryName = withFallback(locale, category.name, category.name_hi);
  const breadcrumbItems = [{ label: dict.common.home, href: localizedPath(locale, "/") }, { label: categoryName }];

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
      <h1 className="text-2xl font-bold text-ink">{categoryName}</h1>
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
