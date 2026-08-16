import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { searchExamCycles } from "@/lib/data/queries";
import type { QualificationCode } from "@/lib/supabase/types";
import { SearchFilterForm } from "@/components/SearchFilterForm";
import { ExamCard } from "@/components/ExamCard";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const title = locale_title(params.locale);
  return {
    title,
    description:
      params.locale === "hi"
        ? "योग्यता, आयु, आयोजक संस्था और श्रेणी के अनुसार सरकारी परीक्षाएं खोजें।"
        : "Search government exams by qualification, age, conducting body, and category.",
    alternates: { languages: hreflangAlternates("/search") },
  };
}

function locale_title(locale: Locale) {
  return locale === "hi" ? `परीक्षा खोजें — ${siteConfig.name}` : `Search Exams — ${siteConfig.name}`;
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { q?: string; qualification?: string; age?: string; conductedBy?: string; category?: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const filters = {
    q: searchParams.q,
    qualification: searchParams.qualification as QualificationCode | undefined,
    age: searchParams.age ? Number(searchParams.age) : undefined,
    conductedBy: searchParams.conductedBy,
    category: searchParams.category,
  };

  const hasAnyFilter = Boolean(
    filters.q?.trim() || filters.qualification || filters.age != null || filters.conductedBy || filters.category
  );

  const { active, upcoming } = hasAnyFilter
    ? await searchExamCycles(filters)
    : { active: [], upcoming: [] };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div>
        <h1 className="mb-4 text-2xl font-bold text-ink">{dict.nav.search}</h1>
        <SearchFilterForm
          locale={locale}
          initial={{
            q: searchParams.q,
            qualification: searchParams.qualification,
            age: searchParams.age,
            conductedBy: searchParams.conductedBy,
            category: searchParams.category,
          }}
        />
      </div>

      {!hasAnyFilter ? (
        <p className="text-sm text-ink-muted">
          {locale === "hi" ? "परिणाम देखने के लिए ऊपर फ़िल्टर चुनें।" : "Choose filters above to see matching exams."}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-muted">{dict.common.active}</h2>
            {active.length === 0 ? (
              <p className="text-sm text-ink-muted">{dict.common.noResults}</p>
            ) : (
              <div className="space-y-3">
                {active.map((cycle) => (
                  <ExamCard key={cycle.id} cycle={cycle} exam={cycle.exam} body={cycle.body} locale={locale} />
                ))}
              </div>
            )}
          </div>
          <div>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-muted">{dict.common.upcoming}</h2>
            {upcoming.length === 0 ? (
              <p className="text-sm text-ink-muted">{dict.common.noResults}</p>
            ) : (
              <div className="space-y-3">
                {upcoming.map((cycle) => (
                  <ExamCard key={cycle.id} cycle={cycle} exam={cycle.exam} body={cycle.body} locale={locale} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
