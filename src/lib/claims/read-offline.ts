import { latinDigits, metricsIn, roleIn, teamSizeIn, timeframeIn } from "./extract";
import { skillsInText, type RoleSkill } from "./skills";
import type { Claim, ClaimBand, ClaimKind, Recency } from "./types";

/**
 * Turn a CV into typed claims without a model (the fallback when no AI key is
 * set; the model-based reader returns the same shape). It reads the CV line
 * by line, knows its sections (experience, education, skills…), and types
 * each line: a quantified result, a scope statement, a duty, a skills-list
 * entry, a credential, or a job with dates. Pure.
 */

type Section = "summary" | "experience" | "education" | "certifications" | "skills" | "projects" | "skip" | "unknown";

const SECTION_HEADS: [Section, RegExp][] = [
  ["experience", /^(work |professional |career |employment )?(experience|history)|^employment|^work history|^الخبر(ة|ات)( العملية| المهنية)?$|^السجل الوظيفي|^الخبرة$/i],
  ["education", /^(education|academic( background)?|qualifications)|^(التعليم|المؤهلات|المؤهل العلمي|المؤهلات العلمية)$/i],
  ["certifications", /^(certifications?|certificates?|licen[cs]es?|courses|training|professional development)|^(الشهادات( المهنية)?|الدورات( التدريبية)?|التدريب|الرخص)$/i],
  ["skills", /^((core|key|technical|professional) )?(skills|competencies|tools|expertise)|^(المهارات|الكفاءات|الأدوات|مهارات)( .*)?$/i],
  ["projects", /^(key |selected )?projects|^(المشاريع|أبرز المشاريع)$/i],
  ["summary", /^(professional )?(summary|profile|about( me)?|objective)|^(نبذة|الملخص|الملف المهني|الهدف المهني|نبذة مختصرة)$/i],
  ["skip", /^(languages|interests|hobbies|references|personal (details|information)|contact)|^(اللغات|الهوايات|المراجع|المعلومات الشخصية|التواصل)$/i],
];

const BULLET = /^\s*(?:[-–—•*·▪●◦‣⁃]|\d{1,2}[.)])\s*/;
const YEAR = /(?:19|20)\d{2}/;
const YEAR_RANGE = /((?:19|20)\d{2})\s*(?:-|–|—|to|إلى|حتى)\s*((?:19|20)\d{2}|present|now|current|today|حتى الآن|الآن|حاليا|حاليًا)/i;
const DEGREE = /\b(bachelor|master|mba|ph\.?d|doctorate|diploma|b\.?sc|m\.?sc|b\.?a\.?|m\.?a\.?|b\.?eng|m\.?eng|degree|university|college|graduated)\b|(بكالوريوس|ماجستير|دكتوراه|دبلوم|جامعة|كلية|تخرجت)/i;
const CERT = /\b(cpa|cma|cfa|acca|pmp|cia|socpa|cipd|shrm|itil|six sigma|prince2|aws certified|certified|certificate|certification|licen[cs]e|chartered)\b|(شهادة|زمالة|رخصة|معتمد|معتمدة)/i;
const YEARS_OF = /(\d{1,2})\+?\s*(?:years?|yrs?)\b|(\d{1,2})\s*(?:سنوات|سنة|عاما|عامًا)/i;
const OUTCOME_VERB = /\b(reduc|increas|grew|grow|cut|sav|improv|rais|generat|achiev|boost|lift|shorten|accelerat|lower|decreas|doubl|tripl|won|recover|exceed)\w*|(خفض|خفضت|تقليل|زيادة|زدت|رفع|رفعت|وفر|وفرت|توفير|حقق|حققت|حسن|حسنت|تحسين|ضاعف|تجاوز)/i;
const SCOPE_WORDS = /\b(budget|portfolio|p&l|p and l|responsible for|accountable for|team of|direct reports|headcount|managed a team|oversaw|span of)\b|(ميزانية|موازنة|محفظة|مسؤول عن|مسؤولة عن|فريق من|فريق يضم|مرؤوسين|أشرفت على)/i;
const SENIOR_TITLE = /\b(head|director|vp|vice president|chief|principal|partner|general manager)\b|(رئيس|مدير عام|مدير إدارة|نائب الرئيس)/i;
const PRESENT = /present|now|current|today|حتى الآن|الآن|حاليا|حاليًا/i;

function sectionOf(line: string): Section | null {
  const t = line.replace(/[:：]\s*$/, "").trim();
  if (t.length > 40 || t.split(/\s+/).length > 5) return null;
  for (const [s, re] of SECTION_HEADS) if (re.test(t)) return s;
  return null;
}

function recencyOf(endYear: number | null, present: boolean, now: Date): Recency {
  if (present) return "current";
  if (endYear === null) return "unknown";
  return now.getUTCFullYear() - endYear <= 3 ? "recent" : "older";
}

