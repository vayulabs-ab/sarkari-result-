import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `नियम व शर्तें — ${siteConfig.name}` : `Terms & Conditions — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates("/terms") },
  };
}

export default function TermsPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  if (locale === "hi") {
    return (
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
        <h1 className="text-2xl font-bold text-slate-900">नियम व शर्तें</h1>
        <p>{siteConfig.name} का उपयोग करके, आप निम्नलिखित शर्तों से सहमत होते हैं:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>यहां दी गई जानकारी केवल सूचना के उद्देश्य से है और आधिकारिक अधिसूचना का विकल्प नहीं है।</li>
          <li>फॉलो सुविधा का उपयोग करने के लिए आपको एक मान्य WhatsApp, SMS या Telegram संपर्क सत्यापित करना होगा।</li>
          <li>हम बिना पूर्व सूचना के सामग्री, सुविधाओं या शर्तों को बदलने का अधिकार सुरक्षित रखते हैं।</li>
          <li>आप इस साइट का उपयोग केवल वैध उद्देश्यों के लिए करने के लिए सहमत हैं।</li>
        </ul>
        <p>प्रश्नों के लिए {siteConfig.supportEmail} पर संपर्क करें।</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Terms &amp; Conditions</h1>
      <p>By using {siteConfig.name}, you agree to the following terms:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Information on this site is for informational purposes only and does not replace the official notification.</li>
        <li>Using the follow feature requires verifying a valid WhatsApp, SMS, or Telegram contact.</li>
        <li>We reserve the right to change content, features, or these terms without prior notice.</li>
        <li>You agree to use this site only for lawful purposes.</li>
      </ul>
      <p>For questions, contact {siteConfig.supportEmail}.</p>
    </div>
  );
}
