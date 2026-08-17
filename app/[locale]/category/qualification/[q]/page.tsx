import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { defaultOgImage, siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getCyclesByQualification } from "@/lib/data/queries";
import { ExamCard } from "@/components/ExamCard";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { getQualificationCopy } from "@/lib/copy/listingCopy";
import type { QualificationCode } from "@/lib/supabase/types";

const qualifications: Record<QualificationCode, { en: string; hi: string }> = {
  "10th": { en: "10th Pass", hi: "10वीं पास" },
  "12th": { en: "12th Pass", hi: "12वीं पास" },
  graduate: { en: "Graduate", hi: "स्नातक" },
  pg: { en: "Post Graduate", hi: "स्नातकोत्तर" },
};

function isQualification(value: string): value is QualificationCode {
  return value in qualifications;
}

export function generateStaticParams() {
  return Object.keys(qualifications).map((q) => ({ q }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; q: string };
}): Promise<Metadata> {
  if (!isQualification(params.q)) return {};
  const label = qualifications[params.q][params.locale];
  const description = getQualificationCopy(params.q, params.locale);
  return {
    title: `${label} ${params.locale === "hi" ? "सरकारी नौकरियां" : "Government Jobs"} — ${siteConfig.name}`,
    description,
    alternates: { languages: hreflangAlternates(`/category/qualification/${params.q}`) },
    openGraph: { description, images: [defaultOgImage()] },
  };
}

export default async function QualificationCategoryPage({
  params,
}: {
  params: { locale: Locale; q: string };
}) {
  if (!isQualification(params.q)) notFound();
  const locale = params.locale;
  const dict = getDictionary(locale);
  const label = qualifications[params.q][locale];

  const cycles = await getCyclesByQualification(params.q);
  const breadcrumbItems = [{ label: dict.common.home, href: localizedPath(locale, "/") }, { label }];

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
      <h1 className="text-2xl font-bold text-ink">{label}</h1>
      <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">{getQualificationCopy(params.q, locale)}</p>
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
