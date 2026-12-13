import { NextResponse } from "next/server";
import { candidateContext } from "@/lib/hire/session";
import { cvFileToText } from "@/lib/cv-file";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ token: string }> };

/**
 * A candidate's CV file → text, before they start (D-084). The invitation
 * token is the credential. Nothing is stored: the text comes back to the
 * start screen and is sent with the start request only if the candidate
 * starts. Works from the mobile app too (no cookies).
 */
export async function POST(req: Request, { params }: Ctx) {
  const { token } = await params;
  const ctx = await candidateContext(token);
  if (ctx.state !== "valid") return NextResponse.json({ ok: false, error: "invalid" }, { status: 404 });
  if (ctx.session) return NextResponse.json({ ok: false, error: "started" }, { status: 409 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  const r = await cvFileToText(file);
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.status });
  return NextResponse.json({ ok: true, text: r.text }, { headers: { "Cache-Control": "no-store" } });
}
