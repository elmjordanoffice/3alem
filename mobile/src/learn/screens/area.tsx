import { ScrollView, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookOpen } from "lucide-react-native";
import { areaProgress } from "../../../../src/lib/learn/path";
import { tracksIn } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { lift, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { T } from "../../ui/text";
import { areaByKey, areaLook } from "../areas";
import { Motif } from "../motif";
import { ProgressBar, ScreenBar, SectionTitle, useScreenBarSpace, useTx } from "../parts";
import { SubSkillRow } from "../skill-parts";
import { useLearn } from "../state";
import { inkOf, ON_TONE, tone } from "../tones";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * A skill area: its flat hue and motif with the framework's name and
 * description, the numbers that matter (skills, learned, at Proficient or
 * above) over a bar of progress, the next lesson, "What great looks like"
 * (the framework's high level) set as a quote, and its sub-skills, each with
 * its level and next step.
 */
export function AreaScreen() {
  const { areaKey } = useLocalSearchParams<{ areaKey: string }>();
  const area = areaByKey(String(areaKey ?? ""));
  const { c, dark } = useTheme();
  const { dir, rtl, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.area");
  const insets = useSafeAreaInsets();
  const barSpace = useScreenBarSpace();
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
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScreenBar />
      <ScrollView contentContainerStyle={{ paddingTop: barSpace, paddingBottom: insets.bottom + 32, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 16, paddingTop: 0 }}>
          {/* The area: its flat hue and motif, its name and what it covers */}
          <View style={{ borderRadius: radius.card, backgroundColor: tone(look.tone).fill, overflow: "hidden", padding: 22, paddingTop: 28, gap: 8 }}>
            <Motif hue={look.tone} size={Math.round(colW * 0.4)} />
            <View style={{ height: Math.round(colW * 0.34) }} />
            <T variant="title" accessibilityRole="header" style={{ color: ON_TONE.text }}>
              {tx(area.name)}
            </T>
            <T variant="callout" style={{ color: ON_TONE.reading }}>
              {tx(area.description)}
            </T>
          </View>

          {/* Where you are in it */}
          <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 16, gap: 14 }, lift("card", c)]}>
            <View style={{ flexDirection: "row" }}>
              {stats.map((s) => (
                <View key={s.label} style={{ alignItems: "center", gap: 2, flex: 1 }} accessible accessibilityLabel={`${n(s.value)} ${s.label}`}>
                  <T variant="displayMd" latin style={{ fontVariant: ["tabular-nums"] }}>
                    {n(s.value)}
                  </T>
                  <T variant="footnote" tone="secondary" align="center" numberOfLines={1}>
                    {s.label}
                  </T>
                </View>
              ))}
            </View>
            <ProgressBar progress={p.share} color={inkOf(look.tone, c)} track={c.surfaceSunken} height={6} />
          </View>

          {next ? (
            <Button variant="primary" size="md" icon={BookOpen} label={t("next", { skill: nextName })} onPress={() => router.push(`/lesson/${next.skill}`)} full testID="area-next" />
          ) : p.total === 0 ? (
            <T variant="callout" tone="secondary">
              {t("soonBody")}
            </T>
          ) : null}

          {/* What great looks like: the framework's own words, set as a quote */}
          <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 20, gap: 10, borderStartWidth: 3, borderStartColor: inkOf(look.tone, c) }, lift("card", c)]}>
            <T variant="label" style={{ color: inkOf(look.tone, c) }}>
              {t("great")}
            </T>
            <T variant="displaySm" style={{ fontSize: rtl ? 19 : 19, lineHeight: rtl ? 33 : 26 }}>
              {tx(area.highLevel)}
            </T>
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
