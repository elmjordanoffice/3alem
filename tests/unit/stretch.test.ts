import { describe, expect, it } from "vitest";
import { STRETCH_CASES, caseById, caseFor } from "@/lib/stretch/cases";
import { act, answered, answerProblem, asksAllowed, goOn, newStretch, nextStep, readHint, resultOf, scoreAnswer } from "@/lib/stretch/engine";
import { LADDERS, RUNGS, type StretchAnswer, type StretchCase, type StretchState } from "@/lib/stretch/types";
import { stretchView } from "@/lib/stretch/view";
import type { Text } from "@/lib/learn/types";

const right = (c: StretchCase, extra: Partial<StretchAnswer> = {}): StretchAnswer => ({
  asked: c.asks.filter((a) => a.decisive).map((a) => a.id),
  course: c.courses.find((x) => x.right)!.id,
  steps: c.steps.filter((s) => s.move).map((s) => s.id),
  why: "Because the facts allow only this one.",
  ...extra,
});
const wrong = (c: StretchCase): StretchAnswer => ({
  asked: [],
  course: c.courses.find((x) => !x.right)!.id,
  steps: c.steps.filter((s) => !s.move).slice(0, 3).map((s) => s.id),
  why: "It feels like the fair thing to do.",
});
const words = (s: string) => s.trim().split(/\s+/).length;
const texts = (c: StretchCase): Text[] => [
  c.title,
  c.place,
  ...c.scene,
  ...(c.turn ? [c.turn] : []),
  ...c.asks.flatMap((a) => [a.q, a.a]),
  ...c.courses.flatMap((a) => [a.text, a.why]),
  ...c.steps.flatMap((a) => [a.text, a.why]),
];

describe("every scene on the ladder", () => {
  it.each(STRETCH_CASES.map((c) => [c.id, c] as const))("%s follows the pattern", (id, c) => {
    expect(id).toBe(`${{ decisions: "d", people: "p", partners: "w" }[c.ladder]}${c.rung}${c.form}`);
    expect(c.asks).toHaveLength(5);
    expect(c.courses).toHaveLength(4);
    expect(c.steps).toHaveLength(7);
    for (const list of [c.asks, c.courses, c.steps]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length);

    // One deciding fact; the hardest scenes may need two. Never more than the questions allowed.
    const decisive = c.asks.filter((a) => a.decisive).length;
    expect(decisive).toBeGreaterThanOrEqual(1);
    expect(decisive).toBeLessThanOrEqual(c.rung === 5 ? 2 : 1);
    const good = c.courses.filter((x) => x.right).length;
    expect(good).toBe(1);
    const moves = c.steps.filter((s) => s.move).map((s) => s.move!);
    expect(moves).toHaveLength(3);
    expect(new Set(moves).size).toBeGreaterThanOrEqual(2);
    // Only the hardest scenes change halfway, and they always do.
    expect(Boolean(c.turn)).toBe(c.rung === 5);

    const length = words(c.scene.map((p) => p.en).join(" "));
    expect(length).toBeGreaterThanOrEqual(55);
    expect(length).toBeLessThanOrEqual(c.rung >= 4 ? 140 : 125);
    for (const s of c.steps) expect(words(s.text.en), `${id} step ${s.id}`).toBeLessThanOrEqual(24);
    for (const s of c.courses) expect(words(s.text.en), `${id} course ${s.id}`).toBeLessThanOrEqual(24);
  });

  it("does not give the answer away by length or position", () => {
    if (STRETCH_CASES.length < 12) return;
    const at = [0, 0, 0, 0];
    let longest = 0;
    for (const c of STRETCH_CASES) {
      at[c.courses.findIndex((x) => x.right)]!++;
      const len = c.courses.map((x) => x.text.en.length);
      if (len[c.courses.findIndex((x) => x.right)] === Math.max(...len)) longest++;
    }
    for (const n of at) expect(n / STRETCH_CASES.length).toBeLessThanOrEqual(0.4);
    expect(longest / STRETCH_CASES.length).toBeLessThanOrEqual(0.45);
    // The good steps are not always the first three, or the long ones.
    const first3 = STRETCH_CASES.filter((c) => c.steps.slice(0, 3).every((s) => s.move)).length;
    expect(first3 / STRETCH_CASES.length).toBeLessThanOrEqual(0.2);
  });

  it("is written in both languages, in the house style", () => {
    for (const c of STRETCH_CASES) {
      for (const t of texts(c)) {
        expect(t.en.trim().length, c.id).toBeGreaterThan(0);
        expect(t.ar, c.id).toMatch(/[\u0600-\u06FF]/);
        expect(t.ar, `${c.id}: ${t.ar}`).not.toMatch(/[٠-٩٪]/);
        expect(t.ar, `${c.id}: ${t.ar}`).not.toMatch(/[,;?]/);
        expect(t.ar, `${c.id}: ${t.ar}`).not.toMatch(/اً/);
        expect(t.en, `${c.id}: ${t.en}`).not.toMatch(/—/);
        expect(t.ar, `${c.id}: ${t.ar}`).not.toMatch(/—/);
      }
    }
  });

  it("uses a different place for each form of a step", () => {
    for (const l of LADDERS)
      for (const r of RUNGS) {
        const places = STRETCH_CASES.filter((c) => c.ladder === l && c.rung === r).map((c) => c.place.en);
        expect(new Set(places).size, `${l} ${r}`).toBe(places.length);
      }
  });

  it("has every step in all three forms", () => {
    for (const l of LADDERS) for (const r of RUNGS) for (const f of ["a", "b", "t"] as const) expect(caseFor(l, r, f).id).toBeTruthy();
  });
});

