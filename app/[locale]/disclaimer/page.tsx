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
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
        <h1 className="text-2xl font-bold text-ink">अस्वीकरण</h1>
        <p className="text-xs text-ink-muted">अंतिम अपडेट: अगस्त 2026</p>
        <p>
          {siteConfig.name} ({siteConfig.parentCompany}) किसी भी सरकारी विभाग, बोर्ड, आयोग या संगठन — जैसे SSC, UPSC,
          IBPS, रेलवे भर्ती बोर्ड (RRB), या किसी राज्य लोक सेवा आयोग — से संबद्ध, अनुमोदित या समर्थित नहीं है। यह
          एक स्वतंत्र सूचना मंच है।
        </p>
        <h2 className="text-lg font-semibold text-ink">जानकारी का स्रोत</h2>
        <p>
          यह साइट केवल सूचना के उद्देश्य से सार्वजनिक रूप से उपलब्ध आधिकारिक अधिसूचनाओं, वेबसाइटों और स्रोतों से
          जानकारी एकत्र और प्रस्तुत करती है। हम हर अपडेट को सत्यापित करने का प्रयास करते हैं, लेकिन मानवीय त्रुटि या
          स्रोत में देरी के कारण जानकारी में अंतर हो सकता है।
        </p>
        <h2 className="text-lg font-semibold text-ink">कोई गारंटी नहीं</h2>
        <p>
          आवेदन करने, परीक्षा शुल्क जमा करने, या कोई भी करियर-संबंधी निर्णय लेने से पहले कृपया संबंधित आधिकारिक
          वेबसाइट पर जानकारी की पुष्टि अवश्य करें। हम किसी भी त्रुटि, चूक, देरी, या इस साइट पर दी गई जानकारी पर
          निर्भरता से होने वाले किसी भी नुकसान के लिए उत्तरदायी नहीं हैं।
        </p>
        <h2 className="text-lg font-semibold text-ink">बाहरी लिंक</h2>
        <p>
          इस साइट में आधिकारिक सरकारी वेबसाइटों के लिंक शामिल हो सकते हैं। हम इन बाहरी साइटों की सामग्री, उपलब्धता
          या गोपनीयता प्रथाओं के लिए उत्तरदायी नहीं हैं।
        </p>
        <h2 className="text-lg font-semibold text-ink">विज्ञापन</h2>
        <p>यह साइट Google AdSense के माध्यम से तृतीय-पक्ष विज्ञापन प्रदर्शित कर सकती है। विज्ञापित उत्पादों या सेवाओं का {siteConfig.name} द्वारा समर्थन नहीं किया जाता।</p>
        <p>प्रश्नों के लिए {siteConfig.supportEmail} पर संपर्क करें।</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
      <h1 className="text-2xl font-bold text-ink">Disclaimer</h1>
      <p className="text-xs text-ink-muted">Last updated: August 2026</p>
      <p>
        {siteConfig.name} ({siteConfig.parentCompany}) is not affiliated with, endorsed by, or officially connected to
        any government department, board, commission, or organization — including SSC, UPSC, IBPS, Railway
        Recruitment Boards (RRB), or any State Public Service Commission. This is an independent information platform.
      </p>
      <h2 className="text-lg font-semibold text-ink">Source of information</h2>
      <p>
        This site aggregates and presents information from publicly available official notifications, websites, and
        sources for informational purposes only. We try to verify every update, but discrepancies can occur due to
        human error or delays at the source.
      </p>
      <h2 className="text-lg font-semibold text-ink">No guarantee</h2>
      <p>
        Please confirm details on the relevant official website before applying, paying an exam fee, or making any
        career-related decision. We are not liable for any errors, omissions, delays, or losses arising from reliance
        on information provided on this site.
      </p>
      <h2 className="text-lg font-semibold text-ink">External links</h2>
      <p>
        This site may include links to official government websites. We are not responsible for the content,
        availability, or privacy practices of these external sites.
      </p>
      <h2 className="text-lg font-semibold text-ink">Advertising</h2>
      <p>
        This site may display third-party ads through Google AdSense. Products or services advertised are not
        endorsed by {siteConfig.name}.
      </p>
      <p>For questions, contact {siteConfig.supportEmail}.</p>
    </div>
  );
}
