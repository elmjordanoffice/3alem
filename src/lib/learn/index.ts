import type { Book, Lesson, Text } from "./types";
import { ALL_BOOKS } from "./books";

export * from "./types";
export * from "./taxonomy";

/** Books ready to read (a book without lessons is still being written and stays hidden). */
export const BOOKS: Book[] = ALL_BOOKS.filter((b) => b.lessons.length > 0);

/** Every lesson, book by book. */
export const LESSONS: Lesson[] = BOOKS.flatMap((b) => b.lessons);

const bookIndex = new Map(BOOKS.map((b) => [b.id, b]));
const lessonIndex = new Map(LESSONS.map((l) => [l.id, l]));

export const bookById = (id: string): Book | undefined => bookIndex.get(id);
export const lessonById = (id: string): Lesson | undefined => lessonIndex.get(id);
/** A lesson's book (lesson ids start with the book id). */
export const bookOf = (lesson: Lesson | string): Book | undefined => bookIndex.get((typeof lesson === "string" ? lesson : lesson.id).split(".")[0]!);

/** The published date to show: the override if any, else the year (with BC for negative years). */
export function publishedLabel(book: Book, locale: "en" | "ar"): string {
  if (book.published) return book.published[locale];
  if (book.year < 0) return locale === "ar" ? `${-book.year} ق.م.` : `${-book.year} BC`;
  return String(book.year);
}

/** Lessons whose title, takeaway or book matches every word of the query (either language). */
export function searchLessons(query: string, lessons: Lesson[] = LESSONS): Lesson[] {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return lessons.filter((l) => {
    const b = bookOf(l);
    const hay = normalise([l.title, l.takeaway, b?.title, b ? { en: b.author, ar: b.author } : undefined].flatMap((t?: Text) => (t ? [t.en, t.ar] : [])).join(" "));
    return words.every((w) => hay.includes(w));
  });
}

/** Lower case, no Arabic diacritics or tatweel, alef and taa marbuta folded, so searches forgive spelling. */
function normalise(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}
