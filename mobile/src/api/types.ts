/**
 * The candidate API's shapes. Item and response content are imported (types
 * only, erased at build time) from the web app's schemas, so they can never
 * drift. CandidateView mirrors src/lib/hire/candidate-state.ts, which is
 * server-only and can't be imported into the app's type program.
 */
import type { ItemContent, ItemType } from "../../../src/lib/assessment/item-schema";
import type { ResponseContent } from "../../../src/lib/assessment/response-schema";
import type { ChartMaterial, EmailMaterial, Material, MemoMaterial, TableMaterial } from "../../../src/lib/assessment/materials";

export type { ItemContent, ItemType, ResponseContent, Material, EmailMaterial, MemoMaterial, TableMaterial, ChartMaterial };

export type Stage = "MAIN" | "PROBE" | "TWIST";

export interface PublicWorld {
  companyName: string;
  industry: string;
  premise: string;
  yourRole: string;
  team: string;
  cast: { name: string; role: string }[];
  chapters: { title: string; summary: string }[];
}

export interface Branding {
  orgName: string;
  logoUrl: string | null;
  brandColor: string | null;
}

export type TranscriptTurn = { from: "candidate" | "stakeholder"; text: string };

/** Where a scene sits in the in-story week (src/lib/hire/story.ts). */
export interface StoryClock {
  /** 1-based day of the week; Day 1 is the first working day. */
  day: number;
  /** Minutes after midnight (09:10 to 17:40). */
  minutes: number;
}

/** A colleague's short, neutral note about the previous scene, already in the session's language. */
export interface StoryNote {
  from: { name: string; role: string };
  text: string;
  minutes: number;
}

export type CandidateView =
  | { view: "invalid" }
  | { view: "expired" | "revoked"; branding: Branding }
  | {
      view: "landing";
      branding: Branding;
      roleTitle: string;
      minutes: number;
      candidateName: string | null;
      allowed: { extraTime: boolean; untimed: boolean; largerText: boolean };
      defaultLocale: "en" | "ar";
      /** The CV the company added, as it will be read. Optional: older servers don't send it. */
      invitedCv?: { text: string; /** Read from a scan or a photo: the person can fix what was misread (D-094). */ scanned?: boolean };
    }
  | {
      view: "briefing";
      branding: Branding;
      world: PublicWorld;
      minutes: number;
      roleTitle: string;
      /** How many scenes at the end ask about things the CV says. Optional: older servers don't send it. */
      cvQuestions?: number;
    }
  | { view: "preparing"; branding: Branding }
  | { view: "transition"; branding: Branding; world: PublicWorld; chapterIndex: number; recap: string[] }
  | {
      view: "item";
      branding: Branding;
      world: PublicWorld;
      chapterIndex: number;
      minutesLeft: number;
      untimed: boolean;
      item: {
        id: string;
        type: ItemType;
        content: ItemContent;
        stage: Stage;
        timed: boolean;
        presentedAt: string;
        roleplay?: { transcript: TranscriptTurn[] };
        /** Questions about the candidate's own work (their CV, how they like to work): shown outside the story. */
        aboutYou?: boolean;
        /** A case set in another company: its name and people, so nobody mistakes it for the week's company. */
        guest?: { company: string; cast: { name: string; role: string }[] };
      };
      /** The scene's moment, and a note about the last scene when this one has just opened. Optional: older servers don't send it. */
      story?: { clock: StoryClock; note: StoryNote | null };
    }
  /** The last part of a longer session (src/lib/stretch): scenes that get harder, then hints. */
  | { view: "stretch"; branding: Branding; stretch: StretchView }
  | { view: "paused"; branding: Branding; world: PublicWorld; chapterIndex: number; minutesLeft: number }
  | { view: "complete"; branding: Branding; roleTitle: string; recap?: Recap };

/** What the candidate got through and the habits their words showed (src/lib/hire/recap.ts). Optional: older servers don't send it. */
export type RecapHabit = "reasons" | "ownership" | "checking" | "tradeoffs" | "perspective" | "specifics" | "contingency" | "options" | "calibration" | "learning" | "people";
export interface Recap {
  scenes: number;
  followUps: number;
  words: number;
  minutes: number;
  habits: RecapHabit[];
}

/** One scene of the ladder, as src/lib/stretch/view.ts sends it. Nothing in it gives an answer away. */
export interface StretchScene {
  caseId: string;
  title: string;
  place: string;
  scene: string[];
  asks: { id: string; q: string; a: string | null }[];
  asksLeft: number;
  courses: { id: string; text: string }[];
  /** The decision, once made. The steps are empty until then. */
  course: string | null;
  steps: { id: string; text: string }[];
  stepsToPick: number;
  turn?: { text: string | null; firstCourse: string | null };
}

export type StretchHint =
  | { n: 1 | 2; text: string }
  | { n: 3; idea: string; example: string }
  | { n: 4; facts: { q: string; a: string }[]; course: { text: string; why: string }; steps: { text: string; why: string }[] };

export type StretchView = { name: string; at: number } & (
  | { step: "intro"; maxScenes: number }
  | { step: "scene"; number: number; maxScenes: number; scene: StretchScene }
  | { step: "hints"; scene: StretchScene; hints: StretchHint[]; canTry: boolean; tried: boolean; previous: { course: string; steps: string[]; why: string } }
  | { step: "fresh"; scene: StretchScene }
  | { step: "done" }
);

/** One move on the ladder. */
export type StretchMove =
  | { do: "begin" }
  | { do: "ask"; caseId: string; id: string }
  | { do: "course"; caseId: string; id: string }
  | { do: "answer"; caseId: string; at: number; steps: string[]; why: string }
  | { do: "hint"; caseId: string; n: 1 | 2 | 3 | 4 }
  | { do: "on"; caseId: string };

export type View<K extends CandidateView["view"]> = Extract<CandidateView, { view: K }>;
export type ItemView = View<"item">;

export interface StartInput {
  locale: "en" | "ar";
  extraTime: 1 | 1.25 | 1.5;
  untimed: boolean;
  largerText: boolean;
  consent: true;
  humanReview: boolean;
  cvText?: string;
  useInvitedCv?: boolean;
  /** `cvText` was read from a scan or a photo (D-094). */
  cvScanned?: boolean;
  /** `cvText` is the company's scan with reading mistakes fixed. */
  cvFixesInvited?: boolean;
}

export interface IntegrityEvent {
  type: "paste" | "tab_hidden" | "focus_lost";
  at: number;
  chars?: number;
}

export interface SubmitPayload {
  itemId: string;
  stage: Stage;
  clientId: string;
  content: ResponseContent;
  durationMs: number;
  events: IntegrityEvent[];
}

export type FairnessAnswers = Partial<Record<"gender" | "ageBand" | "disability" | "firstLanguage", string>>;
