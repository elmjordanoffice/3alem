import * as React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import Animated, { Easing, FadeIn, FadeOut, interpolate, ReduceMotion, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { Bookmark, BookOpen, Check, ChevronDown, Ellipsis, Heart, Send, ShieldCheck, Target } from "lucide-react-native";
import type { Book, Lesson } from "../../../src/lib/learn";
import { useLocale, useT } from "../i18n";
import { HIT, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Burst } from "../ui/motion";
import { Press } from "../ui/press";
import { Sheet } from "../ui/sheet";
import { T } from "../ui/text";
import { announceSlide, Carousel, type CarouselHandle } from "./carousel";
import { BookAvatar, useFamily, useTx } from "./parts";
import { PracticeCard } from "./practice";
import { shareText } from "./share";
import { SlideView, slideText } from "./slides";
import { useLearnActions } from "./state";

/** Space between a post's cards and the screen's sides. */
export const POST_INSET = 12;
export const POST_RADIUS = 24;

export interface LessonPostProps {
  lesson: Lesson;
  book: Book | undefined;
  /** The row the post spans (the screen, or the feed's column on a wide screen). */
  rowWidth: number;
  liked: boolean;
  saved: boolean;
  seen: boolean;
  tried: boolean;
  /** The option chosen in today's practice for this lesson, if any. */
  answer?: number;
}

/**
 * A lesson as a post: the book at the top, the slides as a carousel of 4:5
 * cards with a counter and dots, double tap to like, then like, practise,
 * share and save, and the takeaway as the caption. There are no counts of any
 * kind: a like is for the reader alone.
 *
 * Read when the last slide is reached. Memoised: the feed re-renders a post
 * only when its own state changes.
 */
export const LessonPost = React.memo(function LessonPost({ lesson, book, rowWidth, liked, saved, seen, tried, answer }: LessonPostProps) {
  const { c } = useTheme();
  const tx = useTx();
  const { rtl } = useLocale();
  const t = useT("mobile.learn.post");
  const tp = useT("mobile.learn.practice");
  const actions = useLearnActions();
  const count = lesson.slides.length;
  const cardW = rowWidth - POST_INSET * 2;
  const cardH = Math.round((cardW * 5) / 4);
  const [index, setIndex] = React.useState(0);
  const [menu, setMenu] = React.useState(false);
  const [practice, setPractice] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const carousel = React.useRef<CarouselHandle>(null);
  const title = tx(lesson.title);

  const onIndex = React.useCallback(
    (i: number) => {
      setIndex(i);
      if (i === count - 1) actions.read(lesson.id);
    },
    [count, actions, lesson.id],
  );
  React.useEffect(() => {
    if (index) announceSlide(t("slideOf", { n: index + 1, total: count }));
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  // The heart that blooms where you double tap.
  const heart = useSharedValue(0);
  const burst = useSharedValue(0);
  const [tapAt, setTapAt] = React.useState({ x: cardW / 2, y: cardH / 2 });
  const { reduceMotion } = useTheme();
  const like = React.useCallback(
    (x: number, y: number) => {
      setTapAt({ x: Math.max(60, Math.min(cardW - 60, x)), y: Math.max(60, Math.min(cardH - 60, y)) });
      haptic.settle();
      if (!liked) actions.toggleLike(lesson.id);
      heart.value = 0;
      // Under reduced motion the heart only fades in and out (ReduceMotion.Never: the fade itself must still play).
      heart.value = reduceMotion ? withSequence(withTiming(1, { duration: 160, reduceMotion: ReduceMotion.Never }), withTiming(1, { duration: 500, reduceMotion: ReduceMotion.Never }), withTiming(2, { duration: 220, reduceMotion: ReduceMotion.Never })) : withSequence(withSpring(1, spring.pop), withTiming(1, { duration: 420 }), withTiming(2, { duration: 260, easing: Easing.in(Easing.quad) }));
      if (!reduceMotion) {
        burst.value = 0;
        burst.value = withTiming(1, { duration: 850, easing: Easing.out(Easing.quad) });
      }
    },
    [liked, actions, lesson.id, heart, burst, reduceMotion, cardW, cardH],
  );
  const heartStyle = useAnimatedStyle(() => {
    const v = heart.value;
    if (v <= 0 || v >= 2) return { opacity: 0, transform: [{ scale: 0.4 }] };
    if (reduceMotion) return { opacity: v <= 1 ? v : 2 - v, transform: [{ scale: 1 }] };
    return { opacity: v <= 1 ? Math.min(1, v * 1.6) : 2 - v, transform: [{ scale: v <= 1 ? 0.4 + 0.6 * v : 1 + (v - 1) * 0.25 }, { translateY: v > 1 ? -(v - 1) * 26 : 0 }] };
  });

  const share = React.useCallback(async () => {
    setMenu(false);
    const from = t("shareFrom", { book: tx(book?.title), author: book?.author ?? "" });
    const message = `${title}\n\n${tx(lesson.takeaway)}\n\n${from}, ${t("shareVia")}`;
    const r = await shareText(message, title);
    if (r === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }, [t, tx, book, title, lesson.takeaway]);

  const onTry = React.useCallback(() => actions.tryIt(lesson.id), [actions, lesson.id]);
  const renderSlide = React.useCallback(
    (i: number) => <SlideView slide={lesson.slides[i]!} book={book} seed={lesson.id} width={cardW} height={cardH} tried={tried} onTry={onTry} />,
    [lesson, book, cardW, cardH, tried, onTry],
  );

  const current = lesson.slides[index];
  const value = `${t("slideOf", { n: index + 1, total: count })}. ${current ? slideText(current, tx) : ""}`;
  const openBook = () => {
    setMenu(false);
    if (book) router.push(`/book/${book.id}`);
  };

  return (
    <View style={{ width: rowWidth, gap: 10 }} testID={`post-${lesson.id}`}>
      {/* The book */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: POST_INSET + 2 }}>
        <Press onPress={openBook} depth={0.97} accessibilityLabel={`${tx(book?.title)}, ${book?.author ?? ""}. ${t("openBook")}`} style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minHeight: HIT }}>
          <BookAvatar book={book} size={36} ring="seen" />
          <View style={{ flex: 1, gap: 1 }}>
            <T variant="subhead" numberOfLines={1}>
              <BookTitle text={tx(book?.title)} variant="subhead" />
            </T>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <T variant="footnote" tone="tertiary" latin numberOfLines={1} style={{ flexShrink: 1 }}>
                {book?.author}
              </T>
              <T variant="footnote" tone="tertiary">
                ·
              </T>
              <T variant="footnote" tone="tertiary" numberOfLines={1}>
                {t("minutes", { count: lesson.minutes })}
              </T>
              {seen ? (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }} accessibilityLabel={t("read")}>
                  <T variant="footnote" tone="tertiary">
                    ·
                  </T>
                  <Check size={13} color={c.success} strokeWidth={3} />
                </View>
              ) : null}
            </View>
          </View>
        </Press>
        <Press onPress={() => setMenu(true)} accessibilityLabel={t("more")} depth={0.9} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center", borderRadius: HIT / 2 }}>
          <Ellipsis size={22} color={c.secondary} strokeWidth={2.2} />
        </Press>
      </View>

      {/* The slides */}
      <View style={{ width: rowWidth, height: cardH }}>
        <Carousel
          ref={carousel}
          count={count}
          rowWidth={rowWidth}
          inset={POST_INSET}
          height={cardH}
          radius={POST_RADIUS}
          renderSlide={renderSlide}
          onIndexChange={onIndex}
          onDoubleTap={like}
          label={title}
          valueText={value}
          extraAction={current?.kind === "apply" && !tried ? { label: t("tryIt"), run: onTry } : null}
          background={c.surface}
          testID={`carousel-${lesson.id}`}
        />
        <View pointerEvents="none" style={{ position: "absolute", top: 12, end: POST_INSET + 12 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={{ paddingHorizontal: 10, height: 26, borderRadius: 13, backgroundColor: "rgba(14,12,40,0.55)", alignItems: "center", justifyContent: "center" }}>
            <T latin variant="caption" style={{ color: "#FFFFFF", fontVariant: ["tabular-nums"], letterSpacing: 0.3 }}>{`${index + 1}/${count}`}</T>
          </View>
        </View>
        {/* The tap point is physical (from the card's left edge); the box starts at the reading start, then a transform
            (which never mirrors) carries it there. */}
        <View pointerEvents="none" style={{ position: "absolute", top: 0, start: 0, width: 96, height: 96, alignItems: "center", justifyContent: "center", transform: [{ translateX: POST_INSET + tapAt.x - 48 - (rtl ? rowWidth - 96 : 0) }, { translateY: tapAt.y - 48 }] }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={{ position: "absolute", left: 34, top: 34 }}>
            <Burst t={burst} size={28} color={c.signal} />
          </View>
          <Animated.View style={heartStyle}>
            <Heart size={92} color="#FFFFFF" fill="#FFFFFF" strokeWidth={1} />
          </Animated.View>
        </View>
        {copied ? (
          <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(200)} pointerEvents="none" style={{ position: "absolute", bottom: 16, alignSelf: "center", paddingHorizontal: 14, height: 34, borderRadius: 17, backgroundColor: "rgba(14,12,40,0.78)", alignItems: "center", justifyContent: "center" }}>
            <T variant="footnote" style={{ color: "#FFFFFF" }} accessibilityLiveRegion="polite">
              {t("copied")}
            </T>
          </Animated.View>
        ) : null}
        {Platform.OS === "web" ? (
          <T accessibilityLiveRegion="polite" style={styles.srOnly}>
            {index ? t("slideOf", { n: index + 1, total: count }) : ""}
          </T>
        ) : null}
      </View>

      {/* Actions, and the dots between them */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: POST_INSET - 2, minHeight: HIT }}>
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <LikeButton liked={liked} onPress={() => actions.toggleLike(lesson.id)} label={t("like")} />
          <ActionIcon icon={Target} label={t("practise")} onPress={() => setPractice(true)} />
          <ActionIcon icon={Send} label={t("share")} onPress={() => void share()} flip />
        </View>
        <Dots count={count} index={index} />
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <SaveButton saved={saved} onPress={() => actions.toggleSave(lesson.id)} label={t("save")} />
        </View>
      </View>

      {/* The caption */}
      <View style={{ paddingHorizontal: POST_INSET + 4, gap: 8 }}>
        <T variant="callout">
          <BookTitle text={tx(book?.title)} />
          {"  "}
          {tx(lesson.takeaway)}
        </T>
        {lesson.caution ? <Caution text={tx(lesson.caution)} label={t("useItWell")} /> : null}
      </View>

      <Sheet visible={menu} onClose={() => setMenu(false)} title={title} subtitle={`${tx(book?.title)} · ${book?.author ?? ""}`}>
        <View style={{ gap: 4 }}>
          <MenuRow icon={BookOpen} label={t("openBook")} onPress={openBook} />
          <MenuRow icon={Send} label={t("share")} onPress={() => void share()} />
        </View>
      </Sheet>
      <Sheet visible={practice} onClose={() => setPractice(false)} title={tp("sheetTitle")} subtitle={title}>
        <PracticeCard lesson={lesson} book={book} review={false} variant="plain" answered={answer} />
      </Sheet>
    </View>
  );
});

