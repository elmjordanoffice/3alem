"use client";
import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { finishCheckAction, recordCaseAction } from "@/app/actions/grow";
import type { CaseView } from "@/lib/grow/cases";
import { levelFromCloseness } from "@/lib/grow/closeness";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { CaseCard } from "./case-card";
import { inOrder, scoreOf } from "./case-runner";
import { LevelBar } from "./level-bar";

/** The starting check: one case per area, then a first estimate of each level. */
export function LevelCheck({ cases, locale, areaNames, levelNames }: { cases: CaseView[]; locale: "en" | "ar"; areaNames: Record<string, string>; levelNames: Record<number, string> }) {
  const t = useTranslations("grow.quick.check");
  const [startedAt, setStartedAt] = React.useState<string | null>(null);
  const [n, setN] = React.useState(0);
  const [result, setResult] = React.useState<{ ratings: Record<number, number>; score: number } | null>(null);
  const [scores, setScores] = React.useState<Record<string, number>>({});
  const [phase, setPhase] = React.useState<"asking" | "working" | "done">("asking");
  const [levels, setLevels] = React.useState<Record<string, number>>({});
  const [saveFailed, setSaveFailed] = React.useState(false);
  const pending = React.useRef<Promise<{ ok: boolean }>[]>([]);
  const c = cases[n];
  const last = n + 1 === cases.length;

  const submit = (ratings: Record<number, number>) => {
    if (!c) return;
    const list = inOrder(c, ratings);
    const score = scoreOf(c, ratings);
    setResult({ ratings, score });
    setScores((s) => ({ ...s, [c.area]: score }));
    pending.current.push(recordCaseAction({ id: c.id, ratings: list, source: "check" }).catch(() => ({ ok: false })));
  };
  const next = async () => {
    window.scrollTo({ top: 0 });
    if (!last) {
      setResult(null);
      setN(n + 1);
      return;
    }
    setPhase("working");
    const local = Object.fromEntries(Object.entries(scores).map(([area, s]) => [area, levelFromCloseness(s)]));
    const saved = await Promise.all(pending.current);
    const res = await finishCheckAction(startedAt!).catch(() => null);
    setLevels(res?.ok ? { ...local, ...res.levels } : local);
    setSaveFailed(!res?.ok || saved.some((s) => !s.ok));
    setPhase("done");
  };

  if (!startedAt) {
    return (
      <div>
        <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-text sm:text-[2.5rem]">{t("title")}</h1>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-secondary">{t("body", { n: cases.length })}</p>
        <ul className="mt-6 flex flex-col gap-3">
          {(["real", "noTrick", "private"] as const).map((k) => (
            <li key={k} className="flex gap-3 text-[15px] text-text">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
              {t(`point.${k}`)}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-secondary">{t("areas", { areas: new Intl.ListFormat(locale, { type: "conjunction" }).format(cases.map((x) => areaNames[x.area] ?? x.area)) })}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" variant="signal" onClick={() => setStartedAt(new Date().toISOString())}>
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
      <p className="flex min-h-[50vh] items-center justify-center text-lg font-semibold text-text" role="status">
        {t("working")}
      </p>
    );
  }

  if (phase === "done") {
    return (
      <div>
        <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-text sm:text-[2.5rem]">{t("doneTitle")}</h1>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-secondary">{t("doneNote")}</p>
        <ul className="mt-8 flex flex-col gap-3">
          {cases.map((x, i) => {
            const lv = levels[x.area] ?? 1;
            return (
              <li key={x.area} className="rounded-card bg-surface p-5 shadow-card motion-safe:animate-rise" style={{ animationDelay: `${i * 160}ms` }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[15px] font-semibold text-text">{areaNames[x.area] ?? x.area}</p>
                  <p className="text-lg font-bold text-text">{levelNames[lv]}</p>
                </div>
                <LevelBar level={lv} className="mt-3" />
                <p className="mt-3 text-sm text-secondary">{t(`meaning.${lv}` as "meaning.1")}</p>
              </li>
            );
          })}
        </ul>
        {saveFailed ? (
          <Alert tone="critical" className="mt-4">
            {t("saveFailed")}
          </Alert>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/app/grow">
              {t("toHome")}
              <ArrowRight className="rtl:rotate-180" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/app/grow/today">{t("toToday")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!c) return null;
  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4 text-sm font-medium text-secondary">
        <p>
          {areaNames[c.area] ?? c.area} · <span className="tabular">{t("progress", { n: n + 1, total: cases.length })}</span>
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {cases.map((x, i) => (
            <span key={x.id} className={i < n || (i === n && result) ? "h-1.5 w-8 rounded-full bg-accent" : i === n ? "h-1.5 w-8 rounded-full bg-accent/40" : "h-1.5 w-8 rounded-full bg-surface-sunken"} />
          ))}
        </div>
      </div>
      <CaseCard key={c.id} c={c} locale={locale} result={result} onSubmit={submit} short>
        <div className="mt-10">
          <Button size="lg" onClick={() => void next()}>
            {last ? t("seeLevels") : t("next")}
            <ArrowRight className="rtl:rotate-180" aria-hidden />
          </Button>
        </div>
      </CaseCard>
    </div>
  );
}
