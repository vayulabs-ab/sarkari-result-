import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { AboutBlurbLong } from "@/components/AboutBlurb";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `हमारे बारे में — ${siteConfig.name}` : `About — ${siteConfig.name}`,
    alternates: { languages: hreflangAlternates("/about") },
  };
}

export default function AboutPage({ params }: { params: { locale: Locale } }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <AboutBlurbLong locale={params.locale} />
    </div>
  );
}
