// Single source of truth for pricing and AI credit limits. Safe to import
// from both client and server code (no secrets here). Prices are in paise
// so no floating point ever touches money.

export type ProductId = "pack10" | "starter" | "pro";

export interface Product {
  id: ProductId;
  name: string;
  pricePaise: number;
  /** "one-time" packs never expire; "pass" plans last `durationDays`. */
  kind: "one-time" | "pass";
  durationDays?: number;
  credits: number;
  tagline: string;
  features: string[];
  highlight?: boolean;
}

/** What each AI action costs, in credits. Non-AI features are always free. */
export const AI_CREDIT_COST = {
  refine: 1,
  tailor: 1,
  // Importing a resume sends the whole document through the model and
  // returns a large structured result — roughly twice a refine's tokens.
  import: 2,
  // Drafting a cover letter or rewriting one of its paragraphs.
  coverLetter: 1,
} as const;
export type AiAction = keyof typeof AI_CREDIT_COST;

/** Free AI credits per calendar day (UTC), before any paid credits are used. */
export const FREE_DAILY_CREDITS = {
  anonymous: 3,
  signedIn: 5,
} as const;

export const PRODUCTS: Record<ProductId, Product> = {
  pack10: {
    id: "pack10",
    name: "Credit Pack",
    pricePaise: 1000,
    kind: "one-time",
    credits: 20,
    tagline: "For a single job application",
    features: [
      "20 AI credits that never expire",
      "Tailor your resume to a few job posts",
      "No subscription, no auto-renewal",
    ],
  },
  starter: {
    id: "starter",
    name: "Job Seeker",
    pricePaise: 2900,
    kind: "pass",
    durationDays: 30,
    credits: 100,
    tagline: "For an active month of applying",
    features: [
      "100 AI credits for 30 days",
      "Tailor to every job you apply for",
      "Does not auto-renew — buy again only if you need it",
    ],
    highlight: true,
  },
  pro: {
    id: "pro",
    name: "Pro",
    pricePaise: 4900,
    kind: "pass",
    durationDays: 30,
    credits: 300,
    tagline: "For heavy use or career switchers",
    features: [
      "300 AI credits for 30 days",
      "Multiple resume versions for different roles",
      "Does not auto-renew — buy again only if you need it",
    ],
  },
};

export const FREE_FEATURES = [
  `All templates, unlimited edits`,
  `Unlimited PDF and Word downloads`,
  `Unlimited ATS checks and job-keyword matching`,
  `${FREE_DAILY_CREDITS.signedIn} free AI credits every day when signed in`,
];

export function isProductId(value: unknown): value is ProductId {
  return typeof value === "string" && value in PRODUCTS;
}

export function formatRupees(paise: number): string {
  const rupees = paise / 100;
  return `₹${Number.isInteger(rupees) ? rupees : rupees.toFixed(2)}`;
}
