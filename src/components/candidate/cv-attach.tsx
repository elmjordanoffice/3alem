"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { useNumbers } from "@/components/providers";

/**
 * The candidate's CV, optional (D-084). Upload a file or paste the text; the
 * first questions are then about the person's own work. Nothing is saved
 * until they start: the text travels with the start request.
 */
export function CvAttach({ token, value, onChange }: { token?: string; value: string; onChange: (text: string) => void }) {
  const t = useTranslations("candidate.landing.cv");
  const n = useNumbers();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [state, setState] = React.useState<"idle" | "reading" | "error">("idle");
  const [error, setError] = React.useState<string>("");
  const [pasting, setPasting] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  const upload = async (file: File) => {
    if (!token) return;
    setState("reading");
    const body = new FormData();
    body.append("file", file);
    const r = (await fetch(`/api/a/${encodeURIComponent(token)}/cv`, { method: "POST", body })
      .then((x) => x.json())
      .catch(() => null)) as { ok?: boolean; text?: string; error?: string } | null;
    if (!r?.ok || !r.text) {
      setError(t(`errors.${r?.error === "too_large" || r?.error === "unsupported" || r?.error === "empty" ? r.error : "unreadable"}`));
      setState("error");
      return;
    }
    setFileName(file.name);
    onChange(r.text);
    setState("idle");
  };

  const clear = () => {
    onChange("");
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
            {t("title")}
          </h2>
          <p className="text-sm leading-relaxed text-secondary">{t("body")}</p>
        </div>
      </div>

      {words > 0 && !pasting ? (
        <div className="flex items-center justify-between gap-3 rounded-control bg-accent-subtle px-3 py-2.5 text-sm text-accent-text" role="status">
          <span className="min-w-0 truncate">{fileName ? t("addedFile", { name: fileName, words: n.number(words) }) : t("added", { words: n.number(words) })}</span>
          <button type="button" onClick={clear} className="inline-flex shrink-0 items-center gap-1 font-medium underline-offset-4 hover:underline">
            <X className="size-3.5" aria-hidden />
            {t("remove")}
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {token ? (
            <>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                className="sr-only"
                tabIndex={-1}
                onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
                aria-label={t("upload")}
              />
              <Button type="button" variant="secondary" size="sm" loading={state === "reading"} onClick={() => fileRef.current?.click()}>
                <Upload aria-hidden />
                {t("upload")}
              </Button>
            </>
          ) : null}
          {!pasting ? (
            <Button type="button" variant="ghost" size="sm" onClick={() => setPasting(true)}>
              {t("paste")}
            </Button>
          ) : null}
        </div>
      )}

      {pasting ? (
        <div className="flex flex-col gap-2">
          <Textarea value={value} onChange={(e) => onChange(e.target.value.slice(0, 40_000))} placeholder={t("placeholder")} className="min-h-32 text-sm" aria-label={t("title")} dir="auto" />
          <Button type="button" variant="secondary" size="sm" className="self-start" onClick={() => setPasting(false)} disabled={words === 0}>
            {t("done")}
          </Button>
        </div>
      ) : null}
      {state === "error" ? (
        <p className="text-sm text-critical" role="alert">
          {error}
        </p>
      ) : null}
      <p className="text-xs leading-relaxed text-tertiary">{t("privacy")}</p>
    </section>
  );
}
