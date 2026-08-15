import type { CycleStatus, DatePrecision } from "@/lib/supabase/types";
import type { Locale } from "@/lib/site-config";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const statusLabels: Record<CycleStatus, { en: string; hi: string; color: string }> = {
  application_open: { en: "Application Open", hi: "आवेदन खुला", color: "bg-green-100 text-green-800" },
  closing_soon: { en: "Closing Soon", hi: "जल्द बंद हो रहा है", color: "bg-orange-100 text-orange-800" },
  upcoming: { en: "Upcoming", hi: "आगामी", color: "bg-blue-100 text-blue-800" },
  admit_card: { en: "Admit Card Out", hi: "प्रवेश पत्र जारी", color: "bg-purple-100 text-purple-800" },
  result_awaited: { en: "Result Awaited", hi: "परिणाम प्रतीक्षित", color: "bg-yellow-100 text-yellow-800" },
  result_out: { en: "Result Out", hi: "परिणाम घोषित", color: "bg-teal-100 text-teal-800" },
  completed: { en: "Completed", hi: "पूर्ण", color: "bg-gray-100 text-gray-700" },
  exam_scheduled: { en: "Exam Scheduled", hi: "परीक्षा निर्धारित", color: "bg-indigo-100 text-indigo-800" },
};

export function statusLabel(status: CycleStatus, locale: Locale): string {
  const entry = statusLabels[status];
  if (!entry) return status;
  return locale === "hi" ? entry.hi : entry.en;
}

export function statusColor(status: CycleStatus): string {
  return statusLabels[status]?.color ?? "bg-gray-100 text-gray-700";
}

export function formatDate(
  dateStr: string | null | undefined,
  locale: Locale,
  precision: DatePrecision | null = "day"
): string {
  if (!dateStr) return "TBA";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "TBA";

  const intlLocale = locale === "hi" ? "hi-IN" : "en-IN";
  if (precision === "month") {
    return date.toLocaleDateString(intlLocale, { year: "numeric", month: "long" });
  }
  const formatted = date.toLocaleDateString(intlLocale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  return precision === "tentative" ? `${formatted}*` : formatted;
}

export function daysUntil(dateStr: string | null | undefined): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function countdownLabel(dateStr: string | null | undefined, locale: Locale): string | null {
  const days = daysUntil(dateStr);
  if (days === null) return null;
  if (days < 0) return locale === "hi" ? "समाप्त" : "Closed";
  if (days === 0) return locale === "hi" ? "आज अंतिम दिन" : "Last day today";
  return locale === "hi" ? `${days} दिन शेष` : `${days} day${days === 1 ? "" : "s"} left`;
}

export function timeAgo(isoString: string | null | undefined, locale: Locale): string {
  if (!isoString) return "";
  const then = new Date(isoString).getTime();
  if (Number.isNaN(then)) return "";
  const now = Date.now();
  const diffSec = Math.max(0, Math.floor((now - then) / 1000));

  const units: [number, string, string][] = [
    [60, "second", "सेकंड"],
    [60, "minute", "मिनट"],
    [24, "hour", "घंटे"],
    [30, "day", "दिन"],
    [12, "month", "महीने"],
    [Number.POSITIVE_INFINITY, "year", "साल"],
  ];

  let value = diffSec;
  let unitEn = "second";
  let unitHi = "सेकंड";
  for (const [amount, en, hi] of units) {
    if (value < amount) {
      unitEn = en;
      unitHi = hi;
      break;
    }
    value = Math.floor(value / amount);
    unitEn = en;
    unitHi = hi;
  }

  if (value <= 0) return locale === "hi" ? "अभी" : "just now";
  return locale === "hi" ? `${value} ${unitHi} पहले` : `${value} ${unitEn}${value === 1 ? "" : "s"} ago`;
}

export function ageRangeLabel(ageMin: number | null, ageMax: number | null, locale: Locale): string {
  if (ageMin == null && ageMax == null) return locale === "hi" ? "लागू नहीं" : "N/A";
  if (ageMin != null && ageMax != null) return `${ageMin}–${ageMax} yrs`;
  if (ageMin != null) return locale === "hi" ? `${ageMin}+ वर्ष` : `${ageMin}+ yrs`;
  return locale === "hi" ? `${ageMax} वर्ष तक` : `Up to ${ageMax} yrs`;
}
