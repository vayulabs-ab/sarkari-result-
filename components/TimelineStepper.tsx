import type { Locale } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { formatDate, cn } from "@/lib/utils";
import type { StageRow } from "@/lib/supabase/types";

export function TimelineStepper({ stages, locale }: { stages: StageRow[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (stages.length === 0) {
    return <p className="text-sm text-slate-500">{dict.common.noData}</p>;
  }

  return (
    <ol className="relative space-y-6 border-l-2 border-slate-200 pl-6">
      {stages.map((stage) => (
        <li key={stage.id} className="relative">
          <span
            className={cn(
              "absolute -left-[29px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2",
              stage.done ? "border-brand-600 bg-brand-600" : "border-slate-300 bg-white"
            )}
          />
          <p className={cn("text-sm font-semibold", stage.done ? "text-slate-900" : "text-slate-600")}>
            {withFallback(locale, stage.name, stage.name_hi)}
          </p>
          <p className="text-xs text-slate-400">{formatDate(stage.date, locale, stage.precision)}</p>
        </li>
      ))}
    </ol>
  );
}
