import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const links = [
    { href: localizedPath(locale, "/about"), label: dict.nav.about },
    { href: localizedPath(locale, "/contact"), label: dict.nav.contact },
    { href: localizedPath(locale, "/privacy-policy"), label: locale === "hi" ? "गोपनीयता नीति" : "Privacy Policy" },
    { href: localizedPath(locale, "/disclaimer"), label: locale === "hi" ? "अस्वीकरण" : "Disclaimer" },
    { href: localizedPath(locale, "/terms"), label: locale === "hi" ? "नियम व शर्तें" : "Terms" },
  ];

  return (
    <footer className="border-t border-stone-200 bg-stone-50 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.name} — {locale === "hi" ? "एक" : "a"} {siteConfig.parentCompany}{" "}
            {locale === "hi" ? "कंपनी" : "company"}. {siteConfig.supportEmail}
          </p>
          <nav className="flex flex-wrap gap-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs font-medium text-ink-muted hover:text-primary-dark">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
