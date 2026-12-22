import type { CandidateModel, RoleProfile, roleFit } from "@/lib/engine";
import type { ReportNarrative } from "@/lib/ai/prompts/report-writer";
import type { ReportPoint, ReportProfile } from "./report-profile";
import type { ReportContent, ReportDomain, ReportEvidence, ReportSkill } from "./report-types";
import { guideFor } from "@/lib/framework/interview-guide";

/**
 * Narrative without a language model: careful templates over the computed
 * profile. Plainer than the AI writer, but held to the same rule: every claim
 * cites evidence that exists.
 *
 * Hire reports are written for the hiring team. Grow and Team reports are
 * written to the person, in a development voice: no role fit, no interview,
 * and a plan for what to practise next (D-078).
 */

const QUESTIONS: Record<string, { en: [string, string]; ar: [string, string] }> = {
  technical: {
    en: ["Tell us about a technical problem you diagnosed that others had missed. How did you find the cause?", "What would you have checked first if the obvious fix had failed?"],
    ar: ["حدّثنا عن مشكلة تقنية شخّصتها وفاتت غيرك. كيف وصلت إلى السبب؟", "ما الذي كنت ستتحقق منه أولاً لو فشل الحل الواضح؟"],
  },
  "critical-thinking": {
    en: ["Describe a time the data pointed one way and you suspected it was wrong. What did you do?", "What evidence would have changed your conclusion?"],
    ar: ["صف موقفاً أشارت فيه البيانات إلى اتجاه وشككت في صحتها. ماذا فعلت؟", "ما الدليل الذي كان سيغير استنتاجك؟"],
  },
  judgment: {
    en: ["Walk us through a decision where every option had a real cost. How did you weigh them?", "Looking back, what would you weigh differently?"],
    ar: ["خذنا خطوة بخطوة في قرار كان لكل خيار فيه ثمن حقيقي. كيف وازنت بينها؟", "عند النظر إلى الوراء، ما الذي كنت ستزنه بطريقة مختلفة؟"],
  },
  leadership: {
    en: ["Tell us about a time you had to bring people along on something they didn't agree with.", "What did you do when someone kept resisting?"],
    ar: ["حدّثنا عن مرة احتجت فيها إلى إقناع أشخاص بأمر لم يوافقوا عليه.", "ماذا فعلت عندما استمر أحدهم في المقاومة؟"],
  },
  management: {
    en: ["Describe a week when everything was urgent. How did you decide what to do first and what to delegate?", "What slipped, and how did you handle it?"],
    ar: ["صف أسبوعاً كان كل شيء فيه عاجلاً. كيف قررت ما تبدأ به وما تفوّضه؟", "ما الذي تأخر، وكيف تعاملت معه؟"],
  },
  communication: {
    en: ["Tell us about a difficult message you had to deliver. How did you prepare it for that audience?", "How did they react, and what did you adjust?"],
    ar: ["حدّثنا عن رسالة صعبة اضطررت إلى إيصالها. كيف أعددتها لذلك الجمهور؟", "كيف كان رد فعلهم، وما الذي عدّلته؟"],
  },
  "product-thinking": {
    en: ["Describe a time you reframed a problem before solving it. What changed?", "How did you check it worked for the people using it?"],
    ar: ["صف مرة أعدت فيها صياغة مشكلة قبل حلها. ما الذي تغير؟", "كيف تحققت من أنه نجح لمن يستخدمونه؟"],
  },
  collaboration: {
    en: ["Tell us about feedback that was hard to hear. What did you do with it?", "How would that colleague describe working with you?"],
    ar: ["حدّثنا عن ملاحظات كان سماعها صعباً. ماذا فعلت بها؟", "كيف سيصف ذلك الزميل العمل معك؟"],
  },
  adaptability: {
    en: ["Describe a time new information arrived halfway through and changed the plan. What did you do?", "What did you learn that you used later?"],
    ar: ["صف مرة وصلت فيها معلومات جديدة في منتصف العمل وغيّرت الخطة. ماذا فعلت؟", "ما الذي تعلمته واستخدمته لاحقاً؟"],
  },
};

const PRACTICE: Record<string, { en: string; ar: string }> = {
  technical: { en: "Diagnose unfamiliar problems from first principles and state what you don't know", ar: "شخّص مشكلات غير مألوفة من المبادئ الأولى واذكر ما لا تعرفه" },
  "critical-thinking": { en: "Case analyses with a hidden flaw in the data", ar: "تحليل حالات فيها خلل خفي في البيانات" },
  judgment: { en: "Trade-off dilemmas where every option has a cost", ar: "معضلات موازنة لكل خيار فيها ثمن" },
  leadership: { en: "Role-plays: bringing a sceptical colleague along", ar: "لعب أدوار: إقناع زميل متشكك" },
  management: { en: "Prioritisation and delegation under a fixed budget", ar: "ترتيب الأولويات والتفويض ضمن ميزانية محددة" },
  communication: { en: "Written work samples for different audiences", ar: "نماذج كتابية لجماهير مختلفة" },
  "product-thinking": { en: "Design challenges: reframe, then design for real users", ar: "تحديات تصميم: أعد الصياغة ثم صمّم لمستخدمين حقيقيين" },
  collaboration: { en: "Reflection after role-plays: how did they experience you?", ar: "التأمل بعد لعب الأدوار: كيف اختبروا تعاملك؟" },
  adaptability: { en: "Consequence chains where the situation changes mid-way", ar: "سلاسل عواقب يتغير فيها الموقف في منتصف الطريق" },
};

