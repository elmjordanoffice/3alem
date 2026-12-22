"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { closeExperimentAction } from "@/app/actions/grow";
import { Button } from "@/components/ui/button";
import { unquote } from "@/lib/text/quotes";
import { Textarea } from "@/components/ui/input";

/** The one thing being tried at work, and a short debrief once it's done. */
export function ExperimentCard({ id, title, text }: { id: string; title: string; text: string }) {
  const t = useTranslations("grow.home.experiment");
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState("");
  const [failed, setFailed] = React.useState(false);
  const [busy, start] = React.useTransition();
  const close = (tried: boolean) =>
    start(async () => {
      const r = await closeExperimentAction({ id, tried, note: tried ? note : "" }).catch(() => ({ ok: false }));
      setFailed(!r.ok);
    });
  return (
    <section aria-labelledby="exp-h" className="mb-12 rounded-card bg-surface p-6 shadow-card sm:p-8">
      <h2 id="exp-h" className="text-xl font-bold tracking-[-0.015em] text-text">
        {t("title")}
      </h2>
      <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-text">{text}</p>
      <p className="mt-2 text-sm text-secondary">{t("from", { title: unquote(title) })}</p>
      {open ? (
        <form
          className="mt-6 max-w-[62ch]"
          onSubmit={(e) => {
            e.preventDefault();
            close(true);
          }}
        >
          <label htmlFor="exp-note" className="text-[15px] font-semibold text-text">
            {t("what")}
          </label>
          <p id="exp-hint" className="mt-1 text-sm text-secondary">
            {t("whatHint")}
          </p>
          <Textarea id="exp-note" aria-describedby="exp-hint" autoFocus rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className="mt-3" />
          <div className="mt-4 flex flex-wrap gap-3">
            <Button type="submit" loading={busy}>
              {t("save")}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
              {t("back")}
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => setOpen(true)}>{t("tried")}</Button>
          <Button variant="ghost" onClick={() => close(false)} loading={busy}>
            {t("drop")}
          </Button>
        </div>
      )}
      {failed ? (
        <p className="mt-3 text-sm text-critical" role="alert">
          {t("failed")}
        </p>
      ) : null}
    </section>
  );
}
