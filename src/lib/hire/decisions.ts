import "server-only";
import { systemDb, withTenant } from "@/lib/db";
import { audit } from "@/lib/audit";
import { dispatchWebhook } from "@/lib/webhooks";
import { decisionWebhookData } from "@/lib/webhook-events";
import type { Viewer } from "@/lib/auth/session";
import { appUrl } from "./invitations";

type OrgViewer = Viewer & { activeOrganization: { id: string } };
export type HiringOutcome = "ADVANCE" | "HIRE" | "HOLD" | "DECLINE";

/**
 * Record what the hiring team decided, and why. A final decision (hire or
 * decline) waits for the human review the candidate asked for. The reason is
 * kept for the organisation and its audit log only.
 */
export async function recordHiringDecision(viewer: OrgViewer, input: { sessionId: string; outcome: HiringOutcome; reason: string }): Promise<{ ok: true } | { ok: false; error: "notReady" | "reviewPending" }> {
  const { sessionId, outcome, reason } = input;
  const result = await withTenant({ userId: viewer.user.id, organizationId: viewer.activeOrganization.id }, async (tx) => {
    const s = await tx.assessmentSession.findUnique({ where: { id: sessionId }, select: { mode: true, humanReviewRequested: true, humanReviewedAt: true, report: { select: { status: true } } } });
    // Only Hire assessments take hiring decisions; a Team member's report never does.
    if (!s || s.mode !== "HIRE" || s.report?.status !== "READY") return "notReady" as const;
    if ((outcome === "HIRE" || outcome === "DECLINE") && s.humanReviewRequested && !s.humanReviewedAt) return "reviewPending" as const;
    await tx.hiringDecision.upsert({
      where: { sessionId },
      create: { organizationId: viewer.activeOrganization.id, sessionId, outcome, reason, decidedById: viewer.user.id },
      update: { outcome, reason, decidedById: viewer.user.id },
    });
    return "ok" as const;
  });
  if (result !== "ok") return { ok: false, error: result };
  await audit({ organizationId: viewer.activeOrganization.id, actorUserId: viewer.user.id, action: "hire.decision_recorded", targetType: "session", targetId: sessionId, metadata: { outcome, reason } });
  return { ok: true };
}

/** Tell the organisation's integrations (an ATS, say) that a decision was recorded: `decision.recorded`, without the reason. */
export async function notifyDecision(organizationId: string, sessionId: string, outcome: HiringOutcome) {
  const s = await systemDb.assessmentSession.findFirst({ where: { id: sessionId, organizationId, mode: "HIRE" }, select: { templateId: true } });
  if (!s) return;
  await dispatchWebhook(organizationId, "decision.recorded", decisionWebhookData({ sessionId, templateId: s.templateId, outcome, appUrl: appUrl() }));
}
