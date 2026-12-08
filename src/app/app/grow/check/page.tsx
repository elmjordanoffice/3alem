import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { getGrowProfile } from "@/lib/grow/profile";
import { checkAreas, checkPlan } from "@/lib/grow/situations";
import { WORK_KINDS } from "@/lib/grow/quick";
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
  const p = await getGrowProfile(viewer.user.id);
  if (!p?.focus.length) redirect("/app/grow/start");
  const locale = await growLocale();
  const role = WORK_KINDS.find((w) => w === p.work) ?? null;
  const areas = checkAreas({ focus: p.focus, strengths: p.strengths, role });
  // A retake gets different situations: the seed moves on with each finished check.
  const plan = checkPlan(areas, `${viewer.user.id}:${p.checkedAt?.getTime() ?? 0}`);
  return (
    <PageContainer className="max-w-3xl pb-16">
      <LevelCheck plan={plan} locale={locale} areaNames={await areaNamesFor()} levelNames={Object.fromEntries(LEVEL_NAMES.map((l) => [l.level, l.name[locale]]))} />
    </PageContainer>
  );
}
