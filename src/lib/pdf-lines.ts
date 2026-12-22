/**
 * Rebuild lines of text from the pieces a PDF stores (pdf.js text items).
 *
 * A PDF places glyphs, not sentences. Arabic is often stored one shaped letter
 * at a time, from left to right on the page, so joining the pieces in order
 * gives every word backwards. Here a line that is mainly Arabic is read from
 * right to left by position, with Latin words and figures kept left to right,
 * and shaped letters are turned back into ordinary ones. Pure.
 */

export interface PdfPiece {
  str: string;
  x: number;
  y: number;
  width: number;
  /** Text size on the page. */
  size: number;
  eol: boolean;
}

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z\u00C0-\u024F]/;
/** Tashkeel and tatweel: positioned marks that a PDF often stores apart from their letter. */
const ONLY_MARKS = /^[\s\u0640\u064B-\u0652\u0670]+$/;
const count = (s: string, re: RegExp) => (s.match(new RegExp(re.source, "g")) ?? []).length;

export const hasArabic = (s: string) => ARABIC.test(s);

/** Shaped letters (isolated, initial, medial, final, ligatures) → the letters people type. */
export function plainArabic(s: string): string {
  return s
    .replace(/[\uFE70-\uFE7F]/g, (c) => c.normalize("NFKC").replace(/[\s\u0640]/g, ""))
    .replace(/[\uFB50-\uFDFF\uFE80-\uFEFC]/g, (c) => c.normalize("NFKC"))
    .replace(/\u0640+/g, "")
    .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "");
}

/** Join pieces in reading order, adding a space where the page shows one. */
function join(pieces: PdfPiece[], rtl: boolean): string {
  // Where a line stores its own spaces, a small gap inside an Arabic word is only a mark that was left out.
  const spaced = pieces.some((p) => p.str && (!p.str.trim() || /\S\s\S/.test(p.str)));
  let out = "";
  let prev: PdfPiece | null = null;
  for (const p of pieces) {
    if (prev) {
      const gap = rtl ? prev.x - (p.x + p.width) : p.x - (prev.x + prev.width);
      const size = Math.max(prev.size, p.size, 1);
      if (gap > size * 3) out += " | ";
      else if (gap > size * (rtl && spaced && hasArabic(prev.str) && hasArabic(p.str) ? 0.9 : 0.22) && !/\s$/.test(out) && !/^\s/.test(p.str)) out += " ";
    }
    out += p.str;
    prev = p;
  }
  return out;
}

const LETTER = /[\u0621-\u064A\u066E-\u06D3]/;

/**
 * Some programs store a marked letter ("تُ") as a piece with no width, next to
 * a blank one that holds its room on the page. Put the letter in that room,
 * and drop the zero-width leftovers that are not letters.
 */
function settle(pieces: PdfPiece[]): PdfPiece[] {
  const wide = (p: PdfPiece) => p.width > p.size * 0.05;
  if (!pieces.some(wide)) return pieces;
  const blanks = pieces.filter((p) => wide(p) && !p.str.trim());
  const used = new Set<PdfPiece>();
  const out: PdfPiece[] = [];
  for (const p of pieces) {
    if (wide(p)) {
      out.push(p);
      continue;
    }
    const str = [...p.str].filter((c) => LETTER.test(c)).join("");
    if (!str) continue;
    const room = blanks.find((b) => !used.has(b) && p.x >= b.x - 1 && p.x <= b.x + b.width + 1);
    if (room) used.add(room);
    out.push({ ...p, str, ...(room ? { x: room.x, width: room.width } : {}) });
  }
  return out.filter((p) => !used.has(p));
}

/**
 * "لا" is one shape, and some PDFs give its two letters the wrong way round:
 * "األولويات" for "الأولويات". No Arabic word starts that way, so it is safe to
 * turn back; once a CV shows the fault, a few endings that can't be anything
 * else are turned back too ("العمالء" → "العملاء").
 */
