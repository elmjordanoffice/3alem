import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { withTenant } from "@/lib/db";
import { WORLDS } from "@/lib/itembank";
import type { RoleKey } from "@/lib/learn/types";
import { readCv } from "./cv";
import { detectFamily, getGrowProfile } from "./profile";
import { caseOf } from "@/lib/learn/cases";
import { closeness, levelsNow } from "./cases";
import { GOOD } from "./closeness";
import { isArea, type AnswerLog } from "./situations";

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

/** The person's answers, newest last. */
export async function growAnswers(userId: string, take = 600): Promise<AnswerLog[]> {
  const rows = await withTenant({ userId }, (tx) =>
    tx.growAnswer.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take, select: { itemId: true, areaKey: true, level: true, correct: true, createdAt: true, source: true, ratings: true, score: true } }),
  );
  return rows.reverse();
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
  const levels = levelsNow(areas, checked, answers, profile.checkedAt);
  return { profile, answers, checked, areas, levels };
}

export type AnswerSource = "check" | "daily";

/**
 * Store someone's ratings for a case. How close they were is worked out here,
 * never taken from the browser. Returns the score and, for practice, whether
 * it moved them up a level in that area.
 */
export async function recordCase(userId: string, id: string, ratings: number[], source: AnswerSource) {
  const c = caseOf(id);
  const score = closeness(id, ratings);
  if (!c || score === null) return null;
  const areaKey = c.skill.split(".")[0]!;
  const correct = score >= GOOD;
  const before = source === "daily" ? await growState(userId) : null;
  await withTenant({ userId }, (tx) => tx.growAnswer.create({ data: { userId, itemId: id, skillKey: c.skill, areaKey, level: c.level, ratings, score, correct, source } }));
  let levelUp: { area: string; level: number } | null = null;
  // Only a move from a level already shown counts as moving up.
  if (before && before.areas.includes(areaKey) && (before.checked[areaKey] !== undefined || before.answers.some((a) => a.areaKey === areaKey))) {
    const row: AnswerLog = { itemId: id, areaKey, level: c.level, correct, createdAt: new Date(), source, ratings, score };
    const after = levelsNow([areaKey], before.checked, [...before.answers, row], before.profile.checkedAt)[areaKey]!;
    if (after > before.levels[areaKey]!) levelUp = { area: areaKey, level: after };
  }
  return { score, levelUp };
}

/** Finish the starting check: save the level each area shows now. */
export async function finishCheck(userId: string, startedAt: Date) {
  const state = await growState(userId);
  if (!state) return null;
  const areas = [...new Set(state.answers.filter((a) => a.source === "check" && a.createdAt >= startedAt && a.score != null).map((a) => a.areaKey))];
  if (!areas.length) return null;
  const found = levelsNow(areas, state.checked, state.answers, state.profile.checkedAt);
  await withTenant({ userId }, (tx) => tx.growProfile.update({ where: { userId }, data: { levels: { ...state.checked, ...found }, checkedAt: new Date() } }));
  return found;
}

// ---------------------------------------------------------------------------
// One thing to try at work

export interface Experiment {
  id: string;
  caseId: string;
  status: string;
  note: string | null;
  startedAt: Date;
}

const EXPERIMENT = { id: true, caseId: true, status: true, note: true, startedAt: true } as const;

export async function experiments(userId: string): Promise<Experiment[]> {
  return withTenant({ userId }, (tx) => tx.growExperiment.findMany({ where: { userId }, orderBy: { startedAt: "desc" }, take: 100, select: EXPERIMENT }));
}

/** Take on the experiment from a case. One at a time: a new one takes the place of the one that was open. */
export async function startExperiment(userId: string, caseId: string): Promise<boolean> {
  if (!caseOf(caseId)) return false;
  await withTenant({ userId }, async (tx) => {
    const open = await tx.growExperiment.findFirst({ where: { userId, status: "OPEN", caseId } });
    if (open) return;
    await tx.growExperiment.updateMany({ where: { userId, status: "OPEN" }, data: { status: "DROPPED", closedAt: new Date() } });
    await tx.growExperiment.create({ data: { userId, caseId } });
  });
  return true;
}

/** Close it: tried, with what happened if they want to say, or let go. */
export async function closeExperiment(userId: string, id: string, tried: boolean, note: string): Promise<boolean> {
  const { count } = await withTenant({ userId }, (tx) =>
    tx.growExperiment.updateMany({ where: { id, userId, status: "OPEN" }, data: { status: tried ? "DONE" : "DROPPED", note: note.trim() || null, closedAt: new Date() } }),
  );
  return count > 0;
}
