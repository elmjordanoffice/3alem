import { describe, expect, it } from "vitest";
import { ALL_CASES, areaOfCase, casesIn, caseOf } from "@/lib/learn/cases";
import { subSkillOf } from "@/lib/learn/skills";
import { BANK } from "@/lib/itembank";
import { AREA_KEYS, type AnswerLog } from "@/lib/grow/situations";
import { PATTERN_CASES, caseView, casesDone, checkCases, closeness, levelsNow, patternIn, rankCases, todaysCase } from "@/lib/grow/cases";
import { GOOD, levelFromCloseness } from "@/lib/grow/closeness";

const NOW = new Date("2026-12-22T10:00:00Z");
const ago = (days: number) => new Date(NOW.getTime() - days * 86_400_000);
const rated = (id: string, ratings: number[], createdAt: Date, source = "daily"): AnswerLog => {
  const c = caseOf(id)!;
  const score = closeness(id, ratings)!;
  return { itemId: id, areaKey: areaOfCase(c), level: c.level, correct: score >= GOOD, createdAt, source, ratings, score };
};
const ours = (id: string) => caseOf(id)!.responses.map((r) => r.rating as number);
const areas = ["leadership", "communication", "judgment"];

describe("the case bank", () => {
  it("has three cases in every area, each on a real skill, with stable unique ids", () => {
    for (const area of AREA_KEYS) expect(casesIn(area)).toHaveLength(3);
    expect(new Set(ALL_CASES.map((c) => c.id)).size).toBe(ALL_CASES.length);
    for (const c of ALL_CASES) {
      expect(c.id).toMatch(/^case:[a-z-]+$/);
      expect(subSkillOf(c.skill), c.id).toBeTruthy();
    }
  });

  it("offers five responses with a real spread: something strong, something that backfires or falls short", () => {
    for (const c of ALL_CASES) {
      const r = c.responses.map((x) => x.rating);
      expect(r, c.id).toHaveLength(5);
      expect(r.filter((x) => x === 4).length, c.id).toBeGreaterThanOrEqual(1);
      expect(r.filter((x) => x <= 2).length, c.id).toBeGreaterThanOrEqual(2);
    }
  });

  // The complaint this replaces: "the correct answer is clear".
  it("can't be read off the length or the position of a response, in either language", () => {
    for (const lang of ["en", "ar"] as const) {
      const longestStrong = ALL_CASES.filter((c) => [...c.responses].sort((a, b) => b.text[lang].length - a.text[lang].length)[0]!.rating === 4).length;
      expect(longestStrong, lang).toBeLessThanOrEqual(ALL_CASES.length / 2);
    }
    for (let i = 0; i < 5; i++) expect(ALL_CASES.filter((c) => c.responses[i]!.rating === 4).length).toBeLessThanOrEqual(ALL_CASES.length / 2);
  });

  it("can't be passed by giving everything the same rating", () => {
    for (const c of ALL_CASES) for (const v of [1, 2, 3, 4]) expect(closeness(c.id, Array(5).fill(v))!, `${c.id} all ${v}`).toBeLessThan(GOOD);
  });

  it("is complete in both languages, names its source, and stays readable", () => {
    for (const c of ALL_CASES) {
      const texts = [c.title, ...c.scene, c.ask, ...c.responses.flatMap((r) => [r.text, r.why]), c.belief.common, c.belief.better, c.source.finding, ...c.steps, c.experiment, ...(c.facts ? [...c.facts.head, ...c.facts.rows.flat()] : [])];
      for (const x of texts) {
        expect(x.en.trim(), c.id).not.toBe("");
        expect(x.ar.trim(), c.id).not.toBe("");
        expect(x.ar, c.id).not.toMatch(/[٠-٩٪]|اً/);
      }
      expect(c.source.cite, c.id).toMatch(/\d{4}/);
      expect(c.scene.map((s) => s.en).join(" ").split(/\s+/).length, c.id).toBeLessThanOrEqual(110);
      for (const row of c.facts?.rows ?? []) expect(row).toHaveLength(c.facts!.head.length);
    }
  });

  it("never uses the hiring assessment's scenario bank", () => {
    const hiring = new Set(BANK.map((b) => JSON.stringify(b)).flatMap((s) => s.match(/[^"]{60,}/g) ?? []));
    for (const c of ALL_CASES) for (const s of c.scene) expect(hiring.has(s.en)).toBe(false);
  });
});

describe("scoring", () => {
  it("is 1 for our ratings, 0 for the opposite, and rejects ratings that don't fit", () => {
    for (const c of ALL_CASES) {
      expect(closeness(c.id, ours(c.id))).toBe(1);
      expect(closeness(c.id, c.responses.map((r) => (r.rating >= 3 ? 1 : 4)))).toBeCloseTo(0);
    }
    const id = ALL_CASES[0]!.id;
    expect(closeness(id, [1, 2, 3])).toBeNull();
    expect(closeness(id, [1, 2, 3, 4, 5])).toBeNull();
    expect(closeness("case:nope", [1, 2, 3, 4, 1])).toBeNull();
  });

  it("maps closeness to four levels", () => {
    expect([1, 0.88, 0.8, 0.65, 0.4].map(levelFromCloseness)).toEqual([4, 4, 3, 2, 1]);
  });

  it("levels an area from its latest cases, and keeps an earlier level until there's a case", () => {
    const [a, b] = casesIn("judgment").map((c) => c.id);
    const history = [rated(a!, ours(a!), ago(2)), rated(b!, Array(5).fill(3), ago(1))];
    const levels = levelsNow(["judgment", "leadership"], { judgment: 1, leadership: 2 }, history, null);
    expect(levels.leadership).toBe(2);
    expect(levels.judgment).toBe(levelFromCloseness((history[0]!.score! + history[1]!.score!) / 2));
    expect(casesDone("judgment", history)).toBe(2);
    // Doing the same case again replaces its earlier result.
    expect(casesDone("judgment", [...history, rated(b!, ours(b!), NOW)])).toBe(2);
    expect(levelsNow(["judgment"], {}, [...history, rated(b!, ours(b!), NOW)], null).judgment).toBe(4);
  });
});

describe("which case, when", () => {
  const base = { userId: "u1", now: NOW, areas };

  it("shows today's case from a focus area, stable after it's done, and offers another", () => {
    const before = todaysCase({ ...base, history: [] });
    expect(areas).toContain(areaOfCase(caseOf(before.id)!));
    expect(before.done).toBe(false);
    const after = todaysCase({ ...base, history: [rated(before.id, [2, 2, 2, 2, 2], NOW)] });
    expect(after).toMatchObject({ id: before.id, done: true });
    expect(after.another).not.toBe(before.id);
  });

  it("takes turns through the focus areas and never repeats a case until all 24 are done", () => {
    const history: AnswerLog[] = [];
    const ids: string[] = [];
    for (let d = 0; d < ALL_CASES.length; d++) {
      const now = new Date(NOW.getTime() + d * 86_400_000);
      const { id } = todaysCase({ ...base, now, history });
      ids.push(id);
      history.push(rated(id, ours(id), now));
    }
    expect(new Set(ids).size).toBe(ALL_CASES.length);
    expect(new Set(ids.slice(0, 3).map((id) => areaOfCase(caseOf(id)!))).size).toBe(3);
    for (const id of ids.slice(0, 9)) expect(areas).toContain(areaOfCase(caseOf(id)!));
  });

  it("then brings back the ones judged least well, once rested", () => {
    const history = ALL_CASES.map((c, i) => rated(c.id, i === 7 ? c.responses.map((r) => (r.rating >= 3 ? 1 : 4)) : ours(c.id), ago(i === 7 ? 20 : 30)));
    expect(rankCases({ ...base, history })[0]!.id).toBe(ALL_CASES[7]!.id);
    const recent = history.map((h, i) => (i === 7 ? { ...h, createdAt: ago(3) } : h));
    expect(rankCases({ ...base, history: recent })[0]!.id).not.toBe(ALL_CASES[7]!.id);
  });

  it("gives the check one case per area, a check doesn't count as today's case, and a retake starts with new ones", () => {
    const first = checkCases(areas, "u1", NOW, []);
    expect(first.map((id) => areaOfCase(caseOf(id)!))).toEqual(areas);
    const history = first.map((id) => rated(id, ours(id), NOW, "check"));
    const today = todaysCase({ ...base, history });
    expect(today.done).toBe(false);
    expect(first).not.toContain(today.id);
    expect(checkCases(areas, "u1", NOW, history).some((id) => first.includes(id))).toBe(false);
  });

  it("shuffles responses per person but keeps each one's own place for scoring", () => {
    const c = ALL_CASES[0]!;
    const v = caseView(c.id, "u1")!;
    expect(v.responses.map((r) => r.i)).toEqual(caseView(c.id, "u1")!.responses.map((r) => r.i));
    expect([...v.responses].sort((a, b) => a.i - b.i).map((r) => r.text)).toEqual(c.responses.map((r) => r.text));
    expect(new Set(["a", "b", "c", "d", "e"].map((s) => caseView(c.id, s)!.responses.map((r) => r.i).join())).size).toBeGreaterThan(1);
  });
});

describe("patterns", () => {
  it("says nothing until there are enough cases", () => {
    expect(patternIn([])).toEqual({ kind: "soon", left: PATTERN_CASES });
  });

  it("names a pull only when it keeps showing up in someone's own ratings", () => {
    const withLean = (lean: string) => ALL_CASES.filter((c) => c.responses.some((r) => r.lean === lean));
    for (const lean of ["takeover", "smooth", "rush", "stall", "push"]) {
      const cases = withLean(lean);
      expect(cases.length, lean).toBeGreaterThanOrEqual(4);
      const history = cases.map((c) => rated(c.id, c.responses.map((r) => (r.lean === lean ? Math.min(4, r.rating + 1) : r.rating)), ago(1)));
      expect(patternIn(history), lean).toMatchObject({ kind: "pull", lean });
    }
    expect(patternIn(ALL_CASES.map((c) => rated(c.id, ours(c.id), ago(1))))).toEqual({ kind: "none", cases: ALL_CASES.length });
  });
});
