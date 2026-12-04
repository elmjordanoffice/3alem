import * as React from "react";
import { StyleSheet, Text, View, type TextStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { ArrowLeft, ArrowRight, Check, Quote, Sparkles, X } from "lucide-react-native";
import type { Slide, Text as Tx } from "../../../src/lib/learn";
import type { SlideSource } from "./areas";
import { useLocale, useT } from "../i18n";
import { alpha, lift, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { SceneArt } from "../deck/art";
import { Burst, DrawnCheck } from "../ui/motion";
import { Press } from "../ui/press";
import { FitBox } from "./fit";
import { useFamily, useTx } from "./parts";
import { inkOf, ON_TONE, tone } from "./tones";

/**
 * A lesson's slides, one design per kind. Type is the hero: big, heavy and
 * tight, on the source's tone (a skill area's or a book's) or on paper with
 * the tone as accent.
 *
 * - cover: the tone, the lesson's scene art, a kicker pill, a very large title, the area or book at the foot.
 * - idea: the title and body on a lifted surface, over the tone.
 * - steps: big numerals in the tone, one step to a row.
 * - contrast: "Instead of" (muted, ✕) above "Try" (on the tone, ✓).
 * - script: a chat; "them" on the reading start, "you" on the end (mirrored in Arabic).
 * - rule: one bold statement on the tone.
 * - apply: what to do today, with an "I'll try it" button that answers back.
 *
 * Every slide fits its card without scrolling at any phone size, in both
 * languages: sizes start from the text's length and a FitBox steps them down
 * if a long text, a narrow phone or a large text setting still overflows.
 */

export interface SlideProps {
  slide: Slide;
  /** The tone and the name at the foot: a skill area for skill lessons, the book for book lessons and stories. */
  book: SlideSource | undefined;
  /** Seeds the cover's art. */
  seed: string;
  width: number;
  height: number;
  /** A post's carousel card, or a full-screen story page (more room above and below for its chrome). */
  variant?: "post" | "story";
  /** Space to keep clear for overlaid chrome (story bars, the "See lessons" button). */
  insetTop?: number;
  insetBottom?: number;
  tried?: boolean;
  onTry?: () => void;
  /** The cover's art draws itself in. */
  playArt?: boolean;
}

/** Plain text of a slide, for screen readers and for how long a story page stays. */
export function slideText(s: Slide, tx: (t: Tx | undefined) => string): string {
  switch (s.kind) {
    case "cover":
      return [tx(s.kicker), tx(s.title)].filter(Boolean).join(". ");
    case "idea":
    case "apply":
      return `${tx(s.title)}. ${tx(s.body)}`;
    case "steps":
      return [tx(s.title), ...s.steps.map((x, i) => `${i + 1}. ${tx(x)}`)].join(" ");
    case "contrast":
      return `${tx(s.title)}. ${tx(s.avoid)} ${tx(s.instead)}`;
    case "script":
      return [tx(s.title), ...s.lines.map((l) => tx(l.text))].join(" ");
    case "rule":
      return tx(s.text);
  }
}

/** Display sizes from the text's length: the shorter the line, the bigger it can be. */
function displaySize(len: number, steps: [number, number][], last: number) {
  for (const [max, size] of steps) if (len <= max) return size;
  return last;
}

/** Slide text: a size in points at the slide's scale, Latin tracked tight for display, Arabic never tracked and given room. */
function useSlideType() {
  const { rtl } = useLocale();
  const fam = useFamily();
  return React.useCallback(
    (size: number, weight: 400 | 500 | 600 | 700 | 800, kind: "display" | "reading" = "display", latin?: boolean): TextStyle => {
      const arabic = rtl && !latin;
      const line = kind === "display" ? (arabic ? 1.48 : size >= 26 ? 1.08 : 1.18) : arabic ? 1.72 : 1.42;
      return {
        fontFamily: fam(weight, latin),
        fontSize: Math.round(size * 2) / 2,
        lineHeight: Math.round(size * line),
        letterSpacing: arabic ? 0 : kind === "display" ? (size >= 26 ? -0.028 * size : -0.012 * size) : 0,
        textAlign: "auto",
      };
    },
    [rtl, fam],
  );
}

/** A line of slide text. Dynamic Type can grow it a little; the FitBox keeps it inside the card. */
function ST({ style, children, ...rest }: React.ComponentProps<typeof Text>) {
  return (
    <Text maxFontSizeMultiplier={1.3} {...rest} style={[{ writingDirection: "auto" }, style]}>
      {children}
    </Text>
  );
}

export const SlideView = React.memo(function SlideView(props: SlideProps) {
  const { slide } = props;
  switch (slide.kind) {
    case "cover":
      return <CoverSlide {...props} slide={slide} />;
    case "idea":
      return <IdeaSlide {...props} slide={slide} />;
    case "steps":
      return <StepsSlide {...props} slide={slide} />;
    case "contrast":
      return <ContrastSlide {...props} slide={slide} />;
    case "script":
      return <ScriptSlide {...props} slide={slide} />;
    case "rule":
      return <RuleSlide {...props} slide={slide} />;
    case "apply":
      return <ApplySlide {...props} slide={slide} />;
  }
});

type Of<K extends Slide["kind"]> = Omit<SlideProps, "slide"> & { slide: Extract<Slide, { kind: K }> };

/** Scale and padding for a slide of this size: 1 on a 366pt-wide card, a little more for a story. */
function useScale(width: number, variant: "post" | "story" = "post") {
  const u = Math.max(0.8, Math.min(1.3, width / 366)) * (variant === "story" ? 1.06 : 1);
  return { u, pad: Math.round(22 * Math.min(1.15, u)) };
}

/** The tone, full: covers and rules. Deep: the darker two stops, for the idea's ground and the last slide. */
function ToneGround({ book, deep }: { book: SlideSource | undefined; deep?: boolean }) {
  const s = tone(book?.tone);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={deep ? [s.via, s.to] : [s.from, s.via, s.to]} start={{ x: 0.05, y: 0 }} end={{ x: 0.95, y: 1 }} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={["rgba(255,255,255,0.13)", "rgba(255,255,255,0)"]} locations={[0, 0.5]} start={{ x: 0, y: 0 }} end={{ x: 0.7, y: 0.75 }} style={StyleSheet.absoluteFill} />
    </View>
  );
}

/** Paper: the theme's surface, washed with the book's tone from the top corner. */
function PaperGround({ book }: { book: SlideSource | undefined }) {
  const { c, dark } = useTheme();
  const s = tone(book?.tone);
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.surface }]}>
      <LinearGradient colors={[alpha(s.from, dark ? 0.32 : 0.12), alpha(s.from, 0)]} locations={[0, 0.7]} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 0.9 }} style={StyleSheet.absoluteFill} />
    </View>
  );
}

