import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { CategoryIcon } from "@/components/CategoryIcon";
import type { CategoryRow } from "@/lib/supabase/types";

export function CategoryGrid({
  title,
  categories,
  locale,
}: {
  title: string;
  categories: CategoryRow[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);

  if (categories.length === 0) return null;

  return (
    <div>
      <h2 className="mb-3 text-base font-semibold text-ink">{title}</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={localizedPath(locale, `/category/type/${category.slug}`)}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CategoryIcon icon={category.icon} size={22} />
            </span>
            <span className="line-clamp-2 text-[11px] font-medium text-ink">
              {withFallback(locale, category.name, category.name_hi)}
            </span>
          </Link>
        ))}
      </div>
      <span className="sr-only">{dict.common.category}</span>
    </div>
  );
}
