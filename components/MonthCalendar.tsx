import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/utils";
import { localizedPath } from "@/lib/i18n/config";
import { examTabPath } from "@/lib/tabs";
import type { BodyRow, ExamCycleRow, KeyDateRow } from "@/lib/supabase/types";

const monthNamesEn = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const monthNamesHi = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्तूबर", "नवंबर", "दिसंबर",
];

export function MonthCalendar({
  year,
  month,
  items,
  locale,
  basePath,
}: {
  year: number;
  month: number; // 1-12
  items: Array<KeyDateRow & { exam_cycle: (ExamCycleRow & { body: BodyRow | null }) | null }>;
  locale: Locale;
  basePath: string; // e.g. "/calendar" or "/body/ssc" (unprefixed)
}) {
  const dict = getDictionary(locale);
  const names = locale === "hi" ? monthNamesHi : monthNamesEn;

  const strip = Array.from({ length: 5 }, (_, i) => {
    const offset = i - 2;
    let m = month + offset;
    let y = year;
    while (m < 1) {
      m += 12;
      y -= 1;
    }
    while (m > 12) {
      m -= 12;
      y += 1;
    }
    return { y, m };
  });

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-1">
        {strip.map(({ y, m }) => {
          const active = y === year && m === month;
          return (
            <Link
              key={`${y}-${m}`}
              href={`${localizedPath(locale, basePath)}?y=${y}&m=${m}`}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${
                active ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {names[m - 1]} {y}
            </Link>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">{dict.common.noData}</p>
      ) : (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <Link
                  href={
                    item.exam_cycle
                      ? localizedPath(locale, examTabPath(item.exam_cycle.id, "overview"))
                      : "#"
                  }
                  className="text-sm font-medium text-slate-800 hover:text-brand-700"
                >
                  {item.exam_cycle ? withFallback(locale, item.exam_cycle.title, item.exam_cycle.title_hi) : ""}
                </Link>
                <p className="text-xs text-slate-500">{withFallback(locale, item.label, item.label_hi)}</p>
              </div>
              <span className="whitespace-nowrap text-sm font-semibold text-slate-700">
                {formatDate(item.date, locale, item.precision)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
