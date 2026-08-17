import Link from "next/link";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { withFallback } from "@/lib/i18n/dictionary";
import { isRecent, resolvePrefixTag, resolveShortLabel, timeAgo } from "@/lib/utils";
import { examTabPath } from "@/lib/tabs";
import { ExamBadge } from "@/components/ExamBadge";
import type { UpdateWithRelations } from "@/lib/supabase/types";

/**
 * Shared update-feed card: body badge + full short_name, an optional
 * prefix tag, the main short-label heading, a subline (exam cycle title),
 * and relative time with a <24h "New" badge. Used everywhere `visible_updates`
 * is rendered — homepage feed, exam overview tab, anywhere else.
 * No verified/unverified chip — that badge was removed from display per the
 * final pre-launch spec (backend verification logic is untouched).
 */
export function UpdateCard({ update, locale }: { update: UpdateWithRelations; locale: Locale }) {
  const cycle = update.exam_cycle;
  const body = cycle?.body;
  const prefixTag = resolvePrefixTag(update.kind, locale);

  return (
    <Link
      href={cycle ? localizedPath(locale, examTabPath(cycle.id, update.tab_link)) : "#"}
      className="group flex items-start gap-2.5"
    >
      <ExamBadge body={body} size="sm" className="mt-0.5" />
      <div className="min-w-0 flex-1">
        {body && (
          <p className="truncate text-xs font-bold uppercase tracking-wide text-ink-muted">{body.short_name}</p>
        )}
        <p className="text-sm font-medium text-ink group-hover:text-primary-dark">
          {prefixTag && (
            <span className="mr-1.5 inline-block rounded px-1.5 py-0.5 align-middle text-[10px] font-semibold bg-primary/10 text-primary">
              {prefixTag}
            </span>
          )}
          {resolveShortLabel(update, locale)}
        </p>
        {cycle && (
          <p className="mt-0.5 truncate text-xs text-ink-muted">{withFallback(locale, cycle.title, cycle.title_hi)}</p>
        )}
        <p className="mt-0.5 text-xs text-ink-muted">
          {timeAgo(update.published_at, locale)}
          {isRecent(update.published_at) && (
            <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary-dark">
              🆕 {locale === "hi" ? "नया" : "New"}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
