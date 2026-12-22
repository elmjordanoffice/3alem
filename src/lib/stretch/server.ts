import "server-only";
import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";
import { systemDb } from "@/lib/db";
import { estimateDomain, importanceOf, type CandidateModel, type RoleProfile } from "@/lib/engine";
import { act, MAX_SCENES, newStretch, nextStep, resultOf, STRETCH_MINUTES, type StretchAction } from "./engine";
import { STRETCH_FROM_MINUTES, type LadderKey, type StretchResult, type StretchState } from "./types";
import { stretchView, type StretchView } from "./view";

export const stretchMinutesFor = (durationMinutes: number, factor: number) => (durationMinutes >= STRETCH_FROM_MINUTES ? Math.round(STRETCH_MINUTES * factor) : 0);

export const LADDER_DOMAINS: Record<LadderKey, string[]> = {
  decisions: ["judgment", "critical-thinking", "adaptability"],
  people: ["leadership", "management"],
  partners: ["collaboration", "communication"],
};

/** The ladders for a role, best first. It depends on the role only, so everyone for a role climbs the same one. */
export function laddersForRole(role: RoleProfile): LadderKey[] {
  const weight = (l: LadderKey) => Math.max(...LADDER_DOMAINS[l].map((d) => importanceOf(role, d)));
  // Scenes about managing people only make sense for someone who will.
  const leads = role.expectedLevel >= 3.5 && importanceOf(role, "leadership") >= 0.7;
  const rest: LadderKey[] = weight("partners") > weight("decisions") ? ["partners", "decisions"] : ["decisions", "partners"];
  if (!leads) return rest;
  return weight("people") >= Math.max(weight("decisions"), weight("partners")) ? ["people", ...rest] : [rest[0]!, "people", rest[1]!];
}

/**
 * Ladders this person has already seen scenes from, in My growth or in another
 * assessment. A second go would measure memory. The employer is never told
 * why: practice in My growth stays private.
 */
async function seenLadders(userId: string | null): Promise<Set<string>> {
  if (!userId) return new Set();
  const runs = await systemDb.stretchRun.findMany({ where: { subjectUserId: userId }, select: { ladder: true, state: true } });
  return new Set(runs.filter((r) => (r.state as unknown as StretchState).current.begun || (r.state as unknown as StretchState).log.length).map((r) => r.ladder));
}

export function estimateFor(model: CandidateModel, ladder: LadderKey) {
  const means = LADDER_DOMAINS[ladder].map((d) => estimateDomain(model, d).mean);
  return means.reduce((a, b) => a + b, 0) / means.length;
}

/** Fewer scenes when time is short; none when there isn't enough left for the ladder to say anything. */
export function scenesFor(minutesLeft: number, factor = 1): number {
  const m = minutesLeft / Math.max(1, factor);
  return m >= 10 ? MAX_SCENES : m >= 8 ? 4 : m >= 6 ? 3 : 0;
}

/** Open the ladder at the end of a session. False when this session has none, or no time for it. */
export async function openForSession(
  session: { id: string; organizationId: string | null; subjectUserId: string | null; stretchMinutes: number },
  role: RoleProfile,
  model: CandidateModel,
  minutesLeft: number,
): Promise<boolean> {
  if (!session.stretchMinutes) return false;
  const existing = await systemDb.stretchRun.findUnique({ where: { sessionId: session.id }, select: { completedAt: true } });
  if (existing) return !existing.completedAt;
  const scenes = scenesFor(minutesLeft, session.stretchMinutes / STRETCH_MINUTES);
  if (!scenes) return false;
  const seen = await seenLadders(session.subjectUserId);
  const ladder = laddersForRole(role).find((l) => !seen.has(l));
  if (!ladder) return false;
  const state = newStretch(ladder, estimateFor(model, ladder), scenes);
  await systemDb.stretchRun.create({
    data: { sessionId: session.id, organizationId: session.organizationId, subjectUserId: session.subjectUserId, ladder, state: state as unknown as Prisma.InputJsonValue },
  });
  return true;
}

export async function sessionRun(sessionId: string) {
  return systemDb.stretchRun.findUnique({ where: { sessionId } });
}

export const viewOf = (run: { state: unknown }, locale: "en" | "ar"): StretchView => stretchView(run.state as StretchState, locale);

export const stretchActionSchema = z.discriminatedUnion("do", [
  z.object({ do: z.literal("begin") }),
  z.object({ do: z.literal("ask"), caseId: z.string(), id: z.string() }),
  z.object({ do: z.literal("course"), caseId: z.string(), id: z.string() }),
  z.object({ do: z.literal("hint"), caseId: z.string(), n: z.number().int().min(1).max(4) }),
  z.object({ do: z.literal("on"), caseId: z.string() }),
  z.object({ do: z.literal("answer"), caseId: z.string(), at: z.number().int().min(0), steps: z.array(z.string()).max(7), why: z.string().max(4000) }),
]);
export const stretchInputSchema = z.object({ action: stretchActionSchema, ms: z.number().min(0).default(0) });
export type StretchInput = z.input<typeof stretchInputSchema>;

/** Apply one action to a run. Runs are locked, so two tabs can't answer the same scene twice. */
export async function applyToRun(runId: string, action: StretchAction): Promise<{ done: boolean; error?: string }> {
  return systemDb.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${runId}))`;
    const run = await tx.stretchRun.findUniqueOrThrow({ where: { id: runId } });
    if (run.completedAt) return { done: true };
    const before = run.state as unknown as StretchState;
    const { state, error } = act(before, action);
    const done = nextStep(state).step === "done";
    if (state !== before)
      await tx.stretchRun.update({
        where: { id: runId },
        data: {
          state: state as unknown as Prisma.InputJsonValue,
          ...(done ? { completedAt: new Date(), result: resultOf(state) as unknown as Prisma.InputJsonValue } : {}),
        },
      });
    return { done, ...(error ? { error } : {}) };
  });
}

/** The result of a session's ladder, also when the person finished early after at least one full step. */
export async function resultForSession(sessionId: string): Promise<{ result: StretchResult; state: StretchState } | null> {
  const run = await sessionRun(sessionId);
  if (!run) return null;
  const state = run.state as unknown as StretchState;
  if (!state.log.length) return null;
  return { result: (run.result as unknown as StretchResult) ?? resultOf(state), state };
}
