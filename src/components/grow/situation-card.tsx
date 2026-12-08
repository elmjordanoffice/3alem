"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, Lightbulb, X } from "lucide-react";
import type { Situation } from "@/lib/grow/situations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Options are numbered, matching the 1–3 keys. */
const MARKS = ["1", "2", "3", "4"];

/**
 * One short situation: read it, pick an option, see why. Every option gets
 * its reason once you've picked, and the one idea to take away. Keys 1–3
 * pick, Enter moves on.
 */
export function SituationCard({
  s,
  locale,
  tag,
  picked,
  onPick,
  onNext,
  nextLabel,
  busy,
}: {
  s: Situation;
  locale: "en" | "ar";
  tag?: string | null;
  picked: number | null;
  onPick: (choice: number) => void;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
}) {
  const t = useTranslations("grow.quick.card");
  const titleRef = React.useRef<HTMLParagraphElement>(null);
  const answered = picked !== null;
  const right = answered && picked === s.correct;
  // A light, varied line so feedback doesn't feel like a stamp.
  const variant = [...s.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 3;

  React.useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [s.id]);
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (!answered) {
        const n = Number(e.key);
        if (n >= 1 && n <= s.options.length) onPick(s.options[n - 1]!.i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, onPick, s.options]);

  return (
    <article className="rounded-[24px] bg-surface p-5 shadow-card sm:p-8" aria-labelledby={`sit-${s.id}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow text-tertiary">{s.skillName[locale]}</span>
        {tag ? <span className="rounded-full bg-surface-sunken px-2.5 py-0.5 text-[11px] font-semibold text-secondary">{tag}</span> : null}
      </div>
      <p ref={titleRef} tabIndex={-1} id={`sit-${s.id}`} className="mt-3 text-[1.125rem] leading-relaxed text-text outline-none sm:text-[1.25rem]" dir="auto">
        {s.situation[locale]}
      </p>
      <p className="mt-4 text-[15px] font-semibold text-text" dir="auto">
        {s.question[locale]}
      </p>

      <ul className="mt-4 flex flex-col gap-2.5">
        {s.options.map((o, n) => {
          const isPicked = picked === o.i;
          const isBest = o.i === s.correct;
          return (
            <li key={o.i}>
              <button
                type="button"
                disabled={answered || busy}
                aria-pressed={isPicked}
                onClick={() => onPick(o.i)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-[16px] border p-4 text-start transition-[background-color,border-color,transform] duration-200 motion-safe:active:scale-[0.99]",
                  !answered && "border-border bg-surface hover:border-accent hover:bg-surface-subtle",
                  answered && isBest && "border-success bg-success-subtle",
                  answered && isPicked && !isBest && "border-critical bg-critical-subtle",
                  answered && !isPicked && !isBest && "border-border bg-surface opacity-75",
                )}
              >
                <span
                  className={cn(
                    "mt-px inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold tabular",
                    answered && isBest ? "bg-success text-white dark:text-[#0b1a10]" : answered && isPicked ? "bg-critical text-white dark:text-[#1c0a0a]" : "bg-surface-sunken text-secondary",
                  )}
                  aria-hidden
                >
                  {answered && isBest ? <Check className="size-4" strokeWidth={3} /> : answered && isPicked ? <X className="size-4" strokeWidth={3} /> : MARKS[n]}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] leading-relaxed text-text" dir="auto">
                    {o.text[locale]}
                  </span>
                  {answered ? (
                    <span className="mt-1.5 block text-sm leading-relaxed text-secondary" dir="auto">
                      {o.why[locale]}
                    </span>
                  ) : null}
                </span>
                {answered ? <span className="sr-only">{isBest ? t("best") : isPicked ? t("yours") : ""}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite">
        {answered ? (
          <div className="mt-6 flex flex-col gap-4">
            <p className={cn("text-lg font-bold", right ? "text-success" : "text-text")}>{right ? t(`right.${variant}` as "right.0") : t(`wrong.${variant}` as "wrong.0")}</p>
            <div className="flex gap-3 rounded-[16px] bg-surface-subtle p-4">
              <Lightbulb className="mt-0.5 size-5 shrink-0 text-saffron" aria-hidden />
              <p className="text-[15px] leading-relaxed text-text" dir="auto">
                <span className="font-semibold">{t("idea")} </span>
                {s.idea[locale]}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {answered ? (
        <div className="mt-6 flex justify-end">
          <Button autoFocus size="lg" onClick={onNext} loading={busy}>
            {nextLabel}
            <ArrowRight className="rtl:rotate-180" aria-hidden />
          </Button>
        </div>
      ) : (
        <p className="mt-5 hidden text-xs text-tertiary sm:block">{t("keys")}</p>
      )}
    </article>
  );
}
