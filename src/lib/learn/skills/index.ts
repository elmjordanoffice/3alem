import { DOMAINS, LEVEL_NAMES } from "../../framework/data";
import type { DomainDef, Level, LocalizedText, SubSkillDef } from "../../framework/types";
import type { RoleKey, Text } from "../types";
import type { PracticeLevel, SkillTrack } from "./types";
import { adaptability } from "./adaptability";
import { collaboration } from "./collaboration";
import { communication } from "./communication";
import { criticalThinking } from "./critical-thinking";
import { judgment } from "./judgment";
import { leadership } from "./leadership";
import { management } from "./management";
import { productThinking } from "./product-thinking";

export type { PracticeLevel, SkillTrack } from "./types";

/**
 * The skills the phone app teaches: every domain of Aalim's competency
 * framework except technical expertise, whose sub-skills are generated per
 * role from a job description. Names, descriptions and level anchors come
 * straight from the framework, so the app teaches exactly what the desktop
 * assessment measures.
 */
export const SKILL_AREAS: DomainDef[] = DOMAINS.filter((d) => !d.generatedFromJobDescription);

export const ALL_TRACKS: SkillTrack[] = [...communication, ...criticalThinking, ...judgment, ...leadership, ...management, ...collaboration, ...productThinking, ...adaptability];

const trackIndex = new Map(ALL_TRACKS.map((t) => [t.skill, t]));
const subIndex = new Map(SKILL_AREAS.flatMap((d) => d.subSkills.map((s) => [s.key, { area: d, sub: s }] as const)));

/** The track for a sub-skill (undefined while it's being written). */
export const trackOf = (skill: string): SkillTrack | undefined => trackIndex.get(skill);
/** The framework entries for a sub-skill key. */
export const subSkillOf = (skill: string): SubSkillDef | undefined => subIndex.get(skill)?.sub;
export const areaOf = (skill: string): DomainDef | undefined => subIndex.get(skill)?.area ?? SKILL_AREAS.find((d) => d.key === skill);
/** True for ids that are skill lessons (framework sub-skill keys) rather than book lessons. */
export const isSkillLesson = (id: string): boolean => subIndex.has(id);

/** Tracks ready to learn in an area, in the framework's order. */
export function tracksIn(areaKey: string): SkillTrack[] {
  const area = SKILL_AREAS.find((d) => d.key === areaKey);
  return area ? area.subSkills.map((s) => trackIndex.get(s.key)).filter((t): t is SkillTrack => Boolean(t)) : [];
}

/** Level names from the framework (Emerging … Expert). */
export function levelName(level: Level): LocalizedText {
  return LEVEL_NAMES.find((l) => l.level === level)!.name;
}

/** Review-log ids for each practice level of a track (the lesson id is level 2). */
export const practiceId = (skill: string, level: PracticeLevel): string => (level === 2 ? skill : `${skill}@${level}`);

/**
 * The order of skill areas for each kind of work: what the feed teaches
 * first when someone hasn't picked their own focus.
 */
export const ROLE_FOCUS: Record<RoleKey, string[]> = {
  sales: ["communication", "collaboration", "judgment", "adaptability", "critical-thinking", "leadership", "management", "product-thinking"],
  manager: ["leadership", "management", "communication", "judgment", "collaboration", "critical-thinking", "adaptability", "product-thinking"],
  founder: ["judgment", "leadership", "product-thinking", "communication", "critical-thinking", "management", "adaptability", "collaboration"],
  hr: ["communication", "collaboration", "judgment", "leadership", "management", "critical-thinking", "adaptability", "product-thinking"],
  engineer: ["critical-thinking", "product-thinking", "communication", "collaboration", "judgment", "adaptability", "management", "leadership"],
  freelancer: ["communication", "management", "adaptability", "product-thinking", "judgment", "critical-thinking", "collaboration", "leadership"],
  student: ["communication", "critical-thinking", "adaptability", "collaboration", "judgment", "management", "leadership", "product-thinking"],
  other: ["communication", "critical-thinking", "judgment", "collaboration", "adaptability", "leadership", "management", "product-thinking"],
};

/** The three areas suggested at onboarding for a role. */
export const suggestedFocus = (role: RoleKey | null): string[] => (role ? ROLE_FOCUS[role] : ROLE_FOCUS.other).slice(0, 3);

/** Framework text as the app's two-language Text. */
export const text = (t: LocalizedText): Text => ({ en: t.en, ar: t.ar });
