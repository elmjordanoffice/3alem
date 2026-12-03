import * as React from "react";
import { Platform, ScrollView, TextInput, useWindowDimensions, View } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Library, Search, X } from "lucide-react-native";
import { BOOKS, GOALS, LESSONS, bookOf, searchLessons, type GoalKey, type Lesson } from "../../../../src/lib/learn";
import { ALL_BOOKS } from "../../../../src/lib/learn/books";
import { useLocale, useT } from "../../i18n";
import { HIT, radius, useTheme } from "../../theme";
import { Chip, noOutline } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { T, useTypeSpec } from "../../ui/text";
import { BookCover, LessonThumb, SectionTitle, useTx } from "../parts";
import { useLearn } from "../state";
import { useTabBarSpace } from "../tab-bar";
import { FEED_MAX } from "./home";

/**
 * Explore: search every lesson (in either language), filter by what you want
 * to get better at, and browse the books as covers, each with a small ring
 * of the lessons you've read. Works the same with one book or twelve.
 */
export function Explore() {
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const t = useT("mobile.learn.explore");
  const tx = useTx();
  const spec = useTypeSpec("body");
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const [q, setQ] = React.useState("");
  const [goal, setGoal] = React.useState<GoalKey | null>(null);
  const [focused, setFocused] = React.useState(false);
  const colW = Math.min(width, FEED_MAX) - 32;
  const coverW = Math.floor((colW - 12) / 2);

  const results = React.useMemo(() => (q.trim() ? searchLessons(q) : []), [q]);
  const books = React.useMemo(() => (goal ? BOOKS.filter((b) => b.topic === goal || b.lessons.some((l) => l.goals.includes(goal))) : BOOKS), [goal]);
  const goalLessons = React.useMemo(() => (goal ? LESSONS.filter((l) => l.goals.includes(goal)) : []), [goal]);
  const readOf = (bookId: string) => Object.keys(progress.seen).filter((id) => id.startsWith(`${bookId}.`)).length;
  const coming = ALL_BOOKS.length > BOOKS.length;
  // Only goals that some lesson teaches, so a chip never leads to nothing.
  const goals = React.useMemo(() => GOALS.filter((g) => LESSONS.some((l) => l.goals.includes(g.key)) || BOOKS.some((b) => b.topic === g.key)), []);

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-explore">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: bottom, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 16 }}>
          <T variant="title" accessibilityRole="header">
            {t("title")}
          </T>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: 50, paddingHorizontal: 14, borderRadius: radius.field, backgroundColor: c.field, borderWidth: focused ? 2 : 0, borderColor: c.accent }}>
            <Search size={19} color={c.tertiary} strokeWidth={2.2} />
            <TextInput
              value={q}
              onChangeText={setQ}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={t("search")}
              placeholderTextColor={c.tertiary}
              accessibilityLabel={t("search")}
              returnKeyType="search"
              autoCorrect={false}
              selectionColor={c.accent}
              cursorColor={c.accentText}
              keyboardAppearance={dark ? "dark" : "light"}
              testID="explore-search"
              style={{ flex: 1, minHeight: 46, color: c.text, fontFamily: spec.family, fontSize: 16, textAlign: "auto", writingDirection: "auto", ...noOutline } as object}
            />
            {q ? (
              <Press onPress={() => setQ("")} accessibilityLabel={t("clear")} depth={0.9} hitSlop={8} style={{ width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: c.surfaceSunken }}>
                <X size={16} color={c.secondary} />
              </Press>
            ) : null}
          </View>
        </View>

        {q.trim() ? (
          <View style={{ width: colW, gap: 12, marginTop: 20 }}>
            <T variant="footnote" tone="tertiary" accessibilityLiveRegion="polite">
              {results.length ? t("results", { count: results.length }) : t("noResults", { q: q.trim() })}
            </T>
            {results.map((l) => (
              <LessonRow key={l.id} lesson={l} read={Boolean(progress.seen[l.id])} />
            ))}
          </View>
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16, alignSelf: "stretch" }} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: Math.max(16, (width - colW) / 2), gap: 8 }}>
              <Chip label={t("all")} selected={!goal} onPress={() => setGoal(null)} />
              {goals.map((g) => (
                <Chip key={g.key} label={tx(g.label)} selected={goal === g.key} onPress={() => setGoal(goal === g.key ? null : g.key)} />
              ))}
            </ScrollView>

            <View style={{ width: colW, gap: 14, marginTop: 24 }}>
              <SectionTitle>{t("books")}</SectionTitle>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
                {books.map((b) => (
                  <BookCover key={b.id} book={b} width={coverW} read={readOf(b.id)} onPress={() => router.push(`/book/${b.id}`)} />
                ))}
                {coming && !goal ? <ComingSoon width={coverW} /> : null}
              </View>
            </View>

            {goal && goalLessons.length ? (
              <View style={{ width: colW, gap: 12, marginTop: 28 }}>
                <SectionTitle>{t("goalLessons", { goal: tx(GOALS.find((g) => g.key === goal)?.label) })}</SectionTitle>
                {goalLessons.map((l) => (
                  <LessonRow key={l.id} lesson={l} read={Boolean(progress.seen[l.id])} />
                ))}
              </View>
            ) : null}
          </>
        )}
      </ScrollView>
      {Platform.OS !== "web" && insets.top ? <View style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top, backgroundColor: c.canvas, opacity: 0.94 }} /> : null}
    </View>
  );
}

/** A quiet tile in the grid: more books are being written. */
function ComingSoon({ width }: { width: number }) {
  const { c } = useTheme();
  const t = useT("mobile.learn.explore");
  return (
    <View accessible accessibilityLabel={`${t("more")}. ${t("moreBody")}`} style={{ width, height: Math.round(width * 1.32), borderRadius: radius.card, borderWidth: 1.5, borderStyle: "dashed", borderColor: c.hairlineStrong, padding: 14, justifyContent: "space-between" }}>
      <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: c.surfaceSunken, alignItems: "center", justifyContent: "center" }}>
        <Library size={19} color={c.tertiary} strokeWidth={2} />
      </View>
      <View style={{ gap: 4 }}>
        <T variant="headline" tone="secondary">
          {t("more")}
        </T>
        <T variant="footnote" tone="tertiary">
          {t("moreBody")}
        </T>
      </View>
    </View>
  );
}

/** A lesson in a list: its thumbnail, title, book and takeaway. */
function LessonRow({ lesson, read }: { lesson: Lesson; read: boolean }) {
  const { c } = useTheme();
  const tx = useTx();
  const book = bookOf(lesson);
  const open = () => router.push(`/lesson/${lesson.id}`);
  return (
    <Press onPress={open} depth={0.98} accessibilityLabel={`${tx(lesson.title)}, ${tx(book?.title)}`} style={{ flexDirection: "row", gap: 14, alignItems: "center", minHeight: HIT, padding: 10, borderRadius: radius.card, backgroundColor: c.surface }}>
      <LessonThumb lesson={lesson} book={book} width={64} read={read} />
      <View style={{ flex: 1, gap: 3 }}>
        <T variant="headline" numberOfLines={2}>
          {tx(lesson.title)}
        </T>
        <T variant="footnote" tone="accentText" numberOfLines={1}>
          {tx(book?.title)}
        </T>
        <T variant="footnote" tone="secondary" numberOfLines={2}>
          {tx(lesson.takeaway)}
        </T>
      </View>
    </Press>
  );
}
