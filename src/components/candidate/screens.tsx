"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Clock, Coffee, FileText, Lock, PauseCircle, Route, ShieldCheck, Sparkles, UserCheck, Wifi } from "lucide-react";
import type { Branding, CandidateView, PublicWorld } from "@/lib/hire/candidate-state";
import { setLocale, setTextSize } from "@/app/actions/preferences";
import { Button } from "@/components/ui/button";
import { Checkbox, RadioGroup, RadioItem } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/field";
import { Textarea } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { Person } from "@/components/ui/avatar";
import { useLocaleSettings, useNumbers } from "@/components/providers";
import { CandidateShell } from "./shell";
import { AiExplainer } from "./ai-explainer";
import { PolicyLinks } from "@/components/legal/policy-links";
import { PracticeScene } from "./practice-scene";
import { cn } from "@/lib/utils";
import { CountUp, FinishMark } from "./delight";
import { CvAttach, NO_CV, type CvValue } from "./cv-attach";

type View<K extends CandidateView["view"]> = Extract<CandidateView, { view: K }>;

export function StateScreen({ branding, icon: Icon, title, body }: { branding?: Branding; icon: typeof Lock; title: string; body: string }) {
  return (
    <CandidateShell branding={branding}>
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-surface-subtle text-secondary">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <h1 className="text-xl text-text">{title}</h1>
        <p className="text-secondary">{body}</p>
      </div>
    </CandidateShell>
  );
}

