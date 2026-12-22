"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useNumbers } from "@/components/providers";
import { countWords, CV_ACCEPT, cvDirection, cvReadError } from "@/lib/hire/cv-upload";
import { useSlow } from "@/lib/use-slow";

/** What the start request needs to know about the CV. */
export interface CvValue {
  text: string;
  /** Read from a scan or a photo (D-094). */
  scanned: boolean;
  /** `text` is the invitation's scan with the person's corrections, not another CV. */
  fixes: boolean;
}
export const NO_CV: CvValue = { text: "", scanned: false, fixes: false };

/**
 * The candidate's CV, optional (D-084). Upload a file or paste the text; the
 * first questions are then about the person's own work. Nothing is saved
 * until they start: the text travels with the start request.
 *
 * When the organisation added a CV with the invitation (`invited`, D-093), the
 * person sees exactly what would be read, and can use their own copy instead
 * or start without one.
 *
 * A scan or a photo is read on our server and can be misread (D-094), so its
 * text is shown in a box the person can correct, whoever added it.
 */
export function CvAttach({
  token,
  value,
  onChange,
  invited,
}: {
  token?: string;
  value: CvValue;
  onChange: (cv: CvValue) => void;
  invited?: { org: string; text: string; scanned: boolean; keep: boolean; onKeep: (keep: boolean) => void };
}) {
  const t = useTranslations("candidate.landing.cv");
  const n = useNumbers();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [state, setState] = React.useState<"idle" | "reading" | "error">("idle");
  const [error, setError] = React.useState<string>("");
  const [pasting, setPasting] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [reading, setReading] = React.useState(false);
  const slow = useSlow(state === "reading");
  const words = countWords(value.text);
  // A scan stays open while it is corrected, even if everything in it is deleted.
  const own = (words > 0 || value.scanned) && !pasting && !value.fixes;
  // What would be read from the invitation: the organisation's text, or the person's corrected version of it.
  const invitedText = invited ? (value.fixes ? value.text : invited.text) : "";

  const upload = async (file: File) => {
    if (!token) return;
    setState("reading");
    setError("");
    const body = new FormData();
    body.append("file", file);
    const r = (await fetch(`/api/a/${encodeURIComponent(token)}/cv`, { method: "POST", body })
      .then((x) => x.json())
      .catch(() => null)) as { ok?: boolean; text?: string; scanned?: boolean; error?: string } | null;
    if (!r?.ok || !r.text) {
      setError(t(`errors.${cvReadError(r?.error)}`));
      setState("error");
      return;
    }
    setFileName(file.name);
    onChange({ text: r.text, scanned: Boolean(r.scanned), fixes: false });
    setState("idle");
  };

  const clear = () => {
    onChange(NO_CV);
    setFileName(null);
    setPasting(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <section aria-labelledby="cv-title" className="flex flex-col gap-3 border-t border-border pt-5">
      <div className="flex items-start gap-3">
        <FileText className="mt-0.5 size-[18px] shrink-0 text-accent-text" strokeWidth={1.75} aria-hidden />
        <div className="flex flex-col gap-1">
          <h2 id="cv-title" className="text-[15px] font-semibold text-text">
            {t(invited ? "titleInvited" : "title")}
          </h2>
          <p className="text-sm leading-relaxed text-secondary">{invited ? t("bodyInvited", { org: invited.org }) : t("body")}</p>
        </div>
      </div>

      {own ? (
        <>
          <div className="flex items-center justify-between gap-3 rounded-control bg-accent-subtle px-3 py-2.5 text-sm text-accent-text" role="status">
            <span className="min-w-0 truncate">{fileName ? t("addedFile", { name: fileName, words: n.number(words) }) : t("added", { words: n.number(words) })}</span>
            <button type="button" onClick={clear} className="inline-flex shrink-0 items-center gap-1 font-medium underline-offset-4 hover:underline">
              <X className="size-3.5" aria-hidden />
              {t("remove")}
            </button>
          </div>
          {value.scanned ? <ScanText text={value.text} onChange={(text) => onChange({ ...value, text })} /> : null}
        </>
      ) : (
        <>
          {invited && !pasting ? (
            <div className={cn("flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-control px-3 py-2.5 text-sm", invited.keep ? "bg-accent-subtle text-accent-text" : "bg-surface-subtle text-secondary")} role="status">
              <span className="min-w-0">{invited.keep ? t(value.fixes ? "invitedFixed" : "invitedAdded", { org: invited.org, words: n.number(countWords(invitedText)) }) : t("withoutOn")}</span>
              {invited.keep ? (
                <button type="button" onClick={() => setReading((x) => !x)} aria-expanded={reading} className="shrink-0 font-medium underline-offset-4 hover:underline">
                  {t(reading ? "hideText" : invited.scanned ? "checkText" : "seeText")}
                </button>
              ) : (
                <button type="button" onClick={() => invited.onKeep(true)} className="shrink-0 font-medium text-accent-text underline-offset-4 hover:underline">
                  {t("useIt")}
                </button>
              )}
            </div>
          ) : null}
          {invited?.keep && invited.scanned && !reading && !pasting && !value.fixes ? <p className="text-sm leading-relaxed text-secondary">{t("scanNote")}</p> : null}
          {invited?.keep && invited.scanned && reading && !pasting ? (
            <>
              {/* Back to the organisation's own words means nothing was corrected. */}
              <ScanText text={invitedText} onChange={(text) => onChange(text === invited.text ? NO_CV : { text, scanned: true, fixes: true })} />
              {value.fixes ? (
                <Button type="button" variant="ghost" size="sm" className="self-start" onClick={() => onChange(NO_CV)}>
                  {t("undoFixes")}
                </Button>
              ) : null}
            </>
          ) : null}
          {invited?.keep && !invited.scanned && reading && !pasting ? (
            <div tabIndex={0} role="region" aria-label={t("textLabel")} dir={cvDirection(invited.text)} className="max-h-56 overflow-y-auto whitespace-pre-line rounded-control border border-border bg-surface-subtle p-3 text-xs leading-relaxed text-secondary focus-visible:outline-2 focus-visible:outline-focus">
              {invited.text}
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            {token ? (
              <>
                <input
                  ref={fileRef}
                  type="file"
                  accept={CV_ACCEPT}
                  className="sr-only"
                  tabIndex={-1}
                  onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
                  aria-label={t(invited ? "newer" : "upload")}
                />
                <Button type="button" variant="secondary" size="sm" loading={state === "reading"} onClick={() => fileRef.current?.click()}>
                  <Upload aria-hidden />
                  {t(invited ? "newer" : "upload")}
                </Button>
              </>
            ) : null}
            {!pasting ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => (onChange(NO_CV), setFileName(null), setPasting(true))}>
                {t("paste")}
              </Button>
            ) : null}
            {invited?.keep && !pasting ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => (invited.onKeep(false), setReading(false), onChange(NO_CV))}>
                {t("without")}
              </Button>
            ) : null}
          </div>
          {token && !invited && !pasting ? <p className="text-xs text-secondary">{t("types")}</p> : null}
        </>
      )}

      {pasting ? (
        <div className="flex flex-col gap-2">
          <Textarea value={value.text} onChange={(e) => onChange({ text: e.target.value.slice(0, 40_000), scanned: false, fixes: false })} placeholder={t("placeholder")} className="min-h-32 text-sm" aria-label={t("title")} dir="auto" />
          <Button type="button" variant="secondary" size="sm" className="self-start" onClick={() => setPasting(false)} disabled={words === 0}>
            {t("done")}
          </Button>
        </div>
      ) : null}
      {slow ? (
        <p className="text-sm text-secondary" role="status">
          {t("slow")}
        </p>
      ) : null}
      {state === "error" ? (
        <p className="text-sm text-critical" role="alert">
          {error}
        </p>
      ) : null}
      <p className="text-xs leading-relaxed text-tertiary">
        {t("privacy")}
        {invited ? ` ${t("seen", { org: invited.org })}` : null}
      </p>
    </section>
  );
}

/** The text read from a scan, open for corrections. */
function ScanText({ text, onChange }: { text: string; onChange: (text: string) => void }) {
  const t = useTranslations("candidate.landing.cv");
  const id = React.useId();
  // Set once: the box must not turn around while someone types in it.
  const [dir] = React.useState(() => cvDirection(text));
  return (
    <div className="flex flex-col gap-2">
      <p id={id} className="text-sm leading-relaxed text-secondary">
        {t("scanNote")}
        {text.includes("[?]") ? ` ${t("gapNote")}` : null}
      </p>
      <Textarea value={text} onChange={(e) => onChange(e.target.value.slice(0, 40_000))} aria-label={t("scanLabel")} aria-describedby={id} dir={dir} className="min-h-64 text-sm leading-relaxed" />
    </div>
  );
}
