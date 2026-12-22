import { NextResponse } from "next/server";
import { getViewer } from "@/lib/auth/session";
import { readCv } from "@/lib/grow/cv";
import { WORLDS } from "@/lib/itembank";
import { cvFileToText, MAX_CV_TEXT } from "@/lib/cv-file";

/**
 * Turn an uploaded CV (PDF, Word, text, Markdown or a photo) into plain
 * text for the Grow onboarding form. Nothing is stored here: the person
 * reviews the text and saves it with their profile. Also returns what the
 * reader found, so the form can show it before saving. A JSON body with
 * pasted `text` is read the same way.
 */
export async function POST(req: Request) {
  const viewer = await getViewer();
  if (!viewer) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  // Pasted text: just read it.
  if (req.headers.get("content-type")?.includes("application/json")) {
    const body = (await req.json().catch(() => null)) as { text?: unknown } | null;
    const text = typeof body?.text === "string" ? body.text.slice(0, MAX_CV_TEXT) : "";
    return NextResponse.json({ ok: true, text, career: readCv(text, WORLDS) });
  }
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  const r = await cvFileToText(file);
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.status });
  return NextResponse.json({ ok: true, text: r.text, scanned: r.scanned, career: readCv(r.text, WORLDS) });
}
