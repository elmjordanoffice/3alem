import { ScrollView, useWindowDimensions, View } from "react-native";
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
import { Motif } from "../motif";
import { ScreenBar, SectionTitle, ThumbGrid, useScreenBarSpace, useTx } from "../parts";
import { bookLook } from "../areas";
import { useLearn } from "../state";
import { inkOf, ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * A book: its cover (flat hue and motif, title, author and date; tap to watch
 * its story), the tagline, the numbers that matter to the reader (lessons,
 * how many read, minutes), the big idea set as a quote, how we read it when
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
  const barSpace = useScreenBarSpace();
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
  const watch = () => router.push(`/story/${book.id}`);
  const stats = [
    { value: book.lessons.length, label: t("lessons") },
    { value: read, label: t("read") },
    { value: minutes, label: t("minutes") },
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

          <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 16, flexDirection: "row" }, lift("card", c)]}>
            {stats.map((s) => (
              <View key={s.label} style={{ alignItems: "center", gap: 2, flex: 1 }} accessible accessibilityLabel={`${n(s.value)} ${s.label}`}>
                <T variant="displayMd" latin style={{ fontVariant: ["tabular-nums"] }}>
                  {n(s.value)}
                </T>
                <T variant="footnote" tone="secondary">
                  {s.label}
                </T>
              </View>
            ))}
          </View>

          {book.story.length ? <Button variant="primary" size="md" icon={Play} label={t("watch")} onPress={watch} full testID="book-watch" /> : null}

          {tx(book.bigIdea) ? (
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 20, gap: 10, borderStartWidth: 3, borderStartColor: inkOf(book.tone, c) }, lift("card", c)]}>
              <T variant="label" style={{ color: inkOf(book.tone, c) }}>
                {t("bigIdea")}
              </T>
              <T variant="displaySm" style={{ fontSize: 19, lineHeight: rtl ? 33 : 26 }}>
                {tx(book.bigIdea)}
              </T>
            </View>
          ) : null}

          {book.note ? (
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 18, gap: 10 }, lift("card", c)]}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: c.accentSubtle, alignItems: "center", justifyContent: "center" }}>
                  <Info size={17} color={c.text} strokeWidth={2.2} />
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
