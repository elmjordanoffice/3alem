import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Info, Play } from "lucide-react-native";
import { bookById, goalLabel, publishedLabel } from "../../../../src/lib/learn";
import { useLocale, useT } from "../../i18n";
import { fonts, lift, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { BookAvatar, ScreenBar, SectionTitle, ThumbGrid, ToneFill, useTx } from "../parts";
import { bookLook } from "../areas";
import { useLearn } from "../state";
import { ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";

/**
 * A book, like a profile: its avatar (tap to watch its story), the numbers
 * that matter to the reader (lessons, how many read, minutes), title, author
 * and date, the tagline, the big idea on the book's tone, how we read it when
 * its advice needs care, and its lessons as a grid of covers.
 */
export function BookScreen() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  const book = bookById(String(bookId ?? ""));
  const { c, dark } = useTheme();
  const { locale, dir, rtl, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.book");
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - 32;

  if (!book) {
    return (
      <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }}>
        <ScreenBar />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <T variant="headline" align="center">
            {t("missing")}
          </T>
        </View>
      </View>
    );
  }

  const read = book.lessons.filter((l) => progress.seen[l.id]).length;
  const minutes = book.lessons.reduce((a, l) => a + l.minutes, 0);
  const watched = Boolean(progress.stories[book.id]);
  const watch = () => router.push(`/story/${book.id}`);
  const stats = [
    { value: book.lessons.length, label: t("lessons") },
    { value: read, label: t("read") },
    { value: minutes, label: t("minutes") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-book">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar title={tx(book.title)} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 18, paddingTop: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
            <Press onPress={watch} depth={0.95} accessibilityLabel={t("watch")} testID="book-avatar">
              <BookAvatar book={book} size={88} ring={book.story.length ? (watched ? "seen" : "new") : "none"} />
            </Press>
            <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-around" }}>
              {stats.map((s) => (
                <View key={s.label} style={{ alignItems: "center", gap: 2 }} accessible accessibilityLabel={`${n(s.value)} ${s.label}`}>
                  <T variant="title2" latin style={{ fontFamily: fonts.sans[800], fontVariant: ["tabular-nums"] }}>
                    {n(s.value)}
                  </T>
                  <T variant="footnote" tone="secondary">
                    {s.label}
                  </T>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 6 }}>
            <T variant="title" accessibilityRole="header">
              {tx(book.title)}
            </T>
            <T variant="subhead" tone="secondary">
              <T variant="subhead" latin tone="text" style={{ fontFamily: fonts.sans[700] }}>
                {book.author}
              </T>
              {`  ·  ${publishedLabel(book, locale)}  ·  ${tx(goalLabel(book.topic))}`}
            </T>
            {tx(book.tagline) ? (
              <T variant="body" tone="secondary" style={{ marginTop: 4 }}>
                {tx(book.tagline)}
              </T>
            ) : null}
          </View>

          {book.story.length ? <Button variant="primary" size="md" icon={Play} label={t("watch")} onPress={watch} full testID="book-watch" /> : null}

          {tx(book.bigIdea) ? (
            <View style={[{ borderRadius: radius.card, backgroundColor: tone(book.tone).via }, lift("raised", c, tone(book.tone).glow)]}>
              <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
                <ToneFill tone={book.tone} />
              </View>
              <View style={{ padding: 22, gap: 10 }}>
                <T variant="label" style={{ color: ON_TONE.soft }}>
                  {t("bigIdea")}
                </T>
                <T variant="bodyStrong" style={{ color: ON_TONE.text, fontSize: rtl ? 18 : 18, lineHeight: rtl ? 31 : 27 }}>
                  {tx(book.bigIdea)}
                </T>
              </View>
            </View>
          ) : null}

          {book.note ? (
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 18, gap: 10 }, lift("card", c)]}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: c.accentSubtle, alignItems: "center", justifyContent: "center" }}>
                  <Info size={17} color={c.accentText} strokeWidth={2.2} />
                </View>
                <T variant="headline">{t("note")}</T>
              </View>
              <T variant="callout" tone="secondary">
                {tx(book.note)}
              </T>
            </View>
          ) : null}

          <SectionTitle style={{ marginTop: 6 }}>{t("grid")}</SectionTitle>
          <ThumbGrid
            lessons={book.lessons.map((lesson) => ({ lesson, look: bookLook(book) }))}
            width={colW}
            seen={progress.seen}
            onOpen={(id) => router.push(`/lesson/${id}`)}
            labelFor={(l, i) => {
              const base = t("lessonA11y", { title: tx(l.title), n: i + 1, total: book.lessons.length });
              return progress.seen[l.id] ? t("readA11y", { title: base }) : base;
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
