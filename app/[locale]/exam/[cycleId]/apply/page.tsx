import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getExamCycleById, getKeyDatesForCycle, getLinksForCycle } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";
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
    title: `${title} — ${params.locale === "hi" ? "आवेदन कैसे करें" : "How to Apply"} — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates(`/exam/${params.cycleId}/apply`) },
  };
}

export default async function ExamApplyPage({
  params,
}: {
  params: { locale: Locale; cycleId: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const cycle = await getExamCycleById(params.cycleId);
  if (!cycle) notFound();

  const [keyDates, applyLinks] = await Promise.all([
    getKeyDatesForCycle(cycle.id),
    getLinksForCycle(cycle.id, ["apply"]),
  ]);
  const deadline = keyDates.find((k) => k.is_deadline) ?? null;
  const bodyName = cycle.body ? withFallback(locale, cycle.body.name, cycle.body.name_hi) : "";
  // The per-notice apply link is more specific/current than the cycle-level
  // apply_url when both exist.
  const applyUrl = applyLinks[0]?.url ?? cycle.apply_url;

  return (
    <div className="space-y-6">
      <ExamTabBar cycleId={cycle.id} active="apply" locale={locale} />

      <div className="max-w-2xl space-y-4">
        {cycle.apply_note ? (
          <p className="text-sm leading-relaxed text-ink">
            {withFallback(locale, cycle.apply_note, null)}
          </p>
        ) : (
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
            <li>
              {locale === "hi"
                ? `${bodyName} की आधिकारिक वेबसाइट पर जाएं और भर्ती/करियर सेक्शन में "${withFallback(
                    locale,
                    cycle.title,
                    cycle.title_hi
                  )}" के लिए लिंक खोजें।`
                : `Visit the ${bodyName} official website and find the notification link for "${withFallback(
                    locale,
                    cycle.title,
                    cycle.title_hi
                  )}" under the recruitment/careers section.`}
            </li>
            <li>
              {locale === "hi"
                ? "अधिसूचना पूरी तरह पढ़ें — पात्रता, आयु सीमा और आवेदन शुल्क की जांच करें।"
                : "Read the full notification — check eligibility, age limit, and application fee."}
            </li>
            <li>
              {locale === "hi"
                ? "नया पंजीकरण करें (यदि आवश्यक हो), फिर फॉर्म भरें और आवश्यक दस्तावेज़ अपलोड करें।"
                : "Register as a new candidate (if required), then fill the form and upload the required documents."}
            </li>
            <li>
              {locale === "hi"
                ? "आवेदन शुल्क का भुगतान करें और भविष्य के संदर्भ के लिए पावती/फॉर्म का प्रिंटआउट लें।"
                : "Pay the application fee and download/print the confirmation for your records."}
            </li>
            {deadline && (
              <li className="font-semibold text-primary-dark">
                {locale === "hi" ? "अंतिम तिथि से पहले जमा करें: " : "Submit before the deadline: "}
                {formatDate(deadline.date, locale, deadline.precision)}
              </li>
            )}
          </ol>
        )}

        {applyUrl && (
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-block rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-95"
          >
            {dict.common.applyNow} →
          </a>
        )}
      </div>
    </div>
  );
}
