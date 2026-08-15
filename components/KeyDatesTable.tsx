import type { Locale } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { formatDate, cn } from "@/lib/utils";
import type { KeyDateRow } from "@/lib/supabase/types";

export function KeyDatesTable({ keyDates, locale }: { keyDates: KeyDateRow[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (keyDates.length === 0) {
    return <p className="text-sm text-slate-500">{dict.common.noData}</p>;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <tbody>
          {keyDates.map((kd, i) => (
            <tr key={kd.id} className={cn(i % 2 === 0 ? "bg-white" : "bg-slate-50", kd.is_deadline && "font-semibold")}>
              <td className="px-4 py-2.5 text-slate-700">{withFallback(locale, kd.label, kd.label_hi)}</td>
              <td className={cn("px-4 py-2.5 text-right", kd.is_deadline ? "text-brand-700" : "text-slate-600")}>
                {formatDate(kd.date, locale, kd.precision)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
