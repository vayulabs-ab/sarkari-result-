import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { hreflangAlternates, localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { getAllBodiesWithCounts } from "@/lib/data/queries";

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === "hi" ? `सभी संस्थाएं — ${siteConfig.name}` : `All Bodies — ${siteConfig.name}`,
    description:
      params.locale === "hi"
        ? "SSC, RRB, UPSC सहित सभी परीक्षा आयोजक संस्थाओं की सूची।"
        : "Directory of every exam-conducting body — SSC, RRB, UPSC, state PSCs, and more.",
    alternates: { languages: hreflangAlternates("/bodies") },
  };
}

export default async function BodiesPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = getDictionary(locale);
  const bodies = await getAllBodiesWithCounts();

  const central = bodies.filter((b) => b.level === "central");
  const state = bodies.filter((b) => b.level === "state");

  const renderGroup = (title: string, group: typeof bodies) => (
    <div>
      <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
      {group.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {group.map((body) => (
            <Link
              key={body.slug}
              href={localizedPath(locale, `/body/${body.slug}`)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: body.color }}
              >
                {body.short_name.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {withFallback(locale, body.name, body.name_hi)}
                </p>
                <p className="text-xs text-slate-500">
                  {body.activeCount} {dict.common.active.toLowerCase()} · {body.upcomingCount}{" "}
                  {dict.common.upcoming.toLowerCase()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">{dict.nav.bodies}</h1>
      {renderGroup(locale === "hi" ? "केंद्रीय संस्थाएं" : "Central Bodies", central)}
      {renderGroup(locale === "hi" ? "राज्य संस्थाएं" : "State Bodies", state)}
    </div>
  );
}
