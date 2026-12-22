import * as React from "react";
import { View } from "react-native";
import { ShieldCheck, Sparkles, UserCheck } from "lucide-react-native";
import type { Api } from "../api/client";
import type { StartInput, View as V } from "../api/types";
import { useLocale, useT } from "../i18n";
import { radius, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Button } from "../ui/button";
import { Card, CheckRow, hairline, HeroCard, Notice, Segmented } from "../ui/primitives";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { AiSheet } from "./ai-sheet";
import { CvCard, NO_CV, type CvChoice } from "./cv-card";
import { OrgHeader, Screen } from "./scaffold";

type Extra = "1" | "1.25" | "1.5";

/** The invitation: what to expect, how data is used, language, accommodations, consent. */
export function Landing({ v, readCv, onStart }: { v: V<"landing">; readCv: Api["readCv"]; onStart: (o: StartInput) => Promise<void> }) {
  const t = useT("candidate.landing");
  const { locale, setLocale, chosen } = useLocale();
  const { c, largerText, setLargerText } = useTheme();
  const [extraTime, setExtraTime] = React.useState<Extra>("1");
  const [untimed, setUntimed] = React.useState(false);
  const [consent, setConsent] = React.useState(false);
  const [humanReview, setHumanReview] = React.useState(false);
  const [cv, setCv] = React.useState<CvChoice>({ ...NO_CV, keepInvited: Boolean(v.invitedCv) });
  const [aiOpen, setAiOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const org = v.branding.orgName;

  // The invitation's language, unless the candidate already picked one.
  React.useEffect(() => {
    if (!chosen && v.defaultLocale !== locale) setLocale(v.defaultLocale, { persist: false });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const title = v.candidateName ? t("titleNamed", { name: v.candidateName.split(" ")[0]!, role: v.roleTitle }) : t("title", { role: v.roleTitle });
  const anyAcc = v.allowed.extraTime || v.allowed.untimed || v.allowed.largerText;

  const start = async () => {
    setPending(true);
    setError(null);
    try {
      await onStart({ locale, extraTime: Number(extraTime) as 1 | 1.25 | 1.5, untimed, largerText, consent: true, humanReview, cvText: cv.text.trim() ? cv.text : undefined, useInvitedCv: Boolean(v.invitedCv) && cv.keepInvited, cvScanned: cv.scanned, cvFixesInvited: cv.fixes });
    } catch {
      setError(t("startError"));
      haptic.error();
      setPending(false);
    }
  };

  return (
    <Screen
      testID="screen-landing"
      header={<OrgHeader branding={v.branding} />}
      bar={
        <>
          {error ? <Notice tone="critical">{error}</Notice> : null}
          <Button testID="landing-continue" variant="primary" label={t("continue")} onPress={start} disabled={!consent} loading={pending} full />
          <T variant="caption" tone="tertiary" align="center">
            {t("minutesNote", { minutes: v.minutes })}
          </T>
        </>
      }
    >
      <HeroCard style={{ marginTop: 4 }}>
        <View style={{ gap: 12 }}>
          <T variant="subhead" tone="heroSecondary">
            {t("eyebrow", { org })}
          </T>
          <T variant="title" tone="heroText" accessibilityRole="header">
            {title}
          </T>
          <T variant="body" tone="heroSecondary">
            {t("intro", { minutes: v.minutes })}
          </T>
        </View>
      </HeroCard>

      <Card padded={false} style={{ paddingHorizontal: 20, paddingVertical: 4 }}>
        {(["story", "adapts", "noTricks", "pause", "people"] as const).map((k, i) => (
          <View key={k} style={{ gap: 3, paddingVertical: 16, borderTopWidth: i ? hairline : 0, borderColor: c.hairline }}>
            <T variant="headline">{t(`expect.${k}.title`)}</T>
            <T variant="subhead" tone="secondary">
              {t(`expect.${k}.body`)}
            </T>
          </View>
        ))}
      </Card>

      <Card tone="subtle" style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <ShieldCheck size={18} color={c.accentText} strokeWidth={2} />
          <T variant="headline" style={{ flex: 1 }}>
            {t("data.title")}
          </T>
        </View>
        {(["who", "how", "ai", "cv", "keep", "rights"] as const).map((k) => (
          <View key={k} style={{ flexDirection: "row", gap: 10 }}>
            <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: c.accentText, marginTop: locale === "ar" ? 11 : 8 }} />
            <T variant="subhead" tone="secondary" style={{ flex: 1 }}>
              {t(`data.${k}`, { org })}
            </T>
          </View>
        ))}
        <Press testID="ai-link" onPress={() => setAiOpen(true)} depth={0.98} accessibilityRole="button" style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 44 }}>
          <Sparkles size={17} color={c.accentText} strokeWidth={2} />
          <T variant="subhead" tone="accentText" style={{ textDecorationLine: "underline" }}>
            {t("aiLink")}
          </T>
        </Press>
      </Card>

      <CvCard readCv={readCv} org={org} invited={v.invitedCv} value={cv} onChange={setCv} />

      <Card style={{ gap: 18 }}>
        <View style={{ gap: 10 }}>
          <T variant="headline">{t("language")}</T>
          <Segmented
            label={t("language")}
            value={locale}
            onChange={(l) => setLocale(l)}
            options={[
              { value: "en", label: "English", lang: "en" },
              { value: "ar", label: "العربية", lang: "ar" },
            ]}
          />
        </View>
        {anyAcc ? (
          <View style={{ gap: 12, paddingTop: 16, borderTopWidth: hairline, borderColor: c.hairline }}>
            <T variant="headline">{t("accommodations")}</T>
            {v.allowed.extraTime ? (
              <View style={{ gap: 8 }}>
                <T variant="subhead" tone="secondary">
                  {t("extraTime")}
                </T>
                <Segmented<Extra>
                  stacked
                  label={t("extraTime")}
                  value={extraTime}
                  onChange={setExtraTime}
                  options={(["1", "1.25", "1.5"] as const).map((x) => ({ value: x, label: t(`extraTimeOption.${x.replace(".", "_")}`) }))}
                />
              </View>
            ) : null}
            {v.allowed.untimed ? <CheckRow checked={untimed} onChange={setUntimed} label={t("untimed")} /> : null}
            {v.allowed.largerText ? <CheckRow checked={largerText} onChange={setLargerText} label={t("largerText")} /> : null}
          </View>
        ) : null}
      </Card>

      <View style={{ gap: 12 }}>
        {humanReview ? (
          <View accessibilityLiveRegion="polite" style={{ flexDirection: "row", gap: 10, padding: 14, borderRadius: radius.tile, backgroundColor: c.accentSubtle }}>
            <UserCheck size={18} color={c.accentText} />
            <T variant="subhead" style={{ flex: 1 }}>
              {t("humanReviewOn")}
            </T>
          </View>
        ) : null}
        <CheckRow testID="consent" checked={consent} onChange={setConsent} label={t("consent", { org })} />
      </View>

      <AiSheet visible={aiOpen} onClose={() => setAiOpen(false)} org={org} humanReview={humanReview} onHumanReviewChange={setHumanReview} />
    </Screen>
  );
}
