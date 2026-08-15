import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `संपर्क करें — ${siteConfig.name}` : `Contact — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates("/contact") },
  };
}

export default function ContactPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">{locale === "hi" ? "संपर्क करें" : "Contact Us"}</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        {locale === "hi"
          ? `किसी अपडेट में त्रुटि दिखी, कोई सुझाव है, या ${siteConfig.parentCompany} से बात करनी है? हमें ईमेल करें:`
          : `Spotted an error in an update, have a suggestion, or want to reach ${siteConfig.parentCompany}? Email us:`}
      </p>
      <a
        href={`mailto:${siteConfig.supportEmail}`}
        className="inline-block rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
      >
        {siteConfig.supportEmail}
      </a>
    </div>
  );
}
