import { bare } from "./vocabulary";
import type { ItemContent, ItemHidden } from "@/lib/assessment/item-schema";
import type { Claim } from "./types";

/**
 * "Your work in your words": one question per scope or outcome claim
 * (methodology block B1). It names the claim's topic but never its figures
 * or result, so the numbers come from the person's memory, then a follow-up
 * asks them to rebuild the numbers (or for a detail only someone who did the
 * work would know). Fixed wording in both languages: the same claim always
 * gets the same question. Pure.
 */

export const CLAIM_RUBRIC_KEY = "cv-claim.account";

type L = "en" | "ar";

const TEXT = {
  title: { en: "Your work in your words", ar: "عملك بكلماتك" },
  scenario: {
    en: (topic: string) =>
      `This part is about your own work, not the story. Your CV mentions:\n\n“${topic}.”\n\nTell us about it as you remember it. There are no right answers here, and nothing is scored as a skill. Specific details help most: where things started, what you did yourself, and what changed.`,
    ar: (topic: string) =>
      `هذا الجزء عن عملك أنت، لا عن القصة. ورد في سيرتك الذاتية:\n\n«${topic}».\n\nحدّثنا عنه كما تتذكره. لا توجد هنا إجابات صحيحة أو خاطئة، ولا يُحتسب هذا الجزء درجةً في المهارات. التفاصيل المحددة هي الأكثر فائدة: من أين بدأ الأمر، وما الذي فعلته بنفسك، وما الذي تغيّر.`,
  },
  prompt: { en: "Answer each part in a few sentences.", ar: "أجب عن كل جزء ببضع جمل." },
  outcome: [
    { id: "start", en: ["Where things started", "What did it look like before? Give the starting figures if you remember them."], ar: ["نقطة البداية", "كيف كان الوضع قبل ذلك؟ اذكر الأرقام الأولى إن كنت تتذكرها."] },
    { id: "part", en: ["Your part", "What did you do yourself, and what did others do? Who decided?"], ar: ["دورك أنت", "ما الذي فعلته بنفسك، وما الذي فعله غيرك؟ ومن اتخذ القرار؟"] },
    { id: "result", en: ["What changed", "What was the result, over what period, and how was it measured?"], ar: ["ما الذي تغيّر", "ما النتيجة، وخلال أي مدة، وكيف قِيست؟"] },
  ],
  scope: [
    { id: "scope", en: ["What you were responsible for", "How many people, how much money, and which decisions could you make on your own?"], ar: ["حدود مسؤوليتك", "كم شخصًا، وكم من المال، وما القرارات التي كنت تتخذها وحدك؟"] },
    { id: "decision", en: ["One decision", "Describe one decision you made in that role: what you weighed, and what it cost."], ar: ["قرار واحد", "صِف قرارًا اتخذته في هذا الدور: ما الذي وازنت بينه، وما الذي كلّفه؟"] },
    { id: "handover", en: ["Handing it over", "If someone took this over tomorrow, what would they most need to know?"], ar: ["التسليم", "لو تسلّم شخص آخر هذه المسؤولية غدًا، فما أهم ما يحتاج إلى معرفته؟"] },
  ],
  rebuild: {
    en: "Rebuild the main figure: how was it worked out? What was counted, from what starting point, and over what period?",
    ar: "أعِد بناء الرقم الرئيسي: كيف حُسب؟ وما الذي احتُسب، ومن أي نقطة بداية، وخلال أي مدة؟",
  },
  insider: {
    en: "What is one thing about this work that only someone who did it would know: a problem you hit, a number that surprised you, or something you would now do differently?",
    ar: "ما الشيء الذي لا يعرفه إلا من قام بهذا العمل بنفسه: مشكلة واجهتها، أو رقم فاجأك، أو أمر ستفعله اليوم بشكل مختلف؟",
  },
} as const;

/** What the follow-up asks: rebuild the numbers when the claim has a figure to rebuild. */
export function followUpFor(claim: Pick<Claim, "metrics">): "rebuild" | "insider" {
  return claim.metrics.some((m) => m.unit === "percent" || m.unit === "currency" || m.unit === "time") ? "rebuild" : "insider";
}

export function claimProbe(claim: Pick<Claim, "band" | "topic" | "metrics">, locale: L): { content: ItemContent; hidden: ItemHidden } {
  const sections = (claim.band === "SCOPE" ? TEXT.scope : TEXT.outcome).map((s) => ({ id: s.id, label: s[locale][0], hint: s[locale][1] }));
  const content: ItemContent = {
    title: TEXT.title[locale],
    scenario: TEXT.scenario[locale](`\u2068${bare(claim.topic)}\u2069`),
    materials: [],
    task: { kind: "design", prompt: TEXT.prompt[locale], design: { sections } },
    probe: { prompt: TEXT[followUpFor(claim)][locale] },
  };
  const hidden: ItemHidden = {
    rubric: [
      {
        competencyKey: CLAIM_RUBRIC_KEY,
        anchors: [
          "No checkable detail: general statements only.",
          "One concrete detail (a figure, a period or an own action).",
          "Several concrete details; the person's own part is clear.",
          "Specific and consistent: starting point, own action, result and period, with figures that hang together.",
          "As 4, plus a detail only someone who did the work would know (a problem hit, a surprise, a trade-off).",
        ],
      },
    ],
    strongIndicators: [],
    redFlags: [],
    embeddedDetail: null,
  };
  return { content, hidden };
}
