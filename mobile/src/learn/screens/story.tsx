import * as React from "react";
import { AccessibilityInfo, Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GestureDetector, useLongPressGesture, usePanGesture, useSimultaneousGestures, useTapGesture } from "react-native-gesture-handler";
import Animated, { cancelAnimation, Easing, FadeIn, interpolate, ReduceMotion, useAnimatedStyle, useSharedValue, withSpring, withTiming, type SharedValue } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { BookOpen, ChevronLeft, ChevronRight, Pause, X } from "lucide-react-native";
import { bookById } from "../../../../src/lib/learn";
import { useLocale, useT } from "../../i18n";
import { DarkTheme, fonts, GUTTER, HIT, radius, spring, useTheme } from "../../theme";
import { GlassSurface } from "../../ui/glass";
import { Press } from "../../ui/press";
import { T } from "../../ui/text";
import { BookAvatar, useTx } from "../parts";
import { SlideView, slideText } from "../slides";
import { useLearn, useLearnActions } from "../state";
import { nextStory } from "../stories";
import { ON_TONE } from "../tones";

/** How long a story page stays: longer for longer text (about a reading pace), between 5 and 15 seconds. */
const durationFor = (chars: number) => Math.max(5000, Math.min(15000, 3000 + chars * 55));

/**
 * A book's story, full screen, over the feed: the book in a minute. Progress
 * bars at the top; each page waits long enough to read it, then moves on.
 * Tap the far side for the next page and the near side for the previous one
 * (mirrored in Arabic), hold to pause, swipe down to close. After the last
 * page it is marked watched and the next unwatched book's story follows.
 *
 * With a screen reader on, pages never advance on their own and there are
 * Previous and Next buttons. Under reduced motion pages change without a
 * transition (the bars still fill: they are the timer). Always in the dark
 * theme.
 */
export function StoryViewer() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  // Stories are immersive: always on a dark ground, like the stories people know. A new book (the next story
  // after the last page) is a fresh viewer, starting at its first page.
  return (
    <DarkTheme>
      <Story key={String(bookId ?? "")} />
    </DarkTheme>
  );
}

