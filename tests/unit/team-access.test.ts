import { describe, expect, it } from "vitest";
import { MIN_NAMED_TEAM, canSeeQuotes, countsInTeamView, reportForTeamView, teamAccess, teamVisibility } from "@/lib/team/access";
import { offlineNarrative } from "@/lib/hire/report-offline";
import type { ReportContent } from "@/lib/hire/report-types";
import { narrativeInput } from "../fixtures/report-fixture";

/** Who sees what in Team mode (D-077). */
describe("team access", () => {
  const team = { managerUserId: "lead" };

  it("gives named data to the team's own manager and to org admins, and totals to anyone else", () => {
    expect(teamAccess({ userId: "lead", roles: ["TEAM_MANAGER"] }, team)).toBe("lead");
    expect(teamAccess({ userId: "admin", roles: ["ORG_ADMIN"] }, team)).toBe("lead");
    expect(teamAccess({ userId: "other", roles: ["TEAM_MANAGER"] }, team)).toBe("aggregate");
    expect(teamAccess({ userId: "other", roles: [] }, team)).toBe("aggregate");
  });

  it("names people only for the lead, and only from five counted members", () => {
    expect(MIN_NAMED_TEAM).toBe(5);
    expect(teamVisibility("lead", 4)).toEqual({ named: false, totals: true, roster: true });
    expect(teamVisibility("lead", 5)).toEqual({ named: true, totals: true, roster: true });
    expect(teamVisibility("lead", 0)).toEqual({ named: false, totals: false, roster: true });
    // Other managers: never names or the roster; totals only from five.
    expect(teamVisibility("aggregate", 4)).toEqual({ named: false, totals: false, roster: false });
    expect(teamVisibility("aggregate", 5)).toEqual({ named: false, totals: true, roster: false });
    expect(teamVisibility("aggregate", 50).named).toBe(false);
  });

  it("counts a member only once they finished and saw their report; withdrawn members never count", () => {
    const seen = new Date();
    expect(countsInTeamView({ status: "ASSESSED", reportSeenAt: seen, sessionId: "s" })).toBe(true);
    expect(countsInTeamView({ status: "ASSESSED", reportSeenAt: null, sessionId: "s" })).toBe(false);
    expect(countsInTeamView({ status: "CONSENTED", reportSeenAt: seen, sessionId: "s" })).toBe(false);
    expect(countsInTeamView({ status: "REMOVED", reportSeenAt: null, sessionId: null })).toBe(false);
    expect(countsInTeamView({ status: "ASSESSED", reportSeenAt: seen, sessionId: null })).toBe(false);
  });

  it("shows quotes only to the team's own manager, and only when the member shares them", () => {
    expect(canSeeQuotes({ userId: "lead" }, team, { shareRawAnswers: true })).toBe(true);
    expect(canSeeQuotes({ userId: "lead" }, team, { shareRawAnswers: false })).toBe(false);
    // An org admin gets levels and themes, never quotes.
    expect(canSeeQuotes({ userId: "admin" }, team, { shareRawAnswers: true })).toBe(false);
  });

  describe("a member's report in the team view", () => {
    const input = narrativeInput("TEAM_MEMBER");
    const content = {
      kind: "TEAM_MEMBER",
      domains: input.domains,
      evidence: input.evidence,
      narrative: offlineNarrative(input),
    } as unknown as ReportContent;

    it("never includes the member's own development plan", () => {
      expect(content.narrative.plan?.length).toBeGreaterThan(0);
      expect(reportForTeamView(content, true).narrative.plan).toBeUndefined();
      expect(reportForTeamView(content, false).narrative.plan).toBeUndefined();
    });

    it("drops every quote unless the viewer may see them", () => {
      const hidden = reportForTeamView(content, false);
      expect(hidden.evidence).toEqual({});
      expect(hidden.domains.flatMap((d) => [...d.evidenceIds, ...d.subSkills.flatMap((s) => s.evidenceIds)])).toEqual([]);
      expect([...hidden.narrative.strengths, ...hidden.narrative.developmentAreas, ...hidden.narrative.hiddenPotential].flatMap((c) => c.evidenceIds)).toEqual([]);
      expect(hidden.narrative.decisionPattern.evidenceIds).toEqual([]);
      expect(JSON.stringify(hidden)).not.toContain("Answer 1");

      const shown = reportForTeamView(content, true);
      expect(Object.keys(shown.evidence).length).toBeGreaterThan(0);
    });

    it("leaves the member's own copy untouched", () => {
      reportForTeamView(content, false);
      expect(content.narrative.plan?.length).toBeGreaterThan(0);
      expect(Object.keys(content.evidence).length).toBeGreaterThan(0);
    });
  });
});
