export const siteConfig = {
  name: "MeraSafar",
  parentCompany: "Vayulabs",
  domain: "merasafar.in", // placeholder — update when finalized
  supportEmail: "contact@merasafar.in", // placeholder
  defaultLocale: "en" as const,
  locales: ["en", "hi"] as const,
};

export type Locale = (typeof siteConfig.locales)[number];

export function siteUrl(path: string = "/"): string {
  const base = `https://${siteConfig.domain}`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
