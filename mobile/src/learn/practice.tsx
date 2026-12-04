import * as React from "react";
import { AccessibilityInfo, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeIn, FadeInDown, ReduceMotion, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { Check, ChevronsUp, X } from "lucide-react-native";
import type { Book, Lesson, Practice } from "../../../src/lib/learn";
import type { Level } from "../../../src/lib/framework/types";
import { recordAnswer } from "../../../src/lib/learn/feed";
import { practiceFor, skillStatus } from "../../../src/lib/learn/path";
import { areaOf, levelName, practiceId, subSkillOf, type PracticeLevel, type SkillTrack } from "../../../src/lib/learn/skills";
import { useLocale, useT } from "../i18n";
import { fonts, lift, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Burst, FADE } from "../ui/motion";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { areaLook, bookLook, type Look } from "./areas";
import { ToneAvatar, ToneFill, useFamily, useTx } from "./parts";
import { useLearn, useLearnActions } from "./state";
import { inkOf, ON_TONE, tone } from "./tones";

const LETTERS = { en: ["A", "B", "C", "D"], ar: ["أ", "ب", "ج", "د"] } as const;

/** Days between two local days (YYYY-MM-DD). */
function daysBetween(a: string, b: string) {
  const t = (d: string) => {
    const [y, m, dd] = d.split("-").map(Number) as [number, number, number];
    return Date.UTC(y, m - 1, dd);
  };
  return Math.round((t(b) - t(a)) / 86_400_000);
}

/** Level-ups already celebrated this session (day|id → level), so a card that scrolls back into view shows the badge without replaying it. */
const celebrated = new Map<string, PracticeLevel>();

export interface PracticeCardProps {
  /** The review-log id the answer is recorded under: a book lesson's id, or `practiceId(skill, level)`. */
  id: string;
  practice: Practice;
  /** The avatar's tone and icon: the skill area's or the book's. */
  look: Look;
  /** What it is: "Practice", "Review · from {book}", "Proficient practice", "Review · Proficient". */
  label: string;
  /** A second, quieter line beside the label (the sub-skill's name). */
  detail?: string;
  /** A skill's practice level: reaching a new level is celebrated. */
  climb?: { skill: string; level: PracticeLevel };
  variant?: "card" | "plain";
  /** The label row (off inside a sub-skill's level card, which has its own). */
  header?: boolean;
  /** The option chosen today, if any. */
  answered?: number;
}

/**
 * A practice question: what it is (a book's practice or review, or a skill's
 * practice level), a situation from working life, the question and three
 * answers. Choosing one reveals which was the lesson's and why, for your
 * answer and for the right one, records it for spaced practice under its id
 * and says when it will come back. A wrong answer is met gently: a soft haptic
 * and the reason, never a buzz.
 *
 * A right answer that reaches a skill's next practice level gets a short
 * celebration (a badge on the area's tone, a pop and a burst; a fade under
 * reduced motion).
 *
 * - card: a lifted card in the feed.
 * - plain: no surface of its own (in a sheet, inside a level card).
 */
export const PracticeCard = React.memo(function PracticeCard({ id, practice: p, look, label, detail, climb, variant = "card", header = true, answered }: PracticeCardProps) {
  const { c, dark } = useTheme();
  const { locale } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.practice");
  const tl = useT("mobile.learn.levels");
  const { progress, today } = useLearn();
  const actions = useLearnActions();
  const [local, setLocal] = React.useState<number | null>(null);
  const [fresh, setFresh] = React.useState<PracticeLevel | null>(null);
  const chosen = local ?? (answered !== undefined ? answered : null);
  const right = chosen !== null && Boolean(p.options[chosen]?.correct);
  const due = progress.reviews[id]?.due;
  const back = chosen !== null && due ? Math.max(1, daysBetween(today, due)) : null;
  const ink = inkOf(look.tone, c);
  const reached = fresh ?? celebrated.get(`${today}|${id}`) ?? null;

  const choose = (i: number) => {
    if (chosen !== null) return;
    const ok = Boolean(p.options[i]?.correct);
    setLocal(i);
    if (ok) haptic.success();
    else haptic.tick();
    let up: PracticeLevel | null = null;
    if (ok && climb) {
      const before = skillStatus(progress, climb.skill).level;
      const after = skillStatus(recordAnswer(progress, id, true, today), climb.skill).level;
      if (after > before && after !== 0) up = after;
    }
    actions.answer(id, i, ok);
    if (up) {
      celebrated.set(`${today}|${id}`, up);
      setFresh(up);
    }
    const said = `${ok ? t("right") : t("wrong")}. ${tx(p.options[i]?.why)}`;
    AccessibilityInfo.announceForAccessibility(up ? `${said} ${tl("reachedA11y", { level: tx(levelName(up)) })}` : said);
  };

  const body = (
    <View style={{ gap: 14 }} testID={`practice-${id}`}>
      {header ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <ToneAvatar look={look} size={28} />
          <T variant="footnote" numberOfLines={1} style={{ flexShrink: 1, color: ink, fontFamily: fam(700) }}>
            {label}
          </T>
          {detail ? (
            <T variant="footnote" tone="tertiary" numberOfLines={1} style={{ flex: 1 }}>
              {`· ${detail}`}
            </T>
          ) : (
            <View style={{ flex: 1 }} />
          )}
        </View>
      ) : null}
      <View style={{ borderRadius: radius.field, backgroundColor: dark ? c.surfaceSunken : c.surfaceSubtle, padding: 14, gap: 6, borderStartWidth: 3, borderStartColor: ink }}>
        <T variant="caption" tone="tertiary">
          {t("situation")}
        </T>
        <T variant="callout">{tx(p.situation)}</T>
      </View>
      <T variant="headline" accessibilityRole="header">
        {tx(p.question)}
      </T>
      <View style={{ gap: 10 }}>
        {p.options.map((o, i) => {
          const isChosen = chosen === i;
          const reveal = chosen !== null && (isChosen || o.correct);
          const state = chosen === null ? "idle" : o.correct ? "right" : isChosen ? "wrong" : "dim";
          const bg = state === "right" ? c.successSubtle : state === "wrong" ? c.criticalSubtle : dark ? c.surfaceSubtle : c.surfaceSunken;
          const edge = state === "right" ? c.success : state === "wrong" ? c.critical : "transparent";
          const letter = (LETTERS[locale] ?? LETTERS.en)[i] ?? String(i + 1);
          const a11y = `${t("option", { n: i + 1, total: p.options.length })}: ${tx(o.text)}${reveal ? `. ${o.correct ? t("lessonsAnswer") : t("yourAnswer")}. ${tx(o.why)}` : ""}`;
          return (
            <Press
              key={i}
              onPress={() => choose(i)}
              disabled={chosen !== null}
              depth={0.98}
              accessibilityLabel={a11y}
              accessibilityState={{ selected: isChosen, disabled: chosen !== null }}
              testID={`option-${id}-${i}`}
              style={{ borderRadius: radius.field, backgroundColor: bg, borderWidth: 1.5, borderColor: edge, padding: 14, gap: 10, opacity: state === "dim" ? 0.55 : 1 }}
            >
              <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: state === "right" ? c.success : state === "wrong" ? c.critical : c.surface }}>
                  {state === "right" ? (
                    <Check size={16} color={dark ? "#0E2A22" : "#FFFFFF"} strokeWidth={3} />
                  ) : state === "wrong" ? (
                    <X size={15} color={dark ? "#3A1020" : "#FFFFFF"} strokeWidth={3} />
                  ) : (
                    <T variant="footnote" align="center" style={{ color: c.secondary, fontFamily: locale === "ar" ? fonts.arabic[700] : fonts.sans[800], lineHeight: locale === "ar" ? 20 : 17 }}>
                      {letter}
                    </T>
                  )}
                </View>
                <T variant="callout" style={{ flex: 1, fontFamily: isChosen ? fam(600) : undefined }}>
                  {tx(o.text)}
                </T>
              </View>
              {reveal ? (
                <Animated.View entering={FadeIn.duration(220)} style={{ gap: 3, paddingStart: 40 }}>
                  <T variant="caption" style={{ color: o.correct ? c.success : c.critical }}>
                    {o.correct ? t("lessonsAnswer") : t("yourAnswer")}
                  </T>
                  <T variant="subhead" tone="secondary">
                    {tx(o.why)}
                  </T>
                </Animated.View>
              ) : null}
            </Press>
          );
        })}
      </View>
      {chosen !== null ? (
        <Animated.View entering={FadeInDown.duration(260)} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <T variant="headline" style={{ color: right ? c.success : c.text }}>
            {right ? t("right") : t("wrong")}
          </T>
          {back ? (
            <T variant="footnote" tone="tertiary" style={{ flex: 1 }}>
              {t("comesBack", { count: back })}
            </T>
          ) : null}
        </Animated.View>
      ) : null}
      {right && reached && climb ? <LevelReached level={reached} look={look} skill={tx(subSkillOf(climb.skill)?.name)} play={fresh !== null} /> : null}
    </View>
  );

  if (variant === "card") return <View style={[{ backgroundColor: c.surface, borderRadius: radius.card, padding: 18, marginHorizontal: 12 }, lift("card", c)]}>{body}</View>;
  return body;
});

