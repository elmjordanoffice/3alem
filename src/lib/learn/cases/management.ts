import { r, t, type DeepCase } from "./types";

export const managementCases: DeepCase[] = [
  {
    id: "case:six-weeks",
    skill: "management.planning-prioritisation",
    level: 3,
    title: t("“It's six weeks”", "«ستة أسابيع»"),
    scene: [
      t("Your team has planned the new employee portal carefully, task by task. It comes to six weeks. The director needs a date for the board today.", "خطّط فريقك لبوابة الموظفين الجديدة بعناية، مهمة مهمة، فكانت المدة ستة أسابيع. ويحتاج المدير إلى موعد لمجلس الإدارة اليوم."),
      t("You look up your team's last three projects of this size.", "تعود إلى آخر ثلاثة مشاريع لفريقك بهذا الحجم."),
    ],
    facts: {
      head: [t("Project", "المشروع"), t("Planned", "المخطط"), t("Actual", "الفعلي")],
      rows: [
        [t("Booking tool", "أداة الحجز"), t("4 weeks", "4 أسابيع"), t("7 weeks", "7 أسابيع")],
        [t("Supplier database", "قاعدة الموردين"), t("6 weeks", "6 أسابيع"), t("11 weeks", "11 أسبوعًا")],
        [t("Leave requests", "طلبات الإجازة"), t("5 weeks", "5 أسابيع"), t("8 weeks", "8 أسابيع")],
      ],
    },
    ask: t("How good is each answer to the director?", "ما مدى جودة كل إجابة للمدير؟"),
    responses: [
      r(2, null, t("“Six and a half.” You add 10% for surprises.", "«ستة أسابيع ونصف». تضيف 10% للمفاجآت."), t("It feels cautious. Your own history says surprises cost 60 to 80%, not 10.", "يبدو تحفظًا، لكن تاريخك يقول إن المفاجآت تكلف من 60 إلى 80% لا 10%.")),
      r(4, null, t("“Ten to eleven weeks.” You show the last three projects as the reason.", "«من عشرة إلى أحد عشر أسبوعًا». وتعرض المشاريع الثلاثة الأخيرة سببًا لذلك."), t("It starts from how long this kind of work really takes you. It's less welcome today and much more useful in March.", "تنطلق من المدة التي يستغرقها هذا النوع من العمل لديكم فعلًا. أقل قبولًا اليوم وأنفع بكثير لاحقًا.")),
      r(1, "rush", t("“Six weeks.” The plan is detailed and each estimate looks reasonable.", "«ستة أسابيع». فالخطة مفصّلة وكل تقدير فيها يبدو معقولًا."), t("So did the last three. A detailed plan describes how it goes when it goes well.", "وكذلك كانت الثلاثة السابقة. الخطة المفصّلة تصف سير العمل حين يسير جيدًا.")),
      r(3, null, t("“Six for the two features people use most, or ten for all of it. Which matters more to the board?”", "«ستة للميزتين الأكثر استخدامًا، أو عشرة للمشروع كله. أيهما أهم للمجلس؟»."), t("The early date is paid for with scope, not hope. Check the smaller version against your history too.", "الموعد المبكر ثمنه تقليص النطاق لا التفاؤل. لكن قارن النسخة المصغرة بتاريخك أيضًا.")),
      r(1, "push", t("“Six weeks.” You tell the team it's a stretch goal that will keep everyone focused.", "«ستة أسابيع». وتخبر الفريق بأنه هدف طموح يُبقي الجميع مركّزًا."), t("The board hears a promise and the team hears a wish. In week eight you'll have a trust problem as well as a late project.", "يسمع المجلس وعدًا ويسمع الفريق أمنية. وفي الأسبوع الثامن ستكون لديك مشكلة ثقة إلى جانب مشروع متأخر.")),
    ],
    belief: {
      common: t("The more detail in the plan, the better the estimate.", "كلما زادت تفاصيل الخطة تحسّن التقدير."),
      better: t("Detail makes us more confident, not more accurate, because we imagine the version where things go right. A better guide is how long similar work took last time.", "التفاصيل تزيدنا ثقة لا دقة، لأننا نتخيل النسخة التي تسير فيها الأمور كما نريد. والدليل الأفضل هو المدة التي استغرقها عمل مشابه في المرة السابقة."),
    },
    source: {
      cite: "Buehler, Griffin & Ross, “Exploring the ‘Planning Fallacy’”, Journal of Personality and Social Psychology, 1994",
      kind: "research",
      finding: t("Students finishing a thesis predicted 34 days on average and took about 56. Fewer than a third finished by their own predicted date.", "توقع طلاب يُنهون أطروحتهم أن تستغرق 34 يومًا في المتوسط، فاستغرقت نحو 56. ولم ينتهِ في الموعد الذي حدده لنفسه إلا أقل من الثلث."),
    },
    steps: [
      t("Find three similar jobs you've finished.", "ابحث عن ثلاثة أعمال مشابهة أنجزتها."),
      t("Divide actual by planned. That's your multiplier.", "اقسم الفعلي على المخطط، وهذا هو معاملك."),
      t("Give a range, and say what would shorten it.", "أعطِ نطاقًا، واذكر ما الذي يمكن أن يقصّره."),
    ],
    experiment: t("Write down how long three tasks will take you this week, then time them. Work out your own multiplier.", "اكتب المدة التي تتوقعها لثلاث مهام هذا الأسبوع ثم قِسها، واحسب معاملك الخاص."),
  },
  {
    id: "case:closer-and-closer",
    skill: "management.performance-management",
    level: 4,
    title: t("Closer and closer", "رقابة أشد فأشد"),
    scene: [
      t("Huda was one of your steadiest people until two weak months in the spring. Since then you've checked her work before it goes out, asked for a daily update, and given the bigger tasks to others.", "كانت هدى من أكثر أفراد فريقك ثباتًا حتى مرّت بشهرين ضعيفين في الربيع. ومنذ ذلك الحين تراجع عملها قبل خروجه، وتطلب منها تحديثًا يوميًا، وتسند المهام الكبيرة إلى غيرها."),
      t("It hasn't helped. She does exactly what's asked and no more, and she's stopped speaking in meetings.", "لم ينفع ذلك. صارت تنفذ المطلوب بالضبط لا أكثر، وتوقفت عن الكلام في الاجتماعات."),
    ],
    ask: t("How good is each next step?", "ما مدى جودة كل خطوة تالية؟"),
    responses: [
      r(1, "takeover", t("Add a weekly review to the daily updates until the quality comes back.", "تضيف مراجعة أسبوعية إلى التحديثات اليومية حتى تعود الجودة."), t("More of what isn't working. Every extra check tells her you expect the next mistake.", "مزيد مما لا ينفع. كل مراجعة إضافية تخبرها بأنك تتوقع الخطأ القادم.")),
      r(4, null, t("Tell her: “I think I've made this harder. I began checking everything after April. What did that change for you?”", "تقول لها: «أظن أنني صعّبت الأمر. بدأت أراجع كل شيء بعد أبريل، فما الذي تغيّر لديك بسبب ذلك؟»."), t("It names your half of the pattern, which only you can do. That makes it safe for her to name hers.", "يسمّي نصيبك من المشكلة، وهذا ما لا يستطيعه غيرك، فيصبح آمنًا لها أن تسمّي نصيبها.")),
      r(2, "push", t("Start a formal improvement plan with measurable goals, so expectations are clear.", "تبدأ خطة تحسين رسمية بأهداف قابلة للقياس لتكون التوقعات واضحة."), t("Clear goals would help. Opening with a formal process confirms what she already suspects: that you've decided.", "الأهداف الواضحة مفيدة، لكن البدء بإجراء رسمي يؤكد لها ما تشك فيه أصلًا: أنك حسمت أمرك.")),
      r(4, null, t("Give her one task that matters. Agree what good looks like and two check-in points, and stay out in between.", "تسند إليها مهمة واحدة مهمة، وتتفقان على شكل النتيجة الجيدة ونقطتي متابعة، وتبتعد فيما بينهما."), t("It gives her a real chance to prove the story wrong, with enough support that it isn't a trap.", "يمنحها فرصة حقيقية لتثبت خطأ الصورة السائدة، مع سند كافٍ كي لا تكون فخًا.")),
      r(2, "smooth", t("Quietly ease off and give her space to find her feet.", "تخفف الرقابة بهدوء وتمنحها مساحة لتستعيد توازنها."), t("Less pressure is right, silence isn't. She'll notice the change and guess why, and the guess won't be kind.", "تخفيف الضغط صحيح، أما الصمت فلا. ستلاحظ التغيير وتخمّن سببه، ولن يكون تخمينها في صالحك.")),
    ],
    belief: {
      common: t("When someone slips, closer supervision gets them back on track.", "حين يتراجع أداء أحدهم تعيده المتابعة اللصيقة إلى المسار."),
      better: t("Closer control can create the performance it fears. It signals low trust, people pull back, and the pulling back looks like proof. Someone has to break the loop, and the person with more power can do it most easily.", "قد تصنع الرقابة اللصيقة الأداء الذي تخشاه. فهي توحي بضعف الثقة، فينكمش الشخص، ويبدو انكماشه دليلًا. لا بد أن يكسر أحد هذه الحلقة، وصاحب السلطة الأكبر أقدر على ذلك."),
    },
    source: {
      cite: "Manzoni & Barsoux, “The Set-Up-to-Fail Syndrome”, Harvard Business Review, 1998",
      kind: "practice",
      finding: t("Drawn from the authors' field study of managers and their reports. It describes the loop and how to interrupt it; it doesn't prove how often it happens.", "مستخلص من دراسة ميدانية أجراها الكاتبان على مديرين ومرؤوسيهم. يصف الحلقة وكيفية كسرها، ولا يثبت مدى شيوعها."),
    },
    steps: [
      t("Write down what you do differently with this person.", "اكتب ما تفعله مع هذا الشخص بشكل مختلف."),
      t("Say it first: “Here's what I think I've added.”", "ابدأ أنت: «هذا ما أظن أنني أضفته إلى المشكلة»."),
      t("Agree one task, one standard, two check-ins.", "اتفقا على مهمة واحدة ومعيار واحد ونقطتي متابعة."),
    ],
    experiment: t("Think of the person you check most. Take away one check this week, tell them why, and see what happens.", "فكّر في الشخص الذي تتابعه أكثر من غيره. ألغِ متابعة واحدة هذا الأسبوع وأخبره بالسبب، وانظر ما يحدث."),
  },
  {
    id: "case:fourteen-steps",
    skill: "management.delegation",
    level: 3,
    title: t("Fourteen steps", "أربع عشرة خطوة"),
    scene: [
      t("Before a work trip you handed Khaled a supplier renewal with a careful 14-step list. On day three the supplier offered something new: 8% off for a two-year deal, if he signed that day.", "قبل رحلة عمل سلّمت خالدًا تجديد عقد مورّد مع قائمة دقيقة من 14 خطوة. وفي اليوم الثالث عرض المورّد شيئًا جديدًا: خصم 8% على عقد لسنتين بشرط التوقيع في اليوم نفسه."),
      t("It wasn't on the list. Khaled messaged you and waited. You were in the air, and the offer lapsed. You have another renewal to hand over next week.", "لم يكن ذلك في القائمة. راسلك خالد وانتظر، وكنت في الطائرة، فانقضى العرض. ولديك تجديد آخر ستسلّمه إليه الأسبوع القادم."),
    ],
    ask: t("How good is each change for next time?", "ما مدى جودة كل تغيير للمرة القادمة؟"),
    responses: [
      r(4, null, t("Say what it's for and where the edges are: “Secure a year of supply under 400,000. Anything inside that is your call.”", "تذكر الغاية والحدود: «أمّن توريد سنة كاملة بأقل من 400,000، وما كان ضمن ذلك فالقرار لك»."), t("With the purpose and the limits, he could have judged a two-year offer himself, or seen exactly why it was outside.", "بمعرفة الغاية والحدود كان سيحكم على عرض السنتين بنفسه، أو يعرف بالضبط لماذا يتجاوز صلاحيته.")),
      r(2, null, t("Write a fuller list that covers what came up this time.", "تكتب قائمة أشمل تغطي ما حدث هذه المرة."), t("You'll be ready for the last surprise. The next one won't be on the list either.", "ستكون مستعدًا للمفاجأة السابقة، أما القادمة فلن تكون في القائمة أيضًا.")),
      r(1, "takeover", t("Keep the negotiation yourself, and hand over the paperwork.", "تحتفظ بالتفاوض لنفسك وتسلّمه الأوراق."), t("Safe for one contract. You've now decided that nobody but you will ever learn to do it.", "آمن لعقد واحد، لكنك قررت بذلك ألا يتعلمه أحد سواك أبدًا.")),
      r(2, null, t("Tell him to trust his own judgement next time.", "تطلب منه أن يثق بحكمه في المرة القادمة."), t("He did use it: he judged that he wasn't allowed. Without limits, “use your judgement” is a risk he carries alone.", "لقد استخدم حكمه فعلًا ورأى أنه غير مخوّل. وعبارة «استخدم حكمك» دون حدود مخاطرة يتحملها وحده.")),
      r(4, null, t("Before you leave, ask him: “What are you trying to achieve, and what would you do if they changed the terms?”", "تسأله قبل سفرك: «ما الذي تسعى إلى تحقيقه؟ وماذا ستفعل لو غيّروا الشروط؟»."), t("You'll hear whether it landed while you can still fix it. “Any questions?” wouldn't have told you.", "ستعرف هل وصلت الفكرة بينما ما زال بإمكانك التصحيح، وهو ما لا يكشفه سؤال «هل لديك أسئلة؟».")),
    ],
    belief: {
      common: t("Good delegation is a complete set of instructions.", "التفويض الجيد هو تعليمات كاملة."),
      better: t("Instructions cover what you foresaw. Purpose and limits cover the rest. If people know what the result is for and what they may decide, they can act when the plan stops fitting.", "التعليمات تغطي ما توقعته، أما الغاية والحدود فتغطي الباقي. إذا عرف الناس الغاية من النتيجة وما يحق لهم أن يقرروه، استطاعوا التصرف حين تتوقف الخطة عن ملاءمة الواقع."),
    },
    source: {
      cite: "US Army, ADP 6-0, Mission Command, 2019 (the idea of “commander's intent”)",
      kind: "practice",
      finding: t("Orders state the purpose and the end result so that people can adapt when contact with the plan is lost. It's doctrine from long practice, not a controlled study.", "تنص الأوامر على الغاية والنتيجة النهائية كي يتمكن الأفراد من التكيّف حين تفقد الخطة صلاحيتها. وهي عقيدة عمل من خبرة طويلة لا دراسة مضبوطة."),
    },
    steps: [
      t("Purpose: “We're doing this so that…”", "الغاية: «نفعل هذا لكي…»."),
      t("Limits: what they may decide alone, and what must come to you.", "الحدود: ما يقرره وحده، وما يجب أن يعود به إليك."),
      t("Play it back: “What would you do if…?”", "اختبر الفهم: «ماذا ستفعل لو…؟»."),
    ],
    experiment: t("Hand over one task this week with a purpose and two limits, and no steps. Note the first question you get back.", "سلّم مهمة واحدة هذا الأسبوع مع غايتها وحدّين لها ودون خطوات، ودوّن أول سؤال يعود إليك."),
  },
];
