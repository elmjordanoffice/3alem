import { r, t, type DeepCase } from "./types";

export const productThinkingCases: DeepCase[] = [
  {
    id: "case:id-definitely-use-it",
    skill: "product-thinking.user-empathy",
    level: 3,
    title: t("“I'd definitely use that”", "«سأستخدمه بالتأكيد»"),
    scene: [
      t("You have an idea for a tool that helps managers run weekly check-ins. You described it to 12 managers and asked if they'd use it. Ten said yes, and several said “definitely”.", "لديك فكرة أداة تساعد المديرين على إجراء متابعات أسبوعية مع فرقهم. وصفتها لـ12 مديرًا وسألتهم هل سيستخدمونها، فقال عشرة نعم، وقال عدد منهم «بالتأكيد»."),
      t("Building it would take three people two months.", "وسيستغرق بناؤها شهرين من ثلاثة أشخاص."),
    ],
    ask: t("How good is each next step?", "ما مدى جودة كل خطوة تالية؟"),
    responses: [
      r(4, null, t("Ask them to walk you through the last check-in they ran: what they did, and what annoyed them.", "تطلب منهم وصف آخر متابعة أجروها: ماذا فعلوا وما الذي أزعجهم."), t("The past is a fact; “I'd use it” is a wish. If no one can remember a recent check-in, that's your answer.", "الماضي حقيقة، أما «سأستخدمه» فأمنية. وإن لم يتذكر أحد متابعة قريبة فتلك هي الإجابة.")),
      r(2, "stall", t("Interview 12 more managers, so the sample is big enough to trust.", "تقابل 12 مديرًا آخرين لتكون العينة كافية للوثوق بها."), t("Twice as many polite predictions. The problem is the question, not the number of people.", "ضعف عدد التوقعات المجاملة. المشكلة في السؤال لا في عدد الأشخاص.")),
      r(2, null, t("Show them a clickable prototype and ask what they think.", "تعرض عليهم نموذجًا تفاعليًا وتسألهم عن رأيهم."), t("People are kind to prototypes. Watching them try to do a real task with it would tell you much more.", "الناس لطفاء مع النماذج الأولية. ومراقبتهم وهم ينجزون بها مهمة حقيقية ستخبرك بأكثر من ذلك بكثير.")),
      r(4, null, t("Run it by hand for three of them for two weeks, with reminders and a shared note, and see who keeps going.", "تديرها يدويًا لثلاثة منهم لمدة أسبوعين، بتذكيرات وملاحظة مشتركة، وترى من يستمر."), t("It costs two weeks instead of two months, and it measures behaviour. Week two is the honest one.", "تكلف أسبوعين بدل شهرين وتقيس السلوك الفعلي. والأسبوع الثاني هو الأصدق.")),
      r(1, "rush", t("Start building. Ten out of 12 is a clear signal, and someone else may get there first.", "تبدأ البناء، فعشرة من 12 إشارة واضحة وقد يسبقك غيرك."), t("Saying yes to a friendly person describing their idea costs nothing. You have ten compliments, not ten users.", "الموافقة على فكرة يشرحها لك شخص لطيف لا تكلف شيئًا. لديك عشر مجاملات لا عشرة مستخدمين.")),
    ],
    belief: {
      common: t("To know what people want, describe the idea and ask if they'd use it.", "لتعرف ما يريده الناس، صف الفكرة واسألهم هل سيستخدمونها."),
      better: t("People are bad at predicting their own behaviour, and good at being nice. Ask about what they did last week. Better still, ask for something that costs them time or money.", "الناس ضعفاء في توقع سلوكهم، وبارعون في المجاملة. اسألهم عمّا فعلوه الأسبوع الماضي، والأفضل أن تطلب ما يكلفهم وقتًا أو مالًا."),
    },
    source: {
      cite: "Fitzpatrick, The Mom Test, 2013",
      kind: "practice",
      finding: t("A short handbook on customer conversations: talk about their life instead of your idea, and ask about the past instead of the future. It comes from experience, not from a study.", "كتيّب عن محادثات العملاء: تحدث عن حياتهم لا عن فكرتك، واسأل عن الماضي لا المستقبل. وهو نابع من الخبرة لا من دراسة."),
    },
    steps: [
      t("“When did you last…?”", "«متى آخر مرة…؟»."),
      t("“What have you already tried?” Nothing means it doesn't hurt enough.", "«ما الذي جرّبته حتى الآن؟». إن كانت الإجابة لا شيء فالمشكلة لا تؤلم بما يكفي."),
      t("Ask for a small commitment: an hour, an introduction, a deposit.", "اطلب التزامًا صغيرًا: ساعة، أو تعريفًا بشخص، أو دفعة مقدمة."),
    ],
    experiment: t("Take an idea you like. Ask one likely user about the last time they had the problem, and don't mention your idea at all.", "خذ فكرة تعجبك واسأل مستخدمًا محتملًا عن آخر مرة واجه فيها المشكلة، ولا تذكر فكرتك أبدًا."),
  },
  {
    id: "case:an-hour-for-ideas",
    skill: "product-thinking.idea-generation",
    level: 3,
    title: t("An hour for ideas", "ساعة للأفكار"),
    scene: [
      t("New starters take 30 days to become useful, and you've been asked to get it down to ten. You have nine people and one hour on Thursday to come up with ideas.", "يحتاج الموظف الجديد إلى 30 يومًا ليصبح منتجًا، وقد طُلب منك خفضها إلى عشرة. لديك تسعة أشخاص وساعة واحدة يوم الخميس للخروج بأفكار."),
      t("Last time you did this, three people did most of the talking.", "وفي المرة السابقة استأثر ثلاثة أشخاص بمعظم الحديث."),
    ],
    ask: t("How good is each way of running it?", "ما مدى جودة كل طريقة لإدارتها؟"),
    responses: [
      r(2, null, t("Brainstorm together for the hour with one rule: no criticism.", "عصف ذهني جماعي طوال الساعة بقاعدة واحدة: لا انتقاد."), t("Friendly, but only one person can talk at a time. The other eight are waiting, and forgetting.", "أجواء ودية، لكن لا يتكلم إلا شخص واحد في كل لحظة، بينما ينتظر الثمانية الآخرون وينسون.")),
      r(4, null, t("Start with ten minutes of silent writing. Then put every idea on the wall and build on them together.", "تبدأ بعشر دقائق من الكتابة الصامتة، ثم تعلقون كل الأفكار على الحائط وتبنون عليها معًا."), t("Nine people think at once, and the quiet ones count as much as the loud. Then the group does what groups do well.", "تسعة يفكرون في وقت واحد، وصوت الهادئ يساوي صوت المتكلم. ثم تفعل المجموعة ما تجيده المجموعات.")),
      r(3, null, t("Split into three groups of three, and have each present its best idea.", "تقسمهم إلى ثلاث مجموعات من ثلاثة، وتعرض كل مجموعة أفضل أفكارها."), t("Less waiting and more voices. But asking for one idea each throws away the odd ones you came for.", "انتظار أقل وأصوات أكثر. لكن الاكتفاء بفكرة واحدة لكل مجموعة يهدر الأفكار الغريبة التي جئت من أجلها.")),
      r(4, null, t("Send the problem out on Tuesday and ask each person to bring five ideas.", "ترسل المشكلة يوم الثلاثاء وتطلب من كل شخص إحضار خمس أفكار."), t("You arrive with up to 45 ideas instead of a blank wall. Asking for five pushes people past the obvious first two.", "تدخل بما يصل إلى 45 فكرة بدل حائط فارغ. وطلب خمس أفكار يدفع الناس إلى تجاوز الفكرتين البديهيتين.")),
      r(2, "rush", t("Ask the two most experienced people for their three best ideas each, and use the hour to refine them together.", "تطلب من أكثر شخصين خبرة أفضل ثلاث أفكار لدى كل منهما، وتستخدمون الساعة في تنقيحها معًا."), t("Fast and narrow. Experts are good at improving today's process. The newest person knows where it hurts.", "سريع لكنه ضيق. الخبراء بارعون في تحسين الوضع الحالي، أما الأحدث فيعرف أين يكمن الألم.")),
    ],
    belief: {
      common: t("Put people in a room together and they'll spark more ideas than they would alone.", "اجمع الناس في غرفة واحدة وستتولد أفكار أكثر مما لو فكروا منفردين."),
      better: t("The same people working alone and then pooling their ideas usually come up with more. In a group, people wait for a turn, and ideas get lost in the queue. Write first, talk second.", "الأشخاص أنفسهم إذا عملوا منفردين ثم جمعوا أفكارهم خرجوا بأفكار أكثر عادة. ففي المجموعة ينتظر كل واحد دوره وتضيع الأفكار في الطابور. اكتبوا أولًا ثم تحدثوا."),
    },
    source: {
      cite: "Diehl & Stroebe, “Productivity Loss in Brainstorming Groups”, Journal of Personality and Social Psychology, 1987",
      kind: "research",
      finding: t("Groups produced fewer ideas than the same number of people working separately. The main cause was having to wait while others spoke.", "أنتجت المجموعات أفكارًا أقل من العدد نفسه من الأشخاص حين عملوا منفردين. وكان السبب الرئيسي الاضطرار إلى الانتظار أثناء كلام الآخرين."),
    },
    steps: [
      t("Send the question ahead, as one sentence.", "أرسل السؤال مسبقًا في جملة واحدة."),
      t("Start in silence: ten minutes, everyone writes.", "ابدأ بالصمت: عشر دقائق يكتب فيها الجميع."),
      t("Post everything without names, then combine and choose.", "اعرض كل شيء دون أسماء، ثم ادمج واختر."),
    ],
    experiment: t("Start your next meeting that needs ideas with five silent minutes of writing. Count how many ideas come from people who usually stay quiet.", "ابدأ اجتماعك القادم الذي يحتاج إلى أفكار بخمس دقائق من الكتابة الصامتة، وعُدّ الأفكار التي جاءت ممن يلتزمون الصمت عادة."),
  },
  {
    id: "case:twenty-three-fields",
    skill: "product-thinking.feature-prioritisation",
    level: 4,
    title: t("Twenty-three fields", "ثلاثة وعشرون حقلًا"),
    scene: [
      t("Four in ten people give up halfway through the expense form. The team has met and has a list of ideas: a progress bar, better help text, a help chat, a short video.", "يترك أربعة من كل عشرة موظفين نموذج المصروفات في منتصفه. اجتمع الفريق وخرج بقائمة أفكار: شريط تقدم، ونصوص مساعدة أوضح، ومحادثة دعم، ومقطع فيديو قصير."),
      t("The form has 23 fields. You have one developer for two weeks.", "يحتوي النموذج على 23 حقلًا، ولديك مطوّر واحد لمدة أسبوعين."),
    ],
    ask: t("How good is each choice?", "ما مدى جودة كل خيار؟"),
    responses: [
      r(2, null, t("Add the progress bar and clearer help text beside the difficult fields.", "تضيف شريط التقدم ونصوص مساعدة أوضح بجوار الحقول الصعبة."), t("The form is easier to bear and exactly as long. You've decorated the problem.", "صار النموذج أسهل احتمالًا وبالطول نفسه. لقد زيّنت المشكلة.")),
      r(3, null, t("Send the team back for two more ideas, both of which must take something away.", "تطلب من الفريق فكرتين إضافيتين بشرط أن تحذف كل منهما شيئًا."), t("Every idea on the list added something. This gets the missing kind on the table, though you'll still need to know what's safe to cut.", "كل فكرة في القائمة تضيف شيئًا. هذا يطرح النوع الغائب، وإن كان عليك أن تعرف بعدها ما يمكن حذفه بأمان.")),
      r(1, "push", t("Make the form compulsory within five days, with a reminder to people's managers.", "تجعل النموذج إلزاميًا خلال خمسة أيام مع تذكير لمديري الموظفين."), t("Completion goes up, and so do invented answers. You've moved the pain without reducing it.", "سترتفع نسبة الإكمال ومعها الإجابات المختلقة. لقد نقلت الألم ولم تخففه.")),
      r(4, null, t("Ask finance which of the 23 fields they used last quarter, and remove the rest.", "تسأل الإدارة المالية أي الحقول الـ23 استخدمتها الربع الماضي، وتحذف الباقي."), t("If they used nine, you can delete most of the problem in a day. Nobody has to learn anything new.", "إن كانت قد استخدمت تسعة فبإمكانك حذف معظم المشكلة في يوم، ولن يحتاج أحد إلى تعلم شيء جديد.")),
      r(2, null, t("Add the help chat, so nobody is stuck on their own.", "تضيف محادثة الدعم حتى لا يتعثر أحد وحده."), t("Now a second service exists to support the first one's faults, and someone has to answer it.", "صارت هناك خدمة ثانية لمعالجة عيوب الأولى، وعلى أحد أن يرد عليها.")),
    ],
    belief: {
      common: t("Improving something means adding what's missing.", "تحسين الشيء يعني إضافة ما ينقصه."),
      better: t("Our minds go to additions first, and we often stop there. Taking away is frequently cheaper and better, but it has to be looked for on purpose.", "تتجه أذهاننا إلى الإضافة أولًا، وكثيرًا ما نتوقف عندها. والحذف غالبًا أرخص وأفضل، لكن لا بد من البحث عنه عمدًا."),
    },
    source: {
      cite: "Adams, Converse, Hales & Klotz, “People Systematically Overlook Subtractive Changes”, Nature, 2021",
      kind: "research",
      finding: t("When a university's new president asked for improvements, only 11% of 651 suggestions removed something. In experiments, people subtracted more often when reminded that they could.", "حين طلب رئيس جامعة جديد مقترحات للتحسين، لم يتضمن سوى 11% من 651 مقترحًا حذف شيء ما. وفي التجارب زاد لجوء الناس إلى الحذف حين ذُكّروا بأنه متاح."),
    },
    steps: [
      t("Before choosing, ask: “What could we remove?”", "قبل الاختيار اسأل: «ما الذي يمكن أن نحذفه؟»."),
      t("Find out who uses each part. No name means a candidate to cut.", "اعرف من يستخدم كل جزء، وما ليس له مستخدم مرشّح للحذف."),
      t("Remove it for two weeks and see who notices.", "احذفه لأسبوعين وانظر من سيلاحظ."),
    ],
    experiment: t("Pick one report, meeting or form you own. Remove one part of it this week without announcing it, and see if anyone asks.", "اختر تقريرًا أو اجتماعًا أو نموذجًا تملكه، واحذف جزءًا واحدًا منه هذا الأسبوع دون إعلان، وانظر هل يسأل أحد."),
  },
];
