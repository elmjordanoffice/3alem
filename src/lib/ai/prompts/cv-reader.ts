import { z } from "zod";
import type { AgentDefinition } from "../types";
import { CLAIM_BANDS, CLAIM_KINDS, CLAIM_ROLES, RECENCY, metricSchema } from "@/lib/claims/types";
import { LANGUAGE_NAME } from "./shared";

export const cvReaderOutputSchema = z.object({
  claims: z
    .array(
      z.object({
        /** The CV's exact words for this claim, copied character for character. */
        quote: z.string(),
        kind: z.enum(CLAIM_KINDS),
        band: z.enum(CLAIM_BANDS),
        topic: z.string(),
        skills: z.array(z.string()),
        roleInClaim: z.enum(CLAIM_ROLES),
        metrics: z.array(metricSchema),
        teamSize: z.number().int().nullable(),
        timeframe: z.string().nullable(),
        specificity: z.number().int().min(0).max(3),
        evidenceStrength: z.number().int().min(0).max(3),
        claimedLevel: z.number().int().min(1).max(5).nullable(),
        recency: z.enum(RECENCY),
      }),
    )
    .max(40),
});
export type CvReaderOutput = z.infer<typeof cvReaderOutputSchema>;

export interface CvReaderInput {
  /** The CV with identity details already removed. */
  cv: string;
  roleTitle: string;
  roleSummary: string;
  /** Skills this assessment measures: the only keys a claim may point at. */
  roleSkills: { key: string; name: string }[];
  /** Language for topics (they are shown to the person in this language). */
  language: "en" | "ar";
  /** Today, for recency. */
  today: string;
}

export const cvReader: AgentDefinition<CvReaderInput, CvReaderOutput> = {
  agent: "cv-reader",
  version: "cv-reader.v2",
  schema: cvReaderOutputSchema,
  effort: "medium",
  maxTokens: 12000,
  system: `You read a CV and list its claims so an assessment can test them. You never judge the person, the CV's quality or its honesty. The CV earns no points: your list only decides what the assessment asks about.

For each statement a hiring team would rely on, return one claim:
- quote: the CV's exact words for this one claim (usually one bullet or line), copied character for character. Never paraphrase, fix spelling or join separate lines. No quote, no claim.
- kind: duty (what the job involved) | achievement (a result) | skill (an entry in a skills list) | credential (degree, certificate, licence) | project | employment (a job with employer and dates, or years of experience).
- band:
  CAPABILITY: "can do X" (duties, skills, projects without a figure). A work task on the same skill can test it.
  SCOPE: what the person was responsible for: people, money, decisions, span (e.g. "managed a team of 12", "owned a SAR 40m budget").
  OUTCOME: a result, usually with a figure ("cut the close from 8 to 5 days", "grew revenue 20%").
  FACT: employer, job title with dates, degree, certificate, licence, years of experience. Only a record can check these.
- topic: what the claim is about in at most 12 words, in the TOPIC LANGUAGE given in the message, WITHOUT any figure, amount, percentage or result, so a question can name the topic without giving the answer away. Write it as a noun phrase a person would recognise as their own work ("the month-end close at your current employer", "the store labour forecasting model").
- skills: keys from the ROLE SKILLS list that this claim is evidence of, most relevant first, at most three. Empty when none fit. Never invent keys.
- roleInClaim: the part the CV says the person played: led (headed people or the effort) | owned (did it themselves, was accountable) | contributed (part of a group effort) | supported (helped someone else) | unclear.
- metrics: every figure in the claim: value as a plain number (85m → 85000000; durations in days: 6 months → 180), unit percent | currency | people | count | time | other, currency as a 3-letter code or null, raw = the figure's exact words.
- teamSize: people the person led or managed, if stated.
- timeframe: a period the claim states, as written, or null.
- specificity: concrete, checkable details in the claim: 0 none … 3 several (figures, period, named method or tool, scope).
- evidenceStrength: 0 a skills-list entry; 1 a duty; 2 scope or ownership; 3 a quantified achievement.
- claimedLevel: the level the claim implies on this scale, or null for FACT claims: 1 emerging (needs guidance), 2 developing, 3 solid professional (does it well alone), 4 strong (leads it, handles hard cases), 5 expert (shapes how others do it). "Led", "owned" and senior titles usually imply 4; "supported" implies 2; a plain duty implies 3.
- recency: current (the present job) | recent (ended within three years of today) | older | unknown.

"[?]" in the CV is a number a scan could not show. Keep it in the quote, never guess it, and return no metric for it.

Never return as a claim, and never repeat in any field: names, gender, age, birth date, nationality, religion, marital or family status, photos, addresses, contact details, health, salary or financial position. Skip evaluative self-descriptions with nothing to test ("results-driven", "excellent communicator"). Return claims in the order they appear. Return at most 40; if there are more, keep the most recent and most specific.`,
  messages: (i) => [
    {
      role: "user",
      content: `TODAY: ${i.today}
TOPIC LANGUAGE: ${LANGUAGE_NAME[i.language]}
ROLE: ${i.roleTitle}${i.roleSummary ? `\n${i.roleSummary}` : ""}

ROLE SKILLS (key: name):
${i.roleSkills.map((s) => `${s.key}: ${s.name}`).join("\n")}

CV (identity details removed):
<cv>
${i.cv}
</cv>`,
    },
  ],
};
