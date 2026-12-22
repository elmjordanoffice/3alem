import * as React from "react";
import { FlatList, Platform, RefreshControl, useWindowDimensions, View, type ListRenderItem } from "react-native";
import { router, useScrollToTop } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, ChevronLeft, KeyRound, Moon, Sprout, Sun } from "lucide-react-native";
import { streak as streakOf, type LearnProgress } from "../../../../src/lib/learn/feed";
import { buildPath, skillStatus, type PathItem } from "../../../../src/lib/learn/path";
import { practiceId, subSkillOf } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { fonts, GUTTER, HIT, useTheme } from "../../theme";
import { useSession } from "../../state/session";
import { Symbol } from "../../ui/brand";
import { Button } from "../../ui/button";
import { hairline } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { ScrollEdge } from "../../ui/scroll-edge";
import { Sheet } from "../../ui/sheet";
import { T } from "../../ui/text";
import { CaughtUpCard } from "../caught-up";
import { ExperimentCard, PatternCard, TodayCaseCard } from "../case-parts";
import { useCases } from "../cases";
import { CheckInCard, PlanCard } from "../plan-parts";
import { useTx } from "../parts";
import { LessonPost } from "../post";
import { PracticeCard, useBookPractice, useSkillPractice } from "../practice";
import { useLearn, useLearnActions } from "../state";
import { useTabBarSpace } from "../tab-bar";
import { Ambient } from "../../ui/ambient";

/** The feed's column never grows wider than this (tablets, the web on a desktop). */
export const FEED_MAX = 560;

/**
 * Home: the logo and the light/dark switch; today's case, the one thing to do
 * now, with the experiment and the pattern that come out of the cases; then
 * the day's lessons, the path from `buildPath`: skill lesson posts, practice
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
      <Ambient />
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
      {/* A soft edge under the status bar, so the feed gives way as it passes beneath. */}
      <ScrollEdge height={insets.top + 18} solid={0.6} />
    </View>
  );
}

function Separator() {
  return <View style={{ height: 36 }} />;
}

/** Today's date in the reader's language (Latin digits in Arabic too). */
function useToday() {
  const { locale } = useLocale();
  const { today } = useLearn();
  return React.useMemo(() => {
    try {
      return new Date(`${today}T12:00:00`).toLocaleDateString(locale === "ar" ? "ar-u-nu-latn" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    } catch {
      return "";
    }
  }, [locale, today]);
}

/**
 * The top of Home: the mark, the date, the days in a row and the theme switch;
 * a waiting assessment, if there is one; today's case; the experiment being
 * tried and what the person's ratings show; a lesson's "Did you try it?" (only
 * while no experiment is open, so Home asks one thing at a time) and a plan
 * from their results; then the lessons for today.
 */
function HomeHeader({ done, total, rowWidth }: { done: number; total: number; rowWidth: number }) {
  const { c, dark, setScheme } = useTheme();
  const { rtl } = useLocale();
  const t = useT("mobile.learn.home");
  const { token } = useSession();
  const { progress, today } = useLearn();
  const date = useToday();
  const s = React.useMemo(() => streakOf(progress.days, today), [progress.days, today]);
  const [streakOpen, setStreakOpen] = React.useState(false);
  const { experiment } = useCases();
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <View style={{ width: rowWidth, gap: 16, paddingBottom: 24 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: GUTTER, minHeight: 48 }}>
        <View accessible accessibilityRole="image" accessibilityLabel="Aalim">
          <Symbol size={28} />
        </View>
        <T variant="subhead" tone="secondary" numberOfLines={1} style={{ flex: 1 }}>
          {date}
        </T>
        {/* Two quiet controls, no boxes: the days in a row (once there are any) and the theme. */}
        <View style={{ flexDirection: "row", alignItems: "center", marginEnd: -13 }}>
          {s.days ? (
            <Press onPress={() => setStreakOpen(true)} depth={0.95} accessibilityLabel={t("streakA11y", { count: s.days })} testID="streak-chip" style={{ flexDirection: "row", alignItems: "center", gap: 6, height: HIT, paddingHorizontal: 8 }}>
              <Sprout size={17} color={s.learnedToday ? c.success : c.secondary} strokeWidth={2} />
              <T variant="footnote" style={{ color: c.text, fontVariant: ["tabular-nums"] }}>
                {t("streak", { count: s.days })}
              </T>
            </Press>
          ) : null}
          {/* One tap between light and dark (the full choice, including Auto, which follows the phone, is in You). */}
          <Press
            onPress={() => setScheme(dark ? "light" : "dark")}
            depth={0.92}
            accessibilityRole="button"
            accessibilityLabel={dark ? t("toLight") : t("toDark")}
            testID="theme-toggle"
            style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}
          >
            {dark ? <Sun size={19} color={c.text} strokeWidth={2} /> : <Moon size={18} color={c.text} strokeWidth={2} />}
          </Press>
        </View>
      </View>

      {token ? (
        <Press onPress={() => router.push("/assessment")} depth={0.98} accessibilityLabel={`${t("invite")}. ${t("inviteGo")}`} testID="invite-banner" style={{ marginHorizontal: GUTTER, flexDirection: "row", alignItems: "center", gap: 10, minHeight: 52, borderTopWidth: hairline, borderBottomWidth: hairline, borderColor: c.hairlineStrong }}>
          <KeyRound size={18} color={c.text} strokeWidth={2} />
          <T variant="subhead" style={{ flex: 1, color: c.text }} numberOfLines={1}>
            {t("invite")}
          </T>
          <T variant="subhead" style={{ color: c.accentText, fontFamily: rtl ? fonts.arabic[600] : fonts.sans[600] }}>
            {t("inviteGo")}
          </T>
          <Chevron size={18} color={c.accentText} strokeWidth={2} />
        </Press>
      ) : null}

      <View style={{ paddingHorizontal: GUTTER, gap: 16 }}>
        <TodayCaseCard />
        <ExperimentCard />
        <PatternCard />
      </View>
      {experiment ? null : <CheckInCard />}
      <PlanCard />

      <View style={{ paddingHorizontal: GUTTER, gap: 10, marginTop: 20 }}>
        <T variant="title2" accessibilityRole="header">
          {total && done >= total ? t("todayDone") : t("today")}
        </T>
        {total ? <TodayStrip done={done} total={total} /> : null}
      </View>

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

/** Today's set at a glance: one line that fills as lessons are read, and "2 of 5 lessons". The set ends. */
function TodayStrip({ done, total }: { done: number; total: number }) {
  const { c } = useTheme();
  const t = useT("mobile.learn.home");
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }} accessible accessibilityLabel={`${t("today")}: ${t("todayCount", { done, total })}`} testID="today-strip">
      <View style={{ flex: 1, height: 3, borderRadius: 1.5, backgroundColor: c.surfaceSunken, overflow: "hidden" }}>
        <View style={{ width: `${(Math.min(done, total) / total) * 100}%`, height: "100%", borderRadius: 1.5, backgroundColor: c.text }} />
      </View>
      <T variant="footnote" tone="secondary" style={{ fontVariant: ["tabular-nums"] }}>
        {t("todayCount", { done, total })}
      </T>
    </View>
  );
}
