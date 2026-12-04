import type { Book } from "../types";

/**
 * Ideas from Chris Voss's "Never Split the Difference" (2016), explained in
 * our own words. The reference book for the others: tone, length and the
 * shape of each lesson.
 */
export const neverSplitTheDifference: Book = {
  id: "never-split-the-difference",
  title: { en: "Never Split the Difference", ar: "لا تقسم الفرق" },
  author: "Chris Voss",
  year: 2016,
  topic: "negotiate",
  tone: "violet",
  icon: "handshake",
  tagline: { en: "A hostage negotiator's tools for everyday deals", ar: "أدوات مفاوض الرهائن لصفقات كل يوم" },
  bigIdea: {
    en: "People decide with their feelings first and justify with logic later. So the best negotiators don't out-argue the other side: they listen until the other side feels understood, then guide them with questions.",
    ar: "يقرر الناس بمشاعرهم أولًا ثم يبررون قرارهم بالمنطق. لذلك لا يتفوق المفاوض البارع بالحجة، بل يصغي حتى يشعر الطرف الآخر بأنه مفهوم، ثم يوجهه بالأسئلة.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Negotiation isn't a battle of logic. It's a conversation about feelings.", ar: "التفاوض ليس معركة منطق، بل حوار حول المشاعر." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Chris Voss spent years negotiating kidnappings for the FBI. He found that the tactics of tense, high-stakes talks work just as well on a salary, a client or a landlord.", ar: "أمضى كريس فوس سنوات يفاوض الخاطفين لصالح مكتب التحقيقات الفيدرالي، ووجد أن أساليب المفاوضات المتوترة تنجح أيضًا مع الراتب والعميل والمالك." } },
    { kind: "steps", title: { en: "His method in three moves", ar: "طريقته في ثلاث خطوات" }, steps: [
      { en: "Listen to understand, not to reply.", ar: "أصغِ لتفهم، لا لترد." },
      { en: "Name what the other side feels.", ar: "سمِّ ما يشعر به الطرف الآخر." },
      { en: "Ask open questions that make them solve your problem.", ar: "اطرح أسئلة مفتوحة تجعله يحل مشكلتك بنفسه." },
    ] },
    { kind: "rule", text: { en: "Your goal isn't \"yes\". It's \"that's right\".", ar: "هدفك ليس «نعم»، بل «هذا صحيح»." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Labelling, mirroring, calibrated questions, \"that's right\" and the accusation audit. Scroll the feed to learn each one, then try it in practice.", ar: "تسمية المشاعر، والمحاكاة، والأسئلة المدروسة، و«هذا صحيح»، وقائمة الاتهامات. تابع التصفح لتتعلم كلًّا منها، ثم جربه في التمرين." } },
  ],
  lessons: [
    {
      id: "never-split-the-difference.label",
      title: { en: "Name the feeling", ar: "سمِّ الشعور" },
      goals: ["negotiate", "communicate"],
      roles: ["sales", "manager", "hr", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Tactical empathy", ar: "التعاطف التكتيكي" }, title: { en: "The fastest way to calm someone down is to say what they feel.", ar: "أسرع طريقة لتهدئة أحد هي أن تقول له ما يشعر به." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Putting a name on an emotion takes the heat out of it. The other person feels seen, and stops defending, so they start listening to you.", ar: "حين تسمّي الشعور تخفّ حدّته. يشعر الطرف الآخر بأنك تراه، فيتوقف عن الدفاع ويبدأ الإصغاء إليك." } },
        { kind: "steps", title: { en: "How to label", ar: "كيف تسمّي الشعور" }, steps: [
          { en: "Notice the emotion behind the words.", ar: "التقط الشعور الكامن وراء الكلمات." },
          { en: "Start with \"It sounds like…\" or \"It seems like…\".", ar: "ابدأ بعبارة «يبدو أن…» أو «يبدو لي أنك…»." },
          { en: "Then stop talking and let the label land.", ar: "ثم توقف عن الكلام ودع العبارة تصل." },
        ] },
        { kind: "contrast", title: { en: "Say \"it sounds like\", not \"I hear\"", ar: "قل «يبدو أن»، لا «أنا أسمعك»" }, avoid: { en: "\"I hear that you're frustrated.\" It puts you at the centre.", ar: "«أسمع أنك منزعج». العبارة تجعلك أنت المحور." }, instead: { en: "\"It sounds like this delay has really cost you.\" It keeps the focus on them.", ar: "«يبدو أن هذا التأخير كلّفك كثيرًا». العبارة تبقي التركيز عليه." } },
        { kind: "script", title: { en: "In a real conversation", ar: "في محادثة حقيقية" }, lines: [
          { who: "them", text: { en: "This is the third time the order is late. I'm done.", ar: "هذه ثالث مرة يتأخر فيها الطلب. لقد سئمت." } },
          { who: "you", text: { en: "It sounds like you've been let down more than once and you're running out of patience.", ar: "يبدو أننا خذلناك أكثر من مرة وأن صبرك بدأ ينفد." } },
          { who: "them", text: { en: "Exactly. My own customers are waiting on this.", ar: "بالضبط. عملائي ينتظرون هذا الطلب." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next tense message or meeting, label one feeling before you explain or defend anything. Watch how the tone changes.", ar: "في رسالتك أو اجتماعك المتوتر القادم، سمِّ شعورًا واحدًا قبل أن تشرح أو تدافع عن أي شيء، ولاحظ كيف تتغير النبرة." } },
      ],
      takeaway: { en: "Before you argue, name what the other person feels. Understanding comes before persuading.", ar: "قبل أن تجادل، سمِّ ما يشعر به الطرف الآخر. الفهم يسبق الإقناع." },
      practice: {
        situation: { en: "A colleague snaps in a meeting: \"Every time we plan something, priorities change the next day.\"", ar: "يقول زميل بانفعال في الاجتماع: «كلما خططنا لشيء تغيرت الأولويات في اليوم التالي»." },
        question: { en: "What's the best first thing to say?", ar: "ما أفضل ما تقوله أولًا؟" },
        options: [
          { text: { en: "\"That's not true. We've kept almost every plan this quarter, and I can show you the tracker.\"", ar: "«هذا غير صحيح، فقد التزمنا بكل الخطط تقريبًا هذا الربع، ويمكنني أن أريك جدول المتابعة»." }, correct: false, why: { en: "Correcting the facts first makes them defend their feeling instead of hearing you.", ar: "تصحيح الوقائع أولًا يدفعه إلى الدفاع عن شعوره بدل أن يسمعك." } },
          { text: { en: "\"It sounds like the constant changes are making it hard to get real work done.\"", ar: "«يبدو أن التغييرات المستمرة تصعّب إنجاز عمل حقيقي»." }, correct: true, why: { en: "A label names the frustration behind the words, so they feel understood and calm down.", ar: "العبارة تسمّي الإحباط الكامن وراء الكلام، فيشعر بأنه مفهوم ويهدأ." } },
          { text: { en: "\"Let's stay positive and focus on the agenda.\"", ar: "«لنبقَ إيجابيين ونركز على جدول الأعمال»." }, correct: false, why: { en: "Brushing the feeling aside tells them it doesn't matter, and it comes back later.", ar: "تجاهل الشعور يخبره بأنه لا يهم، فيعود لاحقًا بقوة أكبر." } },
        ],
      },
    },
    {
      id: "never-split-the-difference.mirror",
      title: { en: "Mirror the last words", ar: "كرّر آخر الكلمات" },
      goals: ["negotiate", "communicate"],
      roles: ["sales", "hr", "freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Mirroring", ar: "المحاكاة" }, title: { en: "Repeat three words, then stay quiet. People will tell you more.", ar: "كرّر ثلاث كلمات ثم اصمت، وسيخبرك الناس بالمزيد." } },
        { kind: "idea", title: { en: "What a mirror is", ar: "ما المحاكاة" }, body: { en: "A mirror is the last one to three words someone said, repeated as a gentle question. It shows you're listening and invites them to keep going.", ar: "المحاكاة أن تكرر آخر كلمة أو كلمتين أو ثلاث قالها محدثك بنبرة سؤال لطيف. تظهر أنك تصغي وتدعوه إلى المتابعة." } },
        { kind: "steps", title: { en: "How to mirror", ar: "كيف تحاكي" }, steps: [
          { en: "Pick the last few words, or the most important ones.", ar: "اختر آخر الكلمات أو أهمها." },
          { en: "Repeat them with a slight upward tone, like a question.", ar: "كرّرها بنبرة صاعدة قليلًا كأنها سؤال." },
          { en: "Wait at least four seconds. Let the silence work.", ar: "انتظر أربع ثوانٍ على الأقل، ودع الصمت يعمل." },
        ] },
        { kind: "script", title: { en: "Getting the real reason", ar: "الوصول إلى السبب الحقيقي" }, lines: [
          { who: "them", text: { en: "We need this done by Friday.", ar: "نحتاج إلى إنجاز هذا قبل الجمعة." } },
          { who: "you", text: { en: "By Friday?", ar: "قبل الجمعة؟" } },
          { who: "them", text: { en: "Yes, the board sees the numbers on Monday, so we need a draft to review first.", ar: "نعم، يطّلع مجلس الإدارة على الأرقام يوم الاثنين، فنحتاج إلى مسودة نراجعها أولًا." } },
        ] },
        { kind: "rule", text: { en: "A mirror costs three words and buys you information.", ar: "المحاكاة تكلفك ثلاث كلمات وتمنحك معلومات." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "When someone gives you a demand or a vague answer, mirror it once instead of replying. Count to four in your head.", ar: "حين يطلب منك أحد شيئًا أو يجيبك إجابة مبهمة، حاكِ كلامه مرة واحدة بدل الرد، وعُدّ في سرّك إلى أربعة." } },
      ],
      takeaway: { en: "Repeat the last words as a question and wait. Silence pulls out the details people usually hold back.", ar: "كرّر آخر الكلمات بنبرة سؤال وانتظر. الصمت يستخرج التفاصيل التي يخفيها الناس عادة." },
      practice: {
        situation: { en: "A client says: \"Your proposal is good, but the timing doesn't really work for us.\"", ar: "يقول عميل: «عرضكم جيد، لكن التوقيت لا يناسبنا فعلًا»." },
        question: { en: "Which reply will tell you the most?", ar: "أي رد سيكشف لك أكثر؟" },
        options: [
          { text: { en: "\"No problem, we can start whenever suits you. Just name the month.\"", ar: "«لا مشكلة، يمكننا البدء متى يناسبكم، حدّدوا الشهر فقط»." }, correct: false, why: { en: "You give ground before you know what the problem with the timing is.", ar: "تتنازل قبل أن تعرف ما مشكلة التوقيت أصلًا." } },
          { text: { en: "\"Can I ask why the timing doesn't work for you right now?\"", ar: "«هل لي أن أسأل لماذا لا يناسبكم التوقيت حاليًا؟»" }, correct: false, why: { en: "\"Why\" can sound like an accusation and makes people justify themselves.", ar: "سؤال «لماذا» قد يبدو اتهامًا ويدفع الناس إلى تبرير موقفهم." } },
          { text: { en: "\"The timing doesn't work?\" …and then wait.", ar: "«التوقيت لا يناسبكم؟»… ثم انتظر." }, correct: true, why: { en: "The mirror invites them to explain in their own words, and the pause gives them room to.", ar: "المحاكاة تدعوه إلى الشرح بكلماته، والصمت يمنحه المساحة لذلك." } },
        ],
      },
    },
    {
      id: "never-split-the-difference.calibrated",
      title: { en: "Ask \"how\" and \"what\"", ar: "اسأل «كيف» و«ماذا»" },
      goals: ["negotiate", "influence"],
      roles: ["sales", "freelancer", "founder", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Calibrated questions", ar: "الأسئلة المدروسة" }, title: { en: "\"How am I supposed to do that?\" is one of the strongest things you can say.", ar: "«كيف يُفترض أن أفعل ذلك؟» من أقوى ما يمكنك قوله." } },
        { kind: "idea", title: { en: "Questions that hand over the problem", ar: "أسئلة تنقل المشكلة إلى الطرف الآخر" }, body: { en: "Open questions starting with \"how\" or \"what\" make the other side think about your constraints. They feel in control while they work out a solution that suits you.", ar: "الأسئلة المفتوحة التي تبدأ بـ«كيف» أو «ماذا» تجعل الطرف الآخر يفكر في قيودك. يشعر بأنه يمسك بزمام الأمر بينما يصل إلى حل يناسبك." } },
        { kind: "contrast", title: { en: "Open, not closed", ar: "مفتوح لا مغلق" }, avoid: { en: "\"Can you lower the price?\" Yes or no, and usually no.", ar: "«هل يمكنك خفض السعر؟» إجابته نعم أو لا، وغالبًا لا." }, instead: { en: "\"How can we make this work within my budget?\"", ar: "«كيف يمكننا إنجاح هذا ضمن ميزانيتي؟»" } },
        { kind: "steps", title: { en: "Questions to keep ready", ar: "أسئلة تحتفظ بها" }, steps: [
          { en: "\"What about this is most important to you?\"", ar: "«ما أهم ما في هذا الأمر بالنسبة إليك؟»" },
          { en: "\"How would you like me to proceed?\"", ar: "«كيف تفضّل أن أتابع؟»" },
          { en: "\"What's making this hard for you?\"", ar: "«ما الذي يصعّب هذا عليك؟»" },
          { en: "\"How am I supposed to do that?\"", ar: "«كيف يُفترض أن أفعل ذلك؟»" },
        ] },
        { kind: "rule", text: { en: "Avoid \"why\". It sounds like blame. Ask \"what\" instead.", ar: "تجنّب «لماذا» فهي توحي باللوم، واسأل «ماذا» بدلًا منها." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time you get an unreasonable request, don't refuse. Ask, calmly: \"How am I supposed to do that?\" and let them answer.", ar: "حين يصلك طلب غير معقول في المرة القادمة، لا ترفضه. اسأل بهدوء: «كيف يُفترض أن أفعل ذلك؟» ودعه يجيب." } },
      ],
      takeaway: { en: "Turn demands into \"how\" and \"what\" questions. Let the other side solve your problem.", ar: "حوّل المطالب إلى أسئلة تبدأ بـ«كيف» و«ماذا»، ودع الطرف الآخر يحل مشكلتك." },
      practice: {
        situation: { en: "Your manager asks you to take on a big new project on top of everything you already have.", ar: "يطلب منك مديرك تولّي مشروع كبير جديد فوق كل ما لديك من عمل." },
        question: { en: "What's the strongest response?", ar: "ما أقوى رد؟" },
        options: [
          { text: { en: "\"Sure, leave it with me. I'll find a way to fit it in with everything else.\"", ar: "«بالتأكيد، اتركه لي، وسأجد طريقة أوفّق بها بينه وبين بقية عملي»." }, correct: false, why: { en: "You accept the problem alone, and your manager never sees the trade-off.", ar: "تتحمل المشكلة وحدك، ولا يرى مديرك المقايضة أبدًا." } },
          { text: { en: "\"I can't take it on. I'm already overloaded with the audit and the Q3 launch.\"", ar: "«لا أستطيع توليه، فأنا مثقل أصلًا بالتدقيق وبإطلاق الربع الثالث»." }, correct: false, why: { en: "A flat no closes the conversation and can sound unwilling.", ar: "الرفض القاطع يغلق الحوار وقد يبدو تهربًا." } },
          { text: { en: "\"I want to do it well. What should I move to make room for it?\"", ar: "«أريد أن أنجزه جيدًا، فما الذي أؤجله لأفسح له مكانًا؟»" }, correct: true, why: { en: "A \"what\" question shares the problem and makes your manager choose the priority.", ar: "سؤال «ماذا» يشرك مديرك في المشكلة ويجعله يختار الأولوية." } },
        ],
      },
    },
    {
      id: "never-split-the-difference.thats-right",
      title: { en: "Aim for \"that's right\"", ar: "اسعَ إلى «هذا صحيح»" },
      goals: ["negotiate", "communicate", "influence"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "The breakthrough moment", ar: "لحظة الانفراج" }, title: { en: "\"You're right\" ends the talk. \"That's right\" changes it.", ar: "«معك حق» تنهي الحديث، أما «هذا صحيح» فتغيّره." } },
        { kind: "idea", title: { en: "Two phrases, two meanings", ar: "عبارتان ومعنيان" }, body: { en: "People say \"you're right\" to make you stop talking. They say \"that's right\" when they feel truly understood. That second moment is when minds start to move.", ar: "يقول الناس «معك حق» ليجعلوك تتوقف عن الكلام، ويقولون «هذا صحيح» حين يشعرون بأنهم مفهومون حقًا. في هذه اللحظة تبدأ القناعات بالتحرك." } },
        { kind: "steps", title: { en: "How to get there", ar: "كيف تصل إليها" }, steps: [
          { en: "Listen for their view, their reasons and their feelings.", ar: "أصغِ إلى رأيه وأسبابه ومشاعره." },
          { en: "Summarise it back in your own words, better than they said it.", ar: "لخّصه بكلماتك أفضل مما قاله هو." },
          { en: "Keep refining until you hear \"that's right\".", ar: "واصل التحسين حتى تسمع «هذا صحيح»." },
        ] },
        { kind: "script", title: { en: "A summary that lands", ar: "تلخيص يصيب الهدف" }, lines: [
          { who: "you", text: { en: "So the budget isn't the real issue. You've been burned by a supplier who over-promised, and you can't risk that again with your own boss watching.", ar: "إذن الميزانية ليست المشكلة الحقيقية. خذلك مورّد بالغ في وعوده، ولا يمكنك المجازفة بتكرار ذلك ومديرك يراقب." } },
          { who: "them", text: { en: "That's right. That's exactly it.", ar: "هذا صحيح، هذا بالضبط ما في الأمر." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before you make your case in a disagreement, summarise the other side's position out loud. Don't move on until they agree with your summary.", ar: "قبل أن تعرض حجتك في خلاف، لخّص موقف الطرف الآخر بصوت مسموع، ولا تنتقل حتى يوافق على تلخيصك." } },
      ],
      takeaway: { en: "Summarise their view until they say \"that's right\". Only then make your case.", ar: "لخّص رأيهم حتى يقولوا «هذا صحيح»، وبعدها فقط اعرض حجتك." },
      practice: {
        situation: { en: "You've spent ten minutes explaining your plan. The other side says: \"Fine, you're right.\" Their arms are crossed.", ar: "أمضيت عشر دقائق تشرح خطتك، فقال الطرف الآخر: «حسنًا، معك حق»، وهو عاقد ذراعيه." },
        question: { en: "What does that tell you, and what next?", ar: "ماذا يعني ذلك، وما خطوتك التالية؟" },
        options: [
          { text: { en: "They've agreed. Confirm the next steps and a start date, and close before the mood shifts.", ar: "لقد وافق، فثبّت الخطوات التالية وموعد البدء، وأنهِ الحديث قبل أن يتغير مزاجه." }, correct: false, why: { en: "\"You're right\" often means \"please stop\". A deal made now may quietly fall apart.", ar: "«معك حق» تعني غالبًا «توقف من فضلك»، وأي اتفاق الآن قد ينهار بصمت." } },
          { text: { en: "Stop selling. Summarise their concerns until they say \"that's right\".", ar: "توقف عن الإقناع، ولخّص مخاوفه حتى يقول «هذا صحيح»." }, correct: true, why: { en: "They haven't felt heard yet. Understanding their view is what turns compliance into agreement.", ar: "لم يشعر بعد بأنك سمعته، وفهم رأيه هو ما يحوّل المجاراة إلى موافقة حقيقية." } },
          { text: { en: "Repeat your strongest argument once more.", ar: "كرر أقوى حججك مرة أخرى." }, correct: false, why: { en: "More pushing deepens resistance; they've stopped listening.", ar: "مزيد من الضغط يعمّق المقاومة، فقد توقف عن الإصغاء." } },
        ],
      },
    },
    {
      id: "never-split-the-difference.accusation-audit",
      title: { en: "Say the worst first", ar: "قل الأسوأ أولًا" },
      goals: ["negotiate", "communicate"],
      roles: ["sales", "manager", "freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "The accusation audit", ar: "قائمة الاتهامات" }, title: { en: "Say the bad thing they're thinking before they can.", ar: "قل الشيء السيئ الذي يفكر فيه قبل أن يقوله هو." } },
        { kind: "idea", title: { en: "Take the sting out early", ar: "انزع الشوكة مبكرًا" }, body: { en: "Before delivering bad news or a tough ask, list the negative things the other side might think about you. Said out loud by you, they lose their power.", ar: "قبل أن تنقل خبرًا سيئًا أو طلبًا صعبًا، عدّد الأفكار السلبية التي قد تخطر للطرف الآخر عنك. حين تقولها أنت تفقد قوتها." } },
        { kind: "steps", title: { en: "How to run one", ar: "كيف تجريها" }, steps: [
          { en: "Write down every accusation they could make, even unfair ones.", ar: "اكتب كل اتهام قد يوجهه إليك، حتى غير المنصف منها." },
          { en: "Open with them: \"You're probably going to think…\"", ar: "ابدأ بها: «ربما ستظن أن…»" },
          { en: "Pause. Then make your point.", ar: "توقف قليلًا، ثم اعرض ما لديك." },
        ] },
        { kind: "script", title: { en: "Before a price increase", ar: "قبل رفع السعر" }, lines: [
          { who: "you", text: { en: "You're probably going to think we're taking advantage of you, and that after two years you deserve better than a price rise. That's fair to feel.", ar: "ربما ستظن أننا نستغلك، وأنك بعد عامين تستحق أفضل من رفع السعر. ومن حقك أن تشعر بذلك." } },
          { who: "them", text: { en: "Well… it's not that bad. What's going on?", ar: "حسنًا… الأمر ليس بهذا السوء. ما الذي يحدث؟" } },
        ] },
        { kind: "rule", text: { en: "Name the fear and it shrinks. Hide it and it grows.", ar: "سمِّ المخاوف فتصغر، وأخفها فتكبر." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before your next difficult email or call, write three things the other person might think badly of you. Open with them, in their words.", ar: "قبل رسالتك أو مكالمتك الصعبة القادمة، اكتب ثلاثة أشياء سيئة قد يظنها الطرف الآخر عنك، وابدأ بها كما قد يقولها هو." } },
      ],
      takeaway: { en: "List the accusations before the hard conversation and say them first. Fears named out loud lose their grip.", ar: "عدّد الاتهامات قبل المحادثة الصعبة وقلها أولًا. المخاوف التي تُقال بصوت عالٍ تفقد سطوتها." },
      practice: {
        situation: { en: "You have to tell your team that the bonus they were expecting will be delayed by three months.", ar: "عليك أن تخبر فريقك بأن المكافأة التي ينتظرونها ستتأخر ثلاثة أشهر." },
        question: { en: "How do you open?", ar: "كيف تبدأ؟" },
        options: [
          { text: { en: "\"Good news first: the company had a strong quarter overall, and our team beat its targets.\"", ar: "«لنبدأ بالخبر الجيد: حققت الشركة ربعًا قويًا، وتجاوز فريقنا أهدافه»." }, correct: false, why: { en: "Softening with good news feels like spin once the bad news arrives.", ar: "التمهيد بخبر جيد يبدو تلاعبًا حين يصل الخبر السيئ." } },
          { text: { en: "\"This is going to feel unfair, and some of you will think leadership broke a promise. I'd think that too.\"", ar: "«سيبدو هذا ظلمًا، وسيظن بعضكم أن الإدارة أخلفت وعدها، وكنت سأظن ذلك أيضًا»." }, correct: true, why: { en: "Naming their likely reaction first shows respect and lowers the defensiveness that follows.", ar: "تسمية ردة فعلهم المتوقعة أولًا تظهر الاحترام وتخفف الدفاعية التي تليها." } },
          { text: { en: "\"It's out of my hands, the decision came from above.\"", ar: "«الأمر ليس بيدي، القرار جاء من الأعلى»." }, correct: false, why: { en: "Distancing yourself protects you but leaves their feelings unaddressed.", ar: "التنصل يحميك لكنه يترك مشاعرهم بلا اهتمام." } },
        ],
      },
    },
  ],
};
