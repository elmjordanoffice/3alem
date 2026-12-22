import type { BankItem } from "@/lib/assessment/item-schema";
import type { BalancePair } from "@/lib/engine/balance";

/**
 * "How far would you go?": short situations with two opposite ways to act and
 * five positions between them (D-089). In half of each pair's situations the
 * facts call for one side, in the other half for the other, so the same habit
 * that is right in one is too much in the next. That is what makes an overused
 * strength visible; a preference on its own never reaches an employer.
 *
 * `right` is the position that fits the facts, from 1 (all of `a`) to 5 (all
 * of `b`). `flip` shows the sides the other way round, so clicking down one
 * side of the page doesn't add up to a pattern.
 */
interface Situation {
  id: string;
  pair: BalancePair;
  right: 1 | 2 | 4 | 5;
  flip?: true;
  text: { en: string; ar: string };
  a: { en: string; ar: string };
  b: { en: string; ar: string };
}

const S: Situation[] = [
  // decide: deciding alone and quickly (a) ↔ bringing people in first (b)
  {
    id: "slot",
    pair: "decide",
    right: 1,
    text: { en: "A client is on the phone. They will take either of two delivery slots, and both suit your team. Your colleagues are in a meeting for another hour.", ar: "عميل على الهاتف يقبل أيًا من موعدَي تسليم، وكلاهما يناسب فريقك. زملاؤك في اجتماع لساعة أخرى." },
    a: { en: "Pick a slot now and tell the team afterwards.", ar: "أختار موعدًا الآن وأخبر الفريق لاحقًا." },
    b: { en: "Check with everyone first, then call the client back.", ar: "أستشير الجميع أولًا ثم أعاود الاتصال بالعميل." },
  },
  {
    id: "cover",
    pair: "decide",
    right: 2,
    flip: true,
    text: { en: "The printer needs to know by 3 pm which of two cover colours to use. It is 2:30. The design lead is on a flight and said this morning that either is fine.", ar: "تحتاج المطبعة قبل الثالثة عصرًا إلى معرفة لون الغلاف من بين لونين، والساعة الآن 2:30. مسؤولة التصميم على متن طائرة، وقالت صباحًا إن أيًا منهما مناسب." },
    a: { en: "Choose one and send it.", ar: "أختار لونًا وأرسله." },
    b: { en: "Ask for more time until the design lead lands.", ar: "أطلب مهلة إلى أن تهبط طائرة مسؤولة التصميم." },
  },
  {
    id: "shifts",
    pair: "decide",
    right: 5,
    text: { en: "You are about to change the shift pattern for 14 people from next month. It will be hard to undo, and nobody has been asked about school runs or second jobs.", ar: "توشك على تغيير نظام الورديات لـ14 شخصًا بدءًا من الشهر القادم. سيصعب التراجع عنه، ولم يُسأل أحد عن توصيل الأبناء أو الأعمال الإضافية." },
    a: { en: "Announce the new pattern today so everyone can plan.", ar: "أعلن النظام الجديد اليوم ليتمكن الجميع من التخطيط." },
    b: { en: "Ask all 14 before you settle anything.", ar: "أسأل الأربعة عشر جميعًا قبل أن أحسم أي شيء." },
  },
  {
    id: "software",
    pair: "decide",
    right: 4,
    flip: true,
    text: { en: "You want to move the team to software you know and like. Two colleagues run the monthly accounts on the old one, and you don't know what it does for them.", ar: "تريد نقل الفريق إلى برنامج تعرفه وتفضّله. يُعدّ زميلان الحسابات الشهرية على البرنامج القديم، ولا تعرف ما الذي يوفره لهما." },
    a: { en: "Set the switch date now, so the change doesn't drag.", ar: "أحدد موعد الانتقال الآن حتى لا يطول التغيير." },
    b: { en: "Sit with both of them before you choose a date.", ar: "أجلس مع كليهما قبل اختيار أي موعد." },
  },
  // detail: checking thoroughly (a) ↔ keeping it moving (b)
  {
    id: "payroll",
    pair: "detail",
    right: 1,
    flip: true,
    text: { en: "You are about to release 230 salary payments. The total matches last month, but two people changed banks since then.", ar: "توشك على إصدار 230 راتبًا. يطابق المجموع الشهر الماضي، لكن شخصين غيّرا مصرفيهما منذ ذلك الحين." },
    a: { en: "Check every changed line before anything goes out.", ar: "أراجع كل سطر تغيّر قبل إصدار أي دفعة." },
    b: { en: "Release them now; the total matches.", ar: "أصدرها الآن، فالمجموع مطابق." },
  },
  {
    id: "safety",
    pair: "detail",
    right: 2,
    text: { en: "A safety notice for the factory floor is ready in two languages. The translation came from a new supplier, and no one here has read it through.", ar: "إشعار سلامة لأرضية المصنع جاهز بلغتين. جاءت الترجمة من مورد جديد ولم يقرأها أحد هنا كاملة." },
    a: { en: "Have it read line by line before it goes up.", ar: "أطلب قراءته سطرًا سطرًا قبل تعليقه." },
    b: { en: "Put it up today and correct it as people spot mistakes.", ar: "أعلّقه اليوم وأصححه كلما لاحظ أحد خطأ." },
  },
  {
    id: "visitors",
    pair: "detail",
    right: 5,
    flip: true,
    text: { en: "A colleague needs a rough idea of last quarter's visitor numbers for a chat in ten minutes. You have a figure that could be out by 3%.", ar: "يحتاج زميل إلى فكرة تقريبية عن عدد زوار الربع الماضي لحديث بعد عشر دقائق. لديك رقم قد يختلف عن الدقيق بنسبة 3%." },
    a: { en: "Rebuild the figure from the raw data first.", ar: "أعيد حساب الرقم من البيانات الأصلية أولًا." },
    b: { en: "Give the rough figure and say that it's rough.", ar: "أعطي الرقم التقريبي وأوضح أنه تقريبي." },
  },
  {
    id: "signup",
    pair: "detail",
    right: 4,
    text: { en: "This week you are showing a draft sign-up page to eight friendly customers, to learn what confuses them. Two of the icons don't match.", ar: "تعرض هذا الأسبوع مسودة صفحة تسجيل على ثمانية عملاء متعاونين لتعرف ما يربكهم. هناك أيقونتان غير متناسقتين." },
    a: { en: "Hold it back until every detail is right.", ar: "أؤجل العرض حتى تكتمل كل التفاصيل." },
    b: { en: "Show it to them as it is.", ar: "أعرضها عليهم كما هي." },
  },
  // candour: saying it plainly (a) ↔ saying it gently (b)
  {
    id: "slide",
    pair: "candour",
    right: 1,
    text: { en: "A colleague is about to present to the board with a wrong number on slide 3. They go in in five minutes and look nervous.", ar: "يستعد زميل لعرض أمام مجلس الإدارة وفي الشريحة 3 رقم خاطئ. سيدخل بعد خمس دقائق ويبدو عليه التوتر." },
    a: { en: "Tell them: slide 3 is wrong, and this is the right number.", ar: "أقول له: الرقم في الشريحة 3 خاطئ، وهذا هو الصحيح." },
    b: { en: "Ask gently whether they are happy with their slides.", ar: "أسأله بلطف إن كان مطمئنًا إلى شرائحه." },
  },
  {
    id: "supplier",
    pair: "candour",
    right: 2,
    flip: true,
    text: { en: "A supplier has missed three dates. Each time you wrote “no problem”. Now they say the next one may slip too, and your own client is waiting.", ar: "أخلّ مورد بثلاثة مواعيد، وكنت تكتب في كل مرة «لا مشكلة». يقول الآن إن الموعد القادم قد يتأخر أيضًا، وعميلك ينتظر." },
    a: { en: "Say plainly that one more delay means you move the order.", ar: "أقول بوضوح إن أي تأخير آخر يعني نقل الطلب إلى غيره." },
    b: { en: "Say you understand, and ask them to do their best.", ar: "أبدي تفهمي وأطلب منه أن يبذل ما في وسعه." },
  },
  {
    id: "firstwork",
    pair: "candour",
    right: 5,
    flip: true,
    text: { en: "A new colleague has just shown their first piece of work to the whole team. It is good for a first try and has three weak points. They look at you.", ar: "عرض زميل جديد أول عمل له أمام الفريق كله. العمل جيد كمحاولة أولى وفيه ثلاث نقاط ضعف، ثم نظر إليك." },
    a: { en: "Go through the three weak points now, while it's fresh.", ar: "أذكر نقاط الضعف الثلاث الآن والعمل حاضر في الأذهان." },
    b: { en: "Say what works, and keep the rest for later, one to one.", ar: "أذكر ما نجح فيه، وأترك الباقي لحديث بيننا لاحقًا." },
  },
  {
    id: "loss",
    pair: "candour",
    right: 4,
    text: { en: "A client came back to work today after a death in the family. A document they sent you has several mistakes. Nothing depends on it until next month.", ar: "عادت عميلة إلى العمل اليوم بعد وفاة في عائلتها. في مستند أرسلته إليك عدة أخطاء، ولا يتوقف عليه شيء قبل الشهر القادم." },
    a: { en: "Send back the list of mistakes today.", ar: "أعيد إليها قائمة الأخطاء اليوم." },
    b: { en: "Write a kind word first and leave the mistakes for later.", ar: "أكتب لها كلمة طيبة أولًا وأترك الأخطاء لوقت لاحق." },
  },
  // control: staying close to the work (a) ↔ handing it over (b)
  {
    id: "database",
    pair: "control",
    right: 1,
    flip: true,
    text: { en: "Someone in their second week will move the live customer records tonight. A mistake would stop orders for 4,000 people.", ar: "سينقل موظف في أسبوعه الثاني سجلات العملاء الفعلية الليلة. قد يوقف أي خطأ طلبات 4,000 شخص." },
    a: { en: "Do it together, step by step.", ar: "ننجزها معًا خطوة بخطوة." },
    b: { en: "Leave it to them and read the report tomorrow.", ar: "أتركها له وأقرأ التقرير غدًا." },
  },
  {
    id: "event",
    pair: "control",
    right: 2,
    text: { en: "A good colleague is running their first event abroad: new country, new venue, no local contact. They ask how often you want to talk in the last week.", ar: "يدير زميل كفء أول فعالية له خارج البلاد: بلد جديد ومكان جديد ولا جهة اتصال محلية. يسألك كم مرة تريد أن تتحدثا في الأسبوع الأخير." },
    a: { en: "Every day until it opens.", ar: "كل يوم حتى الافتتاح." },
    b: { en: "Only if something goes wrong.", ar: "فقط إن حدثت مشكلة." },
  },
  {
    id: "report",
    pair: "control",
    right: 5,
    text: { en: "A team member has run the monthly report without a mistake for two years. This month you have an idea for a different layout.", ar: "يُعدّ أحد أعضاء الفريق التقرير الشهري منذ عامين دون خطأ. خطرت لك هذا الشهر فكرة لتنسيق مختلف." },
    a: { en: "Go through the draft line by line and mark your changes.", ar: "أراجع المسودة سطرًا سطرًا وأدوّن تعديلاتي." },
    b: { en: "Mention the idea and leave the report to them.", ar: "أذكر الفكرة وأترك التقرير له." },
  },
  {
    id: "move",
    pair: "control",
    right: 4,
    flip: true,
    text: { en: "You asked an experienced colleague to plan the office move. The plan is sound, but it isn't how you would have done it.", ar: "طلبت من زميلة خبيرة التخطيط لنقل المكتب. الخطة سليمة، لكنها ليست كما كنت ستضعها." },
    a: { en: "Rework the plan your way.", ar: "أعيد وضع الخطة بطريقتي." },
    b: { en: "Keep the plan and ask about the one risk you see.", ar: "أبقي الخطة وأسأل عن الخطر الوحيد الذي أراه." },
  },
];

