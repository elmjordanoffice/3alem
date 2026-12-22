import { describe, expect, it } from "vitest";
import { balanceSetFor, buildRoleProfile, createModel, judge, normalCdf, readBalance, recordBalance, balanceReadings, strengthProfile } from "@/lib/engine";
import { BANK } from "@/lib/itembank";
import { BALANCE_TEXT } from "@/lib/hire/balance-text";
import { offlineNarrative } from "@/lib/hire/report-offline";
import { alignToProfile } from "@/lib/hire/report";
import { reportProfile, overused } from "@/lib/hire/report-profile";
import { narrativeInput } from "../fixtures/report-fixture";
import { PERSONAS, simulate } from "../engine/personas";

const e = (mean: number, se: number, observations = 4, distinctTypes = 2) => ({ mean, variance: se * se, observations, distinctTypes });

describe("strengths and needs (D-089)", () => {
  it("names a point only as firmly as the evidence allows", () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
    expect(normalCdf(1.2816)).toBeCloseTo(0.9, 4);
    expect(judge(e(3.6, 0.4), 3)).toMatchObject({ kind: "strength", band: "clear" });
    expect(judge(e(3.4, 0.4), 3)).toMatchObject({ kind: "strength", band: "likely" });
    expect(judge(e(3.1, 0.4), 3)).toEqual({ kind: "meets" });
    expect(judge(e(3.1, 0.8), 3)).toEqual({ kind: "unsure" });
    expect(judge(e(2.3, 0.4), 3)).toMatchObject({ kind: "need", band: "clear" });
  });

  it("claims nothing from one kind of task or two answers", () => {
    expect(judge(e(4.8, 0.2, 6, 1), 3)).toEqual({ kind: "unsure" });
    expect(judge(e(4.8, 0.2, 2, 2), 3)).toEqual({ kind: "unsure" });
  });

  it("is right about the people it is sure about", () => {
    let right = 0;
    let all = 0;
    for (const p of PERSONAS)
      for (const seed of [7, 11]) {
        const sim = simulate(p, undefined, 50, seed);
        const profile = strengthProfile(sim.model, sim.role);
        expect(profile.strengths.length).toBeLessThanOrEqual(2);
        expect(profile.needs.length).toBeLessThanOrEqual(2);
        for (const [points, sign] of [[profile.strengths, 1], [profile.needs, -1]] as const)
          for (const x of points.filter((q) => q.band === "clear")) {
            const keys = x.scope === "skill" ? [x.key] : sim.role.skillKeys.filter((k) => sim.role.domainOf[k] === x.domain);
            const truth = keys.reduce((s, k) => s + (sim.truth[k] ?? 3), 0) / keys.length;
            all++;
            if ((truth - sim.role.expectedLevel) * sign >= -0.25) right++;
          }
      }
    expect(all).toBeGreaterThan(20);
    expect(right / all).toBeGreaterThanOrEqual(0.85);
  });
});

