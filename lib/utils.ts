import type { CycleStatus, DatePrecision, UpdateKind } from "@/lib/supabase/types";
import type { Locale } from "@/lib/site-config";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** #RRGGBB (or #RGB) -> rgba() string, for tinting arbitrary DB-driven brand colors. */
export function hexToRgba(hex: string, alpha: number): string {
  let clean = hex.replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const int = parseInt(clean, 16);
  if (Number.isNaN(int) || clean.length !== 6) return `rgba(42, 111, 119, ${alpha})`; // primary fallback
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// closing_soon is the one status that's genuinely an urgency state, so it's
// the only one styled with `accent` — every other status is informational,
// not urgent, and stays on the neutral semantic palette (accent is reserved
// site-wide for countdowns/CTAs/urgency per the design system).
const statusLabels: Record<CycleStatus, { en: string; hi: string; color: string }> = {
  application_open: { en: "Application Open", hi: "आवेदन खुला", color: "bg-green-100 text-green-800" },
  closing_soon: { en: "Closing Soon", hi: "जल्द बंद हो रहा है", color: "bg-accent/15 text-accent" },
  upcoming: { en: "Upcoming", hi: "आगामी", color: "bg-blue-100 text-blue-800" },
  admit_card: { en: "Admit Card Out", hi: "प्रवेश पत्र जारी", color: "bg-purple-100 text-purple-800" },
  result_awaited: { en: "Result Awaited", hi: "परिणाम प्रतीक्षित", color: "bg-yellow-100 text-yellow-800" },
  result_out: { en: "Result Out", hi: "परिणाम घोषित", color: "bg-teal-100 text-teal-800" },
  completed: { en: "Completed", hi: "पूर्ण", color: "bg-stone-100 text-ink-muted" },
  exam_scheduled: { en: "Exam Scheduled", hi: "परीक्षा निर्धारित", color: "bg-primary/10 text-primary-dark" },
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

/** Application window elapsed, 0-100, for the ClosingSoonStrip progress bar. */
export function applicationProgress(
  start: string | null | undefined,
  end: string | null | undefined
): number | null {
  if (!start || !end) return null;
  const startMs = new Date(`${start}T00:00:00`).getTime();
  const endMs = new Date(`${end}T00:00:00`).getTime();
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) return null;
  const now = Date.now();
  const pct = ((now - startMs) / (endMs - startMs)) * 100;
  return Math.min(100, Math.max(0, Math.round(pct)));
}

/** True when application_end is within the next 7 days (and hasn't passed). */
export function isClosingSoon(applicationEnd: string | null | undefined): boolean {
  const days = daysUntil(applicationEnd);
  return days !== null && days >= 0 && days <= 7;
}

/** True when a timestamp is less than 24h old — drives the "New" trust chip. */
export function isRecent(isoString: string | null | undefined, hours = 24): boolean {
  if (!isoString) return false;
  const then = new Date(isoString).getTime();
  if (Number.isNaN(then)) return false;
  return Date.now() - then < hours * 60 * 60 * 1000;
}

const updateKindLabels: Record<UpdateKind, { en: string; hi: string }> = {
  notification: { en: "New Notice", hi: "नई सूचना" },
  date_change: { en: "Date Updated", hi: "तिथि अपडेट" },
  city_intimation: { en: "Exam City Released", hi: "परीक्षा शहर जारी" },
  admit_card: { en: "Admit Card Out", hi: "प्रवेश पत्र जारी" },
  answer_key: { en: "Answer Key Released", hi: "उत्तर कुंजी जारी" },
  result: { en: "Result Declared", hi: "परिणाम घोषित" },
  info: { en: "Update", hi: "अपडेट" },
};

/**
 * Resolves the short feed-card label for an update: `short_label` if the
 * automation set one, otherwise a generic label generated from `kind`.
 * The full `updates.text` is intentionally never used here — only after
 * the student clicks through to the tab it links to.
 */
export function resolveShortLabel(
  update: { kind: UpdateKind; short_label?: string | null },
  locale: Locale
): string {
  if (update.short_label) return update.short_label;
  const entry = updateKindLabels[update.kind];
  return locale === "hi" ? entry.hi : entry.en;
}

const prefixTagLabels: Partial<Record<UpdateKind, { en: string; hi: string }>> = {
  result: { en: "Result", hi: "परिणाम" },
  answer_key: { en: "Answer Key", hi: "उत्तर कुंजी" },
  admit_card: { en: "Admit Card", hi: "प्रवेश पत्र" },
  city_intimation: { en: "City", hi: "शहर" },
};

/**
 * Small colored label shown before the main heading on an update card —
 * only for result/answer_key/admit_card/city_intimation kinds. Every other
 * kind (notification, date_change, info) gets no prefix tag at all.
 */
export function resolvePrefixTag(kind: UpdateKind, locale: Locale): string | null {
  const entry = prefixTagLabels[kind];
  if (!entry) return null;
  return locale === "hi" ? entry.hi : entry.en;
}

export function ageRangeLabel(ageMin: number | null, ageMax: number | null, locale: Locale): string {
  if (ageMin == null && ageMax == null) return locale === "hi" ? "लागू नहीं" : "N/A";
  if (ageMin != null && ageMax != null) return `${ageMin}–${ageMax} yrs`;
  if (ageMin != null) return locale === "hi" ? `${ageMin}+ वर्ष` : `${ageMin}+ yrs`;
  return locale === "hi" ? `${ageMax} वर्ष तक` : `Up to ${ageMax} yrs`;
}
