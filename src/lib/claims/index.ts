/** CV claims: read a CV into testable claims, choose which to test, and set each one's status (D-084). Pure. */
export * from "./types";
export { contactOf, redactIdentity, type Redaction } from "./redact";
export { analyseAccountOffline, metricsIn, roleIn, sentenceAt } from "./extract";
export { readClaimsOffline, topicOf, type ReadOptions } from "./read-offline";
export { skillsInText, type RoleSkill } from "./skills";
export { selectClaims, accountsForBudget, ACCOUNT_MINUTES, MAX_ACCOUNTS, MAX_CAPABILITY, type Selection } from "./select";
export { accountStatus, capabilityStatus, factStatus, impliedChange, sameFigure, MET_WITHIN, MIN_ITEMS, PARTLY_WITHIN, type SkillEvidence } from "./status";
export { claimProbe, followUpFor, CLAIM_RUBRIC_KEY } from "./probe";
export { BAND_TEXT, CLAIMS_NOTE, STATUS_TEXT, bare, differenceText, statusText } from "./vocabulary";
