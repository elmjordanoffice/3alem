import * as React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { Check, ChevronLeft, ChevronRight } from "lucide-react-native";
import { lessonById, type Lesson } from "../../../src/lib/learn";
import { pendingCheckIn, type Reflection } from "../../../src/lib/learn/feed";
import { skillStatus } from "../../../src/lib/learn/path";
import { areaOf, levelName, subSkillOf, trackOf } from "../../../src/lib/learn/skills";
import { useLocale, useT } from "../i18n";
import { haptic } from "../lib/haptics";
import { GUTTER, lift, radius, useTheme } from "../theme";
import { Button } from "../ui/button";
import { Press } from "../ui/press";
import { hairline } from "../ui/primitives";
import { T } from "../ui/text";
import { AreaAvatar, useTx } from "./parts";
import { useLearn, useLearnActions } from "./state";

/**
 * Home's card for a plan from an assessment (D-076): the skills to work on
 * next and how far each has come, until all of them reach Proficient
 * practice; then a short "done" with the way to clear it.
 */
export function PlanCard() {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.plan");
  const { profile, progress } = useLearn();
  const actions = useLearnActions();
  const plan = profile.plan ?? [];
  if (!plan.length) return null;
  const rows = plan.map((k) => ({ key: k, sub: subSkillOf(k), area: areaOf(k), st: skillStatus(progress, k) }));
  const done = rows.every((r) => r.st.level >= 3);
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <View style={[{ marginHorizontal: GUTTER, borderRadius: radius.card, backgroundColor: c.surface, padding: 20, paddingBottom: 8 }, lift("card", c)]} testID="plan-card">
      <View style={{ gap: 2, marginBottom: 10 }}>
        <T variant="headline" accessibilityRole="header">
          {done ? t("doneTitle") : t("cardTitle")}
        </T>
        <T variant="footnote" tone="secondary">
          {done ? t("doneBody") : t("eyebrow")}
        </T>
      </View>
      {rows.map(({ key, sub, area, st }) =>
        sub && area ? (
          <Press
            key={key}
            onPress={() => router.push(`/skill/${key}`)}
            depth={0.98}
            accessibilityLabel={`${tx(sub.name)}. ${st.level ? tx(levelName(st.level)) : st.learned ? t("learned") : t("new")}`}
            style={{ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 52, borderTopWidth: hairline, borderColor: c.hairline }}
          >
            <AreaAvatar areaKey={area.key} size={30} />
            <T variant="subhead" numberOfLines={1} style={{ flex: 1 }}>
              {tx(sub.name)}
            </T>
            {st.level >= 3 ? <Check size={16} color={c.success} strokeWidth={2.8} /> : null}
            <T variant="footnote" tone="secondary" numberOfLines={1}>
              {st.level ? tx(levelName(st.level)) : st.learned ? t("learned") : t("new")}
            </T>
            <Chevron size={16} color={c.tertiary} strokeWidth={2.2} />
          </Press>
        ) : null,
      )}
      {done ? (
        <View style={{ paddingTop: 12, paddingBottom: 12, borderTopWidth: hairline, borderColor: c.hairline }}>
          <Button variant="secondary" size="md" label={t("clear")} onPress={() => actions.setPlan([])} full testID="plan-clear" />
        </View>
      ) : null}
    </View>
  );
}

/** What you were going to try: the skill's name for a skill lesson, else the lesson's title; and the apply slide's own words. */
function tryOf(id: string, lesson: Lesson) {
  const apply = lesson.slides.find((s) => s.kind === "apply");
  return { what: subSkillOf(id)?.name ?? lesson.title, how: apply && "body" in apply ? apply.body : undefined };
}

/**
 * "Did you try it?": on a later day, Home asks how an idea went after "I'll
 * try it" (one at a time, for a week, never with a notification). Answering
 * is a moment of reflection, which is what moves an idea into habit; the
 * answer stays on the phone.
 */
export function CheckInCard() {
  const { c } = useTheme();
  const tx = useTx();
  const t = useT("mobile.learn.checkIn");
  const { progress, today } = useLearn();
  const actions = useLearnActions();
  const pending = React.useMemo(() => pendingCheckIn(progress, today), [progress, today]);
  // The thank-you stays until Home is next opened, after the answer has closed the check-in.
  const [answered, setAnswered] = React.useState<{ id: string; how: Reflection } | null>(null);
  const id = answered?.id ?? pending?.lessonId;
  const lesson = id ? (trackOf(id)?.lesson ?? lessonById(id)) : undefined;
  if (!id || !lesson) return null;

  const answer = (how: Reflection) => {
    setAnswered({ id, how });
    actions.reflect(id, how);
  };
  const tried = tryOf(id, lesson);
  const thanks = answered ? t(answered.how === "helped" ? "thanksHelped" : answered.how === "partly" ? "thanksPartly" : "thanksNotYet") : null;

  return (
    <View style={[{ marginHorizontal: GUTTER, borderRadius: radius.card, backgroundColor: c.surface, padding: 20, gap: 8 }, lift("card", c)]} testID="check-in" accessibilityLiveRegion="polite">
      <T variant="footnote" tone="secondary">
        {t("eyebrow")}
      </T>
      <T variant="headline">{t("question", { what: tx(tried.what) })}</T>
      {tried.how && !thanks ? (
        <T variant="footnote" tone="secondary" numberOfLines={3}>
          {tx(tried.how)}
        </T>
      ) : null}
      {thanks ? (
        <T variant="subhead" tone="secondary" testID="check-in-thanks">
          {thanks}
        </T>
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
          <Answer label={t("helped")} onPress={() => answer("helped")} testID="check-in-helped" />
          <Answer label={t("partly")} onPress={() => answer("partly")} testID="check-in-partly" />
          <Answer label={t("notYet")} onPress={() => answer("not-yet")} testID="check-in-not-yet" />
        </View>
      )}
    </View>
  );
}

/** An answer: a small button with a fine edge. */
function Answer({ label, onPress, testID }: { label: string; onPress: () => void; testID: string }) {
  const { c } = useTheme();
  return (
    <Press
      onPress={() => {
        haptic.success();
        onPress();
      }}
      depth={0.96}
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}
      style={{ minHeight: 44, paddingHorizontal: 16, borderRadius: radius.control, borderWidth: 1, borderColor: c.hairlineStrong, justifyContent: "center" }}
    >
      <T variant="subhead" align="center">
        {label}
      </T>
    </Press>
  );
}