const TEXT = {
  en: {
    title: "How far would you go?",
    scenario:
      "Eight short situations from everyday work, each with two opposite ways to act. Choose how far towards either side you would go. Sometimes one side fits and sometimes the other; often it is a question of how much.",
    prompt: "For each situation, choose how far you would go.",
  },
  ar: {
    title: "إلى أي مدى ستذهب؟",
    scenario:
      "ثمانية مواقف قصيرة من العمل اليومي، في كل منها طريقتان متقابلتان للتصرف. اختر إلى أي مدى تميل إلى أي منهما. تناسب إحداهما الموقف أحيانًا والأخرى أحيانًا، والمسألة غالبًا مسألة مقدار.",
    prompt: "اختر في كل موقف إلى أي مدى ستذهب.",
  },
} as const;

const RUBRIC = {
  competencyKey: "collaboration.self-awareness",
  anchors: [
    "Goes the same way in every situation, whatever the facts.",
    "Adjusts in one or two situations; the rest follow a fixed habit.",
    "Adjusts in most situations, with one clear lean.",
    "Adjusts in almost every situation.",
    "Adjusts to the facts in every situation.",
  ],
};

/** Two pairs in one set, taking turns, so no two neighbours are about the same thing. */
function set(id: string, first: BalancePair, second: BalancePair): BankItem {
  const of = (p: BalancePair) => S.filter((s) => s.pair === p);
  const [x, y] = [of(first), of(second)];
  // a-leaning and b-leaning situations take turns too.
  const list = [x[0]!, y[2]!, x[2]!, y[0]!, x[3]!, y[1]!, x[1]!, y[3]!];
  const content = (l: "en" | "ar") => ({
    title: TEXT[l].title,
    scenario: TEXT[l].scenario,
    materials: [],
    task: {
      kind: "how_much" as const,
      prompt: TEXT[l].prompt,
      howMuch: { situations: list.map((s) => ({ id: s.id, text: s.text[l], left: (s.flip ? s.b : s.a)[l], right: (s.flip ? s.a : s.b)[l] })) },
    },
  });
  return {
    id,
    type: "FORCED_CHOICE_WORK_STYLE",
    difficulty: 2,
    dials: { ambiguity: 2, stakeholders: 2, conflictingConstraints: 2, stakes: 2, timePressure: 1, informationGaps: 1 },
    targets: ["collaboration.self-awareness"],
    roleFamilies: [],
    minutes: 4,
    storyPhase: "early",
    content: { en: content("en"), ar: content("ar") },
    hidden: {
      en: {
        rubric: [RUBRIC],
        strongIndicators: [],
        redFlags: [],
        embeddedDetail: null,
        howMuch: list.map((s) => ({ id: s.id, pair: s.pair, right: s.right, ...(s.flip ? { flip: true } : {}) })),
      },
    },
  };
}

export const ITEMS: BankItem[] = [set("ws-02-how-far-pace", "decide", "detail"), set("ws-03-how-far-people", "control", "candour")];
