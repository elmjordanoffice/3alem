import { describe, expect, it } from "vitest";
import {
  AREA_KEYS,
  DAILY_COUNT,
  checkAreas,
  checkPlan,
  currentLevels,
  dailySet,
  isCorrect,
  itemId,
  levelFromCheck,
  parseItemId,
  practiceLevel,
  situationFor,
  todayProgress,
  walkLevel,
  type AnswerLog,
} from "@/lib/grow/situations";
import { tracksIn } from "@/lib/learn/skills";
import { BANK } from "@/lib/itembank";

const NOW = new Date("2026-12-08T10:00:00Z");
const ago = (days: number) => new Date(NOW.getTime() - days * 86_400_000);
const answer = (id: string, correct: boolean, at: Date): AnswerLog => {
  const p = parseItemId(id)!;
  return { itemId: id, areaKey: p.skill.split(".")[0]!, level: p.level, correct, createdAt: at };
};

describe("situations", () => {
  it("covers every skill area with at least three tracks, so the check never repeats a skill", () => {
    expect(AREA_KEYS).not.toContain("technical");
    for (const area of AREA_KEYS) expect(tracksIn(area).length).toBeGreaterThanOrEqual(3);
  });

  it("round-trips item ids and rejects unknown ones", () => {
    const skill = tracksIn("communication")[0]!.skill;
    expect(parseItemId(itemId(skill, 2))).toEqual({ skill, level: 2 });
    expect(parseItemId(itemId(skill, 4))).toEqual({ skill, level: 4 });
    expect(parseItemId("nope.skill@3")).toBeNull();
    expect(parseItemId(`${skill}@5`)).toBeNull();
  });

  it("shuffles options stably and keeps the best answer findable", () => {
    const skill = tracksIn("judgment")[1]!.skill;
    const a = situationFor(itemId(skill, 3), "user-1")!;
    const b = situationFor(itemId(skill, 3), "user-1")!;
    expect(a.options.map((o) => o.i)).toEqual(b.options.map((o) => o.i));
    expect(a.options).toHaveLength(3);
    expect(isCorrect(a.id, a.correct)).toBe(true);
    for (const o of a.options) expect(isCorrect(a.id, o.i)).toBe(o.i === a.correct);
    expect(isCorrect(a.id, 9)).toBeNull();
    expect(isCorrect(a.id, -1)).toBeNull();
  });

  it("is short: every situation is a few sentences, never a multi-page case", () => {
    for (const area of AREA_KEYS)
      for (const t of tracksIn(area))
        for (const level of [2, 3, 4] as const) {
          const s = situationFor(itemId(t.skill, level))!;
          expect(s.situation.en.length).toBeLessThan(480);
        }
  });

  it("never uses the hiring assessment's scenario bank", () => {
    const bankText = new Set(BANK.flatMap((b) => JSON.stringify(b)));
    const skill = tracksIn("leadership")[0]!.skill;
    const s = situationFor(itemId(skill, 4))!;
    expect([...bankText].some((t) => t.includes(s.situation.en))).toBe(false);
  });
});

describe("quick check", () => {
  it("covers focus first, then strengths, then the role's areas, three in all", () => {
    expect(checkAreas({ focus: ["leadership"], strengths: ["communication"], role: "engineer" })).toEqual(["leadership", "communication", "critical-thinking"]);
    expect(checkAreas({ focus: ["judgment", "management", "leadership", "adaptability"], strengths: [] })).toHaveLength(3);
    expect(checkAreas({ focus: ["technical", "bogus"], strengths: [] })).toEqual(["communication", "critical-thinking", "judgment"]);
  });

  it("plans a staircase per area from three different skills", () => {
    const plan = checkPlan(["communication", "judgment"], "u1");
    expect(plan).toHaveLength(2);
    for (const step of plan) {
      expect([step.first.level, step.up.level, step.down.level]).toEqual([3, 4, 2]);
      expect(new Set([step.first.skill, step.up.skill, step.down.skill]).size).toBe(3);
      expect(step.first.area).toBe(step.area);
    }
    expect(checkPlan(["communication"], "u1")[0]!.first.id).toBe(checkPlan(["communication"], "u1")[0]!.first.id);
  });

  it("reads the level from the staircase", () => {
    expect(levelFromCheck([{ level: 3, correct: true }, { level: 4, correct: true }])).toBe(4);
    expect(levelFromCheck([{ level: 3, correct: true }, { level: 4, correct: false }])).toBe(3);
    expect(levelFromCheck([{ level: 3, correct: false }, { level: 2, correct: true }])).toBe(2);
    expect(levelFromCheck([{ level: 3, correct: false }, { level: 2, correct: false }])).toBe(1);
  });
});

