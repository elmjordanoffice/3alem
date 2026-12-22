import * as React from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronLeft, ChevronRight } from "lucide-react-native";
import { goalsForFocus, skillStatus } from "../../../../src/lib/learn/path";
import { PLAN_PARAM, cleanPlan } from "../../../../src/lib/learn/plan";
import { areaOf, levelName, subSkillOf, trackOf } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { haptic } from "../../lib/haptics";
import { GUTTER, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { Card, hairline } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { areaLook } from "../areas";
import { AreaAvatar, ScreenBar, useFamily, useScreenBarSpace, useTx } from "../parts";
import { useLearn, useLearnActions } from "../state";
import { inkOf } from "../tones";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * A learning plan from an Aalim assessment, opened from the link or QR code on
 * the desktop app's results (`aalim://plan?s=…`, or https://<host>/plan?s=…
 * once app links are set up). It names the skills to work on next and, with
 * one tap, puts them first on the path. The link holds skill keys only, so
 * nothing else about the person's results reaches the phone.
 */
export function PlanScreen() {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const raw = params[PLAN_PARAM];
  const skills = React.useMemo(() => cleanPlan(Array.isArray(raw) ? raw.join(",") : raw), [raw]);
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const t = useT("mobile.learn.plan");
  const insets = useSafeAreaInsets();
  const barSpace = useScreenBarSpace();
  const { width } = useWindowDimensions();
  const { profile, ready } = useLearn();
  const actions = useLearnActions();
  const colW = Math.min(width, FEED_MAX) - GUTTER * 2;
  const current = (profile.plan ?? []).join(",") === skills.join(",") && skills.length > 0;
  const [taken, setTaken] = React.useState(false);

  const take = () => {
    actions.setPlan(skills);
    // Arriving straight from the link on a new phone: the plan answers what onboarding would ask, so go straight in.
    if (!profile.onboarded) {
      const areas = [...new Set(skills.map((k) => areaOf(k)?.key).filter((k): k is string => Boolean(k)))];
      actions.setProfile({ onboarded: true, goals: goalsForFocus(areas) });
    }
    haptic.success();
    setTaken(true);
    setTimeout(() => router.replace("/"), 650);
  };
  const leave = () => (router.canGoBack() ? router.back() : router.replace(profile.onboarded ? "/" : "/onboarding"));

  if (!ready) return <View style={{ flex: 1, backgroundColor: c.canvas }} />;

  if (!skills.length) {
    return (
      <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-plan">
        <Ambient />
        <StatusBar style={dark ? "light" : "dark"} />
        <ScreenBar onBack={leave} />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 16 }}>
          <T variant="headline" align="center">
            {t("invalid")}
          </T>
          <T variant="body" tone="secondary" align="center">
            {t("invalidBody")}
          </T>
          <Button variant="secondary" label={t("home")} onPress={() => router.replace(profile.onboarded ? "/" : "/onboarding")} />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-plan">
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar onBack={leave} />
      <ScrollView contentContainerStyle={{ paddingTop: barSpace, paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 24 }}>
          <View style={{ gap: 10 }}>
            <T variant="footnote" tone="secondary">
              {t("eyebrow")}
            </T>
            <T variant="display" accessibilityRole="header">
              {t("title", { count: skills.length })}
            </T>
            <T variant="body" tone="secondary">
              {t("body")}
            </T>
          </View>

          <Card padded={false}>
            {skills.map((key, i) => (
              <PlanSkill key={key} skill={key} index={i} />
            ))}
          </Card>

          <View style={{ gap: 8 }}>
            {current && !taken ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8, justifyContent: "center", minHeight: 44 }} testID="plan-current">
                <Check size={18} color={c.success} strokeWidth={2.6} />
                <T variant="subhead">{t("current")}</T>
              </View>
            ) : (
              <Button variant="primary" label={t("take")} onPress={take} done={taken} full testID="plan-take" />
            )}
            {current && !taken ? (
              <Button
                variant="ghost"
                size="md"
                label={t("clear")}
                onPress={() => {
                  actions.setPlan([]);
                  haptic.select();
                  leave();
                }}
                full
                testID="plan-clear"
              />
            ) : (
              <Button variant="ghost" size="md" label={t("notNow")} onPress={leave} full testID="plan-later" />
            )}
          </View>

          <T variant="footnote" tone="tertiary" align="center">
            {t("privacy")}
          </T>
        </View>
      </ScrollView>
    </View>
  );
}

/** One skill in the plan: its area, its name, the lesson's one-line takeaway and where you are with it. Opens the skill. */
function PlanSkill({ skill, index }: { skill: string; index: number }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.plan");
  const { progress } = useLearn();
  const sub = subSkillOf(skill);
  const area = areaOf(skill);
  const track = trackOf(skill);
  if (!sub || !area || !track) return null;
  const st = skillStatus(progress, skill);
  const ink = inkOf(areaLook(area.key).tone, c);
  const status = st.level ? tx(levelName(st.level)) : st.learned ? t("learned") : t("new");
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <Press
      onPress={() => router.push(`/skill/${skill}`)}
      depth={0.98}
      accessibilityLabel={`${index + 1}. ${tx(sub.name)}, ${tx(area.name)}. ${status}`}
      testID={`plan-skill-${index}`}
      style={{ flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 16, marginHorizontal: 20, borderTopWidth: index ? hairline : 0, borderColor: c.hairline }}
    >
      <AreaAvatar areaKey={area.key} size={40} />
      <View style={{ flex: 1, gap: 3 }}>
        <T variant="footnote" style={{ color: ink, fontFamily: fam(700) }} numberOfLines={1}>
          {tx(area.name)}
        </T>
        <T variant="headline" numberOfLines={2}>
          {tx(sub.name)}
        </T>
        <T variant="footnote" tone="secondary">
          {tx(track.lesson.takeaway)}
        </T>
        <T variant="caption" tone="tertiary" style={{ marginTop: 2 }}>
          {status}
        </T>
      </View>
      <Chevron size={18} color={c.tertiary} strokeWidth={2.2} />
    </Press>
  );
}
