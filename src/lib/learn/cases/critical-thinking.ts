import { r, t, type DeepCase } from "./types";

export const criticalThinkingCases: DeepCase[] = [
  {
    id: "case:the-turnaround",
    skill: "critical-thinking.evaluating-evidence",
    level: 3,
    title: t("The nine-point turnaround", "قفزة التسع نقاط"),
    scene: [
      t("In July, the 12 branches with the lowest customer scores, out of 60, were sent on a service course. By September their average had gone from 61 to 70. The company average stayed at 74.", "في يوليو أُرسلت الفروع الـ12 الأدنى في تقييم العملاء، من أصل 60 فرعًا، إلى دورة في الخدمة. وبحلول سبتمبر ارتفع متوسطها من 61 إلى 70، بينما بقي متوسط الشركة عند 74."),
      t("The regional head is delighted and wants the course for all 60 branches, for 480,000. You're asked whether the evidence supports it.", "مدير المنطقة سعيد بالنتيجة ويريد الدورة لكل الفروع الستين بكلفة 480,000. وقد طُلب منك أن تقول هل تدعم الأدلة ذلك."),
    ],
    ask: t("How good is each next step?", "ما مدى جودة كل خطوة تالية؟"),
    responses: [
      r(2, null, t("Ask the 12 branch managers whether the course made the difference.", "تسأل مديري الفروع الـ12 هل كانت الدورة هي سبب الفرق."), t("They took a course and then things improved, so they'll credit the course. Good for how it helped, weak on whether it did.", "حضروا دورة ثم تحسنت الأمور، فسينسبون الفضل إليها. هذا مفيد لمعرفة كيف ساعدت، وضعيف في إثبات أنها ساعدت.")),
      r(1, "rush", t("Approve it. Nine points across 12 branches is a clear result, and every month of delay costs the company customers.", "توافق، فارتفاع بتسع نقاط في 12 فرعًا نتيجة واضحة، وكل شهر من التأخير يكلّف الشركة عددًا من عملائها."), t("Those branches were picked because July was unusually bad. Part of that rise would have come with no course at all.", "اختيرت هذه الفروع لأن يوليو كان سيئًا على غير العادة، وجزء من هذا الارتفاع كان سيحدث دون أي دورة.")),
      r(4, null, t("Look at the branches just above the cut-off, which got no course. How did they move over the same months?", "تنظر إلى الفروع التي كانت فوق الحد مباشرة ولم تحضر الدورة: كيف تغيّرت خلال الأشهر نفسها؟"), t("Free, and possible today. If they also rose by six or seven points, the course explains very little.", "خطوة مجانية وممكنة اليوم. فإن ارتفعت هي أيضًا ست أو سبع نقاط فالدورة لا تفسر إلا القليل.")),
      r(2, "stall", t("Wait for two more months of scores from the same 12 branches before deciding.", "تنتظر نتائج شهرين آخرين من الفروع الـ12 نفسها قبل القرار."), t("If the scores hold, you still can't tell the course from a return to normal, because nothing is being compared.", "حتى إن ثبتت النتائج فلن تميّز أثر الدورة من العودة إلى الوضع الطبيعي، لأنك لا تقارن بشيء.")),
      r(4, null, t("Pick the next 24 branches, choose 12 of them at random for the course, and compare the two groups.", "تأخذ 24 فرعًا آخر، وتختار منها 12 عشوائيًا للدورة، ثم تقارن المجموعتين."), t("Chance decides who goes, so “picked at their worst” disappears. A few weeks could save most of 480,000.", "المصادفة هي التي تحدد من يحضر، فيختفي أثر «اختيروا وهم في أسوأ حالاتهم». بضعة أسابيع قد توفر معظم الـ480,000.")),
    ],
    belief: {
      common: t("We acted, the numbers improved, so the action worked.", "تدخّلنا فتحسنت الأرقام، إذن نجح التدخل."),
      better: t("If you pick the worst results, the next ones will probably be better whatever you do, because part of being worst is bad luck. Extreme results drift back towards normal. The question is: better than what?", "إذا اخترت أسوأ النتائج فالأرجح أن تكون التالية أفضل مهما فعلت، لأن جزءًا من كونها الأسوأ حظ سيئ. النتائج المتطرفة تعود نحو المعتاد. والسؤال هو: أفضل مقارنةً بماذا؟"),
    },
    source: {
      cite: "Tversky & Kahneman, “Judgment under Uncertainty: Heuristics and Biases”, Science, 1974",
      kind: "research",
      finding: t("Flight instructors were sure that shouting worked and praise didn't, because bad landings were followed by better ones and good ones by worse. That's what chance alone would produce.", "كان مدربو الطيران واثقين من أن التوبيخ ينفع والمديح لا ينفع، لأن الهبوط السيئ يتبعه هبوط أفضل، والجيد يتبعه أسوأ. وهذا ما تنتجه المصادفة وحدها."),
    },
    steps: [
      t("Ask how the group was chosen. “The worst” is a warning sign.", "اسأل كيف اختيرت المجموعة. عبارة «الأسوأ» علامة تحذير."),
      t("Find a similar group that got nothing.", "ابحث عن مجموعة مشابهة لم تحصل على شيء."),
      t("Compare the two changes, not before and after.", "قارن بين التغيّرين، لا بين القبل والبعد."),
    ],
    experiment: t("Find one “it worked” claim in a report you received this month. Ask who didn't get it, and how they did.", "ابحث عن عبارة «لقد نجح» في تقرير وصلك هذا الشهر، واسأل عمّن لم يشمله الإجراء وكيف كانت نتائجه."),
  },
  {
    id: "case:loyal-customers",
    skill: "critical-thinking.spotting-assumptions",
    level: 3,
    title: t("Ask the ones who stayed", "اسأل من بقي"),
    scene: [
      t("One in five new customers leaves within a year. To find out how to keep them, the team surveyed your 200 longest-standing customers. The answer was loud: 82% said they stay because of the personal service.", "يغادر واحد من كل خمسة عملاء جدد خلال عام. ولمعرفة كيفية الاحتفاظ بهم، استطلع الفريق آراء أقدم 200 عميل لديكم. وكانت الإجابة صريحة: قال 82% إنهم باقون بسبب الخدمة الشخصية."),
      t("The plan on the table is to double the service team.", "والخطة المطروحة هي مضاعفة فريق الخدمة."),
    ],
    ask: t("How good is each response to the plan?", "ما مدى جودة كل رد على الخطة؟"),
    responses: [
      r(4, null, t("Call 15 customers who left in their first year and ask about the month before they went.", "تتصل بـ15 عميلًا غادروا في عامهم الأول وتسألهم عن الشهر السابق لمغادرتهم."), t("They hold the information the survey couldn't: what went wrong for the people you're losing.", "لديهم ما لم يستطع الاستطلاع كشفه: ما الذي ساء لدى من تخسرونهم.")),
      r(2, "stall", t("Repeat the survey with 1,000 loyal customers to get a firmer number.", "تكرر الاستطلاع مع 1,000 عميل وفيّ للحصول على رقم أدق."), t("A more precise answer to the wrong question. The people who left still aren't in it.", "إجابة أدق عن السؤال الخطأ، فمن غادروا ما زالوا خارج العينة.")),
      r(4, null, t("Check whether the customers who left had been getting the same personal service.", "تتحقق مما إذا كان العملاء الذين غادروا يتلقون الخدمة الشخصية نفسها."), t("If they had it too, it isn't what keeps people. One look at the records could settle it.", "إن كانوا يتلقونها أيضًا فهي ليست ما يُبقي الناس. ونظرة واحدة في السجلات قد تحسم الأمر.")),
      r(1, "rush", t("Support it. Customers who have stayed with us for years are the ones who know what makes people stay.", "تؤيدها، فالعملاء الذين بقوا معنا سنوات طويلة هم الأدرى بما يجعل الناس يبقون."), t("They know why they stayed. They can't tell you why others left, and that's the problem you're paying to solve.", "يعرفون لماذا بقوا هم، لكنهم لا يعرفون لماذا غادر غيرهم، وتلك هي المشكلة التي تدفعون لحلها.")),
      r(2, null, t("Ask the sales team why they think customers leave.", "تسأل فريق المبيعات عن رأيهم في سبب مغادرة العملاء."), t("A fair start for a list of guesses. But they mostly hear the polite reason, which is usually price.", "بداية مقبولة لجمع التخمينات. لكنهم يسمعون غالبًا السبب المهذب، وهو السعر في العادة.")),
    ],
    belief: {
      common: t("To learn what works, study the successes.", "لتعرف ما ينجح ادرس الناجحين."),
      better: t("Successes only show you what the survivors have in common. If the failures had it too, it isn't the reason. The useful evidence is often with the ones who are no longer there to ask.", "الناجحون لا يُظهرون إلا ما يجمع من بقي. فإن كان لدى من فشلوا أيضًا فليس هو السبب. وكثيرًا ما يكون الدليل المفيد عند من لم يعودوا موجودين لتسألهم."),
    },
    source: {
      cite: "Wald, “A Method of Estimating Plane Vulnerability Based on Damage of Survivors”, Statistical Research Group, 1943",
      kind: "research",
      finding: t("Wartime data on aircraft damage came only from planes that returned. Abraham Wald's analysis accounted for the ones that didn't: places where returning planes were rarely hit can be the places where a hit is fatal.", "جاءت بيانات أضرار الطائرات في الحرب من الطائرات التي عادت فقط. وأخذ تحليل أبراهام فالد في الحسبان ما لم يعد منها: فالمواضع التي نادرًا ما تصاب في الطائرات العائدة قد تكون هي التي تكون إصابتها قاتلة."),
    },
    steps: [
      t("Ask: “Who isn't in this data?”", "اسأل: «من الغائب عن هذه البيانات؟»."),
      t("Look for the same feature among those who failed or left.", "ابحث عن السمة نفسها لدى من فشلوا أو غادروا."),
      t("Talk to five of them before spending money.", "تحدث إلى خمسة منهم قبل إنفاق المال."),
    ],
    experiment: t("Contact one person who said no to you recently: a customer, a candidate, a colleague. Ask what would have changed their mind.", "تواصل مع شخص رفض عرضك مؤخرًا، عميلًا كان أو مرشحًا أو زميلًا، واسأله عمّا كان سيغيّر رأيه."),
  },
  {
    id: "case:north-and-south",
    skill: "critical-thinking.quantitative-reasoning",
    level: 4,
    title: t("North and South", "فريقا الشمال والجنوب"),
    scene: [
      t("Two teams handle customer complaints. Over the last quarter, South solved 270 of its 400 on first contact, and North solved 210 of 400. Your manager wants to give South the award and have North copy South's script.", "يتولى فريقان شكاوى العملاء. في الربع الأخير حلّ فريق الجنوب 270 شكوى من 400 من أول تواصل، وحلّ فريق الشمال 210 من 400. ويريد مديرك منح الجائزة للجنوب وأن يعتمد الشمال نص المحادثة الذي يستخدمه الجنوب."),
      t("You have the breakdown in front of you.", "والتفاصيل أمامك."),
    ],
    facts: {
      head: [t("Solved on first contact", "حُلّت من أول تواصل"), t("North", "الشمال"), t("South", "الجنوب")],
      rows: [
        [t("Simple complaints", "شكاوى بسيطة"), t("90 of 100", "90 من 100"), t("240 of 300", "240 من 300")],
        [t("Complex complaints", "شكاوى معقدة"), t("120 of 300", "120 من 300"), t("30 of 100", "30 من 100")],
        [t("Total", "المجموع"), t("210 of 400", "210 من 400"), t("270 of 400", "270 من 400")],
      ],
    },
    ask: t("How good is each response?", "ما مدى جودة كل رد؟"),
    responses: [
      r(1, "rush", t("Agree. A gap that size over 800 complaints is far too big to be chance.", "توافق، ففارق بهذا الحجم في 800 شكوى أكبر من أن يكون مصادفة."), t("It isn't chance, it's the mix. North does better on simple complaints (90% to 80%) and on complex ones (40% to 30%).", "ليس مصادفة بل هو توزيع العمل. فالشمال أفضل في الشكاوى البسيطة (90% مقابل 80%) وفي المعقدة أيضًا (40% مقابل 30%).")),
      r(2, "stall", t("Suggest dropping the comparison, since the teams do different work.", "تقترح إلغاء المقارنة لأن الفريقين يؤديان عملًا مختلفًا."), t("The totals can't be compared. The like-for-like rows can, and they tell you something worth knowing.", "المجاميع لا تصلح للمقارنة، أما الصفوف المتماثلة فتصلح، وفيها ما يستحق أن تعرفه.")),
      r(4, null, t("Compare simple with simple and complex with complex, then show your manager both rows.", "تقارن البسيط بالبسيط والمعقد بالمعقد، ثم تعرض الصفين على مديرك."), t("It takes two minutes and reverses the conclusion. North's script may be the one worth copying.", "تستغرق دقيقتين وتقلب النتيجة. وقد يكون نص الشمال هو الجدير بأن يُنقل.")),
      r(2, null, t("Keep the total score, but add ten points to North to allow for harder work.", "تُبقي النتيجة الإجمالية لكن تضيف عشر نقاط للشمال مراعاةً لصعوبة عمله."), t("A made-up allowance covers the difference instead of measuring it, and both teams will argue about the ten.", "إضافة بلا أساس تغطي الفرق بدل أن تقيسه، وسيختلف الفريقان على النقاط العشر.")),
      r(4, null, t("Ask why North gets three times as many complex complaints, and whether that's on purpose.", "تسأل لماذا يتلقى الشمال ثلاثة أضعاف الشكاوى المعقدة، وهل هذا مقصود."), t("The whole gap comes from there. If it's deliberate, North deserves credit; if not, the routing needs fixing.", "من هنا يأتي الفارق كله. إن كان مقصودًا فالشمال يستحق التقدير، وإلا فتوزيع الشكاوى يحتاج إلى إصلاح.")),
    ],
    belief: {
      common: t("The bigger total wins. Breaking it down only adds detail.", "المجموع الأكبر هو الفائز، والتفصيل لا يضيف إلا مزيدًا من الأرقام."),
      better: t("A total mixes how well each group did with what kind of work it was given. When the mix differs, the total can point the opposite way from every row beneath it.", "يخلط المجموع بين جودة أداء كل فريق ونوع العمل الذي أُسند إليه. وحين يختلف التوزيع قد يشير المجموع إلى عكس ما يقوله كل صف تحته."),
    },
    source: {
      cite: "Bickel, Hammel & O'Connell, “Sex Bias in Graduate Admissions: Data from Berkeley”, Science, 1975",
      kind: "research",
      finding: t("Overall, Berkeley seemed to admit men at a clearly higher rate than women. Department by department, the gap mostly disappeared: more women had applied to the departments that rejected most applicants.", "بدا إجمالًا أن بيركلي تقبل الرجال بنسبة أعلى بوضوح من النساء. وعند النظر في كل قسم على حدة اختفى معظم الفارق: كانت النساء يتقدمن أكثر إلى الأقسام التي ترفض معظم المتقدمين."),
    },
    steps: [
      t("Ask what's being mixed together in the total.", "اسأل ما الذي يختلط داخل المجموع."),
      t("Split by the thing that makes the work easier or harder.", "قسّم وفق ما يجعل العمل أسهل أو أصعب."),
      t("If the rows and the total disagree, trust the rows and explain why.", "إن تعارضت الصفوف مع المجموع فثق بالصفوف واشرح السبب."),
    ],
    experiment: t("Take one ranking you see at work (branches, sellers, teams). Split it once, by size or difficulty, and see if the order survives.", "خذ ترتيبًا تراه في عملك، للفروع أو البائعين أو الفرق، وقسّمه مرة واحدة حسب الحجم أو الصعوبة، وانظر هل يبقى الترتيب كما هو."),
  },
];
