"use client";

import { useState } from "react";
import type { Locale } from "@/lib/site-config";
import type { FaqRow } from "@/lib/supabase/types";

export function FaqAccordion({ faqs, locale }: { faqs: FaqRow[]; locale: Locale }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => {
        const q = locale === "hi" && faq.q_hi ? faq.q_hi : faq.q;
        const a = locale === "hi" && faq.a_hi ? faq.a_hi : faq.a;
        const open = openIndex === i;
        return (
          <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              aria-expanded={open}
            >
              <span className="text-sm font-semibold text-ink">{q}</span>
              <span className={`shrink-0 text-ink-muted transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
                +
              </span>
            </button>
            {open && <p className="px-5 pb-4 text-sm leading-relaxed text-ink-muted">{a}</p>}
          </div>
        );
      })}
    </div>
  );
}
