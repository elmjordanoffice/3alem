import { describe, expect, it } from "vitest";
import { ALL_BOOKS } from "@/lib/learn/books";
import { BOOKS, bookOf, publishedLabel, searchLessons, type Book, type Lesson } from "@/lib/learn";
import { LIMITS, lessonProblems, longestCorrectShare, slideProblems, textProblems } from "./learn-rules";
import { addDays, buildFeed, dueReviews, emptyProgress, markSeen, rank, recordAnswer, relevance, stats, streak, type LearnProfile } from "@/lib/learn/feed";

function bookProblems(b: Book): string[] {
  const out: string[] = [];
  if (!/^[a-z0-9-]+$/.test(b.id)) out.push(`${b.id}: id must be kebab-case`);
  out.push(...textProblems(b.title, `${b.id}.title`, 60), ...textProblems(b.tagline, `${b.id}.tagline`, LIMITS.tagline), ...textProblems(b.bigIdea, `${b.id}.bigIdea`, LIMITS.bigIdea));
  if (!b.author.trim()) out.push(`${b.id}: author`);
  if (b.story.length < 4 || b.story.length > 6) out.push(`${b.id}: story has ${b.story.length} slides (4–6)`);
  if (b.story[0]?.kind !== "cover") out.push(`${b.id}: story must start with a cover`);
  b.story.forEach((s, i) => out.push(...slideProblems(s, `${b.id}.story[${i}]`)));
  if (b.lessons.length < 5 || b.lessons.length > 6) out.push(`${b.id}: ${b.lessons.length} lessons (5–6)`);
  if (b.note) out.push(...textProblems(b.note, `${b.id}.note`, LIMITS.bigIdea));
  if (b.published) out.push(...textProblems(b.published, `${b.id}.published`, 40));
  b.lessons.forEach((l) => out.push(...lessonProblems(l, { idPrefix: `${b.id}.`, needsCaution: Boolean(b.note) })));
  return out;
}

describe("Learn content", () => {
  it("every book is complete and follows the rules", () => {
    const problems = ALL_BOOKS.flatMap(bookProblems);
    expect(problems).toEqual([]);
  });

  it("ids are unique across books and lessons", () => {
    const books = ALL_BOOKS.map((b) => b.id);
    const lessons = ALL_BOOKS.flatMap((b) => b.lessons.map((l) => l.id));
    expect(new Set(books).size).toBe(books.length);
    expect(new Set(lessons).size).toBe(lessons.length);
  });

  it("books that need ethical framing declare it", () => {
    const power = ALL_BOOKS.find((b) => b.id === "the-48-laws-of-power")!;
    expect(power.note, "The 48 Laws of Power needs a note on how Aalim reads it").toBeTruthy();
  });

  it("the correct answer isn't always in the same position", () => {
    const positions = ALL_BOOKS.flatMap((b) => b.lessons.map((l) => l.practice.options.findIndex((o) => o.correct)));
    const counts = [0, 1, 2].map((p) => positions.filter((x) => x === p).length);
    expect(Math.max(...counts)).toBeLessThanOrEqual(Math.ceil(positions.length * 0.5));
  });

  it("the correct answer isn't usually the longest (so it can't be guessed by length)", () => {
    expect(longestCorrectShare(ALL_BOOKS.flatMap((b) => b.lessons.map((l) => l.practice)))).toBeLessThanOrEqual(0.45);
  });

  it("finds lessons in either language and shows dates", () => {
    expect(searchLessons("mirror").map((l) => l.id)).toContain("never-split-the-difference.mirror");
    expect(searchLessons("الشعور").map((l) => l.id)).toContain("never-split-the-difference.label");
    expect(publishedLabel(BOOKS[0]!, "en")).toBe("2016");
    expect(bookOf("never-split-the-difference.label")?.author).toBe("Chris Voss");
  });
});

// ── Feed logic, on a synthetic library ──

const fake = (book: string, slug: string, goals: Lesson["goals"], roles: Lesson["roles"] = []): Lesson =>
  ({ id: `${book}.${slug}`, title: { en: slug, ar: slug }, goals, roles, minutes: 1, slides: [], takeaway: { en: "", ar: "" }, practice: { situation: { en: "", ar: "" }, question: { en: "", ar: "" }, options: [] } }) as Lesson;
const LIB: Lesson[] = [
  fake("money-book", "a", ["money"]),
  fake("money-book", "b", ["money"]),
  fake("money-book", "c", ["money"]),
  fake("deal-book", "a", ["negotiate"], ["sales"]),
  fake("deal-book", "b", ["negotiate", "influence"], ["sales"]),
  fake("deal-book", "c", ["negotiate"]),
  fake("habit-book", "a", ["habits"]),
  fake("habit-book", "b", ["habits", "focus"]),
];
const seller: LearnProfile = { role: "sales", goals: ["negotiate"], daily: 3 };
const DAY = "2026-12-03";

