import { IconExternalLink } from "@tabler/icons-react";
import type { Locale } from "@/lib/site-config";
import { withFallback } from "@/lib/i18n/dictionary";
import type { CycleLinkKind, CycleLinkRow } from "@/lib/supabase/types";

// Maps the CycleLinkKind enum actually defined in the schema to a friendly
// button label. ("apply" / "website" are the DB's names for what the copy
// deck calls "Apply Online" / "Official Website" — no schema change needed,
// this is purely a display-label mapping.)
const kindLabels: Partial<Record<CycleLinkKind, { en: string; hi: string }>> = {
  notification: { en: "Official Notification (PDF)", hi: "आधिकारिक अधिसूचना (PDF)" },
  apply: { en: "Apply Online", hi: "ऑनलाइन आवेदन करें" },
  admit_card: { en: "Admit Card", hi: "प्रवेश पत्र" },
  result: { en: "Result", hi: "परिणाम" },
  answer_key: { en: "Answer Key", hi: "उत्तर कुंजी" },
  website: { en: "Official Website", hi: "आधिकारिक वेबसाइट" },
};

function linkLabel(link: CycleLinkRow, locale: Locale): string {
  if (link.kind === "other") return withFallback(locale, link.label, link.label_hi);
  const entry = kindLabels[link.kind];
  if (!entry) return withFallback(locale, link.label, link.label_hi);
  return locale === "hi" ? entry.hi : entry.en;
}

/**
 * Official Links section for the exam Overview tab — renders `cycle_links`
 * (notification PDF, apply, admit card, answer key, result, website, other),
 * notification first. Renders nothing when there are no links for this cycle.
 */
export function OfficialLinks({ links, locale }: { links: CycleLinkRow[]; locale: Locale }) {
  if (links.length === 0) return null;

  const sorted = [...links].sort((a, b) => {
    if (a.kind === "notification" && b.kind !== "notification") return -1;
    if (b.kind === "notification" && a.kind !== "notification") return 1;
    return 0;
  });

  return (
    <div>
      <h2 className="mb-3 text-sm font-bold text-ink">{locale === "hi" ? "आधिकारिक लिंक" : "Official Links"}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex items-center justify-between gap-2 rounded-2xl bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
              <IconExternalLink size={16} stroke={1.9} className="shrink-0" />
              {linkLabel(link, locale)}
            </span>
            {link.verified && (
              <span className="shrink-0 rounded-full bg-success/15 px-1.5 py-0.5 text-[10px] font-semibold text-success">
                ✓ {locale === "hi" ? "सत्यापित" : "Verified"}
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
