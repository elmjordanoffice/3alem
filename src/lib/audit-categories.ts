/** The audit log's filter: each category is the action prefixes it shows. */
export const AUDIT_CATEGORIES: Record<string, string[]> = {
  assessments: ["assessment.", "candidates.", "invitation."],
  reports: ["report."],
  // Hiring decisions and interview scorecards.
  hire: ["hire."],
  people: ["membership.", "organization."],
  privacy: ["privacy.", "retention."],
  integrations: ["webhook."],
  framework: ["library."],
  teams: ["team.", "grow."],
  outcomes: ["outcome."],
  billing: ["billing.", "ai.budget."],
};

/** The categories an action is listed under. */
export function auditCategoriesOf(action: string): string[] {
  return Object.entries(AUDIT_CATEGORIES)
    .filter(([, prefixes]) => prefixes.some((p) => action.startsWith(p)))
    .map(([key]) => key);
}
