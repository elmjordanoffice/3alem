"use client";
import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, PartyPopper, Plus } from "lucide-react";
import { recordAnswerAction } from "@/app/actions/grow";
import type { DailyKind, Situation } from "@/lib/grow/situations";
import { Button } from "@/components/ui/button";
import { SituationCard } from "./situation-card";
import { cn } from "@/lib/utils";

/**
 * Today's situations, one at a time, then a short close: what you did, a
 * level-up if one happened, and a clear place to stop.
 */
export function DailyRunner({ items, locale, areaNames, levelNames, bonus }: { items: { s: Situation; kind: DailyKind }[]; locale: "en" | "ar"; areaNames: Record<string, string>; levelNames: Record<number, string>; bonus: boolean }) {
  const t = useTranslations("grow.quick.today");
  const [index, setIndex] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [right, setRight] = React.useState<boolean[]>([]);
  const [ups, setUps] = React.useState<{ area: string; level: number }[]>([]);
  const [done, setDone] = React.useState(items.length === 0);
  const current = items[index];

  const pick = React.useCallback(
    (choice: number) => {
      if (!current || picked !== null) return;
      setPicked(choice);
      setRight((r) => [...r, choice === current.s.correct]);
      void recordAnswerAction({ id: current.s.id, choice, source: "daily" }).then((res) => {
        if (res.ok && res.levelUp) setUps((u) => [...u.filter((x) => x.area !== res.levelUp!.area), res.levelUp!]);
      });
    },
    [current, picked],
  );

  const next = () => {
    setPicked(null);
    if (index + 1 < items.length) setIndex(index + 1);
    else setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) {
    const best = right.filter(Boolean).length;
    return (
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-[24px] bg-surface p-6 text-center shadow-card sm:p-10">
          <PartyPopper className="mx-auto size-9 text-saffron motion-safe:animate-rise" aria-hidden />
          <h1 className="mt-4 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-text sm:text-[2.25rem]">{bonus ? t("doneMoreTitle") : t("doneTitle")}</h1>
          {right.length ? (
            <>
              <div className="mt-5 flex justify-center gap-2" aria-hidden>
                {right.map((r, i) => (
                  <span key={i} className={cn("size-3 rounded-full motion-safe:animate-rise", r ? "bg-success" : "bg-surface-sunken")} style={{ animationDelay: `${200 + i * 160}ms` }} />
                ))}
              </div>
              <p className="mt-3 text-[15px] text-secondary">{t("best", { n: best, total: right.length })}</p>
            </>
          ) : null}
          {ups.map((u) => (
            <p key={u.area} className="mx-auto mt-5 max-w-md rounded-[16px] bg-accent-subtle px-4 py-3 text-[15px] font-semibold text-text motion-safe:animate-rise" style={{ animationDelay: "600ms" }}>
              {t("levelUp", { area: areaNames[u.area] ?? u.area, level: levelNames[u.level] ?? String(u.level) })}
            </p>
          ))}
          <p className="mt-5 text-[15px] text-secondary">{t("tomorrow")}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/app/grow">
                {t("toHome")}
                <ArrowRight className="rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/app/grow/today?more=1">
                <Plus aria-hidden />
                {t("more")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;
  const tag = current.kind === "review" ? t("kind.review") : current.kind === "stretch" ? t("kind.stretch") : null;
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-secondary">
          {bonus ? t("moreEyebrow") : t("eyebrow")} · <span className="tabular">{t("progress", { n: index + 1, total: items.length })}</span>
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className={cn("h-1.5 w-8 rounded-full", i < index || (i === index && picked !== null) ? "bg-accent" : i === index ? "bg-accent/40" : "bg-surface-sunken")} />
          ))}
        </div>
      </div>
      <SituationCard key={current.s.id} s={current.s} locale={locale} tag={tag} picked={picked} onPick={pick} onNext={next} nextLabel={index + 1 === items.length ? t("finish") : t("next")} />
    </div>
  );
}
