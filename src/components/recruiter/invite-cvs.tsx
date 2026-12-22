"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { FileText, Loader2, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNumbers } from "@/components/providers";
import { MAX_CVS } from "@/lib/hire/cv-limits";
import { CV_ACCEPT, countWords, readCvFile, type CvReadError } from "@/lib/hire/cv-upload";
import { useSlow } from "@/lib/use-slow";
import { cn } from "@/lib/utils";

export interface CvRow {
  id: string;
  file: string;
  state: "reading" | "ready" | "error";
  error?: CvReadError;
  name: string;
  email: string;
  text: string | null;
  /** Read from a scan or a photo (D-094). */
  scanned?: boolean;
}

export const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

/** What still has to be fixed before a row can be invited. */
export function rowProblem(row: CvRow, rows: CvRow[]): "noEmail" | "badEmail" | "sameEmail" | null {
  const email = row.email.trim().toLowerCase();
  if (row.state === "reading") return null;
  if (!email) return "noEmail";
  if (!validEmail(email)) return "badEmail";
  return rows.find((r) => r.email.trim().toLowerCase() === email) !== row ? "sameEmail" : null;
}

/** Invite people from their CVs (D-093): the name and email are read from each file and stay editable. */
export function InviteCvs({ rows, setRows, showProblems }: { rows: CvRow[]; setRows: React.Dispatch<React.SetStateAction<CvRow[]>>; showProblems: boolean }) {
  const t = useTranslations("invite.cvs");
  const n = useNumbers();
  const [over, setOver] = React.useState(false);
  const [cut, setCut] = React.useState(false);
  const slow = useSlow(rows.some((r) => r.state === "reading"), 6000);
  const patch = (id: string, p: Partial<CvRow>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...p } : r)));

  const add = async (files: File[]) => {
    const room = Math.max(0, MAX_CVS - rows.length);
    setCut(files.length > room);
    const batch = files.slice(0, room).map((file) => ({ file, id: crypto.randomUUID() }));
    setRows((all) => [...all, ...batch.map(({ file, id }): CvRow => ({ id, file: file.name, state: "reading", name: "", email: "", text: null }))]);
    // Three at a time: quick, without holding up the server.
    const queue = [...batch];
    const work = async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const r = await readCvFile(next.file);
        patch(next.id, r.ok ? { state: "ready", name: r.name ?? "", email: r.email ?? "", text: r.text, scanned: r.scanned } : { state: "error", error: r.error });
      }
    };
    await Promise.all([work(), work(), work()]);
  };

  return (
    <div className="flex flex-col gap-3">
      <label
        onDragOver={(e) => (e.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          void add([...e.dataTransfer.files]);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-card border border-dashed border-border-strong text-center text-sm hover:bg-surface-subtle has-focus-visible:outline-2 has-focus-visible:outline-focus",
          rows.length ? "p-4" : "p-8",
          over && "border-accent bg-accent-subtle",
        )}
      >
        <span className="flex items-center gap-2 font-medium text-text">
          <Upload className="size-4 text-accent-text" aria-hidden />
          {rows.length ? t("more") : t("choose")}
        </span>
        {rows.length ? null : <span className="text-xs text-secondary">{t("types", { max: n.number(MAX_CVS) })}</span>}
        <input
          type="file"
          multiple
          accept={CV_ACCEPT}
          className="sr-only"
          onChange={(e) => {
            void add([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </label>
      {cut ? <p className="text-xs text-warning" role="status">{t("tooMany", { max: n.number(MAX_CVS) })}</p> : null}

      {rows.length ? (
        <ul className="flex max-h-[min(24rem,44vh)] flex-col divide-y divide-border overflow-y-auto rounded-tile border border-border">
          {rows.map((r) => {
            const problem = rowProblem(r, rows);
            // A missing address is said at once, since only the recruiter can fill it; the rest when they try to send.
            const shown = problem === "noEmail" && r.state !== "reading" ? problem : showProblems || (problem === "sameEmail" && r.email) ? problem : null;
            return (
              <li key={r.id} className="flex flex-col gap-2 p-3">
                <div className="flex items-center gap-2 text-sm">
                  {r.state === "reading" ? <Loader2 className="size-4 shrink-0 animate-spin text-tertiary motion-reduce:animate-none" aria-hidden /> : <FileText className="size-4 shrink-0 text-tertiary" aria-hidden />}
                  <span className="min-w-0 truncate text-text" dir="auto">{r.file}</span>
                  <span className="shrink-0 text-xs text-secondary" role="status">
                    {r.state === "reading" ? t("reading") : r.state === "ready" ? t("read", { words: n.number(countWords(r.text ?? "")) }) : null}
                  </span>
                  <button type="button" onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))} aria-label={t("remove", { file: r.file })} className="ms-auto grid size-7 shrink-0 place-items-center rounded-control text-tertiary hover:bg-surface-subtle hover:text-text focus-visible:outline-2 focus-visible:outline-focus">
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
                {r.scanned ? <p className="text-xs text-secondary">{t("fromScan")}</p> : null}
                {r.state === "error" ? <p className="text-xs text-critical">{t(`errors.${r.error ?? "unreadable"}`)} {t("stillInvite")}</p> : null}
                {r.state === "reading" ? null : (
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Input value={r.name} onChange={(e) => patch(r.id, { name: e.target.value })} placeholder={t("name")} aria-label={t("nameFor", { file: r.file })} dir={r.name ? "auto" : undefined} maxLength={120} />
                    <div className="flex flex-col gap-1">
                      <Input type="email" value={r.email} onChange={(e) => patch(r.id, { email: e.target.value })} placeholder={t("email")} aria-label={t("emailFor", { file: r.file })} aria-invalid={shown ? true : undefined} aria-describedby={shown ? `${r.id}-p` : undefined} dir={r.email ? "ltr" : undefined} maxLength={254} />
                      {shown ? <p id={`${r.id}-p`} className="text-xs text-critical">{t(`problems.${shown}`)}</p> : null}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
      {slow ? <p className="text-xs text-secondary" role="status">{t("slow")}</p> : null}
      <p className="text-xs leading-relaxed text-secondary">{t("note")}</p>
    </div>
  );
}
