import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { contactOf, readClaimsOffline, redactIdentity } from "@/lib/claims";
import { cvFileToText } from "@/lib/cv-file";
import { canReadScans } from "@/lib/scan";
import { evenOut, tiltOf, type Gray } from "@/lib/scan/picture";
import { doubtfulNumbers, pageText, percentIn, quality, UNREADABLE, type Word } from "@/lib/scan/words";

const dir = path.join(__dirname, "../fixtures/cvs");
const cv = async (name: string) => cvFileToText(new File([await readFile(path.join(dir, name))], name));
const plain = (s: string) => s.replace(/[\u064B-\u0652]/g, "");

/** Words on numbered lines: "text" or ["text", confidence]. */
const page = (...lines: (string | [string, number])[][]): Word[] =>
  lines.flatMap((line, l) => line.map((w, i): Word => ({ text: Array.isArray(w) ? w[0] : w, conf: Array.isArray(w) ? w[1] : 93, line: `1.1.1.${l}`, block: "1.1", box: { x: i * 50, y: l * 30, w: 40, h: 20 } })));

describe("words from a scan", () => {
  it("gives Arabic percentages a second look, and leaves years and amounts alone", () => {
    const words = page(["رفعت", "الدقة", "بنسبة", "9618", "عام", "2022"], ["ميزانية", "قدرها", "400,000", "دينار"], ["Room", "9618"]);
    expect(doubtfulNumbers(words).map((w) => w.text)).toEqual(["9618"]);
    expect(percentIn("9618", "%18")).toBe("18%");
    expect(percentIn("967", "7%.")).toBe("7%");
    // The second reading has to agree with the first.
    expect(percentIn("9618", "%45")).toBeNull();
    expect(percentIn("9618", "9618")).toBeNull();
  });

  it("leaves a gap where a number can't be trusted, never a guess", () => {
    expect(pageText(page(["رفعت", "الدقة", "بنسبة", "1618", "خلال", "عام"]))).toBe(`رفعت الدقة بنسبة ${UNREADABLE} خلال عام`);
    expect(pageText(page(["ميزانية", "قدرها", ["1,900,00٠", 46], "ريال"]))).toBe(`ميزانية قدرها ${UNREADABLE} ريال`);
    // Arabic-Indic digits come out as other digits, or as letters.
    const indic = page(["خلال", "٢٠١٩", "و٢٠٢٤"], ["من", ["9", 60], "أيام", "إلى", "ه", "أيام"]);
    expect(pageText(indic).split("\n")[1]).toBe(`من ${UNREADABLE} أيام إلى ${UNREADABLE} أيام`);
  });

  it("keeps the CV's lines and drops the noise around them", () => {
    expect(pageText(page([["ra", 22], ["ks", 15]], ["Led", "a", "team", "of", "12."], [["|", 90]], ["0", "Cut", "delays", "by", "35%"]))).toBe("Led a team of 12.\n• Cut delays by 35%");
    expect(pageText(page(["٠", "قدت", "فريقًا,", "ثم", "إدارة"]))).toBe("• قدت فريقًا، ثم إدارة");
    expect(quality(page([["clear", 95]], [["x", 5]]))).toBeGreaterThan(75);
  });
});

describe("picture clean-up", () => {
  /** Lines of ink on grey paper that darkens to the right, turned by `deg`. */
  const sheet = (deg: number): Gray => {
    const [width, height] = [800, 1000];
    const data = new Uint8Array(width * height);
    const slope = Math.tan((deg * Math.PI) / 180);
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const row = y - x * slope;
        const paper = 235 - (x / width) * 90;
        const ink = x > 80 && x < 720 && row > 60 && row < 940 && ((row % 40) + 40) % 40 < 10 && x % 9 < 6;
        data[y * width + x] = ink ? paper * 0.25 : paper;
      }
    return { data, width, height };
  };

  it("makes shaded paper white and keeps the ink dark", () => {
    const { data, width } = evenOut(sheet(0));
    const at = (x: number, y: number) => data[y * width + x]!;
    expect(at(40, 500)).toBeGreaterThan(235);
    expect(at(790, 500)).toBeGreaterThan(235);
    expect(at(90, 405)).toBeLessThan(100);
    expect(at(711, 405)).toBeLessThan(100);
  });

  it.each([-4, -1.5, 0, 2.3])("finds how far the page is tilted: %s°", (deg) => {
    expect(Math.abs(tiltOf(evenOut(sheet(deg))) + deg)).toBeLessThanOrEqual(0.2);
  });
});

