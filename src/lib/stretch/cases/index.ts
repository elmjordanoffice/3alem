import type { LadderKey, Rung, StretchCase } from "../types";
import { CASES as decisions } from "./decisions";
import { CASES as people } from "./people";
import { CASES as partners } from "./partners";

/** Every scene on every ladder. The rules they follow are checked in tests/unit/stretch.test.ts. */
export const STRETCH_CASES: StretchCase[] = [...decisions, ...people, ...partners];

const BY_ID = new Map(STRETCH_CASES.map((c) => [c.id, c]));
export const caseById = (id: string) => BY_ID.get(id);

export function caseFor(ladder: LadderKey, rung: Rung, form: StretchCase["form"]): StretchCase {
  const c = BY_ID.get(`${ladder === "decisions" ? "d" : ladder === "people" ? "p" : "w"}${rung}${form}`);
  if (!c) throw new Error(`No ${ladder} scene at level ${rung}, form ${form}`);
  return c;
}
