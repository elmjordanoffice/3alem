import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Smartphone } from "lucide-react";
import { LandingNav } from "@/components/landing/nav";
import { LandingFooter } from "@/components/landing/footer";
import { LessonArticle } from "@/components/learn/lesson-article";
import { Button } from "@/components/ui/button";
import { getViewer } from "@/lib/auth/session";
import { PLAN_PARAM, cleanPlan, planQuery } from "@/lib/learn/plan";
import { areaOf, subSkillOf, trackOf } from "@/lib/learn/skills";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("learnPlan.page");
  // The skills are in the address, so the page is never indexed (each plan is someone's).
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

/**
 * A learning plan on the web (D-076): the lessons for the skills someone's
 * results point to, readable here, with a way into the phone app. Opened from
 * "Keep going on your phone" under Grow and Team results, or by scanning its
 * code on a phone without the app (with the app and app links set up, the
 * same address opens the app's plan screen instead). Public, because the
 * address holds skill keys only, nothing about the person.
 */
export default async function PlanPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams)[PLAN_PARAM];
  const skills = cleanPlan(Array.isArray(raw) ? raw.join(",") : raw);
  const t = await getTranslations("learnPlan.page");
  const tl = await getTranslations("landing");
  const locale = (await getLocale()) === "ar" ? "ar" : "en";
  const viewer = await getViewer();
  const appStore = process.env.APP_STORE_URL?.trim();
  const playStore = process.env.PLAY_STORE_URL?.trim();
  const tracks = skills.map((k) => ({ key: k, sub: subSkillOf(k)!, area: areaOf(k)!, track: trackOf(k)! }));

  return (
    <div className="range-page flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-3">
        {tl("skip")}
      </a>
      <LandingNav signedIn={Boolean(viewer)} base="/" solid />
      <main id="main" className="flex-1 pb-[clamp(4rem,8vw,7rem)] pt-[clamp(1.5rem,4vw,3.5rem)]">
        <div className="r-wrap">
          <div className="mx-auto flex max-w-[46rem] flex-col gap-10">
            {tracks.length ? (
              <>
                <header className="flex flex-col">
                  <p className="r-pill r-label self-start">
                    <span className="grid size-6 place-items-center rounded-full bg-accent-subtle text-accent-text" aria-hidden>
                      <Smartphone className="size-3.5" strokeWidth={2.25} />
                    </span>
                    {t("eyebrow")}
                  </p>
                  <h1 className="display-x r-h2 mt-6 max-w-[20ch]">{t("title", { count: tracks.length })}</h1>
                  <p className="r-lead mt-5 max-w-[60ch] text-secondary">{t("intro")}</p>
                  <nav aria-label={t("contents")} className="mt-8">
                    <ol className="flex flex-col gap-2">
                      {tracks.map((x, i) => (
                        <li key={x.key}>
                          <a href={`#${x.key}`} className="inline-flex items-baseline gap-3 text-text underline-offset-4 hover:underline">
                            <span className="text-sm font-semibold text-tertiary tabular-nums">{i + 1}</span>
                            <span className="font-medium">{x.sub.name[locale]}</span>
                            <span className="text-sm text-tertiary">{x.area.name[locale]}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </header>

                <AppBox t={t} query={planQuery(skills)} appStore={appStore} playStore={playStore} />

                {tracks.map((x, i) => (
                  <LessonArticle key={x.key} id={x.key} index={i + 1} area={x.area.name[locale]} skill={x.sub.name[locale]} lesson={x.track.lesson} locale={locale} />
                ))}

                <p className="text-center text-sm text-tertiary">{t("privacy")}</p>
              </>
            ) : (
              <header className="flex flex-col items-start gap-4 py-10">
                <h1 className="display-x r-h2 max-w-[20ch]">{t("invalidTitle")}</h1>
                <p className="r-lead max-w-[60ch] text-secondary">{t("invalidBody")}</p>
              </header>
            )}
          </div>
        </div>
      </main>
      <LandingFooter signedIn={Boolean(viewer)} base="/" />
    </div>
  );
}

/** The way into the phone app: open the plan there, or get the app (store links appear once they're configured). */
function AppBox({ t, query, appStore, playStore }: { t: Awaited<ReturnType<typeof getTranslations<"learnPlan.page">>>; query: string; appStore?: string; playStore?: string }) {
  return (
    <div className="r-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-text">{t("appTitle")}</p>
        <p className="text-sm text-secondary">{t("appNote")}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button asChild className="rounded-full px-5">
          <a href={`aalim://plan?${query}`} data-testid="plan-open-app">
            {t("openApp")}
          </a>
        </Button>
        {appStore ? (
          <Button asChild variant="secondary" className="rounded-full px-5">
            <a href={appStore} rel="noopener">
              {t("appStore")}
            </a>
          </Button>
        ) : null}
        {playStore ? (
          <Button asChild variant="secondary" className="rounded-full px-5">
            <a href={playStore} rel="noopener">
              {t("playStore")}
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
