import * as React from "react";
import { Text, View, type TextProps, type TextStyle } from "react-native";
import { useLocale } from "../i18n";
import { fonts, useTheme } from "../theme";

export type Variant =
  | "display"
  | "displayMd"
  | "displaySm"
  | "title"
  | "title2"
  | "prompt"
  | "headline"
  | "body"
  | "bodyStrong"
  | "callout"
  | "subhead"
  | "footnote"
  | "caption"
  | "label"
  | "stat";

export type Tone =
  | "text"
  | "secondary"
  | "tertiary"
  | "muted"
  | "action"
  | "actionText"
  | "accentText"
  | "signal"
  | "signalInk"
  | "signalText"
  | "critical"
  | "warning"
  | "heroText"
  | "heroSecondary";

interface Spec {
  family: string;
  size: number;
  line: number;
  tracking?: number;
  upper?: boolean;
  /** Equal-width lining figures, so numbers line up and never jump while they change. */
  figures?: boolean;
  /** Cap for Dynamic Type growth, so display type never breaks the layout. */
  maxScale: number;
}

/**
 * Headline type, in one place: one weight and one tracking per language.
 * Fraunces 500, a hair tight; Noto Naskh Arabic 700, never letter-spaced.
 * Covers and slides that size their own headlines take it from here too.
 */
const HEAD_TRACKING = -0.012;
export function headType(size: number, rtl: boolean, line?: number): { fontFamily: string; fontSize: number; lineHeight: number; letterSpacing: number } {
  return {
    fontFamily: rtl ? fonts.serifArabic : fonts.serif,
    fontSize: size,
    lineHeight: Math.round(line ?? size * (rtl ? 1.62 : size >= 26 ? 1.14 : 1.22)),
    letterSpacing: rtl ? 0 : size * HEAD_TRACKING,
  };
}
const head = (size: number, line: number, maxScale: number): Spec => ({ family: fonts.serif, size, line, tracking: size * HEAD_TRACKING, maxScale });
const headAr = (size: number, line: number, maxScale: number): Spec => ({ family: fonts.serifArabic, size, line, maxScale });

/** Big numbers, one shared style in both languages: the headline serif with lining, equal-width figures. */
const STAT: Spec = { family: fonts.serif, size: 28, line: 34, tracking: 28 * HEAD_TRACKING, figures: true, maxScale: 1.3 };

/**
 * The type scale. Headlines are a serif at one weight and one tracking;
 * everything people read and tap is Plus Jakarta Sans (Latin) or Readex Pro
 * (Arabic). Small uppercase eyebrows are the only spaced-out type. Arabic gets
 * a line height of at least 1.6 and never any letter-spacing.
 */
const LATIN: Record<Variant, Spec> = {
  display: head(33, 38, 1.25),
  displayMd: head(28, 33, 1.25),
  displaySm: head(22, 28, 1.3),
  title: head(29, 34, 1.5),
  title2: head(22, 28, 1.6),
  prompt: { family: fonts.sans[600], size: 20, line: 28, tracking: -0.12, maxScale: 1.6 },
  headline: { family: fonts.sans[600], size: 16, line: 22, tracking: -0.1, maxScale: 1.8 },
  body: { family: fonts.sans[400], size: 17, line: 26, maxScale: 2 },
  bodyStrong: { family: fonts.sans[600], size: 17, line: 25, tracking: -0.1, maxScale: 2 },
  callout: { family: fonts.sans[400], size: 16, line: 24, maxScale: 2 },
  subhead: { family: fonts.sans[500], size: 15, line: 21, maxScale: 2 },
  footnote: { family: fonts.sans[500], size: 13, line: 18, maxScale: 1.8 },
  caption: { family: fonts.sans[600], size: 12, line: 16, maxScale: 1.6 },
  label: { family: fonts.sans[700], size: 11.5, line: 15, tracking: 0.7, upper: true, maxScale: 1.4 },
  stat: STAT,
};

