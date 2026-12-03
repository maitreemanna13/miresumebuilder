import Link from "next/link";
import { SITE_NAME, WORDMARK } from "@/lib/site";

/** The lowercase "miresume." wordmark. Screen readers hear the full product name. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-xl font-bold tracking-[-0.03em] text-ink ${className}`}>
      <span aria-hidden>
        {WORDMARK}
        <span className="text-rose">.</span>
      </span>
      <span className="sr-only">{SITE_NAME}</span>
    </span>
  );
}

export function HomeLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${SITE_NAME} home`} className={`rounded-md ${className}`}>
      <Wordmark />
    </Link>
  );
}
