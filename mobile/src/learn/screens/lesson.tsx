import { ScrollView, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronsUp } from "lucide-react-native";
import { skillStatus } from "../../../../src/lib/learn/path";
import { practiceId } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { GUTTER, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { T } from "../../ui/text";
import { originOf } from "../areas";
import { ScreenBar, SectionTitle, useScreenBarSpace, useTx } from "../parts";
import { LessonPost } from "../post";
import { PracticeCard, useBookPractice, useSkillPractice } from "../practice";
import { useLearn } from "../state";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * One lesson on its own (from a skill's page, an area, a book's grid, search
 * or a saved lesson): the full post, then its practice. A skill lesson's
 * practice is its Developing level, with a way to all three levels on the
 * skill's page.
 */
export function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const origin = originOf(String(lessonId ?? ""));
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.lesson");
  const insets = useSafeAreaInsets();
  const barSpace = useScreenBarSpace();
  const { width } = useWindowDimensions();
  const { progress, tried, answers } = useLearn();
  const bookPractice = useBookPractice();
  const skillPractice = useSkillPractice();
  const rowWidth = Math.min(width, FEED_MAX);
  const id = origin?.id ?? "";

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-lesson">
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar title={origin ? (origin.kind === "skill" ? tx(origin.sub.name) : tx(origin.book?.title)) : undefined} />
      {origin ? (
        <ScrollView contentContainerStyle={{ alignItems: "center", paddingTop: barSpace + 6, paddingBottom: insets.bottom + 32, gap: 28 }} showsVerticalScrollIndicator={false}>
          <LessonPost
            lesson={origin.lesson}
            book={origin.kind === "book" ? origin.book : undefined}
            area={origin.kind === "skill" ? origin.area : undefined}
            sub={origin.kind === "skill" ? origin.sub : undefined}
            level={origin.kind === "skill" ? skillStatus(progress, id).level : 0}
            rowWidth={rowWidth}
            liked={progress.liked.includes(id)}
            saved={progress.saved.includes(id)}
            seen={Boolean(progress.seen[id])}
            tried={Boolean(tried[id])}
            answer={answers[id]}
          />
          <View style={{ width: rowWidth, gap: 12 }}>
            <SectionTitle style={{ paddingHorizontal: GUTTER }}>{t("practice")}</SectionTitle>
            {origin.kind === "skill" ? (
              <>
                <PracticeCard {...skillPractice(origin.track, 2, false)} answered={answers[practiceId(id, 2)]} />
                <View style={{ paddingHorizontal: GUTTER }}>
                  <Button variant="secondary" size="md" icon={ChevronsUp} label={t("allLevels")} onPress={() => router.push(`/skill/${id}`)} full testID="lesson-all-levels" />
                </View>
              </>
            ) : (
              <PracticeCard {...bookPractice(origin.lesson, origin.book, false)} answered={answers[id]} />
            )}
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
