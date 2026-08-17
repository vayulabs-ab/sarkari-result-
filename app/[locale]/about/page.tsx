import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { defaultOgImage, siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { AboutBlurbLong } from "@/components/AboutBlurb";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const description =
    params.locale === "hi"
      ? `${siteConfig.name} के बारे में जानें — कैसे हम SSC, रेलवे, बैंकिंग, UPSC और राज्य PSC परीक्षाओं की जानकारी सत्यापित और प्रस्तुत करते हैं।`
      : `Learn about ${siteConfig.name} — how we verify and present SSC, Railway, Banking, UPSC, and State PSC exam updates.`;
  return {
    title: params.locale === "hi" ? `हमारे बारे में — ${siteConfig.name}` : `About — ${siteConfig.name}`,
    description,
    alternates: { languages: hreflangAlternates("/about") },
    openGraph: { description, images: [defaultOgImage()] },
  };
}

export default function AboutPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <h1 className="text-2xl font-bold text-ink">
        {locale === "hi" ? `${siteConfig.name} के बारे में` : `About ${siteConfig.name}`}
      </h1>

      <AboutBlurbLong locale={locale} />

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-ink">
          {locale === "hi" ? "हम क्या कवर करते हैं" : "What we cover"}
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          {locale === "hi"
            ? "SSC (CGL, CHSL, MTS, GD), रेलवे RRB (NTPC, Group D, ALP), बैंकिंग (IBPS PO/Clerk, SBI), UPSC सिविल सेवा व अन्य परीक्षाएं, राज्य लोक सेवा आयोग (MPPSC, UPPSC, RPSC सहित), और शिक्षक भर्ती परीक्षाएं — हर परीक्षा के लिए हम अधिसूचना से लेकर परिणाम तक हर चरण को ट्रैक करते हैं: पात्रता, पाठ्यक्रम, परीक्षा पैटर्न, आवेदन तिथियां, प्रवेश पत्र, उत्तर कुंजी, कटऑफ और अंतिम परिणाम।"
            : "SSC (CGL, CHSL, MTS, GD), Railway RRB (NTPC, Group D, ALP), Banking (IBPS PO/Clerk, SBI), UPSC Civil Services and other exams, State Public Service Commissions (including MPPSC, UPPSC, RPSC), and teacher recruitment exams — for every exam we track each stage from notification to result: eligibility, syllabus, exam pattern, application dates, admit cards, answer keys, cutoffs, and final results."}
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-ink">
          {locale === "hi" ? "हम कैसे सत्यापित करते हैं" : "How we verify"}
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          {locale === "hi"
            ? "हमारी टीम और स्वचालित सिस्टम हर अपडेट को संबंधित सरकारी विभाग या संस्था की आधिकारिक अधिसूचना, वेबसाइट या Telegram/WhatsApp चैनल के विरुद्ध क्रॉस-चेक करते हैं। हम मूल स्रोत का लिंक हमेशा उपलब्ध कराते हैं ताकि आप स्वयं भी पुष्टि कर सकें।"
            : "Our team and automated systems cross-check every update against the relevant department or body's official notification, website, or Telegram/WhatsApp channel. We always provide a link to the original source so you can verify it yourself too."}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-ink">
          {locale === "hi" ? "सवाल या सुझाव?" : "Questions or feedback?"}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          {locale === "hi"
            ? "किसी अपडेट में त्रुटि दिखी या कोई सुझाव है? हमसे संपर्क करें।"
            : "Spotted an error in an update, or have a suggestion? Get in touch."}
        </p>
        <Link
          href={localizedPath(locale, "/contact")}
          className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          {locale === "hi" ? "संपर्क करें" : "Contact us"} →
        </Link>
      </div>
    </div>
  );
}
