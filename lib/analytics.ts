// Conversion-funnel events, sent to the GoatCounter instance the site
// already uses (free, cookie-less, no personal data). Events show up in the
// GoatCounter dashboard as paths prefixed with "event/".
//
// Never put personal data (names, emails, resume content, job descriptions)
// in an event name or property — only coarse, non-identifying labels.

export type FunnelEvent =
  // Acquisition / landing
  | "cta_click"
  | "pricing_view"
  // Journey starts
  | "journey_start"
  // Resume examples (slugs, filters and search words only; never resume content)
  | "example_view"
  | "example_search"
  | "example_filter"
  | "example_preview"
  | "example_use"
  | "example_draft_created"
  | "example_accuracy_confirmed"
  | "example_prompt"
  | "home_example_click"
  // Upload
  | "upload_started"
  | "upload_succeeded"
  | "upload_failed"
  // Template
  | "template_selected"
  // Checking & tailoring
  | "ats_check_viewed"
  | "ats_fix_clicked"
  | "jd_match_run"
  | "tailor_handoff"
  // AI
  | "ai_request"
  | "ai_quick_action"
  | "ai_accepted"
  | "ai_limit_reached"
  // Cover letters
  | "cover_letter_opened"
  | "cover_letter_ai"
  // Export (activation)
  | "export_signin_prompt"
  | "export_succeeded"
  | "export_failed"
  // Monetisation
  | "checkout_started"
  | "checkout_succeeded"
  | "checkout_failed";

type Props = Record<string, string | number | boolean | undefined>;

export function track(event: FunnelEvent, props: Props = {}): void {
  if (typeof window === "undefined") return;
  const suffix = Object.entries(props)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${String(v).slice(0, 40)}`)
    .join("&");
  const path = `event/${event}${suffix ? `?${suffix}` : ""}`;
  try {
    window.goatcounter?.count({ path, title: event, event: true });
  } catch {
    // Analytics must never break the product.
  }
}
