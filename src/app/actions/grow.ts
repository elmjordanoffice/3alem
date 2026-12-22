"use server";
import { actOwn } from "@/lib/stretch/grow";
import type { StretchInput } from "@/lib/stretch/server";
import type { StretchView } from "@/lib/stretch/view";
import { LADDERS, type LadderKey } from "@/lib/stretch/types";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireViewer } from "@/lib/auth/session";
import { withTenant } from "@/lib/db";
import { saveGrowProfile, startGrowSession } from "@/lib/grow/profile";
import { startPractice, submitPractice, saveReflection } from "@/lib/grow/practice";
import { askCoach } from "@/lib/grow/coach";
import { generateToken, hashToken } from "@/lib/hire/tokens";
import { appUrl } from "@/lib/hire/invitations";
import { audit } from "@/lib/audit";
import { trackByKey } from "@/lib/grow/tracks";
import { GOALS, WORK_KINDS, YEAR_BUCKETS, closeExperiment, finishCheck, recordCase, saveQuickStart, startExperiment, type YearBucket } from "@/lib/grow/quick";
import type { RoleKey } from "@/lib/learn/types";

function localeOf(v: { user: { locale: string } }): "en" | "ar" {
  return v.user.locale === "ar" ? "ar" : "en";
}

const onboardingSchema = z.object({
  currentRole: z.string().trim().min(2).max(120),
  experienceYears: z.number().int().min(0).max(50),
  goal: z.string().trim().min(3).max(300),
  hoursPerWeek: z.number().int().min(1).max(20),
  selfView: z.record(z.string().max(40), z.number().min(1).max(5)).optional(),
  cvText: z.string().max(40_000).nullable().optional(),
});

export async function saveOnboardingAction(input: z.input<typeof onboardingSchema>) {
  const viewer = await requireViewer();
  const p = onboardingSchema.safeParse(input);
  if (!p.success) return { ok: false as const, error: "invalid" };
  await saveGrowProfile(viewer.user.id, p.data);
  revalidatePath("/app/grow");
  return { ok: true as const };
}

const startSchema = z.object({
  work: z.enum(WORK_KINDS as [RoleKey, ...RoleKey[]]),
  title: z.string().trim().max(120).optional(),
  years: z.enum(Object.keys(YEAR_BUCKETS) as [YearBucket, ...YearBucket[]]),
  goal: z.enum(GOALS),
  strengths: z.array(z.string().max(40)).max(8),
  focus: z.array(z.string().max(40)).min(1).max(3),
  cvText: z.string().max(40_000).nullable().optional(),
  goalLabel: z.string().trim().min(2).max(200),
  workLabel: z.string().trim().min(2).max(120),
});

/** The quick start: a few taps about the person, what they're good at and what they want to work on. */
export async function saveStartAction(input: z.input<typeof startSchema>) {
  const viewer = await requireViewer();
  const p = startSchema.safeParse(input);
  if (!p.success) return { ok: false as const, error: "invalid" };
  await saveQuickStart(viewer.user.id, p.data);
  revalidatePath("/app/grow");
  return { ok: true as const };
}

const caseSchema = z.object({ id: z.string().min(3).max(80), ratings: z.array(z.number().int().min(1).max(4)).min(3).max(6), source: z.enum(["check", "daily"]) });

/** Someone's ratings for a case. How close they were is decided on the server. */
export async function recordCaseAction(input: z.input<typeof caseSchema>) {
  const viewer = await requireViewer();
  const p = caseSchema.safeParse(input);
  if (!p.success) return { ok: false as const };
  const r = await recordCase(viewer.user.id, p.data.id, p.data.ratings, p.data.source);
  if (!r) return { ok: false as const };
  // No revalidation: refreshing the page would swap the case before the person reads why.
  return { ok: true as const, ...r };
}

/** Take on the one thing to try at work from a case. */
export async function startExperimentAction(caseId: string) {
  const viewer = await requireViewer();
  const ok = await startExperiment(viewer.user.id, z.string().max(80).parse(caseId));
  return { ok };
}

/** Tried it (with what happened, if they want to say) or let it go. */
export async function closeExperimentAction(input: { id: string; tried: boolean; note?: string }) {
  const viewer = await requireViewer();
  const p = z.object({ id: z.string().max(40), tried: z.boolean(), note: z.string().max(1000).optional() }).safeParse(input);
  if (!p.success) return { ok: false };
  const ok = await closeExperiment(viewer.user.id, p.data.id, p.data.tried, p.data.note ?? "");
  revalidatePath("/app/grow");
  return { ok };
}

