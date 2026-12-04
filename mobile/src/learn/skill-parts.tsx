import * as React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import Animated, { FadeIn, interpolate, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsUp, Clock, Info, Lock, Sparkles } from "lucide-react-native";
import type { DomainDef, Level, SubSkillDef } from "../../../src/lib/framework/types";
import { LEVEL_NAMES } from "../../../src/lib/framework/data";
import type { LearnProgress } from "../../../src/lib/learn/feed";
import { areaProgress, skillStatus, type SkillStatus } from "../../../src/lib/learn/path";
import { levelName, practiceId, trackOf, type PracticeLevel, type SkillTrack } from "../../../src/lib/learn/skills";
import { useLocale, useT } from "../i18n";
import { alpha, fonts, HIT, lift, radius, useTheme } from "../theme";
import { Button } from "../ui/button";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { areaByKey, areaLook } from "./areas";
import { AreaAvatar, ProgressRing, ToneFill, useFamily, useTx } from "./parts";
import { PracticeCard, useSkillPractice } from "./practice";
import { useLearn } from "./state";
import { inkOf, ON_TONE, tone } from "./tones";

/** A short name for a skill area where space is tight (the rail's captions). */
export function useAreaShort() {
  const t = useT("mobile.learn.areaShort");
  return React.useCallback((key: string) => t(key), [t]);
}

/** "1 of 3 learned · 0 at Proficient+", or "Lessons on the way" while an area has no lessons yet. */
export function useAreaLine() {
  const t = useT("mobile.learn.skills");
  return React.useCallback((p: { total: number; learned: number; proficient: number }) => (p.total ? t("progress", { learned: p.learned, total: p.total, proficient: p.proficient }) : t("soon")), [t]);
}

/**
 * Where you are in a skill, small: the practice level reached ("Proficient"),
 * or "Learned" once its lesson is done, or "New". On the area's tone, quietly.
 */
export function LevelChip({ level, learned, areaKey }: { level: 0 | PracticeLevel; learned: boolean; areaKey: string }) {
  const { c, dark } = useTheme();
  const tx = useTx();
  const tl = useT("mobile.learn.levels");
  const look = areaLook(areaKey);
  const ink = inkOf(look.tone, c);
  const label = level ? tx(levelName(level)) : learned ? tl("chipLearned") : tl("chipNew");
  const Icon = level ? ChevronsUp : learned ? Check : Sparkles;
  return (
    <View accessible accessibilityLabel={level ? tl("chipA11y", { level: label }) : label} style={{ flexDirection: "row", alignItems: "center", gap: 4, height: 26, paddingHorizontal: 9, borderRadius: 13, backgroundColor: alpha(tone(look.tone).from, dark ? 0.24 : 0.12) }}>
      <Icon size={13} color={ink} strokeWidth={2.6} />
      <T variant="caption" numberOfLines={1} style={{ color: ink }}>
        {label}
      </T>
    </View>
  );
}

/**
 * Home's rail: the person's skill areas in path order, each a round avatar on
 * its tone with its icon and a ring of progress (`areaProgress`), opening the
 * area's page.
 */
export const AreaRail = React.memo(function AreaRail({ areas, progress }: { areas: string[]; progress: LearnProgress }) {
  const tx = useTx();
  const { rtl } = useLocale();
  const short = useAreaShort();
  const t = useT("mobile.learn.home");
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel={t("areas")} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 10, gap: 4 }} testID="area-rail">
      {areas.map((key) => {
        const area = areaByKey(key);
        if (!area) return null;
        const p = areaProgress(progress, key);
        const name = tx(area.name);
        return (
          <Press
            key={key}
            testID={`area-${key}`}
            onPress={() => router.push(`/area/${key}`)}
            depth={0.94}
            accessibilityLabel={p.total ? t("areaA11y", { area: name, learned: p.learned, total: p.total }) : t("areaSoon", { area: name })}
            style={{ width: 96, alignItems: "center", gap: 6, paddingVertical: 2 }}
          >
            <AreaAvatar areaKey={key} size={62} progress={p.share} />
            {/* Two lines at most, broken between words ("Critical / thinking"), never inside one. */}
            <T variant="caption" tone={p.total ? "text" : "tertiary"} numberOfLines={2} align="center" style={[{ width: 94 }, !rtl && { fontSize: 11.5, lineHeight: 15 }]}>
              {short(key)}
            </T>
          </Press>
        );
      })}
      <View style={{ width: 6 }} />
    </ScrollView>
  );
});

