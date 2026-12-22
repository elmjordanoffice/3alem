import { ScrollView, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Play } from "lucide-react-native";
import { bookById, goalLabel, publishedLabel } from "../../../../src/lib/learn";
import { useLocale, useT } from "../../i18n";
import { fonts, GUTTER, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { Card, StatRow } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { Motif } from "../motif";
import { ScreenBar, SectionTitle, ThumbGrid, useScreenBarSpace, useTx } from "../parts";
import { bookLook } from "../areas";
import { useLearn } from "../state";
import { ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * A book: its cover (flat hue and motif, title, author and date; tap to watch
 * its story), the tagline, the numbers that matter to the reader (lessons,
 * how many read, minutes), the big idea, how we read it when
 * its advice needs care, and its lessons as a grid of covers.
 */
export function BookScreen() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  const book = bookById(String(bookId ?? ""));
  const { c, dark } = useTheme();
  const { locale, dir, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.book");
  const insets = useSafeAreaInsets();
  const barSpace = useScreenBarSpace();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - GUTTER * 2;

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
  const watch = () => router.push(`/story/${book.id}`);
  const stats = [
    { value: n(book.lessons.length), label: t("lessons") },
    { value: n(read), label: t("read") },
    { value: n(minutes), label: t("minutes") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-book">
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar />
      <ScrollView contentContainerStyle={{ paddingTop: barSpace, paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 16, paddingTop: 0 }}>
          {/* The book as a cover: its flat hue and motif, the title and author */}
          <Press onPress={book.story.length ? watch : undefined} disabled={!book.story.length} depth={0.98} accessibilityLabel={book.story.length ? t("watch") : tx(book.title)} testID="book-avatar" style={{ borderRadius: radius.card, backgroundColor: tone(book.tone).fill, overflow: "hidden", padding: 22, paddingTop: 28, gap: 8 }}>
            <Motif hue={book.tone} size={Math.round(colW * 0.4)} />
            <View style={{ height: Math.round(colW * 0.34) }} />
            <T variant="title" accessibilityRole="header" style={{ color: ON_TONE.text }}>
              {tx(book.title)}
            </T>
            <T variant="subhead" style={{ color: ON_TONE.reading }}>
              <T variant="subhead" latin style={{ color: ON_TONE.text, fontFamily: fonts.sans[700] }}>
                {book.author}
              </T>
              {`  ·  ${publishedLabel(book, locale)}  ·  ${tx(goalLabel(book.topic))}`}
            </T>
          </Press>

          {tx(book.tagline) ? (
            <T variant="body" tone="secondary">
              {tx(book.tagline)}
            </T>
          ) : null}

          <Card>
            <StatRow stats={stats} />
          </Card>

          {book.story.length ? <Button variant="primary" icon={Play} label={t("watch")} onPress={watch} full testID="book-watch" /> : null}

          {tx(book.bigIdea) ? (
            <View style={{ gap: 8, marginTop: 12 }}>
              <SectionTitle>{t("bigIdea")}</SectionTitle>
              <T variant="body">{tx(book.bigIdea)}</T>
            </View>
          ) : null}

          {book.note ? (
            <View style={{ gap: 4, marginTop: 4 }}>
              <T variant="headline">{t("note")}</T>
              <T variant="callout" tone="secondary">
                {tx(book.note)}
              </T>
            </View>
          ) : null}

          <SectionTitle style={{ marginTop: 12 }}>{t("grid")}</SectionTitle>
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
