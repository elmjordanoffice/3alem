import * as React from "react";
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { useLocale } from "../i18n";
import { fonts, HIT, lift, radius, useTheme } from "../theme";
import { DrawnCheck } from "./motion";
import { Press } from "./press";
import { T } from "./text";

export type ButtonVariant = "primary" | "action" | "secondary" | "ghost" | "onHero" | "onHeroFill";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  /**
   * primary: the screen's main call to action, ink on paper.
   * action: the same ink button inside a sheet or a card.
   * secondary: paper with a fine edge. ghost: text only.
   * onHero: for a button on the ink highlight card. onHeroFill: the main one there, paper on ink.
   */
  variant?: ButtonVariant;
  size?: "lg" | "md" | "sm";
  disabled?: boolean;
  loading?: boolean;
  /** It worked: the label gives way to a check that draws itself, and the button rests. */
  done?: boolean;
  icon?: LucideIcon;
  iconEnd?: LucideIcon;
  /** Mirror directional icons in Arabic. */
  flipIcon?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  full?: boolean;
}

export function Button({ label, onPress, variant = "action", size = "lg", disabled, loading, done, icon: Icon, iconEnd: IconEnd, flipIcon, style, accessibilityLabel, accessibilityHint, testID, full }: ButtonProps) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  const height = size === "lg" ? 52 : size === "md" ? 46 : 40;
  const off = disabled || loading || done;

  const palette: Record<ButtonVariant, { bg: string; fg: string; border?: string }> = {
    primary: { bg: c.accent, fg: c.actionText },
    action: { bg: c.action, fg: c.actionText },
    secondary: { bg: c.surface, fg: c.text, border: c.hairlineStrong },
    ghost: { bg: "transparent", fg: c.accentText },
    onHero: { bg: "transparent", fg: c.heroText, border: "rgba(255,255,255,0.28)" },
    onHeroFill: { bg: c.heroText, fg: c.heroVia },
  };
  let { bg, fg, border } = palette[variant];
  const filled = variant === "primary" || variant === "action";
  const resting = disabled && !loading && !done && filled;
  if (resting) {
    bg = c.surfaceSunken;
    fg = c.tertiary;
  }
  const iconStyle = flipIcon && rtl ? { transform: [{ scaleX: -1 }] } : undefined;

  return (
    <Press
      testID={testID}
      onPress={off ? undefined : onPress}
      disabled={off}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: Boolean(disabled || done), busy: Boolean(loading && !done) }}
      hitSlop={height < HIT ? { top: (HIT - height) / 2, bottom: (HIT - height) / 2 } : undefined}
      style={[
        styles.base,
        {
          height,
          minWidth: height,
          paddingHorizontal: size === "sm" ? 14 : size === "md" ? 18 : 22,
          backgroundColor: bg,
          borderColor: border ?? "transparent",
          borderWidth: border ? 1 : 0,
          borderRadius: radius.control,
          alignSelf: full ? "stretch" : "flex-start",
        },
        style,
      ]}
    >
      {done ? (
        <DrawnCheck size={size === "sm" ? 20 : 26} color={fg} strokeWidth={2.4} duration={320} />
      ) : loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.row}>
          {Icon ? <Icon size={size === "sm" ? 16 : 19} color={fg} strokeWidth={2} style={iconStyle} /> : null}
          <T variant={size === "sm" ? "subhead" : "headline"} style={[{ color: fg }, size === "sm" ? { fontFamily: rtl ? fonts.arabic[600] : fonts.sans[600] } : null]} numberOfLines={1} align="center">
            {label}
          </T>
          {IconEnd ? <IconEnd size={size === "sm" ? 16 : 19} color={fg} strokeWidth={2} style={iconStyle} /> : null}
        </View>
      )}
    </Press>
  );
}

/** An icon on its own as a button: a control-corner tile, or a white tint on the highlight card. */
export function RoundButton({ icon: Icon, onPress, accessibilityLabel, accessibilityHint, size = 44, tone = "surface", testID }: { icon: LucideIcon; onPress: () => void; accessibilityLabel: string; accessibilityHint?: string; size?: number; tone?: "surface" | "sunken" | "hero"; testID?: string }) {
  const { c } = useTheme();
  const bg = tone === "surface" ? c.surface : tone === "sunken" ? c.surfaceSunken : "rgba(255,255,255,0.14)";
  const fg = tone === "hero" ? c.heroText : c.text;
  return (
    <Press
      testID={testID}
      depth={0.92}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      hitSlop={size < HIT ? (HIT - size) / 2 : undefined}
      style={[{ width: size, height: size, borderRadius: radius.control, backgroundColor: bg, alignItems: "center", justifyContent: "center" }, tone === "surface" && lift("card", c)]}
    >
      <Icon size={Math.round(size * 0.43)} color={fg} strokeWidth={2} />
    </Press>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
});
