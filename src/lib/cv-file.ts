import "server-only";
import { hasArabic, linesFromPieces, type PdfPiece } from "./pdf-lines";

/**
 * Turn an uploaded CV (PDF, Word, text or Markdown, up to 5 MB) into plain
 * text. Nothing is stored here. Shared by Grow (/api/grow/cv) and the
 * candidate start screen (/api/a/:token/cv).
 */
export const MAX_CV_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_CV_TEXT = 40_000;

/** The first pages are plenty for a CV; a longer PDF is something else. */
const MAX_PDF_PAGES = 20;

/** Pages with Arabic are rebuilt from where the letters sit (see pdf-lines.ts); the rest keep the PDF's own order. */
async function pdfText(buf: Uint8Array): Promise<string> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(buf);
  const pages: string[] = [];
  for (let n = 1; n <= Math.min(pdf.numPages, MAX_PDF_PAGES); n++) {
    const { items } = await (await pdf.getPage(n)).getTextContent();
    const pieces: PdfPiece[] = [];
    for (const i of items) {
      if (!("str" in i)) continue;
      const [, , c = 0, d = 0, x = 0, y = 0] = i.transform as number[];
      pieces.push({ str: i.str, x, y, width: i.width, size: Math.hypot(c, d) || i.height || 10, eol: i.hasEOL });
    }
    pages.push(pieces.some((p) => hasArabic(p.str)) ? linesFromPieces(pieces) : pieces.map((p) => p.str + (p.eol ? "\n" : "")).join(""));
  }
  return pages.join("\n");
}

async function toText(file: File): Promise<string | null> {
  const name = file.name.toLowerCase();
  const buf = new Uint8Array(await file.arrayBuffer());
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    return pdfText(buf);
  }
  if (name.endsWith(".docx") || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const mammoth = await import("mammoth");
    const { value } = await mammoth.extractRawText({ buffer: Buffer.from(buf) });
    return value;
  }
  if (name.endsWith(".txt") || name.endsWith(".md") || file.type.startsWith("text/")) return new TextDecoder().decode(buf);
  return null;
}

/** Collapse runs of spaces but keep line breaks: titles and bullets live on their own lines. */
export function tidyCvText(raw: string): string {
  return raw
    // Bullets drawn with a symbol font, and stray control characters.
    .replace(/[\uE000-\uF8FF]/g, "•")
    .replace(/[\u0000-\u0008\u000B\u000E-\u001F]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_CV_TEXT);
}

export type CvFileResult = { ok: true; text: string } | { ok: false; error: "too_large" | "unsupported" | "empty" | "unreadable"; status: number };

export async function cvFileToText(file: File): Promise<CvFileResult> {
  if (file.size > MAX_CV_FILE_BYTES) return { ok: false, error: "too_large", status: 413 };
  try {
    const raw = await toText(file);
    if (raw === null) return { ok: false, error: "unsupported", status: 415 };
    const text = tidyCvText(raw);
    if (text.length < 40) return { ok: false, error: "empty", status: 422 };
    return { ok: true, text };
  } catch (e) {
    console.warn("[cv] could not read the file", e);
    return { ok: false, error: "unreadable", status: 422 };
  }
}
