import {
  IconHome,
  IconSearch,
  IconCalendarEvent,
  IconBuildingBank,
  IconInfoCircle,
  type Icon,
} from "@tabler/icons-react";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";

export interface NavItem {
  href: string;
  label: string;
  icon: Icon;
}

/** The 5 primary nav destinations — shared by the desktop pill nav and the mobile bottom tab bar. */
export function navItems(locale: Locale): NavItem[] {
  const dict = getDictionary(locale);
  return [
    { href: localizedPath(locale, "/"), label: dict.nav.home, icon: IconHome },
    { href: localizedPath(locale, "/search"), label: dict.nav.search, icon: IconSearch },
    { href: localizedPath(locale, "/calendar"), label: dict.nav.calendar, icon: IconCalendarEvent },
    { href: localizedPath(locale, "/bodies"), label: dict.nav.bodies, icon: IconBuildingBank },
    { href: localizedPath(locale, "/about"), label: dict.nav.about, icon: IconInfoCircle },
  ];
}
