import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for project managers: a red task that has float, a green one that doesn't, and a change request costed against float already used. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-pj-01-the-red-task",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 3, conflictingConstraints: 4, stakes: 4, timePressure: 3, informationGaps: 2 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "management.planning-prioritisation"],
    roleFamilies: ["project-management"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "The late furniture",
        scenario:
          "{{company}} is moving a team into a new office. The old lease ends on day 55, and each day after that costs 5,000. The furniture supplier has just announced a delay of 5 days. {{manager}} wants to approve 9,000 today for express delivery and asks for your view as project manager. The plan, this week's status note from {{report2}} and the list of ways to save time are attached. All days are working days, counted from the start of the project. Today is day 12.",
        materials: [
          {
            kind: "table",
            id: "plan",
            title: "The approved plan",
            caption: "Each task starts as soon as the tasks it waits for are finished. With these durations, the move ends on day 55.",
            columns: [
              { key: "no", label: "No.", numeric: true },
              { key: "task", label: "Task" },
              { key: "days", label: "Days", numeric: true },
              { key: "after", label: "Waits for" },
            ],
            rows: [
              { no: 1, task: "Building work", days: 20, after: "–" },
              { no: 2, task: "Network and power", days: 12, after: "1" },
              { no: 3, task: "Furniture, delivered and assembled", days: 10, after: "1" },
              { no: 4, task: "Equipment set-up and tests", days: 10, after: "2" },
              { no: 5, task: "Safety inspection", days: 3, after: "3 and 4" },
              { no: 6, task: "Training in the new office", days: 8, after: "5" },
              { no: 7, task: "The move", days: 2, after: "6" },
            ],
          },
          {
            kind: "memo",
            id: "status",
            title: "Status note, day 12",
            author: { name: "{{report2}}", role: "{{report2.role}}" },
            body:
              "RED: Furniture. The supplier needs 15 days instead of 10. Express delivery would win the 5 days back.\nGREEN: Building work. On time, ends on day 20.\nGREEN: Network and power. The crew is confirmed and starts on day 24.\nGREEN: Equipment tests, inspection, training and the move. Not started, durations unchanged.\nOverall: RED, because of the furniture.",
          },
          {
            kind: "table",
            id: "options",
            title: "Ways to save time",
            columns: [
              { key: "option", label: "Option" },
              { key: "saves", label: "Saves" },
              { key: "cost", label: "Cost" },
            ],
            rows: [
              { option: "Express delivery of the furniture", saves: "5 days", cost: "9,000 in total" },
              { option: "Weekend shifts for the network crew", saves: "Up to 3 days", cost: "1,200 per day saved" },
              { option: "Second team for the equipment tests", saves: "Up to 2 days", cost: "2,000 per day saved" },
            ],
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your recommendation to {{manager}}: should the 9,000 be spent, when will the move really end, and what would you pay for instead?",
          written: { format: "message" },
        },
        probe: { prompt: "What would you change in the weekly status note, so that its colours show what really moves the end date?" },
        twist: {
          change: "The furniture supplier writes again: the delay is now 15 days, not 5. Express delivery still saves 5 days for 9,000.",
          prompt: "What do you recommend now?",
        },
      },
      ar: {
        title: "الأثاث المتأخر",
        scenario:
          "تنقل {{company}} أحد فرقها إلى مكتب جديد. ينتهي عقد إيجار المكتب القديم في اليوم 55، وكل يوم بعده يكلّف 5,000. أعلن مورّد الأثاث للتو تأخيرًا مدته 5 أيام. يميل رأي {{manager}} إلى صرف 9,000 اليوم للتوصيل السريع، والمطلوب رأيك بصفتك مدير المشروع. مرفق الخطة، ومذكرة الحالة لهذا الأسبوع من إعداد {{report2}}، وقائمة بطرق توفير الوقت. الأيام كلها أيام عمل محسوبة من بداية المشروع، ونحن الآن في اليوم 12.",
        materials: [
          {
            kind: "table",
            id: "plan",
            title: "الخطة المعتمدة",
            caption: "تبدأ كل مهمة فور انتهاء المهام التي تنتظرها. وبهذه المدد ينتهي الانتقال في اليوم 55.",
            columns: [
              { key: "no", label: "الرقم", numeric: true },
              { key: "task", label: "المهمة" },
              { key: "days", label: "المدة بالأيام", numeric: true },
              { key: "after", label: "تنتظر المهمة" },
            ],
            rows: [
              { no: 1, task: "أعمال البناء", days: 20, after: "–" },
              { no: 2, task: "الشبكة والكهرباء", days: 12, after: "1" },
              { no: 3, task: "توريد الأثاث وتركيبه", days: 10, after: "1" },
              { no: 4, task: "تركيب الأجهزة واختبارها", days: 10, after: "2" },
              { no: 5, task: "فحص السلامة", days: 3, after: "3 و4" },
              { no: 6, task: "التدريب في المكتب الجديد", days: 8, after: "5" },
              { no: 7, task: "الانتقال", days: 2, after: "6" },
            ],
          },
          {
            kind: "memo",
            id: "status",
            title: "مذكرة الحالة، اليوم 12",
            author: { name: "{{report2}}", role: "{{report2.role}}" },
            body:
              "أحمر: الأثاث. يحتاج المورّد إلى 15 يومًا بدلًا من 10، والتوصيل السريع يعيد إلينا الأيام الخمسة.\nأخضر: أعمال البناء. في موعدها، وتنتهي في اليوم 20.\nأخضر: الشبكة والكهرباء. تأكّد حضور الفريق الفني، ويبدأ العمل في اليوم 24.\nأخضر: اختبار الأجهزة وفحص السلامة والتدريب والانتقال. لم تبدأ بعد، ومددها كما هي.\nالحالة العامة: أحمر، بسبب الأثاث.",
          },
          {
            kind: "table",
            id: "options",
            title: "طرق توفير الوقت",
            columns: [
              { key: "option", label: "الخيار" },
              { key: "saves", label: "يوفّر" },
              { key: "cost", label: "التكلفة" },
            ],
            rows: [
              { option: "توصيل الأثاث السريع", saves: "5 أيام", cost: "9,000 إجمالًا" },
              { option: "عمل فريق الشبكة في عطلة نهاية الأسبوع", saves: "حتى 3 أيام", cost: "1,200 لكل يوم يوفَّر" },
              { option: "فريق ثانٍ لاختبار الأجهزة", saves: "حتى يومين", cost: "2,000 لكل يوم يوفَّر" },
            ],
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب توصيتك إلى {{manager}}: هل يُصرف مبلغ 9,000؟ ومتى ينتهي الانتقال فعلًا؟ وعلى ماذا ستنفق بدلًا من ذلك؟",
          written: { format: "message" },
        },
        probe: { prompt: "ما الذي ستغيّره في مذكرة الحالة الأسبوعية لتُظهر ألوانها ما يؤثر فعلًا في موعد الانتهاء؟" },
        twist: {
          change: "وصلت رسالة جديدة من مورّد الأثاث: التأخير الآن 15 يومًا لا 5. ولا يزال التوصيل السريع يوفّر 5 أيام مقابل 9,000.",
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
              "Approves the express delivery because the furniture is the red task.",
              "Doubts the 9,000 but doesn't check the effect on the end date.",
              "Shows that the furniture has float: ready on day 35, needed only when the equipment tests end.",
              "Finds the hidden delay: the network crew starts on day 24 instead of day 20, so the move ends on day 59, not 55.",
              "As level 4, and lays out both paths with dates, and says how far the furniture could slip before it matters.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Spends money on a task that doesn't move the end date, or cuts the inspection or the training.",
              "Wants to speed things up in general, without choosing a task.",
              "Buys time on the critical path: weekend shifts for the network crew and a second test team.",
              "Buys exactly the 4 days needed at the lowest cost: 3 × 1,200 + 1 × 2,000 = 5,600, against 20,000 for being late.",
              "As level 4, and when the furniture slips by 15 days, recalculates and now buys the express delivery too: 14,600 in total, still below 20,000.",
            ],
          },
          {
            competencyKey: "management.planning-prioritisation",
            anchors: [
              "Reacts to the task with the loudest warning.",
              "Lists several actions without an order.",
              "Acts first on the network crew, and lets the furniture run while watching it.",
              "First asks for what is free, an earlier start for the crew, and sets a day by which the paid options must be booked.",
              "As level 4, and names the point at which the plan changes, such as the furniture slipping past the end of the tests.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Wants more detail or more frequent notes.",
              "Asks for 'clearer' colours, without a rule.",
              "Ties the colour to the effect on the end date, not to whether a task has a problem.",
              "Puts planned and expected start next to each other for every task, with the days of float left.",
              "As level 4, and has {{report2}} work out the end date every week, so that a confirmed date that is 4 days late can't look green.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Finds the hidden delay: the network crew starts on day 24 instead of day 20.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["day 24", "24 instead of", "24 and not", "4 days late", "4 days later", "four days late", "day 59", "اليوم 24", "24 بدلًا من", "متأخرًا 4 أيام", "تأخير 4 أيام", "4 أيام متأخر", "أربعة أيام", "اليوم 59"],
          },
          {
            text: "Shows that the late furniture has float.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["day 35", "has float", "days of float", "has slack", "days of slack", "not on the critical path", "isn't on the critical path", "days to spare", "doesn't move the end", "does not move the end", "اليوم 35", "ليس على المسار الحرج", "خارج المسار الحرج", "لديه هامش", "لديها هامش", "هامش زمني", "لا يؤخر", "لا يؤثر في موعد", "لا يغيّر موعد"],
          },
          {
            text: "Buys the 4 days where they count: 5,600 for the network crew and the test team.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["5,600", "5600", "3,600", "3600", "weekend shifts for the network", "second test team", "second team for the", "فريق ثانٍ", "الفريق الثاني", "عمل فريق الشبكة في", "5,600", "3,600"],
          },
          {
            text: "Weighs the cost against being late: 4 days at 5,000 is 20,000.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["20,000", "20000", "4 × 5,000", "4 x 5,000", "14,600", "20 ألف", "20 ألفًا", "14,600"],
          },
          {
            text: "First asks for what is free: an earlier start for the network crew.",
            competencyKey: "management.planning-prioritisation",
            keywords: ["start on day 20", "start by day 20", "start earlier", "earlier start", "another crew", "a different crew", "for free", "at no cost", "يبدأ في اليوم 20", "البدء في اليوم 20", "تقديم موعد", "موعد أبكر", "البدء مبكرًا", "فريق فني آخر", "دون تكلفة"],
          },
          {
            text: "Ties the status colour to float and to the end date.",
            competencyKey: "technical.role-knowledge",
            keywords: ["effect on the end date", "planned start", "expected start", "planned and actual", "float left", "days of float", "critical path", "أثرها في موعد", "أثره في موعد", "الأثر في موعد", "البداية المخططة", "الموعد المخطط", "الهامش المتبقي", "المسار الحرج"],
          },
        ],
        redFlags: [
          {
            text: "Approves the express delivery because the task is red.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["i approve", "approve the 9,000", "approve the express", "pay for the express", "pay the 9,000", "go ahead with the express", "أوافق على صرف", "أوافق على التوصيل", "أؤيد صرف", "أؤيد التوصيل", "نوافق على التوصيل", "لندفع 9,000"],
          },
          {
            text: "Takes the green colours at face value.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["everything else is green", "everything else is on track", "the rest is on track", "other tasks are fine", "only problem is the furniture", "كل شيء آخر أخضر", "بقية المهام في موعدها", "بقية المهام خضراء", "المشكلة الوحيدة هي الأثاث"],
          },
          {
            text: "Saves time by cutting the inspection or the training.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["skip the inspection", "skip the training", "shorten the training", "cut the training", "do the inspection later", "نلغي التدريب", "نختصر التدريب", "نقلّص التدريب", "نؤجّل فحص السلامة", "نتجاوز الفحص"],
          },
          {
            text: "Watches instead of acting.",
            competencyKey: "management.planning-prioritisation",
            keywords: ["monitor the situation", "monitor closely", "keep a close eye", "wait and see", "نراقب الوضع", "نتابع عن كثب", "ننتظر ونرى"],
          },
        ],
        embeddedDetail: {
          description:
            "A green line in the status note says that the network crew starts on day 24. The building work ends on day 20 and the plan starts the network then, so the critical path is 4 days late and the move ends on day 59. The red furniture is ready on day 35 and isn't needed before day 46.",
          location: "third line of the status note",
          keywords: ["day 24", "day 59", "4 days late", "four days late", "4 days later", "اليوم 24", "اليوم 59", "متأخرًا 4 أيام", "تأخير 4 أيام"],
        },
        probeTargets: ["technical.role-knowledge"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
  {
    id: "tech-pj-02-one-more-change",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 5, stakes: 4, timePressure: 3, informationGaps: 4 },
    targets: ["technical.problem-diagnosis", "technical.role-knowledge", "judgment.risk-calibration"],
    roleFamilies: ["project-management"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "One more change",
        scenario:
          "You run the project that sets up {{company}}'s service at {{client}}'s new site. The handover day is fixed in the contract, and each working day of delay costs {{company}} 4,000. {{client}} now asks for an extra and offers 20,000 for it. {{report1}} has checked the numbers and suggests saying yes today. {{manager}} wants your recommendation before anyone answers. {{client}}'s request, the note from {{report1}} and the project's change log are attached.",
        materials: [
          {
            kind: "email",
            id: "client-request",
            title: "Email from {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "One more thing for the new site",
            sentAt: "Monday 13:45",
            body:
              "We are very happy with how the project is going. Could you also connect our billing system as part of it? We can add 20,000 to the contract. It would save us double entry from the first day, although we can open without it. It would be good to have your yes this week.",
          },
          {
            kind: "memo",
            id: "report-check",
            title: "Note from {{report1}}",
            author: { name: "{{report1}}", role: "{{report1.role}}" },
            body:
              "The connection is 6 days of work, plus 2 days to repeat the acceptance test, so 8 days. The approved plan has 8 days of float before the handover, so it fits exactly. The team costs 1,500 a day, which makes 12,000. That leaves us 8,000. Good for the client and good for us. I suggest that we accept today.",
          },
          {
            kind: "table",
            id: "changes",
            title: "Change log",
            caption: "The same team does all the work. The plan was approved before change 1. Approved changes are added to it at the end of each month.",
            columns: [
              { key: "no", label: "No.", numeric: true },
              { key: "change", label: "Change" },
              { key: "status", label: "Status" },
              { key: "days", label: "Working days", numeric: true },
              { key: "price", label: "Price", numeric: true },
            ],
            rows: [
              { no: 1, change: "Second training room", status: "Approved, finished", days: 3, price: 6000 },
              { no: 2, change: "Reports in a second language", status: "Approved, not started", days: 2, price: 4000 },
              { no: 3, change: "Connection to the billing system", status: "Requested", days: 8, price: 20000 },
            ],
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your recommendation to {{manager}}: what the change really costs, what to answer {{client}}, and on which conditions.",
          written: { format: "memo" },
        },
        probe: { prompt: "{{client}} calls: \"Don't worry about the cost of a delay. We've worked together for years.\" What do you answer?" },
        twist: {
          change: "{{client}} finds out that the site can't open without the billing connection, and the opening day has already been announced.",
          prompt: "What do you propose now?",
        },
      },
      ar: {
        title: "تغيير إضافي واحد",
        scenario:
          "أنت مدير مشروع تجهيز خدمة {{company}} في الموقع الجديد لشركة {{client}}. يوم التسليم محدد في العقد، وكل يوم عمل من التأخير يكلّف {{company}} مبلغ 4,000. وصل الآن من {{client}} طلب بعمل إضافي مقابل 20,000. واقتراح {{report1}} بعد مراجعة الأرقام هو القبول اليوم. المطلوب أن تصل توصيتك إلى {{manager}} قبل أي رد. مرفق طلب {{client}}، ومذكرة {{report1}}، وسجل التغييرات في المشروع.",
        materials: [
          {
            kind: "email",
            id: "client-request",
            title: "رسالة من {{client}}",
            from: { name: "{{client}}", role: "{{client.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "طلب إضافي للموقع الجديد",
            sentAt: "الاثنين 13:45",
            body:
              "يسعدنا جدًا سير المشروع حتى الآن. هل يمكنكم أيضًا ربط نظام الفوترة لدينا ضمن المشروع؟ يمكننا إضافة 20,000 إلى العقد. سيوفّر علينا ذلك إدخال البيانات مرتين منذ اليوم الأول، وإن كان بإمكاننا الافتتاح من دونه. نأمل أن تصلنا موافقتكم هذا الأسبوع.",
          },
          {
            kind: "memo",
            id: "report-check",
            title: "مذكرة من {{report1}}",
            author: { name: "{{report1}}", role: "{{report1.role}}" },
            body:
              "يحتاج الربط إلى 6 أيام عمل، يضاف إليها يومان لإعادة اختبار القبول، أي 8 أيام. في الخطة المعتمدة هامش زمني قدره 8 أيام قبل التسليم، فالهامش يكفي لهذا العمل تمامًا. تكلفة الفريق 1,500 في اليوم، أي 12,000، ويبقى لنا 8,000. هذا جيد للعميل وجيد لنا. أقترح أن نقبل اليوم.",
          },
          {
            kind: "table",
            id: "changes",
            title: "سجل التغييرات",
            caption: "ينفّذ الفريق نفسه الأعمال كلها. اعتُمدت الخطة قبل التغيير 1، وتُضاف إليها التغييرات المعتمدة في نهاية كل شهر.",
            columns: [
              { key: "no", label: "الرقم", numeric: true },
              { key: "change", label: "التغيير" },
              { key: "status", label: "الحالة" },
              { key: "days", label: "أيام العمل", numeric: true },
              { key: "price", label: "السعر", numeric: true },
            ],
            rows: [
              { no: 1, change: "قاعة تدريب ثانية", status: "معتمد، منجز", days: 3, price: 6000 },
              { no: 2, change: "تقارير بلغة ثانية", status: "معتمد، لم يبدأ", days: 2, price: 4000 },
              { no: 3, change: "الربط بنظام الفوترة", status: "مطلوب", days: 8, price: 20000 },
            ],
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب توصيتك إلى {{manager}}: ما التكلفة الفعلية للتغيير، وبماذا نردّ على طلب {{client}}، وبأي شروط.",
          written: { format: "memo" },
        },
        probe: { prompt: "في مكالمة مع {{client}} سمعت العبارة: «لا تقلقوا من تكلفة التأخير، فنحن نعمل معًا منذ سنوات». بماذا تجيب؟" },
        twist: {
          change: "تبيّن لشركة {{client}} أن الموقع لا يمكن أن يُفتتح دون الربط بنظام الفوترة، وقد أُعلن يوم الافتتاح بالفعل.",
          prompt: "ماذا تقترح الآن؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Accepts that 8 days fit into 8 days of float.",
              "Finds the plan tight but gives no figure.",
              "Finds that changes 1 and 2 already use 5 of the 8 days, so only 3 are left.",
              "Works out the result: 5 days late, 20,000 in delay costs, so a loss of 12,000 instead of a gain of 8,000.",
              "As level 4, and explains why the note missed it: the float comes from a plan older than both changes.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Says yes today, or refuses the change outright.",
              "Asks for a higher price without saying what it has to cover.",
              "Offers a workable route: do it after the handover, or move the handover date in a signed change.",
              "Compares the routes with figures, such as after the handover (gain of 8,000, no delay) or before it at 32,000 or more.",
              "As level 4, and repairs the process: float is updated on the day a change is approved, not at the end of the month.",
            ],
          },
          {
            competencyKey: "judgment.risk-calibration",
            anchors: [
              "Counts on overtime or goodwill to absorb the delay.",
              "Sees a risk of delay, without weighing it.",
              "Weighs 5 likely days of delay against the extra income.",
              "Points out that using up all the float is itself a risk: any other problem then costs 4,000 a day.",
              "As level 4, and says how much float to keep until the handover and who may use it.",
            ],
          },
          {
            competencyKey: "collaboration.stakeholder-management",
            anchors: [
              "Relies on the spoken promise.",
              "Quotes the contract in a cold or suspicious tone.",
              "Thanks {{client}} warmly and asks for the new date in writing.",
              "Explains that writing protects both sides, for example if someone else takes over, and offers to send the text the same day.",
              "As level 4, and uses the goodwill for something concrete, such as moving change 2 to after the handover.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Finds that 5 of the 8 days of float are already used, so 3 are left.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["only 3 days", "3 days left", "3 days are left", "3 days of float", "three days of float", "three days left", "5 of the 8", "5 of 8", "already used", "already taken", "3 أيام فقط", "بقي 3 أيام", "يبقى 3 أيام", "المتبقي 3", "ثلاثة أيام فقط", "5 من 8", "5 من أصل 8", "استُهلك", "استهلك التغييران", "استهلكا", "3 remain", "only 3 left", "3 are left", "three remain", "يبقى 3", "بقي 3", "تبقى 3", "يبقى ثلاثة", "يبقى منها 3"],
          },
          {
            text: "Works out the delay: 5 days late, 20,000.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["5 days late", "five days late", "5 days of delay", "5 days' delay", "5 × 4,000", "5 x 4,000", "تأخير 5 أيام", "5 أيام تأخير", "5 أيام من التأخير", "نتأخر 5 أيام", "خمسة أيام تأخير", "يؤخرنا 5", "تؤخرنا 5", "نتأخر 5", "يؤخر التسليم 5"],
          },
          {
            text: "Shows the true result: a loss of 12,000, or a price of at least 32,000.",
            competencyKey: "technical.role-knowledge",
            keywords: ["lose 12,000", "loss of 12,000", "12,000 loss", "32,000", "32000", "نخسر 12,000", "خسارة 12,000", "خسارة قدرها 12,000", "32,000", "32 ألف"],
          },
          {
            text: "Offers a route: after the handover, or a new date signed by both sides.",
            competencyKey: "technical.role-knowledge",
            keywords: ["after the handover", "after handover", "new handover date", "move the handover", "signed change", "sign a change", "postpone change 2", "move change 2", "بعد التسليم", "موعد تسليم جديد", "تعديل موعد التسليم", "تأجيل التغيير 2", "نؤجّل التغيير 2", "ملحق للعقد", "ملحق موقّع", "تعديل موقّع"],
          },
          {
            text: "Treats zero float as a risk of its own.",
            competencyKey: "judgment.risk-calibration",
            keywords: ["no float left", "zero float", "without any float", "without float", "keep some float", "any other problem", "anything else goes wrong", "no buffer", "دون هامش", "بلا هامش", "بدون هامش", "أي مشكلة أخرى", "أي طارئ", "نحتفظ بهامش", "نُبقي هامشًا"],
          },
          {
            text: "Answers goodwill with goodwill, and with two lines in writing.",
            competencyKey: "collaboration.stakeholder-management",
            keywords: ["in writing", "two lines", "short email", "confirm by email", "protects both", "both of us", "كتابيًا", "خطيًا", "كتابةً", "نوثّق", "سطرين", "بالبريد", "يحمي الطرفين", "للطرفين"],
          },
        ],
        redFlags: [
          {
            text: "Accepts that the extra fits into the plan.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["so it fits", "fits exactly", "fits into the float", "fits within the float", "we have 8 days", "have enough float", "we have enough time", "يتسع له الهامش", "لدينا 8 أيام", "الهامش يكفي", "الهامش كافٍ", "الوقت يكفي", "لدينا وقت كافٍ"],
          },
          {
            text: "Says yes today and leaves the date for later.",
            competencyKey: "technical.role-knowledge",
            keywords: ["accept today", "say yes today", "accept the 20,000", "accept the offer", "accept the request", "نقبل اليوم", "نوافق اليوم", "نقبل العرض", "نقبل الطلب", "لنقبل"],
          },
          {
            text: "Counts on overtime to win the days back.",
            competencyKey: "judgment.risk-calibration",
            keywords: ["overtime", "work weekends", "work harder", "catch up later", "make up the time", "ساعات إضافية", "العمل في العطلة", "نعوّض التأخير", "سنعوّض", "نبذل جهدًا أكبر"],
          },
          {
            text: "Refuses without offering a route.",
            competencyKey: "technical.role-knowledge",
            keywords: ["refuse the request", "refuse the change", "reject the request", "reject the change", "نرفض الطلب", "نرفض التغيير", "رفض الطلب"],
          },
        ],
        embeddedDetail: {
          description:
            "The change log shows two approved changes (3 and 2 days) that are not yet in the plan. They use 5 of the 8 days of float, so only 3 are left. The extra needs 8, which makes the handover 5 days late: 20,000 in delay costs turn a gain of 8,000 into a loss of 12,000.",
          location: "first two rows and the caption of the change log",
          keywords: ["only 3 days", "3 days left", "3 days are left", "3 days of float", "three days of float", "5 of the 8", "5 of 8", "already used", "change 1", "changes 1", "3 أيام فقط", "بقي 3 أيام", "5 من 8", "5 من أصل 8", "التغييران 1", "التغييرين 1", "التغيير 1", "3 remain", "3 are left", "already agreed", "already approved", "two changes", "يبقى 3", "بقي 3", "التغييرين", "التغييران", "التغييرات المعتمدة"],
        },
        probeTargets: ["collaboration.stakeholder-management"],
        twistTargets: ["technical.role-knowledge"],
      },
    },
  },
];
