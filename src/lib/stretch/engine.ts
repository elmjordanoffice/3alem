import { STRETCH_CASES, caseById, caseFor } from "./cases";
import {
  RUNG_LEVERS,
  type LadderKey,
  type Lever,
  type Move,
  type Rung,
  type StretchAnswer,
  type StretchCase,
  type StretchEntry,
  type StretchResult,
  type StretchScore,
  type StretchState,
} from "./types";

/**
 * The ladder's rules (D-088). Everything is worked out from the log of
 * answers, so a refresh, a second device or a replay always agree.
 *
 *   pass a scene          one step up
 *   miss a scene          another scene at the same step
 *   miss both             that step broke it: hints, then a fresh scene
 *   pass at the top       a second scene at the top, then the end
 */

/** Questions a person may ask in one scene. Each hint allows one more. */
export const ASKS_ALLOWED = 2;
export const STEPS_TO_PICK = 3;
/** Out of five, and the course must be one of them: a good plan for the wrong decision doesn't pass. */
export const PASS_POINTS = 4;
/** Scenes on the ladder itself. The hints and the fresh scene come on top. */
export const MAX_SCENES = 5;
/** Minutes to plan for: up to five short scenes, the hints and the fresh scene. */
export const STRETCH_MINUTES = 13;
/** Hints that still count as help. The fourth is the model answer. */
export const HELP_HINTS = 3;

/** The first step: one below the person's estimated level, so the opening scene feels manageable. */
export function startRung(estimate: number): Rung {
  return Math.min(4, Math.max(2, Math.round(estimate) - 1)) as Rung;
}

export function newStretch(ladder: LadderKey, estimate = 3, maxScenes = MAX_SCENES): StretchState {
  return { ladder, start: startRung(estimate), maxScenes, log: [], current: fresh() };
}

const fresh = (): StretchState["current"] => ({ asked: [], hints: 0, begun: false });

export const asksAllowed = (hints: number) => ASKS_ALLOWED + Math.min(hints, HELP_HINTS);

export function scoreAnswer(c: StretchCase, a: StretchAnswer): StretchScore {
  const asked = new Set(a.asked);
  const picked = new Set(a.steps);
  const missing: Move[] = [];
  let points = 0;
  if (c.asks.filter((x) => x.decisive).every((x) => asked.has(x.id))) points += 1;
  else missing.push("fact");
  if (c.courses.find((x) => x.id === a.course)?.right) points += 1;
  else missing.push("course");
  for (const s of c.steps) {
    if (!s.move) continue;
    if (picked.has(s.id)) points += 1;
    else if (!missing.includes(s.move)) missing.push(s.move);
  }
  return { points, passed: points >= PASS_POINTS && !missing.includes("course"), missing };
}

/** Why an answer can't be accepted, or null when it can. */
export function answerProblem(c: StretchCase, a: StretchAnswer, hints: number): string | null {
  if (!c.courses.some((x) => x.id === a.course)) return "course";
  if (new Set(a.steps).size !== STEPS_TO_PICK || a.steps.some((id) => !c.steps.some((s) => s.id === id))) return "steps";
  if (new Set(a.asked).size > asksAllowed(hints) || a.asked.some((id) => !c.asks.some((q) => q.id === id))) return "asks";
  if (a.why.trim().length < 10) return "why";
  return null;
}

type Walk = { rung: Rung; form: "a" | "b"; broke: Rung | null; done: boolean };

/** Where the ladder stands after the scenes answered so far. */
function walk(s: StretchState): Walk {
  const scenes = s.log.filter((e) => e.kind === "ladder");
  let rung = s.start;
  let form: "a" | "b" = "a";
  for (const e of scenes) {
    if (rung === 5) {
      if (form === "b") {
        // Two misses at the top break it; one pass out of two is handled.
        const missedBoth = !e.score.passed && !scenes.find((x) => caseById(x.caseId)!.rung === 5)!.score.passed;
        return { rung, form, broke: missedBoth ? 5 : null, done: true };
      }
      form = "b";
    } else if (e.score.passed) {
      rung = (rung + 1) as Rung;
      form = "a";
    } else if (form === "a") form = "b";
    else return { rung, form, broke: rung, done: true };
  }
  return { rung, form, broke: null, done: scenes.length >= s.maxScenes };
}

