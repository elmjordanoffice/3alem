import * as React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, ArrowRight, Check } from "lucide-react-native";
import type { Book, Lesson, Text } from "../../../src/lib/learn";
import { useLocale, useT } from "../i18n";
import { fonts, GUTTER, HIT, radius, useTheme } from "../theme";
import { GlassSurface } from "../ui/glass";
import { Press } from "../ui/press";
import { ScrollEdge } from "../ui/scroll-edge";
import { headType, T } from "../ui/text";
import { areaLook, bookLook, type Look } from "./areas";
import { Motif } from "./motif";
import { inkOf, ON_TONE, tone, washOf, type Hue } from "./tones";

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

/** Headline type at any size in the current language: covers and slides size their own headlines, always with the one weight and tracking. */
export function useHead() {
  const { rtl } = useLocale();
  return React.useCallback((size: number, latin?: boolean) => headType(size, rtl && !latin), [rtl]);
}

/** A hue as a flat fill, with its motif when `motif` gives a size. Absolute: put it first, inside a clipped view. */
export function ToneFill({ tone: t, motif }: { tone: Hue | undefined; deep?: boolean; sheen?: boolean; motif?: number }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tone(t).fill }]}>
      {motif ? <Motif hue={t} size={motif} /> : null}
    </View>
  );
}

/**
 * A skill area's or a book's avatar: a square tile with its icon. Small
 * ones are quiet (a wash of the hue, the icon in its ink); large ones are the
 * flat hue with a white icon. Progress is shown beside it, never as a ring.
 */
export const ToneAvatar = React.memo(function ToneAvatar({ look, size = 40 }: { look: Look; size?: number; ring?: "new" | "seen" | "none" | "progress"; progress?: number }) {
  const { c } = useTheme();
  const Icon = look.icon;
  const big = size >= 56;
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, borderRadius: big ? radius.tile : radius.control, alignItems: "center", justifyContent: "center", backgroundColor: big ? tone(look.tone).fill : washOf(look.tone, c) }}
    >
      <Icon size={Math.round(size * (big ? 0.44 : 0.5))} color={big ? ON_TONE.text : inkOf(look.tone, c)} strokeWidth={big ? 1.8 : 2.1} />
    </View>
  );
});

/** A book's avatar: its hue and its icon. */
export const BookAvatar = React.memo(function BookAvatar({ book, size = 40 }: { book: Pick<Book, "tone" | "icon"> | undefined; size?: number; ring?: "new" | "seen" | "none" }) {
  const look = React.useMemo(() => bookLook(book), [book]);
  return <ToneAvatar look={look} size={size} />;
});

/** A skill area's avatar. */
export const AreaAvatar = React.memo(function AreaAvatar({ areaKey, size = 40 }: { areaKey: string; size?: number; progress?: number }) {
  return <ToneAvatar look={areaLook(areaKey)} size={size} />;
});

/** A thin bar of progress (0–1) in a hue's ink over a quiet track. */
export function ProgressBar({ progress, color, track, height = 4, style }: { progress: number; color: string; track: string; height?: number; style?: StyleProp<ViewStyle> }) {
  const p = Math.max(0, Math.min(1, progress));
  return (
    <View style={[{ height, borderRadius: height / 2, backgroundColor: track, overflow: "hidden" }, style]}>
      {p > 0 ? <View style={{ width: `${Math.max(p, 0.03) * 100}%`, height: "100%", borderRadius: height / 2, backgroundColor: color }} /> : null}
    </View>
  );
}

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
      <Check size={Math.round(size * 0.62)} color="#1C1B22" strokeWidth={3} />
    </View>
  );
}

/**
 * A lesson as a thumbnail: its cover in miniature (the flat hue of its skill
 * area or book, its motif, the lesson's short title in the serif), 4:5, with a
 * read tick in the corner. Inside a row that already says the title it is only
 * the hue and the motif: at that size the words would break.
 */
