import "server-only";
import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic();

// Claude Haiku 5.5: the low-cost, fast model — about 50x cheaper per token
// than the Opus model used before, which keeps ₹10–₹49 credit pricing
// sustainable. Set ANTHROPIC_REFINE_MODEL to override (e.g. to compare).
export const REFINE_MODEL = process.env.ANTHROPIC_REFINE_MODEL || "claude-haiku-5-5";