/** The book's title, bold, in the caption's flow. */
function BookTitle({ text, variant = "callout" }: { text: string; variant?: "callout" | "subhead" }) {
  const fam = useFamily();
  return (
    <T variant={variant} style={{ fontFamily: fam(700) }}>
      {text}
    </T>
  );
}

/** A round 44pt action in the row under a post. */
function ActionIcon({ icon: Icon, label, onPress, flip }: { icon: typeof Heart; label: string; onPress: () => void; flip?: boolean }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  return (
    <Press onPress={onPress} accessibilityLabel={label} depth={0.86} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}>
      <Icon size={25} color={c.text} strokeWidth={1.9} style={flip && rtl ? { transform: [{ scaleX: -1 }] } : undefined} />
    </Press>
  );
}

/** The like: an outline heart that fills coral with a quick pop. */
function LikeButton({ liked, onPress, label }: { liked: boolean; onPress: () => void; label: string }) {
  const { c, reduceMotion } = useTheme();
  const s = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Press
      onPress={() => {
        if (!liked) {
          haptic.select();
          if (!reduceMotion) s.value = withSequence(withTiming(1.25, { duration: 110 }), withSpring(1, spring.pop));
        }
        onPress();
      }}
      accessibilityLabel={label}
      accessibilityState={{ selected: liked }}
      depth={0.86}
      style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}
    >
      <Animated.View style={style}>
        <Heart size={25} color={liked ? c.signal : c.text} fill={liked ? c.signal : "transparent"} strokeWidth={1.9} />
      </Animated.View>
    </Press>
  );
}

