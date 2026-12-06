import type { DomainDef } from "../framework/types";
import type { Book, GoalKey, Lesson, Practice } from "./types";
import { LESSONS, bookOf } from "./index";
import type { Day, LearnProfile, LearnProgress } from "./feed";
import { BOOK_SKILLS } from "./book-skills";
import { ALL_TRACKS, ROLE_FOCUS, SKILL_AREAS, areaOf, practiceId, type PracticeLevel, type SkillTrack } from "./skills";

/**
 * The phone app's path: it teaches Aalim's skills (the competency framework
 * the desktop assessment measures), a few lessons a day, in the skill areas
 * that matter most to the person.
 *
 * - Areas: the ones the person chose (their focus), then the rest in the
 *   order that suits their role.
 * - Each sub-skill: learn the lesson, then climb three practice levels in
 *   order (Developing, Proficient, Advanced). A level is reached by answering
 *   its question right; questions come back on the spaced schedule in feed.ts.
 * - From the library: one book lesson a day that builds a skill being learned.
 *
 * Healthy by design (D-059): a daily set that ends with "all caught up".
 */

export type PathItem =
  | { kind: "skill-lesson"; key: string; track: SkillTrack; area: DomainDef }
  | { kind: "skill-practice"; key: string; track: SkillTrack; area: DomainDef; level: PracticeLevel; practice: Practice; review: boolean }
  | { kind: "library"; key: string; lesson: Lesson; book: Book; skill: string }
  /** A book lesson's practice question coming back on the spaced schedule. */
  | { kind: "book-review"; key: string; lesson: Lesson; book: Book | undefined }
  | { kind: "caught-up"; key: string; page: number; done: number; total: number; more: boolean };

export interface SkillStatus {
  skill: string;
  learned: boolean;
  /** Highest practice level reached in order (0 = none yet). */
  level: 0 | PracticeLevel;
  /** The next practice level to try, or null (not learned yet, or Advanced reached). */
  next: PracticeLevel | null;
}

const LEVELS: PracticeLevel[] = [2, 3, 4];

export function practiceFor(track: SkillTrack, level: PracticeLevel): Practice {
  return level === 2 ? track.lesson.practice : level === 3 ? track.proficient : track.advanced;
}

const passed = (p: LearnProgress, skill: string, level: PracticeLevel) => (p.reviews[practiceId(skill, level)]?.right ?? 0) > 0;

export function skillStatus(p: LearnProgress, skill: string): SkillStatus {
  const learned = Boolean(p.seen[skill]);
  let level: SkillStatus["level"] = 0;
  for (const l of LEVELS) {
    if (passed(p, skill, l)) level = l;
    else break;
  }
  const next = !learned ? null : level === 4 ? null : (LEVELS[LEVELS.indexOf(level as PracticeLevel) + 1] ?? 2);
  return { skill, learned, level, next };
}

export interface AreaProgress {
  area: string;
  /** Tracks available in the area. */
  total: number;
  learned: number;
  /** Sub-skills practised to Proficient or above. */
  proficient: number;
  /** 0–1: share of all practice levels reached across the area. */
  share: number;
}

export function areaProgress(p: LearnProgress, areaKey: string, tracks: SkillTrack[] = ALL_TRACKS): AreaProgress {
  const inArea = tracks.filter((t) => areaOf(t.skill)?.key === areaKey);
  const statuses = inArea.map((t) => skillStatus(p, t.skill));
  const steps = statuses.reduce((a, s) => a + (s.learned ? 1 : 0) + (s.level ? LEVELS.indexOf(s.level) + 1 : 0), 0);
  return {
    area: areaKey,
    total: inArea.length,
    learned: statuses.filter((s) => s.learned).length,
    proficient: statuses.filter((s) => s.level >= 3).length,
    share: inArea.length ? steps / (inArea.length * 4) : 0,
  };
}

