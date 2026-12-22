"use client";
import { useTranslations } from "next-intl";
import type { StretchResult } from "@/lib/stretch/types";
import { LADDER_NAME, LEVER_NAME, MOVE_NAME } from "@/lib/stretch/hints";
import { useLocaleSettings, useNumbers } from "@/components/providers";
import { cn } from "@/lib/utils";

const RUNGS = [2, 3, 4, 5] as const;

/**
 * How far someone got when it was made harder on purpose (D-088). `who`
 * decides the voice only: the facts are the same for the person and for the
 * hiring team. Never a limit, never a forecast, never a comparison.
 */
export function StretchOutcome({ result, who, quote }: { result: StretchResult; who: "employer" | "person"; quote?: { title: string; text: string } | null }) {
  const t = useTranslations(`stretch.outcome.${who}`);
  const tc = useTranslations("stretch.outcome");
  const n = useNumbers();
  const { locale } = useLocaleSettings();
  const list = (xs: string[]) => new Intl.ListFormat(locale, { type: "conjunction" }).format(xs);
  const step = (rung: number) => n.number(rung - 1);
  const state = (r: number) => (result.handled && r <= result.handled ? "own" : r === result.withHelp ? "help" : r === result.broke ? "hard" : "none");

  const facts = [
    result.handled
      ? t("handled", { step: step(result.handled), passed: n.number(result.handledPassed), seen: n.number(result.handledSeen), n: result.handledSeen })
      : t("handledNone"),
    result.broke ? t("hard", { step: step(result.broke), levers: list(result.levers.map((l) => LEVER_NAME[l][locale])) }) : t("noBreak"),
    result.missing.length ? t("missing", { moves: list(result.missing.slice(0, 2).map((m) => MOVE_NAME[m][locale])) }) : null,
    result.gain === "not_tested" ? null : t(`gain.${result.gain}`, { hints: result.hintsUsed, n: n.number(result.hintsUsed) }),
  ].filter((x): x is string => Boolean(x));

  return (
    <div className="flex flex-col gap-6 print:gap-4">
      <figure className="flex flex-col gap-3 print:break-inside-avoid">
        <figcaption className="text-sm text-secondary">{tc("ladder", { name: LADDER_NAME[result.ladder][locale] })}</figcaption>
        <ol className="grid grid-cols-4 items-end gap-2">
          {RUNGS.map((r, i) => {
            const s = state(r);
            return (
              <li key={r} className="flex flex-col gap-2">
                <span
                  aria-hidden
                  style={{ height: `${28 + i * 18}px` }}
                  className={cn(
                    "w-full rounded-control",
                    s === "own" && "bg-accent",
                    s === "help" && "stretch-help",
                    s === "hard" && "border-2 border-dashed border-border-strong",
                    s === "none" && "bg-surface-sunken",
                  )}
                />
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-text">{tc("step", { n: n.number(r - 1) })}</span>
                  <span className="text-xs text-secondary">{tc(`state.${s}`)}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </figure>
      <ul className="reading flex flex-col gap-2 text-[15px] leading-relaxed text-text">
        {facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {quote?.text ? (
        <figure className="border-s-2 border-accent ps-4">
          <blockquote className="reading text-[15px] leading-relaxed text-text" dir="auto">{quote.text}</blockquote>
          <figcaption className="mt-1 text-xs text-tertiary">{t("quoteFrom", { title: quote.title })}</figcaption>
        </figure>
      ) : null}
      {who === "employer" && (result.levers.length || result.missing.length) ? (
        <p className="reading text-[15px] leading-relaxed text-text">
          <span className="font-semibold">{t("onboardingTitle")} </span>
          {result.levers.length && result.missing.length
            ? t("onboarding", { move: MOVE_NAME[result.missing[0]!][locale] })
            : t("onboardingOpen")}
        </p>
      ) : null}
      <p className="reading text-sm text-tertiary">{tc(result.scenes === 1 ? "limitsOne" : "limits", { n: n.number(result.scenes) })}</p>
    </div>
  );
}
