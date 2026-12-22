import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { requireViewer } from "@/lib/auth/session";
import { ownLadders } from "@/lib/stretch/grow";
import { LADDER_NAME } from "@/lib/stretch/hints";
import { LADDERS } from "@/lib/stretch/types";
import { PageContainer, PageHeader } from "@/components/app/page-header";
import { growLocale } from "../names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.stretch");
  return { title: t("title") };
}

/** Three ladders, each taken when the person wants to: where does it get hard, and does help carry over? */
export default async function StretchHome() {
  const viewer = await requireViewer();
  const t = await getTranslations("grow.stretch");
  const locale = await growLocale();
  const own = await ownLadders(viewer.user.id);
  return (
    <PageContainer className="max-w-3xl pb-16">
      <PageHeader title={t("title")} description={t("description")} />
      <ul className="divide-y divide-border border-y border-border">
        {LADDERS.map((l) => {
          const { open, last } = own[l];
          const at = last?.result.handled;
          return (
            <li key={l}>
              <Link href={`/app/grow/stretch/${l}`} className="group flex items-center gap-5 rounded-control py-6 focus-visible:outline-2 focus-visible:outline-focus">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-text">{LADDER_NAME[l][locale]}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-secondary">{t(`about.${l}`)}</span>
                  <span className="mt-2 block text-sm text-text">{open ? t("status.open") : last ? (at ? t("status.done", { step: at - 1 }) : t("status.doneNone")) : t("status.new")}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5 flip-rtl" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="reading mt-6 text-sm leading-relaxed text-secondary">{t("private")}</p>
    </PageContainer>
  );
}
