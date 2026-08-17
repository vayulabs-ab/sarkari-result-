import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { NavPills } from "@/components/NavPills";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
        <Link href={localizedPath(locale, "/")} className="flex shrink-0 items-center gap-2">
          <Image src="/logo-icon.svg" alt="" width={34} height={34} className="rounded-[8px]" priority />
          <span className="font-heading text-base font-medium text-ink">{siteConfig.name}</span>
        </Link>

        <NavPills locale={locale} />

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
