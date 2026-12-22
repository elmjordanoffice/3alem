import * as React from "react";
import { View } from "react-native";
import { ArrowRight, Check, ChevronDown, CircleHelp, Lightbulb } from "lucide-react-native";
import type { StretchHint, StretchMove, StretchScene, StretchView, View as V } from "../api/types";
import { useLocale, useT } from "../i18n";
import { radius, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { draftKey, useDraft } from "../state/drafts";
import { OptionCard } from "../tasks/parts";
import { Button } from "../ui/button";
import { Press } from "../ui/press";
import { Card, CheckRow, hairline, Notice, NumberBadge, TextArea } from "../ui/primitives";
import { T } from "../ui/text";
import { OrgHeader, Screen } from "./scaffold";

/**
 * The last part of a longer session: scenes that get harder, then help (the
 * web's StretchPlayer, one step per screen). The server decides everything;
 * a scene moves on only when it says so, and a decision can't be taken back.
 */
type Send = (move: StretchMove, ms: number) => Promise<{ ok: boolean }>;
type Playing = Extract<StretchView, { scene: StretchScene }>;

const MIN_WHY = 10;

/** One screen per step: reading and deciding, deciding again after a turn, planning, and the hints. */
export function stretchKey(v: StretchView): string {
  if (!("scene" in v)) return `stretch:${v.step}`;
  const phase = v.scene.course ? "plan" : v.step === "hints" ? "hints" : v.scene.turn?.text ? "turn" : "read";
  return `stretch:${v.scene.caseId}:${v.step}:${phase}${phase === "plan" ? `:${v.at}` : ""}`;
}

export function Stretch({ v, onMove, onStop }: { v: V<"stretch">; onMove: Send; onStop: () => Promise<void> }) {
  const s = v.stretch;
  const [busy, setBusy] = React.useState<string | null>(null);
  const [failed, setFailed] = React.useState(false);
  const since = React.useRef(0);
  React.useEffect(() => {
    since.current = Date.now();
  }, []);
  const act = async (key: string, move: StretchMove) => {
    if (busy) return;
    setBusy(key);
    setFailed(false);
    const now = Date.now();
    try {
      const r = await onMove(move, since.current ? now - since.current : 0);
      since.current = Date.now();
      if (!r.ok) setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(null);
    }
  };
  const common = { header: <OrgHeader branding={v.branding} />, busy, failed, act, onStop };
  if (s.step === "done") return null;
  if (s.step === "intro") return <Intro {...common} />;
  if (s.scene.course) return <Plan v={s} course={s.scene.course} {...common} />;
  return <Decide v={s} {...common} />;
}

interface Common {
  header: React.ReactNode;
  busy: string | null;
  failed: boolean;
  act: (key: string, move: StretchMove) => Promise<void>;
  onStop: () => Promise<void>;
}

function Intro({ header, busy, failed, act, onStop }: Common) {
  const t = useT("stretch");
  const { n } = useLocale();
  const { c } = useTheme();
  return (
    <Screen testID="screen-stretch-intro" header={header} bar={<Bar failed={failed}><Button testID="stretch-begin" variant="primary" label={t("intro.cta")} loading={busy === "begin"} onPress={() => void act("begin", { do: "begin" })} full /></Bar>}>
      <View style={{ gap: 12 }}>
        <T variant="subhead" tone="accentText">{t("intro.eyebrow")}</T>
        <T variant="display" accessibilityRole="header">{t("intro.title")}</T>
        <T variant="body" tone="secondary">{t("intro.body")}</T>
      </View>
      <View>
        {(["ask", "decide", "plan", "help"] as const).map((k, i) => (
          <View key={k} style={{ flexDirection: "row", gap: 14, paddingVertical: 14, borderTopWidth: hairline, borderBottomWidth: i === 3 ? hairline : 0, borderColor: c.hairline }}>
            <NumberBadge n={n(i + 1)} />
            <T variant="callout" style={{ flex: 1 }}>{t(`intro.how.${k}`)}</T>
          </View>
        ))}
      </View>
      <T variant="subhead" tone="secondary">{t("intro.honest")}</T>
      <Stop onStop={onStop} label={t("intro.skip")} />
    </Screen>
  );
}

/** Read, ask two questions, decide. With hints, the hints come first and the scene folds away. */
function Decide({ v, header, busy, failed, act, onStop }: Common & { v: Playing }) {
  const t = useT("stretch");
  const { n } = useLocale();
  const { scene } = v;
  const hints = v.step === "hints" ? v : null;
  const turned = Boolean(scene.turn?.text);
  const first = Boolean(scene.turn && !scene.turn.text);
  const [course, setCourse] = React.useState(hints ? hints.previous.course : (scene.turn?.firstCourse ?? ""));
  const deciding = !hints || hints.canTry;
  const read = hints?.hints.length ?? 0;
  const caseId = scene.caseId;

  const bar = deciding ? (
    <>
      <T variant="footnote" tone="secondary" align="center">{first ? t("course.firstNote") : t("course.lockNote")}</T>
      <Button testID="stretch-decide" variant="primary" label={first ? t("next") : t("course.lock")} disabled={!course} loading={busy === "course"} onPress={() => void act("course", { do: "course", caseId, id: course })} full />
    </>
  ) : read < 4 ? (
    <Button testID="stretch-hint" variant="primary" icon={Lightbulb} label={read === 0 ? t("hints.first") : read === 3 ? t("hints.model") : t("hints.next", { n: n(read + 1) })} loading={busy === "hint"} onPress={() => void act("hint", { do: "hint", caseId, n: (read + 1) as 1 | 2 | 3 | 4 })} full />
  ) : (
    <Button testID="stretch-on" variant="primary" iconEnd={ArrowRight} flipIcon label={t("hints.on")} loading={busy === "on"} onPress={() => void act("on", { do: "on", caseId })} full />
  );

  return (
    <Screen testID="screen-stretch-scene" header={header} bar={<Bar failed={failed}>{bar}</Bar>}>
      {v.step === "fresh" ? <Notice>{`${t("fresh.title")} ${t("fresh.body")}`}</Notice> : null}
      <Title v={v} />
      {turned ? <Notice tone="warning">{`${t("turn")}: ${scene.turn!.text}`}</Notice> : null}
      {hints ? (
        <>
          <View style={{ gap: 6 }}>
            <T variant="title2">{read === 0 ? t("hints.title") : hints.tried && !hints.canTry && read < 4 ? t("hints.again") : t("hints.reading")}</T>
            {read === 0 ? <T variant="callout" tone="secondary">{t("hints.body")}</T> : null}
          </View>
          {/* Newest first: on a phone, the last one of three would sit below the fold. */}
          {[...hints.hints].reverse().map((h) => <Hint key={h.n} h={h} last={h.n === read} />)}
        </>
      ) : null}
      <SceneText scene={scene} open={!hints && !turned} locked={Boolean(hints && !hints.canTry)} busy={busy} onAsk={(id) => void act(`ask:${id}`, { do: "ask", caseId, id })} />
      {deciding ? (
        <View style={{ gap: 14 }}>
          <T variant="title2">{first ? t("course.first") : scene.turn ? t("course.now") : t("course.title")}</T>
          <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
            {scene.courses.map((o, i) => (
              <OptionCard key={o.id} testID={`stretch-course-${i}`} label={o.text} selected={course === o.id} disabled={busy === "course"} onPress={() => setCourse(o.id)} />
            ))}
          </View>
        </View>
      ) : null}
      <Stop onStop={onStop} label={t("stop")} />
    </Screen>
  );
}

/** Three steps for the decision they made, and the reason in their own words. */
function Plan({ v, course, header, busy, failed, act, onStop }: Common & { v: Playing; course: string }) {
  const t = useT("stretch");
  const { n } = useLocale();
  const { c } = useTheme();
  const { scene } = v;
  const [d, setD] = useDraft<{ steps: string[]; why: string }>(draftKey(`stretch-${scene.caseId}`, String(v.at)), v.step === "hints" ? { steps: v.previous.steps, why: v.previous.why } : { steps: [], why: "" });
  const full = d.steps.length >= scene.stepsToPick;
  const ready = d.steps.length === scene.stepsToPick && d.why.trim().length >= MIN_WHY;
  const sending = busy === "answer";
  return (
    <Screen
      testID="screen-stretch-plan"
      header={header}
      bar={
        <Bar failed={failed}>
          {ready ? null : <T variant="footnote" tone="secondary" align="center">{t("notReady", { n: n(scene.stepsToPick) })}</T>}
          <Button testID="stretch-send" variant="primary" label={v.step === "hints" ? t("tryAgain") : t("send")} disabled={!ready} loading={sending} onPress={() => void act("answer", { do: "answer", caseId: scene.caseId, at: v.at, steps: d.steps, why: d.why })} full />
        </Bar>
      }
    >
      <Title v={v} />
      <View style={{ borderStartWidth: 2, borderColor: c.accent, paddingStart: 14, gap: 2 }}>
        <T variant="footnote" tone="secondary">{t("course.decided")}</T>
        <T variant="bodyStrong">{scene.courses.find((o) => o.id === course)?.text}</T>
      </View>
      <SceneText scene={scene} open={false} locked busy={busy} onAsk={() => undefined} />
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
          <T variant="title2" style={{ flexShrink: 1 }}>{t("steps.title", { n: n(scene.stepsToPick) })}</T>
          <T variant="footnote" tone="secondary" accessibilityLiveRegion="polite">{t("steps.count", { n: n(d.steps.length), max: n(scene.stepsToPick) })}</T>
        </View>
        {scene.steps.map((o, i) => {
          const checked = d.steps.includes(o.id);
          const off = sending || (!checked && full);
          return (
            <View key={o.id} style={{ borderTopWidth: i ? hairline : 0, borderColor: c.hairline, paddingVertical: 6, opacity: off && !checked ? 0.5 : 1 }}>
              <CheckRow testID={`stretch-step-${i}`} label={o.text} checked={checked} disabled={off} onChange={(on) => setD((x) => ({ ...x, steps: on ? [...x.steps, o.id] : x.steps.filter((id) => id !== o.id) }))} />
            </View>
          );
        })}
      </View>
      <TextArea testID="stretch-why" label={t("why.label")} hint={t("why.hint")} value={d.why} editable={!sending} maxLength={4000} minHeight={120} onChangeText={(why) => setD((x) => ({ ...x, why }))} />
      <Stop onStop={onStop} label={t("stop")} />
    </Screen>
  );
}

function Title({ v }: { v: Playing }) {
  const t = useT("stretch");
  const { n } = useLocale();
  const where = v.step === "scene" ? t("sceneOf", { n: n(v.number), max: n(v.maxScenes) }) : v.step === "fresh" ? t("fresh.eyebrow") : t("hints.eyebrow");
  return (
    <View style={{ gap: 6 }}>
      <T variant="footnote" tone="secondary">{`${where} · ${v.scene.place}`}</T>
      <T variant="title" accessibilityRole="header">{v.scene.title}</T>
    </View>
  );
}

/** The scene and what they found out. Open while deciding; one tap away afterwards. */
function SceneText({ scene, open: startsOpen, locked, busy, onAsk }: { scene: StretchScene; open: boolean; locked: boolean; busy: string | null; onAsk: (id: string) => void }) {
  const t = useT("stretch");
  const tm = useT("mobile.stretch");
  const { n } = useLocale();
  const { c } = useTheme();
  const [open, setOpen] = React.useState(startsOpen);
  const off = locked || scene.asksLeft === 0;
  const canStillAsk = !locked && scene.asksLeft > 0;
  return (
    <View style={{ gap: 18 }}>
      {startsOpen ? null : (
        <Press
          testID="stretch-reread"
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={tm("reread")}
          onPress={() => setOpen((o) => !o)}
          style={{ minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, borderTopWidth: hairline, borderBottomWidth: hairline, borderColor: c.hairline }}
        >
          <T variant="callout">{tm("reread")}</T>
          <ChevronDown size={18} color={c.secondary} style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }} />
        </Press>
      )}
      {open ? (
        <View style={{ gap: 12 }}>
          {scene.scene.map((p, i) => <T key={i} variant="body">{p}</T>)}
        </View>
      ) : null}
      {/* While a question is left, the list stays in sight even when the scene is folded. */}
      {open || canStillAsk ? (
        <Card style={{ gap: 4 }}>
          <T variant="headline">{t("asks.title")}</T>
          <T variant="footnote" tone="secondary" accessibilityLiveRegion="polite">{scene.course ? t("asks.closed") : t("asks.left", { count: scene.asksLeft, n: n(scene.asksLeft) })}</T>
          <View style={{ marginTop: 6 }}>
            {scene.asks.map((q, i) =>
              q.a !== null ? (
                <View key={q.id} style={{ gap: 4, paddingVertical: 13, borderTopWidth: i ? hairline : 0, borderColor: c.hairline }}>
                  <T variant="subhead" tone="secondary">{q.q}</T>
                  <T variant="callout">{q.a}</T>
                </View>
              ) : (
                <Press
                  key={q.id}
                  testID={`stretch-ask-${i}`}
                  depth={0.985}
                  disabled={off || Boolean(busy)}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: off, busy: busy === `ask:${q.id}` }}
                  accessibilityLabel={q.q}
                  onPress={() => {
                    haptic.select();
                    onAsk(q.id);
                  }}
                  style={{ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 48, paddingVertical: 12, borderTopWidth: i ? hairline : 0, borderColor: c.hairline, opacity: busy === `ask:${q.id}` ? 0.5 : 1 }}
                >
                  <CircleHelp size={18} color={off ? c.tertiary : c.accentText} />
                  <T variant="callout" tone={off ? "tertiary" : "text"} style={{ flex: 1 }}>{q.q}</T>
                </Press>
              ),
            )}
          </View>
        </Card>
      ) : null}
    </View>
  );
}

