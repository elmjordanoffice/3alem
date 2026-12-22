import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight, BookOpenText, Check, ClipboardList, Lightbulb, LineChart, Lock, MessagesSquare, Moon, Pencil, RotateCcw } from "lucide-react";
import { requireViewer } from "@/lib/auth/session";
import { growSessions } from "@/lib/grow/profile";
import { experiments, growState } from "@/lib/grow/quick";
import { FIRM_CASES, casesDone, patternIn, todaysCase } from "@/lib/grow/cases";
import { areaOfCase, caseOf } from "@/lib/learn/cases";
import { habitFor } from "@/lib/grow/momentum-data";
import { myTeamCards } from "@/lib/team";
import { LEVEL_NAMES } from "@/lib/framework/data";
import { startBaselineAction } from "@/app/actions/grow";
import { PageContainer } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { LevelBar } from "@/components/grow/level-bar";
import { ExperimentCard } from "@/components/grow/experiment-card";
import { ReminderPicker } from "@/components/grow/momentum";
import { cn } from "@/lib/utils";
import { areaNamesFor, growLocale } from "./names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow");
  return { title: t("title") };
}

/**
 * My growth: one clear thing to do today, where you stand, and a few ways to
 * go deeper. Everything here is private to the person.
 */
export default async function GrowHome() {
  const viewer = await requireViewer();
  const userId = viewer.user.id;
  const state = await growState(userId);
  if (!state || !state.profile.focus.length) redirect("/app/grow/start");
  const { profile, levels, checked, areas, answers } = state;
  const t = await getTranslations("grow.home");
  const th = await getTranslations("home");
  const locale = await growLocale();
  const areaNames = await areaNamesFor();
  const levelName = (n: number) => LEVEL_NAMES.find((l) => l.level === n)?.name[locale] ?? String(n);
  const today = todaysCase({ userId, now: new Date(), areas: profile.focus, history: answers });
  const next = caseOf(today.id)!;
  const pattern = patternIn(answers);
  const [habit, sessions, teamMemberships, tries] = await Promise.all([habitFor(userId, locale), growSessions(userId), myTeamCards(userId), experiments(userId)]);
  const trying = tries.find((x) => x.status === "OPEN");
  const tryingCase = trying ? caseOf(trying.caseId) : undefined;
  const inProgress = sessions.find((s) => ["STARTED", "IN_PROGRESS", "PAUSED"].includes(s.status));
  const report = sessions.find((s) => s.report?.status === "READY");
  const checkedDone = Boolean(profile.checkedAt);
  const fmtDay = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en", { weekday: "narrow", timeZone: "UTC" });

  return (
    <PageContainer className="max-w-[1080px] pb-16">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[2.25rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-text sm:text-[2.75rem]">{t("hi", { name: viewer.user.name.split(" ")[0] ?? "" })}</h1>
          <p className="mt-2 max-w-xl text-[15px] text-secondary">{t("sub")}</p>
        </div>
        <p className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs text-secondary shadow-card">
          <Lock className="size-3.5" aria-hidden />
          {t("private")}
        </p>
      </header>

      {teamMemberships.map((m) => (
        <Alert
          key={m.id}
          tone="info"
          className="mb-6"
          title={th("teamCard.title", { team: m.team })}
          action={
            m.sessionId ? (
              <Button asChild size="sm" variant="secondary">
                <Link href={m.status === "ASSESSED" || m.reportSeenAt ? `/app/me/reports/${m.sessionId}` : `/grow/session/${m.sessionId}`}>{m.status === "ASSESSED" ? th("teamCard.report") : th("teamCard.continue")}</Link>
              </Button>
            ) : null
          }
        >
          {m.status === "ASSESSED" ? th("teamCard.done") : th("teamCard.pending")}
        </Alert>
      ))}

      {/* One thing to do now. */}
      <section aria-labelledby="today-h" className="hero-card mb-10 grid gap-8 rounded-card p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center">
        <div className="min-w-0">
          {!checkedDone ? (
            <>
              <p className="eyebrow text-hero-secondary">{t("check.eyebrow")}</p>
              <h2 id="today-h" className="mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.02em]">{t("check.title")}</h2>
              <p className="mt-3 max-w-lg text-hero-secondary">{t("check.body")}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="signal" className="rounded-full">
                  <Link href="/app/grow/check">
                    {t("check.cta")}
                    <ArrowRight className="rtl:rotate-180" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="ghost" className="rounded-full text-hero-foreground hover:bg-white/10 hover:text-hero-foreground">
                  <Link href="/app/grow/today">{t("check.skip")}</Link>
                </Button>
              </div>
            </>
          ) : today.done ? (
            <>
              <p className="eyebrow text-hero-secondary">{t("today.eyebrow")}</p>
              <h2 id="today-h" className="mt-2 flex items-center gap-3 text-[2rem] font-extrabold leading-tight tracking-[-0.02em]">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
                  <Check className="size-5" strokeWidth={3} aria-hidden />
                </span>
                {t("today.doneTitle")}
              </h2>
              <p className="mt-3 max-w-lg text-hero-secondary">{t("today.doneBody")}</p>
              <div className="mt-7">
                <Button asChild variant="ghost" className="rounded-full bg-white/10 text-hero-foreground hover:bg-white/15 hover:text-hero-foreground">
                  <Link href={`/app/grow/today?case=${encodeURIComponent(today.another)}`}>{t("today.more")}</Link>
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow text-hero-secondary">{t("today.eyebrow")}</p>
              <h2 id="today-h" className="mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.02em]">{next.title[locale]}</h2>
              <p className="mt-3 max-w-lg text-hero-secondary">{t("today.body", { area: areaNames[areaOfCase(next)] ?? "" })}</p>
              <div className="mt-7">
                <Button asChild size="lg" variant="signal" className="rounded-full">
                  <Link href="/app/grow/today">
                    {t("today.cta")}
                    <ArrowRight className="rtl:rotate-180" aria-hidden />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
        {/* The week, kindly: a streak that never scolds, and an optional reminder. */}
        <div className="min-w-0 rounded-[20px] bg-white/10 p-4">
          <p className="text-sm font-semibold">{habit.streak > 1 ? t("streak.days", { n: habit.streak }) : habit.doneToday ? t("streak.today") : t("streak.start")}</p>
          <ol className="mt-4 flex justify-between gap-1" aria-label={t("streak.week")}>
            {habit.week.map((d) => (
              <li key={d.date} className="flex flex-col items-center gap-1.5">
                <span className={cn("grid size-7 place-items-center rounded-full", d.state === "done" ? "bg-white text-[#1c1b22]" : d.state === "today" ? "ring-2 ring-inset ring-white/70" : d.state === "rest" ? "bg-white/15" : "bg-white/5")}>
                  {d.state === "done" ? <Check className="size-3.5" strokeWidth={3} aria-hidden /> : d.state === "rest" ? <Moon className="size-3" aria-hidden /> : null}
                </span>
                <span className="text-[11px] text-hero-secondary">{fmtDay.format(new Date(d.date))}</span>
                <span className="sr-only">{t(`streak.state.${d.state}` as "streak.state.done")}</span>
              </li>
            ))}
          </ol>
          <ReminderPicker hourUtc={profile.reminderHour ?? null} className="mt-4 text-hero-secondary" />
        </div>
      </section>

      {trying && tryingCase ? <ExperimentCard id={trying.id} title={tryingCase.title[locale]} text={tryingCase.experiment[locale]} /> : null}

      {/* What someone's own ratings keep showing. Quiet until there's enough to go on. */}
      {pattern.kind === "pull" ? (
        <section aria-labelledby="pattern-h" className="mb-12 rounded-card bg-surface p-6 shadow-card sm:p-8">
          <p className="text-sm font-medium text-secondary">{t("pattern.eyebrow")}</p>
          <h2 id="pattern-h" className="mt-1 text-xl font-bold tracking-[-0.015em] text-text">{t(`pattern.${pattern.lean}.title`)}</h2>
          <p className="mt-3 max-w-[65ch] text-[16px] leading-relaxed text-text">{t(`pattern.${pattern.lean}.body`)}</p>
          <p className="mt-3 max-w-[65ch] text-sm text-secondary">{t("pattern.evidence", { over: pattern.over, shown: pattern.shown })}</p>
        </section>
      ) : null}

      {/* Where you stand. */}
      <section aria-labelledby="stand-h" className="mb-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="stand-h" className="text-xl font-bold tracking-[-0.015em] text-text">{t("stand.title")}</h2>
            <p className="mt-1 text-sm text-secondary">{checkedDone ? t("stand.body") : t("stand.bodyUnchecked")}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/app/grow/check">
                <RotateCcw aria-hidden />
                {checkedDone ? t("stand.retake") : t("stand.take")}
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/app/grow/start">
                <Pencil aria-hidden />
                {t("stand.edit")}
              </Link>
            </Button>
          </div>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => {
            const known = checked[a] !== undefined || answers.some((x) => x.areaKey === a);
            const lv = levels[a] ?? 3;
            return (
              <li key={a} className="rounded-card bg-surface p-5 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[15px] font-semibold text-text">{areaNames[a] ?? a}</p>
                  <span className="shrink-0 rounded-full bg-surface-sunken px-2 py-0.5 text-[11px] font-medium text-secondary">{profile.focus.includes(a) ? t("stand.working") : t("stand.strength")}</span>
                </div>
                <p className={cn("mt-3 text-lg font-bold", known ? "text-text" : "text-tertiary")}>{known ? levelName(lv) : t("stand.unknown")}</p>
                <LevelBar level={known ? lv : 0} className="mt-2" />
                {known && casesDone(a, answers) < FIRM_CASES ? <p className="mt-2 text-[13px] text-secondary">{t("stand.early")}</p> : null}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-tertiary">{t("stand.note")}</p>
      </section>

      {/* Go deeper, when there's time. */}
      <section aria-labelledby="deeper-h">
        <h2 id="deeper-h" className="text-xl font-bold tracking-[-0.015em] text-text">{t("deeper.title")}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          <DeeperLink href="/app/grow/ideas" icon={Lightbulb} tile="tile-blue" title={t("deeper.ideas.title")} body={t("deeper.ideas.body")} />
          <DeeperLink href="/app/grow/coach" icon={MessagesSquare} tile="tile-violet" title={t("deeper.coach.title")} body={t("deeper.coach.body")} />
          <DeeperLink href="/app/grow/practice" icon={BookOpenText} tile="tile-teal" title={t("deeper.case.title")} body={t("deeper.case.body")} />
          {inProgress ? (
            <DeeperLink href={`/grow/session/${inProgress.id}`} icon={ClipboardList} tile="tile-coral" title={t("deeper.assessment.resume")} body={t("deeper.assessment.body")} />
          ) : report ? (
            <DeeperLink href="/app/grow/profile" icon={ClipboardList} tile="tile-coral" title={t("deeper.assessment.profile")} body={t("deeper.assessment.profileBody")} />
          ) : (
            <li>
              <form action={startBaselineAction} className="h-full">
                <button type="submit" className="group flex h-full w-full items-center gap-4 rounded-card bg-surface p-4 text-start shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-focus">
                  <span className="tile-coral grid size-11 shrink-0 place-items-center rounded-2xl">
                    <ClipboardList className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-text">{t("deeper.assessment.title")}</span>
                    <span className="mt-0.5 block text-sm text-secondary">{t("deeper.assessment.body")}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5 flip-rtl" aria-hidden />
                </button>
              </form>
            </li>
          )}
          <DeeperLink href="/app/grow/progress" icon={LineChart} tile="tile-blue" title={t("deeper.progress.title")} body={t("deeper.progress.body")} />
        </ul>
      </section>
    </PageContainer>
  );
}

function DeeperLink({ href, icon: Icon, tile, title, body }: { href: string; icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>; tile: string; title: string; body: string }) {
  return (
    <li>
      <Link href={href} className="group flex h-full items-center gap-4 rounded-card bg-surface p-4 shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-focus">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", tile)}>
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-text">{title}</span>
          <span className="mt-0.5 block text-sm text-secondary">{body}</span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5 flip-rtl" aria-hidden />
      </Link>
    </li>
  );
}
