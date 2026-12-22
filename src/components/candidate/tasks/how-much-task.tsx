"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useNumbers } from "@/components/providers";
import { useDraft } from "../hooks";
import type { TaskProps } from "./types";

const POSITIONS = [1, 2, 3, 4, 5] as const;

/** "How far would you go?": two opposite ways to act, five positions between them (D-089). */
export function HowMuchTask({ itemId, content, onChange, onSaveState, disabled }: TaskProps) {
  const t = useTranslations("candidate.tasks.howMuch");
  const n = useNumbers();
  const list = content.task.howMuch!.situations;
  const [picks, setPicks] = useDraft<Record<string, number>>(`aalim:draft:${itemId}:MAIN`, {}, onSaveState);
  React.useEffect(() => {
    onChange(list.every((s) => picks[s.id]) ? { kind: "how_much", picks } : null);
  }, [picks, list, onChange]);
  return (
    <ol className="flex flex-col divide-y divide-border">
      {list.map((s, i) => {
        const at = picks[s.id];
        const words = (p: number) => (p === 3 ? t("both") : t(p === 1 || p === 5 ? "all" : "mostly", { side: p < 3 ? s.left : s.right }));
        return (
          <li key={s.id} className="py-6 first:pt-0 last:pb-0">
            <fieldset disabled={disabled} className="min-w-0">
              <legend className="reading text-[15px] leading-relaxed text-text" dir="auto">
                <span className="me-2 text-tertiary tabular">{n.number(i + 1)}</span>
                {s.text}
              </legend>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                <p className={cn("text-sm leading-snug transition-colors", at && at < 3 ? "font-medium text-text" : "text-secondary")} dir="auto">{s.left}</p>
                <p className={cn("text-end text-sm leading-snug transition-colors", at && at > 3 ? "font-medium text-text" : "text-secondary")} dir="auto">{s.right}</p>
                <div role="radiogroup" aria-label={t("label")} className="relative col-span-2 flex items-center justify-between">
                  <span className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-border-strong" aria-hidden />
                  {POSITIONS.map((p) => (
                    <label key={p} className="relative grid size-11 cursor-pointer place-items-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus">
                      <input type="radio" className="sr-only" name={`hm-${itemId}-${s.id}`} checked={at === p} onChange={() => setPicks((x) => ({ ...x, [s.id]: p }))} aria-label={words(p)} />
                      <span
                        aria-hidden
                        className={cn(
                          "rounded-full border bg-surface transition-colors",
                          p === 1 || p === 5 ? "size-7" : p === 3 ? "size-4" : "size-5",
                          at === p ? "border-accent bg-accent" : "border-border-strong hover:border-accent",
                        )}
                      />
                    </label>
                  ))}
                </div>
              </div>
              <p className="mt-1 min-h-5 text-center text-xs text-tertiary" aria-hidden>{at ? t(`at.${at}`) : ""}</p>
            </fieldset>
          </li>
        );
      })}
    </ol>
  );
}
