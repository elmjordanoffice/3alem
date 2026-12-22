import "server-only";
import { itemContentSchema, type ItemContent, type ItemType } from "@/lib/assessment/item-schema";
import { worldSchema } from "@/lib/assessment/world-schema";
import { systemDb } from "@/lib/db";
import { candidateContext, currentItem, currentStage, minutesLeft, roleplayTranscript, type Stage } from "./session";
import { templateAccommodations, templateAnalysis, type TemplateRow } from "./templates";
import type { ItemMeta } from "./items";
import { recapFrom, type Recap } from "./recap";
import { clockFor, noteFor, withOwnTime, type StoryClock, type StoryNote } from "./story";
import { claimQuestionCount } from "./claims";
import { sessionRun, viewOf } from "@/lib/stretch/server";
import type { StretchView } from "@/lib/stretch/view";

export interface PublicWorld {
  companyName: string;
  industry: string;
  premise: string;
  yourRole: string;
  team: string;
  cast: { name: string; role: string }[];
  chapters: { title: string; summary: string }[];
}

export interface Branding {
  orgName: string;
  logoUrl: string | null;
  brandColor: string | null;
}

export type CandidateView =
  | { view: "invalid" }
  | { view: "expired" | "revoked"; branding: Branding }
  | {
      view: "landing";
      branding: Branding;
      roleTitle: string;
      minutes: number;
      candidateName: string | null;
      allowed: { extraTime: boolean; untimed: boolean; largerText: boolean };
      defaultLocale: "en" | "ar";
      /** The CV the organisation added, exactly as it will be read: personal details already removed (D-093). */
      invitedCv?: { text: string; /** Read from a scan or a photo: they can fix what was misread (D-094). */ scanned: boolean };
    }
  | { view: "briefing"; branding: Branding; world: PublicWorld; minutes: number; roleTitle: string; /** "Your work in your words" questions asked before the story (D-084). */ cvQuestions?: number }
  | { view: "preparing"; branding: Branding }
  | {
      view: "transition";
      branding: Branding;
      world: PublicWorld;
      chapterIndex: number;
      recap: string[];
    }
  | {
      view: "item";
      branding: Branding;
      world: PublicWorld;
      chapterIndex: number;
      minutesLeft: number;
      untimed: boolean;
      item: {
        id: string;
        type: ItemType;
        content: ItemContent;
        stage: Stage;
        timed: boolean;
        presentedAt: string;
        roleplay?: { transcript: { from: "candidate" | "stakeholder"; text: string }[] };
        /** A question about the person's own CV, outside the story (D-084). */
        aboutYou?: boolean;
        /** The case is set in another company, with its own people (D-086). */
        guest?: { company: string; cast: { name: string; role: string }[] };
      };
      /** Where the scene sits in the in-story week, and a colleague's note about the last one (see story.ts). */
      story?: { clock: StoryClock; note: StoryNote | null };
    }
  /** The stretch ladder, after the role's scenes (D-088). */
  | { view: "stretch"; branding: Branding; minutesLeft: number; stretch: StretchView }
  | { view: "paused"; branding: Branding; world: PublicWorld; chapterIndex: number; minutesLeft: number }
  | { view: "complete"; branding: Branding; roleTitle: string; recap?: Recap };

function branding(org: { name: string; logoUrl: string | null; brandColor: string | null }): Branding {
  return { orgName: org.name, logoUrl: org.logoUrl, brandColor: org.brandColor };
}

function publicWorld(raw: unknown): PublicWorld {
  const w = worldSchema.parse(raw);
  return {
    companyName: w.companyName,
    industry: w.industry,
    premise: w.premise,
    yourRole: w.yourRole,
    team: w.team,
    cast: w.cast.map((c) => ({ name: c.name, role: c.role })),
    chapters: w.chapters,
  };
}

/** Everything the candidate screen needs, and nothing they shouldn't see. */
export async function candidateView(token: string): Promise<CandidateView> {
  const ctx = await candidateContext(token);
  if (ctx.state === "invalid") return { view: "invalid" };
  const inv = ctx.inv!;
  const brand = branding(inv.organization);
  if (ctx.state === "expired" || ctx.state === "revoked") return { view: ctx.state, branding: brand };

  const template = inv.template as unknown as TemplateRow;
  const analysis = templateAnalysis(template);
  const roleTitle = analysis?.roleTitle ?? template.title;
  const session = ctx.session;

  if (!session) {
    const acc = templateAccommodations(template);
    if (inv.status === "PENDING") await systemDb.invitation.update({ where: { id: inv.id }, data: { status: "OPENED" } });
    return {
      view: "landing",
      branding: brand,
      roleTitle,
      minutes: template.durationMinutes,
      candidateName: inv.name,
      allowed: { extraTime: acc.extraTimeAllowed, untimed: acc.untimedAllowed, largerText: acc.largerTextAllowed },
      defaultLocale: template.language === "ar" ? "ar" : "en",
      ...(inv.cvText ? { invitedCv: { text: inv.cvText, scanned: inv.cvScanned } } : {}),
    };
  }

  return viewForSession(session, brand, roleTitle);
}

