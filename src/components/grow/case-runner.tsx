"use client";
import * as React from "react";
import Link from "next/link";
import { unquote } from "@/lib/text/quotes";
import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { recordCaseAction, startExperimentAction } from "@/app/actions/grow";
import type { CaseView } from "@/lib/grow/cases";
import { closenessOf } from "@/lib/grow/closeness";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CaseCard } from "./case-card";

/** Ratings in the case's own order, the way they're stored and scored. */
export const inOrder = (c: CaseView, ratings: Record<number, number>): number[] => c.responses.map((_, i) => ratings[i]!);
export const scoreOf = (c: CaseView, ratings: Record<number, number>): number =>
  closenessOf(
    c.responses.map((r) => r.rating),
    c.responses.map((r) => ratings[r.i]!),
  );

/** Today's case, then one thing to try at work, then a clear place to stop. */
export function CaseRunner({ c, locale, areaNames, levelNames, openExperiment, another }: { c: CaseView; locale: "en" | "ar"; areaNames: Record<string, string>; levelNames: Record<number, string>; openExperiment: { caseId: string; title: string } | null; another: string }) {
  const t = useTranslations("grow.quick.today");
  const [result, setResult] = React.useState<{ ratings: Record<number, number>; score: number } | null>(null);
  const [up, setUp] = React.useState<{ area: string; level: number } | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [trying, setTrying] = React.useState<"no" | "saving" | "yes" | "failed">(openExperiment?.caseId === c.id ? "yes" : "no");

  const submit = (ratings: Record<number, number>) => {
    const list = inOrder(c, ratings);
    setResult({ ratings, score: scoreOf(c, ratings) });
    recordCaseAction({ id: c.id, ratings: list, source: "daily" })
      .then((r) => (r.ok ? setUp(r.levelUp) : setFailed(true)))
      .catch(() => setFailed(true));
  };
  const take = () => {
    setTrying("saving");
    startExperimentAction(c.id)
      .then((r) => setTrying(r.ok ? "yes" : "failed"))
      .catch(() => setTrying("failed"));
  };

  return (
    <CaseCard c={c} locale={locale} result={result} onSubmit={submit}>
      <section aria-labelledby="try-h" className="hero-card mt-10 rounded-card p-6 sm:p-8">
        <h2 id="try-h" className="text-xl font-bold">
          {t("try.title")}
        </h2>
        <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed">{c.experiment[locale]}</p>
        {openExperiment && openExperiment.caseId !== c.id && trying !== "yes" ? <p className="mt-3 text-sm text-hero-secondary">{t("try.replaces", { title: unquote(openExperiment.title) })}</p> : null}
        <div className="mt-6" aria-live="polite">
          {trying === "yes" ? (
            <p className="flex items-center gap-2 text-[15px] font-semibold">
              <Check className="size-5" strokeWidth={3} aria-hidden />
              {t("try.taken")}
            </p>
          ) : (
            <Button variant="signal" size="lg" onClick={take} loading={trying === "saving"}>
              {t("try.take")}
            </Button>
          )}
          {trying === "failed" ? <p className="mt-3 text-sm">{t("try.failed")}</p> : null}
        </div>
      </section>
      {up ? (
        <p className="mt-6 rounded-card bg-accent-subtle px-5 py-4 text-[15px] font-semibold text-text" role="status">
          {t("levelUp", { area: areaNames[up.area] ?? up.area, level: levelNames[up.level] ?? String(up.level) })}
        </p>
      ) : null}
      {failed ? (
        <Alert tone="critical" className="mt-6">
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
          {/* A full load, so the next case starts clean. */}
          <a href={`/app/grow/today?case=${encodeURIComponent(another)}`}>{t("more")}</a>
        </Button>
      </div>
    </CaseCard>
  );
}
