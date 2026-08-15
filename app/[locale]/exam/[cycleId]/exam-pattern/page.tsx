import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getExamCycleById } from "@/lib/data/queries";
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
    title: `${title} ${params.locale === "hi" ? "परीक्षा पैटर्न" : "Exam Pattern"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}/exam-pattern`) },
  };
}

export default async function ExamPatternPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const pattern = cycle.exam?.pattern ?? [];
  const fees = cycle.exam?.fees ?? [];

  return (
    <div className="space-y-8">
      <ExamTabBar cycleId={cycle.id} active="pattern" locale={locale} />

      {pattern.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="space-y-6">
          {pattern.map((stage, i) => {
            const stageName = locale === "hi" && stage.stage_name_hi ? stage.stage_name_hi : stage.stage_name;
            return (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900">{stageName}</h2>
                  <div className="flex gap-3 text-xs text-slate-500">
                    {stage.duration_minutes != null && (
                      <span>{stage.duration_minutes} {locale === "hi" ? "मिनट" : "min"}</span>
                    )}
                    {stage.total_marks != null && (
                      <span>{stage.total_marks} {locale === "hi" ? "अंक" : "marks"}</span>
                    )}
                  </div>
                </div>

                {stage.sections && stage.sections.length > 0 && (
                  <div className="overflow-hidden rounded-lg border border-slate-100">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="px-3 py-2 text-left">{locale === "hi" ? "विषय" : "Section"}</th>
                          <th className="px-3 py-2 text-right">{locale === "hi" ? "प्रश्न" : "Questions"}</th>
                          <th className="px-3 py-2 text-right">{locale === "hi" ? "अंक" : "Marks"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stage.sections.map((section, j) => (
                          <tr key={j} className={j % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                            <td className="px-3 py-2 text-slate-700">{section.name}</td>
                            <td className="px-3 py-2 text-right text-slate-600">{section.questions}</td>
                            <td className="px-3 py-2 text-right text-slate-600">{section.marks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {stage.negative_marking_note && (
                  <p className="mt-2 text-xs text-slate-500">{stage.negative_marking_note}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {fees.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold text-slate-900">{locale === "hi" ? "आवेदन शुल्क" : "Application Fee"}</h2>
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <tbody>
                {fees.map((fee, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700">{fee.category}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-slate-800">₹{fee.amount}</td>
                    {fee.notes && <td className="px-4 py-2.5 text-right text-xs text-slate-500">{fee.notes}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {cycle.exam?.faqs && cycle.exam.faqs.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold text-slate-900">FAQs</h2>
          <div className="space-y-3">
            {cycle.exam.faqs.map((faq, i) => {
              const q = locale === "hi" && faq.q_hi ? faq.q_hi : faq.q;
              const a = locale === "hi" && faq.a_hi ? faq.a_hi : faq.a;
              return (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-slate-900">{q}</p>
                  <p className="mt-1 text-sm text-slate-600">{a}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