export const LessonThumb = React.memo(function LessonThumb({ lesson, look, width, read, onPress, label }: { lesson: Lesson; look: Look; width: number; read?: boolean; onPress?: () => void; label?: string }) {
  const tx = useTx();
  const head = useHead();
  const height = Math.round((width * 5) / 4);
  const title = tx(lesson.title);
  const size = Math.max(12, Math.min(19, Math.round(width / (title.length > 22 ? 8 : 6.8))));
  const frame = { width, height, borderRadius: radius.tile, backgroundColor: tone(look.tone).fill };
  const inner = (
    <>
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius.tile, overflow: "hidden" }]}>
        <Motif hue={look.tone} size={Math.round(width * 0.72)} />
        {onPress ? (
          <View style={{ flex: 1, padding: Math.round(width * 0.09), justifyContent: "flex-end" }}>
            <T numberOfLines={5} style={{ ...head(size), color: ON_TONE.text }}>
              {title}
            </T>
          </View>
        ) : null}
      </View>
      {read ? (
        <View style={{ position: "absolute", top: 8, start: 8 }}>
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
 * A book's cover for the Library: the flat hue and its motif, the title in
 * the serif and the author, and the lessons read so far.
 */
export const BookCover = React.memo(function BookCover({ book, width, read, onPress }: { book: Book; width: number; read: number; onPress: () => void }) {
  const tx = useTx();
  const head = useHead();
  const t = useT("mobile.learn.library");
  const { rtl } = useLocale();
  const height = Math.round(width * 1.36);
  const total = book.lessons.length;
  const title = tx(book.title);
  // Small enough for the longest word to stay whole on a narrow phone.
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length));
  const size = Math.min(rtl ? 18 : 19, Math.floor((width - 32) / (longest * 0.55)));
  return (
    <Press
      onPress={onPress}
      depth={0.97}
      accessibilityLabel={`${title}, ${book.author}. ${t("progress", { read, total })}`}
      style={{ width, height, borderRadius: radius.card, backgroundColor: tone(book.tone).fill }}
    >
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius.card, overflow: "hidden" }]}>
        <Motif hue={book.tone} size={Math.round(width * 0.78)} />
      </View>
      <View style={{ flex: 1, padding: 16, justifyContent: "space-between" }}>
        {/* How far you are, once you've started; an untouched book is just its cover. */}
        {read ? (
          <ProgressRing size={30} progress={total ? read / total : 0} color="#FFFFFF" track="rgba(255,255,255,0.28)">
            <T latin style={{ color: ON_TONE.text, fontFamily: fonts.sans[700], fontSize: 10, lineHeight: 12, fontVariant: ["tabular-nums"] }}>
              {read}
            </T>
          </ProgressRing>
        ) : (
          <View />
        )}
        <View style={{ gap: 6 }}>
          <T numberOfLines={5} style={{ ...head(size), color: ON_TONE.text }}>
            {title}
          </T>
          <T latin numberOfLines={3} style={{ color: ON_TONE.soft, fontFamily: fonts.sans[600], fontSize: 12.5, lineHeight: 16 }}>
            {book.author}
          </T>
        </View>
      </View>
    </Press>
  );
});

/** The room a pushed screen's content leaves at its top for the floating bar. */
export function useScreenBarSpace() {
  const insets = useSafeAreaInsets();
  return insets.top + 6 + HIT + 10;
}

/**
 * The bar at the top of a pushed screen, floating over the content as on iOS
 * 26: a Liquid Glass back button and an optional title, over a soft
 * scroll edge, so the screen scrolls on beneath it. Screens pad their content
 * by `useScreenBarSpace()`.
 */
export function ScreenBar({ title, right, onBack }: { title?: string; right?: React.ReactNode; onBack?: () => void }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const insets = useSafeAreaInsets();
  const t = useT("mobile.learn.common");
  const Back = rtl ? ArrowRight : ArrowLeft;
  const space = useScreenBarSpace();
  return (
    <View pointerEvents="box-none" style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
      <ScrollEdge height={space + 14} />
      <View pointerEvents="box-none" style={{ paddingTop: insets.top + 6, paddingHorizontal: GUTTER, flexDirection: "row", alignItems: "center", gap: 12, zIndex: 6 }}>
        <GlassSurface interactive radius={radius.control} style={{ width: HIT, height: HIT }}>
          <Press
            onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")))}
            accessibilityLabel={t("back")}
            depth={0.9}
            style={{ width: HIT, height: HIT, borderRadius: radius.control, alignItems: "center", justifyContent: "center" }}
          >
            <Back size={21} color={c.text} strokeWidth={2.2} />
          </Press>
        </GlassSurface>
        <View pointerEvents="none" style={{ flex: 1 }}>
          {title ? (
            <T variant="headline" numberOfLines={1} accessibilityRole="header">
              {title}
            </T>
          ) : null}
        </View>
        {right}
      </View>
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
