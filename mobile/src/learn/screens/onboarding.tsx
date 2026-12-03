import * as React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, ArrowRight, Check, KeyRound, X } from "lucide-react-native";
import { GOALS, ROLES, type GoalKey, type RoleKey } from "../../../../src/lib/learn";
import { DAILY_OPTIONS } from "../../../../src/lib/learn/feed";
import { useLocale, useT } from "../../i18n";
import { alpha, fonts, HIT, lift, radius, useTheme } from "../../theme";
import { haptic } from "../../lib/haptics";
import { Glass } from "../../deck/chrome";
import { Symbol } from "../../ui/brand";
import { Button } from "../../ui/button";
import { Entrance } from "../../ui/motion";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { useTx } from "../parts";
import { useLearn, useLearnActions } from "../state";

const STEPS = 3;

/**
 * First run, three quick steps, all skippable: what you do (one role), what
 * you want to get better at (one or more goals), and how many lessons a day
 * (3, 5 or 8; five by default). Saved on the device. With `?edit=1` (from
 * You) it opens on the current answers and returns there.
 *
 * Candidates who came for an assessment have a way out on the first step:
 * "I have an invitation".
 */
export function Onboarding() {
  const { c, dark } = useTheme();
  const { dir, rtl, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.onboarding");
  const tc = useT("mobile.learn.common");
  const insets = useSafeAreaInsets();
  const { edit } = useLocalSearchParams<{ edit?: string }>();
  const editing = edit === "1";
  const { profile } = useLearn();
  const actions = useLearnActions();
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState<RoleKey | null>(profile.role);
  const [goals, setGoals] = React.useState<GoalKey[]>(profile.goals);
  const [daily, setDaily] = React.useState<number>(profile.daily);
  const [barH, setBarH] = React.useState(120);
  const scroll = React.useRef<React.ComponentRef<typeof ScrollView>>(null);

  const finish = (skip?: boolean) => {
    actions.setProfile(skip ? { onboarded: true } : { role, goals, daily, onboarded: true });
    haptic.success();
    if (editing && router.canGoBack()) router.back();
    else router.replace("/");
  };
  const next = () => {
    if (step === 1 && !goals.length) {
      haptic.boundary();
      return;
    }
    if (step < STEPS - 1) {
      haptic.select();
      setStep(step + 1);
      scroll.current?.scrollTo({ y: 0, animated: false });
    } else finish();
  };
  const back = () => {
    if (step > 0) setStep(step - 1);
    else if (editing) router.back();
  };

  const from = (rtl ? -1 : 1) * 24;
  const Back = rtl ? ArrowRight : ArrowLeft;

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-onboarding">
      <StatusBar style={dark ? "light" : "dark"} />
      {/* Night's soft violet light from the top. */}
      <LinearGradient pointerEvents="none" colors={[alpha(c.accent, dark ? 0.32 : 0.16), alpha(c.accent, 0)]} locations={[0, 0.55]} style={StyleSheet.absoluteFill} />

      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View style={{ width: HIT }}>
          {step > 0 || editing ? (
            <Press onPress={back} accessibilityLabel={tc("back")} depth={0.92} style={{ width: HIT, height: HIT, borderRadius: HIT / 2, alignItems: "center", justifyContent: "center" }}>
              {step === 0 && editing ? <X size={22} color={c.text} /> : <Back size={22} color={c.text} strokeWidth={2.2} />}
            </Press>
          ) : null}
        </View>
        <View style={{ flex: 1, flexDirection: "row", gap: 6 }} accessible accessibilityRole="progressbar" accessibilityLabel={t("step", { n: step + 1, total: STEPS })}>
          {Array.from({ length: STEPS }, (_, i) => (
            <View key={i} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= step ? c.accent : c.hairlineStrong }} />
          ))}
        </View>
        <View style={{ minWidth: HIT, alignItems: "flex-end" }}>
          {!editing ? (
            <Press onPress={() => finish(true)} accessibilityLabel={t("skip")} depth={0.95} testID="onboarding-skip" style={{ minHeight: HIT, paddingHorizontal: 10, justifyContent: "center" }}>
              <T variant="subhead" tone="secondary">
                {t("skip")}
              </T>
            </Press>
          ) : null}
        </View>
      </View>

      <ScrollView ref={scroll} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: barH + 24, width: "100%", maxWidth: 560, alignSelf: "center" }} showsVerticalScrollIndicator={false}>
        {step === 0 ? (
          <Entrance key="s0" x={from} style={{ gap: 22 }}>
            {!editing ? (
              <View style={{ gap: 14 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <Symbol size={34} />
                  <T variant="label" tone="accentText">
                    {t("eyebrow")}
                  </T>
                </View>
                <T variant="display">{t("hero")}</T>
              </View>
            ) : (
              <T variant="display">{t("editTitle")}</T>
            )}
            <Heading title={t("roleTitle")} body={t("roleBody")} />
            <View style={{ gap: 8 }} accessibilityRole="radiogroup">
              {ROLES.map((r) => (
                <OptionRow key={r.key} label={tx(r.label)} selected={role === r.key} onPress={() => setRole(role === r.key ? null : r.key)} radio />
              ))}
            </View>
            {!editing ? (
              <Press onPress={() => router.push("/invite")} depth={0.97} accessibilityLabel={t("invite")} testID="onboarding-invite" style={{ flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "center", minHeight: HIT, paddingHorizontal: 14, marginTop: 4 }}>
                <KeyRound size={16} color={c.accentText} strokeWidth={2.2} />
                <T variant="subhead" tone="accentText">
                  {t("invite")}
                </T>
              </Press>
            ) : null}
          </Entrance>
        ) : step === 1 ? (
          <Entrance key="s1" x={from} style={{ gap: 22 }}>
            <Heading title={t("goalsTitle")} body={t("goalsBody")} large />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
              {GOALS.map((g) => {
                const on = goals.includes(g.key);
                return <GoalChip key={g.key} label={tx(g.label)} selected={on} onPress={() => setGoals(on ? goals.filter((x) => x !== g.key) : [...goals, g.key])} />;
              })}
            </View>
          </Entrance>
        ) : (
          <Entrance key="s2" x={from} style={{ gap: 22 }}>
            <Heading title={t("dailyTitle")} body={t("dailyBody")} large />
            <View style={{ gap: 12 }} accessibilityRole="radiogroup">
              {DAILY_OPTIONS.map((d) => {
                const on = daily === d;
                return (
                  <Press
                    key={d}
                    onPress={() => {
                      haptic.select();
                      setDaily(d);
                    }}
                    depth={0.98}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on, checked: on }}
                    accessibilityLabel={`${t("dailyCount", { count: d })}. ${t(`daily${d}`)}. ${t("dailyMinutes", { count: d * 2 })}`}
                    testID={`daily-${d}`}
                    style={[{ flexDirection: "row", alignItems: "center", gap: 16, padding: 18, borderRadius: radius.card, backgroundColor: on ? c.accent : c.surface, borderWidth: on ? 0 : 1, borderColor: c.hairline }, on ? lift("glow", c) : lift("card", c)]}
                  >
                    <T latin style={{ fontFamily: fonts.sans[800], fontSize: 40, lineHeight: 44, letterSpacing: -1.2, color: on ? c.actionText : c.accentText, width: 46, textAlign: "center", fontVariant: ["tabular-nums"] }}>
                      {n(d)}
                    </T>
                    <View style={{ flex: 1, gap: 2 }}>
                      <T variant="headline" style={{ color: on ? c.actionText : c.text }}>
                        {t(`daily${d}`)}
                      </T>
                      <T variant="footnote" style={{ color: on ? "rgba(255,255,255,0.85)" : c.secondary }}>
                        {`${t("dailyCount", { count: d })} · ${t("dailyMinutes", { count: d * 2 })}`}
                      </T>
                    </View>
                    <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: on ? 0 : 1.5, borderColor: c.hairlineStrong, backgroundColor: on ? "#FFFFFF" : "transparent", alignItems: "center", justifyContent: "center" }}>
                      {on ? <Check size={16} color={c.accent} strokeWidth={3} /> : null}
                    </View>
                  </Press>
                );
              })}
            </View>
          </Entrance>
        )}
      </ScrollView>

      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0 }} onLayout={(e) => setBarH(e.nativeEvent.layout.height)}>
        <Glass edge="top" style={{ paddingTop: 14, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 14) + 6 }}>
          <View style={{ width: "100%", maxWidth: 560, alignSelf: "center", gap: 8 }}>
            {step === 1 && !goals.length ? (
              <T variant="footnote" tone="tertiary" align="center" accessibilityLiveRegion="polite">
                {t("goalsNeed")}
              </T>
            ) : null}
            <Button
              variant="primary"
              label={step === STEPS - 1 ? (editing ? tc("save") : t("start")) : t("next")}
              onPress={next}
              disabled={step === 1 && !goals.length}
              iconEnd={step < STEPS - 1 ? (rtl ? ArrowLeft : ArrowRight) : undefined}
              full
              testID="onboarding-next"
            />
          </View>
        </Glass>
      </View>
    </View>
  );
}

