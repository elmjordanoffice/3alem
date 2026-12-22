import * as React from "react";
import { Platform, View } from "react-native";
import { router } from "expo-router";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react-native";
import { areaOfCase, caseOf } from "../../../src/lib/learn/cases";
import type { CaseView } from "../../../src/lib/grow/cases";
import { SKILL_AREAS, subSkillOf } from "../../../src/lib/learn/skills";
import { unquote } from "../../../src/lib/text/quotes";
import { useLocale, useT } from "../i18n";
import { haptic } from "../lib/haptics";
import { fonts, HIT, radius, useTheme } from "../theme";
import { Button } from "../ui/button";
import { Card, hairline, HeroCard, TextArea } from "../ui/primitives";
import { Press } from "../ui/press";
import { Sheet } from "../ui/sheet";
import { T, useTypeSpec } from "../ui/text";
import { useCaseActions, useCases } from "./cases";
import { useTx } from "./parts";

export const RATINGS = [1, 2, 3, 4] as const;

/** The address of a case: its id without the "case:" in front. */
export const caseHref = (id: string, review?: boolean) => ({ pathname: "/case/[caseId]" as const, params: { caseId: id.replace(/^case:/, ""), ...(review ? { review: "1" } : null) } });

// ---------------------------------------------------------------------------
// The scene

/** The scene in its own words, then its figures when it has any. */
export function SceneText({ c, compact }: { c: Pick<CaseView, "scene" | "facts">; compact?: boolean }) {
  const tx = useTx();
  const spec = useTypeSpec("body");
  const big = compact ? undefined : { fontSize: spec.size + 1, lineHeight: spec.line + 2 };
  return (
    <View style={{ gap: 14 }}>
      {c.scene.map((p, i) => (
        <T key={i} variant="body" style={big}>
          {tx(p)}
        </T>
      ))}
      {c.facts ? <Facts facts={c.facts} /> : null}
    </View>
  );
}

/** A few figures as a plain table: names on the reading start, numbers in columns on the other side. */
function Facts({ facts }: { facts: NonNullable<CaseView["facts"]> }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const strong = rtl ? fonts.arabic[600] : fonts.sans[600];
  return (
    <View style={{ marginTop: 6 }}>
      <View style={{ flexDirection: "row", gap: 12, paddingBottom: 8, borderBottomWidth: hairline, borderColor: c.hairlineStrong }}>
        {facts.head.map((h, i) => (
          <T key={i} variant="footnote" tone="secondary" align={i ? "end" : "start"} style={{ flex: i ? 1 : 1.3, alignSelf: "flex-end" }}>
            {tx(h)}
          </T>
        ))}
      </View>
      {facts.rows.map((row, r) => (
        <View key={r} accessible accessibilityLabel={row.map((cell, i) => (i ? `${tx(facts.head[i])}: ${tx(cell)}` : tx(cell))).join(". ")} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 11, borderBottomWidth: hairline, borderColor: c.hairline }}>
          {row.map((cell, i) => (
            <T key={i} variant="subhead" align={i ? "end" : "start"} style={{ flex: i ? 1 : 1.3, ...(i ? { fontFamily: strong, fontVariant: ["tabular-nums"] as const } : null) }}>
              {tx(cell)}
            </T>
          ))}
        </View>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Rating and comparing

/**
 * The four ratings, side by side from the worst to the strongest, always in
 * the same place under the thumb. Each is a full label in a 60pt target; a
 * screen reader meets them as one group of four radio buttons.
 */
export function RatingControl({ value, onChange, label }: { value: number | undefined; onChange: (v: number) => void; label: string }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const t = useT("grow.quick.case");
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: "row", gap: 6 }}>
      {RATINGS.map((v) => {
        const on = value === v;
        return (
          <Press
            key={v}
            testID={`rate-${v}`}
            depth={0.96}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, selected: on }}
            accessibilityLabel={t(`rating.${v}`)}
            onPress={() => {
              haptic.select();
              onChange(v);
            }}
            style={{ flex: 1, minHeight: 60, paddingHorizontal: 4, paddingVertical: 6, borderRadius: radius.control, borderWidth: 1, borderColor: on ? c.accent : c.hairlineStrong, backgroundColor: on ? c.accent : c.surface, alignItems: "center", justifyContent: "center" }}
          >
            <T variant="footnote" align="center" style={{ color: on ? c.actionText : c.text, fontFamily: rtl ? fonts.arabic[500] : fonts.sans[600], ...(rtl ? { lineHeight: 21 } : null) }}>
              {t(`rating.${v}`)}
            </T>
          </Press>
        );
      })}
    </View>
  );
}

const MINE = 18;
const OURS = 12;