export type StretchNext =
  | { step: "scene"; caseId: string; number: number }
  /** The missed scene again, with the hints read so far (0: about to read the first). */
  | { step: "hints"; caseId: string; hints: number; last: StretchEntry }
  | { step: "fresh"; caseId: string }
  | { step: "done" };

export function nextStep(s: StretchState): StretchNext {
  const w = walk(s);
  const scenes = s.log.filter((e) => e.kind === "ladder").length;
  if (!w.done) return { step: "scene", caseId: caseFor(s.ladder, w.rung, w.form).id, number: scenes + 1 };
  if (w.broke === null) return { step: "done" };
  if (s.log.some((e) => e.kind === "transfer")) return { step: "done" };
  const revisions = s.log.filter((e) => e.kind === "revision");
  const solved = revisions.some((e) => e.score.passed);
  // Hint 4 is the model answer: read it, then move on.
  if (solved || (s.current.hints === 4 && s.current.begun)) return { step: "fresh", caseId: caseFor(s.ladder, w.broke, "t").id };
  return { step: "hints", caseId: caseFor(s.ladder, w.broke, "b").id, hints: s.current.hints, last: revisions.at(-1) ?? s.log.filter((e) => e.kind === "ladder").at(-1)! };
}

/** Add an answer to the log. */
export function answered(s: StretchState, a: StretchAnswer): StretchState {
  const next = nextStep(s);
  if (next.step === "done") return s;
  const c = caseById(next.caseId)!;
  const kind = next.step === "scene" ? "ladder" : next.step === "hints" ? "revision" : "transfer";
  const score = scoreAnswer(c, a);
  const read = Math.max(s.current.hints, kind === "revision" ? 1 : 0) as 0 | 1 | 2 | 3 | 4;
  const entry: StretchEntry = { caseId: c.id, kind, answer: a, score, ...(read ? { hints: read } : {}) };
  const keep = kind === "revision" && !score.passed;
  // Another try starts from the decision again, with everything already learned.
  return { ...s, log: [...s.log, entry], current: keep ? { ...s.current, course: undefined } : fresh() };
}

/** Open the next hint. After the model answer, `goOn` leads to the fresh scene. */
export function readHint(s: StretchState): StretchState {
  const next = nextStep(s);
  if (next.step !== "hints" || s.current.hints >= 4) return s;
  // What they already asked about this scene still counts.
  const { asked, firstCourse } = s.current.hints ? s.current : next.last.answer;
  return { ...s, current: { ...s.current, asked, ...(firstCourse ? { firstCourse } : {}), hints: (s.current.hints + 1) as 1 } };
}

/** On from the opening page, or from the model answer to a fresh scene, where nothing has been asked yet. */
export const goOn = (s: StretchState): StretchState => ({ ...s, current: { asked: [], hints: s.current.hints, begun: true } });

/** Questions open in the scene on screen. Hints add some to the scene they are about, never to the fresh one. */
export const asksOpen = (s: StretchState) => asksAllowed(nextStep(s).step === "hints" ? s.current.hints : 0);

/**
 * Everything a person can do on the ladder. The course is chosen and locked
 * before the steps appear, because the steps would give it away; the questions
 * close at the same moment. A level 5 scene asks for a first course, turns, and
 * asks again. `caseId` and `at` make a repeated or
 * late request harmless.
 */
export type StretchAction =
  | { do: "begin" }
  | { do: "ask"; caseId: string; id: string }
  | { do: "course"; caseId: string; id: string }
  | { do: "hint"; caseId: string; n: number }
  | { do: "on"; caseId: string }
  | { do: "answer"; caseId: string; at: number; steps: string[]; why: string };

