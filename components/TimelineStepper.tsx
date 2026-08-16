import type { Locale } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { formatDate, cn } from "@/lib/utils";
import type { StageRow } from "@/lib/supabase/types";

export function TimelineStepper({ stages, locale }: { stages: StageRow[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (stages.length === 0) {
    return <p className="text-sm text-ink-muted">{dict.common.noData}</p>;
  }

  // The current stage is the first one not yet done — everything after it
  // is "future" (greyed out), everything before is complete.
  const currentIndex = stages.findIndex((s) => !s.done);

  return (
    <>
      {/* Desktop: horizontal stepper */}
      <ol className="hidden md:flex md:items-start">
        {stages.map((stage, i) => {
          const isCurrent = i === currentIndex;
          const isFuture = currentIndex !== -1 && i > currentIndex;
          return (
            <li key={stage.id} className="flex flex-1 flex-col items-center text-center">
              <div className="flex w-full items-center">
                <div className={cn("h-0.5 flex-1", i === 0 ? "invisible" : stage.done ? "bg-primary" : "bg-stone-200")} />
                <span
                  className={cn(
                    "relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px]",
                    stage.done
                      ? "border-primary bg-primary text-white"
                      : isCurrent
                        ? "border-primary bg-white"
                        : "border-stone-300 bg-white"
                  )}
                >
                  {stage.done ? "✓" : isCurrent ? <span className="h-2 w-2 animate-pulse-dot rounded-full bg-primary" /> : ""}
                </span>
                <div
                  className={cn(
                    "h-0.5 flex-1",
                    i === stages.length - 1 ? "invisible" : stage.done ? "bg-primary" : "bg-stone-200"
                  )}
                />
              </div>
              <p className={cn("mt-2 max-w-[8rem] text-xs font-semibold", isFuture ? "text-ink-muted" : "text-ink")}>
                {withFallback(locale, stage.name, stage.name_hi)}
              </p>
              <p className="text-[11px] text-ink-muted">{formatDate(stage.date, locale, stage.precision)}</p>
            </li>
          );
        })}
      </ol>

      {/* Mobile: vertical stepper */}
      <ol className="relative space-y-6 border-l-2 border-stone-200 pl-6 md:hidden">
        {stages.map((stage, i) => {
          const isCurrent = i === currentIndex;
          const isFuture = currentIndex !== -1 && i > currentIndex;
          return (
            <li key={stage.id} className="relative">
              <span
                className={cn(
                  "absolute -left-[29px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 text-[9px] text-white",
                  stage.done ? "border-primary bg-primary" : isCurrent ? "border-primary bg-white" : "border-stone-300 bg-white"
                )}
              >
                {stage.done ? "✓" : isCurrent ? <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-primary" /> : ""}
              </span>
              <p className={cn("text-sm font-semibold", isFuture ? "text-ink-muted" : "text-ink")}>
                {withFallback(locale, stage.name, stage.name_hi)}
              </p>
              <p className="text-xs text-ink-muted">{formatDate(stage.date, locale, stage.precision)}</p>
            </li>
          );
        })}
      </ol>
    </>
  );
}
