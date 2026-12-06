import { describe, expect, it } from "vitest";
import { WEBHOOK_EVENTS, decisionWebhookData } from "@/lib/webhook-events";
import { AUDIT_CATEGORIES, auditCategoriesOf } from "@/lib/audit-categories";
import en from "../../messages/en.json";
import ar from "../../messages/ar.json";

/** Decisions reach the ATS, and the audit log can show them (D-078). */
describe("decision webhook and audit log", () => {
  it("offers decision.recorded alongside the existing events", () => {
    expect(WEBHOOK_EVENTS).toEqual(["candidate.started", "candidate.completed", "report.ready", "decision.recorded"]);
    for (const ev of WEBHOOK_EVENTS) {
      const key = ev.replace(".", "_") as keyof typeof en.integrations.eventHelp;
      expect(en.integrations.eventHelp[key]).toBeTruthy();
      expect(ar.integrations.eventHelp[key]).toBeTruthy();
    }
  });

  it("sends the outcome and a report link, never the reason or any score", () => {
    const data = decisionWebhookData({ sessionId: "s1", templateId: "t1", outcome: "DECLINE", appUrl: "https://aalim.test" });
    expect(data).toEqual({ sessionId: "s1", templateId: "t1", outcome: "DECLINE", reportUrl: "https://aalim.test/app/reports/s1" });
  });

  it("files hiring decisions and scorecards under their own filter", () => {
    expect(AUDIT_CATEGORIES.hire).toEqual(["hire."]);
    expect(auditCategoriesOf("hire.decision_recorded")).toEqual(["hire"]);
    expect(auditCategoriesOf("hire.scorecard_submitted")).toEqual(["hire"]);
    expect(auditCategoriesOf("team.member_withdrew")).toEqual(["teams"]);
    expect(auditCategoriesOf("report.viewed")).toEqual(["reports"]);
    for (const c of Object.keys(AUDIT_CATEGORIES)) {
      expect(en.audit.categories[c as keyof typeof en.audit.categories]).toBeTruthy();
      expect(ar.audit.categories[c as keyof typeof ar.audit.categories]).toBeTruthy();
    }
  });

  it("labels the new audit actions in both languages", () => {
    for (const a of ["hire_decision_recorded", "hire_scorecard_submitted", "team_updated", "team_deleted", "team_member_removed", "team_member_withdrew", "team_member_sharing_changed"]) {
      expect(en.audit.actions[a as keyof typeof en.audit.actions]).toBeTruthy();
      expect(ar.audit.actions[a as keyof typeof ar.audit.actions]).toBeTruthy();
    }
  });
});

/** The strings added for D-077 and D-078 use Arabic punctuation only. */
describe("new Arabic copy", () => {
  const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);
  const added = [
    ar.settings.teams,
    ar.team.edit,
    ar.team.delete,
    ar.team.remove,
    ar.team.heatmapAggregate,
    ar.team.heatmapAggregateLocked,
    ar.team.totalsLocked,
    ar.team.leadOnly,
    ar.team.membersLeadOnly,
    ar.team.memberLeadOnly,
    ar.team.memberSharesWithLead,
    ar.teamInvite.sees,
    ar.teamInvite.changeInSettings,
    ar.teamInvite.planPrivate,
    ar.report.developmentReport,
    ar.report.potentialNoteTeam,
    ar.integrations.eventHelp.decision_recorded,
    ar.audit.categories.hire,
    ar.audit.targets.team_member,
  ].flatMap(strings);

  it("has no Latin commas, question marks, semicolons or straight quotes", () => {
    expect(added.length).toBeGreaterThan(40);
    for (const s of added) expect(s, s).not.toMatch(/[,?;"]/);
  });

  it("keeps the privacy policy's Team copy in Arabic punctuation", () => {
    const policy = JSON.stringify(ar.legal).match(/[^"]*(?:فرقك|مدير الفريق)[^"]*/g) ?? [];
    expect(policy.length).toBeGreaterThan(2);
    for (const s of policy) expect(s, s).not.toMatch(/[,?;]/);
  });
});
