/**
 * Remove identity details from a CV before any model writes questions about
 * it or evaluates it (CV rule: identity is never an input). Removes contact
 * details, links, the name line at the top, and labelled personal fields
 * (birth date, age, gender, nationality, marital status, religion, address,
 * ID numbers, photo, salary), in English and Arabic.
 *
 * It keeps everything else exactly as written, so quotes taken from the
 * redacted text can still be found in the original. Pure.
 */

export interface Redaction {
  text: string;
  /** Kinds of detail removed, for the audit log (never the values). */
  removed: string[];
}

const EMAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu;
const URL = /\b(?:https?:\/\/|www\.)\S+|\b(?:linkedin|github|behance|twitter|x|instagram|facebook)\.com\/\S*/gi;
/** Phone-number candidates; kept only with 9–15 digits, so year ranges ("2019 - 2023") and amounts stay. */
const PHONE = /(?:\+|00)?\d[\d\s().-]{7,}\d/g;
const isPhone = (m: string) => {
  const digits = m.replace(/\D/g, "").length;
  return digits >= 9 && digits <= 15;
};

/** Labels whose value on the same line is personal, not professional. */
const PERSONAL_LABELS = [
  "name",
  "full name",
  "date of birth",
  "birth date",
  "dob",
  "born",
  "place of birth",
  "age",
  "gender",
  "sex",
  "nationality",
  "citizenship",
  "marital status",
  "religion",
  "address",
  "home address",
  "passport",
  "passport no",
  "id number",
  "national id",
  "iqama",
  "visa status",
  "driving licence",
  "driving license",
  "photo",
  "current salary",
  "expected salary",
  "salary expectation",
  "salary",
  "phone",
  "mobile",
  "email",
  "الاسم",
  "الاسم الكامل",
  "تاريخ الميلاد",
  "مكان الميلاد",
  "العمر",
  "الجنس",
  "الجنسية",
  "الحالة الاجتماعية",
  "الديانة",
  "الدين",
  "العنوان",
  "مكان الإقامة",
  "رقم الهوية",
  "الهوية الوطنية",
  "رقم الإقامة",
  "جواز السفر",
  "رقم الجواز",
  "الصورة",
  "الراتب الحالي",
  "الراتب المتوقع",
  "الراتب",
  "الهاتف",
  "الجوال",
  "البريد الإلكتروني",
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const LABEL_LINE = new RegExp(`^(\\s*(?:[-•*·▪]\\s*)?(?:${PERSONAL_LABELS.map(escape).join("|")})\\s*[:：\\-–—]\\s*)(.+)$`, "gimu");

/** Standalone personal facts that carry no label. */
const BARE_PERSONAL = [
  /\b\d{2}\s*(?:years?\s*old|yrs?\s*old|y\/o)\b/gi,
  /\b(?:male|female|married|single|divorced|widowed)\b(?=\s*(?:[,|•\n]|$))/gi,
  /(?:^|\s)(?:ذكر|أنثى|متزوج|متزوجة|أعزب|عزباء|مطلق|مطلقة)(?=\s*(?:[،,|•\n]|$))/gmu,
  /عمري\s*\d{2}/g,
];

/** Letters only, lower case, without Arabic marks: for comparing names. */
const nameKey = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064B-\u0652\u0640]/g, "").replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ").trim();

/** Name parts we can know: the invitation's name, and the letters before @ in the CV's own address. */
function knownNames(cv: string, name: string | null | undefined): { words: Set<string>; joined: Set<string> } {
  const words = new Set(nameKey(name ?? "").split(" ").filter((w) => w.length >= 2));
  const joined = new Set<string>();
  for (const m of cv.matchAll(EMAIL)) {
    const parts = m[0].split("@")[0]!.toLowerCase().split(/[^a-z]+/).filter((w) => w.length >= 3);
    parts.forEach((w) => words.add(w));
    if (parts.length) joined.add(parts.join(""));
  }
  return { words, joined };
}

/** Words that make a top line a heading or a job title rather than a name. */
const NOT_A_NAME = /\d|@|:|curriculum|résumé|resume|\bcv\b|profile|summary|experience|manager|engineer|analyst|director|officer|specialist|consultant|developer|designer|accountant|lead\b|head\b|السيرة|الذاتية|ملخص|الخبرات|مدير|مهندس|محلل|أخصائي|مستشار|محاسب|مطور|مصمم/i;

