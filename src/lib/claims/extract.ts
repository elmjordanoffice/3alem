import type { AccountAnalysis, ClaimRole, DetailKind, Metric, MetricUnit } from "./types";

/**
 * Small, deterministic readers shared by the offline CV reader and the
 * offline account checker: numbers with their units, the part someone says
 * they played, and concrete details. English and Arabic. Pure.
 */

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
/** Arabic-Indic digits and their separators to Latin, one character for one, so offsets still line up. */
export function latinDigits(s: string): string {
  return s.replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d))).replace(/٬/g, ",").replace(/٫/g, ".").replace(/٪/g, "%");
}

const CURRENCY_WORDS: [RegExp, string][] = [
  [/^(sar|sr|ر\.?س|ريال(?:ات)?(?: سعودي)?)$/i, "SAR"],
  [/^(jod|jd|دينار(?: أردني)?)$/i, "JOD"],
  [/^(aed|درهم(?: إماراتي)?)$/i, "AED"],
  [/^(usd|us\$|\$|دولار)$/i, "USD"],
  [/^(eur|€|يورو)$/i, "EUR"],
  [/^(gbp|£|جنيه)$/i, "GBP"],
  [/^(egp)$/i, "EGP"],
  [/^(kwd)$/i, "KWD"],
  [/^(qar)$/i, "QAR"],
];
const CURRENCY = "SAR|SR|JOD|JD|AED|USD|US\\$|EUR|GBP|EGP|KWD|QAR|\\$|€|£|ريال(?:ات)?|دينار|درهم|دولار|يورو";
const MAGNITUDE = "k|m|mn|bn|b|million|billion|thousand|مليون|ملايين|مليار|ألف|آلاف";
const PEOPLE =
  "people|persons?|staff|employees|engineers|analysts|accountants|members|direct reports|reports|heads|fte?s?|agents|nurses|teachers|developers|designers|consultants|موظف(?:ا|ين|ون)?|أشخاص|شخص(?:ا)?|أعضاء|محلل(?:ين)?|مهندس(?:ا|ين)?|محاسب(?:ين)?";
const TIME = "days?|weeks?|months?|years?|hours?|quarters?|يوم(?:ا)?|أيام|أسبوع(?:ا)?|أسابيع|شهر(?:ا)?|أشهر|شهور|سنة|سنوات|عام(?:ا)?|أعوام|ساعة|ساعات|ربع";
const PERCENT = "%|٪|percent|per cent|pct|بالمئة|بالمائة|في المئة|في المائة";

const METRIC_RE = new RegExp(
  `(?:(?<cur1>${CURRENCY})\\s?)?(?<![\\p{L}\\p{N}.,])(?<num>\\d{1,3}(?:[,٬]\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)(?:\\s?(?<mag>${MAGNITUDE})(?![\\p{L}]))?(?:[\\s-]?(?<unit>${PERCENT}|${CURRENCY}|${PEOPLE}|${TIME})(?![\\p{L}]))?`,
  "giu",
);

const DAYS: [RegExp, number][] = [
  [/^(hours?|ساعة|ساعات)$/i, 1 / 24],
  [/^(days?|يوم(?:ا)?|أيام)$/i, 1],
  [/^(weeks?|أسبوع(?:ا)?|أسابيع)$/i, 7],
  [/^(months?|شهر(?:ا)?|أشهر|شهور)$/i, 30],
  [/^(quarters?|ربع)$/i, 91],
  [/^(years?|سنة|سنوات|عام(?:ا)?|أعوام)$/i, 365],
];

function currencyOf(word: string | undefined): string | null {
  if (!word) return null;
  for (const [re, code] of CURRENCY_WORDS) if (re.test(word.trim())) return code;
  return null;
}

function magnitude(m: string | undefined): number {
  if (!m) return 1;
  const k = m.toLowerCase();
  if (k === "k" || k === "thousand" || k === "ألف" || k === "آلاف") return 1e3;
  if (k === "m" || k === "mn" || k === "million" || k === "مليون" || k === "ملايين") return 1e6;
  if (k === "b" || k === "bn" || k === "billion" || k === "مليار") return 1e9;
  return 1;
}

