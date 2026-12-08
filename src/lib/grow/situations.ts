/**
 * Short situations for My growth: the two-minute level check and the daily
 * three. Pure (no database), so the pages, the server actions and the tests
 * share one set of rules.
 *
 * The situations come from the skill tracks the phone app teaches
 * (src/lib/learn/skills): two or three sentences, three options, one best
 * answer and a reason for each. They are written for learning and never come
 * from the hiring assessment's scenario bank, so nobody can rehearse the
 * assessment here (D-071).
 *
 * Levels follow the competency framework: 1 Emerging, 2 Developing,
 * 3 Proficient, 4 Advanced. Practice can't show Expert (5); only a full
 * assessment can.
 */
import { ROLE_FOCUS, SKILL_AREAS, subSkillOf, trackOf, tracksIn, type PracticeLevel, type SkillTrack } from "@/lib/learn/skills";
import type { Practice, RoleKey, Text } from "@/lib/learn/types";

/** A situation ready to show: options shuffled, each keeping its original index. */
export interface Situation {
  /** Stable id: the skill key for level 2, `${skill}@3` or `${skill}@4` above that. */
  id: string;
  skill: string;
  area: string;
  level: PracticeLevel;
  skillName: Text;
  situation: Text;
  question: Text;
  options: { i: number; text: Text; why: Text }[];
  /** Original index of the best option. */
  correct: number;
  /** The one idea to take away, shown after answering. */
  idea: Text;
}

/** One stored answer (a GrowAnswer row). */
export interface AnswerLog {
  itemId: string;
  areaKey: string;
  level: number;
  correct: boolean;
  createdAt: Date;
  /** "check" or "daily"; absent counts as daily. */
  source?: string;
}

export const AREA_KEYS: string[] = SKILL_AREAS.map((a) => a.key);
export const isArea = (key: string): boolean => AREA_KEYS.includes(key);

const DAY = 86_400_000;

// ---------------------------------------------------------------------------
// Seeded randomness, so a person's day and check are stable across reloads.

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: string) {
  let a = hash(seed) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(list: readonly T[], seed: string): T[] {
  const r = rng(seed);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

// ---------------------------------------------------------------------------
// Items

const practiceOf = (t: SkillTrack, level: PracticeLevel): Practice => (level === 2 ? t.lesson.practice : level === 3 ? t.proficient : t.advanced);

export const itemId = (skill: string, level: PracticeLevel): string => (level === 2 ? skill : `${skill}@${level}`);

/** The skill and level an item id stands for, or null if it isn't one. */
export function parseItemId(id: string): { skill: string; level: PracticeLevel } | null {
  const [skill, lv] = id.split("@");
  const level = lv === undefined ? 2 : Number(lv);
  if (!skill || !trackOf(skill) || (level !== 2 && level !== 3 && level !== 4)) return null;
  return { skill, level };
}

const areaOfSkill = (skill: string) => skill.split(".")[0]!;

/** The situation for an item id, with options in a stable order for this seed. */
export function situationFor(id: string, seed = ""): Situation | null {
  const parsed = parseItemId(id);
  if (!parsed) return null;
  const track = trackOf(parsed.skill)!;
  const p = practiceOf(track, parsed.level);
  const correct = p.options.findIndex((o) => o.correct);
  return {
    id,
    skill: parsed.skill,
    area: areaOfSkill(parsed.skill),
    level: parsed.level,
    skillName: subSkillOf(parsed.skill)?.name ?? track.lesson.title,
    situation: p.situation,
    question: p.question,
    options: shuffled(
      p.options.map((o, i) => ({ i, text: o.text, why: o.why })),
      `${seed}:${id}`,
    ),
    correct,
    idea: track.lesson.takeaway,
  };
}

/** Whether a choice (original option index) is the best answer. Used on the server; never trusts the client. */
export function isCorrect(id: string, choice: number): boolean | null {
  const parsed = parseItemId(id);
  if (!parsed) return null;
  const options = practiceOf(trackOf(parsed.skill)!, parsed.level).options;
  if (!Number.isInteger(choice) || choice < 0 || choice >= options.length) return null;
  return options[choice]!.correct;
}

// ---------------------------------------------------------------------------
// Levels

/** The practice level that fits a working level: Emerging and Developing practise at 2. */
export const practiceLevel = (level: number): PracticeLevel => (level >= 4 ? 4 : level >= 3 ? 3 : 2);

/**
 * The working level in one area: start from the check's result, then walk
 * with practice. Three right in a row at the working level (or above) moves up
 * one; three wrong in a row at the working level moves down one. Up to
 * Advanced (4), down to Emerging (1).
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

/** Current working level per area: the check's result walked forward with every answer since. */
export function currentLevels(areas: string[], checked: Record<string, number>, answers: AnswerLog[], since: Date | null): Record<string, number> {
  const after = answers.filter((a) => !since || a.createdAt >= since).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  return Object.fromEntries(areas.map((area) => [area, walkLevel(checked[area] ?? DEFAULT_LEVEL, after.filter((a) => a.areaKey === area))]));
}

// ---------------------------------------------------------------------------
// The quick check: three areas, two situations each, about two minutes.

export const CHECK_AREAS = 3;

/** Which areas the check covers: what they want to work on first, then their strengths, then what their kind of work needs. */
export function checkAreas(p: { focus: string[]; strengths: string[]; role?: RoleKey | null }): string[] {
  const order = [...p.focus, ...p.strengths, ...ROLE_FOCUS[p.role ?? "other"]];
  return [...new Set(order.filter(isArea))].slice(0, CHECK_AREAS);
}

/** One area of the check: the first situation is Proficient; a right answer leads to `up` (Advanced), a wrong one to `down` (Developing). */
export interface CheckStep {
  area: string;
  first: Situation;
  up: Situation;
  down: Situation;
}

export function checkPlan(areas: string[], seed: string): CheckStep[] {
  return areas.map((area) => {
    const [a, b, c] = shuffled(tracksIn(area), `${seed}:check:${area}`);
    return {
      area,
      first: situationFor(itemId(a!.skill, 3), seed)!,
      up: situationFor(itemId(b!.skill, 4), seed)!,
      down: situationFor(itemId((c ?? b)!.skill, 2), seed)!,
    };
  });
}

/** The level a check shows in one area: the highest level answered right, or Emerging if none. */
export function levelFromCheck(answers: Pick<AnswerLog, "level" | "correct">[]): number {
  const right = answers.filter((a) => a.correct).map((a) => a.level);
  return right.length ? Math.min(4, Math.max(...right)) : 1;
}

// ---------------------------------------------------------------------------
// The daily three

export type DailyKind = "review" | "practice" | "stretch";
export interface DailyPick {
  id: string;
  kind: DailyKind;
}

export const DAILY_COUNT = 3;
/** An item answered right isn't shown again for this long. */
export const REST_DAYS = 14;

/** `YYYY-MM-DD` in UTC. */
export const dayKey = (d: Date): string => d.toISOString().slice(0, 10);
export const dayStart = (d: Date): Date => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));

