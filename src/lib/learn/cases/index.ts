import { adaptabilityCases } from "./adaptability";
import { collaborationCases } from "./collaboration";
import { communicationCases } from "./communication";
import { criticalThinkingCases } from "./critical-thinking";
import { judgmentCases } from "./judgment";
import { leadershipCases } from "./leadership";
import { managementCases } from "./management";
import { productThinkingCases } from "./product-thinking";
import type { DeepCase } from "./types";

export { LEANS } from "./types";
export type { CaseResponse, CaseSource, DeepCase, Lean, Rating } from "./types";

/** Every deep case, three to an area. */
export const ALL_CASES: DeepCase[] = [...communicationCases, ...criticalThinkingCases, ...judgmentCases, ...leadershipCases, ...managementCases, ...collaborationCases, ...productThinkingCases, ...adaptabilityCases];

const index = new Map(ALL_CASES.map((c) => [c.id, c]));

export const isCaseId = (id: string): boolean => id.startsWith("case:");
export const caseOf = (id: string): DeepCase | undefined => index.get(id);
export const areaOfCase = (c: DeepCase): string => c.skill.split(".")[0]!;
export const casesIn = (area: string): DeepCase[] => ALL_CASES.filter((c) => areaOfCase(c) === area);
