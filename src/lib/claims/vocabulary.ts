import type { ClaimBand, ClaimStatus } from "./types";

/**
 * The one wording for each claim status (methodology Table 6). Reports never
 * paraphrase these: a status is a statement about what this assessment saw,
 * never a judgement of honesty. `employer` is for the hiring team; `person`
 * is what the candidate sees about their own CV. Arabic in Modern Standard
 * Arabic with Arabic punctuation.
 */

type Text = { en: string; ar: string };

export const STATUS_TEXT: Record<ClaimStatus, { employer: Text; person: Text; tone: "good" | "neutral" | "attention" }> = {
  PENDING: {
    employer: { en: "Not checked yet", ar: "لم يُراجَع بعد" },
    person: { en: "Not checked yet", ar: "لم يُراجَع بعد" },
    tone: "neutral",
  },
  SHOWN: {
    employer: { en: "Shown in this assessment at the level claimed", ar: "ظهر في هذا التقييم بالمستوى المذكور" },
    person: { en: "You showed this at the level on your CV", ar: "أظهرتَ هذا بالمستوى المذكور في سيرتك الذاتية" },
    tone: "good",
  },
  PARTLY_SHOWN: {
    employer: { en: "Partly shown in this assessment", ar: "ظهر جزئيًا في هذا التقييم" },
    person: { en: "Partly shown. A task at the level on your CV would show it fully", ar: "ظهر جزئيًا، ومهمة بالمستوى المذكور في سيرتك تُظهره كاملًا" },
    tone: "neutral",
  },
  NOT_SHOWN: {
    employer: {
      en: "Not shown in this assessment. This does not mean the claim is untrue; the tasks may not have matched how the person used this skill",
      ar: "لم يظهر في هذا التقييم، وهذا لا يعني أن المعلومة غير صحيحة؛ فربما لم تطابق المهام طريقة استخدام الشخص لهذه المهارة",
    },
    person: { en: "Not shown today. This is not a verdict on your CV", ar: "لم يظهر اليوم، وهذا ليس حكمًا على سيرتك الذاتية" },
    tone: "neutral",
  },
  ACCOUNT_CONSISTENT: {
    employer: {
      en: "Account specific and consistent with the CV. Figures not independently confirmed",
      ar: "جاء الوصف محددًا ومتسقًا مع السيرة الذاتية، ولم يُتحقق من الأرقام بشكل مستقل",
    },
    person: { en: "Your account was specific and matched your CV", ar: "جاء وصفك محددًا ومتسقًا مع سيرتك الذاتية" },
    tone: "good",
  },
  ACCOUNT_LITTLE_DETAIL: {
    employer: { en: "Account gave little checkable detail; a reference question may help", ar: "لم يتضمن الوصف تفاصيل كافية يمكن التحقق منها، وقد يفيد سؤال المرجع عنها" },
    person: {
      en: "Adding the starting point, the period and your own part would make this claim stronger",
      ar: "ذِكرُ نقطة البداية والمدة ودورك أنت يجعل هذه المعلومة أقوى",
    },
    tone: "neutral",
  },
  WORTH_CLARIFYING: {
    employer: { en: "The CV and the answer differ. Worth asking about", ar: "تختلف المعلومة بين السيرة الذاتية والإجابة، ويُستحسن السؤال عنها" },
    person: { en: "Your CV and your answer differ. You can add context", ar: "تختلف سيرتك الذاتية عن إجابتك، ويمكنك إضافة توضيح" },
    tone: "attention",
  },
  NEEDS_DOCUMENT: {
    employer: {
      en: "Can be confirmed with a document (for example, a Qiwa service certificate or a social security statement)",
      ar: "يمكن التأكد منه بوثيقة (مثل شهادة الخدمة من منصة قوى أو كشف الضمان الاجتماعي)",
    },
    person: { en: "You can add a document to confirm this", ar: "يمكنك إضافة وثيقة لتأكيد ذلك" },
    tone: "neutral",
  },
  CANDIDATE_RECORD: {
    employer: { en: "Document provided by the candidate; not checked with the issuer", ar: "وثيقة قدّمها المرشح، ولم يُتحقق منها لدى الجهة المصدرة" },
    person: { en: "Document added; not checked with the issuer", ar: "أُضيفت الوثيقة، ولم يُتحقق منها لدى الجهة المصدرة" },
    tone: "neutral",
  },
  CONFIRMED_WITH_ISSUER: {
    employer: { en: "Confirmed with the issuer", ar: "تم التأكد منه لدى الجهة المصدرة" },
    person: { en: "Confirmed with the issuer", ar: "تم التأكد منه لدى الجهة المصدرة" },
    tone: "good",
  },
  NOT_COVERED: {
    employer: { en: "Not covered by this assessment", ar: "لم يشمله هذا التقييم" },
    person: { en: "Not covered this time", ar: "لم يشمله التقييم هذه المرة" },
    tone: "neutral",
  },
};

