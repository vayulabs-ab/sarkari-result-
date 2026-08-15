import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { examTabs, examTabPath } from "@/lib/tabs";
import { cn } from "@/lib/utils";
import type { UpdateTabLink } from "@/lib/supabase/types";

export function ExamTabBar({ cycleId, active, locale }: { cycleId: string; active: UpdateTabLink; locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="scrollbar-none -mx-4 flex gap-1 overflow-x-auto border-b border-slate-200 px-4 sm:mx-0 sm:px-0">
      {examTabs.map((tab) => (
        <Link
          key={tab.tabLink}
          href={localizedPath(locale, examTabPath(cycleId, tab.tabLink))}
          className={cn(
            "whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition",
            active === tab.tabLink
              ? "border-brand-600 text-brand-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          )}
        >
          {dict.tabs[tab.tabLink]}
        </Link>
      ))}
    </div>
  );
}
