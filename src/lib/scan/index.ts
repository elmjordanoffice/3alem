import "server-only";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { evenOut, tiltOf, type Gray } from "./picture";
import { doubtfulNumbers, pageText, parseTsv, percentIn, quality, type Word } from "./words";

/**
 * Read a scanned CV or a photo of one (D-094).
 *
 * It runs on our own server, with Tesseract, and never goes to an AI
 * provider: a scan still shows the person's name, photo and phone number,
 * and those are only taken out once there is text. Pictures are passed
 * through memory and never written to disk.
 *
 * One page is read at a time, whoever is asking, and at low priority, so a
 * small server keeps answering everyone else.
 */
export type ScanError = "scan_unavailable" | "scan_unclear" | "busy";
/** `pages`: the text of each page asked for, in order; empty for one that shows no words. */
export type ScanResult = { ok: true; pages: string[] } | { ok: false; error: ScanError };

/** A CV is one to three pages; the rest of a longer scan is certificates. */
export const MAX_SCAN_PAGES = 4;
/** A4 at 200 dots per inch. Larger is slower and reads no better. */
const LONG_SIDE = 2340;
/** Below this the text is guesswork. */
const MIN_QUALITY = 60;
const MIN_LETTERS = 60;
const MAX_WAITING = 40;
const STEP_TIMEOUT_MS = 90_000;
const LANGUAGES = ["ara", "eng"] as const;

/** Run a tool on bytes in memory. No secrets in its environment, a cap on memory and time, and low priority. */
function run(cmd: string, args: string[], input: Uint8Array, env: Record<string, string> = {}): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const child = spawn("sh", ["-c", 'ulimit -v 700000 2>/dev/null; ulimit -t 90 2>/dev/null; exec nice -n 10 "$0" "$@"', cmd, ...args], {
      stdio: ["pipe", "pipe", "ignore"],
      env: { PATH: process.env.PATH ?? "/usr/local/bin:/usr/bin:/bin", LANG: "C.UTF-8", HOME: tmpdir(), OMP_THREAD_LIMIT: "1", NODE_ENV: process.env.NODE_ENV, ...env },
    });
    const chunks: Buffer[] = [];
    let size = 0;
    const timer = setTimeout(() => child.kill("SIGKILL"), STEP_TIMEOUT_MS);
    child.stdout.on("data", (b: Buffer) => {
      size += b.length;
      if (size > 40_000_000) child.kill("SIGKILL");
      else chunks.push(b);
    });
    child.stdin.on("error", () => {}); // It stopped reading early; the exit code says why.
    child.on("error", (e) => (clearTimeout(timer), reject(e)));
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(Buffer.concat(chunks));
      else reject(new Error(`${cmd} stopped with ${code ?? "a signal"}`));
    });
    child.stdin.end(input);
  });
}

/** Tesseract's more accurate models for both languages, unpacked once from the npm packages that carry them. */
let models: Promise<string> | undefined;
function modelDir(): Promise<string> {
  models ??= (async () => {
    const dir = path.join(tmpdir(), "aalim-tessdata-4.0.0-best-int");
    await mkdir(dir, { recursive: true });
    for (const lang of LANGUAGES) {
      const to = path.join(dir, `${lang}.traineddata`);
      if (existsSync(to)) continue;
      const from = path.join(/*turbopackIgnore: true*/ process.cwd(), "node_modules", "@tesseract.js-data", lang, "4.0.0_best_int", `${lang}.traineddata.gz`);
      const part = `${to}.${process.pid}`;
      await writeFile(part, gunzipSync(await readFile(from)));
      await rename(part, to);
    }
    return dir;
  })();
  models.catch(() => (models = undefined));
  return models;
}

let tools: Promise<boolean> | undefined;
/** Whether this server has Tesseract and Poppler. The Docker image does; a bare Node server may not. */
export function canReadScans(): Promise<boolean> {
  tools ??= (async () => {
    try {
      await Promise.all([run("tesseract", ["--version"], new Uint8Array()), run("sh", ["-c", "command -v pdftoppm"], new Uint8Array()), modelDir()]);
      return true;
    } catch (e) {
      console.warn("[scan] scanned CVs can't be read on this server (needs tesseract-ocr and poppler-utils)", e instanceof Error ? e.message : e);
      return false;
    }
  })();
  return tools;
}

/** One page at a time, in the order asked. */
let tail: Promise<unknown> = Promise.resolve();
let waiting = 0;
async function inTurn<T>(work: () => Promise<T>): Promise<T> {
  waiting++;
  const mine = tail.then(work, work);
  tail = mine.catch(() => {});
  try {
    return await mine;
  } finally {
    waiting--;
  }
}

const sharp = async () => (await import("sharp")).default;

async function recognise(png: Uint8Array, o: { lang: string; psm: number; set?: string }): Promise<string> {
  const out = await run("tesseract", ["-", "-", "-l", o.lang, "--psm", String(o.psm), ...(o.set ? ["-c", o.set] : [])], png, { TESSDATA_PREFIX: await modelDir() });
  return out.toString("utf8");
}