/** A quoted line without its closing full stop, so the sentence around it ends once. */
export const bare = (s: string) => s.trim().replace(/[.。!?؟،,;:]+$/u, "");

/**
 * The status line for one claim: the fixed wording, except that an account
 * which never gave the CV's figure says so by name.
 */
export function statusText(c: { status: ClaimStatus; detail?: { unmentioned?: string[] } }, who: "employer" | "person", locale: "en" | "ar"): string {
  const fixed = STATUS_TEXT[c.status][who][locale];
  const figures = c.detail?.unmentioned ?? [];
  if (!figures.length || (c.status !== "ACCOUNT_LITTLE_DETAIL" && c.status !== "ACCOUNT_CONSISTENT")) return fixed;
  const list = figures.map((f) => (locale === "ar" ? `«${bare(f)}»` : `“${bare(f)}”`)).join(locale === "ar" ? " أو " : " or ");
  const missed =
    locale === "ar"
      ? `${who === "person" ? "لم تَرِد في إجابتك" : "لم تَرِد في الإجابة"} عبارة ${list}`
      : `${who === "person" ? "Your answer" : "The answer"} didn't mention ${list}`;
  if (c.status === "ACCOUNT_CONSISTENT") return locale === "ar" ? `${fixed}. و${missed}` : `${fixed}. ${missed}`;
  if (who === "person") return locale === "ar" ? `${missed}، وذِكرها يجعل هذا السطر أقوى` : `${missed}. Adding it would make this line stronger`;
  return locale === "ar" ? `${missed}، فلا يوجد بعد ما يدعم هذا السطر` : `${missed}, so nothing supports this line yet`;
}

/** "The CV says X; in the assessment the person said Y." */
export function differenceText(cvSays: string, accountSays: string, locale: "en" | "ar"): string {
  cvSays = bare(cvSays);
  accountSays = bare(accountSays);
  return locale === "ar"
    ? `تقول السيرة الذاتية: «${cvSays}»، وقال الشخص في التقييم: «${accountSays}».`
    : `The CV says “${cvSays}”; in the assessment the person said “${accountSays}”.`;
}

export const BAND_TEXT: Record<ClaimBand, Text> = {
  CAPABILITY: { en: "What they can do", ar: "ما يستطيع فعله" },
  SCOPE: { en: "What they were responsible for", ar: "ما كان مسؤولًا عنه" },
  OUTCOME: { en: "What they achieved", ar: "ما حققه" },
  FACT: { en: "Jobs, dates and qualifications", ar: "الوظائف والتواريخ والمؤهلات" },
};

/** Shown once above the claims, to every reader of the report. */
export const CLAIMS_NOTE: Text = {
  en: "These lines compare statements in the CV with what this assessment saw. They never judge honesty: a claim that was not shown may still be true, and figures are not checked with employers.",
  ar: "تقارن هذه الأسطر بين ما ورد في السيرة الذاتية وما ظهر في هذا التقييم، ولا تحكم على الصدق أبدًا؛ فالمعلومة التي لم تظهر قد تكون صحيحة، ولا يُتحقق من الأرقام لدى جهات العمل.",
};
