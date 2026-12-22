import type { Text } from "@/lib/learn/types";
import { caseById } from "./cases";
import { asksOpen, canTry, nextStep, STEPS_TO_PICK } from "./engine";
import { HINT_KIND, HINT_LESSON, HINT_QUESTION, LADDER_NAME } from "./hints";
import type { LadderKey, StretchCase, StretchState } from "./types";

/**
 * What the person sees of the ladder, in their language. Built on the server
 * from the state, so nothing that would give an answer away reaches the page:
 * replies only to questions they asked, the turn only after a first choice,
 * the reasons only in the model answer.
 */
export interface StretchScene {
  caseId: string;
  title: string;
  place: string;
  scene: string[];
  asks: { id: string; q: string; a: string | null }[];
  asksLeft: number;
  courses: { id: string; text: string }[];
  /** The locked course. The steps stay empty until then: they would hint at it. */
  course: string | null;
  steps: { id: string; text: string }[];
  stepsToPick: number;
  /** Level 5: something changes after a first choice. `null` until that choice is made. */
  turn?: { text: string | null; firstCourse: string | null };
}

export type StretchHintView =
  | { n: 1; text: string }
  | { n: 2; text: string }
  | { n: 3; idea: string; example: string }
  | { n: 4; facts: { q: string; a: string }[]; course: { text: string; why: string }; steps: { text: string; why: string }[] };

export type StretchView = { ladder: LadderKey; name: string; /** Answers so far: sent back with the next one. */ at: number } & (
  | { step: "intro"; maxScenes: number }
  | { step: "scene"; number: number; maxScenes: number; scene: StretchScene }
  | { step: "hints"; scene: StretchScene; hints: StretchHintView[]; canTry: boolean; tried: boolean; previous: { course: string; steps: string[]; why: string } }
  | { step: "fresh"; scene: StretchScene }
  | { step: "done" }
);

export function stretchView(s: StretchState, locale: "en" | "ar"): StretchView {
  const x = (t: Text) => t[locale];
  const base = { ladder: s.ladder, name: x(LADDER_NAME[s.ladder]), at: s.log.length };
  const next = nextStep(s);
  if (next.step === "done") return { ...base, step: "done" };
  if (!s.log.length && !s.current.begun) return { ...base, step: "intro", maxScenes: s.maxScenes };

  const c = caseById(next.caseId)!;
  // Before the first hint, the scene still shows what they learned the first time.
  const asked = next.step === "hints" && !s.current.hints ? next.last.answer.asked : s.current.asked;
  const firstCourse = s.current.firstCourse ?? (next.step === "hints" ? next.last.answer.firstCourse : undefined);
  const scene: StretchScene = {
    caseId: c.id,
    title: x(c.title),
    place: x(c.place),
    scene: c.scene.map(x),
    asks: c.asks.map((q) => ({ id: q.id, q: x(q.q), a: asked.includes(q.id) ? x(q.a) : null })),
    asksLeft: Math.max(0, asksOpen(s) - asked.length),
    courses: c.courses.map((o) => ({ id: o.id, text: x(o.text) })),
    course: s.current.course ?? null,
    steps: s.current.course ? c.steps.map((o) => ({ id: o.id, text: x(o.text) })) : [],
    stepsToPick: STEPS_TO_PICK,
    ...(c.turn ? { turn: { text: firstCourse ? x(c.turn) : null, firstCourse: firstCourse ?? null } } : {}),
  };
  if (next.step === "scene") return { ...base, step: "scene", number: next.number, maxScenes: s.maxScenes, scene };
  if (next.step === "fresh") return { ...base, step: "fresh", scene };

  const { course, steps, why } = next.last.answer;
  const hints = ([1, 2, 3, 4] as const).slice(0, s.current.hints).map((n) => hint(s, c, n, x));
  return { ...base, step: "hints", scene, hints, canTry: canTry(s), tried: next.last.kind === "revision", previous: { course, steps, why } };
}

function hint(s: StretchState, c: StretchCase, n: 1 | 2 | 3 | 4, x: (t: Text) => string): StretchHintView {
  if (n === 1) return { n, text: x(HINT_QUESTION) };
  if (n === 4) {
    const course = c.courses.find((o) => o.right)!;
    return {
      n,
      facts: c.asks.filter((a) => a.decisive).map((a) => ({ q: x(a.q), a: x(a.a) })),
      course: { text: x(course.text), why: x(course.why) },
      steps: c.steps.filter((o) => o.move).map((o) => ({ text: x(o.text), why: x(o.why) })),
    };
  }
  // The answer they had when they opened this hint, so an older hint never changes under them.
  const before = s.log.filter((e) => e.caseId === c.id && (e.hints ?? 0) < n).at(-1);
  const move = before?.score.missing[0] ?? "fact";
  return n === 2 ? { n, text: x(HINT_KIND[move]) } : { n, idea: x(HINT_LESSON[move].idea), example: x(HINT_LESSON[move].example) };
}
