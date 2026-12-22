"use client";
import { useTranslations } from "next-intl";
import type { StretchView } from "@/lib/stretch/view";
import { cn } from "@/lib/utils";

/** Where someone is in this part: the climb, the help, the fresh scene. Never how well it is going. */
export function LadderSteps({ v }: { v: StretchView }) {
  const t = useTranslations("stretch.steps");
  const at = v.step === "hints" ? 1 : v.step === "fresh" || v.step === "done" ? 2 : 0;
  return (
    <ol className="flex items-center gap-2" aria-label={t("label")}>
      {(["climb", "help", "fresh"] as const).map((k, i) => (
        <li key={k} aria-current={i === at ? "step" : undefined} className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className={cn("h-1 rounded-full", i <= at ? "bg-accent" : "bg-surface-sunken")} aria-hidden />
          <span className={cn("truncate text-xs", i === at ? "font-medium text-text" : "text-tertiary")}>{t(k)}</span>
        </li>
      ))}
    </ol>
  );
}
