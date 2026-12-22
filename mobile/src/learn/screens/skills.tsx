import * as React from "react";
import { Platform, ScrollView, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { pathAreas } from "../../../../src/lib/learn/path";
import { useLocale, useT } from "../../i18n";
import { GUTTER, useTheme } from "../../theme";
import { Card } from "../../ui/primitives";
import { T } from "../../ui/text";
import { areaByKey } from "../areas";
import { AreaRow } from "../skill-parts";
import { useLearn } from "../state";
import { useTabBarSpace } from "../tab-bar";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * Skills: the eight areas of Aalim's competency framework (the same ones the
 * desktop assessment measures), in the order of the person's path: their
 * focus first, then the rest for their role. One list, a row to an area with
 * its progress; it opens the area's page.
 */
export function Skills() {
  const { c, dark } = useTheme();
  const { dir } = useLocale();
  const t = useT("mobile.learn.skills");
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const { width } = useWindowDimensions();
  const { profile, progress } = useLearn();
  const colW = Math.min(width, FEED_MAX) - GUTTER * 2;
  const areas = React.useMemo(() => pathAreas(profile).map(areaByKey).filter((a): a is NonNullable<typeof a> => Boolean(a)), [profile]);
  const focus = profile.focus ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-skills">
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: bottom, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 12 }}>
          <View style={{ gap: 6, marginBottom: 8 }}>
            <T variant="display" accessibilityRole="header">
              {t("title")}
            </T>
            <T variant="subhead" tone="secondary">
              {t("intro")}
            </T>
          </View>
          <Card padded={false}>
            {areas.map((a, i) => (
              <AreaRow key={a.key} area={a} progress={progress} focus={focus.includes(a.key)} first={i === 0} />
            ))}
          </Card>
        </View>
      </ScrollView>
      {Platform.OS !== "web" && insets.top ? <View style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top, backgroundColor: c.canvas, opacity: 0.94 }} /> : null}
    </View>
  );
}
