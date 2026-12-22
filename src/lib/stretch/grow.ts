import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { withTenant } from "@/lib/db";
import { newStretch } from "./engine";
import { applyToRun, LADDER_DOMAINS, stretchInputSchema, viewOf, type StretchInput } from "./server";
import { LADDERS, type LadderKey, type StretchResult, type StretchState } from "./types";
import type { StretchView } from "./view";

/**
 * The ladder in My growth: "find where it gets hard", started by the person
 * and private to them. There are only three forms of each step, so the same
 * ladder opens again after a month, when the scenes have had time to fade.
 */
export const AGAIN_AFTER_DAYS = 30;
const DAY = 86_400_000;

export interface OwnLadder {
  ladder: LadderKey;
  /** Started and not finished. */
  open: { id: string; state: StretchState } | null;
  last: { result: StretchResult; at: Date } | null;
  /** When it can be taken again; null when it can be taken now. */
  again: Date | null;
}

export async function ownLadders(userId: string): Promise<Record<LadderKey, OwnLadder>> {
  const runs = await withTenant({ userId }, (tx) => tx.stretchRun.findMany({ where: { subjectUserId: userId, sessionId: null }, orderBy: { startedAt: "desc" } }));
  const one = (ladder: LadderKey): OwnLadder => {
    const mine = runs.filter((r) => r.ladder === ladder);
    const open = mine.find((r) => !r.completedAt);
    const done = mine.find((r) => r.completedAt && r.result);
    const again = done ? new Date(done.completedAt!.getTime() + AGAIN_AFTER_DAYS * DAY) : null;
    return {
      ladder,
      open: open ? { id: open.id, state: open.state as unknown as StretchState } : null,
      last: done ? { result: done.result as unknown as StretchResult, at: done.completedAt! } : null,
      again: again && again > new Date() ? again : null,
    };
  };
  return Object.fromEntries(LADDERS.map((l) => [l, one(l)])) as Record<LadderKey, OwnLadder>;
}

/** The person's open run on a ladder, starting one where their levels say it should begin. */
export async function openOwn(userId: string, ladder: LadderKey, levels: Record<string, number>): Promise<OwnLadder> {
  const now = (await ownLadders(userId))[ladder];
  if (now.open || now.again) return now;
  const known = LADDER_DOMAINS[ladder].flatMap((d) => levels[d] ?? []);
  const estimate = known.length ? known.reduce((a, b) => a + b, 0) / known.length : 3;
  await withTenant({ userId }, (tx) => tx.stretchRun.create({ data: { subjectUserId: userId, ladder, state: newStretch(ladder, estimate) as unknown as Prisma.InputJsonValue } }));
  return (await ownLadders(userId))[ladder];
}

/** One move in the person's own run. Row security already hides other people's runs; the check is spelled out anyway. */
export async function actOwn(userId: string, ladder: LadderKey, input: StretchInput, locale: "en" | "ar" = "en"): Promise<{ ok: boolean; error?: string; view?: StretchView }> {
  const p = stretchInputSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const run = await withTenant({ userId }, (tx) => tx.stretchRun.findFirst({ where: { subjectUserId: userId, sessionId: null, ladder, completedAt: null }, select: { id: true } }));
  if (!run) return { ok: false, error: "none" };
  const r = await applyToRun(run.id, p.data.action);
  const after = await withTenant({ userId }, (tx) => tx.stretchRun.findFirstOrThrow({ where: { id: run.id, subjectUserId: userId }, select: { state: true } }));
  return { ok: !r.error, ...(r.error ? { error: r.error } : {}), view: viewOf(after, locale) };
}
