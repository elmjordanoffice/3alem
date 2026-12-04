import type { Book } from "../types";

/**
 * Ideas from Daniel Kahneman's "Thinking, Fast and Slow" (2011), explained in
 * our own words: the two systems of thought and the predictable mistakes they
 * cause, with ways to catch them at work.
 */
export const thinkingFastAndSlow: Book = {
  id: "thinking-fast-and-slow",
  title: { en: "Thinking, Fast and Slow", ar: "التفكير السريع والبطيء" },
  author: "Daniel Kahneman",
  year: 2011,
  topic: "decide",
  tone: "violet",
  icon: "brain",
  tagline: { en: "Why smart people make predictable mistakes, and how to catch them", ar: "لماذا يقع الأذكياء في أخطاء متوقعة، وكيف تتداركها" },
  bigIdea: {
    en: "Your mind runs on two systems: a fast, intuitive one that does most of the work, and a slow, effortful one that is meant to check it but often doesn't. Most errors of judgement come from trusting the fast system when the slow one should have stepped in.",
    ar: "يعمل عقلك بنظامين: نظام سريع حدسي يتولى معظم العمل، ونظام بطيء متأنٍّ يُفترض أن يراجعه لكنه كثيرًا ما يتكاسل. ومعظم أخطاء الحكم تنشأ حين نثق بالنظام السريع في موقف كان ينبغي أن يتدخل فيه البطيء.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "You're not as rational as you feel. Neither is anyone else.", ar: "لست عقلانيًا بقدر ما تظن، ولا أحد غيرك كذلك." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Daniel Kahneman, a psychologist, won the Nobel Prize in economics for research, much of it with Amos Tversky, on how people judge and decide under uncertainty. This book gathers decades of that work.", ar: "دانيال كانمان عالم نفس نال جائزة نوبل في الاقتصاد عن أبحاث أجرى كثيرًا منها مع عاموس تفيرسكي، تتناول كيف يحكم الناس ويقررون حين يغيب اليقين. ويجمع هذا الكتاب حصيلة عقود من ذلك العمل." } },
    { kind: "steps", title: { en: "Two systems in your head", ar: "نظامان في رأسك" }, steps: [
      { en: "System 1: fast, automatic, effortless. It gives you first impressions.", ar: "النظام الأول: سريع وتلقائي لا يتطلب جهدًا، ويمنحك الانطباع الأول." },
      { en: "System 2: slow, deliberate, tiring. It checks the maths and the logic.", ar: "النظام الثاني: بطيء ومتأنٍّ ومُتعب، ويتحقق من الحساب والمنطق." },
      { en: "Trouble starts when System 1 answers and System 2 simply signs off.", ar: "تبدأ المشكلة حين يجيب الأول ويكتفي الثاني بالموافقة." },
    ] },
    { kind: "rule", text: { en: "Feeling sure isn't the same as being right.", ar: "الشعور باليقين لا يعني أنك على صواب." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "The two systems, anchors, what you don't see, losses that loom large and the planning trap. Each is a mistake you can learn to catch.", ar: "النظامان، والمرساة، وما لا تراه، والخسائر التي تبدو أكبر من حجمها، وفخ التخطيط. كل منها خطأ تستطيع أن تتعلم كيف تتداركه." } },
  ],
  lessons: [
    {
      id: "thinking-fast-and-slow.two-systems",
      title: { en: "Know when to slow down", ar: "اعرف متى تتمهّل" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "System 1 and System 2", ar: "النظام الأول والنظام الثاني" }, title: { en: "A pen and a notebook cost 11 riyals. The notebook costs 10 more than the pen. What does the pen cost?", ar: "قلم ودفتر ثمنهما معًا أحد عشر ريالًا، والدفتر أغلى من القلم بعشرة ريالات. كم ثمن القلم؟" } },
        { kind: "idea", title: { en: "If you said one riyal, you're not alone", ar: "إن كانت إجابتك ريالًا فلست وحدك" }, body: { en: "The answer is half a riyal: the notebook is then 10.5 and the total 11. The quick answer came from System 1, the fast, intuitive mind. Checking it takes System 2, the slow one, and it often doesn't bother.", ar: "الإجابة نصف ريال، فيكون ثمن الدفتر عشرة ريالات ونصفًا والمجموع أحد عشر. أما الإجابة السريعة فجاءت من النظام الأول، العقل السريع الحدسي. والتحقق منها يتطلب النظام الثاني البطيء، وكثيرًا ما يتكاسل." } },
        { kind: "steps", title: { en: "When to call in System 2", ar: "متى تستدعي النظام الثاني" }, steps: [
          { en: "The stakes are high, or the decision is hard to undo.", ar: "حين تكون المخاطر كبيرة، أو يصعب التراجع عن القرار." },
          { en: "The answer came instantly and feels obvious.", ar: "حين تأتي الإجابة فورًا وتبدو بديهية." },
          { en: "You're tired, rushed or upset.", ar: "حين تكون متعبًا أو مستعجلًا أو منزعجًا." },
          { en: "There are numbers involved.", ar: "حين يتعلق الأمر بالأرقام." },
        ] },
        { kind: "script", title: { en: "On a busy afternoon", ar: "في عصر يوم مزدحم" }, lines: [
          { who: "them", text: { en: "Can you approve this invoice? It's the usual supplier.", ar: "هل يمكنك اعتماد هذه الفاتورة؟ إنها من المورد المعتاد." } },
          { who: "you", text: { en: "Give me a minute. The total is higher than last month's. Let me see why first.", ar: "أمهلني دقيقة. الإجمالي أعلى مما كان في الشهر الماضي، دعني أعرف السبب أولًا." } },
        ] },
        { kind: "rule", text: { en: "Let your gut handle the small things. Check it on the big ones.", ar: "دع حدسك يتولى الأمور الصغيرة، وراجعه في الكبيرة." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before you send your next important email or approve a number, pause for ten seconds and ask: what would make this wrong?", ar: "قبل أن ترسل رسالتك المهمة القادمة أو توافق على رقم، توقف عشر ثوانٍ واسأل: ما الذي قد يجعل هذا خطأ؟" } },
      ],
      takeaway: { en: "Your fast mind is usually helpful but often overconfident. When the stakes are high or the answer feels too easy, slow down and check.", ar: "عقلك السريع مفيد غالبًا، لكنه كثيرًا ما يفرط في الثقة. فإذا كانت المخاطر كبيرة أو بدت الإجابة أسهل من اللازم، فتمهّل وتحقق." },
      practice: {
        situation: { en: "At the end of the working week, Majed is asked to approve a supplier's revised contract. It looks like last year's, and he wants to get home.", ar: "في آخر يوم من أسبوع العمل، يُطلب من ماجد اعتماد عقد معدّل لأحد الموردين. يبدو العقد مثل عقد العام الماضي، وماجد يريد العودة إلى بيته." },
        question: { en: "What should Majed do?", ar: "ماذا ينبغي أن يفعل ماجد؟" },
        options: [
          { text: { en: "Approve it. It looks the same as last year's, and after years of these contracts his instinct says it's fine.", ar: "يعتمده، فهو يبدو مطابقًا لعقد العام الماضي، وحدسه بعد سنوات من هذه العقود يقول إنه سليم." }, correct: false, why: { en: "\"Looks the same\" is System 1 talking, and a tired mind is at its worst at spotting changes.", ar: "عبارة «يبدو مطابقًا» صوت النظام الأول، والعقل المتعب في أسوأ حالاته حين يتعلق الأمر برصد التغييرات." } },
          { text: { en: "Ask a colleague he trusts to look it over, and approve it if they say it looks okay.", ar: "يطلب من زميل يثق به أن يلقي نظرة على العقد، ويعتمده إن قال إنه يبدو سليمًا." }, correct: false, why: { en: "A quick glance from someone else is still fast thinking, just borrowed.", ar: "نظرة سريعة من شخص آخر تبقى تفكيرًا سريعًا، وإن كان مستعارًا." } },
          { text: { en: "Ask for the changes to be highlighted, and review them first thing next week.", ar: "يطلب إبراز التعديلات، ويراجعها أول ما يبدأ الأسبوع التالي." }, correct: true, why: { en: "A big, binding decision deserves System 2, and it works better when he's fresh and knows where to look.", ar: "القرار الكبير الملزم يستحق النظام الثاني، وهذا النظام يؤدي عمله على نحو أفضل حين يكون ذهن ماجد صافيًا ويعرف أين ينظر." } },
        ],
      },
    },
    {
      id: "thinking-fast-and-slow.anchoring",
      title: { en: "Beware the first number", ar: "احذر الرقم الأول" },
      goals: ["decide", "negotiate"],
      roles: ["sales", "founder", "freelancer", "hr"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Anchoring", ar: "تأثير المرساة" }, title: { en: "The first number you hear drags every estimate after it, even if it's random.", ar: "أول رقم تسمعه يجرّ كل تقديراتك من بعده، حتى لو كان عشوائيًا." } },
        { kind: "script", title: { en: "How an anchor sneaks in", ar: "كيف تتسلل المرساة" }, lines: [
          { who: "them", text: { en: "Projects like this usually cost around 400,000 riyals. What's your estimate?", ar: "تكلّف المشاريع المماثلة عادة نحو أربعمئة ألف ريال. ما تقديرك؟" } },
          { who: "you", text: { en: "Probably around 350,000.", ar: "ربما نحو ثلاثمئة وخمسين ألفًا." } },
          { who: "them", text: { en: "Interesting. Our own costing came to 200,000.", ar: "مثير للاهتمام، فحسابنا الداخلي بلغ مئتي ألف." } },
        ] },
        { kind: "idea", title: { en: "Why anchors work", ar: "لماذا تنجح المرساة" }, body: { en: "When you estimate, you start from whatever number is in front of you and adjust, but rarely far enough. Kahneman showed that even numbers everyone knows are random still pull judgements toward them.", ar: "حين تقدّر شيئًا تبدأ من أي رقم أمامك ثم تعدّل، لكنك نادرًا ما تعدّل بما يكفي. وقد بيّن كانمان أن الأرقام التي يعرف الجميع أنها عشوائية تجذب الأحكام نحوها أيضًا." } },
        { kind: "steps", title: { en: "How to resist an anchor", ar: "كيف تقاوم المرساة" }, steps: [
          { en: "Make your own estimate before you hear anyone else's.", ar: "كوّن تقديرك قبل أن تسمع تقدير غيرك." },
          { en: "When a number lands, ask where it came from.", ar: "حين يُطرح رقم، اسأل من أين جاء." },
          { en: "Argue the opposite: list reasons it could be far off.", ar: "فكّر في العكس، وعدّد أسبابًا قد تجعله بعيدًا عن الصواب." },
          { en: "In a negotiation, consider putting the first fair number down yourself.", ar: "في التفاوض، فكّر في أن تطرح أنت أول رقم منصف." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next estimate or budget discussion, write your number down before anyone speaks. Then compare it with the figure the group settles on.", ar: "في نقاشك القادم عن التقديرات أو الميزانية، اكتب رقمك قبل أن يتكلم أحد، ثم قارنه بالرقم الذي يستقر عليه الفريق." } },
      ],
      takeaway: { en: "The first number sets the frame for everything after it. Form your own estimate first, and ask where any anchor came from.", ar: "الرقم الأول يرسم الإطار لكل ما بعده. كوّن تقديرك أولًا، واسأل عن مصدر أي رقم يُطرح." },
      practice: {
        situation: { en: "Reem is hiring a designer. When she asks about salary expectations, the candidate names a figure far above the budget for the role.", ar: "توظّف ريم مصممة جديدة، وحين سألت إحدى المرشحات عن راتبها المتوقع، ذكرت المرشحة رقمًا يفوق ميزانية الوظيفة بكثير." },
        question: { en: "What should Reem do next?", ar: "ماذا ينبغي أن تفعل ريم بعد ذلك؟" },
        options: [
          { text: { en: "Offer a little below the candidate's number, so she stays interested and the gap doesn't put her off.", ar: "تعرض رقمًا أقل بقليل من رقم المرشحة، لتحافظ على اهتمامها ولا تنفّرها الفجوة بين الرقمين." }, correct: false, why: { en: "That lets the candidate's figure become the anchor and pulls the offer away from the real budget.", ar: "هكذا يصبح رقم المرشحة هو المرساة، ويبتعد العرض عن الميزانية الفعلية." } },
          { text: { en: "Acknowledge the figure, then set out the role's range from market data, not from her number.", ar: "تتلقى الرقم بهدوء، ثم تعرض نطاق راتب الوظيفة وفق بيانات السوق، لا انطلاقًا منه." }, correct: true, why: { en: "Resetting the conversation around her own evidence stops the first number from setting the frame.", ar: "إعادة الحديث إلى أدلتها هي تمنع الرقم الأول من رسم الإطار." } },
          { text: { en: "Split the difference between the budget and the candidate's ask, so both sides feel they've met halfway.", ar: "تقسم الفرق بين الميزانية وطلب المرشحة، فيشعر كل طرف بأنه تنازل بقدر ما تنازل الآخر." }, correct: false, why: { en: "Meeting in the middle still treats an extreme anchor as a fair starting point.", ar: "الالتقاء في المنتصف يعامل المرساة المتطرفة كأنها نقطة انطلاق منصفة." } },
        ],
      },
    },
    {
      id: "thinking-fast-and-slow.what-you-see",
      title: { en: "What you see isn't all there is", ar: "ما تراه ليس كل شيء" },
      goals: ["decide"],
      roles: ["manager", "hr", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "What you see is all there is", ar: "ما تراه هو كل ما هناك" }, title: { en: "Your mind builds a confident story from whatever it has, and never asks what's missing.", ar: "يبني عقلك قصة واثقة مما يتوفر لديه، ولا يسأل أبدًا عمّا ينقصها." } },
        { kind: "idea", title: { en: "A story from scraps", ar: "قصة من فتات المعلومات" }, body: { en: "Kahneman's name for it is WYSIATI: what you see is all there is. System 1 makes the best story it can from the facts at hand, and the less you know, the easier a neat story is. Confidence comes from coherence, not completeness.", ar: "يسمّي كانمان هذه الظاهرة «ما تراه هو كل ما هناك». يصنع النظام الأول أفضل قصة ممكنة مما بين يديه، وكلما قلّت معرفتك سهُل بناء قصة متماسكة. فالثقة تنبع من تماسك القصة لا من اكتمالها." } },
        { kind: "contrast", title: { en: "After a strong interview", ar: "بعد مقابلة لافتة" }, avoid: { en: "\"Ahmed was brilliant in the interview. Let's hire him.\" One impressive hour becomes the whole story.", ar: "«كان أحمد رائعًا في المقابلة، لنوظّفه». ساعة واحدة مبهرة تصبح القصة كلها." }, instead: { en: "\"He interviewed well. What don't we know yet? Let's speak to people he's worked with and see a work sample.\"", ar: "«أجاد في المقابلة، فما الذي لا نعرفه بعد؟ لنسأل من عملوا معه، ونطّلع على نموذج من عمله»." } },
        { kind: "steps", title: { en: "Look for the missing piece", ar: "ابحث عن القطعة الناقصة" }, steps: [
          { en: "Before deciding, ask: what would I need to know to change my mind?", ar: "قبل أن تقرر، اسأل: ما الذي أحتاج إلى معرفته لأغيّر رأيي؟" },
          { en: "Ask who hasn't been heard: the quiet colleague, the other team, the customer.", ar: "اسأل عمّن لم يُسمع صوته: الزميل الهادئ، أو الفريق الآخر، أو العميل." },
          { en: "Be most careful when the story feels perfectly neat.", ar: "كن أشد حذرًا حين تبدو القصة مرتبة تمامًا." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Take one conclusion you've reached this week. Write down two facts you don't have that could overturn it, and go and find one of them.", ar: "خذ استنتاجًا وصلت إليه هذا الأسبوع، واكتب حقيقتين لا تملكهما قد تقلبانه، ثم ابحث عن إحداهما." } },
      ],
      takeaway: { en: "A confident story isn't necessarily a complete one. Before deciding, ask what you don't know and who you haven't heard from.", ar: "القصة الواثقة ليست بالضرورة قصة كاملة. قبل أن تقرر، اسأل عمّا لا تعرفه وعمّن لم تسمع منه." },
      practice: {
        situation: { en: "A customer complains loudly on social media about your app. Your manager, Hussein, says: \"Customers hate the new design. We need to roll it back.\"", ar: "يشتكي عميل بصوت عالٍ على وسائل التواصل من تطبيقكم، فيقول مديرك حسين: «العملاء يكرهون التصميم الجديد، وعلينا التراجع عنه»." },
        question: { en: "What's the best response?", ar: "ما أفضل رد؟" },
        options: [
          { text: { en: "\"Before we decide, let's look at the usage data and a wider sample of feedback.\"", ar: "«قبل أن نقرر، لنراجع بيانات الاستخدام وعينة أوسع من الآراء»." }, correct: true, why: { en: "One vivid complaint is a story, not the full picture, and the missing data could point either way.", ar: "الشكوى الصاخبة الواحدة قصة لا صورة كاملة، والبيانات الناقصة قد تشير إلى أي اتجاه." } },
          { text: { en: "\"You're right, that complaint was harsh and it's being shared everywhere. Let's roll back today.\"", ar: "«معك حق، كانت الشكوى قاسية وهي تنتشر في كل مكان، فلنتراجع عن التصميم اليوم»." }, correct: false, why: { en: "A single loud voice is easy to see, but it isn't your whole customer base.", ar: "يسهل أن ترى صوتًا واحدًا عاليًا، لكنه لا يمثل جميع عملائك." } },
          { text: { en: "\"One complaint doesn't matter. Let's ignore it.\"", ar: "«شكوى واحدة لا تهم، لنتجاهلها»." }, correct: false, why: { en: "Dismissing it is jumping to a conclusion too; the point is to look for what you can't see yet.", ar: "تجاهلها قفز إلى استنتاج أيضًا، والمطلوب أن تبحث عمّا لا تراه بعد." } },
        ],
      },
    },
    {
      id: "thinking-fast-and-slow.loss-aversion",
      title: { en: "Losses loom larger", ar: "الخسارة تبدو أكبر" },
      goals: ["decide", "influence"],
      roles: ["manager", "sales", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Loss aversion", ar: "النفور من الخسارة" }, title: { en: "Losing 1,000 riyals hurts more than finding 1,000 feels good. That gap shapes your choices.", ar: "خسارة ألف ريال تؤلمك أكثر مما يسعدك العثور على ألف ريال، وهذا الفارق يوجّه قراراتك." } },
        { kind: "idea", title: { en: "Why we cling to what we have", ar: "لماذا نتمسك بما لدينا" }, body: { en: "Kahneman and Tversky found that losses weigh more than equal gains. So we resist change, hold on to failing projects and turn down fair bets, because giving something up hurts more than gaining feels good.", ar: "وجد كانمان وتفيرسكي أن الخسارة أثقل وطأة من مكسب يساويها. لذلك نقاوم التغيير، ونتمسك بمشاريع متعثرة، ونرفض رهانات منصفة، لأن التخلي عن شيء يؤلمنا أكثر مما يسعدنا الكسب." } },
        { kind: "script", title: { en: "Proposing a change to your team", ar: "حين تقترح تغييرًا على فريقك" }, lines: [
          { who: "them", text: { en: "The new system means losing the reports we've used for years.", ar: "النظام الجديد يعني أن نخسر التقارير التي اعتدناها منذ سنوات." } },
          { who: "you", text: { en: "I get it. The old reports stay available for six months. What you'd really lose is the two days a month you spend building them by hand.", ar: "أفهمك. ستبقى التقارير القديمة متاحة ستة أشهر، وما ستخسره فعلًا هو يومان تقضيهما كل شهر في إعدادها يدويًا." } },
        ] },
        { kind: "contrast", title: { en: "Is the loss doing the talking?", ar: "هل الخسارة هي التي تتكلم؟" }, avoid: { en: "Keeping a failing project alive because of the money already spent on it.", ar: "أن تُبقي مشروعًا متعثرًا حيًّا بسبب المال الذي أُنفق عليه." }, instead: { en: "Asking: if we were starting today, with nothing spent, would we choose this?", ar: "أن تسأل: لو بدأنا اليوم دون أن ننفق شيئًا، هل كنا سنختار هذا؟" } },
        { kind: "rule", text: { en: "Judge an option by what lies ahead, not by what you've already put in.", ar: "احكم على الخيار بما ينتظرك، لا بما أنفقته عليه." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick one thing you're holding on to at work: a project, a tool, a habit. Ask whether you'd choose it again today if you didn't already have it.", ar: "اختر شيئًا تتمسك به في عملك، مشروعًا أو أداة أو عادة، واسأل نفسك: لو لم يكن لديّ، هل كنت سأختاره اليوم؟" } },
      ],
      takeaway: { en: "Losses feel bigger than equal gains, so we hold on too long. Judge choices by what lies ahead, and present change honestly: what people keep and what they gain.", ar: "تبدو الخسارة أكبر من مكسب يساويها، فنتمسك بالأشياء أطول مما ينبغي. احكم على خياراتك بما ينتظرك، واعرض التغيير بصدق: ما يحتفظ به الناس وما يكسبونه." },
      practice: {
        situation: { en: "Your team has spent eight months and a large budget on a new booking platform. Testing now shows customers prefer a cheaper off-the-shelf tool.", ar: "أمضى فريقك ثمانية أشهر وأنفق ميزانية كبيرة على منصة حجز جديدة، ثم أظهرت الاختبارات أن العملاء يفضّلون أداة جاهزة أرخص." },
        question: { en: "Which reasoning is sound?", ar: "أي تفكير هو السليم؟" },
        options: [
          { text: { en: "\"We've invested too much to walk away now.\"", ar: "«استثمرنا كثيرًا، ولا يمكننا التراجع الآن»." }, correct: false, why: { en: "The money is spent either way; loss aversion is making a sunk cost feel like a reason.", ar: "المال أُنفق في الحالتين، والنفور من الخسارة يجعل التكلفة الغارقة تبدو سببًا للاستمرار." } },
          { text: { en: "\"Let's keep both running for a year and see which one customers use more.\"", ar: "«لنشغّل الاثنين عامًا ونرى أيهما يفضّله العملاء»." }, correct: false, why: { en: "Putting off the decision feels safer, but it doubles the cost just to avoid admitting a loss.", ar: "تأجيل القرار يبدو أكثر أمانًا، لكنه يضاعف الكلفة هربًا من الاعتراف بالخسارة." } },
          { text: { en: "\"If we were starting from scratch today, which would we pick? Let's go with that.\"", ar: "«لو بدأنا من الصفر اليوم، فأي خيار سنختار؟ لنمضِ فيه»." }, correct: true, why: { en: "It judges the options by future costs and benefits, not by what has already been spent.", ar: "يحكم على الخيارين بالكلفة والفائدة في المستقبل، لا بما أُنفق بالفعل." } },
        ],
      },
    },
    {
      id: "thinking-fast-and-slow.outside-view",
      title: { en: "Take the outside view", ar: "انظر من الخارج" },
      goals: ["decide", "lead"],
      roles: ["manager", "engineer", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "The planning fallacy", ar: "مغالطة التخطيط" }, title: { en: "Every plan looks realistic from the inside. That's the problem.", ar: "كل خطة تبدو واقعية من الداخل، وهنا تكمن المشكلة." } },
        { kind: "contrast", title: { en: "Two ways to estimate", ar: "طريقتان للتقدير" }, avoid: { en: "The inside view: picturing your plan step by step and adding up the steps.", ar: "النظرة من الداخل: أن تتخيل خطتك خطوة خطوة ثم تجمع مدد الخطوات." }, instead: { en: "The outside view: asking how long projects like this usually take, then adjusting.", ar: "النظرة من الخارج: أن تسأل كم تستغرق المشاريع المماثلة عادة، ثم تعدّل." } },
        { kind: "idea", title: { en: "Why we underestimate", ar: "لماذا نقلل من تقديراتنا" }, body: { en: "Kahneman calls it the planning fallacy: we picture the best case and forget the delays, sick days and surprises that hit almost every project. Starting from how similar projects actually went corrects much of that optimism.", ar: "يسمّي كانمان ذلك «مغالطة التخطيط»: نتخيل أفضل الاحتمالات وننسى التأخير والإجازات المرضية والمفاجآت التي تصيب كل مشروع تقريبًا. والانطلاق مما حدث فعلًا في مشاريع مماثلة يصحح كثيرًا من هذا التفاؤل." } },
        { kind: "steps", title: { en: "Estimate from the outside in", ar: "قدّر من الخارج إلى الداخل" }, steps: [
          { en: "Find three or more similar past projects.", ar: "ابحث عن ثلاثة مشاريع سابقة مماثلة أو أكثر." },
          { en: "Note how long they really took, not how long they were planned to take.", ar: "سجّل كم استغرقت فعلًا، لا كم كان مخططًا لها." },
          { en: "Start from that, then adjust only for what's truly different.", ar: "انطلق من ذلك، ثم لا تعدّل إلا بحسب ما يختلف فعلًا." },
          { en: "Imagine it's a year from now and the project failed. Ask why.", ar: "تخيّل أن عامًا قد مضى وأن المشروع فشل، واسأل: لماذا؟" },
        ] },
        { kind: "script", title: { en: "Setting a deadline", ar: "تحديد موعد التسليم" }, lines: [
          { who: "them", text: { en: "We can launch the new website in six weeks.", ar: "نستطيع إطلاق الموقع الجديد خلال ستة أسابيع." } },
          { who: "you", text: { en: "How long did our last two website projects take?", ar: "كم استغرق آخر مشروعين لدينا لتطوير المواقع؟" } },
          { who: "them", text: { en: "…About four months each.", ar: "…نحو أربعة أشهر لكل منهما." } },
          { who: "you", text: { en: "Then let's plan for three to four months, and celebrate if we finish early.", ar: "إذن لنخطط لثلاثة أشهر أو أربعة، ونحتفل إن أنهينا مبكرًا." } },
        ] },
        { kind: "apply", title: { en: "Before your next deadline", ar: "قبل موعدك القادم" }, body: { en: "Before you commit to a date, find one similar past project and check how long it really took. Use that as your starting point.", ar: "قبل أن تلتزم بموعد، ابحث عن مشروع سابق مماثل وتحقق كم استغرق فعلًا، واجعل ذلك نقطة انطلاقك." } },
      ],
      takeaway: { en: "Plans built from the inside are almost always too optimistic. Start from how long similar projects really took, then adjust.", ar: "الخطط المبنية من الداخل متفائلة أكثر من اللازم في الغالب. انطلق من المدة التي استغرقتها مشاريع مماثلة فعلًا، ثم عدّل." },
      practice: {
        situation: { en: "Salma's team must estimate a system upgrade. Everyone agrees it's simple: three weeks. The last two upgrades each took about three months.", ar: "على فريق سلمى تقدير مدة تحديث أحد الأنظمة، ويتفق الجميع على أنه بسيط: ثلاثة أسابيع. لكن كلًّا من آخر تحديثين استغرق نحو ثلاثة أشهر." },
        question: { en: "What estimate should Salma give?", ar: "ما التقدير الذي ينبغي أن تقدمه سلمى؟" },
        options: [
          { text: { en: "Three weeks. This upgrade really is simpler than the last two, and the team doing it knows it best.", ar: "ثلاثة أسابيع، فهذا التحديث أبسط حقًا من سابقيه، والفريق الذي سينفذه أدرى به." }, correct: false, why: { en: "Every team feels its project is the simple one; that's the inside view at work.", ar: "كل فريق يشعر بأن مشروعه هو البسيط، وهذه هي النظرة من الداخل بعينها." } },
          { text: { en: "Start from about three months, then adjust only for differences she can name.", ar: "تنطلق من نحو ثلاثة أشهر، ثم لا تعدّل إلا بحسب فروق تستطيع تحديدها." }, correct: true, why: { en: "The record of similar projects is the best starting point, and specific differences can then refine it.", ar: "سجل المشاريع المماثلة أفضل نقطة انطلاق، ثم تأتي الفروق المحددة لتصقل التقدير." } },
          { text: { en: "Six weeks: double the team's guess to be safe.", ar: "ستة أسابيع، أي ضعف تقدير الفريق احتياطًا." }, correct: false, why: { en: "Padding the inside view still ignores what actually happened last time.", ar: "إضافة هامش إلى النظرة من الداخل تظل تجاهلًا لما حدث فعلًا في المرة السابقة." } },
        ],
      },
    },
  ],
};
