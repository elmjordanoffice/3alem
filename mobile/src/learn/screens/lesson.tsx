import { ScrollView, useWindowDimensions, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { bookOf, lessonById } from "../../../../src/lib/learn";
import { useLocale, useT } from "../../i18n";
import { useTheme } from "../../theme";
import { T } from "../../ui/text";
import { ScreenBar, SectionTitle, useTx } from "../parts";
import { LessonPost } from "../post";
import { PracticeCard } from "../practice";
import { useLearn } from "../state";
import { FEED_MAX } from "./home";

/** One lesson on its own (from a book's grid, search or a saved lesson): the full post, then its practice. */
export function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessonById(String(lessonId ?? ""));
  const book = lesson ? bookOf(lesson) : undefined;
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.lesson");
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { progress, tried, answers } = useLearn();
  const rowWidth = Math.min(width, FEED_MAX);

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-lesson">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar title={tx(book?.title)} />
      {lesson ? (
        <ScrollView contentContainerStyle={{ alignItems: "center", paddingTop: 6, paddingBottom: insets.bottom + 32, gap: 28 }} showsVerticalScrollIndicator={false}>
          <LessonPost
            lesson={lesson}
            book={book}
            rowWidth={rowWidth}
            liked={progress.liked.includes(lesson.id)}
            saved={progress.saved.includes(lesson.id)}
            seen={Boolean(progress.seen[lesson.id])}
            tried={Boolean(tried[lesson.id])}
            answer={answers[lesson.id]}
          />
          <View style={{ width: rowWidth, gap: 12 }}>
            <SectionTitle style={{ paddingHorizontal: 16 }}>{t("practice")}</SectionTitle>
            <PracticeCard lesson={lesson} book={book} review={false} answered={answers[lesson.id]} />
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <T variant="headline" align="center">
            {t("missing")}
          </T>
        </View>
      )}
    </View>
  );
}
