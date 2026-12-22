import { ZodError } from "zod";
import { candidate, CandidateError } from "@/lib/hire/candidate-actions";
import { candidateJson, candidatePreflight, tokenLimiter } from "@/lib/hire/candidate-http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The candidate API for the mobile app (mobile/). The invitation token in the
 * path is the credential, exactly as for the web link; no cookies are used,
 * so any origin may call it.
 *
 *   GET  /api/m/:token                 → CandidateView
 *   POST /api/m/:token { action, ... } → see ACTIONS below
 *
 * Every action runs the same code as the web app's server actions
 * (src/lib/hire/candidate-actions.ts).
 */

const json = candidateJson;
const limited = tokenLimiter(120);

type Ctx = { params: Promise<{ token: string }> };

const ACTIONS = {
  refresh: async (t: string) => ({ view: await candidate.view(t) }),
  start: async (t: string, b: unknown) => ({ view: await candidate.start(t, b) }),
  begin: async (t: string) => ({ view: await candidate.begin(t) }),
  submit: async (t: string, b: unknown) => candidate.submit(t, b),
  /** `move` is the ladder step; `action` already names the request. */
  stretch: async (t: string, b: { move?: unknown; ms?: unknown }) => candidate.stretch(t, { action: b.move, ms: b.ms }),
  roleplay: async (t: string, b: unknown) => candidate.roleplay(t, b),
  continue: async (t: string) => ({ view: await candidate.continueChapter(t) }),
  pause: async (t: string) => ({ view: await candidate.pause(t) }),
  resume: async (t: string) => ({ view: await candidate.resume(t) }),
  finish: async (t: string) => ({ view: await candidate.finish(t) }),
  feedback: async (t: string, b: unknown) => (await candidate.feedback(t, b), { ok: true }),
  fairness: async (t: string, b: unknown) => (await candidate.fairness(t, b), { ok: true }),
} as const;

type MobileAction = keyof typeof ACTIONS;

export const OPTIONS = candidatePreflight;

export async function GET(_req: Request, { params }: Ctx) {
  const { token } = await params;
  if (limited(token)) return json({ error: "rate_limited" }, 429);
  return json(await candidate.view(token));
}

export async function POST(req: Request, { params }: Ctx) {
  const { token } = await params;
  if (limited(token)) return json({ error: "rate_limited" }, 429);
  let body: { action?: string } & Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  const action = body.action as MobileAction | undefined;
  if (!action || !(action in ACTIONS)) return json({ error: "unknown_action" }, 400);
  const payload: Record<string, unknown> = { ...body };
  delete payload.action;
  try {
    return json(await ACTIONS[action](token, payload));
  } catch (e) {
    if (e instanceof ZodError) return json({ error: "invalid_input", issues: e.issues.slice(0, 5) }, 400);
    if (e instanceof CandidateError) return json({ error: e.message }, 409);
    console.error("[api/m] action failed", action, e);
    return json({ error: "server_error" }, 500);
  }
}