/** A small pill of white glass on the tone, for a kicker or an eyebrow. */
function GlassPill({ label, u, icon }: { label: string; u: number; icon?: React.ReactNode }) {
  const type = useSlideType();
  return (
    <View style={{ alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12 * u, minHeight: 28 * u, paddingVertical: 3, borderRadius: 999, backgroundColor: ON_TONE.glass, borderWidth: StyleSheet.hairlineWidth, borderColor: ON_TONE.edge }}>
      {icon}
      <ST numberOfLines={1} style={[type(13 * u, 700, "display"), { color: ON_TONE.text, letterSpacing: 0 }]}>
        {label}
      </ST>
    </View>
  );
}

/** The source (the skill area or the book) at the foot of a tone slide. */
function BookFoot({ book, u, trailing }: { book: SlideSource | undefined; u: number; trailing?: React.ReactNode }) {
  const tx = useTx();
  const type = useSlideType();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <View style={{ width: 22 * u, height: 3, borderRadius: 2, backgroundColor: ON_TONE.soft }} />
      <ST numberOfLines={1} style={[type(13.5 * u, 600, "display"), { color: ON_TONE.soft, flex: 1, letterSpacing: 0 }]}>
        {tx(book?.title)}
      </ST>
      {trailing}
    </View>
  );
}

