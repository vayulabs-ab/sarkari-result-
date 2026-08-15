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
    title: `${title} ${params.locale === "hi" ? "पाठ्यक्रम" : "Syllabus"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}/syllabus`) },
  };
}

export default async function ExamSyllabusPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const syllabus = cycle.exam?.syllabus ?? [];

  return (
    <div className="space-y-6">
      <ExamTabBar cycleId={cycle.id} active="syllabus" locale={locale} />

      {syllabus.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {syllabus.map((subject, i) => {
            const subjectName =
              locale === "hi" && subject.subject_hi ? subject.subject_hi : subject.subject;
            const topics = locale === "hi" && subject.topics_hi ? subject.topics_hi : subject.topics;
            return (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                <h2 className="mb-2 text-sm font-bold text-slate-900">{subjectName}</h2>
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {topics.map((topic, j) => (
                    <li key={j}>{topic}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
