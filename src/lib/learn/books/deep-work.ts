import type { Book } from "../types";

/**
 * Ideas from Cal Newport's "Deep Work" (2016), explained in our own words:
 * deep versus shallow work, time blocking, training focus, choosing tools
 * on purpose and ending the day with a shutdown ritual.
 */
export const deepWork: Book = {
  id: "deep-work",
  title: { en: "Deep Work", ar: "العمل العميق" },
  author: "Cal Newport",
  year: 2016,
  topic: "focus",
  tone: "plum",
  icon: "focus",
  tagline: { en: "Focus is rare and valuable. Train it, then protect it.", ar: "التركيز نادر وثمين، فدرّبه ثم احمه." },
  bigIdea: {
    en: "The ability to focus without distraction on demanding work is becoming rare at the very moment it is becoming more valuable. Newport argues that people who train this skill and protect time for it will do better work and thrive.",
    ar: "القدرة على التركيز دون تشتت في الأعمال الصعبة تزداد ندرة في الوقت نفسه الذي تزداد فيه قيمتها. ويرى نيوبورت أن من يدرّب هذه المهارة ويحمي وقتها سيقدّم عملًا أفضل وسيزدهر.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "The ability to focus is getting rarer just as it gets more valuable.", ar: "القدرة على التركيز تزداد ندرة في الوقت الذي تزداد فيه قيمتها." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Cal Newport is a computer science professor who writes about work in a world of constant connection. He argues that the best work comes from long stretches of undistracted focus.", ar: "كال نيوبورت أستاذ في علوم الحاسوب يكتب عن العمل في عالم دائم الاتصال. ويرى أن أفضل الأعمال تولد من فترات طويلة من التركيز بلا مشتتات." } },
    { kind: "contrast", title: { en: "Two kinds of work", ar: "نوعان من العمل" }, avoid: { en: "Shallow work: email, quick replies, routine admin. Easy to do while distracted, easy to copy.", ar: "العمل السطحي: بريد وردود سريعة ومهام إدارية روتينية، يسهل أداؤه مع التشتت ويسهل تقليده." }, instead: { en: "Deep work: hard thinking without distraction that builds skill and creates real value.", ar: "العمل العميق: تفكير صعب بلا مشتتات، يبني المهارة ويصنع قيمة حقيقية." } },
    { kind: "rule", text: { en: "Busy is not the same as productive.", ar: "الانشغال لا يعني الإنتاجية." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Deep versus shallow work, time blocking, embracing boredom, choosing your tools on purpose and the shutdown ritual. Scroll on to learn each one, then try it in practice.", ar: "العمل العميق والسطحي، وتقسيم اليوم إلى كتل، وتقبّل الملل، واختيار أدواتك عن قصد، وطقس إنهاء العمل. تابع التصفح لتتعلم كلًّا منها، ثم جرّبه في التمرين." } },
  ],
  lessons: [
    {
      id: "deep-work.deep-vs-shallow",
      title: { en: "Know deep from shallow", ar: "ميّز العميق من السطحي" },
      goals: ["focus"],
      roles: ["engineer", "manager", "student"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Deep vs shallow work", ar: "العمل العميق والسطحي" }, title: { en: "An empty inbox at 5 pm can mean you did almost nothing that mattered.", ar: "قد يعني صندوق بريد فارغ في الخامسة مساءً أنك لم تنجز شيئًا ذا قيمة تقريبًا." } },
        { kind: "idea", title: { en: "Two kinds of hours", ar: "نوعان من الساعات" }, body: { en: "Newport defines deep work as focused, demanding effort that stretches your skills and is hard to copy. Shallow work is logistical, can be done while distracted, and adds little new value. Most days fill up with it.", ar: "يعرّف نيوبورت العمل العميق بأنه جهد مركّز وصعب يدفع مهاراتك إلى حدودها ويصعب تقليده. أما العمل السطحي فمهام تنظيمية تؤدَّى مع التشتت ولا تضيف قيمة تُذكر، وهو ما تمتلئ به معظم أيامنا." } },
        { kind: "steps", title: { en: "A quick test for any task", ar: "اختبار سريع لأي مهمة" }, steps: [
          { en: "Ask: how long would it take to train a smart graduate to do this?", ar: "اسأل: كم يستغرق تدريب خريج ذكي على أداء هذه المهمة؟" },
          { en: "Weeks or less? It's shallow. Keep it short and batch it.", ar: "أسابيع أو أقل؟ إنها سطحية، فاختصرها واجمعها مع مثيلاتها." },
          { en: "Months or years? It's deep. Give it your best hours.", ar: "أشهر أو سنوات؟ إنها عميقة، فامنحها أفضل ساعاتك." },
        ] },
        { kind: "script", title: { en: "A question for your manager", ar: "سؤال لمديرك" }, lines: [
          { who: "you", text: { en: "Roughly how much of my week should go on shallow work, like email and status updates?", ar: "كم من أسبوعي ينبغي أن يذهب تقريبًا إلى العمل السطحي، كالبريد وتقارير سير العمل؟" } },
          { who: "them", text: { en: "Good question. Maybe a third. The system design is what I really need from you.", ar: "سؤال جيد. ربما الثلث، فما أحتاجه منك حقًا هو تصميم النظام." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "List what you did yesterday and mark each item deep or shallow. Compare the hours. Then choose one deep task to start tomorrow before you open email.", ar: "اكتب ما فعلته أمس، وصنّف كل بند: عميق أم سطحي، ثم قارن الساعات. واختر مهمة عميقة واحدة تبدأ بها غدًا قبل أن تفتح بريدك." } },
      ],
      takeaway: { en: "Deep work builds skill and value; shallow work keeps things running. Know which is which, and give the deep kind your best hours.", ar: "العمل العميق يبني المهارة والقيمة، والعمل السطحي يُبقي الأمور سائرة. اعرف الفرق بينهما، وامنح العميق أفضل ساعاتك." },
      practice: {
        situation: { en: "Faisal, a software engineer in Riyadh, feels busy all day with messages, tickets and quick calls. Yet the new feature he owns hasn't moved in two weeks.", ar: "يشعر فيصل، مهندس البرمجيات في الرياض، بالانشغال طوال اليوم بين الرسائل والتذاكر والمكالمات السريعة، ومع ذلك لم تتقدم الميزة الجديدة التي يتولاها منذ أسبوعين." },
        question: { en: "What does Newport's idea point to?", ar: "إلامَ تشير فكرة نيوبورت؟" },
        options: [
          { text: { en: "Answer messages and tickets even faster, so he can clear the afternoon for the feature.", ar: "يرد على الرسائل والتذاكر أسرع، ليتفرغ للميزة في فترة ما بعد الظهر." }, correct: false, why: { en: "Faster shallow work still fills the day, and the deep task keeps waiting.", ar: "العمل السطحي الأسرع يملأ اليوم أيضًا، وتبقى المهمة العميقة تنتظر." } },
          { text: { en: "Protect a daily block for the feature, and batch messages around it.", ar: "يحمي فترة يومية للميزة، ويجمع الرسائل في أوقات حولها." }, correct: true, why: { en: "The feature is deep work. It needs protected, undistracted time, while shallow tasks get batched.", ar: "الميزة عمل عميق يحتاج إلى وقت محمي بلا مشتتات، بينما تُجمع المهام السطحية معًا." } },
          { text: { en: "Work late every night this week, once the messages stop, until the feature is done.", ar: "يسهر في العمل كل ليلة هذا الأسبوع بعد أن تهدأ الرسائل، حتى ينجز الميزة." }, correct: false, why: { en: "Extra hours don't fix scattered attention, and tired focus isn't deep.", ar: "الساعات الإضافية لا تعالج الانتباه المشتت، والتركيز مع الإرهاق ليس عميقًا." } },
        ],
      },
    },
    {
      id: "deep-work.time-blocking",
      title: { en: "Give every hour a job", ar: "امنح كل ساعة مهمة" },
      goals: ["focus", "habits"],
      roles: ["manager", "freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Time blocking", ar: "تقسيم اليوم إلى كتل" }, title: { en: "If you don't plan your day, your inbox will plan it for you.", ar: "إن لم تخطط ليومك، فسيخطط له بريدك نيابة عنك." } },
        { kind: "steps", title: { en: "How to block your day", ar: "كيف تقسّم يومك" }, steps: [
          { en: "Before work starts, split the day into blocks on paper or a calendar.", ar: "قبل أن يبدأ العمل، قسّم اليوم إلى كتل على الورق أو في التقويم." },
          { en: "Give each block one task, deep or shallow, and group small tasks together.", ar: "خصّص لكل كتلة مهمة واحدة، عميقة أو سطحية، واجمع المهام الصغيرة معًا." },
          { en: "When the day changes, redraw the plan for the hours left.", ar: "حين يتغير اليوم، أعد رسم الخطة للساعات المتبقية." },
        ] },
        { kind: "idea", title: { en: "The plan will break. That's fine.", ar: "ستنكسر الخطة، ولا بأس" }, body: { en: "Newport doesn't expect a perfect day. The value is in deciding, on purpose, what deserves each hour. When interruptions hit, you revise the schedule rather than abandon it.", ar: "لا يتوقع نيوبورت يومًا مثاليًا، فالقيمة في أن تقرر بوعي ما يستحق كل ساعة. وحين تأتي المقاطعات، تعدّل الجدول ولا تتخلى عنه." } },
        { kind: "rule", text: { en: "Book time for focus as if it were a meeting you can't miss.", ar: "احجز وقتًا للتركيز كأنه اجتماع لا يمكنك التغيب عنه." } },
        { kind: "script", title: { en: "Protecting the block", ar: "حماية وقت التركيز" }, lines: [
          { who: "them", text: { en: "Got a minute? I need to run something by you.", ar: "هل لديك دقيقة؟ أريد أن أعرض عليك أمرًا." } },
          { who: "you", text: { en: "I'm in a focus block until eleven. Can we talk at quarter past?", ar: "أنا في فترة تركيز حتى الحادية عشرة. هل نتحدث في الحادية عشرة والربع؟" } },
          { who: "them", text: { en: "Sure, I'll come by then.", ar: "بالتأكيد، سأمرّ عليك حينها." } },
        ] },
        { kind: "apply", title: { en: "Before you leave today", ar: "قبل أن تغادر اليوم" }, body: { en: "Before you leave work today, block out tomorrow on paper: one deep block of at least ninety minutes first, then the rest. Tomorrow, follow it and adjust as you go.", ar: "قبل أن تغادر عملك اليوم، قسّم يوم الغد على الورق: كتلة عميقة لا تقل عن تسعين دقيقة أولًا، ثم الباقي. وفي الغد اتبعها وعدّلها كلما احتجت." } },
      ],
      takeaway: { en: "Plan every hour of your workday in blocks, protect a deep block first, and revise the plan when the day changes.", ar: "خطط لكل ساعة من يوم عملك في كتل، واحمِ كتلة عميقة أولًا، وعدّل الخطة حين يتغير اليوم." },
      practice: {
        situation: { en: "Sherif, an HR manager in Alexandria, starts each day by opening email and reacting to whatever arrives. By the afternoon, the policy draft he promised is still untouched.", ar: "يبدأ شريف، مدير الموارد البشرية في الإسكندرية، كل يوم بفتح البريد والتفاعل مع كل ما يصل. وبحلول العصر، تبقى مسودة السياسة التي وعد بها دون أن يلمسها." },
        question: { en: "Which change fits Newport's advice?", ar: "أي تغيير يتوافق مع نصيحة نيوبورت؟" },
        options: [
          { text: { en: "Keep reacting to email as it arrives, but stay late to write the draft once the office is quiet.", ar: "يستمر في التفاعل مع البريد أولًا بأول، ويبقى بعد الدوام ليكتب المسودة حين يهدأ المكتب." }, correct: false, why: { en: "Pushing deep work into tired evening hours leaves the inbox in charge of his day.", ar: "دفع العمل العميق إلى ساعات المساء المتعبة يُبقي يومه تحت سيطرة البريد." } },
          { text: { en: "Write a long to-do list so nothing gets forgotten.", ar: "يكتب قائمة مهام طويلة حتى لا ينسى شيئًا." }, correct: false, why: { en: "A list says what to do, not when. Without blocks, urgent email still wins.", ar: "القائمة تحدد ما يجب فعله لا متى، ومن دون كتل زمنية يظل البريد العاجل هو الغالب." } },
          { text: { en: "Plan the day the evening before, with a morning block for the draft before email.", ar: "يخطط ليومه في المساء السابق، مع كتلة صباحية للمسودة قبل البريد." }, correct: true, why: { en: "Giving the draft a fixed block decides in advance what his best hours are for.", ar: "تخصيص كتلة ثابتة للمسودة يحسم مسبقًا لمن تذهب أفضل ساعاته." } },
        ],
      },
    },
    {
      id: "deep-work.embrace-boredom",
      title: { en: "Get comfortable with boredom", ar: "تصالح مع الملل" },
      goals: ["focus", "habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Embrace boredom", ar: "تقبّل الملل" }, title: { en: "If you reach for your phone in every queue, your brain forgets how to focus.", ar: "إن مددت يدك إلى هاتفك في كل طابور، نسي عقلك كيف يركّز." } },
        { kind: "idea", title: { en: "Focus is a muscle", ar: "التركيز عضلة" }, body: { en: "Newport argues that constant switching trains your mind to crave novelty. Once that craving sets in, deep work feels unbearable. So you can't just wait for focus to arrive: you have to train it.", ar: "يرى نيوبورت أن التنقل المستمر يدرّب عقلك على اشتهاء الجديد، وحين يترسخ هذا الاشتهاء يصبح العمل العميق مرهقًا لا يُحتمل. لذا لا يكفي أن تنتظر التركيز، بل عليك أن تدرّبه." } },
        { kind: "contrast", title: { en: "Flip your breaks", ar: "اقلب فترات الراحة" }, avoid: { en: "Taking breaks from distraction: online all day, snatching moments of focus where you can.", ar: "أن تأخذ استراحات من التشتت: تبقى متصلًا طوال اليوم وتقتنص لحظات التركيز حيثما استطعت." }, instead: { en: "Taking breaks from focus: deciding when you'll go online, and staying offline in between.", ar: "أن تأخذ استراحات من التركيز: تحدد متى تتصل بالإنترنت، وتبقى غير متصل فيما بينها." } },
        { kind: "steps", title: { en: "Ways to train it", ar: "طرق لتدريبه" }, steps: [
          { en: "Wait in line without your phone. Let your mind wander.", ar: "انتظر في الطابور دون هاتفك، ودع ذهنك يسرح." },
          { en: "Write down when you'll next check messages, and wait until then.", ar: "اكتب موعد تفقدك التالي للرسائل، وانتظر حتى يحين." },
          { en: "On a walk or a drive, think one work problem through from start to finish.", ar: "في أثناء المشي أو القيادة، فكّر في مشكلة عمل واحدة من بدايتها إلى نهايتها." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick one dead moment today, like a lift ride, a queue or your coffee break, and spend it without your phone. Notice the urge, and let it pass.", ar: "اختر لحظة فراغ واحدة اليوم، كركوب المصعد أو الانتظار في طابور أو استراحة القهوة، وأمضها دون هاتفك. لاحظ الرغبة، ودعها تمر." } },
      ],
      takeaway: { en: "Boredom isn't the enemy; constant distraction is. Schedule your time online, and practise sitting with nothing to tap.", ar: "الملل ليس العدو، بل التشتت الدائم. حدّد أوقات اتصالك بالإنترنت، وتدرّب على البقاء دون شيء تنقر عليه." },
      practice: {
        situation: { en: "Maha, a content writer in Kuwait, tries to write for an hour but checks her phone every few minutes \"just to see\". She says she simply can't focus.", ar: "تحاول مها، كاتبة المحتوى في الكويت، أن تكتب ساعة كاملة، لكنها تتفقد هاتفها كل بضع دقائق «لمجرد الاطلاع»، وتقول إنها ببساطة لا تستطيع التركيز." },
        question: { en: "What would Newport suggest?", ar: "ماذا كان نيوبورت سيقترح؟" },
        options: [
          { text: { en: "Decide in advance when she'll next check her phone, and stay offline until then.", ar: "تحدد مسبقًا موعد تفقدها التالي للهاتف، وتبقى غير متصلة حتى يحين." }, correct: true, why: { en: "Scheduling online time retrains her attention: focus grows as the urge to switch weakens.", ar: "جدولة وقت الاتصال تعيد تدريب انتباهها، فينمو التركيز كلما ضعفت الرغبة في التنقل." } },
          { text: { en: "Accept it. Some people just aren't built for long focus.", ar: "تتقبل الأمر، فبعض الناس ليسوا مهيئين للتركيز الطويل." }, correct: false, why: { en: "Newport treats focus as a skill you train, not a fixed trait.", ar: "يعامل نيوبورت التركيز كمهارة تُدرَّب، لا كسمة ثابتة." } },
          { text: { en: "Keep the phone on the desk, face down and on silent, so she won't miss anything urgent.", ar: "تُبقي الهاتف قريبًا على المكتب مقلوبًا وصامتًا، كي لا يفوتها أي أمر عاجل من العمل." }, correct: false, why: { en: "The cue is still within reach, so the checking habit keeps winning.", ar: "الإشارة ما زالت في متناولها، فتظل عادة التفقد هي الغالبة." } },
        ],
      },
    },
    {
      id: "deep-work.choose-your-tools",
      title: { en: "Choose your tools on purpose", ar: "اختر أدواتك عن قصد" },
      goals: ["focus", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Quit social media?", ar: "هل تترك وسائل التواصل؟" }, title: { en: "\"It might be useful\" is a weak reason to give an app your attention.", ar: "«قد يكون مفيدًا» سبب ضعيف لتمنح تطبيقًا انتباهك." } },
        { kind: "script", title: { en: "Keeping what earns its place", ar: "أبقِ ما يستحق مكانه" }, lines: [
          { who: "them", text: { en: "You left social media? Won't you miss opportunities?", ar: "تركت وسائل التواصل؟ ألن تفوّت الفرص؟" } },
          { who: "you", text: { en: "I kept the one platform where clients find me. The rest I haven't missed once.", ar: "أبقيت على المنصة الوحيدة التي يجدني فيها العملاء، أما البقية فلم أفتقدها مرة واحدة." } },
        ] },
        { kind: "idea", title: { en: "The craftsman's test", ar: "اختبار الحِرفي" }, body: { en: "Newport suggests treating tools the way a craftsman does: keep one only if its benefits to what matters most in your work and life clearly outweigh its costs. Some benefit is not enough.", ar: "يقترح نيوبورت أن تعامل أدواتك كما يفعل الحِرفي: احتفظ بالأداة فقط إن كانت فوائدها لأهم ما في عملك وحياتك تفوق أضرارها بوضوح. فوجود بعض الفائدة لا يكفي." } },
        { kind: "steps", title: { en: "Try a 30-day break", ar: "جرّب انقطاعًا لثلاثين يومًا" }, steps: [
          { en: "Stop using the apps for 30 days, without announcing it.", ar: "توقف عن استخدام التطبيقات ثلاثين يومًا دون أن تعلن ذلك." },
          { en: "Afterwards, ask: would the past month have been better with them?", ar: "بعدها اسأل: هل كان الشهر الماضي سيكون أفضل باستخدامها؟" },
          { en: "Ask too: did anyone notice I was gone?", ar: "واسأل أيضًا: هل لاحظ أحد غيابي؟" },
          { en: "If both answers are no, think about quitting for good.", ar: "وإن كانت الإجابتان بالنفي، ففكّر في تركها نهائيًا." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick the app that takes most of your time. List what it truly gives your work or life. If the list is thin, remove it from your phone for 30 days and see what happens.", ar: "اختر التطبيق الذي يستهلك معظم وقتك، واكتب ما يقدمه حقًا لعملك أو حياتك. وإن كانت القائمة هزيلة، فاحذفه من هاتفك ثلاثين يومًا وراقب ما يحدث." } },
      ],
      takeaway: { en: "Don't keep a tool just because it offers some benefit. Keep it only if it clearly serves what matters most, and test that with a break.", ar: "لا تحتفظ بأداة لمجرد أنها تقدّم بعض الفائدة، بل احتفظ بها فقط إن كانت تخدم أهم أولوياتك بوضوح، واختبر ذلك بالانقطاع عنها." },
      practice: {
        situation: { en: "Ahmed, a freelance translator in Cairo, spends about two hours a day on social media. He says he needs it \"in case a client gets in touch\".", ar: "يقضي أحمد، المترجم المستقل في القاهرة، نحو ساعتين يوميًا على وسائل التواصل، ويقول إنه يحتاج إليها «تحسبًا لتواصل أحد العملاء»." },
        question: { en: "What would Newport's approach suggest?", ar: "ماذا يقترح منهج نيوبورت؟" },
        options: [
          { text: { en: "Keep everything. Even one client a year from social media makes it worth it.", ar: "يحتفظ بكل شيء، فحتى عميل واحد في السنة من وسائل التواصل يستحق العناء." }, correct: false, why: { en: "That's the \"any benefit\" trap: a small possible gain weighed against two hours a day.", ar: "هذا فخ «أي فائدة»: مكسب صغير محتمل في مقابل ساعتين يوميًا." } },
          { text: { en: "Find where clients actually contact him, keep only that, and test life without the rest.", ar: "يحدد أين يتواصل معه العملاء فعلًا، ويبقي ذلك وحده، ويجرّب الاستغناء عن البقية." }, correct: true, why: { en: "He keeps the tool that clearly serves his work and drops the ones that cost more than they give.", ar: "يُبقي الأداة التي تخدم عمله بوضوح، ويترك ما تفوق كلفته فائدته." } },
          { text: { en: "Delete every account today and tell everyone why.", ar: "يحذف كل حساباته اليوم ويخبر الجميع بالسبب." }, correct: false, why: { en: "Quitting everything blindly may cut off a real client channel. The point is to choose deliberately.", ar: "ترك كل شيء دون تمييز قد يقطع قناة حقيقية مع العملاء، والمقصود أن يختار عن وعي." } },
        ],
      },
    },
    {
      id: "deep-work.shutdown-ritual",
      title: { en: "End the day on purpose", ar: "أنهِ يومك عن قصد" },
      goals: ["focus", "habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "The shutdown ritual", ar: "طقس إنهاء العمل" }, title: { en: "Your brain can't rest while it's still holding tomorrow's to-do list.", ar: "لا يستطيع عقلك أن يرتاح وهو ما زال يحمل قائمة مهام الغد." } },
        { kind: "idea", title: { en: "Why stopping completely matters", ar: "لماذا يهم التوقف التام" }, body: { en: "Newport argues that real downtime recharges your ability to focus. But unfinished tasks keep nagging at you. A short end-of-day routine reassures your mind that nothing is forgotten, so it can let go.", ar: "يرى نيوبورت أن الراحة الحقيقية تجدد قدرتك على التركيز، لكن المهام غير المنجزة تظل تلحّ عليك. وروتين قصير في نهاية اليوم يطمئن عقلك إلى أن شيئًا لم يُنسَ، فيستطيع أن يتركها." } },
        { kind: "steps", title: { en: "A ten-minute shutdown", ar: "إنهاء العمل في عشر دقائق" }, steps: [
          { en: "Check email and messages one last time for anything urgent.", ar: "تفقد البريد والرسائل مرة أخيرة بحثًا عن أي أمر عاجل." },
          { en: "Capture every open task in one list or calendar.", ar: "دوّن كل مهمة مفتوحة في قائمة أو تقويم واحد." },
          { en: "Sketch a rough plan for tomorrow.", ar: "ضع خطة تقريبية للغد." },
          { en: "Say a set phrase to mark the end, like \"shutdown complete\".", ar: "قل عبارة ثابتة تعلن النهاية، مثل «انتهى العمل لليوم»." },
        ] },
        { kind: "rule", text: { en: "When work is over, let it be over.", ar: "حين ينتهي العمل، دعه ينتهي حقًا." } },
        { kind: "contrast", title: { en: "After hours", ar: "بعد الدوام" }, avoid: { en: "Checking email once more at dinner \"just in case\".", ar: "أن تتفقد البريد مرة أخرى على العشاء «احتياطًا»." }, instead: { en: "Trusting your shutdown list, and picking it up tomorrow morning.", ar: "أن تثق بقائمة الإنهاء، وتعود إليها صباح الغد." } },
        { kind: "apply", title: { en: "Before you log off today", ar: "قبل أن تنهي عملك اليوم" }, body: { en: "Spend your last ten minutes of work on a shutdown: check messages, write down open tasks, plan tomorrow, then say your closing phrase. Don't check work again tonight.", ar: "خصّص آخر عشر دقائق من عملك لطقس الإنهاء: تفقد الرسائل، ودوّن المهام المفتوحة، وخطط للغد، ثم قل عبارتك الختامية. ولا تتفقد العمل مرة أخرى الليلة." } },
      ],
      takeaway: { en: "A short shutdown routine closes open loops so you can truly rest, and rest restores tomorrow's focus.", ar: "روتين إنهاء قصير يغلق الأمور المعلقة لترتاح حقًا، والراحة تجدد تركيز الغد." },
      practice: {
        situation: { en: "Nadia, a project coordinator in Muscat, leaves work on time but keeps replying to messages until midnight. She wakes up already tired.", ar: "تغادر نادية، منسقة المشاريع في مسقط، عملها في الوقت المحدد، لكنها تواصل الرد على الرسائل حتى منتصف الليل، فتستيقظ متعبة أصلًا." },
        question: { en: "By Newport's logic, what would help her most?", ar: "وفق منطق نيوبورت، ما الذي يفيدها أكثر؟" },
        options: [
          { text: { en: "End each workday with a fixed shutdown routine, then leave work alone until morning.", ar: "تنهي كل يوم عمل بروتين إنهاء ثابت، ثم تبتعد عن العمل حتى الصباح." }, correct: true, why: { en: "The routine captures open tasks so her mind can rest, and that rest restores her focus.", ar: "الروتين يدوّن المهام المفتوحة ليرتاح ذهنها، وهذه الراحة تجدد تركيزها." } },
          { text: { en: "Reply at night, while things are fresh, so her inbox is lighter when she starts in the morning.", ar: "ترد ليلًا والأمور حاضرة في ذهنها، ليكون بريدها أخف حين تبدأ صباحًا." }, correct: false, why: { en: "She trades real rest for a slightly shorter inbox, and her focus pays the price.", ar: "تقايض الراحة الحقيقية ببريد أقصر قليلًا، ويدفع تركيزها الثمن." } },
          { text: { en: "Turn off notifications for the evening, but check the work app one last time before bed.", ar: "تطفئ الإشعارات في المساء، لكنها تتفقد تطبيق العمل مرة أخيرة قبل أن تنام." }, correct: false, why: { en: "Checking before bed reopens every work loop she was trying to close.", ar: "التفقد قبل النوم يعيد فتح كل ما حاولت إغلاقه من أمور العمل." } },
        ],
      },
    },
  ],
};