/** Finish the starting check and save a level per area. */
export async function finishCheckAction(startedAt: string) {
  const viewer = await requireViewer();
  const at = new Date(startedAt);
  if (Number.isNaN(at.getTime()) || at.getTime() > Date.now() + 60_000 || at.getTime() < Date.now() - 6 * 3600_000) return { ok: false as const };
  const levels = await finishCheck(viewer.user.id, at);
  return levels ? { ok: true as const, levels } : { ok: false as const };
}

export async function startBaselineAction() {
  const viewer = await requireViewer();
  const session = await startGrowSession(viewer.user.id, localeOf(viewer));
  redirect(`/grow/session/${session.id}`);
}

export async function startPracticeAction(input: { skillKey?: string; trackKey?: string; trackIndex?: number; twistOf?: string; retryOf?: string; quick?: boolean }) {
  const viewer = await requireViewer();
  if (input.trackKey && !trackByKey(input.trackKey)) throw new Error("Unknown track");
  const session = await startPractice(viewer.user.id, localeOf(viewer), {
    skillKey: input.skillKey,
    track: input.trackKey ? { key: input.trackKey, index: input.trackIndex ?? 0 } : undefined,
    twistOf: input.twistOf,
    retryOf: input.retryOf,
    quick: input.quick,
  });
  redirect(`/app/grow/practice/${session.id}`);
}

export async function submitPracticeAction(id: string, content: unknown) {
  const viewer = await requireViewer();
  await submitPractice(viewer.user.id, localeOf(viewer), id, content);
  revalidatePath(`/app/grow/practice/${id}`);
  return { ok: true as const };
}

export async function saveReflectionAction(id: string, note: string) {
  const viewer = await requireViewer();
  await saveReflection(viewer.user.id, id, note);
  return { ok: true as const };
}

export async function coachAction(text: string) {
  const viewer = await requireViewer();
  const msg = z.string().trim().min(1).max(4000).parse(text);
  return askCoach(viewer.user.id, viewer.user.name, localeOf(viewer), msg);
}

/** A verified, read-only link to the person's latest Grow profile, with an expiry. Their choice, always. */
export async function shareProfileAction(days: 7 | 14 | 30) {
  const viewer = await requireViewer();
  const token = generateToken();
  const expiresAt = new Date(Date.now() + days * 86400_000);
  const report = await withTenant({ userId: viewer.user.id }, async (tx) => {
    const r = await tx.report.findFirst({ where: { subjectUserId: viewer.user.id, kind: "GROW", status: "READY" }, orderBy: { createdAt: "desc" } });
    if (!r) return null;
    await tx.reportShareLink.create({ data: { reportId: r.id, subjectUserId: viewer.user.id, tokenHash: hashToken(token), audience: "candidate", expiresAt, createdById: viewer.user.id } });
    return r;
  });
  if (!report) return { ok: false as const, error: "noReport" };
  await audit({ actorUserId: viewer.user.id, action: "grow.profile_shared", targetType: "report", targetId: report.id, metadata: { days } });
  return { ok: true as const, link: `${appUrl()}/r/${token}`, expiresAt: expiresAt.toISOString() };
}

/** The opt-in daily reminder: an hour in UTC (the browser converts from local time), or null to turn it off. */
export async function setReminderAction(hourUtc: number | null) {
  const viewer = await requireViewer();
  if (hourUtc !== null && (!Number.isInteger(hourUtc) || hourUtc < 0 || hourUtc > 23)) return { ok: false as const };
  await withTenant({ userId: viewer.user.id }, (tx) => tx.growProfile.update({ where: { userId: viewer.user.id }, data: { reminderHour: hourUtc } }));
  revalidatePath("/app/grow");
  return { ok: true as const };
}

/** One move on the person's own ladder in My growth (D-088). */
export async function growStretchAction(ladder: LadderKey, input: StretchInput): Promise<{ ok: boolean; error?: string; view?: StretchView }> {
  const viewer = await requireViewer();
  if (!LADDERS.includes(ladder)) return { ok: false, error: "invalid" };
  return actOwn(viewer.user.id, ladder, input, (await getLocale()) === "ar" ? "ar" : "en");
}
