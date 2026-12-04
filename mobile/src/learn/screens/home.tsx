import * as React from "react";
import { FlatList, Platform, RefreshControl, StyleSheet, useWindowDimensions, View, type ListRenderItem } from "react-native";
import { router, useScrollToTop } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, ChevronLeft, KeyRound, Moon, Sprout, Sun } from "lucide-react-native";
import { streak as streakOf, type LearnProgress } from "../../../../src/lib/learn/feed";
import { buildPath, pathAreas, skillStatus, type PathItem } from "../../../../src/lib/learn/path";
import { practiceId, subSkillOf } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { fonts, lift, radius, useTheme } from "../../theme";
import { useSession } from "../../state/session";
import { Glass } from "../../deck/chrome";
import { Symbol } from "../../ui/brand";
import { Button } from "../../ui/button";
import { Press } from "../../ui/press";
import { Sheet } from "../../ui/sheet";
import { T } from "../../ui/text";
import { CaughtUpCard } from "../caught-up";
import { useTx } from "../parts";
import { LessonPost } from "../post";
import { PracticeCard, useBookPractice, useSkillPractice } from "../practice";
import { AreaRail } from "../skill-parts";
import { useLearn, useLearnActions } from "../state";
import { useTabBarSpace } from "../tab-bar";

/** The feed's column never grows wider than this (tablets, the web on a desktop). */
export const FEED_MAX = 560;

/**
 * Home, your path: the logo, the light/dark switch and a kind streak; the
 * rail of your skill areas in path order (each with its ring of progress);
 * today's set; then the path from `buildPath`: skill lesson posts, practice
 * cards labelled with their level (a due review first, then the next level of
 * a skill learned before today, else the check for the lesson just read), one
 * book lesson a day from the library that builds a skill being learned, and
 * "You're all caught up". Nothing scrolls forever; another page is added only
 * when the person asks for it.
 *
 * Practice is read from a snapshot of the review log taken when the path is
 * built (on opening, on refresh, on a new day), so answering never swaps the
 * card you just answered for another.
 */
