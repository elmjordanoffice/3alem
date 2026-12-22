import type { AccountAnalysis, Claim, ClaimStatus, ClaimStatusDetail, DetailKind, Metric } from "./types";

/**
 * Deterministic status rules (D-084). The model only finds evidence (levels
 * with quotes, details with quotes); these rules decide the status, so the
 * same evidence always gives the same line in the report.
 */

/** A claimed level is met within half a level (about the scoring error); "partly" within a level and a quarter. */
export const MET_WITHIN = 0.5;
export const PARTLY_WITHIN = 1.25;
/** At least two different items must show a skill before it counts as shown (two probes per claim). */
export const MIN_ITEMS = 2;

export interface SkillEvidence {
  mean: number;
  distinctItems: number;
}

/** A capability claim against what the assessment measured on the same skills. */
export function capabilityStatus(claim: Pick<Claim, "skills" | "claimedLevel">, estimates: Record<string, SkillEvidence | undefined>): { status: ClaimStatus; detail: ClaimStatusDetail } {
  const level = claim.claimedLevel ?? 3;
  const skills = claim.skills.map((key) => {
    const e = estimates[key];
    const items = e?.distinctItems ?? 0;
    const estimate = Math.round((e?.mean ?? 0) * 10) / 10;
    const met: "met" | "partly" | "not" | "uncovered" =
      !e || items < MIN_ITEMS ? "uncovered" : e.mean >= level - MET_WITHIN ? "met" : e.mean >= level - PARTLY_WITHIN ? "partly" : "not";
    return { key, estimate, items, claimedLevel: level, met };
  });
  const covered = skills.filter((s) => s.met !== "uncovered");
  let status: ClaimStatus;
  if (covered.length === 0) status = "NOT_COVERED";
  else if (covered.every((s) => s.met === "met")) status = "SHOWN";
  else if (covered.some((s) => s.met === "met" || s.met === "partly")) status = "PARTLY_SHOWN";
  else status = "NOT_SHOWN";
  return { status, detail: { skills } };
}

/** Numbers agree when within 20% of each other (or within one, for small counts). */
export function sameFigure(a: number, b: number): boolean {
  if (a === b) return true;
  if (Math.max(Math.abs(a), Math.abs(b)) <= 10) return Math.abs(a - b) <= 1;
  return Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b)) <= 0.2;
}

/** Checkable details needed for an account to count as specific. */
export const SPECIFIC_DETAIL_KINDS = 3;

/** "A team of 12 warehouse staff": the size of a team, when the number was not read as people. */
function teamFigure(claim: Pick<Claim, "metrics" | "quote" | "teamSize">): Metric | null {
  if (!claim.teamSize || claim.metrics.some((m) => m.unit === "people") || !/\bteams?\b|فريق|فرق/iu.test(claim.quote)) return null;
  const read = claim.metrics.find((m) => m.unit === "count" && m.value === claim.teamSize);
  return { value: claim.teamSize, unit: "people", currency: null, raw: read?.raw ?? String(claim.teamSize) };
}

/**
 * A scope or outcome claim against the person's own account of it, given
 * before they see the CV's figures. Differences are listed, never judged;
 * a person reviews any "worth clarifying" line before acting on it.
 */