function CoverSlide({ slide, book, seed, width, height, variant, insetTop = 0, insetBottom = 0, playArt }: Of<"cover">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { rtl } = useLocale();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const size = displaySize(title.length, [[36, 40], [52, 36], [68, 32], [84, 29]], 26) * u * (rtl ? 0.96 : 1);
  const artH = Math.round(height * 0.52);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} />
      <View pointerEvents="none" style={{ position: "absolute", top: insetTop * 0.5, left: 0, right: 0, opacity: 0.6 }}>
        <SceneArt seed={seed} width={width} height={artH} play={Boolean(playArt)} />
      </View>
      {/* The lower half deepens toward the tone's last stop, so the title always sits on a calm ground. */}
      <LinearGradient pointerEvents="none" colors={[alpha(tone(book?.tone).to, 0), alpha(tone(book?.tone).to, 0.55)]} locations={[0.3, 1]} style={StyleSheet.absoluteFill} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        {slide.kicker ? <GlassPill label={tx(slide.kicker)} u={u} /> : <View />}
        <FitBox align={1}>
          {(k) => (
            <ST accessibilityRole="header" style={[type(size * k, 800), { color: ON_TONE.text }]}>
              {title}
            </ST>
          )}
        </FitBox>
        <BookFoot
          book={book}
          u={u}
          trailing={
            variant !== "story" ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <ST style={[type(13 * u, 600, "display"), { color: ON_TONE.soft, letterSpacing: 0 }]}>{t("swipe")}</ST>
                <Arrow size={15 * u} color={ON_TONE.soft} strokeWidth={2.4} />
              </View>
            ) : null
          }
        />
      </View>
    </View>
  );
}

function IdeaSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"idea">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { c } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const body = tx(slide.body);
  const tSize = displaySize(title.length, [[24, 30], [40, 27], [56, 24]], 22) * u;
  const bSize = (body.length <= 150 ? 19.5 : body.length <= 200 ? 18.5 : 17.5) * u;
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} deep />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        <GlassPill label={t("idea")} u={u} icon={<Sparkles size={13 * u} color={ON_TONE.text} strokeWidth={2.2} />} />
        {variant === "story" ? (
          // A story page is tall: the surface hugs its text, in the middle.
          <FitBox align={0.5}>
            {(k) => (
              <View style={{ borderRadius: 24, backgroundColor: c.surface, padding: pad * 1.05 * k, gap: 14 * u * k, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(255,255,255,0.1)" }}>
                <View style={{ width: 28, height: 4, borderRadius: 2, backgroundColor: inkOf(book?.tone, c) }} />
                <ST accessibilityRole="header" style={[type(tSize * 1.12 * k, 800), { color: c.text }]}>
                  {title}
                </ST>
                <ST style={[type(bSize * 1.08 * k, 400, "reading"), { color: c.secondary }]}>{body}</ST>
              </View>
            )}
          </FitBox>
        ) : (
          <View style={[{ flex: 1, borderRadius: 22, backgroundColor: c.surface }, lift("float", c)]}>
            <View style={{ flex: 1, padding: pad * 0.95, borderRadius: 22, overflow: "hidden" }}>
              <View style={{ width: 28, height: 4, borderRadius: 2, backgroundColor: inkOf(book?.tone, c), marginBottom: 14 * u }} />
              <FitBox align={0.42}>
                {(k) => (
                  <View style={{ gap: 12 * u * k }}>
                    <ST accessibilityRole="header" style={[type(tSize * k, 800), { color: c.text }]}>
                      {title}
                    </ST>
                    <ST style={[type(bSize * k, 400, "reading"), { color: c.secondary }]}>{body}</ST>
                  </View>
                )}
              </FitBox>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

function StepsSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"steps">) {
  const tx = useTx();
  const { c } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const steps = slide.steps.map(tx);
  const total = steps.join("").length;
  const tSize = displaySize(title.length, [[24, 29], [40, 26]], 23) * u;
  const sSize = (total <= 130 ? 18.5 : total <= 220 ? 17 : 15.5) * u;
  const nSize = (steps.length <= 3 ? 40 : 34) * u;
  const ink = inkOf(book?.tone, c);
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.38}>
          {(k) => (
            <View style={{ gap: 16 * u * k }}>
              <View style={{ gap: 12 * u * k }}>
                <View style={{ width: 28, height: 4, borderRadius: 2, backgroundColor: ink }} />
                <ST accessibilityRole="header" style={[type(tSize * k, 800), { color: c.text }]}>
                  {title}
                </ST>
              </View>
              <View>
                {steps.map((s, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: 14 * u, paddingVertical: 11 * u * k, borderTopWidth: i ? StyleSheet.hairlineWidth * 2 : 0, borderTopColor: c.hairline }}>
                    <ST style={[type(nSize * k, 800, "display", true), { color: ink, width: nSize * 0.78 * k, lineHeight: nSize * k * 1.0, fontVariant: ["tabular-nums"], textAlign: "center" }]}>{i + 1}</ST>
                    <ST style={[type(sSize * k, 500, "reading"), { color: c.text, flex: 1, paddingTop: Math.max(0, (nSize * k - sSize * k * 1.42) / 2) }]}>{s}</ST>
                  </View>
                ))}
              </View>
            </View>
          )}
        </FitBox>
      </View>
    </View>
  );
}

function ContrastSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"contrast">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { c, dark } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const avoid = tx(slide.avoid);
  const instead = tx(slide.instead);
  const tSize = displaySize(title.length, [[26, 28], [44, 25]], 22) * u;
  const len = Math.max(avoid.length, instead.length);
  const xSize = (len <= 80 ? 18 : len <= 120 ? 17 : 16) * u;
  const s = tone(book?.tone);
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.4}>
          {(k) => (
            <View style={{ gap: 16 * u * k }}>
              <View style={{ gap: 12 * u * k }}>
                <View style={{ width: 28, height: 4, borderRadius: 2, backgroundColor: inkOf(book?.tone, c) }} />
                <ST accessibilityRole="header" style={[type(tSize * k, 800), { color: c.text }]}>
                  {title}
                </ST>
              </View>
              <View style={{ gap: 10 * u * k }}>
                <View style={{ borderRadius: 18, padding: 16 * u * k, gap: 8 * k, backgroundColor: dark ? c.surfaceSunken : c.surfaceSunken }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <View style={{ width: 22 * u * k, height: 22 * u * k, borderRadius: 11 * u * k, backgroundColor: dark ? "rgba(255,255,255,0.08)" : "rgba(27,24,64,0.08)", alignItems: "center", justifyContent: "center" }}>
                      <X size={13 * u * k} color={c.tertiary} strokeWidth={3} />
                    </View>
                    <ST style={[type(13.5 * u * k, 700, "display"), { color: c.tertiary, letterSpacing: 0 }]}>{t("insteadOf")}</ST>
                  </View>
                  <ST style={[type(xSize * k, 400, "reading"), { color: c.secondary }]}>{avoid}</ST>
                </View>
                <View style={[{ borderRadius: 18, backgroundColor: s.via }, lift("glow", c, s.glow)]}>
                  <View style={[StyleSheet.absoluteFill, { borderRadius: 18, overflow: "hidden" }]}>
                    <LinearGradient colors={[s.from, s.via]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
                  </View>
                  <View style={{ padding: 16 * u * k, gap: 8 * k }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                      <View style={{ width: 22 * u * k, height: 22 * u * k, borderRadius: 11 * u * k, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" }}>
                        <Check size={13 * u * k} color={s.via} strokeWidth={3.2} />
                      </View>
                      <ST style={[type(13.5 * u * k, 700, "display"), { color: ON_TONE.text, letterSpacing: 0 }]}>{t("try")}</ST>
                    </View>
                    <ST style={[type(xSize * k, 600, "reading"), { color: ON_TONE.text }]}>{instead}</ST>
                  </View>
                </View>
              </View>
            </View>
          )}
        </FitBox>
      </View>
    </View>
  );
}

function ScriptSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"script">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { c, dark } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const lines = slide.lines.map((l) => ({ who: l.who, text: tx(l.text) }));
  const total = lines.reduce((a, l) => a + l.text.length, 0);
  const tSize = displaySize(title.length, [[26, 27], [44, 24]], 22) * u;
  const bSize = (total <= 160 ? 17.5 : total <= 260 ? 16.5 : 15.5) * u;
  const s = tone(book?.tone);
  const R = 20;
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.4}>
          {(k) => (
            <View style={{ gap: 16 * u * k }}>
              <View style={{ gap: 12 * u * k }}>
                <View style={{ width: 28, height: 4, borderRadius: 2, backgroundColor: inkOf(book?.tone, c) }} />
                <ST accessibilityRole="header" style={[type(tSize * k, 800), { color: c.text }]}>
                  {title}
                </ST>
              </View>
              <View style={{ gap: 6 * u * k }}>
                {lines.map((l, i) => {
                  const mine = l.who === "you";
                  const first = i === 0 || lines[i - 1]!.who !== l.who;
                  // The tail corner is on the speaker's side: the reading start for them, the end for you (logical, so it mirrors in Arabic).
                  const corners = { borderRadius: R, ...(mine ? { borderBottomEndRadius: 6 } : { borderBottomStartRadius: 6 }) };
                  return (
                    <View key={i} style={{ alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "86%", gap: 4, marginTop: first && i ? 6 * u * k : 0 }}>
                      {first ? (
                        <ST style={[type(12 * u * k, 700, "display"), { color: c.tertiary, letterSpacing: 0, alignSelf: mine ? "flex-end" : "flex-start", paddingHorizontal: 4 }]}>{mine ? t("you") : t("them")}</ST>
                      ) : null}
                      <View style={[corners, { backgroundColor: mine ? s.via : dark ? c.surfaceSunken : c.field, overflow: "hidden" }]}>
                        {mine ? <LinearGradient colors={[s.from, s.via]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} /> : null}
                        <ST style={[type(bSize * k, mine ? 500 : 400, "reading"), { color: mine ? ON_TONE.text : c.text, paddingHorizontal: 14 * u * k, paddingVertical: 9 * u * k }]}>{l.text}</ST>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          )}
        </FitBox>
      </View>
    </View>
  );
}

function RuleSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"rule">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { rtl } = useLocale();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const text = tx(slide.text);
  const size = displaySize(text.length, [[36, 38], [52, 34], [68, 31]], 28) * u * (rtl ? 0.96 : 1);
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} />
      {/* A large closing quote, faint, in the far corner under the statement. */}
      <View pointerEvents="none" style={{ position: "absolute", bottom: insetBottom + pad * 1.6, end: pad * 0.7, opacity: 0.14 }}>
        <Quote size={110 * u} color="#FFFFFF" strokeWidth={1.4} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        <GlassPill label={t("remember")} u={u} />
        <FitBox align={0.5}>
          {(k) => (
            <ST accessibilityRole="header" style={[type(size * k, 800), { color: ON_TONE.text }]}>
              {text}
            </ST>
          )}
        </FitBox>
        <BookFoot book={book} u={u} />
      </View>
    </View>
  );
}

function ApplySlide({ slide, book, seed, width, height, variant, insetTop = 0, insetBottom = 0, tried, onTry }: Of<"apply">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const body = tx(slide.body);
  const tSize = displaySize(title.length, [[20, 34], [36, 29]], 25) * u;
  const bSize = (body.length <= 140 ? 20 : body.length <= 190 ? 19 : 18) * u;
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} deep />
      <View pointerEvents="none" style={{ position: "absolute", bottom: -height * 0.12, left: 0, right: 0, opacity: 0.22, transform: [{ rotate: "180deg" }] }}>
        <SceneArt seed={`${seed}:apply`} width={width} height={Math.round(height * 0.5)} play={false} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 16 * u }}>
        <FitBox align={0.45}>
          {(k) => (
            <View style={{ gap: 14 * u * k }}>
              <View style={{ width: 46 * u * k, height: 46 * u * k, borderRadius: 23 * u * k, backgroundColor: ON_TONE.glass, borderWidth: StyleSheet.hairlineWidth, borderColor: ON_TONE.edge, alignItems: "center", justifyContent: "center" }}>
                <Sparkles size={22 * u * k} color={ON_TONE.text} strokeWidth={2} />
              </View>
              <ST accessibilityRole="header" style={[type(tSize * k, 800), { color: ON_TONE.text }]}>
                {title}
              </ST>
              <ST style={[type(bSize * k, 400, "reading"), { color: ON_TONE.reading }]}>{body}</ST>
            </View>
          )}
        </FitBox>
        {onTry ? <TryButton tried={Boolean(tried)} onTry={onTry} u={u} toneVia={tone(book?.tone).via} label={t("tryIt")} done={t("tried")} doneBody={t("triedBody")} /> : null}
      </View>
    </View>
  );
}

