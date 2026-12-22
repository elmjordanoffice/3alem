import { z } from "zod";

/**
 * A CV claim: one statement from a CV, typed so it can be tested (D-084).
 *
 * The CV earns no points. It only decides what the assessment asks about, and
 * each claim ends with a fixed, plain status (./vocabulary.ts) that never
 * judges honesty. Pure: no database, no model.
 */

/** How a claim can be checked. */
export const CLAIM_BANDS = [
  /** "Can do X": checked by work tasks on the same skill. */
  "CAPABILITY",
  /** "Was responsible for X" (people, budget, decisions): checked by the person's own account. */
  "SCOPE",
  /** "Achieved X" (a result, usually with a number): checked by the person's own account. */
  "OUTCOME",
  /** Employer, dates, degree, licence: only a record can check these. */
  "FACT",
] as const;
export type ClaimBand = (typeof CLAIM_BANDS)[number];

export const CLAIM_KINDS = ["duty", "achievement", "skill", "credential", "project", "employment"] as const;
export type ClaimKind = (typeof CLAIM_KINDS)[number];

/** The part the CV says the person played. */
export const CLAIM_ROLES = ["led", "owned", "contributed", "supported", "unclear"] as const;
export type ClaimRole = (typeof CLAIM_ROLES)[number];

export const METRIC_UNITS = ["percent", "currency", "people", "count", "time", "other"] as const;
export type MetricUnit = (typeof METRIC_UNITS)[number];

export const metricSchema = z.object({
  value: z.number(),
  unit: z.enum(METRIC_UNITS),
  /** ISO-like code when unit is currency: SAR, JOD, AED, USD, EUR, GBP… */
  currency: z.string().nullable(),
  /** The words as written, e.g. "SAR 40m", "12 people", "40%". */
  raw: z.string(),
});
export type Metric = z.infer<typeof metricSchema>;

export const RECENCY = ["current", "recent", "older", "unknown"] as const;
export type Recency = (typeof RECENCY)[number];

export interface Claim {
  /** Stable within one CV: "c1", "c2"… in reading order. */
  id: string;
  kind: ClaimKind;
  band: ClaimBand;
  /** The CV's own words, verbatim. No quote, no claim. */
  quote: string;
  /** Offsets of the quote in the CV text, or null when it could not be placed. */
  start: number | null;
  end: number | null;
  /** What the claim is about, without numbers or results, so a question can name it without giving the answer away. */
  topic: string;
  /** Skill keys of the role this claim speaks to (may be empty). */
  skills: string[];
  roleInClaim: ClaimRole;
  metrics: Metric[];
  teamSize: number | null;
  /** A period the claim states, as written ("2021–2023", "in six months"). */
  timeframe: string | null;
  /** Concrete, checkable details in the claim: 0 none … 3 many. */
  specificity: 0 | 1 | 2 | 3;
  /** 0 a skills-list entry, 1 a duty, 2 scope or ownership, 3 a quantified achievement. */
  evidenceStrength: 0 | 1 | 2 | 3;
  /** The level (1–5) the claim implies, when it implies one. */
  claimedLevel: number | null;
  recency: Recency;
}

/** The statuses a claim can end with. Each has one fixed wording (./vocabulary.ts). */
export const CLAIM_STATUSES = [
  "PENDING",
  "SHOWN",
  "PARTLY_SHOWN",
  "NOT_SHOWN",
  "ACCOUNT_CONSISTENT",
  "ACCOUNT_LITTLE_DETAIL",
  "WORTH_CLARIFYING",
  "NEEDS_DOCUMENT",
  "CANDIDATE_RECORD",
  "CONFIRMED_WITH_ISSUER",
  "NOT_COVERED",
] as const;
export type ClaimStatus = (typeof CLAIM_STATUSES)[number];

/** A checkable detail in the person's own account of a claim. */
export const DETAIL_KINDS = ["number", "timeframe", "own_action", "others_role", "method_tool", "obstacle", "baseline"] as const;
export type DetailKind = (typeof DETAIL_KINDS)[number];

export const accountAnalysisSchema = z.object({
  /** Concrete details, each with the person's exact words. */
  details: z.array(z.object({ kind: z.enum(DETAIL_KINDS), quote: z.string() })),
  /** Numbers the person gave, with their exact words in `raw`. */
  numbers: z.array(metricSchema.extend({ quote: z.string() })),
  /** The part the person says they played, in their own words. */
  role: z.enum(CLAIM_ROLES),
  roleQuote: z.string().nullable(),
});
export type AccountAnalysis = z.infer<typeof accountAnalysisSchema>;

/** Where one claim's status came from; shown to the employer next to the status. */
export interface ClaimStatusDetail {
  /** Capability claims: per skill, the evidence the assessment gathered. */
  skills?: { key: string; estimate: number; items: number; claimedLevel: number; met: "met" | "partly" | "not" | "uncovered" }[];
  /** Account claims: the details found, with quotes. */
  details?: { kind: DetailKind; quote: string }[];
  /** Account claims: where the CV and the account differ. */
  differences?: { cvSays: string; accountSays: string; /** The change the account's own start and end figures imply, in percent. */ implied?: number }[];
  /** Account claims: figures in the CV line that the account never gave. */
  unmentioned?: string[];
  /** Who or what set the status: the scorer version, or a reviewer. */
  source?: string;
}

/** One CV claim as the employer report shows it (D-084). */
export interface ReportClaim {
  position: number;
  band: ClaimBand;
  kind: string;
  quote: string;
  topic: string;
  status: ClaimStatus;
  /** Asked about, or covered by work tasks, in this session. */
  tested: boolean;
  skills: { key: string; name: string }[];
  detail: ClaimStatusDetail;
}
