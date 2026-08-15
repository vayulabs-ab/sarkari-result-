import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `गोपनीयता नीति — ${siteConfig.name}` : `Privacy Policy — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates("/privacy-policy") },
  };
}

export default function PrivacyPolicyPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  if (locale === "hi") {
    return (
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
        <h1 className="text-2xl font-bold text-slate-900">गोपनीयता नीति</h1>
        <p>यह गोपनीयता नीति बताती है कि {siteConfig.name} ({siteConfig.parentCompany} का एक उत्पाद) आपकी जानकारी को कैसे एकत्र, उपयोग और सुरक्षित करता है।</p>
        <h2 className="text-lg font-semibold text-slate-900">हम क्या एकत्र करते हैं</h2>
        <p>जब आप किसी परीक्षा या संस्था पेज को फॉलो करने के लिए साइन इन करते हैं, तो हम आपका WhatsApp/SMS नंबर या Telegram चैट ID संग्रहीत करते हैं। हम कोई ईमेल या पासवर्ड एकत्र नहीं करते। हम अनाम पेज-व्यू आंकड़े भी एकत्र करते हैं ताकि लोकप्रिय परीक्षाओं को उजागर किया जा सके।</p>
        <h2 className="text-lg font-semibold text-slate-900">सूचनाएं</h2>
        <p>यदि आप किसी परीक्षा को फॉलो करते हैं, तो हम आपको WhatsApp, SMS या Telegram के माध्यम से अपडेट और समय-सीमा अनुस्मारक भेज सकते हैं।</p>
        <h2 className="text-lg font-semibold text-slate-900">विज्ञापन</h2>
        <p>यह साइट Google AdSense के माध्यम से विज्ञापन दिखा सकती है, जो कुकीज़ का उपयोग कर सकता है। आप Google के विज्ञापन सेटिंग्स में विज्ञापन वैयक्तिकरण प्रबंधित कर सकते हैं।</p>
        <h2 className="text-lg font-semibold text-slate-900">संपर्क</h2>
        <p>प्रश्नों के लिए हमें {siteConfig.supportEmail} पर ईमेल करें।</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Privacy Policy</h1>
      <p>
        This Privacy Policy explains how {siteConfig.name}, a product of {siteConfig.parentCompany}, collects, uses,
        and protects your information.
      </p>
      <h2 className="text-lg font-semibold text-slate-900">What we collect</h2>
      <p>
        When you sign in to follow an exam or body page, we store your WhatsApp/SMS number or Telegram chat ID. We do
        not collect email addresses or passwords. We also collect anonymous page-view counts to surface popular
        exams.
      </p>
      <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
      <p>If you follow an exam, we may send you updates and deadline reminders via WhatsApp, SMS, or Telegram.</p>
      <h2 className="text-lg font-semibold text-slate-900">Advertising</h2>
      <p>
        This site may show ads via Google AdSense, which may use cookies. You can manage ad personalization in your
        Google Ad Settings.
      </p>
      <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
      <p>For questions, email us at {siteConfig.supportEmail}.</p>
    </div>
  );
}
