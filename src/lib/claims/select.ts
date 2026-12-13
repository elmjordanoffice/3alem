import type { Claim, Recency } from "./types";

/**
 * Which claims one session tests (methodology: 3–5 capability claims and
 * 2–3 scope or outcome claims, the most relevant to the role first). Facts
 * are never tested; they go to "needs document check". Pure.
 */

export const MAX_CAPABILITY = 5;
export const MAX_ACCOUNTS = 3;
/** Minutes one "your work in your words" question takes, with its follow-up. */
export const ACCOUNT_MINUTES = 3;

const RECENCY_WEIGHT: Record<Recency, number> = { current: 1, recent: 0.9, unknown: 0.75, older: 0.6 };

export interface Selection {
  /** Claims checked by work tasks on the same skills. */
  capability: Claim[];
  /** Claims checked by the person's own account, in the order asked. */
  accounts: Claim[];
  facts: Claim[];
  /** The primary skill of each capability claim: the engine makes sure it covers these. */
  focusSkills: string[];
}

export function selectClaims(claims: Claim[], importance: (skillKey: string) => number, opts: { maxAccounts?: number } = {}): Selection {
  const relevance = (c: Claim) => (c.skills.length ? Math.max(...c.skills.map(importance)) : 0.3);

  const capability = claims
    .filter((c) => c.band === "CAPABILITY" && c.skills.length > 0)
    .map((c) => ({ c, s: relevance(c) * (1 + c.evidenceStrength / 3) * RECENCY_WEIGHT[c.recency] }))
    .sort((a, b) => b.s - a.s);
  const chosenCap: Claim[] = [];
  const covered = new Set<string>();
  for (const { c } of capability) {
    if (chosenCap.length >= MAX_CAPABILITY) break;
    // One claim per primary skill: two claims on the same skill would be checked by the same tasks.
    if (covered.has(c.skills[0]!)) continue;
    covered.add(c.skills[0]!);
    chosenCap.push(c);
  }

  const max = Math.max(0, Math.min(MAX_ACCOUNTS, opts.maxAccounts ?? MAX_ACCOUNTS));
  const accounts = claims
    .filter((c) => (c.band === "SCOPE" || c.band === "OUTCOME") && c.topic.trim().length >= 6)
    .map((c) => ({ c, s: (0.4 + relevance(c)) * (c.evidenceStrength + c.specificity / 3) * RECENCY_WEIGHT[c.recency] }))
    .sort((a, b) => b.s - a.s)
    .slice(0, max)
    .map((x) => x.c)
    // Ask in CV order: it reads like a walk through the person's career.
    .sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));

  return {
    capability: chosenCap,
    accounts,
    facts: claims.filter((c) => c.band === "FACT"),
    focusSkills: [...new Set(chosenCap.map((c) => c.skills[0]!))],
  };
}

/** Questions that fit the time: never more than a fifth of the session on the CV. */
export function accountsForBudget(totalMinutes: number): number {
  return Math.max(1, Math.min(MAX_ACCOUNTS, Math.floor((totalMinutes * 0.2) / ACCOUNT_MINUTES)));
}
