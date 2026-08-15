import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { ageRangeLabel, countdownLabel, statusColor, statusLabel } from "@/lib/utils";
import type { BodyRow, ExamCycleRow, ExamRow } from "@/lib/supabase/types";

export function ExamCard({
  cycle,
  exam,
  body,
  locale,
}: {
  cycle: ExamCycleRow;
  exam?: ExamRow | null;
  body?: BodyRow | null;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const countdown = countdownLabel(cycle.application_end, locale);

  return (
    <Link
      href={localizedPath(locale, `/exam/${cycle.id}`)}
      className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
          {withFallback(locale, cycle.title, cycle.title_hi)}
        </h3>
        <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusColor(cycle.status)}`}>
          {statusLabel(cycle.status, locale)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
        {body && <span>{withFallback(locale, body.short_name, body.short_name)}</span>}
        {exam && <span>· {exam.qualification_code}</span>}
        {(cycle.age_min != null || cycle.age_max != null) && (
          <span>· {ageRangeLabel(cycle.age_min, cycle.age_max, locale)}</span>
        )}
      </div>

      <div className="mt-1 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          {dict.common.lastDate}: {cycle.application_end ?? "TBA"}
        </span>
        {countdown && <span className="text-xs font-semibold text-brand-700">{countdown}</span>}
      </div>
    </Link>
  );
}
