import * as React from "react";
import { View } from "react-native";
import Animated, { useAnimatedStyle, withSpring, withTiming } from "react-native-reanimated";
import { ChartPie, Check, CircleDot, Inbox, LayoutTemplate, ListOrdered, MessagesSquare, PenLine, Scale, Signpost, SlidersHorizontal, type LucideIcon } from "lucide-react-native";
import { CARD_PAD } from "../deck/pager-context";
import { useLocale, useT } from "../i18n";
import { fonts, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Press } from "../ui/press";
import { hairline, TextArea, wordCount } from "../ui/primitives";
import { T, useTypeSpec } from "../ui/text";
import { usePasteReporter } from "../state/integrity";

/** The scene's task kind, for the "how you answer" chip on a task card's header. */
export const TaskKindContext = React.createContext<string | null>(null);

const ANSWER_ICONS: Record<string, LucideIcon> = {
  choice: CircleDot,
  ranking: ListOrdered,
  allocation: ChartPie,
  written: PenLine,
  inbox: Inbox,
  roleplay: MessagesSquare,
  design: LayoutTemplate,
  chain: Signpost,
  forced_choice: Scale,
  how_much: SlidersHorizontal,
};

/**
 * The top of a task card: a header line across the card (the coral dot, the
 * label, and on the task's first page a small label saying how you answer)
 * closed by a hairline, then the instruction, large. The line bleeds to the
 * card's edges, so it must be the first thing on the page.
 */
export function TaskHeader({ label, prompt, meta, context, tone = "task", showKind }: { label: string; prompt?: string; meta?: string; context?: string; tone?: "task" | "follow" | "change"; showKind?: boolean }) {
  const { c } = useTheme();
  const kind = React.useContext(TaskKindContext);
  const ta = useT("mobile.answerBy");
  const Icon = kind ? (ANSWER_ICONS[kind] ?? PenLine) : null;
  const chip = showKind && kind && Icon ? { Icon, text: ta(kind) } : null;
  return (
    <View style={{ gap: 14 }}>
      <View style={{ marginHorizontal: -CARD_PAD, marginTop: -CARD_PAD, paddingHorizontal: CARD_PAD, paddingVertical: 8, minHeight: 48, flexDirection: "row", alignItems: "center", gap: 10, borderBottomWidth: hairline, borderColor: c.hairline }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: tone === "change" ? c.warning : tone === "follow" ? c.accent : c.signal }} />
        <T variant="footnote" tone="secondary" accessibilityRole="header" style={{ flexShrink: meta && !chip ? 0 : 1 }}>
          {label}
        </T>
        {meta && !chip ? null : <View style={{ flex: 1 }} />}
        {chip ? (
          <View accessible accessibilityLabel={chip.text} style={{ flexDirection: "row", alignItems: "center", gap: 6, minHeight: 28, paddingHorizontal: 10, borderRadius: radius.pill, backgroundColor: c.accentSubtle, flexShrink: 1 }}>
            <chip.Icon size={14} color={c.accentText} strokeWidth={2.2} />
            <T variant="caption" tone="accentText" numberOfLines={1} style={{ flexShrink: 1 }}>
              {chip.text}
            </T>
          </View>
        ) : meta ? (
          /* The place in the task never gives way; a long note beside it takes a second line. */
          <T variant="caption" tone="tertiary" align="end" style={{ flex: 1 }}>
            {meta}
          </T>
        ) : null}
      </View>
      {chip && meta ? (
        <T variant="caption" tone="tertiary">
          {meta}
        </T>
      ) : null}
      {context ? (
        <T variant="subhead" tone="secondary" numberOfLines={4}>
          {context}
        </T>
      ) : null}
      {prompt ? <Prompt text={prompt} /> : null}
    </View>
  );
}

