"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Collapsible } from "radix-ui";
import { BAND_TEXT, CLAIMS_NOTE, STATUS_TEXT, bare, differenceText, statusText } from "@/lib/claims/vocabulary";
import type { ClaimStatus, ReportClaim } from "@/lib/claims/types";
import { useLocaleSettings, useNumbers } from "@/components/providers";
import { SkillChip } from "./level";
import { cn } from "@/lib/utils";

/**
 * "What the CV says" (D-084). Each CV line next to what this assessment saw,
 * in the fixed wording of STATUS_TEXT: a statement about the evidence, never
 * about honesty. Lines worth a conversation come first; lines the session
 * did not reach are folded away.
 */

/** Order on the page: what needs the reader first, then what was seen, then the rest. */
const ORDER: ClaimStatus[] = ["WORTH_CLARIFYING", "NOT_SHOWN", "ACCOUNT_LITTLE_DETAIL", "PARTLY_SHOWN", "SHOWN", "ACCOUNT_CONSISTENT", "CANDIDATE_RECORD", "CONFIRMED_WITH_ISSUER", "PENDING"];

const DOT: Record<"good" | "neutral" | "attention", string> = {
  good: "bg-success",
  neutral: "bg-border-strong",
  attention: "bg-warning",
};

/** The interview question for one CV line. */
export function claimQuestion(t: ReturnType<typeof useTranslations<"report.cv">>, c: Pick<ReportClaim, "band" | "topic">) {
  return c.band === "CAPABILITY" ? t("askCapability", { topic: bare(c.topic) }) : t("askAccount", { topic: bare(c.topic) });
}

