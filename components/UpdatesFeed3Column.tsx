import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import { timeAgo } from "@/lib/utils";
import { examTabPath } from "@/lib/tabs";
import { AdSlot } from "@/components/AdSlot";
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
        verified ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
      }`}
    >
      {verified ? dict.updates.verified : dict.updates.unverified}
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
          <div key={bucket.key} className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="mb-3 text-sm font-bold text-slate-900">{dict.updates[bucket.key]}</h3>
            {items.length === 0 ? (
              <p className="text-sm text-slate-500">{dict.common.noData}</p>
            ) : (
              <ul className="space-y-3">
                {items.map((update, index) => {
                  const cycle = update.exam_cycle;
                  const showAd =
                    bucket.key === "notices" && showInFeedAdAfter != null && adSlot && index === showInFeedAdAfter - 1;
                  return (
                    <li key={update.id}>
                      <Link
                        href={cycle ? localizedPath(locale, examTabPath(cycle.id, update.tab_link)) : "#"}
                        className="group block"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm text-slate-700 group-hover:text-brand-700">
                            {withFallback(locale, update.text, update.text_hi)}
                          </p>
                          <VerificationBadge status={update.status} locale={locale} />
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {cycle ? withFallback(locale, cycle.title, cycle.title_hi) : ""} · {timeAgo(update.published_at, locale)}
                        </p>
                      </Link>
                      {showAd && <AdSlot slot={adSlot!} className="mt-3" minHeight={90} />}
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
