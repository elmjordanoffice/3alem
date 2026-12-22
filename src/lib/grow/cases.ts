/**
 * Deep cases in My growth: one realistic scene, five believable responses,
 * and a rating for each. Pure (no database), so the pages, the server actions
 * and the tests share one set of rules.
 *
 * A case has no single right answer to spot. What counts is how close
 * someone's five ratings are to ours, which gives a graded result and shows
 * where their judgement and the evidence part ways (D-085).
 */
import { ALL_CASES, LEANS, areaOfCase, caseOf, casesIn, type DeepCase, type Lean, type Rating } from "@/lib/learn/cases";
import { subSkillOf } from "@/lib/learn/skills";
import type { Text } from "@/lib/learn/types";
import { closenessOf, levelFromCloseness } from "./closeness";
import { currentLevels, dayStart, seededRank, type AnswerLog } from "./situations";

export const RATINGS: Rating[] = [1, 2, 3, 4];

/** A case ready to show. Responses are shuffled per person, each keeping its original index. */
export interface CaseView {
  id: string;
  area: string;
  skillName: Text;
  title: Text;
  scene: Text[];
  facts?: DeepCase["facts"];
  ask: Text;
  responses: { i: number; text: Text; rating: Rating; why: Text }[];
  belief: DeepCase["belief"];
  source: DeepCase["source"];
  steps: Text[];
  experiment: Text;
}

export function caseView(id: string, seed = ""): CaseView | null {
  const c = caseOf(id);
  if (!c) return null;
  return {
    id: c.id,
    area: areaOfCase(c),
    skillName: subSkillOf(c.skill)?.name ?? c.title,
    title: c.title,
    scene: c.scene,
    facts: c.facts,
    ask: c.ask,
    responses: c.responses.map((x, i) => ({ i, text: x.text, rating: x.rating, why: x.why })).sort((a, b) => seededRank(`${seed}:${id}:${a.i}`) - seededRank(`${seed}:${id}:${b.i}`)),
    belief: c.belief,
    source: c.source,
    steps: c.steps,
    experiment: c.experiment,
  };
}

// ---------------------------------------------------------------------------
// Scoring

/** How close someone's ratings are to ours, 0 to 1. Null if the ratings don't fit the case. */
export function closeness(id: string, ratings: number[]): number | null {
  const c = caseOf(id);
  if (!c || ratings.length !== c.responses.length || ratings.some((r) => !RATINGS.includes(r as Rating))) return null;
  return closenessOf(
    c.responses.map((x) => x.rating),
    ratings,
  );
}

/** A level needs at least this many cases in the area before we stop calling it a first estimate. */
export const FIRM_CASES = 2;
/** Older cases stop counting, so the level follows the person. */
const RECENT_CASES = 4;

const isCase = (a: AnswerLog): a is AnswerLog & { score: number } => typeof a.score === "number";

