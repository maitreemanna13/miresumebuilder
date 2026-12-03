"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Status {
  signedIn: boolean;
  freeRemainingToday: number;
  freeDailyLimit: number;
  planCreditsRemaining: number;
  creditBalance: number;
}

/** Shows remaining AI credits. Re-fetches whenever `refreshKey` changes. */
export function CreditsBadge({ refreshKey = 0 }: { refreshKey?: number }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/billing/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data) setStatus(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  if (!status) return null;
  const paid = status.planCreditsRemaining + status.creditBalance;

  return (
    <p className="text-xs text-zinc-500" aria-live="polite">
      AI credits: <span className="font-medium text-zinc-700">{status.freeRemainingToday}</span> of{" "}
      {status.freeDailyLimit} free today
      {paid > 0 ? (
        <>
          {" "}
          + <span className="font-medium text-zinc-700">{paid}</span> paid
        </>
      ) : null}
      {" · "}
      {status.signedIn ? (
        <Link href="/pricing" className="text-indigo-600 hover:text-indigo-700">
          Get more
        </Link>
      ) : (
        <Link href="/login?callbackUrl=/build?section=ai" className="text-indigo-600 hover:text-indigo-700">
          Sign in for more
        </Link>
      )}
    </p>
  );
}