/** The instruction, large; a long one steps down a size so it never fills the card on its own. */
function Prompt({ text }: { text: string }) {
  const { rtl } = useLocale();
  const spec = useTypeSpec("prompt");
  const long = text.length > 170;
  const k = long ? 19 / 22 : 1;
  return (
    <T variant="prompt" style={long ? { fontSize: Math.round(spec.size * k), lineHeight: Math.round(spec.line * (rtl ? 0.9 : 0.88)) } : undefined}>
      {text}
    </T>
  );
}

/** A big, calm option. The selected one is ringed in ink on a soft wash, its letter a filled disc. */
export function OptionCard({ letter, label, detail, selected, onPress, disabled, testID }: { letter?: string; label: string; detail?: string; selected: boolean; onPress: () => void; disabled?: boolean; testID?: string }) {
  const { c } = useTheme();
  // The border is always there (only its colour changes), so nothing inside shifts when it is chosen.
  const ring = useAnimatedStyle(() => ({ borderColor: withTiming(selected ? c.accent : c.hairlineStrong, { duration: 140 }), backgroundColor: withTiming(selected ? c.accentSubtle : c.surface, { duration: 140 }) }));
  const badge = useAnimatedStyle(() => ({ transform: [{ scale: withSpring(selected ? 1.06 : 1, spring.pop) }] }));
  return (
    <Press
      testID={testID}
      depth={0.98}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, selected, disabled }}
      accessibilityLabel={detail ? `${label}. ${detail}` : label}
      onPress={() => {
        haptic.select();
        onPress();
      }}
    >
      <Animated.View style={[{ flexDirection: "row", gap: 14, padding: 16, borderRadius: radius.tile, borderWidth: 1.5, opacity: disabled && !selected ? 0.6 : 1 }, ring]}>
        {letter ? (
          <Animated.View style={[{ width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: selected ? c.accent : c.hairline, marginTop: 1 }, badge]}>
            {selected ? <Check size={16} color={c.actionText} strokeWidth={3} /> : <T variant="footnote" latin tone="secondary" align="center" style={{ fontFamily: fonts.sans[700] }}>{letter}</T>}
          </Animated.View>
        ) : null}
        <View style={{ flex: 1, gap: 4 }}>
          <T variant="bodyStrong">{label}</T>
          {detail ? (
            <T variant="subhead" tone="secondary">
              {detail}
            </T>
          ) : null}
        </View>
      </Animated.View>
    </Press>
  );
}

/** A written answer with a live word count. */
export function Editor({ label, hint, value, onChange, disabled, minHeight = 220, placeholder, autoFocus }: { label: string; hint?: string; value: string; onChange: (s: string) => void; disabled?: boolean; minHeight?: number; placeholder?: string; autoFocus?: boolean }) {
  const tw = useT("components.editor");
  const paste = usePasteReporter();
  const words = wordCount(value);
  return (
    <TextArea
      label={label}
      hint={hint}
      value={value}
      onChangeText={onChange}
      editable={!disabled}
      minHeight={minHeight}
      placeholder={placeholder ?? tw("placeholder")}
      autoFocus={autoFocus}
      onBigInsert={paste}
      footer={
        <T variant="caption" tone="tertiary" align="end" accessibilityLiveRegion="polite">
          {tw("words", { count: words, formatted: String(words) })}
        </T>
      }
    />
  );
}

/** One line of a sealed answer's digest. */
export function SummaryLine({ label, value }: { label?: string; value: string }) {
  return (
    <View style={{ gap: 2 }}>
      {label ? (
        <T variant="footnote" tone="tertiary">
          {label}
        </T>
      ) : null}
      <T variant="callout" numberOfLines={6}>
        {value}
      </T>
    </View>
  );
}

export const letterFor = (i: number) => String.fromCharCode(65 + i);

/** "B. Sign today…" on one line. The mark in front keeps an Arabic line right to left, though it starts with a Latin letter. */
export const lettered = (i: number, label: string, rtl: boolean) => `${rtl ? "\u200F" : ""}${letterFor(i)}. ${label}`;
