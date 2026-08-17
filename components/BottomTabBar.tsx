"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site-config";
import { navItems } from "@/lib/navItems";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string): boolean {
  if (href === "/" || href === "/hi") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Fixed bottom tab bar — the primary navigation method on mobile (below
 * ~768px). Hidden on desktop, where the pill nav in the header takes over.
 */
export function BottomTabBar({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const items = navItems(locale);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-stretch justify-around border-t border-stone-200 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)] md:hidden">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2"
          >
            <Icon size={22} stroke={active ? 2.1 : 1.8} className={active ? "text-primary" : "text-ink-muted"} />
            <span className={cn("text-[10px] font-medium", active ? "text-primary" : "text-ink-muted")}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
