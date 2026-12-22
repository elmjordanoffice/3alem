"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import type { CaseView } from "@/lib/grow/cases";
import { GOOD, SAME } from "@/lib/grow/closeness";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const RATINGS = [1, 2, 3, 4] as const;

/**
 * One deep case. Read the scene, rate every response, then compare: your
 * rating beside ours with the reason, and the idea the case was built on.
 * Nothing is hidden behind a right answer, so there's nothing to guess.
 */
export function CaseCard({
  c,
  locale,
  result,
  onSubmit,
  short,
  children,
}: {
  c: CaseView;
  locale: "en" | "ar";
  /** Set once the ratings are in: how close they were, 0 to 1. */
  result: { ratings: Record<number, number>; score: number } | null;
  /** Ratings by original response index. */
  onSubmit: (ratings: Record<number, number>) => void;
  /** The starting check leaves out the how-to; it's kept in Your ideas. */
  short?: boolean;
  /** What comes after the comparison. */
  children?: React.ReactNode;
}) {
  const t = useTranslations("grow.quick.case");
  const [ratings, setRatings] = React.useState<Record<number, number>>({});
  const top = React.useRef<HTMLHeadingElement>(null);
  const compare = React.useRef<HTMLHeadingElement>(null);
  const done = result !== null;
  const left = c.responses.length - Object.keys(ratings).length;
  const matched = done ? c.responses.filter((r) => result.ratings[r.i] === r.rating).length : 0;

  React.useEffect(() => {
    top.current?.focus({ preventScroll: true });
  }, [c.id]);
  React.useEffect(() => {
    if (!done) return;
    compare.current?.focus({ preventScroll: true });
    compare.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [done]);

  return (
    <article aria-labelledby="case-title">
      <p className="text-sm font-medium text-secondary">{c.skillName[locale]}</p>
      <h1 id="case-title" ref={top} tabIndex={-1} className="mt-1 text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-text outline-none sm:text-[2.5rem]">
        {c.title[locale]}
      </h1>
      <div className="mt-5 flex max-w-[65ch] flex-col gap-4 text-[17px] leading-relaxed text-text">
        {c.scene.map((p, i) => (
          <p key={i}>{p[locale]}</p>
        ))}
      </div>
      {c.facts ? (
        <table className="mt-6 w-full max-w-xl text-[15px]">
          <thead>
            <tr className="border-b border-border-strong">
              {c.facts.head.map((h, i) => (
                <th key={i} scope="col" className={cn("py-2 text-sm font-medium text-secondary", i ? "ps-4 text-end" : "text-start")}>
                  {h[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.facts.rows.map((row, i) => (
              <tr key={i} className="border-b border-border">
                {row.map((cell, j) =>
                  j ? (
                    <td key={j} className="tabular py-2.5 ps-4 text-end font-semibold text-text">
                      {cell[locale]}
                    </td>
                  ) : (
                    <th key={j} scope="row" className="py-2.5 text-start font-normal text-text">
                      {cell[locale]}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}

      {!done ? (
        <form
          className="mt-10"
          onSubmit={(e) => {
            e.preventDefault();
            if (!left) onSubmit(ratings);
          }}
        >
          <h2 className="text-xl font-bold text-text">{c.ask[locale]}</h2>
          <p className="mt-1.5 text-[15px] text-secondary">{t("how")}</p>
          <ol className="mt-6 flex flex-col gap-3">
            {c.responses.map((r) => (
              <li key={r.i}>
                <fieldset className="rounded-card bg-surface p-5 shadow-card">
                  <legend className="contents">
                    <span className="block text-[16px] leading-relaxed text-text">{r.text[locale]}</span>
                  </legend>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {RATINGS.map((v) => (
                      <label
                        key={v}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center justify-center rounded-control border px-2 text-center text-sm font-medium transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                          ratings[r.i] === v ? "border-accent bg-accent text-accent-foreground" : "border-border-strong bg-surface text-text hover:border-accent",
                        )}
                      >
                        <input type="radio" name={`r-${r.i}`} value={v} checked={ratings[r.i] === v} onChange={() => setRatings((x) => ({ ...x, [r.i]: v }))} className="sr-only" />
                        {t(`rating.${v}`)}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={left > 0}>
              {t("compare")}
            </Button>
            <p className="text-sm text-secondary" aria-live="polite">
              {left ? t("left", { n: left }) : t("ready")}
            </p>
          </div>
        </form>
      ) : (
        <div className="mt-12">
          <h2 ref={compare} tabIndex={-1} className="scroll-mt-24 text-[1.625rem] font-bold leading-tight text-text outline-none">
            {t(result.score >= SAME ? "result.same" : result.score >= GOOD ? "result.close" : "result.apart")}
          </h2>
          <p className="mt-2 max-w-[65ch] text-[15px] text-secondary">{t("matched", { n: matched, total: c.responses.length })}</p>
          <ol className="mt-6 flex flex-col gap-3">
            {c.responses.map((r) => {
              const mine = result.ratings[r.i]!;
              const gap = Math.abs(mine - r.rating);
              return (
                <li key={r.i} className="rounded-card bg-surface p-5 shadow-card">
                  <p className="text-[16px] leading-relaxed text-text">{r.text[locale]}</p>
                  <Scale mine={mine} ours={r.rating} className="mt-4" />
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    {gap === 0 ? (
                      <span className="flex items-center gap-1.5 font-semibold text-text">
                        <Check className="size-4 text-success" strokeWidth={3} aria-hidden />
                        {t("bothSay", { rating: t(`rating.${r.rating}`) })}
                      </span>
                    ) : (
                      <>
                        <span className="text-secondary">{t("you", { rating: t(`rating.${mine as 1}`) })}</span>
                        <span className="font-semibold text-text">{t("ours", { rating: t(`rating.${r.rating}`) })}</span>
                      </>
                    )}
                  </p>
                  <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-secondary">{r.why[locale]}</p>
                </li>
              );
            })}
          </ol>

          <section aria-labelledby="idea-h" className="mt-12">
            <h2 id="idea-h" className="text-[1.625rem] font-bold leading-tight text-text">
              {t("idea")}
            </h2>
            <dl className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-secondary">{t("common")}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-secondary">{c.belief.common[locale]}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-secondary">{t("better")}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-text">{c.belief.better[locale]}</dd>
              </div>
            </dl>
            <Source c={c} locale={locale} className="mt-6" />
          </section>

          {short ? null : (
            <section aria-labelledby="steps-h" className="mt-10">
              <h2 id="steps-h" className="text-xl font-bold text-text">
                {t("steps")}
              </h2>
              <ol className="mt-4 flex flex-col gap-3">
                {c.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-text">
                    <span className="tabular w-5 shrink-0 font-semibold text-secondary" aria-hidden>
                      {i + 1}
                    </span>
                    {s[locale]}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {children}
          <p className="mt-8 max-w-[65ch] text-sm text-secondary">{t("note")}</p>
        </div>
      )}
    </article>
  );
}

/** Where an idea comes from, and how much weight it can bear. */
export function Source({ c, locale, className }: { c: Pick<CaseView, "source">; locale: "en" | "ar"; className?: string }) {
  const t = useTranslations("grow.quick.case");
  return (
    <div className={cn("max-w-[65ch] border-t border-border pt-4", className)}>
      <p className="text-sm font-semibold text-text">{t(`source.${c.source.kind}`)}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-text">{c.source.finding[locale]}</p>
      <p className="mt-1.5 text-sm text-secondary" dir="ltr" lang="en">
        <bdi>{c.source.cite}</bdi>
      </p>
    </div>
  );
}

/** Four steps with your mark (ring) and ours (filled). The words below say the same thing. */
function Scale({ mine, ours, className }: { mine: number; ours: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 items-center", className)} aria-hidden>
      {RATINGS.map((v) => (
        <span key={v} className="relative flex h-5 items-center justify-center">
          <span className={cn("absolute inset-y-1/2 h-0.5 -translate-y-1/2 bg-border-strong", v === 1 ? "end-0 start-1/2" : v === 4 ? "end-1/2 start-0" : "inset-x-0")} />
          <span
            className={cn(
              "relative rounded-full",
              v === ours && v === mine ? "size-5 border-[3px] border-accent bg-accent" : v === ours ? "size-4 bg-accent" : v === mine ? "size-5 border-[3px] border-accent bg-surface" : "size-2 bg-border-strong",
            )}
          />
        </span>
      ))}
    </div>
  );
}
