import * as React from "react";
import { AccessibilityInfo, Platform, ScrollView, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, ArrowRight, BookOpenText, Check, X } from "lucide-react-native";
import { caseOf } from "../../../../src/lib/learn/cases";
import { caseView, type CaseView } from "../../../../src/lib/grow/cases";
import { GOOD, SAME } from "../../../../src/lib/grow/closeness";
import { unquote } from "../../../../src/lib/text/quotes";
import { useLocale, useT } from "../../i18n";
import { haptic } from "../../lib/haptics";
import { fonts, GUTTER, HIT, radius, useTheme } from "../../theme";
import { Button } from "../../ui/button";
import { Entrance } from "../../ui/motion";
import { Card, hairline, HeroCard } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { Sheet } from "../../ui/sheet";
import { T, useTypeSpec } from "../../ui/text";
import { caseHref, CompareLine, RatingControl, SceneText, SourceNote } from "../case-parts";
import { useCaseActions, useCases } from "../cases";
import { useTx } from "../parts";

/** The column never grows wider than this (tablets, the web on a desktop). */
const MAX = 560;

/** The way through a case: one thing per screen. Rating takes one screen per response, then a look at all of them. */
type Stage = "scene" | "rate" | "check" | "compare" | "idea" | "try";
const STEPS: Record<Stage, number> = { scene: 0, rate: 1, check: 1, compare: 2, idea: 3, try: 4 };
const STEP_COUNT = 5;

/**
 * A deep case (`/case/<slug>`, D-085): read the scene, rate each of the five
 * responses, compare with our ratings (biggest differences first), the idea
 * and its source, then how to use it and one experiment for work. With
 * `?review=1` it opens on the comparison the person already has.
 */
export function CaseScreen() {
  const { caseId, review } = useLocalSearchParams<{ caseId: string; review?: string }>();
  const { c } = useTheme();
  const { dir } = useLocale();
  const t = useT("mobile.learn.cases");
  const { ready, seed } = useCases();
  const view = React.useMemo(() => (ready ? caseView(`case:${caseId}`, seed) : null), [ready, seed, caseId]);
  if (!ready) return <View style={{ flex: 1, backgroundColor: c.canvas }} />;
  if (!view)
    return (
      <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir, padding: GUTTER, justifyContent: "center", gap: 18 }}>
        <T variant="title2">{t("missing")}</T>
        <Button variant="secondary" label={t("done")} onPress={leave} />
      </View>
    );
  return <CaseFlow key={`${view.id}${review ? ":review" : ""}`} c={view} review={Boolean(review)} />;
}

const leave = () => (router.canGoBack() ? router.back() : router.replace("/"));

