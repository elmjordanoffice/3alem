/**
 * Shared rules for My growth: skill areas, levels and days. Pure (no
 * database). The practice itself is the deep cases (./cases.ts).
 *
 * Levels follow the competency framework: 1 Emerging, 2 Developing,
 * 3 Proficient, 4 Advanced. Practice can't show Expert (5); only a full
 * assessment can.
 */
import { ROLE_FOCUS, SKILL_AREAS, type PracticeLevel } from "@/lib/learn/skills";
import type { RoleKey } from "@/lib/learn/types";

/** One stored answer (a GrowAnswer row). */
export interface AnswerLog {
  itemId: string;
  areaKey: string;
  level: number;
  correct: boolean;
  createdAt: Date;
  /** "check" or "daily"; absent counts as daily. */
  source?: string;
  /** Deep cases only: the rating given to each response, and how close they were to ours (0–1). */
  ratings?: number[];
  score?: number | null;
}

export const AREA_KEYS: string[] = SKILL_AREAS.map((a) => a.key);
export const isArea = (key: string): boolean => AREA_KEYS.includes(key);

/** A stable number for a string, for orders that shouldn't change on reload. */
export function seededRank(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return (h ^ (h >>> 13)) >>> 0;
}

export const dayStart = (d: Date): Date => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));

// ---------------------------------------------------------------------------
// Levels from the short situations used before the deep cases (D-083). People
// who practised then keep the level they reached until they do a case.

/** The practice level that fits a working level: Emerging and Developing practised at 2. */
export const practiceLevel = (level: number): PracticeLevel => (level >= 4 ? 4 : level >= 3 ? 3 : 2);

/**
 * Start from the check's result, then walk with practice: three right in a row
 * at the working level (or above) moves up one, three wrong moves down one.
 */
export function walkLevel(start: number, answers: Pick<AnswerLog, "level" | "correct">[]): number {
  let level = Math.min(4, Math.max(1, Math.round(start)));
  let streak = 0;
  for (const a of answers) {
    const at = practiceLevel(level);
    if (a.correct && a.level >= at) streak = streak > 0 ? streak + 1 : 1;
    else if (!a.correct && a.level === at) streak = streak < 0 ? streak - 1 : -1;
    else continue;
    if (streak >= 3 && level < 4) {
      level++;
      streak = 0;
    } else if (streak <= -3 && level > 1) {
      level--;
      streak = 0;
    }
  }
  return level;
}

/** Where someone starts in an area before any evidence: the middle, Proficient. */
export const DEFAULT_LEVEL = 3;

/** Level per area: the check's result walked forward with every answer since. */
export function currentLevels(areas: string[], checked: Record<string, number>, answers: AnswerLog[], since: Date | null): Record<string, number> {
  const after = answers.filter((a) => !since || a.createdAt >= since).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  return Object.fromEntries(areas.map((area) => [area, walkLevel(checked[area] ?? DEFAULT_LEVEL, after.filter((a) => a.areaKey === area))]));
}

// ---------------------------------------------------------------------------
// The starting check covers three areas.

export const CHECK_AREAS = 3;

/** What they want to work on first, then their strengths, then what their kind of work needs. */
export function checkAreas(p: { focus: string[]; strengths: string[]; role?: RoleKey | null }): string[] {
  const order = [...p.focus, ...p.strengths, ...ROLE_FOCUS[p.role ?? "other"]];
  return [...new Set(order.filter(isArea))].slice(0, CHECK_AREAS);
}
