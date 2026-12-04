import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookOpen } from "lucide-react-native";
import { areaProgress } from "../../../../src/lib/learn/path";
import { tracksIn } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { fonts, lift, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { T } from "../../ui/text";
import { areaByKey, areaLook } from "../areas";
import { AreaAvatar, ScreenBar, SectionTitle, ToneFill, useTx } from "../parts";
import { SubSkillRow } from "../skill-parts";
import { useLearn } from "../state";
import { ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";

/**
 * A skill area, like a profile: its avatar inside a ring of progress and the
 * numbers that matter (skills, learned, at Proficient or above), the
 * framework's name and description, the next lesson, "What great looks like"
 * (the framework's high level) on the area's tone, and its sub-skills, each
 * with its level and next step.
 */
export function AreaScreen() {
  const { areaKey } = useLocalSearchParams<{ areaKey: string }>();
  const area = areaByKey(String(areaKey ?? ""));
  const { c, dark } = useTheme();
  const { dir, rtl, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.area");
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - 32;

  if (!area) {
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

  const p = areaProgress(progress, area.key);
  const look = areaLook(area.key);
  const next = tracksIn(area.key).find((tr) => !progress.seen[tr.skill]);
  const nextName = next ? tx(area.subSkills.find((s) => s.key === next.skill)?.name) : "";
  const stats = [
    { value: area.subSkills.length, label: t("subSkills") },
    { value: p.learned, label: t("learned") },
    { value: p.proficient, label: t("proficient") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-area">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar title={tx(area.name)} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 18, paddingTop: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
            <AreaAvatar areaKey={area.key} size={84} progress={p.share} />
            <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-around" }}>
              {stats.map((s) => (
                <View key={s.label} style={{ alignItems: "center", gap: 2, flex: 1 }} accessible accessibilityLabel={`${n(s.value)} ${s.label}`}>
                  <T variant="title2" latin style={{ fontFamily: fonts.sans[800], fontVariant: ["tabular-nums"] }}>
                    {n(s.value)}
                  </T>
                  <T variant="footnote" tone="secondary" align="center" numberOfLines={1}>
                    {s.label}
                  </T>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 6 }}>
            <T variant="title" accessibilityRole="header">
              {tx(area.name)}
            </T>
            <T variant="body" tone="secondary">
              {tx(area.description)}
            </T>
          </View>

          {next ? (
            <Button variant="primary" size="md" icon={BookOpen} label={t("next", { skill: nextName })} onPress={() => router.push(`/lesson/${next.skill}`)} full testID="area-next" />
          ) : p.total === 0 ? (
            <T variant="callout" tone="secondary">
              {t("soonBody")}
            </T>
          ) : null}

          <View style={[{ borderRadius: radius.card, backgroundColor: tone(look.tone).via }, lift("raised", c, tone(look.tone).glow)]}>
            <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
              <ToneFill tone={look.tone} />
            </View>
            <View style={{ padding: 22, gap: 10 }}>
              <T variant="label" style={{ color: ON_TONE.soft }}>
                {t("great")}
              </T>
              <T variant="bodyStrong" style={{ color: ON_TONE.text, fontSize: 18, lineHeight: rtl ? 31 : 27 }}>
                {tx(area.highLevel)}
              </T>
            </View>
          </View>

          <SectionTitle style={{ marginTop: 6 }}>{t("skills")}</SectionTitle>
          <View style={{ gap: 10 }}>
            {area.subSkills.map((s) => (
              <SubSkillRow key={s.key} sub={s} areaKey={area.key} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
