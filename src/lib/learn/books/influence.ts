import type { Book } from "../types";

/**
 * Ideas from Robert B. Cialdini's "Influence" (1984), explained in our own
 * words. Persuasion can be misused, so the book carries a note and every
 * lesson a caution: use each principle honestly, and spot it when it's used
 * on you.
 */
export const influence: Book = {
  id: "influence",
  title: { en: "Influence", ar: "التأثير" },
  author: "Robert B. Cialdini",
  year: 1984,
  topic: "influence",
  tone: "coral",
  icon: "magnet",
  tagline: { en: "The mental shortcuts behind every yes", ar: "الاختصارات الذهنية وراء كل «نعم»" },
  bigIdea: {
    en: "Most of the time we decide on autopilot, using mental shortcuts that usually serve us well. Cialdini maps six of them, from returning favours to following experts, so you can use them honestly and notice when someone presses them to rush you.",
    ar: "نتخذ معظم قراراتنا تلقائيًا، معتمدين على اختصارات ذهنية تخدمنا في الغالب. ويكشف تشالديني ستة منها، من ردّ الجميل إلى اتباع الخبراء، لتستخدمها بصدق وتنتبه حين يضغط أحدهم عليها ليستعجلك.",
  },
  note: {
    en: "Cialdini wrote this book partly as a defence, so readers could spot the tactics used to win their agreement. Aalim reads it the same way: use these principles only to bring out what's genuinely true, and when you feel one pulling at you, slow down and judge the offer on its merits.",
    ar: "كتب تشالديني هذا الكتاب جزئيًا ليحمي قرّاءه من الأساليب التي تُنتزع بها موافقتهم، ونقرؤه في عالِم بالروح نفسها: استخدم هذه المبادئ لإبراز ما هو صحيح فعلًا فقط، وإذا شعرت بأحدها يشدّك فتمهّل واحكم على العرض بحسب قيمته.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Most of the time we say yes on autopilot. Skilled persuaders know what switches it on.", ar: "نقول «نعم» في أغلب الأحيان دون تفكير، والمقنعون البارعون يعرفون ما الذي يطلقها." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Robert Cialdini, a psychology professor, went undercover in sales, fundraising and advertising training to learn how professionals get people to agree. He found the same few principles everywhere.", ar: "روبرت تشالديني أستاذ في علم النفس، التحق متخفيًا بدورات تدريبية في المبيعات وجمع التبرعات والإعلان ليعرف كيف يحصل المحترفون على موافقة الناس، فوجد المبادئ القليلة نفسها في كل مكان." } },
    { kind: "idea", title: { en: "Shortcuts, not weaknesses", ar: "اختصارات لا نقاط ضعف" }, body: { en: "We can't weigh every choice, so we lean on rules of thumb: return favours, trust experts, follow the crowd. They usually work. But anyone who knows them can set them off on purpose.", ar: "لا نستطيع أن نزن كل خيار، فنعتمد على قواعد جاهزة: نردّ الجميل، ونثق بالخبراء، ونتبع الآخرين. تنجح هذه القواعد غالبًا، لكن من يعرفها يستطيع أن يحركها عمدًا." } },
    { kind: "idea", title: { en: "The six principles", ar: "المبادئ الستة" }, body: { en: "Reciprocity, commitment and consistency, social proof, liking, authority and scarcity. Each is a sensible shortcut, and each can be used to push you.", ar: "المعاملة بالمثل، والالتزام والاتساق، والدليل الاجتماعي، والإعجاب، والسلطة، والندرة. كلٌّ منها اختصار معقول، وكلٌّ منها قد يُستخدم للضغط عليك." } },
    { kind: "rule", text: { en: "Know the triggers: use them honestly, and resist them when they're used to rush you.", ar: "اعرف المحفزات: استخدمها بصدق، وقاومها حين تُستخدم لاستعجالك." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Reciprocity, commitment, social proof, authority and scarcity. Liking, the sixth, has a whole book here: Carnegie's. Scroll to learn each one, then try it in practice.", ar: "المعاملة بالمثل، والالتزام، والدليل الاجتماعي، والسلطة، والندرة. أما الإعجاب، المبدأ السادس، فله هنا كتاب كامل هو كتاب كارنيجي. تابع التصفح لتتعلم كلًّا منها، ثم جربه في التمرين." } },
  ],
  lessons: [
    {
      id: "influence.reciprocity",
      title: { en: "Give first", ar: "ابدأ بالعطاء" },
      goals: ["influence", "negotiate"],
      roles: ["sales", "freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Reciprocity", ar: "المعاملة بالمثل" }, title: { en: "Give something first. People feel a strong pull to give back.", ar: "ابدأ بالعطاء، فالناس يشعرون بدافع قوي لردّ الجميل." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Every culture teaches us to repay what we receive. Even a small favour nobody asked for leaves a sense of debt, and people often repay it with more than they got.", ar: "تعلّمنا كل الثقافات أن نردّ ما نأخذه. وحتى المعروف الصغير الذي لم يطلبه أحد يترك شعورًا بالدَّين، وكثيرًا ما يردّه الناس بأكثر مما أخذوا." } },
        { kind: "steps", title: { en: "How to give well", ar: "كيف تعطي كما ينبغي" }, steps: [
          { en: "Offer something they actually need: an insight, an introduction, a fix.", ar: "قدّم ما يحتاج إليه فعلًا: فكرة مفيدة، أو تعريفًا بشخص، أو حلًّا لمشكلة." },
          { en: "Give before you ask, with no request attached.", ar: "أعطِ قبل أن تطلب، ولا تربط عطاءك بطلب." },
          { en: "When you do ask later, keep it fair and in proportion.", ar: "وحين تطلب لاحقًا، فليكن طلبك عادلًا ومتناسبًا." },
        ] },
        { kind: "rule", text: { en: "Give first, ask later. The order changes everything.", ar: "أعطِ أولًا واطلب لاحقًا، فالترتيب يغيّر كل شيء." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before your next request to a client or colleague, send them one useful thing with no ask attached: an article, a contact or a quick fix.", ar: "قبل طلبك القادم من عميل أو زميل، أرسل إليه شيئًا مفيدًا واحدًا دون أي طلب: مقالًا أو جهة اتصال أو حلًّا سريعًا." } },
      ],
      takeaway: { en: "Give something genuinely useful before you ask. People want to repay what they receive.", ar: "قدّم شيئًا مفيدًا حقًا قبل أن تطلب، فالناس يحبون أن يردّوا ما يأخذونه." },
      practice: {
        situation: { en: "Khalid needs a busy finance director at a client to review his proposal early. Last week she mentioned that her monthly report takes her team days.", ar: "يحتاج خالد إلى أن تراجع مديرة مالية مشغولة لدى أحد العملاء عرضه مبكرًا، وكانت قد ذكرت الأسبوع الماضي أن التقرير الشهري يستغرق من فريقها أيامًا." },
        question: { en: "What should Khalid do first?", ar: "ماذا يفعل خالد أولًا؟" },
        options: [
          { text: { en: "Send the proposal today with a one-page summary and ask for her feedback by Thursday.", ar: "يرسل العرض اليوم مع ملخص من صفحة واحدة، ويطلب ملاحظاتها قبل الخميس." }, correct: false, why: { en: "A request with nothing given first gives her little reason to move it up her list.", ar: "طلبٌ بلا عطاء مسبق لا يعطيها سببًا لتقدّمه على غيره من أعمالها." } },
          { text: { en: "Send her his team's template for faster reports, no strings, and ask about the proposal later.", ar: "يرسل إليها دون مقابل نموذجًا يختصر به فريقه وقت التقرير، ويؤجل سؤالها عن العرض." }, correct: true, why: { en: "A useful favour with no strings builds goodwill, and she'll feel a natural pull to return it.", ar: "المعروف المفيد غير المشروط يبني الودّ، وستشعر بدافع طبيعي لردّه." } },
          { text: { en: "Copy her manager on the email, mentioning the deal's size, so she feels she has to reply quickly.", ar: "يضيف مديرها إلى الرسالة مشيرًا إلى حجم الصفقة، لتشعر بأنها مضطرة إلى الرد سريعًا." }, correct: false, why: { en: "Pressure may get a reply, but it costs trust and gives her a reason to resist.", ar: "الضغط قد يأتي بالرد، لكنه يكلّف خالدًا ثقتها ويمنحها سببًا للمقاومة." } },
        ],
      },
      caution: { en: "Give because it helps, not to plant a debt you'll collect. If someone hands you a favour you didn't ask for, or suddenly drops a big ask for a smaller one, enjoy it, then judge the request on its own merits.", ar: "أعطِ لأن عطاءك ينفع، لا لتزرع دَينًا تنوي تحصيله. وإذا قدّم لك أحدهم معروفًا لم تطلبه، أو تراجع فجأة من طلب كبير إلى طلب أصغر، فتقبّل ذلك، ثم احكم على الطلب بحسب قيمته." },
    },
    {
      id: "influence.commitment",
      title: { en: "Let them commit out loud", ar: "دعهم يلتزمون بصوت مسموع" },
      goals: ["influence", "lead"],
      roles: ["manager", "sales", "hr"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Commitment and consistency", ar: "الالتزام والاتساق" }, title: { en: "Once people take a stand, they work to stay true to it. Help them choose one out loud.", ar: "حين يتخذ الناس موقفًا يسعون إلى الثبات عليه، فساعدهم على إعلانه بأنفسهم." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "We want to look, and feel, consistent. A commitment we make actively, in front of others and by our own choice shapes what we do next far more than one handed to us.", ar: "نريد أن نبدو متسقين وأن نشعر بذلك. والالتزام الذي نعلنه بأنفسنا وأمام الآخرين وبإرادتنا يوجّه أفعالنا اللاحقة أكثر بكثير من التزام فُرض علينا." } },
        { kind: "script", title: { en: "Closing a meeting", ar: "في ختام الاجتماع" }, lines: [
          { who: "you", text: { en: "Yousef, what's a realistic date for the first draft?", ar: "يوسف، ما الموعد الواقعي للمسودة الأولى برأيك؟" } },
          { who: "them", text: { en: "Thursday, if I get the data by Tuesday.", ar: "الخميس، إذا وصلتني البيانات يوم الثلاثاء." } },
          { who: "you", text: { en: "Great. I'll write \"Yousef: draft Thursday\" in the notes. Sara, can you get him the data by Tuesday?", ar: "ممتاز. سأكتب في المحضر «يوسف: المسودة يوم الخميس». وأنتِ يا سارة، هل ترسلين إليه البيانات قبل الثلاثاء؟" } },
        ] },
        { kind: "steps", title: { en: "Commitments that stick", ar: "التزامات تدوم" }, steps: [
          { en: "Start with a small, easy yes.", ar: "ابدأ بموافقة صغيرة وسهلة." },
          { en: "Let people state it in their own words, out loud or in writing.", ar: "دع الشخص يعلن التزامه بكلماته، شفهيًا أو كتابةً." },
          { en: "Make it visible to the team.", ar: "اجعله ظاهرًا للفريق." },
          { en: "Keep it a free choice. Pressure or big rewards make it shallow.", ar: "اتركه خيارًا حرًّا، فالضغط أو المكافآت الكبيرة تجعله سطحيًا." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "End your next meeting by asking each owner to name their next step and date. Write them in the shared notes, in their words.", ar: "اختم اجتماعك القادم بأن تطلب من كل مسؤول أن يحدد خطوته التالية وموعدها، ودوّنها في المحضر المشترك بكلماته هو." } },
      ],
      takeaway: { en: "People keep the commitments they choose and say out loud. Ask for them; don't impose them.", ar: "يفي الناس بالالتزامات التي يختارونها ويعلنونها بأنفسهم، فاطلبها منهم ولا تفرضها عليهم." },
      practice: {
        situation: { en: "Sara's team agrees to deadlines in meetings, then quietly misses them. She wants commitments that actually hold.", ar: "يوافق فريق سارة على المواعيد في الاجتماعات ثم يتجاوزها بصمت، وهي تريد التزامات تصمد فعلًا." },
        question: { en: "What will help most?", ar: "ما الذي سيساعد أكثر؟" },
        options: [
          { text: { en: "Have each person name their own date out loud and add it to the shared tracker.", ar: "تطلب من كل شخص أن يعلن موعده بنفسه ويضيفه إلى جدول المتابعة المشترك." }, correct: true, why: { en: "A commitment that is chosen, spoken and visible is one people work hard to keep.", ar: "حين يختار المرء التزامه ويعلنه ويراه الجميع، يحرص على الوفاء به." } },
          { text: { en: "Send a firm email to the whole team after each meeting, listing the deadlines she has set.", ar: "ترسل إلى الفريق كله بعد كل اجتماع رسالة حازمة تسرد فيها المواعيد التي حددتها هي." }, correct: false, why: { en: "Deadlines handed down belong to Sara, not to them, so they feel little pull to keep them.", ar: "المواعيد التي تفرضها سارة تبقى مواعيدها هي لا مواعيدهم، فلا يشعرون بدافع قوي للالتزام بها." } },
          { text: { en: "Offer a cash bonus to anyone who hits every deadline this month, paid with their next salary.", ar: "تعرض مكافأة مالية على كل من يلتزم بجميع المواعيد هذا الشهر، تُصرف مع الراتب التالي." }, correct: false, why: { en: "A big reward makes people credit the money, not themselves, so the habit fades when the bonus does.", ar: "المكافأة الكبيرة تجعل الناس ينسبون التزامهم إلى المال لا إلى أنفسهم، فيتلاشى حين تتوقف." } },
        ],
      },
      caution: { en: "Use it to help people keep promises they freely chose. If you're being walked up a staircase of small yeses toward something big, stop and ask: if I were choosing fresh today, would I still say yes?", ar: "استخدمه لتساعد الناس على الوفاء بوعود اختاروها بحرية. وإذا وجدت نفسك تُقاد عبر موافقات صغيرة متتالية نحو أمر كبير، فتوقف واسأل نفسك: لو كنت أختار من جديد اليوم، أكنت سأوافق؟" },
    },
    {
      id: "influence.social-proof",
      title: { en: "Point to people like them", ar: "أرِهم أناسًا يشبهونهم" },
      goals: ["influence"],
      roles: ["sales", "founder", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Social proof", ar: "الدليل الاجتماعي" }, title: { en: "When we're unsure, we copy people like us. Show them who's already done it.", ar: "حين نتردد نقلّد من يشبهوننا، فأرِ الناس من سبقهم إلى ذلك." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Watching others is a quick way to decide what's right. It pulls hardest when the situation is uncertain and the people we're watching seem similar to us.", ar: "مراقبة الآخرين طريقة سريعة لنعرف الصواب، ويشتد أثرها حين يكون الموقف غامضًا ويبدو من نراقبهم شبيهين بنا." } },
        { kind: "contrast", title: { en: "Similar beats big", ar: "التشابه أقوى من الحجم" }, avoid: { en: "\"Thousands of companies worldwide use us.\" Impressive, but distant.", ar: "«تستخدمنا آلاف الشركات حول العالم». رقم مبهر لكنه بعيد." }, instead: { en: "\"Three logistics firms your size in Jeddah switched this year. Want to talk to one?\"", ar: "«انتقلت إلينا هذا العام ثلاث شركات لوجستية في جدة بحجم شركتك. أتودّ أن تتحدث إلى إحداها؟»" } },
        { kind: "idea", title: { en: "Crowds can also freeze", ar: "والجموع قد تتجمد أيضًا" }, body: { en: "In a group, everyone waits for someone else, so nobody acts. Cialdini's advice for emergencies works at work too: don't ask the room, name one person.", ar: "في الجماعة ينتظر كل واحد غيره، فلا يتحرك أحد. ونصيحة تشالديني في حالات الطوارئ تصلح في العمل أيضًا: لا تخاطب الجميع، بل سمِّ شخصًا واحدًا." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Find one customer story from someone close to your next prospect (same industry, size or city) and lead with it.", ar: "ابحث عن قصة عميل يشبه عميلك المحتمل القادم في القطاع أو الحجم أو المدينة، وابدأ بها." } },
      ],
      takeaway: { en: "People follow people like them, especially when unsure. Show real, similar examples, not big vague numbers.", ar: "يتبع الناس من يشبهونهم، خاصة حين يترددون. فاعرض أمثلة حقيقية مشابهة، لا أرقامًا كبيرة مبهمة." },
      practice: {
        situation: { en: "Yousef is pitching a payroll system to a group of clinics in Riyadh. The HR manager likes it but is nervous about being the first to switch.", ar: "يعرض يوسف نظامًا للرواتب على مجموعة عيادات في الرياض. أعجب النظامُ مديرةَ الموارد البشرية، لكنها قلقة من أن تكون أول من يغيّر نظامه." },
        question: { en: "What should he say?", ar: "ماذا يقول لها؟" },
        options: [
          { text: { en: "\"We're the market leader, with thousands of users across more than forty countries.\"", ar: "«نحن روّاد السوق، ولدينا آلاف المستخدمين في أكثر من أربعين دولة»." }, correct: false, why: { en: "Global numbers feel remote; they don't tell her whether it works for clinics like hers.", ar: "الأرقام العالمية تبدو بعيدة، ولا تخبرها إن كان النظام يناسب عيادات مثل عياداتها." } },
          { text: { en: "\"This price is only available until the end of the week.\"", ar: "«هذا السعر متاح حتى نهاية الأسبوع فقط»." }, correct: false, why: { en: "A deadline adds pressure but does nothing for her real worry, which is being first.", ar: "الموعد النهائي يضيف ضغطًا لكنه لا يعالج قلقها الحقيقي من أن تكون الأولى." } },
          { text: { en: "\"Two clinic groups your size in Riyadh moved to us this year. I can put you in touch with their HR teams.\"", ar: "«انتقلت إلينا هذا العام مجموعتان من العيادات بحجمكم في الرياض، ويمكنني أن أصلك بقسم الموارد البشرية في كلٍّ منهما»." }, correct: true, why: { en: "Similar peers who already switched answer her uncertainty directly, and she can check for herself.", ar: "نظراء مشابهون سبقوها إلى التغيير يجيبون عن ترددها مباشرة، ويمكنها أن تتحقق بنفسها." } },
        ],
      },
      caution: { en: "Use real customers and real numbers, never invented reviews or a staged crowd. When \"everyone is doing it\" tugs at you, check whether those people are really like you, and whether the evidence is genuine.", ar: "استشهد بعملاء حقيقيين وأرقام حقيقية، ولا تختلق مراجعات أو حشودًا. وحين تشدّك عبارة «الجميع يفعل ذلك»، فتحقق: هل يشبهك هؤلاء فعلًا، وهل الدليل صادق؟" },
    },
    {
      id: "influence.authority",
      title: { en: "Show why you're worth hearing", ar: "بيّن لماذا يستحق رأيك الإصغاء" },
      goals: ["influence", "career"],
      roles: ["freelancer", "engineer", "student"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Authority", ar: "السلطة" }, title: { en: "We tend to follow experts. Let people see your expertise before you give advice.", ar: "نميل إلى اتباع أهل الخبرة، فدع الناس يرون خبرتك قبل أن تنصحهم." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Following real experts is usually a smart shortcut. That's also why titles, uniforms and confident trappings can move us even when no real expertise stands behind them.", ar: "اتباع الخبراء الحقيقيين اختصار ذكي في الغالب، ولهذا السبب نفسه قد تؤثر فينا الألقاب والأزياء الرسمية ومظاهر الثقة حتى حين لا تقف وراءها خبرة حقيقية." } },
        { kind: "contrast", title: { en: "Lead with your experience", ar: "ابدأ بخبرتك" }, avoid: { en: "\"I think we should change suppliers.\" An opinion, easy to dismiss.", ar: "«أظن أن علينا تغيير المورّد». رأي يسهل تجاهله." }, instead: { en: "\"I've run two supplier switches before. Here's what I'd do, and the one risk I'd watch.\"", ar: "«أدرتُ عمليتين لتغيير المورّد من قبل. هذا ما أقترحه، وهذا الخطر الوحيد الذي سأراقبه»." } },
        { kind: "steps", title: { en: "Earn trust, not just attention", ar: "اكسب الثقة لا الانتباه فقط" }, steps: [
          { en: "Mention relevant experience briefly, before your advice.", ar: "اذكر خبرتك ذات الصلة باختصار قبل أن تنصح." },
          { en: "Admit a real drawback early. It makes the rest more believable.", ar: "اعترف مبكرًا بعيب حقيقي، فذلك يجعل بقية كلامك أجدر بالتصديق." },
          { en: "Stay inside your field. Expertise doesn't carry over to everything.", ar: "ابقَ في حدود تخصصك، فالخبرة لا تنتقل إلى كل مجال." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before your next recommendation, add one line on why you're qualified to make it, and one honest limitation.", ar: "قبل توصيتك القادمة، أضف سطرًا يوضح ما يؤهلك لها، وسطرًا يذكر بصدق أحد حدودها." } },
      ],
      takeaway: { en: "Make your real expertise visible, and be honest about its limits. Credibility needs both knowledge and trust.", ar: "أظهر خبرتك الحقيقية وكن صريحًا في حدودها، فالمصداقية تحتاج إلى المعرفة والثقة معًا." },
      practice: {
        situation: { en: "Layla joined the procurement team a month ago from a firm where she ran tenders like the one her new team is planning. In meetings, her ideas keep getting passed over.", ar: "انضمت ليلى إلى فريق المشتريات قبل شهر، قادمة من شركة أدارت فيها مناقصات مثل التي يخطط لها فريقها الجديد، لكن أفكارها تُتجاوز في الاجتماعات مرة بعد مرة." },
        question: { en: "What should she do in the next meeting?", ar: "ماذا تفعل في الاجتماع القادم؟" },
        options: [
          { text: { en: "Briefly mention the tenders she has run, name one risk in her own plan, then recommend.", ar: "تذكر باختصار المناقصات التي أدارتها، وتسمّي خطرًا في خطتها، ثم تقدّم توصيتها." }, correct: true, why: { en: "Relevant experience shows expertise, and naming a weakness shows she can be trusted.", ar: "الخبرة ذات الصلة تُظهر كفاءتها، وتسمية نقطة ضعف تُظهر أنها جديرة بالثقة." } },
          { text: { en: "Open with the senior title she held at her last firm, so they know her view carries weight.", ar: "تبدأ بذكر المسمّى الوظيفي الرفيع الذي كانت تحمله في شركتها السابقة، ليدركوا وزن رأيها." }, correct: false, why: { en: "A title alone is a symbol, not proof; people trust the experience behind it.", ar: "اللقب وحده رمز لا دليل، والناس يثقون بالخبرة التي تقف وراءه." } },
          { text: { en: "Stay quiet for a few more months, listening and learning how things work, until people get to know her.", ar: "تلتزم الصمت بضعة أشهر أخرى، تصغي فيها وتتعلم أسلوب العمل في الفريق، حتى يتعرف إليها الناس." }, correct: false, why: { en: "Waiting wastes expertise the team needs now, and nobody learns she has it.", ar: "الانتظار يهدر خبرة يحتاج إليها الفريق الآن، ولن يعرف أحد أنها تملكها." } },
        ],
      },
      caution: { en: "Show real expertise, never borrowed titles or invented credentials. When an \"expert\" pushes you, ask two questions: are they truly expert in this? And what do they gain if I agree?", ar: "أظهر خبرة حقيقية، ولا تستعر ألقابًا أو تختلق مؤهلات. وحين يضغط عليك «خبير»، فاسأل سؤالين: هل هو خبير حقًا في هذا الأمر؟ وماذا يكسب إن وافقت؟" },
    },
    {
      id: "influence.scarcity",
      title: { en: "When less feels like more", ar: "حين يبدو القليل أثمن" },
      goals: ["influence", "negotiate", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Scarcity", ar: "الندرة" }, title: { en: "We want things more when they're running out, and losing hurts more than missing a gain.", ar: "نرغب في الشيء أكثر حين يوشك أن ينفد، والخسارة تؤلمنا أكثر من فوات المكسب." } },
        { kind: "idea", title: { en: "Why it works", ar: "لماذا ينجح" }, body: { en: "Things that are hard to get are often worth more, so we treat rarity as a sign of value. And when a choice is about to be taken away, we suddenly want it more.", ar: "ما يصعب الحصول عليه يكون غالبًا أثمن، فنعدّ الندرة علامة على القيمة. وحين يوشك خيار أن يُسلب منا، نرغب فيه فجأة أكثر." } },
        { kind: "contrast", title: { en: "Frame the real loss", ar: "صِف الخسارة الحقيقية" }, avoid: { en: "\"This tool will save your team time.\"", ar: "«هذه الأداة ستوفر وقت فريقك»." }, instead: { en: "\"Without it, your team keeps losing two days a month to manual reports.\" If it's true, it's hard to ignore.", ar: "«من دونها سيظل فريقك يخسر يومين كل شهر في التقارير اليدوية». إن كان هذا صحيحًا فمن الصعب تجاهله." } },
        { kind: "steps", title: { en: "Use it honestly", ar: "استخدمها بصدق" }, steps: [
          { en: "Mention limits only when they're real: capacity, deadlines, stock.", ar: "لا تذكر الحدود إلا إذا كانت حقيقية: الطاقة الاستيعابية، والمواعيد، والمخزون." },
          { en: "Say plainly what waiting would cost them.", ar: "قل بوضوح ما سيكلّفه الانتظار." },
          { en: "Call information exclusive only when it truly is.", ar: "لا تصف معلومة بأنها حصرية إلا إذا كانت كذلك فعلًا." },
        ] },
        { kind: "rule", text: { en: "Scarcity makes us want something. It doesn't make it any better.", ar: "الندرة تجعلنا نرغب في الشيء، لكنها لا تجعله أفضل." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time a deadline or \"last chance\" makes you rush, pause and ask: would I want this at the same price if there were plenty?", ar: "حين يدفعك موعد نهائي أو «فرصة أخيرة» إلى الاستعجال، توقف واسأل: هل كنت سأريده بالسعر نفسه لو كان متاحًا بكثرة؟" } },
      ],
      takeaway: { en: "Point to real limits and real losses, honestly. And when you feel rushed, ask whether you want the thing or just fear missing it.", ar: "أشِر إلى الحدود والخسائر الحقيقية بصدق. وحين تشعر بالاستعجال، اسأل نفسك: هل تريد الشيء نفسه أم تخشى فقط أن يفوتك؟" },
      practice: {
        situation: { en: "A software vendor tells Omar: \"Only two onboarding slots left this quarter, and the discount ends tomorrow.\" He hasn't finished comparing options.", ar: "يقول مورّد برمجيات لعمر: «لم يبقَ هذا الربع إلا موعدان للتفعيل، والخصم ينتهي غدًا». ولم ينتهِ عمر بعد من مقارنة الخيارات." },
        question: { en: "What's the wisest response?", ar: "ما الرد الأحكم؟" },
        options: [
          { text: { en: "Sign today. The demo went well, and losing both the onboarding slot and the discount would be costly.", ar: "يوقّع اليوم، فالعرض التجريبي كان جيدًا، وخسارة موعد التفعيل والخصم معًا ستكون مكلفة." }, correct: false, why: { en: "The fear of losing is doing the deciding; he still doesn't know if it's the right product.", ar: "الخوف من الخسارة هو الذي يقرر هنا، وهو لا يعرف بعد إن كان المنتج هو المناسب." } },
          { text: { en: "Pause, ask if he'd still choose it without the deadline, and check whether the limit is real.", ar: "يتمهل، ويسأل نفسه إن كان سيختاره لولا الموعد النهائي، ويتحقق من أن القيد حقيقي." }, correct: true, why: { en: "Separating the product's value from the pressure of the deadline is the defence against scarcity.", ar: "الفصل بين قيمة المنتج وضغط الموعد النهائي هو الدفاع في وجه الندرة." } },
          { text: { en: "Ask for a bigger discount in return for signing today.", ar: "يطلب خصمًا أكبر مقابل التوقيع اليوم." }, correct: false, why: { en: "Haggling still accepts the false rush; a better price doesn't make it the right choice.", ar: "المساومة تقبل الاستعجال المصطنع أصلًا، والسعر الأفضل لا يجعله الخيار الصحيح." } },
        ],
      },
      caution: { en: "Mention only real deadlines and real limits. When \"last chance\" makes your pulse jump, treat that as a signal to slow down, and ask whether you want to use the thing or just to have it.", ar: "لا تذكر إلا المواعيد والحدود الحقيقية. وحين تتسارع نبضاتك أمام «الفرصة الأخيرة»، فاعتبر ذلك إشارة إلى التمهل، واسأل: هل أريد أن أستخدم الشيء أم أن أمتلكه فقط؟" },
    },
  ],
};
