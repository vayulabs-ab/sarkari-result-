"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/site-config";
import { FollowButton } from "@/components/FollowButton";

export function ExamAlertPopup({ cycleId, cycleTitle, locale }: { cycleId: string; cycleTitle: string; locale: Locale }) {
  const [visible, setVisible] = useState(false);
  const storageKey = `merasafar_alert_dismissed_${cycleId}`;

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
    <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0">
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-2 top-2 rounded-full p-1 text-slate-400 hover:bg-slate-100"
        aria-label="Dismiss"
      >
        ✕
      </button>
      <p className="pr-4 text-sm font-semibold text-slate-900">
        {locale === "hi" ? "इस परीक्षा को फॉलो करें" : "Never miss an update"}
      </p>
      <p className="mt-1 text-xs text-slate-500">
        {locale === "hi"
          ? `${cycleTitle} के लिए तुरंत अलर्ट पाएं — नई तारीखें, प्रवेश पत्र और परिणाम।`
          : `Get instant alerts for ${cycleTitle} — new dates, admit cards, and results.`}
      </p>
      <div className="mt-3">
        <FollowButton cycleId={cycleId} locale={locale} className="w-full justify-center" />
      </div>
    </div>
  );
}
