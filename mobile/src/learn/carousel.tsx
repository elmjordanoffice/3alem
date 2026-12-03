import * as React from "react";
import { AccessibilityInfo, StyleSheet, View } from "react-native";
import { GestureDetector, usePanGesture, useSimultaneousGestures, useTapGesture } from "react-native-gesture-handler";
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming, type SharedValue } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { useLocale } from "../i18n";
import { lift, spring, useTheme } from "../theme";
import type { CarouselHandle, CarouselProps } from "./carousel-types";

export type { CarouselHandle, CarouselProps } from "./carousel-types";

/** iOS's rubber band past the first and last slide. */
function rubber(x: number) {
  "worklet";
  const s = Math.sign(x);
  const a = Math.abs(x);
  return s * (1 - 1 / (a * 0.55 + 1));
}

/**
 * A post's slides, side by side, driven on the UI thread. The position is
 * kept in slides (`x`), never in points, and each card is placed from it with
 * the reading direction's sign: in Arabic the next slide waits on the left and
 * a swipe to the right brings it in, exactly as a right-to-left reader
 * expects. The direction is applied here, explicitly, rather than left to the
 * platform's scroll view (whose RTL handling depends on the app-wide setting,
 * which only changes on the next launch).
 *
 * The pan claims only horizontal drags (vertical ones fail it, so the feed
 * scrolls), projects a fling and settles one slide at a time on the page
 * spring; a touch mid-flight catches the card. A double tap anywhere on the
 * card is reported for the like.
 */
