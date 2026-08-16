import type { Locale } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { daysUntil, formatDate, cn } from "@/lib/utils";
import type { KeyDateRow } from "@/lib/supabase/types";

function DaysAway({ date, locale }: { date: string; locale: Locale }) {
  const days = daysUntil(date);
  if (days === null) return null;
  if (days < 0) {
    return <span className="text-[11px] text-ink-muted">{locale === "hi" ? "बीत गया" : "Passed"}</span>;
  }
  if (days === 0) {
    return <span className="text-[11px] font-semibold text-accent">{locale === "hi" ? "आज" : "Today"}</span>;
  }
  return (
    <span className="text-[11px] text-ink-muted">
      {locale === "hi" ? `${days} दिन में` : `in ${days}d`}
    </span>
  );
}

/** Card-grid rendering of a cycle's key dates — one small card per date. */
export function KeyDatesTable({ keyDates, locale }: { keyDates: KeyDateRow[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (keyDates.length === 0) {
    return <p className="text-sm text-ink-muted">{dict.common.noData}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {keyDates.map((kd) => (
        <div
          key={kd.id}
          className={cn(
            "flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm",
            kd.is_deadline && "ring-1 ring-accent/30"
          )}
        >
          <div className="min-w-0">
            <p className={cn("truncate text-sm font-semibold", kd.is_deadline ? "text-accent" : "text-ink")}>
              {withFallback(locale, kd.label, kd.label_hi)}
            </p>
            <p className="text-xs text-ink-muted">{formatDate(kd.date, locale, kd.precision)}</p>
          </div>
          <DaysAway date={kd.date} locale={locale} />
        </div>
      ))}
    </div>
  );
}
