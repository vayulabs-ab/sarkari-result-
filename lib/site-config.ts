export const siteConfig = {
  name: "ExamSafar",
  tagline: "Govt exam updates, verified.",
  parentCompany: "Vayulabs",
  domain: "sarkariresultsafar.com",
  supportEmail: "vayulabsab@gmail.com",
  defaultLocale: "en" as const,
  locales: ["en", "hi"] as const,
};

export type Locale = (typeof siteConfig.locales)[number];

/**
 * Canonical site origin. Reads NEXT_PUBLIC_SITE_URL when set (e.g. for
 * preview deployments or before the final domain is fully cut over),
 * otherwise falls back to the production domain above.
 */
export function siteUrl(path: string = "/"): string {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || `https://${siteConfig.domain}`).replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The branded default OG/Twitter image — every page that overrides `openGraph` should spread this in. */
export function defaultOgImage() {
  return {
    url: siteUrl("/og-default.png"),
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  };
}
