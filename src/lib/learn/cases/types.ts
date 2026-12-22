import type { Text } from "../types";

/**
 * A deep case: a realistic scene with five believable responses. The person
 * rates how good each one is, instead of hunting for the one right answer,
 * then sees where their judgement and Aalim's part ways, and why.
 *
 * Every case is built around one idea that corrects a belief most people
 * hold, and names where the idea comes from. Cases are written for learning
 * and never come from the hiring scenario bank (D-071).
 */

/** 1 makes it worse, 2 weak, 3 helps, 4 strong. */
export type Rating = 1 | 2 | 3 | 4;

/** The pull behind a tempting response, used to show someone their own pattern across cases. */
export type Lean = "takeover" | "smooth" | "rush" | "stall" | "push";
export const LEANS: Lean[] = ["takeover", "smooth", "rush", "stall", "push"];

export interface CaseResponse {
  text: Text;
  /** Aalim's rating, reasoned from the source below. */
  rating: Rating;
  why: Text;
  lean?: Lean;
}

export interface CaseSource {
  /** Authors, title, where and when. Not translated. */
  cite: string;
  /** "research" for a study; "practice" for a respected working method that isn't an experiment. */
  kind: "research" | "practice";
  /** What was found, and any limit worth knowing. */
  finding: Text;
}

export interface DeepCase {
  /** `case:<slug>`, stable forever: answers are stored against it. */
  id: string;
  /** The framework sub-skill it practises. */
  skill: string;
  level: 3 | 4;
  title: Text;
  /** Short paragraphs. */
  scene: Text[];
  /** Numbers the person needs, as a small table: a header row, then rows. */
  facts?: { head: Text[]; rows: Text[][] };
  ask: Text;
  responses: CaseResponse[];
  /** What most people believe, and what holds up better. */
  belief: { common: Text; better: Text };
  source: CaseSource;
  /** How to do it, in the words you'd use. */
  steps: Text[];
  /** One small experiment for this week at work. */
  experiment: Text;
}

export const t = (en: string, ar: string): Text => ({ en, ar });
/** A response: rating, the pull behind it (or null), the words, the reason. */
export const r = (rating: Rating, lean: Lean | null, text: Text, why: Text): CaseResponse => ({ rating, text, why, ...(lean ? { lean } : {}) });