function Story() {
  const params = useLocalSearchParams<{ bookId: string }>();
  const bookId = String(params.bookId ?? "");
  const book = bookById(bookId);
  const { c, reduceMotion, screenReader: reader } = useTheme();
  // The web can't tell whether a screen reader is running (react-native-web always says yes): there, pages advance
  // on their own and the keyboard steps through them.
  const screenReader = Platform.OS !== "web" && reader;
  const { rtl, dir } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.story");
  const tb = useT("mobile.learn.book");
  const { progress } = useLearn();
  const actions = useLearnActions();
  const insets = useSafeAreaInsets();
  const { width: screenW, height: screenH } = useWindowDimensions();
  const slides = React.useMemo(() => book?.story ?? [], [book]);
  const count = slides.length;

  // On a wide screen the story is a 9:16 frame in the middle.
  const wide = screenW > 600;
  const frameW = wide ? Math.min(460, Math.round(screenH * 0.56)) : screenW;
  const frameH = wide ? Math.round(Math.min(screenH - 40, frameW * (16 / 9))) : screenH;
  const chromeTop = (wide ? 0 : insets.top) + 66;
  const chromeBottom = (wide ? 0 : insets.bottom) + 78;

  const [i, setI] = React.useState(0);
  // The timer for the current page, on the UI thread; it pauses where it is and resumes from there.
  const prog = useSharedValue(0);
  const [held, setHeld] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);

  const close = React.useCallback(() => (router.canGoBack() ? router.back() : router.replace("/")), []);

  // Marked watched once its last page is reached.
  React.useEffect(() => {
    if (book && count && i === count - 1) actions.watchStory(book.id);
  }, [i, book, count, actions]);

  const advance = React.useCallback(() => {
    if (!book) return;
    if (i < count - 1) {
      setI(i + 1);
      return;
    }
    actions.watchStory(book.id);
    const next = nextStory(book.id, progress);
    if (next) router.setParams({ bookId: next });
    else close();
  }, [book, i, count, actions, progress, close]);
  // Back on the first page starts it again.
  const [round, setRound] = React.useState(0);
  const back = React.useCallback(() => {
    if (i > 0) setI(i - 1);
    else setRound((r) => r + 1);
  }, [i]);

  const advanceRef = React.useRef(advance);
  advanceRef.current = advance;
  const onDone = React.useCallback(() => advanceRef.current(), []);
  const halted = held || dragging || screenReader || !count;
  React.useEffect(() => {
    prog.value = 0;
  }, [i, bookId, round, prog]);
  React.useEffect(() => {
    if (halted || !slides[i]) {
      cancelAnimation(prog);
      return;
    }
    const total = durationFor(slideText(slides[i]!, tx).length);
    prog.value = withTiming(1, { duration: Math.max(200, total * (1 - prog.value)), easing: Easing.linear, reduceMotion: ReduceMotion.Never }, (fin) => {
      if (fin) scheduleOnRN(onDone);
    });
    return () => cancelAnimation(prog);
  }, [i, bookId, round, halted, slides, tx, prog, onDone]);

  React.useEffect(() => {
    if (slides[i]) AccessibilityInfo.announceForAccessibility(`${t("slide", { n: i + 1, total: count })}. ${slideText(slides[i]!, tx)}`);
  }, [i, bookId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Gestures: a tap's side picks next or previous; a hold pauses; a drag down closes.
  const onTap = React.useCallback(
    (x: number) => {
      // The near side is where reading starts: the left in English, the right in Arabic. It takes a third.
      const near = rtl ? x > frameW * (2 / 3) : x < frameW / 3;
      if (near) back();
      else advance();
    },
    [rtl, frameW, back, advance],
  );
  const drag = useSharedValue(0);
  // A tap is quicker than a hold, so releasing a hold never also turns the page.
  const tap = useTapGesture({
    maxDuration: 200,
    onActivate: (e) => {
      "worklet";
      scheduleOnRN(onTap, e.x);
    },
  });
  const hold = useLongPressGesture({
    minDuration: 220,
    onActivate: () => {
      "worklet";
      scheduleOnRN(setHeld, true);
    },
    onFinalize: () => {
      "worklet";
      scheduleOnRN(setHeld, false);
    },
  });
  const pan = usePanGesture({
    activeOffsetY: [-10000, 12],
    failOffsetX: [-24, 24],
    onActivate: () => {
      "worklet";
      scheduleOnRN(setDragging, true);
    },
    onUpdate: (e) => {
      "worklet";
      drag.value = Math.max(0, e.translationY);
    },
    onDeactivate: (e) => {
      "worklet";
      if (e.translationY > 110 || e.velocityY > 800) {
        scheduleOnRN(close);
      } else {
        drag.value = withSpring(0, spring.sheet);
        scheduleOnRN(setDragging, false);
      }
    },
  });
  const gesture = useSimultaneousGestures(pan, hold, tap);

  // The keyboard on the web: arrows step (mirrored in Arabic), space pauses, Escape closes.
  React.useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === (rtl ? "ArrowLeft" : "ArrowRight")) advance();
      else if (e.key === (rtl ? "ArrowRight" : "ArrowLeft")) back();
      else if (e.key === " ") {
        e.preventDefault();
        setHeld((h) => !h);
      } else return;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rtl, advance, back, close]);

  const frame = useAnimatedStyle(() => {
    const k = Math.min(1, drag.value / screenH);
    return { transform: [{ translateY: drag.value }, { scale: 1 - k * 0.14 }], borderRadius: wide ? radius.card : interpolate(k, [0, 0.05], [0, radius.card], "clamp") };
  });
  const scrim = useAnimatedStyle(() => ({ opacity: 1 - Math.min(0.85, drag.value / (screenH * 0.55)) }));

  if (!book || !count) {
    return (
      <View style={{ flex: 1, backgroundColor: c.canvas, alignItems: "center", justifyContent: "center", gap: 16, direction: dir }}>
        <T variant="headline">{tb("missing")}</T>
        <Press onPress={close} accessibilityLabel={t("close")} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}>
          <X size={24} color={c.text} />
        </Press>
      </View>
    );
  }

  const slide = slides[i]!;
  const label = `${tx(book.title)}. ${t("slide", { n: i + 1, total: count })}. ${slideText(slide, tx)}`;
  return (
    <View style={{ flex: 1, direction: dir }} testID="screen-story">
      <StatusBar style="light" hidden={!wide} />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: "#0E0D0C" }, scrim]} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Animated.View style={[{ width: frameW, height: frameH, overflow: "hidden", backgroundColor: c.canvas }, frame]}>
          <GestureDetector gesture={gesture}>
            <View style={StyleSheet.absoluteFill} accessible accessibilityLabel={label} accessibilityHint={t("hint")}>
              <Animated.View key={`${book.id}:${i}`} entering={reduceMotion ? undefined : FadeIn.duration(180)} style={StyleSheet.absoluteFill}>
                <SlideView slide={slide} book={book} seed={`${book.id}:story`} width={frameW} height={frameH} variant="story" insetTop={chromeTop} insetBottom={chromeBottom} playArt={i === 0} />
              </Animated.View>
            </View>
          </GestureDetector>

          {/* Soft shade under the chrome, so white bars and buttons read on any page (paper in the light theme too). */}
          <LinearGradient pointerEvents="none" colors={["rgba(14,13,12,0.42)", "rgba(14,13,12,0)"]} style={{ position: "absolute", top: 0, left: 0, right: 0, height: chromeTop + 24, opacity: held ? 0 : 1 }} />
          <LinearGradient pointerEvents="none" colors={["rgba(14,13,12,0)", "rgba(14,13,12,0.38)"]} style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: chromeBottom + 20, opacity: held ? 0 : 1 }} />
          {/* The chrome sits beside the gesture area, not inside it, so its buttons never count as taps on the page. */}
          <View pointerEvents="box-none" style={{ position: "absolute", top: (wide ? 0 : insets.top) + 8, left: 0, right: 0, paddingHorizontal: GUTTER, gap: 10, opacity: held ? 0 : 1 }}>
            <View style={{ flexDirection: "row", gap: 4 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {slides.map((_, k) => (
                <Bar key={`${book.id}:${k}`} state={k < i ? "done" : k === i ? "now" : "next"} prog={prog} />
              ))}
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <BookAvatar book={book} size={34} />
              <View style={{ flex: 1 }}>
                <T variant="subhead" numberOfLines={1} style={{ color: ON_TONE.text, fontFamily: rtl ? fonts.arabic[600] : fonts.sans[700] }}>
                  {tx(book.title)}
                </T>
                <T variant="caption" latin numberOfLines={1} style={{ color: ON_TONE.soft }}>
                  {book.author}
                </T>
              </View>
              {held ? <Pause size={18} color={ON_TONE.text} accessibilityLabel={t("paused")} /> : null}
              <GlassSurface variant="clear" interactive radius={radius.control} style={{ width: HIT, height: HIT }}>
                <Press onPress={close} accessibilityLabel={t("close")} depth={0.9} testID="story-close" style={{ width: HIT, height: HIT, borderRadius: radius.control, alignItems: "center", justifyContent: "center" }}>
                  <X size={22} color={ON_TONE.text} strokeWidth={2.3} />
                </Press>
              </GlassSurface>
            </View>
          </View>

          <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: (wide ? 0 : insets.bottom) + 16, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 10, opacity: held ? 0 : 1 }}>
            {screenReader ? <StoryButton icon={rtl ? ChevronRight : ChevronLeft} label={t("previous")} onPress={back} /> : null}
            <GlassSurface variant="clear" interactive radius={radius.control} style={{ height: 46 }}>
              <Press
                onPress={() => router.replace(`/book/${book.id}`)}
                depth={0.95}
                accessibilityLabel={t("seeLessons")}
                testID="story-see-lessons"
                style={{ flexDirection: "row", alignItems: "center", gap: 8, height: 46, paddingHorizontal: 20, borderRadius: radius.control }}
              >
                <BookOpen size={17} color={ON_TONE.text} strokeWidth={2.2} />
                <T variant="subhead" style={{ color: ON_TONE.text, fontFamily: rtl ? fonts.arabic[600] : fonts.sans[700] }}>
                  {t("seeLessons")}
                </T>
              </Press>
            </GlassSurface>
            {screenReader ? <StoryButton icon={rtl ? ChevronLeft : ChevronRight} label={t("next")} onPress={advance} /> : null}
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

function StoryButton({ icon: Icon, label, onPress }: { icon: typeof X; label: string; onPress: () => void }) {
  return (
    <GlassSurface variant="clear" interactive radius={radius.control} style={{ width: 46, height: 46 }}>
      <Press onPress={onPress} accessibilityLabel={label} depth={0.92} style={{ width: 46, height: 46, borderRadius: radius.control, alignItems: "center", justifyContent: "center" }}>
        <Icon size={22} color={ON_TONE.text} />
      </Press>
    </GlassSurface>
  );
}

/** One page's bar: full once read, filling while it plays (from the reading start), empty ahead. */
function Bar({ state, prog }: { state: "done" | "now" | "next"; prog: SharedValue<number> }) {
  const fill = useAnimatedStyle(() => ({ width: `${(state === "done" ? 1 : state === "now" ? prog.value : 0) * 100}%` }));
  return (
    <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.32)", overflow: "hidden" }}>
      <Animated.View style={[{ position: "absolute", top: 0, bottom: 0, start: 0, backgroundColor: "#FFFFFF", borderRadius: 2 }, fill]} />
    </View>
  );
}
