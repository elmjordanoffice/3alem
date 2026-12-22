import * as React from "react";
import { ScrollView, View } from "react-native";
import { FileText, X } from "lucide-react-native";
import type { Api } from "../api/client";
import { useT } from "../i18n";
import { haptic } from "../lib/haptics";
import { pickCv } from "../lib/cv-file";
import type { CvError } from "../lib/cv-types";
import { radius, useTheme } from "../theme";
import { Button } from "../ui/button";
import { Card, hairline, Notice, TextArea, wordCount } from "../ui/primitives";
import { Press } from "../ui/press";
import { T } from "../ui/text";

/** What the start request needs: the person's own CV, or whether to use the one the company added. */
export interface CvChoice {
  text: string;
  keepInvited: boolean;
}

/**
 * The CV step before an assessment (D-084, D-093), as on the website: add a
 * file or paste the text, or, when the company added a CV, see exactly what
 * would be read, use a newer one or start without it. Nothing is stored until
 * they start.
 */
export function CvCard({ readCv, org, invited, value, onChange }: { readCv: Api["readCv"]; org: string; invited?: { text: string }; value: CvChoice; onChange: (v: CvChoice) => void }) {
  const t = useT("candidate.landing.cv");
  const { c } = useTheme();
  const [reading, setReading] = React.useState(false);
  const [pasting, setPasting] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [error, setError] = React.useState<CvError | null>(null);

  const words = wordCount(value.text);
  const own = words > 0 && !pasting;
  // The "[name]" left where details were removed says nothing about the CV's language.
  const rtlCv = /^[^\p{L}]*[\u0600-\u06FF]/u.test((invited?.text ?? "").replace(/\[[^\]\n]*\]/g, ""));
  const keep = Boolean(invited) && value.keepInvited;

  const choose = async () => {
    setError(null);
    try {
      const file = await pickCv();
      if (!file) return;
      setReading(true);
      const r = await readCv(file);
      if (!r.ok) {
        haptic.error();
        return setError(r.error);
      }
      haptic.success();
      setPasting(false);
      setFileName(file.name);
      onChange({ ...value, text: r.text });
    } catch {
      setError("unreadable");
    } finally {
      setReading(false);
    }
  };

  return (
    <Card style={{ gap: 14 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <FileText size={18} color={c.accentText} strokeWidth={2} />
        <T variant="headline" accessibilityRole="header" style={{ flex: 1 }}>
          {t(invited ? "titleInvited" : "title")}
        </T>
      </View>
      <T variant="subhead" tone="secondary">
        {invited ? t("bodyInvited", { org }) : t("body")}
      </T>

      {own ? (
        <Row
          testID="cv-own"
          text={fileName ? t("addedFile", { name: fileName, words }) : t("added", { words })}
          action={t("remove")}
          icon
          on
          onPress={() => {
            setFileName(null);
            onChange({ ...value, text: "" });
          }}
        />
      ) : (
        <>
          {invited && !pasting ? (
            <Row
              testID="cv-invited"
              text={keep ? t("invitedAdded", { org, words: wordCount(invited.text) }) : t("withoutOn")}
              action={keep ? t(open ? "hideText" : "seeText") : t("useIt")}
              expanded={keep ? open : undefined}
              on={keep}
              onPress={() => (keep ? setOpen((x) => !x) : onChange({ ...value, keepInvited: true }))}
            />
          ) : null}
          {invited && keep && open && !pasting ? (
            <ScrollView nestedScrollEnabled accessibilityLabel={t("textLabel")} style={{ maxHeight: 260, borderRadius: radius.control, borderWidth: hairline, borderColor: c.hairline, backgroundColor: c.surfaceSubtle }} contentContainerStyle={{ padding: 14 }}>
              <T variant="footnote" tone="secondary" selectable style={{ writingDirection: rtlCv ? "rtl" : "ltr" }}>
                {invited.text}
              </T>
            </ScrollView>
          ) : null}
          {pasting ? (
            <View style={{ gap: 10 }}>
              <TextArea testID="cv-paste" value={value.text} onChangeText={(s) => (setFileName(null), onChange({ ...value, text: s }))} accessibilityLabel={t("placeholder")} placeholder={t("placeholder")} minHeight={160} />
              <Button testID="cv-done" variant="secondary" size="md" label={t("done")} onPress={() => setPasting(false)} full />
            </View>
          ) : (
            <View style={{ gap: 8 }}>
              <Button testID="cv-choose" variant="secondary" size="md" label={t(invited ? "newer" : "upload")} loading={reading} onPress={choose} full />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                <Button testID="cv-paste-open" variant="ghost" size="md" label={t("paste")} onPress={() => setPasting(true)} style={{ flexGrow: 1 }} />
                {keep ? <Button testID="cv-without" variant="ghost" size="md" label={t("without")} onPress={() => (setOpen(false), onChange({ ...value, keepInvited: false }))} style={{ flexGrow: 1 }} /> : null}
              </View>
            </View>
          )}
        </>
      )}

      {error ? <Notice tone="critical">{t(`errors.${error}`)}</Notice> : null}
      <T variant="caption" tone="tertiary">
        {t("privacy")}
        {invited ? ` ${t("seen", { org })}` : ""}
      </T>
    </Card>
  );
}

/** What is chosen now, and the one thing to do about it. */
function Row({ text, action, onPress, on, icon, expanded, testID }: { text: string; action: string; onPress: () => void; on?: boolean; icon?: boolean; expanded?: boolean; testID: string }) {
  const { c } = useTheme();
  return (
    <View testID={testID} accessibilityLiveRegion="polite" style={{ gap: 2, paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4, borderRadius: radius.tile, backgroundColor: on ? c.accentSubtle : c.surfaceSubtle }}>
      <T variant="subhead" tone={on ? "accentText" : "secondary"}>
        {text}
      </T>
      <Press testID={`${testID}-action`} depth={0.98} accessibilityRole="button" accessibilityState={expanded === undefined ? undefined : { expanded }} onPress={onPress} style={{ flexDirection: "row", alignItems: "center", gap: 6, minHeight: 44, alignSelf: "flex-start" }}>
        {icon ? <X size={16} color={c.accentText} /> : null}
        <T variant="subhead" tone="accentText" style={{ textDecorationLine: "underline" }}>
          {action}
        </T>
      </Press>
    </View>
  );
}