/** The mark for your rating (a ring), ours (a filled dot), or both on the same step. */
function Mark({ mine, ours }: { mine?: boolean; ours?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={{ width: MINE, height: MINE, alignItems: "center", justifyContent: "center" }}>
      {mine ? <View style={{ position: "absolute", width: MINE, height: MINE, borderRadius: MINE / 2, borderWidth: 2, borderColor: c.accent, backgroundColor: c.canvas }} /> : null}
      {ours ? <View style={{ width: mine ? OURS - 4 : OURS, height: mine ? OURS - 4 : OURS, borderRadius: OURS / 2, backgroundColor: c.accent }} /> : null}
    </View>
  );
}

/**
 * Your rating and ours on one line of four steps, weakest to strongest from
 * the reading start; then the same thing in words, each beside its mark.
 */
export function CompareLine({ mine, ours }: { mine: number; ours: number }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const t = useT("grow.quick.case");
  const strong = rtl ? fonts.arabic[600] : fonts.sans[600];
  const same = mine === ours;
  return (
    <View accessible accessibilityLabel={same ? t("bothSay", { rating: t(`rating.${ours}`) }) : `${t("you", { rating: t(`rating.${mine}`) })}. ${t("ours", { rating: t(`rating.${ours}`) })}`} style={{ gap: 10 }}>
      <View style={{ height: MINE + 2, flexDirection: "row", alignItems: "center" }}>
        <View style={{ position: "absolute", start: MINE / 2, end: MINE / 2, height: hairline, backgroundColor: c.hairlineStrong }} />
        <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          {RATINGS.map((v) => (
            <View key={v} style={{ width: MINE, height: MINE, alignItems: "center", justifyContent: "center" }}>
              {v === mine || v === ours ? <Mark mine={v === mine} ours={v === ours} /> : <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.hairlineStrong }} />}
            </View>
          ))}
        </View>
      </View>
      {same ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Mark mine ours />
          <T variant="footnote" style={{ fontFamily: strong, flexShrink: 1 }}>
            {t("bothSay", { rating: t(`rating.${ours}`) })}
          </T>
        </View>
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 18, rowGap: 4 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
            <Mark mine />
            <T variant="footnote" tone="secondary">
              {t("you", { rating: t(`rating.${mine}`) })}
            </T>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
            <Mark ours />
            <T variant="footnote" style={{ fontFamily: strong }}>
              {t("ours", { rating: t(`rating.${ours}`) })}
            </T>
          </View>
        </View>
      )}
    </View>
  );
}

/** Where an idea comes from, and how much weight it can bear. The citation stays in its own language. */
export function SourceNote({ source }: { source: CaseView["source"] }) {
  const { rtl } = useLocale();
  const tx = useTx();
  const t = useT("grow.quick.case");
  return (
    <View style={{ gap: 5 }}>
      <T variant="footnote" style={{ fontFamily: rtl ? fonts.arabic[600] : fonts.sans[600] }}>
        {t(`source.${source.kind}`)}
      </T>
      <T variant="subhead" tone="secondary">
        {tx(source.finding)}
      </T>
      <View {...((Platform.OS === "web" ? { dir: "ltr", lang: "en" } : {}) as object)} style={{ direction: "ltr" }}>
        <T variant="footnote" latin tone="tertiary" style={{ textAlign: rtl ? "right" : "left", writingDirection: "ltr" }}>
          {source.cite}
        </T>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Home

/**
 * Today's case: the first thing on Home and the one thing to do now. Once a
 * case is done it steps back: another is waiting tomorrow, and doing one more
 * today is a choice.
 */
export function TodayCaseCard() {
  const { rtl } = useLocale();
  const tx = useTx();
  const t = useT("grow.home.today");
  const tc = useT("mobile.learn.cases");
  const { today, draft, answered, ready } = useCases();
  const c = caseOf(today.id);
  if (!ready || !c) return <HeroCard style={{ minHeight: 236 }} />;

  if (today.done) {
    const last = answered[0];
    return (
      <HeroCard testID="today-case">
        <View style={{ gap: 8 }}>
          <T variant="label" tone="heroSecondary">
            {t("eyebrow")}
          </T>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Check size={22} color="#FFFFFF" strokeWidth={2.4} />
            <T variant="title2" tone="heroText" accessibilityRole="header" style={{ flexShrink: 1 }}>
              {t("doneTitle")}
            </T>
          </View>
          <T variant="subhead" tone="heroSecondary">
            {t("doneBody")}
          </T>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 4, marginTop: 18 }}>
          {last ? <Button testID="case-review" variant="onHero" size="md" label={tc("see")} onPress={() => router.push(caseHref(last.id, true))} /> : null}
          <Press testID="case-another" depth={0.97} onPress={() => router.push(caseHref(today.another))} accessibilityLabel={t("more")} style={{ minHeight: HIT, justifyContent: "center" }}>
            <T variant="headline" tone="heroText">
              {t("more")}
            </T>
          </Press>
        </View>
      </HeroCard>
    );
  }

  const rated = draft?.id === c.id ? Object.keys(draft.ratings).length : 0;
  const area = tx(SKILL_AREAS.find((a) => a.key === areaOfCase(c))?.name);
  return (
    <HeroCard testID="today-case">
      <View style={{ gap: 10 }}>
        <T variant="label" tone="heroSecondary">
          {t("eyebrow")}
        </T>
        <T variant="display" tone="heroText" accessibilityRole="header">
          {tx(c.title)}
        </T>
        <T variant="callout" tone="heroSecondary">
          {t("body", { area })}
        </T>
      </View>
      <View style={{ marginTop: 20, gap: 10 }}>
        <Button testID="case-open" variant="onHeroFill" label={rated ? tc("carryOn") : t("cta")} iconEnd={rtl ? ArrowLeft : ArrowRight} onPress={() => router.push(caseHref(c.id))} full />
        {rated ? (
          <T variant="footnote" tone="heroSecondary" align="center">
            {tc("progress", { n: rated, total: c.responses.length })}
          </T>
        ) : null}
      </View>
    </HeroCard>
  );
}