export const Carousel = React.forwardRef<CarouselHandle, CarouselProps>(function Carousel({ count, rowWidth, inset, height, radius, renderSlide, onIndexChange, onDoubleTap, label, valueText, extraAction, background, testID }, ref) {
  const { rtl } = useLocale();
  const { c, reduceMotion } = useTheme();
  const width = rowWidth - inset * 2;
  const pitch = rowWidth;

  const x = useSharedValue(0);
  const start = useSharedValue(0);
  const settled = useSharedValue(0);
  const active = useSharedValue(0);
  const dir = useSharedValue(rtl ? -1 : 1);
  const span = useSharedValue(pitch);
  const last = useSharedValue(Math.max(0, count - 1));
  const reduce = useSharedValue(reduceMotion ? 1 : 0);
  React.useEffect(() => {
    dir.value = rtl ? -1 : 1;
  }, [rtl, dir]);
  React.useEffect(() => {
    span.value = pitch;
  }, [pitch, span]);
  React.useEffect(() => {
    last.value = Math.max(0, count - 1);
  }, [count, last]);
  React.useEffect(() => {
    reduce.value = reduceMotion ? 1 : 0;
  }, [reduceMotion, reduce]);

  const [index, setIndex] = React.useState(0);
  // Slides mount as they come near: the first two at once, then one ahead of the furthest reached.
  const [reach, setReach] = React.useState(1);
  const changed = React.useCallback(
    (i: number) => {
      setIndex(i);
      setReach((r) => Math.max(r, i + 1));
      onIndexChange(i);
    },
    [onIndexChange],
  );
  const announce = React.useCallback((i: number) => changed(i), [changed]);

  const settle = (target: number, velocity: number) => {
    "worklet";
    x.value = reduce.value ? withTiming(target, { duration: 200, easing: Easing.out(Easing.cubic) }) : withSpring(target, { ...spring.page, velocity });
    if (target !== settled.value) {
      settled.value = target;
      scheduleOnRN(announce, target);
    }
  };

  const pan = usePanGesture({
    activeOffsetX: [-10, 10],
    failOffsetY: [-14, 14],
    onBegin: () => {
      "worklet";
      cancelAnimation(x);
      start.value = x.value;
      active.value = 0;
    },
    onActivate: () => {
      "worklet";
      active.value = 1;
    },
    onUpdate: (e) => {
      "worklet";
      let next = start.value - (e.translationX * dir.value) / span.value;
      if (next < 0) next = rubber(next);
      else if (next > last.value) next = last.value + rubber(next - last.value);
      x.value = next;
    },
    onDeactivate: (e) => {
      "worklet";
      const v = -(e.velocityX * dir.value) / span.value;
      const from = Math.round(start.value);
      let target = Math.round(x.value + v * 0.18);
      target = Math.max(from - 1, Math.min(from + 1, target));
      target = Math.max(0, Math.min(last.value, target));
      settle(target, v);
    },
    // A touch that caught a card mid-flight but never became a swipe: finish the move. (After a swipe, the fling's
    // own target stands.)
    onFinalize: () => {
      "worklet";
      if (active.value) {
        active.value = 0;
        return;
      }
      const target = Math.max(0, Math.min(last.value, Math.round(x.value)));
      if (Math.abs(x.value - target) > 0.001) settle(target, 0);
    },
  });

  const like = React.useCallback((px: number, py: number) => onDoubleTap?.(px, py), [onDoubleTap]);
  const tap = useTapGesture({
    numberOfTaps: 2,
    maxDelay: 260,
    onActivate: (e) => {
      "worklet";
      scheduleOnRN(like, e.x - inset, e.y);
    },
  });
  const gesture = useSimultaneousGestures(pan, tap);

  React.useImperativeHandle(
    ref,
    () => ({
      goTo: (i) => {
        const target = Math.max(0, Math.min(count - 1, i));
        x.value = reduceMotion ? target : withSpring(target, spring.page);
        settled.value = target;
        changed(target);
      },
    }),
    [count, reduceMotion, x, settled, changed],
  );

  const actions = [
    { name: "increment" as const },
    { name: "decrement" as const },
    ...(extraAction ? [{ name: "try", label: extraAction.label }] : []),
  ];

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ text: valueText }}
      accessibilityActions={actions}
      onAccessibilityAction={(e) => {
        const n = e.nativeEvent.actionName;
        if (n === "increment" && index < count - 1) {
          x.value = index + 1;
          settled.value = index + 1;
          changed(index + 1);
        } else if (n === "decrement" && index > 0) {
          x.value = index - 1;
          settled.value = index - 1;
          changed(index - 1);
        } else if (n === "try") extraAction?.run();
      }}
      style={{ width: rowWidth, height }}
    >
      <GestureDetector gesture={gesture}>
        <View style={StyleSheet.absoluteFill}>
          {Array.from({ length: count }, (_, i) =>
            i <= reach || i === index ? (
              <SlideCard key={i} i={i} x={x} dir={dir} span={span} left={inset} width={width} height={height} radius={radius} background={background} lifted={lift("card", c)} visible={i === index}>
                {renderSlide(i)}
              </SlideCard>
            ) : null,
          )}
        </View>
      </GestureDetector>
    </View>
  );
});

/** One card, placed from the shared position with the direction's sign. */
const SlideCard = React.memo(function SlideCard({ i, x, dir, span, left, width, height, radius, background, lifted, visible, children }: { i: number; x: SharedValue<number>; dir: SharedValue<number>; span: SharedValue<number>; left: number; width: number; height: number; radius: number; background: string; lifted: object; visible: boolean; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => {
    const d = i - x.value;
    return { transform: [{ translateX: d * span.value * dir.value }], opacity: Math.abs(d) > 1.6 ? 0 : 1 };
  });
  return (
    <Animated.View
      importantForAccessibility={visible ? "auto" : "no-hide-descendants"}
      accessibilityElementsHidden={!visible}
      style={[{ position: "absolute", top: 0, left, width, height, borderRadius: radius, backgroundColor: background }, lifted, style]}
    >
      <View style={{ flex: 1, borderRadius: radius, overflow: "hidden" }}>{children}</View>
    </Animated.View>
  );
});

/** Speaks the new slide's position after a swipe (VoiceOver and TalkBack users swiping with three fingers, or after an action). */
export function announceSlide(text: string) {
  AccessibilityInfo.announceForAccessibility(text);
}
