import { r, t, type DeepCase } from "./types";

export const communicationCases: DeepCase[] = [
  {
    id: "case:nods-and-agrees",
    skill: "communication.difficult-conversations",
    level: 3,
    title: t("“You're right, sorry”", "«معك حق، أعتذر»"),
    scene: [
      t("Tariq's monthly report has had wrong totals three times this year. Each time you mention it, he says the same thing: “You're right, sorry. I'll be more careful.” He means it.", "جاء تقرير طارق الشهري بمجاميع خاطئة ثلاث مرات هذا العام. وكلما نبّهته قال العبارة نفسها: «معك حق، أعتذر. سأنتبه أكثر». وهو صادق في ذلك."),
      t("The fourth report has just arrived. The total is off by 12,000.", "وصلك التقرير الرابع للتو، والمجموع فيه خاطئ بفارق 12,000."),
    ],
    ask: t("How good is each way of handling it?", "ما مدى جودة كل طريقة للتعامل مع ذلك؟"),
    responses: [
      r(4, null, t("Open the file together: “Walk me through how you got to this total.”", "تفتحان الملف معًا: «اشرح لي كيف وصلت إلى هذا المجموع»."), t("It puts both of you on the task. You'll see the step that breaks, which three apologies never showed you.", "يضع تركيزكما على العمل نفسه، وسترى الخطوة التي يقع فيها الخطأ، وهو ما لم تكشفه ثلاثة اعتذارات.")),
      r(1, "push", t("Tell him kindly but clearly that this is becoming a question of how reliable he is.", "تخبره بلطف ووضوح أن الأمر بدأ يمس الثقة في كونه شخصًا يُعتمد عليه."), t("Now he's defending who he is, not looking at a formula. Feedback aimed at the person is the kind most likely to backfire.", "صار الآن يدافع عن نفسه بدل أن ينظر إلى المعادلة. والملاحظات الموجّهة إلى الشخص هي الأكثر عرضة لأن تأتي بنتيجة عكسية.")),
      r(2, "smooth", t("Start with two things he does well, raise the totals, and end on something positive.", "تبدأ بأمرين يحسنهما، ثم تذكر المجاميع، وتختم بشيء إيجابي."), t("Comfortable for you. He'll wait for the “but”, and the actual error gets thirty seconds in the middle.", "مريح لك أنت. أما هو فسينتظر كلمة «لكن»، ولن ينال الخطأ نفسه إلا نصف دقيقة في المنتصف.")),
      r(4, null, t("Agree one check he'll add before sending, such as this month's total against last month's, and look at it with him next time.", "تتفقان على فحص واحد يضيفه قبل الإرسال، كمقارنة مجموع الشهر بالشهر السابق، وتراجعانه معًا في المرة القادمة."), t("“More careful” can't be practised. One check can, and next month you'll both know whether it worked.", "لا يمكن التدرّب على «الانتباه أكثر»، أما الفحص المحدد فيمكن، وستعرفان الشهر القادم هل نجح.")),
      r(1, "takeover", t("Correct the total yourself this month, since it only takes a minute, and talk to him about it once the pressure he's under has eased.", "تصحّح المجموع بنفسك هذا الشهر، فالأمر لا يستغرق إلا دقيقة، وتؤجل الحديث معه إلى أن يخف الضغط الواقع عليه في هذه الفترة."), t("Kind, and it hides the problem from the only person who can fix it. Report five will be wrong too.", "تصرّف لطيف، لكنه يخفي المشكلة عن الشخص الوحيد القادر على حلها. وسيكون التقرير الخامس خاطئًا أيضًا.")),
    ],
    belief: {
      common: t("Feedback helps. The question is only how gently you say it.", "الملاحظات مفيدة دائمًا، والسؤال الوحيد هو مدى اللطف في قولها."),
      better: t("Feedback often helps, and it often does harm. What decides it is where it points. Aimed at the task and the next step, it tends to work. Aimed at the person, it pulls attention away from the work.", "كثيرًا ما تنفع الملاحظات، وكثيرًا ما تضر. والفيصل هو الجهة التي تشير إليها. إن أشارت إلى المهمة والخطوة التالية نفعت غالبًا، وإن أشارت إلى الشخص صرفت انتباهه عن العمل."),
    },
    source: {
      cite: "Kluger & DeNisi, “The Effects of Feedback Interventions on Performance”, Psychological Bulletin, 1996",
      kind: "research",
      finding: t("A review of 607 effects: feedback improved performance on average, but in more than a third of cases it made performance worse. It worked less well as attention moved from the task to the self.", "مراجعة شملت 607 نتائج: حسّنت الملاحظات الأداء في المتوسط، لكنها أضعفته في أكثر من ثلث الحالات. وكلما انتقل الانتباه من المهمة إلى الذات قلّ أثرها."),
    },
    steps: [
      t("Point at the work: “This total is 12,000 off.”", "أشر إلى العمل: «هذا المجموع خاطئ بفارق 12,000»."),
      t("Find the step: “Show me how you got here.”", "ابحث عن الخطوة: «أرني كيف وصلت إلى هنا»."),
      t("Leave with one check they'll run next time.", "اخرجا بفحص واحد سيجريه في المرة القادمة."),
    ],
    experiment: t("Before your next piece of feedback, delete every sentence about the person. See if what's left is enough to act on.", "قبل ملاحظتك القادمة، احذف كل جملة تتحدث عن الشخص، وانظر هل يكفي ما بقي ليتصرف بناءً عليه."),
  },
  {
    id: "case:clear-to-whom",
    skill: "communication.clarity-structure",
    level: 3,
    title: t("Clear to whom?", "واضح لمن؟"),
    scene: [
      t("You've spent five months moving the company to a new customer system. It goes live on Sunday, and 40 branch managers need to know what to do. Your draft reads:", "أمضيت خمسة أشهر في نقل الشركة إلى نظام عملاء جديد. سيبدأ العمل به يوم الأحد، وعلى 40 مدير فرع أن يعرفوا المطلوب منهم. تقول مسودتك:"),
      t("“Cutover starts at 22:00 on Saturday. The legacy system will be read-only until reconciliation completes.”", "«يبدأ التحويل عند 22:00 يوم السبت، وسيكون النظام القديم للقراءة فقط حتى اكتمال المطابقة»."),
      t("Your colleague on the project reads it and says: “Perfectly clear.”", "قرأها زميلك في المشروع وقال: «واضحة تمامًا»."),
    ],
    ask: t("How good is each next step?", "ما مدى جودة كل خطوة تالية؟"),
    responses: [
      r(2, null, t("Keep the message as it is, and add a short glossary underneath explaining each of the technical terms.", "تُبقي الرسالة كما هي، وتضيف في أسفلها قائمة قصيرة تشرح كل مصطلح من المصطلحات التقنية."), t("Now they can decode it. They still have to work out for themselves what it means for Sunday morning.", "يمكنهم الآن فكّ العبارات، لكن سيبقى عليهم أن يستنتجوا ما تعنيه لصباح الأحد.")),
      r(4, null, t("Ask one branch manager to read it and tell you what they would do on Sunday at 9:00.", "تطلب من مدير فرع واحد أن يقرأها ويخبرك بما سيفعله يوم الأحد عند 9:00."), t("The only test that counts: someone without the project in their head. You'll find the gap in two minutes.", "هذا هو الاختبار الوحيد المهم: قارئ لا يحمل المشروع في ذهنه. وستكتشف الثغرة في دقيقتين.")),
      r(1, "rush", t("Send it. A second pair of eyes has read it, and Sunday is close.", "ترسلها، فقد راجعها شخص آخر والأحد قريب."), t("Your colleague hears the same tune you do. That's not a second pair of eyes; it's yours again.", "زميلك يسمع اللحن نفسه الذي تسمعه. ليست هذه عينًا ثانية، بل عينك أنت مرة أخرى.")),
      r(4, null, t("Rewrite it around their Sunday: what you'll see, what you can't do until Monday, and who to call.", "تعيد كتابتها حول يومهم: ما سترونه، وما لا يمكنكم فعله حتى الاثنين، وبمن تتصلون."), t("It starts from what they need to do instead of what you know. “Read-only” becomes “you can look but not save”.", "تنطلق مما يحتاجون إلى فعله لا مما تعرفه أنت. وتصبح «للقراءة فقط»: «يمكنكم الاطلاع دون الحفظ».")),
      r(2, "smooth", t("Send it, and add that you're happy to take a call from anyone who has questions.", "ترسلها وتضيف أنك تسعد بالرد على أي استفسار هاتفيًا."), t("People who've misunderstood rarely know it, so they don't call. You'll hear from them on Sunday instead.", "من أساء الفهم لا يدرك ذلك غالبًا، فلن يتصل. وستسمع منه يوم الأحد بدلًا من ذلك.")),
    ],
    belief: {
      common: t("If it's clear to me and to a colleague, it's clear.", "إن كانت واضحة لي ولزميلي فهي واضحة."),
      better: t("Once you know something, you can't hear what it sounds like to someone who doesn't. Checking harder doesn't help. Only a reader without your knowledge can show you the gap.", "متى عرفت شيئًا لم تعد قادرًا على سماعه بأذن من لا يعرفه. والتدقيق أكثر لا ينفع، فلا يكشف الثغرة إلا قارئ لا يملك معرفتك."),
    },
    source: {
      cite: "Newton, “The Rocky Road from Actions to Intentions”, PhD dissertation, Stanford University, 1990",
      kind: "research",
      finding: t("People tapped out well-known songs on a table and expected listeners to name about half of them. Listeners got 3 out of 120. The tappers could hear the tune in their heads; the listeners only heard knocks.", "نقر المشاركون ألحانًا معروفة على الطاولة وتوقعوا أن يتعرف المستمعون على نصفها تقريبًا. لم يتعرفوا إلا على 3 من 120. كان الناقرون يسمعون اللحن في أذهانهم، ولم يسمع المستمعون سوى طرقات."),
    },
    steps: [
      t("Start from their day: “On Sunday morning you'll see…”", "ابدأ من يومهم: «صباح الأحد سترون…»."),
      t("Say what they can't do, and until when.", "اذكر ما لا يمكنهم فعله وإلى متى."),
      t("Test it on one outsider: “What would you do after reading this?”", "اختبرها على شخص من خارج الموضوع: «ماذا ستفعل بعد قراءتها؟»."),
    ],
    experiment: t("Take one message you're about to send. Ask someone outside the project what they'd do next, and send nothing until their answer matches yours.", "خذ رسالة توشك أن ترسلها، واسأل شخصًا من خارج المشروع عمّا سيفعله بعد قراءتها، ولا ترسلها حتى تطابق إجابته ما قصدته."),
  },
  {
    id: "case:weak-spot",
    skill: "communication.persuasion",
    level: 4,
    title: t("The weak spot", "نقطة الضعف"),
    scene: [
      t("You want the COO to approve a new shift pattern that should cut staff turnover. The case is strong, except for one thing: it needs two weeks of retraining, about 90,000 in lost output.", "تريد أن يوافق مدير العمليات التنفيذي على نظام ورديات جديد يُتوقع أن يقلل ترك الموظفين للعمل. حجتك قوية باستثناء أمر واحد: يحتاج النظام إلى أسبوعين من إعادة التدريب، أي نحو 90,000 من الإنتاج المفقود."),
      t("By your numbers it pays back by May. The COO is quick, sceptical and hasn't mentioned training. You have 15 minutes with them tomorrow.", "وفق أرقامك تُستعاد الكلفة بحلول مايو. المدير سريع البديهة وكثير التشكيك ولم يذكر التدريب، ولديك معه 15 دقيقة غدًا."),
    ],
    ask: t("How good is each way of handling the training cost?", "ما مدى جودة كل طريقة للتعامل مع كلفة التدريب؟"),
    responses: [
      r(1, "smooth", t("Leave it out of the slides, and have a good answer ready if it comes up.", "لا تذكرها في العرض، وتجهّز ردًا جيدًا إن سُئلت."), t("If they find it first, the topic becomes what else you left out. Your strong points lose value along with it.", "إن اكتشفها قبلك صار السؤال: ما الذي أخفيته غيرها؟ وستفقد نقاط قوتك قيمتها معها.")),
      r(4, null, t("Raise it yourself, then answer it: “Two weeks of retraining costs 90,000. It pays back by May, and here's how.”", "تثيرها بنفسك ثم تجيب عنها: «إعادة التدريب أسبوعين تكلف 90,000، وتُستعاد بحلول مايو، وهذه هي الحسبة»."), t("You choose the moment and the frame, and you show you've looked at it from their side.", "أنت من يختار التوقيت وزاوية الطرح، وتُظهر أنك نظرت إلى الأمر من جهته.")),
      r(2, null, t("Mention openly that there's a training cost, then move on to the benefits.", "تذكر بصراحة أن هناك كلفة تدريب، ثم تنتقل إلى المزايا."), t("Honest, and it opens a hole you then walk away from. An objection raised but not answered can weaken you.", "تصرّف صادق، لكنه يفتح ثغرة ثم يتركها. والاعتراض الذي تطرحه دون رد قد يُضعف موقفك.")),
      r(2, null, t("List every possible objection, eight in all, so nothing can surprise them.", "تسرد كل الاعتراضات الممكنة، وهي ثمانية، حتى لا يفاجئه شيء."), t("Thorough, but the one that matters is now one of eight, and you've spent your 15 minutes arguing against yourself.", "شامل، لكن الاعتراض المهم صار واحدًا من ثمانية، وأنفقت دقائقك الخمس عشرة في مجادلة نفسك.")),
      r(3, null, t("Ask the COO's deputy today which objection will matter most, and prepare for that one.", "تسأل نائب المدير اليوم عن الاعتراض الأهم في نظره، وتستعد له."), t("You may learn it isn't the training at all. You still have to raise it and answer it in the room.", "قد تكتشف أن المشكلة ليست التدريب أصلًا. لكن سيبقى عليك أن تطرح الاعتراض وتجيب عنه في الاجتماع.")),
    ],
    belief: {
      common: t("Don't draw attention to the weak point. If they miss it, you win.", "لا تلفت الانتباه إلى نقطة الضعف، فإن لم ينتبهوا إليها كسبت."),
      better: t("Raising the main objection and answering it is usually more convincing than leaving it out. The answer is what does the work: an objection mentioned and left hanging doesn't help you.", "طرح الاعتراض الرئيسي والرد عليه أكثر إقناعًا في الغالب من إغفاله. والرد هو الذي يصنع الفرق، فالاعتراض الذي يُذكر ويُترك معلقًا لا يفيدك."),
    },
    source: {
      cite: "O'Keefe, “How to Handle Opposing Arguments in Persuasive Messages”, Communication Yearbook 22, 1999",
      kind: "research",
      finding: t("A review of 107 studies: outside advertising, messages that raised and rebutted the other side were more persuasive and more credible than one-sided ones. Raising it without a rebuttal brought no gain.", "مراجعة لـ107 دراسات: خارج مجال الإعلانات، كانت الرسائل التي تعرض الرأي المقابل وترد عليه أكثر إقناعًا ومصداقية من الرسائل أحادية الجانب. أما عرضه دون رد فلم يحقق فائدة."),
    },
    steps: [
      t("Find the one objection that could sink it.", "حدد الاعتراض الوحيد الذي قد يُسقط مقترحك."),
      t("Say it before they do, in their words.", "قله قبل أن يقولوه، وبكلماتهم."),
      t("Answer it in the next sentence, with a number or a date.", "أجب عنه في الجملة التالية برقم أو تاريخ."),
    ],
    experiment: t("In your next request or proposal, put the strongest objection in the first two minutes and answer it straight away. Notice what the questions are about afterwards.", "في طلبك أو مقترحك القادم، اطرح أقوى اعتراض في أول دقيقتين وأجب عنه فورًا، ثم لاحظ على ماذا تدور الأسئلة بعد ذلك."),
  },
];
