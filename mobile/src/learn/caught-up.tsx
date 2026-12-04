import * as React from "react";
import { View } from "react-native";
import { useT } from "../i18n";
import { lift, palette, radius, useTheme } from "../theme";
import { Button } from "../ui/button";
import { DrawnCheck, Entrance } from "../ui/motion";
import { T } from "../ui/text";

/**
 * The end of a daily set: a check that draws itself, "x of N today", and
 * three choices, none of them pushed: keep going (one more page, only if
 * there are lessons left), explore the skills, or open the library. The feed
 * stops here; going further is the person's choice.
 */
export const CaughtUpCard = React.memo(function CaughtUpCard({ done, total, more, onKeepGoing, onSkills, onLibrary }: { done: number; total: number; more: boolean; onKeepGoing: () => void; onSkills: () => void; onLibrary: () => void }) {
  const { c } = useTheme();
  const t = useT("mobile.learn.caughtUp");
  const all = total === 0;
  return (
    <View testID="caught-up" style={[{ marginHorizontal: 12, backgroundColor: c.surface, borderRadius: radius.card, paddingHorizontal: 22, paddingTop: 28, paddingBottom: 20, alignItems: "center", gap: 16 }, lift("card", c)]}>
      <View style={[{ width: 72, height: 72, borderRadius: 36, backgroundColor: c.accent, alignItems: "center", justifyContent: "center" }, lift("glow", c)]}>
        <DrawnCheck size={40} color="#FFFFFF" strokeWidth={3} delay={150} duration={420} />
        <View style={{ position: "absolute", top: 4, end: 4, width: 14, height: 14, borderRadius: 7, backgroundColor: palette.coral, borderWidth: 3, borderColor: c.surface }} />
      </View>
      <Entrance delay={120} y={8} style={{ alignItems: "center", gap: 8 }}>
        <T variant="displaySm" align="center" accessibilityRole="header">
          {all ? t("allTitle") : done >= total ? t("title") : t("titleOpen")}
        </T>
        {!all ? (
          <View style={{ alignItems: "center", gap: 10 }}>
            <T variant="subhead" tone="secondary" align="center">
              {t("count", { done, total })}
            </T>
            <View style={{ flexDirection: "row", gap: 5 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {Array.from({ length: total }, (_, i) => (
                <View key={i} style={{ width: 22, height: 5, borderRadius: 3, backgroundColor: i < done ? c.accent : c.hairlineStrong }} />
              ))}
            </View>
          </View>
        ) : null}
        <T variant="callout" tone="secondary" align="center" style={{ maxWidth: 320, marginTop: 2 }}>
          {all ? t("allBody") : more ? t("body") : t("bodyEnd")}
        </T>
      </Entrance>
      <View style={{ alignSelf: "stretch", gap: 10, marginTop: 4 }}>
        {more ? <Button variant="action" size="md" label={t("keepGoing")} onPress={onKeepGoing} full testID="keep-going" /> : null}
        <Button variant={more ? "secondary" : "action"} size="md" label={t("skills")} onPress={onSkills} full testID="caught-up-skills" />
        <Button variant="ghost" size="md" label={t("library")} onPress={onLibrary} full testID="caught-up-library" />
      </View>
    </View>
  );
});
