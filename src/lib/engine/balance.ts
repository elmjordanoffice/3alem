import type { CandidateModel, RoleProfile } from "./types";

/**
 * Overused strengths (D-089). A strength is overused when someone gets it
 * right where it fits and then goes just as far where it doesn't. So a flag
 * needs both: right in the situations that call for it, and clearly too much
 * in at least two that call for its opposite. Anything less is no pattern.
 */
export type BalancePair = "decide" | "detail" | "candour" | "control";
export const BALANCE_PAIRS: BalancePair[] = ["decide", "detail", "candour", "control"];

export interface BalanceAnswer {
  id: string;
  /** 1 (all of pole a) to 5 (all of pole b). */
  right: number;
  chosen: number;
}

export type BalanceReading = "adjusts" | "too_much_a" | "too_much_b" | "no_pattern";

/** This far from what the situation called for is "too much". One step off is about right. */
const TOO_FAR = 2;
/** Situations needed on each side before anything is said. */
const MIN_EACH = 2;

export function readBalance(answers: BalanceAnswer[]): BalanceReading | null {
  const forA = answers.filter((x) => x.right <= 2);
  const forB = answers.filter((x) => x.right >= 4);
  if (forA.length < MIN_EACH || forB.length < MIN_EACH) return null;
  const near = (x: BalanceAnswer) => Math.abs(x.chosen - x.right) < TOO_FAR;
  if (answers.every(near)) return "adjusts";
  if (forA.every(near) && forB.filter((x) => x.right - x.chosen >= TOO_FAR).length >= 2) return "too_much_a";
  if (forB.every(near) && forA.filter((x) => x.chosen - x.right >= TOO_FAR).length >= 2) return "too_much_b";
  return "no_pattern";
}

/** Add the answers of one "How far would you go?" set. Pure: returns a copy. */
export function recordBalance(model: CandidateModel, answers: (BalanceAnswer & { pair: BalancePair })[]): CandidateModel {
  const next = structuredClone(model);
  const balance = (next.balance ??= {});
  for (const { pair, ...a } of answers) balance[pair] = [...(balance[pair] ?? []).filter((x) => x.id !== a.id), a];
  return next;
}

export function balanceReadings(model: CandidateModel): { pair: BalancePair; reading: BalanceReading; answers: BalanceAnswer[] }[] {
  return BALANCE_PAIRS.flatMap((pair) => {
    const answers = model.balance?.[pair];
    const reading = answers ? readBalance(answers) : null;
    return reading ? [{ pair, reading, answers: answers! }] : [];
  });
}

/** Which two pairs matter for a role. Decided by the role alone, so everyone for it gets the same set. */
export function balanceSetFor(role: RoleProfile): "people" | "pace" {
  const w = (d: string) => Math.max(role.domainWeights[d] ?? 0, role.critical.includes(d) ? 1 : 0);
  return w("leadership") + w("collaboration") > w("judgment") + w("critical-thinking") ? "people" : "pace";
}
