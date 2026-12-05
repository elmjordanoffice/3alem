import { Platform, type ViewStyle } from "react-native";
import type { Colors } from "./tokens";

/**
 * How Paper lifts things off the canvas: barely. A card is a white sheet on
 * warm paper with a soft, close shadow (in the dark, a lighter surface and a
 * hairline; shadows don't read there). Nothing glows.
 *
 * - card and raised: a surface resting on the canvas.
 * - glow: kept for callers; Paper draws no glow, so it adds nothing.
 * - float: something over the content (a sheet, a toast).
 *
 * A view with a shadow needs a background colour and no `overflow: hidden`
 * (clip an inner view instead).
 */
export type LiftKind = "card" | "raised" | "glow" | "float";

/** `#RRGGBB` at alpha `a`, as rgba(). */
export function alpha(hex: string, a: number) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return `rgba(${r},${g},${b},${a})`;
}

export function lift(kind: LiftKind, c: Colors, _color?: string): ViewStyle {
  const dark = c.scheme === "dark";
  if (kind === "glow") return {};
  const float = kind === "float";

  if (Platform.OS === "web") {
    const web = float
      ? dark
        ? "0 0 0 1px rgba(255,255,255,0.07), 0 20px 44px -18px rgba(0,0,0,0.75)"
        : "0 0 0 1px rgba(28,27,34,0.06), 0 20px 44px -18px rgba(59,47,30,0.28)"
      : dark
        ? "inset 0 0 0 1px rgba(255,255,255,0.05)"
        : "0 1px 2px rgba(59,47,30,0.06), 0 0 0 1px rgba(59,47,30,0.04)";
    return { boxShadow: web };
  }

  if (Platform.OS === "android") {
    const elevation = float ? 10 : dark ? 0 : 1;
    return elevation ? { elevation, shadowColor: c.shadow } : {};
  }

  return float
    ? { shadowColor: c.shadow, shadowOffset: { width: 0, height: 14 }, shadowOpacity: dark ? 0.6 : 0.16, shadowRadius: 22 }
    : dark
      ? { borderWidth: 1, borderColor: "rgba(255,255,255,0.05)" }
      : { shadowColor: c.shadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2 };
}