describe("personal details in a scan", () => {
  const clean = (text: string, name?: string) => redactIdentity(text, { name, scanned: true }).text;

  it("takes them out when signs and letters were misread", () => {
    const text = clean(
      "Rana Hadad\nFP&A Manager\nrana.haddad@example com | +966 S5 123 4S67 | linkedin com/in/ranahaddad\nNationality; Jordanian\nDate of birth 14/03/1988\nMarital status Married\nSenior Analyst, Najd Foods | 2020 - 2024\nCut the close from 9 days to 5.",
      "Rana Haddad",
    );
    expect(text).not.toMatch(/Rana|Hadad|example|966|4S67|Jordanian|1988|Married|ranahaddad/i);
    expect(text).toContain("FP&A Manager");
    expect(text).toContain("Senior Analyst, Najd Foods | 2020 - 2024\nCut the close from 9 days to 5.");
    expect(redactIdentity(text, { name: "Rana Haddad", scanned: true }).text).toBe(text);
  });

  it("does the same in Arabic", () => {
    const text = clean("سامي الخطب\nمحلل مالي أول\nتاريخ الميلاد 14/03/1988\nالجنسية أردني\nالحالة الاجتماعية؛ متزوج\nقدت فريقًا من 4 محللين", "سامي الخطيب");
    expect(text).not.toMatch(/سامي|الخطب|1988|أردني|متزوج/);
    expect(text).toContain("محلل مالي أول");
    expect(text).toContain("قدت فريقًا من 4 محللين");
  });

  it("takes out pieces of the name read a second time", () => {
    const text = clean("سامى الخطيب\nمي الخطي\nمحلل مالي أول\nHaddad\nSami Hadd\nHead of audit", "سامي الخطيب");
    expect(text.split("\n").slice(0, 3)).toEqual(["[name]", "[name]", "محلل مالي أول"]);
    expect(clean("Sami Haddad\nHadda\nAudit lead\nAdded value", "Sami Haddad")).toBe("[name]\n[name]\nAudit lead\nAdded value");
  });

  it("leaves work alone", () => {
    const work = "Gender pay review across 40 departments\nPassport renewals: 200 a day\nLinkedIn campaigns raised leads by 20%\nLinkedIn communications lead\nGrew sales by +15 000 units";
    expect(clean(work)).toContain("Gender pay review across 40 departments");
    expect(clean(work)).toContain("LinkedIn campaigns raised leads by 20%");
    expect(clean(work)).toContain("LinkedIn communications lead");
    expect(clean(work)).toContain("+15 000 units");
  });
});

/** The real engine, on made-up CVs printed, tilted and scanned. Needs tesseract-ocr and poppler-utils, as in the Docker image. */
describe.skipIf(!(await canReadScans()) && !process.env.CI)("scanned CVs", { timeout: 60_000 }, () => {
  it("reads an Arabic scan, percentages included", async () => {
    const r = await cv("sami-scan.pdf");
    expect(r).toMatchObject({ ok: true, scanned: true });
    if (!r.ok) return;
    const text = plain(r.text);
    expect(text).toContain("رفعت دقة التوقعات بنسبة 18% خلال عام واحد");
    expect(text).toMatch(/بنسبة 7% في عام 2017/);
    expect(text).toContain("2,500,000 ريال");
    expect(text).not.toMatch(/96(?:18|7)/);
    expect(contactOf(r.text, { scanned: true })).toEqual({ name: "سامي الخطيب", email: "sami.khatib@example.com" });
    const safe = redactIdentity(r.text, { name: "سامي الخطيب", scanned: true }).text;
    expect(safe).not.toMatch(/الخطيب|khatib|966|1988|أردني(?!ة)/);
    expect(readClaimsOffline(safe, { roleSkills: [] }).some((c) => c.band === "OUTCOME" && c.quote.includes("18%"))).toBe(true);
  });

  it("reads a photo lying on its side, and leaves the portrait and the personal details out", async () => {
    const r = await cv("maha-sideways-photo.jpg");
    expect(r).toMatchObject({ ok: true, scanned: true });
    if (!r.ok) return;
    expect(r.text).toContain("Delivered 14 client projects worth JOD 1.2 million.");
    expect(r.text).toContain("Cut average delays by 35% in 18 months.");
    const { name, email } = contactOf(r.text, { scanned: true });
    expect({ name, email }).toEqual({ name: "Maha Saleh", email: "maha.saleh@example.com" });
    expect(redactIdentity(r.text, { name, scanned: true }).text).not.toMatch(/Maha|Saleh|444 8210|Jordanian|Married/);
  });

  it("leaves gaps for Arabic-Indic digits instead of wrong figures", async () => {
    const r = await cv("sami-indic-scan.jpg");
    expect(r).toMatchObject({ ok: true, scanned: true });
    if (!r.ok) return;
    const work = plain(r.text).split("\n").filter((l) => /خفضت|رفعت|أدرت|أعددت|قدت/.test(l));
    expect(work.length).toBeGreaterThanOrEqual(5);
    // No figure in these lines can be read, so none may appear.
    expect(work.join("\n").match(/\d+/g) ?? []).toEqual([]);
    expect(work.join("\n")).toContain(UNREADABLE);
  });

  it("says when a picture is too unclear, and doesn't trust a file's name", async () => {
    expect(await cv("blurry-photo.jpg")).toMatchObject({ ok: false, error: "unclear" });
    expect(await cvFileToText(new File(["<svg xmlns='http://www.w3.org/2000/svg'/>".padEnd(200)], "cv.png", { type: "image/png" }))).toMatchObject({ ok: false, error: "unsupported" });
  });

  it("still reads a normal PDF as text", async () => {
    expect(await cv("rana.pdf")).toMatchObject({ ok: true, scanned: false });
  });
});

describe("list dots", () => {
  const at = (text: string, x: number, w: number, h: number): Word => ({ text, conf: 60, line: "1.1.1.1", block: "1.1", box: { x, y: 0, w, h } });
  it("turns a small mark in front of a line into a bullet, whatever the engine called it", () => {
    for (const mark of ["\u0660»", "©", "@", "*»", "\u0660"]) expect(pageText([at(mark, 0, 11, 11), at("خفضت", 20, 79, 18), at("المصروفات", 100, 120, 28), at("السنوية", 230, 90, 27)])).toBe("• خفضت المصروفات السنوية");
  });
  it("keeps a figure or a letter that starts a line", () => {
    expect(pageText([at("5", 0, 11, 14), at("years", 20, 60, 28), at("leading", 90, 80, 30)])).toBe("5 years leading");
  });
});
