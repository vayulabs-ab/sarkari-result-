import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { applicationProgress, countdownLabel } from "@/lib/utils";
import { ExamBadge } from "@/components/ExamBadge";
import type { CycleWithApplicationState } from "@/lib/supabase/types";

export function ClosingSoonStrip({ cycles, locale }: { cycles: CycleWithApplicationState[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (cycles.length === 0) return null;

  return (
    <div className="snap-x-mandatory scrollbar-none -mx-4 flex gap-4 overflow-x-auto px-4 pb-2">
      {cycles.map((cycle) => {
        const progress = applicationProgress(cycle.application_start, cycle.application_end);
        const countdown = countdownLabel(cycle.application_end, locale);
        const isActive = cycle.application_state === "active";

        return (
          <Link
            key={cycle.id}
            href={localizedPath(locale, `/exam/${cycle.id}`)}
            className="snap-start flex w-64 shrink-0 flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-2.5">
              <ExamBadge body={cycle.body} size="sm" />
              <h3 className="line-clamp-2 text-sm font-semibold text-ink">
                {withFallback(locale, cycle.title, cycle.title_hi)}
              </h3>
            </div>

            <p className="text-xl font-heading font-bold text-accent">
              {isActive ? countdown : dict.common.upcoming}
            </p>

            {isActive && (
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-accent/15">
                <div
                  className="h-full animate-fill-bar rounded-full bg-accent"
                  style={{ "--fill-to": `${progress ?? 0}%` } as React.CSSProperties}
                />
              </div>
            )}

            <span className="text-xs font-semibold text-primary-dark">{dict.common.applyNow} →</span>
          </Link>
        );
      })}
    </div>
  );
}
