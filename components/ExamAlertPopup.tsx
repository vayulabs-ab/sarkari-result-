"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/site-config";
import { FollowButton } from "@/components/FollowButton";

export function ExamAlertPopup({ cycleId, cycleTitle, locale }: { cycleId: string; cycleTitle: string; locale: Locale }) {
  const [visible, setVisible] = useState(false);
  const storageKey = `examsafar_alert_dismissed_${cycleId}`;

  useEffect(() => {
    if (sessionStorage.getItem(storageKey)) return;
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(timer);
  }, [storageKey]);

  function dismiss() {
    setVisible(false);
    sessionStorage.setItem(storageKey, "1");
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" onClick={dismiss}>
      <div
        className="relative w-full max-w-sm rounded-2xl bg-bg p-6 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 rounded-full p-1 text-ink-muted hover:bg-stone-100"
          aria-label="Dismiss"
        >
          ✕
        </button>
        <p className="text-base font-semibold text-ink">
          {locale === "hi" ? "इस परीक्षा को फॉलो करें" : "Never miss an update"}
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          {locale === "hi"
            ? `${cycleTitle} के लिए तुरंत अलर्ट पाएं — नई तारीखें, प्रवेश पत्र और परिणाम।`
            : `Get instant alerts for ${cycleTitle} — new dates, admit cards, and results.`}
        </p>
        <div className="mt-4">
          <FollowButton cycleId={cycleId} locale={locale} className="w-full justify-center" />
        </div>
      </div>
    </div>
  );
}