export interface FoundMetric extends Metric {
  index: number;
}

/** Every number with a unit we understand. Years on their own (2019) are not metrics. */
export function metricsIn(text: string): FoundMetric[] {
  const t = latinDigits(text);
  const out: FoundMetric[] = [];
  for (const m of t.matchAll(METRIC_RE)) {
    const g = m.groups ?? {};
    const raw = text.slice(m.index!, m.index! + m[0].length).trim();
    const base = Number(g.num!.replace(/[,٬]/g, ""));
    if (!Number.isFinite(base)) continue;
    const unitWord = g.unit?.toLowerCase();
    const cur = currencyOf(g.cur1) ?? currencyOf(g.unit);
    let unit: MetricUnit;
    let value = base * magnitude(g.mag);
    if (unitWord && new RegExp(`^(?:${PERCENT})$`, "i").test(unitWord)) unit = "percent";
    else if (cur) unit = "currency";
    else if (unitWord && new RegExp(`^(?:${PEOPLE})$`, "iu").test(unitWord)) unit = "people";
    else if (unitWord && new RegExp(`^(?:${TIME})$`, "iu").test(unitWord)) {
      unit = "time";
      value = base * (DAYS.find(([re]) => re.test(unitWord))?.[1] ?? 1);
    } else {
      // A bare year, a list number or a single digit is not a claim about size.
      if (!g.mag && base >= 1900 && base <= 2100 && Number.isInteger(base)) continue;
      if (!g.mag && base < 2) continue;
      unit = "count";
    }
    out.push({ value, unit, currency: unit === "currency" ? cur : null, raw, index: m.index! });
  }
  return out;
}

const TEAM_RE = /(?:team of(?: up to)?|teams? totalling|managed|managing|leading|led|lead|supervised|supervising|فريق(?:ا|اً|ًا)?\s*(?:من|مكون(?:ا)? من|يضم)|فرق(?:ا)? تضم|أدرت|أشرفت على|قدت)\s+(?:a team of\s+)?(\d{1,4})/iu;

/** The size of a team the text says someone led or worked in. */
export function teamSizeIn(text: string): number | null {
  const t = latinDigits(text);
  const people = metricsIn(text).find((m) => m.unit === "people");
  if (people) return people.value;
  const m = t.match(TEAM_RE);
  return m ? Number(m[1]) : null;
}

const TIMEFRAME_RE =
  /\b(?:(?:19|20)\d{2}\s*(?:-|–|—|to)\s*(?:(?:19|20)\d{2}|present|now|current)|(?:in|within|over|after|during|across)\s+(?:\d+|a|one|two|three|four|five|six|seven|eight|nine|ten|twelve|eighteen)\s+(?:days?|weeks?|months?|quarters?|years?)|q[1-4]\s*(?:19|20)?\d{2}|(?:19|20)\d{2})\b|(?:خلال|في غضون|على مدى|بعد)\s+\S+\s*(?:يوم|أيام|أسبوع|أسابيع|شهر|أشهر|شهور|سنة|سنوات|عام|أعوام)?|(?:19|20)\d{2}/iu;

export function timeframeIn(text: string): string | null {
  const m = latinDigits(text).match(TIMEFRAME_RE);
  return m ? text.slice(m.index!, m.index! + m[0].length).trim() : null;
}

