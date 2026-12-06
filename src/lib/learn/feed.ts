import type { Book, GoalKey, Lesson, RoleKey } from "./types";
import { LESSONS, bookOf } from "./index";

/**
 * The Learn feed: what to show today, practice that comes back when it's
 * about to be forgotten, and a streak that forgives a busy day.
 *
 * Healthy by design, like Grow (D-059): the feed is a daily set sized by the
 * person, it ends with "You're all caught up", and going further is a choice.
 * There are no like counts, no followers and nothing that punishes a day off.
 *
 * Everything here is pure: state in, state out. The app keeps the state on
 * the device.
 */

/** Days are local calendar days, written YYYY-MM-DD. */
export type Day = string;

export interface LearnProfile {
  role: RoleKey | null;
  /** What the Library leads with (book topics). */
  goals: GoalKey[];
  /** Skill areas (framework domain keys) the person chose to focus on, in their order. */
  focus?: string[];
  /**
   * Sub-skills an Aalim assessment said to work on next (see ./plan.ts), at
   * most three: the path teaches and practises them before anything else.
   */
  plan?: string[];
  /** Lessons in the daily set (3, 5 or 8). */
  daily: number;
}

/** Spaced practice for one lesson (a Leitner box). */
export interface Review {
  /** 0 = got it wrong last time; each right answer moves it up a box. */
  box: number;
  /** When it comes back. */
  due: Day;
  right: number;
  wrong: number;
}

export interface LearnProgress {
  /** Lesson id → the day it was first read to the end. */
  seen: Record<string, Day>;
  liked: string[];
  saved: string[];
  /** Lesson id → its practice schedule. */
  reviews: Record<string, Review>;
  /** Book id → the day its story was last watched. */
  stories: Record<string, Day>;
  /** Days with any learning (a lesson read or a question answered), ascending. */
  days: Day[];
  /** Lesson id → the day "I'll try it" was last tapped on its apply slide. */
  tries?: Record<string, Day>;
  /** Lesson id → how trying it went, answered on a later day. */
  reflections?: Record<string, Reflection>;
}

/** How trying an idea at work went: it helped, it partly helped, or there wasn't a chance yet. */
export type Reflection = "helped" | "partly" | "not-yet";
export const REFLECTIONS: readonly Reflection[] = ["helped", "partly", "not-yet"];

export const DEFAULT_PROFILE: LearnProfile = { role: null, goals: [], focus: [], daily: 5 };
export const DAILY_OPTIONS = [3, 5, 8] as const;

export const emptyProgress = (): LearnProgress => ({ seen: {}, liked: [], saved: [], reviews: {}, stories: {}, days: [] });

/** Days until a practice question comes back, by box: tomorrow after a miss, then 3, 7, 16 and 35 days. */
export const INTERVALS = [1, 3, 7, 16, 35] as const;

