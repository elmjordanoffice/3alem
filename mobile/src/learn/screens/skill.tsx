import * as React from "react";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronLeft, ChevronRight, Clock } from "lucide-react-native";
import { bookOf, lessonById, type Lesson } from "../../../../src/lib/learn";
import { bookLessonsFor } from "../../../../src/lib/learn/book-skills";
import { skillStatus } from "../../../../src/lib/learn/path";
import { areaOf, levelName, subSkillOf, trackOf } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { HIT, lift, radius, useTheme } from "../../theme";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { areaLook, bookLook } from "../areas";
import { AreaAvatar, LessonThumb, ScreenBar, SectionTitle, ToneFill, useFamily, useTx } from "../parts";
import { LevelLadder, PracticeLevels } from "../skill-parts";
import { useLearn } from "../state";
import { inkOf, ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";

/**
 * One sub-skill of the framework: its name and description; your practice
 * level (from `skillStatus`, named with the framework's level names); the
 * five levels with their anchors, reached ones highlighted; the lesson; three
 * practice levels, each locked until the one before is passed; and book
 * lessons from the library that go deeper. Works for a sub-skill whose track
 * is still being written: it then teaches what the skill is and says the
 * lesson is on its way.
 */
export function SkillScreen() {
  const { skillKey } = useLocalSearchParams<{ skillKey: string }>();
  const key = String(skillKey ?? "");
  const sub = subSkillOf(key);
  const area = areaOf(key);
  const track = trackOf(key);
  const { c, dark } = useTheme();
  const { dir, rtl } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.skill");
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - 32;
  const deeper = React.useMemo(() => bookLessonsFor(key).map((id) => lessonById(id)).filter((l): l is Lesson => Boolean(l)), [key]);

  if (!sub || !area) {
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

  const st = skillStatus(progress, key);
  const look = areaLook(area.key);
  const ink = inkOf(look.tone, c);
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  const levelText = st.level ? tx(levelName(st.level)) : t("levelNone");
  const levelBody = st.level === 4 ? t("levelTop") : st.level ? t("levelBody") : t("levelNoneBody");

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-skill">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar title={tx(sub.name)} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 18, paddingTop: 8 }}>
          {/* The skill, and the area it belongs to */}
          <View style={{ gap: 10 }}>
            <Press onPress={() => router.push(`/area/${area.key}`)} depth={0.97} accessibilityLabel={tx(area.name)} style={{ flexDirection: "row", alignItems: "center", gap: 10, alignSelf: "flex-start", minHeight: HIT }}>
              <AreaAvatar areaKey={area.key} size={30} />
              <T variant="subhead" style={{ color: ink, fontFamily: fam(700) }} numberOfLines={1}>
                {tx(area.name)}
              </T>
              <Chevron size={16} color={ink} strokeWidth={2.4} />
            </Press>
            <T variant="title" accessibilityRole="header">
              {tx(sub.name)}
            </T>
            <T variant="body" tone="secondary">
              {tx(sub.description)}
            </T>
          </View>

          {/* Your level */}
          <View style={[{ borderRadius: radius.card, backgroundColor: tone(look.tone).via }, lift("raised", c, tone(look.tone).glow)]} accessible accessibilityLabel={`${t("yourLevel")}: ${levelText}. ${levelBody}`} testID="your-level">
            <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
              <ToneFill tone={look.tone} />
            </View>
            <View style={{ padding: 20, gap: 12 }}>
              <T variant="label" style={{ color: ON_TONE.soft }}>
                {t("yourLevel")}
              </T>
              <T variant="displayMd" style={{ color: ON_TONE.text }}>
                {levelText}
              </T>
              <View style={{ flexDirection: "row", gap: 5 }}>
                {[1, 2, 3, 4, 5].map((l) => (
                  // The fifth is only an outline: practice can't fill Expert.
                  <View key={l} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: l === 5 ? "transparent" : st.level >= 2 && l <= st.level ? "#FFFFFF" : ON_TONE.glass, borderWidth: l === 5 ? 1.5 : 0, borderStyle: "dashed", borderColor: ON_TONE.soft }} />
                ))}
              </View>
              <T variant="subhead" style={{ color: ON_TONE.reading }}>
                {levelBody}
              </T>
            </View>
          </View>

          {/* The five levels */}
          <View style={{ gap: 4, marginTop: 6 }}>
            <SectionTitle>{t("ladder")}</SectionTitle>
            <T variant="subhead" tone="secondary">
              {t("ladderBody")}
            </T>
          </View>
          <LevelLadder sub={sub} areaKey={area.key} level={st.level} />

          {/* Learn */}
          <SectionTitle style={{ marginTop: 6 }}>{t("learn")}</SectionTitle>
          {track ? (
            <Press
              onPress={() => router.push(`/lesson/${key}`)}
              depth={0.98}
              accessibilityLabel={`${tx(track.lesson.title)}. ${st.learned ? t("readAgain") : t("openLesson")}`}
              testID="skill-learn"
              style={[{ flexDirection: "row", gap: 14, alignItems: "center", padding: 10, borderRadius: radius.card, backgroundColor: c.surface }, lift("card", c)]}
            >
              <LessonThumb lesson={track.lesson} look={look} width={72} read={st.learned} />
              <View style={{ flex: 1, gap: 4 }}>
                <T variant="headline" numberOfLines={2}>
                  {tx(track.lesson.title)}
                </T>
                <T variant="footnote" tone="secondary" numberOfLines={2}>
                  {tx(track.lesson.takeaway)}
                </T>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 2 }}>
                  {st.learned ? <Check size={14} color={c.success} strokeWidth={3} /> : null}
                  <T variant="footnote" style={{ color: ink, fontFamily: fam(700) }}>
                    {st.learned ? t("readAgain") : t("openLesson")}
                  </T>
                </View>
              </View>
            </Press>
          ) : (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: radius.card, backgroundColor: c.surfaceSubtle }}>
              <Clock size={20} color={c.tertiary} strokeWidth={2} />
              <T variant="callout" tone="secondary" style={{ flex: 1 }}>
                {t("lessonSoon")}
              </T>
            </View>
          )}

          {/* Practice */}
          <View style={{ gap: 4, marginTop: 6 }}>
            <SectionTitle>{t("practice")}</SectionTitle>
            <T variant="subhead" tone="secondary">
              {t("practiceBody")}
            </T>
          </View>
          <PracticeLevels track={track} areaKey={area.key} />

          {/* Go deeper */}
          {deeper.length ? (
            <>
              <View style={{ gap: 4, marginTop: 6 }}>
                <SectionTitle>{t("deeper")}</SectionTitle>
                <T variant="subhead" tone="secondary">
                  {t("deeperBody")}
                </T>
              </View>
              <View style={{ gap: 10 }}>
                {deeper.map((l) => (
                  <BookLessonRow key={l.id} lesson={l} read={Boolean(progress.seen[l.id])} />
                ))}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

/** A book lesson in a list: its thumbnail, title, book and takeaway. */
function BookLessonRow({ lesson, read }: { lesson: Lesson; read: boolean }) {
  const { c } = useTheme();
  const tx = useTx();
  const book = bookOf(lesson);
  return (
    <Press onPress={() => router.push(`/lesson/${lesson.id}`)} depth={0.98} accessibilityLabel={`${tx(lesson.title)}, ${tx(book?.title)}`} style={{ flexDirection: "row", gap: 14, alignItems: "center", minHeight: HIT, padding: 10, borderRadius: radius.card, backgroundColor: c.surface }}>
      <LessonThumb lesson={lesson} look={bookLook(book)} width={64} read={read} />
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