/** Verbs that say what part someone played, earliest match wins. */
const ROLE_PATTERNS: [ClaimRole, RegExp][] = [
  ["led", /\b(?:led|lead|leading|headed|heading|directed|directing|spearheaded|chaired|managed(?= (?:a |the )?(?:team|group|department|unit|\d))|ran)\b|(?:^|\s)(?:قاد|قدت|قيادة|ترأس|ترأست|رئاسة|أدار|أدرت|إدارة فريق|أشرف|أشرفت|الإشراف على)/iu],
  ["owned", /\b(?:owned|own|responsible for|accountable for|in charge of|built|designed|created|launched|established|set up|founded|introduced|implemented|delivered|developed|managed|drove|redesigned|rebuilt|automated|streamlined|reduced|increased|cut|saved|improved|grew|raised|generated|achieved|negotiated|secured)\b|(?:^|\s)(?:مسؤول(?:ة)? عن|المسؤولية عن|مسؤولا عن|أسس|أسست|أنشأ|أنشأت|صمم|صممت|طور|طورت|أطلق|أطلقت|نفذ|نفذت|بنى|بنيت|أعدت تصميم|أتمتة|أتمت|خفضت|خفض|زدت|رفعت|وفرت|حققت|حسنت|تفاوضت)/iu],
  ["contributed", /\b(?:contributed|participated|collaborated|worked on|worked with|part of|member of|involved in|co-?led|co-?owned|partnered)\b|(?:^|\s)(?:ساهم|ساهمت|المساهمة في|شارك|شاركت|المشاركة في|عضو في|عضوا في|تعاونت)/iu],
  ["supported", /\b(?:supported|supporting|assisted|assisting|helped|helping|aided|prepared (?:inputs|data) for)\b|(?:^|\s)(?:دعم|دعمت|ساعد|ساعدت|مساعدة|المساعدة في|ساندت)/iu],
];

export function roleIn(text: string): { role: ClaimRole; index: number; word: string } {
  let best: { role: ClaimRole; index: number; word: string } = { role: "unclear", index: Infinity, word: "" };
  for (const [role, re] of ROLE_PATTERNS) {
    const m = text.match(re);
    if (m && m.index! < best.index) best = { role, index: m.index!, word: m[0].trim() };
  }
  return best.index === Infinity ? { role: "unclear", index: -1, word: "" } : best;
}

/** First-person roles in an answer: "I led…", "I helped…", "قدتُ…". */
const OWN_ROLE_PATTERNS: [ClaimRole, RegExp][] = [
  ["supported", /\b(?:i|we)\s+(?:only\s+|mainly\s+|just\s+)?(?:helped|supported|assisted|prepared (?:the )?(?:data|inputs))\b|\bmy (?:manager|boss|director|lead|head) (?:led|ran|owned|drove|decided)|(?:^|\s)(?:ساعدت|دعمت|ساندت|كان مديري (?:يقود|المسؤول)|قاد مديري)/iu],
  ["contributed", /\b(?:i|we)\s+(?:contributed|was part of|were part of|worked with|participated|collaborated)\b|(?:^|\s)(?:ساهمت|شاركت|كنت جزءا|كنت ضمن)/iu],
  ["led", /\b(?:i)\s+(?:led|headed|ran|directed|chaired|managed the team|was the lead|was leading)\b|(?:^|\s)(?:قدت|ترأست|أدرت الفريق|كنت قائد|كنت المسؤول)/iu],
  ["owned", /\b(?:i)\s+(?:owned|was responsible|was accountable|built|designed|created|set up|decided|rebuilt|automated|introduced)\b|(?:^|\s)(?:كنت مسؤول|بنيت|صممت|أنشأت|قررت|أتمتت)/iu],
];

/** Sentence ends: a stop followed by a space or the end, or a line break (so "1.5" stays whole). */
const BOUNDARY = /[.!?؟](?=\s|$)|\n/g;

/** The sentence around a position, verbatim, for quotes. */
export function sentenceAt(text: string, index: number): string {
  let from = 0;
  let to = text.length;
  for (const m of text.matchAll(BOUNDARY)) {
    const end = m.index! + 1;
    if (end <= index) from = end;
    else {
      to = end;
      break;
    }
  }
  return text.slice(from, to).trim().slice(0, 240);
}

