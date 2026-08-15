import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n/config";

/**
 * English is the default locale and has no visible URL prefix; Hindi is
 * prefixed with /hi. We rewrite every unprefixed request internally onto
 * /en/... (the actual [locale] route segment) without changing the URL the
 * browser sees, and pass /hi/... requests straight through.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals, and anything that looks like a static
  // file (has a dot in its final segment — favicon.ico, robots.txt,
  // sitemap*.xml, etc.) so they're served directly instead of being
  // rewritten onto a /[locale]/... segment.
  matcher: ["/((?!api|_next/static|_next/image)(?!.*\\.[a-zA-Z0-9]+$).*)"],
};
