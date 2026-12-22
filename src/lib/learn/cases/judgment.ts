import { r, t, type DeepCase } from "./types";

export const judgmentCases: DeepCase[] = [
  {
    id: "case:open-or-not",
    skill: "judgment.trade-off-reasoning",
    level: 3,
    title: t("Jeddah: yes or no?", "جدة: نعم أم لا؟"),
    scene: [
      t("The leadership team meets tomorrow to decide one thing: “Do we open an office in Jeddah?” There are 14 slides of reasons for it and one slide of risks. It would cost about 1.2 million in the first year.", "يجتمع فريق القيادة غدًا لحسم أمر واحد: «هل نفتح مكتبًا في جدة؟». لديهم 14 شريحة من الأسباب المؤيدة وشريحة واحدة للمخاطر، والكلفة نحو 1.2 مليون في السنة الأولى."),
      t("You've been asked for a recommendation by the end of the day.", "وقد طُلبت منك توصية قبل نهاية اليوم."),
    ],
    ask: t("How good is each way of preparing it?", "ما مدى جودة كل طريقة لإعدادها؟"),
    responses: [
      r(2, null, t("Recommend yes, with the three biggest risks and a plan for each.", "توصي بالموافقة مع أكبر ثلاثة مخاطر وخطة لكل منها."), t("Careful work on the only option in the room. You still can't say whether it's the best use of 1.2 million.", "عمل متقن على الخيار الوحيد المطروح. لكنك لا تستطيع أن تقول هل هو أفضل استخدام لـ1.2 مليون.")),
      r(4, null, t("Put two other ways of winning Jeddah customers beside it, at the same budget: a local partner, or a travelling team.", "تضع إلى جانبه طريقتين أخريين لكسب عملاء جدة بالميزانية نفسها: شريك محلي، أو فريق متنقل."), t("Now it's a real choice. Even if the office wins, everyone will know why it won.", "أصبح الآن خيارًا حقيقيًا. وحتى إن فاز المكتب فسيعرف الجميع سبب فوزه.")),
      r(2, null, t("Score the office against ten weighted criteria, so it isn't decided on opinion.", "تقيّم المكتب وفق عشرة معايير موزونة حتى لا يُحسم الأمر بالآراء."), t("A score of 7.4 with nothing to compare it to looks objective and settles very little.", "درجة 7.4 دون ما تُقارن به تبدو موضوعية لكنها لا تحسم الكثير.")),
      r(4, null, t("Ask the team tonight: “If an office were impossible, how would we win Jeddah?”", "تسأل الفريق الليلة: «لو كان فتح مكتب مستحيلًا، فكيف نكسب جدة؟»."), t("Taking the favourite away for a moment is the fastest way to find out what else there is.", "استبعاد الخيار المفضل للحظة هو أسرع طريق لاكتشاف ما سواه.")),
      r(2, "stall", t("Ask for three more weeks to study the Jeddah market properly.", "تطلب ثلاثة أسابيع إضافية لدراسة سوق جدة كما يجب."), t("More detail about the same yes or no. What's missing is an alternative, and that takes a conversation.", "مزيد من التفاصيل عن السؤال نفسه: نعم أم لا. والناقص هو بديل، وهذا لا يحتاج إلا إلى نقاش.")),
    ],
    belief: {
      common: t("A good decision means examining the option thoroughly before saying yes or no.", "القرار الجيد هو فحص الخيار بدقة قبل قول نعم أو لا."),
      better: t("“Should we do this or not?” is a warning sign. With one option you end up arguing for or against it. Adding even one serious alternative changes the question to “which is best?”, and that's a better question.", "سؤال «هل نفعل هذا أم لا؟» علامة تحذير. فمع خيار واحد ينتهي بك الأمر إلى الدفاع عنه أو مهاجمته. وإضافة بديل جاد واحد تحوّل السؤال إلى «أيها أفضل؟»، وهو سؤال أفضل."),
    },
    source: {
      cite: "Paul Nutt's studies of organisational decisions, as reported in Heath & Heath, Decisive, 2013",
      kind: "research",
      finding: t("Of 168 decisions studied, most considered only one option. “Whether or not” decisions were reported to fail about 52% of the time, against 32% for those with two or more. We've relied on the book's account of the figures.", "من بين 168 قرارًا دُرست، لم ينظر معظمها إلا في خيار واحد. وذُكر أن قرارات «نفعل أو لا نفعل» فشلت في نحو 52% من الحالات، مقابل 32% لما تضمّن خيارين أو أكثر. وقد اعتمدنا على ما أورده الكتاب من أرقام."),
    },
    steps: [
      t("Spot the “whether or not”.", "انتبه إلى صيغة «نفعل أو لا نفعل»."),
      t("Ask what you'd do if that option vanished.", "اسأل ماذا ستفعل لو اختفى هذا الخيار."),
      t("Compare at least two, on the same budget and the same goal.", "قارن بين خيارين على الأقل بالميزانية نفسها وللهدف نفسه."),
    ],
    experiment: t("Look at a decision on your desk this week. If it's a yes or no, add one real alternative before you decide.", "انظر إلى قرار أمامك هذا الأسبوع. إن كان نعم أو لا، فأضف إليه بديلًا حقيقيًا واحدًا قبل أن تحسمه."),
  },
  {
    id: "case:any-concerns",
    skill: "judgment.risk-calibration",
    level: 4,
    title: t("“Any concerns?”", "«هل من ملاحظات؟»"),
    scene: [
      t("The new payroll system goes live on 1 February for 900 people. Eight of you are in the last meeting before the go-ahead. The director says: “I'm confident. Any concerns?”", "يبدأ نظام الرواتب الجديد في 1 فبراير لـ900 موظف. أنتم ثمانية في آخر اجتماع قبل الموافقة. يقول المدير: «أنا واثق. هل من ملاحظات؟»."),
      t("Nobody speaks. Two people look down at the table. You're running the meeting.", "لا أحد يتكلم. اثنان ينظران إلى الطاولة. وأنت من يدير الاجتماع."),
    ],
    ask: t("How good is each next move?", "ما مدى جودة كل خطوة تالية؟"),
    responses: [
      r(3, null, t("Speak to the two quiet people separately after the meeting.", "تتحدث مع الشخصين الصامتين كلًّا على حدة بعد الاجتماع."), t("You'll probably hear what they know. But the group decides without it, and nobody asked the other five.", "ستعرف غالبًا ما لديهما، لكن المجموعة ستقرر دون ذلك، ولم يسأل أحد الخمسة الآخرين.")),
      r(1, "rush", t("Note that there were no objections, and move to the launch plan.", "تدوّن أنه لا توجد اعتراضات وتنتقل إلى خطة الإطلاق."), t("Silence after “I'm confident” tells you it's hard to speak. It doesn't tell you there's nothing to say.", "الصمت بعد عبارة «أنا واثق» يعني أن الكلام صعب، ولا يعني أنه لا يوجد ما يُقال.")),
      r(2, null, t("Choose one person as devil's advocate and ask them to argue against the date.", "تختار شخصًا يؤدي دور المعارض وتطلب منه أن يحاجج ضد الموعد."), t("Everyone knows it's a role, so it's easy to discount. And you get one person's list instead of eight.", "يعرف الجميع أنه مجرد دور فيسهل تجاهله، وتحصل على قائمة شخص واحد بدل ثمانية.")),
      r(4, null, t("Say: “It's March and payroll has failed. Two minutes, everyone writes down why.” Then read them all out.", "تقول: «نحن في مارس وقد فشل نظام الرواتب. أمامكم دقيقتان، وليكتب كل منكم السبب». ثم تقرؤها كلها."), t("Failure is now the starting point, so naming a cause is helpful instead of disloyal. And everyone answers.", "صار الفشل نقطة البداية، فذكر السبب مساعدة لا قلة ولاء، والجميع يجيب.")),
      r(2, "push", t("Go round the table and ask each person to confirm they're comfortable with 1 February.", "تمر على الحاضرين واحدًا واحدًا ليؤكد كل منهم ارتياحه لموعد 1 فبراير."), t("Everyone speaks, which is good. But saying no aloud, alone, to a confident director is costly. Expect eight yeses.", "الجميع يتكلم، وهذا جيد. لكن قول لا بصوت مسموع ومنفرد أمام مدير واثق مكلف، فتوقع ثماني موافقات.")),
    ],
    belief: {
      common: t("If you ask for concerns and hear none, the plan is sound.", "إن سألت عن الملاحظات ولم تسمع شيئًا فالخطة سليمة."),
      better: t("“Any concerns?” asks people to doubt the plan in public. “It failed. Why?” asks them to explain a fact. The second question gets answers the first one never will.", "سؤال «هل من ملاحظات؟» يطلب من الناس التشكيك في الخطة علنًا. أما «لقد فشلت، فلماذا؟» فيطلب منهم تفسير واقعة. والسؤال الثاني يأتي بإجابات لن يأتي بها الأول."),
    },
    source: {
      cite: "Klein, “Performing a Project Premortem”, Harvard Business Review, 2007",
      kind: "practice",
      finding: t("The method asks a team to imagine the project has already failed. Klein cites a 1989 study in which imagining that an event had already happened helped people name 30% more reasons for the outcome.", "تطلب هذه الطريقة من الفريق أن يتخيل أن المشروع قد فشل بالفعل. ويستشهد كلاين بدراسة من عام 1989 ساعد فيها تخيّل وقوع الحدث المشاركين على ذكر أسباب أكثر بنسبة 30%."),
    },
    steps: [
      t("Set the scene: “It's three months later, and this failed.”", "هيّئ المشهد: «مرّت ثلاثة أشهر، وقد فشل هذا»."),
      t("Two silent minutes. Everyone writes, the most senior person too.", "دقيقتان من الصمت يكتب فيهما الجميع، بمن فيهم الأقدم منصبًا."),
      t("Read every reason aloud, then fix the two that are likely and serious.", "اقرأ كل الأسباب بصوت مسموع، ثم عالج السببين الأكثر احتمالًا وخطورة."),
    ],
    experiment: t("Before your next go-ahead, take five minutes for “it failed, why?”. Count how many reasons you hadn't heard before.", "قبل موافقتك القادمة على خطة، خصص خمس دقائق لسؤال «فشلت، فلماذا؟»، وعُدّ الأسباب التي لم تسمعها من قبل."),
  },
  {
    id: "case:the-fee",
    skill: "judgment.second-order-thinking",
    level: 4,
    title: t("A small fee", "رسم بسيط"),
    scene: [
      t("Almost a quarter of the people who book a place on staff courses don't turn up, while others sit on the waiting list. Finance suggests something simple: charge the person's department 100 for each empty seat.", "نحو ربع من يحجزون مقاعد في الدورات الداخلية لا يحضرون، بينما ينتظر غيرهم في قائمة الانتظار. تقترح الإدارة المالية حلًا بسيطًا: تحميل إدارة الموظف 100 عن كل مقعد شاغر."),
      t("You run the training programme. Everyone in the meeting is nodding.", "أنت مدير برنامج التدريب، والجميع في الاجتماع يومئون بالموافقة."),
    ],
    ask: t("How good is each response?", "ما مدى جودة كل رد؟"),
    responses: [
      r(2, null, t("Bring in the fee, and spend the money on extra courses.", "تعتمد الرسم وتنفق حصيلته على دورات إضافية."), t("It sounds fair, but it can turn “I'm letting someone down” into a price. A busy person may decide it's worth paying.", "يبدو عادلًا، لكنه قد يحوّل شعور «أنا أخذل غيري» إلى ثمن. وقد يرى المشغول أن الدفع أهون.")),
      r(4, null, t("Ask ten people who missed a course last month what happened that day.", "تسأل عشرة أشخاص فاتتهم دورة الشهر الماضي عمّا حدث في ذلك اليوم."), t("If most of them had a manager who called them back to work, a fee aimed at them won't touch the cause.", "إن كان مدير معظمهم هو من استدعاهم إلى العمل، فلن يمس الرسم أصل المشكلة.")),
      r(2, null, t("Try the fee in two departments for a month, measure attendance, and drop it if it doesn't work.", "تجرّب الرسم في إدارتين لمدة شهر وتقيس نسبة الحضور، ثم تلغيه إن لم ينجح."), t("Testing first is a good instinct. But this may not switch off again: once something has a price, removing it doesn't restore the duty.", "الاختبار أولًا حدس سليم، لكن الأثر قد لا يزول: فمتى صار للشيء ثمن لا يعيد إلغاؤه الشعور بالواجب.")),
      r(4, null, t("Tell people who is waiting for their seat, and let them give it up in one click.", "تُعلم المسجّلين بمن ينتظر مقاعدهم، وتتيح لهم التنازل عنها بنقرة واحدة."), t("It keeps the cost human and makes the right thing the easy thing.", "يُبقي الكلفة إنسانية، ويجعل التصرف الصحيح هو الأسهل.")),
      r(1, "push", t("Make it 500. A fee only works if it hurts.", "تجعله 500، فالرسم لا ينفع إلا إذا كان موجعًا."), t("It might fill seats. It will also teach managers to book fewer courses, and people to sign in and leave.", "قد يملأ المقاعد، لكنه سيعلّم المديرين حجز دورات أقل، ويعلّم الناس تسجيل الحضور ثم المغادرة.")),
    ],
    belief: {
      common: t("Put a price on bad behaviour and you'll get less of it.", "ضع ثمنًا للسلوك السيئ فيقلّ."),
      better: t("A small penalty can replace a sense of duty with a transaction. Before adding one, ask what is holding the behaviour in place now, and whether you're about to swap it for something weaker.", "قد تستبدل العقوبة الصغيرة بالشعور بالواجب مجرد صفقة. قبل أن تضيفها اسأل ما الذي يضبط السلوك الآن، وهل توشك أن تستبدل به ما هو أضعف."),
    },
    source: {
      cite: "Gneezy & Rustichini, “A Fine Is a Price”, Journal of Legal Studies, 2000",
      kind: "research",
      finding: t("When day-care centres began to fine parents for late pick-up, more parents came late. When the fine was dropped, they kept coming late. The fine was small; large penalties may work differently.", "حين بدأت دور حضانة بتغريم الآباء على التأخر في استلام أطفالهم، زاد عدد المتأخرين. وحين أُلغيت الغرامة استمروا في التأخر. كانت الغرامة صغيرة، وقد يختلف أثر العقوبات الكبيرة."),
    },
    steps: [
      t("Ask: “And then what?” Then ask it again.", "اسأل: «ثم ماذا؟»، ثم اسألها مرة أخرى."),
      t("Name what people will do to get round it.", "سمِّ ما سيفعله الناس للالتفاف عليه."),
      t("Check whether you can undo it. If you can't, start smaller.", "تحقق هل يمكنك التراجع عنه، فإن لم يمكن فابدأ بما هو أصغر."),
    ],
    experiment: t("Pick one rule or target in your team. Ask two people how someone could meet it while missing the point.", "اختر قاعدة أو هدفًا في فريقك، واسأل شخصين كيف يمكن تحقيقه مع تفويت المقصود منه."),
  },
];