export function dayKey(d: Date = new Date()): Day {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDays(day: Day, n: number): Day {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return dayKey(new Date(y, m - 1, d + n));
}

const withDay = (days: Day[], today: Day) => (days.includes(today) ? days : [...days, today].sort());

/** A lesson read to the end. Keeps the first day it was read. */
export function markSeen(p: LearnProgress, lessonId: string, today: Day): LearnProgress {
  if (p.seen[lessonId]) return p.days.includes(today) ? p : { ...p, days: withDay(p.days, today) };
  return { ...p, seen: { ...p.seen, [lessonId]: today }, days: withDay(p.days, today) };
}

/** A practice answer: right moves the question up a box (it comes back later), wrong brings it back tomorrow. */
export function recordAnswer(p: LearnProgress, lessonId: string, correct: boolean, today: Day): LearnProgress {
  const prev = p.reviews[lessonId];
  const box = correct ? Math.min((prev ? prev.box : 0) + 1, INTERVALS.length - 1) : 0;
  const review: Review = { box, due: addDays(today, INTERVALS[box]!), right: (prev?.right ?? 0) + (correct ? 1 : 0), wrong: (prev?.wrong ?? 0) + (correct ? 0 : 1) };
  return { ...p, reviews: { ...p.reviews, [lessonId]: review }, days: withDay(p.days, today) };
}

export function markStory(p: LearnProgress, bookId: string, today: Day): LearnProgress {
  return { ...p, stories: { ...p.stories, [bookId]: today } };
}

/** Add or remove an id (likes and saves). */
export function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

/** How well a lesson fits the person: their goals first, then their role. */
export function relevance(lesson: Lesson, profile: LearnProfile): number {
  const goals = lesson.goals.filter((g) => profile.goals.includes(g)).length;
  const role = profile.role && lesson.roles.includes(profile.role) ? 2 : lesson.roles.length === 0 ? 1 : 0;
  return Math.min(goals, 2) * 3 + role;
}

/** A small deterministic hash, so each day's order varies but is stable all day. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Order lessons: most relevant first, varied by day, and never two from the
 * same book in a row when another book is available.
 */
export function rank(lessons: Lesson[], profile: LearnProfile, today: Day, book: (l: Lesson) => string = (l) => l.id.split(".")[0]!): Lesson[] {
  // Within a book, keep the book's order (lessons build on each other); across books, mix by day.
  const order = new Map(lessons.map((l, i) => [l.id, i]));
  const scored = [...lessons].sort((a, b) => relevance(b, profile) - relevance(a, profile) || hash(today + book(a)) - hash(today + book(b)) || order.get(a.id)! - order.get(b.id)!);
  const out: Lesson[] = [];
  const pool = [...scored];
  const left = new Map<string, number>();
  for (const l of pool) left.set(book(l), (left.get(book(l)) ?? 0) + 1);
  while (pool.length) {
    const last = out.length ? book(out[out.length - 1]!) : null;
    const open = pool.filter((l) => book(l) !== last);
    let pick = pool[0]!;
    if (open.length) {
      // The most relevant lesson from another book; among equals, the book with most lessons left,
      // so no book is left to bunch up at the end.
      const top = relevance(open[0]!, profile);
      pick = open.filter((l) => relevance(l, profile) === top).reduce((a, b) => (left.get(book(b))! > left.get(book(a))! ? b : a));
    }
    pool.splice(pool.indexOf(pick), 1);
    left.set(book(pick), left.get(book(pick))! - 1);
    out.push(pick);
  }
  return out;
}

export type FeedItem =
  | { kind: "lesson"; key: string; lesson: Lesson; book: Book | undefined }
  /** A practice question: a lesson from today's set, or a review that's due. */
  | { kind: "practice"; key: string; lesson: Lesson; book: Book | undefined; review: boolean }
  /** The end of a set. `more` says whether there are lessons left to keep going. */
  | { kind: "caught-up"; key: string; page: number; done: number; total: number; more: boolean };

/**
 * The feed for `today`. Page 0 is the daily set; each later page is the next
 * set, offered only when the person chooses to keep going.
 *
 * Lessons read today stay in place all day (the pool is "not read before
 * today"), so the feed doesn't reshuffle as you scroll. After every second
 * lesson comes a practice question: a review that's due if there is one,
 * otherwise the lesson just read.
 */
export function buildFeed(profile: LearnProfile, progress: LearnProgress, today: Day, opts: { pages?: number; lessons?: Lesson[] } = {}): FeedItem[] {
  const lessons = opts.lessons ?? LESSONS;
  const pages = Math.max(1, opts.pages ?? 1);
  const size = Math.max(1, profile.daily);
  const pool = rank(lessons.filter((l) => !progress.seen[l.id] || progress.seen[l.id] === today), profile, today);
  const due = dueReviews(progress, today, lessons);
  const items: FeedItem[] = [];
  for (let page = 0; page < pages; page++) {
    const set = pool.slice(page * size, (page + 1) * size);
    if (!set.length) break;
    set.forEach((lesson, i) => {
      items.push({ kind: "lesson", key: `l:${lesson.id}`, lesson, book: bookOf(lesson) });
      if (i % 2 === 1) {
        const review = due.shift();
        const q = review ?? lesson;
        items.push({ kind: "practice", key: `p:${q.id}:${page}:${i}`, lesson: q, book: bookOf(q), review: Boolean(review) });
      }
    });
    items.push({ kind: "caught-up", key: `done:${page}`, page, done: set.filter((l) => progress.seen[l.id] === today).length, total: set.length, more: pool.length > (page + 1) * size });
  }
  if (!items.length) {
    // Everything has been read: practice what's due, then say so.
    for (const q of due) items.push({ kind: "practice", key: `p:${q.id}`, lesson: q, book: bookOf(q), review: true });
    items.push({ kind: "caught-up", key: "done:all", page: 0, done: 0, total: 0, more: false });
  }
  return items;
}

/** Lessons whose practice is due today or earlier, most overdue first. */
export function dueReviews(progress: LearnProgress, today: Day, lessons: Lesson[] = LESSONS): Lesson[] {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  return Object.entries(progress.reviews)
    .filter(([, r]) => r.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].box - b[1].box))
    .map(([id]) => byId.get(id))
    .filter((l): l is Lesson => Boolean(l));
}

