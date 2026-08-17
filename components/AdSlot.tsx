"use client";

import { useEffect, useRef } from "react";

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

/**
 * A single ad placement. Reserves its height up-front to avoid layout
 * shift, and only pushes to adsbygoogle once mounted (the script itself
 * loads with strategy="lazyOnload" from the root layout).
 *
 * Call sites are capped at 3 per page by design (section 12) — do not add
 * more AdSlot usages without a design decision first.
 */
export function AdSlot({
  slot,
  className,
  minHeight = 100,
  sponsored = false,
}: {
  slot: string;
  className?: string;
  minHeight?: number;
  /** Adds the "Sponsored" label required on in-feed native placements. */
  sponsored?: boolean;
}) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!ADSENSE_CLIENT_ID) return;
    try {
      // @ts-expect-error adsbygoogle is injected by the external script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore — ad blockers / script not yet loaded
    }
  }, []);

  const label = sponsored ? (
    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-ink-muted">Sponsored</p>
  ) : null;

  if (!ADSENSE_CLIENT_ID) {
    return (
      <div className={className}>
        {label}
        <div style={{ minHeight }} aria-hidden data-adslot={slot} />
      </div>
    );
  }

  return (
    <div className={className}>
      {label}
      <ins
        ref={insRef}
        className="adsbygoogle block"
        style={{ display: "block", minHeight }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
