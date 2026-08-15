import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

export function AboutBlurbShort({ locale }: { locale: Locale }) {
  return (
    <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
      {locale === "hi"
        ? `${siteConfig.name} भारत की सरकारी परीक्षाओं की जानकारी को तेज़, स्पष्ट और द्विभाषी बनाता है — अधिसूचना से लेकर परिणाम तक, एक ही जगह पर।`
        : `${siteConfig.name} brings together every stage of a government exam — notification to result — in one fast, clean, bilingual place.`}
    </p>
  );
}

export function AboutBlurbLong({ locale }: { locale: Locale }) {
  return (
    <div className="max-w-3xl space-y-3 text-sm text-slate-600">
      <h2 className="text-base font-semibold text-slate-900">
        {locale === "hi" ? `${siteConfig.name} के बारे में` : `About ${siteConfig.name}`}
      </h2>
      <p>
        {locale === "hi"
          ? `${siteConfig.name}, ${siteConfig.parentCompany} की एक पहल है, जो भारत भर की सरकारी परीक्षाओं — अधिसूचना, पात्रता, पाठ्यक्रम, परीक्षा पैटर्न, कटऑफ, प्रवेश पत्र और परिणाम — की जानकारी को सत्यापित स्रोतों से एकत्र कर एक भरोसेमंद, तेज़ और द्विभाषी मंच पर प्रस्तुत करता है।`
          : `${siteConfig.name} is built by ${siteConfig.parentCompany} to make information about Indian government exams — notifications, eligibility, syllabus, exam pattern, cutoffs, admit cards, and results — fast to find, verified against official sources, and available in both English and Hindi.`}
      </p>
      <p>
        {locale === "hi"
          ? "हम हर अपडेट को सत्यापित करने की कोशिश करते हैं और स्पष्ट रूप से बताते हैं कि कौन सी जानकारी सत्यापित है और कौन सी अभी लंबित है।"
          : "Every update carries a verification badge, so you always know whether information is confirmed against the official source or still pending confirmation."}
      </p>
    </div>
  );
}
