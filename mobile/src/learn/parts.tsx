import * as React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from "react-native-svg";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, ArrowRight, Check } from "lucide-react-native";
import type { Book, Lesson, Text, Tone } from "../../../src/lib/learn";
import { useLocale, useT } from "../i18n";
import { fonts, HIT, lift, radius, useTheme } from "../theme";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { areaLook, bookLook, type Look } from "./areas";
import { iconOf, inkOf, ON_TONE, STORY_RING, tone } from "./tones";

/** A shared Text in the current language. */
export function useTx() {
  const { locale } = useLocale();
  return React.useCallback((t: Text | undefined) => (t ? t[locale] || t.en : ""), [locale]);
}

/** The font for a weight in the current language (Readex Pro for Arabic tops out at 700). */
export function useFamily() {
  const { rtl } = useLocale();
  return React.useCallback((w: 400 | 500 | 600 | 700 | 800, latin?: boolean) => (rtl && !latin ? fonts.arabic[w] : fonts.sans[w]), [rtl]);
}

/** A book's tone as a fill: its gradient, lit from the top corner, with light catching the top edge. Absolute: put it first, inside a clipped view. */
export function ToneFill({ tone: t, deep, sheen = true }: { tone: Tone | undefined; deep?: boolean; sheen?: boolean }) {
  const s = tone(t);
  const colors = (deep ? [s.via, s.to, s.to] : [s.from, s.via, s.to]) as [string, string, string];
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={colors} locations={[0, 0.55, 1]} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={StyleSheet.absoluteFill} />
      {sheen ? <LinearGradient colors={["rgba(255,255,255,0.14)", "rgba(255,255,255,0)"]} locations={[0, 0.55]} start={{ x: 0, y: 0 }} end={{ x: 0.75, y: 0.8 }} style={StyleSheet.absoluteFill} /> : null}
    </View>
  );
}

/**
 * A round avatar on a tone with its icon: a book, or a skill area. `ring`
 * draws a ring round it: the story gradient while a book's story is new, a
 * quiet line once watched, or (for a skill area) a progress arc in the tone's
 * ink over a quiet track, from the top and clockwise in either language.
 */
export const ToneAvatar = React.memo(function ToneAvatar({ look, size = 40, ring = "none", progress = 0 }: { look: Look; size?: number; ring?: "new" | "seen" | "none" | "progress"; progress?: number }) {
  const { c } = useTheme();
  const Icon = look.icon;
  const gap = ring === "none" ? 0 : Math.max(2.5, size * 0.05);
  const stroke = ring === "new" || ring === "progress" ? Math.max(2.5, size * 0.05) : Math.max(1.5, size * 0.025);
  const outer = size + (gap + stroke) * 2;
  const inner = (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: "hidden", alignItems: "center", justifyContent: "center", backgroundColor: tone(look.tone).via }}>
      <ToneFill tone={look.tone} />
      {/* In a View: on the web a bare <svg> would paint under the absolutely placed gradient. */}
      <View>
        <Icon size={Math.round(size * 0.46)} color={ON_TONE.text} strokeWidth={size > 60 ? 1.8 : 2} />
      </View>
    </View>
  );
  if (ring === "none") return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{inner}</View>;
  const r = (outer - stroke) / 2;
  const len = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, progress));
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: outer, height: outer, alignItems: "center", justifyContent: "center" }}>
      {ring === "progress" ? (
        // A physical rotation: the arc starts at the top in both directions (a clock face is never mirrored).
        <Svg width={outer} height={outer} style={[StyleSheet.absoluteFill, { transform: [{ rotate: "-90deg" }] }]}>
          <Circle cx={outer / 2} cy={outer / 2} r={r} stroke={c.hairlineStrong} strokeWidth={stroke} fill="none" />
          {p > 0 ? <Circle cx={outer / 2} cy={outer / 2} r={r} stroke={inkOf(look.tone, c)} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - Math.max(p, 0.04))} /> : null}
        </Svg>
      ) : (
        <Svg width={outer} height={outer} style={StyleSheet.absoluteFill}>
          <Defs>
            <SvgGradient id="ring" x1="0" y1="1" x2="1" y2="0">
              <Stop offset="0" stopColor={STORY_RING[0]} />
              <Stop offset="0.5" stopColor={STORY_RING[1]} />
              <Stop offset="1" stopColor={STORY_RING[2]} />
            </SvgGradient>
          </Defs>
          <Circle cx={outer / 2} cy={outer / 2} r={r} stroke={ring === "new" ? "url(#ring)" : c.hairlineStrong} strokeWidth={stroke} fill="none" />
        </Svg>
      )}
      {inner}
    </View>
  );
});

