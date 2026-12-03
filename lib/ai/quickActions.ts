import { NO_INVENT } from "@/lib/ats/fixes";

// One-click instructions for the AI assistant. Each costs one credit, ends
// with the no-fabrication rule, and must stay under the refine API's
// 500-character instruction limit (longest today: ~330).
export interface QuickAction {
  id: string;
  label: string;
  instruction: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "summary",
    label: "Improve summary",
    instruction: `Rewrite my professional summary as 2-4 sentences (40-80 words): role and level, years of experience, top skills and one achievement already in my resume. ${NO_INVENT}`,
  },
  {
    id: "bullets",
    label: "Improve bullet points",
    instruction: `Improve my experience bullets: start each with a strong action verb, keep each to one or two lines and make the impact clear. Keep every fact and number exactly as it is. ${NO_INVENT}`,
  },
  {
    id: "achievements",
    label: "Duties → achievements",
    instruction: `Rewrite bullets that only list duties so they state the outcome or purpose, using only results already in my resume. Never add a number; if a metric would help, leave the bullet without one. ${NO_INVENT}`,
  },
  {
    id: "shorten",
    label: "Shorten resume",
    instruction: `Make my resume more concise: cut filler words, merge bullets that overlap and shorten bullets over 30 words, keeping every distinct fact. ${NO_INVENT}`,
  },
  {
    id: "readability",
    label: "Improve readability",
    instruction: `Improve readability: plain, direct language, consistent tense (past tense for past roles, present for my current role) and no stacked jargon. ${NO_INVENT}`,
  },
  {
    id: "repetition",
    label: "Remove repetition",
    instruction: `Remove repeated content: bullets or phrases that say the same thing twice across my summary and roles, and repeated opening verbs. ${NO_INVENT}`,
  },
];