function Hint({ h, last }: { h: StretchHint; last: boolean }) {
  const t = useT("stretch");
  const { c } = useTheme();
  return (
    <View accessibilityLiveRegion={last ? "polite" : "none"} style={{ backgroundColor: last ? c.accentSubtle : c.surfaceSubtle, borderRadius: radius.card, padding: 16, gap: 8 }}>
      <T variant="headline">{t(`hints.kind.${h.n}`)}</T>
      {h.n === 4 ? (
        <>
          {h.facts.map((f) => (
            <View key={f.q} style={{ gap: 2 }}>
              <T variant="subhead" tone="secondary">{f.q}</T>
              <T variant="callout">{f.a}</T>
            </View>
          ))}
          <View style={{ gap: 2 }}>
            <T variant="bodyStrong">{h.course.text}</T>
            <T variant="callout">{h.course.why}</T>
          </View>
          <View style={{ gap: 10, borderTopWidth: hairline, borderColor: c.hairlineStrong, paddingTop: 12 }}>
            {h.steps.map((s) => (
              <View key={s.text} style={{ flexDirection: "row", gap: 10 }}>
                <Check size={18} color={c.accentText} style={{ marginTop: 3 }} />
                <View style={{ flex: 1, gap: 2 }}>
                  <T variant="callout">{s.text}</T>
                  <T variant="subhead" tone="secondary">{s.why}</T>
                </View>
              </View>
            ))}
          </View>
          <T variant="footnote" tone="secondary">{t("hints.modelNote")}</T>
        </>
      ) : h.n === 3 ? (
        <>
          <T variant="callout">{h.idea}</T>
          <View style={{ borderStartWidth: 2, borderColor: c.signal, paddingStart: 12 }}>
            <T variant="callout" tone="secondary">{h.example}</T>
          </View>
        </>
      ) : (
        <T variant="callout">{h.text}</T>
      )}
    </View>
  );
}

function Bar({ failed, children }: { failed: boolean; children: React.ReactNode }) {
  const t = useT("stretch");
  return (
    <>
      {failed ? <Notice tone="critical">{t("error")}</Notice> : null}
      {children}
    </>
  );
}

/** Stopping is always allowed, and asks once. */
function Stop({ onStop, label }: { onStop: () => Promise<void>; label: string }) {
  const t = useT("stretch");
  const [sure, setSure] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  if (!sure) return <Button testID="stretch-stop" variant="ghost" size="md" label={label} onPress={() => setSure(true)} style={{ alignSelf: "center" }} />;
  return (
    <View style={{ gap: 10, alignItems: "center" }}>
      <T variant="subhead" tone="secondary" align="center">{t("stopSure")}</T>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
        <Button
          testID="stretch-stop-yes"
          variant="secondary"
          size="md"
          label={t("stopYes")}
          loading={busy}
          onPress={async () => {
            setBusy(true);
            try {
              await onStop();
            } catch {
              setBusy(false);
            }
          }}
        />
        <Button variant="ghost" size="md" label={t("stopNo")} onPress={() => setSure(false)} />
      </View>
    </View>
  );
}
