import * as React from "react";
import { View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowDown, Target } from "lucide-react-native";
import { LESSONS, bookOf, type Lesson } from "../../../../src/lib/learn";
import { dueReviews } from "../../../../src/lib/learn/feed";
import { useLocale, useT } from "../../i18n";
import { lift, palette, useTheme } from "../../theme";
import { Pager } from "../../deck/pager";
import type { PagerHandle } from "../../deck/pager-context";
import { Slide } from "../../deck/slide";
import { Button } from "../../ui/button";
import { DrawnCheck } from "../../ui/motion";
import { T } from "../../ui/text";
import { PracticeCard } from "../practice";
import { useLearn } from "../state";
import { useTabBarSpace } from "../tab-bar";

interface Item {
  lesson: Lesson;
  review: boolean;
}

/**
 * Practice: reviews that are due come first, then the questions of lessons
 * read but not yet practised, one full card at a time in the deck's vertical
 * pager. The list is taken when the tab opens, so answering never reshuffles
 * it; it ends with a quiet "That's all for now". With nothing to practise, a
 * friendly empty state points back to today's lessons.
 */
export function PracticeTab() {
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const t = useT("mobile.learn.practiceTab");
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const { progress, today, answers } = useLearn();
  const pager = React.useRef<PagerHandle>(null);
  const [index, setIndex] = React.useState(0);

  const build = React.useCallback((): { id: number; items: Item[] } => {
    const due = dueReviews(progress, today).map((lesson) => ({ lesson, review: true }));
    const fresh = LESSONS.filter((l) => progress.seen[l.id] && !progress.reviews[l.id]).map((lesson) => ({ lesson, review: false }));
    return { id: Date.now(), items: [...due, ...fresh] };
  }, [progress, today]);
  const [queue, setQueue] = React.useState(build);
  // A fresh list each time the tab is opened (what was answered is gone; anything newly due appears).
  const buildRef = React.useRef(build);
  buildRef.current = build;
  useFocusEffect(
    React.useCallback(() => {
      setQueue(buildRef.current());
      setIndex(0);
    }, []),
  );

  const items = queue.items;
  const top = insets.top + 76;

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-practice">
      <StatusBar style={dark ? "light" : "dark"} />
      <View style={{ position: "absolute", top: insets.top + 12, left: 20, right: 20, zIndex: 2, gap: 2 }}>
        <T variant="title" accessibilityRole="header">
          {t("title")}
        </T>
        {items.length ? (
          <T variant="subhead" tone="secondary">
            {t("count", { count: items.length })}
          </T>
        ) : null}
      </View>

      {items.length ? (
        <View style={{ flex: 1, marginBottom: bottom - 16 }}>
          <Pager key={queue.id} ref={pager} cards={{ top }} onIndexChange={setIndex} testID="practice-pager">
            {[
              ...items.map((it, i) => (
                <Slide key={`${it.lesson.id}`} tone="paper" inactive={i !== index} contentStyle={{ padding: 20, gap: 18 }}>
                  <PracticeCard lesson={it.lesson} book={bookOf(it.lesson)} review={it.review} variant="page" answered={answers[it.lesson.id]} />
                  {answers[it.lesson.id] !== undefined ? (
                    <View style={{ marginTop: "auto", paddingTop: 8 }}>
                      <Button variant="secondary" size="md" icon={ArrowDown} label={t("next")} onPress={() => pager.current?.goTo(i + 1)} full />
                    </View>
                  ) : null}
                </Slide>
              )),
              <Slide key="done" tone="paper" inactive={index !== items.length} contentStyle={{ padding: 24, alignItems: "center", justifyContent: "center", gap: 14 }}>
                <View style={[{ width: 72, height: 72, borderRadius: 36, backgroundColor: c.accent, alignItems: "center", justifyContent: "center" }, lift("glow", c)]}>
                  {index === items.length ? <DrawnCheck size={40} color="#FFFFFF" strokeWidth={3} duration={420} /> : null}
                  <View style={{ position: "absolute", top: 4, end: 4, width: 14, height: 14, borderRadius: 7, backgroundColor: palette.coral, borderWidth: 3, borderColor: c.surface }} />
                </View>
                <T variant="displaySm" align="center" accessibilityRole="header">
                  {t("doneTitle")}
                </T>
                <T variant="callout" tone="secondary" align="center" style={{ maxWidth: 300 }}>
                  {t("doneBody")}
                </T>
              </Slide>,
            ]}
          </Pager>
        </View>
      ) : (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, paddingBottom: bottom, gap: 14 }} testID="practice-empty">
          <View style={[{ width: 84, height: 84, borderRadius: 42, backgroundColor: c.accentSubtle, alignItems: "center", justifyContent: "center" }]}>
            <Target size={38} color={c.accentText} strokeWidth={1.8} />
          </View>
          <T variant="displaySm" align="center" accessibilityRole="header">
            {t("emptyTitle")}
          </T>
          <T variant="callout" tone="secondary" align="center" style={{ maxWidth: 320 }}>
            {t("emptyBody")}
          </T>
          <Button variant="action" size="md" label={t("emptyCta")} onPress={() => router.navigate("/")} style={{ marginTop: 6, alignSelf: "center" }} />
        </View>
      )}
    </View>
  );
}
