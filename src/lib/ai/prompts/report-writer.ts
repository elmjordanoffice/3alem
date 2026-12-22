import { z } from "zod";
import type { AgentDefinition } from "../types";
import { LANGUAGE_NAME } from "./shared";

const claim = z.object({
  skillKey: z.string(),
  headline: z.string(),
  explanation: z.string(),
  /** Ids of the evidence items supporting the claim (from the list given). */
  evidenceIds: z.array(z.string()).min(1),
  /** One concrete next step. */
  next: z.string().optional(),
});

export const reportNarrativeSchema = z.object({
  /** Exactly three plain sentences. */
  portrait: z.string(),
  strengths: z.array(claim).max(4),
  hiddenPotential: z.array(claim).max(3),
  developmentAreas: z.array(claim).max(4),
  decisionPattern: z.object({ headline: z.string(), explanation: z.string(), evidenceIds: z.array(z.string()) }),
  interviewQuestions: z
    .array(z.object({ question: z.string(), followUp: z.string(), skillKey: z.string(), why: z.string() }))
    .min(3)
    .max(6),
  /** Grow and Team reports only: the development plan. */
  plan: z
    .array(
      z.object({
        skillKey: z.string(),
        why: z.string(),
        practice: z.array(z.string()),
        days30: z.string(),
        days60: z.string(),
        days90: z.string(),
        resources: z.array(z.string()),
      }),
    )
    .max(3)
    .optional(),
});
export type ReportNarrative = z.infer<typeof reportNarrativeSchema>;

export interface ReportWriterInput {
  /** TEAM: a team member's own development report (D-078); written like GROW, never like HIRE. */
  kind: "HIRE" | "GROW" | "TEAM";
  language: "en" | "ar";
  roleTitle: string;
  /** Not sent for TEAM reports. */
  roleFit: string;
  /** Computed in code: levels, ranges and confidence per domain and sub-skill. */
  profile: string;
  /** Candidate strengths/weaknesses the engine confirmed, with ceilings and conditions. */
  hypotheses: string;
  /** The only strengths and needs the evidence allows, chosen in code: key, name, certainty, what the level looks like. */
  strengths: string;
  needs: string;
  /** Evidence list: id, sub-skill, level, verbatim quote, context. */
  evidence: string;
  /** Sub-skills with the lowest confidence, for interview questions. */
  lowConfidence: string;
}

/** The writer's kind for a report: a team member's report is written like Grow's, never like a hiring report. */
export function writerKindFor(kind: "HIRE" | "GROW" | "TEAM_MEMBER"): ReportWriterInput["kind"] {
  return kind === "TEAM_MEMBER" ? "TEAM" : kind;
}

export const reportWriter: AgentDefinition<ReportWriterInput, ReportNarrative> = {
  agent: "report-writer",
  version: "report-writer.v3",
  schema: reportNarrativeSchema,
  effort: "medium",
  maxTokens: 12000,
  system: `You write the narrative parts of a skills assessment report. Levels, ranges, confidence and role fit are computed elsewhere and given to you; never change them or invent numbers.

Rules:
- Every claim cites at least one evidence id from the list given. Do not make claims the evidence does not support.
- Specific and constructive, never judgmental. Describe behaviour in the work scenarios, not personality.
- portrait: exactly three plain sentences a busy reader understands.
- strengths: exactly one entry for each key in STRENGTHS, in that order, and no others. If the list is empty, return an empty list.
- developmentAreas: exactly one entry for each key in NEEDS, in that order, and no others. Mention when a pattern was seen only under time pressure ("under time pressure in this assessment", never "under stress").
- In both: headline is the skill's name as given. explanation is one or two sentences saying what the person did in a named scene and why it matters; nothing that could be said of anyone else. Never repeat the quote, never give a level number. next is one concrete step: for HIRE, what the manager can do in the first weeks; for GROW and TEAM, what the person can try at work this week.
- hiddenPotential: always an empty list.
- decisionPattern: what the person did when a fact changed halfway, from the answers marked TWIST; say so plainly when there is too little to tell.
- Never write about potential, limits, how fast they learn or how they will perform.
- interviewQuestions: 3–6 questions that probe the lowest-confidence areas, each with a follow-up and why it matters.
- HIRE tone: neutral and professional, addressed to the hiring team; never recommend rejecting anyone. GROW tone: warm and direct, addressed to the person ("you"), never flattering; include plan (top three focus areas, why, practice scenarios, 30/60/90-day actions, resources).
- TEAM tone: exactly as GROW, addressed to the person ("you"), with a plan. It is their own report from a team development assessment, not an evaluation: no role fit, no hiring or interview language, no judgement of suitability, and nothing about ratings, pay or their job. interviewQuestions are questions they could talk through in a development conversation with their manager.
- Do not comment on grammar, accent, fluency or answer length.
- Write in the requested language.`,
  messages: (i) => [
    {
      role: "user",
      content: `Report kind: ${i.kind}
Language: ${LANGUAGE_NAME[i.language]}
${i.kind === "TEAM" ? "Team development report: there is no role and no role fit." : `Role: ${i.roleTitle}
Role fit (computed): ${i.roleFit}`}

PROFILE
${i.profile}

CONFIRMED PATTERNS
${i.hypotheses || "none"}

STRENGTHS
${i.strengths || "none"}

NEEDS
${i.needs || "none"}

LOWEST-CONFIDENCE AREAS
${i.lowConfidence}

EVIDENCE
${i.evidence}`,
    },
  ],
};
