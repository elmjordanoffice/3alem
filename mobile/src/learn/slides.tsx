import * as React from "react";
import { StyleSheet, Text, View, type TextStyle } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { ArrowLeft, ArrowRight, Check, Quote, X } from "lucide-react-native";
import type { Slide, Text as Tx } from "../../../src/lib/learn";
import type { SlideSource } from "./areas";
import { useLocale, useT } from "../i18n";
import { spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Burst, DrawnCheck } from "../ui/motion";
import { Press } from "../ui/press";
import { FitBox } from "./fit";
import { Motif } from "./motif";
import { useFamily, useSerif, useTx } from "./parts";
import { inkOf, ON_TONE, tone } from "./tones";

/**
 * A lesson's slides, one design per kind. Paper: headlines in the serif, the
 * source's flat hue (a skill area's or a book's) for the bold slides and its
 * ink as the accent on paper. No gradients, no glow.
 *
 * - cover: the hue and its motif, a small kicker, a large serif title, the area or book at the foot.
 * - idea: paper, a kicker in the hue's ink, the title and body.
 * - steps: big serif numerals in the ink, one step to a row.
 * - contrast: "Instead of" (a quiet rule) above "Try" (a rule in the ink).
 * - script: a chat; "them" on the reading start, "you" on the end (mirrored in Arabic).
 * - rule: one statement on the hue.
 * - apply: what to do today, on the hue, with an "I'll try it" button that answers back.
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

/**
 * Slide text: a size in points at the slide's scale. "serif" is the headline
 * face; "display" short interface lines (kickers, labels); "reading" body text.
 * Latin headlines are a little tight; Arabic is never tracked and given room.
 */
function useSlideType() {
  const { rtl } = useLocale();
  const fam = useFamily();
  const serif = useSerif();
  return React.useCallback(
    (size: number, weight: 400 | 500 | 600 | 700 | 800, kind: "display" | "reading" | "serif" = "display", latin?: boolean): TextStyle => {
      const arabic = rtl && !latin;
      const line = kind === "serif" ? (arabic ? 1.62 : size >= 26 ? 1.1 : 1.18) : kind === "display" ? (arabic ? 1.5 : 1.2) : arabic ? 1.72 : 1.45;
      return {
        fontFamily: kind === "serif" ? serif(latin) : fam(weight, latin),
        fontSize: Math.round(size * 2) / 2,
        lineHeight: Math.round(size * line),
        letterSpacing: arabic ? 0 : kind === "serif" ? -0.016 * size : 0,
        textAlign: "auto",
      };
    },
    [rtl, fam, serif],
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

/** The hue, flat: covers, rules and the last slide. */
function ToneGround({ book }: { book: SlideSource | undefined; deep?: boolean }) {
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tone(book?.tone).fill }]} />;
}

/** Paper: the theme's surface. */
function PaperGround(_: { book: SlideSource | undefined }) {
  const { c } = useTheme();
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.surface }]} />;
}

/** A small uppercase kicker: white on the hue, or the hue's ink on paper. */
function Kicker({ label, u, color }: { label: string; u: number; color: string }) {
  const type = useSlideType();
  const { rtl } = useLocale();
  return (
    <ST numberOfLines={1} style={[type((rtl ? 13.5 : 12) * u, 700, "display"), { color, letterSpacing: rtl ? 0 : 0.9, textTransform: rtl ? "none" : "uppercase" }]}>
      {label}
    </ST>
  );
}

/** The source (the skill area or the book) at the foot of a slide on the hue. */
function BookFoot({ book, u, trailing }: { book: SlideSource | undefined; u: number; trailing?: React.ReactNode }) {
  const tx = useTx();
  const type = useSlideType();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <ST numberOfLines={1} style={[type(13.5 * u, 600, "display"), { color: ON_TONE.soft, flex: 1 }]}>
        {tx(book?.title)}
      </ST>
      {trailing}
    </View>
  );
}

function CoverSlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0 }: Of<"cover">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const { rtl } = useLocale();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const size = displaySize(title.length, [[36, 40], [52, 36], [68, 33], [84, 30]], 27) * u * (rtl ? 0.94 : 1);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} />
      <View style={{ position: "absolute", top: insetTop * 0.6, end: 0, width, height: width }} pointerEvents="none">
        <Motif hue={book?.tone} size={Math.round(Math.min(width, height) * 0.66)} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        {slide.kicker ? <Kicker label={tx(slide.kicker)} u={u} color={ON_TONE.soft} /> : <View />}
        <FitBox align={1}>
          {(k) => (
            <ST accessibilityRole="header" style={[type(size * k, 600, "serif"), { color: ON_TONE.text }]}>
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
                <ST style={[type(13 * u, 600, "display"), { color: ON_TONE.soft }]}>{t("swipe")}</ST>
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
  const tSize = displaySize(title.length, [[24, 31], [40, 28], [56, 25]], 23) * u * (variant === "story" ? 1.08 : 1);
  const bSize = (body.length <= 150 ? 19 : body.length <= 200 ? 18 : 17) * u * (variant === "story" ? 1.04 : 1);
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        <Kicker label={t("idea")} u={u} color={inkOf(book?.tone, c)} />
        <FitBox align={variant === "story" ? 0.5 : 0.4}>
          {(k) => (
            <View style={{ gap: 14 * u * k }}>
              <ST accessibilityRole="header" style={[type(tSize * k, 600, "serif"), { color: c.text }]}>
                {title}
              </ST>
              <ST style={[type(bSize * k, 400, "reading"), { color: c.secondary }]}>{body}</ST>
            </View>
          )}
        </FitBox>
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
  const tSize = displaySize(title.length, [[24, 30], [40, 27]], 24) * u;
  const sSize = (total <= 130 ? 18 : total <= 220 ? 16.5 : 15.5) * u;
  const nSize = (steps.length <= 3 ? 34 : 30) * u;
  const ink = inkOf(book?.tone, c);
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.38}>
          {(k) => (
            <View style={{ gap: 14 * u * k }}>
              <ST accessibilityRole="header" style={[type(tSize * k, 600, "serif"), { color: c.text }]}>
                {title}
              </ST>
              <View>
                {steps.map((s, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: 14 * u, paddingVertical: 11 * u * k, borderTopWidth: i ? StyleSheet.hairlineWidth * 2 : 0, borderTopColor: c.hairline }}>
                    <ST style={[type(nSize * k, 600, "serif", true), { color: ink, width: nSize * 0.7 * k, lineHeight: nSize * k * 1.0, fontVariant: ["tabular-nums"], textAlign: "center" }]}>{i + 1}</ST>
                    <ST style={[type(sSize * k, 500, "reading"), { color: c.text, flex: 1, paddingTop: Math.max(0, (nSize * k - sSize * k * 1.45) / 2) }]}>{s}</ST>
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
  const { c } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const avoid = tx(slide.avoid);
  const instead = tx(slide.instead);
  const tSize = displaySize(title.length, [[26, 29], [44, 26]], 23) * u;
  const len = Math.max(avoid.length, instead.length);
  const xSize = (len <= 80 ? 18 : len <= 120 ? 17 : 16) * u;
  const ink = inkOf(book?.tone, c);
  const block = (label: string, body: string, on: boolean, k: number) => (
    <View style={{ borderStartWidth: 3, borderStartColor: on ? ink : c.hairlineStrong, paddingStart: 16 * u * k, gap: 6 * k }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        {on ? <Check size={14 * u * k} color={ink} strokeWidth={3} /> : <X size={14 * u * k} color={c.tertiary} strokeWidth={3} />}
        <Kicker label={label} u={u * k} color={on ? ink : c.tertiary} />
      </View>
      <ST style={[type(xSize * k, on ? 600 : 400, "reading"), { color: on ? c.text : c.secondary }]}>{body}</ST>
    </View>
  );
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.4}>
          {(k) => (
            <View style={{ gap: 22 * u * k }}>
              <ST accessibilityRole="header" style={[type(tSize * k, 600, "serif"), { color: c.text }]}>
                {title}
              </ST>
              {block(t("insteadOf"), avoid, false, k)}
              {block(t("try"), instead, true, k)}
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
  const { c } = useTheme();
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const lines = slide.lines.map((l) => ({ who: l.who, text: tx(l.text) }));
  const total = lines.reduce((a, l) => a + l.text.length, 0);
  const tSize = displaySize(title.length, [[26, 28], [44, 25]], 23) * u;
  const bSize = (total <= 160 ? 17.5 : total <= 260 ? 16.5 : 15.5) * u;
  const fill = tone(book?.tone).fill;
  const R = 20;
  return (
    <View style={{ width, height }}>
      <PaperGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom }}>
        <FitBox align={0.4}>
          {(k) => (
            <View style={{ gap: 16 * u * k }}>
              <ST accessibilityRole="header" style={[type(tSize * k, 600, "serif"), { color: c.text }]}>
                {title}
              </ST>
              <View style={{ gap: 6 * u * k }}>
                {lines.map((l, i) => {
                  const mine = l.who === "you";
                  const first = i === 0 || lines[i - 1]!.who !== l.who;
                  // The tail corner is on the speaker's side: the reading start for them, the end for you (logical, so it mirrors in Arabic).
                  const corners = { borderRadius: R, ...(mine ? { borderBottomEndRadius: 6 } : { borderBottomStartRadius: 6 }) };
                  return (
                    <View key={i} style={{ alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "86%", gap: 4, marginTop: first && i ? 6 * u * k : 0 }}>
                      {first ? (
                        <ST style={[type(12 * u * k, 700, "display"), { color: c.tertiary, alignSelf: mine ? "flex-end" : "flex-start", paddingHorizontal: 4 }]}>{mine ? t("you") : t("them")}</ST>
                      ) : null}
                      <View style={[corners, { backgroundColor: mine ? fill : c.surfaceSunken }]}>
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
  const size = displaySize(text.length, [[36, 38], [52, 34], [68, 31]], 28) * u * (rtl ? 0.94 : 1);
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} />
      {/* A large closing quote, faint, in the far corner under the statement. */}
      <View pointerEvents="none" style={{ position: "absolute", bottom: insetBottom + pad * 1.6, end: pad * 0.7, opacity: 0.16 }}>
        <Quote size={110 * u} color="#FFFFFF" strokeWidth={1.4} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 14 * u }}>
        <Kicker label={t("remember")} u={u} color={ON_TONE.soft} />
        <FitBox align={0.5}>
          {(k) => (
            <ST accessibilityRole="header" style={[type(size * k, 600, "serif"), { color: ON_TONE.text }]}>
              {text}
            </ST>
          )}
        </FitBox>
        <BookFoot book={book} u={u} />
      </View>
    </View>
  );
}

function ApplySlide({ slide, book, width, height, variant, insetTop = 0, insetBottom = 0, tried, onTry }: Of<"apply">) {
  const tx = useTx();
  const t = useT("mobile.learn.post");
  const type = useSlideType();
  const { u, pad } = useScale(width, variant);
  const title = tx(slide.title);
  const body = tx(slide.body);
  const tSize = displaySize(title.length, [[20, 34], [36, 30]], 26) * u;
  const bSize = (body.length <= 140 ? 19.5 : body.length <= 190 ? 18.5 : 17.5) * u;
  return (
    <View style={{ width, height }}>
      <ToneGround book={book} />
      <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad + insetTop, paddingBottom: pad + insetBottom, gap: 16 * u }}>
        <Kicker label={t("today")} u={u} color={ON_TONE.soft} />
        <FitBox align={0.45}>
          {(k) => (
            <View style={{ gap: 14 * u * k }}>
              <ST accessibilityRole="header" style={[type(tSize * k, 600, "serif"), { color: ON_TONE.text }]}>
                {title}
              </ST>
              <ST style={[type(bSize * k, 400, "reading"), { color: ON_TONE.reading }]}>{body}</ST>
            </View>
          )}
        </FitBox>
        {onTry ? <TryButton tried={Boolean(tried)} onTry={onTry} u={u} toneVia={tone(book?.tone).fill} label={t("tryIt")} done={t("tried")} doneBody={t("triedBody")} /> : null}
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
              <ST numberOfLines={1} style={[type(16.5 * Math.min(1.1, u), 700, "display"), { color: ON_TONE.text, flexShrink: 1 }]}>
                {done}
                <ST style={[type(15 * Math.min(1.1, u), 500, "display"), { color: ON_TONE.soft }]}>{`  ${doneBody}`}</ST>
              </ST>
            </>
          ) : (
            <ST numberOfLines={1} style={[type(17 * Math.min(1.1, u), 700, "display"), { color: toneVia }]}>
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
