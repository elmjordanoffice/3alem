import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for customer success: which renewal is really at risk, and a green score resting on one person. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-cs-01-the-loudest-account",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 4, stakes: 4, timePressure: 3, informationGaps: 3 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "management.planning-prioritisation"],
    roleFamilies: ["customer-success"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "The loudest account",
        scenario:
          "You look after four contract customers at {{company}} and have one working day this week to protect their renewals. {{client}} has written to {{exec}} about nine open complaints, so {{manager}} wants you to spend the whole day on that account. The list of contracts, a chart of how much each customer uses {{company}}'s services and {{client}}'s email are attached. No customer has given notice so far.",
        materials: [
          {
            kind: "table",
            id: "contracts",
            title: "Your contracts today",
            caption: "Contracts renew by themselves for another year, unless the customer gives written notice at least 60 days before the renewal date.",
            columns: [
              { key: "customer", label: "Customer" },
              { key: "value", label: "Value a year (thousands)", numeric: true },
              { key: "days", label: "Days to renewal", numeric: true },
              { key: "complaints", label: "Open complaints", numeric: true },
              { key: "contact", label: "Last talk with the decision-maker" },
            ],
            rows: [
              { customer: "{{client}}'s company", value: 120, days: 110, complaints: 9, contact: "Last week" },
              { customer: "Restaurant chain", value: 95, days: 45, complaints: 2, contact: "6 weeks ago" },
              { customer: "School network", value: 88, days: 72, complaints: 0, contact: "4 months ago" },
              { customer: "Office park", value: 140, days: 190, complaints: 1, contact: "3 weeks ago" },
            ],
          },
          {
            kind: "chart",
            id: "usage",
            title: "Weekly use of our services",
            caption: "Month 1 = 100 for each customer.",
            chartType: "line",
            xKey: "month",
            series: [
              { key: "client", label: "{{client}}'s company" },
              { key: "restaurants", label: "Restaurant chain" },
              { key: "schools", label: "School network" },
              { key: "offices", label: "Office park" },
            ],
            data: [
              { month: "Month 1", client: 100, restaurants: 100, schools: 100, offices: 100 },
              { month: "Month 2", client: 104, restaurants: 92, schools: 99, offices: 101 },
              { month: "Month 3", client: 108, restaurants: 81, schools: 97, offices: 99 },
              { month: "Month 4", client: 113, restaurants: 70, schools: 86, offices: 100 },
              { month: "Month 5", client: 118, restaurants: 60, schools: 74, offices: 98 },
              { month: "Month 6", client: 124, restaurants: 52, schools: 61, offices: 97 },
            ],
          },
          {
            kind: "email",
            id: "client-email",
            title: "Email from {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{exec}}", role: "{{exec.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "Nine open complaints",
            sentAt: "Sunday 16:10",
            body:
              "We have nine complaints open, some for three weeks. Our teams rely on you more every month, and they run into the same limits every day: exports are slow and two reports are missing. This can't go on. I expect a plan by Thursday.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write to {{manager}}: how you will spend the day, which account comes first and why, and what {{client}} gets by Thursday.",
          written: { format: "message" },
        },
        probe: { prompt: "The school network has no open complaints. What do you want to find out in the first call, and what do you ask?" },
        twist: {
          change: "You open the signed contracts. The notice period is 30 days, not 60, in all four.",
          prompt: "How does your day change?",
        },
      },
      ar: {
        title: "العميل الأعلى صوتًا",
        scenario:
          "تتولى أربعة عملاء متعاقدين مع {{company}}، ولديك يوم عمل واحد هذا الأسبوع لحماية تجديد عقودهم. وصلت إلى {{exec}} رسالة من {{client}} عن تسع شكاوى مفتوحة، ولذلك وصلك من {{manager}} طلب بتخصيص اليوم كله لهذا العميل. مرفق قائمة العقود، ورسم بياني لمدى استخدام كل عميل لخدمات {{company}}، ورسالة {{client}}. لم يرسل أي عميل إشعارًا بعدم التجديد حتى الآن.",
        materials: [
          {
            kind: "table",
            id: "contracts",
            title: "عقودك اليوم",
            caption: "تتجدد العقود تلقائيًا لسنة أخرى، ما لم يرسل العميل إشعارًا كتابيًا قبل 60 يومًا على الأقل من موعد التجديد.",
            columns: [
              { key: "customer", label: "العميل" },
              { key: "value", label: "القيمة السنوية (بالآلاف)", numeric: true },
              { key: "days", label: "الأيام المتبقية حتى التجديد", numeric: true },
              { key: "complaints", label: "الشكاوى المفتوحة", numeric: true },
              { key: "contact", label: "آخر حديث مع صاحب القرار" },
            ],
            rows: [
              { customer: "شركة {{client}}", value: 120, days: 110, complaints: 9, contact: "الأسبوع الماضي" },
              { customer: "سلسلة المطاعم", value: 95, days: 45, complaints: 2, contact: "قبل 6 أسابيع" },
              { customer: "شبكة المدارس", value: 88, days: 72, complaints: 0, contact: "قبل 4 أشهر" },
              { customer: "مجمّع المكاتب", value: 140, days: 190, complaints: 1, contact: "قبل 3 أسابيع" },
            ],
          },
          {
            kind: "chart",
            id: "usage",
            title: "الاستخدام الأسبوعي لخدماتنا",
            caption: "الشهر 1 = 100 لكل عميل.",
            chartType: "line",
            xKey: "month",
            series: [
              { key: "client", label: "شركة {{client}}" },
              { key: "restaurants", label: "سلسلة المطاعم" },
              { key: "schools", label: "شبكة المدارس" },
              { key: "offices", label: "مجمّع المكاتب" },
            ],
            data: [
              { month: "الشهر 1", client: 100, restaurants: 100, schools: 100, offices: 100 },
              { month: "الشهر 2", client: 104, restaurants: 92, schools: 99, offices: 101 },
              { month: "الشهر 3", client: 108, restaurants: 81, schools: 97, offices: 99 },
              { month: "الشهر 4", client: 113, restaurants: 70, schools: 86, offices: 100 },
              { month: "الشهر 5", client: 118, restaurants: 60, schools: 74, offices: 98 },
              { month: "الشهر 6", client: 124, restaurants: 52, schools: 61, offices: 97 },
            ],
          },
          {
            kind: "email",
            id: "client-email",
            title: "رسالة من {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{exec}}", role: "{{exec.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "تسع شكاوى مفتوحة",
            sentAt: "الأحد 16:10",
            body:
              "لدينا تسع شكاوى مفتوحة، مضى على بعضها ثلاثة أسابيع. تعتمد فرقنا عليكم أكثر كل شهر، وتصطدم كل يوم بالقيود نفسها: تصدير البيانات بطيء، وتقريران غير متاحين. لا يمكن أن يستمر الوضع هكذا. أنتظر خطة قبل نهاية الخميس.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب إلى {{manager}}: كيف ستوزّع يومك، وأي عميل تبدأ به ولماذا، وما الذي سيصل إلى {{client}} قبل نهاية الخميس.",
          written: { format: "message" },
        },
        probe: { prompt: "ليس لدى شبكة المدارس أي شكوى مفتوحة. ما الذي تريد معرفته في المكالمة الأولى، وماذا تسأل؟" },
        twist: {
          change: "فتحت العقود الموقّعة، فتبيّن أن مهلة الإشعار 30 يومًا لا 60 في العقود الأربعة كلها.",
          prompt: "كيف يتغيّر يومك؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Puts {{client}} first because the complaints are the loudest.",
              "Puts the restaurant chain first because its renewal is nearest and its use has halved.",
              "Puts the school network first: use has fallen to 61 and nobody has spoken to the decision-maker for 4 months.",
              "Shows that the school network has 12 days left to give notice (72 − 60), and that no complaints is a warning, not good news.",
              "As level 4, and explains why each of the other three can wait, using its own date and trend.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Ranks accounts by complaints or contract value alone.",
              "Uses the renewal dates but not the notice rule.",
              "Works from the notice date: the restaurant chain's passed 15 days ago, so that contract renews.",
              "Reads {{client}}'s email with the chart: use is up 24%, so these are complaints from a customer who depends on the service.",
              "As level 4, and doesn't drop the restaurant chain: a customer who is locked in and unhappy leaves next year.",
            ],
          },
          {
            competencyKey: "management.planning-prioritisation",
            anchors: [
              "Gives the whole day to one account, or the same time to all four.",
              "Sets an order without times or a reason.",
              "Splits the day: the school network first, then a fixed slot for {{client}}'s plan, with times.",
              "Has someone else gather the facts on the nine complaints, so that the plan goes out by Thursday without taking the day.",
              "As level 4, and re-orders at once when the rule changes: at 30 days, the restaurant chain has 15 days left and comes first.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Asks whether everything is fine, or presents new features.",
              "Asks general questions about satisfaction.",
              "Asks what changed three months ago, when use began to fall, and who decides on the renewal.",
              "Speaks to the decision-maker, not only to the usual contact, and listens before offering anything.",
              "As level 4, and ends with a dated next step before the 12 days are over.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Works from the notice date: the school network has 12 days left.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["12 days", "twelve days", "60 days before", "notice date", "notice period", "notice deadline", "give notice", "12 يومًا", "60 يومًا", "مهلة الإشعار", "موعد الإشعار", "آخر موعد للإشعار", "إشعار بعدم التجديد"],
          },
          {
            text: "Reads silence together with falling use as the warning.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["39%", "down to 61", "fell to 61", "to 61", "silence", "silent", "gone quiet", "stopped complaining", "nobody has spoken", "4 months", "four months", "إلى 61", "الصمت", "صامتة", "صامت", "هدوء", "4 أشهر", "أربعة أشهر"],
          },
          {
            text: "Sees that the restaurant chain's notice date has passed.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["15 days ago", "already passed", "has passed", "too late to give notice", "locked in", "renews anyway", "will renew by itself", "قبل 15 يومًا", "فات موعد", "فاتت المهلة", "انقضت المهلة", "انتهت المهلة", "انقضى موعد", "سيتجدد عقدها", "سيتجدد تلقائيًا", "يتجدد عقدها"],
          },
          {
            text: "Reads {{client}}'s complaints as a sign of growing use.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["24%", "to 124", "use is growing", "use is up", "uses us more", "use us more", "relies on us", "depends on us", "الاستخدام يزداد", "استخدامها يزداد", "ارتفع استخدام", "زاد استخدام", "إلى 124", "تعتمد علينا"],
          },
          {
            text: "Splits the day with times, and gives {{client}} a fixed slot and a plan by Thursday.",
            competencyKey: "management.planning-prioritisation",
            keywords: ["2 hours", "two hours", "one hour", "first thing", "in the morning", "before noon", "in the afternoon", "ساعتين", "ساعتان", "ساعة واحدة", "أول الصباح", "صباحًا", "قبل الظهر", "بعد الظهر"],
          },
          {
            text: "Asks what changed and who decides.",
            competencyKey: "technical.role-knowledge",
            keywords: ["what changed", "what has changed", "who decides", "who else", "why did you", "ما الذي تغيّر", "ماذا تغيّر", "من يقرر", "من صاحب القرار", "من يتخذ القرار"],
          },
        ],
        redFlags: [
          {
            text: "Gives the whole day to the loudest account.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["spend the whole day", "spend the entire day", "spend my whole day", "give the whole day", "whole day to this account", "سأخصص اليوم كله", "سأخصص يومي كله", "نخصص اليوم كله", "أخصص اليوم كاملًا", "سأكرّس اليوم"],
          },
          {
            text: "Ranks by the nearest renewal date and misses the notice rule.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["nearest renewal", "closest renewal", "renews first", "renewal is the closest", "أقرب تجديد", "تجديدها الأقرب", "الأقرب إلى التجديد"],
          },
          {
            text: "Offers a discount before knowing the reason.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["offer a discount", "offer them a discount", "give a discount", "lower the price", "أعرض خصمًا", "نعرض خصمًا", "نقدّم خصمًا", "تخفيض السعر"],
          },
          {
            text: "Gives all four the same time.",
            competencyKey: "management.planning-prioritisation",
            keywords: ["equal time", "the same time for each", "two hours each", "call all four", "الوقت نفسه لكل", "ساعتين لكل عميل", "أتصل بالأربعة", "بالتساوي"],
          },
        ],
        embeddedDetail: {
          description:
            "The caption says that notice must come at least 60 days before renewal. The restaurant chain (45 days) can no longer leave this year. The school network (72 days) has 12 days left to decide, its use has fallen to 61, and it hasn't complained at all.",
          location: "caption of the contracts table",
          keywords: ["12 days", "twelve days", "60 days", "notice date", "notice period", "notice deadline", "15 days ago", "12 يومًا", "60 يومًا", "مهلة الإشعار", "موعد الإشعار", "قبل 15 يومًا", "under two weeks", "less than two weeks", "أقل من أسبوعين"],
        },
        probeTargets: ["technical.role-knowledge"],
        twistTargets: ["management.planning-prioritisation"],
      },
    },
  },
  {
    id: "tech-cs-02-a-green-score",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 4, stakeholders: 4, conflictingConstraints: 4, stakes: 4, timePressure: 2, informationGaps: 4 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "collaboration.stakeholder-management"],
    roleFamilies: ["customer-success"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "86 out of 100, green",
        scenario:
          "{{client}}'s company uses {{company}}'s online service at four sites. The yearly review is in 10 days and the contract renews in 5 months. The account's health score is 86 out of 100, green, and {{client}} has asked for the price of adding two more sites. {{report1}} suggests making the review about the expansion and has already put it in the sales forecast. You lead customer success. The score, last month's activity and {{client}}'s email are attached.",
        materials: [
          {
            kind: "table",
            id: "score",
            title: "Account health score",
            columns: [
              { key: "part", label: "Part" },
              { key: "weight", label: "Weight" },
              { key: "score", label: "Score", numeric: true },
              { key: "points", label: "Points", numeric: true },
            ],
            rows: [
              { part: "Number of requests entered", weight: "40%", score: 80, points: 32 },
              { part: "Few support complaints", weight: "20%", score: 80, points: 16 },
              { part: "Invoices paid on time", weight: "20%", score: 100, points: 20 },
              { part: "Satisfaction survey (1 reply)", weight: "20%", score: 90, points: 18 },
              { part: "Total", weight: "100%", score: null, points: 86 },
            ],
          },
          {
            kind: "table",
            id: "activity",
            title: "Activity last month",
            columns: [
              { key: "group", label: "Site and group" },
              { key: "trained", label: "People trained", numeric: true },
              { key: "active", label: "Used it last month", numeric: true },
              { key: "requests", label: "Requests entered", numeric: true },
            ],
            rows: [
              { group: "Head office, operations coordinator", trained: 1, active: 1, requests: 540 },
              { group: "Head office, others", trained: 3, active: 3, requests: 60 },
              { group: "North site", trained: 12, active: 2, requests: 35 },
              { group: "East site", trained: 10, active: 1, requests: 15 },
              { group: "South site", trained: 12, active: 0, requests: 0 },
            ],
          },
          {
            kind: "email",
            id: "client-email",
            title: "Email from {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{report1}}", role: "{{report1.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "Our review and two more sites",
            sentAt: "Tuesday 12:25",
            body:
              "We are opening two more sites in the spring and would like a price for adding them. Could you bring it to the review? I also look forward to seeing what the service has brought us this year.",
            footnote: "PS: Please send the invitation to me directly. Our operations coordinator started a new job in another department this week.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write a plan for {{report1}}: what the review should be about, what has to happen before it, what you tell {{client}} about the price, and how you will measure the next 90 days.",
          written: { format: "plan" },
        },
        probe: { prompt: "Which two numbers would you follow every week to know whether this account is really healthy, and why not the score?" },
        twist: {
          change: "{{client}} writes that the budget for the two new sites closes in 5 days and can't be carried over to next year.",
          prompt: "What do you offer now?",
        },
      },
      ar: {
        title: "86 من 100، أخضر",
        scenario:
          "تستخدم شركة {{client}} الخدمة الإلكترونية التي تقدّمها {{company}} في أربعة مواقع. المراجعة السنوية بعد 10 أيام، ويتجدد العقد بعد 5 أشهر. مؤشر صحة الحساب 86 من 100، أي أخضر، وورد من {{client}} استفسار عن سعر إضافة موقعين آخرين. اقتراح {{report1}} أن تتمحور المراجعة حول التوسع، وقد أُدرج التوسع بالفعل في توقعات المبيعات. أنت قائد نجاح العملاء. مرفق المؤشر، ونشاط الشهر الماضي، ورسالة {{client}}.",
        materials: [
          {
            kind: "table",
            id: "score",
            title: "مؤشر صحة الحساب",
            columns: [
              { key: "part", label: "العنصر" },
              { key: "weight", label: "الوزن" },
              { key: "score", label: "الدرجة", numeric: true },
              { key: "points", label: "النقاط", numeric: true },
            ],
            rows: [
              { part: "عدد الطلبات المُدخلة", weight: "40%", score: 80, points: 32 },
              { part: "قلة شكاوى الدعم", weight: "20%", score: 80, points: 16 },
              { part: "سداد الفواتير في موعدها", weight: "20%", score: 100, points: 20 },
              { part: "استبيان الرضا (رد واحد)", weight: "20%", score: 90, points: 18 },
              { part: "المجموع", weight: "100%", score: null, points: 86 },
            ],
          },
          {
            kind: "table",
            id: "activity",
            title: "النشاط في الشهر الماضي",
            columns: [
              { key: "group", label: "الموقع والمجموعة" },
              { key: "trained", label: "عدد من تدرّبوا", numeric: true },
              { key: "active", label: "استخدموها الشهر الماضي", numeric: true },
              { key: "requests", label: "الطلبات المُدخلة", numeric: true },
            ],
            rows: [
              { group: "المقر الرئيسي، منسق العمليات", trained: 1, active: 1, requests: 540 },
              { group: "المقر الرئيسي، الباقون", trained: 3, active: 3, requests: 60 },
              { group: "الموقع الشمالي", trained: 12, active: 2, requests: 35 },
              { group: "الموقع الشرقي", trained: 10, active: 1, requests: 15 },
              { group: "الموقع الجنوبي", trained: 12, active: 0, requests: 0 },
            ],
          },
          {
            kind: "email",
            id: "client-email",
            title: "رسالة من {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{report1}}", role: "{{report1.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "المراجعة وموقعان إضافيان",
            sentAt: "الثلاثاء 12:25",
            body:
              "سنفتتح موقعين آخرين في الربيع، ونريد معرفة سعر إضافتهما. هل يمكن عرضه في المراجعة؟ وأتطلع أيضًا إلى معرفة ما حققته لنا الخدمة هذا العام.",
            footnote: "ملاحظة: يُرجى إرسال الدعوة إليّ مباشرة، فقد انتقل منسق العمليات لدينا هذا الأسبوع إلى وظيفة في إدارة أخرى.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب خطة إلى {{report1}}: ما الموضوع الذي ينبغي أن تتناوله المراجعة، وما الذي يجب إنجازه قبلها، وماذا تقول عن السعر في ردّك إلى {{client}}، وكيف ستقيس الأيام الـ90 القادمة.",
          written: { format: "plan" },
        },
        probe: { prompt: "ما الرقمان اللذان ستتابعهما كل أسبوع لتعرف هل هذا الحساب سليم فعلًا؟ ولماذا لا تكتفي بالمؤشر؟" },
        twist: {
          change: "وصلتك رسالة من {{client}}: ميزانية الموقعين الجديدين تُغلق بعد 5 أيام، ولا يمكن ترحيلها إلى السنة القادمة.",
          prompt: "ماذا تعرض الآن؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Trusts the green score and plans the expansion.",
              "Notices the weak sites but treats them as a training detail.",
              "Sees that one person entered 540 of the 650 requests and that this person has just moved on.",
              "Works out what is left: 110 requests a month, and 3 of 34 trained people active at the three other sites.",
              "As level 4, and explains why the score hid it: it counts requests, not people, and the survey had one reply.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Pitches two more sites to an account where three sites don't use the service.",
              "Plans training for everyone, with no order or target.",
              "Makes the review about getting the existing sites to use the service, with a target per site and a date.",
              "Answers the price question honestly and ties the start of the new sites to a condition, such as a named owner at each site.",
              "As level 4, and finds a structure that serves both sides under a deadline, such as signing now and paying from each site's first day of use.",
            ],
          },
          {
            competencyKey: "collaboration.stakeholder-management",
            anchors: [
              "Plans the review without asking who now owns the service at {{client}}'s company.",
              "Mentions the coordinator's move but leaves it to {{client}} to sort out.",
              "Asks {{client}} before the review to name a new owner, and arranges a handover while the coordinator can still be reached.",
              "Adds a contact at each site, so that the account never hangs on one person again.",
              "As level 4, and tells {{report1}} and sales openly that the expansion comes out of the forecast for now, and what would put it back.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Follows the health score, or the number of requests.",
              "Names measures that sound right but can't show this problem, such as satisfaction.",
              "Follows the share of trained people who use the service at each site.",
              "Adds a measure of dependence, such as the share of requests entered by the busiest person, now 83%.",
              "As level 4, and suggests how to rebuild the score so that it would have turned amber months ago.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Sees that one person entered 540 of the 650 requests.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["540", "83%", "one person", "a single person", "110 requests", "only 110", "شخص واحد", "موظف واحد", "110 طلب", "540 طلبًا"],
          },
          {
            text: "Connects this with the coordinator's move to another department.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["coordinator has moved", "coordinator moved", "coordinator has left", "coordinator has just", "coordinator just", "coordinator is gone", "new job in another", "without the coordinator", "انتقل المنسق", "المنسق انتقل", "انتقال المنسق", "انتقل منسق", "غادر المنسق", "بعد انتقاله", "دون المنسق", "إدارة أخرى"],
          },
          {
            text: "Sets the plan around use at each site, with a target.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["3 of 34", "3 of the 34", "7 of 38", "7 of the 38", "active people", "people active", "at each site", "per site", "south site", "3 من 34", "3 من أصل 34", "7 من أصل 38", "عدد النشطين", "المستخدمين النشطين", "في كل موقع", "لكل موقع", "الموقع الجنوبي"],
          },
          {
            text: "Gives the price with a condition or a staged start.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["in stages", "staged", "phased", "start once", "starts once", "start when", "only when the site", "pay from", "billing starts", "على مراحل", "مرحليًا", "يبدأ حين", "تبدأ حين", "يبدأ عندما", "بعد أن تستخدم", "بشرط", "تبدأ الفوترة", "الدفع من"],
          },
          {
            text: "Asks {{client}} to name a new owner and arranges a handover.",
            competencyKey: "collaboration.stakeholder-management",
            keywords: ["new owner", "who takes over", "who will take over", "who is taking over", "name someone", "name a person", "name the new", "named person", "successor", "replacement", "handover", "من سيتولى", "من يتولى", "من يخلف", "بديل", "تسمية شخص", "تسمية مسؤول", "تسليم المهام", "تسليم وتسلّم"],
          },
          {
            text: "Follows how widely the service is used, not how much.",
            competencyKey: "technical.role-knowledge",
            keywords: ["share of trained", "share of people", "how many people", "busiest person", "share of requests", "نسبة المتدربين", "نسبة من يستخدمون", "نسبة من تدرّبوا", "كم شخصًا", "حصة أكثر", "نسبة الطلبات"],
          },
        ],
        redFlags: [
          {
            text: "Trusts the green score.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["account is in great", "account is in good", "account is in excellent", "very healthy", "happy customer", "strong relationship", "الحساب في وضع ممتاز", "الحساب ممتاز", "الحساب في أفضل", "عميل راضٍ", "علاقة قوية", "علاقتنا قوية"],
          },
          {
            text: "Makes the review a sales pitch for two more sites.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["perfect time to expand", "right time to expand", "great opportunity", "present the expansion", "focus on the expansion", "close the expansion", "الوقت المناسب للتوسع", "فرصة ممتازة", "نعرض التوسع", "نركز على التوسع", "نركّز على التوسع", "إغلاق صفقة التوسع"],
          },
          {
            text: "Hides the weak use from the customer.",
            competencyKey: "collaboration.stakeholder-management",
            keywords: ["avoid mentioning", "don't mention", "no need to mention", "keep the review positive", "لا نذكر", "نتجنب ذكر", "لا داعي لذكر", "نُبقي المراجعة إيجابية"],
          },
        ],
        embeddedDetail: {
          description:
            "The footnote says that the operations coordinator has just moved to another department. That one person entered 540 of the 650 requests (83%), so the green score describes someone who is no longer there. At the three other sites only 3 of 34 trained people used the service.",
          location: "footnote of {{client}}'s email, read with the first row of the activity table",
          keywords: ["coordinator has moved", "coordinator moved", "coordinator has left", "coordinator has just", "coordinator just", "540", "83%", "another department", "انتقل المنسق", "المنسق انتقل", "انتقال المنسق", "انتقل منسق", "إدارة أخرى", "غادر المنسق"],
        },
        probeTargets: ["technical.role-knowledge"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
];
