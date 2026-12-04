import { Platform, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { LinearTransition } from "react-native-reanimated";
import { ChartNoAxesColumnIncreasing, House, Library, UserRound, type LucideIcon } from "lucide-react-native";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useLocale, useT } from "../i18n";
import { lift, radius, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Press } from "../ui/press";
import { T } from "../ui/text";

const ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  index: { icon: House, label: "home" },
  skills: { icon: ChartNoAxesColumnIncreasing, label: "skills" },
  library: { icon: Library, label: "library" },
  you: { icon: UserRound, label: "you" },
};

/** The bar's height, and the space a tab's content leaves for it. */
export const TAB_BAR_H = 64;
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_H + Math.max(insets.bottom, 12) + 22;
}

/**
 * Learn's tab bar: a floating rounded rail of frosted glass over the content,
 * as in Night. The current tab is a violet capsule with its icon and name; the
 * others are quiet icons (their names are read to screen readers). It mirrors
 * in Arabic, Home on the right.
 */
export function LearnTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { c, dark, reduceMotion } = useTheme();
  const { dir } = useLocale();
  const insets = useSafeAreaInsets();
  const t = useT("mobile.learn.tabs");
  return (
    <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: Math.max(insets.bottom, 12) + 4, alignItems: "center", direction: dir }}>
      <View style={[{ width: "100%", maxWidth: 420, paddingHorizontal: 16 }]}>
        <View style={[{ height: TAB_BAR_H, borderRadius: radius.pill, backgroundColor: c.barFill }, lift("float", c)]}>
          <View style={[StyleSheet.absoluteFill, { borderRadius: radius.pill, overflow: "hidden" }]}>
            <BlurView intensity={Platform.OS === "ios" ? 50 : 36} tint={dark ? "systemChromeMaterialDark" : "systemChromeMaterialLight"} experimentalBlurMethod="dimezisBlurView" style={StyleSheet.absoluteFill} />
            <View style={[StyleSheet.absoluteFill, { backgroundColor: dark ? "rgba(38,34,79,0.82)" : "rgba(255,255,255,0.86)" }]} />
          </View>
          <View accessibilityRole="tablist" style={{ flex: 1, flexDirection: "row", alignItems: "center", paddingHorizontal: 8, gap: 4 }}>
            {state.routes.map((route, i) => {
              const focused = i === state.index;
              const meta = ICONS[route.name] ?? { icon: House, label: route.name };
              const label = t(meta.label);
              const Icon = meta.icon;
              const onPress = () => {
                const e = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!focused && !e.defaultPrevented) {
                  haptic.select();
                  navigateToTab(route.key);
                }
              };
              const options = descriptors[route.key]?.options;
              return (
                <Animated.View key={route.key} layout={reduceMotion ? undefined : LinearTransition.springify().damping(22).stiffness(260)} style={{ flex: focused ? 1.7 : 1 }}>
                  <Press
                    onPress={onPress}
                    onLongPress={() => emitter.emit({ type: "tabLongPress", target: route.key })}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: focused }}
                    accessibilityLabel={options?.tabBarAccessibilityLabel ?? label}
                    testID={`tab-${route.name}`}
                    depth={0.94}
                    style={[{ height: 48, borderRadius: radius.pill, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, paddingHorizontal: 10, backgroundColor: focused ? c.accent : "transparent" }, focused && lift("glow", c)]}
                  >
                    <Icon size={21} color={focused ? c.actionText : c.secondary} strokeWidth={focused ? 2.3 : 2} />
                    {focused ? (
                      <T variant="subhead" numberOfLines={1} style={{ color: c.actionText }}>
                        {label}
                      </T>
                    ) : null}
                  </Press>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