function CaseFlow({ c: k, review }: { c: CaseView; review: boolean }) {
  const { c, dark, screenReader } = useTheme();
  const { dir, rtl } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.cases");
  const tc = useT("grow.quick.case");
  const td = useT("grow.quick.today");
  const insets = useSafeAreaInsets();
  const { draft, answered, today } = useCases();
  const { keepDraft, answer } = useCaseActions();
  const total = k.responses.length;

  const earlier = review ? answered.find((a) => a.id === k.id) : undefined;
  const [ratings, setRatings] = React.useState<Record<number, number>>(() => (earlier ? { ...earlier.ratings } : draft?.id === k.id ? draft.ratings : {}));
  const [score, setScore] = React.useState<number | null>(earlier?.score ?? null);
  const [stage, setStage] = React.useState<Stage>(earlier ? "compare" : "scene");
  const [at, setAt] = React.useState(0);
  /** Changing one rating from the overview goes straight back to it. */
  const [editing, setEditing] = React.useState(false);
  const [scene, setScene] = React.useState(false);
  const [forward, setForward] = React.useState(true);
  const [barH, setBarH] = React.useState(120);
  const next = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => void (next.current && clearTimeout(next.current)), []);

  const go = (s: Stage, index = 0, fwd = true) => {
    if (next.current) clearTimeout(next.current);
    setForward(fwd);
    setStage(s);
    setAt(index);
  };
  const unrated = (r: Record<number, number>, from = 0) => {
    const order = [...k.responses.keys()].map((i) => (i + from) % total);
    return order.find((i) => r[k.responses[i]!.i] === undefined);
  };
  const startRating = () => {
    const i = unrated(ratings);
    if (i === undefined) go("check");
    else go("rate", i);
  };
  const advance = (r: Record<number, number>) => {
    const i = unrated(r, at + 1);
    setEditing(false);
    if (editing || i === undefined) go("check");
    else go("rate", i);
  };
  const rate = (v: number) => {
    const r = { ...ratings, [k.responses[at]!.i]: v };
    setRatings(r);
    keepDraft(k.id, r);
    // With a screen reader the person moves on themselves, so focus is never pulled away.
    if (screenReader) return;
    if (next.current) clearTimeout(next.current);
    next.current = setTimeout(() => advance(r), 260);
  };
  const compare = () => {
    const s = answer(
      k.id,
      k.responses.map((_, i) => ratings[i]!),
    );
    if (s === null) return;
    haptic.success();
    setScore(s);
    go("compare");
  };
  const back = () => {
    if (stage === "rate" && editing) {
      setEditing(false);
      go("check", 0, false);
    } else if (stage === "rate") at > 0 ? go("rate", at - 1, false) : go("scene", 0, false);
    else if (stage === "check") go("rate", total - 1, false);
    else if (stage === "idea") go("compare", 0, false);
    else if (stage === "try") go("idea", 0, false);
    else leave();
  };

  const response = k.responses[at]!;
  const { body, bar } = ((): { body: React.ReactNode; bar: React.ReactNode } => {
    switch (stage) {
      case "scene":
        return {
          body: (
            <>
              <View style={{ gap: 6 }}>
                <T variant="footnote" tone="secondary">
                  {tx(k.skillName)}
                </T>
                <Heading variant="display">{tx(k.title)}</Heading>
              </View>
              <SceneText c={k} />
            </>
          ),
          bar: <Button testID="case-rate" variant="primary" label={t("rate")} onPress={startRating} full />,
        };
      case "rate":
        return {
          body: (
            <>
              <View style={{ gap: 6 }}>
                <T variant="title2" accessibilityRole="header">
                  {tx(k.ask)}
                </T>
                <T variant="subhead" tone="secondary">
                  {tc("how")}
                </T>
              </View>
              <Entrance key={at} x={(rtl ? -1 : 1) * (forward ? 18 : -18)}>
                <ResponseCard n={at + 1} total={total} text={tx(response.text)} onScene={() => setScene(true)} />
              </Entrance>
            </>
          ),
          bar: (
            <>
              <RatingControl key={at} value={ratings[response.i]} onChange={rate} label={tx(response.text)} />
              {screenReader && ratings[response.i] ? <Button label={t("nextResponse")} onPress={() => advance(ratings)} full /> : null}
            </>
          ),
        };
      case "check":
        return {
          body: (
            <>
              <View style={{ gap: 6 }}>
                <Heading variant="title">{t("check")}</Heading>
                <T variant="subhead" tone="secondary">
                  {t("checkBody")}
                </T>
              </View>
              <View>
                {k.responses.map((r, i) => (
                  <Press
                    key={r.i}
                    testID={`check-${i}`}
                    depth={0.99}
                    onPress={() => {
                      setEditing(true);
                      go("rate", i, false);
                    }}
                    accessibilityLabel={t("changeA11y", { text: tx(r.text), rating: tc(`rating.${ratings[r.i]}`) })}
                    style={{ flexDirection: "row", gap: 16, paddingVertical: 14, borderTopWidth: hairline, borderColor: c.hairlineStrong }}
                  >
                    <T variant="subhead" style={{ flex: 1 }}>
                      {tx(r.text)}
                    </T>
                    <T variant="subhead" align="end" style={{ width: 88, fontFamily: rtl ? fonts.arabic[600] : fonts.sans[700] }}>
                      {tc(`rating.${ratings[r.i]}`)}
                    </T>
                  </Press>
                ))}
              </View>
            </>
          ),
          bar: <Button testID="case-compare" variant="primary" label={tc("compare")} onPress={compare} full />,
        };
      case "compare": {
        // The biggest differences first; the rest keep the order they were rated in.
        const rows = k.responses.map((r) => ({ r, mine: ratings[r.i]!, gap: Math.abs(ratings[r.i]! - r.rating) })).sort((a, b) => b.gap - a.gap);
        const matched = rows.filter((x) => x.gap === 0).length;
        return {
          body: (
            <>
              <View style={{ gap: 6 }}>
                <Heading variant="title">{tc((score ?? 0) >= SAME ? "result.same" : (score ?? 0) >= GOOD ? "result.close" : "result.apart")}</Heading>
                <T variant="subhead" tone="secondary">
                  {tc("matched", { n: matched, total })}
                  {matched < total ? ` ${t("biggest")}` : ""}
                </T>
              </View>
              <View>
                {rows.map(({ r, mine }) => (
                  <View key={r.i} testID="compare-row" style={{ gap: 14, paddingVertical: 20, borderTopWidth: hairline, borderColor: c.hairlineStrong }}>
                    <T variant="callout" style={{ fontFamily: rtl ? fonts.arabic[500] : fonts.sans[600] }}>
                      {tx(r.text)}
                    </T>
                    <CompareLine mine={mine} ours={r.rating} />
                    <T variant="subhead" tone="secondary">
                      {tx(r.why)}
                    </T>
                  </View>
                ))}
              </View>
            </>
          ),
          bar: <Button testID="case-idea" variant="primary" label={tc("idea")} onPress={() => go("idea")} full />,
        };
      }
      case "idea":
        return {
          body: (
            <>
              <Heading variant="title">{tc("idea")}</Heading>
              <View style={{ gap: 4 }}>
                <T variant="footnote" tone="tertiary">
                  {tc("common")}
                </T>
                <T variant="body" tone="secondary">
                  {tx(k.belief.common)}
                </T>
              </View>
              <View style={{ gap: 6 }}>
                <T variant="footnote" tone="tertiary">
                  {tc("better")}
                </T>
                <T variant="title2" style={rtl ? { lineHeight: 37 } : { lineHeight: 30 }}>
                  {tx(k.belief.better)}
                </T>
              </View>
              <View style={{ gap: 14, borderTopWidth: hairline, borderColor: c.hairlineStrong, paddingTop: 16 }}>
                <SourceNote source={k.source} />
                <T variant="footnote" tone="tertiary">
                  {tc("note")}
                </T>
              </View>
            </>
          ),
          bar: <Button testID="case-try" variant="primary" label={tc("steps")} onPress={() => go("try")} full />,
        };
      case "try":
        return {
          body: (
            <>
              <Heading variant="title">{tc("steps")}</Heading>
              <View>
                {k.steps.map((s, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: 14, paddingVertical: 12, borderTopWidth: i ? hairline : 0, borderColor: c.hairlineStrong }}>
                    <T variant="body" latin tone="tertiary" style={{ width: 14, fontVariant: ["tabular-nums"] }}>
                      {i + 1}
                    </T>
                    <T variant="body" style={{ flex: 1 }}>
                      {tx(s)}
                    </T>
                  </View>
                ))}
              </View>
              <TryCard k={k} />
            </>
          ),
          bar: (
            <>
              <Button testID="case-done" variant="primary" label={t("done")} onPress={leave} full />
              {review ? (
                <Button variant="ghost" size="md" label={t("again")} onPress={() => router.replace(caseHref(k.id))} full />
              ) : (
                <Button testID="case-more" variant="ghost" size="md" label={td("more")} onPress={() => router.replace(caseHref(today.another))} full />
              )}
            </>
          ),
        };
    }
  })();

  // What a screen reader lands on when the screen changes: its heading, or the next response.
  const focusKey = stage === "rate" ? `rate-${at}` : stage;
  const content = React.useRef<React.ComponentRef<typeof View>>(null);
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    focusOn(content.current);
  }, [focusKey]);

  const canBack = stage !== "scene" && stage !== "compare";
  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID={`case-${stage}`}>
      <StatusBar style={dark ? "light" : "dark"} />
      <FlowBar step={STEPS[stage]} onBack={canBack ? back : undefined} />
      <ScrollView
        key={stage}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, width: "100%", maxWidth: MAX, alignSelf: "center", paddingHorizontal: GUTTER, paddingTop: 18, paddingBottom: barH + 28 }}
        showsVerticalScrollIndicator={false}
      >
        <View ref={content} {...((Platform.OS === "web" ? { tabIndex: -1 } : {}) as object)} style={[{ flexGrow: 1 }, Platform.OS === "web" ? ({ outlineWidth: 0, outlineStyle: "none" } as object) : null]}>
          <Entrance y={12} style={{ gap: 24, flexGrow: 1 }}>
            {body}
          </Entrance>
        </View>
      </ScrollView>
      <View onLayout={(e) => setBarH(e.nativeEvent.layout.height)} style={{ position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: c.canvas, borderTopWidth: hairline, borderColor: c.hairline, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 14) }}>
        <View style={{ width: "100%", maxWidth: MAX, alignSelf: "center", paddingHorizontal: GUTTER, gap: 6 }}>{bar}</View>
      </View>
      <Sheet visible={scene} onClose={() => setScene(false)} title={tx(k.title)}>
        <SceneText c={k} compact />
      </Sheet>
    </View>
  );
}