/**
 * A skill area on the Skills tab: its tone, its icon inside a ring of
 * progress, the framework's name and description, and "x of y learned · z at
 * Proficient+". A small "Your focus" pill on the areas the person chose.
 */
export const AreaCard = React.memo(function AreaCard({ area, progress, focus }: { area: DomainDef; progress: LearnProgress; focus: boolean }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.skills");
  const line = useAreaLine();
  const look = areaLook(area.key);
  const p = areaProgress(progress, area.key);
  const Icon = look.icon;
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  const name = tx(area.name);
  return (
    <Press
      onPress={() => router.push(`/area/${area.key}`)}
      depth={0.98}
      accessibilityLabel={`${name}. ${focus ? `${t("focus")}. ` : ""}${line(p)}`}
      testID={`area-card-${area.key}`}
      style={[{ borderRadius: radius.card, backgroundColor: tone(look.tone).via }, lift("glow", c, tone(look.tone).glow)]}
    >
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
        <ToneFill tone={look.tone} />
        <View style={{ position: "absolute", top: -26, end: -30, opacity: 0.12 }}>
          <Icon size={150} color="#FFFFFF" strokeWidth={1.3} />
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 16 }}>
        <ProgressRing size={60} progress={p.share} color="#FFFFFF" track="rgba(255,255,255,0.26)" strokeWidth={3.5}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: ON_TONE.glass, alignItems: "center", justifyContent: "center" }}>
            <Icon size={21} color={ON_TONE.text} strokeWidth={2} />
          </View>
        </ProgressRing>
        <View style={{ flex: 1, gap: 4 }}>
          {focus ? (
            <View style={{ alignSelf: "flex-start", paddingHorizontal: 8, height: 22, borderRadius: 11, justifyContent: "center", backgroundColor: ON_TONE.glassStrong }}>
              <T variant="caption" style={{ color: ON_TONE.text }}>
                {t("focus")}
              </T>
            </View>
          ) : null}
          <T numberOfLines={2} style={{ color: ON_TONE.text, fontFamily: fam(800), fontSize: 18, lineHeight: rtl ? 29 : 22, letterSpacing: rtl ? 0 : -0.3 }}>
            {name}
          </T>
          <T variant="footnote" numberOfLines={2} style={{ color: ON_TONE.reading }}>
            {tx(area.description)}
          </T>
          <T variant="footnote" numberOfLines={1} style={{ color: ON_TONE.text, fontFamily: fam(600), marginTop: 2 }}>
            {line(p)}
          </T>
        </View>
        <Chevron size={20} color={ON_TONE.soft} strokeWidth={2.2} />
      </View>
    </Press>
  );
});

/** The next step in a skill: learn it, practise at the next level, done, or (while its track is being written) coming soon. */
export function useNextStep() {
  const t = useT("mobile.learn.area");
  const tx = useTx();
  return React.useCallback(
    (track: SkillTrack | undefined, st: SkillStatus) => {
      if (!track) return { label: t("stepSoon"), kind: "soon" as const };
      if (!st.learned) return { label: t("stepLearn"), kind: "learn" as const };
      if (st.next) return { label: t("stepPractise", { level: tx(levelName(st.next)) }), kind: "practise" as const };
      return { label: t("stepDone"), kind: "done" as const };
    },
    [t, tx],
  );
}

/** A sub-skill on its area's page: a mark for where you are, its name and next step, and its level chip. */
export function SubSkillRow({ sub, areaKey }: { sub: SubSkillDef; areaKey: string }) {
  const { c, dark } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const { progress } = useLearn();
  const nextStep = useNextStep();
  const track = trackOf(sub.key);
  const st = skillStatus(progress, sub.key);
  const step = nextStep(track, st);
  const look = areaLook(areaKey);
  const ink = inkOf(look.tone, c);
  const Mark = step.kind === "soon" ? Clock : step.kind === "learn" ? BookOpen : step.kind === "done" ? Check : ChevronsUp;
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  return (
    <Press
      onPress={() => router.push(`/skill/${sub.key}`)}
      depth={0.98}
      accessibilityLabel={`${tx(sub.name)}. ${step.label}`}
      testID={`sub-${sub.key}`}
      style={[{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 72, paddingHorizontal: 14, paddingVertical: 12, borderRadius: radius.card, backgroundColor: c.surface }, lift("card", c)]}
    >
      <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: step.kind === "soon" ? c.surfaceSunken : step.kind === "done" ? ink : alpha(tone(look.tone).from, dark ? 0.26 : 0.13) }}>
        <Mark size={19} color={step.kind === "soon" ? c.tertiary : step.kind === "done" ? (dark ? c.canvas : "#FFFFFF") : ink} strokeWidth={2.4} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <T variant="headline" numberOfLines={2} tone={step.kind === "soon" ? "secondary" : "text"}>
          {tx(sub.name)}
        </T>
        <T variant="footnote" numberOfLines={2} style={{ color: step.kind === "soon" ? c.tertiary : ink }}>
          {step.label}
        </T>
      </View>
      {track && (st.learned || st.level) ? <LevelChip level={st.level} learned={st.learned} areaKey={areaKey} /> : null}
      <Chevron size={18} color={c.tertiary} />
    </Press>
  );
}