/**
 * "I'll try it": a white pill on the tone. Pressed, it settles into glass,
 * draws a check and a few particles fly, with a success haptic. Under reduced
 * motion it simply fades to its new state.
 */
function TryButton({ tried, onTry, u, toneVia, label, done, doneBody }: { tried: boolean; onTry: () => void; u: number; toneVia: string; label: string; done: string; doneBody: string }) {
  const { reduceMotion } = useTheme();
  const type = useSlideType();
  const burst = useSharedValue(0);
  const pop = useSharedValue(1);
  const [fresh, setFresh] = React.useState(false);
  const h = Math.round(54 * Math.min(1.1, u));
  const press = () => {
    if (tried) return;
    haptic.success();
    setFresh(true);
    onTry();
    if (!reduceMotion) {
      burst.value = 0;
      burst.value = withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) });
      pop.value = withSequence(withTiming(0.94, { duration: 90 }), withSpring(1, spring.pop));
    }
  };
  const style = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  return (
    <View style={{ height: h }}>
      <Animated.View style={[{ flex: 1 }, style]}>
        <Press
          onPress={press}
          depth={tried ? 0 : 0.96}
          accessibilityLabel={tried ? `${done}. ${doneBody}` : label}
          accessibilityState={{ checked: tried }}
          style={{ flex: 1, borderRadius: h / 2, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 10, backgroundColor: tried ? ON_TONE.glassStrong : "#FFFFFF", borderWidth: tried ? StyleSheet.hairlineWidth : 0, borderColor: ON_TONE.edge }}
        >
          {tried ? (
            <>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" }}>
                {fresh ? <DrawnCheck size={20} color={toneVia} strokeWidth={3} /> : <Check size={17} color={toneVia} strokeWidth={3.2} />}
              </View>
              <ST numberOfLines={1} style={[type(16.5 * Math.min(1.1, u), 700, "display"), { color: ON_TONE.text, letterSpacing: 0, flexShrink: 1 }]}>
                {done}
                <ST style={[type(15 * Math.min(1.1, u), 500, "display"), { color: ON_TONE.soft, letterSpacing: 0 }]}>{`  ${doneBody}`}</ST>
              </ST>
            </>
          ) : (
            <ST numberOfLines={1} style={[type(17 * Math.min(1.1, u), 800, "display"), { color: toneVia, letterSpacing: 0 }]}>
              {label}
            </ST>
          )}
        </Press>
      </Animated.View>
      {fresh && !reduceMotion ? (
        <View pointerEvents="none" style={{ position: "absolute", top: h / 2 - 14, left: "50%", marginLeft: -14 }}>
          <Burst t={burst} size={28} color="#FFFFFF" />
        </View>
      ) : null}
    </View>
  );
}