describe("Learn feed", () => {
  it("ranks by goals, then role", () => {
    expect(relevance(LIB[4]!, seller)).toBe(3 + 2);
    expect(relevance(LIB[5]!, seller)).toBe(3 + 1); // for everyone
    expect(relevance(LIB[0]!, seller)).toBe(1);
  });

  it("leads with what fits, without two lessons from one book in a row", () => {
    const order = rank(LIB, seller, DAY);
    expect(order[0]!.id.startsWith("deal-book")).toBe(true);
    for (let i = 1; i < order.length - 1; i++) expect(order[i]!.id.split(".")[0], `position ${i}`).not.toBe(order[i - 1]!.id.split(".")[0]);
    // A book's own lessons stay in order.
    const deals = order.filter((l) => l.id.startsWith("deal-book")).map((l) => l.id);
    expect(deals).toEqual(["deal-book.a", "deal-book.b", "deal-book.c"]);
  });

  it("serves a daily set with practice after every second lesson, then says you're caught up", () => {
    const feed = buildFeed(seller, emptyProgress(), DAY, { lessons: LIB });
    expect(feed.map((i) => i.kind)).toEqual(["lesson", "lesson", "practice", "lesson", "caught-up"]);
    const end = feed.at(-1)!;
    expect(end).toMatchObject({ kind: "caught-up", done: 0, total: 3, more: true });
  });

  it("keeps today's lessons in place as they're read, and moves on tomorrow", () => {
    let p = emptyProgress();
    const first = buildFeed(seller, p, DAY, { lessons: LIB }).filter((i) => i.kind === "lesson").map((i) => i.key);
    for (const key of first) p = markSeen(p, key.slice(2), DAY);
    const again = buildFeed(seller, p, DAY, { lessons: LIB });
    expect(again.filter((i) => i.kind === "lesson").map((i) => i.key)).toEqual(first);
    expect(again.at(-1)).toMatchObject({ done: 3, total: 3 });
    const tomorrow = buildFeed(seller, p, addDays(DAY, 1), { lessons: LIB }).filter((i) => i.kind === "lesson").map((i) => i.key);
    expect(tomorrow.some((k) => first.includes(k))).toBe(false);
  });

  it("offers the next set only when asked", () => {
    const two = buildFeed(seller, emptyProgress(), DAY, { lessons: LIB, pages: 2 });
    expect(two.filter((i) => i.kind === "caught-up")).toHaveLength(2);
    expect(two.filter((i) => i.kind === "lesson")).toHaveLength(6);
  });

  it("brings practice back on a spaced schedule", () => {
    let p = recordAnswer(emptyProgress(), "money-book.a", true, DAY);
    expect(p.reviews["money-book.a"]).toMatchObject({ box: 1, due: addDays(DAY, 3), right: 1 });
    p = recordAnswer(p, "money-book.a", true, addDays(DAY, 3));
    expect(p.reviews["money-book.a"]).toMatchObject({ box: 2, due: addDays(DAY, 10) });
    p = recordAnswer(p, "money-book.a", false, addDays(DAY, 10));
    expect(p.reviews["money-book.a"]).toMatchObject({ box: 0, due: addDays(DAY, 11), wrong: 1 });
    expect(dueReviews(p, addDays(DAY, 10), LIB)).toEqual([]);
    expect(dueReviews(p, addDays(DAY, 11), LIB).map((l) => l.id)).toEqual(["money-book.a"]);
    // A due review takes the practice slot in the feed.
    const feed = buildFeed(seller, p, addDays(DAY, 11), { lessons: LIB });
    expect(feed.find((i) => i.kind === "practice")).toMatchObject({ review: true, lesson: { id: "money-book.a" } });
  });

  it("when everything is read, shows due practice and the end", () => {
    let p = emptyProgress();
    for (const l of LIB) p = markSeen(p, l.id, "2026-11-01");
    p = recordAnswer(p, "habit-book.a", false, "2026-11-01");
    const feed = buildFeed(seller, p, DAY, { lessons: LIB });
    expect(feed.map((i) => i.kind)).toEqual(["practice", "caught-up"]);
    expect(feed.at(-1)).toMatchObject({ more: false });
  });

  it("counts a kind streak: today never breaks it, one rest day a week is forgiven", () => {
    const d = (n: number) => addDays(DAY, -n);
    expect(streak([], DAY)).toMatchObject({ days: 0, learnedToday: false });
    expect(streak([d(2), d(1)], DAY)).toMatchObject({ days: 2, learnedToday: false });
    expect(streak([d(2), d(1), DAY], DAY)).toMatchObject({ days: 3, learnedToday: true });
    // A gap yesterday is a rest day.
    expect(streak([d(3), d(2)], DAY)).toMatchObject({ days: 3, restUsed: true });
    // Two gaps in a row end it.
    expect(streak([d(4), d(3), DAY], DAY).days).toBe(1);
    // Only one rest within seven days: today, a rest, two days ago, then a second gap ends it.
    expect(streak([d(4), d(2), DAY], DAY).days).toBe(3);
  });

  it("sums up progress", () => {
    let p = markSeen(emptyProgress(), "money-book.a", DAY);
    p = markSeen(p, "deal-book.a", DAY);
    p = recordAnswer(p, "deal-book.a", true, DAY);
    p = recordAnswer(p, "deal-book.a", false, DAY);
    expect(stats(p)).toEqual({ lessons: 2, books: 2, practiced: 1, accuracy: 0.5 });
  });
});
