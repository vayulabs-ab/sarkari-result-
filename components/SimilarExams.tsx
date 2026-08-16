import type { Locale } from "@/lib/site-config";
import { ExamCard } from "@/components/ExamCard";
import type { ExamCycleWithRelations } from "@/lib/supabase/types";

export function SimilarExams({ cycles, locale, title }: { cycles: ExamCycleWithRelations[]; locale: Locale; title: string }) {
  if (cycles.length === 0) return null;

  return (
    <div>
      <h2 className="mb-3 text-sm font-bold text-ink">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cycles.map((cycle) => (
          <ExamCard key={cycle.id} cycle={cycle} exam={cycle.exam} body={cycle.body} locale={locale} />
        ))}
      </div>
    </div>
  );
}
