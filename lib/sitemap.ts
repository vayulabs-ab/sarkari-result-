import "server-only";
import { siteUrl } from "@/lib/site-config";
import { localizedPath, locales } from "@/lib/i18n/config";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface SitemapEntry {
  url: string;
  lastModified?: string;
}

/** One entry per locale for a given unprefixed path. */
export function localizedEntries(path: string, lastModified = new Date().toISOString()): SitemapEntry[] {
  return locales.map((locale) => ({
    url: siteUrl(localizedPath(locale, path)),
    lastModified,
  }));
}

export function buildUrlset(entries: SitemapEntry[]): string {
  const urls = entries
    .map(
      (entry) =>
        `<url><loc>${escapeXml(entry.url)}</loc>${
          entry.lastModified ? `<lastmod>${entry.lastModified}</lastmod>` : ""
        }</url>`
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export function buildSitemapIndex(paths: string[]): string {
  const entries = paths
    .map((path) => `<sitemap><loc>${escapeXml(siteUrl(path))}</loc></sitemap>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;
}

export const XML_HEADERS = { "Content-Type": "application/xml" };