export function offlineNarrative(x: {
  locale: "en" | "ar";
  kind: "HIRE" | "GROW" | "TEAM_MEMBER";
  domains: ReportDomain[];
  evidence: Record<string, ReportEvidence>;
  fit: ReturnType<typeof roleFit>;
  hypotheses: ReportContent["hypotheses"];
  profile: ReportProfile;
  role: RoleProfile;
  catalog: Record<string, { name: string }>;
  model: CandidateModel;
}): ReportNarrative {
  const ar = x.locale === "ar";
  // Grow and Team reports speak to the person about their own development.
  const you = x.kind !== "HIRE";
  const team = x.kind === "TEAM_MEMBER";
  const measured = x.domains.flatMap((d) => d.subSkills.map((s) => ({ ...s, domain: d.key, domainName: d.name }))).filter((s) => s.observations > 0 && s.evidenceIds.length > 0);
  const byLow = [...measured].sort((a, b) => a.estimate - b.estimate || b.confidence - a.confidence);
  // For the plan only: the lowest measured levels, sure or not, are what practice starts with.
  const weak = byLow.filter((s) => s.estimate <= x.role.expectedLevel - 0.4 && !x.profile.strengths.some((t) => t.key === s.key)).slice(0, 3);

  // Which strengths and needs may be named is decided by the evidence rules (report-profile.ts), not here.
  const scenes = (ids: string[]) => {
    const titles = [...new Set(ids.map((id) => x.evidence[id]?.itemTitle).filter((v): v is string => Boolean(v)))];
    return new Intl.ListFormat(x.locale, { type: "conjunction" }).format(titles.map((title) => (ar ? `«${title}»` : `“${title}”`)));
  };
  const say = (p: ReportPoint) => ({
    skillKey: p.key,
    headline: p.name,
    explanation: ar
      ? `ظهر في ${scenes(p.evidenceIds)}.${p.shows ? ` وصف هذا المستوى: ${p.shows}` : ""}${p.underTime ? " ظهر ذلك تحت ضغط الوقت في هذا التقييم." : ""}`
      : `Seen in ${scenes(p.evidenceIds)}.${p.shows ? ` What this level looks like: ${p.shows}` : ""}${p.underTime ? " It showed mainly under time pressure in this assessment." : ""}`,
    evidenceIds: p.evidenceIds,
  });
  const strengths = x.profile.strengths.map(say);
  const developmentAreas = x.profile.needs.map(say);

  // How they decide: what they did when a fact changed halfway through a scene.
  const adapt = x.domains.find((d) => d.key === "adaptability");
  const changed = adapt?.subSkills.find((s) => s.key === "adaptability.handling-new-information") ?? adapt;
  const seen = (changed?.observations ?? 0) >= 3 ? (changed!.estimate >= 3.4 ? "revises" : changed!.estimate <= 2.6 ? "holds" : "partly") : "little";
  const HEAD = {
    revises: {
      en: [you ? "You change your mind when the facts change" : "Changes course when the facts change", "After a fact changed halfway through a scene, the answer changed with it, in proportion."],
      ar: [you ? "تراجع قرارك حين تتغيّر الوقائع" : "يراجع القرار حين تتغيّر الوقائع", "حين تغيّرت معلومة في منتصف الموقف، تغيّرت الإجابة معها وبالقدر المناسب."],
    },
    partly: {
      en: [you ? "You adjust part of the plan when the facts change" : "Adjusts part of the plan when the facts change", "After a fact changed halfway through a scene, part of the answer changed and part stayed as it was."],
      ar: [you ? "تعدّل جزءًا من خطتك حين تتغيّر الوقائع" : "يعدّل جزءًا من الخطة حين تتغيّر الوقائع", "حين تغيّرت معلومة في منتصف الموقف، تغيّر جزء من الإجابة وبقي جزء كما هو."],
    },
    holds: {
      en: [you ? "You tend to hold to your first decision" : "Tends to hold to a first decision", "After a fact changed halfway through a scene, the answer mostly stayed the same."],
      ar: [you ? "تميل إلى التمسك بقرارك الأول" : "ميل إلى التمسك بالقرار الأول", "حين تغيّرت معلومة في منتصف الموقف، بقيت الإجابة كما هي في الغالب."],
    },
    little: {
      en: [you ? "You had too few changes of plan to say" : "Too few changes of plan to say", "This assessment saw too few answers after a change to describe a pattern."],
      ar: ["لا تكفي المواقف المتغيّرة للحكم", "لم يشهد هذا التقييم عددًا كافيًا من الإجابات بعد تغيّر الموقف لوصف نمط واضح."],
    },
  } as const;
  const decisionPattern = { headline: HEAD[seen][x.locale][0], explanation: HEAD[seen][x.locale][1], evidenceIds: changed?.evidenceIds.slice(0, 2) ?? [] };

  // Interview questions: must-have gaps first, then the least certain areas. Each is aimed at the
  // sharpest sub-skill in the area and taken from the structured interview guide.
  const sharpest = (d: ReportDomain): ReportSkill => [...d.subSkills].filter((s) => s.observations > 0).sort((a, b) => a.confidence - b.confidence || a.estimate - b.estimate)[0] ?? d;
  const unsure = new Set(x.profile.unsure.map((u) => u.key));
  const gapKeys = new Set([...x.fit.gaps.map((g) => g.key), ...x.profile.needs.map((p) => p.domain)]);
  const ordered = [
    ...x.domains.filter((d) => gapKeys.has(d.key)),
    ...x.domains.filter((d) => unsure.has(d.key)),
    ...x.domains.filter((d) => !gapKeys.has(d.key) && (x.role.critical.includes(d.key) || d.observations > 0)).sort((a, b) => a.confidence - b.confidence),
    ...x.domains,
  ];
  const interviewQuestions: ReportNarrative["interviewQuestions"] = [];
  for (const d of ordered) {
    if (interviewQuestions.length >= 4) break;
    if (interviewQuestions.some((q) => q.skillKey.split(".")[0] === d.key)) continue;
    const s = sharpest(d);
    const g = guideFor(s.key) ?? guideFor(d.key);
    const legacy = QUESTIONS[d.key] ?? QUESTIONS.judgment!;
    const gap = gapKeys.has(d.key);
    interviewQuestions.push({
      question: g ? g.question[x.locale] : legacy[x.locale][0],
      followUp: g ? g.followUps[0][x.locale] : legacy[x.locale][1],
      skillKey: s.key,
      // A Team report never judges suitability: its questions are for a development conversation.
      why: team
        ? ar ? `سؤال لحديث عن تطوّرك في ${d.name}.` : `A question for a conversation about developing your ${d.name.toLowerCase()}.`
        : gap
          ? ar ? `جاء مستوى ${d.name} دون المستوى الذي يتطلبه الدور؛ تحقّق منه مباشرة.` : `${d.name} came out below the level this role needs; check it directly.`
          : unsure.has(d.key)
          ? ar ? `لا تكفي الأدلة في هذا التقييم للحكم على ${d.name}.` : `This assessment didn't gather enough evidence on ${d.name.toLowerCase()}.`
          : ar ? `الثقة في ${s.name} أقل من غيرها في هذا التقييم.` : `Confidence in ${s.name.toLowerCase()} is lower than in other areas of this assessment.`,
    });
  }

  const top = x.profile.strengths[0]?.name;
  const low = x.profile.needs[0]?.name;
  const fitWord = { STRONG: ar ? "قوية" : "strong", GOOD: ar ? "جيدة" : "good", PARTIAL: ar ? "جزئية" : "partial", WEAK: ar ? "ضعيفة" : "weak" }[x.fit.fit];
  const portrait = ar
    ? [
        top ? `أوضح نقاط القوة في هذا التقييم كانت ${top}.` : "لم تبرز نقطة قوة واضحة بأدلة كافية.",
        low ? `المجال الذي يستحق البناء أكثر هو ${low}.` : "ولم يظهر مجال تطوير واضح بأدلة كافية.",
        you ? "استخدم الخطة أدناه لتركّز تدريبك." : `الملاءمة العامة للدور ${fitWord}، ويُستحسن التحقق منها في المقابلة.`,
      ].join(" ")
    : [
        top ? `${you ? "Your" : "The"} clearest strength in this assessment was ${top.toLowerCase()}.` : "No single strength stood out with enough evidence.",
        low ? `The area most worth building is ${low.toLowerCase()}.` : "No development area stood out with enough evidence.",
        you ? "Use the plan below to focus your practice." : `Overall role fit is ${fitWord}; confirm it in the interview.`,
      ].join(" ");

  const plan =
    you
      ? (weak.length ? weak : byLow.slice(0, 3)).slice(0, 3).map((s) => ({
          skillKey: s.key,
          why: ar ? `أقل مستوياتك الحالية (${s.estimate}).` : `One of your lowest current levels (${s.estimate}).`,
          practice: [PRACTICE[s.domain]?.[x.locale] ?? ""],
          days30: ar ? "أكمل ثلاث جلسات تدريب على هذه المهارة واكتب ملاحظة بعد كل واحدة." : "Complete three practice sessions on this skill and write a short note after each.",
          days60: ar ? "طبّق ما تعلمته في موقف حقيقي في عملك واطلب ملاحظات محددة." : "Apply it in one real situation at work and ask for specific feedback.",
          days90: ar ? "أعد التقييم لترى إن تغيّر مستواك." : "Re-assess to see whether your level has moved.",
          resources: [],
        }))
      : undefined;

  return { portrait, strengths, hiddenPotential: [], developmentAreas, decisionPattern, interviewQuestions: interviewQuestions.slice(0, 6), ...(plan ? { plan } : {}) };
}