const play = (s: StretchState, pattern: string): StretchState => {
  for (const ch of pattern) {
    const n = nextStep(s);
    if (n.step === "done") throw new Error("ended early");
    if (ch === "h") s = readHint(s);
    else if (ch === "g") s = goOn(s);
    else s = answered(s, ch === "p" ? right(caseById(n.caseId)!) : wrong(caseById(n.caseId)!));
  }
  return s;
};

describe("the ladder's rules", () => {
  it("starts one step below the estimate, inside the ladder", () => {
    expect(newStretch("decisions", 1.4).start).toBe(2);
    expect(newStretch("decisions", 3.2).start).toBe(2);
    expect(newStretch("decisions", 4).start).toBe(3);
    expect(newStretch("decisions", 5).start).toBe(4);
  });

  it("scores five things and passes on four, one of them the decision", () => {
    const c = caseFor("decisions", 3, "a");
    expect(scoreAnswer(c, right(c))).toEqual({ points: 5, passed: true, missing: [] });
    expect(scoreAnswer(c, right(c, { asked: [] }))).toEqual({ points: 4, passed: true, missing: ["fact"] });
    // The right question and a perfect plan don't rescue the wrong decision.
    expect(scoreAnswer(c, right(c, { course: c.courses.find((x) => !x.right)!.id }))).toEqual({ points: 4, passed: false, missing: ["course"] });
    expect(scoreAnswer(c, wrong(c)).points).toBe(0);
    expect(scoreAnswer(c, wrong(c)).passed).toBe(false);
  });

  it("refuses incomplete answers and extra questions", () => {
    const c = caseFor("decisions", 3, "a");
    expect(answerProblem(c, right(c), 0)).toBeNull();
    expect(answerProblem(c, right(c, { steps: [c.steps[0]!.id] }), 0)).toBe("steps");
    expect(answerProblem(c, right(c, { course: "nope" }), 0)).toBe("course");
    expect(answerProblem(c, right(c, { why: "ok" }), 0)).toBe("why");
    const three = c.asks.slice(0, 3).map((a) => a.id);
    expect(answerProblem(c, right(c, { asked: three }), 0)).toBe("asks");
    expect(answerProblem(c, right(c, { asked: three }), 1)).toBeNull();
    expect(asksAllowed(4)).toBe(5);
  });

  it("locks the decision before it shows the steps", () => {
    const c = caseFor("decisions", 2, "a");
    const steps = c.steps.slice(0, 3).map((x) => x.id);
    let s = goOn(newStretch("decisions", 2));
    const scene = () => {
      const v = stretchView(s, "en");
      if (!("scene" in v)) throw new Error("no scene");
      return v.scene;
    };
    expect(scene().steps).toEqual([]);
    expect(act(s, { do: "answer", caseId: c.id, at: 0, steps, why: "Because it holds up." })).toMatchObject({ error: "course" });
    s = act(s, { do: "ask", caseId: c.id, id: c.asks[0]!.id }).state;
    s = act(s, { do: "course", caseId: c.id, id: c.courses[1]!.id }).state;
    expect(scene().course).toBe(c.courses[1]!.id);
    expect(scene().steps).toHaveLength(7);
    // No second thoughts and no more questions.
    s = act(s, { do: "course", caseId: c.id, id: c.courses[2]!.id }).state;
    s = act(s, { do: "ask", caseId: c.id, id: c.asks[1]!.id }).state;
    s = act(s, { do: "answer", caseId: c.id, at: 0, steps, why: "Because it holds up." }).state;
    expect(s.log[0]!.answer).toMatchObject({ asked: [c.asks[0]!.id], course: c.courses[1]!.id, steps });
  });

  it("asks twice for the decision when the scene turns, and again after each hint", () => {
    const c = caseFor("decisions", 5, "a");
    const [one, two] = c.courses.map((x) => x.id) as [string, string];
    let s: StretchState = { ...goOn(newStretch("decisions", 5)), start: 5 };
    s = act(s, { do: "course", caseId: c.id, id: one }).state;
    let v = stretchView(s, "en");
    expect("scene" in v && v.scene.turn?.text).toBe(c.turn!.en);
    expect("scene" in v && v.scene.steps).toEqual([]);
    s = act(s, { do: "course", caseId: c.id, id: two }).state;
    v = stretchView(s, "en");
    expect("scene" in v && v.scene.steps).toHaveLength(7);
    let h = play(newStretch("decisions", 2), "ffh");
    const b = caseFor("decisions", 2, "b");
    h = act(h, { do: "course", caseId: b.id, id: b.courses.find((x) => !x.right)!.id }).state;
    h = act(h, { do: "answer", caseId: b.id, at: 2, steps: b.steps.slice(0, 3).map((x) => x.id), why: "Because it holds up." }).state;
    expect(h.log).toHaveLength(3);
    h = act(h, { do: "hint", caseId: b.id, n: 2 }).state;
    v = stretchView(h, "en");
    expect(v).toMatchObject({ step: "hints", canTry: true, scene: { course: null, steps: [] } });
  });

  it("can be played to the end move by move, however it goes", () => {
    const kinds = new Set<string>();
    for (const ladder of LADDERS)
      for (const estimate of [2, 3, 4, 5])
        for (const [every, solveAt] of [[1, 1], [2, 1], [3, 2], [99, 3], [99, 9]] as const) {
          let s = newStretch(ladder, estimate);
          const go = (a: Parameters<typeof act>[1]) => {
            const r = act(s, a);
            expect(r.error, `${a.do} in ${JSON.stringify(s.current)}`).toBeUndefined();
            expect(r.state, `${a.do} did nothing`).not.toBe(s);
            s = r.state;
          };
          go({ do: "begin" });
          for (let i = 0; nextStep(s).step !== "done"; i++) {
            expect(i).toBeLessThan(20);
            const next = nextStep(s);
            if (next.step === "done") break;
            const c = caseById(next.caseId)!;
            const caseId = c.id;
            const v = stretchView(s, "ar");
            if (v.step === "hints" && !v.canTry) {
              go(v.hints.length < 4 ? { do: "hint", caseId, n: v.hints.length + 1 } : { do: "on", caseId });
              continue;
            }
            const good = next.step === "hints" ? next.hints >= solveAt : next.step === "fresh" ? solveAt === 3 : s.log.length % every === every - 1;
            const a = good ? right(c) : wrong(c);
            for (const q of c.asks) {
              const now = stretchView(s, "en");
              if ("scene" in now && now.scene.asksLeft > 0 && !now.scene.asks.find((x) => x.id === q.id)!.a) go({ do: "ask", caseId, id: q.id });
            }
            if (c.turn && !s.current.firstCourse) go({ do: "course", caseId, id: a.course });
            go({ do: "course", caseId, id: a.course });
            go({ do: "answer", caseId, at: s.log.length, steps: a.steps, why: a.why });
          }
          const r = resultOf(s);
          kinds.add(r.gain);
          expect(r.scenes).toBeGreaterThan(0);
        }
    expect([...kinds].sort()).toEqual(["clear", "not_tested", "not_yet", "partial"]);
  });

  it("never sends an answer key to the page", () => {
    for (const c of STRETCH_CASES.filter((x) => x.form === "a")) {
      const s: StretchState = { ...goOn(newStretch(c.ladder, 3)), start: c.rung };
      const page = JSON.stringify(stretchView(s, "en"));
      for (const x of [...c.courses, ...c.steps]) expect(page).not.toContain(JSON.stringify(x.why.en).slice(1, -1));
      for (const x of c.asks) expect(page).not.toContain(JSON.stringify(x.a.en).slice(1, -1));
      expect(page).not.toMatch(/"(right|decisive|move|why)":/);
    }
  });

  it("goes up on a pass, sideways on a miss, and gives hints after two misses at one step", () => {
    let s = play(newStretch("decisions", 3), "p");
    expect(nextStep(s)).toMatchObject({ step: "scene", caseId: "d3a", number: 2 });
    s = play(s, "f");
    expect(nextStep(s)).toMatchObject({ caseId: "d3b" });
    s = play(s, "f");
    expect(nextStep(s)).toMatchObject({ step: "hints", caseId: "d3b", hints: 0 });
    // One hint, a better answer, then a fresh scene passed: the help carried over.
    s = play(s, "hp");
    expect(nextStep(s)).toMatchObject({ step: "fresh", caseId: "d3t" });
    s = play(s, "p");
    expect(nextStep(s)).toEqual({ step: "done" });
    expect(resultOf(s)).toMatchObject({ handled: 2, handledPassed: 1, handledSeen: 1, broke: 3, withHelp: 3, hintsUsed: 1, gain: "clear", levers: ["goals"] });
  });

  it("passes on after the model answer, which never counts as help that worked", () => {
    let s = play(newStretch("decisions", 3), "pffhfhfhfh");
    expect(nextStep(s)).toMatchObject({ step: "hints", hints: 4 });
    s = goOn(s);
    expect(nextStep(s)).toMatchObject({ step: "fresh" });
    s = play(s, "f");
    const r = resultOf(s);
    expect(r).toMatchObject({ handled: 2, broke: 3, withHelp: null, hintsUsed: 4, gain: "not_yet" });
    expect(r.stillMissing.length).toBeGreaterThan(0);
  });

  it("says nothing broke when the scenes run out or the top is passed", () => {
    const top = play(newStretch("decisions", 5), "ppp");
    expect(nextStep(top)).toEqual({ step: "done" });
    expect(resultOf(top)).toMatchObject({ handled: 5, handledPassed: 2, handledSeen: 2, broke: null, gain: "not_tested" });
    const mixed = play(newStretch("decisions", 3), "fpfpf");
    expect(nextStep(mixed)).toEqual({ step: "done" });
    expect(resultOf(mixed)).toMatchObject({ handled: 3, broke: null, handledPassed: 1, handledSeen: 2 });
  });

  it("reports honestly when no step was passed", () => {
    const s = play(newStretch("decisions", 2), "ffhpf");
    expect(resultOf(s)).toMatchObject({ handled: null, broke: 2, withHelp: 2, gain: "partial", levers: ["hidden"] });
  });
});
