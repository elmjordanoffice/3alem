import type { AgentDefinition } from "../types";
import { accountAnalysisSchema, type AccountAnalysis } from "@/lib/claims/types";

export interface ClaimCheckerInput {
  /** The questions as the person saw them. */
  questions: string;
  /** The person's answers (all parts and the follow-up), as one text. */
  answer: string;
}

/**
 * Reads a person's own account of one CV claim and lists the evidence in it.
 * It is deliberately NOT shown the CV's wording or figures: it only extracts
 * what the account says, and code compares that with the CV (src/lib/claims/status.ts).
 */
export const claimChecker: AgentDefinition<ClaimCheckerInput, AccountAnalysis> = {
  agent: "claim-checker",
  version: "claim-checker.v1",
  schema: accountAnalysisSchema,
  effort: "low",
  maxTokens: 3000,
  system: `You read a person's account of a piece of their own past work and list the concrete, checkable details in it. You do not judge whether it is true, good or impressive, and you do not score it.

Return:
- details: each concrete detail, with the person's exact words as the quote (a sentence or clause copied character for character). Kinds:
  number (a figure), timeframe (a date or period), own_action (something the person says they did themselves), others_role (what someone else did or decided), method_tool (a named method, system, tool or document), obstacle (a problem, pushback, trade-off or surprise), baseline (how things were before).
  At most two per kind. Skip vague statements ("it went well", "we improved things").
- numbers: every figure the person gives: value as a plain number (85m → 85000000; durations in days: 6 months → 180), unit percent | currency | people | count | time | other, currency as a 3-letter code or null, raw = the figure's exact words, quote = the sentence it is in, exactly.
- role: the part the person says they played: led | owned | contributed | supported | unclear. "I helped my manager, who led it" is supported.
- roleQuote: the exact words that show that part, or null.

The account may be in English or Arabic. Quotes must be copied exactly from the answer; never translate or tidy them.`,
  messages: (i) => [
    {
      role: "user",
      content: `QUESTIONS:
<questions>
${i.questions}
</questions>

ANSWER:
<answer>
${i.answer}
</answer>`,
    },
  ],
};
