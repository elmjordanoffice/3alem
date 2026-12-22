import type { ReportNarrative } from "@/lib/ai/prompts/report-writer";
import type { ReportClaim } from "@/lib/claims/types";
import type { StretchResult } from "@/lib/stretch/types";
import type { ReportProfile } from "./report-profile";

export interface ReportEvidence {
  id: string;
  scoreId: string;
  skillKey: string;
  level: number;
  confidence: number;
  quote: string;
  rationale: string;
  itemTitle: string;
  chapter: number;
  stage: "MAIN" | "PROBE" | "TWIST" | "ROLE_PLAY_TURN";
}

export interface ReportSkill {
  key: string;
  name: string;
  estimate: number;
  confidence: number;
  range: [number, number];
  observations: number;
  evidenceIds: string[];
  flags: string[];
  importance: "MUST_HAVE" | "NICE_TO_HAVE" | "BASELINE" | null;
}

export interface ReportDomain extends ReportSkill {
  subSkills: ReportSkill[];
}

export interface ReportContent {
  version: "report.v1";
  kind: "HIRE" | "GROW" | "TEAM_MEMBER";
  language: "en" | "ar";
  generatedAt: string;
  earlyVersion: boolean;
  candidate: { name: string };
  role: { title: string; seniority: string; family: string | null };
  fit: { level: "STRONG" | "GOOD" | "PARTIAL" | "WEAK"; confidence: number; margin: number; gaps: { key: string; name: string; gap: number }[] };
  domains: ReportDomain[];
  narrative: ReportNarrative;
  evidence: Record<string, ReportEvidence>;
  hypotheses: { skillKey: string; name: string; direction: "STRENGTH" | "WEAKNESS"; status: string; ceiling: number | null; condition: string | null }[];
  workStyle: { key: string; position: number; n: number }[];
  integrity: {
    minutesUsed: number;
    budgetMinutes: number;
    itemsCompleted: number;
    pasteEvents: number;
    tabHidden: number;
    styleShifts: number;
    inconsistentSkills: string[];
    notes: string[];
  };
  method: { scoring: "anthropic" | "offline"; scorerVersions: string[]; writer: string; engineVersion: string; doubleScoredItems: number };
  /** What the CV says and what the session showed about each claim. Present only when the candidate added a CV (D-084). */
  claims?: ReportClaim[];
  /** Whose CV was compared, and whether the organisation had added one (D-093). Absent in older reports. */
  cv?: { source: "candidate" | "employer" | "corrected" | null; offered: boolean; /** Read from a scan or a photo, so a figure may be misread (D-094). */ scanned?: boolean };
  /** Strengths, needs and overuse against the role's level (D-089). Older reports have only the narrative. */
  profile?: ReportProfile;
  /** How far they got when it was made harder on purpose (D-088). Never part of the role fit. */
  stretch?: { result: StretchResult; quote: { title: string; text: string } | null };
}
