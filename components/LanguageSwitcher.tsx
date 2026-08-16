"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { localizedPath, locales, otherLocale } from "@/lib/i18n/config";

function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    if (locale === "en") continue; // en has no prefix
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const unprefixed = stripLocalePrefix(pathname || "/");
  const target = otherLocale(locale);
  const href = localizedPath(target, unprefixed);

  return (
    <Link
      href={href}
      className="rounded-md border border-stone-200 px-2.5 py-1 text-xs font-semibold text-ink-muted hover:border-primary/40 hover:text-primary-dark"
      hrefLang={target}
    >
      {target === "hi" ? "हिंदी" : "English"}
    </Link>
  );
}
