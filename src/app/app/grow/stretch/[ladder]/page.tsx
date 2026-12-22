import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { growState } from "@/lib/grow/quick";
import { openOwn } from "@/lib/stretch/grow";
import { LADDER_NAME, MOVE_TRY } from "@/lib/stretch/hints";
import { LADDERS, type LadderKey } from "@/lib/stretch/types";
import { stretchView } from "@/lib/stretch/view";
import { StretchOutcome } from "@/components/stretch/outcome";
import { OwnStretch } from "@/components/stretch/own-stretch";
import { PageContainer, PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { growLocale } from "../../names";

type Params = { params: Promise<{ ladder: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = (await params).ladder as LadderKey;
  return { title: LADDERS.includes(l) ? LADDER_NAME[l][await growLocale()] : undefined };
}

export default async function StretchLadder({ params }: Params) {
  const ladder = (await params).ladder as LadderKey;
  if (!LADDERS.includes(ladder)) notFound();
  const viewer = await requireViewer();
  const locale = await growLocale();
  const state = await growState(viewer.user.id);
  const own = await openOwn(viewer.user.id, ladder, state?.levels ?? {});
  if (own.open) return <OwnStretch ladder={ladder} v={stretchView(own.open.state, locale)} />;
  if (!own.last) notFound();

  const t = await getTranslations("grow.stretch");
  const { result, at } = own.last;
  const move = result.missing[0];
  const day = (d: Date) => new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long" }).format(d);
  return (
    <PageContainer className="max-w-3xl pb-16">
      <PageHeader title={LADDER_NAME[ladder][locale]} description={t("taken", { date: day(at) })} />
      <StretchOutcome result={result} who="person" />
      {move ? (
        <section aria-labelledby="try-h" className="mt-10 rounded-card bg-surface p-6 shadow-card sm:p-8">
          <h2 id="try-h" className="text-xl text-text">{t("try")}</h2>
          <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-text">{MOVE_TRY[move][locale]}</p>
        </section>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button asChild variant="secondary">
          <Link href="/app/grow/today">{t("practise")}</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/app/grow/stretch">{t("others")}</Link>
        </Button>
      </div>
      {own.again ? <p className="mt-4 text-sm text-secondary">{t("again", { date: day(own.again) })}</p> : null}
    </PageContainer>
  );
}
