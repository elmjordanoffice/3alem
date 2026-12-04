import type { SkillTrack } from "./types";

/**
 * Leadership. Tracks are written against the framework's behavioural anchors
 * for each sub-skill (src/lib/framework/data.ts): the lesson teaches the move
 * from Developing towards Advanced, and the three practice questions are
 * pitched at Developing, Proficient and Advanced. Leadership here doesn't need
 * a title: influence, ownership and courage are written for anyone.
 */
export const leadership: SkillTrack[] = [
  {
    skill: "leadership.setting-direction",
    lesson: {
      id: "leadership.setting-direction",
      title: { en: "Give a goal people can steer by", ar: "أعطِ فريقك هدفًا يهتدي به" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Setting direction", ar: "تحديد الاتجاه" }, title: { en: "A list of tasks isn't a direction. People need to know what they're aiming at, and why.", ar: "قائمة المهام ليست اتجاهًا، فالناس يحتاجون إلى أن يعرفوا ما يسعون إليه ولماذا." } },
        { kind: "contrast", title: { en: "Vague goal, usable goal", ar: "هدف مبهم وهدف قابل للتنفيذ" }, avoid: { en: "\"Let's improve customer service this quarter.\"", ar: "«لنحسّن خدمة العملاء هذا الربع»." }, instead: { en: "\"Reply to every complaint within one working day by quarter end, because slow replies are costing us renewals.\"", ar: "«لنردّ على كل شكوى خلال يوم عمل واحد بحلول نهاية الربع، فبطء الردود يكلّفنا عملاء لا يجددون اشتراكهم»." } },
        { kind: "steps", title: { en: "Set direction in three parts", ar: "حدّد الاتجاه بثلاثة عناصر" }, steps: [
          { en: "The goal: specific enough that you'll know when you've reached it.", ar: "الهدف: محدد بما يكفي لتعرف متى بلغته." },
          { en: "The reason: why it matters now, and what it means for the team.", ar: "السبب: لماذا يهم الآن، وما الذي يعنيه للفريق." },
          { en: "The first steps: who does what next, and how it serves the goal.", ar: "الخطوات الأولى: من يفعل ماذا، وكيف يخدم ذلك الهدف." },
        ] },
        { kind: "idea", title: { en: "Draw the edges too", ar: "ارسم الحدود أيضًا" }, body: { en: "Say what success looks like and what's out of scope. Then people can make calls without you: if a request doesn't serve the goal, they know they can say no.", ar: "بيّن كيف يبدو النجاح وما يقع خارج النطاق. عندها يستطيع فريقك أن يقرر دون الرجوع إليك، فإن جاءه طلب لا يخدم الهدف عرف أن بإمكانه الاعتذار عنه." } },
        { kind: "apply", title: { en: "Try it this week", ar: "جرّبه هذا الأسبوع" }, body: { en: "Write your team's goal in two sentences: what success looks like and why it matters. Add one line on what's out of scope. Share it, and notice which questions stop coming.", ar: "اكتب هدف فريقك في جملتين: كيف يبدو النجاح ولماذا يهم، وأضف سطرًا بما يقع خارج النطاق. شاركه مع الفريق، ولاحظ أي الأسئلة تتوقف عن الوصول إليك." } },
      ],
      takeaway: { en: "Name the goal, the reason and the first steps. Then say what's out of scope, so people can decide without you.", ar: "سمِّ الهدف وسببه والخطوات الأولى، ثم بيّن ما يقع خارج النطاق ليقرر فريقك دون الرجوع إليك." },
      practice: {
        situation: { en: "Reem is leading a team for the first time and has to tell them what the coming month is for.", ar: "تقود ريم فريقًا للمرة الأولى، وعليها أن توضّح له ما ينبغي أن يحققه في الشهر القادم." },
        question: { en: "Which opening sets a clear direction?", ar: "أي افتتاحية تحدد اتجاهًا واضحًا؟" },
        options: [
          { text: { en: "\"Let's all give it our best this month and see where we get.\"", ar: "«لنبذل جميعًا أقصى ما نستطيع هذا الشهر، ثم نرى إلى أين نصل»." }, correct: false, why: { en: "It's encouraging, but gives no goal to aim at or measure.", ar: "العبارة محفّزة، لكنها لا تقدّم هدفًا يُسعى إليه أو يُقاس." } },
          { text: { en: "\"Here are twelve tasks. Split them among yourselves.\"", ar: "«هذه اثنتا عشرة مهمة، وزّعوها فيما بينكم»." }, correct: false, why: { en: "Tasks without a goal leave people guessing what they're for.", ar: "المهام دون هدف تترك الفريق يخمّن الغاية منها." } },
          { text: { en: "\"By month end, new customers should finish sign-up without calling us, because those calls swamp support. Start with the step where most get stuck.\"", ar: "«بنهاية الشهر نريد أن يُكمل العملاء الجدد التسجيل دون الاتصال بنا، فهذه الاتصالات تُغرق فريق الدعم. ابدؤوا بالخطوة التي يتعثر فيها معظمهم»." }, correct: true, why: { en: "It names a specific goal, why it matters and where to start.", ar: "الافتتاحية تحدد هدفًا واضحًا وسبب أهميته ونقطة البداية." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Omar told his team the goal was \"a faster checkout\". Two weeks later, one engineer is shaving milliseconds off the server and another is redesigning the payment page.", ar: "أخبر عمر فريقه بأن الهدف «عملية دفع أسرع». وبعد أسبوعين، كان أحد المهندسين يقتطع أجزاء من الثانية من زمن استجابة الخادم، بينما يعيد آخر تصميم صفحة الدفع." },
      question: { en: "What should Omar do?", ar: "ماذا ينبغي أن يفعل عمر؟" },
      options: [
        { text: { en: "Turn the goal into a measurable target, say what problem it solves, and agree who tackles which part first.", ar: "يحوّل الهدف إلى مقياس محدد، ويبيّن المشكلة التي يعالجها، ويتفق معهما على توزيع العمل." }, correct: true, why: { en: "A clear target and reason let both engineers judge which work actually moves it.", ar: "الهدف المحدد وسببه يمكّنان المهندسَين من الحكم على العمل الذي يقرّبهما منه فعلًا." } },
        { text: { en: "Let both carry on: each is making checkout faster in some way, and stepping in now could cost the momentum they've built.", ar: "يتركهما يواصلان، فكلاهما يسرّع عملية الدفع بطريقة ما، وتدخّله الآن قد يُفقدهما الزخم الذي بنياه." }, correct: false, why: { en: "Both are busy, but without a shared measure their effort may not add up to anything customers notice.", ar: "كلاهما منشغل، لكن جهدهما دون مقياس مشترك قد لا يصل إلى نتيجة يلمسها العملاء." } },
        { text: { en: "Give each engineer a detailed task list for the next two weeks.", ar: "يعطي كل مهندس قائمة مهام مفصّلة للأسبوعين القادمين." }, correct: false, why: { en: "It covers the next two weeks but leaves them unable to choose well on their own after that.", ar: "القائمة تغطي الأسبوعين القادمين، لكنها لا تمكّنهما من حسن الاختيار وحدهما بعد ذلك." } },
      ],
    },
    advanced: {
      situation: { en: "You lead a small team building online booking for clinics. Sales keeps forwarding requests from prospects, your two seniors disagree on priorities, and you'll be travelling for two weeks with patchy access.", ar: "تقود فريقًا صغيرًا يبني نظام حجز إلكتروني للعيادات. يحيل إليك فريق المبيعات طلبات العملاء المحتملين باستمرار، ويختلف أقدم عضوين في الفريق على الأولويات، وستسافر أسبوعين لن يكون التواصل معك فيهما سهلًا." },
      question: { en: "Before you leave, what do you do?", ar: "ماذا تفعل قبل سفرك؟" },
      options: [
        { text: { en: "Ask the team to message you about every new request, however small, so you can decide each one yourself and keep things consistent.", ar: "تطلب من الفريق أن يراسلك بشأن كل طلب جديد مهما كان صغيرًا، لتبتّ فيه بنفسك وتضمن أن تبقى القرارات متسقة طوال سفرك." }, correct: false, why: { en: "Decisions stay consistent, but you become the bottleneck while you're hard to reach.", ar: "تبقى القرارات متسقة، لكنك تصبح عنق الزجاجة في وقت يصعب فيه الوصول إليك." } },
        { text: { en: "Agree what launch-ready means and what's out of scope for this release, and let the team judge new requests against that.", ar: "تتفق مع الفريق على معنى الجاهزية للإطلاق وما يخرج عن نطاق هذا الإصدار، وتترك له الحكم على الطلبات الجديدة." }, correct: true, why: { en: "Clear success and limits let the team make aligned calls while you're away, and sales gets consistent answers.", ar: "وضوح معايير النجاح والحدود يمكّن الفريق من اتخاذ قرارات متسقة في غيابك، ويحصل فريق المبيعات على إجابات ثابتة." } },
        { text: { en: "Tell sales to stop sending requests until you're back.", ar: "تطلب من فريق المبيعات التوقف عن إرسال الطلبات حتى تعود." }, correct: false, why: { en: "It protects focus but shuts out information that may matter, and doesn't settle the seniors' disagreement.", ar: "القرار يحمي تركيز الفريق، لكنه يحجب معلومات قد تكون مهمة، ولا يحسم خلاف العضوين." } },
      ],
    },
  },
  {
    skill: "leadership.influence-without-authority",
    lesson: {
      id: "leadership.influence-without-authority",
      title: { en: "Win support you can't order", ar: "اكسب تأييدًا لا تملك فرضه" },
      goals: ["lead", "influence"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Influence without authority", ar: "التأثير دون سلطة رسمية" }, title: { en: "When you can't tell people what to do, start from what they want.", ar: "حين لا تملك صلاحية توجيه الآخرين، ابدأ بما يريدونه هم." } },
        { kind: "idea", title: { en: "Your reasons aren't their reasons", ar: "أسبابك ليست أسبابهم" }, body: { en: "Explaining why your request matters to you rarely moves anyone. Find what the other person is measured on or worried about, then show how your request helps with that.", ar: "نادرًا ما يتحرك أحد لأنك شرحت له أهمية طلبك بالنسبة إليك. اعرف ما يُقاس عليه أداء الطرف الآخر أو ما يقلقه، ثم بيّن كيف يخدم طلبُك ذلك." } },
        { kind: "script", title: { en: "Reframing the ask", ar: "إعادة صياغة الطلب" }, lines: [
          { who: "them", text: { en: "My team is fully booked. I can't spare an analyst.", ar: "فريقي مشغول بالكامل، ولا أستطيع الاستغناء عن أي محلل." } },
          { who: "you", text: { en: "Fair. You're presenting customer losses to the board next month, aren't you?", ar: "معك حق. ألن تعرض أرقام العملاء الذين نخسرهم على مجلس الإدارة الشهر القادم؟" } },
          { who: "them", text: { en: "Yes, and the data is a mess.", ar: "بلى، والبيانات في فوضى تامة." } },
          { who: "you", text: { en: "This project cleans exactly that data. Two days of your analyst's time gets you numbers you can stand behind.", ar: "هذا المشروع ينقّي تلك البيانات تحديدًا. يومان من وقت محللك يمنحانك أرقامًا تستطيع الدفاع عنها." } },
        ] },
        { kind: "steps", title: { en: "Build support before the meeting", ar: "ابنِ التأييد قبل الاجتماع" }, steps: [
          { en: "List the two or three people whose backing decides it.", ar: "حدّد الشخصين أو الثلاثة الذين يحسم تأييدهم القرار." },
          { en: "Meet each one first and ask what would make them hesitate.", ar: "التقِ كلًّا منهم مسبقًا، واسأله عمّا قد يجعله يتردد." },
          { en: "Adjust the proposal so it answers those objections before anyone raises them.", ar: "عدّل المقترح ليجيب عن تلك الاعتراضات قبل أن يطرحها أحد." },
        ] },
        { kind: "apply", title: { en: "Your next ask", ar: "طلبك القادم" }, body: { en: "Pick one request stuck with someone you can't direct. Write down what they're measured on, and rewrite your ask in those terms before you raise it again.", ar: "اختر طلبًا عالقًا لدى شخص لا تملك توجيهه، واكتب ما يُقاس عليه أداؤه، ثم أعد صياغة طلبك بلغة تلك المقاييس قبل أن تطرحه مجددًا." } },
      ],
      takeaway: { en: "Find what the other side values, frame your ask around it, and settle objections with the key people before the decision.", ar: "اعرف ما يهم الطرف الآخر، واعرض طلبك في ضوئه، وعالج اعتراضات أصحاب التأثير قبل موعد القرار." },
      practice: {
        situation: { en: "Dana in marketing needs finance to approve her campaign budget faster. Finance's main worry is overspending.", ar: "تحتاج دانة من فريق التسويق إلى أن يعتمد فريق المالية ميزانية حملتها بسرعة أكبر، وأكثر ما يقلق المالية تجاوز الإنفاق." },
        question: { en: "Which message is most likely to win finance's help?", ar: "أي رسالة أقرب إلى كسب تعاون المالية؟" },
        options: [
          { text: { en: "\"Here's a spending cap and a weekly report, so you can approve early without the risk of overspending.\"", ar: "«هذا سقف للإنفاق وتقرير أسبوعي، لتعتمدوا الميزانية مبكرًا دون خشية من تجاوزها»." }, correct: true, why: { en: "It answers finance's own worry while getting her the speed she needs.", ar: "الرسالة تعالج ما يقلق المالية، وتمنح دانة السرعة التي تحتاج إليها." } },
          { text: { en: "\"This campaign matters a lot to our quarter and the launch date is fixed, so I'd be grateful if you could move it to the top of your list.\"", ar: "«هذه الحملة مهمة جدًا لنتائج الربع، وموعد إطلاقها ثابت، لذا سأكون ممتنة لو وضعتموها على رأس قائمتكم»." }, correct: false, why: { en: "It explains only her side and gives finance no reason of their own to help.", ar: "الرسالة تشرح موقفها وحدها، ولا تعطي المالية سببًا يخصها للتعاون." } },
          { text: { en: "Copy finance's director on every follow-up until they reply.", ar: "تضع مدير المالية في نسخة من كل رسالة متابعة حتى يأتي الرد." }, correct: false, why: { en: "Pressure may get a reply, but it costs goodwill she'll need next time.", ar: "الضغط قد يأتي برد، لكنه يستنزف رصيدًا من الود ستحتاج إليه لاحقًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You want the operations team to adopt a new shared tracker. Their lead, Waleed, says: \"We already have a system that works.\" You don't manage him.", ar: "تريد أن يعتمد فريق العمليات أداة متابعة مشتركة جديدة، لكن قائده وليد يقول: «لدينا نظام يعمل جيدًا». وأنت لست مديره." },
      question: { en: "What's your best next step?", ar: "ما أفضل خطوة تالية؟" },
      options: [
        { text: { en: "Book a demo and walk him through every feature of the tracker in detail, so he can see for himself how much better it is.", ar: "تحجز موعدًا لعرض تجريبي، وتشرح له كل مزايا الأداة بالتفصيل ليرى بنفسه كم هي أفضل." }, correct: false, why: { en: "It argues your case harder but still ignores what he cares about.", ar: "أنت تدافع عن موقفك بقوة أكبر، لكنك ما زلت تتجاهل ما يهمه." } },
        { text: { en: "Ask what slows his team down today, and show how the tracker removes that specific problem.", ar: "تسأله عمّا يبطئ فريقه اليوم، وتبيّن كيف تزيل الأداة تلك المشكلة تحديدًا." }, correct: true, why: { en: "It finds what he values and frames the change as a gain for his own team.", ar: "أنت تكتشف ما يهمه، وتعرض التغيير مكسبًا لفريقه هو." } },
        { text: { en: "Ask your own manager to tell operations to use it.", ar: "تطلب من مديرك أن يُلزم فريق العمليات باستخدامها." }, correct: false, why: { en: "It may force compliance, but reluctant users rarely keep a tool alive.", ar: "قد يفرض ذلك الامتثال، لكن من يستخدم أداة على مضض نادرًا ما يواظب عليها." } },
      ],
    },
    advanced: {
      situation: { en: "You're proposing that three departments share one customer database, to be decided at next month's leadership meeting. Sales fears losing control of its contacts, IT worries about workload, and the CFO is silent.", ar: "تقترح أن تتشارك ثلاث إدارات قاعدة بيانات واحدة للعملاء، والقرار في اجتماع القيادة الشهر القادم. تخشى المبيعات أن تفقد السيطرة على جهات اتصالها، وتقلق تقنية المعلومات من عبء العمل، أما المدير المالي فلم يُبدِ رأيه." },
      question: { en: "How do you prepare?", ar: "كيف تستعد؟" },
      options: [
        { text: { en: "Put your effort into a polished presentation with strong data, and answer each objection confidently as it comes up in the meeting.", ar: "تركّز جهدك على عرض متقن مدعوم ببيانات قوية وأمثلة مقنعة، ثم تجيب بثقة وهدوء عن كل اعتراض حين يُطرح أمام الحضور في الاجتماع." }, correct: false, why: { en: "Objections raised in the room tend to harden into positions in front of others.", ar: "الاعتراضات التي تُطرح أمام الحضور تميل إلى أن تتحول إلى مواقف يتمسك بها أصحابها." } },
        { text: { en: "Win over sales first, since they're the loudest, and expect the others to follow.", ar: "تكسب المبيعات أولًا لأنها الأعلى صوتًا، وتتوقع أن يتبعها الآخرون." }, correct: false, why: { en: "It wins one group but leaves IT's workload and the CFO's view unaddressed.", ar: "تكسب طرفًا واحدًا، وتترك عبء تقنية المعلومات ورأي المدير المالي دون معالجة." } },
        { text: { en: "Meet the sales head, the IT lead and the CFO one by one beforehand, learn each concern, and shape the proposal to meet them.", ar: "تلتقي رئيس المبيعات وقائد تقنية المعلومات والمدير المالي كلًّا على انفراد، وتعرف مخاوفهم، وتعدّل المقترح بما يعالجها." }, correct: true, why: { en: "It builds backing with the people who decide and settles objections before the meeting.", ar: "تبني التأييد لدى أصحاب القرار، وتعالج الاعتراضات قبل الاجتماع." } },
      ],
    },
  },
  {
    skill: "leadership.ownership",
    lesson: {
      id: "leadership.ownership",
      title: { en: "Own the gap no one owns", ar: "تولَّ ما لا يتولّاه أحد" },
      goals: ["lead"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Ownership", ar: "تحمّل المسؤولية" }, title: { en: "Owning a problem with your name on it is easy. The test is the one with nobody's name on it.", ar: "من السهل أن تتحمل مسؤولية مشكلة تحمل اسمك، أما الاختبار الحقيقي فمشكلة لا تحمل اسم أحد." } },
        { kind: "idea", title: { en: "Start with your part", ar: "ابدأ بدورك أنت" }, body: { en: "Most problems have several causes. Owning one means naming your part first, even a small one, then saying what you'll do about it and by when.", ar: "لمعظم المشكلات أسباب عدة. وتحمّل المسؤولية يعني أن تسمّي دورك فيها أولًا ولو كان صغيرًا، ثم تحدد ما ستفعله وموعده." } },
        { kind: "contrast", title: { en: "When it isn't clearly yours", ar: "حين لا تكون المشكلة من شأنك بوضوح" }, avoid: { en: "\"That's not my team's area. Someone should flag it.\"", ar: "«هذا ليس من اختصاص فريقي، وينبغي أن ينبّه إليه أحد»." }, instead: { en: "\"No one's on this, so I'll contain it today and tell the owners what I did.\"", ar: "«لا أحد يتابع هذا، لذا سأحتويه اليوم وأُطلع المسؤولين عنه على ما فعلت»." } },
        { kind: "steps", title: { en: "Step in without stepping on toes", ar: "بادر دون أن تتعدى على أحد" }, steps: [
          { en: "Check whether anyone is already acting on it.", ar: "تحقّق مما إذا كان أحد يعالج المسألة فعلًا." },
          { en: "Take the smallest step that stops the damage.", ar: "اتخذ أصغر خطوة توقف الضرر." },
          { en: "Tell the people responsible what you did, and hand it back.", ar: "أخبر المسؤولين بما فعلت، وأعد إليهم زمام الأمر." },
          { en: "Follow up until it's actually fixed.", ar: "تابع حتى تُحلّ المسألة فعلًا." },
        ] },
        { kind: "rule", text: { en: "If you see it and no one's acting, it's yours until someone takes it.", ar: "إن رأيت المشكلة ولم يتحرك أحد، فهي مسؤوليتك إلى أن يتولاها غيرك." } },
        { kind: "apply", title: { en: "Your next step", ar: "خطوتك التالية" }, body: { en: "Think of a shared problem everyone complains about. Ask who's acting on it. If no one is, take one small step this week and tell whoever is responsible for that area.", ar: "فكّر في مشكلة مشتركة يشكو منها الجميع، واسأل: من يعالجها؟ فإن لم يكن أحد، فاتخذ خطوة صغيرة هذا الأسبوع، وأبلغ المسؤول عن ذلك المجال." } },
      ],
      takeaway: { en: "Name your part, commit to specific actions and follow through. When no one is acting, step in and keep the owners informed.", ar: "سمِّ دورك، والتزم بإجراءات محددة، وتابع حتى النهاية. وحين لا يتحرك أحد، بادر وأبقِ المسؤولين على اطلاع." },
      practice: {
        situation: { en: "A report Bassel sent to a client had a wrong figure. He took the number from a colleague's spreadsheet and didn't check it.", ar: "تضمّن تقرير أرسله باسل إلى عميل رقمًا خاطئًا، وكان قد نقله من جدول أحد زملائه دون أن يتحقق منه." },
        question: { en: "Which response shows ownership?", ar: "أي تصرف يُظهر تحمّل المسؤولية؟" },
        options: [
          { text: { en: "\"The figure came from Rana's sheet, so I'll ask her to fix it.\"", ar: "«الرقم من جدول رنا، لذا سأطلب منها تصحيحه»." }, correct: false, why: { en: "It's partly true, but it shifts the problem and skips his own part.", ar: "في كلامه جزء من الحقيقة، لكنه يُلقي المشكلة على غيره ويتجاوز دوره فيها." } },
          { text: { en: "\"I sent it without checking. I'll correct it with the client today and check figures before sending from now on.\"", ar: "«أرسلته دون تحقق. سأصحح الرقم مع العميل اليوم، وسأتحقق من الأرقام قبل الإرسال من الآن فصاعدًا»." }, correct: true, why: { en: "He names his part, commits to a fix and changes how he works.", ar: "يسمّي دوره، ويلتزم بالتصحيح، ويغيّر طريقته في العمل." } },
          { text: { en: "Wait to see whether the client notices before saying anything.", ar: "ينتظر ليرى هل يلاحظ العميل الخطأ قبل أن يقول شيئًا." }, correct: false, why: { en: "It hopes the problem goes away instead of dealing with it.", ar: "يراهن على أن تختفي المشكلة بدل أن يعالجها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your team shares a supplier inbox that no one was ever assigned. A supplier's invoice has sat unanswered for three weeks, and they're threatening to pause deliveries.", ar: "يتشارك فريقك صندوق بريد للموردين لم يُكلَّف به أحد قط. ظلت فاتورة أحد الموردين دون رد ثلاثة أسابيع، وهو يهدد بإيقاف التوريد." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Point out in the team chat that someone should have picked this up.", ar: "تنبّه في محادثة الفريق إلى أن أحدًا كان ينبغي أن يتابع الأمر." }, correct: false, why: { en: "It names the problem but leaves it unowned and the supplier still waiting.", ar: "تسمّي المشكلة، لكنها تبقى بلا مسؤول، ويبقى المورد منتظرًا." } },
        { text: { en: "Leave it alone, since the inbox was never assigned to you, and raise the question of who should own it at the next team meeting.", ar: "تترك الأمر لأن صندوق البريد لم يُسند إليك قط، وتطرح في اجتماع الفريق القادم سؤال من ينبغي أن يتولاه." }, correct: false, why: { en: "Waiting for the meeting lets the delivery risk grow while everyone stays passive.", ar: "انتظار الاجتماع يترك خطر توقف التوريد يكبر، بينما يقف الجميع موقف المتفرج." } },
        { text: { en: "Reply to the supplier today, get the invoice to finance, and propose who owns the inbox from now on.", ar: "ترد على المورد اليوم، وتوصل الفاتورة إلى المالية، وتقترح من يتولى صندوق البريد من الآن فصاعدًا." }, correct: true, why: { en: "It deals with the urgent issue and closes the gap that caused it.", ar: "تعالج المسألة العاجلة، وتسد الثغرة التي تسببت فيها." } },
      ],
    },
    advanced: {
      situation: { en: "Late in the evening, while finishing a client proposal due tomorrow, Fahad in sales notices the online order form has been failing for an hour. The web team's on-call engineer isn't answering.", ar: "في وقت متأخر من المساء، وبينما يُنهي فهد من فريق المبيعات مقترحًا لعميل موعد تسليمه الغد، لاحظ أن نموذج الطلب على الموقع معطّل منذ ساعة، والمهندس المناوب في فريق الموقع لا يرد." },
      question: { en: "What's the best move for Fahad?", ar: "ما أفضل ما يفعله فهد؟" },
      options: [
        { text: { en: "Escalate to the web team's manager with evidence, give support a phone-order option for now, and log it all in the web team's channel.", ar: "يصعّد الأمر إلى مدير فريق الموقع مع الأدلة، ويزوّد فريق الدعم بخيار الطلب الهاتفي مؤقتًا، ويوثّق كل ذلك في قناة فريق الموقع." }, correct: true, why: { en: "He acts where he can without touching their systems, and the owners know exactly what happened.", ar: "يتصرف في حدود ما يستطيع دون المساس بأنظمتهم، ويعرف المسؤولون بالضبط ما حدث." } },
        { text: { en: "Try to fix the form himself through an admin panel he happens to have access to.", ar: "يحاول إصلاح النموذج بنفسه عبر لوحة تحكم تتيح له صلاحياته الدخول إليها." }, correct: false, why: { en: "Stepping in is right, but changing another team's system without them can make things worse.", ar: "المبادرة في محلها، لكن تعديل نظام فريق آخر دون علمه قد يزيد الأمر سوءًا." } },
        { text: { en: "Message the on-call engineer once more, then get back to his proposal.", ar: "يراسل المهندس المناوب مرة أخرى، ثم يعود إلى مقترحه." }, correct: false, why: { en: "His proposal matters, but one unanswered message leaves orders failing all night.", ar: "مقترحه مهم، لكن رسالة واحدة بلا رد تترك الطلبات معطّلة طوال الليل." } },
      ],
    },
  },
  {
    skill: "leadership.developing-others",
    lesson: {
      id: "leadership.developing-others",
      title: { en: "Teach, don't take over", ar: "علّم بدل أن تتولى العمل" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Developing others", ar: "تطوير الآخرين" }, title: { en: "Fixing someone's work for them feels kind. It also means you'll be fixing it again next month.", ar: "إصلاحك عمل زميلك بنفسك يبدو لطفًا، لكنه يعني أنك ستصلحه مجددًا الشهر القادم." } },
        { kind: "script", title: { en: "Asking instead of telling", ar: "أن تسأل بدل أن تملي" }, lines: [
          { who: "them", text: { en: "The client rejected my proposal again. Can you just rewrite it?", ar: "رفض العميل مقترحي مرة أخرى. هل يمكنك أن تعيد كتابته؟" } },
          { who: "you", text: { en: "Let's look at it together. What do you think they were really after?", ar: "لنراجعه معًا. ما الذي تظن أنه كان يبحث عنه فعلًا؟" } },
          { who: "them", text: { en: "Probably cost. I buried the price on page six.", ar: "التكلفة على الأرجح، فقد تركت السعر حتى الصفحة السادسة." } },
          { who: "you", text: { en: "So what would you move to page one? Draft it, and I'll look before you send.", ar: "إذن ما الذي ستنقله إلى الصفحة الأولى؟ اكتب مسودة، وسأراجعها قبل أن ترسلها." } },
        ] },
        { kind: "idea", title: { en: "Instructions fix today. Reasons fix next time", ar: "التعليمات تصلح اليوم، والأسباب تصلح الغد" }, body: { en: "Telling someone what to change solves one case. Explaining why, then letting them try with you nearby, builds the judgment to handle the next case alone.", ar: "أن تقول لأحدهم ما يغيّره يحل حالة واحدة، أما أن تشرح له السبب ثم تدعه يجرّب وأنت قريب منه، فيبني لديه حسن التقدير الذي يعالج به الحالة التالية وحده." } },
        { kind: "steps", title: { en: "Match the help to the person", ar: "اجعل الدعم على قدر الشخص" }, steps: [
          { en: "New to the task: show an example and explain the reasoning.", ar: "إن كانت المهمة جديدة عليه: أرِه مثالًا واشرح المنطق وراءه." },
          { en: "Some experience: ask questions and let them find the answer.", ar: "إن كانت لديه بعض الخبرة: اطرح أسئلة ودعه يصل إلى الإجابة." },
          { en: "Confident: agree the goal, step back, and review the result.", ar: "إن كان متمكنًا: اتفقا على الهدف، ثم تنحَّ وراجع النتيجة." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time someone brings you a problem you could solve in a minute, ask two questions first and let them propose the fix.", ar: "في المرة القادمة التي يأتيك فيها أحد بمشكلة تستطيع حلها في دقيقة، اطرح عليه سؤالين أولًا، ودعه يقترح الحل." } },
      ],
      takeaway: { en: "Explain why, let them practise with support, and ask questions that lead them to the answer. Match the help to their level.", ar: "اشرح السبب، ودعه يتدرب مع الدعم، واطرح أسئلة تقوده إلى الإجابة، واجعل المساعدة على قدر مستواه." },
      practice: {
        situation: { en: "Ziad's new colleague, Salma, writes long emails that clients rarely read to the end.", ar: "تكتب سلمى، زميلة زياد الجديدة، رسائل طويلة نادرًا ما يقرؤها العملاء حتى آخرها." },
        question: { en: "Which response from Ziad helps her improve?", ar: "أي تصرف من زياد يساعدها على التحسن؟" },
        options: [
          { text: { en: "Rewrite her next email himself so the client gets a good one.", ar: "يعيد كتابة رسالتها التالية بنفسه ليتلقى العميل رسالة جيدة." }, correct: false, why: { en: "The client gets a better email, but Salma learns nothing from it.", ar: "يتلقى العميل رسالة أفضل، لكن سلمى لا تتعلم منها شيئًا." } },
          { text: { en: "\"Your emails are too long. Keep them short.\"", ar: "«رسائلك طويلة جدًا، اختصريها»." }, correct: false, why: { en: "It says what to change but not why or how, and doesn't check she understands.", ar: "يقول لها ما تغيّره دون أن يشرح السبب أو الطريقة، ولا يتحقق من فهمها." } },
          { text: { en: "Show her how to lead with the request, explain that clients skim on their phones, and review her next draft together.", ar: "يريها كيف تبدأ الرسالة بالطلب، ويشرح لها أن العملاء يتصفحون الرسائل سريعًا على هواتفهم، ثم يراجعان مسودتها التالية معًا." }, correct: true, why: { en: "It gives specific guidance, the reason behind it and a supported chance to practise.", ar: "يقدّم إرشادًا محددًا مع سببه، ويتيح لها فرصة للتطبيق بدعمه." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Karim, two months into the team, keeps missing errors in the monthly stock report. You catch them each time and fix them before it goes out.", ar: "مضى على كريم شهران في الفريق، وما زالت تفوته أخطاء في تقرير المخزون الشهري. وفي كل مرة تكتشفها أنت وتصححها قبل إرساله." },
      question: { en: "What should you do now?", ar: "ماذا ينبغي أن تفعل الآن؟" },
      options: [
        { text: { en: "Keep fixing them quietly for now: the report has to be right, he's still new, and he'll pick up the checks with time.", ar: "تواصل تصحيحها بهدوء في الوقت الحالي، فالتقرير يجب أن يكون سليمًا، وكريم ما زال جديدًا وسيتقن التدقيق مع الوقت." }, correct: false, why: { en: "The report is right, but Karim never learns and you remain the safety net.", ar: "يخرج التقرير سليمًا، لكن كريم لا يتعلم وتبقى أنت شبكة الأمان." } },
        { text: { en: "Walk him through the checks you run and why each matters, then have him check the next report while you review.", ar: "تشرح له خطوات التدقيق التي تتبعها وأهمية كل منها، ثم تدعه يدقق التقرير القادم وأنت تراجع عمله." }, correct: true, why: { en: "He learns the reasoning and practises with support, so he can soon do it alone.", ar: "يتعلم المنطق ويتدرب بدعمك، فيصبح قادرًا قريبًا على إنجازه وحده." } },
        { text: { en: "Tell him the errors need to stop or it will show in his review.", ar: "تخبره بأن الأخطاء يجب أن تتوقف وإلا ظهرت في تقييمه." }, correct: false, why: { en: "It criticises without guidance, so he knows there's a problem but not how to fix it.", ar: "انتقاد بلا إرشاد، فيعرف أن ثمة مشكلة دون أن يعرف كيف يعالجها." } },
      ],
    },
    advanced: {
      situation: { en: "You lead two designers. Nour is experienced but stuck on a tricky layout; Ayman joined last month and is preparing his first client presentation. Both deliver tomorrow, and you have one free hour.", ar: "تقود مصممَين: نور صاحبة خبرة لكنها عالقة في تصميم صفحة معقدة، وأيمن انضم الشهر الماضي ويُعدّ أول عرض له أمام عميل. وعلى كليهما التسليم غدًا، ولديك ساعة واحدة متاحة." },
      question: { en: "How do you use the hour?", ar: "كيف تستثمر هذه الساعة؟" },
      options: [
        { text: { en: "Ask Nour a few questions to unstick her, then spend most of the hour with Ayman on structure and a practice run.", ar: "تطرح على نور أسئلة تعينها على حل العقدة بنفسها، ثم تقضي معظم الساعة مع أيمن في بناء العرض والتدرب عليه." }, correct: true, why: { en: "Each gets the support that fits their level, and both pieces of work stay on track.", ar: "ينال كل منهما الدعم الذي يناسب مستواه، ويبقى العملان على المسار الصحيح." } },
        { text: { en: "Fix Nour's layout yourself to save time, then help Ayman.", ar: "تصلح تصميم نور بنفسك توفيرًا للوقت، ثم تساعد أيمن." }, correct: false, why: { en: "It's quick, but it takes over from someone capable who only needed a nudge.", ar: "الحل سريع، لكنك تتولى العمل عن شخص متمكن كان يحتاج إلى دفعة بسيطة فقط." } },
        { text: { en: "Split the hour evenly between them and give each a detailed list of instructions, so neither is left guessing tonight.", ar: "تقسم الساعة بينهما بالتساوي، وتعطي كلًّا منهما قائمة تعليمات مفصّلة حتى لا يبقى أي منهما يخمّن ما المطلوب منه الليلة." }, correct: false, why: { en: "Equal time looks fair, but Nour needs less telling and Ayman needs more practice.", ar: "المساواة في الوقت تبدو عدلًا، لكن نور تحتاج إلى توجيه أقل، وأيمن يحتاج إلى تدريب أكثر." } },
      ],
    },
  },
  {
    skill: "leadership.handling-conflict",
    lesson: {
      id: "leadership.handling-conflict",
      title: { en: "Find the real disagreement", ar: "ابحث عن نقطة الخلاف الحقيقية" },
      goals: ["lead", "communicate"],
      roles: ["manager", "founder", "hr"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Handling conflict", ar: "إدارة الخلافات" }, title: { en: "Splitting the difference ends the argument. It rarely ends the problem.", ar: "الحل الوسط ينهي الجدال، لكنه نادرًا ما ينهي المشكلة." } },
        { kind: "steps", title: { en: "Before you settle it", ar: "قبل أن تحسم الخلاف" }, steps: [
          { en: "Hear each side alone first, without judging.", ar: "استمع إلى كل طرف على حدة أولًا، دون أن تحكم." },
          { en: "Name the actual point of disagreement in one sentence both accept.", ar: "صُغ نقطة الخلاف الفعلية في جملة واحدة يقبلها الطرفان." },
          { en: "Ask each what they need underneath their demand.", ar: "اسأل كلًّا منهما عمّا يحتاج إليه وراء مطلبه." },
          { en: "Put options on the table that serve both needs.", ar: "اطرح بدائل تلبّي الحاجتين معًا." },
        ] },
        { kind: "idea", title: { en: "Positions and interests", ar: "المواقف والمصالح" }, body: { en: "A position is what someone demands: \"I need the meeting room every morning.\" An interest is why: \"I can't take client calls at my desk.\" Positions clash. Interests often leave room for both.", ar: "الموقف هو ما يطالب به المرء: «أحتاج إلى قاعة الاجتماعات كل صباح». والمصلحة هي السبب: «لا أستطيع إجراء مكالمات العملاء من مكتبي». المواقف تتصادم، أما المصالح فكثيرًا ما تتسع للطرفين." } },
        { kind: "script", title: { en: "From demand to need", ar: "من المطلب إلى الحاجة" }, lines: [
          { who: "them", text: { en: "Sales keeps promising clients features we haven't built.", ar: "فريق المبيعات لا يكف عن وعد العملاء بخصائص لم نبنِها بعد." } },
          { who: "you", text: { en: "What does that cost your team when it happens?", ar: "وماذا يكلّف ذلك فريقك حين يحدث؟" } },
          { who: "them", text: { en: "We drop planned work to rush them out, then get blamed for the bugs.", ar: "نترك العمل المخطط له لننجزها على عجل، ثم نُلام على الأخطاء." } },
          { who: "you", text: { en: "So you need warning before a promise, not a ban on promises. Shall we put that to sales?", ar: "إذن ما تحتاجون إليه هو أن تُبلَّغوا قبل الوعد، لا أن تُمنع الوعود. هل نعرض هذا على فريق المبيعات؟" } },
        ] },
        { kind: "rule", text: { en: "Ask \"why do you need that?\" before you ask \"can you meet halfway?\"", ar: "اسأل «لماذا تحتاج إلى ذلك؟» قبل أن تسأل «هل تلتقيان في منتصف الطريق؟»" } },
        { kind: "apply", title: { en: "This week", ar: "هذا الأسبوع" }, body: { en: "Pick a recurring friction on your team. Ask each person, separately, what they need and why. Write both needs side by side and look for an option that serves both.", ar: "اختر احتكاكًا يتكرر في فريقك، واسأل كل طرف على حدة عمّا يحتاج إليه ولماذا. اكتب الحاجتين جنبًا إلى جنب، وابحث عن بديل يلبّيهما معًا." } },
      ],
      takeaway: { en: "Hear both sides, name the real point of disagreement, then look past demands to needs and find an option that serves both.", ar: "استمع إلى الطرفين، وحدّد نقطة الخلاف الفعلية، ثم انظر إلى الحاجات وراء المطالب، وابحث عن بديل يلبّيها معًا." },
      practice: {
        situation: { en: "In a meeting you're running, Lina and Adel argue over who should present the project to the client, and the discussion stalls.", ar: "في اجتماع تديره، احتدم الجدال بين لينا وعادل حول من يعرض المشروع على العميل، وتعطّل النقاش." },
        question: { en: "Which response handles the conflict well?", ar: "أي تصرف يحسن التعامل مع الخلاف؟" },
        options: [
          { text: { en: "Talk to each after the meeting to learn what matters to them, then agree the next step together.", ar: "تتحدث مع كل منهما بعد الاجتماع لتفهم ما يهمه، ثم تتفق معهما على خطوة تالية." }, correct: true, why: { en: "Hearing both sides first shows what the disagreement is really about.", ar: "الاستماع إلى الطرفين أولًا يكشف حقيقة الخلاف." } },
          { text: { en: "\"Let's not waste time on this. Adel, you present.\"", ar: "«لا داعي لإضاعة الوقت في هذا. اعرض أنت يا عادل»." }, correct: false, why: { en: "It ends the argument by picking a side without hearing either.", ar: "ينهي الجدال بالانحياز إلى طرف دون الاستماع إلى أي منهما." } },
          { text: { en: "\"Why don't you each present half? Lina can open with the background and Adel can take the numbers.\"", ar: "«لماذا لا يعرض كل منكما النصف؟ تبدأ لينا بخلفية المشروع، ويتولى عادل الأرقام والنتائج»." }, correct: false, why: { en: "It's a quick compromise that may miss what each actually cares about.", ar: "تسوية سريعة قد تغفل ما يهم كلًّا منهما فعلًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Two of your team leads, Tamer and Abeer, keep clashing over the shared testing environment. Each says the other hogs it, and both projects are slowing down.", ar: "يختلف تامر وعبير مرارًا على بيئة الاختبار المشتركة، وكلاهما يقود فريقًا تحت إدارتك. يتهم كل منهما الآخر بالاستئثار بها، والمشروعان يتباطآن." },
      question: { en: "What's your best move?", ar: "ما أفضل ما تفعله؟" },
      options: [
        { text: { en: "Draw up a fair rota that gives each team the environment on alternate days, with a shared calendar so nobody overruns.", ar: "تضع جدولًا عادلًا يخصص البيئة لكل فريق يومًا بعد يوم، مع تقويم مشترك يراه الجميع حتى لا يتجاوز أحد وقته المحدد." }, correct: false, why: { en: "It looks fair, but it splits the resource without finding out what each team needs it for.", ar: "الحل يبدو عادلًا، لكنه يقسم المورد دون أن تعرف لماذا يحتاج إليه كل فريق." } },
        { text: { en: "Tell them to sort it out between themselves like professionals.", ar: "تطلب منهما حل الأمر بينهما بروح مهنية." }, correct: false, why: { en: "It avoids the conflict and leaves both projects slowing down.", ar: "تتجنب الخلاف، ويبقى المشروعان يتباطآن." } },
        { text: { en: "Meet them together, have each explain when and why they need it, and pin down where the needs actually collide.", ar: "تجتمع بهما معًا، ويشرح كل منهما متى يحتاج إلى البيئة ولماذا، وتحدد أين تتعارض الحاجتان فعلًا." }, correct: true, why: { en: "Finding where they truly collide lets you guide them to a fix both can accept.", ar: "معرفة موضع التعارض الحقيقي تمكّنك من توجيههما إلى حل يقبله الطرفان." } },
      ],
    },
    advanced: {
      situation: { en: "Customer support, led by Ghada, wants refunds approved within an hour. Finance, led by Majed, insists on a full check of each one. Complaints are rising, and so are suspicious refund requests.", ar: "يريد فريق خدمة العملاء بقيادة غادة اعتماد طلبات الاسترداد خلال ساعة، بينما يصر فريق المالية بقيادة ماجد على تدقيق كل طلب تدقيقًا كاملًا. الشكاوى تتزايد، وكذلك طلبات الاسترداد المريبة." },
      question: { en: "As operations manager, what do you propose?", ar: "بصفتك مدير العمليات، ماذا تقترح؟" },
      options: [
        { text: { en: "Back finance, since preventing fraud protects the company.", ar: "تؤيد المالية، فمنع الاحتيال يحمي الشركة." }, correct: false, why: { en: "It protects money but ignores the harm to customers that support is raising.", ar: "يحمي ذلك المال، لكنه يتجاهل الضرر الذي يلحق بالعملاء ويشكو منه فريق الخدمة." } },
        { text: { en: "Learn what each team needs underneath, then propose fast approval for low-risk refunds and full checks only for flagged ones.", ar: "تتعرف إلى حاجة كل فريق فعلًا، ثم تقترح اعتمادًا سريعًا للطلبات قليلة المخاطر، وتدقيقًا كاملًا للمشبوهة وحدها." }, correct: true, why: { en: "It looks past both positions to the interests underneath and meets the core need of each team.", ar: "تنظر إلى ما وراء الموقفين من مصالح، وتلبّي الحاجة الأساسية لكل فريق." } },
        { text: { en: "Meet in the middle: approve every refund within one working day, slower than support wants but enough time for finance to check.", ar: "تختار حلًا وسطًا: اعتماد كل طلب خلال يوم عمل واحد، وهو أبطأ مما يريده فريق الخدمة، لكنه يمنح المالية وقتًا كافيًا للتدقيق." }, correct: false, why: { en: "The middle ground leaves customers waiting and still doesn't target fraud.", ar: "الحل الوسط يُبقي العملاء منتظرين، ولا يستهدف الاحتيال مع ذلك." } },
      ],
    },
  },
  {
    skill: "leadership.courage",
    lesson: {
      id: "leadership.courage",
      title: { en: "Speak up before it's decided", ar: "تكلّم قبل أن يُحسم القرار" },
      goals: ["lead", "communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Courage", ar: "الشجاعة المهنية" }, title: { en: "Most objections are voiced in the corridor after the decision. By then they change nothing.", ar: "تُقال معظم الاعتراضات في الممرات بعد اتخاذ القرار، وحينها لا تغيّر شيئًا." } },
        { kind: "idea", title: { en: "Right person, right time, with reasons", ar: "الشخص المناسب والوقت المناسب والأسباب" }, body: { en: "Courage at work isn't being loud. It's telling the person who decides, before they decide, what worries you and why, in a way they can act on.", ar: "الشجاعة في العمل ليست رفع الصوت، بل أن تخبر صاحب القرار قبل أن يقرر بما يقلقك ولماذا، بطريقة تمكّنه من التصرف." } },
        { kind: "contrast", title: { en: "Hinting vs saying it", ar: "التلميح أم التصريح" }, avoid: { en: "\"I don't know, the plan might be a bit ambitious maybe?\"", ar: "«لا أدري، ربما تكون الخطة طموحة بعض الشيء؟»" }, instead: { en: "\"I don't think we can launch on the date. Testing needs six weeks and we have three. Here's what I'd cut.\"", ar: "«لا أظن أننا نستطيع الإطلاق في الموعد، فالاختبار يحتاج إلى ستة أسابيع ولدينا ثلاثة. وهذا ما أقترح الاستغناء عنه»." } },
        { kind: "script", title: { en: "Holding your ground, staying open", ar: "أن تثبت على رأيك وتبقى منفتحًا" }, lines: [
          { who: "them", text: { en: "I hear you, but I've run launches like this before. We'll be fine.", ar: "أفهم ما تقول، لكنني أدرت إطلاقات كهذه من قبل، وسنكون بخير." } },
          { who: "you", text: { en: "You may be right. My worry is the payment tests: last time they took four weeks on their own.", ar: "قد تكون محقًا. ما يقلقني هو اختبارات الدفع، فقد استغرقت وحدها أربعة أسابيع في المرة الماضية." } },
          { who: "them", text: { en: "That was a different system.", ar: "كان ذلك نظامًا مختلفًا." } },
          { who: "you", text: { en: "Fair. If the first week of testing runs clean, I'll drop it. If not, can we revisit the date then?", ar: "صحيح. إن مرّ الأسبوع الأول من الاختبار دون مشكلات فسأسحب اعتراضي، وإلا فهل نعيد النظر في الموعد حينها؟" } },
        ] },
        { kind: "apply", title: { en: "Before your next meeting", ar: "قبل اجتماعك القادم" }, body: { en: "Think of a concern you've only shared with peers. Write it in three lines: the issue, your reason, what you'd suggest. Then take it to the person who decides.", ar: "فكّر في أمر يقلقك لم تتحدث عنه إلا مع زملائك، واكتبه في ثلاثة أسطر: المسألة، وسببك، وما تقترحه. ثم اعرضه على صاحب القرار." } },
      ],
      takeaway: { en: "Say it clearly, with reasons, to the person who decides, before they decide. Hold your view under pressure, but let evidence change it.", ar: "قل رأيك بوضوح مع أسبابه لصاحب القرار قبل أن يقرر، واثبت عليه تحت الضغط، لكن دع الأدلة تغيّره." },
      practice: {
        situation: { en: "In a planning meeting, Yousef's manager proposes dropping quality checks to hit a deadline. Yousef believes it will lead to costly returns.", ar: "في اجتماع للتخطيط، يقترح مدير يوسف الاستغناء عن فحوص الجودة للالتزام بموعد التسليم، ويعتقد يوسف أن ذلك سيؤدي إلى مرتجعات مكلفة." },
        question: { en: "Which response shows professional courage?", ar: "أي تصرف يُظهر الشجاعة المهنية؟" },
        options: [
          { text: { en: "Stay quiet in the meeting and tell colleagues afterwards that it's a mistake.", ar: "يلزم الصمت في الاجتماع، ثم يقول لزملائه بعده إن القرار خاطئ." }, correct: false, why: { en: "Raising it after the decision, with people who can't change it, helps no one.", ar: "طرح الاعتراض بعد القرار وأمام من لا يملكون تغييره لا يفيد أحدًا." } },
          { text: { en: "\"Before we decide, I'm worried about returns. Last time we skipped checks, they cost more than a delay would. Can we look at that?\"", ar: "«قبل أن نقرر، يقلقني أمر المرتجعات. في آخر مرة استغنينا فيها عن الفحوص كلّفتنا المرتجعات أكثر مما كان سيكلّفنا التأخير. هل ننظر في ذلك؟»" }, correct: true, why: { en: "He states the concern clearly, with a reason, to the person deciding, while it can still change things.", ar: "يعبّر عن قلقه بوضوح ومع سببه أمام صاحب القرار، ما دام الأمر قابلًا للتغيير." } },
          { text: { en: "\"Hmm, maybe the checks are useful? Just a thought.\"", ar: "«ربما تكون الفحوص مفيدة؟ مجرد فكرة»." }, correct: false, why: { en: "A hint this soft is easy to ignore and gives no reason.", ar: "تلميح بهذه الرقة يسهل تجاهله، ولا يقدّم سببًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You tell your director, Sultan, that a supplier contract lets the supplier raise prices at will. He replies: \"Legal saw it. It's standard.\" You've read the clause twice and still think it's risky.", ar: "تخبر مديرك سلطان بأن عقد أحد الموردين يتيح للمورد رفع الأسعار متى شاء، فيرد: «اطّلعت عليه الإدارة القانونية، وهو بند معتاد». قرأت البند مرتين وما زلت تراه محفوفًا بالمخاطر." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Show him the clause and the case you're worried about, and ask him to check that specific point with legal before signing.", ar: "تُريه البند والاحتمال الذي يقلقك، وتطلب منه أن يتحقق من هذه النقطة مع الإدارة القانونية قبل التوقيع." }, correct: true, why: { en: "You keep a reasoned concern alive with specifics, in time, without going around him.", ar: "تُبقي على اعتراض مدروس بتفاصيل محددة وفي الوقت المناسب، دون أن تتجاوزه." } },
        { text: { en: "Accept his answer, since legal has already reviewed it.", ar: "تقبل جوابه، فقد راجعت الإدارة القانونية العقد." }, correct: false, why: { en: "It drops a reasoned concern at the first pushback, before anyone has checked your specific point.", ar: "تتخلى عن قلق مدروس عند أول ممانعة، قبل أن يتحقق أحد من النقطة التي أثرتها." } },
        { text: { en: "Email the legal team yourself, set out the risk in the clause, and ask them to explain how they missed it before anyone signs.", ar: "تراسل الإدارة القانونية بنفسك، وتشرح لها خطر البند بالتفصيل، وتطلب منها أن توضح كيف أغفلته قبل أن يوقّع أحد على العقد." }, correct: false, why: { en: "It goes around your director and casts it as legal's failure, which makes people defend rather than look.", ar: "تتجاوز مديرك وتصوّر الأمر تقصيرًا من الإدارة القانونية، فيندفع الجميع إلى الدفاع بدل النظر في المسألة." } },
      ],
    },
    advanced: {
      situation: { en: "The CEO wants to open a second branch next quarter, and the room is excited. Your figures show the first branch has only just broken even. When you raise it, she says: \"We can't grow by being timid.\"", ar: "تريد الرئيسة التنفيذية افتتاح فرع ثانٍ في الربع القادم، والحماس يعم القاعة. أرقامك تُظهر أن الفرع الأول بالكاد بلغ نقطة التعادل، وحين تطرح ذلك تجيبك: «لن ننمو ونحن مترددون»." },
      question: { en: "What's your best response?", ar: "ما أفضل رد؟" },
      options: [
        { text: { en: "Let it go: the CEO has more context, and the room has decided.", ar: "تترك الأمر، فالرئيسة التنفيذية تعرف أكثر، والحاضرون قد حسموا رأيهم." }, correct: false, why: { en: "Seniority isn't evidence, and your figures still haven't been answered.", ar: "المنصب ليس دليلًا، وأرقامك ما زالت بلا جواب." } },
        { text: { en: "Repeat your objection more firmly until she agrees to wait.", ar: "تكرر اعتراضك بحزم أكبر حتى توافق على التأجيل." }, correct: false, why: { en: "Pushing harder without new information turns a reasoned view into a contest of wills.", ar: "الإلحاح دون معلومات جديدة يحوّل الرأي المدروس إلى صراع إرادات." } },
        { text: { en: "Say you share the ambition, walk her through the break-even figures, and name the result that would change your mind, such as three profitable months.", ar: "تقول إنك تشاركها الطموح، وتعرض عليها أرقام نقطة التعادل، وتحدد النتيجة التي قد تغيّر رأيك، كتحقيق أرباح ثلاثة أشهر متتالية." }, correct: true, why: { en: "You hold a reasoned position under pressure while staying open to evidence that would change it.", ar: "تثبت على موقف مدروس تحت الضغط، وتبقى منفتحًا على الأدلة التي قد تغيّره." } },
      ],
    },
  },
];