function Heading({ title, body, large }: { title: string; body: string; large?: boolean }) {
  return (
    <View style={{ gap: 8 }}>
      <T variant={large ? "display" : "title2"} accessibilityRole="header">
        {title}
      </T>
      <T variant="body" tone="secondary">
        {body}
      </T>
    </View>
  );
}

/** A role: a row with a round mark that fills violet when chosen. */
function OptionRow({ label, selected, onPress, radio }: { label: string; selected: boolean; onPress: () => void; radio?: boolean }) {
  const { c } = useTheme();
  return (
    <Press
      onPress={() => {
        haptic.select();
        onPress();
      }}
      depth={0.985}
      accessibilityRole={radio ? "radio" : "checkbox"}
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={label}
      style={{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 54, paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.field, backgroundColor: selected ? c.accentSubtle : c.surface, borderWidth: 1.5, borderColor: selected ? c.accent : "transparent" }}
    >
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: selected ? 6 : 1.5, borderColor: selected ? c.accent : c.hairlineStrong, backgroundColor: selected ? "#FFFFFF" : "transparent" }} />
      <T variant="callout" style={{ flex: 1 }}>
        {label}
      </T>
    </Press>
  );
}

/** A goal: a pill that turns violet with a check when chosen (several can be). */
function GoalChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Press
      onPress={() => {
        haptic.select();
        onPress();
      }}
      depth={0.96}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      style={[{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 48, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: selected ? c.accent : c.surface, borderWidth: 1, borderColor: selected ? c.accent : c.hairline }, selected ? lift("glow", c) : null]}
    >
      {selected ? <Check size={16} color={c.actionText} strokeWidth={3} /> : null}
      <T variant="subhead" style={{ color: selected ? c.actionText : c.text }}>
        {label}
      </T>
    </Press>
  );
}
