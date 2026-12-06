import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { offlineNarrative } from "@/lib/hire/report-offline";
import { narrativeInput } from "../fixtures/report-fixture";

/**
 * Team consent and access (D-077) and the decision webhook (D-078), against
 * the test database (aalim_test): a member can stop sharing or leave, leaving
 * deletes their team assessment, only the team's own manager and org admins
 * see names, and a recorded decision reaches the ATS without its reason.
 */
const ready = process.env.AALIM_TEST_DB === "ready" || Boolean(process.env.TEST_DATABASE_URL);
const systemUrl = process.env.TEST_DATABASE_URL ?? "postgresql://aalim:aalim@localhost:5432/aalim_test";
// The library reads its connection from the environment when first imported.
process.env.DATABASE_URL = systemUrl;
process.env.DATABASE_APP_URL = process.env.TEST_DATABASE_APP_URL ?? systemUrl.replace("aalim:aalim@", "aalim_app:aalim_app@");

type Team = typeof import("@/lib/team");
type Decisions = typeof import("@/lib/hire/decisions");
type Lib = {
  systemDb: (typeof import("@/lib/db"))["systemDb"];
  deleteOrganizationData: (typeof import("@/lib/privacy"))["deleteOrganizationData"];
} & Pick<Team, "myTeams" | "withdrawFromTeam" | "setTeamAnswerSharing" | "teamAnalytics" | "memberView" | "updateTeam" | "removeTeamMember" | "deleteTeam" | "canLeadTeam"> &
  Pick<Decisions, "recordHiringDecision" | "notifyDecision">;
type OrgRole = "ORG_ADMIN" | "TEAM_MANAGER" | "RECRUITER" | "HIRING_MANAGER";

