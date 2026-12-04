import { BOOKS } from "../../../src/lib/learn";
import type { LearnProgress } from "../../../src/lib/learn/feed";

/** The next story to play after `bookId`: the next unwatched one, in the library's order. */
export function nextStory(bookId: string, progress: LearnProgress): string | null {
  const list = BOOKS.filter((b) => b.story.length > 0);
  const at = list.findIndex((b) => b.id === bookId);
  for (let k = 1; k < list.length; k++) {
    const b = list[(at + k) % list.length]!;
    if (!progress.stories[b.id] && b.id !== bookId) return b.id;
  }
  return null;
}