export interface Streak {
  /** Days in a row with learning, counting forgiven rest days as part of the run. */
  days: number;
  learnedToday: boolean;
  /** A rest day was used in the last seven days. */
  restUsed: boolean;
}

/**
 * A kind streak: one missed day in any seven is forgiven as a rest day, and
 * today never breaks it (it isn't over yet).
 */
export function streak(days: Day[], today: Day): Streak {
  const set = new Set(days);
  const learnedToday = set.has(today);
  let cursor = learnedToday ? today : addDays(today, -1);
  let count = 0;
  let lastRest: Day | null = null;
  let restUsed = false;
  for (let guard = 0; guard < 3660; guard++) {
    if (set.has(cursor)) {
      count++;
    } else {
      // Forgive one gap per seven days, and only if the run continues before it.
      const restAllowed = !lastRest || daysBetween(cursor, lastRest) >= 7;
      if (!restAllowed || !set.has(addDays(cursor, -1))) break;
      lastRest = cursor;
      if (daysBetween(cursor, today) < 7) restUsed = true;
      count++;
    }
    cursor = addDays(cursor, -1);
  }
  return { days: count, learnedToday, restUsed };
}

function daysBetween(a: Day, b: Day): number {
  const t = (d: Day) => {
    const [y, m, dd] = d.split("-").map(Number) as [number, number, number];
    return Date.UTC(y, m - 1, dd);
  };
  return Math.round(Math.abs(t(b) - t(a)) / 86_400_000);
}

export interface LearnStats {
  lessons: number;
  books: number;
  practiced: number;
  /** Share of practice answers that were right, 0–1 (null before any). */
  accuracy: number | null;
}

export function stats(progress: LearnProgress): LearnStats {
  const seen = Object.keys(progress.seen);
  const reviews = Object.values(progress.reviews);
  const right = reviews.reduce((a, r) => a + r.right, 0);
  const total = reviews.reduce((a, r) => a + r.right + r.wrong, 0);
  return { lessons: seen.length, books: new Set(seen.map((id) => id.split(".")[0])).size, practiced: reviews.length, accuracy: total ? right / total : null };
}

/** How many days a "Did you try it?" check-in stays open after "I'll try it". */
export const CHECK_IN_DAYS = 7;

/** "I'll try it" on a lesson's apply slide: remembered so a later day can ask how it went (a new try asks again). */
export function markTried(p: LearnProgress, lessonId: string, today: Day): LearnProgress {
  const reflections = { ...(p.reflections ?? {}) };
  delete reflections[lessonId];
  return { ...p, tries: { ...(p.tries ?? {}), [lessonId]: today }, reflections };
}

/** How trying it went. */
export function reflect(p: LearnProgress, lessonId: string, how: Reflection): LearnProgress {
  if (!p.tries?.[lessonId] || !REFLECTIONS.includes(how)) return p;
  return { ...p, reflections: { ...(p.reflections ?? {}), [lessonId]: how } };
}

/**
 * The idea to ask about today, if any: the most recent "I'll try it" from an
 * earlier day in the last week that hasn't been answered. One at a time, and
 * never on the day it was tapped (there hasn't been a chance to try it yet).
 * Nothing is sent and nothing nags: it waits on Home until answered or a week passes.
 */
export function pendingCheckIn(p: LearnProgress, today: Day): { lessonId: string; day: Day } | null {
  let best: { lessonId: string; day: Day } | null = null;
  for (const [lessonId, day] of Object.entries(p.tries ?? {})) {
    if (day >= today || p.reflections?.[lessonId] || daysBetween(day, today) > CHECK_IN_DAYS) continue;
    if (!best || day > best.day || (day === best.day && lessonId < best.lessonId)) best = { lessonId, day };
  }
  return best;
}