/** The one thing being tried at work, and a line on what happened once it's done. */
export function ExperimentCard() {
  const tx = useTx();
  const t = useT("grow.home.experiment");
  const { experiment } = useCases();
  const { closeExperiment } = useCaseActions();
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState("");
  const c = experiment ? caseOf(experiment.caseId) : undefined;
  if (!c) return null;
  return (
    <Card style={{ gap: 8 }}>
      <T variant="headline" accessibilityRole="header">
        {t("title")}
      </T>
      <T variant="callout">{tx(c.experiment)}</T>
      <T variant="footnote" tone="secondary">
        {t("from", { title: unquote(tx(c.title)) })}
      </T>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 8 }}>
        <Button testID="experiment-tried" variant="secondary" size="md" label={t("tried")} onPress={() => setOpen(true)} />
        <Button testID="experiment-drop" variant="ghost" size="md" label={t("drop")} onPress={() => closeExperiment(false)} />
      </View>
      <Sheet
        visible={open}
        onClose={() => setOpen(false)}
        title={t("what")}
        subtitle={t("whatHint")}
        footer={
          <Button
            testID="experiment-save"
            label={t("save")}
            full
            onPress={() => {
              haptic.success();
              setOpen(false);
              // After the sheet has gone, so it doesn't vanish with the card under it.
              setTimeout(() => {
                closeExperiment(true, note);
                setNote("");
              }, 240);
            }}
          />
        }
      >
        <TextArea testID="experiment-note" accessibilityLabel={t("what")} value={note} onChangeText={setNote} maxLength={1000} minHeight={112} />
      </Sheet>
    </Card>
  );
}

/** The pull that shows in the person's own ratings, once four cases show one. It describes the ratings, never the person. */
export function PatternCard() {
  const t = useT("grow.home.pattern");
  const { pattern } = useCases();
  if (pattern.kind !== "pull") return null;
  return (
    <Card style={{ gap: 6 }}>
      <View testID="pattern-card" style={{ gap: 6 }}>
        <T variant="footnote" tone="secondary">
          {t("eyebrow")}
        </T>
        <T variant="title2" accessibilityRole="header">
          {t(`${pattern.lean}.title`)}
        </T>
        <T variant="callout">{t(`${pattern.lean}.body`)}</T>
        <T variant="footnote" tone="secondary" style={{ marginTop: 4 }}>
          {t("evidence", { over: pattern.over, shown: pattern.shown })}
        </T>
      </View>
    </Card>
  );
}

/** Cases already done, for You: each opens on how you compared, with its idea and source. */
export function CaseList() {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const { answered } = useCases();
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <Card padded={false}>
      {answered.map((a, i) => {
        const x = caseOf(a.id)!;
        const skill = tx(subSkillOf(x.skill)?.name);
        return (
          <Press key={a.id} testID={`case-row-${i}`} depth={0.99} onPress={() => router.push(caseHref(a.id, true))} accessibilityLabel={`${tx(x.title)}. ${skill}`} style={{ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 60, paddingVertical: 10, marginHorizontal: 16, borderTopWidth: i ? hairline : 0, borderColor: c.hairline }}>
            <View style={{ flex: 1, gap: 1 }}>
              <T variant="subhead" style={{ fontFamily: rtl ? fonts.arabic[600] : fonts.sans[600] }}>
                {tx(x.title)}
              </T>
              <T variant="footnote" tone="secondary">
                {skill}
              </T>
            </View>
            <Chevron size={16} color={c.muted} strokeWidth={2.2} />
          </Press>
        );
      })}
    </Card>
  );
}
