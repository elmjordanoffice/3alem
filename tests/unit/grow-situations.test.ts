import { describe, expect, it } from "vitest";
import { AREA_KEYS, checkAreas, currentLevels, practiceLevel, walkLevel, type AnswerLog } from "@/lib/grow/situations";

const NOW = new Date("2026-12-08T10:00:00Z");
const ago = (days: number) => new Date(NOW.getTime() - days * 86_400_000);
const answer = (areaKey: string, level: number, correct: boolean, createdAt: Date): AnswerLog => ({ itemId: `${areaKey}.x@${level}`, areaKey, level, correct, createdAt });

describe("the starting check's areas", () => {
  it("covers focus first, then strengths, then the role's areas, three in all", () => {
    expect(checkAreas({ focus: ["leadership"], strengths: ["communication"], role: "manager" }).slice(0, 2)).toEqual(["leadership", "communication"]);
    expect(checkAreas({ focus: ["leadership"], strengths: [], role: "engineer" })).toHaveLength(3);
    expect(checkAreas({ focus: ["nope"], strengths: [], role: null })).toHaveLength(3);
    expect(AREA_KEYS).not.toContain("technical");
  });
});

describe("levels from the earlier short situations", () => {
  it("practised Emerging and Developing at level 2", () => {
    expect([1, 2, 3, 4].map(practiceLevel)).toEqual([2, 2, 3, 4]);
  });

  it("moves up after three right in a row and down after three wrong, within 1–4", () => {
    const run = (n: number, level: number, correct: boolean) => Array.from({ length: n }, () => ({ level, correct }));
    expect(walkLevel(2, run(2, 2, true))).toBe(2);
    expect(walkLevel(2, run(3, 2, true))).toBe(3);
    expect(walkLevel(3, run(3, 3, false))).toBe(2);
    expect(walkLevel(4, run(9, 4, true))).toBe(4);
    expect(walkLevel(1, run(9, 2, false))).toBe(1);
  });

  it("starts from the check and only counts answers since it", () => {
    const history = [answer("judgment", 3, false, ago(9)), answer("judgment", 3, false, ago(9)), answer("judgment", 3, false, ago(9)), ...[3, 2, 1].map((d) => answer("judgment", 3, true, ago(d)))];
    expect(currentLevels(["judgment"], { judgment: 3 }, history, ago(5))).toEqual({ judgment: 4 });
    expect(currentLevels(["leadership"], {}, [], null)).toEqual({ leadership: 3 });
  });
});