export function accountStatus(claim: Pick<Claim, "metrics" | "roleInClaim" | "quote" | "teamSize">, account: AccountAnalysis | null, answered: boolean): { status: ClaimStatus; detail: ClaimStatusDetail } {
  if (!answered || !account) return { status: "NOT_COVERED", detail: {} };
  const differences: NonNullable<ClaimStatusDetail["differences"]> = [];

  // The same kind of figure, clearly different: "12 people" against "about 4".
  const comparable = (m: Metric) => m.unit === "percent" || m.unit === "currency" || m.unit === "people" || m.unit === "time";
  const team = teamFigure(claim);
  const figures = [...claim.metrics.filter(comparable), ...(team ? [team] : [])];
  for (const cv of figures) {
    const same = account.numbers.filter((n) => n.unit === cv.unit && (cv.unit !== "currency" || !cv.currency || !n.currency || n.currency === cv.currency));
    if (same.length === 0) continue;
    if (same.some((n) => sameFigure(n.value, cv.value))) continue;
    // "From 8 to 5 days": an account that gives both ends agrees if either end matches.
    if (cv.unit === "time" && claim.metrics.filter((m) => m.unit === "time").some((m) => same.some((n) => sameFigure(n.value, m.value)))) continue;
    const nearest = [...same].sort((a, b) => Math.abs(a.value - cv.value) - Math.abs(b.value - cv.value))[0]!;
    differences.push({ cvSays: cv.raw, accountSays: nearest.quote || nearest.raw });
  }
  // "Cut it by 30%" against an account that gives the start and the end: "5 days … 4.5 days" is about 10%.
  const percents = claim.metrics.filter((m) => m.unit === "percent");
  if (percents.length && !account.numbers.some((n) => n.unit === "percent")) {
    const change = impliedChange(account.numbers);
    if (change && !percents.some((p) => sameFigure(change.percent, p.value) || Math.abs(change.percent - p.value) <= 5)) {
      differences.push({ cvSays: percents[0]!.raw, accountSays: change.quote, implied: change.percent });
    }
  }
  // The CV says they led; the account says they helped.
  if ((claim.roleInClaim === "led" || claim.roleInClaim === "owned") && account.role === "supported" && account.roleQuote) {
    differences.push({ cvSays: claim.quote, accountSays: account.roleQuote });
  }

  const kinds = new Set<DetailKind>(account.details.map((d) => d.kind));
  const details = account.details.slice(0, 6);
  if (differences.length) return { status: "WORTH_CLARIFYING", detail: { differences, details } };

  // The CV's figures the account never gave: a detailed answer about something
  // else must not read as support for "a JOD 400,000 budget".
  const given = (cv: Metric) =>
    // "I ran a team of 12": a bare number is enough when it is the same one.
    (cv.unit === "people" && account.numbers.some((n) => n.unit === "count" && n.value === cv.value)) ||
    account.numbers.some((n) => n.unit === cv.unit && (cv.unit !== "currency" || !cv.currency || !n.currency || n.currency === cv.currency) && sameFigure(n.value, cv.value)) ||
    (cv.unit === "percent" && impliedChange(account.numbers) !== null) ||
    // "From 8 to 5 days": either end is enough.
    (cv.unit === "time" && figures.some((m) => m.unit === "time" && account.numbers.some((n) => n.unit === "time" && sameFigure(n.value, m.value))));
  const missing = figures.filter((m) => !given(m));
  const unmentioned = missing.length ? { unmentioned: [...new Set(missing.map((m) => m.raw))] } : {};

  const specific = kinds.size >= SPECIFIC_DETAIL_KINDS && (kinds.has("own_action") || kinds.has("number") || kinds.has("baseline"));
  const backed = figures.length === 0 || missing.length < figures.length;
  return { status: specific && backed ? "ACCOUNT_CONSISTENT" : "ACCOUNT_LITTLE_DETAIL", detail: { details, ...unmentioned } };
}

/**
 * The change an account describes, from a start and an end figure of the same
 * kind given one after the other ("about 5 days … about 4.5 days"), as a
 * percentage of the start. Figures more than ten times apart are not a pair.
 */
export function impliedChange(numbers: AccountAnalysis["numbers"]): { percent: number; quote: string } | null {
  let found: { percent: number; quote: string } | null = null;
  for (let i = 1; i < numbers.length; i++) {
    const a = numbers[i - 1]!;
    const b = numbers[i]!;
    if (a.unit !== b.unit || a.unit === "percent" || a.value <= 0 || b.value <= 0 || a.value === b.value) continue;
    if (a.unit === "currency" && a.currency && b.currency && a.currency !== b.currency) continue;
    const ratio = b.value / a.value;
    if (ratio > 10 || ratio < 0.1) continue;
    const qa = a.quote || a.raw;
    const qb = b.quote || b.raw;
    found = { percent: Math.round((Math.abs(b.value - a.value) / a.value) * 100), quote: qa === qb ? qa : `${qa} … ${qb}` };
  }
  return found;
}

/** Jobs, dates and qualifications: only a record can check them. */
export function factStatus(): { status: ClaimStatus; detail: ClaimStatusDetail } {
  return { status: "NEEDS_DOCUMENT", detail: {} };
}
