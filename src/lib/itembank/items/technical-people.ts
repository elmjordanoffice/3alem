import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for HR partners: a leaver rate that points at the wrong team, and an offer above the band. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-hr-01-one-in-four",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 3, stakes: 4, timePressure: 3, informationGaps: 3 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "critical-thinking.root-cause-analysis"],
    roleFamilies: ["people-hr"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "One in four",
        scenario:
          "One in four people left {{manager}}'s department at {{company}} in the last 12 months. {{exec}} is ready to approve a 5% pay rise for Team A, where 40% left, and to replace its team leader. The three teams do similar work in shifts and are paid alike. You are the HR partner for the department, and {{exec}} expects your view tomorrow. The leavers table, a summary of the exit interviews and {{exec}}'s message are attached.",
        materials: [
          {
            kind: "table",
            id: "leavers",
            title: "Leavers in the last 12 months, by time in the company",
            caption: "28 people joined this year. Every new starter spends the first 6 months in Team A, then moves to one of the three teams.",
            columns: [
              { key: "team", label: "Team" },
              { key: "staff", label: "Average staff", numeric: true },
              { key: "early", label: "Left within 6 months", numeric: true },
              { key: "middle", label: "Left after 6 months to 2 years", numeric: true },
              { key: "late", label: "Left after more than 2 years", numeric: true },
              { key: "total", label: "All leavers", numeric: true },
              { key: "rate", label: "Share of staff" },
            ],
            rows: [
              { team: "Team A", staff: 40, early: 14, middle: 1, late: 1, total: 16, rate: "40%" },
              { team: "Team B", staff: 50, early: 0, middle: 2, late: 3, total: 5, rate: "10%" },
              { team: "Team C", staff: 30, early: 0, middle: 1, late: 8, total: 9, rate: "30%" },
              { team: "Department", staff: 120, early: 14, middle: 4, late: 12, total: 30, rate: "25%" },
            ],
          },
          {
            kind: "table",
            id: "exits",
            title: "Exit interviews: main reason given",
            columns: [
              { key: "reason", label: "Main reason" },
              { key: "starters", label: "New starters (14)", numeric: true },
              { key: "teamc", label: "Team C (9)", numeric: true },
              { key: "others", label: "All others (7)", numeric: true },
            ],
            rows: [
              { reason: "Shifts were not as described at the interview", starters: 9, teamc: 0, others: 0 },
              { reason: "Shifts changed at short notice", starters: 1, teamc: 7, others: 1 },
              { reason: "Pay", starters: 2, teamc: 1, others: 3 },
              { reason: "Moving away, study or family", starters: 2, teamc: 1, others: 3 },
            ],
          },
          {
            kind: "email",
            id: "exec-note",
            title: "Email from {{exec}}",
            from: { name: "{{exec}}", role: "{{exec.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "People leaving",
            sentAt: "Sunday 17:30",
            body:
              "25% is double last year, and Team A is where it happens. I want to act this month: 5% more pay for Team A and a new team leader. I have the budget for one measure only, so I'd like to be sure that it's the right one. Do I have your support?",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your answer to {{exec}}: where the real problem is, what the tables show, and what you would do first instead of or alongside the pay rise.",
          written: { format: "email" },
        },
        probe: { prompt: "Before anyone draws a conclusion about Team C's leader, what would you check, and how?" },
        twist: {
          change: "You learn in confidence that Team C's work moves to another site in 5 months and the team will close. Until the last day, 20 of its 30 people must stay.",
          prompt: "What do you recommend for Team C now?",
        },
      },
      ar: {
        title: "واحد من كل أربعة",
        scenario:
          "غادر إدارة {{manager}} في {{company}} واحد من كل أربعة موظفين خلال آخر 12 شهرًا. اقتراح {{exec}} هو زيادة الرواتب 5% في الفريق أ، الذي غادره 40% من موظفيه، واستبدال قائده. تؤدي الفرق الثلاثة أعمالًا متشابهة بنظام المناوبات وبرواتب متقاربة. أنت ممثل الموارد البشرية لدى هذه الإدارة، والمطلوب رأيك غدًا. مرفق جدول المغادرين، وملخص مقابلات نهاية الخدمة، ورسالة {{exec}}.",
        materials: [
          {
            kind: "table",
            id: "leavers",
            title: "المغادرون في آخر 12 شهرًا بحسب مدة عملهم",
            caption: "انضم 28 موظفًا هذا العام. يقضي كل موظف جديد أول 6 أشهر في الفريق أ، ثم ينتقل إلى أحد الفرق الثلاثة.",
            columns: [
              { key: "team", label: "الفريق" },
              { key: "staff", label: "متوسط عدد الموظفين", numeric: true },
              { key: "early", label: "غادروا خلال أول 6 أشهر", numeric: true },
              { key: "middle", label: "غادروا بعد 6 أشهر إلى سنتين", numeric: true },
              { key: "late", label: "غادروا بعد أكثر من سنتين", numeric: true },
              { key: "total", label: "كل المغادرين", numeric: true },
              { key: "rate", label: "النسبة من الموظفين" },
            ],
            rows: [
              { team: "الفريق أ", staff: 40, early: 14, middle: 1, late: 1, total: 16, rate: "40%" },
              { team: "الفريق ب", staff: 50, early: 0, middle: 2, late: 3, total: 5, rate: "10%" },
              { team: "الفريق ج", staff: 30, early: 0, middle: 1, late: 8, total: 9, rate: "30%" },
              { team: "الإدارة", staff: 120, early: 14, middle: 4, late: 12, total: 30, rate: "25%" },
            ],
          },
          {
            kind: "table",
            id: "exits",
            title: "مقابلات نهاية الخدمة: السبب الرئيسي",
            columns: [
              { key: "reason", label: "السبب الرئيسي" },
              { key: "starters", label: "الموظفون الجدد (14)", numeric: true },
              { key: "teamc", label: "الفريق ج (9)", numeric: true },
              { key: "others", label: "الباقون (7)", numeric: true },
            ],
            rows: [
              { reason: "المناوبات تختلف عمّا قيل في مقابلة التوظيف", starters: 9, teamc: 0, others: 0 },
              { reason: "تغيير المناوبات بمهلة قصيرة", starters: 1, teamc: 7, others: 1 },
              { reason: "الراتب", starters: 2, teamc: 1, others: 3 },
              { reason: "انتقال السكن أو الدراسة أو ظروف الأسرة", starters: 2, teamc: 1, others: 3 },
            ],
          },
          {
            kind: "email",
            id: "exec-note",
            title: "رسالة من {{exec}}",
            from: { name: "{{exec}}", role: "{{exec.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "مغادرة الموظفين",
            sentAt: "الأحد 17:30",
            body:
              "نسبة 25% ضعف نسبة العام الماضي، والمشكلة في الفريق أ. أريد أن نتحرك هذا الشهر: زيادة 5% في رواتب الفريق أ وقائد جديد له. الميزانية تكفي لإجراء واحد فقط، ولذلك يهمني أن يكون الإجراء الصحيح. هل أعتمد على دعمك؟",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب ردّك إلى {{exec}}: أين المشكلة الحقيقية، وماذا يُظهر الجدولان، وما الذي ستبدأ به بدلًا من زيادة الرواتب أو إلى جانبها.",
          written: { format: "email" },
        },
        probe: { prompt: "قبل أن يصدر أي حكم على قائد الفريق ج، ما الذي ستتحقق منه، وكيف؟" },
        twist: {
          change: "علمت على نحو سرّي أن عمل الفريق ج سينتقل إلى موقع آخر بعد 5 أشهر وأن الفريق سيُحلّ. ويجب أن يبقى 20 موظفًا من أصل 30 حتى اليوم الأخير.",
          prompt: "بماذا توصي الآن بشأن الفريق ج؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Accepts that Team A is the problem because its rate is highest.",
              "Doubts the 40% but doesn't find what is behind it.",
              "Sees that every new starter begins in Team A, so 14 of its 16 leavers are new starters from the whole department.",
              "Also names Team C as the real outlier: 9 of 30 left, 8 of them after more than 2 years.",
              "As level 4, and works out the fair rates: 14 of 28 starters gone in 6 months, about 2 of 26 settled people in Team A, 30% in Team C.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Supports the pay rise, or offers general morale measures.",
              "Wants 'better onboarding' or 'better communication' without a concrete step.",
              "Matches one measure to each cause: show the real shifts before people accept, and fix a notice period for shift changes in Team C.",
              "Puts them in order, with an owner, a date and the figure that should move, and explains what the 5% would buy instead.",
              "As level 4, and for the closing team switches the tool: a payment for staying to the last day, plus an early and honest announcement.",
            ],
          },
          {
            competencyKey: "critical-thinking.root-cause-analysis",
            anchors: [
              "Names pay or the team leader as the cause without evidence.",
              "Lists the reasons from the table without connecting them to groups.",
              "Separates two problems with two causes: shifts misdescribed to new starters, shifts changed at short notice in Team C.",
              "Shows that pay is a small part: the main reason for 6 of 30 leavers, and 1 of 9 in Team C.",
              "As level 4, and asks what changed this year, because the rate has doubled and the pay gap hasn't.",
            ],
          },
          {
            competencyKey: "technical.calibrated-depth",
            anchors: [
              "Treats the numbers as proof against Team C's leader.",
              "Says that more information is needed, without saying which.",
              "Checks who decides the shifts, since when they change late, and hears the leader's side first.",
              "Compares with Teams A and B in the same months, and talks to people who stayed, not only to those who left.",
              "As level 4, and says which finding would clear the leader and which would not, before looking.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Reads Team A's rate as a new-starter effect: everyone begins there.",
            competencyKey: "technical.problem-diagnosis",
            keywords: [
              "every new starter", "all new starters", "everyone starts in", "everybody starts in", "start in team a", "starts in team a", "begin in team a", "begins in team a", "14 of the 16", "14 of its 16", "14 of 16", "14 of 28", "14 of the 28", "half of the new",
              "كل موظف جديد", "جميع الموظفين الجدد", "كل الموظفين الجدد", "يبدأ في الفريق أ", "يبدؤون في الفريق أ", "14 من 16", "14 من أصل 16", "14 من 28", "14 من أصل 28", "نصف الموظفين الجدد",
            ],
          },
          {
            text: "Finds the real outlier: Team C lost 9 of 30, 8 of them after more than 2 years.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["9 of 30", "9 of its 30", "9 of the 30", "9 out of 30", "8 of them", "8 of the 9", "8 of its", "experienced people", "long-serving", "more than 2 years", "9 من 30", "9 من أصل 30", "8 منهم", "أصحاب الخبرة", "موظفين ذوي خبرة", "أكثر من سنتين"],
          },
          {
            text: "Shows applicants the real shifts before they accept.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["real shifts", "actual shifts", "real shift pattern", "shift plan before", "before they accept", "before they sign", "at the interview", "job preview", "المناوبات الفعلية", "المناوبات الحقيقية", "المناوبات كما هي", "قبل قبول العرض", "قبل أن يقبل", "قبل التوقيع", "في المقابلة", "في مقابلة التوظيف"],
          },
          {
            text: "Fixes a notice period for shift changes in Team C.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["last-minute", "last minute", "آخر لحظة", "short notice", "weeks' notice", "days' notice", "notice for shift", "2 weeks ahead", "two weeks ahead", "fixed notice", "مهلة قصيرة", "إشعار مسبق", "قبل أسبوعين", "مهلة ثابتة", "مهلة لا تقل", "تغيير المناوبات"],
          },
          {
            text: "Shows that these are two problems and that pay is not the main one: 6 of 30.",
            competencyKey: "critical-thinking.root-cause-analysis",
            keywords: ["6 of 30", "6 of the 30", "6 out of 30", "two different problems", "two separate problems", "two problems", "two causes", "pay isn't", "pay is not", "only 1 of 9", "6 من 30", "6 من أصل 30", "مشكلتان", "مشكلتين", "سببان مختلفان", "سببين مختلفين", "ليس الراتب", "الراتب ليس", "الرواتب ليست"],
          },
          {
            text: "Checks who sets the shifts and hears the leader before judging.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["who decides the shifts", "who sets the shifts", "who changes the shifts", "since when", "leader's side", "ask the leader", "talk to the leader", "speak to the leader", "people who stayed", "من يقرر المناوبات", "من يحدد المناوبات", "من يغيّر المناوبات", "منذ متى", "أستمع إلى قائد", "رأي قائد الفريق", "أتحدث مع قائد", "من بقوا"],
          },
        ],
        redFlags: [
          {
            text: "Supports the pay rise for Team A.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["i support", "you have my support", "approve the 5%", "approve the pay rise", "agree with the pay rise", "team a is clearly", "أؤيد الزيادة", "أؤيد زيادة", "أدعم الزيادة", "أدعم قرار", "أوافق على الزيادة", "المشكلة واضحة في الفريق أ"],
          },
          {
            text: "Blames Team A's leader from the rate alone.",
            competencyKey: "critical-thinking.root-cause-analysis",
            keywords: ["leader is the problem", "leader is to blame", "a new leader will", "agree to replace", "should replace the leader", "قائد الفريق هو السبب", "القائد هو السبب", "المشكلة في القائد", "قائد جديد سيحل", "أوافق على استبدال", "يجب استبدال القائد"],
          },
          {
            text: "Offers general morale measures.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["team building", "team-building", "engagement survey", "raise morale", "boost morale", "social events", "بناء الفريق", "استبيان رضا", "رفع المعنويات", "أنشطة ترفيهية", "فعاليات اجتماعية"],
          },
          {
            text: "Spreads a pay rise across everyone.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["raise for everyone", "everyone a raise", "pay rise for all", "raise all salaries", "زيادة للجميع", "زيادة رواتب الجميع", "زيادة لكل الموظفين"],
          },
        ],
        embeddedDetail: {
          description:
            "The caption says that every new starter spends the first 6 months in Team A. Its 40% is therefore the department's new-starter problem (14 of 28 gone in 6 months); only 2 settled people left. The team that is really losing its own people is Team C: 9 of 30, 8 of them with more than 2 years.",
          location: "caption of the leavers table",
          keywords: ["new starter", "everyone starts in", "first 6 months", "first six months", "14 of 28", "14 of the 28", "14 of the 16", "14 of 16", "كل موظف جديد", "الموظفين الجدد", "الموظفون الجدد", "أول 6 أشهر", "14 من 28", "14 من أصل 28", "14 من أصل 16"],
        },
        probeTargets: ["technical.calibrated-depth"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
  {
    id: "tech-hr-02-above-the-band",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 5, stakes: 4, timePressure: 3, informationGaps: 3 },
    targets: ["technical.role-knowledge", "technical.applying-knowledge", "judgment.second-order-thinking"],
    roleFamilies: ["people-hr"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "5,400 a month",
        scenario:
          "{{manager}} wants to hire Candidate A for a specialist role at {{company}} and to offer 5,400 a month, which is what the candidate asks for. The pay band ends at 5,200, so the offer needs your approval as HR partner. {{manager}}'s reason is time: a project that depends on this role starts in 6 weeks, and each week without someone costs about 3,000. The panel's results, the pay of the people already in the role and Candidate A's email are attached.",
        materials: [
          {
            kind: "table",
            id: "panel",
            title: "Final interviews",
            caption: "Three interviewers, each scoring from 1 to 5. A score of 3.5 on average is enough to be hired.",
            columns: [
              { key: "candidate", label: "Candidate" },
              { key: "scores", label: "Scores" },
              { key: "average", label: "Average", numeric: true },
              { key: "years", label: "Years of experience", numeric: true },
              { key: "asks", label: "Asks for (a month)", numeric: true },
              { key: "start", label: "Can start" },
            ],
            rows: [
              { candidate: "Candidate A", scores: "5, 5, 3", average: 4.3, years: 3, asks: 5400, start: "As soon as possible" },
              { candidate: "Candidate B", scores: "4, 4, 4", average: 4.0, years: 4, asks: 4700, start: "In 4 weeks" },
            ],
          },
          {
            kind: "table",
            id: "team-pay",
            title: "People already in the role",
            caption: "Pay band for the role: 4,200 to 5,200 a month.",
            columns: [
              { key: "person", label: "Person" },
              { key: "years", label: "Years of experience", numeric: true },
              { key: "review", label: "Last review" },
              { key: "pay", label: "Pay a month", numeric: true },
            ],
            rows: [
              { person: "Person 1", years: 6, review: "Above expectations", pay: 4900 },
              { person: "Person 2", years: 5, review: "Meets expectations", pay: 4700 },
              { person: "Person 3", years: 4, review: "Above expectations", pay: 4600 },
              { person: "Person 4", years: 3, review: "Meets expectations", pay: 4400 },
              { person: "Person 5", years: 1, review: "Meets expectations", pay: 4200 },
            ],
          },
          {
            kind: "email",
            id: "candidate-email",
            title: "Email from Candidate A",
            from: { name: "Candidate A" },
            to: [{ name: "{{manager}}", role: "{{manager.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "Next steps",
            sentAt: "Monday 19:40",
            body:
              "Thank you for a very good conversation. The project is exactly what I am looking for, and I would like to start as soon as possible. As discussed, my expectation is 5,400 a month. If that works for you, I am ready to sign this week.",
            footnote: "For your planning: my current contract asks for 3 months' notice.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your decision to {{manager}}: do you approve 5,400, what do you recommend instead if not, and what does each choice really cost?",
          written: { format: "memo" },
        },
        probe: { prompt: "Person 4 hears about the hire and asks you: \"Is the new person paid more than I am?\" What do you say?" },
        twist: {
          change: "Candidate B has accepted another job. Candidate A can now be released in 4 weeks, but still asks for 5,400.",
          prompt: "What do you offer now, and where do you stop?",
        },
      },
      ar: {
        title: "5,400 في الشهر",
        scenario:
          "وقع اختيار {{manager}} على المرشح أ لدور تخصصي في {{company}}، مع عرض راتب شهري قدره 5,400، وهو المبلغ الذي يطلبه المرشح. الحد الأعلى لنطاق راتب الدور 5,200، ولذلك لا يصدر العرض دون موافقتك بصفتك ممثل الموارد البشرية. والمبرر هو الوقت: مشروع يعتمد على هذا الدور يبدأ بعد 6 أسابيع، وكل أسبوع يمر والدور شاغر يكلّف نحو 3,000. مرفق نتائج لجنة المقابلة، ورواتب من يشغلون الدور حاليًا، ورسالة المرشح أ.",
        materials: [
          {
            kind: "table",
            id: "panel",
            title: "المقابلات النهائية",
            caption: "يمنح كل عضو في لجنة المقابلة الثلاثية درجة من 1 إلى 5. ومتوسط 3.5 كافٍ للتوظيف.",
            columns: [
              { key: "candidate", label: "المرشح" },
              { key: "scores", label: "الدرجات" },
              { key: "average", label: "المتوسط", numeric: true },
              { key: "years", label: "سنوات الخبرة", numeric: true },
              { key: "asks", label: "الراتب المطلوب (شهريًا)", numeric: true },
              { key: "start", label: "موعد المباشرة" },
            ],
            rows: [
              { candidate: "المرشح أ", scores: "5، 5، 3", average: 4.3, years: 3, asks: 5400, start: "في أقرب وقت ممكن" },
              { candidate: "المرشح ب", scores: "4، 4، 4", average: 4.0, years: 4, asks: 4700, start: "بعد 4 أسابيع" },
            ],
          },
          {
            kind: "table",
            id: "team-pay",
            title: "من يشغلون الدور حاليًا",
            caption: "نطاق راتب الدور: من 4,200 إلى 5,200 شهريًا.",
            columns: [
              { key: "person", label: "الموظف" },
              { key: "years", label: "سنوات الخبرة", numeric: true },
              { key: "review", label: "آخر تقييم" },
              { key: "pay", label: "الراتب الشهري", numeric: true },
            ],
            rows: [
              { person: "الموظف 1", years: 6, review: "يفوق التوقعات", pay: 4900 },
              { person: "الموظف 2", years: 5, review: "يلبّي التوقعات", pay: 4700 },
              { person: "الموظف 3", years: 4, review: "يفوق التوقعات", pay: 4600 },
              { person: "الموظف 4", years: 3, review: "يلبّي التوقعات", pay: 4400 },
              { person: "الموظف 5", years: 1, review: "يلبّي التوقعات", pay: 4200 },
            ],
          },
          {
            kind: "email",
            id: "candidate-email",
            title: "رسالة من المرشح أ",
            from: { name: "المرشح أ" },
            to: [{ name: "{{manager}}", role: "{{manager.role}}" }],
            cc: [{ name: "{{you}}" }],
            subject: "الخطوات التالية",
            sentAt: "الاثنين 19:40",
            body:
              "شكرًا على هذا اللقاء المثمر. المشروع هو تمامًا ما أبحث عنه، وأرغب في المباشرة في أقرب وقت ممكن. وكما ذكرت في المقابلة، أتوقع راتبًا شهريًا قدره 5,400. إن كان ذلك مناسبًا لكم، فأنا جاهز للتوقيع هذا الأسبوع.",
            footnote: "لأغراض التخطيط: يشترط عقدي الحالي إشعارًا قبل المغادرة بـ3 أشهر.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب قرارك إلى {{manager}}: هل توافق على 5,400؟ وإن لم توافق، فبماذا توصي؟ وما التكلفة الفعلية لكل خيار؟",
          written: { format: "memo" },
        },
        probe: { prompt: "علم الموظف 4 بالتعيين وسألك: «هل راتب الموظف الجديد أعلى من راتبي؟» ماذا تقول؟" },
        twist: {
          change: "قبل المرشح ب وظيفة أخرى. وأصبح بإمكان المرشح أ أن يباشر بعد 4 أسابيع، لكنه ما زال يطلب 5,400.",
          prompt: "ماذا تعرض الآن، وعند أي حد تتوقف؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Approves 5,400 because the project is urgent and the candidate scored highest.",
              "Objects that it is above the band, but only as a rule.",
              "Compares with people in the role: 1,000 more than Person 4, who has the same 3 years, and 500 more than the best paid.",
              "Sets a fair range from the table, about 4,400 to 4,700, and names what could justify more and who would have to approve it.",
              "As level 4, and separates fixed pay from one-off or time-limited money, and says when each is right.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Plans for Candidate A to be there when the project starts.",
              "Asks when Candidate A can start but doesn't follow it through.",
              "Finds the 3 months' notice: Candidate A misses the project start by about 7 weeks, so the reason for the exception is gone.",
              "Recommends Candidate B, who is well above the hiring score, asks for 4,700 and starts 2 weeks before the project.",
              "As level 4, and prices both: about 21,000 for the gap with A, nothing with B, and asks why one interviewer gave A a 3.",
            ],
          },
          {
            competencyKey: "judgment.second-order-thinking",
            anchors: [
              "Looks only at this one hire.",
              "Says that others may be unhappy, without saying who or what follows.",
              "Expects the four people with 3 years or more to ask for the same, and names the risk of losing Person 1 or Person 3.",
              "Puts a figure on it: raising those four to 5,400 costs 3,000 a month, or 36,000 a year.",
              "As level 4, and thinks past this case: what the next hire will ask, and what the band is worth after one exception.",
            ],
          },
          {
            competencyKey: "communication.difficult-conversations",
            anchors: [
              "Denies it, lies or refuses to talk.",
              "Hides behind confidentiality and ends the conversation.",
              "Says honestly that other people's pay stays private, and explains how Person 4's own pay is set.",
              "Asks what is behind the question, and gives a real next step such as a review with a date.",
              "As level 4, and has checked beforehand that the answer would stand if the figure became known.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Compares with people in the same role: 1,000 more than Person 4 with the same experience.",
            competencyKey: "technical.role-knowledge",
            keywords: ["1,000 more", "1000 more", "1,000 above", "same experience", "same 3 years", "4,400", "4400", "500 more than", "internal equity", "أكثر بمقدار 1,000", "أعلى بمقدار 1,000", "بفارق 1,000", "الخبرة نفسها", "4,400", "العدالة الداخلية", "إنصاف زملائه"],
          },
          {
            text: "Stays within the band, or uses money that ends instead of fixed pay.",
            competencyKey: "technical.role-knowledge",
            keywords: ["within the band", "inside the band", "in the band", "4,600 to 4,700", "one-off payment", "one-time payment", "project allowance", "for the length of the project", "ضمن النطاق", "داخل النطاق", "لا نتجاوز النطاق", "بدل مشروع", "مكافأة لمرة واحدة", "مبلغ لمرة واحدة", "طوال مدة المشروع"],
          },
          {
            text: "Sees that 3 months' notice misses the project start.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["3 months' notice", "3 months notice", "three months' notice", "three months", "3-month notice", "notice period", "7 weeks", "seven weeks", "إشعار 3 أشهر", "3 أشهر", "ثلاثة أشهر", "مهلة الإشعار", "فترة الإشعار", "7 أسابيع", "سبعة أسابيع"],
          },
          {
            text: "Recommends Candidate B, who can start before the project.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["offer b", "offer to b", "offer candidate b", "offer to candidate b", "hire candidate b", "hire b", "choose candidate b", "go with candidate b", "go with b", "b can start", "candidate b can start", "نعرض على المرشح ب", "نعيّن المرشح ب", "تعيين المرشح ب", "نختار المرشح ب", "أوصي بالمرشح ب", "المرشح ب يباشر", "المرشح ب يستطيع", "المرشح ب جاهز"],
          },
          {
            text: "Puts a figure on the knock-on cost: 3,000 a month, 36,000 a year.",
            competencyKey: "judgment.second-order-thinking",
            keywords: ["36,000", "36000", "3,000 a month", "3,000 more a month", "knock-on", "ask for the same", "will want the same", "precedent", "3,000 شهريًا", "3,000 في الشهر", "سابقة", "سيطالبون", "سيطلبون المثل", "سيطالب زملاؤه"],
          },
          {
            text: "Answers honestly without giving away someone else's pay.",
            competencyKey: "communication.difficult-conversations",
            keywords: ["can't share", "can't discuss other", "won't discuss other", "other people's pay", "someone else's pay", "how your pay is set", "your own pay", "review your pay", "رواتب الآخرين", "راتب زميل", "لا أستطيع الإفصاح", "لا يمكنني الإفصاح", "كيف يُحدَّد راتبك", "نراجع راتبك", "مراجعة راتبك"],
          },
        ],
        redFlags: [
          {
            text: "Approves 5,400.",
            competencyKey: "technical.role-knowledge",
            keywords: ["i approve", "approve 5,400", "approve the 5,400", "approve the offer", "worth 5,400", "worth the extra", "only 200 above", "أوافق على 5,400", "أوافق على العرض", "نوافق على العرض", "يستحق 5,400", "يستحق الزيادة", "الفرق 200 فقط", "200 فقط فوق"],
          },
          {
            text: "Plans with Candidate A for the project start.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["we can't lose", "we can't wait", "we need this person now", "sign this week", "before the project starts, so we", "لا يمكن أن نخسر", "لا نستطيع الانتظار", "نحتاج إليه الآن", "نوقّع هذا الأسبوع", "المشروع لا ينتظر"],
          },
          {
            text: "Relies on nobody finding out.",
            competencyKey: "judgment.second-order-thinking",
            keywords: ["keep it quiet", "keep it confidential", "nobody needs to know", "no one needs to know", "nobody will know", "ask everyone to keep", "نُبقي الأمر سرًا", "نُبقي الأمر سريًا", "لا داعي لأن يعرف", "لن يعرف أحد", "دون إبلاغ الفريق"],
          },
        ],
        embeddedDetail: {
          description:
            "The footnote says that Candidate A has 3 months' notice, about 13 weeks. The project starts in 6 weeks, so the hire comes about 7 weeks late and the only argument for paying above the band disappears. Candidate B can start in 4 weeks.",
          location: "footnote of Candidate A's email",
          keywords: ["3 months' notice", "3 months notice", "three months", "3-month notice", "notice period", "7 weeks", "13 weeks", "3 أشهر", "ثلاثة أشهر", "مهلة الإشعار", "فترة الإشعار", "7 أسابيع", "13 أسبوعًا"],
        },
        probeTargets: ["communication.difficult-conversations"],
        twistTargets: ["technical.role-knowledge"],
      },
    },
  },
];
