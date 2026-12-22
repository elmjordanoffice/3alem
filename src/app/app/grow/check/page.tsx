import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { WORK_KINDS, growState } from "@/lib/grow/quick";
import { caseView, checkCases } from "@/lib/grow/cases";
import { checkAreas } from "@/lib/grow/situations";
import { LEVEL_NAMES } from "@/lib/framework/data";
import { PageContainer } from "@/components/app/page-header";
import { LevelCheck } from "@/components/grow/level-check";
import { growLocale, areaNamesFor } from "../names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.quick.check");
  return { title: t("title") };
}

export default async function GrowCheck() {
  const viewer = await requireViewer();
  const userId = viewer.user.id;
  const state = await growState(userId);
  if (!state?.profile.focus.length) redirect("/app/grow/start");
  const p = state.profile;
  const locale = await growLocale();
  const areas = checkAreas({ focus: p.focus, strengths: p.strengths, role: WORK_KINDS.find((w) => w === p.work) ?? null });
  // Cases already done come last, so a retake starts with new ones.
  const cases = checkCases(areas, userId, new Date(), state.answers).map((id) => caseView(id, userId)!);
  return (
    <PageContainer className="max-w-3xl pb-16">
      <LevelCheck cases={cases} locale={locale} areaNames={await areaNamesFor()} levelNames={Object.fromEntries(LEVEL_NAMES.map((l) => [l.level, l.name[locale]]))} />
    </PageContainer>
  );
}
