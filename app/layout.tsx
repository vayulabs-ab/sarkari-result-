import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "@/app/globals.css";
import { siteConfig, siteUrl } from "@/lib/site-config";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteUrl(),
  parentOrganization: { "@type": "Organization", name: siteConfig.parentCompany },
  email: siteConfig.supportEmail,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteUrl(),
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl("/search")}?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// A real static root layout. Having this here (instead of relying on
// app/[locale]/layout.tsx as the implicit root) avoids a Next.js 14.2 build
// quirk where top-level route handlers that are siblings of a dynamic
// segment owning the implicit root layout can get their static-generation
// cache tags cross-wired with that segment, intermittently 404ing in
// production despite building successfully and holding correct content.
//
// `lang` is intentionally static — the actual per-locale value is set via
// hreflang alternates (lib/i18n/config.ts) and each locale layout, and
// dynamic per-request html[lang] would require opting every page out of
// static generation, which defeats the ISR strategy this project depends on.
//
// Organization/WebSite JSON-LD lives here too since it's genuinely
// site-wide (every page gets one, not duplicated per-page).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}
