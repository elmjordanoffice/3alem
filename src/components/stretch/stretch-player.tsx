"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, CircleHelp, Lightbulb } from "lucide-react";
import type { StretchHintView, StretchScene, StretchView } from "@/lib/stretch/view";
import type { StretchAction } from "@/lib/stretch/engine";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/input";
import { useNumbers } from "@/components/providers";
import { store, useDraft } from "@/components/candidate/hooks";
import { cn } from "@/lib/utils";

/**
 * The stretch ladder on screen (D-088): the scene and its questions on one
 * side, the decision on the other. Used at the end of a hiring session and on
 * its own in My growth; `send` is the only difference.
 */
export type SendStretch = (action: StretchAction, ms: number) => Promise<{ ok: boolean; error?: string }>;

const MIN_WHY = 10;

export function StretchPlayer({ v, send, onStop, own = false }: { v: StretchView; send: SendStretch; onStop?: () => Promise<void>; /** Started by the person in My growth, not at the end of an assessment. */ own?: boolean }) {
  const t = useTranslations("stretch");
  const n = useNumbers();
  const [busy, setBusy] = React.useState<string | null>(null);
  const [failed, setFailed] = React.useState(false);
  const since = React.useRef(0);
  const act = React.useCallback(
    async (key: string, action: StretchAction) => {
      setBusy(key);
      setFailed(false);
      const now = Date.now();
      try {
        const r = await send(action, since.current ? now - since.current : 0);
        since.current = Date.now();
        if (!r.ok) setFailed(true);
        return r.ok;
      } catch {
        setFailed(true);
        return false;
      } finally {
        setBusy(null);
      }
    },
    [send],
  );
  React.useEffect(() => {
    since.current = Date.now();
  }, []);

  // A new scene, or the hints after it, starts at its title.
  const screen = "scene" in v ? `${v.scene.caseId}:${v.step === "hints" ? "h" : ""}` : v.step;
  const top = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    window.scrollTo({ top: 0 });
    top.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [screen]);

  if (v.step === "done") return null;
  if (v.step === "intro")
    return (
      <div ref={top} className="mx-auto flex max-w-2xl flex-col px-4 py-12 sm:px-6 sm:py-20">
        <p className="eyebrow text-accent-text">{own ? v.name : t("intro.eyebrow")}</p>
        <h1 tabIndex={-1} className="mt-3 text-[2rem] leading-tight text-text outline-none sm:text-[2.5rem]">{own ? t("intro.ownTitle") : t("intro.title")}</h1>
        <p className="mt-4 text-lg leading-relaxed text-secondary">{own ? t("intro.ownBody") : t("intro.body")}</p>
        <ol className="mt-8 flex flex-col divide-y divide-border border-y border-border">
          {(["ask", "decide", "plan", "help"] as const).map((k, i) => (
            <li key={k} className="flex gap-4 py-4">
              <span className="stat w-6 shrink-0 text-lg text-accent-text" aria-hidden>{n.number(i + 1)}</span>
              <span className="text-[15px] leading-relaxed text-text">{t(`intro.how.${k}`)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm leading-relaxed text-secondary">{own ? t("intro.ownHonest") : t("intro.honest")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" loading={busy === "begin"} onClick={() => act("begin", { do: "begin" })}>
            {t("intro.cta")}
          </Button>
          {onStop ? <StopButton onStop={onStop} label={t("intro.skip")} /> : null}
        </div>
        {failed ? <Alert tone="critical" className="mt-5">{t("error")}</Alert> : null}
      </div>
    );

  const { scene } = v;
  return (
    <div ref={top} className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {v.step === "fresh" ? (
        <p className="mb-6 rounded-tile bg-accent-subtle px-4 py-3 text-[15px] leading-relaxed text-text">
          <span className="font-semibold">{t("fresh.title")}</span> {t("fresh.body")}
        </p>
      ) : null}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section aria-labelledby="stretch-title" className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow -mb-2 text-tertiary">
            {v.step === "scene" ? t("sceneOf", { n: n.number(v.number), max: n.number(v.maxScenes) }) : v.step === "fresh" ? t("fresh.eyebrow") : t("hints.eyebrow")} · {scene.place}
          </p>
          <h1 id="stretch-title" tabIndex={-1} className="text-[1.75rem] leading-tight text-text outline-none">{scene.title}</h1>
          <div className="reading flex flex-col gap-3 text-[15px] leading-relaxed text-text">
            {scene.scene.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <Asks scene={scene} locked={Boolean(scene.course) || (v.step === "hints" && !v.canTry)} busy={busy} onAsk={(id) => act(`ask:${id}`, { do: "ask", caseId: scene.caseId, id })} />
        </section>

        <div className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          {v.step === "hints" ? <Hints v={v} busy={busy} act={act} /> : null}
          {v.step !== "hints" || v.canTry ? (
            <Decision key={`${scene.caseId}:${v.step}:${v.at}:${scene.turn?.text ? "turn" : ""}`} v={v} scene={scene} busy={busy} act={act} />
          ) : null}
          {failed ? (
            <Alert tone="critical">
              {t("error")}
            </Alert>
          ) : null}
          {onStop ? <StopButton onStop={onStop} label={t("stop")} className="self-end" /> : null}
        </div>
      </div>
    </div>
  );
}

/** Stopping is always allowed, and asks once. */
function StopButton({ onStop, label, className }: { onStop: () => Promise<void>; label: string; className?: string }) {
  const t = useTranslations("stretch");
  const [sure, setSure] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  if (!sure)
    return (
      <Button variant="ghost" className={className} onClick={() => setSure(true)}>
        {label}
      </Button>
    );
  return (
    <span role="group" aria-label={t("stopSure")} className={cn("flex flex-wrap items-center gap-2 text-sm text-secondary", className)}>
      {t("stopSure")}
      <Button size="sm" variant="secondary" loading={busy} onClick={async () => { setBusy(true); await onStop(); }}>{t("stopYes")}</Button>
      <Button size="sm" variant="ghost" onClick={() => setSure(false)}>{t("stopNo")}</Button>
    </span>
  );
}

function Asks({ scene, locked, busy, onAsk }: { scene: StretchScene; locked: boolean; busy: string | null; onAsk: (id: string) => void }) {
  const t = useTranslations("stretch");
  const n = useNumbers();
  const off = locked || scene.asksLeft === 0;
  return (
    <section aria-labelledby="asks-h" className="mt-1 flex flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="asks-h" className="text-base font-semibold text-text">{t("asks.title")}</h2>
        <p className="shrink-0 text-sm text-secondary" aria-live="polite">{scene.course ? t("asks.closed") : t("asks.left", { count: scene.asksLeft, n: n.number(scene.asksLeft) })}</p>
      </div>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {scene.asks.map((q) => (
          <li key={q.id}>
            {q.a !== null ? (
              <div className="flex flex-col gap-1 py-3.5">
                <p className="text-sm font-medium text-secondary">{q.q}</p>
                <p className="text-[15px] leading-relaxed text-text">{q.a}</p>
              </div>
            ) : (
              <button
                type="button"
                disabled={off || Boolean(busy)}
                onClick={() => onAsk(q.id)}
                className="flex w-full items-center gap-3 py-3.5 text-start text-[15px] text-text transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-default disabled:text-tertiary"
              >
                <CircleHelp className={cn("size-4 shrink-0", off ? "text-tertiary" : "text-accent-text", busy === `ask:${q.id}` && "animate-pulse")} aria-hidden />
                <span className="flex-1">{q.q}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Hints({ v, busy, act }: { v: Extract<StretchView, { step: "hints" }>; busy: string | null; act: (key: string, a: StretchAction) => Promise<boolean> }) {
  const t = useTranslations("stretch");
  const n = useNumbers();
  const read = v.hints.length;
  const caseId = v.scene.caseId;
  return (
    <section aria-labelledby="hints-h" className="flex flex-col gap-4 rounded-tile border border-border bg-surface p-5 shadow-raised sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 id="hints-h" className="text-lg text-text">{read === 0 ? t("hints.title") : v.tried && !v.canTry && read < 4 ? t("hints.again") : t("hints.reading")}</h2>
        {read === 0 ? <p className="text-[15px] leading-relaxed text-secondary">{t("hints.body")}</p> : null}
      </div>
      {read ? (
        <ol className="flex flex-col gap-3" aria-live="polite">
          {v.hints.map((h) => <Hint key={h.n} h={h} last={h.n === read} label={t(`hints.kind.${h.n}`)} />)}
        </ol>
      ) : null}
      {!v.canTry ? (
        read < 4 ? (
          <Button size="lg" className="self-start" loading={busy === "hint"} onClick={() => act("hint", { do: "hint", caseId, n: read + 1 })}>
            <Lightbulb aria-hidden />
            {read === 0 ? t("hints.first") : read === 3 ? t("hints.model") : t("hints.next", { n: n.number(read + 1) })}
          </Button>
        ) : (
          <Button size="lg" className="self-start" loading={busy === "on"} onClick={() => act("on", { do: "on", caseId })}>
            {t("hints.on")}
            <ArrowRight className="flip-rtl" aria-hidden />
          </Button>
        )
      ) : null}
    </section>
  );
}

function Hint({ h, last, label }: { h: StretchHintView; last: boolean; label: string }) {
  const t = useTranslations("stretch");
  return (
    <li className={cn("flex flex-col gap-2 rounded-card p-4 text-[15px] leading-relaxed", last ? "bg-accent-subtle text-text" : "bg-surface-subtle text-secondary")}>
      <p className="text-sm font-semibold text-text">{label}</p>
      {h.n === 4 ? (
        <>
          {h.facts.map((f) => (
            <p key={f.q}><span className="text-secondary">{f.q}</span> {f.a}</p>
          ))}
          <p><span className="font-semibold">{h.course.text}</span> {h.course.why}</p>
          <ul className="flex flex-col gap-2 border-t border-border pt-3">
            {h.steps.map((s) => (
              <li key={s.text} className="flex gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-accent-text" aria-hidden />
                <span><span className="font-medium">{s.text}</span> <span className="text-secondary">{s.why}</span></span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-secondary">{t("hints.modelNote")}</p>
        </>
      ) : h.n === 3 ? (
        <>
          <p>{h.idea}</p>
          <p className="border-s-2 border-saffron ps-3 text-secondary">{h.example}</p>
        </>
      ) : (
        <p>{h.text}</p>
      )}
    </li>
  );
}

const optionClass = (checked: boolean, disabled: boolean) =>
  cn(
    "flex cursor-pointer items-start gap-3 rounded-card border bg-surface px-4 py-3 transition-colors duration-150 hover:border-border-strong has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
    checked ? "border-accent ring-1 ring-accent" : "border-border",
    disabled && "pointer-events-none opacity-60",
  );

function Decision({ v, scene, busy, act }: { v: Extract<StretchView, { scene: StretchScene }>; scene: StretchScene; busy: string | null; act: (key: string, a: StretchAction) => Promise<boolean> }) {
  return scene.course ? <Plan v={v} scene={scene} course={scene.course} busy={busy} act={act} /> : <Course v={v} scene={scene} busy={busy} act={act} />;
}

/** First the decision. The steps would give it away, so they appear only once it is made. */
function Course({ v, scene, busy, act }: { v: Extract<StretchView, { scene: StretchScene }>; scene: StretchScene; busy: string | null; act: (key: string, a: StretchAction) => Promise<boolean> }) {
  const t = useTranslations("stretch");
  const first = Boolean(scene.turn && !scene.turn.text);
  const [course, setCourse] = React.useState(v.step === "hints" ? v.previous.course : (scene.turn?.firstCourse ?? ""));
  const sending = busy === "course";
  return (
    <section className="flex min-w-0 flex-col gap-6 rounded-tile border border-border bg-surface p-5 shadow-raised sm:p-7">
      {scene.turn?.text ? <Turn text={scene.turn.text} /> : null}
      <fieldset className="flex flex-col gap-3" disabled={sending}>
        <legend className="mb-3 text-[17px] font-medium text-text">{first ? t("course.first") : scene.turn ? t("course.now") : t("course.title")}</legend>
        {scene.courses.map((o) => {
          const checked = course === o.id;
          return (
            <label key={o.id} className={optionClass(checked, sending)}>
              <input type="radio" className="sr-only" name={`course-${scene.caseId}`} value={o.id} checked={checked} onChange={() => setCourse(o.id)} />
              <span aria-hidden className={cn("mt-1 grid size-4 shrink-0 place-items-center rounded-full border", checked ? "border-accent bg-accent" : "border-border-strong")}>
                {checked ? <span className="size-1.5 rounded-full bg-accent-foreground" /> : null}
              </span>
              <span className="text-[15px] leading-relaxed text-text">{o.text}</span>
            </label>
          );
        })}
      </fieldset>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-secondary">{first ? t("course.firstNote") : t("course.lockNote")}</p>
        <Button size="lg" onClick={() => act("course", { do: "course", caseId: scene.caseId, id: course })} disabled={!course || sending} loading={sending}>
          {first ? t("next") : t("course.lock")}
        </Button>
      </div>
    </section>
  );
}

function Turn({ text }: { text: string }) {
  const t = useTranslations("stretch");
  return (
    <div className="rounded-card border border-warning/30 bg-warning-subtle p-4">
      <p className="text-sm font-semibold text-text">{t("turn")}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-text">{text}</p>
    </div>
  );
}

/** Then the plan for it: three steps, and the reason in their own words. */
function Plan({ v, scene, course, busy, act }: { v: Extract<StretchView, { scene: StretchScene }>; scene: StretchScene; course: string; busy: string | null; act: (key: string, a: StretchAction) => Promise<boolean> }) {
  const t = useTranslations("stretch");
  const n = useNumbers();
  const before = v.step === "hints" ? { steps: v.previous.steps, why: v.previous.why } : { steps: [], why: "" };
  const draftKey = `aalim:stretch:${scene.caseId}:${v.at}`;
  const [d, setD] = useDraft<{ steps: string[]; why: string }>(draftKey, before);
  const sending = busy === "answer";
  const full = d.steps.length >= scene.stepsToPick;
  const ready = d.steps.length === scene.stepsToPick && d.why.trim().length >= MIN_WHY;
  const heading = React.useRef<HTMLLegendElement>(null);
  React.useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const submit = async () => {
    if (await act("answer", { do: "answer", caseId: scene.caseId, at: v.at, steps: d.steps, why: d.why })) store.remove(draftKey);
  };

  return (
    <section className="flex min-w-0 flex-col gap-6 rounded-tile border border-border bg-surface p-5 shadow-raised sm:p-7">
      {scene.turn?.text ? <Turn text={scene.turn.text} /> : null}
      <div className="border-s-2 border-accent ps-4">
        <p className="text-sm text-secondary">{t("course.decided")}</p>
        <p className="mt-0.5 text-[15px] font-medium leading-relaxed text-text">{scene.courses.find((o) => o.id === course)?.text}</p>
      </div>
      <fieldset className="flex flex-col gap-2" disabled={sending}>
        <legend ref={heading} tabIndex={-1} className="mb-3 flex w-full items-baseline justify-between gap-3 outline-none">
          <span className="text-[17px] font-medium text-text">{t("steps.title", { n: n.number(scene.stepsToPick) })}</span>
          <span className="shrink-0 text-sm text-secondary" aria-live="polite">{t("steps.count", { n: n.number(d.steps.length), max: n.number(scene.stepsToPick) })}</span>
        </legend>
        {scene.steps.map((o) => {
          const checked = d.steps.includes(o.id);
          return (
            <label key={o.id} className={cn(optionClass(checked, sending), !checked && full && "cursor-default opacity-60")}>
              <input
                type="checkbox"
                className="sr-only"
                name={`steps-${scene.caseId}`}
                value={o.id}
                checked={checked}
                disabled={!checked && full}
                onChange={() => setD((x) => ({ ...x, steps: checked ? x.steps.filter((i) => i !== o.id) : [...x.steps, o.id] }))}
              />
              <span aria-hidden className={cn("mt-1 grid size-4 shrink-0 place-items-center rounded-[5px] border", checked ? "border-accent bg-accent text-accent-foreground" : "border-border-strong")}>
                {checked ? <Check className="size-3" strokeWidth={3} /> : null}
              </span>
              <span className="text-[15px] leading-relaxed text-text">{o.text}</span>
            </label>
          );
        })}
      </fieldset>
      <Field label={t("why.label")} hint={t("why.hint")}>
        {({ id, describedBy }) => <Textarea id={id} aria-describedby={describedBy} dir="auto" value={d.why} disabled={sending} maxLength={4000} onChange={(e) => setD((x) => ({ ...x, why: e.target.value }))} className="min-h-24" />}
      </Field>
      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <p className="text-sm text-secondary">{ready ? "" : t("notReady", { n: n.number(scene.stepsToPick) })}</p>
        <Button size="lg" onClick={submit} disabled={!ready} loading={sending}>
          {v.step === "hints" ? t("tryAgain") : t("send")}
        </Button>
      </div>
    </section>
  );
}
