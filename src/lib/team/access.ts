import type { ReportContent } from "@/lib/hire/report-types";
import type { ReportProfile } from "@/lib/hire/report-profile";

/**
 * Who sees what in Team mode (D-077). Kept free of database code so the rules
 * can be tested on their own, and so the screens and the data agree.
 *
 * - The team's lead (its manager) and the organisation's admins see names:
 *   the heatmap, member reports, the pipeline and pairings, once at least
 *   MIN_NAMED_TEAM members count. Before that, anonymised team totals.
 * - Anyone else who can open Teams sees only anonymised team totals, and
 *   only once at least MIN_NAMED_TEAM members count.
 * - Quotes from a member's answers go only to the team's lead, and only if
 *   the member chose to share them.
 */

/** Below this many counted members, nobody sees anything per person. */
export const MIN_NAMED_TEAM = 5;

export type TeamAccess = "lead" | "aggregate";

/** The lead and the organisation's admins get named data; other people with access to Teams get totals only. */
export function teamAccess(viewer: { userId: string; roles: readonly string[] }, team: { managerUserId: string }): TeamAccess {
  return viewer.userId === team.managerUserId || viewer.roles.includes("ORG_ADMIN") ? "lead" : "aggregate";
}

/** A member counts once they consented, finished and saw their own report. Withdrawn and removed members never count. */
export function countsInTeamView(m: { status: string; reportSeenAt: Date | null; sessionId: string | null }): boolean {
  return m.status === "ASSESSED" && Boolean(m.reportSeenAt) && Boolean(m.sessionId);
}

/** What a viewer may see for a team in which `counted` members count. */
export function teamVisibility(access: TeamAccess, counted: number) {
  const enough = counted >= MIN_NAMED_TEAM;
  return {
    /** Per-person data with names. */
    named: access === "lead" && enough,
    /** Anonymised team totals and gaps. */
    totals: access === "lead" ? counted > 0 : enough,
    /** Who is in the team and where each person is (invited, taking part, assessed). */
    roster: access === "lead",
  };
}

/** Quotes from a member's answers: only for the team's own lead, and only if the member shares them. */
export function canSeeQuotes(viewer: { userId: string }, team: { managerUserId: string }, member: { shareRawAnswers: boolean }): boolean {
  return member.shareRawAnswers && viewer.userId === team.managerUserId;
}

/**
 * A member's report as the lead or an admin sees it: levels and themes,
 * without quotes unless allowed, and never the member's own development plan.
 */
export function reportForTeamView(content: ReportContent, quotes: boolean): ReportContent {
  const narrative = { ...content.narrative };
  delete narrative.plan;
  if (quotes) return { ...content, narrative };
  const bare = (points: ReportProfile["strengths"]) => points.map((p) => ({ ...p, evidenceIds: [] }));
  return {
    ...content,
    ...(content.profile ? { profile: { ...content.profile, strengths: bare(content.profile.strengths), needs: bare(content.profile.needs) } } : {}),
    // What someone wrote on the ladder is a quote too.
    ...(content.stretch ? { stretch: { ...content.stretch, quote: null } } : {}),
    evidence: {},
    domains: content.domains.map((d) => ({ ...d, evidenceIds: [], subSkills: d.subSkills.map((s) => ({ ...s, evidenceIds: [] })) })),
    narrative: {
      ...narrative,
      strengths: narrative.strengths.map((s) => ({ ...s, evidenceIds: [] })),
      hiddenPotential: narrative.hiddenPotential.map((s) => ({ ...s, evidenceIds: [] })),
      developmentAreas: narrative.developmentAreas.map((s) => ({ ...s, evidenceIds: [] })),
      decisionPattern: { ...narrative.decisionPattern, evidenceIds: [] },
    },
  };
}
