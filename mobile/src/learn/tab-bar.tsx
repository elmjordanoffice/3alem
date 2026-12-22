import * as React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { ChartNoAxesColumnIncreasing, House, Library, UserRound, type LucideIcon } from "lucide-react-native";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useLocale, useT } from "../i18n";
import { fonts, GUTTER, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { GlassSurface } from "../ui/glass";
import { Press } from "../ui/press";
import { T } from "../ui/text";

const ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  index: { icon: House, label: "home" },
  skills: { icon: ChartNoAxesColumnIncreasing, label: "skills" },
  library: { icon: Library, label: "library" },
  you: { icon: UserRound, label: "you" },
};

/** The bar's height. */
export const TAB_BAR_H = 62;
/** Inner padding around the selection lens. */
const PAD = 5;

/** How far the bar floats above the bottom edge (it sits in the home indicator's area, as on iOS). */
function useBarBottom() {
  const insets = useSafeAreaInsets();
  return Math.max(insets.bottom - 6, 12);
}

/** The room a tab's content leaves at its foot so its last item can scroll clear of the floating bar. */
export function useTabBarSpace() {
  return TAB_BAR_H + useBarBottom() + 28;
}

/**
 * Learn's tab bar: a sheet of Liquid Glass at the card's corner, floating over the content, which
 * scrolls on beneath it (so the glass has something to bend). Each tab shows
 * its icon and its name; the current one sits in a lens that slides to the
 * tab you pick, stretching a little as it goes, on a quick spring (a short
 * glide under reduced motion). It mirrors in Arabic, Home on the right.
 */
export function LearnTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { c, dark, reduceMotion } = useTheme();
  const { dir, rtl } = useLocale();
  const bottom = useBarBottom();
  const t = useT("mobile.learn.tabs");
  const n = state.routes.length;
  const [width, setWidth] = React.useState(0);
  const slot = width ? (width - PAD * 2) / n : 0;

  const x = useSharedValue(0);
  const stretch = useSharedValue(1);
  const placed = React.useRef(false);
  React.useEffect(() => {
    if (!slot) return;
    const to = PAD + (rtl ? n - 1 - state.index : state.index) * slot;
    if (!placed.current) {
      x.value = to;
      placed.current = true;
      return;
    }
    if (reduceMotion) {
      x.value = withTiming(to, { duration: 160 });
      return;
    }
    x.value = withSpring(to, spring.liquid);
    stretch.value = withSequence(withTiming(1.14, { duration: 110 }), withSpring(1, spring.liquid));
  }, [state.index, slot, rtl, n, reduceMotion, x, stretch]);
  const lens = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { scaleX: stretch.value }] }));

  return (
    <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom, alignItems: "center", paddingHorizontal: GUTTER }}>
      <GlassSurface interactive radius={radius.card} style={{ width: "100%", maxWidth: 420, height: TAB_BAR_H }} testID="tab-bar">
        <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} accessibilityRole="tablist" style={{ flex: 1, flexDirection: "row", paddingHorizontal: PAD, direction: dir }}>
          {slot ? (
            <Animated.View
              pointerEvents="none"
              style={[
                {
                  position: "absolute",
                  top: PAD,
                  bottom: PAD,
                  left: 0,
                  width: slot,
                  borderRadius: radius.tile,
                  backgroundColor: dark ? "rgba(255,255,255,0.13)" : "rgba(28,27,34,0.075)",
                  borderTopWidth: 1,
                  borderTopColor: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)",
                },
                lens,
              ]}
            />
          ) : null}
          {state.routes.map((route, i) => {
            const focused = i === state.index;
            const meta = ICONS[route.name] ?? { icon: House, label: route.name };
            const label = t(meta.label);
            const Icon = meta.icon;
            const color = focused ? c.text : c.secondary;
            const onPress = () => {
              const e = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
              if (!focused && !e.defaultPrevented) {
                haptic.select();
                navigateToTab(route.key);
              }
            };
            const options = descriptors[route.key]?.options;
            return (
              <Press
                key={route.key}
                onPress={onPress}
                onLongPress={() => emitter.emit({ type: "tabLongPress", target: route.key })}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                accessibilityLabel={options?.tabBarAccessibilityLabel ?? label}
                testID={`tab-${route.name}`}
                depth={0.9}
                style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 2 }}
              >
                <Icon size={22} color={color} strokeWidth={focused ? 2.3 : 1.9} />
                <T variant="caption" numberOfLines={1} style={{ color, fontSize: 11, lineHeight: rtl ? 16 : 14, fontFamily: rtl ? fonts.arabic[focused ? 600 : 500] : fonts.sans[focused ? 700 : 600] }}>
                  {label}
                </T>
              </Press>
            );
          })}
        </View>
      </GlassSurface>
    </View>
  );
}
