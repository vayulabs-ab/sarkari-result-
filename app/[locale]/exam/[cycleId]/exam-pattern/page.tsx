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

  // exams.pattern/fees/faqs are nullable jsonb columns filled in by the
  // enrichment pipeline — most exams haven't been processed yet, so these
  // come back null (or occasionally a non-array placeholder) far more often
  // than they come back populated. Array.isArray guards against calling
  // .map() on anything but a real array, not just null/undefined.
  const rawPattern = cycle.exam?.pattern;
  const pattern = Array.isArray(rawPattern) ? rawPattern : [];
  const rawFees = cycle.exam?.fees;
  const fees = Array.isArray(rawFees) ? rawFees : [];
  const rawFaqs = cycle.exam?.faqs;
  const faqs = Array.isArray(rawFaqs) ? rawFaqs : [];

  return (
    <div className="space-y-8">
      <ExamTabBar cycleId={cycle.id} active="pattern" locale={locale} />

      {pattern.length === 0 ? (
        <p className="text-sm text-ink-muted">{dict.common.noData}</p>
      ) : (
        <div className="space-y-6">
          {pattern.map((stage, i) => {
            const stageName = locale === "hi" && stage.stage_name_hi ? stage.stage_name_hi : stage.stage_name;
            return (
              <div key={i} className="rounded-xl border border-stone-200 bg-white p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-ink">{stageName}</h2>
                  <div className="flex gap-3 text-xs text-ink-muted">
                    {stage.duration_minutes != null && (
                      <span>{stage.duration_minutes} {locale === "hi" ? "मिनट" : "min"}</span>
                    )}
                    {stage.total_marks != null && (
                      <span>{stage.total_marks} {locale === "hi" ? "अंक" : "marks"}</span>
                    )}
                  </div>
                </div>

                {Array.isArray(stage.sections) && stage.sections.length > 0 && (
                  <div className="overflow-hidden rounded-lg border border-stone-100">
                    <table className="w-full text-sm">
                      <thead className="bg-stone-50 text-xs uppercase text-ink-muted">
                        <tr>
                          <th className="px-3 py-2 text-left">{locale === "hi" ? "विषय" : "Section"}</th>
                          <th className="px-3 py-2 text-right">{locale === "hi" ? "प्रश्न" : "Questions"}</th>
                          <th className="px-3 py-2 text-right">{locale === "hi" ? "अंक" : "Marks"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stage.sections.map((section, j) => (
                          <tr key={j} className={j % 2 === 0 ? "bg-white" : "bg-stone-50"}>
                            <td className="px-3 py-2 text-ink">{section.name}</td>
                            <td className="px-3 py-2 text-right text-ink-muted">{section.questions}</td>
                            <td className="px-3 py-2 text-right text-ink-muted">{section.marks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {stage.negative_marking_note && (
                  <p className="mt-2 text-xs text-ink-muted">{stage.negative_marking_note}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {fees.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">{locale === "hi" ? "आवेदन शुल्क" : "Application Fee"}</h2>
          <div className="overflow-hidden rounded-xl border border-stone-200">
            <table className="w-full text-sm">
              <tbody>
                {fees.map((fee, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-stone-50"}>
                    <td className="px-4 py-2.5 text-ink">{fee.category}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-ink">₹{fee.amount}</td>
                    {fee.notes && <td className="px-4 py-2.5 text-right text-xs text-ink-muted">{fee.notes}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {faqs.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const q = locale === "hi" && faq.q_hi ? faq.q_hi : faq.q;
              const a = locale === "hi" && faq.a_hi ? faq.a_hi : faq.a;
              return (
                <div key={i} className="rounded-xl border border-stone-200 bg-white p-4">
                  <p className="text-sm font-semibold text-ink">{q}</p>
                  <p className="mt-1 text-sm text-ink-muted">{a}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
