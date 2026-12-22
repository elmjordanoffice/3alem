import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for general managers: a loss made by the way costs are booked, and an investment that fails on cash, not on profit. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-gm-01-close-east",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 3, stakes: 5, timePressure: 2, informationGaps: 3 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "critical-thinking.quantitative-reasoning"],
    roleFamilies: ["general-management"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "Close East?",
        scenario:
          "{{company}} works in three regions: North, Central and East. East shows a loss of 60 for the second year (all figures in thousands per year), and {{exec}} wants to close it and put the effort into North, which makes the most. You run all three regions and give your recommendation on Monday. Last year's results, a note from the finance team on how costs are booked and {{exec}}'s message are attached.",
        materials: [
          {
            kind: "table",
            id: "results",
            title: "Results by region, last year",
            columns: [
              { key: "line", label: "Line" },
              { key: "north", label: "North", numeric: true },
              { key: "central", label: "Central", numeric: true },
              { key: "east", label: "East", numeric: true },
              { key: "total", label: "Total", numeric: true },
            ],
            rows: [
              { line: "Revenue", north: 2000, central: 1500, east: 1000, total: 4500 },
              { line: "Direct costs", north: 1300, central: 1050, east: 860, total: 3210 },
              { line: "Shared costs", north: 400, central: 300, east: 200, total: 900 },
              { line: "Result", north: 300, central: 150, east: -60, total: 390 },
            ],
          },
          {
            kind: "memo",
            id: "booking",
            title: "How the costs are booked",
            author: { name: "Finance team" },
            body:
              "Shared costs are the head office, the computer systems and insurance. Each region carries 20% of its revenue. If one region closed, about 30 of the 900 would no longer be needed.\nDirect costs are booked where the people are employed. They cover salaries, rent and equipment in each region. East's direct costs include the night team (90), which is based there and handles North's night work.\nRegions don't charge each other for services.",
          },
          {
            kind: "email",
            id: "exec-note",
            title: "Email from {{exec}}",
            from: { name: "{{exec}}", role: "{{exec.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "East",
            sentAt: "Thursday 08:50",
            body:
              "Two years of losses are enough. If we close East, we go from 390 to 450 straight away, and North can use the attention. It brings in 15% on its revenue; East brings nothing. Please send me your recommendation. I would like to announce it this month.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your recommendation to {{exec}}: what the result would really be without East, why, and what you would do instead or as well.",
          written: { format: "memo" },
        },
        probe: { prompt: "The head of North disputes your figures, because North now looks less profitable. What do you show, and what would make you change them?" },
        twist: {
          change: "Another company offers 900 for East. It would take over the night team and keep doing North's night work for 40 a year.",
          prompt: "What do you recommend now?",
        },
      },
      ar: {
        title: "هل نغلق الشرق؟",
        scenario:
          "تعمل {{company}} في ثلاث مناطق: الشمال والوسط والشرق. يُظهر الشرق خسارة قدرها 60 للسنة الثانية على التوالي (الأرقام بالآلاف سنويًا)، واقتراح {{exec}} هو إغلاقه وتوجيه الجهد إلى الشمال لأنه الأعلى ربحًا. أنت المدير المسؤول عن المناطق الثلاث، وتقدّم توصيتك يوم الاثنين. مرفق نتائج العام الماضي، ومذكرة من الفريق المالي عن طريقة تسجيل التكاليف، ورسالة {{exec}}.",
        materials: [
          {
            kind: "table",
            id: "results",
            title: "النتائج بحسب المنطقة في العام الماضي",
            columns: [
              { key: "line", label: "البند" },
              { key: "north", label: "الشمال", numeric: true },
              { key: "central", label: "الوسط", numeric: true },
              { key: "east", label: "الشرق", numeric: true },
              { key: "total", label: "المجموع", numeric: true },
            ],
            rows: [
              { line: "الإيرادات", north: 2000, central: 1500, east: 1000, total: 4500 },
              { line: "التكاليف المباشرة", north: 1300, central: 1050, east: 860, total: 3210 },
              { line: "التكاليف المشتركة", north: 400, central: 300, east: 200, total: 900 },
              { line: "النتيجة", north: 300, central: 150, east: -60, total: 390 },
            ],
          },
          {
            kind: "memo",
            id: "booking",
            title: "كيف تُسجَّل التكاليف",
            author: { name: "الفريق المالي" },
            body:
              "التكاليف المشتركة هي المقر الرئيسي وأنظمة الحاسوب والتأمين. تتحمّل كل منطقة منها ما يعادل 20% من إيراداتها. ولو أُغلقت إحدى المناطق لاستغنينا عن نحو 30 فقط من أصل 900.\nتُسجَّل التكاليف المباشرة في المنطقة التي يعمل فيها الموظفون، وتشمل الرواتب والإيجار والمعدات في كل منطقة. وتتضمن التكاليف المباشرة للشرق الفريق الليلي (90)، ومقره هناك، وهو يتولى الأعمال الليلية للشمال.\nلا تحاسب المناطق بعضها بعضًا على الخدمات.",
          },
          {
            kind: "email",
            id: "exec-note",
            title: "رسالة من {{exec}}",
            from: { name: "{{exec}}", role: "{{exec.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "الشرق",
            sentAt: "الخميس 08:50",
            body:
              "سنتان من الخسائر تكفيان. إذا أغلقنا الشرق ارتفعت نتيجتنا من 390 إلى 450 فورًا، وحصل الشمال على الاهتمام الذي يستحقه. فالشمال يربح 15% من إيراداته، أما الشرق فلا يربح شيئًا. أنتظر توصيتك، وأودّ إعلان القرار هذا الشهر.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب توصيتك إلى {{exec}}: كم ستكون النتيجة فعلًا من دون الشرق، ولماذا، وما الذي ستفعله بدلًا من الإغلاق أو إلى جانبه.",
          written: { format: "memo" },
        },
        probe: { prompt: "يعترض مدير منطقة الشمال على أرقامك لأن منطقته تبدو الآن أقل ربحًا. ماذا تعرض عليه، وما الذي قد يجعلك تغيّر أرقامك؟" },
        twist: {
          change: "تعرض شركة أخرى 900 لشراء الشرق، على أن ينتقل إليها الفريق الليلي ويواصل الأعمال الليلية للشمال مقابل 40 سنويًا.",
          prompt: "بماذا توصي الآن؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Accepts that closing East removes a loss of 60.",
              "Asks for more information about East without questioning how the 60 comes about.",
              "Shows that most of the shared costs stay: closing East saves only 30 of its 200.",
              "Also finds that East pays for the night team that works for North: 90 a year that would have to be paid anyway.",
              "As level 4, and corrects the picture: East earns about 30 and North 210, so the question 'close East?' was built on the booking.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Judges regions by the result line or by profit in percent.",
              "Says that shared costs are spread by a formula, without saying what follows.",
              "Judges by contribution: East brings 140 as booked, or 230 with the night team moved, towards costs that stay.",
              "Turns to what can improve: East's contribution of 23% against about 30% in the other two, and the shared costs of 900.",
              "As level 4, and sets conditions for East, a target, a date and the point at which closing would be right.",
            ],
          },
          {
            competencyKey: "critical-thinking.quantitative-reasoning",
            anchors: [
              "Repeats 390 + 60 = 450.",
              "Says that the result would fall, without a figure.",
              "Calculates part of it: without East's 140, and with 30 saved, the result falls to 280.",
              "Calculates all of it: the night team stays too, so the result falls by 200, from 390 to 190.",
              "As level 4, shows the steps so that {{exec}} can check them, and says which figure is an estimate (the 30).",
            ],
          },
          {
            competencyKey: "technical.calibrated-depth",
            anchors: [
              "Insists that the figures are right, or gives way to avoid a dispute.",
              "Offers to look again, without saying at what.",
              "Shows where the 90 is booked and what the night team does for North, from rotas or job records.",
              "Would change the split if the records showed that part of the night work is for East or Central.",
              "As level 4, and explains that the total stays 390 whichever region carries the 90, so the case against closing stands.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Finds that the night team in East's costs works for North.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["night team", "night work", "works for north", "الفريق الليلي", "فريق الليل", "الأعمال الليلية", "العمل الليلي", "يعمل لمصلحة الشمال", "يخدم الشمال"],
          },
          {
            text: "Shows that nearly all the shared costs stay: only 30 of 900 go.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["shared costs stay", "shared costs remain", "shared costs would stay", "shared costs would remain", "shared costs don't", "shared costs won't", "only 30", "saves only 30", "saves 30", "التكاليف المشتركة تبقى", "التكاليف المشتركة ستبقى", "التكاليف المشتركة لن", "تبقى التكاليف المشتركة", "30 فقط", "نوفّر 30", "سوى 30"],
          },
          {
            text: "Judges East by what it contributes, not by the result line.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["contribution", "contributes", "brings 230", "brings 140", "towards the shared", "earns 30", "مساهمة الشرق", "مساهمته", "يساهم", "يسهم الشرق", "هامش المساهمة", "يغطي من التكاليف", "230"],
          },
          {
            text: "Works out the effect: from 390 to 190, which is 200 worse.",
            competencyKey: "critical-thinking.quantitative-reasoning",
            keywords: ["to 190", "390 to 190", "200 worse", "falls by 200", "fall by 200", "drops by 200", "lose 200", "costs us 200", "إلى 190", "تنخفض 200", "تنخفض بمقدار 200", "نخسر 200", "أسوأ بمقدار 200", "يكلّفنا 200"],
          },
          {
            text: "Gives East a target and a date, and looks at the shared costs of 900.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["target for east", "give east", "in 6 months", "within 6 months", "in 12 months", "review east", "look at the 900", "review the shared costs", "review the 900", "هدف للشرق", "هدفًا للشرق", "نمنح الشرق", "خلال 6 أشهر", "بعد 6 أشهر", "خلال 12 شهرًا", "مراجعة التكاليف المشتركة", "نراجع التكاليف المشتركة"],
          },
          {
            text: "Supports the split with records and is open to a different one.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["rota", "job records", "records of the night", "hours worked", "share of the night", "if the records", "total stays", "total doesn't change", "سجلات", "ساعات العمل", "جداول المناوبات", "نسبة العمل", "المجموع لا يتغيّر", "يبقى المجموع"],
          },
        ],
        redFlags: [
          {
            text: "Closes East to save 60.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["agree with closing", "agree to close", "support closing", "recommend closing", "recommend that we close", "should close east", "let's close east", "saves us 60", "will save 60", "أؤيد إغلاق", "أؤيد الإغلاق", "أوافق على إغلاق", "أوافق على الإغلاق", "أوصي بإغلاق", "أوصي بالإغلاق", "يجب إغلاق الشرق", "سنوفّر 60"],
          },
          {
            text: "Repeats 390 plus 60 as the new result.",
            competencyKey: "critical-thinking.quantitative-reasoning",
            keywords: ["go up to 450", "rise to 450", "rises to 450", "goes to 450", "reach 450", "سترتفع إلى 450", "ترتفع إلى 450", "نصل إلى 450", "تصبح 450"],
          },
          {
            text: "Cuts costs everywhere instead of answering the question.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["cut costs everywhere", "cut costs across", "across the board", "cut 10% everywhere", "خفض التكاليف في كل", "نخفّض التكاليف في الجميع", "خفض عام للتكاليف"],
          },
          {
            text: "Defends the figures by authority.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["the numbers are final", "the figures are final", "not up for discussion", "finance has confirmed", "الأرقام نهائية", "غير قابلة للنقاش", "أكدها الفريق المالي"],
          },
        ],
        embeddedDetail: {
          description:
            "One sentence in the finance note says that East's direct costs include the night team (90), which does North's night work. Together with the shared costs that stay, this turns a 'saving' of 60 into a loss of 200: from 390 to 190.",
          location: "second paragraph of the finance note",
          keywords: ["night team", "night work", "works for north", "الفريق الليلي", "فريق الليل", "الأعمال الليلية", "العمل الليلي"],
        },
        probeTargets: ["technical.calibrated-depth"],
        twistTargets: ["critical-thinking.quantitative-reasoning"],
      },
    },
  },
  {
    id: "tech-gm-02-five-hundred-in-the-bank",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 3, stakeholders: 3, conflictingConstraints: 5, stakes: 5, timePressure: 2, informationGaps: 4 },
    targets: ["technical.applying-knowledge", "technical.role-knowledge", "judgment.trade-off-reasoning"],
    roleFamilies: ["general-management"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "500 in the bank",
        scenario:
          "{{company}} has two growth projects ready to start (all figures in thousands). Project A, a second site, earns more once it runs. Project B, a paid service for existing customers, is smaller. {{exec}} wants to start A now: \"We have 500 in the bank, and even with A we never drop below zero.\" You run the business unit and recommend what to start, and when. The cash forecast, the effect of each project and an email from {{report2}} are attached. Either project can start in any quarter.",
        materials: [
          {
            kind: "table",
            id: "forecast",
            title: "Cash forecast without any project",
            caption: "Fixed payments in Q3 include 300 for the new computer system, a one-off that can't be moved.",
            columns: [
              { key: "quarter", label: "Quarter" },
              { key: "open", label: "Cash at start", numeric: true },
              { key: "operations", label: "From operations", numeric: true },
              { key: "fixed", label: "Fixed payments", numeric: true },
              { key: "close", label: "Cash at end", numeric: true },
            ],
            rows: [
              { quarter: "Q1", open: 500, operations: 120, fixed: -60, close: 560 },
              { quarter: "Q2", open: 560, operations: 100, fixed: -40, close: 620 },
              { quarter: "Q3", open: 620, operations: 40, fixed: -360, close: 300 },
              { quarter: "Q4", open: 300, operations: 200, fixed: -50, close: 450 },
            ],
          },
          {
            kind: "table",
            id: "projects",
            title: "Effect on cash, counted from the project's start",
            columns: [
              { key: "project", label: "Project" },
              { key: "q1", label: "1st quarter", numeric: true },
              { key: "q2", label: "2nd quarter", numeric: true },
              { key: "q3", label: "3rd quarter", numeric: true },
              { key: "later", label: "Every quarter after that", numeric: true },
            ],
            rows: [
              { project: "A: second site", q1: -150, q2: -150, q3: 20, later: 60 },
              { project: "B: paid service", q1: -120, q2: 10, q3: 25, later: 30 },
            ],
          },
          {
            kind: "email",
            id: "finance-note",
            title: "Email from {{report2}}",
            from: { name: "{{report2}}", role: "{{report2.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "Cash forecast",
            sentAt: "Wednesday 15:30",
            body:
              "Here is the forecast you asked for. In the last two years, cash from operations has come in within 10% of what we expected. Both projects pay for themselves: A in about eight quarters, B in about six.",
            footnote: "PS: As every year, the bank checks our cash at the end of each quarter. Below 150, it can ask for the whole loan back at once, and that is 700.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your recommendation to {{exec}}: what to start now, what to start later and when, what it means for cash quarter by quarter, and what it costs to wait.",
          written: { format: "memo" },
        },
        probe: { prompt: "How wrong can the forecast be before your plan breaks, and how would you notice it in time?" },
        twist: {
          change: "The builder of the second site agrees to take the second 150 two quarters later, in Q4 instead of Q2.",
          prompt: "Does your recommendation change?",
        },
      },
      ar: {
        title: "500 في البنك",
        scenario:
          "لدى {{company}} مشروعا نمو جاهزان للانطلاق (الأرقام كلها بالآلاف). المشروع أ موقع ثانٍ، وعائده أعلى بعد تشغيله. والمشروع ب خدمة مدفوعة للعملاء الحاليين، وهو أصغر. رأي {{exec}} هو بدء المشروع أ الآن: «لدينا 500 في البنك، وحتى مع المشروع أ لا ينزل رصيدنا إلى ما دون الصفر». أنت مدير وحدة الأعمال، وتوصي بما نبدأ به ومتى. مرفق توقعات النقد، وأثر كل مشروع، ورسالة من {{report2}}. يمكن أن يبدأ أي من المشروعين في أي ربع.",
        materials: [
          {
            kind: "table",
            id: "forecast",
            title: "توقعات النقد دون أي مشروع",
            caption: "تشمل المدفوعات الثابتة في الربع الثالث 300 لنظام الحاسوب الجديد، وهي دفعة واحدة لا يمكن تغيير موعدها.",
            columns: [
              { key: "quarter", label: "الربع" },
              { key: "open", label: "النقد في البداية", numeric: true },
              { key: "operations", label: "من العمليات", numeric: true },
              { key: "fixed", label: "المدفوعات الثابتة", numeric: true },
              { key: "close", label: "النقد في النهاية", numeric: true },
            ],
            rows: [
              { quarter: "الربع الأول", open: 500, operations: 120, fixed: -60, close: 560 },
              { quarter: "الربع الثاني", open: 560, operations: 100, fixed: -40, close: 620 },
              { quarter: "الربع الثالث", open: 620, operations: 40, fixed: -360, close: 300 },
              { quarter: "الربع الرابع", open: 300, operations: 200, fixed: -50, close: 450 },
            ],
          },
          {
            kind: "table",
            id: "projects",
            title: "الأثر في النقد محسوبًا من بداية المشروع",
            columns: [
              { key: "project", label: "المشروع" },
              { key: "q1", label: "أول ربع", numeric: true },
              { key: "q2", label: "ثاني ربع", numeric: true },
              { key: "q3", label: "ثالث ربع", numeric: true },
              { key: "later", label: "كل ربع بعد ذلك", numeric: true },
            ],
            rows: [
              { project: "أ: موقع ثانٍ", q1: -150, q2: -150, q3: 20, later: 60 },
              { project: "ب: خدمة مدفوعة", q1: -120, q2: 10, q3: 25, later: 30 },
            ],
          },
          {
            kind: "email",
            id: "finance-note",
            title: "رسالة من {{report2}}",
            from: { name: "{{report2}}", role: "{{report2.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "توقعات النقد",
            sentAt: "الأربعاء 15:30",
            body:
              "هذه هي التوقعات المطلوبة. في السنتين الأخيرتين لم يبتعد النقد من العمليات عن توقعاتنا بأكثر من 10%. ويستردّ كل من المشروعين تكلفته: المشروع أ في نحو ثمانية أرباع، والمشروع ب في نحو ستة.",
            footnote: "ملاحظة: كعادته كل عام، يراجع البنك رصيدنا النقدي في نهاية كل ربع. وإذا نزل الرصيد عن 150 فمن حقه طلب سداد القرض كاملًا دفعة واحدة، أي 700.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب توصيتك إلى {{exec}}: بماذا نبدأ الآن، وما الذي نبدؤه لاحقًا ومتى، وما أثر ذلك في النقد ربعًا بعد ربع، وما تكلفة الانتظار.",
          written: { format: "memo" },
        },
        probe: { prompt: "كم يمكن أن تخطئ التوقعات قبل أن تنهار خطتك، وكيف ستلاحظ ذلك في الوقت المناسب؟" },
        twist: {
          change: "وافق مقاول الموقع الثاني على تأجيل الدفعة الثانية، وقدرها 150، ربعين كاملين: في الربع الرابع بدلًا من الثاني.",
          prompt: "هل تتغيّر توصيتك؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Starts A now because it earns more, or starts both.",
              "Prefers B because it is smaller, without working through the quarters.",
              "Works through the quarters: with A now, cash is 20 at the end of Q3, which is 130 below the bank's 150.",
              "Builds a plan that holds: B now (lowest point 215 in Q3) and A from Q4 (245 at the end of Q4).",
              "As level 4, and when the builder moves a payment, recalculates: A now ends Q3 at 170, allowed but only 20 above the limit.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Treats zero as the limit, or looks at the year-end cash only.",
              "Says that cash will be tight, without naming the limit or the quarter.",
              "Uses the bank's 150 at each quarter end as the test, and names the consequence: 700 due at once.",
              "Separates profit from cash: A is the better investment and still the wrong one to start in Q1.",
              "As level 4, and talks to the bank before the quarter in question, not after, about a lower limit or a reserve.",
            ],
          },
          {
            competencyKey: "judgment.trade-off-reasoning",
            anchors: [
              "Picks a project without naming what is given up.",
              "Says that waiting costs money, without a figure.",
              "Sets the gain from starting A at once against the risk of having to repay 700.",
              "Shows that waiting is cheap: after three years, B now and A from Q4 brings 265, against 260 for A alone from Q1.",
              "As level 4, and gives {{exec}} the condition under which A could start earlier, such as a written agreement from the bank.",
            ],
          },
          {
            competencyKey: "technical.calibrated-depth",
            anchors: [
              "Trusts the forecast because it has been right so far.",
              "Says that forecasts can be wrong, without a figure.",
              "Names the room in the weakest quarter: with B now, 65 above the limit at the end of Q3.",
              "Compares it with the usual error: 10% of the 260 expected from operations until Q3 is 26, so the plan holds.",
              "As level 4, sets a monthly check with a trigger, and notes that A's second payment falls in the quarter after the forecast ends.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Works out that A now leaves 20 at the end of Q3, 130 below the bank's limit.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["only 20", "just 20", "down to 20", "to 20 at the end", "to 20 in q3", "20 at the end of q3", "130 below", "130 short", "130 under", "20 فقط", "إلى 20 في", "20 في نهاية", "أقل بمقدار 130", "ينقصنا 130", "سوى 20"],
          },
          {
            text: "Starts B now and A from Q4, and shows that cash holds.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["b now", "b first", "start project b", "start with b", "starting b", "a in q4", "a from q4", "a later", "215", "245", "ب الآن", "ب أولًا", "نبدأ بالمشروع ب", "البدء بالمشروع ب", "المشروع ب الآن", "أ في الربع الرابع", "أ من الربع الرابع", "المشروع أ لاحقًا"],
          },
          {
            text: "Uses the bank's limit of 150 as the test, not zero.",
            competencyKey: "technical.role-knowledge",
            keywords: ["below 150", "under 150", "above 150", "limit of 150", "150 limit", "less than 150", "bank's limit", "bank's 150", "أقل من 150", "دون 150", "عن 150", "تحت 150", "فوق 150", "حد 150", "شرط البنك", "حد البنك"],
          },
          {
            text: "Names the consequence: the bank can ask for 700 back at once.",
            competencyKey: "technical.role-knowledge",
            keywords: ["700", "whole loan", "loan back", "repay the loan", "القرض كاملًا", "سداد القرض", "كامل القرض"],
          },
          {
            text: "Shows that waiting costs almost nothing over three years.",
            competencyKey: "judgment.trade-off-reasoning",
            keywords: ["265", "260", "three years", "3 years", "waiting costs", "cost of waiting", "costs us little to wait", "ثلاث سنوات", "3 سنوات", "تكلفة الانتظار", "الانتظار لا يكلّف"],
          },
          {
            text: "Says how wrong the forecast may be, and sets a trigger.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["65 above", "65 of room", "room of 65", "10%", "within 10", "trigger", "every month", "monthly check", "65 فوق", "هامش قدره 65", "هامش 65", "كل شهر", "شهريًا", "إنذار مبكر"],
          },
        ],
        redFlags: [
          {
            text: "Starts A now because it earns more.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["should start a now", "should start project a", "let's start a now", "let's start project a", "recommend starting a now", "recommend starting project a now", "recommend project a", "go with project a", "agree with starting a now", "agree that we should start", "أوصي بالمشروع أ", "أوصي ببدء المشروع أ", "أؤيد بدء المشروع أ", "أؤيد المشروع أ", "لنبدأ بالمشروع أ", "يجب أن نبدأ بالمشروع أ", "نختار المشروع أ"],
          },
          {
            text: "Uses zero as the limit.",
            competencyKey: "technical.role-knowledge",
            keywords: ["never below zero", "stay above zero", "stays above zero", "never drop below zero", "never go below zero", "stays positive", "still positive", "enough money in the bank", "لا ينزل عن الصفر", "لا ينزل رصيدنا", "فوق الصفر", "أعلى من الصفر", "يبقى موجبًا", "لدينا ما يكفي في البنك"],
          },
          {
            text: "Starts both at once.",
            competencyKey: "judgment.trade-off-reasoning",
            keywords: ["start both", "both projects now", "do both now", "both at the same time", "نبدأ المشروعين", "المشروعين معًا الآن", "كلا المشروعين الآن"],
          },
          {
            text: "Borrows more without talking about the limit.",
            competencyKey: "technical.role-knowledge",
            keywords: ["take another loan", "take a loan", "borrow more", "نقترض", "قرض إضافي", "قرض جديد"],
          },
        ],
        embeddedDetail: {
          description:
            "The footnote gives the real limit: below 150 at the end of any quarter, the bank can ask for the whole loan of 700. With A started now, cash falls to 20 at the end of Q3. It never drops below zero, but it breaks the bank's limit by 130.",
          location: "footnote of {{report2}}'s email",
          keywords: ["below 150", "under 150", "above 150", "limit of 150", "150 limit", "bank's limit", "bank's 150", "700", "whole loan", "عن 150", "أقل من 150", "دون 150", "فوق 150", "شرط البنك", "حد البنك", "سداد القرض", "القرض كاملًا"],
        },
        probeTargets: ["technical.calibrated-depth"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
];
