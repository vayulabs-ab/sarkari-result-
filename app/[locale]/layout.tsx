import type { Metadata } from "next";
import Script from "next/script";
import { isLocale, locales } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { defaultOgImage, siteConfig, siteUrl } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdSlot } from "@/components/AdSlot";
import { BottomTabBar } from "@/components/BottomTabBar";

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
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: siteConfig.name,
    type: "website",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage()],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage().url],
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
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer locale={locale} />
      <BottomTabBar locale={locale} />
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
