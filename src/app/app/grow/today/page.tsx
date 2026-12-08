import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireViewer } from "@/lib/auth/session";
import { growState } from "@/lib/grow/quick";
import { DAILY_COUNT, dailySet, situationFor, todayProgress } from "@/lib/grow/situations";
import { LEVEL_NAMES } from "@/lib/framework/data";
import { PageContainer } from "@/components/app/page-header";
import { DailyRunner } from "@/components/grow/daily-runner";
import { areaNamesFor, growLocale } from "../names";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("grow.quick.today");
  return { title: t("metaTitle") };
}

export default async function GrowToday({ searchParams }: { searchParams: Promise<{ more?: string }> }) {
  const viewer = await requireViewer();
  const state = await growState(viewer.user.id);
  if (!state || !state.profile.focus.length) redirect("/app/grow/start");
  const { more } = await searchParams;
  const locale = await growLocale();
  const now = new Date();
  const userId = viewer.user.id;
  const base = { userId, now, areas: state.profile.focus, levels: state.levels, history: state.answers };
  const set = dailySet(base);
  const progress = todayProgress(set, state.answers, now);
  // "Three more" after the day's set: fresh items, nothing already answered today.
  const bonus = Boolean(more) && progress.done;
  const picks = bonus ? dailySet({ ...base, round: Math.max(1, Math.floor(progress.answeredToday / DAILY_COUNT)) }) : progress.remaining;
  const items = picks.map((p) => ({ s: situationFor(p.id, userId)!, kind: p.kind })).filter((x) => x.s);
  return (
    <PageContainer className="max-w-3xl pb-16">
      <DailyRunner key={items.map((i) => i.s.id).join()} items={items} locale={locale} areaNames={await areaNamesFor()} levelNames={Object.fromEntries(LEVEL_NAMES.map((l) => [l.level, l.name[locale]]))} bonus={bonus} />
    </PageContainer>
  );
}