/** Skill areas in path order: the person's focus first, then the rest for their role. */
export function pathAreas(profile: Pick<LearnProfile, "role" | "focus">): string[] {
  const roleOrder = ROLE_FOCUS[profile.role ?? "other"];
  const focus = (profile.focus ?? []).filter((k) => roleOrder.includes(k));
  return [...focus, ...roleOrder.filter((k) => !focus.includes(k))];
}

/** Book goals that go with the chosen skill areas, for ordering the Library. */
const AREA_GOALS: Record<string, GoalKey[]> = {
  communication: ["communicate", "negotiate", "influence"],
  leadership: ["lead", "career"],
  management: ["lead", "focus", "habits"],
  judgment: ["decide"],
  "critical-thinking": ["decide"],
  collaboration: ["communicate", "influence"],
  adaptability: ["habits", "focus"],
  "product-thinking": ["decide"],
};
export function goalsForFocus(focus: string[]): GoalKey[] {
  return [...new Set(focus.flatMap((a) => AREA_GOALS[a] ?? []))];
}

/**
 * Lessons not learned before today: the skills in a plan from an assessment
 * first, in its order; then the person's focus areas interleaved (round
 * robin, framework order within each area); then the other areas.
 */
export function nextTracks(profile: Pick<LearnProfile, "role" | "focus" | "plan">, p: LearnProgress, today: Day, tracks: SkillTrack[] = ALL_TRACKS): SkillTrack[] {
  const plan = profile.plan ?? [];
  const open = (t: SkillTrack) => !p.seen[t.skill] || p.seen[t.skill] === today;
  const order = pathAreas(profile);
  const focusCount = Math.max(1, Math.min(order.length, (profile.focus ?? []).length || 3));
  const queues = order.map((a) => tracks.filter((t) => areaOf(t.skill)?.key === a && open(t) && !plan.includes(t.skill)));
  const out: SkillTrack[] = plan.map((k) => tracks.find((t) => t.skill === k)).filter((t): t is SkillTrack => Boolean(t && open(t)));
  // Round robin through the focus areas until they're done, then the rest in order.
  const head = queues.slice(0, focusCount);
  while (head.some((q) => q.length)) for (const q of head) if (q.length) out.push(q.shift()!);
  for (const q of queues.slice(focusCount)) out.push(...q);
  return out;
}

type Queued = { type: "skill"; track: SkillTrack; level: PracticeLevel; review: boolean } | { type: "book"; lesson: Lesson };

/**
 * Practice to do: due reviews first (most overdue; skill practice and book
 * lessons alike), then the next level of skills learned before today.
 */
function practiceQueue(p: LearnProgress, today: Day, profile: Pick<LearnProfile, "role" | "focus" | "plan">, tracks: SkillTrack[], library: Lesson[]): Queued[] {
  const skills = new Map<string, { track: SkillTrack; level: PracticeLevel }>();
  for (const t of tracks) for (const l of LEVELS) skills.set(practiceId(t.skill, l), { track: t, level: l });
  const books = new Map(library.map((l) => [l.id, l]));
  const due: Queued[] = Object.entries(p.reviews)
    .filter(([id, r]) => r.due <= today && (skills.has(id) || books.has(id)))
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .map(([id]): Queued => (skills.has(id) ? { type: "skill", ...skills.get(id)!, review: true } : { type: "book", lesson: books.get(id)! }));
  const order = pathAreas(profile);
  // A plan's skills climb first, then the rest by area.
  const plan = profile.plan ?? [];
  const rank = (t: SkillTrack) => (plan.includes(t.skill) ? plan.indexOf(t.skill) - plan.length : order.indexOf(areaOf(t.skill)!.key));
  const levelUps: Queued[] = tracks
    .filter((t) => (p.seen[t.skill] ?? today) < today)
    .sort((a, b) => rank(a) - rank(b))
    .map((t) => ({ track: t, level: skillStatus(p, t.skill).next }))
    .filter((x): x is { track: SkillTrack; level: PracticeLevel } => x.level !== null && !p.reviews[practiceId(x.track.skill, x.level)])
    .map((x) => ({ type: "skill", track: x.track, level: x.level, review: false }));
  return [...due, ...levelUps];
}