describe.skipIf(!ready)("team consent and access", () => {
  let lib: Lib;
  const run = randomUUID().slice(0, 8);
  const people = { lead: `lead-${run}`, other: `mgr-${run}`, admin: `adm-${run}`, recruiter: `rec-${run}` };
  const memberUsers = [1, 2, 3, 4, 5, 6].map((i) => `mem${i}-${run}`);
  let org = "";
  let teamId = "";
  const members: { id: string; userId: string; sessionId: string }[] = [];

  const viewer = (id: string, roles: OrgRole[]) =>
    ({ user: { id, name: id, email: `${id}@test.aalim`, locale: "en", numerals: "latn", isPlatformAdmin: false }, sessionId: "test", memberships: [{ organizationId: org, organizationName: "Team org", roles }], activeOrganization: { id: org, name: "Team org", roles } }) as Parameters<Team["teamAnalytics"]>[0];
  const lead = () => viewer(people.lead, ["TEAM_MANAGER"]);
  const otherManager = () => viewer(people.other, ["TEAM_MANAGER"]);
  const admin = () => viewer(people.admin, ["ORG_ADMIN"]);
  const recruiter = () => viewer(people.recruiter, ["RECRUITER"]);
  const content = (name: string) => {
    const input = narrativeInput("TEAM_MEMBER");
    // Stored as JSON, as the report pipeline stores it.
    return JSON.parse(JSON.stringify({ version: "report.v1", kind: "TEAM_MEMBER", language: "en", generatedAt: new Date().toISOString(), earlyVersion: false, candidate: { name }, role: { title: "Team", seniority: "mid", family: null }, fit: { level: "PARTIAL", confidence: 0.6, margin: 0.1, gaps: [] }, domains: input.domains, narrative: offlineNarrative(input), evidence: input.evidence, hypotheses: [], workStyle: [], integrity: {}, method: {} }));
  };
  // A finished member who has seen their report, with an AI log and a consent like the real flow.
  const addMember = async (userId: string) => {
    const s = await lib.systemDb.assessmentSession.create({ data: { organizationId: org, subjectUserId: userId, mode: "TEAM", engineVersion: "test" } });
    await lib.systemDb.report.create({ data: { sessionId: s.id, organizationId: org, subjectUserId: userId, kind: "TEAM_MEMBER", status: "READY", content: content(userId) } });
    await lib.systemDb.aiCallLog.create({ data: { agent: `t-${run}`, promptVersion: "1", provider: "test", model: "test", latencyMs: 1, ok: true, input: { text: "their words" }, output: {}, organizationId: org, sessionId: s.id } });
    const m = await lib.systemDb.teamMember.create({ data: { teamId, organizationId: org, userId, email: `${userId}@test.aalim`, status: "ASSESSED", sessionId: s.id, consentedAt: new Date(), reportSeenAt: new Date() } });
    await lib.systemDb.consent.create({ data: { userId, organizationId: org, kind: "TEAM_SHARING", subject: `team-member:${m.id}`, granted: true, textVersion: "team-consent.v1" } });
    members.push({ id: m.id, userId, sessionId: s.id });
    return m;
  };
  const auditCount = (action: string, targetId?: string) => lib.systemDb.auditLog.count({ where: { organizationId: org, action, ...(targetId ? { targetId } : {}) } });

  beforeAll(async () => {
    const [db, privacy, team, decisions] = await Promise.all([import("@/lib/db"), import("@/lib/privacy"), import("@/lib/team"), import("@/lib/hire/decisions")]);
    lib = { systemDb: db.systemDb, deleteOrganizationData: privacy.deleteOrganizationData, ...team, ...decisions };
    for (const id of [...Object.values(people), ...memberUsers]) await lib.systemDb.user.create({ data: { id, name: `Name ${id}`, email: `${id}@test.aalim` } });
    org = (await lib.systemDb.organization.create({ data: { name: "Team org", slug: `team-org-${run}` } })).id;
    const roles: Record<string, OrgRole[]> = { [people.lead]: ["TEAM_MANAGER"], [people.other]: ["TEAM_MANAGER"], [people.admin]: ["ORG_ADMIN"], [people.recruiter]: ["RECRUITER"] };
    for (const [userId, r] of Object.entries(roles)) await lib.systemDb.membership.create({ data: { organizationId: org, userId, roles: r } });
    teamId = (await lib.systemDb.team.create({ data: { organizationId: org, name: "Platform", managerUserId: people.lead, goals: { domains: ["communication"], description: "" } } })).id;
    for (const u of memberUsers.slice(0, 5)) await addMember(u);
  });

  afterAll(async () => {
    await lib.systemDb.consent.deleteMany({ where: { userId: { in: memberUsers } } });
    await lib.systemDb.aiCallLog.deleteMany({ where: { agent: `t-${run}` } });
    await lib.deleteOrganizationData(org, people.admin);
    await lib.systemDb.auditLog.deleteMany({ where: { targetId: org } });
    await lib.systemDb.user.deleteMany({ where: { id: { in: [...Object.values(people), ...memberUsers] } } });
    await lib.systemDb.$disconnect();
  });

  it("runs against the test database, never development data", async () => {
    const rows = await lib.systemDb.$queryRaw<{ db: string }[]>`SELECT current_database() AS db`;
    expect(rows[0]?.db).toBe(new URL(systemUrl).pathname.slice(1));
  });

  it("lists a member's teams in their own settings", async () => {
    const mine = await lib.myTeams(memberUsers[0]!);
    expect(mine).toEqual([{ memberId: members[0]!.id, team: "Platform", organization: "Team org", manager: `Name ${people.lead}`, status: "ASSESSED", shareRawAnswers: false, hasSession: true }]);
    expect(await lib.myTeams(people.other)).toEqual([]);
  });

  it("names people only for the team's own manager and org admins", async () => {
    for (const v of [lead(), admin()]) {
      const a = (await lib.teamAnalytics(v, teamId, "en"))!;
      expect(a).toMatchObject({ access: "lead", named: true, totals: true, assessedCount: 5 });
      expect(a.members).toHaveLength(5);
      expect(a.heatmap.map((r) => r.label).sort()).toEqual(memberUsers.slice(0, 5).map((u) => `Name ${u}`).sort());
    }
    const other = (await lib.teamAnalytics(otherManager(), teamId, "en"))!;
    expect(other).toMatchObject({ access: "aggregate", named: false, totals: true, members: [], heatmap: [], pipeline: [], pairings: [] });
    expect(other.aggregates.find((d) => d.key === "communication")?.n).toBe(5);
    expect(JSON.stringify(other)).not.toContain("Name mem");
  });

  it("shows one member's report only to the lead and admins, without their plan or quotes", async () => {
    const m = members[0]!;
    const asLead = (await lib.memberView(lead(), teamId, m.id))!;
    expect(asLead).toMatchObject({ allowed: true, quotes: false });
    expect(asLead.content?.narrative.plan).toBeUndefined();
    expect(asLead.content?.evidence).toEqual({});
    expect((await lib.memberView(admin(), teamId, m.id))!).toMatchObject({ allowed: true, quotes: false });
    expect((await lib.memberView(otherManager(), teamId, m.id))!).toMatchObject({ access: "aggregate", allowed: false, member: null, content: null });
    expect(await auditCount("team.member_viewed", m.id)).toBe(2);
  });

  it("lets a member share their answers with the team's manager, and only the manager sees the quotes", async () => {
    const m = members[0]!;
    expect(await lib.setTeamAnswerSharing(memberUsers[1]!, m.id, true)).toBe(false);
    expect(await lib.setTeamAnswerSharing(m.userId, m.id, true)).toBe(true);
    expect((await lib.systemDb.teamMember.findUnique({ where: { id: m.id } }))?.shareRawAnswers).toBe(true);
    const asLead = (await lib.memberView(lead(), teamId, m.id))!;
    expect(asLead.quotes).toBe(true);
    expect(Object.keys(asLead.content!.evidence).length).toBeGreaterThan(0);
    expect(asLead.content?.narrative.plan).toBeUndefined();
    const asAdmin = (await lib.memberView(admin(), teamId, m.id))!;
    expect(asAdmin.quotes).toBe(false);
    expect(asAdmin.content?.evidence).toEqual({});

    expect(await lib.setTeamAnswerSharing(m.userId, m.id, false)).toBe(true);
    expect((await lib.memberView(lead(), teamId, m.id))!.quotes).toBe(false);
    const consents = await lib.systemDb.consent.findMany({ where: { subject: `team-member:${m.id}`, kind: "RAW_ANSWER_SHARING" }, orderBy: { createdAt: "asc" } });
    expect(consents.map((c) => [c.granted, Boolean(c.revokedAt), c.textVersion])).toEqual([
      [true, true, "team-consent.v2"],
      [false, false, "team-consent.v2"],
    ]);
    expect(await auditCount("team.member_sharing_changed", m.id)).toBe(2);
  });

  it("deletes a member's team assessment when they leave, and hides names again below five", async () => {
    const m = members[0]!;
    expect(await lib.withdrawFromTeam(memberUsers[1]!, m.id)).toBe(false);
    expect(await lib.withdrawFromTeam(m.userId, m.id)).toBe(true);

    expect(await lib.systemDb.assessmentSession.findUnique({ where: { id: m.sessionId } })).toBeNull();
    expect(await lib.systemDb.report.findUnique({ where: { sessionId: m.sessionId } })).toBeNull();
    expect(await lib.systemDb.aiCallLog.count({ where: { sessionId: m.sessionId } })).toBe(0);
    expect(await lib.systemDb.teamMember.findUnique({ where: { id: m.id } })).toMatchObject({ status: "REMOVED", userId: null, sessionId: null, reportSeenAt: null, consentedAt: null, shareRawAnswers: false, inviteTokenHash: null });
    expect(await lib.systemDb.consent.count({ where: { subject: `team-member:${m.id}`, revokedAt: null } })).toBe(0);
    expect(await lib.systemDb.consent.count({ where: { subject: `team-member:${m.id}` } })).toBeGreaterThan(0);
    expect(await auditCount("team.member_withdrew", m.id)).toBe(1);
    expect(await lib.myTeams(m.userId)).toEqual([]);
    expect(await lib.withdrawFromTeam(m.userId, m.id)).toBe(false);

    const asLead = (await lib.teamAnalytics(lead(), teamId, "en"))!;
    expect(asLead).toMatchObject({ named: false, totals: true, assessedCount: 4, heatmap: [], pipeline: [], pairings: [] });
    expect(asLead.members.map((x) => x.id)).not.toContain(m.id);
    const other = (await lib.teamAnalytics(otherManager(), teamId, "en"))!;
    expect(other).toMatchObject({ named: false, totals: false, gaps: [] });
    expect(other.aggregates.every((d) => d.n === 0)).toBe(true);
    expect((await lib.memberView(lead(), teamId, members[1]!.id))!).toMatchObject({ allowed: false, content: null });
    expect(await lib.memberView(lead(), teamId, m.id)).toBeNull();

    // A new member brings the team back to five, and names return for the lead.
    await addMember(memberUsers[5]!);
    expect((await lib.teamAnalytics(lead(), teamId, "en"))!.named).toBe(true);
  });

  it("lets only the lead and admins edit the team or remove someone", async () => {
    const input = { name: "Platform team", goals: ["communication", "judgment", "not-a-domain"], description: "Ships the platform." };
    expect(await lib.canLeadTeam(otherManager(), teamId)).toBe(false);
    expect(await lib.updateTeam(otherManager(), teamId, input)).toBe(false);
    expect(await lib.updateTeam(lead(), teamId, input)).toBe(true);
    expect((await lib.teamAnalytics(lead(), teamId, "en"))!.team).toMatchObject({ name: "Platform team", goals: ["communication", "judgment"], description: "Ships the platform." });
    expect(await auditCount("team.updated", teamId)).toBe(1);

    const m = members[1]!;
    expect(await lib.removeTeamMember(otherManager(), teamId, m.id)).toBe(false);
    expect(await lib.removeTeamMember(recruiter(), teamId, m.id)).toBe(false);
    expect(await lib.removeTeamMember(lead(), teamId, m.id)).toBe(true);
    expect(await lib.systemDb.assessmentSession.findUnique({ where: { id: m.sessionId } })).toBeNull();
    expect((await lib.systemDb.teamMember.findUnique({ where: { id: m.id } }))?.status).toBe("REMOVED");
    expect(await lib.removeTeamMember(lead(), teamId, m.id)).toBe(false);
    expect(await auditCount("team.member_removed", m.id)).toBe(1);
    expect((await lib.teamAnalytics(lead(), teamId, "en"))!.named).toBe(false);
  });

  it("deletes the team with every member's team assessment", async () => {
    const sessions = members.slice(2).map((m) => m.sessionId);
    expect(await lib.deleteTeam(otherManager(), teamId)).toBe(false);
    expect(await lib.deleteTeam(admin(), teamId)).toBe(true);
    expect(await lib.systemDb.team.findUnique({ where: { id: teamId } })).toBeNull();
    expect(await lib.systemDb.teamMember.count({ where: { teamId } })).toBe(0);
    expect(await lib.systemDb.assessmentSession.count({ where: { id: { in: sessions } } })).toBe(0);
    expect(await auditCount("team.deleted", teamId)).toBe(1);
    expect(await lib.myTeams(memberUsers[2]!)).toEqual([]);
  });

  describe("hiring decisions", () => {
    let hire = "";
    let teamSession = "";

    beforeAll(async () => {
      const s = await lib.systemDb.assessmentSession.create({ data: { organizationId: org, subjectUserId: memberUsers[0]!, mode: "HIRE", engineVersion: "test", humanReviewRequested: true } });
      await lib.systemDb.report.create({ data: { sessionId: s.id, organizationId: org, kind: "HIRE", status: "READY", content: {} } });
      hire = s.id;
      const t = await lib.systemDb.assessmentSession.create({ data: { organizationId: org, subjectUserId: memberUsers[1]!, mode: "TEAM", engineVersion: "test" } });
      await lib.systemDb.report.create({ data: { sessionId: t.id, organizationId: org, kind: "TEAM_MEMBER", status: "READY", content: {} } });
      teamSession = t.id;
      await lib.systemDb.webhook.create({ data: { organizationId: org, url: "http://example.com/hook", secretEncrypted: "unused", events: ["decision.recorded"] } });
    });

    it("never records a hiring decision on a Team member's report", async () => {
      expect(await lib.recordHiringDecision(admin(), { sessionId: teamSession, outcome: "HOLD", reason: "n/a" })).toEqual({ ok: false, error: "notReady" });
      expect(await lib.systemDb.hiringDecision.count({ where: { sessionId: teamSession } })).toBe(0);
    });

    it("still waits for a requested human review before Hire or Decline", async () => {
      expect(await lib.recordHiringDecision(admin(), { sessionId: hire, outcome: "DECLINE", reason: "Not now" })).toEqual({ ok: false, error: "reviewPending" });
      expect(await lib.recordHiringDecision(admin(), { sessionId: hire, outcome: "HOLD", reason: "Waiting for the review" })).toEqual({ ok: true });
      expect(await auditCount("hire.decision_recorded", hire)).toBe(1);
    });

    it("sends decision.recorded with the outcome and report link, never the reason", async () => {
      await lib.notifyDecision(org, hire, "HOLD");
      await lib.notifyDecision(org, teamSession, "HOLD");
      const deliveries = await lib.systemDb.webhookDelivery.findMany({ where: { organizationId: org } });
      expect(deliveries).toHaveLength(1);
      const payload = deliveries[0]!.payload as { event: string; data: Record<string, unknown> };
      expect(deliveries[0]!.event).toBe("decision.recorded");
      expect(payload.event).toBe("decision.recorded");
      expect(Object.keys(payload.data).sort()).toEqual(["outcome", "reportUrl", "sessionId", "templateId"]);
      expect(payload.data).toMatchObject({ sessionId: hire, outcome: "HOLD", templateId: null });
      expect(String(payload.data.reportUrl)).toMatch(new RegExp(`/app/reports/${hire}$`));
      expect(JSON.stringify(payload)).not.toContain("Waiting for the review");
    });
  });
});
