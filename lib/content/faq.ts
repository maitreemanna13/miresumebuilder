import { FREE_DAILY_CREDITS } from "@/lib/billing/plans";
import { TEMPLATE_NAMES } from "@/templates/names";
import { isAtsSafe } from "@/templates/catalog";

const ATS_SAFE_COUNT = Object.keys(TEMPLATE_NAMES).filter(isAtsSafe).length;

export interface FaqItem {
  q: string;
  a: string;
}

// Answers must stay true to the product. Update them whenever pricing,
// storage or AI behaviour changes.
export const FAQ: FaqItem[] = [
  {
    q: "Is it really free?",
    a: `Yes. Templates, editing, PDF and Word downloads and the ATS checker are free. You also get ${FREE_DAILY_CREDITS.signedIn} free AI credits a day when signed in (${FREE_DAILY_CREDITS.anonymous} without an account). Paid credits are optional.`,
  },
  {
    q: "Do I need an account?",
    a: "Not to build or check a resume. Signing in with Google or GitHub is needed to download, and gives you more free AI credits.",
  },
  {
    q: "Are the templates ATS-friendly?",
    a: `Every template exports real, selectable text. ${ATS_SAFE_COUNT} of them are single-column with no photo, marked "ATS-safe", which is the most reliable choice for online job portals.`,
  },
  {
    q: "Does a high ATS score guarantee an interview?",
    a: "No. Our score checks structure, readability and keyword coverage using published rules. Every employer configures its own applicant tracking system, so no score can predict a specific employer's result or guarantee selection.",
  },
  {
    q: "Will the AI make up experience?",
    a: "No. It only rewrites wording in your summary, bullets and skills. It can't change employers, titles or dates, it's instructed never to invent facts or numbers, and you review every suggestion before it's applied.",
  },
  {
    q: "Where is my resume stored?",
    a: "In your own browser on this device. It isn't saved in our database. Clearing your browser data deletes it, so download a copy you want to keep.",
  },
  {
    q: "What is sent to the AI provider?",
    a: "Only when you use an AI feature or import a resume, the relevant text is sent to our server and to our AI provider, Anthropic, to process that request. We don't store it.",
  },
  {
    q: "Do paid plans renew automatically?",
    a: "No. Credit packs never expire and 30-day passes simply end. Nothing renews or charges you again.",
  },
  {
    q: "How do I delete my data?",
    a: "Your resume lives in your browser, so clearing site data removes it. To delete your account and its records, email us from your account email address.",
  },
];