describe("overused strengths (D-089)", () => {
  const four = (a1: number, a2: number, b1: number, b2: number) => [
    { id: "1", right: 1, chosen: a1 },
    { id: "2", right: 2, chosen: a2 },
    { id: "3", right: 5, chosen: b1 },
    { id: "4", right: 4, chosen: b2 },
  ];

  it("needs it right where it fits and too much twice where it doesn't", () => {
    expect(readBalance(four(1, 2, 5, 4))).toBe("adjusts");
    expect(readBalance(four(1, 2, 2, 1))).toBe("too_much_a");
    expect(readBalance(four(5, 4, 5, 4))).toBe("too_much_b");
    // Once is not a pattern, and neither is going the wrong way both times.
    expect(readBalance(four(1, 2, 2, 4))).toBe("no_pattern");
    expect(readBalance(four(5, 5, 1, 1))).toBe("no_pattern");
    // Choosing the middle every time is two steps short in the clearest situations, and no pattern.
    expect(readBalance(four(3, 3, 3, 3))).toBe("no_pattern");
    expect(readBalance(four(1, 2, 5, 4).slice(0, 3))).toBeNull();
  });

  it("asks two pairs, each with two situations for either side, and shows both sides on both ends", () => {
    const sets = BANK.filter((i) => i.type === "FORCED_CHOICE_WORK_STYLE");
    expect(sets).toHaveLength(2);
    for (const s of sets) {
      const key = s.hidden.en.howMuch!;
      expect(key).toHaveLength(8);
      const pairs = [...new Set(key.map((k) => k.pair))];
      expect(pairs).toHaveLength(2);
      for (const p of pairs) expect(key.filter((k) => k.pair === p).map((k) => k.right).sort()).toEqual([1, 2, 4, 5]);
      // Whoever always answers on the same end of the page fits only half of the time.
      expect(key.filter((k) => (k.flip ? 6 - k.right : k.right) <= 2)).toHaveLength(4);
      for (const l of ["en", "ar"] as const) for (const t of s.content[l].task.howMuch!.situations) expect(t.text.split(/\s+/).length, `${t.id} ${l}`).toBeGreaterThanOrEqual(14);
    }
  });

  it("gives everyone for a role the same set", () => {
    const role = (w: Record<string, number>) => buildRoleProfile({ domainWeights: w, importance: [], seniority: "mid", technicalSkills: [] });
    expect(balanceSetFor(role({ leadership: 0.9, collaboration: 0.8, judgment: 0.4, "critical-thinking": 0.3 }))).toBe("people");
    expect(balanceSetFor(role({ judgment: 0.9, "critical-thinking": 0.9, collaboration: 0.3 }))).toBe("pace");
  });

  it("reaches the report as behaviour in situations, never as a trait", () => {
    const x = narrativeInput("HIRE");
    const model = recordBalance(createModel(x.role), four(1, 2, 2, 1).map((a) => ({ ...a, pair: "decide" as const })));
    expect(balanceReadings(model)).toHaveLength(1);
    const p = reportProfile({ locale: "en", model, role: x.role, catalog: {}, domainNames: {}, evidence: {}, situations: { "3": "Three", "4": "Four" } });
    expect(overused(p)).toMatchObject({ pair: "decide", side: "a", tooFar: ["Three", "Four"] });
    const all = JSON.stringify(BALANCE_TEXT);
    expect(all).not.toMatch(/under stress|personality|always|never |weakness/i);
    expect(all).not.toMatch(/تحت الضغط النفسي|شخصيته|دائمًا/);
  });
});

describe("the report says what the evidence allows", () => {
  it("drops points the rules didn't choose and fills in ones the writer left out", () => {
    const x = narrativeInput("HIRE");
    const offline = offlineNarrative(x);
    const [first] = x.profile.strengths;
    const written = { ...offline, strengths: [{ skillKey: "made.up", headline: "Made up", explanation: "…", evidenceIds: ["E1"] }, { ...offline.strengths[0]!, explanation: "Written" }], developmentAreas: [], hiddenPotential: offline.strengths };
    const n = alignToProfile(written, offline, x.profile);
    expect(n.strengths.map((s) => s.skillKey)).toEqual(x.profile.strengths.map((s) => s.key));
    expect(n.strengths.find((s) => s.skillKey === first!.key)!.explanation).toBe("Written");
    expect(n.developmentAreas.map((s) => s.skillKey)).toEqual(x.profile.needs.map((s) => s.key));
    expect(n.hiddenPotential).toEqual([]);
  });

  it("never writes about potential or limits", () => {
    for (const l of ["en", "ar"] as const) expect(JSON.stringify({ ...offlineNarrative(narrativeInput("HIRE", l)), hiddenPotential: undefined }).replaceAll("hiddenPotential", "")).not.toMatch(/potential|ceiling|aptitude|إمكانات خفية|سقف/i);
  });
});
