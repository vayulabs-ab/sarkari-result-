import type { Metadata } from "next";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getKeyDatesForMonth } from "@/lib/data/queries";
import { MonthCalendar } from "@/components/MonthCalendar";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `परीक्षा कैलेंडर — ${siteConfig.name}` : `Exam Calendar — ${siteConfig.name}`,
    description:
      params.locale === "hi"
        ? "महीने के अनुसार आगामी सरकारी परीक्षा तिथियां और समय-सीमाएं देखें।"
        : "Browse upcoming government exam dates and deadlines month by month.",
    alternates: { languages: hreflangAlternates("/calendar") },
  };
}

export default async function CalendarPage({
  params,
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { y?: string; m?: string };
}) {
  const locale = params.locale;
  const dict = getDictionary(locale);

  const now = new Date();
  const year = searchParams.y ? Number(searchParams.y) : now.getFullYear();
  const month = searchParams.m ? Number(searchParams.m) : now.getMonth() + 1;

  const items = await getKeyDatesForMonth(year, month);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">{dict.nav.calendar}</h1>
      <MonthCalendar year={year} month={month} items={items} locale={locale} basePath="/calendar" />
    </div>
  );
}
