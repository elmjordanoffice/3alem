import { NextResponse } from "next/server";
import { getViewer, viewerCan } from "@/lib/auth/session";
import { contactOf, redactIdentity } from "@/lib/claims";
import { cvFileToText } from "@/lib/cv-file";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * A recruiter's CV file → who it is (to fill in the invitation) and the text
 * with personal details taken out (D-093). Nothing is stored: the text is
 * sent back with the invitation, and the server takes the details out again
 * before it is kept.
 */
export async function POST(req: Request) {
  const viewer = await getViewer();
  if (!viewer) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  if (!viewer.activeOrganization || !viewerCan(viewer, "candidate.invite")) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  const r = await cvFileToText(file);
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.status });
  const { scanned } = r;
  const { name, email } = contactOf(r.text, { scanned });
  return NextResponse.json({ ok: true, name, email, text: redactIdentity(r.text, { name, scanned }).text, scanned }, { headers: { "Cache-Control": "no-store" } });
}
