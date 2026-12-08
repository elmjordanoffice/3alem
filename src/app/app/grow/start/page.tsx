import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { getGrowProfile } from "@/lib/grow/profile";
import { AREA_KEYS } from "@/lib/grow/situations";
import { GOALS, WORK_KINDS, bucketOf } from "@/lib/grow/quick";
import { ROLE_FOCUS } from "@/lib/learn/skills";
import { PageContainer } from "@/components/app/page-header";
import { QuickStart, type QuickStartValues } from "@/components/grow/quick-start";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.quick");
  return { title: t("metaTitle") };
}

export default async function GrowStart() {
  const viewer = await requireViewer();
  const p = await getGrowProfile(viewer.user.id);
  const work = WORK_KINDS.find((w) => w === p?.work) ?? null;
  const goal = GOALS.find((g) => g === p?.goalKey) ?? null;
  const initial: QuickStartValues | null = p
    ? { work, title: work && p.currentRole ? p.currentRole : "", years: bucketOf(p.experienceYears), goal, strengths: p.strengths, focus: p.focus }
    : null;
  return (
    <PageContainer className="max-w-3xl pb-16">
      <QuickStart areas={AREA_KEYS} roleFocus={ROLE_FOCUS} initial={initial} edit={Boolean(p?.focus.length)} />
    </PageContainer>
  );
}