/** A book's round avatar: its tone and its icon, with its story ring. */
export const BookAvatar = React.memo(function BookAvatar({ book, size = 40, ring = "none" }: { book: Pick<Book, "tone" | "icon"> | undefined; size?: number; ring?: "new" | "seen" | "none" }) {
  const look = React.useMemo(() => bookLook(book), [book]);
  return <ToneAvatar look={look} size={size} ring={ring} />;
});

/** A skill area's round avatar, with a ring of progress when `progress` is given (0–1). */
export const AreaAvatar = React.memo(function AreaAvatar({ areaKey, size = 40, progress }: { areaKey: string; size?: number; progress?: number }) {
  return <ToneAvatar look={areaLook(areaKey)} size={size} ring={progress === undefined ? "none" : "progress"} progress={progress} />;
});

/** A small ring of progress (lessons read of a book): a track and an arc that starts at the top. */
export function ProgressRing({ size = 30, progress, color, track, strokeWidth = 3, children }: { size?: number; progress: number; color: string; track: string; strokeWidth?: number; children?: React.ReactNode }) {
  const r = (size - strokeWidth) / 2;
  const len = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, progress));
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={[StyleSheet.absoluteFill, { transform: [{ rotate: "-90deg" }] }]}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={strokeWidth} fill="none" />
        {p > 0 ? <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /> : null}
      </Svg>
      {children}
    </View>
  );
}

/** A read tick: white on a soft disc, for the corner of a thumbnail. */
export function ReadTick({ size = 22 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: "rgba(255,255,255,0.95)", alignItems: "center", justifyContent: "center" }}>
      <Check size={Math.round(size * 0.62)} color="#1B1840" strokeWidth={3} />
    </View>
  );
}

/**
 * A lesson as a thumbnail: its cover slide in miniature (the tone of its skill
 * area or book, the lesson's short title, big and bold), 4:5, with a read tick
 * in the corner.
 */
export const LessonThumb = React.memo(function LessonThumb({ lesson, look, width, read, onPress, label }: { lesson: Lesson; look: Look; width: number; read?: boolean; onPress?: () => void; label?: string }) {
  const tx = useTx();
  const fam = useFamily();
  const { rtl } = useLocale();
  const { c } = useTheme();
  const height = Math.round((width * 5) / 4);
  const Icon = look.icon;
  const title = tx(lesson.title);
  const size = Math.max(12, Math.min(19, Math.round(width / (title.length > 22 ? 8.4 : 7.2))));
  const frame = { width, height, borderRadius: 16, backgroundColor: tone(look.tone).via };
  const inner = (
    <>
      <View style={[StyleSheet.absoluteFill, { borderRadius: 16, overflow: "hidden" }]}>
        <ToneFill tone={look.tone} />
        <View style={{ position: "absolute", top: -width * 0.18, end: -width * 0.2, opacity: 0.16 }}>
          <Icon size={width * 0.9} color="#FFFFFF" strokeWidth={1.4} />
        </View>
        <View style={{ flex: 1, padding: Math.round(width * 0.09), justifyContent: "flex-end" }}>
          <T numberOfLines={4} style={{ color: ON_TONE.text, fontFamily: fam(800), fontSize: size, lineHeight: Math.round(size * (rtl ? 1.5 : 1.15)), letterSpacing: rtl ? 0 : -0.3 }}>
            {title}
          </T>
        </View>
        <View style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1, backgroundColor: c.scheme === "dark" ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.3)" }} />
      </View>
      {read ? (
        <View style={{ position: "absolute", top: 8, end: 8 }}>
          <ReadTick size={Math.max(18, Math.round(width * 0.17))} />
        </View>
      ) : null}
    </>
  );
  // Inside a row that is itself the button, the thumbnail is just a picture.
  if (!onPress)
    return (
      <View style={frame} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {inner}
      </View>
    );
  return (
    <Press onPress={onPress} depth={0.97} accessibilityLabel={label ?? title} style={frame}>
      {inner}
    </Press>
  );
});

/**
 * A book's cover for the Explore grid: the tone, its icon large and faint,
 * the title and author, and a small ring of lessons read.
 */
