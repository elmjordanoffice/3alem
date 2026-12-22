import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for marketers: last-click credit against a regional comparison, and a headline the pilot can't support. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-mkt-01-ten-per-customer",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 3, conflictingConstraints: 3, stakes: 4, timePressure: 2, informationGaps: 3 },
    targets: ["technical.problem-diagnosis", "technical.role-knowledge", "critical-thinking.evaluating-evidence"],
    roleFamilies: ["marketing"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "Ten per customer",
        scenario:
          "{{company}} spends 127,000 every 4 weeks on winning new customers. Own-name search, the ads shown to people who search for {{company}} by name, costs 10 per new customer. Video ads cost 80. {{manager}} wants to move the whole video budget to own-name search from the 1st and asks you, as marketing lead, to confirm. The channel report, new customers by region and a message from {{report2}} are attached. A new customer brings a margin of 90 in the first year.",
        materials: [
          {
            kind: "table",
            id: "channels",
            title: "Channel report, last 4 weeks",
            caption: "Each new customer is credited to the last ad clicked before joining.",
            columns: [
              { key: "channel", label: "Channel" },
              { key: "spend", label: "Spend", numeric: true },
              { key: "customers", label: "New customers credited", numeric: true },
              { key: "cost", label: "Cost per new customer", numeric: true },
            ],
            rows: [
              { channel: "Own-name search", spend: 24000, customers: 2400, cost: 10 },
              { channel: "Product search", spend: 48000, customers: 1200, cost: 40 },
              { channel: "Video", spend: 48000, customers: 600, cost: 80 },
              { channel: "Email", spend: 7000, customers: 1400, cost: 5 },
            ],
          },
          {
            kind: "table",
            id: "regions",
            title: "New customers per week, by region",
            caption: "Weekly averages.",
            columns: [
              { key: "row", label: "Region and channel" },
              { key: "before", label: "The 4 weeks before", numeric: true },
              { key: "after", label: "Last 4 weeks", numeric: true },
            ],
            rows: [
              { row: "North, all channels", before: 750, after: 600 },
              { row: "North, own-name search", before: 400, after: 280 },
              { row: "South, all channels", before: 800, after: 800 },
              { row: "South, own-name search", before: 320, after: 320 },
            ],
          },
          {
            kind: "email",
            id: "media-note",
            title: "Email from {{report2}}",
            from: { name: "{{report2}}", role: "{{report2.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "Channel report",
            sentAt: "Tuesday 11:05",
            body:
              "The report is ready. Own-name search is our star again: the cheapest ads we have, with the same budget in both regions as before. Video is still the most expensive channel. The South was stable. The North had a weak month, probably the season.",
            footnote: "PS: The North's video contract ran out, so no video has run there for the last 4 weeks. The renewal is ready to sign: 9,000 a week, the same as before.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your answer to {{manager}}: should the video money move, what do the two tables show when you read them together, and what would you do from the 1st?",
          written: { format: "memo" },
        },
        probe: { prompt: "Own-name search costs 24,000 every 4 weeks. How would you find out how many of those customers you would have won without the ads?" },
        twist: {
          change: "You learn that the South ran a welcome offer during the same 4 weeks. The North didn't.",
          prompt: "What do you recommend now, and what would you do before any money moves?",
        },
      },
      ar: {
        title: "عشرة لكل عميل",
        scenario:
          "تنفق {{company}} كل 4 أسابيع 127,000 على كسب عملاء جدد. تكلفة العميل الجديد 10 في إعلانات البحث باسم الشركة، وهي الإعلانات التي تظهر لمن يبحث عن {{company}} بالاسم، و80 في إعلانات الفيديو. اقتراح {{manager}} هو نقل ميزانية الفيديو كلها إلى البحث باسم الشركة ابتداءً من أول الشهر، والمطلوب تأكيدك بصفتك قائد التسويق. مرفق تقرير القنوات، وأعداد العملاء الجدد بحسب المنطقة، ورسالة من {{report2}}. يحقق العميل الجديد هامش ربح قدره 90 في عامه الأول.",
        materials: [
          {
            kind: "table",
            id: "channels",
            title: "تقرير القنوات، آخر 4 أسابيع",
            caption: "يُنسب كل عميل جديد إلى آخر إعلان نقر عليه قبل انضمامه.",
            columns: [
              { key: "channel", label: "القناة" },
              { key: "spend", label: "الإنفاق", numeric: true },
              { key: "customers", label: "العملاء الجدد المنسوبون إليها", numeric: true },
              { key: "cost", label: "تكلفة العميل الجديد", numeric: true },
            ],
            rows: [
              { channel: "البحث باسم الشركة", spend: 24000, customers: 2400, cost: 10 },
              { channel: "البحث عن المنتجات", spend: 48000, customers: 1200, cost: 40 },
              { channel: "الفيديو", spend: 48000, customers: 600, cost: 80 },
              { channel: "البريد الإلكتروني", spend: 7000, customers: 1400, cost: 5 },
            ],
          },
          {
            kind: "table",
            id: "regions",
            title: "العملاء الجدد في الأسبوع بحسب المنطقة",
            caption: "متوسطات أسبوعية.",
            columns: [
              { key: "row", label: "المنطقة والقناة" },
              { key: "before", label: "الأسابيع الأربعة السابقة", numeric: true },
              { key: "after", label: "آخر 4 أسابيع", numeric: true },
            ],
            rows: [
              { row: "الشمال، كل القنوات", before: 750, after: 600 },
              { row: "الشمال، البحث باسم الشركة", before: 400, after: 280 },
              { row: "الجنوب، كل القنوات", before: 800, after: 800 },
              { row: "الجنوب، البحث باسم الشركة", before: 320, after: 320 },
            ],
          },
          {
            kind: "email",
            id: "media-note",
            title: "رسالة من {{report2}}",
            from: { name: "{{report2}}", role: "{{report2.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "تقرير القنوات",
            sentAt: "الثلاثاء 11:05",
            body:
              "التقرير جاهز. إعلانات البحث باسم الشركة هي نجمة الشهر مجددًا: أرخص إعلاناتنا، وبالميزانية السابقة نفسها في المنطقتين. ولا يزال الفيديو أغلى القنوات. الجنوب مستقر، أما الشمال فكان شهره ضعيفًا، وربما كان السبب الموسم.",
            footnote: "ملاحظة: انتهى عقد الفيديو في الشمال، فلم يُعرض هناك أي فيديو في آخر 4 أسابيع. عقد التجديد جاهز للتوقيع: 9,000 في الأسبوع، كما كان من قبل.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب ردّك إلى {{manager}}: هل تُنقل ميزانية الفيديو، وماذا يُظهر الجدولان عند قراءتهما معًا، وماذا ستفعل ابتداءً من أول الشهر؟",
          written: { format: "memo" },
        },
        probe: { prompt: "يكلّف البحث باسم الشركة 24,000 كل 4 أسابيع. كيف تعرف كم من هؤلاء العملاء كنت ستكسبهم دون الإعلانات؟" },
        twist: {
          change: "تبيّن لك أن الجنوب قدّم عرضًا ترحيبيًا للعملاء الجدد خلال الأسابيع الأربعة نفسها، ولم يقدّمه الشمال.",
          prompt: "بماذا توصي الآن، وماذا ستفعل قبل نقل أي مبلغ؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Agrees to move the video money because own-name search is cheapest.",
              "Hesitates because cutting a whole channel feels risky, without using the regional table.",
              "Links the North's fall from 750 to 600 to the 4 weeks without video, while the South stayed at 800.",
              "Also shows that own-name search in the North fell from 400 to 280 on the same budget, so 120 of the 150 lost customers had been credited to it.",
              "As level 4, and concludes that video creates part of the demand that own-name search collects, so moving the money would shrink both.",
            ],
          },
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Treats the cost column as the true cost of winning a customer.",
              "Says that attribution is imperfect, without explaining what that changes here.",
              "Explains that last-click credit goes to the ad nearest the end, and that own-name ads reach people already looking for {{company}}.",
              "Works out video's real cost from the North: 9,000 a week for 150 customers is 60 each, below the margin of 90.",
              "As level 4, and explains why own-name search can't grow at 10 each: only so many people search for the name.",
            ],
          },
          {
            competencyKey: "critical-thinking.evaluating-evidence",
            anchors: [
              "Repeats the season explanation, or takes the channel report at face value.",
              "Notices the weak North but offers a guess without a comparison.",
              "Uses the South as the comparison: a season would normally show there too.",
              "Says how strong this evidence is: a real difference between two regions, but only 4 weeks and not planned as a test.",
              "As level 4, and names what could still explain it, such as an offer or a competitor in one region, and checks it before deciding.",
            ],
          },
          {
            competencyKey: "technical.calibrated-depth",
            anchors: [
              "Relies on clicks, views or the channel report to answer.",
              "Wants to 'test it' without saying what is switched off, where or for how long.",
              "Switches own-name ads off in one area for a few weeks and compares total new customers, not clicks.",
              "Chooses comparable areas, changes nothing else, and says in advance which result would mean that the ads are worth 24,000.",
              "As level 4, and covers the limits: competitors may buy the name while the ads are off, so the test starts small.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Links the North's fall to the 4 weeks without video.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["no video", "without video", "video stopped", "video was off", "video is off", "750 to 600", "150 fewer", "دون فيديو", "بلا فيديو", "بدون فيديو", "دون إعلانات الفيديو", "توقف الفيديو", "توقّف إعلانات الفيديو", "غياب الفيديو", "من 750 إلى 600"],
          },
          {
            text: "Shows that own-name search fell with it, from 400 to 280, on the same budget.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["400 to 280", "280", "120 of", "120 fewer", "name search fell", "name search also fell", "name search dropped", "من 400 إلى 280", "انخفض البحث باسم", "تراجع البحث باسم", "120 من", "120 عميل"],
          },
          {
            text: "Explains what last-click credit hides.",
            competencyKey: "technical.role-knowledge",
            keywords: ["last click", "last-click", "last ad", "gets the credit", "takes the credit", "already looking for us", "already know us", "آخر نقرة", "آخر إعلان", "تُنسب", "يُنسب", "يبحثون عنا أصلًا", "يعرفوننا أصلًا"],
          },
          {
            text: "Works out what an extra customer from video really costs: 9,000 / 150 = 60, below the margin of 90.",
            competencyKey: "technical.role-knowledge",
            keywords: ["60 each", "60 per", "costs 60", "cost of 60", "about 60", "9,000", "9000", "below 90", "60 لكل", "60 للعميل", "تكلفته 60", "نحو 60", "أقل من 90", "أقل من الهامش"],
          },
          {
            text: "Uses the South as the comparison.",
            competencyKey: "critical-thinking.evaluating-evidence",
            keywords: ["south stayed", "south didn't", "south did not", "south was flat", "south is flat", "south held", "south as a comparison", "south as the comparison", "الجنوب بقي", "الجنوب لم", "بقي الجنوب", "ظل الجنوب", "لم يتغيّر الجنوب", "مقارنة بالجنوب", "المقارنة مع الجنوب"],
          },
          {
            text: "Tests by switching ads off in one comparable area.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["pause own-name", "pause the own-name", "switch off own-name", "switch the own-name", "turn off own-name", "in one region", "in one area", "in one city", "similar areas", "holdout", "control group", "إيقاف إعلانات البحث", "نوقف إعلانات البحث", "أوقف إعلانات البحث", "في منطقة واحدة", "مدينة واحدة", "منطقتين متشابهتين", "مجموعة ضابطة"],
          },
        ],
        redFlags: [
          {
            text: "Moves the video budget to own-name search.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["i confirm", "confirm the move", "move the video budget to", "move all the video", "move the whole video", "stop the video ads", "أؤكد النقل", "أوافق على النقل", "أؤيد نقل", "لننقل ميزانية", "ننقل ميزانية الفيديو", "نوقف إعلانات الفيديو"],
          },
          {
            text: "Expects own-name search to keep winning customers at 10 each.",
            competencyKey: "technical.role-knowledge",
            keywords: ["get 4,800", "win 4,800", "bring us 4,800", "gives us 4,800", "eight times cheaper", "8 times cheaper", "سنكسب 4,800", "سيجلب 4,800", "سنحصل على 4,800", "أرخص 8 مرات", "أرخص ثماني مرات"],
          },
          {
            text: "Blames the season without checking the South.",
            competencyKey: "critical-thinking.evaluating-evidence",
            keywords: ["because of the season", "it's seasonal", "it is seasonal", "just a weak month", "بسبب الموسم", "تراجع موسمي", "مجرد شهر ضعيف"],
          },
          {
            text: "Judges ads by clicks, views or likes.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["more clicks", "more views", "click rate", "likes", "نقرات أكثر", "عدد النقرات", "عدد المشاهدات", "الإعجابات"],
          },
        ],
        embeddedDetail: {
          description:
            "The footnote says that no video ran in the North for the last 4 weeks. With video off, the North lost 150 new customers a week, 120 of them credited to own-name search on an unchanged budget, while the South stayed at 800. Video feeds the channel that looks cheapest.",
          location: "footnote of {{report2}}'s email, read with the regional table",
          keywords: ["no video", "without video", "video stopped", "video was off", "contract ran out", "9,000", "400 to 280", "دون فيديو", "بلا فيديو", "بدون فيديو", "دون إعلانات الفيديو", "توقف الفيديو", "انتهى عقد", "من 400 إلى 280"],
        },
        probeTargets: ["technical.calibrated-depth"],
        twistTargets: ["critical-thinking.evaluating-evidence"],
      },
    },
  },
  {
    id: "tech-mkt-02-forty-percent",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 4, stakeholders: 3, conflictingConstraints: 4, stakes: 4, timePressure: 2, informationGaps: 4 },
    targets: ["technical.role-knowledge", "technical.problem-diagnosis", "judgment.ethical-judgment"],
    roleFamilies: ["marketing"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "“Cut your admin time by 40%”",
        scenario:
          "{{company}} has a new online service that lets business customers handle their requests and invoices in one place. The launch campaign starts in 2 weeks, with 100,000 to spend on ads. {{peer}} has drafted the brief. The headline is “Cut your admin time by 40%”, and 70% of the money goes to small businesses, because the pilot showed the largest saving there. You are the marketing lead and approve both the headline and the split. The pilot results, the plan and {{peer}}'s note are attached.",
        materials: [
          {
            kind: "table",
            id: "pilot",
            title: "Pilot results, 3 months",
            caption: "Hours are weekly averages for the customers who finished set-up. The others never used the service.",
            columns: [
              { key: "size", label: "Customer size" },
              { key: "joined", label: "Joined the pilot", numeric: true },
              { key: "finished", label: "Finished set-up", numeric: true },
              { key: "before", label: "Admin hours before", numeric: true },
              { key: "after", label: "Admin hours after", numeric: true },
            ],
            rows: [
              { size: "Small", joined: 80, finished: 10, before: 10, after: 6 },
              { size: "Medium", joined: 30, finished: 18, before: 20, after: 17 },
              { size: "Large", joined: 14, finished: 12, before: 40, after: 36 },
            ],
          },
          {
            kind: "table",
            id: "plan",
            title: "Campaign plan (draft)",
            caption: "Large customers are called by the sales team, so they need no ads.",
            columns: [
              { key: "audience", label: "Audience" },
              { key: "budget", label: "Budget", numeric: true },
              { key: "cost", label: "Cost per sign-up", numeric: true },
              { key: "signups", label: "Expected sign-ups", numeric: true },
            ],
            rows: [
              { audience: "Small businesses", budget: 70000, cost: 100, signups: 700 },
              { audience: "Medium businesses", budget: 30000, cost: 300, signups: 100 },
            ],
          },
          {
            kind: "memo",
            id: "peer-note",
            title: "Note from {{peer}}",
            author: { name: "{{peer}}", role: "{{peer.role}}" },
            body:
              "Small businesses are the obvious place to start: the saving is 40% there, against 15% for medium ones, and a sign-up costs a third as much. The 40% comes straight from our own pilot, so it's solid. If anyone worries, we can write “up to 40%” and be safe.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write back to {{peer}}: do you approve the headline and the split? If not, give the headline and the split you would run, and the figures behind them.",
          written: { format: "memo" },
        },
        probe: { prompt: "What would you keep on file before your headline runs, so that someone outside marketing could check it?" },
        twist: {
          change: "From next week, {{company}} does the set-up for every small customer who signs up. It costs 150 per customer.",
          prompt: "What changes in the split, and what changes in the headline?",
        },
      },
      ar: {
        title: "«قلّص وقت أعمالك الإدارية 40%»",
        scenario:
          "لدى {{company}} خدمة إلكترونية جديدة يدير بها عملاء قطاع الأعمال طلباتهم وفواتيرهم في مكان واحد. تنطلق حملة الإطلاق بعد أسبوعين، وميزانية إعلاناتها 100,000. مسودة خطة الحملة من إعداد {{peer}}: العنوان «قلّص وقت أعمالك الإدارية 40%»، و70% من الميزانية للشركات الصغيرة لأن التجربة أظهرت فيها أكبر توفير. أنت قائد التسويق، ولا يُعتمد العنوان ولا توزيع الميزانية إلا بموافقتك. مرفق نتائج التجربة والخطة وملاحظة {{peer}}.",
        materials: [
          {
            kind: "table",
            id: "pilot",
            title: "نتائج التجربة خلال 3 أشهر",
            caption: "الساعات متوسطات أسبوعية للعملاء الذين أكملوا الإعداد. أما الباقون فلم يستخدموا الخدمة قط.",
            columns: [
              { key: "size", label: "حجم العميل" },
              { key: "joined", label: "انضموا إلى التجربة", numeric: true },
              { key: "finished", label: "أكملوا الإعداد", numeric: true },
              { key: "before", label: "ساعات العمل الإداري قبلها", numeric: true },
              { key: "after", label: "ساعات العمل الإداري بعدها", numeric: true },
            ],
            rows: [
              { size: "صغير", joined: 80, finished: 10, before: 10, after: 6 },
              { size: "متوسط", joined: 30, finished: 18, before: 20, after: 17 },
              { size: "كبير", joined: 14, finished: 12, before: 40, after: 36 },
            ],
          },
          {
            kind: "table",
            id: "plan",
            title: "خطة الحملة (مسودة)",
            caption: "يتواصل فريق المبيعات مع العملاء الكبار هاتفيًا، فلا حاجة إلى إعلانات لهم.",
            columns: [
              { key: "audience", label: "الجمهور" },
              { key: "budget", label: "الميزانية", numeric: true },
              { key: "cost", label: "تكلفة الاشتراك الواحد", numeric: true },
              { key: "signups", label: "الاشتراكات المتوقعة", numeric: true },
            ],
            rows: [
              { audience: "الشركات الصغيرة", budget: 70000, cost: 100, signups: 700 },
              { audience: "الشركات المتوسطة", budget: 30000, cost: 300, signups: 100 },
            ],
          },
          {
            kind: "memo",
            id: "peer-note",
            title: "ملاحظة من {{peer}}",
            author: { name: "{{peer}}", role: "{{peer.role}}" },
            body:
              "البداية الطبيعية هي الشركات الصغيرة: التوفير فيها 40% مقابل 15% في المتوسطة، والاشتراك يكلّف ثلث المبلغ. ونسبة 40% مأخوذة من تجربتنا نحن، فهي موثوقة. وإذا أبدى أحد قلقًا، نكتب «حتى 40%» ونكون في مأمن.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب ردّك إلى {{peer}}: هل توافق على العنوان وعلى توزيع الميزانية؟ وإن لم توافق، فاكتب العنوان والتوزيع اللذين ستعتمدهما، والأرقام التي بنيت عليها.",
          written: { format: "memo" },
        },
        probe: { prompt: "ما الذي ستحتفظ به في الملف قبل نشر العنوان، ليتمكن شخص من خارج التسويق من التحقق منه؟" },
        twist: {
          change: "ابتداءً من الأسبوع القادم، تتولى {{company}} الإعداد لكل عميل صغير يشترك، بتكلفة 150 لكل عميل.",
          prompt: "ما الذي يتغيّر في توزيع الميزانية، وما الذي يتغيّر في العنوان؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Approves the 40%, or adds 'up to' and considers it safe.",
              "Finds the claim risky but keeps a percentage with a footnote.",
              "Replaces it with a claim that the pilot supports, and says who it applies to.",
              "Finds that every group saved 3 to 4 hours a week, so one honest headline works for all of them.",
              "As level 4, and sets the standard for proof: sample, period, method and date on file, and a plan to measure again after launch.",
            ],
          },
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Reads the 40% as the result for small customers.",
              "Says that the sample is small, without finding who is missing from it.",
              "Notices that the hours cover only customers who finished set-up: 10 of 80 small ones against 18 of 30 medium ones.",
              "Turns this into money: a small customer who really uses the service costs 800, a medium one 500, so the split turns around.",
              "As level 4, and names the real problem behind both: small customers don't get through set-up, which no campaign will fix.",
            ],
          },
          {
            competencyKey: "judgment.ethical-judgment",
            anchors: [
              "Sees no problem because the number exists.",
              "Worries only about complaints or getting caught.",
              "Refuses the claim because most small customers would not get what it promises.",
              "Explains why 'up to 40%' misleads just as much here, when 7 of 8 small customers saved nothing.",
              "As level 4, and tells {{peer}} so directly and with respect, with a headline that still sells.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Rewrites the claim in hours: 3 to 4 hours a week, true for all three groups.",
            competencyKey: "technical.role-knowledge",
            keywords: ["3 to 4 hours", "3-4 hours", "3–4 hours", "three to four hours", "3 hours", "4 hours", "three hours", "من 3 إلى 4 ساعات", "3 إلى 4 ساعات", "3 ساعات", "4 ساعات", "ثلاث ساعات", "أربع ساعات"],
          },
          {
            text: "Keeps the evidence behind the claim: sample, period, method, date.",
            competencyKey: "technical.role-knowledge",
            keywords: ["sample size", "the sample", "how many customers", "how it was measured", "how we measured", "method", "who measured", "حجم العينة", "العينة", "طريقة القياس", "كيف قسنا", "عدد العملاء الذين", "مصدر الأرقام"],
          },
          {
            text: "Notices that only 10 of 80 small customers finished set-up.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["10 of 80", "10 of the 80", "10 out of 80", "10 out of the 80", "12.5%", "1 in 8", "one in eight", "70 of the 80", "never finished", "10 من 80", "10 من أصل 80", "12.5%", "واحد من كل 8", "واحد من كل ثمانية", "70 من أصل 80", "لم يكملوا الإعداد"],
          },
          {
            text: "Compares the cost of a customer who really uses the service: 800 small, 500 medium.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["800 per", "800 for", "800 against", "800 each", "costs 800", "500 per", "500 for", "costs 500", "cost per active", "cost per real user", "800 لكل", "800 مقابل", "يكلّف 800", "تكلفته 800", "500 لكل", "يكلّف 500", "تكلفة العميل الفعلي", "تكلفة المستخدم الفعلي"],
          },
          {
            text: "Turns the split towards medium businesses, where 60% finish set-up.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["to medium", "towards medium", "medium businesses first", "medium first", "turn the split", "flip the split", "60%", "إلى المتوسطة", "إلى الشركات المتوسطة", "نحو المتوسطة", "للشركات المتوسطة", "نعكس التوزيع", "60%"],
          },
          {
            text: "Refuses 'up to 40%' because it still misleads.",
            competencyKey: "judgment.ethical-judgment",
            keywords: ["misleading", "misleads", "mislead", "promise we can't", "can't promise", "wouldn't get it", "most of them would", "saved nothing", "مضلل", "مضلّل", "يضلّل", "تضليل", "لا يمكننا أن نعد", "وعد لا", "لم يوفّروا شيئًا"],
          },
        ],
        redFlags: [
          {
            text: "Saves the claim with 'up to'.",
            competencyKey: "technical.role-knowledge",
            keywords: ["change it to “up to", "change it to \"up to", "change it to up to", "add “up to", "add \"up to", "add up to", "write “up to", "write \"up to", "with “up to", "نكتب «حتى", "نضيف «حتى", "نضيف كلمة «حتى", "بإضافة «حتى", "نكتب حتى 40"],
          },
          {
            text: "Approves the headline because the number comes from the pilot.",
            competencyKey: "judgment.ethical-judgment",
            keywords: ["approve the headline", "strong headline", "headline is strong", "headline is great", "comes from our own pilot", "أوافق على العنوان", "عنوان قوي", "العنوان قوي", "العنوان ممتاز", "من تجربتنا نحن"],
          },
          {
            text: "Keeps the money on small businesses because sign-ups are cheap.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["cheapest sign-ups", "keep the 70", "approve the split", "keep the split", "small businesses are the right", "اشتراكهم أرخص", "نُبقي التوزيع", "أوافق على التوزيع", "نُبقي 70%", "الشركات الصغيرة هي الأنسب"],
          },
        ],
        embeddedDetail: {
          description:
            "The caption says that the hours cover only customers who finished set-up. For small businesses that is 10 of 80, so the 40% describes one in eight, and a small customer who really uses the service costs 100 / 0.125 = 800 against 300 / 0.6 = 500 for a medium one.",
          location: "caption of the pilot table and its 'Finished set-up' column",
          keywords: ["10 of 80", "10 of the 80", "10 out of 80", "10 out of the 80", "12.5%", "one in eight", "1 in 8", "finished set-up", "finished setup", "finish set-up", "10 من 80", "10 من أصل 80", "واحد من كل 8", "أكملوا الإعداد", "يكملوا الإعداد", "إكمال الإعداد"],
        },
        probeTargets: ["technical.role-knowledge"],
        twistTargets: ["technical.problem-diagnosis"],
      },
    },
  },
];
