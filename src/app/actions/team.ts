"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requirePermission, requireViewer, tenantOf, viewerCan } from "@/lib/auth/session";
import { assignTrack, canLeadTeam, createTeam, deleteTeam, inviteMembers, removeTeamMember, respondToTeamInvite, setTeamAnswerSharing, startTeamSession, updateTeam, withdrawFromTeam } from "@/lib/team";
import { parseCandidateList } from "@/lib/hire/invitations";
import { systemDb, withTenant } from "@/lib/db";
import { canInvite } from "@/lib/billing";
import type { BillingBlock } from "@/lib/billing/core";

const teamSchema = z.object({ name: z.string().trim().min(2).max(80), goals: z.array(z.string()).max(4), description: z.string().max(500) });
const id = z.string().min(1).max(64);

export async function createTeamAction(input: { name: string; goals: string[]; description: string }) {
  const viewer = await requirePermission("team.manage");
  const p = teamSchema.safeParse(input);
  if (!p.success) return { ok: false as const, error: "invalid" };
  const team = await createTeam(viewer, p.data);
  redirect(`/app/teams/${team.id}`);
}

export async function inviteTeamAction(teamId: string, list: string): Promise<{ ok: true; count: number; links: { email: string; link: string }[] } | { ok: false; error: "noEmails" } | BillingBlock> {
  const viewer = await requirePermission("team.manage");
  // Only the team's lead (or an org admin) manages it (D-077).
  if (!(await canLeadTeam(viewer, teamId))) throw new Error("Not found");
  const people = parseCandidateList(list);
  if (!people.length) return { ok: false as const, error: "noEmails" };
  // The plan's allowance (D-066): only people new to this team count; re-inviting reuses their row.
  const known = new Set((await withTenant(tenantOf(viewer), (tx) => tx.teamMember.findMany({ where: { teamId }, select: { email: true } }))).map((m) => m.email));
  const gate = await canInvite(viewer.activeOrganization.id, people.filter((p) => !known.has(p.email)).length);
  if (!gate.allowed) return { ok: false, error: "billing", reason: gate.reason, remaining: gate.remaining, canManage: viewerCan(viewer, "billing.manage") };
  const created = await inviteMembers(viewer, teamId, people);
  revalidatePath(`/app/teams/${teamId}`);
  return { ok: true as const, count: created.length, links: created };
}

export async function assignTrackAction(teamId: string, trackKey: string) {
  const viewer = await requirePermission("team.manage");
  const n = await assignTrack(viewer, teamId, trackKey);
  revalidatePath(`/app/teams/${teamId}`);
  return { ok: true as const, n };
}

/** The lead edits the team's name, purpose and focus areas. */
export async function updateTeamAction(teamId: string, input: { name: string; goals: string[]; description: string }) {
  const viewer = await requirePermission("team.manage");
  const p = teamSchema.safeParse(input);
  if (!p.success || !id.safeParse(teamId).success) return { ok: false as const, error: "invalid" };
  if (!(await updateTeam(viewer, teamId, p.data))) return { ok: false as const, error: "notFound" };
  revalidatePath(`/app/teams/${teamId}`);
  revalidatePath("/app/teams");
  return { ok: true as const };
}

/** The lead removes someone from the team (their team assessment and report are deleted). */
export async function removeTeamMemberAction(teamId: string, memberId: string) {
  const viewer = await requirePermission("team.manage");
  if (!id.safeParse(teamId).success || !id.safeParse(memberId).success) return { ok: false as const, error: "invalid" };
  if (!(await removeTeamMember(viewer, teamId, memberId))) return { ok: false as const, error: "notFound" };
  revalidatePath(`/app/teams/${teamId}`);
  return { ok: true as const };
}

/** The lead deletes the team and every member's team assessment and report. */
export async function deleteTeamAction(teamId: string) {
  const viewer = await requirePermission("team.manage");
  if (!id.safeParse(teamId).success) return { ok: false as const, error: "invalid" };
  if (!(await deleteTeam(viewer, teamId))) return { ok: false as const, error: "notFound" };
  revalidatePath("/app/teams");
  redirect("/app/teams");
}

export async function respondInviteAction(token: string, accept: boolean, shareRaw: boolean) {
  const viewer = await requireViewer();
  await respondToTeamInvite(token, viewer.user.id, accept, shareRaw);
  if (!accept) redirect("/app?declined=1");
  const member = await systemDb.teamMember.findFirstOrThrow({ where: { userId: viewer.user.id, status: "CONSENTED" }, orderBy: { consentedAt: "desc" } });
  const session = await startTeamSession(member.id, viewer.user.id, viewer.user.locale === "ar" ? "ar" : "en");
  redirect(`/grow/session/${session.id}`);
}

export async function resumeTeamAssessmentAction(memberId: string) {
  const viewer = await requireViewer();
  const session = await startTeamSession(memberId, viewer.user.id, viewer.user.locale === "ar" ? "ar" : "en");
  redirect(`/grow/session/${session.id}`);
}

/** The member withdraws from a team (Settings → Your teams). Only their own membership. */
export async function withdrawFromTeamAction(memberId: string) {
  const viewer = await requireViewer();
  if (!id.safeParse(memberId).success) return { ok: false as const, error: "invalid" };
  if (!(await withdrawFromTeam(viewer.user.id, memberId))) return { ok: false as const, error: "notFound" };
  revalidatePath("/app/settings");
  revalidatePath("/app");
  return { ok: true as const };
}

/** The member turns sharing their answers with the team's manager on or off. */
export async function setTeamAnswerSharingAction(memberId: string, share: boolean) {
  const viewer = await requireViewer();
  if (!id.safeParse(memberId).success || typeof share !== "boolean") return { ok: false as const, error: "invalid" };
  if (!(await setTeamAnswerSharing(viewer.user.id, memberId, share))) return { ok: false as const, error: "notFound" };
  revalidatePath("/app/settings");
  return { ok: true as const };
}
