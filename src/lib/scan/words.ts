/**
 * From recognised words to CV text (D-094): keep the lines and their order,
 * drop what the engine made of photos and rules, and repair what it is known
 * to get wrong. Pure.
 */
export interface Word {
  text: string;
  /** 0–100, as the engine reports it. It can be sure and wrong, so it is only used to drop noise. */
  conf: number;
  /** Words with the same line number share a line; a new block starts a new paragraph. */
  line: string;
  block: string;
  box: { x: number; y: number; w: number; h: number };
}

const ARABIC = /[\u0621-\u064A]/;
const LATIN = /[A-Za-z]/;
/** Direction marks the engine adds, and vowel marks it imagines (tanween fath and shadda are kept: people type them). */
const EXTRAS = /[\u200e\u200f\u202a-\u202e\u2066-\u2069\u0640]|[\u064C-\u0650\u0652]/g;

/** Read the engine's tab-separated output. */
export function parseTsv(tsv: string): Word[] {
  const out: Word[] = [];
  for (const row of tsv.split("\n")) {
    const c = row.split("\t");
    if (c[0] !== "5" || c.length < 12) continue;
    const text = c.slice(11).join("\t").replace(EXTRAS, "").trim();
    if (!text) continue;
    out.push({ text, conf: Number(c[10]), block: `${c[1]}.${c[2]}`, line: `${c[1]}.${c[2]}.${c[3]}.${c[4]}`, box: { x: Number(c[6]), y: Number(c[7]), w: Number(c[8]), h: Number(c[9]) } });
  }
  return out;
}

/** Words grouped into their lines, in reading order. */
export function linesOf(words: Word[]): Word[][] {
  const lines: Word[][] = [];
  for (const w of words) {
    const last = lines.at(-1);
    if (last && last[0]!.line === w.line) last.push(w);
    else lines.push([w]);
  }
  return lines;
}

const mean = (n: number[]) => (n.length ? n.reduce((a, b) => a + b, 0) / n.length : 0);
const letters = (s: string) => (s.match(/[\p{L}\p{N}]/gu) ?? []).length;

/** How well the page was read, 0–100: the average over words, longer words counting more. */
export function quality(words: Word[]): number {
  const total = words.reduce((n, w) => n + letters(w.text), 0);
  return total ? words.reduce((n, w) => n + w.conf * letters(w.text), 0) / total : 0;
}

/** Mostly Arabic, going by letters. */
export function mostlyArabic(words: Word[]): boolean {
  let ar = 0;
  let la = 0;
  for (const w of words) for (const ch of w.text) if (ARABIC.test(ch)) ar++;
    else if (LATIN.test(ch)) la++;
  return ar > la;
}

/** What stands where a number couldn't be read. Never a guess: a wrong figure could count against someone, a gap can't. */
export const UNREADABLE = "[?]";

const INDIC = /[\u0660-\u0669]/;
/** Arabic words that a percentage follows. */
const PERCENT_CUE = /^(?:ب|ال)?(?:نسبة|معدل)$/;

/**
 * In Arabic type "30%" is printed with the sign on the left, and the engine
 * reads that sign as digits: 9630, 9030, 1618 for 18%. It is no less sure of
 * them, so long bare numbers in Arabic lines get a second look as Latin text
 * (`percentIn`). Years are left alone.
 */
export function doubtfulNumbers(words: Word[]): Word[] {
  return linesOf(words)
    .filter((line) => line.some((w) => ARABIC.test(w.text)))
    .flat()
    .filter((w) => {
      const m = w.text.match(/^\(?(\d{3,5})\)?[.,،؛]?$/);
      return Boolean(m && !/^(?:19|20)\d\d$/.test(m[1]!));
    });
}

/** The percentage in a second reading of `was`, or null when it doesn't show one that fits. */
export function percentIn(was: string, second: string): string | null {
  const m = second.match(/%\s*(\d{1,3}(?:[.,]\d+)?)|(\d{1,3}(?:[.,]\d+)?)\s*%/);
  const n = m?.[1] ?? m?.[2];
  const digits = was.replace(/\D/g, "");
  return n && Number(n.replace(",", ".")) <= 100 && digits.endsWith(n.replace(/\D/g, "")) ? `${n}%` : null;
}

/**
 * Whether the page is typed with Arabic-Indic digits (٠–٩). The engine reads
 * most of them as something else, letters included. A lone ٠ is usually a bullet.
 */