function SaveButton({ saved, onPress, label }: { saved: boolean; onPress: () => void; label: string }) {
  const { c } = useTheme();
  return (
    <Press
      onPress={() => {
        haptic.select();
        onPress();
      }}
      accessibilityLabel={label}
      accessibilityState={{ selected: saved }}
      depth={0.86}
      style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}
    >
      <Bookmark size={25} color={c.text} fill={saved ? c.text : "transparent"} strokeWidth={1.9} />
    </Press>
  );
}

/** Where you are in the slides: a dot per slide, the current one violet and a little larger. */
function Dots({ count, index }: { count: number; index: number }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: count }, (_, i) => (
        <Dot key={i} on={i === index} color={i === index ? c.accentText : c.hairlineStrong} />
      ))}
    </View>
  );
}

function Dot({ on, color }: { on: boolean; color: string }) {
  const style = useAnimatedStyle(() => ({ width: withSpring(on ? 7 : 5.5, spring.pop), height: withSpring(on ? 7 : 5.5, spring.pop) }));
  return <Animated.View style={[{ borderRadius: 4, backgroundColor: color }, style]} />;
}

/** "Use it well": the lesson's caution, folded until asked for. */
function Caution({ text, label }: { text: string; label: string }) {
  const { c } = useTheme();
  const [open, setOpen] = React.useState(false);
  const r = useSharedValue(0);
  React.useEffect(() => {
    r.value = withTiming(open ? 1 : 0, { duration: 200 });
  }, [open, r]);
  const chevron = useAnimatedStyle(() => ({ transform: [{ rotate: `${interpolate(r.value, [0, 1], [0, 180])}deg` }] }));
  return (
    <View style={{ borderRadius: radius.field, backgroundColor: c.surfaceSubtle }}>
      <Press onPress={() => setOpen((o) => !o)} accessibilityLabel={label} accessibilityState={{ expanded: open }} depth={0.99} style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: HIT, paddingHorizontal: 14 }}>
        <ShieldCheck size={18} color={c.accentText} strokeWidth={2} />
        <T variant="subhead" style={{ flex: 1, color: c.accentText }}>
          {label}
        </T>
        <Animated.View style={chevron}>
          <ChevronDown size={18} color={c.tertiary} />
        </Animated.View>
      </Press>
      {open ? (
        <Animated.View entering={FadeIn.duration(180)} style={{ paddingHorizontal: 14, paddingBottom: 14, marginTop: -4 }}>
          <T variant="subhead" tone="secondary">
            {text}
          </T>
        </Animated.View>
      ) : null}
    </View>
  );
}

function MenuRow({ icon: Icon, label, onPress }: { icon: typeof Heart; label: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} depth={0.98} accessibilityLabel={label} style={{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 54, paddingHorizontal: 14, borderRadius: radius.field, backgroundColor: c.surfaceSubtle }}>
      <Icon size={20} color={c.text} strokeWidth={2} />
      <T variant="headline">{label}</T>
    </Press>
  );
}

const styles = StyleSheet.create({
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0 },
});
