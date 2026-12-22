"use client";
import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Collapsible } from "radix-ui";
import type { ReportContent, ReportDomain, ReportSkill } from "@/lib/hire/report-types";
import { DOMAINS, WORK_STYLES } from "@/lib/framework/data";
import { firstDays as planFirstDays, type FirstDays } from "@/lib/hire/first-days";
import { cn, initials } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { LevelMeter, SkillChip } from "./level";
import { EvidenceCard } from "./evidence-card";
import { AdjustControl, OpenAnswer, ReviewBanner, ReviewProvider, useReview, type ReviewInfo } from "./review";
import { SkillRadar } from "./charts";
import { useLocaleSettings, useNumbers } from "@/components/providers";
import { SENIORITY_LEVEL } from "@/lib/engine/config";
import { levelBand } from "@/lib/levels";
import { RangeScale } from "./range-scale";
import { BALANCE_TEXT } from "@/lib/hire/balance-text";
import { CvAnswer, StrengthsAnswer, StretchAnswer } from "./answers";

export type ReportAudience = "team" | "candidate" | "print";

/** Framework work-style keys → the style keys items record. */
const STYLE_KEY: Record<string, string> = { "risk-appetite": "workstyle.risk", pace: "workstyle.pace", focus: "workstyle.focus", "working-mode": "workstyle.mode" };

/** One folded part of the detail under the answers. In print everything is open. */
function Fold({ id, title, note, print, open = false, children }: { id: string; title: string; note?: string; print: boolean; open?: boolean; children: React.ReactNode }) {
  const [isOpen, setOpen] = React.useState(open || print);
  // A link to a part (#interview) opens it.
  React.useEffect(() => {
    const check = () => window.location.hash === `#${id}` && setOpen(true);
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [id]);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-border first:border-t-0">
      <Collapsible.Root open={isOpen} onOpenChange={setOpen} className="group">
        <h3 id={`${id}-h`} className="text-base print:break-after-avoid">
          <Collapsible.Trigger className="flex min-h-14 w-full items-center justify-between gap-4 rounded-control py-3 text-start focus-visible:outline-2 focus-visible:outline-focus">
            <span className="font-medium text-text">{title}</span>
            <ChevronDown className="size-4 shrink-0 text-tertiary transition-transform group-data-[state=open]:rotate-180 print:hidden" aria-hidden />
          </Collapsible.Trigger>
        </h3>
        <Collapsible.Content className="pb-8">
          {note ? <p className="reading mb-4 text-sm text-secondary">{note}</p> : null}
          {children}
        </Collapsible.Content>
      </Collapsible.Root>
    </section>
  );
}

function evidenceContext(t: ReturnType<typeof useTranslations>, e: ReportContent["evidence"][string], n: ReturnType<typeof useNumbers>) {
  return t("evidenceContext", { chapter: n.number(e.chapter), title: e.itemTitle, stage: t(`stage.${e.stage}`) });
}

function EvidenceList({ ids, content, skillNames, max = 3 }: { ids: string[]; content: ReportContent; skillNames: Record<string, string>; max?: number }) {
  const t = useTranslations("report");
  const n = useNumbers();
  const list = ids.map((id) => content.evidence[id]).filter((e): e is NonNullable<typeof e> => Boolean(e)).slice(0, max);
  if (!list.length) return <p className="text-sm text-tertiary">{t("noEvidence")}</p>;
  return (
    <div className="flex flex-col gap-2">
      {list.map((e) => (
        <EvidenceCard key={e.id} quote={e.quote} context={evidenceContext(t, e, n)} skill={skillNames[e.skillKey]} confidence={e.confidence} rationale={e.rationale.startsWith("Offline scoring") ? undefined : e.rationale} action={<OpenAnswer scoreId={e.scoreId} />} />
      ))}
    </div>
  );
}