/**
 * The five levels of the framework for one sub-skill, as a path from Emerging
 * to Expert: a node per level joined by a line, reached levels filled with the
 * area's tone, "You're here" on the practice level reached. Each level's
 * anchor (what it looks like in practice) is long, so it shows two lines and
 * opens on a tap. Expert carries an honest note: practice can't show it.
 */
export function LevelLadder({ sub, areaKey, level }: { sub: SubSkillDef; areaKey: string; level: 0 | PracticeLevel }) {
  return (
    <View testID="level-ladder">
      {LEVEL_NAMES.map((l, i) => (
        <Rung key={l.level} sub={sub} areaKey={areaKey} level={l.level} reached={level >= 2 && l.level <= level} here={level === l.level} last={i === LEVEL_NAMES.length - 1} />
      ))}
    </View>
  );
}

function Rung({ sub, areaKey, level, reached, here, last }: { sub: SubSkillDef; areaKey: string; level: Level; reached: boolean; here: boolean; last: boolean }) {
  const { c, dark } = useTheme();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.skill");
  const [open, setOpen] = React.useState(false);
  const look = areaLook(areaKey);
  const ink = inkOf(look.tone, c);
  const r = useSharedValue(0);
  React.useEffect(() => {
    r.value = withTiming(open ? 1 : 0, { duration: 200 });
  }, [open, r]);
  const chevron = useAnimatedStyle(() => ({ transform: [{ rotate: `${interpolate(r.value, [0, 1], [0, 180])}deg` }] }));
  const name = tx(levelName(level));
  const anchor = tx(sub.anchors[level]);
  return (
    <View style={{ flexDirection: "row", gap: 14 }}>
      <View style={{ width: 32, alignItems: "center" }}>
        <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: reached ? tone(look.tone).via : c.surface, borderWidth: reached ? 0 : 1.5, borderColor: here ? ink : c.hairlineStrong, overflow: "hidden" }}>
          {reached ? <ToneFill tone={look.tone} sheen={false} /> : null}
          <T latin variant="footnote" style={{ color: reached ? "#FFFFFF" : c.secondary, fontFamily: fonts.sans[800] }}>
            {level}
          </T>
        </View>
        {!last ? <View style={{ flex: 1, width: 2, marginVertical: 3, borderRadius: 1, backgroundColor: reached && !here ? ink : c.hairline }} /> : null}
      </View>
      <Press
        onPress={() => setOpen((o) => !o)}
        depth={0.99}
        accessibilityLabel={`${name}. ${here ? `${t("here")}. ` : reached ? `${t("reached")}. ` : ""}${anchor}${level === 5 ? `. ${t("expertNote")}` : ""}`}
        accessibilityState={{ expanded: open }}
        accessibilityHint={open ? t("showLess") : t("showMore")}
        testID={`rung-${level}`}
        style={{ flex: 1, paddingBottom: last ? 0 : 18, gap: 4, minHeight: HIT }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32 }}>
          <T variant="headline" style={{ flexShrink: 1, color: reached || here ? c.text : c.secondary }}>
            {name}
          </T>
          {here ? (
            <View style={{ paddingHorizontal: 8, height: 22, borderRadius: 11, justifyContent: "center", backgroundColor: alpha(tone(look.tone).from, dark ? 0.26 : 0.13) }}>
              <T variant="caption" style={{ color: ink, fontFamily: fam(700) }}>
                {t("here")}
              </T>
            </View>
          ) : null}
          <View style={{ flex: 1 }} />
          <Animated.View style={chevron}>
            <ChevronDown size={18} color={c.tertiary} />
          </Animated.View>
        </View>
        <T variant="subhead" tone="secondary" numberOfLines={open ? undefined : 2}>
          {anchor}
        </T>
        {level === 5 ? (
          <View style={{ flexDirection: "row", gap: 8, alignItems: "flex-start", marginTop: 6, padding: 10, borderRadius: radius.control, backgroundColor: c.surfaceSubtle }}>
            <Info size={15} color={c.accentText} strokeWidth={2.2} style={{ marginTop: 3 }} />
            <T variant="footnote" tone="secondary" style={{ flex: 1 }}>
              {t("expertNote")}
            </T>
          </View>
        ) : null}
      </Press>
    </View>
  );
}