export function CvClaimsSection({ claims, audience }: { claims: ReportClaim[]; audience: "team" | "candidate" | "print" }) {
  const t = useTranslations("report.cv");
  const n = useNumbers();
  const { locale } = useLocaleSettings();
  const who = audience === "candidate" ? "person" : "employer";
  const print = audience === "print";

  const tested = claims.filter((c) => c.status !== "NOT_COVERED" && c.status !== "NEEDS_DOCUMENT").sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || a.position - b.position);
  const documents = claims.filter((c) => c.status === "NEEDS_DOCUMENT");
  const untested = claims.filter((c) => c.status === "NOT_COVERED");

  const count = (...statuses: ClaimStatus[]) => claims.filter((c) => statuses.includes(c.status)).length;
  const tally = [
    { key: "shown", n: count("SHOWN", "CONFIRMED_WITH_ISSUER") },
    { key: "consistent", n: count("ACCOUNT_CONSISTENT") },
    { key: "partly", n: count("PARTLY_SHOWN") },
    { key: "littleDetail", n: count("ACCOUNT_LITTLE_DETAIL") },
    { key: "ask", n: claims.filter((c) => c.status === "WORTH_CLARIFYING").length },
    { key: "notShown", n: claims.filter((c) => c.status === "NOT_SHOWN").length },
    { key: "document", n: documents.length },
    { key: "notCovered", n: untested.length },
  ].filter((x) => x.n > 0);

  return (
    <div className="flex flex-col gap-5">
      <p className="reading text-sm leading-relaxed text-secondary">{CLAIMS_NOTE[locale]}</p>

      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={t("tallyLabel")}>
        {tally.map((x) => (
          <li key={x.key} className="flex items-baseline gap-1.5">
            <span className="font-semibold text-text tabular">{n.number(x.n)}</span>
            <span className="text-secondary">{t(`tally.${x.key}`, { count: x.n })}</span>
          </li>
        ))}
      </ul>

      {tested.length ? (
        <ol className="flex flex-col gap-3">
          {tested.map((c) => (
            <ClaimCard key={c.position} c={c} who={who} />
          ))}
        </ol>
      ) : null}

      {documents.length ? (
        <div className="flex flex-col gap-2 rounded-card bg-surface shadow-card p-4">
          <h3 className="text-sm font-semibold text-text">{BAND_TEXT.FACT[locale]}</h3>
          <p className="text-sm text-secondary">{STATUS_TEXT.NEEDS_DOCUMENT[who][locale]}</p>
          <ul className="mt-1 flex flex-col gap-1.5 text-sm text-text">
            {documents.map((c) => (
              <li key={c.position} className="border-s-2 border-border ps-3" dir="auto">
                {c.quote}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {untested.length ? (
        <Collapsible.Root className="group rounded-card bg-surface-subtle shadow-[inset_0_0_0_1px_var(--border)]" defaultOpen={print}>
          <Collapsible.Trigger className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start text-sm font-medium text-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus">
            <span>{t("notCoveredTitle", { count: untested.length })}</span>
            <ChevronDown className="size-4 text-tertiary transition-transform group-data-[state=open]:rotate-180 print:hidden" aria-hidden />
          </Collapsible.Trigger>
          <Collapsible.Content className="px-4 pb-4">
            <p className="mb-2 text-sm text-secondary">{STATUS_TEXT.NOT_COVERED[who][locale]}</p>
            <ul className="flex flex-col gap-1.5 text-sm text-text">
              {untested.map((c) => (
                <li key={c.position} className="border-s-2 border-border ps-3" dir="auto">
                  {c.quote}
                </li>
              ))}
            </ul>
          </Collapsible.Content>
        </Collapsible.Root>
      ) : null}
    </div>
  );
}

function ClaimCard({ c, who }: { c: ReportClaim; who: "employer" | "person" }) {
  const t = useTranslations("report.cv");
  const n = useNumbers();
  const { locale } = useLocaleSettings();
  const status = STATUS_TEXT[c.status];
  const skills = c.detail.skills ?? [];
  // One row per quote: a sentence that gives a figure and a date is listed once, under its first kind.
  const details = (c.detail.details ?? []).filter((d, i, all) => all.findIndex((x) => x.quote === d.quote) === i);
  const differences = c.detail.differences ?? [];

  return (
    <li className="flex flex-col gap-3 rounded-card bg-surface shadow-card p-4 print:break-inside-avoid">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-tertiary">{BAND_TEXT[c.band][locale]}</span>
        <blockquote className="border-s-2 border-accent ps-3 text-[15px] font-medium leading-snug text-text" dir="auto">
          {c.quote}
        </blockquote>
      </div>
      <p className="flex items-start gap-2 text-sm text-text">
        <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", DOT[status.tone])} aria-hidden />
        <span dir="auto">{statusText(c, who, locale)}</span>
      </p>

      {skills.length ? (
        <ul className="flex flex-col gap-1.5">
          {skills.map((s) => (
            <li key={s.key} className="flex flex-wrap items-center gap-2 text-sm text-secondary">
              <SkillChip name={c.skills.find((k) => k.key === s.key)?.name ?? s.key} />
              <span className="tabular">
                {s.items >= 2
                  ? t("skillLine", { measured: n.number(s.estimate, { maximumFractionDigits: 1 }), claimed: n.number(s.claimedLevel), items: s.items })
                  : t("skillTooFew", { items: s.items })}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {differences.length ? (
        <ul className="flex flex-col gap-1.5 rounded-control bg-warning-subtle px-3 py-2 text-sm text-text">
          {differences.map((d, i) => (
            <li key={i} dir="auto">
              {differenceText(d.cvSays, d.accountSays, locale)}
              {d.implied != null ? ` ${t("implied", { n: n.number(d.implied) })}` : null}
            </li>
          ))}
        </ul>
      ) : null}

      {details.length ? (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-secondary">{t("detailsTitle")}</span>
          <ul className="flex flex-col gap-1 text-sm">
            {details.slice(0, 5).map((d, i) => (
              <li key={i} className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-3">
                <span className="text-tertiary">{t(`detail.${d.kind}`)}</span>
                <span className="text-text" dir="auto">
                  “{d.quote}”
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {who === "employer" && (c.status === "WORTH_CLARIFYING" || c.status === "ACCOUNT_LITTLE_DETAIL" || c.status === "NOT_SHOWN") ? (
        <p className="text-sm text-secondary" dir="auto">
          <span className="font-medium text-text">{t("askLabel")} </span>
          {claimQuestion(t, c)}
        </p>
      ) : null}
    </li>
  );
}
