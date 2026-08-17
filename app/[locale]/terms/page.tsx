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
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
        <h1 className="text-2xl font-bold text-ink">नियम व शर्तें</h1>
        <p className="text-xs text-ink-muted">अंतिम अपडेट: अगस्त 2026</p>
        <p>{siteConfig.name} ({siteConfig.parentCompany} का एक उत्पाद) का उपयोग करके, आप निम्नलिखित शर्तों से सहमत होते हैं:</p>
        <h2 className="text-lg font-semibold text-ink">सेवा का विवरण</h2>
        <p>
          {siteConfig.name} सार्वजनिक रूप से उपलब्ध आधिकारिक स्रोतों से सरकारी परीक्षा अधिसूचनाओं, तिथियों, एडमिट
          कार्ड, उत्तर कुंजी और परिणामों की जानकारी एकत्र और प्रस्तुत करता है। यह किसी भी सरकारी विभाग या परीक्षा
          आयोजक संस्था का आधिकारिक प्रतिनिधि नहीं है।
        </p>
        <h2 className="text-lg font-semibold text-ink">जानकारी की सटीकता</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>यहां दी गई जानकारी केवल सूचना के उद्देश्य से है और आधिकारिक अधिसूचना का विकल्प नहीं है।</li>
          <li>आवेदन करने, परीक्षा में शामिल होने, या कोई महत्वपूर्ण निर्णय लेने से पहले हमेशा संबंधित आधिकारिक वेबसाइट पर जानकारी की पुष्टि करें।</li>
          <li>हम त्रुटियों को सुधारने का प्रयास करते हैं, लेकिन किसी भी देरी, चूक या गलती के लिए उत्तरदायी नहीं हैं।</li>
        </ul>
        <h2 className="text-lg font-semibold text-ink">खाता और फॉलो सुविधा</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>फॉलो सुविधा का उपयोग करने के लिए आपको एक मान्य WhatsApp या Telegram संपर्क सत्यापित करना होगा।</li>
          <li>आप गलत जानकारी प्रदान न करने और खाते का दुरुपयोग न करने के लिए सहमत होते हैं।</li>
        </ul>
        <h2 className="text-lg font-semibold text-ink">बौद्धिक संपदा</h2>
        <p>इस साइट का डिज़ाइन, लेआउट और मूल सामग्री {siteConfig.parentCompany} की संपत्ति है। परीक्षा-संबंधी तथ्यात्मक जानकारी सार्वजनिक आधिकारिक स्रोतों से ली गई है।</p>
        <h2 className="text-lg font-semibold text-ink">दायित्व की सीमा</h2>
        <p>{siteConfig.name} और {siteConfig.parentCompany} किसी भी अप्रत्यक्ष, आकस्मिक या परिणामी क्षति के लिए उत्तरदायी नहीं होंगे जो इस साइट के उपयोग से उत्पन्न हो सकती है।</p>
        <h2 className="text-lg font-semibold text-ink">शर्तों में बदलाव</h2>
        <p>हम बिना पूर्व सूचना के सामग्री, सुविधाओं या इन शर्तों को बदलने का अधिकार सुरक्षित रखते हैं। निरंतर उपयोग संशोधित शर्तों की स्वीकृति माना जाएगा।</p>
        <h2 className="text-lg font-semibold text-ink">शासी कानून</h2>
        <p>ये शर्तें भारत के कानूनों के अनुसार शासित होंगी।</p>
        <p>प्रश्नों के लिए {siteConfig.supportEmail} पर संपर्क करें।</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
      <h1 className="text-2xl font-bold text-ink">Terms &amp; Conditions</h1>
      <p className="text-xs text-ink-muted">Last updated: August 2026</p>
      <p>By using {siteConfig.name}, a product of {siteConfig.parentCompany}, you agree to the following terms:</p>
      <h2 className="text-lg font-semibold text-ink">About the service</h2>
      <p>
        {siteConfig.name} aggregates and presents government exam notifications, dates, admit cards, answer keys, and
        results from publicly available official sources. It is not an official representative of any government
        department or exam-conducting body.
      </p>
      <h2 className="text-lg font-semibold text-ink">Accuracy of information</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Information on this site is for informational purposes only and does not replace the official notification.</li>
        <li>Always confirm details on the relevant official website before applying, appearing for an exam, or making any important decision.</li>
        <li>We work to correct errors promptly but are not liable for any delay, omission, or mistake.</li>
      </ul>
      <h2 className="text-lg font-semibold text-ink">Accounts and the follow feature</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Using the follow feature requires verifying a valid WhatsApp or Telegram contact.</li>
        <li>You agree not to provide false information or misuse your account.</li>
      </ul>
      <h2 className="text-lg font-semibold text-ink">Intellectual property</h2>
      <p>
        This site&rsquo;s design, layout, and original content are the property of {siteConfig.parentCompany}. Exam-related
        factual information is sourced from public official sources.
      </p>
      <h2 className="text-lg font-semibold text-ink">Limitation of liability</h2>
      <p>
        {siteConfig.name} and {siteConfig.parentCompany} are not liable for any indirect, incidental, or consequential
        damages arising from use of this site.
      </p>
      <h2 className="text-lg font-semibold text-ink">Changes to these terms</h2>
      <p>We reserve the right to change content, features, or these terms without prior notice. Continued use constitutes acceptance of the revised terms.</p>
      <h2 className="text-lg font-semibold text-ink">Governing law</h2>
      <p>These terms are governed by the laws of India.</p>
      <p>For questions, contact {siteConfig.supportEmail}.</p>
    </div>
  );
}
