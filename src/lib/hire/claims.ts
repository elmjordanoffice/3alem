import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { itemContentSchema } from "@/lib/assessment/item-schema";
import { responseContentSchema, candidateWords } from "@/lib/assessment/response-schema";
import { systemDb } from "@/lib/db";
import { audit } from "@/lib/audit";
import { getProvider, runAgent, type AgentContext } from "@/lib/ai/run";
import { cvReader, type CvReaderOutput } from "@/lib/ai/prompts/cv-reader";
import { claimChecker } from "@/lib/ai/prompts/claim-checker";
import { estimateSkill, importanceOf, type CandidateModel, type RoleProfile } from "@/lib/engine";
import {
  ACCOUNT_MINUTES,
  accountStatus,
  accountsForBudget,
  analyseAccountOffline,
  capabilityStatus,
  claimProbe,
  readClaimsOffline,
  redactIdentity,
  selectClaims,
  topicOf,
  type AccountAnalysis,
  type Claim,
  type ClaimBand,
  type ClaimStatus,
  type ClaimStatusDetail,
  type Metric,
  type Recency,
  type ReportClaim,
} from "@/lib/claims";
import type { PreparedItem } from "./items";
import { loadRoleProfileForSession } from "./model-store";
import { templateAnalysis } from "./templates";

/**
 * CV claims in a hiring session (D-084). The CV is read into claims when the
 * session starts; up to three are asked about first ("your work in your
 * words"); capability claims make the engine cover their skills; and when the
 * report is built every claim gets one fixed status. The CV earns no points
 * and never changes role fit.
 */

export const CV_READER_OFFLINE_VERSION = "cv-reader-offline.v1";
export const CLAIM_PROBE_VERSION = "claim-probe.v1";
export const CLAIM_CHECK_OFFLINE_VERSION = "claim-check-offline.v1";
/** Longest CV text kept (about 15 pages). */
export const MAX_CV_CHARS = 40_000;
/** Skills claimed by the CV are explored at least this much, so they get the two items a status needs. */
const FOCUS_WEIGHT = 0.6;

