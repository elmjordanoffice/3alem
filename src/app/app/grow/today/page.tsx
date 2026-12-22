import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { experiments, growState } from "@/lib/grow/quick";
import { caseView, rankCases, todaysCase } from "@/lib/grow/cases";
import { caseOf } from "@/lib/learn/cases";
import { LEVEL_NAMES } from "@/lib/framework/data";
import { PageContainer } from "@/components/app/page-header";
import { CaseRunner } from "@/components/grow/case-runner";
import { areaNamesFor, growLocale } from "../names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.quick.today");
  return { title: t("metaTitle") };
}

export default async function GrowToday({ searchParams }: { searchParams: Promise<{ case?: string }> }) {
  const viewer = await requireViewer();
  const userId = viewer.user.id;
  const [state, tries] = await Promise.all([growState(userId), experiments(userId)]);
  if (!state || !state.profile.focus.length) redirect("/app/grow/start");
  const { case: asked } = await searchParams;
  const locale = await growLocale();
  const input = { userId, now: new Date(), areas: state.profile.focus, history: state.answers };
  const today = todaysCase(input);
  const id = asked && caseOf(asked) ? asked : today.done ? today.another : today.id;
  // What to offer next: the best case that isn't this one and wasn't done today.
  const done = new Set(state.answers.filter((a) => a.createdAt.toDateString() === input.now.toDateString()).map((a) => a.itemId));
  const another = rankCases(input).find((c) => c.id !== id && !done.has(c.id)) ?? rankCases(input).find((c) => c.id !== id)!;
  const open = tries.find((x) => x.status === "OPEN");
  return (
    <PageContainer className="max-w-3xl pb-16">
      <CaseRunner
        key={id}
        c={caseView(id, userId)!}
        locale={locale}
        areaNames={await areaNamesFor()}
        levelNames={Object.fromEntries(LEVEL_NAMES.map((l) => [l.level, l.name[locale]]))}
        openExperiment={open ? { caseId: open.caseId, title: caseOf(open.caseId)?.title[locale] ?? "" } : null}
        another={another.id}
      />
    </PageContainer>
  );
}
