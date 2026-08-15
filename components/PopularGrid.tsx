import type { Locale } from "@/lib/site-config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { ExamCard } from "@/components/ExamCard";
import type { ExamCycleWithRelations } from "@/lib/supabase/types";

export function PopularGrid({ cycles, locale }: { cycles: ExamCycleWithRelations[]; locale: Locale }) {
  const dict = getDictionary(locale);

  if (cycles.length === 0) {
    return <p className="text-sm text-slate-500">{dict.common.noData}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cycles.map((cycle) => (
        <ExamCard key={cycle.id} cycle={cycle} exam={cycle.exam} body={cycle.body} locale={locale} />
      ))}
    </div>
  );
}