/** After a new hint one more try is open; after a try that still misses, the next hint is. */
export function canTry(s: StretchState): boolean {
  const next = nextStep(s);
  if (next.step === "scene" || next.step === "fresh") return true;
  if (next.step !== "hints") return false;
  return s.current.hints > 0 && s.current.hints < 4 && !(next.last.kind === "revision" && next.last.hints === s.current.hints);
}

/** Apply one action. Returns the same state when the action no longer fits (a double tap, a second tab). */
export function act(s: StretchState, a: StretchAction): { state: StretchState; error?: string } {
  if (a.do === "begin") return { state: s.log.length || s.current.begun ? s : goOn(s) };
  const next = nextStep(s);
  if (next.step === "done" || next.caseId !== a.caseId) return { state: s };
  const c = caseById(a.caseId)!;
  switch (a.do) {
    case "ask": {
      if (s.current.course || s.current.asked.includes(a.id) || !c.asks.some((q) => q.id === a.id)) return { state: s };
      if (s.current.asked.length >= asksOpen(s)) return { state: s, error: "asks" };
      return { state: { ...s, current: { ...s.current, asked: [...s.current.asked, a.id] } } };
    }
    case "course":
      if (s.current.course || !canTry(s) || !c.courses.some((x) => x.id === a.id)) return { state: s };
      return { state: { ...s, current: { ...s.current, ...(c.turn && !s.current.firstCourse ? { firstCourse: a.id } : { course: a.id }) } } };
    case "hint":
      return { state: next.step === "hints" && a.n === s.current.hints + 1 && !canTry(s) ? readHint(s) : s };
    case "on":
      return { state: next.step === "hints" && s.current.hints === 4 ? goOn(s) : s };
    case "answer": {
      if (a.at !== s.log.length || !canTry(s)) return { state: s };
      if (!s.current.course) return { state: s, error: "course" };
      const answer: StretchAnswer = { asked: s.current.asked, course: s.current.course, steps: [...new Set(a.steps)], why: a.why.trim(), ...(s.current.firstCourse ? { firstCourse: s.current.firstCourse } : {}) };
      const error = answerProblem(c, answer, next.step === "hints" ? s.current.hints : 0);
      return error ? { state: s, error } : { state: answered(s, answer) };
    }
  }
}

const byCount = <T extends string>(xs: T[]): T[] => {
  const n = new Map<T, number>();
  for (const x of xs) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
};

export function resultOf(s: StretchState): StretchResult {
  const scenes = s.log.filter((e) => e.kind === "ladder");
  const at = (r: Rung) => scenes.filter((e) => caseById(e.caseId)!.rung === r);
  const { broke } = walk(s);
  const passedAt = ([5, 4, 3, 2] as Rung[]).find((r) => at(r).some((e) => e.score.passed)) ?? null;
  const revisions = s.log.filter((e) => e.kind === "revision");
  const solved = revisions.find((e) => e.score.passed && (e.hints ?? 4) <= HELP_HINTS);
  const transfer = s.log.find((e) => e.kind === "transfer");
  const read = Math.max(0, ...s.log.map((e) => e.hints ?? 0));
  const levers: Lever[] = broke ? RUNG_LEVERS[broke].filter((l) => broke === 2 || !RUNG_LEVERS[(broke - 1) as Rung].includes(l)) : [];
  return {
    ladder: s.ladder,
    handled: passedAt,
    handledPassed: passedAt ? at(passedAt).filter((e) => e.score.passed).length : 0,
    handledSeen: passedAt ? at(passedAt).length : 0,
    broke,
    withHelp: broke && solved ? broke : null,
    hintsUsed: solved?.hints ?? read,
    gain: !broke || !transfer ? "not_tested" : solved && transfer.score.passed ? "clear" : solved || transfer.score.passed ? "partial" : "not_yet",
    missing: broke ? byCount(at(broke).flatMap((e) => e.score.missing)) : [],
    levers,
    stillMissing: transfer && !transfer.score.passed ? transfer.score.missing : [],
    scenes: scenes.length + (transfer ? 1 : 0),
  };
}

export { STRETCH_CASES };
