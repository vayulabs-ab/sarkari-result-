import Image from "next/image";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="flex flex-col items-center space-y-4 py-4 text-center">
      <Image src="/logo-hero.svg" alt={siteConfig.name} width={96} height={96} className="rounded-2xl shadow-sm" priority />
      <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">{siteConfig.name}</h1>
      <p className="font-heading text-base font-semibold text-primary sm:text-lg">
        {locale === "hi" ? "सरकारी परीक्षा अपडेट, सत्यापित।" : siteConfig.tagline}
      </p>
      <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
        {locale === "hi"
          ? "सरकारी परीक्षा अपडेट के लिए आपकी एक ही मंज़िल — SSC CGL, SSC CHSL, UPSC सिविल सेवा, रेलवे RRB NTPC, IBPS PO व Clerk, राज्य PSC परीक्षाएं (MPPSC, UPPSC, RPSC), और शिक्षक भर्ती अभियान। पाएं सत्यापित सूचनाएं, एडमिट कार्ड अलर्ट, उत्तर कुंजी और परिणाम — कहीं और से ज़्यादा तेज़, स्पष्ट और भरोसेमंद, हिंदी और अंग्रेज़ी दोनों में।"
          : "Your one-stop destination for Sarkari exam updates — SSC CGL, SSC CHSL, UPSC Civil Services, Railway RRB NTPC, IBPS PO & Clerk, State PSC exams (MPPSC, UPPSC, RPSC), and teacher recruitment drives. Get verified notifications, admit card alerts, answer keys, and results — faster, cleaner, and more trustworthy than anywhere else, in English and Hindi."}
      </p>
    </section>
  );
}