export function mendLamAlef(text: string): string {
  const start = /(?<![\u0621-\u064A])([وفبكل]?)ا([اأإآ])ل/g;
  if (!start.test(text)) return text;
  return text
    .replace(start, "$1ال$2")
    .replace(/الء(?![\u0621-\u064A])/g, "لاء")
    .replace(/(?<=[\u0621-\u064A]{2})الت(?![\u0621-\u064A])/g, "لات")
    .replace(/خالل(?![\u0621-\u064A])/g, "خلال")
    .replace(/عالق(?=[ةا])/g, "علاق")
    .replace(/إعال(?=[نم])/g, "إعلا")
    .replace(/استالم/g, "استلام")
    .replace(/سالمة/g, "سلامة");
}

/** A mainly Arabic line: right to left, with runs of Latin words and joined figures left as they are. */
function arabicLine(pieces: PdfPiece[]): string {
  const visual = settle(pieces).sort((a, b) => a.x - b.x || b.width - a.width);
  const blocks: PdfPiece[] = [];
  for (let i = 0; i < visual.length; ) {
    if (hasArabic(visual[i]!.str)) {
      blocks.push(visual[i++]!);
      continue;
    }
    let j = i;
    while (j < visual.length && !hasArabic(visual[j]!.str)) j++;
    // Everything between two Arabic pieces. With Latin words in it, that part reads left to right.
    let from = i;
    let to = j;
    const strong = (p: PdfPiece) => /[A-Za-z\u00C0-\u024F\d]/.test(p.str);
    while (from < to && !strong(visual[from]!)) blocks.push(visual[from++]!);
    const tail: PdfPiece[] = [];
    while (to > from && !strong(visual[to - 1]!)) tail.unshift(visual[--to]!);
    const run = visual.slice(from, to);
    const merge = (ps: PdfPiece[]): PdfPiece => ({ ...ps[0]!, str: join(ps, false), width: ps.at(-1)!.x + ps.at(-1)!.width - ps[0]!.x });
    if (run.some((p) => LATIN.test(p.str))) blocks.push(merge(run));
    else {
      // Figures: "400" "," "000" is one number; "2024" "-" "2019" are separate and turn round.
      let part: PdfPiece[] = [];
      for (const p of run) {
        const last = part.at(-1);
        if (last && p.x - (last.x + last.width) < p.size * 0.15 && !/\s/.test(last.str + p.str)) part.push(p);
        else {
          if (part.length) blocks.push(merge(part));
          part = [p];
        }
      }
      if (part.length) blocks.push(merge(part));
    }
    blocks.push(...tail);
    i = j;
  }
  return join(blocks.reverse(), true)
    // The per cent sign sits left of the figure on the page; it is written after it.
    .replace(/([%٪])\s?(\d[\d.,]*)(?![\d%٪])/g, "$2$1")
    // Brackets are mirrored on the page.
    .replace(/\)([^()]{1,60})\(/g, "($1)")
    .replace(/\s+([،؛:.,])(?=\s|$)/g, "$1");
}

/** Pieces of one page, in the order the PDF stores them → text, one line per line. */
export function linesFromPieces(pieces: PdfPiece[]): string {
  const lines: PdfPiece[][] = [];
  let line: PdfPiece[] = [];
  const flush = () => {
    if (line.some((p) => p.str.trim())) lines.push(line);
    line = [];
  };
  for (const raw of pieces) {
    const str = plainArabic(raw.str);
    const p = { ...raw, str };
    const at = line.find((x) => x.str.trim()) ?? line[0];
    if (at && Math.abs(at.y - p.y) > Math.max(at.size, p.size) * 0.5) flush();
    // Loose marks can't be placed reliably; the word reads the same without them.
    if (str && !(str.trim() && ONLY_MARKS.test(str))) line.push(p);
    if (raw.eol && !hasArabic(line.map((x) => x.str).join(""))) flush();
  }
  flush();
  const text = lines
    .map((ps) => {
      const s = ps.map((p) => p.str).join("");
      return count(s, ARABIC) > count(s, LATIN) ? arabicLine(ps) : join(ps, false);
    })
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  return mendLamAlef(text);
}