export const hasIndicDigits = (words: Word[]) => words.filter((w) => /[\u0661-\u0669]/.test(w.text)).length >= 2;

/** A word as it should stand in an Arabic line, with numbers that can't be trusted taken out. */
function arabicWord(w: Word, before: Word | undefined, indicPage: boolean): string {
  const end = w.text.match(/[.,،؛)]*$/)![0];
  if (INDIC.test(w.text)) return UNREADABLE + end;
  if (/\d/.test(w.text)) {
    if (w.conf < (indicPage ? 90 : 75)) return UNREADABLE + end;
    // "By 967": a percentage that lost its sign, and with it who knows which digits.
    if (before && PERCENT_CUE.test(before.text) && /^\d{3,}[.,،؛)]*$/.test(w.text)) return UNREADABLE + end;
  }
  // ٥ is read as the letter ه, and ١ as an alef.
  if (indicPage && /^[هاأ][.,،؛)]*$/.test(w.text)) return UNREADABLE + end;
  return w.text;
}

/** The dot in front of a list line. The engine gives it many names (٠», ©, @), but it is always small and never a letter or a figure. */
function isDot(line: Word[]): boolean {
  const [first, ...rest] = line;
  if (!first || !rest.length || /[\p{L}1-9\u0661-\u0669]/u.test(first.text)) return false;
  const tall = rest.map((w) => w.box.h).sort((a, b) => a - b)[rest.length >> 1]!;
  return Math.max(first.box.w, first.box.h) < tall * 0.6;
}

/** One line of words as text, or null when it is noise: a photo, a logo, a rule. */
function lineText(line: Word[], arabicPage: boolean, indicPage: boolean): string | null {
  const dot = isDot(line);
  let words = (dot ? line.slice(1) : line).filter((w) => letters(w.text) > 0 || /^[|•·&+/%–—-]$/.test(w.text));
  // The odd word in the other script on a page without it is noise, not a name.
  const other = arabicPage ? LATIN : ARABIC;
  const mixed = words.filter((w) => other.test(w.text));
  if (mixed.length && mixed.length < words.length) words = words.filter((w) => !other.test(w.text) || w.conf >= (/^[a-z]+$/.test(w.text) ? 85 : 60));
  else if (mixed.length && !arabicPage && mean(mixed.map((w) => w.conf)) < 75) return null;
  if (!words.some((w) => letters(w.text) > 0)) return null;
  const real = words.filter((w) => letters(w.text) >= 2);
  if (!real.length || mean(real.map((w) => w.conf)) < 45) return null;
  words = words.filter((w) => w.conf >= 30 || letters(w.text) >= 3 || /\d/.test(w.text));
  const arabic = words.some((w) => ARABIC.test(w.text));
  // A bullet read as a zero or a letter.
  const zero = !dot && words.length > 1 && (/^[\d\u0660-\u0669]?\u0660$/.test(words[0]!.text) || (/^[0eo]$/.test(words[0]!.text) && /^[\p{Lu}\u0621-\u064A]/u.test(words[1]!.text)));
  if (zero) words = words.slice(1);
  let s = words.map((w, i) => (arabic ? arabicWord(w, words[i - 1], indicPage) : /\d/.test(w.text) && w.conf < 50 ? UNREADABLE : w.text)).join(" ");
  s = (dot || zero ? "• " : "") + s.replace(/^[•·°*»«¢©®▪●○.+]\s+(?=\S)/u, "• ");
  // Several gaps in a row are a rule or a pattern on the paper.
  s = s.replace(/(?:\s*\[\?\]){2,}/g, "");
  if (arabic) {
    s = s
      .replace(/([\u0621-\u064A\u064B\u0651])[,»]/g, "$1،")
      .replace(/([\u0621-\u064A\u064B\u0651]);/g, "$1؛")
      .replace(/%\s?(\d{1,3}(?:[.,]\d+)?)(?!\d)/g, "$1%");
  }
  s = s.replace(/\s+/g, " ").trim();
  return letters(s.replaceAll(UNREADABLE, "")) > 0 ? s : null;
}

/** The page as text. */
export function pageText(words: Word[]): string {
  const arabicPage = mostlyArabic(words);
  const indicPage = hasIndicDigits(words);
  const out: string[] = [];
  let block = "";
  for (const line of linesOf(words)) {
    const s = lineText(line, arabicPage, indicPage);
    if (!s) continue;
    if (block && line[0]!.block !== block) out.push("");
    block = line[0]!.block;
    out.push(s);
  }
  return out.join("\n");
}