const ARABIC: Record<Variant, Spec> = {
  display: headAr(30, 50, 1.25),
  displayMd: headAr(27, 45, 1.25),
  displaySm: headAr(21, 35, 1.3),
  title: headAr(27, 46, 1.5),
  title2: headAr(21, 35, 1.6),
  prompt: { family: fonts.arabic[600], size: 19, line: 33, maxScale: 1.6 },
  headline: { family: fonts.arabic[600], size: 16, line: 27, maxScale: 1.8 },
  body: { family: fonts.arabic[400], size: 17, line: 30, maxScale: 2 },
  bodyStrong: { family: fonts.arabic[500], size: 17, line: 30, maxScale: 2 },
  callout: { family: fonts.arabic[400], size: 16, line: 28, maxScale: 2 },
  subhead: { family: fonts.arabic[400], size: 15, line: 26, maxScale: 2 },
  footnote: { family: fonts.arabic[400], size: 13.5, line: 23, maxScale: 1.8 },
  caption: { family: fonts.arabic[500], size: 12.5, line: 21, maxScale: 1.6 },
  label: { family: fonts.arabic[600], size: 13, line: 21, maxScale: 1.4 },
  // Numbers stay Latin in both languages.
  stat: STAT,
};

export function useTypeSpec(variant: Variant) {
  const { rtl } = useLocale();
  const { largerText } = useTheme();
  const s = (rtl ? ARABIC : LATIN)[variant];
  const k = largerText ? 1.15 : 1;
  return { ...s, size: Math.round(s.size * k * 2) / 2, line: Math.round(s.line * k) };
}

export function useTone(tone: Tone): string {
  const { c } = useTheme();
  return c[tone];
}

export interface TProps extends TextProps {
  variant?: Variant;
  tone?: Tone;
  align?: "start" | "center" | "end";
  /** Force Latin type (numbers, codes) even in Arabic. */
  latin?: boolean;
  children?: React.ReactNode;
}

export function T({ variant = "body", tone = "text", align = "start", latin, style, children, ...rest }: TProps) {
  const { rtl } = useLocale();
  const { largerText } = useTheme();
  const spec = (rtl && !latin ? ARABIC : LATIN)[variant];
  const k = largerText ? 1.15 : 1;
  const color = useTone(tone);
  const base: TextStyle = {
    fontFamily: spec.family,
    fontSize: Math.round(spec.size * k * 2) / 2,
    lineHeight: Math.round(spec.line * k),
    color,
    textAlign: align,
    // Arabic is never letter-spaced; a number in the shared stat style is Latin in both languages.
    ...(spec.tracking && (latin || !rtl || spec.figures) ? { letterSpacing: spec.tracking } : null),
    ...(spec.figures ? { fontVariant: ["lining-nums", "tabular-nums"] } : null),
    ...(spec.upper ? { textTransform: "uppercase" } : null),
  };
  return (
    <Text maxFontSizeMultiplier={spec.maxScale} {...rest} style={[base, style]}>
      {children}
    </Text>
  );
}

const BULLET = /^\s*[-•*–]\s+/;

/**
 * Running text split into its paragraphs (blank lines in the source), with
 * room between them, and "- " lines set as a list with hanging bullets:
 * emails, memos and scenarios read like the real thing.
 */
export function Paragraphs({ text, gap = 14, ...props }: Omit<TProps, "children"> & { text: string; gap?: number }) {
  const parts = React.useMemo(() => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean), [text]);
  const block = (p: string, key: number) => {
    const lines = p.split("\n");
    if (!lines.some((l) => BULLET.test(l))) {
      return (
        <T key={key} {...props}>
          {p}
        </T>
      );
    }
    return (
      <View key={key} style={{ gap: 8 }}>
        {lines.map((l, j) =>
          BULLET.test(l) ? (
            <View key={j} style={{ flexDirection: "row", gap: 10 }}>
              <T {...props} style={[props.style, { width: 12 }]}>
                •
              </T>
              <T {...props} style={[props.style, { flex: 1 }]}>
                {l.replace(BULLET, "")}
              </T>
            </View>
          ) : (
            <T key={j} {...props}>
              {l}
            </T>
          ),
        )}
      </View>
    );
  };
  if (parts.length < 2) return block(text.trim(), 0);
  return <View style={{ gap }}>{parts.map(block)}</View>;
}
