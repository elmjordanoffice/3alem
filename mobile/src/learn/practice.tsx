import * as React from "react";
import { AccessibilityInfo, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { Check, X } from "lucide-react-native";
import type { Book, Lesson } from "../../../src/lib/learn";
import { useLocale, useT } from "../i18n";
import { fonts, lift, radius, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Press } from "../ui/press";
import { T } from "../ui/text";
import { BookAvatar, useFamily, useTx } from "./parts";
import { useLearn, useLearnActions } from "./state";
import { inkOf } from "./tones";

const LETTERS = { en: ["A", "B", "C", "D"], ar: ["أ", "ب", "ج", "د"] } as const;

/** Days between two local days (YYYY-MM-DD). */
function daysBetween(a: string, b: string) {
  const t = (d: string) => {
    const [y, m, dd] = d.split("-").map(Number) as [number, number, number];
    return Date.UTC(y, m - 1, dd);
  };
  return Math.round((t(b) - t(a)) / 86_400_000);
}

/**
 * A practice question: the book, "Practice" or "Review · from {book}", a
 * situation from working life, the question and three answers. Choosing one
 * reveals which was the lesson's and why, for your answer and for the right
 * one, records it for spaced practice and says when it will come back. A wrong
 * answer is met gently: a soft haptic and the reason, never a buzz.
 *
 * - card: a lifted card in the feed.
 * - plain: no surface of its own (in a sheet, under a lesson).
 * - page: a full page in the Practice tab.
 */
export const PracticeCard = React.memo(function PracticeCard({ lesson, book, review, variant = "card", answered }: { lesson: Lesson; book: Book | undefined; review: boolean; variant?: "card" | "plain" | "page"; answered?: number }) {
  const { c, dark } = useTheme();
  const { locale } = useLocale();
  const tx = useTx();
  const fam = useFamily();
  const t = useT("mobile.learn.practice");
  const { progress, today } = useLearn();
  const actions = useLearnActions();
  const [local, setLocal] = React.useState<number | null>(null);
  const chosen = local ?? (answered !== undefined ? answered : null);
  const p = lesson.practice;
  const right = chosen !== null && Boolean(p.options[chosen]?.correct);
  const due = progress.reviews[lesson.id]?.due;
  const back = chosen !== null && due ? Math.max(1, daysBetween(today, due)) : null;
  const ink = inkOf(book?.tone, c);
  const big = variant === "page";

  const choose = (i: number) => {
    if (chosen !== null) return;
    const ok = Boolean(p.options[i]?.correct);
    setLocal(i);
    if (ok) haptic.success();
    else haptic.tick();
    actions.answer(lesson.id, i, ok);
    AccessibilityInfo.announceForAccessibility(`${ok ? t("right") : t("wrong")}. ${tx(p.options[i]?.why)}`);
  };

  const body = (
    <View style={{ gap: big ? 18 : 14 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <BookAvatar book={book} size={28} />
        <T variant="footnote" numberOfLines={1} style={{ flex: 1, color: ink, fontFamily: fam(700) }}>
          {review ? t("review", { book: tx(book?.title) }) : t("label")}
        </T>
      </View>
      <View style={{ borderRadius: radius.field, backgroundColor: dark ? c.surfaceSunken : c.surfaceSubtle, padding: 14, gap: 6, borderStartWidth: 3, borderStartColor: ink }}>
        <T variant="caption" tone="tertiary">
          {t("situation")}
        </T>
        <T variant={big ? "body" : "callout"}>{tx(p.situation)}</T>
      </View>
      <T variant={big ? "title2" : "headline"} accessibilityRole="header">
        {tx(p.question)}
      </T>
      <View style={{ gap: 10 }}>
        {p.options.map((o, i) => {
          const isChosen = chosen === i;
          const reveal = chosen !== null && (isChosen || o.correct);
          const state = chosen === null ? "idle" : o.correct ? "right" : isChosen ? "wrong" : "dim";
          const bg = state === "right" ? c.successSubtle : state === "wrong" ? c.criticalSubtle : dark ? c.surfaceSubtle : c.surfaceSunken;
          const edge = state === "right" ? c.success : state === "wrong" ? c.critical : "transparent";
          const letter = (LETTERS[locale] ?? LETTERS.en)[i] ?? String(i + 1);
          const label = `${t("option", { n: i + 1, total: p.options.length })}: ${tx(o.text)}${reveal ? `. ${o.correct ? t("lessonsAnswer") : t("yourAnswer")}. ${tx(o.why)}` : ""}`;
          return (
            <Press
              key={i}
              onPress={() => choose(i)}
              disabled={chosen !== null}
              depth={0.98}
              accessibilityLabel={label}
              accessibilityState={{ selected: isChosen, disabled: chosen !== null }}
              style={{ borderRadius: radius.field, backgroundColor: bg, borderWidth: 1.5, borderColor: edge, padding: 14, gap: 10, opacity: state === "dim" ? 0.55 : 1 }}
            >
              <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: state === "right" ? c.success : state === "wrong" ? c.critical : dark ? c.surface : c.surface }}>
                  {state === "right" ? (
                    <Check size={16} color={dark ? "#0E2A22" : "#FFFFFF"} strokeWidth={3} />
                  ) : state === "wrong" ? (
                    <X size={15} color={dark ? "#3A1020" : "#FFFFFF"} strokeWidth={3} />
                  ) : (
                    <T variant="footnote" align="center" style={{ color: c.secondary, fontFamily: locale === "ar" ? fonts.arabic[700] : fonts.sans[800], lineHeight: locale === "ar" ? 20 : 17 }}>
                      {letter}
                    </T>
                  )}
                </View>
                <T variant={big ? "body" : "callout"} style={{ flex: 1, fontFamily: isChosen ? fam(600) : undefined }}>
                  {tx(o.text)}
                </T>
              </View>
              {reveal ? (
                <Animated.View entering={FadeIn.duration(220)} style={{ gap: 3, paddingStart: 40 }}>
                  <T variant="caption" style={{ color: o.correct ? c.success : c.critical }}>
                    {o.correct ? t("lessonsAnswer") : t("yourAnswer")}
                  </T>
                  <T variant="subhead" tone="secondary">
                    {tx(o.why)}
                  </T>
                </Animated.View>
              ) : null}
            </Press>
          );
        })}
      </View>
      {chosen !== null ? (
        <Animated.View entering={FadeInDown.duration(260)} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <T variant="headline" style={{ color: right ? c.success : c.text }}>
            {right ? t("right") : t("wrong")}
          </T>
          {back ? (
            <T variant="footnote" tone="tertiary" style={{ flex: 1 }}>
              {t("comesBack", { count: back })}
            </T>
          ) : null}
        </Animated.View>
      ) : null}
    </View>
  );

  if (variant === "card") return <View style={[{ backgroundColor: c.surface, borderRadius: radius.card, padding: 18, marginHorizontal: 12 }, lift("card", c)]}>{body}</View>;
  return body;
});
