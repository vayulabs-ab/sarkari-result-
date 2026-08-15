import { siteConfig, siteUrl, type Locale } from "@/lib/site-config";

export const locales = siteConfig.locales;
export const defaultLocale: Locale = siteConfig.defaultLocale;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Builds the visible URL path for a given locale + unprefixed path segment.
 * English has no visible prefix; Hindi is prefixed with /hi.
 */
export function localizedPath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const normalized = clean === "/" ? "" : clean;
  if (locale === defaultLocale) return normalized === "" ? "/" : normalized;
  return `/hi${normalized === "" ? "" : normalized}`;
}

export function localizedUrl(locale: Locale, path: string): string {
  return siteUrl(localizedPath(locale, path));
}

/**
 * Returns the hreflang alternates map for a given unprefixed path, to be
 * spread into Next.js `metadata.alternates.languages`.
 */
export function hreflangAlternates(path: string): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const locale of locales) {
    alternates[locale] = localizedUrl(locale, path);
  }
  alternates["x-default"] = localizedUrl(defaultLocale, path);
  return alternates;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "hi" : "en";
}
