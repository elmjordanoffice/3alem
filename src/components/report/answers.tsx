"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Collapsible } from "radix-ui";
import type { ReportContent } from "@/lib/hire/report-types";
import type { ReportPoint } from "@/lib/hire/report-profile";
import { overused } from "@/lib/hire/report-profile";
import { BALANCE_TEXT } from "@/lib/hire/balance-text";
import type { ClaimStatus } from "@/lib/claims/types";
import { useLocaleSettings, useNumbers } from "@/components/providers";
import { StretchOutcome } from "@/components/stretch/outcome";
import { cn } from "@/lib/utils";
import { CvClaimsSection, claimQuestion } from "./cv-claims";
import { OpenAnswer } from "./review";
import type { ReportAudience } from "./hire-report";

/**
 * The report's front page (D-090): three questions, each answered in a few
 * lines. Is the CV borne out? What are the strengths and weaknesses? How far
 * can they go? Everything else sits folded underneath.
 */
export function Answer({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="grid scroll-mt-24 gap-x-10 gap-y-5 border-t border-border pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] print:break-inside-auto">
      <div className="flex flex-col gap-2 print:break-after-avoid">
        <h2 id={`${id}-h`} className="text-balance text-xl leading-snug text-text">{title}</h2>
        {lead ? <p className="text-sm leading-relaxed text-secondary">{lead}</p> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

const count = (content: ReportContent, ...statuses: ClaimStatus[]) => (content.claims ?? []).filter((c) => statuses.includes(c.status)).length;

export function CvAnswer({ content, audience }: { content: ReportContent; audience: ReportAudience }) {
  const t = useTranslations("report.answers.cv");
  const tc = useTranslations("report.cv");
  const n = useNumbers();
  const person = audience === "candidate";
  const claims = content.claims ?? [];
  const cv = content.cv;
  if (!claims.length) {
    if (person || content.kind !== "HIRE") return null;
    return <Answer id="cv" title={t("title")}><p className="reading text-[15px] text-secondary">{t(cv?.source ? "noneRead" : cv?.offered ? "noneOffered" : "none")}</p></Answer>;
  }
  const source = person || !cv?.source ? null : cv.source === "employer" ? "sourceEmployer" : cv.source === "corrected" ? "sourceCorrected" : cv.offered ? "sourceReplaced" : "sourceOwn";

  const stats = [
    { key: "borneOut", n: count(content, "SHOWN", "ACCOUNT_CONSISTENT", "CONFIRMED_WITH_ISSUER") },
    { key: "partly", n: count(content, "PARTLY_SHOWN", "ACCOUNT_LITTLE_DETAIL", "NOT_SHOWN") },
    { key: "ask", n: count(content, "WORTH_CLARIFYING") },
    { key: "document", n: count(content, "NEEDS_DOCUMENT", "CANDIDATE_RECORD") },
    { key: "notCovered", n: count(content, "NOT_COVERED", "PENDING") },
  ].filter((s) => s.n > 0);
  const worth = claims.filter((c) => c.status === "WORTH_CLARIFYING").slice(0, 2);

  return (
    <Answer id="cv" title={person ? t("titlePerson") : t("title")} lead={person ? t("leadPerson") : t("lead")}>
      <div className="flex flex-col gap-6">
        <ul className="flex flex-wrap gap-x-8 gap-y-4" aria-label={tc("tallyLabel")}>
          {stats.map((s) => (
            <li key={s.key} className="flex max-w-36 flex-col gap-0.5">
              <span className="stat text-[1.75rem] leading-none text-text">{n.number(s.n)}</span>
              <span className="text-sm leading-snug text-secondary">{t(`stat.${s.key}`)}</span>
            </li>
          ))}
        </ul>
        {cv?.scanned ? <p className="reading text-sm text-secondary">{t(person ? "scannedPerson" : "scanned")}</p> : null}
        {worth.length ? (
          <ul className="flex flex-col gap-4">
            {worth.map((c) => (
              <li key={c.position} className="flex flex-col gap-1.5 border-s-2 border-warning ps-4">
                <p className="text-[15px] font-medium leading-snug text-text" dir="auto">{c.quote}</p>
                {(c.detail.differences ?? []).slice(0, 1).map((d, i) => (
                  <p key={i} className="text-sm text-secondary" dir="auto">{t("differs", { cv: d.cvSays, said: d.accountSays })}</p>
                ))}
                {person ? null : (
                  <p className="text-sm text-text">
                    <span className="font-semibold">{t("ask")} </span>
                    <bdi>{claimQuestion(tc, c)}</bdi>
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="reading text-[15px] text-text">{t("noConflict")}</p>
        )}
        <Collapsible.Root className="group" defaultOpen={audience === "print"}>
          <Collapsible.Trigger className="inline-flex min-h-11 items-center gap-1.5 rounded-control text-sm font-medium text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-focus print:hidden">
            {t("all", { count: claims.length, n: n.number(claims.length) })}
            <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
          </Collapsible.Trigger>
          <Collapsible.Content className="pt-3">
            {source ? <p className="mb-3 text-sm text-secondary">{t(source)}</p> : null}
            <CvClaimsSection claims={claims} audience={audience} />
          </Collapsible.Content>
        </Collapsible.Root>
      </div>
    </Answer>
  );
}

type Shown = Pick<ReportPoint, "key" | "name" | "shows" | "next" | "ask" | "evidenceIds"> & { band: ReportPoint["band"] | null; text: string | null; step: string | null; underTime: boolean };

/** The points to show: chosen by the evidence rules, phrased by the writer. Reports from before D-089 have only the narrative. */
function pointsOf(content: ReportContent, kind: "strengths" | "needs"): Shown[] {
  const written = kind === "strengths" ? content.narrative.strengths : content.narrative.developmentAreas;
  if (!content.profile) return written.slice(0, 2).map((c) => ({ key: c.skillKey, name: c.headline, band: null, shows: "", next: null, ask: null, evidenceIds: c.evidenceIds, text: c.explanation, step: null, underTime: false }));
  const templated = content.method.writer.startsWith("report-offline");
  return content.profile[kind].map((p) => {
    const c = written.find((x) => x.skillKey === p.key);
    return { ...p, text: !templated || !p.shows ? (c?.explanation ?? null) : null, step: c?.next ?? null };
  });
}

function Point({ p, kind, content, person }: { p: Shown; kind: "strengths" | "needs"; content: ReportContent; person: boolean }) {
  const t = useTranslations("report.answers.points");
  const e = p.evidenceIds.map((id) => content.evidence[id]).find(Boolean);
  const bar = content.kind === "HIRE" ? "role" : "peers";
  return (
    <article className="flex flex-col gap-3 print:break-inside-avoid">
      <header className="flex flex-col gap-1">
        <h4 className="text-base font-semibold leading-snug text-text" dir="auto">{p.name}</h4>
        {p.band ? (
          <p className="flex items-baseline gap-2 text-sm text-secondary">
            <span className={cn("size-2 shrink-0 translate-y-[-1px] rounded-full", kind === "strengths" ? "bg-success" : "bg-warning", p.band === "likely" && "opacity-50")} aria-hidden />
            <span>
              <span className="font-medium text-text">{t(`band.${kind}.${p.band}`)}</span>: {t(`against.${kind}.${bar}`)}
            </span>
          </p>
        ) : null}
      </header>
      {p.text ? (
        <p className="reading text-[15px] leading-relaxed text-text" dir="auto">{p.text}</p>
      ) : p.shows ? (
        <p className="reading text-[15px] leading-relaxed text-text">
          <span className="text-secondary">{t("looksLike")} </span>
          <bdi>{p.shows}</bdi>
        </p>
      ) : null}
      {p.underTime ? <p className="text-sm text-secondary">{t("underTime")}</p> : null}
      {e ? (
        <figure className="border-s-2 border-border-strong ps-4">
          <blockquote className="reading text-[15px] leading-relaxed text-secondary" dir="auto">{e.quote}</blockquote>
          <figcaption className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-tertiary">
            <span>{person ? t("quoteYou", { title: e.itemTitle }) : t("quoteThey", { title: e.itemTitle })}</span>
            <OpenAnswer scoreId={e.scoreId} />
          </figcaption>
        </figure>
      ) : null}
      {p.step || p.next ? (
        <p className="reading text-sm leading-relaxed text-text">
          <span className="font-semibold">{p.step ? t("nextStep") : t("oneUp")} </span>
          <bdi>{p.step ?? p.next}</bdi>
        </p>
      ) : null}
      {!person && kind === "needs" && p.ask ? (
        <p className="reading text-sm leading-relaxed text-text">
          <span className="font-semibold">{t("ask")} </span>
          <bdi>{p.ask}</bdi>
        </p>
      ) : null}
    </article>
  );
}

export function StrengthsAnswer({ content, audience }: { content: ReportContent; audience: ReportAudience }) {
  const t = useTranslations("report.answers.points");
  const { locale } = useLocaleSettings();
  const person = audience === "candidate";
  // Area names contain "and" themselves, so a list joined with "and" would be hard to read.
  const list = (xs: { name: string }[]) => xs.map((x, i) => <React.Fragment key={x.name}>{i ? " · " : null}<bdi>{x.name}</bdi></React.Fragment>);
  const profile = content.profile;
  const over = profile ? overused(profile) : null;
  const side = over ? BALANCE_TEXT[over.pair][over.side] : null;
  return (
    <Answer id="strengths" title={person ? t("titlePerson") : t("title")} lead={content.kind === "HIRE" ? t("lead") : t("leadPeers")}>
      <div className="flex flex-col gap-8">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 print:grid-cols-2">
          {(["strengths", "needs"] as const).map((kind) => {
            const points = pointsOf(content, kind);
            return (
              <div key={kind} className="flex min-w-0 flex-col gap-6 print:block print:space-y-6">
                <h3 className="text-sm font-medium text-secondary print:break-after-avoid">{t(kind)}</h3>
                {points.length ? points.map((p) => <Point key={p.key} p={p} kind={kind} content={content} person={person} />) : <p className="reading text-[15px] text-secondary">{t(`none.${kind}`)}</p>}
              </div>
            );
          })}
        </div>
        {over && side ? (
          <article className="flex flex-col gap-2 rounded-card bg-surface p-5 shadow-card print:break-inside-avoid">
            <p className="text-sm text-secondary">{t("overused")}</p>
            <h3 className="text-base font-semibold text-text">{side.name[locale]}</h3>
            <p className="reading text-[15px] leading-relaxed text-text">{side.body[locale]}</p>
            {over.tooFar[0] ? (
              <p className="reading text-sm leading-relaxed text-secondary">
                <span className="font-medium text-text">{t("example")} </span>
                <bdi>{over.tooFar[0]}</bdi>
              </p>
            ) : null}
            <p className="reading text-sm leading-relaxed text-text">
              <span className="font-semibold">{person ? t("attempt") : t("ask")} </span>
              {person ? side.attempt[locale] : side.ask[locale]}
            </p>
          </article>
        ) : null}
        {profile ? (
          <dl className="flex flex-col gap-2 text-sm leading-relaxed">
            {profile.meets.length ? (
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-secondary">{t(content.kind === "HIRE" ? "meets" : "meetsPeers")}</dt>
                <dd className="text-text">{list(profile.meets)}</dd>
              </div>
            ) : null}
            {profile.unsure.length ? (
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-secondary">{t("unsure")}</dt>
                <dd className="text-text">{list(profile.unsure)}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <p className="reading text-sm text-tertiary">{person ? t("cannotPerson") : t("cannot")}</p>
      </div>
    </Answer>
  );
}

export function StretchAnswer({ content, audience }: { content: ReportContent; audience: ReportAudience }) {
  const t = useTranslations("report.answers.stretch");
  const person = audience === "candidate";
  if (!content.stretch) return person || content.kind !== "HIRE" ? null : <Answer id="stretch" title={t("title")}><p className="reading text-[15px] text-secondary">{t("none")}</p></Answer>;
  return (
    <Answer id="stretch" title={person ? t("titlePerson") : t("title")} lead={person ? t("leadPerson") : t("lead")}>
      <StretchOutcome result={content.stretch.result} who={person ? "person" : "employer"} quote={content.stretch.quote} />
    </Answer>
  );
}
