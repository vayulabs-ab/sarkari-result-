import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

export function AboutBlurbLong({ locale }: { locale: Locale }) {
  return (
    <div className="max-w-3xl space-y-3 text-sm text-ink-muted">
      <h2 className="text-base font-semibold text-ink">
        {locale === "hi" ? `${siteConfig.name} के बारे में` : `About ${siteConfig.name}`}
      </h2>
      <p>
        {locale === "hi"
          ? `हर साल लाखों उम्मीदवार सरकारी नौकरी की तैयारी करते हैं, लेकिन सही अधिसूचना ढूंढना अक्सर मुश्किल हो जाता है। ${siteConfig.name}, ${siteConfig.parentCompany} की एक पहल है, जो SSC, रेलवे (RRB), बैंकिंग (IBPS/SBI), UPSC, राज्य PSC और शिक्षक भर्ती जैसी सरकारी परीक्षाओं की अधिसूचना, पात्रता, पाठ्यक्रम, परीक्षा पैटर्न, कटऑफ, एडमिट कार्ड और परिणाम — यानी हर सरकारी रिजल्ट अपडेट — को एक जगह, तेज़ और स्पष्ट रूप में लाती है।`
          : `Millions of candidates track government job openings every year, and finding the right notification shouldn't be the hard part. ${siteConfig.name} is built by ${siteConfig.parentCompany} to bring together SSC, Railway (RRB), Banking (IBPS/SBI), UPSC, State PSC, and teaching recruitment exams — every stage from notification to sarkari result — in one fast, clean place.`}
      </p>
      <p>
        {locale === "hi"
          ? "हम हर अपडेट को आधिकारिक अधिसूचना के विरुद्ध सत्यापित करने की कोशिश करते हैं इससे पहले कि वह फीड में दिखे। किसी भी परीक्षा को फॉलो करें और WhatsApp या Telegram पर नई तारीख़ों, एडमिट कार्ड और परिणाम की सूचना सबसे पहले पाएं।"
          : "We try to verify every update against the official notification before it appears in the feed. Follow any exam to get WhatsApp or Telegram alerts the moment a new date, admit card, or result is announced — no more refreshing ten different websites."}
      </p>
    </div>
  );
}
