import { estimateDomain, estimateSkill, domainsOf } from "./model";
import { importanceOf } from "./select";
import type { CandidateModel, RoleProfile, SkillEstimate } from "./types";

/**
 * Strengths and development needs (D-089, from "Assessment methodology: three
 * questions", question 2). A skill is a strength when it clears the level the
 * role needs, and it is only called one with the certainty the evidence
 * gives: how likely the true level is above (or below) that bar.
 *
 * - "clear": at least 90% likely, seen in two or more kinds of task;
 * - "likely": 75% to 90%;
 * - below that, nothing is claimed: "not enough evidence yet".
 *
 * A skill seen in one kind of task, or fewer than three times, never gets its
 * own line. It counts towards its area instead.
 */
export type ProfileBand = "clear" | "likely";

export interface ProfilePoint {
  /** A sub-skill, or a whole area when no single skill in it was seen enough. */
  key: string;
  domain: string;
  scope: "skill" | "domain";
  band: ProfileBand;
  /** How likely the true level is above the bar (strength) or below it (need), 0–1. */
  certainty: number;
  mean: number;
}

export interface StrengthProfile {
  strengths: ProfilePoint[];
  needs: ProfilePoint[];
  /** Seen enough, and level with what the role needs: no standout either way. */
  meets: string[];
  /** Matters for the role, and the evidence can't say yet. */
  unsure: string[];
}

export const MIN_TASK_TYPES = 2;
export const MIN_OBSERVATIONS = 3;
export const CLEAR_AT = 0.9;
export const LIKELY_AT = 0.75;
export const MAX_STRENGTHS = 2;
export const MAX_NEEDS = 2;
/** An estimate this uncertain (standard error, in levels) can't say "meets the level". */
const MEETS_MAX_SE = 0.45;
/** Areas that weigh at least this much matter enough to say "not enough evidence yet". */
const MATTERS_AT = 0.7;

/** Standard normal cumulative distribution (Abramowitz and Stegun 26.2.17; error below 1e-7). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = 0.3989422804014327 * Math.exp((-z * z) / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - tail : tail;
}

export type Verdict = { kind: "strength" | "need"; band: ProfileBand; certainty: number } | { kind: "meets" } | { kind: "unsure" };

export function judge(e: Pick<SkillEstimate, "mean" | "variance" | "observations" | "distinctTypes">, bar: number): Verdict {
  if (e.distinctTypes < MIN_TASK_TYPES || e.observations < MIN_OBSERVATIONS) return { kind: "unsure" };
  const se = Math.sqrt(e.variance);
  const above = normalCdf((e.mean - bar) / se);
  const certainty = Math.max(above, 1 - above);
  if (certainty >= LIKELY_AT) return { kind: above >= 0.5 ? "strength" : "need", band: certainty >= CLEAR_AT ? "clear" : "likely", certainty };
  return { kind: se <= MEETS_MAX_SE ? "meets" : "unsure" };
}

/**
 * The person's profile against the role: at most two strengths and two needs,
 * each from a different area, the ones that matter most for the role first.
 */
export function strengthProfile(model: CandidateModel, role: RoleProfile): StrengthProfile {
  const strengths: (ProfilePoint & { rank: number })[] = [];
  const needs: (ProfilePoint & { rank: number })[] = [];
  const meets: string[] = [];
  const unsure: string[] = [];

  for (const domain of domainsOf(model)) {
    const skills = role.skillKeys.filter((k) => role.domainOf[k] === domain && model.skills[k]);
    const matters = (role.domainWeights[domain] ?? 0) >= MATTERS_AT || role.critical.some((k) => k === domain || role.domainOf[k] === domain);
    let said = false;
    for (const key of skills) {
      const e = estimateSkill(model, key);
      const v = judge(e, role.expectedLevel);
      if (v.kind === "strength" || v.kind === "need") {
        const rank = v.certainty * (0.5 + importanceOf(role, key));
        (v.kind === "strength" ? strengths : needs).push({ key, domain, scope: "skill", band: v.band, certainty: v.certainty, mean: e.mean, rank });
        said = true;
      }
    }
    // No single skill can be called: say what the whole area shows, if it shows anything.
    if (said) continue;
    const area = estimateDomain(model, domain);
    const v = judge(area, role.expectedLevel);
    if (v.kind === "strength" || v.kind === "need") {
      const rank = v.certainty * (0.5 + importanceOf(role, domain)) * 0.9;
      (v.kind === "strength" ? strengths : needs).push({ key: domain, domain, scope: "domain", band: v.band, certainty: v.certainty, mean: area.mean, rank });
    } else if (v.kind === "meets") meets.push(domain);
    else if (matters) unsure.push(domain);
  }

  return { strengths: top(strengths, MAX_STRENGTHS), needs: top(needs, MAX_NEEDS), meets, unsure };
}

function top(points: (ProfilePoint & { rank: number })[], max: number): ProfilePoint[] {
  const out: ProfilePoint[] = [];
  for (const { key, domain, scope, band, certainty, mean } of points.sort((a, b) => b.rank - a.rank || a.key.localeCompare(b.key))) {
    if (out.length >= max) break;
    if (!out.some((x) => x.domain === domain)) out.push({ key, domain, scope, band, certainty, mean });
  }
  return out;
}