/**
 * A sub-skill's three practice levels (Developing, Proficient, Advanced),
 * each a harder situation and each locked until the one before is passed.
 * An open level shows its question in place; a passed one shows a check, and
 * offers itself again only when its review is due.
 */
export function PracticeLevels({ track, areaKey }: { track: SkillTrack | undefined; areaKey: string; }) {
  const { progress, today, answers } = useLearn();
  const [open, setOpen] = React.useState<PracticeLevel | null>(null);
  const skill = track?.skill ?? "";
  const st = skillStatus(progress, skill);
  const levels: PracticeLevel[] = [2, 3, 4];
  return (
    <View style={{ gap: 12 }}>
      {levels.map((l) => {
        const id = practiceId(skill, l);
        const review = progress.reviews[id];
        const reached = st.level >= l;
        const unlocked = Boolean(track) && (l === 2 ? st.learned : st.level >= l - 1);
        const answeredToday = answers[id] !== undefined;
        const due = Boolean(review && review.due <= today);
        const state: LevelState = !track || (!unlocked && !reached) ? "locked" : reached ? (due && !answeredToday ? "due" : "reached") : "open";
        return <LevelCard key={l} track={track} level={l} areaKey={areaKey} state={state} learned={st.learned} expanded={answeredToday || open === l} onOpen={() => setOpen(open === l ? null : l)} />;
      })}
    </View>
  );
}

type LevelState = "locked" | "open" | "reached" | "due";

function LevelCard({ track, level, areaKey, state, learned, expanded, onOpen }: { track: SkillTrack | undefined; level: PracticeLevel; areaKey: string; state: LevelState; learned: boolean; expanded: boolean; onOpen: () => void }) {
  const { c, dark } = useTheme();
  const tx = useTx();
  const t = useT("mobile.learn.skill");
  const tl = useT("mobile.learn.levels");
  const { answers } = useLearn();
  const props = useSkillPractice();
  const look = areaLook(areaKey);
  const ink = inkOf(look.tone, c);
  const title = tl(`practice${level}`);
  const prev = tx(levelName((level - 1) as Level));
  const lockedWhy = level === 2 || !learned ? (track ? t("lockedLearn") : t("lessonSoon")) : t("lockedPrev", { level: prev });
  const status = state === "locked" ? lockedWhy : state === "reached" ? t("passed") : state === "due" ? t("due") : t(`l${level}`);
  const show = expanded && track && state !== "locked";
  return (
    <View testID={`level-card-${level}`} style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 16, gap: 14, opacity: state === "locked" ? 0.78 : 1 }, lift("card", c)]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }} accessible accessibilityLabel={`${title}. ${status}`}>
        <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: state === "reached" || state === "due" ? tone(look.tone).via : state === "open" ? alpha(tone(look.tone).from, dark ? 0.26 : 0.13) : c.surfaceSunken }}>
          {state === "reached" || state === "due" ? <ToneFill tone={look.tone} sheen={false} /> : null}
          {/* In a View: on the web a bare <svg> would paint under the absolutely placed gradient. */}
          <View>
            {state === "locked" ? (
              <Lock size={17} color={c.tertiary} strokeWidth={2.4} />
            ) : state === "open" ? (
              <T latin variant="headline" style={{ color: ink, fontFamily: fonts.sans[800] }}>
                {level}
              </T>
            ) : (
              <Check size={19} color="#FFFFFF" strokeWidth={3} />
            )}
          </View>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <T variant="headline" tone={state === "locked" ? "secondary" : "text"}>
            {title}
          </T>
          <T variant="footnote" style={{ color: state === "locked" ? c.tertiary : state === "open" ? c.secondary : ink }}>
            {status}
          </T>
        </View>
      </View>
      {show ? (
        <Animated.View entering={FadeIn.duration(200)}>
          <PracticeCard {...props(track, level, state === "due")} variant="plain" header={false} answered={answers[practiceId(track.skill, level)]} />
        </Animated.View>
      ) : state === "open" || state === "due" ? (
        <Button variant={state === "open" ? "action" : "secondary"} size="md" label={state === "open" ? t("open") : t("review")} onPress={onOpen} full testID={`practise-${level}`} />
      ) : null}
    </View>
  );
}
