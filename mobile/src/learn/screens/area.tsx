import { ScrollView, useWindowDimensions, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookOpen } from "lucide-react-native";
import { areaProgress } from "../../../../src/lib/learn/path";
import { tracksIn } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { GUTTER, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { Card, StatRow } from "../../ui/primitives";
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
 * (the framework's high level), and its sub-skills as one list, each with its
 * level and next step.
 */
export function AreaScreen() {
  const { areaKey } = useLocalSearchParams<{ areaKey: string }>();
  const area = areaByKey(String(areaKey ?? ""));
  const { c, dark } = useTheme();
  const { dir, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.area");
  const insets = useSafeAreaInsets();
  const barSpace = useScreenBarSpace();
  const { width } = useWindowDimensions();
  const { progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - GUTTER * 2;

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
    { value: n(area.subSkills.length), label: t("subSkills") },
    { value: n(p.learned), label: t("learned") },
    { value: n(p.proficient), label: t("proficient") },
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
          <Card style={{ gap: 18 }}>
            <StatRow stats={stats} />
            <ProgressBar progress={p.share} color={inkOf(look.tone, c)} track={c.surfaceSunken} />
          </Card>

          {next ? (
            <Button variant="primary" icon={BookOpen} label={t("next", { skill: nextName })} onPress={() => router.push(`/lesson/${next.skill}`)} full testID="area-next" />
          ) : p.total === 0 ? (
            <T variant="callout" tone="secondary">
              {t("soonBody")}
            </T>
          ) : null}

          {/* What great looks like: the framework's own words */}
          <View style={{ gap: 8, marginTop: 12 }}>
            <SectionTitle>{t("great")}</SectionTitle>
            <T variant="body" tone="secondary">
              {tx(area.highLevel)}
            </T>
          </View>

          <SectionTitle style={{ marginTop: 12 }}>{t("skills")}</SectionTitle>
          <Card padded={false}>
            {area.subSkills.map((s, i) => (
              <SubSkillRow key={s.key} sub={s} areaKey={area.key} first={i === 0} />
            ))}
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}
