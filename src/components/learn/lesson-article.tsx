import { getTranslations } from "next-intl/server";
import { Check, X } from "lucide-react";
import type { Lesson, Slide } from "@/lib/learn/types";

type Locale = "en" | "ar";

/**
 * A Learn lesson as a short web article: the phone app's slides (the hook,
 * the idea, steps, "instead of … try …", a script, the rule, and what to try
 * today) in reading order, then its practice question with the answers folded
 * away, so it works without JavaScript. Used by the learning plan page.
 */
export async function LessonArticle({ id, index, area, skill, lesson, locale }: { id: string; index: number; area: string; skill: string; lesson: Lesson; locale: Locale }) {
  const t = await getTranslations("learnPlan.page");
  const p = lesson.practice;
  return (
    <article id={id} aria-labelledby={`${id}-h`} className="r-card scroll-mt-28 px-5 py-6 sm:px-10 sm:py-9" data-testid="plan-lesson">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
        <span className="font-semibold text-accent-text tabular-nums">{index}</span>
        <span className="font-medium text-tertiary">{area}</span>
        <span className="text-tertiary">· {t("minutes", { count: lesson.minutes })}</span>
      </p>
      <h2 id={`${id}-h`} className="display-x mt-3 text-[clamp(1.6rem,3.2vw,2.1rem)] leading-tight text-text">
        {skill}
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-secondary">{lesson.takeaway[locale]}</p>

      <div className="mt-8 flex flex-col gap-7">
        {lesson.slides.map((s, i) => (
          <SlideBlock key={i} slide={s} locale={locale} t={t} />
        ))}
      </div>

      <details className="group mt-10 rounded-control bg-surface-subtle p-5">
        <summary className="cursor-pointer list-none font-semibold text-text [&::-webkit-details-marker]:hidden">
          <span className="block text-sm font-medium text-tertiary">{t("check")}</span>
          <span className="mt-2 block font-normal text-text">{p.situation[locale]}</span>
          <span className="mt-2 block">{p.question[locale]}</span>
          <span className="mt-3 inline-block text-sm text-accent-text underline-offset-4 group-open:hidden hover:underline">{t("showAnswers")}</span>
        </summary>
        <ul className="mt-4 flex flex-col gap-3">
          {p.options.map((o, i) => (
            <li key={i} className="flex gap-3 rounded-control bg-surface p-4">
              {o.correct ? <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0 text-tertiary" aria-hidden />}
              <div className="flex flex-col gap-1">
                <span className="sr-only">{o.correct ? t("best") : t("notBest")}: </span>
                <span className="font-medium text-text">{o.text[locale]}</span>
                <span className="text-sm text-secondary">{o.why[locale]}</span>
              </div>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

function SlideBlock({ slide: s, locale, t }: { slide: Slide; locale: Locale; t: Awaited<ReturnType<typeof getTranslations<"learnPlan.page">>> }) {
  switch (s.kind) {
    case "cover":
      return (
        <div className="flex flex-col gap-1">
          {s.kicker ? <p className="text-sm font-medium text-tertiary">{s.kicker[locale]}</p> : null}
          <p className="display-x text-xl leading-snug text-text">{s.title[locale]}</p>
        </div>
      );
    case "idea":
      return (
        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-tertiary">{t("idea")}</h3>
          <p className="text-lg font-semibold text-text">{s.title[locale]}</p>
          <p className="max-w-[62ch] text-secondary">{s.body[locale]}</p>
        </section>
      );
    case "steps":
      return (
        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-text">{s.title[locale]}</h3>
          <ol className="flex flex-col gap-2">
            {s.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-secondary">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-subtle text-xs font-semibold text-accent-text tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                <span className="max-w-[60ch]">{step[locale]}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "contrast":
      return (
        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-text">{s.title[locale]}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-control bg-surface-subtle p-4">
              <p className="text-sm font-medium text-tertiary">{t("insteadOf")}</p>
              <p className="mt-1 text-secondary">{s.avoid[locale]}</p>
            </div>
            <div className="rounded-control bg-accent-subtle p-4">
              <p className="text-sm font-medium text-accent-text">{t("try")}</p>
              <p className="mt-1 text-text">{s.instead[locale]}</p>
            </div>
          </div>
        </section>
      );
    case "script":
      return (
        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-text">{s.title[locale]}</h3>
          <dl className="flex flex-col gap-2">
            {s.lines.map((l, i) => (
              <div key={i} className={l.who === "you" ? "self-end rounded-control bg-accent-subtle px-4 py-3 text-text sm:max-w-[80%]" : "self-start rounded-control bg-surface-subtle px-4 py-3 text-secondary sm:max-w-[80%]"}>
                <dt className="text-xs font-medium text-tertiary">{l.who === "you" ? t("you") : t("them")}</dt>
                <dd className="mt-0.5">{l.text[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "rule":
      return (
        <blockquote className="border-s-2 border-accent ps-4">
          <p className="text-sm font-medium text-tertiary">{t("remember")}</p>
          <p className="display-x mt-1 text-xl leading-snug text-text">{s.text[locale]}</p>
        </blockquote>
      );
    case "apply":
      return (
        <section className="rounded-control bg-surface-subtle p-5">
          <h3 className="text-sm font-medium text-accent-text">{t("today")}</h3>
          <p className="mt-1 text-lg font-semibold text-text">{s.title[locale]}</p>
          <p className="mt-1 max-w-[60ch] text-secondary">{s.body[locale]}</p>
        </section>
      );
  }
}
