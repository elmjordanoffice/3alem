import * as React from "react";
import { Platform, StyleSheet, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
import { Check, type LucideIcon } from "lucide-react-native";
import Animated, { useAnimatedStyle, withSpring, withTiming } from "react-native-reanimated";
import { useLocale } from "../i18n";
import { fonts, HIT, lift, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Press } from "./press";
import { T, useTypeSpec } from "./text";

export const hairline = StyleSheet.hairlineWidth * 2;

/** Text fields draw their own focus state; drop the browser ring on web. */
// (outline-style "auto" ignores width in Chrome, so the style itself must go.)
export const noOutline = Platform.OS === "web" ? ({ outlineWidth: 0, outlineStyle: "none" } as unknown as { outlineWidth: number }) : null;

/**
 * A card: a white sheet on the paper (a lighter surface in the dark), 16pt
 * corners, barely lifted. `subtle` and `sunken` are quieter wells that sit
 * flat (inside a card, or for asides). Shadows need the card unclipped: put
 * anything that must be clipped to the corners in an inner view.
 */
export function Card({ children, style, padded = true, tone = "surface" }: { children?: React.ReactNode; style?: StyleProp<ViewStyle>; padded?: boolean; tone?: "surface" | "subtle" | "sunken" }) {
  const { c } = useTheme();
  const bg = tone === "surface" ? c.surface : tone === "subtle" ? c.surfaceSubtle : c.surfaceSunken;
  return <View style={[{ backgroundColor: bg, borderRadius: radius.card }, tone === "surface" && lift("card", c), padded && { padding: 20 }, style]}>{children}</View>;
}

/** The highlight card's fill: flat ink. Absolute: put it first, inside a clipped view. */
export function HeroFill() {
  const { c } = useTheme();
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.heroVia }]} />;
}

/**
 * The highlight card: what to look at first on a screen. Flat ink (a lifted
 * warm surface in the dark); text on it is heroText or heroSecondary, both AA.
 */
export function HeroCard({ children, style, padded = true, testID }: { children?: React.ReactNode; style?: StyleProp<ViewStyle>; padded?: boolean; testID?: string }) {
  const { c } = useTheme();
  return (
    <View testID={testID} style={[{ borderRadius: radius.card, backgroundColor: c.heroVia }, style]}>
      <View style={padded ? { padding: 22 } : undefined}>{children}</View>
    </View>
  );
}

/**
 * Numbers in columns split by hairlines (never boxes inside a box): each a big
 * figure in the shared `stat` style over its name. Three across, or two when
 * the names are long; a fourth starts a second row.
 */
export function StatRow({ stats, columns, tone }: { stats: { value: React.ReactNode; label: string; a11y?: string }[]; columns?: number; tone?: "surface" | "hero" }) {
  const { c } = useTheme();
  const cols = columns ?? Math.min(3, stats.length);
  const rows = Array.from({ length: Math.ceil(stats.length / cols) }, (_, r) => stats.slice(r * cols, r * cols + cols));
  const line = tone === "hero" ? "rgba(255,255,255,0.18)" : c.hairline;
  return (
    <View>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: "row", borderTopWidth: r ? hairline : 0, borderColor: line, paddingTop: r ? 14 : 0, marginTop: r ? 14 : 0 }}>
          {row.map((s, i) => (
            <View key={s.label} accessible accessibilityLabel={s.a11y ?? `${typeof s.value === "string" || typeof s.value === "number" ? s.value : ""} ${s.label}`} style={{ flex: 1, gap: 2, paddingStart: i ? 16 : 0, paddingEnd: 8, borderStartWidth: i ? hairline : 0, borderColor: line }}>
              {typeof s.value === "string" || typeof s.value === "number" ? (
                <T variant="stat" tone={tone === "hero" ? "heroText" : "text"}>
                  {s.value}
                </T>
              ) : (
                s.value
              )}
              <T variant="footnote" tone={tone === "hero" ? "heroSecondary" : "secondary"}>
                {s.label}
              </T>
            </View>
          ))}
          {/* A short last row keeps the columns above it. */}
          {row.length < cols ? <View style={{ flex: cols - row.length }} /> : null}
        </View>
      ))}
    </View>
  );
}

