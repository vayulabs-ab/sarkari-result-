import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { defaultOgImage, siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import {
  getAllCategories,
  getBodiesByLevel,
  getClosingSoonCycles,
  getTopExamCycles,
  getUpdatesFeed,
} from "@/lib/data/queries";
import { Hero } from "@/components/Hero";
import { AboutBlurbLong } from "@/components/AboutBlurb";
import { SearchFilterForm } from "@/components/SearchFilterForm";
import { UpdatesFeed3Column } from "@/components/UpdatesFeed3Column";
import { PopularGrid } from "@/components/PopularGrid";
import { BodyIconGrid } from "@/components/BodyIconGrid";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ClosingSoonStrip } from "@/components/ClosingSoonStrip";
import { AdSlot } from "@/components/AdSlot";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const title = `${siteConfig.name} — ${params.locale === "hi" ? "सरकारी रिजल्ट व एग्जाम अपडेट" : "Sarkari Result & Government Exam Updates"}`;
  const description =
    params.locale === "hi"
      ? "SSC, रेलवे, बैंकिंग, UPSC और राज्य PSC परीक्षाओं की अधिसूचना, पाठ्यक्रम, कटऑफ, प्रवेश पत्र और सरकारी रिजल्ट — एक ही जगह पर, हिंदी और अंग्रेज़ी में।"
      : "Latest sarkari result and government exam updates — SSC, Railway, Banking, UPSC, and State PSC notifications, syllabus, cutoffs, and admit cards, verified and bilingual.";

  return {
    title,
    description,
    alternates: { languages: hreflangAlternates("/") },
    openGraph: { title, description, images: [defaultOgImage()] },
    twitter: { title, description, card: "summary_large_image", images: [defaultOgImage().url] },
  };
}

export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;

  const [updates, topCycles, centralBodies, stateBodies, closingSoon, categories] = await Promise.all([
    getUpdatesFeed(15),
    getTopExamCycles(6),
    getBodiesByLevel("central", 8),
    getBodiesByLevel("state", 8),
    getClosingSoonCycles(6),
    getAllCategories(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <Hero locale={locale} />

      <SearchFilterForm locale={locale} />

      <section>
        <h2 className="mb-4 text-lg font-bold text-ink">
          {locale === "hi" ? "जल्द बंद हो रहे हैं" : "Closing Soon"}
        </h2>
        <ClosingSoonStrip cycles={closingSoon} locale={locale} />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-ink">
          {locale === "hi" ? "लोकप्रिय परीक्षाएं" : "Popular Exams"}
        </h2>
        <PopularGrid cycles={topCycles} locale={locale} />
      </section>

      <AdSlot slot="in-content" minHeight={100} />

      <section>
        <h2 className="mb-4 text-lg font-bold text-ink">
          {locale === "hi" ? "नवीनतम अपडेट" : "Latest Updates"}
        </h2>
        <UpdatesFeed3Column updates={updates} locale={locale} showInFeedAdAfter={4} adSlot="home-infeed" />
      </section>

      <section>
        <CategoryGrid
          title={locale === "hi" ? "श्रेणी अनुसार खोजें" : "Browse by Category"}
          categories={categories}
          locale={locale}
        />
      </section>

      <section className="space-y-8">
        <BodyIconGrid
          title={locale === "hi" ? "केंद्रीय संस्थाएं" : "Central Bodies"}
          bodies={centralBodies}
          locale={locale}
          viewAllHref={localizedPath(locale, "/bodies")}
        />
        <BodyIconGrid
          title={locale === "hi" ? "राज्य संस्थाएं" : "State Bodies"}
          bodies={stateBodies}
          locale={locale}
          viewAllHref={localizedPath(locale, "/bodies")}
        />
      </section>

      <section className="border-t border-stone-200 pt-8">
        <AboutBlurbLong locale={locale} />
      </section>
    </div>
  );
}
