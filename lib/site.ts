// Site-wide constants. Change branding or contact details here only.
export const SITE_URL = "https://www.miresumebuilder.com";
export const SITE_NAME = "MiResumeBuilder";
export const SITE_DESCRIPTION =
  "Build a free, ATS-friendly resume in minutes. Start from a ready-to-edit example for your profession, choose from 40+ templates, and check it with a free ATS checker. AI help is optional and never invents experience. No sign-up to start.";
export const SITE_TAGLINE = "Free AI resume builder & ATS checker";
// Brand: the lowercase wordmark is visual only — SITE_NAME stays the
// official name in metadata, legal pages and structured data.
export const WORDMARK = "miresume";
export const BRAND_LINE = "Build your next chapter.";

// Related products by the same maker, linked from the About page and, where
// inFooter is set, the footer. Keep this list short — no heavy cross-promotion.
export const ECOSYSTEM_LINKS = [
  {
    href: "https://mitechshots.com/",
    label: "MiTechShots",
    description: "Technical learning and interview preparation",
    inFooter: true,
  },
  {
    href: "https://maitreemanna.com/",
    label: "Maker's portfolio",
    description: "Professional portfolio of the maker",
    // Linked from the About page only, not the footer.
    inFooter: false,
  },
] as const;

// Shown on the Contact, Privacy, Terms and Refund pages. Payment providers
// (Razorpay) require a working support contact before going live — set
// NEXT_PUBLIC_SUPPORT_EMAIL to a mailbox you actually monitor.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@miresumebuilder.com";

export const LEGAL_LAST_UPDATED = "3 December 2026";
