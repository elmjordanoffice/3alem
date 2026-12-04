import type { Book } from "../types";

/**
 * Ideas from Dale Carnegie's "How to Win Friends and Influence People"
 * (1936), explained in our own words.
 */
export const howToWinFriends: Book = {
  id: "how-to-win-friends",
  title: { en: "How to Win Friends and Influence People", ar: "كيف تكسب الأصدقاء وتؤثر في الناس" },
  author: "Dale Carnegie",
  year: 1936,
  topic: "communicate",
  tone: "teal",
  icon: "users",
  tagline: { en: "The classic guide to getting along with people", ar: "الدليل الكلاسيكي لحسن التعامل مع الناس" },
  bigIdea: {
    en: "People act from feelings and pride far more than from logic. Carnegie argues that you win cooperation not by arguing or criticising, but by taking a sincere interest in others, appreciating them honestly and seeing things from their side.",
    ar: "يتصرف الناس بدافع المشاعر والكرامة أكثر مما يتصرفون بدافع المنطق. ويرى كارنيجي أنك تكسب تعاونهم لا بالجدال والانتقاد، بل بالاهتمام الصادق بهم، وتقديرهم بأمانة، ورؤية الأمور من زاويتهم.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "You can't argue people into liking you. You can make them feel valued.", ar: "لن تجعل الناس يحبونك بالجدال، لكنك تستطيع أن تُشعرهم بقيمتهم." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Dale Carnegie taught evening courses in public speaking and dealing with people to working adults in New York. The book grew out of what worked, and what didn't, for his students.", ar: "درّس ديل كارنيجي دورات مسائية في الخطابة وفن التعامل مع الناس للموظفين في نيويورك، ووُلد الكتاب مما نجح مع طلابه وما لم ينجح." } },
    { kind: "steps", title: { en: "His approach in three ideas", ar: "منهجه في ثلاث أفكار" }, steps: [
      { en: "Don't criticise. Appreciate honestly.", ar: "لا تنتقد، بل قدّر بصدق." },
      { en: "Be genuinely interested in other people.", ar: "اهتم بالآخرين اهتمامًا حقيقيًا." },
      { en: "See things from their side before you ask for anything.", ar: "انظر إلى الأمور من زاويتهم قبل أن تطلب أي شيء." },
    ] },
    { kind: "rule", text: { en: "It only works if you mean it. People can tell flattery from respect.", ar: "لا ينجح هذا إلا إن كنت صادقًا، فالناس يميزون التملق من الاحترام." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Honest appreciation, their wants, genuine interest, avoiding arguments and asking instead of ordering. Scroll to learn each one, then try it in practice.", ar: "التقدير الصادق، ورغبات الآخرين، والاهتمام الحقيقي، وتجنّب الجدال، والسؤال بدل الأمر. تابع التصفح لتتعلم كلًّا منها، ثم جربه في التمرين." } },
  ],
  lessons: [
    {
      id: "how-to-win-friends.appreciate",
      title: { en: "Appreciate, don't criticise", ar: "قدّر ولا تنتقد" },
      goals: ["communicate", "lead"],
      roles: ["manager", "hr", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Honest appreciation", ar: "التقدير الصادق" }, title: { en: "Criticism makes people defend themselves. Honest appreciation makes them want to do better.", ar: "الانتقاد يدفع الناس إلى الدفاع عن أنفسهم، والتقدير الصادق يدفعهم إلى الأفضل." } },
        { kind: "idea", title: { en: "Why criticism backfires", ar: "لماذا ينقلب الانتقاد عليك" }, body: { en: "Criticism hurts pride, so people justify what they did instead of changing it. Most believe they had good reasons. Try to understand those reasons first.", ar: "الانتقاد يجرح الكرامة، فيبرر الناس ما فعلوه بدل أن يغيّروه. ومعظمهم يرون أن لديهم أسبابًا وجيهة، فحاول أن تفهم هذه الأسباب أولًا." } },
        { kind: "contrast", title: { en: "Appreciation, not flattery", ar: "تقدير لا تملّق" }, avoid: { en: "\"You're a genius!\" Vague praise sounds cheap and is quickly forgotten.", ar: "«أنت عبقري!». مديح مبهم يبدو رخيصًا ويُنسى سريعًا." }, instead: { en: "\"The way you cleaned up that client data saved us a week.\" Specific, sincere and about them.", ar: "«طريقتك في تنظيم بيانات العميل وفّرت علينا أسبوعًا». تقدير محدد وصادق ويخصه هو." } },
        { kind: "steps", title: { en: "How to appreciate well", ar: "كيف تقدّر كما ينبغي" }, steps: [
          { en: "Notice the real effort, not just the result.", ar: "التفت إلى الجهد الحقيقي، لا إلى النتيجة وحدها." },
          { en: "Name it specifically, and say why it mattered.", ar: "سمِّه بدقة، وقل لماذا كان مهمًا." },
          { en: "Say it soon, and expect nothing back.", ar: "قله سريعًا، ولا تنتظر مقابلًا." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Tell one colleague exactly what they did well and why it helped. Make it so specific it couldn't be about anyone else.", ar: "أخبر اليوم زميلًا واحدًا بما أحسنه بالتحديد ولماذا أفاد، واجعل كلامك دقيقًا حتى لا يصلح لأحد غيره." } },
      ],
      takeaway: { en: "Skip the criticism and look for something real to appreciate. Specific, sincere praise changes behaviour; blame only hardens it.", ar: "تجنّب الانتقاد وابحث عن شيء حقيقي تقدّره. المديح المحدد الصادق يغيّر السلوك، أما اللوم فيرسّخه." },
      practice: {
        situation: { en: "Hassan, a junior analyst, sent a report with sharp analysis but several formatting errors. His manager, Noura, is annoyed.", ar: "أرسل حسن، وهو محلل مبتدئ، تقريرًا فيه تحليل دقيق وأخطاء عدة في التنسيق، ومديرته نورة منزعجة." },
        question: { en: "How should Noura respond?", ar: "كيف ترد نورة؟" },
        options: [
          { text: { en: "\"This is sloppy. Please check your formatting and spelling before you send anything to me.\"", ar: "«هذا عمل مهمل يا حسن، راجع التنسيق والإملاء قبل أن ترسل إليّ أي شيء من فضلك»." }, correct: false, why: { en: "Blunt criticism wounds his pride; he'll defend himself and may hide mistakes next time.", ar: "الانتقاد الجاف يجرح كرامته، فيدافع عن نفسه وقد يخفي أخطاءه في المرة القادمة." } },
          { text: { en: "\"Great job, Hassan, really amazing work!\" Then she quietly fixes the errors herself before it goes out.", ar: "«عمل رائع يا حسن، مدهش حقًا!». ثم تصلح الأخطاء بنفسها بهدوء قبل أن يُرسل التقرير." }, correct: false, why: { en: "Vague praise isn't honest, and he never learns what to improve.", ar: "المديح المبهم ليس صادقًا، ولن يعرف حسن ما الذي عليه تحسينه." } },
          { text: { en: "\"Your churn analysis is sharp. Let's tidy the formatting together so it matches.\"", ar: "«تحليلك لأرقام فقدان العملاء دقيق. لنرتّب التنسيق معًا ليكون في مستواه»." }, correct: true, why: { en: "Specific, honest appreciation opens the door, so the correction lands as help, not attack.", ar: "التقدير المحدد الصادق يفتح الباب، فيصل التصحيح مساعدةً لا هجومًا." } },
        ],
      },
    },
    {
      id: "how-to-win-friends.their-wants",
      title: { en: "Talk about what they want", ar: "تحدّث عمّا يريده هو" },
      goals: ["influence", "communicate"],
      roles: ["sales", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Their point of view", ar: "زاوية الطرف الآخر" }, title: { en: "Nobody cares much about what you want. They care about what they want. Start there.", ar: "لا يهتم أحد كثيرًا بما تريده أنت، بل بما يريده هو. فابدأ من هناك." } },
        { kind: "idea", title: { en: "Bait the hook for the fish", ar: "اختر الطُّعم الذي تحبه السمكة" }, body: { en: "You may love kunafa, but you'd bait a hook with what the fish likes. People are the same: to move someone, show how your idea gets them something they want.", ar: "قد تحب الكنافة، لكنك تضع في الصنارة ما تحبه السمكة. والناس كذلك: لتحرّك أحدهم، بيّن له كيف تحقق فكرتك شيئًا يريده هو." } },
        { kind: "script", title: { en: "Asking for budget", ar: "عند طلب ميزانية" }, lines: [
          { who: "them", text: { en: "Why should I fund another tool this year?", ar: "لماذا أموّل أداة أخرى هذا العام؟" } },
          { who: "you", text: { en: "You said the board wants a faster month-end close. In our pilot, this tool cut it from ten days to six.", ar: "ذكرتَ أن مجلس الإدارة يريد إقفالًا أسرع لحسابات نهاية الشهر. وفي التجربة الأولية اختصرت هذه الأداة المدة من عشرة أيام إلى ستة." } },
          { who: "them", text: { en: "Six days? That would make my next board update a lot easier.", ar: "ستة أيام؟ هذا سيسهّل عرضي القادم أمام المجلس كثيرًا." } },
        ] },
        { kind: "rule", text: { en: "Before any request, ask yourself: why would they want this?", ar: "قبل أي طلب، اسأل نفسك: لماذا قد يريد هو هذا؟" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Rewrite the first line of your next request so it opens with something the other person wants, not something you need.", ar: "أعد صياغة السطر الأول من طلبك القادم ليبدأ بشيء يريده الطرف الآخر، لا بشيء تحتاج إليه أنت." } },
      ],
      takeaway: { en: "Frame every request around what the other person wants. Their goals open doors that your needs can't.", ar: "اربط كل طلب بما يريده الطرف الآخر، فأهدافه تفتح أبوابًا لا تفتحها احتياجاتك." },
      practice: {
        situation: { en: "Omar wants the sales director to approve a new CRM for his team. She has said she's worried about hitting this quarter's target.", ar: "يريد عمر أن توافق مديرة المبيعات على نظام جديد لإدارة العملاء لفريقه، وقد عبّرت المديرة عن قلقها من ألا يبلغ الفريق هدف هذا الربع." },
        question: { en: "How should Omar open?", ar: "كيف يبدأ عمر حديثه؟" },
        options: [
          { text: { en: "\"This could help your team close more deals before the quarter ends. Can I show you how?\"", ar: "«قد يساعد هذا فريقك على إتمام صفقات أكثر قبل نهاية الربع. هل أريك كيف؟»" }, correct: true, why: { en: "It starts from her goal, the target, so she has a reason to listen.", ar: "يبدأ من هدفها، أي هدف الربع، فيصبح لديها سبب للإصغاء." } },
          { text: { en: "\"My team has been struggling with the old system for months, losing hours every week. We really need this.\"", ar: "«يعاني فريقي من النظام القديم منذ أشهر ويخسر ساعات كل أسبوع، ونحتاج إلى هذا فعلًا»." }, correct: false, why: { en: "It's all about Omar's needs, which aren't her priority right now.", ar: "الكلام كله عن احتياجات عمر، وهي ليست من أولوياتها الآن." } },
          { text: { en: "\"It has forty features and connects to everything we use.\"", ar: "«فيه أربعون ميزة ويتكامل مع كل ما نستخدمه»." }, correct: false, why: { en: "Features don't tell her why she should care; the outcomes she wants would.", ar: "الميزات لا تخبرها لماذا يهمها الأمر، أما النتائج التي تريدها فتخبرها." } },
        ],
      },
    },
    {
      id: "how-to-win-friends.interest",
      title: { en: "Be interested, not interesting", ar: "اهتم بهم بدل أن تبهرهم" },
      goals: ["communicate", "influence"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Genuine interest", ar: "الاهتمام الحقيقي" }, title: { en: "You'll win more people by being interested in them than by trying to impress them.", ar: "ستكسب الناس باهتمامك بهم أكثر مما تكسبهم بمحاولة إبهارهم." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Most people's favourite subject is themselves. When you listen closely and ask about their world, they leave feeling good about the conversation, and about you.", ar: "لا موضوع أحب إلى معظم الناس من أنفسهم. وحين تصغي إليهم بانتباه وتسألهم عن عالمهم، يخرجون راضين عن الحديث، وعنك." } },
        { kind: "steps", title: { en: "Three habits", ar: "ثلاث عادات" }, steps: [
          { en: "Use their name: learn it, say it, remember it.", ar: "نادِه باسمه: تعلّمه وردّده وتذكّره." },
          { en: "Ask about what they care about, then follow up on the answer.", ar: "اسأله عمّا يهمه، ثم تابع ما يقوله." },
          { en: "Listen to the end before you share your own story.", ar: "أصغِ حتى النهاية قبل أن تروي قصتك أنت." },
        ] },
        { kind: "rule", text: { en: "Listen well, and people will remember you as a great conversationalist.", ar: "أحسِن الإصغاء، وسيتذكرك الناس محدّثًا بارعًا." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "When you next meet someone new, learn their name, use it twice, and ask one follow-up question about something they mention.", ar: "حين تلتقي شخصًا جديدًا في المرة القادمة، احفظ اسمه وردّده مرتين، واطرح سؤال متابعة واحدًا عن شيء ذكره." } },
      ],
      takeaway: { en: "Take a real interest in people: use their name, ask about their world and listen. It wins more than any clever pitch.", ar: "اهتم بالناس حقًا: نادِهم بأسمائهم، واسألهم عن عالمهم، وأصغِ إليهم. هذا يكسبهم أكثر من أي عرض بارع." },
      practice: {
        situation: { en: "At a client dinner, Tariq sits next to a procurement manager he's never met. He has a great story about how his company won an award.", ar: "في عشاء مع العملاء، يجلس طارق بجوار مدير مشتريات لم يلتقِ به من قبل، ولديه قصة رائعة عن فوز شركته بجائزة." },
        question: { en: "What's the best way to build the relationship?", ar: "ما أفضل طريقة لبناء العلاقة؟" },
        options: [
          { text: { en: "Open with the award story to make a strong first impression.", ar: "يبدأ بقصة الجائزة ليترك لدى الرجل انطباعًا أوليًا قويًا." }, correct: false, why: { en: "Leading with himself impresses for a moment but tells him nothing about the manager.", ar: "البدء بنفسه يبهر لحظة، لكنه لا يعرّفه بشيء عن الرجل." } },
          { text: { en: "Ask how he got into procurement, listen and follow up, and use his name.", ar: "يسأله كيف بدأ العمل في المشتريات، ويصغي ويتابع، ويناديه باسمه." }, correct: true, why: { en: "Genuine interest makes the manager feel valued, and Tariq learns what matters to him.", ar: "الاهتمام الحقيقي يُشعر الرجل بقيمته، ويعرف طارق ما يهمه." } },
          { text: { en: "Keep it professional and talk only about the contract.", ar: "يلتزم بالرسمية ولا يتحدث إلا عن العقد." }, correct: false, why: { en: "Skipping the person for the deal misses the relationship that makes deals easier.", ar: "تجاوز الشخص إلى الصفقة يضيّع العلاقة التي تسهّل الصفقات." } },
        ],
      },
    },
    {
      id: "how-to-win-friends.avoid-arguments",
      title: { en: "Don't win the argument", ar: "لا تسعَ إلى الفوز في الجدال" },
      goals: ["communicate", "influence"],
      roles: ["engineer", "manager", "sales"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Avoid arguments", ar: "تجنّب الجدال" }, title: { en: "Win an argument and you still lose: the other person resents you and keeps their opinion.", ar: "إن فزت في الجدال فقد خسرت: يستاء منك الآخر ويبقى على رأيه." } },
        { kind: "idea", title: { en: "Why arguing fails", ar: "لماذا يفشل الجدال" }, body: { en: "Proving someone wrong hurts their pride, so they dig in. Even if you're right, they walk away feeling defeated, not persuaded.", ar: "حين تثبت خطأ أحدهم تجرح كبرياءه فيتمسك برأيه. وحتى لو كنت محقًا، سينصرف شاعرًا بالهزيمة لا بالاقتناع." } },
        { kind: "contrast", title: { en: "Respect the opinion", ar: "احترم الرأي" }, avoid: { en: "\"You're wrong, and here's why.\"", ar: "«أنت مخطئ، وإليك السبب»." }, instead: { en: "\"I might be missing something here. Can we go through the numbers together?\"", ar: "«ربما فاتني شيء هنا. هل نراجع الأرقام معًا؟»" } },
        { kind: "script", title: { en: "When you're the one who's wrong", ar: "حين تكون أنت المخطئ" }, lines: [
          { who: "them", text: { en: "The client says the delivery date in your email was wrong.", ar: "يقول العميل إن موعد التسليم في رسالتك كان خطأً." } },
          { who: "you", text: { en: "They're right. That was my mistake, and I should have double-checked. Here's how I'll fix it today.", ar: "العميل محق، فقد كان ذلك خطئي، وكان عليّ أن أتحقق مرتين. وهذا ما سأفعله لأصلحه اليوم." } },
        ] },
        { kind: "rule", text: { en: "If you're wrong, say so quickly. It disarms people faster than any defence.", ar: "إن أخطأت فاعترف بسرعة، فالاعتراف ينزع فتيل الخلاف أسرع من أي دفاع." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time you disagree, ask one question about their view before giving yours, and drop the words \"you're wrong\".", ar: "حين تختلف مع أحد في المرة القادمة، اطرح سؤالًا واحدًا عن رأيه قبل أن تعرض رأيك، واحذف عبارة «أنت مخطئ» من كلامك." } },
      ],
      takeaway: { en: "Avoid arguments you can win but can't gain from. Respect the other view, and admit your own mistakes quickly.", ar: "تجنّب جدالًا قد تفوز فيه دون أن تجني منه شيئًا. احترم الرأي الآخر، واعترف بأخطائك سريعًا." },
      practice: {
        situation: { en: "In a design review, Karim, a senior engineer, insists on an approach you're fairly sure will cause performance problems. Voices are rising.", ar: "في اجتماع لمراجعة التصميم، يصرّ كريم، وهو مهندس أول، على نهج تكاد تجزم بأنه سيسبب مشكلات في الأداء، والأصوات بدأت ترتفع." },
        question: { en: "What's your best move?", ar: "ما أفضل خطوة؟" },
        options: [
          { text: { en: "Lay out every flaw in his approach, with the benchmark numbers to back you, until he concedes.", ar: "تعرض عيوب نهجه واحدًا تلو الآخر، مدعومة بأرقام اختبارات الأداء، حتى يتراجع." }, correct: false, why: { en: "Even if he concedes, he'll resent it, and he'll be less open next time.", ar: "حتى لو تراجع فسيستاء، وسيكون أقل انفتاحًا في المرة القادمة." } },
          { text: { en: "Drop it and let him have his way to keep the peace.", ar: "تتراجع وتدعه يفعل ما يريد حفاظًا على الهدوء." }, correct: false, why: { en: "Avoiding an argument doesn't mean hiding a real risk from the team.", ar: "تجنّب الجدال لا يعني أن تخفي عن الفريق خطرًا حقيقيًا." } },
          { text: { en: "\"I might be missing something. Can we test both on a small load before we decide?\"", ar: "«ربما فاتني شيء. هل نجرّب النهجين على حمل صغير قبل أن نقرر؟»" }, correct: true, why: { en: "It respects his view, avoids a contest of egos and lets the facts settle it.", ar: "يحترم رأيه، ويتجنب صراع الكبرياء، ويترك الحقائق تحسم الأمر." } },
        ],
      },
    },
    {
      id: "how-to-win-friends.ask-dont-order",
      title: { en: "Ask, don't order", ar: "اسأل ولا تأمر" },
      goals: ["lead", "influence"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Leading without resentment", ar: "قيادة بلا استياء" }, title: { en: "People resist orders but support plans they helped shape. Ask more, command less.", ar: "يقاوم الناس الأوامر، ويدعمون خططًا شاركوا في رسمها. فاسأل أكثر وأمُر أقل." } },
        { kind: "idea", title: { en: "Why questions work", ar: "لماذا تنجح الأسئلة" }, body: { en: "A question lets the other person think, suggest and keep their dignity. When an idea feels partly theirs, they put real effort into making it work.", ar: "السؤال يتيح للآخر أن يفكر ويقترح ويحفظ كرامته. وحين يشعر بأن الفكرة فكرته جزئيًا، يبذل جهدًا حقيقيًا لإنجاحها." } },
        { kind: "contrast", title: { en: "Questions, not commands", ar: "أسئلة لا أوامر" }, avoid: { en: "\"Redo the slides. The client won't accept this.\"", ar: "«أعد الشرائح، فالعميل لن يقبل بهذا»." }, instead: { en: "\"What do you think the client will ask first? How could the slides answer it?\"", ar: "«برأيك، ما أول ما سيسأل عنه العميل؟ وكيف تجيب الشرائح عنه؟»" } },
        { kind: "steps", title: { en: "Correcting without crushing", ar: "التصحيح دون تحطيم" }, steps: [
          { en: "Start with honest appreciation.", ar: "ابدأ بتقدير صادق." },
          { en: "Mention a mistake of your own before pointing out theirs.", ar: "اذكر خطأً وقعتَ فيه أنت قبل أن تشير إلى خطئه." },
          { en: "Let them save face, especially in front of others.", ar: "دعه يحفظ ماء وجهه، خاصة أمام الآخرين." },
          { en: "Praise the improvement, however small.", ar: "امدح التحسّن مهما كان صغيرًا." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Turn one instruction you'd normally give today into a question, and let the other person shape the answer.", ar: "حوّل اليوم تعليمة واحدة كنت ستصدرها إلى سؤال، ودع الطرف الآخر يصوغ الإجابة." } },
      ],
      takeaway: { en: "Ask questions instead of giving orders, and let people save face. They'll own the result instead of just obeying.", ar: "اطرح الأسئلة بدل إصدار الأوامر، ودع الناس يحفظون ماء وجوههم، فيتبنّون النتيجة بدل أن يطيعوا فحسب." },
      practice: {
        situation: { en: "Reem, a team lead, sees that Majed's project plan misses a key dependency on a vendor. The plan goes to the director tomorrow.", ar: "ترى ريم، قائدة الفريق، أن خطة مشروع ماجد أغفلت ارتباطًا أساسيًا بأحد المورّدين، والخطة ستُرفع إلى المدير غدًا." },
        question: { en: "What should Reem say?", ar: "ماذا تقول ريم؟" },
        options: [
          { text: { en: "\"The timeline is clear, nice work. What happens to the launch if the vendor is late?\"", ar: "«الجدول الزمني واضح، أحسنت. ماذا يحدث للإطلاق إذا تأخر المورّد؟»" }, correct: true, why: { en: "Appreciation plus a question lets Majed spot the gap himself and fix it as his own idea.", ar: "التقدير والسؤال معًا يتيحان لماجد أن يكتشف الثغرة بنفسه ويصلحها على أنها فكرته." } },
          { text: { en: "\"You missed the vendor dependency. Add it and resend tonight.\"", ar: "«أغفلتَ الارتباط بالمورّد. أضفه وأعد إرسال الخطة الليلة»." }, correct: false, why: { en: "It fixes the plan but leaves Majed feeling corrected rather than trusted.", ar: "يصلح الخطة، لكن ماجدًا سيشعر بأنه يُصحَّح لا بأنه موثوق به." } },
          { text: { en: "Fix the plan herself and send it to the director without telling him.", ar: "تصلح الخطة بنفسها وترسلها إلى المدير دون أن تخبره." }, correct: false, why: { en: "Majed learns nothing, and finding out later will feel like losing face.", ar: "لن يتعلم ماجد شيئًا، وحين يكتشف الأمر لاحقًا سيشعر بأنه فقد ماء وجهه." } },
        ],
      },
    },
  ],
};