/** Which way up the page is, as degrees to turn it clockwise: 0, 90, 180 or 270. */
async function turnOf(png: Uint8Array): Promise<number> {
  try {
    const out = (await run("tesseract", ["-", "-", "--psm", "0"], png)).toString("utf8");
    return Number(out.match(/^Rotate:\s*(\d+)/m)?.[1] ?? 0);
  } catch {
    return 0; // Too little text to tell.
  }
}

/** A page picture (any size, colour or not) → its words. */
async function wordsOn(picture: Uint8Array): Promise<{ words: Word[]; page: Buffer }> {
  const lib = await sharp();
  const { data, info } = await lib(picture, { limitInputPixels: 80_000_000, failOn: "none" })
    .autoOrient()
    .flatten({ background: "#ffffff" })
    .resize({ width: LONG_SIDE, height: LONG_SIDE, fit: "inside" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const even: Gray = evenOut({ data, width: info.width, height: info.height });
  const flat = { raw: { width: even.width, height: even.height, channels: 1 as const } };
  const level = (turn: number) => lib(even.data, flat).rotate(turn, { background: "#ffffff" }).greyscale().png({ compressionLevel: 1 }).toBuffer();

  const read = async (page: Buffer) => ({ page, words: parseTsv(await recognise(page, { lang: "ara+eng", psm: 3, set: "tessedit_create_tsv=1" })) });
  const first = await read(await level(tiltOf(even)));
  if (quality(first.words) >= 70 && first.words.length >= 15) return first;
  // Little came out: the page may be lying on its side.
  const turn = await turnOf(await level(0));
  if (!turn) return first;
  const turned = await lib(even.data, flat).rotate(turn).greyscale().raw().toBuffer({ resolveWithObject: true });
  const upright = { data: new Uint8Array(turned.data), width: turned.info.width, height: turned.info.height };
  const second = await read(await lib(upright.data, { raw: { width: upright.width, height: upright.height, channels: 1 } }).rotate(tiltOf(upright), { background: "#ffffff" }).greyscale().png({ compressionLevel: 1 }).toBuffer());
  return quality(second.words) > quality(first.words) ? second : first;
}

/** Percentages in Arabic get a second look, since the sign is often read as a digit. */
async function checkNumbers(page: Buffer, words: Word[]): Promise<void> {
  const lib = await sharp();
  const { width = 0, height = 0 } = await lib(page).metadata();
  for (const w of doubtfulNumbers(words).slice(0, 12)) {
    const m = 12;
    const left = Math.max(0, w.box.x - m);
    const top = Math.max(0, w.box.y - m);
    const box = { left, top, width: Math.min(width - left, w.box.w + m * 2), height: Math.min(height - top, w.box.h + m * 2) };
    const crop = await lib(page).extract(box).resize({ width: box.width * 3 }).png().toBuffer();
    const fixed = percentIn(w.text, await recognise(crop, { lang: "eng", psm: 8, set: "tessedit_char_whitelist=0123456789%.," }));
    if (fixed) w.text = fixed + (w.text.match(/[.,،؛)]+$/)?.[0] ?? "");
  }
}

async function readPages(pictures: (() => Promise<Uint8Array>)[]): Promise<ScanResult> {
  if (!(await canReadScans())) return { ok: false, error: "scan_unavailable" };
  if (waiting >= MAX_WAITING) return { ok: false, error: "busy" };
  const pages: { text: string; words: Word[] }[] = [];
  for (const next of pictures) {
    await inTurn(async () => {
      const { words, page } = await wordsOn(await next());
      await checkNumbers(page, words);
      pages.push({ words, text: pageText(words) });
    });
  }
  const readable = pages.reduce((n, p) => n + (p.text.match(/\p{L}/gu) ?? []).length, 0);
  if (readable < MIN_LETTERS || quality(pages.flatMap((p) => p.words)) < MIN_QUALITY) return { ok: false, error: "scan_unclear" };
  return { ok: true, pages: pages.map((p) => p.text) };
}

/** A photo or a picture file of a CV. */
export const readPhoto = (file: Uint8Array): Promise<ScanResult> => readPages([async () => file]);

/** The pages of a PDF that are pictures, by page number from 1. No more than `MAX_SCAN_PAGES` are read. */
export const readScannedPdf = (file: Uint8Array, pages: number[]): Promise<ScanResult> =>
  readPages(pages.slice(0, MAX_SCAN_PAGES).map((n) => async () => pgm(await run("pdftoppm", ["-gray", "-f", String(n), "-l", String(n), "-scale-to", String(LONG_SIDE), "-"], file))));

/** Poppler's plain greyscale output → PNG, which the picture library reads everywhere. */
async function pgm(b: Buffer): Promise<Buffer> {
  const m = b.subarray(0, 64).toString("latin1").match(/^P5\s+(\d+)\s+(\d+)\s+255\s/);
  if (!m) throw new Error("unexpected page picture");
  const [width, height] = [Number(m[1]), Number(m[2])];
  return (await sharp())(b.subarray(m[0].length, m[0].length + width * height), { raw: { width, height, channels: 1 } }).png({ compressionLevel: 1 }).toBuffer();
}
