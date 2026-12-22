import type { BalanceReading, BalancePair, CandidateModel, RoleProfile } from "@/lib/engine";
import { balanceReadings, estimateSkill, strengthProfile, type ProfilePoint } from "@/lib/engine";
import { guideFor } from "@/lib/framework/interview-guide";
import type { ReportEvidence } from "./report-types";

/**
 * The report's answer to "What are the strengths and weaknesses?" (D-089).
 * The engine decides which points may be made and how sure they are; this
 * adds the evidence behind each one, what that level looks like, the next
 * step up, and a question for the interview.
 */
export interface ReportPoint {
  key: string;
  name: string;
  domain: string;
  scope: "skill" | "domain";
  band: "clear" | "likely";
  /** The behaviour the framework describes at the level seen. */
  shows: string;
  /** The behaviour one level up. */
  next: string | null;
  /** A structured-interview question about the same skill. */
  ask: string | null;
  evidenceIds: string[];
  /** Seen mainly in timed work. */
  underTime: boolean;
}

export interface ReportBalance {
  pair: BalancePair;
  reading: BalanceReading;
  /** The situations behind an overuse flag: where it fitted, and where it went too far. */
  fitted: string[];
  tooFar: string[];
}

export interface ReportProfile {
  strengths: ReportPoint[];
  needs: ReportPoint[];
  meets: { key: string; name: string }[];
  unsure: { key: string; name: string }[];
  balance: ReportBalance[];
}

const band = (x: number) => Math.min(5, Math.max(1, Math.round(x)));

export function reportProfile(x: {
  locale: "en" | "ar";
  model: CandidateModel;
  role: RoleProfile;
  catalog: Record<string, { name: string; anchors?: string[] }>;
  domainNames: Record<string, string>;
  evidence: Record<string, ReportEvidence>;
  /** Situation texts by id, from the "How far would you go?" set the person answered. */
  situations?: Record<string, string>;
}): ReportProfile {
  const p = strengthProfile(x.model, x.role);
  const named = (key: string) => ({ key, name: x.domainNames[key] ?? x.catalog[key]?.name ?? key });

  const point = (kind: "strength" | "need") => (pt: ProfilePoint): ReportPoint => {
    // A whole area is described through the skill in it that shows it best.
    const inArea = pt.scope === "skill" ? [pt.key] : Object.values(x.model.skills).filter((s) => s.domain === pt.domain && s.observations.length).map((s) => s.key);
    const evidence = Object.values(x.evidence)
      .filter((e) => inArea.includes(e.skillKey) && e.quote.trim().length > 0)
      // The answers that show it: the best for a strength, the weakest for a need.
      .sort((a, b) => (kind === "strength" ? b.level - a.level : a.level - b.level) || b.confidence - a.confidence);
    const from = pt.scope === "skill" ? pt.key : (evidence[0]?.skillKey ?? inArea[0]);
    const anchors = from ? x.catalog[from]?.anchors : undefined;
    const level = band(from && x.model.skills[from] ? estimateSkill(x.model, from).mean : pt.mean);
    // Two quotes from two different scenes where possible.
    const picked = evidence.filter((e, i) => evidence.findIndex((o) => o.itemTitle === e.itemTitle) === i).slice(0, 2);
    return {
      ...named(pt.key),
      domain: pt.domain,
      scope: pt.scope,
      band: pt.band,
      shows: anchors?.[level - 1] ?? "",
      next: level < 5 ? (anchors?.[level] ?? null) : null,
      ask: (guideFor(pt.key) ?? guideFor(pt.domain))?.question[x.locale] ?? null,
      evidenceIds: picked.map((e) => e.id),
      underTime: x.model.hypotheses.some((h) => inArea.includes(h.skill) && h.status === "CONFIRMED" && h.condition === "time_pressure" && (h.direction === "WEAKNESS") === (kind === "need")),
    };
  };

  const text = (id: string) => x.situations?.[id];
  const balance = balanceReadings(x.model).map(({ pair, reading, answers }): ReportBalance => {
    const over = reading === "too_much_a" ? "a" : reading === "too_much_b" ? "b" : null;
    if (!over) return { pair, reading, fitted: [], tooFar: [] };
    const own = answers.filter((a) => (over === "a" ? a.right <= 2 : a.right >= 4));
    const far = answers.filter((a) => (over === "a" ? a.right - a.chosen >= 2 : a.chosen - a.right >= 2));
    return { pair, reading, fitted: own.flatMap((a) => text(a.id) ?? []), tooFar: far.flatMap((a) => text(a.id) ?? []) };
  });

  return {
    strengths: p.strengths.map(point("strength")).filter((s) => s.evidenceIds.length),
    needs: p.needs.map(point("need")).filter((s) => s.evidenceIds.length),
    meets: p.meets.map(named),
    unsure: p.unsure.map(named),
    balance,
  };
}

/** The one overused strength worth showing, if any. Several flags would mean no clear pattern. */
export function overused(profile: Pick<ReportProfile, "balance">): (ReportBalance & { side: "a" | "b" }) | null {
  const b = profile.balance.find((x) => x.reading === "too_much_a" || x.reading === "too_much_b");
  return b ? { ...b, side: b.reading === "too_much_a" ? "a" : "b" } : null;
}