/** A screen's heading in the case flow. */
function Heading({ variant, children }: { variant: "display" | "title"; children: React.ReactNode }) {
  return (
    <T variant={variant} accessibilityRole="header">
      {children}
    </T>
  );
}

/** Moves the reading focus to the new content: a screen reader's on a phone, the keyboard's on the web. */
function focusOn(node: React.ComponentRef<typeof View> | null) {
  if (!node) return;
  if (Platform.OS === "web") (node as unknown as HTMLElement).focus?.({ preventScroll: true });
  else
    AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => on && AccessibilityInfo.sendAccessibilityEvent(node, "focus"))
      .catch(() => undefined);
}

/** The top of the flow: back (when there's a way back), five quiet steps, and a way out that keeps your ratings. */
function FlowBar({ step, onBack }: { step: number; onBack?: () => void }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const insets = useSafeAreaInsets();
  const t = useT("mobile.learn.cases");
  const tl = useT("mobile.learn.common");
  const Back = rtl ? ArrowRight : ArrowLeft;
  const side = { width: HIT, height: HIT, justifyContent: "center" as const };
  return (
    <View style={{ paddingTop: insets.top + 4, width: "100%", maxWidth: MAX, alignSelf: "center", paddingHorizontal: GUTTER, flexDirection: "row", alignItems: "center", gap: 12 }}>
      {onBack ? (
        <Press testID="case-back" onPress={onBack} depth={0.9} accessibilityLabel={tl("back")} style={side}>
          <Back size={22} color={c.text} strokeWidth={2} />
        </Press>
      ) : null}
      <View accessible accessibilityRole="progressbar" accessibilityLabel={t("step", { n: step + 1, total: STEP_COUNT })} style={{ flex: 1, height: HIT, flexDirection: "row", alignItems: "center", gap: 4 }}>
        {Array.from({ length: STEP_COUNT }, (_, i) => (
          <View key={i} style={{ flex: 1, height: 3, backgroundColor: i <= step ? c.text : c.hairline }} />
        ))}
      </View>
      <Press testID="case-leave" onPress={leave} depth={0.9} accessibilityLabel={t("leave")} style={[side, { alignItems: "flex-end" }]}>
        <X size={22} color={c.text} strokeWidth={2} />
      </Press>
    </View>
  );
}