/**
 * Today's situations. Stable for the day: only answers from before today
 * count, so the set doesn't shift while someone works through it.
 *   1. a review of something missed before, if there is one;
 *   2. practice at their level in the areas they're working on, taking turns;
 *   3. a stretch, one level up, when there's room to climb.
 * Items answered right in the last two weeks rest.
 */
export function dailySet(input: {
  userId: string;
  now: Date;
  areas: string[];
  levels: Record<string, number>;
  history: AnswerLog[];
  /** Extra rounds after the day's three ("three more"): items answered today are skipped too. */
  round?: number;
  count?: number;
}): DailyPick[] {
  const { userId, now, levels } = input;
  const round = input.round ?? 0;
  const count = input.count ?? DAILY_COUNT;
  const today = dayStart(now);
  const areas = input.areas.filter(isArea).length ? input.areas.filter(isArea) : ROLE_FOCUS.other.slice(0, 3);
  const seed = `${userId}:${dayKey(now)}:${round}`;
  const before = input.history.filter((a) => a.createdAt < today);
  const answeredToday = new Set(input.history.filter((a) => a.createdAt >= today).map((a) => a.itemId));
  // Seen today in the quick check: not again today. (Daily answers don't count here, so the set stays put while it's worked through.)
  const checkedToday = new Set(input.history.filter((a) => a.createdAt >= today && a.source === "check").map((a) => a.itemId));
  const resting = new Set(before.filter((a) => a.correct && a.createdAt.getTime() >= today.getTime() - REST_DAYS * DAY).map((a) => a.itemId));
  const seen = new Set(before.map((a) => a.itemId));
  const picked: DailyPick[] = [];
  const taken = (id: string) => picked.some((p) => p.id === id) || checkedToday.has(id) || (round > 0 && answeredToday.has(id));

  // 1. A review: the most recent miss that hasn't been answered right since.
  const latest = new Map<string, AnswerLog>();
  for (const a of [...before].sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime())) latest.set(a.itemId, a);
  const misses = [...latest.values()].filter((a) => !a.correct && areas.includes(a.areaKey)).sort((x, y) => y.createdAt.getTime() - x.createdAt.getTime());
  const review = misses.find((m) => !taken(m.itemId));
  if (review && round === 0) picked.push({ id: review.itemId, kind: "review" });

  // Pick an unseen item in an area at a level; fall back to seen-but-not-resting, then anything not taken.
  const choose = (area: string, level: PracticeLevel, salt: string): string | null => {
    const ids = shuffled(tracksIn(area), `${seed}:${area}:${level}:${salt}`).map((t) => itemId(t.skill, level));
    return ids.find((id) => !taken(id) && !seen.has(id)) ?? ids.find((id) => !taken(id) && !resting.has(id)) ?? ids.find((id) => !taken(id)) ?? null;
  };

  // 2 and 3. Practice, taking turns through the areas, with the last slot a stretch.
  const offset = Math.floor(today.getTime() / DAY) + round;
  for (let n = 0; picked.length < count && n < count * areas.length * 2; n++) {
    const area = areas[(offset + n) % areas.length]!;
    const working = levels[area] ?? DEFAULT_LEVEL;
    const last = picked.length === count - 1;
    const stretch = last && practiceLevel(working) < 4;
    const level = stretch ? ((practiceLevel(working) + 1) as PracticeLevel) : practiceLevel(working);
    const id = choose(area, level, String(n));
    if (id) picked.push({ id, kind: stretch ? "stretch" : "practice" });
  }
  return picked;
}

/** Answers today, in the order given, and whether the day's set is done. */
export function todayProgress(set: DailyPick[], history: AnswerLog[], now: Date) {
  const today = dayStart(now);
  const answered = new Map(history.filter((a) => a.createdAt >= today && a.source !== "check").map((a) => [a.itemId, a]));
  const remaining = set.filter((p) => !answered.has(p.id));
  return { remaining, done: remaining.length === 0, answeredToday: answered.size };
}