/** A small tile for an icon: a violet wash (accent), a quiet well (sunken), or white glass on the highlight card (hero). */
export function IconTile({ icon: Icon, size = 44, tone = "accent" }: { icon: LucideIcon; size?: number; tone?: "accent" | "sunken" | "hero" | "critical" }) {
  const { c } = useTheme();
  const bg = tone === "accent" ? c.accentSubtle : tone === "sunken" ? c.surfaceSunken : tone === "critical" ? c.criticalSubtle : "rgba(255,255,255,0.14)";
  const fg = tone === "accent" ? c.accentText : tone === "sunken" ? c.secondary : tone === "critical" ? c.critical : c.heroText;
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size, borderRadius: size >= 44 ? radius.tile : radius.control, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
      <Icon size={Math.round(size * 0.45)} color={fg} strokeWidth={2} />
    </View>
  );
}

/** A number in a small round badge (steps, ordered lists). */
export function NumberBadge({ n, size = 30, strong }: { n: number | string; size?: number; strong?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: strong ? c.accent : c.accentSubtle, alignItems: "center", justifyContent: "center" }}>
      <T variant="footnote" latin align="center" style={{ color: strong ? c.actionText : c.accentText, fontFamily: fonts.sans[700], fontVariant: ["tabular-nums"] }}>
        {n}
      </T>
    </View>
  );
}

export function Rule({ style }: { style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return <View style={[{ height: hairline, backgroundColor: c.hairline }, style]} />;
}

/** A page opener: a short coral bar, as on the web. */
export function SignalRule({ style }: { style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return <View style={[{ width: 28, height: 3, backgroundColor: c.signal }, style]} />;
}

/** A tick box with its label; the whole row is the target. */
export function CheckRow({ checked, onChange, label, description, disabled, testID }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean; testID?: string }) {
  const { c } = useTheme();
  const box = useAnimatedStyle(() => ({ transform: [{ scale: withSpring(checked ? 1 : 0.6, spring.pop) }], opacity: withTiming(checked ? 1 : 0, { duration: 120 }) }));
  return (
    <Press
      testID={testID}
      depth={0.985}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      accessibilityLabel={label}
      accessibilityHint={description}
      disabled={disabled}
      onPress={() => {
        haptic.select();
        onChange(!checked);
      }}
      style={{ flexDirection: "row", alignItems: "flex-start", gap: 14, minHeight: HIT, paddingVertical: 6 }}
    >
      <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: checked ? 0 : 1.5, borderColor: c.hairlineStrong, backgroundColor: checked ? c.accent : c.field, alignItems: "center", justifyContent: "center", marginTop: 1 }}>
        <Animated.View style={box}>
          <Check size={16} color={c.actionText} strokeWidth={3} />
        </Animated.View>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <T variant="callout">{label}</T>
        {description ? (
          <T variant="footnote" tone="secondary">
            {description}
          </T>
        ) : null}
      </View>
    </Press>
  );
}

/**
 * A segmented control: one sunken track with the chosen part as a sheet of
 * paper on it, both at the control corner. When the labels are too long to sit
 * side by side on a phone, `stacked` lists them as rows instead of cutting them.
 */
export function Segmented<V extends string>({ value, options, onChange, label, stacked }: { value: V; options: { value: V; label: string; lang?: string }[]; onChange: (v: V) => void; label: string; stacked?: boolean }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: stacked ? "column" : "row", backgroundColor: c.surfaceSunken, borderRadius: radius.control }}>
      {options.map((o) => {
        const on = o.value === value;
        const arabic = o.lang ? o.lang === "ar" : rtl;
        return (
          <Press
            key={o.value}
            depth={0.98}
            accessibilityRole="radio"
            accessibilityState={{ selected: on, checked: on }}
            accessibilityLabel={o.label}
            onPress={() => {
              if (!on) haptic.select();
              onChange(o.value);
            }}
            // The border is always there (only its colour changes), so nothing shifts.
            style={{ ...(stacked ? null : { flex: 1 }), height: HIT, paddingHorizontal: stacked ? 14 : 6, borderRadius: radius.control, borderWidth: 1, borderColor: on ? c.hairlineStrong : "transparent", alignItems: stacked ? "flex-start" : "center", justifyContent: "center", backgroundColor: on ? c.surface : "transparent" }}
          >
            <T variant="subhead" align={stacked ? "start" : "center"} numberOfLines={1} style={{ color: on ? c.text : c.secondary, fontFamily: arabic ? fonts.arabic[on ? 600 : 500] : fonts.sans[on ? 700 : 500] }}>
              {o.label}
            </T>
          </Press>
        );
      })}
    </View>
  );
}