/** One response to rate, large enough to read at arm's length, with the scene a tap away. */
function ResponseCard({ n, total, text, onScene }: { n: number; total: number; text: string; onScene: () => void }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const t = useT("mobile.learn.cases");
  const spec = useTypeSpec("body");
  return (
    <Card style={{ gap: 10, paddingBottom: 10 }}>
      <T variant="footnote" tone="secondary" style={{ fontVariant: ["tabular-nums"] }}>
        {t("responseOf", { n, total })}
      </T>
      <T variant="body" style={{ fontSize: spec.size + 2, lineHeight: spec.line + (rtl ? 5 : 3), minHeight: (spec.line + 3) * 3 }}>
        {text}
      </T>
      <View style={{ borderTopWidth: hairline, borderColor: c.hairline }}>
        <Press testID="case-scene" onPress={onScene} depth={0.98} style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: HIT }} accessibilityLabel={t("scene")}>
          <BookOpenText size={16} color={c.accentText} strokeWidth={2} />
          <T variant="subhead" tone="accentText">
            {t("scene")}
          </T>
        </Press>
      </View>
    </Card>
  );
}

/** One thing to try at work this week. Taking it on puts it on Home, where it asks how it went. */
function TryCard({ k }: { k: CaseView }) {
  const tx = useTx();
  const t = useT("mobile.learn.cases");
  const td = useT("grow.quick.today");
  const { experiment } = useCases();
  const { startExperiment } = useCaseActions();
  const taken = experiment?.caseId === k.id;
  const other = experiment && !taken ? caseOf(experiment.caseId) : undefined;
  return (
    <HeroCard testID="case-experiment">
      <View style={{ gap: 10 }}>
        <T variant="title2" tone="heroText" accessibilityRole="header">
          {td("try.title")}
        </T>
        <T variant="callout" tone="heroText">
          {tx(k.experiment)}
        </T>
        {other ? (
          <T variant="footnote" tone="heroSecondary">
            {td("try.replaces", { title: unquote(tx(other.title)) })}
          </T>
        ) : null}
      </View>
      <View style={{ marginTop: 18 }} accessibilityLiveRegion="polite">
        {taken ? (
          <View testID="experiment-taken" style={{ flexDirection: "row", alignItems: "flex-start", gap: 10, paddingVertical: 4 }}>
            <Check size={18} color="#FFFFFF" strokeWidth={2.6} style={{ marginTop: 2 }} />
            <T variant="subhead" tone="heroText" style={{ flex: 1 }}>
              {t("taken")}
            </T>
          </View>
        ) : (
          <Button
            testID="experiment-take"
            variant="onHeroFill"
            label={td("try.take")}
            onPress={() => {
              haptic.success();
              startExperiment(k.id);
            }}
            full
          />
        )}
      </View>
    </HeroCard>
  );
}
