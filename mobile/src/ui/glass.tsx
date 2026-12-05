import * as React from "react";
import { Platform, StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";
import { lift, useTheme } from "../theme";
import { hairline } from "./primitives";

/**
 * Liquid Glass, the navigation layer that floats over the content (the tab
 * bar, the bars and buttons over a screen, a pill over a cover). Content stays
 * on paper; only the chrome is glass.
 *
 * - iOS 26 and later: Apple's own material (`GlassView` from expo-glass-effect),
 *   which bends and lights what passes beneath it and adapts its tint for
 *   legibility. Its colour scheme follows the app's theme, not the phone's.
 * - Earlier iOS: the system's frosted chrome material (expo-blur) with a faint
 *   white rim.
 * - Android has no system glass: a translucent surface with a hairline.
 * - "Reduce transparency" (iOS): a solid surface.
 *
 * `variant="clear"` is for glass over a picture or a coloured cover: lighter,
 * with a dimming layer so white text on it stays readable.
 */
export type GlassVariant = "regular" | "clear";

export interface GlassProps extends Pick<ViewProps, "pointerEvents" | "testID" | "onLayout"> {
  children?: React.ReactNode;
  /** Corner radius; a capsule by default. */
  radius?: number;
  variant?: GlassVariant;
  /** iOS 26: the glass responds to touch (it brightens and flexes under the finger). */
  interactive?: boolean;
  /** A soft shadow under the fallbacks (system glass draws its own). */
  shadow?: boolean;
  style?: StyleProp<ViewStyle>;
}

let liquid: boolean | undefined;
/** Whether this device draws Apple's Liquid Glass material. */
export function hasLiquidGlass() {
  if (liquid === undefined) {
    try {
      liquid = Platform.OS === "ios" && isLiquidGlassAvailable() && isGlassEffectAPIAvailable();
    } catch {
      liquid = false;
    }
  }
  return liquid;
}

export function GlassSurface({ children, radius = 999, variant = "regular", interactive, shadow = true, style, ...rest }: GlassProps) {
  const { c, dark, reduceTransparency } = useTheme();
  const corner = { borderRadius: radius };
  const clear = variant === "clear";

  if (reduceTransparency) {
    return (
      <View {...rest} style={[corner, { backgroundColor: clear ? "rgba(20,19,17,0.72)" : c.barFill, borderWidth: hairline, borderColor: clear ? "rgba(255,255,255,0.18)" : c.hairline }, shadow && !clear ? lift("float", c) : null, style]}>
        {children}
      </View>
    );
  }

  if (hasLiquidGlass()) {
    return (
      <GlassView {...rest} glassEffectStyle={clear ? "clear" : "regular"} isInteractive={interactive} colorScheme={dark ? "dark" : "light"} tintColor={clear ? "rgba(20,19,17,0.18)" : undefined} style={[corner, style]}>
        {children}
      </GlassView>
    );
  }

  if (Platform.OS === "ios") {
    return (
      <View {...rest} style={[corner, shadow && !clear ? lift("float", c) : null, style]}>
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, corner, { overflow: "hidden" }]}>
          <BlurView intensity={clear ? 28 : 64} tint={clear ? "dark" : dark ? "systemChromeMaterialDark" : "systemChromeMaterialLight"} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: clear ? "rgba(20,19,17,0.16)" : dark ? "rgba(30,28,25,0.32)" : "rgba(255,255,255,0.42)" }]} />
          <View style={[StyleSheet.absoluteFill, corner, { borderWidth: hairline, borderColor: dark || clear ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.8)" }]} />
        </View>
        {children}
      </View>
    );
  }

  // Android (no system glass): translucent, with a hairline and a soft lift.
  return (
    <View
      {...rest}
      style={[
        corner,
        { backgroundColor: clear ? "rgba(20,19,17,0.36)" : dark ? "rgba(38,35,31,0.94)" : "rgba(255,255,255,0.94)", borderWidth: hairline, borderColor: clear ? "rgba(255,255,255,0.2)" : c.hairline },
        shadow && !clear ? lift("float", c) : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}