describe("levels", () => {
  it("practises Emerging and Developing at level 2", () => {
    expect([1, 2, 3, 4].map(practiceLevel)).toEqual([2, 2, 3, 4]);
  });

  it("moves up after three right in a row and down after three wrong, within 1–4", () => {
    const right = (level: number) => ({ level, correct: true });
    const wrong = (level: number) => ({ level, correct: false });
    expect(walkLevel(3, [right(3), right(3)])).toBe(3);
    expect(walkLevel(3, [right(3), right(3), right(3)])).toBe(4);
    expect(walkLevel(3, [right(3), wrong(3), right(3), right(3)])).toBe(3);
    expect(walkLevel(3, [wrong(3), wrong(3), wrong(3)])).toBe(2);
    expect(walkLevel(4, [right(4), right(4), right(4)])).toBe(4);
    expect(walkLevel(1, [wrong(2), wrong(2), wrong(2)])).toBe(1);
    // A stretch answered right counts towards moving up; a miss on a harder item doesn't count against.
    expect(walkLevel(2, [right(3), right(2), right(2)])).toBe(3);
    expect(walkLevel(2, [wrong(3), wrong(3), wrong(3)])).toBe(2);
    // Fresh evidence is needed for each step.
    expect(walkLevel(1, [right(2), right(2), right(2)])).toBe(2);
    expect(walkLevel(1, [right(2), right(2), right(2), right(2), right(2), right(2)])).toBe(3);
  });

  it("starts from the check and only counts answers since it", () => {
    const skill = tracksIn("communication")[0]!.skill;
    const old = [1, 2, 3].map((d) => answer(itemId(skill, 3), false, ago(10 + d)));
    const fresh = [1, 2, 3].map((d) => answer(itemId(skill, 3), true, ago(d)));
    expect(currentLevels(["communication"], { communication: 3 }, [...old, ...fresh], ago(5))).toEqual({ communication: 4 });
    expect(currentLevels(["judgment"], {}, [], null)).toEqual({ judgment: 3 });
  });
});

describe("daily three", () => {
  const base = { userId: "u1", now: NOW, areas: ["communication", "leadership"], levels: { communication: 3, leadership: 2 } };

  it("gives three different situations, the last a stretch, stable through the day", () => {
    const set = dailySet({ ...base, history: [] });
    expect(set).toHaveLength(DAILY_COUNT);
    expect(new Set(set.map((p) => p.id)).size).toBe(DAILY_COUNT);
    expect(set.at(-1)!.kind).toBe("stretch");
    const later = dailySet({ ...base, now: new Date("2026-12-08T22:00:00Z"), history: [answer(set[0]!.id, true, new Date("2026-12-08T11:00:00Z"))] });
    expect(later).toEqual(set);
  });

  it("practises at the working level and stretches one above", () => {
    const set = dailySet({ ...base, areas: ["communication"], history: [] });
    expect(set.map((p) => parseItemId(p.id)!.level)).toEqual([3, 3, 4]);
    const top = dailySet({ ...base, areas: ["communication"], levels: { communication: 4 }, history: [] });
    expect(top.every((p) => p.kind === "practice" && parseItemId(p.id)!.level === 4)).toBe(true);
  });

  it("brings back a recent miss first and rests what was answered right", () => {
    const tracks = tracksIn("communication");
    const missed = itemId(tracks[0]!.skill, 3);
    const right = itemId(tracks[1]!.skill, 3);
    const history = [answer(missed, false, ago(2)), answer(right, true, ago(3))];
    const set = dailySet({ ...base, areas: ["communication"], history });
    expect(set[0]).toEqual({ id: missed, kind: "review" });
    expect(set.some((p) => p.id === right)).toBe(false);
    // Once everything at the level has been answered, practice repeats rather than running dry.
    const all = tracks.slice(1).map((t) => answer(itemId(t.skill, 3), true, ago(3)));
    expect(dailySet({ ...base, areas: ["communication"], history: [answer(missed, false, ago(2)), ...all] })).toHaveLength(3);
  });

  it("skips a miss once it's been answered right since", () => {
    const missed = itemId(tracksIn("communication")[0]!.skill, 3);
    const history = [answer(missed, false, ago(4)), answer(missed, true, ago(2))];
    expect(dailySet({ ...base, history }).some((p) => p.kind === "review")).toBe(false);
  });

  it("tracks what's left today and gives fresh items for three more", () => {
    const set = dailySet({ ...base, history: [] });
    const done = set.map((p) => answer(p.id, true, new Date("2026-12-08T09:00:00Z")));
    expect(todayProgress(set, done.slice(0, 1), NOW).remaining).toHaveLength(2);
    expect(todayProgress(set, done, NOW).done).toBe(true);
    const more = dailySet({ ...base, history: done, round: 1 });
    expect(more).toHaveLength(3);
    expect(more.some((p) => set.some((s) => s.id === p.id))).toBe(false);
  });
});

describe("daily three after a quick check the same day", () => {
  it("never repeats a situation from today's check, and the check doesn't count as practice", () => {
    const base = { userId: "u2", now: NOW, areas: ["communication"], levels: { communication: 3 } };
    const first = dailySet({ ...base, history: [] });
    const check = { ...answer(first[0]!.id, true, new Date("2026-12-08T08:00:00Z")), source: "check" };
    const set = dailySet({ ...base, history: [check] });
    expect(set).toHaveLength(3);
    expect(set.some((p) => p.id === check.itemId)).toBe(false);
    expect(todayProgress(set, [check], NOW).remaining).toHaveLength(3);
  });
});