/** Cases answered in an area, counting a repeated case once (its latest answer). */
function latestInArea(area: string, answers: AnswerLog[]) {
  const latest = new Map<string, AnswerLog & { score: number }>();
  for (const a of answers) if (isCase(a) && a.areaKey === area) latest.set(a.itemId, a);
  return [...latest.values()].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

export const casesDone = (area: string, answers: AnswerLog[]): number => latestInArea(area, answers).length;

/**
 * Current level per area: the average closeness of the latest cases there.
 * Until someone has done a case in an area, whatever the older short
 * situations showed still stands.
 */
export function levelsNow(areas: string[], checked: Record<string, number>, answers: AnswerLog[], since: Date | null): Record<string, number> {
  const earlier = currentLevels(areas, checked, answers.filter((a) => !isCase(a)), since);
  return Object.fromEntries(
    areas.map((area) => {
      const recent = latestInArea(area, answers).slice(-RECENT_CASES);
      return [area, recent.length ? levelFromCloseness(recent.reduce((n, a) => n + a.score, 0) / recent.length) : earlier[area]!];
    }),
  );
}

// ---------------------------------------------------------------------------
// Which case, when

/** A case rests this long before it can come back. */
const REST_DAYS = 14;
const DAY = 86_400_000;

/**
 * Every case, best next one first. New cases come first, taking turns through
 * the areas the person is working on, then the rest of the areas. When
 * everything has been seen, the ones they judged least well come back, after
 * a rest.
 */
export function rankCases(input: { userId: string; now: Date; areas: string[]; history: AnswerLog[] }): DeepCase[] {
  const day = Math.floor(dayStart(input.now).getTime() / DAY);
  const last = new Map<string, AnswerLog>();
  for (const a of input.history) if (isCase(a) && (last.get(a.itemId)?.createdAt ?? 0) <= a.createdAt) last.set(a.itemId, a);
  const n = input.areas.length;
  const key = (c: DeepCase): number[] => {
    const seen = last.get(c.id);
    const at = input.areas.indexOf(areaOfCase(c));
    const turn = at === -1 ? n : (at - (day % n) + n) % n;
    const rank = seededRank(`${input.userId}:${c.id}`);
    if (!seen) return [0, turn, c.level, rank];
    const rested = dayStart(input.now).getTime() - seen.createdAt.getTime() >= REST_DAYS * DAY;
    return rested ? [1, seen.score ?? 0, turn, rank] : [2, seen.createdAt.getTime(), turn, rank];
  };
  return ALL_CASES.map((c) => ({ c, k: key(c) }))
    .sort((a, b) => a.k.map((v, i) => v - b.k[i]!).find((d) => d !== 0) ?? 0)
    .map((x) => x.c);
}

/**
 * Today's case, whether it's done, and another one for anyone who wants it.
 * Today's own answers don't move today's case, so it stays put on reload.
 */
export function todaysCase(input: { userId: string; now: Date; areas: string[]; history: AnswerLog[] }): { id: string; done: boolean; another: string } {
  const start = dayStart(input.now);
  const today = input.history.filter((a) => isCase(a) && a.createdAt >= start && a.source !== "check");
  const before = input.history.filter((a) => !today.includes(a));
  const answered = new Set(today.map((a) => a.itemId));
  const first = rankCases({ ...input, history: before })[0]!;
  // Any case done today counts as today's.
  const another = rankCases(input).find((c) => c.id !== first.id && !answered.has(c.id))!;
  return { id: first.id, done: today.length > 0, another: answered.has(first.id) || !today.length ? another.id : first.id };
}

/** The starting check: one case per area, unseen ones first. */
export function checkCases(areas: string[], userId: string, now: Date, history: AnswerLog[]): string[] {
  const ranked = rankCases({ userId, now, areas, history });
  return areas.flatMap((area) => {
    const c = ranked.find((x) => areaOfCase(x) === area);
    return c && casesIn(area).length ? [c.id] : [];
  });
}

// ---------------------------------------------------------------------------
// Patterns

export type Pattern = { kind: "soon"; left: number } | { kind: "none"; cases: number } | { kind: "pull"; lean: Lean; over: number; shown: number };

/** Cases needed before saying anything about a pattern. */
export const PATTERN_CASES = 4;

/**
 * The pull that shows up in someone's own ratings: a kind of response they
 * keep rating higher than we do. It only speaks when the same pull shows up
 * at least three times and in most of the chances it had.
 */
export function patternIn(answers: AnswerLog[]): Pattern {
  const latest = new Map<string, AnswerLog>();
  for (const a of answers) if (isCase(a) && a.ratings?.length) latest.set(a.itemId, a);
  if (latest.size < PATTERN_CASES) return { kind: "soon", left: PATTERN_CASES - latest.size };
  const tally = Object.fromEntries(LEANS.map((l) => [l, { over: 0, shown: 0 }])) as Record<Lean, { over: number; shown: number }>;
  for (const a of latest.values()) {
    caseOf(a.itemId)?.responses.forEach((x, i) => {
      if (!x.lean) return;
      tally[x.lean].shown++;
      if (a.ratings![i]! > x.rating) tally[x.lean].over++;
    });
  }
  const top = LEANS.map((lean) => ({ lean, ...tally[lean] }))
    .filter((x) => x.over >= 3 && x.over / x.shown >= 0.6)
    .sort((a, b) => b.over / b.shown - a.over / a.shown || b.over - a.over)[0];
  return top ? { kind: "pull", ...top } : { kind: "none", cases: latest.size };
}