function SkillRow({ s, content, skillNames, print }: { s: ReportSkill; content: ReportContent; skillNames: Record<string, string>; print: boolean }) {
  const t = useTranslations("report");
  const n = useNumbers();
  return (
    <Collapsible.Root className="group border-t border-border first:border-t-0" defaultOpen={print}>
      <div className="flex items-start gap-3 py-3 print:break-inside-avoid print:break-after-avoid">
        <LevelMeter label={s.name} estimate={s.estimate} confidence={s.confidence} range={s.range} className="flex-1" />
        <Collapsible.Trigger
          disabled={s.evidenceIds.length === 0}
          className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-control px-2 py-1 text-xs font-medium text-accent-text hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-focus disabled:text-tertiary disabled:hover:bg-transparent print:hidden"
        >
          {s.evidenceIds.length ? t("evidenceCount", { count: s.evidenceIds.length, n: n.number(s.evidenceIds.length) }) : t("inferred")}
          {s.evidenceIds.length ? <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" aria-hidden /> : null}
        </Collapsible.Trigger>
      </div>
      <Collapsible.Content className="pb-4">
        {/* On paper, one quote per skill: the online report has them all. */}
        <EvidenceList ids={s.evidenceIds} content={content} skillNames={skillNames} max={print ? 1 : 3} />
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

function DomainCard({ d, content, skillNames, print }: { d: ReportDomain; content: ReportContent; skillNames: Record<string, string>; print: boolean }) {
  const t = useTranslations("report");
  const editable = Boolean(useReview()?.editable) && !print;
  return (
    <Collapsible.Root className="group relative" defaultOpen={print && d.importance === "MUST_HAVE"}>
      <Collapsible.Trigger className={cn("flex w-full items-center gap-4 px-4 py-3.5 text-start print:break-inside-avoid print:break-after-avoid transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus sm:px-5", editable && "pe-12 sm:pe-14")}>
        <LevelMeter label={d.name} estimate={d.estimate} confidence={d.confidence} range={d.range} className="flex-1" />
        {d.importance === "MUST_HAVE" ? <Badge tone="accent" className="hidden sm:inline-flex">{t("mustHave")}</Badge> : null}
        <ChevronDown className="size-4 shrink-0 text-tertiary transition-transform group-data-[state=open]:rotate-180 print:hidden" aria-hidden />
      </Collapsible.Trigger>
      <AdjustControl skillKey={d.key} skillName={d.name} range={d.range} />
      <Collapsible.Content className="border-t border-border bg-surface-subtle/50 px-4 sm:px-5">
        {d.subSkills.length ? d.subSkills.map((s) => <SkillRow key={s.key} s={s} content={content} skillNames={skillNames} print={print} />) : <p className="py-3 text-sm text-tertiary">{t("domainBaselineOnly")}</p>}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

/** The report's opening: role fit, its confidence, and every must-have skill against the level the role needs. */
function Verdict({ content }: { content: ReportContent }) {
  const t = useTranslations("report");
  const tl = useTranslations("levels");
  const n = useNumbers();
  const expected = SENIORITY_LEVEL[content.role.seniority] ?? 3;
  const must = content.domains.filter((d) => d.importance === "MUST_HAVE");
  const shown = (must.length ? must : [...content.domains].sort((a, b) => b.confidence - a.confidence).slice(0, 3)).slice(0, 4);
  const conf = content.fit.confidence >= 0.75 ? "high" : content.fit.confidence >= 0.5 ? "moderate" : "low";
  return (
    <div className="hero-card rounded-card print:bg-hero-via print:shadow-none">
      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:p-10">
        <div className="flex flex-col">
          <p className="eyebrow text-hero-secondary">{t("roleFit")}</p>
          <p className="display-x mt-3 text-[2.75rem] sm:text-[3.5rem]">
            {t(`fit.${content.fit.level}`)}
            <span className="ms-1 inline-block size-[0.22em] translate-y-[-0.1em] rounded-full bg-saffron align-baseline" aria-hidden />
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <span className="flex gap-0.5" aria-hidden>
              {[0, 1, 2].map((i) => <span key={i} className={cn("h-1.5 w-4 rounded-full", i < (conf === "high" ? 3 : conf === "moderate" ? 2 : 1) ? "bg-saffron" : "bg-ink-foreground/15")} />)}
            </span>
            {t(`confidence.${conf}`)}
          </p>
          <p className="mt-8 text-[17px] leading-relaxed" dir="auto">{content.narrative.portrait}</p>
          <p className="mt-auto pt-8 text-sm text-hero-secondary">{t("fitNote")}</p>
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline justify-between gap-3">
            <p className="eyebrow text-hero-secondary">{must.length ? t("mustHaves") : t("bestEvidenced")}</p>
            <p className="flex items-center gap-1.5 text-xs text-hero-secondary">
              <span className="inline-block h-3 w-0.5 rounded-full bg-ink-foreground/70" aria-hidden />
              {t("expectedLevel", { level: tl(String(levelBand(expected))) })}
            </p>
          </div>
          <ul className="mt-5 flex flex-col gap-6">
            {shown.map((d) => (
              <li key={d.key}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-balance text-[15px] font-medium leading-snug">{d.name}</span>
                  <span className="shrink-0 text-sm text-hero-secondary">
                    {tl(String(levelBand(d.estimate)))} <bdi dir="ltr" className="tabular">{n.range(d.range[0], d.range[1])}</bdi>
                  </span>
                </div>
                <RangeScale low={d.range[0]} high={d.range[1]} estimate={d.estimate} expected={expected} tone="ink" className="mt-2.5" />
                <span className="sr-only">{t("rangeSr", { low: n.level(d.range[0]), high: n.level(d.range[1]), expected: n.level(expected) })}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function HireReport({ content, audience, actions, review, firstDays = false }: { content: ReportContent; audience: ReportAudience; actions?: React.ReactNode; review?: ReviewInfo; firstDays?: boolean }) {
  const t = useTranslations("report");
  const n = useNumbers();
  const { locale } = useLocaleSettings();
  const print = audience === "print";
  const forCandidate = audience === "candidate";
  const skillNames = React.useMemo(() => Object.fromEntries(content.domains.flatMap((d) => [[d.key, d.name], ...d.subSkills.map((s) => [s.key, s.name])])), [content]);
  const radar = content.domains.map((d) => ({ key: d.key, label: t(`domainShort.${d.key}`), values: { c: d.estimate } }));
  // The first 90 days: for the hiring team, once someone is moving forward.
  const plan = firstDays && !forCandidate ? planFirstDays(content) : null;

  const profileOpen = Boolean(review?.editable && review.state?.requested && !review.state.reviewedAt);
  const balance = content.profile?.balance.filter((b) => b.reading !== "no_pattern") ?? [];

  return (
    <ReviewProvider value={forCandidate ? null : (review ?? null)}>
      <div className="flex min-w-0 flex-col gap-10">
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
              <span className="relative inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground" aria-hidden>
                {initials(content.candidate.name)}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h1 className="text-[2rem] leading-[1.1] text-text sm:text-[2.5rem]">{content.candidate.name}</h1>
                <p className="text-sm text-secondary">
                  {/* A team member's report has no role: it is about their development (D-078). */}
                  {content.kind === "TEAM_MEMBER" ? t("developmentReport") : forCandidate ? (content.role.title ? t("yourReportFor", { role: content.role.title }) : t("yourReportPlain")) : t("candidateReportFor", { role: content.role.title })} ·{" "}
                  {t("generated", { date: new Date(content.generatedAt).toLocaleDateString(locale === "ar" ? "ar" : "en-GB", { year: "numeric", month: "long", day: "numeric" }) })}
                </p>
              </div>
            </div>
            {actions ? <div className="flex flex-wrap gap-2 print:hidden">{actions}</div> : null}
          </div>
          {!forCandidate ? <ReviewBanner candidateName={content.candidate.name} /> : null}
        </header>

        <section id="summary" aria-labelledby="summary-h" className="flex scroll-mt-24 flex-col gap-4">
          <h2 id="summary-h" className="sr-only">{t("toc.summary")}</h2>
          {!forCandidate && content.kind === "HIRE" ? (
            <Verdict content={content} />
          ) : (
            <p className="reading text-xl leading-relaxed text-text" dir="auto">{content.narrative.portrait}</p>
          )}
          {content.earlyVersion ? <p className="reading text-sm text-secondary">{t(forCandidate ? "earlyBodyPerson" : "earlyBody")}</p> : null}
        </section>

        <CvAnswer content={content} audience={audience} />
        <StrengthsAnswer content={content} audience={audience} />
        <StretchAnswer content={content} audience={audience} />

        <section aria-labelledby="details-h" className="grid gap-x-10 gap-y-3 border-t border-border pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] print:block print:break-before-page">
          <div className="flex flex-col gap-2">
            <h2 id="details-h" className="text-xl leading-snug text-text">{forCandidate ? t("details.titlePerson") : t("details.title")}</h2>
            <p className="text-sm leading-relaxed text-secondary print:hidden">{t("details.note")}</p>
          </div>
          <div className="min-w-0 lg:-mt-3">
            {!forCandidate ? (
              <Fold id="interview" title={t("toc.interview")} note={t("interviewNote")} print={print}>
                <ol className="flex flex-col gap-3">
                  {content.narrative.interviewQuestions.map((q, i) => (
                    <li key={i} className="flex gap-3 rounded-card bg-surface shadow-card p-4">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-sunken text-xs font-semibold text-secondary tabular">{n.number(i + 1)}</span>
                      <div className="flex flex-col gap-1.5">
                        <p className="font-medium text-text" dir="auto">{q.question}</p>
                        <p className="text-sm text-secondary"><span className="text-tertiary">{t("followUp")} </span><bdi>{q.followUp}</bdi></p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <SkillChip name={skillNames[q.skillKey] ?? q.skillKey} />
                          <span className="text-xs text-tertiary" dir="auto">{q.why}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                {review?.editable ? (
                  <Link href={`/app/reports/${review.sessionId}/interview`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline print:hidden">
                    {t("openKit")}
                    <ArrowRight className="size-4 flip-rtl" aria-hidden />
                  </Link>
                ) : null}
              </Fold>
            ) : null}

            <Fold id="profile" title={t("toc.profile")} note={print ? t("profileNotePrint") : t("profileNote")} print={print} open={profileOpen}>
              <div className={cn("grid gap-6", !print && "xl:grid-cols-[minmax(0,1fr)_17rem]")}>
                <div className="divide-y divide-border self-start overflow-hidden rounded-card bg-surface shadow-card">
                  {[...content.domains].sort((a, b) => (b.importance === "MUST_HAVE" ? 1 : 0) - (a.importance === "MUST_HAVE" ? 1 : 0)).map((d) => (
                    <DomainCard key={d.key} d={d} content={content} skillNames={skillNames} print={print} />
                  ))}
                </div>
                <figure className="self-start rounded-card bg-surface shadow-card p-4 print:hidden">
                  <SkillRadar data={radar} series={[{ key: "c", label: content.candidate.name }]} label={t("toc.profile")} />
                  <figcaption className="mt-2 text-xs leading-relaxed text-tertiary">{t("radarCaption")}</figcaption>
                </figure>
              </div>
            </Fold>

            <Fold id="decisions" title={forCandidate ? t("toc.decisionsPerson") : t("toc.decisions")} print={print}>
              <div className="flex flex-col gap-3">
                <p className="text-base font-semibold text-text" dir="auto">{content.narrative.decisionPattern.headline}</p>
                <p className="reading text-[15px] text-secondary" dir="auto">{content.narrative.decisionPattern.explanation}</p>
                {content.narrative.decisionPattern.evidenceIds.length ? <EvidenceList ids={content.narrative.decisionPattern.evidenceIds} content={content} skillNames={skillNames} max={2} /> : null}
                {balance.map((b) => (
                  <p key={b.pair} className="reading text-[15px] text-text">
                    <span className="font-semibold">{BALANCE_TEXT[b.pair].name[locale]}: </span>
                    {b.reading === "adjusts" ? BALANCE_TEXT[b.pair].adjusts[locale] : BALANCE_TEXT[b.pair][b.reading === "too_much_a" ? "a" : "b"].body[locale]}
                  </p>
                ))}
                {/* Reports from before D-089 carry work-style preferences. */}
                {content.workStyle.length ? <WorkStyle content={content} /> : null}
              </div>
            </Fold>

            {plan ? <FirstDaysSection plan={plan} name={content.candidate.name} print={print} /> : null}

            {!forCandidate ? (
              <Fold id="integrity" title={t("toc.integrity")} note={t("integrityNote")} print={print}>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-3 print:break-inside-avoid">
                  {[
                    [t("integrity.time"), t("integrity.timeValue", { used: n.number(content.integrity.minutesUsed), budget: n.number(content.integrity.budgetMinutes) })],
                    [t("integrity.items"), n.number(content.integrity.itemsCompleted)],
                    [t("integrity.paste"), n.number(content.integrity.pasteEvents)],
                    [t("integrity.tabs"), n.number(content.integrity.tabHidden)],
                    [t("integrity.style"), n.number(content.integrity.styleShifts)],
                    [t("integrity.consistency"), content.integrity.inconsistentSkills.length ? content.integrity.inconsistentSkills.join(", ") : t("integrity.consistent")],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1 bg-surface p-4">
                      <dt className="text-xs text-secondary">{k}</dt>
                      <dd className="text-sm font-medium text-text tabular">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Fold>
            ) : null}

            <Fold id="method" title={t("toc.method")} print={print}>
              <div className="reading flex flex-col gap-3 text-sm leading-relaxed text-secondary">
                <p>{t(forCandidate ? "method.p1Person" : "method.p1")}</p>
                <p>{t(forCandidate ? "method.p2Person" : "method.p2")}</p>
                <p>{content.method.scoring === "anthropic" ? t("method.ai", { n: n.number(content.method.doubleScoredItems) }) : t("method.offline")}</p>
                <p>{t("method.p3")}</p>
                <p className="text-xs text-tertiary">{t("method.versions", { versions: [content.method.engineVersion, ...content.method.scorerVersions, content.method.writer].join(" · ") })}</p>
              </div>
            </Fold>
          </div>
        </section>
      </div>
    </ReviewProvider>
  );
}

function WorkStyle({ content }: { content: ReportContent }) {
  const t = useTranslations("report");
  const { locale } = useLocaleSettings();
  return (
    <>
      <p className="mt-3 text-sm text-secondary">{t("styleNote")}</p>
      <ul className="grid gap-5 sm:grid-cols-2">
        {WORK_STYLES.map((ws) => {
          const v = content.workStyle.find((w) => w.key === STYLE_KEY[ws.key]);
          if (!v) return null;
          return (
            <li key={ws.key} className="flex flex-col gap-2 rounded-card bg-surface shadow-card p-4">
              <span className="text-sm font-medium text-text">{ws.name[locale]}</span>
              <div className="relative h-1.5 rounded-full bg-surface-sunken" role="img" aria-label={`${ws.name[locale]}: ${ws.poles.a[locale]} – ${ws.poles.b[locale]}`}>
                <span className="absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-surface bg-accent shadow-sm ltr:-translate-x-1/2 rtl:translate-x-1/2" style={{ insetInlineStart: `${((v.position + 1) / 2) * 100}%` }} />
              </div>
              <div className="flex justify-between text-xs text-secondary">
                <span>{ws.poles.a[locale]}</span>
                <span>{ws.poles.b[locale]}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** If you hire them: where to lean on them early and how to support the gaps, phase by phase. */
function FirstDaysSection({ plan, name, print }: { plan: FirstDays; name: string; print: boolean }) {
  const t = useTranslations("report.firstDays");
  const { locale } = useLocaleSettings();
  const dn = (key: string, fallback: string) => {
    const v = DOMAINS.find((d) => d.key === key)?.name[locale] ?? fallback;
    return locale === "en" ? v.charAt(0).toLowerCase() + v.slice(1) : v;
  };
  const list = (xs: string[]) => new Intl.ListFormat(locale, { type: "conjunction" }).format(xs);
  return (
    <Fold id="first-days" title={t("title")} note={t("note", { name })} print={print}>
      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-2 rounded-card bg-surface p-5 shadow-card">
          <h3 className="eyebrow text-tertiary">{t("useEarlyTitle")}</h3>
          <p className="text-[15px] leading-relaxed text-text">{plan.useEarly.length ? t("useEarly", { skills: list(plan.useEarly.map((u) => dn(u.key, u.name))) }) : "—"}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-card bg-surface p-5 shadow-card">
          <h3 className="eyebrow text-tertiary">{t("supportTitle")}</h3>
          {plan.support.length ? (
            plan.support.map((g) => {
              const skill = dn(g.key, g.name);
              return (
                <ol key={g.key} className="flex flex-col gap-2 border-s-2 border-saffron ps-4 text-[15px] leading-relaxed text-text">
                  <li>{t("d30", { skill })}</li>
                  <li>{t("d60", { skill })}</li>
                  {g.habit ? <li>{t("d90", { skill, look: t(`look.${g.habit}`) })}</li> : null}
                </ol>
              );
            })
          ) : (
            <p className="text-[15px] leading-relaxed text-text">{t("none")}</p>
          )}
        </div>
      </div>
    </Fold>
  );
}
