import { candidateContext } from "@/lib/hire/session";
import { candidateJson, candidatePreflight, tokenLimiter } from "@/lib/hire/candidate-http";
import { cvFileToText } from "@/lib/cv-file";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ token: string }> };

const limited = tokenLimiter(20);

export const OPTIONS = candidatePreflight;

/**
 * A candidate's CV file → text, before they start (D-084). The invitation
 * token is the credential. Nothing is stored: the text comes back to the
 * start screen and is sent with the start request only if the candidate
 * starts. The phone app uses it too (no cookies, any origin).
 */
export async function POST(req: Request, { params }: Ctx) {
  const { token } = await params;
  if (limited(token)) return candidateJson({ ok: false, error: "rate_limited" }, 429);
  const ctx = await candidateContext(token);
  if (ctx.state !== "valid") return candidateJson({ ok: false, error: "invalid" }, 404);
  if (ctx.session) return candidateJson({ ok: false, error: "started" }, 409);
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return candidateJson({ ok: false, error: "missing" }, 400);
  const r = await cvFileToText(file);
  if (!r.ok) return candidateJson({ ok: false, error: r.error }, r.status);
  return candidateJson({ ok: true, text: r.text, scanned: r.scanned });
}
