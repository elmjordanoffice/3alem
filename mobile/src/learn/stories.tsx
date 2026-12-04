import * as React from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { BOOKS, type Book } from "../../../src/lib/learn";
import type { LearnProfile, LearnProgress } from "../../../src/lib/learn/feed";
import { useT } from "../i18n";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { BookAvatar, useTx } from "./parts";

/** Books with a story, unwatched first, then those on the person's goals, then the library's order. */
export function storyBooks(progress: LearnProgress, profile: LearnProfile): Book[] {
  const order = new Map(BOOKS.map((b, i) => [b.id, i]));
  return BOOKS.filter((b) => b.story.length > 0).sort((a, b) => {
    const seen = Number(Boolean(progress.stories[a.id])) - Number(Boolean(progress.stories[b.id]));
    if (seen) return seen;
    const goal = Number(profile.goals.includes(b.topic)) - Number(profile.goals.includes(a.topic));
    return goal || order.get(a.id)! - order.get(b.id)!;
  });
}

/** The next story to play after `bookId`: the next unwatched one, in the rail's order. */
export function nextStory(bookId: string, progress: LearnProgress): string | null {
  const list = BOOKS.filter((b) => b.story.length > 0);
  const at = list.findIndex((b) => b.id === bookId);
  for (let k = 1; k < list.length; k++) {
    const b = list[(at + k) % list.length]!;
    if (!progress.stories[b.id] && b.id !== bookId) return b.id;
  }
  return null;
}

/**
 * The stories rail: each book as a round avatar on its tone, with a gradient
 * ring while its story is new and a quiet ring once watched.
 */
export const StoriesRail = React.memo(function StoriesRail({ books, watched }: { books: Book[]; watched: Record<string, string> }) {
  const tx = useTx();
  const t = useT("mobile.learn.story");
  const tl = useT("mobile.learn.library");
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel={tl("stories")} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 10, gap: 4 }}>
      {books.map((b) => {
        const fresh = !watched[b.id];
        const title = tx(b.title);
        return (
          <Press key={b.id} testID={`story-${b.id}`} onPress={() => router.push(`/story/${b.id}`)} depth={0.94} accessibilityLabel={fresh ? t("a11yNew", { book: title }) : t("a11y", { book: title })} style={{ width: 84, alignItems: "center", gap: 6, paddingVertical: 2 }}>
            <BookAvatar book={b} size={64} ring={fresh ? "new" : "seen"} />
            <T variant="caption" tone={fresh ? "text" : "tertiary"} numberOfLines={1} align="center" style={{ width: 80 }}>
              {title}
            </T>
          </Press>
        );
      })}
      <View style={{ width: 6 }} />
    </ScrollView>
  );
});
