import type { Metadata } from "next";
import Script from "next/script";
import { isLocale, locales } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { siteConfig, siteUrl } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdSlot } from "@/components/AdSlot";

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const defaultTitle = `${siteConfig.name} — Government Exam Updates`;
const defaultDescription =
  "Notifications, syllabus, cutoffs, admit cards, and results for government exams across India — fast, verified, and bilingual.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: defaultTitle,
  description: defaultDescription,
  openGraph: {
    siteName: siteConfig.name,
    type: "website",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;

  return (
    <>
      <Header locale={locale} />
      <div className="mx-auto w-full max-w-6xl px-4 pt-2">
        <AdSlot slot="header-banner" minHeight={90} />
      </div>
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
      {ADSENSE_CLIENT_ID && (
        <Script
          async
          strategy="lazyOnload"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
