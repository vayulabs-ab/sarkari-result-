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
      <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
        <h1 className="text-2xl font-bold text-ink">गोपनीयता नीति</h1>
        <p className="text-xs text-ink-muted">अंतिम अपडेट: अगस्त 2026</p>
        <p>
          यह गोपनीयता नीति बताती है कि {siteConfig.name} ({siteConfig.parentCompany} का एक उत्पाद) आपकी जानकारी को
          कैसे एकत्र, उपयोग, संग्रहीत और सुरक्षित करता है। {siteConfig.name} का उपयोग करके, आप इस नीति में बताई गई
          प्रथाओं से सहमत होते हैं।
        </p>
        <h2 className="text-lg font-semibold text-ink">हम क्या एकत्र करते हैं</h2>
        <p>
          जब आप किसी परीक्षा या संस्था पेज को फॉलो करने के लिए साइन इन करते हैं, तो हम केवल आपका WhatsApp नंबर या
          Telegram चैट ID संग्रहीत करते हैं, ताकि आपको अलर्ट भेजे जा सकें। हम कोई ईमेल पता, पासवर्ड, या भुगतान
          जानकारी एकत्र नहीं करते — साइन-इन पूरी तरह OTP आधारित है। हम अनाम, एकत्रित पेज-व्यू आंकड़े भी रिकॉर्ड करते
          हैं (जैसे कौन सी परीक्षा पेज कितनी बार देखी गई) ताकि लोकप्रिय परीक्षाओं को उजागर किया जा सके — इसमें कोई
          व्यक्तिगत पहचान जानकारी शामिल नहीं होती।
        </p>
        <h2 className="text-lg font-semibold text-ink">डेटा का उपयोग कैसे होता है</h2>
        <p>
          आपका संपर्क विवरण केवल उन परीक्षाओं के लिए सूचनाएं भेजने के लिए उपयोग किया जाता है जिन्हें आपने फॉलो
          किया है। हम आपका डेटा किसी तीसरे पक्ष को विज्ञापन उद्देश्यों के लिए नहीं बेचते या किराए पर नहीं देते। डेटा
          Supabase (हमारे डेटाबेस प्रदाता) पर एन्क्रिप्टेड रूप में संग्रहीत है और उद्योग-मानक सुरक्षा प्रथाओं द्वारा
          सुरक्षित है।
        </p>
        <h2 className="text-lg font-semibold text-ink">सूचनाएं</h2>
        <p>
          यदि आप किसी परीक्षा को फॉलो करते हैं, तो हम आपको WhatsApp या Telegram के माध्यम से अपडेट, समय-सीमा
          अनुस्मारक, एडमिट कार्ड और परिणाम की सूचनाएं भेज सकते हैं। आप किसी भी समय किसी परीक्षा को अनफॉलो करके ये
          सूचनाएं बंद कर सकते हैं।
        </p>
        <h2 className="text-lg font-semibold text-ink">कुकीज़ और विज्ञापन</h2>
        <p>
          यह साइट Google AdSense के माध्यम से विज्ञापन दिखा सकती है। Google और उसके साझेदार कुकीज़ का उपयोग विज्ञापनों
          को वैयक्तिकृत करने के लिए कर सकते हैं, जो आपकी इस साइट और अन्य साइटों पर की गई पिछली विज़िट पर आधारित हो
          सकते हैं। आप{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-dark underline">
            Google विज्ञापन सेटिंग्स
          </a>{" "}
          में विज्ञापन वैयक्तिकरण को बंद कर सकते हैं।
        </p>
        <h2 className="text-lg font-semibold text-ink">आपके अधिकार</h2>
        <p>
          आप किसी भी समय हमें ईमेल करके अपना संग्रहीत संपर्क विवरण हटाने का अनुरोध कर सकते हैं। हम उचित समय-सीमा
          के भीतर अनुरोध को पूरा करेंगे।
        </p>
        <h2 className="text-lg font-semibold text-ink">बच्चों की गोपनीयता</h2>
        <p>यह साइट सामान्य दर्शकों के लिए है और जानबूझकर 13 वर्ष से कम आयु के बच्चों से जानकारी एकत्र नहीं करती।</p>
        <h2 className="text-lg font-semibold text-ink">इस नीति में बदलाव</h2>
        <p>हम समय-समय पर इस नीति को अपडेट कर सकते हैं। महत्वपूर्ण बदलावों की सूचना इसी पेज पर दी जाएगी।</p>
        <h2 className="text-lg font-semibold text-ink">संपर्क</h2>
        <p>गोपनीयता संबंधी प्रश्नों के लिए हमें {siteConfig.supportEmail} पर ईमेल करें।</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm mx-auto max-w-3xl space-y-4 px-4 py-8 text-ink">
      <h1 className="text-2xl font-bold text-ink">Privacy Policy</h1>
      <p className="text-xs text-ink-muted">Last updated: August 2026</p>
      <p>
        This Privacy Policy explains how {siteConfig.name}, a product of {siteConfig.parentCompany}, collects, uses,
        stores, and protects your information. By using {siteConfig.name}, you agree to the practices described in
        this policy.
      </p>
      <h2 className="text-lg font-semibold text-ink">What we collect</h2>
      <p>
        When you sign in to follow an exam or body page, we store only your WhatsApp number or Telegram chat ID, so
        we can deliver alerts to you. We do not collect email addresses, passwords, or payment information — sign-in
        is entirely OTP-based. We also record anonymous, aggregated page-view counts (e.g. how many times an exam
        page was viewed) to surface popular exams; this contains no personally identifying information.
      </p>
      <h2 className="text-lg font-semibold text-ink">How data is used</h2>
      <p>
        Your contact details are used solely to send notifications for the exams you&rsquo;ve chosen to follow. We do not
        sell or rent your data to any third party for advertising purposes. Data is stored on Supabase (our database
        provider) and protected using industry-standard security practices.
      </p>
      <h2 className="text-lg font-semibold text-ink">Notifications</h2>
      <p>
        If you follow an exam, we may send you updates, deadline reminders, admit card releases, and result
        announcements via WhatsApp or Telegram. You can stop these notifications at any time by unfollowing the exam.
      </p>
      <h2 className="text-lg font-semibold text-ink">Cookies and advertising</h2>
      <p>
        This site may show ads through Google AdSense. Google and its partners may use cookies to serve ads based on
        your prior visits to this and other websites. You can opt out of personalized advertising in your{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-dark underline">
          Google Ad Settings
        </a>
        .
      </p>
      <h2 className="text-lg font-semibold text-ink">Your rights</h2>
      <p>
        You may request deletion of your stored contact details at any time by emailing us. We will action the
        request within a reasonable timeframe.
      </p>
      <h2 className="text-lg font-semibold text-ink">Children&rsquo;s privacy</h2>
      <p>This site is intended for a general audience and does not knowingly collect information from children under 13.</p>
      <h2 className="text-lg font-semibold text-ink">Changes to this policy</h2>
      <p>We may update this policy from time to time. Material changes will be reflected on this page.</p>
      <h2 className="text-lg font-semibold text-ink">Contact</h2>
      <p>For privacy questions, email us at {siteConfig.supportEmail}.</p>
    </div>
  );
}
