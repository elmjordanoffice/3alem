import { describe, expect, it } from "vitest";
import { LESSONS, type Lesson } from "@/lib/learn";
import { BOOK_SKILLS, bookLessonsFor } from "@/lib/learn/book-skills";
import { addDays, emptyProgress, markSeen, recordAnswer, type LearnProfile } from "@/lib/learn/feed";
import { areaProgress, buildPath, goalsForFocus, nextTracks, pathAreas, skillStatus } from "@/lib/learn/path";
import { ALL_TRACKS, SKILL_AREAS, areaOf, isSkillLesson, levelName, practiceId, suggestedFocus, trackOf, type SkillTrack } from "@/lib/learn/skills";
import { BANK } from "@/lib/itembank";
import { lessonProblems, longestCorrectShare, practiceProblems } from "./learn-rules";

const SUB_SKILLS = SKILL_AREAS.flatMap((a) => a.subSkills.map((s) => s.key));

describe("Skill tracks", () => {
  it("every sub-skill the app teaches has a track", () => {
    const missing = SUB_SKILLS.filter((k) => !trackOf(k));
    expect(missing).toEqual([]);
  });

  it("every track follows the content rules", () => {
    const problems = ALL_TRACKS.flatMap((t) => [
      ...(t.skill === t.lesson.id ? [] : [`${t.skill}: lesson id must equal the skill key`]),
      ...(SUB_SKILLS.includes(t.skill) ? [] : [`${t.skill}: not a sub-skill of the framework (technical is excluded)`]),
      ...lessonProblems(t.lesson, { idPrefix: `${areaOf(t.skill)?.key}.`, needsCaution: false }),
      ...practiceProblems(t.proficient, `${t.skill}.proficient`),
      ...practiceProblems(t.advanced, `${t.skill}.advanced`),
    ]);
    expect(problems).toEqual([]);
  });

  it("each skill appears once", () => {
    const keys = ALL_TRACKS.map((t) => t.skill);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("the correct answer isn't always in the same position", () => {
    const positions = ALL_TRACKS.flatMap((t) => [t.lesson.practice, t.proficient, t.advanced].map((p) => p.options.findIndex((o) => o.correct)));
    const counts = [0, 1, 2].map((p) => positions.filter((x) => x === p).length);
    expect(Math.max(...counts)).toBeLessThanOrEqual(Math.ceil(positions.length * 0.5));
  });

  it("the correct answer isn't usually the longest (so it can't be guessed by length)", () => {
    const questions = ALL_TRACKS.flatMap((t) => [t.lesson.practice, t.proficient, t.advanced]);
    expect(longestCorrectShare(questions)).toBeLessThanOrEqual(0.45);
  });

  it("never reuses the hiring assessment's scenarios (no shared run of eight words)", () => {
    const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    const grams = (s: string) => {
      const w = words(s);
      return w.slice(0, Math.max(0, w.length - 7)).map((_, i) => w.slice(i, i + 8).join(" "));
    };
    const bank = new Set<string>();
    for (const item of BANK) {
      const c = item.content.en;
      for (const s of [c.title, c.scenario, c.task.prompt, ...(c.task.options?.map((o) => o.label) ?? [])]) for (const g of grams(s)) bank.add(g);
    }
    const hits = ALL_TRACKS.flatMap((t) =>
      [t.lesson.practice, t.proficient, t.advanced].flatMap((p) => [p.situation.en, ...p.options.map((o) => o.text.en)]).flatMap((s) => grams(s).filter((g) => bank.has(g)).map((g) => `${t.skill}: "${g}"`)),
    );
    expect(hits).toEqual([]);
  });

  it("book lessons point at real lessons and real skills", () => {
    const lessonIds = new Set(LESSONS.map((l) => l.id));
    const bad = Object.entries(BOOK_SKILLS).flatMap(([id, skills]) => [...(lessonIds.has(id) ? [] : [`unknown lesson ${id}`]), ...skills.filter((s) => !SUB_SKILLS.includes(s)).map((s) => `${id}: unknown skill ${s}`)]);
    expect(bad).toEqual([]);
    expect(bookLessonsFor("communication.listening")).toContain("never-split-the-difference.mirror");
  });

  it("reads names and levels from the framework", () => {
    expect(SKILL_AREAS.map((a) => a.key)).not.toContain("technical");
    expect(levelName(3).en).toBe("Proficient");
    expect(isSkillLesson("communication.listening")).toBe(true);
    expect(isSkillLesson("never-split-the-difference.mirror")).toBe(false);
    expect(practiceId("communication.listening", 2)).toBe("communication.listening");
    expect(practiceId("communication.listening", 4)).toBe("communication.listening@4");
    expect(suggestedFocus("manager")).toEqual(["leadership", "management", "communication"]);
    expect(goalsForFocus(["communication", "judgment"])).toEqual(["communicate", "negotiate", "influence", "decide"]);
  });
});

// ── Path logic, on a synthetic set of tracks with real framework keys ──

const fakeTrack = (skill: string): SkillTrack => {
  const practice = { situation: { en: "s", ar: "s" }, question: { en: "q", ar: "q" }, options: [] };
  return { skill, lesson: { id: skill, title: { en: skill, ar: skill }, goals: ["communicate"], roles: [], minutes: 1, slides: [], takeaway: { en: "", ar: "" }, practice } as Lesson, proficient: practice, advanced: practice };
};
const TRACKS = ["communication.listening", "communication.persuasion", "communication.clarity-structure", "leadership.ownership", "leadership.courage", "judgment.risk-calibration"].map(fakeTrack);
const manager: LearnProfile = { role: "manager", goals: [], focus: ["communication", "leadership"], daily: 3 };
const DAY = "2026-12-04";

describe("Learn path", () => {
  it("puts the chosen areas first, then the rest for the role", () => {
    expect(pathAreas(manager).slice(0, 4)).toEqual(["communication", "leadership", "management", "judgment"]);
    expect(pathAreas({ role: null, focus: [] })[0]).toBe("communication");
  });

  it("interleaves the focus areas, in the framework's order within each", () => {
    const order = nextTracks(manager, emptyProgress(), DAY, TRACKS).map((t) => t.skill);
    expect(order.slice(0, 4)).toEqual(["communication.listening", "leadership.ownership", "communication.persuasion", "leadership.courage"]);
    expect(order.at(-1)).toBe("judgment.risk-calibration");
  });

  it("serves lessons, a practice question, a related book lesson, then the end of the day's set", () => {
    const path = buildPath(manager, emptyProgress(), DAY, { tracks: TRACKS });
    expect(path.map((i) => i.kind)).toEqual(["skill-lesson", "skill-lesson", "skill-practice", "library", "skill-lesson", "caught-up"]);
    const lib = path.find((i) => i.kind === "library");
    expect(lib && lib.kind === "library" && lib.skill).toBe("communication.listening");
    expect(path.at(-1)).toMatchObject({ total: 3, more: true });
  });

  it("climbs practice levels in order, and offers the next level the following day", () => {
    let p = markSeen(emptyProgress(), "communication.listening", DAY);
    expect(skillStatus(p, "communication.listening")).toMatchObject({ learned: true, level: 0, next: 2 });
    p = recordAnswer(p, practiceId("communication.listening", 2), true, DAY);
    expect(skillStatus(p, "communication.listening")).toMatchObject({ level: 2, next: 3 });
    // A wrong answer at level 3 doesn't count as reaching it.
    p = recordAnswer(p, practiceId("communication.listening", 3), false, DAY);
    expect(skillStatus(p, "communication.listening")).toMatchObject({ level: 2, next: 3 });
    p = recordAnswer(p, practiceId("communication.listening", 3), true, addDays(DAY, 1));
    p = recordAnswer(p, practiceId("communication.listening", 4), true, addDays(DAY, 2));
    expect(skillStatus(p, "communication.listening")).toMatchObject({ level: 4, next: null });
    expect(areaProgress(p, "communication", TRACKS)).toMatchObject({ total: 3, learned: 1, proficient: 1 });
  });

  it("puts a skill's next level in the practice slot the day after it's learned", () => {
    let p = markSeen(emptyProgress(), "communication.listening", DAY);
    p = markSeen(p, "leadership.ownership", DAY);
    p = recordAnswer(p, practiceId("communication.listening", 2), true, DAY);
    const tomorrow = buildPath(manager, p, addDays(DAY, 1), { tracks: TRACKS });
    const practice = tomorrow.find((i) => i.kind === "skill-practice");
    // listening's level 2 review isn't due for 3 days, so the next level comes up: listening at 3 or ownership at 2.
    expect(practice).toMatchObject({ review: false });
    expect(practice && practice.kind === "skill-practice" && [`communication.listening:3`, `leadership.ownership:2`]).toContain(practice && practice.kind === "skill-practice" ? `${practice.track.skill}:${practice.level}` : "");
  });

  it("brings book practice back on its schedule too", () => {
    const p = recordAnswer(emptyProgress(), "never-split-the-difference.mirror", true, DAY);
    const later = buildPath(manager, p, addDays(DAY, 3), { tracks: TRACKS });
    expect(later.find((i) => i.kind === "book-review")).toMatchObject({ lesson: { id: "never-split-the-difference.mirror" } });
  });

  it("when every lesson is learned, keeps the practice going and says so", () => {
    let p = emptyProgress();
    for (const t of TRACKS) p = markSeen(p, t.skill, "2026-11-01");
    const path = buildPath(manager, p, DAY, { tracks: TRACKS });
    expect(path.at(-1)).toMatchObject({ kind: "caught-up", more: false });
    expect(path.filter((i) => i.kind === "skill-practice").length).toBe(3);
  });
});
