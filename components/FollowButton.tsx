"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/site-config";
import { getDictionary } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";
import { AuthModal } from "@/components/AuthModal";

export function FollowButton({ cycleId, locale, className }: { cycleId: string; locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/follow?cycle_id=${encodeURIComponent(cycleId)}`)
      .then((res) => (res.ok ? res.json() : { following: false }))
      .then((data) => setFollowing(Boolean(data.following)))
      .catch(() => {});
  }, [cycleId]);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch("/api/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cycle_id: cycleId }),
      });
      if (res.status === 401) {
        setModalOpen(true);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setFollowing(Boolean(data.following));
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-60",
          following
            ? "border border-primary bg-primary/10 text-primary-dark"
            : "bg-primary text-white hover:bg-primary-dark",
          className
        )}
      >
        {following ? `✓ ${dict.common.following}` : dict.common.follow}
      </button>
      <AuthModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        locale={locale}
        cycleId={cycleId}
        onFollowed={(isFollowing) => setFollowing(isFollowing)}
      />
    </>
  );
}