const DETAIL_PATTERNS: [DetailKind, RegExp][] = [
  ["own_action", /\bi\s+(?:led|built|designed|wrote|ran|set up|created|changed|decided|proposed|negotiated|presented|analysed|analyzed|reviewed|hired|trained|introduced|implemented|automated|reduced|cut|moved|asked|met|called|mapped|rebuilt|replaced|tested|piloted|merged|split|removed|added|agreed|pushed|convinced|escalated|tracked|measured|compared|calculated|interviewed)\b|(?:^|\s)(?:قمت ب|أعددت|قدت|صممت|بنيت|كتبت|اقترحت|قررت|تفاوضت|عرضت|حللت|راجعت|غيرت|غيّرت|أتمتت|قست|قارنت|حسبت|طلبت|اجتمعت|جربت|أزلت|أضفت|دمجت|نقلت)/iu],
  ["others_role", /\b(?:my (?:manager|boss|team|director|head|lead|colleague|peer)s?|the (?:cfo|ceo|coo|cto|board|client|customer|vendor|auditors?|regulator|finance director|it team|sales team|ops team|team lead|business partners?)|head of \w+|vp of \w+)\b|(?:^|\s)(?:مديري|فريقي|الفريق|المدير المالي|الرئيس التنفيذي|مجلس الإدارة|العميل|العملاء|المورد|المدقق|زميلي|زملائي|رئيس قسم|الإدارة العليا)/iu],
  ["method_tool", /\b(?:excel|power ?bi|tableau|sql|python|sap|oracle|netsuite|hyperion|anaplan|salesforce|hubspot|jira|figma|aws|azure|looker|qlik|vba|macros?|dashboards?|models?|templates?|workflows?|automation|driver-based|rolling forecast|zero-based|reconciliation|pivot|okrs?|kpis?|six sigma|lean|agile|scrum|kanban|ifrs|gaap|a\/b test|survey|interviews|checklist|playbook|sop)\b|(?:^|\s)(?:نموذج|نماذج|قالب|قوالب|لوحة|لوحات|أتمتة|نظام|مؤشرات|توقعات|إكسل|مطابقة|استبيان|مقابلات|قائمة تحقق|إجراءات)/iu],
  ["obstacle", /\b(?:problem|issue|challenge|pushback|push back|resist(?:ed|ance)?|delay(?:ed)?|went wrong|mistake|hard part|difficult|surpris(?:ed|ing)|didn'?t work|did not work|failed|blocker|objection|disagree(?:d|ment)?|conflict|trade-?off|risk)\b|(?:^|\s)(?:مشكلة|تحد|تحدي|صعوبة|صعب|مقاومة|تأخير|تأخر|خطأ|لم ينجح|اعتراض|خلاف|مفاضلة|مخاطر|عائق)/iu],
  ["baseline", /\b(?:before|used to|previously|baseline|at the start|originally|was taking|had been|at first|starting point|from \d)\b|(?:^|\s)(?:قبل ذلك|سابقا|سابقًا|في البداية|كان يستغرق|كانت تستغرق|نقطة البداية|من \d)/iu],
];

/**
 * Read a person's own account of a CV claim without a model: concrete
 * details (with their sentence as the quote), numbers, and the part they say
 * they played. The model-based checker returns the same shape.
 */
export function analyseAccountOffline(text: string): AccountAnalysis {
  const details: AccountAnalysis["details"] = [];
  const seen = new Set<string>();
  const add = (kind: DetailKind, index: number) => {
    const quote = sentenceAt(text, index);
    const key = `${kind}:${quote}`;
    if (!quote || seen.has(key)) return;
    seen.add(key);
    details.push({ kind, quote });
  };
  for (const [kind, re] of DETAIL_PATTERNS) {
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let n = 0;
    for (const m of text.matchAll(g)) {
      add(kind, m.index! + (m[0].length - m[0].trimStart().length));
      if (++n >= 2) break;
    }
  }
  const numbers = metricsIn(text)
    .filter((m) => m.unit !== "count" || m.value >= 3)
    .map(({ index, ...m }) => ({ ...m, quote: sentenceAt(text, index) }));
  for (const m of metricsIn(text)) add("number", m.index);
  const tf = latinDigits(text).match(new RegExp(TIMEFRAME_RE.source, "iu"));
  if (tf) add("timeframe", tf.index!);

  let role: ClaimRole = "unclear";
  let roleQuote: string | null = null;
  let at = Infinity;
  for (const [r, re] of OWN_ROLE_PATTERNS) {
    const m = text.match(re);
    if (m && m.index! < at) {
      at = m.index!;
      role = r;
      roleQuote = sentenceAt(text, m.index! + (m[0].length - m[0].trimStart().length));
    }
  }
  return { details, numbers, role, roleQuote };
}