export function Home() {
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const tx = useTx();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const learn = useLearn();
  const actions = useLearnActions();
  const skillPractice = useSkillPractice();
  const bookPractice = useBookPractice();
  const { profile, progress, today, pages, answers, tried } = learn;
  const rowWidth = Math.min(width, FEED_MAX);
  const list = React.useRef<FlatList<PathItem>>(null);
  useScrollToTop(list);

  const [snap, setSnap] = React.useState<{ day: string; reviews: LearnProgress["reviews"] }>(() => ({ day: today, reviews: progress.reviews }));
  React.useEffect(() => {
    if (snap.day !== today) setSnap({ day: today, reviews: progress.reviews });
  }, [today]); // eslint-disable-line react-hooks/exhaustive-deps
  // Progress was reset (You): nothing is due any more.
  React.useEffect(() => {
    if (!Object.keys(progress.reviews).length && Object.keys(snap.reviews).length) setSnap({ day: today, reviews: progress.reviews });
  }, [progress.reviews]); // eslint-disable-line react-hooks/exhaustive-deps

  const path = React.useMemo(() => buildPath(profile, { ...progress, reviews: snap.reviews }, today, { pages }), [profile, progress, snap.reviews, today, pages]);
  const todaySet = path.find((i): i is Extract<PathItem, { kind: "caught-up" }> => i.kind === "caught-up" && i.page === 0);

  const [refreshing, setRefreshing] = React.useState(false);
  const refresh = () => {
    setRefreshing(true);
    actions.refreshDay();
    setSnap({ day: today, reviews: progress.reviews });
    setTimeout(() => setRefreshing(false), 450);
  };

  const keepGoing = React.useCallback(
    (at: number) => {
      actions.addPage();
      // Bring the first new lesson into view once it exists.
      setTimeout(() => list.current?.scrollToIndex({ index: at + 1, animated: true, viewOffset: 12 }), 120);
    },
    [actions],
  );

  const renderItem = React.useCallback<ListRenderItem<PathItem>>(
    ({ item, index }) => {
      switch (item.kind) {
        case "skill-lesson": {
          const id = item.track.skill;
          return (
            <LessonPost
              lesson={item.track.lesson}
              area={item.area}
              sub={subSkillOf(id)}
              level={skillStatus(progress, id).level}
              rowWidth={rowWidth}
              liked={progress.liked.includes(id)}
              saved={progress.saved.includes(id)}
              seen={Boolean(progress.seen[id])}
              tried={Boolean(tried[id])}
              answer={answers[id]}
            />
          );
        }
        case "skill-practice":
          return (
            <View style={{ width: rowWidth }}>
              <PracticeCard {...skillPractice(item.track, item.level, item.review)} answered={answers[practiceId(item.track.skill, item.level)]} />
            </View>
          );
        case "book-review":
          return (
            <View style={{ width: rowWidth }}>
              <PracticeCard {...bookPractice(item.lesson, item.book, true)} answered={answers[item.lesson.id]} />
            </View>
          );
        case "library":
          return (
            <LessonPost
              lesson={item.lesson}
              book={item.book}
              builds={tx(subSkillOf(item.skill)?.name)}
              rowWidth={rowWidth}
              liked={progress.liked.includes(item.lesson.id)}
              saved={progress.saved.includes(item.lesson.id)}
              seen={Boolean(progress.seen[item.lesson.id])}
              tried={Boolean(tried[item.lesson.id])}
              answer={answers[item.lesson.id]}
            />
          );
        case "caught-up":
          return (
            <View style={{ width: rowWidth }}>
              <CaughtUpCard
                done={item.done}
                total={item.total}
                more={item.more && index === path.length - 1}
                onKeepGoing={() => keepGoing(index)}
                onSkills={() => router.navigate("/skills")}
                onLibrary={() => router.navigate("/library")}
              />
            </View>
          );
      }
    },
    [rowWidth, progress, tried, answers, path.length, keepGoing, skillPractice, bookPractice, tx],
  );

  const header = <HomeHeader done={todaySet?.done ?? 0} total={todaySet?.total ?? 0} rowWidth={rowWidth} />;

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-home">
      <StatusBar style={dark ? "light" : "dark"} />
      <FlatList
        ref={list}
        data={path}
        keyExtractor={(i) => i.key}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListFooterComponent={<View style={{ height: bottom }} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={{ paddingTop: insets.top + 6, alignItems: "center" }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        windowSize={5}
        removeClippedSubviews={Platform.OS === "android"}
        onScrollToIndexFailed={(e) => list.current?.scrollToOffset({ offset: e.averageItemLength * e.index, animated: true })}
        refreshControl={Platform.OS === "web" ? undefined : <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={c.accentText} colors={[c.accent]} progressBackgroundColor={c.surface} />}
      />
      {/* Frosted glass under the status bar, so the feed passes beneath it softly. */}
      {insets.top ? <Glass edge="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top }} /> : null}
    </View>
  );
}

function Separator() {
  return <View style={{ height: 30 }} />;
}

/** The top of Home: the logo, the theme switch and the streak, a waiting assessment, your skill areas, and today's set. */
function HomeHeader({ done, total, rowWidth }: { done: number; total: number; rowWidth: number }) {
  const { c, dark, setScheme } = useTheme();
  const { rtl } = useLocale();
  const t = useT("mobile.learn.home");
  const { token } = useSession();
  const { progress, profile, today } = useLearn();
  const areas = React.useMemo(() => pathAreas(profile), [profile]);
  const s = React.useMemo(() => streakOf(progress.days, today), [progress.days, today]);
  const [streakOpen, setStreakOpen] = React.useState(false);
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <View style={{ width: rowWidth, gap: 16, paddingBottom: 22 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, minHeight: 48 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }} accessible accessibilityRole="header" accessibilityLabel="Aalim">
          <Symbol size={32} />
          {/* The wordmark in the reader's script: aalim in Plus Jakarta Sans, عالم in Readex Pro (never tracked). */}
          {rtl ? (
            <T variant="title2" style={{ fontFamily: fonts.arabic[700], fontSize: 24, lineHeight: 34 }}>
              عالم
            </T>
          ) : (
            <T variant="title2" latin style={{ fontFamily: fonts.sans[800], letterSpacing: -0.6 }}>
              aalim
            </T>
          )}
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          {/* One tap between light and dark (the full choice, including Auto, which follows the phone, is in You). */}
          <Press
            onPress={() => setScheme(dark ? "light" : "dark")}
            depth={0.92}
            accessibilityRole="button"
            accessibilityLabel={dark ? t("toLight") : t("toDark")}
            testID="theme-toggle"
            style={[{ width: 44, height: 44, alignItems: "center", justifyContent: "center", borderRadius: radius.pill, backgroundColor: c.surface }, lift("card", c)]}
          >
            {dark ? <Sun size={19} color={c.text} strokeWidth={2.2} /> : <Moon size={18} color={c.text} strokeWidth={2.2} />}
          </Press>
          <Press onPress={() => setStreakOpen(true)} depth={0.95} accessibilityLabel={t("streakA11y", { count: s.days })} testID="streak-chip" style={[{ flexDirection: "row", alignItems: "center", gap: 6, height: 38, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: c.surface }, lift("card", c)]}>
            <Sprout size={17} color={s.learnedToday ? c.teal : c.tertiary} strokeWidth={2.3} />
            <T variant="subhead" style={{ color: c.text }}>
              {s.days ? t("streak", { count: s.days }) : t("streakStart")}
            </T>
          </Press>
        </View>
      </View>

      {token ? (
        <Press onPress={() => router.push("/assessment")} depth={0.98} accessibilityLabel={`${t("invite")}. ${t("inviteGo")}`} testID="invite-banner" style={{ marginHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 12, minHeight: 52, paddingHorizontal: 14, borderRadius: radius.field, backgroundColor: c.accentSubtle }}>
          <KeyRound size={18} color={c.accentText} strokeWidth={2.2} />
          <T variant="subhead" style={{ flex: 1, color: c.text }} numberOfLines={1}>
            {t("invite")}
          </T>
          <T variant="subhead" style={{ color: c.accentText, fontFamily: rtl ? fonts.arabic[600] : fonts.sans[700] }}>
            {t("inviteGo")}
          </T>
          <Chevron size={18} color={c.accentText} strokeWidth={2.4} />
        </Press>
      ) : null}

      <AreaRail areas={areas} progress={progress} />

      {total ? <TodayStrip done={done} total={total} /> : null}

      <Sheet visible={streakOpen} onClose={() => setStreakOpen(false)} title={t("streakTitle")} subtitle={s.days ? t("streak", { count: s.days }) : undefined}>
        <T variant="body" tone="secondary">
          {t("streakBody")}
        </T>
        <T variant="body">{s.learnedToday ? t("streakToday") : s.days ? t("streakNotYet") : t("streakFirst")}</T>
        {s.restUsed ? (
          <T variant="body" tone="secondary">
            {t("streakRest")}
          </T>
        ) : null}
        <Button variant="action" label={t("gotIt")} onPress={() => setStreakOpen(false)} full />
      </Sheet>
    </View>
  );
}

/** Today's set at a glance: "2 of 5 lessons" and a segment per lesson. The set ends; practice levels come between its lessons. */
function TodayStrip({ done, total }: { done: number; total: number }) {
  const { c } = useTheme();
  const t = useT("mobile.learn.home");
  const finished = done >= total;
  return (
    <View style={[{ marginHorizontal: 12, borderRadius: radius.card, backgroundColor: c.surface, paddingHorizontal: 16, paddingVertical: 14, gap: 10 }, lift("card", c)]} accessible accessibilityLabel={`${t("today")}: ${t("todayCount", { done, total })}`} testID="today-strip">
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <T variant="headline">{finished ? t("todayDone") : t("today")}</T>
        <T variant="subhead" tone="secondary" style={{ flex: 1 }} numberOfLines={1}>
          {finished ? "" : t("todayCount", { done, total })}
        </T>
      </View>
      <View style={{ flexDirection: "row", gap: 5 }}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i < done ? c.accent : c.surfaceSunken, overflow: "hidden" }}>
            {i < done ? <View style={[StyleSheet.absoluteFill, { backgroundColor: c.accent }]} /> : null}
          </View>
        ))}
      </View>
      <T variant="footnote" tone="tertiary">
        {t("todayPractice")}
      </T>
    </View>
  );
}
