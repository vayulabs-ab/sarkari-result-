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

/** Desktop pill navigation — icon + label, tinted background on the active item. */
export function NavPills({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const items = navItems(locale);

  return (
    <nav className="hidden items-center gap-1 md:flex">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition",
              active ? "bg-primary/10 text-primary" : "text-ink-muted hover:bg-stone-100 hover:text-ink"
            )}
          >
            <Icon size={17} stroke={1.9} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