/**
 * Today's path. Page 0 is the daily set; later pages are offered only when
 * the person chooses to keep going. After every second lesson comes a
 * practice question: a review that's due, the next level of an earlier skill,
 * or the check for the lesson just read. One book lesson that builds today's
 * skills appears after the first practice.
 */
export function buildPath(profile: LearnProfile, p: LearnProgress, today: Day, opts: { pages?: number; tracks?: SkillTrack[]; lessons?: Lesson[] } = {}): PathItem[] {
  const tracks = opts.tracks ?? ALL_TRACKS;
  const library = opts.lessons ?? LESSONS;
  const size = Math.max(1, profile.daily);
  const pages = Math.max(1, opts.pages ?? 1);
  const lessons = nextTracks(profile, p, today, tracks);
  const queue = practiceQueue(p, today, profile, tracks, library);
  const usedBooks = new Set<string>();
  const items: PathItem[] = [];
  const fromQueue = (q: Queued, tag: string): PathItem =>
    q.type === "skill" ? practiceItem(q.track, q.level, q.review, tag) : { kind: "book-review", key: `r:${q.lesson.id}:${tag}`, lesson: q.lesson, book: bookOf(q.lesson) };
  const practiceItem = (track: SkillTrack, level: PracticeLevel, review: boolean, tag: string): PathItem => ({
    kind: "skill-practice",
    key: `p:${practiceId(track.skill, level)}:${tag}`,
    track,
    area: areaOf(track.skill)!,
    level,
    practice: practiceFor(track, level),
    review,
  });
  for (let page = 0; page < pages; page++) {
    const set = lessons.slice(page * size, (page + 1) * size);
    if (!set.length) break;
    let libraryPlaced = false;
    set.forEach((track, i) => {
      items.push({ kind: "skill-lesson", key: `s:${track.skill}`, track, area: areaOf(track.skill)! });
      if (i % 2 === 1) {
        const q = queue.shift();
        items.push(q ? fromQueue(q, `${page}:${i}`) : practiceItem(track, 2, false, `${page}:${i}`));
        if (!libraryPlaced) {
          const pick = libraryFor(set.slice(0, i + 1).map((t) => t.skill), p, today, library, usedBooks);
          if (pick) {
            items.push({ kind: "library", key: `b:${pick.lesson.id}`, ...pick });
            usedBooks.add(pick.lesson.id);
            libraryPlaced = true;
          }
        }
      }
    });
    items.push({ kind: "caught-up", key: `done:${page}`, page, done: set.filter((t) => p.seen[t.skill] === today).length, total: set.length, more: lessons.length > (page + 1) * size });
  }
  if (!items.length) {
    // Every lesson learned: keep climbing levels and reviewing, then say so.
    for (const q of queue.slice(0, size)) items.push(fromQueue(q, "all"));
    items.push({ kind: "caught-up", key: "done:all", page: 0, done: 0, total: 0, more: false });
  }
  return items;
}

/** A book lesson, not yet read, that builds one of these skills. */
function libraryFor(skills: string[], p: LearnProgress, today: Day, library: Lesson[], used: Set<string>): { lesson: Lesson; book: Book; skill: string } | null {
  const byId = new Map(library.map((l) => [l.id, l]));
  for (const skill of skills) {
    for (const [id, tags] of Object.entries(BOOK_SKILLS)) {
      if (!tags.includes(skill) || used.has(id)) continue;
      const lesson = byId.get(id);
      const book = lesson && bookOf(lesson);
      if (lesson && book && (!p.seen[id] || p.seen[id] === today)) return { lesson, book, skill };
    }
  }
  return null;
}

/** The framework's skill areas, as the app shows them. */
export { SKILL_AREAS };
