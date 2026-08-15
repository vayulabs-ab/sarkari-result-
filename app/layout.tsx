import "@/app/globals.css";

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
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
