import { castIn, hash } from "@/lib/brand/scene-art";
import { unquote } from "@/lib/text/quotes";

/**
 * The week, alive: every scene happens at a moment (a day of the week and a
 * time that moves on as you work), and between scenes a colleague sends a
 * short note that hands you from the last one to this one.
 *
 * Fairness: a note never evaluates. Every template says the same thing
 * whatever was chosen (it's with the team, here is the next thing), and names
 * only the scenes, never the choice, so it can't hint that an answer was good
 * or bad. Pure functions; candidate-state.ts feeds them.
 */

export interface StoryClock {
  /** 1-based day of the in-story week (Day 1 is the first working day). */
  day: number;
  /** Minutes after midnight. */
  minutes: number;
}

export interface StoryNote {
  from: { name: string; role: string };
  text: string;
  minutes: number;
}

const START = 9 * 60 + 10;
const STEP = 95;
const STAGE_OFFSET = { MAIN: 0, PROBE: 15, TWIST: 35 } as const;

/** "Day 2: …" → 2, "Days 3–4: …" → 3; otherwise the chapter's place in the week. */
export function dayOf(chapterTitle: string, chapterIndex: number): number {
  const m = chapterTitle.match(/(\d+)/);
  const n = m ? Number(m[1]) : NaN;
  return Number.isFinite(n) && n >= 1 && n <= 7 ? n : chapterIndex + 1;
}

export function clockFor(chapterTitle: string, chapterIndex: number, sceneInChapter: number, stage: "MAIN" | "PROBE" | "TWIST"): StoryClock {
  const minutes = Math.min(17 * 60 + 40, START + (Math.max(1, sceneInChapter) - 1) * STEP + STAGE_OFFSET[stage]);
  return { day: dayOf(chapterTitle, chapterIndex), minutes };
}

const DAYS: Record<"en" | "ar", string[]> = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"],
};
const OWN_TIME = {
  en: /\bIt is (?:(\d{1,2}):(\d{2})|(Monday|Tuesday|Wednesday|Thursday|Friday)\b)(?: on (Monday|Tuesday|Wednesday|Thursday|Friday))?/,
  ar: /(?:^|[.؟!\s])الساعة (?:الآن )?(\d{1,2}):(\d{2})(?: من يوم (الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس))/,
} as const;
const OWN_TIME_AR_NOW = /(?:^|[.؟!]\s)الساعة (?:الآن )?(\d{1,2}):(\d{2})/;

/** Some cases open with their own time ("It is 08:40 on Tuesday"). The story's clock then shows that, never a different one. */
export function withOwnTime(clock: StoryClock, scenario: string, locale: "en" | "ar", stage: "MAIN" | "PROBE" | "TWIST"): StoryClock {
  const m = scenario.match(OWN_TIME[locale]) ?? (locale === "ar" ? scenario.match(OWN_TIME_AR_NOW) : null);
  const morning = locale === "ar" ? scenario.match(/نحن صباح (الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس)/) : null;
  if (!m) return morning ? { ...clock, day: DAYS.ar.indexOf(morning[1]!) + 1 } : clock;
  const weekday = locale === "en" ? (m[3] ?? m[4]) : m[3];
  const day = weekday ? DAYS[locale].indexOf(weekday) + 1 : clock.day;
  return { day: day || clock.day, minutes: m[1] ? Number(m[1]) * 60 + Number(m[2]) + STAGE_OFFSET[stage] : clock.minutes };
}

const NOTES: Record<"en" | "ar", ((done: string, next: string) => string)[]> = {
  en: [
    (t, n) => `Thanks, I have what I need on “${t}”. “${n}” has just come in. Can you take it now?`,
    (t, n) => `I've shared your answer on “${t}” with the others. Next on your desk: “${n}”.`,
    (t, n) => `“${t}” is with the team now. Could you look at “${n}” before anything else?`,
    (t, n) => `I'll follow up on “${t}” from here. People are waiting for you on “${n}”.`,
  ],
  ar: [
    (t, n) => `شكرًا، لديّ الآن ما أحتاج إليه بشأن «${t}». وصلنا للتو موضوع «${n}»، فهل يمكنك تولّيه الآن؟`,
    (t, n) => `أطلعت الآخرين على ردك بشأن «${t}». التالي على مكتبك: «${n}».`,
    (t, n) => `موضوع «${t}» لدى الفريق الآن. هل يمكنك النظر في «${n}» قبل أي شيء آخر؟`,
    (t, n) => `سأتابع موضوع «${t}» من هنا. وهناك من ينتظرك بشأن «${n}».`,
  ],
};

/**
 * A note from a colleague about the previous scene (pass colleagues only: a
 * client doesn't hand out your work): from someone that scene
 * involved (or, failing that, someone from the cast), a few minutes before
 * this scene begins.
 */
export function noteFor(
  previous: { title: string; scenario: string; next: string } | null,
  cast: { name: string; role: string }[],
  locale: "en" | "ar",
  at: number,
): StoryNote | null {
  if (!previous || !cast.length) return null;
  const seed = hash(previous.title);
  const from = castIn(previous.scenario, cast, 1)[0] ?? cast[seed % cast.length]!;
  const templates = NOTES[locale];
  return { from: { name: from.name, role: from.role }, text: templates[seed % templates.length]!(unquote(previous.title), unquote(previous.next)), minutes: Math.max(at < START ? 0 : START - 20, at - 6 - (seed % 9)) };
}
