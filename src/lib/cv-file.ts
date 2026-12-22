import "server-only";
import { hasArabic, linesFromPieces, type PdfPiece } from "./pdf-lines";
import { readPhoto, readScannedPdf, type ScanResult } from "./scan";

/**
 * Turn an uploaded CV (PDF, Word, text, Markdown, or a photo of one, up to
 * 10 MB) into plain text. Nothing is stored here. Shared by Grow
 * (/api/grow/cv), recruiters (/api/hire/cv) and the candidate start screen
 * (/api/a/:token/cv).
 */
export const MAX_CV_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_CV_TEXT = 40_000;

/** The first pages are plenty for a CV; a longer PDF is something else. */
const MAX_PDF_PAGES = 20;
/** A page with less text than this may be a picture; "Scanned by …" stamps are shorter. */
const PICTURE_PAGE_LETTERS = 100;

/** The file's text, and whether any of it was read from a picture (D-094). */
interface Reading {
  text: string;
  scanned: boolean;
}
class ScanProblem extends Error {
  constructor(readonly reason: Exclude<ScanResult, { ok: true }>["error"]) {
    super(reason);
  }
}
const lettersIn = (s: string) => (s.match(/[\p{L}\p{N}]/gu) ?? []).length;

/** Pages with Arabic are rebuilt from where the letters sit (see pdf-lines.ts); the rest keep the PDF's own order. */
async function pdfText(file: Uint8Array): Promise<Reading> {
  const { getDocumentProxy } = await import("unpdf");
  // The PDF library takes the bytes over, and the scan reader needs them too.
  const pdf = await getDocumentProxy(file.slice());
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
  // Pages without real text are read from their picture; that text is used only where it says clearly more.
  const pictures = pages.flatMap((p, i) => (lettersIn(p) < PICTURE_PAGE_LETTERS ? [i + 1] : []));
  if (!pictures.length) return { text: pages.join("\n"), scanned: false };
  const allPictures = pictures.length === pages.length;
  const read = await readScannedPdf(file, pictures).catch((e): ScanResult => {
    if (allPictures) throw e;
    console.warn("[cv] some pages could not be read from their picture", e);
    return { ok: false, error: "scan_unclear" };
  });
  let scanned = false;
  if (read.ok)
    read.pages.forEach((text, i) => {
      const at = pictures[i]! - 1;
      if (lettersIn(text) < Math.max(20, lettersIn(pages[at]!) * 1.5)) return;
      pages[at] = `${text}\n`;
      scanned = true;
    });
  // Nothing else to go on: say why. A server that can't read scans says "no text", as for an empty file.
  else if (allPictures && read.error !== "scan_unavailable" && lettersIn(pages.join("")) < PICTURE_PAGE_LETTERS) throw new ScanProblem(read.error);
  return { text: pages.join("\n"), scanned };
}

/** What a picture file starts with. The name and type a browser sends aren't proof. */
function isPicture(b: Uint8Array): boolean {
  const at = (i: number, s: string) => [...s].every((ch, k) => b[i + k] === ch.charCodeAt(0));
  return at(0, "\xff\xd8\xff") || at(0, "\x89PNG") || (at(0, "RIFF") && at(8, "WEBP"));
}

async function toText(file: File): Promise<Reading | null> {
  const name = file.name.toLowerCase();
  const buf = new Uint8Array(await file.arrayBuffer());
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    return pdfText(buf);
  }
  if (name.endsWith(".docx") || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const mammoth = await import("mammoth");
    const { value } = await mammoth.extractRawText({ buffer: Buffer.from(buf) });
    return { text: value, scanned: false };
  }
  if (/\.(?:jpe?g|png|webp)$/.test(name) || /^image\/(?:jpeg|png|webp)$/.test(file.type)) {
    if (!isPicture(buf)) return null;
    const r = await readPhoto(buf);
    if (r.ok) return { text: r.pages.join("\n"), scanned: true };
    if (r.error === "scan_unavailable") return null;
    throw new ScanProblem(r.error);
  }
  if (name.endsWith(".txt") || name.endsWith(".md") || file.type.startsWith("text/")) return { text: new TextDecoder().decode(buf), scanned: false };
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

/**
 * `scanned`: read from a picture, so a word or number may be wrong.
 * `unclear`: it is a picture, and too little of it could be read to be useful.
 */
export type CvFileResult = { ok: true; text: string; scanned: boolean } | { ok: false; error: "too_large" | "unsupported" | "empty" | "unclear" | "unreadable"; status: number };

export async function cvFileToText(file: File): Promise<CvFileResult> {
  if (file.size > MAX_CV_FILE_BYTES) return { ok: false, error: "too_large", status: 413 };
  try {
    const raw = await toText(file);
    if (raw === null) return { ok: false, error: "unsupported", status: 415 };
    const text = tidyCvText(raw.text);
    if (text.length < 40) return { ok: false, error: "empty", status: 422 };
    return { ok: true, text, scanned: raw.scanned };
  } catch (e) {
    if (e instanceof ScanProblem && e.reason === "scan_unclear") return { ok: false, error: "unclear", status: 422 };
    console.warn("[cv] could not read the file", e);
    return { ok: false, error: "unreadable", status: 422 };
  }
}