function looksLikeName(line: string): boolean {
  const t = line.trim();
  if (t.length < 3 || t.length > 48 || NOT_A_NAME.test(t)) return false;
  const words = t.split(/\s+/);
  if (words.length < 2 || words.length > 5) return false;
  const latin = words.every((w) => /^[A-Z][\p{L}'’.-]*$/u.test(w) || /^[A-Z]{2,}$/.test(w));
  const arabic = words.every((w) => /^[؀-ۿ]+$/.test(w));
  return latin || arabic;
}

/** The line that is the person's name: a known name anywhere, else a name-like line among the first three. */
function nameLine(lines: string[], known: { words: Set<string>; joined: Set<string> }): number {
  const isKnown = (line: string) => {
    const key = nameKey(line);
    const words = key.split(" ");
    return words.filter((w) => known.words.has(w)).length >= Math.min(2, words.length) || known.joined.has(key.replace(/ /g, ""));
  };
  const anywhere = lines.findIndex((l) => looksLikeName(l) && isKnown(l));
  if (anywhere >= 0) return anywhere;
  let seen = 0;
  for (let i = 0; i < lines.length && seen < 3; i++) {
    if (!lines[i]!.trim()) continue;
    // Already taken out: reading a cleaned CV again must not remove the line below it.
    if (lines[i]!.trim() === "[name]") return -1;
    seen++;
    if (looksLikeName(lines[i]!)) return i;
  }
  return -1;
}

/** The name and address at the top of a CV, to fill in an invitation. Read before anything is removed. */
export function contactOf(cv: string): { name: string | null; email: string | null } {
  const lines = cv.split("\n");
  const i = nameLine(lines, knownNames(cv, null));
  const labelled = cv.match(/^\s*(?:full name|name|الاسم الكامل|الاسم)\s*[:：\-–—]\s*(.{3,60})$/imu)?.[1]?.trim();
  const raw = i >= 0 ? lines[i]!.trim() : (labelled ?? null);
  const name = raw && raw === raw.toUpperCase() && /[A-Z]/.test(raw) ? raw.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase()) : raw;
  return { name: name ? name.replace(/\s+/g, " ") : null, email: cv.match(EMAIL)?.[0]?.toLowerCase() ?? null };
}

/** `name`: the person's name when it is known (from their invitation), so it is found wherever it stands. */
export function redactIdentity(cv: string, opts: { name?: string | null } = {}): Redaction {
  const removed = new Set<string>();
  let text = cv;
  const known = knownNames(cv, opts.name);
  const swap = (re: RegExp, token: string, kind: string) => {
    text = text.replace(re, (m) => {
      removed.add(kind);
      return m.startsWith(" ") || m.startsWith("\n") ? m[0] + token : token;
    });
  };
  text = text.replace(LABEL_LINE, (_m, label: string) => {
    removed.add("personal_field");
    return `${label}[removed]`;
  });
  swap(EMAIL, "[email]", "email");
  swap(URL, "[link]", "link");
  text = text.replace(PHONE, (m) => {
    if (!isPhone(m)) return m;
    removed.add("phone");
    return "[phone]";
  });
  for (const re of BARE_PERSONAL) swap(re, "[removed]", "personal_field");

  // The name usually sits alone near the top; in a two-column CV it can be further down.
  const lines = text.split("\n");
  const at = nameLine(lines, known);
  const names = [opts.name?.trim(), at >= 0 ? lines[at]!.trim() : null].filter((n): n is string => Boolean(n && /\s/.test(n)));
  if (at >= 0) {
    lines[at] = "[name]";
    removed.add("name");
  }
  text = lines.join("\n");
  // The same full name again, in a page header or a closing line.
  for (const n of new Set(names)) {
    text = text.replace(new RegExp(`(?<!\\p{L})${n.split(/\s+/).map(escape).join("\\s+")}(?!\\p{L})`, "giu"), () => {
      removed.add("name");
      return "[name]";
    });
  }
  return { text, removed: [...removed].sort() };
}
