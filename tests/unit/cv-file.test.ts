import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { contactOf, readClaimsOffline, redactIdentity } from "@/lib/claims";
import { cvFileToText } from "@/lib/cv-file";
import { linesFromPieces, mendLamAlef, type PdfPiece } from "@/lib/pdf-lines";

const dir = path.join(__dirname, "../fixtures/cvs");
async function read(name: string) {
  const r = await cvFileToText(new File([await readFile(path.join(dir, name))], name));
  if (!r.ok) throw new Error(r.error);
  return r.text;
}

/**
 * Real files, made the way people make them: a browser or Google Docs
 * (layla-ar, omar, rana), LibreOffice (layla-libre) and Word (layla-word).
 */
describe("CV files", () => {
  it.each(["layla-ar.pdf", "layla-libre.pdf", "layla-word.docx"])("reads an Arabic CV in reading order: %s", async (file) => {
    const text = (await read(file)).replace(/[\u064B-\u0652]/g, "");
    expect(text).toContain("خفضت زمن تجهيز الطلبات بنسبة 30% عام 2022 بإعادة تصميم مسار الالتقاط");
    expect(text).toContain("أدرت ميزانية تشغيل سنوية قدرها 400,000 دينار");
    expect(text).toContain("قدت فريقا من 12 موظفا");
    expect(text).toMatch(/مشرفة عمليات، شركة عمان للخدمات اللوجستية \| 2019 - 2024/);
    expect(text).toContain("التفاوض، التخطيط وتحديد الأولويات، إدارة أصحاب المصلحة");
  });

  it("keeps English names whole inside an Arabic line", async () => {
    expect(await read("layla-libre.pdf")).toContain("Power BI وMicrosoft Excel (مستوى متقدم)");
  });

  it.each([
    ["layla-ar.pdf", "ليلى حداد", "layla.haddad@example.com"],
    ["layla-libre.pdf", "ليلى حداد", "layla.haddad@example.com"],
    ["layla-word.docx", "ليلى حداد", "layla.haddad@example.com"],
    ["omar-two-column.pdf", "Omar Nasser", "omar.nasser@example.com"],
    ["rana.pdf", "Rana Haddad", "rana.haddad@example.com"],
  ])("finds who %s belongs to, then takes them out", async (file, name, email) => {
    const text = await read(file);
    expect(contactOf(text)).toEqual({ name, email });
    const { text: clean } = redactIdentity(text);
    expect(clean).not.toContain(name);
    expect(clean).not.toContain(email);
    expect(clean).toContain("[name]");
    // Cleaned again when it is stored and when it is read: nothing more may go.
    expect(redactIdentity(clean).text).toBe(clean);
  });

  it("finds the result in an Arabic line whether or not it is marked", async () => {
    for (const f of ["layla-ar.pdf", "layla-libre.pdf", "layla-word.docx"]) {
      const claims = readClaimsOffline(redactIdentity(await read(f)).text, { roleSkills: [] });
      expect(claims.some((c) => c.band === "OUTCOME" && /30%/.test(c.quote)), f).toBe(true);
    }
  });

  it("says plainly why a file can't be used", async () => {
    const as = async (body: string | Uint8Array, name: string) => cvFileToText(new File([body as BlobPart], name));
    expect(await as("x".repeat(100), "cv.pages")).toMatchObject({ ok: false, error: "unsupported" });
    expect(await as("too short", "cv.txt")).toMatchObject({ ok: false, error: "empty" });
    expect(await as("not really a pdf at all, just text in a file with that name", "cv.pdf")).toMatchObject({ ok: false, error: "unreadable" });
    expect(await as(new Uint8Array(10 * 1024 * 1024 + 1), "cv.pdf")).toMatchObject({ ok: false, error: "too_large" });
  });
});

describe("names", () => {
  const CV = "Contact\nAmman\nProfile\nOperations lead\nLayla Haddad\nReduced order time by 30% in 2022.\nPage 2 - Layla Haddad";

  it("uses the invitation's name to find it anywhere", () => {
    const { text } = redactIdentity(CV, { name: "Layla Haddad" });
    expect(text).not.toMatch(/Layla|Haddad/);
    expect(text).toContain("Reduced order time by 30% in 2022.");
    expect(text).toContain("Operations lead");
  });

  it("turns a name in capitals back into a name for the invitation", () => {
    expect(contactOf("OMAR AL-NASSER\nOmar@Example.com\nOperations lead").name).toBe("Omar Al-Nasser");
    expect(contactOf("Summary of work\n2019 to 2024").email).toBeNull();
  });
});

describe("Arabic PDF lines", () => {
  const p = (str: string, x: number, width: number, eol = false): PdfPiece => ({ str, x, y: 100, width, size: 12, eol });

  it("puts letters in reading order and keeps figures left to right", () => {
    expect(linesFromPieces([p("30%", 10, 20), p(" ", 30, 4), p("ﺔ", 34, 6), p("ﺒ", 40, 4), p("ﺴ", 44, 8), p("ﻨ", 52, 4), p("ﺑ", 56, 4)])).toBe("بنسبة 30%");
  });

  it("turns a flipped lam-alef back, and leaves right words alone", () => {
    expect(mendLamAlef("تحديد األولويات وإدارة العمالء")).toBe("تحديد الأولويات وإدارة العملاء");
    expect(mendLamAlef("الأولويات والعملاء واتصال")).toBe("الأولويات والعملاء واتصال");
  });
});
