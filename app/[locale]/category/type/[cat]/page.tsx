import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { defaultOgImage, siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllCategorySlugs, getCategoryBySlug, getCyclesByCategory } from "@/lib/data/queries";
import { ExamCard } from "@/components/ExamCard";
import { CategoryIcon } from "@/components/CategoryIcon";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { getCategoryCopy } from "@/lib/copy/listingCopy";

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
  const description = getCategoryCopy(category.slug, name, params.locale);
  return {
    title: `${name} — ${siteConfig.name}`,
    description,
    alternates: { languages: hreflangAlternates(`/category/type/${params.cat}`) },
    openGraph: { description, images: [defaultOgImage()] },
  };
}

const OTHER_PAGE_SIZE = 20;

export default async function CategoryTypePage({
  params,
  searchParams,
}: {
  params: { locale: Locale; cat: string };
  searchParams: { page?: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const category = await getCategoryBySlug(params.cat);
  if (!category) notFound();

  let cycles = await getCyclesByCategory(params.cat);
  const categoryName = withFallback(locale, category.name, category.name_hi);
  const breadcrumbItems = [{ label: dict.common.home, href: localizedPath(locale, "/") }, { label: categoryName }];

  // The "other" catch-all grows large and heterogeneous over time — sort
  // alphabetically by conducting body rather than creation order, and
  // paginate instead of rendering one long unstructured list.
  const isOther = params.cat === "other";
  let currentPage = 1;
  let totalPages = 1;
  if (isOther) {
    cycles = [...cycles].sort((a, b) =>
      (a.body?.name ?? "").localeCompare(b.body?.name ?? "", locale === "hi" ? "hi" : "en")
    );
    totalPages = Math.max(1, Math.ceil(cycles.length / OTHER_PAGE_SIZE));
    currentPage = Math.min(totalPages, Math.max(1, Number(searchParams.page) || 1));
    cycles = cycles.slice((currentPage - 1) * OTHER_PAGE_SIZE, currentPage * OTHER_PAGE_SIZE);
  }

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
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <CategoryIcon icon={category.icon} size={26} />
        </span>
        <h1 className="text-2xl font-bold text-ink">{categoryName}</h1>
      </div>
      <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">
        {getCategoryCopy(category.slug, categoryName, locale)}
      </p>
      {cycles.length === 0 ? (
        <p className="text-sm text-ink-muted">{dict.common.noData}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cycles.map((c) => (
            <ExamCard key={c.id} cycle={c} exam={c.exam} body={c.body} locale={locale} />
          ))}
        </div>
      )}

      {isOther && totalPages > 1 && (
        <nav className="flex flex-wrap items-center justify-center gap-2 pt-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={page === 1 ? localizedPath(locale, "/category/type/other") : `?page=${page}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                page === currentPage ? "bg-primary text-white" : "text-ink-muted hover:bg-stone-100"
              }`}
            >
              {page}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
