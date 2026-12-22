import { r, t, type DeepCase } from "./types";

export const collaborationCases: DeepCase[] = [
  {
    id: "case:gone-quiet",
    skill: "collaboration.empathy",
    level: 3,
    title: t("Gone quiet", "صمت مفاجئ"),
    scene: [
      t("On Tuesday you presented a plan to merge two reporting processes. Maha from finance, usually the first to comment, said nothing. Since then her replies have been one line long.", "عرضت يوم الثلاثاء خطة لدمج عمليتين من عمليات إعداد التقارير. لم تقل مها من الإدارة المالية شيئًا، وهي أول من يعلّق عادة. ومنذ ذلك الحين صارت ردودها سطرًا واحدًا."),
      t("You need her team for this to work, and you meet again tomorrow.", "تحتاج إلى فريقها لنجاح الخطة، وستجتمعان مجددًا غدًا."),
    ],
    ask: t("How good is each way of preparing for tomorrow?", "ما مدى جودة كل طريقة للاستعداد للغد؟"),
    responses: [
      r(2, null, t("Imagine the plan from her side, work out what's bothering her, and adjust it before the meeting.", "تتخيل الخطة من موقعها، وتستنتج ما يزعجها، وتعدّلها قبل الاجتماع."), t("Thoughtful, and still a guess. You may fix something she never minded and miss what she did.", "تصرّف مراعٍ لكنه يبقى تخمينًا. قد تصلح ما لم يزعجها أصلًا ويفوتك ما أزعجها.")),
      r(3, null, t("Send her the plan and ask her to mark the two parts that would cause her team the most trouble.", "ترسل إليها الخطة وتطلب منها تحديد الجزأين الأكثر إرباكًا لفريقها."), t("Specific, easy to answer, and it treats her as the expert. A conversation would also catch what she won't put in writing.", "طلب محدد يسهل الرد عليه ويعاملها بوصفها الخبيرة. لكن الحديث المباشر يلتقط أيضًا ما لن تكتبه.")),
      r(4, null, t("Call her: “You went quiet on Tuesday. What did you see that I missed?”", "تتصل بها: «لاحظت صمتك يوم الثلاثاء. ما الذي رأيتِه وفاتني؟»."), t("You find out instead of guessing. The wording assumes she has a point, so it's easy to answer honestly.", "تعرف بدل أن تخمّن. وصياغة السؤال تفترض أن لديها رأيًا وجيهًا، فيسهل عليها أن تجيب بصراحة.")),
      r(2, "smooth", t("Ask two people who know her well what's upset her.", "تسأل شخصين يعرفانها جيدًا عمّا ضايقها."), t("Now you have two more guesses, and she may well hear that you were asking about her.", "صار لديك تخمينان آخران، وقد يصلها أنك كنت تسأل عنها.")),
      r(1, "rush", t("Open tomorrow by assuring everyone that nobody's job will change.", "تفتتح اجتماع الغد بطمأنة الجميع إلى أن وظيفة أحد لن تتغير."), t("You've answered a worry nobody raised, and planted it. If hers was different, she now knows you didn't ask.", "أجبت عن قلق لم يذكره أحد وزرعته في الأذهان. وإن كان قلقها مختلفًا فقد عرفت أنك لم تسأل.")),
    ],
    belief: {
      common: t("To understand someone, put yourself in their shoes.", "لتفهم شخصًا ضع نفسك مكانه."),
      better: t("Imagining their view makes you kinder and more confident, but not more accurate. To know what someone thinks, ask them and listen to the answer.", "تخيّل وجهة نظر الآخر يجعلك ألطف وأكثر ثقة، لكنه لا يجعلك أدق. لتعرف ما يفكر فيه شخص ما، اسأله واستمع إلى إجابته."),
    },
    source: {
      cite: "Eyal, Steffel & Epley, “Perspective Mistaking”, Journal of Personality and Social Psychology, 2018",
      kind: "research",
      finding: t("Across 25 experiments, trying to take someone's perspective didn't make people better at reading them, and sometimes made them more confident. Asking did improve accuracy in the final one.", "في 25 تجربة، لم تجعل محاولة تبنّي منظور الآخر الناس أقدر على قراءته، بل زادتهم ثقة أحيانًا. وفي التجربة الأخيرة كان السؤال المباشر هو ما حسّن الدقة."),
    },
    steps: [
      t("Say what you noticed, without a reason attached.", "اذكر ما لاحظته دون أن تنسب إليه سببًا."),
      t("Ask what they see that you don't.", "اسأل عمّا يراه ولا تراه."),
      t("Repeat it back before you respond.", "أعد ما قاله بكلماتك قبل أن ترد."),
    ],
    experiment: t("Write down what you think one colleague finds hardest about working with your team. Then ask them, and compare.", "اكتب ما تظنه أصعب ما يواجهه أحد زملائك في العمل مع فريقك، ثم اسأله وقارن."),
  },
  {
    id: "case:it-was-great",
    skill: "collaboration.taking-feedback",
    level: 3,
    title: t("“It was great, thanks”", "«كان رائعًا، شكرًا»"),
    scene: [
      t("You've just run your first workshop for 20 colleagues. You felt the energy drop in the second half. At the end you asked, “Any feedback?” and got smiles: “It was great, thanks!”", "أدرت للتو أول ورشة عمل لك أمام 20 زميلًا، وشعرت بأن الحماس تراجع في النصف الثاني. سألت في النهاية: «هل من ملاحظات؟» فجاءت الابتسامات: «كان رائعًا، شكرًا!»."),
      t("You're running it again next month and want it to be better.", "ستقدمها مجددًا الشهر القادم وتريدها أن تكون أفضل."),
    ],
    ask: t("How good is each way of finding out what to change?", "ما مدى جودة كل طريقة لمعرفة ما ينبغي تغييره؟"),
    responses: [
      r(2, null, t("Send a survey with a score from 1 to 5 and a comment box.", "ترسل استبيانًا بدرجة من 1 إلى 5 وخانة للتعليق."), t("You'll get a 4.3 and a few kind words. A score says how much they liked it, not what to do.", "ستحصل على 4.3 وبضع عبارات لطيفة. الدرجة تقول كم أعجبهم الأمر، لا ما ينبغي أن تفعله.")),
      r(1, "smooth", t("Take the praise. If something had been wrong, someone in 20 would have said so.", "تتقبل الثناء، فلو كان هناك خلل لذكره واحد من العشرين."), t("You felt the room drop. Politeness explains the silence better than perfection does.", "لقد شعرت بتراجع الحماس بنفسك. والمجاملة تفسر الصمت أفضل مما يفسره الكمال.")),
      r(4, null, t("Ask Faris: “If you were running this next month, what's one thing you'd do differently?”", "تسأل فارسًا: «لو كنت ستدير هذه الورشة الشهر القادم، فما الشيء الوحيد الذي ستغيّره؟»."), t("He's giving advice about the future, not a verdict on you. That's easier to say, and easier to use.", "إنه يقدم نصيحة للمستقبل لا حكمًا عليك، وهذا أسهل قولًا وأسهل استخدامًا.")),
      r(3, null, t("Tell a few people that the second half felt slow to you, and ask them what they'd change about it.", "تخبر بعض الحاضرين بأن النصف الثاني من الورشة بدا لك بطيئًا، وتسألهم عمّا كانوا سيغيّرونه فيه."), t("Going first makes honesty safe. It also points them at your worry, so you may miss one you didn't see.", "حين تبدأ بنفسك يصبح الصدق آمنًا. لكنك توجههم إلى ما يقلقك أنت، فقد يفوتك ما لم تره.")),
      r(2, "push", t("Ask three people you trust: “Was it good? Be honest.”", "تسأل ثلاثة ممن تثق بهم: «هل كانت جيدة؟ كن صريحًا»."), t("It's still a verdict on you, to your face. “Be honest” raises the stakes, so friends reach for something nice.", "ما زلت تطلب حكمًا عليك في وجهك. وعبارة «كن صريحًا» ترفع الحرج، فيبحث الأصدقاء عن كلام لطيف.")),
    ],
    belief: {
      common: t("If you want to improve, ask for feedback.", "إن أردت أن تتحسن فاطلب ملاحظات."),
      better: t("“Feedback” makes people look back and judge, so they get polite. “Advice” makes them look forward and solve, so they get specific. One word changes the answers you receive.", "كلمة «ملاحظات» تجعل الناس ينظرون إلى الوراء ويحكمون فيجاملون، وكلمة «نصيحة» تجعلهم ينظرون إلى الأمام ويحلّون فيحددون. كلمة واحدة تغيّر الإجابات التي تصلك."),
    },
    source: {
      cite: "Yoon, Blunden, Kristal & Whillans, “Why Asking for Advice Is More Effective Than Asking for Feedback”, Harvard Business Review, 2019",
      kind: "research",
      finding: t("People asked for “advice” instead of “feedback” suggested 34% more areas to improve and 56% more ways to do it.", "من طُلبت منهم «نصيحة» بدلًا من «ملاحظات» ذكروا مجالات للتحسين أكثر بنسبة 34%، وطرقًا لتحقيقه أكثر بنسبة 56%."),
    },
    steps: [
      t("Swap the word: ask for advice, not feedback.", "بدّل الكلمة: اطلب نصيحة لا ملاحظات."),
      t("Make it about next time, and about one thing.", "اجعل السؤال عن المرة القادمة وعن شيء واحد."),
      t("Write it down in front of them, and say thank you. Nothing else.", "دوّنه أمامهم واشكرهم، ولا تزد على ذلك."),
    ],
    experiment: t("After your next meeting, ask one person: “What's one thing you'd do differently if you ran it?” Compare it with the last feedback you were given.", "بعد اجتماعك القادم، اسأل شخصًا واحدًا: «لو أدرته أنت، فما الشيء الذي ستغيّره؟»، وقارن إجابته بآخر ملاحظات تلقيتها."),
  },
  {
    id: "case:not-on-the-slide",
    skill: "collaboration.team-orientation",
    level: 4,
    title: t("Not on the slide", "ما ليس في الشريحة"),
    scene: [
      t("Five of you are choosing between two suppliers. Everyone has read the same summary: A is cheaper, with good references. Ten minutes in, the group is leaning towards A and the mood is good.", "أنتم خمسة تختارون بين مورّدين. قرأ الجميع الملخص نفسه: المورّد «أ» أرخص وسمعته جيدة. وبعد عشر دقائق مالت المجموعة إلى «أ» والأجواء مريحة."),
      t("You know something that isn't in the summary. A former colleague told you that A missed three deliveries last winter.", "لديك معلومة ليست في الملخص. فقد أخبرك زميل سابق بأن المورّد «أ» تخلّف عن ثلاث شحنات الشتاء الماضي."),
    ],
    ask: t("How good is each move?", "ما مدى جودة كل تصرف؟"),
    responses: [
      r(4, null, t("Say it now: “I have something that isn't in the summary. A missed three deliveries last winter.”", "تقولها الآن: «لدي ما ليس في الملخص. المورّد أ تخلّف عن ثلاث شحنات الشتاء الماضي»."), t("You're the only one who can. Before the group settles, it's information. Afterwards, it's an objection.", "أنت الوحيد القادر على ذلك. قبل أن تستقر المجموعة هي معلومة، وبعد ذلك تصبح اعتراضًا.")),
      r(1, "rush", t("Suggest a quick vote, so everyone's position is clear.", "تقترح تصويتًا سريعًا ليتضح موقف الجميع."), t("It fixes positions based on what everyone already shared. What each person alone knows never comes out.", "يثبّت مواقف بُنيت على ما يعرفه الجميع أصلًا، ولا يخرج أبدًا ما يعرفه كل شخص وحده.")),
      r(4, null, t("Ask: “Before we choose, what does each of us know that isn't on this slide?”", "تسأل: «قبل أن نختار، ما الذي يعرفه كل منا وليس في هذه الشريحة؟»."), t("If you're holding something back, others may be too. This brings out all five, not only yours.", "إن كان لديك ما لم تقله فقد يكون لدى غيرك أيضًا. هذا السؤال يُخرج ما عند الخمسة لا ما عندك فقط.")),
      r(1, "smooth", t("Let the group agree while the mood is good, then mention the deliveries as something to keep an eye on.", "تترك المجموعة تتفق ما دامت الأجواء جيدة، ثم تذكر الشحنات بوصفها أمرًا يستحق المتابعة."), t("The one fact that could change the decision arrives after it. Everyone will nod and move on.", "الحقيقة الوحيدة التي قد تغيّر القرار تصل بعده، وسيومئ الجميع ويمضون.")),
      r(2, "stall", t("Propose another meeting next week, with a fuller comparison of both.", "تقترح اجتماعًا آخر الأسبوع القادم بمقارنة أشمل بينهما."), t("The fuller comparison will be built from the same summary. What's missing is in this room, today.", "ستُبنى المقارنة الأشمل من الملخص نفسه، والناقص موجود في هذه الغرفة اليوم.")),
    ],
    belief: {
      common: t("A group knows more than any one person, so discussion brings the best answer out.", "المجموعة تعرف أكثر من أي فرد، فالنقاش كفيل بإخراج أفضل إجابة."),
      better: t("Groups mostly talk about what everyone already knows. What only one person knows gets mentioned less and is easily dropped, even when it should decide the matter. Someone has to go looking for it.", "تتحدث المجموعات غالبًا عمّا يعرفه الجميع أصلًا. أما ما يعرفه شخص واحد فيُذكر أقل ويسهل إهماله، حتى حين يكون هو الحاسم. لا بد أن يبحث عنه أحد."),
    },
    source: {
      cite: "Stasser & Titus, “Pooling of Unshared Information in Group Decision Making”, Journal of Personality and Social Psychology, 1985",
      kind: "research",
      finding: t("When facts favouring the best candidate were split between members, most groups missed that candidate. Discussion kept returning to the facts they all shared.", "حين وُزّعت الحقائق التي ترجّح أفضل مرشح على أعضاء المجموعة، أخفقت معظم المجموعات في اختياره، إذ ظل النقاش يعود إلى الحقائق المشتركة بينهم."),
    },
    steps: [
      t("Before discussing, ask for what's not in the document.", "قبل النقاش اسأل عمّا ليس في المستند."),
      t("Go one by one, quietest first.", "اسأل واحدًا واحدًا، وابدأ بالأقل كلامًا."),
      t("Say your own early, as a fact and not as a position.", "قل ما عندك مبكرًا، بوصفه معلومة لا موقفًا."),
    ],
    experiment: t("In your next group decision, ask “What do you know that's not on this page?” before anyone gives an opinion.", "في قراركم الجماعي القادم، اسأل «ما الذي تعرفه وليس في هذه الصفحة؟» قبل أن يبدي أحد رأيه."),
  },
];
