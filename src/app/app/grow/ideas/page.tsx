import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BookOpenText, ChevronDown } from "lucide-react";
import { requireViewer } from "@/lib/auth/session";
import { experiments, growAnswers } from "@/lib/grow/quick";
import { areaOfCase, caseOf, type DeepCase } from "@/lib/learn/cases";
import { PageContainer, PageHeader } from "@/components/app/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Source } from "@/components/grow/case-card";
import { areaNamesFor, growLocale } from "../names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.ideas");
  return { title: t("title") };
}

/**
 * Every idea met so far, with what happened when it was tried. Each stays
 * closed until opened: recalling it first is what makes it stick.
 */
export default async function IdeasPage() {
  const viewer = await requireViewer();
  const t = await getTranslations("grow.ideas");
  const tc = await getTranslations("grow.quick.case");
  const locale = await growLocale();
  const [answers, tries, areaNames] = await Promise.all([growAnswers(viewer.user.id), experiments(viewer.user.id), areaNamesFor()]);
  const met = [...new Set(answers.map((a) => a.itemId).reverse())].map(caseOf).filter((c): c is DeepCase => Boolean(c));
  return (
    <PageContainer className="max-w-3xl pb-16">
      <PageHeader title={t("title")} description={t("description")} />
      {met.length ? (
        <ul className="flex flex-col gap-3">
          {met.map((c) => {
            const notes = tries.filter((x) => x.caseId === c.id && x.status === "DONE" && x.note);
            return (
              <li key={c.id}>
                <details className="group rounded-card bg-surface shadow-card">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-card p-5 focus-visible:outline-2 focus-visible:outline-focus sm:p-6 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">
                      <span className="block text-sm text-secondary">{areaNames[areaOfCase(c)]}</span>
                      <span className="mt-0.5 block text-lg font-bold text-text">{c.title[locale]}</span>
                      <span className="mt-2 block text-[15px] leading-relaxed text-secondary group-open:hidden">{t("recall")}</span>
                    </span>
                    <ChevronDown className="mt-1 size-5 shrink-0 text-secondary transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="px-5 pb-6 sm:px-6">
                    <p className="text-sm font-medium text-secondary">{tc("common")}</p>
                    <p className="mt-1 max-w-[65ch] text-[16px] leading-relaxed text-secondary">{c.belief.common[locale]}</p>
                    <p className="mt-4 text-sm font-medium text-secondary">{tc("better")}</p>
                    <p className="mt-1 max-w-[65ch] text-[16px] leading-relaxed text-text">{c.belief.better[locale]}</p>
                    <p className="mt-5 text-sm font-medium text-secondary">{tc("steps")}</p>
                    <ol className="mt-1 flex max-w-[65ch] flex-col gap-1.5 text-[16px] leading-relaxed text-text">
                      {c.steps.map((s, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="tabular w-4 shrink-0 text-secondary" aria-hidden>
                            {i + 1}
                          </span>
                          {s[locale]}
                        </li>
                      ))}
                    </ol>
                    {notes.map((n) => (
                      <div key={n.id} className="mt-5 rounded-card bg-accent-subtle p-5">
                        <p className="text-sm font-medium text-secondary">{t("tried")}</p>
                        <p className="mt-1 whitespace-pre-line text-[16px] leading-relaxed text-text" dir="auto">
                          {n.note}
                        </p>
                      </div>
                    ))}
                    <Source c={c} locale={locale} className="mt-6" />
                    <Button asChild variant="ghost" size="sm" className="-ms-3 mt-4">
                      <Link href={`/app/grow/today?case=${encodeURIComponent(c.id)}`}>{t("again")}</Link>
                    </Button>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState
          icon={BookOpenText}
          title={t("emptyTitle")}
          description={t("emptyBody")}
          action={
            <Button asChild>
              <Link href="/app/grow/today">{t("emptyCta")}</Link>
            </Button>
          }
        />
      )}
    </PageContainer>
  );
}
