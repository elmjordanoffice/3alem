"use client";
import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Sparkles } from "lucide-react";
import { finishCheckAction, recordAnswerAction } from "@/app/actions/grow";
import { levelFromCheck, type CheckStep } from "@/lib/grow/situations";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { SituationCard } from "./situation-card";
import { LevelBar } from "./level-bar";
import { cn } from "@/lib/utils";

/**
 * The two-minute level check: two situations per area. The first is
 * Proficient; a good call leads to an Advanced one, a miss to a Developing
 * one. Then the levels are revealed one by one.
 */
export function LevelCheck({ plan, locale, areaNames, levelNames }: { plan: CheckStep[]; locale: "en" | "ar"; areaNames: Record<string, string>; levelNames: Record<number, string> }) {
  const t = useTranslations("grow.quick.check");
  const [started, setStarted] = React.useState(false);
  const [startedAt, setStartedAt] = React.useState<string | null>(null);
  const [area, setArea] = React.useState(0);
  const [second, setSecond] = React.useState(false);
  const [firstRight, setFirstRight] = React.useState(false);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [answers, setAnswers] = React.useState<{ area: string; level: number; correct: boolean }[]>([]);
  const [phase, setPhase] = React.useState<"asking" | "working" | "done">("asking");
  const [levels, setLevels] = React.useState<Record<string, number> | null>(null);
  const [saveFailed, setSaveFailed] = React.useState(false);
  const pending = React.useRef<Promise<unknown>[]>([]);
  const total = plan.length * 2;
  const step = plan[area];
  const s = step ? (second ? (firstRight ? step.up : step.down) : step.first) : null;
  const n = area * 2 + (second ? 2 : 1);

  const pick = React.useCallback(
    (choice: number) => {
      if (!s || picked !== null) return;
      setPicked(choice);
      const correct = choice === s.correct;
      setAnswers((a) => [...a, { area: s.area, level: s.level, correct }]);
      pending.current.push(recordAnswerAction({ id: s.id, choice, source: "check" }));
    },
    [s, picked],
  );

  const finish = async (all: typeof answers) => {
    setPhase("working");
    const local = Object.fromEntries(plan.map((p) => [p.area, levelFromCheck(all.filter((a) => a.area === p.area))]));
    // A short beat before the reveal, and time for the answers to land.
    const [res] = await Promise.all([Promise.all(pending.current).then(() => finishCheckAction(startedAt!)).catch(() => null), new Promise((r) => setTimeout(r, 1100))]);
    setLevels(res && res.ok ? { ...local, ...res.levels } : local);
    setSaveFailed(!res || !res.ok);
    setPhase("done");
  };

  const next = () => {
    if (!s) return;
    const correct = picked === s.correct;
    setPicked(null);
    if (!second) {
      setFirstRight(correct);
      setSecond(true);
    } else if (area + 1 < plan.length) {
      setArea(area + 1);
      setSecond(false);
    } else {
      void finish(answers);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!started) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <p className="eyebrow text-tertiary">{t("eyebrow")}</p>
        <h1 className="mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-text sm:text-[2.5rem]">{t("title")}</h1>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-secondary">{t("body", { n: total })}</p>
        <ul className="mt-6 flex flex-col gap-3">
          {(["real", "noTrick", "private"] as const).map((k) => (
            <li key={k} className="flex gap-3 text-[15px] text-text">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
              {t(`point.${k}`)}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-secondary">{t("areas", { areas: new Intl.ListFormat(locale === "ar" ? "ar" : "en", { type: "conjunction" }).format(plan.map((p) => areaNames[p.area] ?? p.area)) })}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" variant="signal" onClick={() => (setStarted(true), setStartedAt(new Date().toISOString()))}>
            {t("start")}
            <ArrowRight className="rtl:rotate-180" aria-hidden />
          </Button>
          <Button asChild variant="ghost">
            <Link href="/app/grow/today">{t("skip")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "working") {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-2xl flex-col items-center justify-center text-center" role="status">
        <Sparkles className="size-8 text-saffron motion-safe:animate-pulse" aria-hidden />
        <p className="mt-4 text-lg font-semibold text-text">{t("working")}</p>
      </div>
    );
  }

  if (phase === "done" && levels) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <p className="eyebrow text-tertiary">{t("doneEyebrow")}</p>
        <h1 className="mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-text sm:text-[2.5rem]">{t("doneTitle")}</h1>
        <ul className="mt-8 flex flex-col gap-3">
          {plan.map((p, i) => {
            const lv = levels[p.area] ?? 1;
            return (
              <li key={p.area} className="rounded-[20px] bg-surface p-5 shadow-card motion-safe:animate-rise" style={{ animationDelay: `${i * 220}ms` }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[15px] font-semibold text-text">{areaNames[p.area] ?? p.area}</p>
                  <p className="text-lg font-bold text-text">{levelNames[lv]}</p>
                </div>
                <LevelBar level={lv} className="mt-3" />
                <p className="mt-3 text-sm text-secondary">{t(`meaning.${lv}` as "meaning.1")}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-secondary">{t("doneNote")}</p>
        {saveFailed ? (
          <Alert tone="critical" className="mt-4">
            {t("saveFailed")}
          </Alert>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" variant="signal">
            <Link href="/app/grow/today">
              {t("toToday")}
              <ArrowRight className="rtl:rotate-180" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/app/grow">{t("toHome")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!s) return null;
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-secondary">
          {areaNames[s.area] ?? s.area} · <span className="tabular">{t("progress", { n, total })}</span>
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={cn("h-1.5 w-5 rounded-full", i < n - (picked === null ? 1 : 0) ? "bg-accent" : i === n - 1 ? "bg-accent/40" : "bg-surface-sunken")} />
          ))}
        </div>
      </div>
      <SituationCard key={s.id} s={s} locale={locale} picked={picked} onPick={pick} onNext={next} nextLabel={n === total ? t("seeLevels") : t("next")} />
    </div>
  );
}