/**
 * A new practice level: a band on the area's tone with a badge that pops and
 * bursts, "New practice level", the level's name, and the three practice
 * levels as steps with the new one filling in. About a second, once; under
 * reduced motion it fades in and nothing moves.
 */
export function LevelReached({ level, look, skill, play }: { level: PracticeLevel; look: Look; skill: string; play: boolean }) {
  const { reduceMotion } = useTheme();
  const { rtl } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const tl = useT("mobile.learn.levels");
  const animate = play && !reduceMotion;
  const enter = useSharedValue(play ? 0 : 1);
  const badge = useSharedValue(play ? 0 : 1);
  const fill = useSharedValue(play ? 0 : 1);
  const burst = useSharedValue(0);
  React.useEffect(() => {
    if (!play) return;
    if (reduceMotion) {
      enter.value = withTiming(1, FADE);
      badge.value = withTiming(1, FADE);
      fill.value = withTiming(1, FADE);
      return;
    }
    enter.value = withDelay(180, withSpring(1, spring.pop));
    badge.value = withDelay(260, withSequence(withTiming(1.18, { duration: 170, easing: Easing.out(Easing.quad) }), withSpring(1, spring.pop)));
    fill.value = withDelay(420, withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) }));
    burst.value = withDelay(300, withTiming(1, { duration: 900, easing: Easing.out(Easing.quad), reduceMotion: ReduceMotion.Never }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const bandStyle = useAnimatedStyle(() => (animate ? { opacity: Math.min(1, enter.value * 1.4), transform: [{ scale: 0.94 + 0.06 * enter.value }] } : { opacity: enter.value }));
  const badgeStyle = useAnimatedStyle(() => (animate ? { transform: [{ scale: badge.value }] } : { opacity: badge.value }));
  const fillStyle = useAnimatedStyle(() => (animate ? { transform: [{ scaleX: fill.value }] } : { opacity: fill.value }));
  const name = tx(levelName(level));
  const steps: PracticeLevel[] = [2, 3, 4];
  return (
    <Animated.View
      style={[{ borderRadius: radius.field, overflow: "hidden" }, bandStyle]}
      accessible
      accessibilityLabel={`${tl("reachedA11y", { level: name })}. ${tl("reachedBody", { skill })}`}
      testID="level-reached"
    >
      <ToneFill tone={look.tone} />
      <View style={{ padding: 16, gap: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View style={{ width: 52, height: 52 }}>
            {animate ? (
              <View style={{ position: "absolute", left: 12, top: 12 }}>
                <Burst t={burst} size={28} color="#FFFFFF" />
              </View>
            ) : null}
            <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: 26, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" }, badgeStyle]}>
              <ChevronsUp size={28} color={tone(look.tone).via} strokeWidth={2.6} />
            </Animated.View>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <T variant="caption" style={{ color: ON_TONE.soft }}>
              {tl("reached")}
            </T>
            <T variant="displaySm" style={{ color: ON_TONE.text }}>
              {name}
            </T>
            <T variant="footnote" style={{ color: ON_TONE.reading }} numberOfLines={2}>
              {tl("reachedBody", { skill })}
            </T>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {steps.map((s) => (
            <View key={s} style={{ flex: 1, gap: 5 }}>
              <View style={{ height: 6, borderRadius: 3, backgroundColor: ON_TONE.glass, overflow: "hidden" }}>
                {s < level ? <View style={[StyleSheet.absoluteFill, { backgroundColor: "#FFFFFF" }]} /> : null}
                {/* The new level fills from the reading start (transform origins are physical, so mirror it in Arabic). */}
                {s === level ? <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: "#FFFFFF", transformOrigin: rtl ? "right" : "left" }, fillStyle]} /> : null}
              </View>
              <T variant="caption" numberOfLines={1} style={{ color: s <= level ? ON_TONE.text : ON_TONE.soft, fontFamily: s === level ? fam(700) : undefined }}>
                {tx(levelName(s as Level))}
              </T>
            </View>
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

type CardProps = Omit<PracticeCardProps, "variant" | "answered">;

/** Props for a book lesson's question (a new question or a review). */
export function useBookPractice() {
  const t = useT("mobile.learn.practice");
  const tx = useTx();
  return React.useCallback((lesson: Lesson, book: Book | undefined, review: boolean): CardProps => ({ id: lesson.id, practice: lesson.practice, look: bookLook(book), label: review ? t("review", { book: tx(book?.title) }) : t("label") }), [t, tx]);
}

/** Props for one practice level of a skill track: "Proficient practice · Listening", or "Review · Proficient". */
export function useSkillPractice() {
  const tl = useT("mobile.learn.levels");
  const tx = useTx();
  return React.useCallback(
    (track: SkillTrack, level: PracticeLevel, review: boolean): CardProps => ({
      id: practiceId(track.skill, level),
      practice: practiceFor(track, level),
      look: areaLook(areaOf(track.skill)?.key),
      label: review ? tl("reviewOf", { level: tx(levelName(level)) }) : tl(`practice${level}`),
      detail: tx(subSkillOf(track.skill)?.name),
      climb: { skill: track.skill, level },
    }),
    [tl, tx],
  );
}