/** A choice chip (triage, fairness answers, topics): a small control that turns ink when chosen. */
export function Chip({ label, selected, onPress, testID, accessibilityRole = "radio" }: { label: string; selected: boolean; onPress: () => void; testID?: string; accessibilityRole?: "radio" | "button" }) {
  const { c } = useTheme();
  return (
    <Press
      testID={testID}
      depth={0.97}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={label}
      onPress={() => {
        haptic.select();
        onPress();
      }}
      style={{ minHeight: HIT, paddingHorizontal: 16, borderRadius: radius.control, borderWidth: 1, borderColor: selected ? c.accent : c.hairlineStrong, justifyContent: "center", backgroundColor: selected ? c.accent : c.surface }}
    >
      <T variant="subhead" style={{ color: selected ? c.actionText : c.text }} align="center">
        {label}
      </T>
    </Press>
  );
}

interface AreaProps extends Omit<TextInputProps, "style" | "onChange"> {
  label?: string;
  hint?: string;
  minHeight?: number;
  value: string;
  onChangeText: (s: string) => void;
  /** Reported for reviewer context only (a paste-sized insertion). */
  onBigInsert?: (chars: number) => void;
  footer?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** The look of a text field: a soft well with a quiet edge that turns ink (and thicker) while it has focus. */
export function useFieldStyle(focused: boolean, invalid?: boolean) {
  const { c } = useTheme();
  return {
    backgroundColor: c.field,
    borderWidth: focused || invalid ? 2 : hairline,
    borderColor: invalid ? c.critical : focused ? c.accent : c.hairline,
  } as const;
}

/**
 * A comfortable multi-line editor. It grows with its text instead of
 * scrolling inside itself, so the slide is the only scroller and the deck's
 * edge hand-off stays predictable.
 */
export function TextArea({ label, hint, minHeight = 132, value, onChangeText, onBigInsert, footer, style, editable = true, ...rest }: AreaProps) {
  const { c, dark } = useTheme();
  const { rtl } = useLocale();
  const spec = useTypeSpec("body");
  const [focused, setFocused] = React.useState(false);
  const field = useFieldStyle(focused);
  const last = React.useRef(value.length);
  // The border grows on focus; padding shrinks to match, so the text never shifts.
  const pad = (n: number) => n - (field.borderWidth - hairline);
  return (
    <View style={[{ gap: 8 }, style]}>
      {label ? <T variant="headline">{label}</T> : null}
      {hint ? (
        <T variant="subhead" tone="secondary">
          {hint}
        </T>
      ) : null}
      <TextInput
        multiline
        scrollEnabled={false}
        value={value}
        editable={editable}
        accessibilityLabel={label}
        accessibilityHint={hint}
        placeholderTextColor={c.tertiary}
        selectionColor={c.accent}
        cursorColor={c.accentText}
        keyboardAppearance={dark ? "dark" : "light"}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={(s) => {
          if (s.length - last.current > 40) onBigInsert?.(s.length - last.current);
          last.current = s.length;
          onChangeText(s);
        }}
        textAlignVertical="top"
        {...rest}
        style={{
          minHeight,
          fontFamily: spec.family,
          fontSize: spec.size,
          lineHeight: spec.line,
          color: c.text,
          ...field,
          backgroundColor: editable ? c.field : c.surfaceSubtle,
          borderRadius: radius.control,
          paddingHorizontal: pad(16),
          paddingTop: pad(14),
          paddingBottom: pad(14),
          // "start" follows the screen's direction on iOS, Android and web alike.
          textAlign: "start",
          writingDirection: rtl ? "rtl" : "ltr",
          ...noOutline,
        }}
      />
      {footer}
    </View>
  );
}

/** A quiet inline message in a soft wash of its tone; tones never shout. */
export function Notice({ tone = "info", children, action, icon: Icon }: { tone?: "info" | "warning" | "critical"; children: React.ReactNode; action?: React.ReactNode; icon?: LucideIcon }) {
  const { c } = useTheme();
  const bg = tone === "critical" ? c.criticalSubtle : tone === "warning" ? c.warningSubtle : c.accentSubtle;
  const fg = tone === "critical" ? c.critical : tone === "warning" ? c.warning : c.accentText;
  return (
    <View accessibilityRole="alert" style={{ backgroundColor: bg, borderRadius: radius.tile, padding: 14, gap: 10 }}>
      <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
        {Icon ? <Icon size={18} color={fg} style={{ marginTop: 3 }} /> : null}
        <T variant="subhead" style={{ flex: 1, color: tone === "info" ? c.text : fg }}>
          {children}
        </T>
      </View>
      {action}
    </View>
  );
}

export function wordCount(s: string) {
  const m = s.trim().match(/\S+/g);
  return m ? m.length : 0;
}
