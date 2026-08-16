import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { isRecent, resolveShortLabel, timeAgo } from "@/lib/utils";
import { examTabPath } from "@/lib/tabs";
import { AdSlot } from "@/components/AdSlot";
import { ExamBadge } from "@/components/ExamBadge";
import type { UpdateKind, UpdateWithRelations } from "@/lib/supabase/types";

const buckets: { key: "notices" | "admitCardCity" | "answerKeyResult"; kinds: UpdateKind[] }[] = [
  { key: "notices", kinds: ["notification", "date_change", "info"] },
  { key: "admitCardCity", kinds: ["city_intimation", "admit_card"] },
  { key: "answerKeyResult", kinds: ["answer_key", "result"] },
];

function VerificationBadge({ status, locale }: { status: UpdateWithRelations["status"]; locale: Locale }) {
  const dict = getDictionary(locale);
  const verified = status === "auto_verified" || status === "manual_verified";
  return (
    <span
      className={`whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
        verified ? "bg-accent-alt/15 text-accent-alt" : "bg-stone-100 text-ink-muted"
      }`}
    >
      {verified ? `✅ ${dict.updates.verified}` : `⏳ ${dict.updates.unverified}`}
    </span>
  );
}

export function UpdatesFeed3Column({
  updates,
  locale,
  perColumnLimit = 15,
  showInFeedAdAfter,
  adSlot,
}: {
  updates: UpdateWithRelations[];
  locale: Locale;
  perColumnLimit?: number;
  showInFeedAdAfter?: number;
  adSlot?: string;
}) {
  const dict = getDictionary(locale);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {buckets.map((bucket) => {
        const items = updates.filter((u) => bucket.kinds.includes(u.kind)).slice(0, perColumnLimit);
        return (
          <div key={bucket.key} className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-bold text-ink">{dict.updates[bucket.key]}</h3>
            {items.length === 0 ? (
              <p className="text-sm text-ink-muted">{dict.common.noData}</p>
            ) : (
              <ul className="space-y-4">
                {items.map((update, index) => {
                  const cycle = update.exam_cycle;
                  const showAd =
                    bucket.key === "notices" && showInFeedAdAfter != null && adSlot && index === showInFeedAdAfter - 1;
                  return (
                    <li key={update.id}>
                      <Link
                        href={cycle ? localizedPath(locale, examTabPath(cycle.id, update.tab_link)) : "#"}
                        className="group flex items-start gap-2.5"
                      >
                        <ExamBadge body={cycle?.body} size="sm" className="mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-ink group-hover:text-primary-dark">
                              {resolveShortLabel(update, locale)}
                              {isRecent(update.published_at) && (
                                <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary-dark">
                                  🆕 {locale === "hi" ? "नया" : "New"}
                                </span>
                              )}
                            </p>
                            <VerificationBadge status={update.status} locale={locale} />
                          </div>
                          <p className="mt-0.5 truncate text-xs text-ink-muted">
                            {cycle?.title ?? ""} · {timeAgo(update.published_at, locale)}
                          </p>
                        </div>
                      </Link>
                      {showAd && <AdSlot slot={adSlot!} className="mt-4" minHeight={90} />}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
