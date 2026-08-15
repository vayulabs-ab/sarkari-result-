import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `अस्वीकरण — ${siteConfig.name}` : `Disclaimer — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates("/disclaimer") },
  };
}

export default function DisclaimerPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  if (locale === "hi") {
    return (
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
        <h1 className="text-2xl font-bold text-slate-900">अस्वीकरण</h1>
        <p>
          {siteConfig.name} ({siteConfig.parentCompany}) किसी भी सरकारी विभाग, बोर्ड या संगठन से संबद्ध नहीं है। यह
          साइट केवल सूचना के उद्देश्य से सार्वजनिक रूप से उपलब्ध आधिकारिक स्रोतों से जानकारी एकत्र और प्रस्तुत करती
          है।
        </p>
        <p>
          जबकि हम हर अपडेट को सत्यापित करने का प्रयास करते हैं और स्पष्ट सत्यापन बैज दिखाते हैं, आवेदन करने या
          कोई महत्वपूर्ण निर्णय लेने से पहले कृपया संबंधित आधिकारिक वेबसाइट पर जानकारी की पुष्टि करें। हम किसी भी
          त्रुटि, चूक या देरी के लिए उत्तरदायी नहीं हैं।
        </p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Disclaimer</h1>
      <p>
        {siteConfig.name} ({siteConfig.parentCompany}) is not affiliated with any government department, board, or
        organization. This site aggregates and presents information from publicly available official sources for
        informational purposes only.
      </p>
      <p>
        While we try to verify every update and display a clear verification badge, please confirm details on the
        relevant official website before applying or making any important decision. We are not liable for any
        errors, omissions, or delays.
      </p>
    </div>
  );
}
