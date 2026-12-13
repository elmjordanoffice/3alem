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

export function redactIdentity(cv: string): Redaction {
  const removed = new Set<string>();
  let text = cv;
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

  // The name usually sits alone on one of the first lines.
  const lines = text.split("\n");
  for (let i = 0, seen = 0; i < lines.length && seen < 3; i++) {
    if (!lines[i]!.trim()) continue;
    seen++;
    if (looksLikeName(lines[i]!)) {
      lines[i] = "[name]";
      removed.add("name");
      break;
    }
  }
  text = lines.join("\n");
  return { text, removed: [...removed].sort() };
}
