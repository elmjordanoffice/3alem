import { describe, expect, it } from "vitest";
import { addDays, emptyProgress, markSeen, markTried, pendingCheckIn, reflect, type LearnProfile } from "@/lib/learn/feed";
import { buildPath, nextTracks } from "@/lib/learn/path";
import { PLAN_MAX, cleanPlan, planFromReport, planQuery } from "@/lib/learn/plan";
import { ALL_TRACKS, areaOf } from "@/lib/learn/skills";

const today = "2026-12-06";
const keys = ALL_TRACKS.map((t) => t.skill);

describe("learning plan from results", () => {
  it("keeps only skills Learn teaches, without repeats, at most three", () => {
    expect(cleanPlan([keys[5], keys[5], "technical.sql", "nope", keys[9], keys[1], keys[2]])).toEqual([keys[5], keys[9], keys[1]]);
    expect(cleanPlan(`${keys[0]}, ${keys[3]}`)).toEqual([keys[0], keys[3]]);
    expect(cleanPlan(undefined)).toEqual([]);
    expect(cleanPlan({ evil: true })).toEqual([]);
    expect(planQuery([keys[0]!, keys[1]!])).toBe(`s=${keys[0]},${keys[1]}`);
    expect(planQuery(["nope"])).toBe("");
  });

  it("picks the weakest confidently measured skills, then fills from the rest", () => {
    const sub = (key: string, estimate: number, confidence: number) => ({ key, estimate, confidence });
    const report = {
      domains: [
        { key: "technical", subSkills: [sub("technical.sql", 1, 0.9)] },
        { key: "x", subSkills: [sub(keys[0]!, 3.4, 0.8), sub(keys[1]!, 2.1, 0.3), sub(keys[2]!, 2.6, 0.7), sub(keys[3]!, 2.6, 0.9), sub(keys[4]!, 4.2, 0.9)] },
      ],
    };
    // keys[1] is lowest but unsure, so it only fills; between the two 2.6s the more confident goes first.
    expect(planFromReport(report)).toEqual([keys[3], keys[2], keys[0]]);
    expect(planFromReport(report, 2)).toEqual([keys[3], keys[2]]);
    expect(planFromReport({ domains: [{ key: "x", subSkills: [sub(keys[1]!, 2.1, 0.3)] }] })).toEqual([keys[1]]);
    expect(planFromReport({ domains: [] })).toEqual([]);
    expect(PLAN_MAX).toBe(3);
  });

  it("puts the plan's skills first on the path, then the focus areas", () => {
    const plan = [keys[40]!, keys[20]!];
    const profile: LearnProfile = { role: "other", goals: [], focus: ["communication"], daily: 5, plan };
    const order = nextTracks(profile, emptyProgress(), today).map((t) => t.skill);
    expect(order.slice(0, 2)).toEqual(plan);
    expect(order.filter((k) => plan.includes(k))).toHaveLength(2);
    expect(areaOf(order[2]!)?.key).toBe("communication");
    // A plan skill learned before today drops out of the lessons, and its next level comes first in practice.
    let p = markSeen(emptyProgress(), keys[40]!, addDays(today, -2));
    expect(nextTracks(profile, p, today)[0]?.skill).toBe(keys[20]);
    p = markSeen(p, keys[0]!, addDays(today, -2));
    const path = buildPath(profile, p, today);
    const firstPractice = path.find((i) => i.kind === "skill-practice");
    expect(firstPractice && "track" in firstPractice ? firstPractice.track.skill : null).toBe(keys[40]);
  });
});

describe("did you try it?", () => {
  const id = keys[0]!;
  it("asks on a later day, within a week, until answered", () => {
    const p = markTried(emptyProgress(), id, today);
    expect(pendingCheckIn(p, today)).toBeNull();
    expect(pendingCheckIn(p, addDays(today, 1))).toEqual({ lessonId: id, day: today });
    expect(pendingCheckIn(p, addDays(today, 7))).not.toBeNull();
    expect(pendingCheckIn(p, addDays(today, 8))).toBeNull();
    const answered = reflect(p, id, "helped");
    expect(answered.reflections).toEqual({ [id]: "helped" });
    expect(pendingCheckIn(answered, addDays(today, 1))).toBeNull();
    // Trying it again asks again.
    expect(pendingCheckIn(markTried(answered, id, addDays(today, 2)), addDays(today, 3))).toEqual({ lessonId: id, day: addDays(today, 2) });
  });

  it("asks about the most recent one, and ignores answers for ideas never tried", () => {
    let p = markTried(emptyProgress(), keys[0]!, addDays(today, -3));
    p = markTried(p, keys[1]!, addDays(today, -1));
    expect(pendingCheckIn(p, today)?.lessonId).toBe(keys[1]);
    expect(reflect(emptyProgress(), id, "helped")).toEqual(emptyProgress());
    expect(reflect(p, keys[0]!, "bogus" as never)).toBe(p);
  });
});
