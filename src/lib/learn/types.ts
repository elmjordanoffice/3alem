/**
 * Aalim Learn: short lessons from well-known books on negotiation, influence,
 * power, money, habits and leadership, read as a feed of swipeable slides,
 * with a practice question for each.
 *
 * Pure TypeScript with no dependencies: the phone app imports it directly
 * (mobile/metro.config.js watches this folder), and the web app can too.
 *
 * Every lesson is written in our own words. It explains an idea from a book
 * and credits the book and author; it never reproduces the book's text.
 */

/** Every string the reader sees, in both languages. */
export interface Text {
  en: string;
  ar: string;
}

/** What someone wants to get better at. */
export type GoalKey = "negotiate" | "influence" | "lead" | "money" | "habits" | "focus" | "decide" | "communicate" | "career";

/** What someone does, so the feed leads with what helps them most. */
export type RoleKey = "sales" | "manager" | "founder" | "hr" | "engineer" | "freelancer" | "student" | "other";

/** A book's colour in the app (cover, story ring, slide accents). */
export type Tone = "violet" | "blue" | "teal" | "coral" | "plum" | "amber";

/** A book's icon, mapped to an icon set by each app. */
export type IconKey = "handshake" | "magnet" | "users" | "message" | "crown" | "swords" | "shield" | "brain" | "coins" | "trending" | "repeat" | "focus";

/**
 * One slide of a lesson or a book's story. Short on purpose: each fits one
 * phone screen without scrolling (titles up to ~60 characters, bodies up to
 * ~220, list items up to ~90).
 */
export type Slide =
  /** The hook: a bold statement that makes you want to swipe. Always first. */
  | { kind: "cover"; kicker?: Text; title: Text }
  /** One idea, explained plainly. */
  | { kind: "idea"; title: Text; body: Text }
  /** Two to four steps or points, in order. */
  | { kind: "steps"; title: Text; steps: Text[] }
  /** "Instead of … try …": the common move and the better one. */
  | { kind: "contrast"; title: Text; avoid: Text; instead: Text }
  /** A short exchange showing the idea in a real conversation (two to four lines). */
  | { kind: "script"; title: Text; lines: { who: "them" | "you"; text: Text }[] }
  /** A memorable one-line rule, in our own words. */
  | { kind: "rule"; text: Text }
  /** What to do today. Always last in a lesson. */
  | { kind: "apply"; title: Text; body: Text };

export type SlideKind = Slide["kind"];

/** A situation from working life and three ways to respond; exactly one is the lesson's. */
export interface Practice {
  situation: Text;
  question: Text;
  options: { text: Text; correct: boolean; why: Text }[];
}

export interface Lesson {
  /** `${bookId}.${slug}`, stable forever (progress is stored against it). */
  id: string;
  /** Short title for grids, captions and search. */
  title: Text;
  /** What it helps with (one to three). */
  goals: GoalKey[];
  /** Whose work it helps most; empty means everyone. */
  roles: RoleKey[];
  /** Reading time in minutes (1–3). */
  minutes: number;
  /** Four to seven slides: a cover first and an apply slide last. */
  slides: Slide[];
  /** The caption under the post: the one thing to remember (one or two sentences). */
  takeaway: Text;
  /** A practice question that checks the idea in a realistic situation. */
  practice: Practice;
  /**
   * "Use it well": how to use the idea ethically, or how to spot it being
   * used on you. Required for lessons from books about power and persuasion.
   */
  caution?: Text;
}

export interface Book {
  /** Kebab-case, stable forever. */
  id: string;
  title: Text;
  /** As printed on the cover; not translated. */
  author: string;
  /** Year first published (negative for BC); for sorting. */
  year: number;
  /** How to show the date when the year alone won't do (e.g. "c. 5th century BC"). */
  published?: Text;
  /** The main thing it helps with. */
  topic: GoalKey;
  tone: Tone;
  icon: IconKey;
  /** One line under the title. */
  tagline: Text;
  /** The book's argument in two or three sentences. */
  bigIdea: Text;
  /** Four to six slides shown in the stories rail: the book in a minute. */
  story: Slide[];
  /** Five lessons. */
  lessons: Lesson[];
  /** How Aalim reads the book, where its advice needs care (shown on the book page). */
  note?: Text;
}
