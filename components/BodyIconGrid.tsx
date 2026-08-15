import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import type { BodyRow } from "@/lib/supabase/types";

export function BodyIconGrid({
  title,
  bodies,
  locale,
  viewAllHref,
}: {
  title: string;
  bodies: BodyRow[];
  locale: Locale;
  viewAllHref: string;
}) {
  const dict = getDictionary(locale);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <Link href={viewAllHref} className="text-xs font-semibold text-brand-700 hover:underline">
          {dict.common.viewAll} →
        </Link>
      </div>

      {bodies.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-8">
          {bodies.map((body) => (
            <Link
              key={body.slug}
              href={localizedPath(locale, `/body/${body.slug}`)}
              className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-3 text-center transition hover:border-brand-300 hover:shadow-sm"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: body.color }}
              >
                {body.short_name.slice(0, 2).toUpperCase()}
              </span>
              <span className="line-clamp-2 text-[11px] font-medium text-slate-700">
                {withFallback(locale, body.short_name, body.short_name)}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