/** What the claim is about, with numbers and results taken out ("Reduced the monthly close …"). */
export function topicOf(text: string): string {
  const t = latinDigits(text)
    .replace(BULLET, "")
    // "a team of 12 warehouse staff" → "a team of warehouse staff"; "a team of 8 people" → "a team".
    .replace(/\b(teams?|group|crew)\s+of\s+(?:up to\s+|about\s+|around\s+|over\s+)?\d[\d,.]*\+?\s*/gi, "$1 of ")
    .replace(/\b(teams?|group|crew) of (?:people|members|employees|staff)\b/gi, "$1")
    .replace(/\b(?:by|from|to|of|over|under|within|in|at|for|worth|totalling|around|about|almost|nearly|approximately|~|≈)?\s*(?:SAR|SR|JOD|JD|AED|USD|US\$|EUR|GBP|\$|€|£)?\s*\d[\d,.]*\s*(?:%|٪|k|m|mn|bn|million|billion|thousand)?(?:[\s-]?(?:people|staff|employees|analysts|engineers|members|days?|weeks?|months?|years?|hours?|SAR|JOD|AED|USD))?/gi, " ")
    .replace(/(?:بنسبة|بمقدار|من|إلى|خلال|بقيمة|حوالي|نحو)?\s*\d[\d,.]*\s*(?:٪|%|مليون|مليار|ألف|ريال|دينار|درهم|دولار|موظف(?:ًا|ا|ين)?|يوم(?:ًا|ا)?|أيام|أشهر|شهر(?:ًا|ا)?|سنوات|سنة)?/g, " ")
    .replace(/\(\s*\)/g, " ")
    .replace(/\s+([,.;:،])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .replace(/[\s,;:،–—-]+$/g, "")
    .replace(/\s+(?:by|from|to|of|in|at|for|with|and|بنسبة|من|إلى|في|و)$/i, "")
    // "with of experience" → "of experience"; "a annual" → "an annual".
    .replace(/\b(?:with|by|from|to|in|at|for)\s+(?=(?:of|to|by|from|in|at|for)\b)/gi, "")
    .replace(/(^|\s)([Aa]) (?=[aeiouAEIOU])/g, "$1$2n ")
    .replace(/\s*[|•]\s*$/, "")
    .trim();
  const words = t.split(/\s+/);
  return words.length > 14 ? `${words.slice(0, 14).join(" ")} …` : t;
}

function specificityOf(line: string, metrics: number, team: number | null, timeframe: string | null): 0 | 1 | 2 | 3 {
  const tool = /\b(excel|power ?bi|tableau|sql|python|sap|oracle|netsuite|anaplan|salesforce|jira|figma|aws|azure|ifrs|gaap|six sigma|scrum|okr)\b|(نموذج|نظام|إكسل)/i.test(line);
  const n = Number(metrics > 0) + Number(team !== null) + Number(Boolean(timeframe)) + Number(tool);
  return Math.min(3, n) as 0 | 1 | 2 | 3;
}

function levelOf(role: Claim["roleInClaim"], senior: boolean): number {
  let level = 3;
  if (role === "led" || role === "owned") level += 1;
  if (role === "supported") level -= 1;
  if (senior && (role === "led" || role === "owned")) level += 1;
  return Math.max(2, Math.min(5, level));
}

export interface ReadOptions {
  /** Skills this role's assessment measures, with names, so claims point at testable skills. */
  roleSkills: RoleSkill[];
  now?: Date;
  /** Upper bound on claims kept (reading order). */
  max?: number;
}

export function readClaimsOffline(cv: string, opts: ReadOptions): Claim[] {
  const now = opts.now ?? new Date();
  const claims: Omit<Claim, "id">[] = [];
  let section: Section = "unknown";
  let recency: Recency = "unknown";
  let seniorJob = false;
  let offset = 0;
  const skillSeen = new Set<string>();

  const push = (c: Omit<Claim, "id">) => {
    if (!claims.some((x) => x.quote === c.quote)) claims.push(c);
  };

  for (const rawLine of cv.split("\n")) {
    const lineStart = offset;
    offset += rawLine.length + 1;
    const head = sectionOf(rawLine);
    if (head) {
      section = head;
      continue;
    }
    if (section === "skip") continue;
    const body = rawLine.replace(BULLET, "").trim();
    if (body.length < 3 || /\[(name|email|phone|link|removed)\]/.test(body) && body.length < 30) continue;
    const start = lineStart + rawLine.indexOf(body);
    const base = { quote: body, start, end: start + body.length };
    const words = body.split(/\s+/).length;
    // Word tests ignore Arabic marks ("خفّضتُ" is "خفضت"); quotes keep them.
    const plain = body.replace(/[\u064B-\u0652\u0640]/g, "");

    // A job line: a title or employer with dates. It sets recency for the lines under it.
    const range = body.match(YEAR_RANGE);
    if (range && words <= 16 && !OUTCOME_VERB.test(plain.replace(range[0], ""))) {
      const present = PRESENT.test(range[2]!);
      recency = recencyOf(present ? null : Number(range[2]), present, now);
      seniorJob = SENIOR_TITLE.test(plain);
      push({ ...base, kind: "employment", band: "FACT", topic: topicOf(body.replace(range[0], "")), skills: [], roleInClaim: "unclear", metrics: [], teamSize: null, timeframe: range[0], specificity: 1, evidenceStrength: 1, claimedLevel: null, recency });
      continue;
    }

    // "Skills: …" is a skills list wherever it sits, even under Education.
    const label = body.match(/^(?:(?:core |key |technical )?skills|tools|المهارات|الأدوات)\s*[:：]\s*/i);

    if (!label && (section === "education" || section === "certifications" || ((DEGREE.test(plain) || CERT.test(plain)) && words <= 14 && !OUTCOME_VERB.test(plain)))) {
      if (DEGREE.test(plain) || CERT.test(plain) || section === "certifications") {
        const tf = body.match(YEAR)?.[0] ?? null;
        push({ ...base, kind: "credential", band: "FACT", topic: topicOf(body), skills: skillsInText(body, opts.roleSkills), roleInClaim: "unclear", metrics: [], teamSize: null, timeframe: tf, specificity: 1, evidenceStrength: 1, claimedLevel: null, recency: "unknown" });
      }
      continue;
    }

    if (section === "skills" || label) {
      // A skills list: one claim per role skill it names, as written.
      const list = label ? body.slice(label[0].length) : body;
      for (const entry of list.split(/\s*[,|•·;/،]\s*/).filter((e) => e.length >= 2 && e.length <= 60)) {
        for (const key of skillsInText(entry, opts.roleSkills)) {
          if (skillSeen.has(key)) continue;
          skillSeen.add(key);
          const at = cv.indexOf(entry, start);
          push({ quote: entry, start: at >= 0 ? at : null, end: at >= 0 ? at + entry.length : null, kind: "skill", band: "CAPABILITY", topic: entry, skills: [key], roleInClaim: "unclear", metrics: [], teamSize: null, timeframe: null, specificity: 0, evidenceStrength: 0, claimedLevel: 3, recency: "unknown" });
        }
      }
      continue;
    }

    // "Ten years of experience in…" is about history: a record can check it.
    const yearsOf = body.match(YEARS_OF);
    if (yearsOf && /experience|خبرة/i.test(plain) && words <= 25) {
      push({ ...base, kind: "employment", band: "FACT", topic: topicOf(body), skills: skillsInText(body, opts.roleSkills), roleInClaim: "unclear", metrics: [], teamSize: null, timeframe: yearsOf[0], specificity: 1, evidenceStrength: 1, claimedLevel: null, recency: "unknown" });
      continue;
    }

    if (words < 4) continue;
    const metrics = metricsIn(body).map((m) => ({ value: m.value, unit: m.unit, currency: m.currency, raw: m.raw }));
    const team = teamSizeIn(plain);
    const timeframe = timeframeIn(body);
    const role = roleIn(plain).role;
    const skills = skillsInText(body, opts.roleSkills);
    const quantified = metrics.some((m) => m.unit === "percent" || m.unit === "currency" || m.unit === "time" || (m.unit === "count" && m.value >= 3));
    let band: ClaimBand;
    let kind: ClaimKind = section === "projects" ? "project" : "duty";
    let strength: Claim["evidenceStrength"];
    if (quantified && OUTCOME_VERB.test(plain)) {
      band = "OUTCOME";
      kind = section === "projects" ? "project" : "achievement";
      strength = 3;
    } else if (team !== null || SCOPE_WORDS.test(plain) || metrics.some((m) => m.unit === "currency")) {
      band = "SCOPE";
      strength = 2;
    } else {
      // A summary line without an action is a self-description, not a claim we can test.
      if (role === "unclear" && skills.length === 0) continue;
      if (section === "summary" && role === "unclear") continue;
      band = "CAPABILITY";
      strength = role === "led" || role === "owned" ? 2 : 1;
    }
    push({
      ...base,
      kind,
      band,
      topic: topicOf(body),
      skills,
      roleInClaim: role,
      metrics,
      teamSize: team,
      timeframe,
      specificity: specificityOf(body, metrics.length, team, timeframe),
      evidenceStrength: strength,
      claimedLevel: levelOf(role, seniorJob),
      recency: section === "summary" ? "unknown" : recency,
    });
  }
  return claims.slice(0, opts.max ?? 40).map((c, i) => ({ id: `c${i + 1}`, ...c }));
}
