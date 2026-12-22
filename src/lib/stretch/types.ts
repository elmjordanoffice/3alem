import type { Text } from "@/lib/learn/types";

/**
 * The stretch ladder (D-088): "how far can you push them?" in one sitting.
 *
 * One skill, short work scenes that get harder step by step. When two scenes
 * at the same step go wrong, the person gets written hints in a fixed order,
 * then a fresh scene of the same difficulty somewhere else, which shows
 * whether the help carried over. Pure data and rules: no database, no model,
 * so the result is the same in English and Arabic, with or without an AI key.
 */

/** Which skill the ladder climbs. */
export type LadderKey = "decisions" | "people" | "partners";
export const LADDERS: LadderKey[] = ["decisions", "people", "partners"];

/** Assessments this long keep the last part for the ladder. Shorter ones need every minute for the role's skills. */
export const STRETCH_FROM_MINUTES = 45;

/** Difficulty steps, on the same five-level scale as every other skill. Level 1 is too easy to be worth asking. */
export type Rung = 2 | 3 | 4 | 5;
export const RUNGS: Rung[] = [2, 3, 4, 5];

/** What makes a scene hard. Each step up adds one or two, so the step that breaks says why. */
export type Lever = "hidden" | "goals" | "knockon" | "authority" | "change" | "stakes";
export const RUNG_LEVERS: Record<Rung, Lever[]> = {
  2: ["hidden"],
  3: ["hidden", "goals"],
  4: ["hidden", "goals", "knockon", "authority"],
  5: ["hidden", "goals", "knockon", "authority", "change", "stakes"],
};

/** The kinds of thing a strong plan has. Every good step is one of these, and so is every hint. */
export type Move = "fact" | "course" | "knock" | "owner" | "fallback" | "voice";
export const STEP_MOVES = ["knock", "owner", "fallback", "voice"] as const satisfies readonly Move[];
export type StepMove = (typeof STEP_MOVES)[number];

export interface StretchAsk {
  id: string;
  /** A question the person can put to someone before deciding. */
  q: Text;
  /** What they learn. Shown only once asked. */
  a: Text;
  /** The answer changes what the best course is. One per scene; a level 5 scene may have two, and both are needed. */
  decisive?: true;
}

export interface StretchCourse {
  id: string;
  text: Text;
  right?: true;
  /** Why it holds up, or what it costs. Shown after the ladder in My growth, and in hint 4. */
  why: Text;
}

export interface StretchStep {
  id: string;
  text: Text;
  /** A step that belongs in the plan, and what kind of move it is. */
  move?: StepMove;
  /** Why it belongs, or why it doesn't here. */
  why: Text;
}

export interface StretchCase {
  /** ladder letter + rung + form: d3a, d3b, d3t (t = the fresh scene after hints). */
  id: string;
  ladder: LadderKey;
  rung: Rung;
  form: "a" | "b" | "t";
  title: Text;
  /** Where it happens, in two or three words: "A food supplier". Forms a, b and t of a step use different places. */
  place: Text;
  /** 60 to 120 English words, in short paragraphs. */
  scene: Text[];
  /** Exactly five questions; the person may ask two. */
  asks: StretchAsk[];
  /** Level 5 only: what changes after they have chosen a course, before they plan. */
  turn?: Text;
  /** Exactly four courses. One is right, or two at most where both truly hold up. After a turn, "right" means right given the turn. */
  courses: StretchCourse[];
  /** Exactly seven steps, three of them good, of at least two different kinds. The person picks three. */
  steps: StretchStep[];
}

/** One answer to a scene. */
export interface StretchAnswer {
  asked: string[];
  course: string;
  /** The course before the turn (level 5). */
  firstCourse?: string;
  steps: string[];
  /** In their own words: why this, and what would change their mind. */
  why: string;
}

export interface StretchScore {
  /** 0 to 5: one for the decisive question, one for the course, one for each good step. */
  points: number;
  passed: boolean;
  /** What was missing, most basic first. */
  missing: Move[];
}

export interface StretchEntry {
  caseId: string;
  kind: "ladder" | "revision" | "transfer";
  /** How many hints had been read by then: on a revision, or on a fresh scene reached through the model answer. */
  hints?: 1 | 2 | 3 | 4;
  answer: StretchAnswer;
  score: StretchScore;
}

export interface StretchState {
  ladder: LadderKey;
  start: Rung;
  /** Scenes allowed on the ladder itself, before hints. */
  maxScenes: number;
  log: StretchEntry[];
  /** The scene in progress: what has been asked, the course before a turn, the course once locked, hints read so far, and whether the person has moved on from the opening page (or from the model answer). */
  current: { asked: string[]; firstCourse?: string; course?: string; hints: 0 | 1 | 2 | 3 | 4; begun: boolean };
}

/** Whether the help carried over to a fresh scene. `not_tested`: nothing broke, so there was nothing to help with. */
export type StretchGain = "clear" | "partial" | "not_yet" | "not_tested";

export interface StretchResult {
  ladder: LadderKey;
  /** Highest step passed on their own; null when no step was passed. */
  handled: Rung | null;
  /** Scenes passed and seen at that step. */
  handledPassed: number;
  handledSeen: number;
  /** The step that broke; null when the hardest step was passed. */
  broke: Rung | null;
  /** Highest step passed with hints, when that is above `handled`. */
  withHelp: Rung | null;
  hintsUsed: number;
  gain: StretchGain;
  /** What was missing when it broke, most frequent first. */
  missing: Move[];
  /** What the breaking step added. */
  levers: Lever[];
  /** Still missing on the fresh scene. */
  stillMissing: Move[];
  scenes: number;
}
