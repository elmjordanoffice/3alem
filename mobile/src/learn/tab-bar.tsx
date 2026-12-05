import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChartNoAxesColumnIncreasing, House, Library, UserRound, type LucideIcon } from "lucide-react-native";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useLocale, useT } from "../i18n";
import { fonts, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Press } from "../ui/press";
import { T } from "../ui/text";

const ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  index: { icon: House, label: "home" },
  skills: { icon: ChartNoAxesColumnIncreasing, label: "skills" },
  library: { icon: Library, label: "library" },
  you: { icon: UserRound, label: "you" },
};

/** The bar's height above the home indicator. */
export const TAB_BAR_H = 58;
/** The room a tab's content leaves at its foot: the bar is docked below the content, so only some air. */
export function useTabBarSpace() {
  return 32;
}

/**
 * Learn's tab bar: a plain bar docked at the bottom, on the surface with a
 * hairline above it, so it never covers content. Each tab shows its icon and
 * its name; the current one is ink and a touch heavier, the others quiet. It
 * mirrors in Arabic, Home on the right.
 */
export function LearnTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { c } = useTheme();
  const { dir, rtl } = useLocale();
  const insets = useSafeAreaInsets();
  const t = useT("mobile.learn.tabs");
  return (
    <View style={{ backgroundColor: c.barFill, borderTopWidth: 1, borderTopColor: c.hairline, paddingBottom: Math.max(insets.bottom, 8), direction: dir }}>
      <View accessibilityRole="tablist" style={{ height: TAB_BAR_H, flexDirection: "row", alignItems: "stretch", maxWidth: 560, width: "100%", alignSelf: "center", paddingHorizontal: 8 }}>
        {state.routes.map((route, i) => {
          const focused = i === state.index;
          const meta = ICONS[route.name] ?? { icon: House, label: route.name };
          const label = t(meta.label);
          const Icon = meta.icon;
          const color = focused ? c.text : c.tertiary;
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
              depth={0.94}
              style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 3 }}
            >
              <Icon size={23} color={color} strokeWidth={focused ? 2.3 : 1.8} />
              <T variant="caption" numberOfLines={1} style={{ color, fontFamily: rtl ? fonts.arabic[focused ? 600 : 400] : fonts.sans[focused ? 700 : 500] }}>
                {label}
              </T>
            </Press>
          );
        })}
      </View>
    </View>
  );
}
