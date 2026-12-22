"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, FileText, Upload } from "lucide-react";
import { CV_ACCEPT } from "@/lib/hire/cv-upload";
import { useSlow } from "@/lib/use-slow";
import { saveStartAction } from "@/app/actions/grow";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

type Work = "manager" | "engineer" | "sales" | "founder" | "hr" | "freelancer" | "student" | "other";
type Years = "0-2" | "2-5" | "5-10" | "10+";
type Goal = "better" | "promotion" | "lead" | "change" | "interviews";

const WORK: Work[] = ["manager", "engineer", "sales", "founder", "hr", "freelancer", "student", "other"];
const YEARS: Years[] = ["0-2", "2-5", "5-10", "10+"];
const GOALS: Goal[] = ["better", "promotion", "lead", "change", "interviews"];

export interface QuickStartValues {
  work: Work | null;
  title: string;
  years: Years | null;
  goal: Goal | null;
  strengths: string[];
  focus: string[];
}

/**
 * The quick start: four short questions, mostly one tap each. Who you are,
 * what you want, what you're good at, what you want to work on. A CV is
 * optional and only suggests strengths.
 */
export function QuickStart({ areas, roleFocus, initial, edit }: { areas: string[]; roleFocus: Record<Work, string[]>; initial: QuickStartValues | null; edit: boolean }) {
  const t = useTranslations("grow.quick");
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [v, setV] = React.useState<QuickStartValues>(initial ?? { work: null, title: "", years: null, goal: null, strengths: [], focus: [] });
  const [fromCv, setFromCv] = React.useState<string[]>([]);
  const [cvText, setCvText] = React.useState("");
  const [scanned, setScanned] = React.useState(false);
  const [cvOpen, setCvOpen] = React.useState(false);
  const [cvState, setCvState] = React.useState<"idle" | "reading" | "error" | "read">("idle");
  const slow = useSlow(cvState === "reading");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const steps = 4;

  React.useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step]);

  const toggle = (key: "strengths" | "focus", area: string, max: number) =>
    setV((x) => {
      const has = x[key].includes(area);
      if (has) return { ...x, [key]: x[key].filter((a) => a !== area) };
      if (x[key].length >= max) return key === "focus" ? { ...x, focus: [...x.focus.slice(1), area] } : x;
      return { ...x, [key]: [...x[key], area] };
    });

  // What the CV shows becomes suggested strengths; it fills the title and years only if they're empty.
  type Career = { titles: string[]; years: number | null; shows: string[] };
  const applyCv = (c: Career) => {
    const shows = c.shows.filter((a) => areas.includes(a));
    setFromCv(shows);
    setCvState("read");
    setV((x) => ({
      ...x,
      strengths: [...new Set([...x.strengths, ...shows])].slice(0, 3),
      title: x.title || c.titles[0] || "",
      years: x.years ?? (c.years == null ? null : c.years < 2 ? "0-2" : c.years < 5 ? "2-5" : c.years < 10 ? "5-10" : "10+"),
    }));
  };
  const readText = async (text: string) => {
    if (text.trim().length < 40) return;
    setCvState("reading");
    const r = await fetch("/api/grow/cv", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) }).then((x) => x.json()).catch(() => null);
    if (r?.ok) applyCv(r.career);
    else setCvState("error");
  };
  const upload = async (file: File) => {
    setCvState("reading");
    const body = new FormData();
    body.append("file", file);
    const r = await fetch("/api/grow/cv", { method: "POST", body }).then((x) => x.json()).catch(() => null);
    if (!r?.ok) return setCvState("error");
    setCvText(r.text ?? "");
    setScanned(Boolean(r.scanned));
    applyCv(r.career);
  };

  // Suggested focus: what this kind of work needs most, minus what they're already good at.
  const suggested = (roleFocus[v.work ?? "other"] ?? []).filter((a) => !v.strengths.includes(a)).slice(0, 3);
  const goNext = () => {
    // Arriving at the last step with nothing picked: start from the two suggestions.
    if (step === 2 && v.focus.length === 0) setV((x) => ({ ...x, focus: suggested.slice(0, 2) }));
    setStep((s) => s + 1);
  };

  const canNext = step === 0 ? Boolean(v.work && v.years) : step === 1 ? Boolean(v.goal) : step === 2 ? true : v.focus.length > 0;

  const submit = async () => {
    if (!v.work || !v.years || !v.goal || !v.focus.length) return;
    setPending(true);
    setError(false);
    const res = await saveStartAction({
      work: v.work,
      title: v.title.trim() || undefined,
      years: v.years,
      goal: v.goal,
      strengths: v.strengths,
      focus: v.focus,
      cvText: cvText.trim() || null,
      goalLabel: t(`goal.${v.goal}`),
      workLabel: t(`work.${v.work}`),
    });
    if (!res.ok) {
      setPending(false);
      return setError(true);
    }
    router.push(edit ? "/app/grow" : "/app/grow/check");
    router.refresh();
  };

  const chip = (selected: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-2 rounded-control border px-4 text-sm font-medium transition-colors",
      selected ? "border-accent bg-accent text-accent-foreground" : "border-border-strong bg-surface text-text hover:bg-surface-subtle",
    );

  const areaGrid = (key: "strengths" | "focus", max: number) => (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {areas.map((a) => {
        const on = v[key].includes(a);
        return (
          <button
            key={a}
            type="button"
            role="checkbox"
            aria-checked={on}
            onClick={() => toggle(key, a, max)}
            className={cn(
              "flex min-h-[72px] items-start gap-3 rounded-tile border p-4 text-start transition-colors",
              on ? "border-accent bg-accent-subtle" : "border-border bg-surface hover:bg-surface-subtle",
            )}
          >
            <span className={cn("mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border", on ? "border-accent bg-accent text-accent-foreground" : "border-border-strong")} aria-hidden>
              {on ? <Check className="size-3.5" strokeWidth={3} /> : null}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-text">
                {t(`area.${a}.name` as "area.communication.name")}
                {key === "strengths" && fromCv.includes(a) ? <span className="rounded-full bg-surface-sunken px-2 py-0.5 text-[11px] font-medium text-secondary">{t("fromCv")}</span> : null}
                {key === "focus" && suggested.includes(a) ? <span className="rounded-full bg-surface-sunken px-2 py-0.5 text-[11px] font-medium text-secondary">{t("suggested")}</span> : null}
              </span>
              <span className="mt-0.5 block text-sm text-secondary">{t(`area.${a}.hint` as "area.communication.hint")}</span>
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="flex w-full max-w-2xl flex-col">
      <div className="mb-8 flex items-center gap-3" aria-hidden>
        {Array.from({ length: steps }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= step ? "bg-accent" : "bg-surface-sunken")} />
        ))}
      </div>
      <p className="eyebrow text-tertiary">{t("stepOf", { n: step + 1, total: steps })}</p>

      {step === 0 ? (
        <section className="mt-2 flex flex-col gap-7">
          <div>
            <h1 className="text-[1.75rem] leading-tight text-text sm:text-[2rem]">{t("q.work")}</h1>
            <div role="radiogroup" aria-label={t("q.work")} className="mt-4 flex flex-wrap gap-2">
              {WORK.map((w) => (
                <button key={w} type="button" role="radio" aria-checked={v.work === w} onClick={() => setV((x) => ({ ...x, work: w }))} className={chip(v.work === w)}>
                  {t(`work.${w}`)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-base font-semibold text-text">{t("q.years")}</h2>
            <div role="radiogroup" aria-label={t("q.years")} className="mt-3 flex flex-wrap gap-2">
              {YEARS.map((y) => (
                <button key={y} type="button" role="radio" aria-checked={v.years === y} onClick={() => setV((x) => ({ ...x, years: y }))} className={chip(v.years === y)}>
                  {t(`years.${y}`)}
                </button>
              ))}
            </div>
          </div>
          <label className="flex max-w-md flex-col gap-2">
            <span className="text-base font-semibold text-text">
              {t("q.title")} <span className="font-normal text-tertiary">{t("optional")}</span>
            </span>
            <Input value={v.title} onChange={(e) => setV((x) => ({ ...x, title: e.target.value }))} placeholder={t("titlePlaceholder")} maxLength={120} dir="auto" />
          </label>
        </section>
      ) : null}

      {step === 1 ? (
        <section className="mt-2">
          <h1 ref={headingRef} tabIndex={-1} className="text-[1.75rem] leading-tight text-text outline-none sm:text-[2rem]">{t("q.goal")}</h1>
          <div role="radiogroup" aria-label={t("q.goal")} className="mt-5 flex flex-col gap-2.5">
            {GOALS.map((g) => (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={v.goal === g}
                onClick={() => setV((x) => ({ ...x, goal: g }))}
                className={cn("flex min-h-14 items-center justify-between gap-3 rounded-tile border px-5 text-start text-[15px] font-medium transition-colors", v.goal === g ? "border-accent bg-accent-subtle text-text" : "border-border bg-surface text-text hover:bg-surface-subtle")}
              >
                {t(`goal.${g}`)}
                {v.goal === g ? <Check className="size-4 text-accent-text" aria-hidden /> : null}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="mt-2 flex flex-col gap-5">
          <div>
            <h1 ref={headingRef} tabIndex={-1} className="text-[1.75rem] leading-tight text-text outline-none sm:text-[2rem]">{t("q.strengths")}</h1>
            <p className="mt-2 text-[15px] text-secondary">{t("q.strengthsHint")}</p>
          </div>
          {areaGrid("strengths", 3)}
          <div className="rounded-tile bg-surface-subtle p-4">
            {!cvOpen ? (
              <button type="button" onClick={() => setCvOpen(true)} className="flex w-full items-center gap-3 text-start">
                <FileText className="size-5 shrink-0 text-secondary" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-text">{t("cv.title")}</span>
                  <span className="block text-sm text-secondary">{t("cv.body")}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-tertiary rtl:rotate-180" aria-hidden />
              </button>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-text">{t("cv.title")}</p>
                  <input ref={fileRef} type="file" accept={CV_ACCEPT} className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} aria-label={t("cv.upload")} />
                  <Button type="button" variant="secondary" size="sm" loading={cvState === "reading"} onClick={() => fileRef.current?.click()}>
                    <Upload aria-hidden />
                    {t("cv.upload")}
                  </Button>
                </div>
                <Textarea value={cvText} onChange={(e) => setCvText(e.target.value)} onBlur={(e) => readText(e.target.value)} placeholder={t("cv.placeholder")} className="min-h-28 text-sm" aria-label={t("cv.title")} dir="auto" />
                {scanned && cvText ? <p className="text-sm text-secondary">{t("cv.scanNote")}</p> : null}
                {slow ? <p className="text-sm text-secondary" role="status">{t("cv.slow")}</p> : null}
                {cvState === "error" ? <p className="text-sm text-critical">{t("cv.error")}</p> : null}
                {cvState === "read" ? <p className="text-sm text-secondary">{fromCv.length ? t("cv.found", { n: fromCv.length }) : t("cv.none")}</p> : null}
                <p className="text-xs text-tertiary">{t("cv.private")}</p>
              </div>
            )}
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="mt-2 flex flex-col gap-5">
          <div>
            <h1 ref={headingRef} tabIndex={-1} className="text-[1.75rem] leading-tight text-text outline-none sm:text-[2rem]">{t("q.focus")}</h1>
            <p className="mt-2 text-[15px] text-secondary">{t("q.focusHint")}</p>
          </div>
          {areaGrid("focus", 3)}
        </section>
      ) : null}

      {error ? (
        <Alert tone="critical" className="mt-6">
          {t("error")}
        </Alert>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-3">
        {step > 0 ? (
          <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft className="rtl:rotate-180" aria-hidden />
            {t("back")}
          </Button>
        ) : (
          <span />
        )}
        {step < steps - 1 ? (
          <Button type="button" size="lg" disabled={!canNext} onClick={goNext}>
            {step === 2 && !v.strengths.length ? t("skip") : t("next")}
            <ArrowRight className="rtl:rotate-180" aria-hidden />
          </Button>
        ) : (
          <Button type="button" size="lg" disabled={!canNext} loading={pending} onClick={submit}>
            {edit ? t("save") : t("finish")}
            <ArrowRight className="rtl:rotate-180" aria-hidden />
          </Button>
        )}
      </div>
      <p className="mt-6 text-xs text-tertiary">{t("private")}</p>
    </div>
  );
}
