"use client";

import { useState } from "react";
import type { Locale } from "@/lib/site-config";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { ContactType } from "@/lib/auth/otp";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  /** When set, a successful login also follows this exam cycle. */
  cycleId?: string;
  onFollowed?: (following: boolean) => void;
}

type Step = "pick" | "otp";

const contactTypes: { value: ContactType; label: (d: ReturnType<typeof getDictionary>) => string }[] = [
  { value: "whatsapp", label: (d) => d.common.whatsapp },
  { value: "sms", label: (d) => d.common.sms },
  { value: "telegram", label: (d) => d.common.telegram },
];

export function AuthModal({ open, onClose, locale, cycleId, onFollowed }: AuthModalProps) {
  const dict = getDictionary(locale);
  const [step, setStep] = useState<Step>("pick");
  const [contactType, setContactType] = useState<ContactType>("whatsapp");
  const [contactValue, setContactValue] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact_type: contactType, contact_value: contactValue }),
      });
      if (!res.ok) throw new Error();
      setStep("otp");
    } catch {
      setError(locale === "hi" ? "OTP भेजने में समस्या हुई। पुनः प्रयास करें।" : "Could not send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact_type: contactType, contact_value: contactValue, code }),
      });
      if (!res.ok) throw new Error();

      if (cycleId) {
        const followRes = await fetch("/api/follow", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cycle_id: cycleId }),
        });
        if (followRes.ok) {
          const data = await followRes.json();
          onFollowed?.(Boolean(data.following));
        }
      }
      onClose();
    } catch {
      setError(locale === "hi" ? "गलत या समाप्त कोड।" : "Invalid or expired code.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {locale === "hi" ? "साइन इन करें" : "Sign in"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label={dict.common.close}
          >
            ✕
          </button>
        </div>

        {step === "pick" && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="flex gap-2">
              {contactTypes.map((ct) => (
                <button
                  type="button"
                  key={ct.value}
                  onClick={() => setContactType(ct.value)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                    contactType === ct.value
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {ct.label(dict)}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              placeholder={contactType === "telegram" ? "Telegram chat ID" : "+91XXXXXXXXXX"}
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {loading ? dict.common.loading : dict.common.sendOtp}
            </button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-sm text-slate-600">
              {locale === "hi" ? `${contactValue} पर भेजा गया कोड दर्ज करें` : `Enter the code sent to ${contactValue}`}
            </p>
            <input
              type="text"
              required
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-center text-lg tracking-widest focus:border-brand-500 focus:outline-none"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {loading ? dict.common.loading : dict.common.verifyOtp}
            </button>
            <button
              type="button"
              onClick={() => setStep("pick")}
              className="w-full text-center text-xs text-slate-500 hover:underline"
            >
              {locale === "hi" ? "वापस जाएं" : "Go back"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
