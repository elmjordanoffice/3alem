import type { Lesson, Practice } from "../types";

/**
 * A skill track: how the phone app teaches one sub-skill of Aalim's
 * competency framework (src/lib/framework/data.ts), the same framework the
 * desktop assessment scores against.
 *
 * Learn the idea in a lesson, then climb three practice levels, each a
 * harder situation, named after the framework's levels:
 *   - the lesson's own practice question → Developing (2): spot the idea in a plain situation;
 *   - `proficient` → Proficient (3): apply it in a realistic situation with a tempting wrong answer;
 *   - `advanced` → Advanced (4): a messier situation with competing pressures, where the best
 *     answer balances them.
 * Expert (5) isn't claimed from practice: only a real assessment can show it.
 *
 * Practice questions are written for learning and are never taken from the
 * assessment's scenario bank (src/lib/itembank), so nobody can rehearse the
 * hiring assessment here.
 */
export interface SkillTrack {
  /** The framework sub-skill key, e.g. "communication.listening". Also the lesson's id. */
  skill: string;
  /** The teaching lesson. Its `practice` is the Developing (level 2) check. */
  lesson: Lesson;
  /** Level 3: apply the idea in a realistic situation. */
  proficient: Practice;
  /** Level 4: balance competing pressures in a harder situation. */
  advanced: Practice;
}

/** Practice levels a track can reach. */
export type PracticeLevel = 2 | 3 | 4;
