/**
 * The events an organisation can send to a webhook. Kept free of server-only
 * code so the integrations page lists exactly what the server can send.
 */
export const WEBHOOK_EVENTS = ["candidate.started", "candidate.completed", "report.ready", "decision.recorded"] as const;
export type WebhookEvent = (typeof WEBHOOK_EVENTS)[number];

/**
 * The `decision.recorded` payload: what the hiring team decided, never why.
 * The reason is the team's internal note and stays in Aalim, and nothing
 * about levels or fit is added beyond what `report.ready` already sent.
 */
export function decisionWebhookData(x: { sessionId: string; templateId: string | null; outcome: "ADVANCE" | "HIRE" | "HOLD" | "DECLINE"; appUrl: string }) {
  return { sessionId: x.sessionId, templateId: x.templateId, outcome: x.outcome, reportUrl: `${x.appUrl}/app/reports/${x.sessionId}` };
}
