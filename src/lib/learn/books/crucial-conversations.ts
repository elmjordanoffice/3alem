import type { Book } from "../types";

/**
 * Ideas from "Crucial Conversations" by Kerry Patterson, Joseph Grenny,
 * Ron McMillan and Al Switzler (2002), explained in our own words.
 */
export const crucialConversations: Book = {
  id: "crucial-conversations",
  title: { en: "Crucial Conversations", ar: "محادثات حاسمة" },
  author: "Kerry Patterson, Joseph Grenny, Ron McMillan, Al Switzler",
  year: 2002,
  topic: "communicate",
  tone: "blue",
  icon: "message",
  tagline: { en: "Speak up honestly when stakes and emotions run high", ar: "تحدّث بصراحة حين تشتد المخاطر والانفعالات" },
  bigIdea: {
    en: "The conversations that matter most are often the ones we handle worst: we go quiet, or we push too hard. The authors show how to keep talking honestly when stakes and emotions are high, by making it safe for everyone to say what they really think.",
    ar: "كثيرًا ما نسيء إدارة أهم المحادثات: فإما أن نصمت وإما أن نضغط أكثر من اللازم. ويبيّن المؤلفون كيف تواصل الحديث بصراحة حين تشتد المخاطر والانفعالات، بأن تجعل الحوار آمنًا ليقول الجميع ما يفكرون فيه حقًا.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "When stakes are high and emotions strong, most of us go silent or go on the attack.", ar: "حين ترتفع المخاطر وتشتد الانفعالات، يلجأ معظمنا إلى الصمت أو إلى الهجوم." } },
    { kind: "idea", title: { en: "What makes it crucial", ar: "ما الذي يجعلها حاسمة" }, body: { en: "Three things: the stakes are high, opinions differ and emotions run strong. These moments shape careers, teams and relationships.", ar: "ثلاثة أمور: المخاطر عالية، والآراء متباينة، والانفعالات قوية. وهذه اللحظات تصنع المسارات المهنية والفرق والعلاقات." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلفون" }, body: { en: "Four consultants and researchers studied the people colleagues relied on when things got tense, and built a method from the way those people talked.", ar: "درس أربعة مستشارين وباحثين الأشخاصَ الذين يلجأ إليهم زملاؤهم حين يحتدم الموقف، وبنوا منهجًا من طريقة حديثهم." } },
    { kind: "idea", title: { en: "The pool of shared meaning", ar: "رصيد المعنى المشترك" }, body: { en: "Good dialogue gets everyone's facts, views and feelings into the open. The fuller that shared pool, the better the decision, and the more people stand behind it.", ar: "الحوار الجيد يضع حقائق الجميع وآراءهم ومشاعرهم في العلن. وكلما امتلأ هذا الرصيد المشترك، تحسّن القرار وزاد التفاف الناس حوله." } },
    { kind: "rule", text: { en: "Don't choose between honest and kind. Find a way to be both.", ar: "لا تختر بين الصراحة واللطف، بل ابحث عن طريقة تجمع بينهما." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Start with what you want, make it safe, separate facts from stories, say the hard thing well and agree who does what. Scroll to learn each one, then try it in practice.", ar: "ابدأ بما تريده، واجعل الحوار آمنًا، وافصل الحقائق عن القصص، وقل الكلام الصعب بلباقة، واتفقوا على من يفعل ماذا. تابع التصفح لتتعلم كلًّا منها، ثم جربه في التمرين." } },
  ],
  lessons: [
    {
      id: "crucial-conversations.start-with-heart",
      title: { en: "Start with what you really want", ar: "ابدأ بما تريده حقًا" },
      goals: ["communicate", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Start with heart", ar: "ابدأ من قلبك" }, title: { en: "In a heated moment, your goal quietly shifts from solving the problem to winning. Catch it.", ar: "في لحظة الانفعال يتحول هدفك بصمت من حل المشكلة إلى الانتصار، فانتبه لذلك." } },
        { kind: "idea", title: { en: "Why it matters", ar: "لماذا يهم" }, body: { en: "As emotions rise, we start wanting to be right, to punish or to stay safe. Asking what you really want pulls your mind back to the real goal.", ar: "حين تشتد الانفعالات يصبح همّنا أن نكون على حق، أو أن نعاقب، أو أن نحمي أنفسنا. وسؤالك عمّا تريده حقًا يعيد ذهنك إلى الهدف الحقيقي." } },
        { kind: "steps", title: { en: "Ask yourself", ar: "اسأل نفسك" }, steps: [
          { en: "What do I really want for myself?", ar: "ماذا أريد حقًا لنفسي؟" },
          { en: "What do I want for the other person?", ar: "ماذا أريد للطرف الآخر؟" },
          { en: "What do I want for our relationship?", ar: "ماذا أريد لعلاقتنا؟" },
          { en: "How would I act right now if I really wanted all that?", ar: "كيف كنت سأتصرف الآن لو كنت أريد ذلك كله فعلًا؟" },
        ] },
        { kind: "contrast", title: { en: "Refuse the either-or", ar: "ارفض «إما… وإما…»" }, avoid: { en: "\"Either I tell my boss the plan won't work, or I keep the peace.\"", ar: "«إما أن أخبر مديري بأن الخطة لن تنجح، وإما أن أحافظ على الهدوء»." }, instead: { en: "\"How can I raise my concern honestly and keep his trust?\"", ar: "«كيف أطرح قلقي بصراحة وأحافظ على ثقته بي؟»" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before your next tense meeting, write one line for each: what you want for yourself, for them and for the relationship.", ar: "قبل اجتماعك المتوتر القادم، اكتب سطرًا واحدًا لكلٍّ منها: ما تريده لنفسك، وله، ولعلاقتكما." } },
      ],
      takeaway: { en: "When things heat up, ask what you really want for yourself, for them and for the relationship. Then look for the option that serves all three.", ar: "حين يحتدم الموقف، اسأل نفسك عمّا تريده حقًا لنفسك وللآخر ولعلاقتكما، ثم ابحث عن الخيار الذي يحقق الثلاثة." },
      practice: {
        situation: { en: "Your colleague Dina presented your analysis to the director as her own. You feel the anger rising as you walk into a one-to-one with her.", ar: "عرضت زميلتك دينا تحليلك على المدير وكأنه عملها، وتشعر بالغضب يتصاعد فيك وأنت تدخل اجتماعًا ثنائيًا معها." },
        question: { en: "What should you do first?", ar: "ما أول ما تفعله؟" },
        options: [
          { text: { en: "Decide it's not worth the fight and say nothing this time.", ar: "تقرر أن الأمر لا يستحق الخلاف، فلا تقول شيئًا هذه المرة." }, correct: false, why: { en: "That's the either-or trap: silence keeps the peace but gives up what you want.", ar: "هذا فخ «إما… وإما…»: الصمت يحفظ الهدوء، لكنك تتخلى به عمّا تريده." } },
          { text: { en: "Ask yourself what you want: credit for your work and a good relationship with Dina. Open with both.", ar: "تسأل نفسك عمّا تريده: أن يُنسب إليك عملك وأن تبقى علاقتك بدينا جيدة، ثم تبدأ بالأمرين." }, correct: true, why: { en: "Naming what you really want stops you from reaching for revenge or retreat.", ar: "تحديد ما تريده حقًا يمنعك من اللجوء إلى الانتقام أو الانسحاب." } },
          { text: { en: "Tell her straight away that passing off your analysis as hers in front of the director was unprofessional, and you won't accept it.", ar: "تقول لها فورًا إن نسبة تحليلك إلى نفسها أمام المدير تصرّف غير مهني، وإنك لن تقبل به أبدًا." }, correct: false, why: { en: "Opening with an attack serves the urge to win, and she'll defend instead of listening.", ar: "البدء بالهجوم يخدم الرغبة في الانتصار، وستدافع عن نفسها بدل أن تصغي." } },
        ],
      },
    },
    {
      id: "crucial-conversations.make-it-safe",
      title: { en: "Make it safe to talk", ar: "اجعل الحديث آمنًا" },
      goals: ["communicate", "lead"],
      roles: ["manager", "hr"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Make it safe", ar: "الأمان أولًا" }, title: { en: "People don't get defensive because of what you say. They get defensive when they stop feeling safe.", ar: "لا يتخذ الناس موقفًا دفاعيًا بسبب ما تقوله، بل حين يفقدون الشعور بالأمان." } },
        { kind: "idea", title: { en: "Watch for silence or violence", ar: "راقب الصمت أو الهجوم" }, body: { en: "When safety drops, people either go quiet (dodging, hinting, withdrawing) or push (interrupting, labelling, attacking). Either way: step out of the topic and rebuild safety.", ar: "حين يتراجع الأمان، إما أن يصمت الناس فيراوغوا أو يلمّحوا أو ينسحبوا، وإما أن يضغطوا فيقاطعوا أو يصنّفوا أو يهاجموا. وفي الحالتين: اترك الموضوع قليلًا وأعد بناء الأمان." } },
        { kind: "steps", title: { en: "Rebuild safety", ar: "أعد بناء الأمان" }, steps: [
          { en: "Show mutual purpose: make clear you care about their goals too.", ar: "أظهر الهدف المشترك: وضّح أنك تهتم بأهدافه أيضًا." },
          { en: "Show mutual respect, and if you've been dismissive, apologise.", ar: "أظهر الاحترام المتبادل، وإن استخففت به فاعتذر." },
          { en: "Clear up misunderstandings with \"I don't mean… I do mean…\"", ar: "بدّد سوء الفهم بعبارة «لا أقصد… بل أقصد…»." },
        ] },
        { kind: "script", title: { en: "Clearing up a misunderstanding", ar: "تبديد سوء الفهم" }, lines: [
          { who: "them", text: { en: "So you're saying my work isn't good enough.", ar: "إذن تقصد أن عملي ليس جيدًا بما يكفي." } },
          { who: "you", text: { en: "I don't mean that at all. Your client work is some of the best on the team. I do mean the reports are reaching clients late, and I want to fix that with you.", ar: "لا أقصد ذلك أبدًا، فعملك مع العملاء من أفضل ما في الفريق. ما أقصده أن التقارير تصل إلى العملاء متأخرة، وأريد أن نعالج ذلك معًا." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next tough conversation, watch for the moment someone goes quiet or sharp. Pause the topic and say what you do and don't mean.", ar: "في محادثتك الصعبة القادمة، راقب اللحظة التي يصمت فيها أحدهم أو تحتد نبرته. أوقف الموضوع قليلًا، ووضّح ما تقصده وما لا تقصده." } },
      ],
      takeaway: { en: "When people go silent or start attacking, they feel unsafe. Restore shared purpose and respect, then return to the topic.", ar: "حين يصمت الناس أو يبدؤون بالهجوم، فهم لا يشعرون بالأمان. أعد الهدف المشترك والاحترام، ثم عد إلى الموضوع." },
      practice: {
        situation: { en: "You're giving Ahmed feedback on missed deadlines. He crosses his arms, says \"Fine. Whatever you think,\" and goes quiet.", ar: "تقدّم ملاحظاتك لأحمد عن مواعيد فاتته، فيعقد ذراعيه ويقول: «حسنًا، كما تريد». ثم يصمت." },
        question: { en: "What's the best next step?", ar: "ما أفضل خطوة تالية؟" },
        options: [
          { text: { en: "Take his \"fine\" as agreement and move straight to the action plan, with a new date for each late task.", ar: "تعدّ «حسنًا» موافقة، وتنتقل مباشرة إلى خطة العمل وتحدد موعدًا جديدًا لكل مهمة متأخرة." }, correct: false, why: { en: "He's gone silent, not agreed; a plan built now won't hold.", ar: "لقد صمت ولم يوافق، وأي خطة تُبنى الآن لن تصمد." } },
          { text: { en: "Go through each missed deadline again, with dates and what slipped, so the point is clear this time.", ar: "تعيد عرض المواعيد الفائتة واحدًا واحدًا بتواريخها وما تأخر بسببها، ليتضح المقصود هذه المرة." }, correct: false, why: { en: "More content won't help while he feels attacked; safety comes first.", ar: "مزيد من المضمون لن يفيد ما دام يشعر بأنه مهاجَم، فالأمان أولًا." } },
          { text: { en: "Step back: \"I'm not questioning your effort. I want you to succeed. What's getting in the way?\"", ar: "تتراجع خطوة: «لا أشكك في جهدك، وأريدك أن تنجح. ما الذي يعيقك برأيك؟»" }, correct: true, why: { en: "It restores purpose and respect, so he can talk again instead of shutting down.", ar: "يعيد الهدف المشترك والاحترام، فيعود إلى الحديث بدل الانغلاق." } },
        ],
      },
    },
    {
      id: "crucial-conversations.facts-not-stories",
      title: { en: "Separate facts from stories", ar: "افصل الحقائق عن القصص" },
      goals: ["communicate", "decide"],
      roles: [],
      minutes: 3,
      slides: [
        { kind: "cover", kicker: { en: "Master your stories", ar: "تحكّم في قصصك" }, title: { en: "It isn't what happened that makes you angry. It's the story you tell yourself about it.", ar: "ليس ما حدث هو ما يغضبك، بل القصة التي ترويها لنفسك عنه." } },
        { kind: "idea", title: { en: "From facts to feelings", ar: "من الحقائق إلى المشاعر" }, body: { en: "We see something, tell ourselves a story about why it happened, feel an emotion, then act. The story comes so fast that we mistake it for a fact.", ar: "نرى شيئًا، فنروي لأنفسنا قصة عن سببه، فنشعر بانفعال، ثم نتصرف. وتأتي القصة بسرعة كبيرة حتى نظنها حقيقة." } },
        { kind: "contrast", title: { en: "Fact or story?", ar: "حقيقة أم قصة؟" }, avoid: { en: "\"Khalid doesn't respect my time.\" That's a story.", ar: "«خالد لا يحترم وقتي». هذه قصة." }, instead: { en: "\"Khalid joined the last three meetings fifteen minutes late.\" That's a fact you can discuss.", ar: "«تأخر خالد ربع ساعة عن الاجتماعات الثلاثة الأخيرة». هذه حقيقة يمكن مناقشتها." } },
        { kind: "steps", title: { en: "Watch for three convenient stories", ar: "احذر ثلاث قصص مريحة" }, steps: [
          { en: "Victim: \"It's not my fault.\"", ar: "الضحية: «ليس الذنب ذنبي»." },
          { en: "Villain: \"They're doing it on purpose.\"", ar: "الشرير: «إنه يتعمد ذلك»." },
          { en: "Helpless: \"There's nothing I can do.\"", ar: "العاجز: «لا أستطيع فعل شيء»." },
        ] },
        { kind: "rule", text: { en: "Ask: why would a reasonable, decent person do this?", ar: "اسأل نفسك: لماذا قد يفعل شخص عاقل ومحترم هذا؟" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time you're upset with someone, write down only the facts: what you saw and heard. Then write one other story that could explain them.", ar: "حين تنزعج من أحد في المرة القادمة، اكتب الحقائق فقط: ما رأيته وما سمعته. ثم اكتب قصة أخرى قد تفسّرها." } },
      ],
      takeaway: { en: "Your feelings come from the story you tell, not just the facts. Separate the two, and ask why a decent person might act this way.", ar: "مشاعرك تنبع من القصة التي ترويها لا من الحقائق وحدها. افصل بينهما، واسأل لماذا قد يتصرف شخص محترم هكذا." },
      practice: {
        situation: { en: "Fatima's manager approved a colleague's project and hasn't replied to her proposal in two weeks. She's starting to think he's sidelining her.", ar: "وافق مدير فاطمة على مشروع زميلة لها، ولم يرد على مقترحها منذ أسبوعين، فبدأت تظن أنه يهمّشها." },
        question: { en: "What's the most useful thing for Fatima to do?", ar: "ما أنفع ما تفعله فاطمة؟" },
        options: [
          { text: { en: "Separate the fact (no reply in two weeks) from her story, and ask him what's holding it up.", ar: "تفصل الحقيقة، وهي عدم الرد منذ أسبوعين، عن قصتها، ثم تسأله عمّا يؤخر مقترحها." }, correct: true, why: { en: "Starting from facts and asking keeps the door open; her story may be wrong.", ar: "البدء بالحقائق والسؤال يُبقي الباب مفتوحًا، فقد تكون قصتها خاطئة." } },
          { text: { en: "Tell him she feels sidelined, since her colleague's project was approved first, and that it isn't fair.", ar: "تخبره بأنها تشعر بالتهميش بعد أن اعتُمد مشروع زميلتها قبل مقترحها، وبأن هذا ليس عدلًا." }, correct: false, why: { en: "She'd be presenting her story as fact, which puts him on the defensive.", ar: "ستعرض قصتها على أنها حقيقة، فيتخذ موقفًا دفاعيًا." } },
          { text: { en: "Accept it, stop sending proposals and focus on her current tasks.", ar: "تتقبل الأمر وتتوقف عن تقديم المقترحات وتركز على مهامها الحالية." }, correct: false, why: { en: "That's the helpless story: she gives up without knowing what actually happened.", ar: "هذه قصة العاجز: تستسلم دون أن تعرف ما حدث فعلًا." } },
        ],
      },
    },
    {
      id: "crucial-conversations.state-your-path",
      title: { en: "Say the hard thing well", ar: "قل الكلام الصعب بلباقة" },
      goals: ["communicate", "influence"],
      roles: ["manager", "engineer", "hr"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "State your path", ar: "اعرض مسارك" }, title: { en: "You can say almost anything if you start with facts and stay open to being wrong.", ar: "يمكنك أن تقول أي شيء تقريبًا إذا بدأت بالحقائق وبقيت منفتحًا على احتمال خطئك." } },
        { kind: "steps", title: { en: "How to say it", ar: "كيف تقوله" }, steps: [
          { en: "Share your facts: what you saw, without judgement.", ar: "شارك الحقائق: ما رأيته، دون أحكام." },
          { en: "Tell your story, tentatively: \"I'm starting to wonder if…\"", ar: "اروِ قصتك بحذر: «بدأت أتساءل إن كان…»." },
          { en: "Ask for their view, and mean it.", ar: "اسأله عن رأيه، وكن صادقًا في سؤالك." },
          { en: "Invite them to disagree: \"Tell me if I've got this wrong.\"", ar: "ادعه إلى مخالفتك: «أخبرني إن كنت مخطئًا»." },
        ] },
        { kind: "script", title: { en: "In practice", ar: "في الواقع" }, lines: [
          { who: "you", text: { en: "The last two client reports went out with figures that didn't match the dashboard.", ar: "صدر آخر تقريرين للعميل بأرقام لا تطابق لوحة البيانات." } },
          { who: "you", text: { en: "I'm starting to wonder if the deadline is too tight to check them. Is that what's happening, or am I missing something?", ar: "بدأت أتساءل إن كان الموعد النهائي أضيق من أن يسمح بمراجعتها. هل هذا ما يحدث، أم يفوتني شيء؟" } },
          { who: "them", text: { en: "Honestly, yes. I get the data the night before.", ar: "بصراحة، نعم. تصلني البيانات في الليلة السابقة." } },
        ] },
        { kind: "rule", text: { en: "Be confident about your facts and humble about your story.", ar: "كن واثقًا من حقائقك، ومتواضعًا في قصتك." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick a concern you've been sitting on. Write it as one fact, one tentative story and one question, then raise it this week.", ar: "اختر قلقًا تؤجل طرحه منذ مدة، واكتبه في صورة حقيقة واحدة وقصة حذرة وسؤال واحد، ثم اطرحه هذا الأسبوع." } },
      ],
      takeaway: { en: "Start with facts, offer your story as a possibility, then ask for their view. Firm on facts, open on conclusions.", ar: "ابدأ بالحقائق، واطرح قصتك احتمالًا، ثم اسأل عن رأي الطرف الآخر. كن ثابتًا في الحقائق، مرنًا في الاستنتاجات." },
      practice: {
        situation: { en: "Ziad, a project lead, notices that a teammate has left early three days this week while the release is behind schedule.", ar: "يلاحظ زياد، قائد المشروع، أن زميلًا في الفريق غادر مبكرًا ثلاثة أيام هذا الأسبوع، بينما تأخر موعد الإصدار." },
        question: { en: "How should Ziad raise it?", ar: "كيف يطرح زياد الأمر؟" },
        options: [
          { text: { en: "\"You obviously don't care about this release.\"", ar: "«واضح أن هذا الإصدار لا يهمك»." }, correct: false, why: { en: "It opens with a harsh story stated as fact, so the teammate will only defend himself.", ar: "يبدأ بقصة قاسية يقدّمها على أنها حقيقة، فلن يفعل زميله إلا الدفاع عن نفسه." } },
          { text: { en: "\"I noticed you left early three days this week, and the release is behind. Is something going on?\"", ar: "«لاحظت أنك غادرت مبكرًا ثلاثة أيام هذا الأسبوع، والإصدار متأخر. هل هناك ما يشغلك؟»" }, correct: true, why: { en: "Facts first, then a genuine question, leaves room for an explanation Ziad doesn't know yet.", ar: "البدء بالحقائق ثم بسؤال صادق يترك مجالًا لتفسير لا يعرفه زياد بعد." } },
          { text: { en: "Say nothing for now, keep a note of the dates, and bring it up in his annual review.", ar: "لا يقول شيئًا الآن، بل يدوّن التواريخ ويذكر الأمر في تقييمه السنوي." }, correct: false, why: { en: "Silence now and a surprise later damage trust more than an honest talk would.", ar: "الصمت الآن والمفاجأة لاحقًا يضرّان بالثقة أكثر من حديث صريح." } },
        ],
      },
    },
    {
      id: "crucial-conversations.who-does-what",
      title: { en: "Agree who does what by when", ar: "اتفقوا على من يفعل ماذا ومتى" },
      goals: ["communicate", "lead", "decide"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Move to action", ar: "من الحوار إلى العمل" }, title: { en: "A great conversation with no clear next step is just a nice chat. Decide who does what by when.", ar: "الحوار الرائع بلا خطوة تالية واضحة مجرد دردشة لطيفة، فحددوا من يفعل ماذا ومتى." } },
        { kind: "idea", title: { en: "Decide how you'll decide", ar: "اتفقوا على طريقة القرار" }, body: { en: "Before choosing, agree on how: will one person decide, decide after consulting others, put it to a vote, or need everyone's agreement? Unclear decision rules leave people let down.", ar: "قبل أن تختاروا، اتفقوا على الطريقة: هل يقرر شخص واحد، أم يقرر بعد استشارة الآخرين، أم بالتصويت، أم يلزم إجماع الجميع؟ فغموض طريقة القرار يخيّب الآمال." } },
        { kind: "steps", title: { en: "Before anyone leaves", ar: "قبل أن يغادر أحد" }, steps: [
          { en: "Who: one named person, not \"the team\".", ar: "من: شخص واحد باسمه، لا «الفريق»." },
          { en: "What: a clear result, not a vague intention.", ar: "ماذا: نتيجة واضحة، لا نية مبهمة." },
          { en: "When: a real date.", ar: "متى: موعد محدد." },
          { en: "Follow-up: how and when you'll check in.", ar: "المتابعة: كيف ومتى ستتابعون." },
        ] },
        { kind: "rule", text: { en: "\"We'll look into it\" usually means nobody will.", ar: "عبارة «سننظر في الأمر» تعني غالبًا أن أحدًا لن يفعل." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "End your next meeting by reading out each action with its owner and date, and send them in writing within the hour.", ar: "اختم اجتماعك القادم بقراءة كل مهمة مع اسم المسؤول عنها وموعدها، وأرسلها مكتوبة خلال ساعة." } },
      ],
      takeaway: { en: "Turn agreement into action: agree how you'll decide, then name who does what by when and how you'll follow up.", ar: "حوّل الاتفاق إلى عمل: اتفقوا على طريقة القرار، ثم حددوا من يفعل ماذا ومتى وكيف ستتابعون." },
      practice: {
        situation: { en: "After a tense but honest meeting about a client complaint, everyone agrees: \"We need to improve our response times.\" People start packing up.", ar: "بعد اجتماع متوتر لكنه صريح بشأن شكوى أحد العملاء، يتفق الجميع على أن «علينا تحسين سرعة الاستجابة»، ويبدأ الحاضرون في جمع أغراضهم." },
        question: { en: "What should the person leading the meeting do?", ar: "ماذا يفعل من يدير الاجتماع؟" },
        options: [
          { text: { en: "Thank everyone. The honest conversation was the hard part.", ar: "يشكر الجميع، فالمحادثة الصريحة كانت الجزء الأصعب." }, correct: false, why: { en: "Without owners and dates, the agreement fades and the complaint comes back.", ar: "دون مسؤولين ومواعيد يتلاشى الاتفاق وتعود الشكوى." } },
          { text: { en: "Ask the team to think of ideas for faster responses and share them sometime next week.", ar: "يطلب من الفريق اقتراح أفكار لتسريع الاستجابة ومشاركتها في وقت ما الأسبوع القادم." }, correct: false, why: { en: "\"Sometime\" and \"the team\" mean that no one owns it.", ar: "عبارتا «في وقت ما» و«الفريق» تعنيان أن أحدًا لا يتحمل المسؤولية." } },
          { text: { en: "\"Before we go: Mona drafts a response-time target by Tuesday, and we review it Wednesday at ten.\"", ar: "«قبل أن نغادر: تُعدّ منى مسودة لهدف زمن الاستجابة قبل الثلاثاء، ونراجعها الأربعاء في العاشرة»." }, correct: true, why: { en: "A named owner, a clear result, a date and a follow-up turn talk into action.", ar: "مسؤول محدد ونتيجة واضحة وموعد ومتابعة، كلها تحوّل الكلام إلى عمل." } },
        ],
      },
    },
  ],
};
