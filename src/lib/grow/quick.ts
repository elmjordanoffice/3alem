import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { withTenant } from "@/lib/db";
import { WORLDS } from "@/lib/itembank";
import type { RoleKey } from "@/lib/learn/types";
import { readCv } from "./cv";
import { detectFamily, getGrowProfile } from "./profile";
import { currentLevels, isArea, isCorrect, levelFromCheck, parseItemId, type AnswerLog } from "./situations";

/** Kinds of work offered at the quick start (the phone app's roles). */
export const WORK_KINDS: RoleKey[] = ["manager", "engineer", "sales", "founder", "hr", "freelancer", "student", "other"];
/** Years of experience as buckets; the middle of each is stored. */
export const YEAR_BUCKETS = { "0-2": 1, "2-5": 3, "5-10": 7, "10+": 12 } as const;
export type YearBucket = keyof typeof YEAR_BUCKETS;
export const GOALS = ["better", "promotion", "lead", "change", "interviews"] as const;
export type GoalKey = (typeof GOALS)[number];

export interface QuickStartInput {
  work: RoleKey;
  title?: string;
  years: YearBucket;
  goal: GoalKey;
  /** Already good at (area keys). */
  strengths: string[];
  /** Want to work on (area keys, one to three). */
  focus: string[];
  cvText?: string | null;
  /** The goal and title in the person's language, for the coach and the longer cases. */
  goalLabel: string;
  workLabel: string;
}

export const bucketOf = (years: number): YearBucket => (years < 2 ? "0-2" : years < 5 ? "2-5" : years < 10 ? "5-10" : "10+");

/** Save the quick start. Keeps everything the longer cases and the coach already use. */
export async function saveQuickStart(userId: string, input: QuickStartInput) {
  const existing = await getGrowProfile(userId);
  const currentRole = (input.title?.trim() || input.workLabel).slice(0, 120);
  const cvText = input.cvText?.trim() ? input.cvText.trim().slice(0, 40_000) : (existing?.cvText ?? null);
  const career = (cvText ? readCv(cvText, WORLDS) : {}) as unknown as Prisma.InputJsonValue;
  const data = {
    currentRole,
    experienceYears: YEAR_BUCKETS[input.years],
    goal: input.goalLabel.slice(0, 300),
    work: input.work,
    goalKey: input.goal,
    targetFamily: detectFamily(`${input.goalLabel} ${currentRole} ${input.work}`),
    strengths: [...new Set(input.strengths.filter(isArea))].slice(0, 4),
    focus: [...new Set(input.focus.filter(isArea))].slice(0, 3),
    cvText,
    career,
    selfView: (existing?.selfView ?? {}) as Prisma.InputJsonValue,
  };
  return withTenant({ userId }, (tx) =>
    tx.growProfile.upsert({ where: { userId }, create: { userId, hoursPerWeek: 2, ...data }, update: data }),
  );
}

/** The person's short-situation answers, newest last. */
export async function growAnswers(userId: string, take = 600): Promise<AnswerLog[]> {
  const rows = await withTenant({ userId }, (tx) =>
    tx.growAnswer.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take, select: { itemId: true, areaKey: true, level: true, correct: true, createdAt: true, source: true } }),
  );
  return rows.reverse().map((r) => ({ itemId: r.itemId, areaKey: r.areaKey, level: r.level, correct: r.correct, createdAt: r.createdAt, source: r.source }));
}

/** Areas shown on My growth: what they're working on, then strengths. */
export const shownAreas = (p: { focus: string[]; strengths: string[] }) => [...new Set([...p.focus, ...p.strengths])].filter(isArea);

/** Profile, answers and current level per area, in one read. */
export async function growState(userId: string) {
  const profile = await getGrowProfile(userId);
  if (!profile) return null;
  const answers = await growAnswers(userId);
  const checked = (profile.levels ?? {}) as Record<string, number>;
  const areas = shownAreas(profile);
  const levels = currentLevels(areas, checked, answers, profile.checkedAt);
  return { profile, answers, checked, areas, levels };
}

export type AnswerSource = "check" | "daily";

/**
 * Store one answer. Correctness is worked out here from the item, never taken
 * from the browser. Returns whether it was right and, for daily practice,
 * whether it moved the person up a level in that area.
 */
export async function recordAnswer(userId: string, id: string, choice: number, source: AnswerSource) {
  const parsed = parseItemId(id);
  const correct = isCorrect(id, choice);
  if (!parsed || correct === null) return null;
  const areaKey = parsed.skill.split(".")[0]!;
  const before = source === "daily" ? await growState(userId) : null;
  await withTenant({ userId }, (tx) =>
    tx.growAnswer.create({ data: { userId, itemId: id, skillKey: parsed.skill, areaKey, level: parsed.level, choice, correct, source } }),
  );
  let levelUp: { area: string; level: number } | null = null;
  if (before && before.levels[areaKey] !== undefined) {
    const after = currentLevels([areaKey], before.checked, [...before.answers, { itemId: id, areaKey, level: parsed.level, correct, createdAt: new Date() }], before.profile.checkedAt);
    if (after[areaKey]! > before.levels[areaKey]!) levelUp = { area: areaKey, level: after[areaKey]! };
  }
  return { correct, levelUp };
}

/** Finish the quick check: a level per area from the answers given since it started. */
export async function finishCheck(userId: string, startedAt: Date) {
  const profile = await getGrowProfile(userId);
  if (!profile) return null;
  const rows = await withTenant({ userId }, (tx) =>
    tx.growAnswer.findMany({ where: { userId, source: "check", createdAt: { gte: startedAt } }, orderBy: { createdAt: "asc" }, select: { areaKey: true, level: true, correct: true } }),
  );
  if (!rows.length) return null;
  const byArea = new Map<string, { level: number; correct: boolean }[]>();
  for (const r of rows) byArea.set(r.areaKey, [...(byArea.get(r.areaKey) ?? []), r]);
  const found = Object.fromEntries([...byArea].map(([area, list]) => [area, levelFromCheck(list)]));
  const levels = { ...((profile.levels ?? {}) as Record<string, number>), ...found };
  await withTenant({ userId }, (tx) => tx.growProfile.update({ where: { userId }, data: { levels, checkedAt: new Date() } }));
  return found;
}
