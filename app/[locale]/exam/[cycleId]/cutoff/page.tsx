import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getCutoffsForCycle, getExamCycleById } from "@/lib/data/queries";
import { ExamTabBar } from "@/components/ExamTabBar";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}): Promise<Metadata> {
  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) return {};
  const title = withFallback(params.locale, cycle.title, cycle.title_hi);
  return {
    title: `${title} ${params.locale === "hi" ? "कटऑफ" : "Cutoff"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}/cutoff`) },
  };
}

export default async function ExamCutoffPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const cutoffs = await getCutoffsForCycle(cycle.id);

  const phases = Array.from(new Set(cutoffs.map((c) => c.phase ?? "default")));

  return (
    <div className="space-y-6">
      <ExamTabBar cycleId={cycle.id} active="cutoff" locale={locale} />

      {cutoffs.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="space-y-6">
          {phases.map((phase) => {
            const rows = cutoffs.filter((c) => (c.phase ?? "default") === phase);
            return (
              <div key={phase}>
                {phase !== "default" && <h2 className="mb-2 text-sm font-bold text-slate-900">{phase}</h2>}
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-2 text-left">{locale === "hi" ? "श्रेणी" : "Category"}</th>
                        <th className="px-4 py-2 text-right">{locale === "hi" ? "अंक" : "Marks"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.id} className="odd:bg-white even:bg-slate-50">
                          <td className="px-4 py-2.5 font-medium text-slate-700">{row.category}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600">{row.marks ?? "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