interface ClaimFacts {
  metrics: Metric[];
  teamSize: number | null;
  timeframe: string | null;
  specificity: number;
  evidenceStrength: number;
  recency: Recency;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Find a model's quote in the text, allowing only differences in whitespace. */
function place(quote: string, text: string): { start: number; end: number; quote: string } | null {
  const q = quote.trim();
  if (q.length < 2) return null;
  const at = text.indexOf(q);
  if (at >= 0) return { start: at, end: at + q.length, quote: q };
  const words = q.split(/\s+/).map(escape);
  const m = text.match(new RegExp(words.join("\\s+"), "u"));
  return m ? { start: m.index!, end: m.index! + m[0].length, quote: m[0] } : null;
}

/** No quote, no claim: keep only claims whose words are in the CV, pointing at the role's skills. */
export function placeClaims(raw: CvReaderOutput["claims"], text: string, allowedSkills: Set<string>): Claim[] {
  const placed: Omit<Claim, "id">[] = [];
  for (const c of raw) {
    const p = place(c.quote, text);
    if (!p || /\[(name|email|phone|link|removed)\]/.test(p.quote)) continue;
    if (placed.some((x) => x.start === p.start)) continue;
    placed.push({
      ...c,
      quote: p.quote,
      start: p.start,
      end: p.end,
      topic: /\d/.test(c.topic) ? topicOf(c.topic) : c.topic.trim(),
      skills: c.skills.filter((k) => allowedSkills.has(k)).slice(0, 3),
      specificity: Math.max(0, Math.min(3, c.specificity)) as Claim["specificity"],
      evidenceStrength: Math.max(0, Math.min(3, c.evidenceStrength)) as Claim["evidenceStrength"],
      claimedLevel: c.band === "FACT" ? null : c.claimedLevel,
    });
  }
  return placed.sort((a, b) => a.start! - b.start!).map((c, i) => ({ id: `c${i + 1}`, ...c }));
}

/** Read a CV into claims: identity removed first, then the model, or the offline reader without one. */
export async function readCv(
  cv: string,
  o: { roleSkills: { key: string; name: string }[]; roleTitle: string; roleSummary: string; locale: "en" | "ar"; ctx: AgentContext; /** The person's name, so it is taken out wherever it stands. */ name?: string | null; scanned?: boolean },
): Promise<{ text: string; claims: Claim[]; version: string; removed: string[] }> {
  const red = redactIdentity(cv.slice(0, MAX_CV_CHARS), { name: o.name, scanned: o.scanned });
  const allowed = new Set(o.roleSkills.map((s) => s.key));
  if (getProvider()) {
    try {
      const { output } = await runAgent(
        cvReader,
        { cv: red.text, roleTitle: o.roleTitle, roleSummary: o.roleSummary, roleSkills: o.roleSkills, language: o.locale, today: new Date().toISOString().slice(0, 10) },
        o.ctx,
      );
      const claims = placeClaims(output.claims, red.text, allowed);
      if (claims.length) return { text: red.text, claims, version: cvReader.version, removed: red.removed };
    } catch (e) {
      console.warn("[claims] CV reader failed; reading offline", e);
    }
  }
  return { text: red.text, claims: readClaimsOffline(red.text, { roleSkills: o.roleSkills }), version: CV_READER_OFFLINE_VERSION, removed: red.removed };
}

/** At session start: read the CV, choose what to test, and store the claims. */
export async function prepareClaims(sessionId: string, cv: string, { name, scanned }: { name?: string | null; scanned?: boolean } = {}): Promise<number> {
  if (cv.trim().length < 40) return 0;
  const { session, role, catalog, template, locale } = await loadRoleProfileForSession(sessionId);
  const analysis = template ? templateAnalysis(template) : null;
  const roleSkills = role.skillKeys.map((k) => ({ key: k, name: catalog[k]?.name ?? k }));
  const { text, claims, version, removed } = await readCv(cv, {
    roleSkills,
    roleTitle: analysis?.roleTitle ?? template?.title ?? "",
    roleSummary: analysis?.summary ?? "",
    locale,
    ctx: { organizationId: session.organizationId, sessionId },
    name,
    scanned,
  });
  const selection = selectClaims(claims, (k) => importanceOf(role, k), { maxAccounts: accountsForBudget(session.timeBudgetMinutes - session.stretchMinutes) });
  const selected = new Set([...selection.capability, ...selection.accounts].map((c) => c.id));
  await systemDb.$transaction([
    systemDb.cvClaim.deleteMany({ where: { sessionId } }),
    systemDb.assessmentSession.update({ where: { id: sessionId }, data: { cvText: text, claimFocus: selection.focusSkills } }),
    systemDb.cvClaim.createMany({
      data: claims.map((c) => ({
        sessionId,
        organizationId: session.organizationId,
        subjectUserId: session.subjectUserId,
        position: Number(c.id.slice(1)),
        band: c.band,
        kind: c.kind,
        quote: c.quote,
        quoteStart: c.start,
        quoteEnd: c.end,
        topic: c.topic,
        skills: c.skills,
        roleInClaim: c.roleInClaim,
        claimedLevel: c.claimedLevel,
        facts: { metrics: c.metrics, teamSize: c.teamSize, timeframe: c.timeframe, specificity: c.specificity, evidenceStrength: c.evidenceStrength, recency: c.recency } as unknown as Prisma.InputJsonValue,
        selected: selected.has(c.id),
        status: (c.band === "FACT" ? "NEEDS_DOCUMENT" : "PENDING") as ClaimStatus,
        readerVersion: version,
      })),
    }),
  ]);
  await audit({
    organizationId: session.organizationId,
    actorUserId: session.subjectUserId,
    action: "cv.read",
    targetType: "session",
    targetId: sessionId,
    metadata: { claims: claims.length, asked: selection.accounts.length, capability: selection.capability.length, removed, version },
  });
  return claims.length;
}

/** The engine's view of the role with the CV's claimed skills explored first. Role fit always uses the plain role. */
export function withClaimFocus(role: RoleProfile, focus: string[]): RoleProfile {
  const keys = focus.filter((k) => role.skillKeys.includes(k));
  if (!keys.length) return role;
  const skillWeights = { ...role.skillWeights };
  for (const k of keys) {
    const domain = role.domainOf[k] ?? k;
    skillWeights[k] = Math.max(skillWeights[k] ?? role.domainWeights[domain] ?? 0, FOCUS_WEIGHT);
  }
  // Treated as must-cover while choosing tasks, so each claimed skill gets the
  // two tasks a status needs. Role fit is always computed on the role as written.
  return { ...role, skillWeights, critical: [...new Set([...role.critical, ...keys])] };
}

/** The next "your work in your words" question, if one is due. */
export async function nextClaimProbe(sessionId: string, locale: "en" | "ar"): Promise<{ claimId: string; prepared: PreparedItem } | null> {
  const claim = await systemDb.cvClaim.findFirst({
    where: { sessionId, selected: true, band: { in: ["SCOPE", "OUTCOME"] }, probeItemId: null },
    orderBy: { position: "asc" },
  });
  if (!claim) return null;
  const facts = claim.facts as unknown as ClaimFacts;
  const { content, hidden } = claimProbe({ band: claim.band as ClaimBand, topic: claim.topic, metrics: facts.metrics ?? [] }, locale);
  return {
    claimId: claim.id,
    prepared: {
      type: "REFLECTION",
      difficulty: 2,
      targets: [],
      content,
      hidden,
      promptVersion: CLAIM_PROBE_VERSION,
      guessability: { status: "NOT_REQUIRED" },
      meta: {
        purpose: "claim",
        claimId: claim.id,
        timed: false,
        minutes: ACCOUNT_MINUTES,
        reason: `CV claim ${claim.position}`,
        requested: { skills: [], itemType: "REFLECTION", difficulty: 2 },
      },
    },
  };
}

/** How many "your work in your words" questions this session will ask. */
export async function claimQuestionCount(sessionId: string): Promise<number> {
  return systemDb.cvClaim.count({ where: { sessionId, selected: true, band: { in: ["SCOPE", "OUTCOME"] } } });
}

const norm = (s: string) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();

/** Keep only evidence the person actually wrote. */
export function verbatimAccount(a: AccountAnalysis, words: string): AccountAnalysis {
  const hay = norm(words);
  const inWords = (q: string | null | undefined) => Boolean(q && q.trim().length >= 3 && hay.includes(norm(q)));
  return {
    details: a.details.filter((d) => inWords(d.quote)),
    numbers: a.numbers.filter((n) => inWords(n.quote) || inWords(n.raw)),
    role: inWords(a.roleQuote) ? a.role : "unclear",
    roleQuote: inWords(a.roleQuote) ? a.roleQuote : null,
  };
}

/**
 * Check the person's account of one claim (main answer and follow-up, as far
 * as they exist). Runs after each answer, so it always reflects all of them.
 */
export async function checkClaimAnswer(itemId: string): Promise<void> {
  const item = await systemDb.item.findUnique({ where: { id: itemId }, include: { responses: { orderBy: { submittedAt: "asc" } }, session: true } });
  const claimId = (item?.meta as { claimId?: string } | undefined)?.claimId;
  if (!item || !claimId) return;
  const claim = await systemDb.cvClaim.findUnique({ where: { id: claimId } });
  if (!claim) return;
  const content = itemContentSchema.parse(item.content);
  const sections = content.task.design?.sections ?? [];

  const questions: string[] = [content.scenario, ...sections.map((s) => `${s.label}: ${s.hint}`)];
  const answer: string[] = [];
  const words: string[] = [];
  for (const r of item.responses) {
    const parsed = responseContentSchema.safeParse(r.content);
    if (!parsed.success) continue;
    if (r.stage === "MAIN" && parsed.data.kind === "design") {
      for (const s of sections) {
        const text = parsed.data.sections[s.id]?.trim();
        if (!text) continue;
        answer.push(`${s.label}:\n${text}`);
        words.push(text);
      }
    } else if (r.stage === "PROBE") {
      const text = candidateWords(parsed.data).trim();
      if (content.probe) questions.push(content.probe.prompt);
      if (text) {
        answer.push(`${content.probe?.prompt ?? ""}\n${text}`);
        words.push(text);
      }
    }
  }
  const own = words.join("\n\n");
  const answered = own.replace(/\s+/g, "").length >= 10;

  let analysis: AccountAnalysis | null = null;
  let source = CLAIM_CHECK_OFFLINE_VERSION;
  if (answered && getProvider()) {
    try {
      const { output } = await runAgent(claimChecker, { questions: questions.join("\n"), answer: answer.join("\n\n") }, { organizationId: item.session.organizationId, sessionId: item.sessionId });
      analysis = verbatimAccount(output, own);
      source = claimChecker.version;
    } catch (e) {
      console.warn("[claims] claim checker failed; checking offline", e);
    }
  }
  if (answered && !analysis) analysis = analyseAccountOffline(own);

  const facts = claim.facts as unknown as ClaimFacts;
  const { status, detail } = accountStatus({ metrics: facts.metrics ?? [], roleInClaim: claim.roleInClaim as Claim["roleInClaim"], quote: claim.quote, teamSize: facts.teamSize }, analysis, answered);
  await systemDb.cvClaim.update({ where: { id: claim.id }, data: { status, statusDetail: { ...detail, source } as unknown as Prisma.InputJsonValue } });
}

export type { ReportClaim };

/**
 * When the report is built: capability claims get their status from what the
 * assessment measured on the same skills; questions never reached are "not
 * covered". Returns the claims for the report, in CV order.
 */
export async function finaliseClaims(sessionId: string, model: CandidateModel, catalog: Record<string, { name: string }>): Promise<ReportClaim[]> {
  const rows = await systemDb.cvClaim.findMany({ where: { sessionId }, orderBy: { position: "asc" } });
  const out: ReportClaim[] = [];
  for (const c of rows) {
    let status = c.status as ClaimStatus;
    let detail = (c.statusDetail ?? {}) as ClaimStatusDetail;
    if (c.band === "CAPABILITY" && c.skills.length) {
      const estimates = Object.fromEntries(c.skills.filter((k) => model.skills[k]).map((k) => [k, estimateSkill(model, k)]));
      ({ status, detail } = capabilityStatus({ skills: c.skills, claimedLevel: c.claimedLevel }, estimates));
    } else if (c.band === "CAPABILITY" || ((c.band === "SCOPE" || c.band === "OUTCOME") && status === "PENDING")) {
      status = "NOT_COVERED";
    }
    if (status !== c.status || JSON.stringify(detail) !== JSON.stringify(c.statusDetail)) {
      await systemDb.cvClaim.update({ where: { id: c.id }, data: { status, statusDetail: detail as unknown as Prisma.InputJsonValue } });
    }
    out.push({
      position: c.position,
      band: c.band as ClaimBand,
      kind: c.kind,
      quote: c.quote,
      topic: c.topic,
      status,
      tested: c.selected || (c.band === "CAPABILITY" && status !== "NOT_COVERED"),
      skills: c.skills.map((k) => ({ key: k, name: catalog[k]?.name ?? k })),
      detail,
    });
  }
  return out;
}
