import { isSkillLesson, trackOf } from "./skills";

/**
 * A learning plan: the few skills an Aalim assessment says to work on next,
 * carried from the desktop app's results to the phone app (by a link or a QR
 * code) so Learn teaches them first.
 *
 * The link carries skill keys only (e.g. `communication.listening`), never a
 * name, a score or anything else about the person, so it is safe to show on
 * a screen, scan or share. Shared by the web app (which builds the link) and
 * the phone app (which reads it).
 *
 * Only for people looking at their own development results (Grow, or a Team
 * member's own report). Never for Hire candidates.
 */

/** Skills in a plan. */
export const PLAN_MAX = 3;

/** The query parameter that carries the plan: `/plan?s=a,b,c`. */
export const PLAN_PARAM = "s";

/** The keys that make a valid plan: skills Learn teaches, without repeats, at most PLAN_MAX. */
export function cleanPlan(raw: unknown): string[] {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : [];
  const out: string[] = [];
  for (const k of list) {
    const key = typeof k === "string" ? k.trim() : "";
    if (key && isSkillLesson(key) && trackOf(key) && !out.includes(key)) out.push(key);
    if (out.length === PLAN_MAX) break;
  }
  return out;
}

/** The query string for a plan (`s=a,b,c`), or "" when it's empty. */
export function planQuery(skills: string[]): string {
  const keys = cleanPlan(skills);
  return keys.length ? `${PLAN_PARAM}=${keys.map(encodeURIComponent).join(",")}` : "";
}

/** The shape of a report's skill estimates that a plan needs (see src/lib/hire/report-types.ts). */
export interface PlanSource {
  domains: { key: string; subSkills: { key: string; estimate: number; confidence: number }[] }[];
}

/** How sure a score must be to choose a skill on it; below this, a skill is used only to fill the plan. */
export const PLAN_MIN_CONFIDENCE = 0.5;

/**
 * The skills a report says to work on next: the lowest estimates among the
 * skills Learn teaches, preferring ones measured with reasonable confidence.
 * Ties go to the more confident estimate, then to the framework's order.
 * Technical expertise (generated per role) and anything Learn doesn't teach
 * are left out. Chosen from the scores themselves, not from text the AI
 * wrote, so the plan always names real skills.
 */
export function planFromReport(report: PlanSource, max = PLAN_MAX): string[] {
  const all = report.domains.flatMap((d) => d.subSkills).filter((s) => isSkillLesson(s.key) && trackOf(s.key) && Number.isFinite(s.estimate));
  const order = new Map(all.map((s, i) => [s.key, i]));
  const rank = (a: (typeof all)[number], b: (typeof all)[number]) => a.estimate - b.estimate || b.confidence - a.confidence || order.get(a.key)! - order.get(b.key)!;
  const sure = all.filter((s) => s.confidence >= PLAN_MIN_CONFIDENCE).sort(rank);
  const rest = all.filter((s) => s.confidence < PLAN_MIN_CONFIDENCE).sort(rank);
  return cleanPlan([...sure, ...rest].map((s) => s.key)).slice(0, max);
}