type SessionLike = { id: string; status: string; currentChapter: number; timeBudgetMinutes: number; elapsedSeconds: number; stretchMinutes: number; accommodations: unknown; locale?: string };

/** The view for an existing session (shared by Hire candidates and Grow). */
export async function viewForSession(session: SessionLike, brand: Branding, roleTitle: string): Promise<CandidateView> {
  if (["COMPLETED", "SCORED", "REPORTED"].includes(session.status)) {
    const responses = await systemDb.response.findMany({ where: { sessionId: session.id }, select: { stage: true, content: true, durationMs: true } });
    return { view: "complete", branding: brand, roleTitle, recap: responses.length ? recapFrom(responses) : undefined };
  }

  const worldRow = await systemDb.scenarioWorld.findUnique({ where: { sessionId: session.id } });
  if (!worldRow) return { view: "preparing", branding: brand };
  const world = publicWorld(worldRow.summary);

  if (session.status === "STARTED") {
    const cvQuestions = await claimQuestionCount(session.id);
    return { view: "briefing", branding: brand, world, minutes: session.timeBudgetMinutes, roleTitle, ...(cvQuestions ? { cvQuestions } : {}) };
  }

  const item = await currentItem(session.id);
  const left = await minutesLeft(session);
  const chapterIndex = Math.max(0, (item?.chapter ?? session.currentChapter) - 1);
  if (session.status === "PAUSED") return { view: "paused", branding: brand, world, chapterIndex, minutesLeft: Math.round(left) };
  if (!item) {
    const run = session.stretchMinutes ? await sessionRun(session.id) : null;
    if (run && !run.completedAt) return { view: "stretch", branding: brand, minutesLeft: Math.round(left), stretch: viewOf(run, session.locale === "ar" ? "ar" : "en") };
    return { view: "preparing", branding: brand };
  }

  if (item.chapter > session.currentChapter) {
    const decisions = ((worldRow.hooks as { decisions?: string[] }).decisions ?? []).slice(-3);
    return { view: "transition", branding: brand, world, chapterIndex, recap: decisions };
  }

  const content = itemContentSchema.parse(item.content);
  const stage = await currentStage(item.id, content);
  const meta = item.meta as unknown as ItemMeta;
  const aboutYou = meta?.purpose === "claim";
  const acc = (session.accommodations ?? {}) as { untimed?: boolean; extraTime?: number };
  // Timed tasks get extra time with the accommodation; untimed mode removes the clock.
  if (content.timeLimitSeconds && acc.extraTime) content.timeLimitSeconds = Math.round(content.timeLimitSeconds * acc.extraTime);
  if (acc.untimed) delete content.timeLimitSeconds;

  // The week, alive: the scene's moment, and a note about the previous scene when this one is new.
  const sceneInChapter = await systemDb.item.count({ where: { sessionId: session.id, chapter: item.chapter, sequence: { lte: item.sequence }, status: { in: ["PRESENTED", "ANSWERED"] } } });
  const storyStage = stage === "DONE" ? "TWIST" : stage;
  const lang = session.locale === "ar" ? "ar" : "en";
  const clock = withOwnTime(clockFor(world.chapters[chapterIndex]?.title ?? "", chapterIndex, sceneInChapter, storyStage), content.scenario, lang, storyStage);
  let note: StoryNote | null = null;
  if (storyStage === "MAIN" && item.type !== "FORCED_CHOICE_WORK_STYLE") {
    const prev = await systemDb.item.findFirst({ where: { sessionId: session.id, sequence: { lt: item.sequence }, status: "ANSWERED" }, orderBy: { sequence: "desc" }, select: { content: true, meta: true } });
    const colleagues = worldSchema.parse(worldRow.summary).cast.filter((c) => c.slot !== "client" && c.slot !== "exec");
    // Colleagues only comment on story scenes, never on the questions about the person's own CV.
    const pc = prev && (prev.meta as { purpose?: string } | null)?.purpose !== "claim" ? itemContentSchema.safeParse(prev.content) : null;
    note = pc?.success ? noteFor({ title: pc.data.title, scenario: pc.data.scenario, next: content.title }, colleagues, lang, clock.minutes) : null;
  }

  return {
    view: "item",
    branding: brand,
    world,
    chapterIndex,
    minutesLeft: Math.round(left),
    // A case set in another company steps outside the week: no clock and no colleague's note.
    story: aboutYou || meta?.guest ? undefined : { clock, note },
    untimed: Boolean(acc.untimed),
    item: {
      id: item.id,
      type: item.type,
      content,
      stage: stage === "DONE" ? "TWIST" : stage,
      timed: Boolean(meta?.timed && content.timeLimitSeconds),
      presentedAt: (item.presentedAt ?? item.createdAt).toISOString(),
      roleplay: item.type === "ROLE_PLAY" && content.task.roleplay ? { transcript: await roleplayTranscript(item.id, content.task.roleplay.openingLine) } : undefined,
      ...(aboutYou ? { aboutYou: true } : {}),
      ...(meta?.guest ? { guest: meta.guest } : {}),
    },
  };
}