export function Landing({ v, token, onStart }: { v: View<"landing">; token?: string; onStart: (o: { locale: "en" | "ar"; extraTime: 1 | 1.25 | 1.5; untimed: boolean; largerText: boolean; humanReview: boolean; cvText?: string; useInvitedCv?: boolean; cvScanned?: boolean; cvFixesInvited?: boolean }) => Promise<void> }) {
  const t = useTranslations("candidate.landing");
  const n = useNumbers();
  const router = useRouter();
  const { locale: uiLocale } = useLocaleSettings();
  const [locale, setLoc] = React.useState<"en" | "ar">(uiLocale);
  const [extraTime, setExtraTime] = React.useState<"1" | "1.25" | "1.5">("1");
  const [untimed, setUntimed] = React.useState(false);
  const [largerText, setLargerText] = React.useState(false);
  const [consent, setConsent] = React.useState(false);
  const [humanReview, setHumanReview] = React.useState(false);
  const [cv, setCv] = React.useState<CvValue>(NO_CV);
  const [keepInvited, setKeepInvited] = React.useState(Boolean(v.invitedCv));
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const chooseLanguage = async (l: "en" | "ar") => {
    setLoc(l);
    await setLocale(l);
    router.refresh();
  };

  return (
    <CandidateShell branding={v.branding}>
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="flex flex-col gap-6">
          <p className="text-sm text-secondary">{t("eyebrow", { org: v.branding.orgName })}</p>
          <h1 className="text-[2.25rem] leading-[1.08] text-text sm:text-[2.75rem]">{v.candidateName ? t("titleNamed", { name: v.candidateName.split(" ")[0]!, role: v.roleTitle }) : t("title", { role: v.roleTitle })}</h1>
          <p className="reading text-lg leading-relaxed text-secondary">{t("intro", { minutes: n.number(v.minutes) })}</p>

          <ul className="mt-2 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {(["story", "adapts", "noTricks", "pause", "people"] as const).map((k) => (
              <li key={k} className="flex flex-col gap-1.5 border-t border-border pt-4">
                <span className="font-semibold text-text">{t(`expect.${k}.title`)}</span>
                <span className="text-sm leading-relaxed text-secondary">{t(`expect.${k}.body`)}</span>
              </li>
            ))}
          </ul>

          <section aria-labelledby="data-use" className="rounded-card bg-surface-subtle shadow-[inset_0_0_0_1px_var(--border)] p-5">
            <h2 id="data-use" className="flex items-center gap-2 text-sm font-semibold text-text">
              <ShieldCheck className="size-4 text-accent-text" aria-hidden />
              {t("data.title")}
            </h2>
            <ul className="mt-3 flex list-disc flex-col gap-1.5 ps-5 text-sm text-secondary">
              {(["who", "how", "ai", "cv", "keep", "rights"] as const).map((k) => (
                <li key={k}>{t(`data.${k}`, { org: v.branding.orgName })}</li>
              ))}
            </ul>
            <AiExplainer
              org={v.branding.orgName}
              humanReview={humanReview}
              onHumanReviewChange={setHumanReview}
              trigger={
                <button type="button" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-focus">
                  <Sparkles className="size-4" aria-hidden />
                  {t("aiLink")}
                </button>
              }
            />
            <PolicyLinks policies={["ai", "privacy"]} className="mt-3" />
          </section>
        </section>

        <aside className="flex flex-col gap-5 self-start rounded-card bg-surface shadow-card p-5 shadow-raised lg:sticky lg:top-24 sm:p-6">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-text">{t("language")}</span>
            <div className="grid grid-cols-2 gap-1 rounded-control bg-surface-sunken p-0.5">
              {(["en", "ar"] as const).map((l) => (
                <button key={l} type="button" lang={l} aria-pressed={locale === l} onClick={() => chooseLanguage(l)} className={cn("h-9 rounded-lg text-sm font-medium", locale === l ? "bg-surface text-text shadow-[0_1px_2px_rgb(0_0_0/0.06)]" : "text-secondary hover:text-text")}>
                  {l === "en" ? "English" : "العربية"}
                </button>
              ))}
            </div>
          </div>

          {v.allowed.extraTime || v.allowed.untimed || v.allowed.largerText ? (
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 text-sm font-medium text-text">{t("accommodations")}</legend>
              {v.allowed.extraTime ? (
                <RadioGroup value={extraTime} onValueChange={(x) => setExtraTime(x as typeof extraTime)} aria-label={t("extraTime")}>
                  <span className="text-sm text-secondary">{t("extraTime")}</span>
                  {(["1", "1.25", "1.5"] as const).map((x) => (
                    <div key={x} className="flex items-center gap-2.5">
                      <RadioItem id={`et-${x}`} value={x} />
                      <Label htmlFor={`et-${x}`} className="font-normal">{t(`extraTimeOption.${x.replace(".", "_")}`)}</Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : null}
              {v.allowed.untimed ? (
                <div className="flex items-start gap-2.5">
                  <Checkbox id="untimed" checked={untimed} onCheckedChange={(c) => setUntimed(c === true)} className="mt-0.5" />
                  <Label htmlFor="untimed" className="font-normal">{t("untimed")}</Label>
                </div>
              ) : null}
              {v.allowed.largerText ? (
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="larger"
                    checked={largerText}
                    onCheckedChange={async (c) => {
                      setLargerText(c === true);
                      await setTextSize(c === true ? "large" : "default");
                      router.refresh();
                    }}
                    className="mt-0.5"
                  />
                  <Label htmlFor="larger" className="font-normal">{t("largerText")}</Label>
                </div>
              ) : null}
            </fieldset>
          ) : null}

          {token ? <CvAttach token={token} value={cv} onChange={setCv} invited={v.invitedCv ? { org: v.branding.orgName, text: v.invitedCv.text, scanned: v.invitedCv.scanned, keep: keepInvited, onKeep: setKeepInvited } : undefined} /> : null}

          {humanReview ? (
            <p className="flex items-start gap-2 rounded-control bg-accent-subtle px-3 py-2 text-sm text-accent-text" role="status">
              <UserCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
              {t("humanReviewOn")}
            </p>
          ) : null}
          <div className="flex items-start gap-2.5 border-t border-border pt-4">
            <Checkbox id="consent" checked={consent} onCheckedChange={(c) => setConsent(c === true)} className="mt-0.5" />
            <Label htmlFor="consent" className="font-normal leading-snug">{t("consent", { org: v.branding.orgName })}</Label>
          </div>
          {error ? <Alert tone="critical">{error}</Alert> : null}
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <PracticeScene
              trigger={
                <Button size="lg" variant="secondary" className="sm:flex-1 lg:flex-none">
                  {t("practice")}
                </Button>
              }
            />
            <Button
              size="lg"
              className="sm:flex-1 lg:flex-none"
              disabled={!consent}
              loading={pending}
              onClick={async () => {
                setPending(true);
                setError(null);
                try {
                  await onStart({ locale, extraTime: Number(extraTime) as 1 | 1.25 | 1.5, untimed, largerText, humanReview, cvText: cv.text.trim() ? cv.text : undefined, useInvitedCv: Boolean(v.invitedCv) && keepInvited, cvScanned: cv.scanned, cvFixesInvited: cv.fixes });
                } catch {
                  setError(t("startError"));
                  setPending(false);
                }
              }}
            >
              {t("continue")}
            </Button>
          </div>
          <p className="-mt-2 text-xs text-tertiary">{t("practiceNote")}</p>
          <p className="text-xs text-tertiary">{t("minutesNote", { minutes: n.number(v.minutes) })}</p>
        </aside>
      </div>
    </CandidateShell>
  );
}

export function Briefing({ v, onBegin }: { v: View<"briefing">; onBegin: () => Promise<void> }) {
  const t = useTranslations("candidate.briefing");
  const n = useNumbers();
  const [step, setStep] = React.useState<"before" | "story">("before");
  const [pending, setPending] = React.useState(false);

  if (step === "before") {
    return (
      <CandidateShell branding={v.branding}>
        <div className="mx-auto flex max-w-[680px] flex-col gap-10 px-4 py-12 sm:py-20">
          <div>
            <div className="rule-signal mb-5" aria-hidden />
            <h1 className="text-[2.25rem] leading-tight text-text sm:text-[2.75rem]">{t("beforeTitle")}</h1>
          </div>
          {/* A numbered list, ruled like a checklist: the order is the order to read it in. */}
          <ol className="flex flex-col">
            {[
              { icon: Coffee, k: "quiet" },
              { icon: Clock, k: "time" },
              { icon: PauseCircle, k: "pause" },
              { icon: Route, k: "noBack" },
              { icon: Wifi, k: "offline" },
              ...(v.cvQuestions ? [{ icon: FileText, k: "cv" }] : []),
            ].map(({ icon: Icon, k }, i) => (
              <li key={k} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-start gap-4 border-t border-border py-5 last:border-b">
                <span className="font-display text-2xl leading-none text-text tabular" aria-hidden>
                  {n.number(i + 1, { minimumIntegerDigits: 2 })}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold text-text">{t(`before.${k}.title`, { minutes: n.number(v.minutes), count: v.cvQuestions ?? 0 })}</span>
                  <span className="text-sm leading-relaxed text-secondary">{t(`before.${k}.body`, { minutes: n.number(v.minutes), count: v.cvQuestions ?? 0 })}</span>
                </span>
                <Icon className="mt-0.5 size-[18px] text-tertiary" strokeWidth={1.75} aria-hidden />
              </li>
            ))}
          </ol>
          <Button size="lg" className="self-start" onClick={() => setStep("story")}>
            {t("ready")}
          </Button>
        </div>
      </CandidateShell>
    );
  }

  return (
    <CandidateShell branding={v.branding}>
      <article className="mx-auto flex max-w-[960px] flex-col gap-12 px-4 py-10 sm:py-14">
        {/* The opening of the story: the company, the situation, and you in it. */}
        <header className="animate-rise overflow-hidden hero-card hero-sign rounded-card p-7 text-ink-foreground shadow-raised [--sign-size:150px] sm:p-12">
          <p className="text-sm text-hero-secondary">{t("eyebrow")}</p>
          <h1 className="mt-3 max-w-3xl text-[2.25rem] leading-[1.08] sm:text-[3rem]">{t("title", { company: v.world.companyName })}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-hero-secondary" dir="auto">{v.world.premise}</p>
          <div className="mt-8 max-w-2xl hero-tile p-5">
            <h2 className="font-sans text-sm font-normal tracking-normal text-hero-secondary">{t("yourRole")}</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed" dir="auto">
              <span className="font-semibold">{v.world.yourRole}.</span> {v.world.team}
            </p>
          </div>
        </header>

        <section aria-labelledby="cast-h">
          <h2 id="cast-h" className="text-xl text-text">{t("people")}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {v.world.cast.map((c) => (
              <li key={c.name} className="rounded-card bg-surface shadow-card p-4">
                <Person name={c.name} role={c.role} size="lg" />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="week-h">
          <h2 id="week-h" className="text-xl text-text">{t("week")}</h2>
          <ol className="relative mt-6 grid gap-6 sm:grid-cols-4 sm:gap-4">
            <span aria-hidden className="absolute inset-x-0 top-[15px] hidden h-px bg-border sm:block" />
            {v.world.chapters.map((c, i) => (
              <li key={c.title} className="relative flex items-start gap-3 sm:flex-col">
                <span className={cn("relative inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular", i === 0 ? "border-accent bg-accent text-accent-foreground" : "border-border-strong bg-background text-secondary")}>
                  {n.number(i + 1)}
                </span>
                <span className={cn("text-sm leading-snug", i === 0 ? "font-semibold text-text" : "text-secondary")} dir="auto">{c.title}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-secondary">{t("howItWorks")}</p>
          <Button
            size="lg"
            className="shrink-0"
            loading={pending}
            onClick={async () => {
              setPending(true);
              await onBegin();
            }}
          >
            {t("start")}
          </Button>
        </div>
      </article>
    </CandidateShell>
  );
}

export function Transition({ v, onContinue, onPause }: { v: View<"transition">; onContinue: () => Promise<void>; onPause: () => Promise<void> }) {
  const t = useTranslations("candidate.transition");
  const td = useTranslations("candidate.delight");
  const ch = v.world.chapters[v.chapterIndex];
  const [pending, setPending] = React.useState<"go" | "pause" | null>(null);
  return (
    <CandidateShell branding={v.branding}>
      <div className="mx-auto flex max-w-[760px] flex-col gap-8 px-4 py-12 sm:py-20">
        <div className="animate-rise hero-card rounded-card p-7 text-ink-foreground shadow-raised sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-hero-secondary">{t("eyebrow")}</p>
            <span className="flex gap-1" aria-hidden>
              {v.world.chapters.map((_, i) => (
                <span key={i} className={cn("h-1.5 w-6 overflow-hidden rounded-full", i <= v.chapterIndex - 1 ? "bg-ink-foreground/15" : i === v.chapterIndex ? "bg-ink-foreground" : "bg-ink-foreground/15")}>
                  {i < v.chapterIndex ? <span className={cn("block h-full rounded-full bg-saffron", i === v.chapterIndex - 1 && "joy-sweep")} style={i === v.chapterIndex - 1 ? { animationDelay: "250ms" } : undefined} /> : null}
                </span>
              ))}
            </span>
          </div>
          {/* The chapter just finished, stamped, then the next one. */}
          {v.chapterIndex > 0 ? (
            <span className="joy-stamp mt-6 inline-block rounded-lg border-2 border-saffron px-2.5 py-1 font-display text-xs uppercase text-saffron" style={{ animationDelay: "380ms" }}>
              {td("chapterDone", { n: v.chapterIndex })}
            </span>
          ) : null}
          <h1 className="mt-4 text-[2rem] leading-tight sm:text-[2.5rem]" dir="auto">{ch?.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-hero-secondary" dir="auto">{ch?.summary}</p>
        </div>
        {v.recap.length ? (
          <section className="px-1">
            <h2 className="text-base font-semibold text-text">{t("soFar")}</h2>
            <ul className="mt-3 flex flex-col gap-2 text-[15px] text-secondary">
              {v.recap.map((r, i) => (
                <li key={r} className="joy-rise flex gap-3" style={{ "--i": i + 4 } as React.CSSProperties} dir="auto">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-tertiary">{t("carryForward")}</p>
          </section>
        ) : null}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button
            variant="ghost"
            loading={pending === "pause"}
            onClick={async () => {
              setPending("pause");
              try {
                await onPause();
              } catch {
                setPending(null);
              }
            }}
          >
            <PauseCircle aria-hidden />
            {t("pause")}
          </Button>
          <Button
            size="lg"
            loading={pending === "go"}
            onClick={async () => {
              setPending("go");
              try {
                await onContinue();
              } catch {
                setPending(null);
              }
            }}
          >
            {t("start", { n: v.chapterIndex + 1 })}
          </Button>
        </div>
      </div>
    </CandidateShell>
  );
}

export function Paused({ v, onResume }: { v: View<"paused">; onResume: () => Promise<void> }) {
  const t = useTranslations("candidate.paused");
  const n = useNumbers();
  const [pending, setPending] = React.useState(false);
  return (
    <CandidateShell branding={v.branding}>
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 px-4 py-24 text-center">
        <PauseCircle className="size-10 text-accent-text" strokeWidth={1.25} aria-hidden />
        <h1 className="text-xl text-text">{t("title")}</h1>
        <p className="text-secondary">{t("body", { minutes: n.number(v.minutesLeft) })}</p>
        <Button
          size="lg"
          loading={pending}
          onClick={async () => {
            setPending(true);
            await onResume();
          }}
        >
          {t("resume", { n: v.chapterIndex + 1 })}
        </Button>
      </div>
    </CandidateShell>
  );
}

const FAIRNESS_OPTIONS: Record<string, string[]> = {
  gender: ["woman", "man", "another", "prefer_not"],
  ageBand: ["under25", "25_34", "35_44", "45_54", "55plus", "prefer_not"],
  disability: ["yes", "no", "prefer_not"],
  firstLanguage: ["arabic", "english", "other", "prefer_not"],
};

/** Voluntary, separate from the assessment, skippable as a whole. */
function FairnessQuestions({ onSubmit }: { onSubmit: (a: Record<string, string>) => Promise<void> }) {
  const t = useTranslations("candidate.fairness");
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [state, setState] = React.useState<"open" | "sent" | "skipped">("open");
  if (state !== "open") return <p className="text-sm text-secondary" role="status">{state === "sent" ? t("thanks") : t("skipped")}</p>;
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await onSubmit(answers);
        setState("sent");
      }}
    >
      <div>
        <h2 className="text-sm font-semibold text-text">{t("title")}</h2>
        <p className="mt-1 text-sm text-secondary">{t("body")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(FAIRNESS_OPTIONS).map(([field, options]) => (
          <div key={field} className="flex flex-col gap-1.5">
            <label htmlFor={`fair-${field}`} className="text-sm font-medium text-text">{t(`fields.${field}` as "fields.gender")}</label>
            <select
              id={`fair-${field}`}
              className="h-10 rounded-control border border-border-strong bg-surface px-3 text-sm text-text focus-visible:outline-2 focus-visible:outline-focus"
              value={answers[field] ?? ""}
              onChange={(e) => setAnswers((a) => ({ ...a, [field]: e.target.value }))}
            >
              <option value="">{t("choose")}</option>
              {options.map((o) => (
                <option key={o} value={o}>{t(`values.${field}.${o}` as "values.gender.woman")}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="secondary" disabled={Object.values(answers).every((v) => !v)}>{t("send")}</Button>
        <Button type="button" variant="ghost" onClick={() => setState("skipped")}>{t("skip")}</Button>
      </div>
    </form>
  );
}

/** What they got through and the habits their own words showed: closure, not a verdict. */
function RecapCard({ recap, org }: { recap: NonNullable<View<"complete">["recap"]>; org: string }) {
  const t = useTranslations("candidate.complete.recap");
  const stats = [
    { k: "scenes", v: recap.scenes },
    { k: "followUps", v: recap.followUps },
    { k: "words", v: recap.words },
    { k: "minutes", v: recap.minutes },
  ] as const;
  return (
    <section aria-labelledby="recap-h" className="overflow-hidden rounded-card bg-surface shadow-card">
      <h2 id="recap-h" className="eyebrow px-5 pt-5 text-tertiary">{t("title")}</h2>
      <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4 mt-4 border-y border-border">
        {stats.map((s, i) => (
          <div key={s.k} className="flex flex-col-reverse gap-0.5 bg-surface px-5 py-4">
            <dt className="text-sm text-secondary">{t(s.k, { n: s.v })}</dt>
            <dd className="font-display text-[2rem] leading-none tabular text-text"><CountUp value={s.v} delay={300 + i * 120} /></dd>
          </div>
        ))}
      </dl>
      {recap.habits.length ? (
        <div className="px-5 py-5">
          <h3 className="text-sm font-semibold text-text">{t("habitsTitle")}</h3>
          <ul className="mt-3 flex flex-col gap-3">
            {recap.habits.map((h, i) => (
              <li key={h} className="joy-rise flex gap-3" style={{ "--i": i + 8 } as React.CSSProperties}>
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
                <span className="text-sm leading-relaxed">
                  <span className="font-medium text-text">{t(`habits.${h}.title`)}.</span> <span className="text-secondary">{t(`habits.${h}.body`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <p className="border-t border-border px-5 py-3 text-xs leading-relaxed text-tertiary">{t("note", { org })}</p>
    </section>
  );
}

export function Complete({ v, onFeedback, onFairness }: { v: View<"complete">; onFeedback: (f: { rating: number; comment: string }) => Promise<void>; onFairness?: (a: Record<string, string>) => Promise<void> }) {
  const t = useTranslations("candidate.complete");
  const n = useNumbers();
  const [rating, setRating] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return (
    <CandidateShell branding={v.branding}>
      <div className="mx-auto flex max-w-[680px] flex-col gap-8 px-4 py-16 sm:py-24 animate-slide-up">
        <div className="flex flex-col gap-3">
          <FinishMark />
          <h1 className="mt-4 text-2xl text-text">{t("title")}</h1>
          <p className="text-lg leading-relaxed text-secondary">{t("body", { org: v.branding.orgName, role: v.roleTitle })}</p>
        </div>
        {v.recap ? <RecapCard recap={v.recap} org={v.branding.orgName} /> : null}
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-text">{t("nextTitle")}</h2>
          <ul className="flex list-disc flex-col gap-1.5 ps-5 text-sm text-secondary">
            <li>{t("next1", { org: v.branding.orgName })}</li>
            <li>{t("next2")}</li>
            <li>{t("next3", { org: v.branding.orgName })}</li>
          </ul>
        </section>
        <section className="rounded-card bg-surface shadow-card p-5">
          {sent ? (
            <p className="text-sm text-secondary" role="status">{t("thanks")}</p>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={async (e) => {
                e.preventDefault();
                await onFeedback({ rating, comment });
                setSent(true);
              }}
            >
              <fieldset>
                <legend className="text-sm font-semibold text-text">{t("feedbackTitle")}</legend>
                <p className="mt-1 text-sm text-secondary">{t("feedbackHint")}</p>
                <div className="mt-3 flex gap-1.5" role="radiogroup" aria-label={t("feedbackTitle")}>
                  {[1, 2, 3, 4, 5].map((r) => (
                    <button key={r} type="button" role="radio" aria-checked={rating === r} onClick={() => setRating(r)} className={cn("h-10 w-12 rounded-control border text-sm font-medium tabular", rating === r ? "border-accent bg-accent-subtle text-accent-text" : "border-border-strong text-secondary hover:bg-surface-subtle")}>
                      {n.number(r)}
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between text-xs text-tertiary">
                  <span>{t("low")}</span>
                  <span>{t("high")}</span>
                </div>
              </fieldset>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-text">{t("comment")}</span>
                <Textarea value={comment} onChange={(e) => setComment(e.target.value)} />
              </label>
              <Button type="submit" variant="secondary" className="self-start" disabled={rating === 0}>
                {t("send")}
              </Button>
            </form>
          )}
        </section>
        {onFairness ? (
          <section className="rounded-card bg-surface shadow-card p-5">
            <FairnessQuestions onSubmit={onFairness} />
          </section>
        ) : null}
      </div>
    </CandidateShell>
  );
}

export type { PublicWorld };
