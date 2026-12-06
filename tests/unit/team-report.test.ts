import { describe, expect, it } from "vitest";
import { offlineNarrative } from "@/lib/hire/report-offline";
import { reportWriter, writerKindFor, type ReportWriterInput } from "@/lib/ai/prompts/report-writer";
import { narrativeInput } from "../fixtures/report-fixture";
import golden from "../fixtures/offline-hire-narrative.json";

/** Team reports are written like Grow's, to the person; Hire reports don't change (D-078). */
describe("team member reports", () => {
  it("leaves the offline Hire report exactly as it was", () => {
    expect(JSON.parse(JSON.stringify(offlineNarrative(narrativeInput("HIRE", "en"))))).toEqual(golden.en);
    expect(JSON.parse(JSON.stringify(offlineNarrative(narrativeInput("HIRE", "ar"))))).toEqual(golden.ar);
  });

  for (const locale of ["en", "ar"] as const) {
    it(`writes a Team report (${locale}) with a plan and no role fit or interview lines`, () => {
      const n = offlineNarrative(narrativeInput("TEAM_MEMBER", locale));
      expect(n.plan?.length).toBeGreaterThan(0);
      expect(n.plan).toEqual(offlineNarrative(narrativeInput("GROW", locale)).plan);
      // Everything a person can read: string values, not keys or skill ids.
      const read = (v: unknown): string[] => (typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(read) : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => (k === "skillKey" ? [] : read(x))) : []);
      const text = read(n).join("\n");
      if (locale === "en") {
        expect(text).not.toMatch(/role fit|interview|the role|candidate|hiring/i);
      } else {
        expect(text).not.toMatch(/الملاءمة|المقابلة|الدور|المرشّح|المرشح|التوظيف/);
      }
    });
  }

  it("speaks to the person in English", () => {
    const n = offlineNarrative(narrativeInput("TEAM_MEMBER", "en"));
    expect(n.portrait).toMatch(/^Your /);
    expect(n.decisionPattern.headline).toMatch(/^You /);
    expect(n.hiddenPotential.every((c) => c.headline.endsWith("beyond the team's focus areas"))).toBe(true);
    expect(n.interviewQuestions.every((q) => q.why.includes("developing your"))).toBe(true);
  });

  it("speaks to the person in Arabic", () => {
    const n = offlineNarrative(narrativeInput("TEAM_MEMBER", "ar"));
    expect(n.decisionPattern.headline).toMatch(/^تقرر /);
    expect(n.hiddenPotential.every((c) => c.headline.endsWith("يتجاوز مجالات تركيز الفريق"))).toBe(true);
    expect(n.interviewQuestions.every((q) => q.why.includes("تطوّرك"))).toBe(true);
  });

  it("asks the writer for a Team report, never a Hire one", () => {
    expect(writerKindFor("TEAM_MEMBER")).toBe("TEAM");
    expect(writerKindFor("HIRE")).toBe("HIRE");
    expect(writerKindFor("GROW")).toBe("GROW");
    expect(reportWriter.version).toBe("report-writer.v2");
    expect(reportWriter.system).toContain("TEAM tone");
  });

  it("sends no role or role fit for a Team report, and the same message as before for Hire", () => {
    const input: ReportWriterInput = { kind: "TEAM", language: "en", roleTitle: "Team member", roleFit: "PARTIAL", profile: "p", hypotheses: "", beyondRole: "", workStyle: "", evidence: "e", lowConfidence: "l" };
    const team = String(reportWriter.messages(input)[0]!.content);
    expect(team).not.toMatch(/Role fit|Role:/);
    expect(team).toContain("there is no role and no role fit");
    const hire = String(reportWriter.messages({ ...input, kind: "HIRE", roleTitle: "Analyst" })[0]!.content);
    expect(hire).toContain("Report kind: HIRE\nLanguage: English\nRole: Analyst\nRole fit (computed): PARTIAL\n\nPROFILE\np");
  });
});