export const BookCover = React.memo(function BookCover({ book, width, read, onPress }: { book: Book; width: number; read: number; onPress: () => void }) {
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.library");
  const { rtl } = useLocale();
  const { c } = useTheme();
  const height = Math.round(width * 1.32);
  const Icon = iconOf(book.icon);
  const total = book.lessons.length;
  const title = tx(book.title);
  return (
    <Press
      onPress={onPress}
      depth={0.97}
      accessibilityLabel={`${title}, ${book.author}. ${t("progress", { read, total })}`}
      style={[{ width, height, borderRadius: radius.card, backgroundColor: tone(book.tone).via }, lift("glow", c, tone(book.tone).glow)]}
    >
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
        <ToneFill tone={book.tone} />
        <View style={{ position: "absolute", bottom: height * 0.3, end: -width * 0.22, opacity: 0.14 }}>
          <Icon size={width * 1.0} color="#FFFFFF" strokeWidth={1.3} />
        </View>
        <View style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1, backgroundColor: "rgba(255,255,255,0.2)" }} />
      </View>
      <View style={{ flex: 1, padding: 14, justifyContent: "space-between" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: ON_TONE.glass, alignItems: "center", justifyContent: "center" }}>
            <Icon size={19} color={ON_TONE.text} strokeWidth={2} />
          </View>
          <ProgressRing size={30} progress={total ? read / total : 0} color="#FFFFFF" track="rgba(255,255,255,0.25)">
            <T latin style={{ color: ON_TONE.text, fontFamily: fonts.sans[700], fontSize: 10, lineHeight: 12, fontVariant: ["tabular-nums"] }}>
              {read}
            </T>
          </ProgressRing>
        </View>
        <View style={{ gap: 4 }}>
          <T numberOfLines={3} style={{ color: ON_TONE.text, fontFamily: fam(800), fontSize: 18, lineHeight: rtl ? 28 : 21, letterSpacing: rtl ? 0 : -0.35 }}>
            {title}
          </T>
          <T latin numberOfLines={1} style={{ color: ON_TONE.soft, fontFamily: fonts.sans[600], fontSize: 12.5, lineHeight: 16 }}>
            {book.author}
          </T>
        </View>
      </View>
    </Press>
  );
});

/** The bar at the top of a pushed screen: a round back button and an optional title, over the canvas. */
export function ScreenBar({ title, right, onBack }: { title?: string; right?: React.ReactNode; onBack?: () => void }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const insets = useSafeAreaInsets();
  const t = useT("mobile.learn.common");
  const Back = rtl ? ArrowRight : ArrowLeft;
  return (
    <View style={{ paddingTop: insets.top + 6, paddingHorizontal: 12, paddingBottom: 6, flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: c.canvas }}>
      <Press
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")))}
        accessibilityLabel={t("back")}
        depth={0.92}
        style={{ width: HIT, height: HIT, borderRadius: HIT / 2, alignItems: "center", justifyContent: "center" }}
      >
        <Back size={22} color={c.text} strokeWidth={2.2} />
      </Press>
      <View style={{ flex: 1 }}>
        {title ? (
          <T variant="headline" numberOfLines={1} accessibilityRole="header">
            {title}
          </T>
        ) : null}
      </View>
      {right}
    </View>
  );
}

/** A section heading inside a screen. */
export function SectionTitle({ children, style, right }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; right?: React.ReactNode }) {
  return (
    <View style={[{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }, style]}>
      <T variant="title2" accessibilityRole="header" style={{ flexShrink: 1 }}>
        {children}
      </T>
      {right}
    </View>
  );
}

/** A grid of lesson thumbnails, three across. */
export function ThumbGrid({ lessons, width, seen, gap = 6, onOpen, labelFor }: { lessons: { lesson: Lesson; look: Look }[]; width: number; seen: Record<string, string>; gap?: number; onOpen: (lessonId: string) => void; labelFor?: (l: Lesson, i: number) => string }) {
  const w = Math.floor((width - gap * 2) / 3);
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
      {lessons.map(({ lesson, look }, i) => (
        <LessonThumb key={lesson.id} lesson={lesson} look={look} width={w} read={Boolean(seen[lesson.id])} onPress={() => onOpen(lesson.id)} label={labelFor?.(lesson, i)} />
      ))}
    </View>
  );
}
