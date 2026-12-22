import { DOMAINS } from "@/lib/framework/data";
import { buildRoleProfile, createModel, type RoleProfile } from "@/lib/engine";
import type { offlineNarrative } from "@/lib/hire/report-offline";
import type { ReportPoint } from "@/lib/hire/report-profile";
import type { ReportDomain, ReportEvidence, ReportSkill } from "@/lib/hire/report-types";

/**
 * A fixed, computed-looking profile for the offline writer: strong
 * communication, weak judgment, the rest in between. Every measured sub-skill
 * has one piece of evidence, so every claim can cite something.
 */
const LEVELS: Record<string, number> = { communication: 4.4, collaboration: 3.9, leadership: 4.2, management: 3.1, "critical-thinking": 3.3, judgment: 2.3, adaptability: 3.7, "product-thinking": 3.0, technical: 2.8 };

export function narrativeInput(kind: "HIRE" | "GROW" | "TEAM_MEMBER", locale: "en" | "ar" = "en"): Parameters<typeof offlineNarrative>[0] {
  const role: RoleProfile = buildRoleProfile({
    domainWeights: { communication: 0.8, judgment: 0.8, technical: 0.5, leadership: 0.3 },
    importance: [{ key: "judgment", importance: "MUST_HAVE" }],
    seniority: "mid",
    technicalSkills: [],
  });
  const evidence: Record<string, ReportEvidence> = {};
  let n = 0;
  const domains: ReportDomain[] = DOMAINS.map((d, di) => {
    const level = LEVELS[d.key] ?? 3;
    const subSkills: ReportSkill[] = d.subSkills.slice(0, 2).map((s, si) => {
      const id = `E${++n}`;
      const estimate = Math.round((level + (si ? -0.2 : 0.1)) * 10) / 10;
      evidence[id] = { id, scoreId: `s${n}`, skillKey: s.key, level: Math.round(estimate), confidence: 0.7, quote: `Answer ${n}`, rationale: "Rubric", itemTitle: `Scenario ${di + 1}`, chapter: (di % 3) + 1, stage: "MAIN" };
      return { key: s.key, name: s.name[locale], estimate, confidence: 0.6 + si / 10, range: [estimate - 0.5, estimate + 0.5], observations: 2, evidenceIds: [id], flags: si && d.key === "judgment" ? ["conditional"] : [], importance: null };
    });
    return { key: d.key, name: d.name[locale], estimate: level, confidence: 0.65, range: [level - 0.5, level + 0.5], observations: 4, evidenceIds: subSkills.flatMap((s) => s.evidenceIds), flags: [], importance: null, subSkills };
  });
  const point = (key: string, band: "clear" | "likely"): ReportPoint => {
    const def = DOMAINS.find((d) => d.key === key)!.subSkills[0]!;
    const skill = domains.find((d) => d.key === key)!.subSkills[0]!;
    const level = Math.round(skill.estimate) as 1 | 2 | 3 | 4 | 5;
    return { key: def.key, name: skill.name, domain: key, scope: "skill", band, shows: def.anchors[level][locale], next: level < 5 ? def.anchors[(level + 1) as 5][locale] : null, ask: null, evidenceIds: skill.evidenceIds, underTime: false };
  };
  return {
    locale,
    kind,
    domains,
    evidence,
    fit: { fit: "PARTIAL", confidence: 0.6, margin: 0.1, gaps: [{ key: "judgment", gap: 0.9 }] } as unknown as Parameters<typeof offlineNarrative>[0]["fit"],
    hypotheses: [],
    profile: {
      strengths: [point("communication", "clear"), point("leadership", "likely")],
      needs: [point("judgment", "clear")],
      meets: [{ key: "management", name: domains.find((d) => d.key === "management")!.name }],
      unsure: [{ key: "technical", name: domains.find((d) => d.key === "technical")!.name }],
      balance: [],
    },
    role,
    catalog: {},
    model: createModel(role),
  };
}
