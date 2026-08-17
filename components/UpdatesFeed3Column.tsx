import type { Locale } from "@/lib/site-config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { AdSlot } from "@/components/AdSlot";
import { UpdateCard } from "@/components/UpdateCard";
import type { UpdateKind, UpdateWithRelations } from "@/lib/supabase/types";

const buckets: { key: "notices" | "admitCardCity" | "answerKeyResult"; kinds: UpdateKind[] }[] = [
  { key: "notices", kinds: ["notification", "date_change", "info"] },
  { key: "admitCardCity", kinds: ["city_intimation", "admit_card"] },
  { key: "answerKeyResult", kinds: ["answer_key", "result"] },
];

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
                  const showAd =
                    bucket.key === "notices" && showInFeedAdAfter != null && adSlot && index === showInFeedAdAfter - 1;
                  return (
                    <li key={update.id}>
                      <UpdateCard update={update} locale={locale} />
                      {showAd && <AdSlot slot={adSlot!} className="mt-4" minHeight={90} sponsored />}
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
