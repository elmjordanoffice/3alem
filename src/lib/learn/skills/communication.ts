import type { SkillTrack } from "./types";

/**
 * Communication. Tracks are written against the framework's behavioural
 * anchors for each sub-skill (src/lib/framework/data.ts): the lesson teaches
 * the move from one level to the next, and the three practice questions are
 * pitched at Developing, Proficient and Advanced.
 */
export const communication: SkillTrack[] = [
  {
    skill: "communication.clarity-structure",
    lesson: {
      id: "communication.clarity-structure",
      title: { en: "Lead with the point", ar: "ابدأ بالخلاصة" },
      goals: ["communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Clarity and structure", ar: "الوضوح والتنظيم" }, title: { en: "If people have to dig for your point, most of them give up before they find it.", ar: "إن اضطر الناس إلى التنقيب عن فكرتك، فسيتوقف معظمهم قبل أن يصلوا إليها." } },
        { kind: "contrast", title: { en: "Story order or answer order?", ar: "ترتيب الأحداث أم ترتيب الجواب؟" }, avoid: { en: "\"We met the vendor, then legal flagged a clause, then finance asked about cost… so we may slip a week.\"", ar: "«التقينا المورّد، ثم اعترضت الإدارة القانونية على بند، ثم سألت المالية عن التكلفة… لذا قد نتأخر أسبوعًا»." }, instead: { en: "\"We'll likely slip a week, for two reasons: a contract clause and a cost question. I need your call on the clause.\"", ar: "«سنتأخر أسبوعًا على الأرجح لسببين: بند في العقد وسؤال عن التكلفة، وأحتاج إلى قرارك في البند»." } },
        { kind: "idea", title: { en: "Why we bury the point", ar: "لماذا ندفن الفكرة؟" }, body: { en: "We tell things in the order we lived them, because that's how we remember them. The listener needs the reverse: the conclusion first, then the reasons that hold it up, and nothing else.", ar: "نروي الأمور بالترتيب الذي عشناها به لأننا نتذكرها هكذا، أما المتلقي فيحتاج إلى العكس: الخلاصة أولًا، ثم الأسباب التي تسندها، ولا شيء سواها." } },
        { kind: "steps", title: { en: "Before you speak or send", ar: "قبل أن تتكلم أو ترسل" }, steps: [
          { en: "Write your point in one sentence. If you can't, you're not ready yet.", ar: "اكتب فكرتك في جملة واحدة، فإن لم تستطع فأنت لست مستعدًا بعد." },
          { en: "Group the support into two or three reasons, strongest first.", ar: "اجمع ما يسندها في سببين أو ثلاثة، وابدأ بأقواها." },
          { en: "Cut any detail they won't use to decide or act.", ar: "احذف كل تفصيل لن يحتاج إليه المتلقي ليقرر أو يتصرف." },
          { en: "End with exactly what you need from them, and by when.", ar: "اختم بما تحتاج إليه منه تحديدًا، ومتى تحتاج إليه." },
        ] },
        { kind: "rule", text: { en: "Point first, reasons next, the ask last.", ar: "الفكرة أولًا، ثم الأسباب، ثم الطلب." } },
        { kind: "apply", title: { en: "In your next meeting", ar: "في اجتماعك القادم" }, body: { en: "Before you give an update, say your point to yourself in one sentence. Open with it, add two reasons, then ask for what you need.", ar: "قبل أن تعرض تحديثك، قل فكرتك لنفسك في جملة واحدة. ابدأ بها، وأضف سببين، ثم اطلب ما تحتاج إليه." } },
      ],
      takeaway: { en: "Put the point first, keep only the reasons that support it, and end with the action you need.", ar: "ضع الفكرة في البداية، واكتفِ بالأسباب التي تسندها، واختم بالإجراء الذي تحتاج إليه." },
      practice: {
        situation: { en: "Omar's manager catches him in the corridor: \"How did the supplier meeting go?\"", ar: "يصادف عمر مديره في الممر، فيسأله المدير: «كيف كان الاجتماع مع المورّد؟»" },
        question: { en: "Which answer is clearest?", ar: "أي إجابة أوضح؟" },
        options: [
          { text: { en: "\"They agreed the price, but delivery moves to next month. I need your OK on that.\"", ar: "«وافقوا على السعر، لكن التسليم سيتأخر إلى الشهر القادم، وأحتاج إلى موافقتك»." }, correct: true, why: { en: "The result comes first, then the one issue, then the decision he needs to make.", ar: "تبدأ الإجابة بالنتيجة، ثم المشكلة الوحيدة، ثم القرار المطلوب منه." } },
          { text: { en: "\"We started late because their team was stuck in traffic, then went through the price list line by line…\"", ar: "«بدأنا متأخرين لأن فريقهم علق في الزحام، ثم راجعنا قائمة الأسعار بندًا بندًا…»" }, correct: false, why: { en: "It retells the meeting in order, so the outcome is still missing.", ar: "تروي الإجابة الاجتماع بالترتيب، فتبقى النتيجة غائبة." } },
          { text: { en: "\"Fine, I think. There's a lot to go through.\"", ar: "«كان جيدًا على ما أظن، وهناك أمور كثيرة تحتاج إلى مراجعة»." }, correct: false, why: { en: "It gives no outcome and leaves the manager to chase the details.", ar: "لا تذكر الإجابة أي نتيجة، وتترك المدير يلاحق التفاصيل." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Reem has two minutes at the start of the leadership meeting to ask for a second designer. She has delay data, a comparison with other teams and a story about a launch that slipped.", ar: "لدى ريم دقيقتان في بداية اجتماع الإدارة لتطلب مصممًا ثانيًا، ومعها بيانات عن التأخير، ومقارنة بفرق أخرى، وقصة عن إطلاق فات موعده." },
      question: { en: "How should she open?", ar: "كيف تبدأ؟" },
      options: [
        { text: { en: "With the story of the late launch, to grab attention before she makes the request.", ar: "بقصة الإطلاق المتأخر، لتشدّ الانتباه قبل أن تطرح طلبها." }, correct: false, why: { en: "A story can help, but in two minutes the request may arrive after attention has moved on.", ar: "قد تفيد القصة، لكن في دقيقتين قد يصل الطلب بعد أن ينصرف الانتباه." } },
        { text: { en: "By running quickly through all three pieces of evidence first, so nobody in the room can say her case is thin.", ar: "بعرض الأدلة الثلاثة كلها بسرعة أولًا، كي لا يقول أحد من الحاضرين إن حجتها ضعيفة." }, correct: false, why: { en: "Packing it all in buries the request under detail nobody will remember.", ar: "حشو كل شيء يدفن الطلب تحت تفاصيل لن يتذكرها أحد." } },
        { text: { en: "\"I'm asking for a second designer.\" Then the delay data, then the decision she needs today.", ar: "«أطلب مصممًا ثانيًا»، ثم بيانات التأخير، ثم القرار الذي تحتاج إليه اليوم." }, correct: true, why: { en: "The request leads, one strong piece of evidence backs it, and the decision is explicit.", ar: "الطلب في المقدمة، ودليل قوي واحد يسنده، والقرار المطلوب صريح." } },
      ],
    },
    advanced: {
      situation: { en: "Faisal must brief the CFO on a system outage. Engineering wants the full technical timeline included to show how fast they reacted. The CFO has five minutes and must decide whether to compensate clients.", ar: "على فيصل أن يُطلع المدير المالي على عطل في النظام. يريد فريق الهندسة إدراج التسلسل التقني كاملًا ليُظهر سرعة استجابته، أما المدير المالي فلديه خمس دقائق وعليه أن يقرر تعويض العملاء من عدمه." },
      question: { en: "How should Faisal structure the brief?", ar: "كيف ينظّم فيصل إحاطته؟" },
      options: [
        { text: { en: "Walk through the full timeline as engineering asked, then raise compensation at the end.", ar: "يعرض التسلسل كاملًا كما طلب فريق الهندسة، ثم يطرح مسألة التعويض في النهاية." }, correct: false, why: { en: "It pleases engineering but spends the CFO's five minutes on detail he can't use.", ar: "يُرضي فريق الهندسة، لكنه يستهلك دقائق المدير المالي الخمس في تفاصيل لا يحتاج إليها." } },
        { text: { en: "Open with the decision and the options, give impact and cost in two lines, and attach the timeline for anyone who wants it.", ar: "يبدأ بالقرار المطلوب والخيارات المتاحة، ويذكر الأثر والتكلفة في سطرين، ويرفق التسلسل التقني لمن يريده." }, correct: true, why: { en: "The decision gets the time it needs, and engineering's work stays on record without crowding the brief.", ar: "يأخذ القرار حقه من الوقت، ويبقى عمل فريق الهندسة موثقًا دون أن يزاحم الإحاطة." } },
        { text: { en: "Drop the timeline entirely and give only a recommendation, to keep it short.", ar: "يحذف التسلسل التقني كليًا ويكتفي بتوصية، لتبقى الإحاطة موجزة." }, correct: false, why: { en: "It's short, but it sidelines engineering and leaves nothing to point to if the CFO asks what happened.", ar: "الإحاطة موجزة، لكنها تُقصي فريق الهندسة، ولا تترك مرجعًا إن سأل المدير المالي عمّا حدث." } },
      ],
    },
  },
  {
    skill: "communication.adapting-to-audience",
    lesson: {
      id: "communication.adapting-to-audience",
      title: { en: "Change the content, not just the tone", ar: "غيّر المضمون لا النبرة وحدها" },
      goals: ["communicate", "influence"],
      roles: ["engineer", "sales"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Adapting to the audience", ar: "مواءمة الرسالة مع الجمهور" }, title: { en: "A friendlier tone isn't adapting. Adapting is choosing what this audience needs to hear.", ar: "النبرة الألطف ليست مواءمة، فالمواءمة أن تختار ما يحتاج هذا الجمهور إلى سماعه." } },
        { kind: "idea", title: { en: "Three things to adjust", ar: "ثلاثة أمور تضبطها" }, body: { en: "Detail: how deep to go. Words: which terms they already know. Emphasis: which part they'll care about. Finance hears cost, operations hears workload, a client hears what changes for them.", ar: "التفصيل: إلى أي عمق تذهب. والمفردات: أي المصطلحات يعرفها مسبقًا. والتركيز: أي جزء سيهمّه. فالمالية تسمع التكلفة، والعمليات تسمع عبء العمل، والعميل يسمع ما سيتغيّر لديه." } },
        { kind: "contrast", title: { en: "Jargon doesn't travel", ar: "المصطلحات المتخصصة لا تصل إلى الجميع" }, avoid: { en: "\"The payment callback is timing out, so acceptance testing is blocked.\"", ar: "«تنتهي مهلة الاستدعاء عند بوابة الدفع، فتعطّل اختبار القبول»." }, instead: { en: "\"Payments weren't confirming reliably in testing, so we're fixing that before launch.\"", ar: "«لم تكن المدفوعات تُؤكَّد بانتظام في الاختبار، لذا نصلح ذلك قبل الإطلاق»." } },
        { kind: "script", title: { en: "Same project, pitched to finance", ar: "المشروع نفسه يُعرض على المالية" }, lines: [
          { who: "them", text: { en: "Why do you need the extra budget?", ar: "لماذا تحتاج إلى ميزانية إضافية؟" } },
          { who: "you", text: { en: "The new system replaces the manual checks we pay overtime for at every month-end.", ar: "لأن النظام الجديد يُغني عن المراجعات اليدوية التي ندفع عنها أجورًا إضافية في نهاية كل شهر." } },
          { who: "them", text: { en: "And if we wait a year?", ar: "وإن انتظرنا عامًا؟" } },
          { who: "you", text: { en: "We keep paying that overtime, and the risk of errors sits with your team at audit time.", ar: "سنظل ندفع تلك الأجور، ويبقى خطر الأخطاء على عاتق فريقك وقت التدقيق." } },
        ] },
        { kind: "apply", title: { en: "Before your next update", ar: "قبل تحديثك القادم" }, body: { en: "Name who will hear it and what they care about most. Cut one term they won't know, and open with the part that touches their concern.", ar: "حدّد من سيسمعه، وما الذي يهمّه أكثر من غيره. احذف مصطلحًا لن يعرفه، وابدأ بالجزء الذي يمسّ ما يعنيه." } },
      ],
      takeaway: { en: "Adapt the content, not just the tone: choose the detail, words and angle that fit what this audience knows and cares about.", ar: "كيّف المضمون لا النبرة وحدها: اختر التفصيل والمفردات والزاوية التي تناسب ما يعرفه هذا الجمهور وما يهمّه." },
      practice: {
        situation: { en: "Nour, a data analyst, is explaining a drop in sign-ups to the sales team, who don't use data tools.", ar: "تشرح نور، محللة البيانات، تراجع التسجيلات لفريق المبيعات، وأفراده لا يستخدمون أدوات البيانات." },
        question: { en: "Which explanation suits them best?", ar: "أي شرح يناسبهم أكثر؟" },
        options: [
          { text: { en: "\"Step-two funnel conversion regressed after the release, according to the cohort analysis we ran.\"", ar: "«تراجع معدل التحويل في المرحلة الثانية من القمع بعد الإصدار، بحسب تحليل الشرائح الذي أجريناه»." }, correct: false, why: { en: "Accurate, but full of terms the sales team doesn't use.", ar: "الشرح دقيق، لكنه مليء بمصطلحات لا يستخدمها فريق المبيعات." } },
          { text: { en: "\"Great question, everyone! So, step-two funnel conversion regressed after the release.\"", ar: "«سؤال رائع يا زملاء! باختصار، تراجع معدل التحويل في المرحلة الثانية من القمع بعد الإصدار»." }, correct: false, why: { en: "The tone is warmer, but the jargon hasn't changed.", ar: "النبرة أدفأ، لكن المصطلحات بقيت كما هي." } },
          { text: { en: "\"Since the last update, more people quit sign-up at the payment step. That's where we lose them.\"", ar: "«منذ التحديث الأخير، يترك عدد أكبر من الناس التسجيل عند خطوة الدفع، وهناك نخسرهم»." }, correct: true, why: { en: "The same finding in plain words, pointing to where the problem is.", ar: "النتيجة نفسها بكلمات واضحة، مع تحديد موضع المشكلة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Karim, an engineer, must explain to the operations director why the warehouse system needs two days of downtime. The director runs the shifts and has no technical background.", ar: "على كريم، المهندس، أن يشرح لمدير العمليات لماذا يحتاج نظام المستودع إلى التوقف يومين. المدير يدير المناوبات، ولا خلفية تقنية لديه." },
      question: { en: "What should Karim lead with?", ar: "بماذا يبدأ كريم؟" },
      options: [
        { text: { en: "What the downtime means for shifts and orders, how they'll cope, and why putting it off would cost more later.", ar: "بما يعنيه التوقف للمناوبات والطلبات، وكيف سيتدبرون أمرهم، ولماذا سيكلّف تأجيله أكثر لاحقًا." }, correct: true, why: { en: "It frames the message around what the director runs, and keeps the technical reason short.", ar: "يبني الرسالة حول ما يديره المدير، ويختصر السبب التقني." } },
        { text: { en: "A simplified walk-through of the database upgrade and why it's needed, so the director properly understands the technical reason.", ar: "بشرح مبسّط لتحديث قاعدة البيانات وسبب الحاجة إليه، ليفهم المدير السبب التقني فهمًا جيدًا." }, correct: false, why: { en: "Simpler words help, but he still gets the engineer's angle, not what he must plan for.", ar: "الكلمات الأبسط تساعد، لكنه يتلقى زاوية المهندس لا ما عليه أن يخطط له." } },
        { text: { en: "A friendly apology for the disruption, then the technical plan as engineering wrote it.", ar: "باعتذار ودود عن الإزعاج، ثم الخطة التقنية كما كتبها فريق الهندسة." }, correct: false, why: { en: "The tone suits him, but the content is still written for engineers.", ar: "النبرة تناسبه، لكن المضمون ما زال مكتوبًا للمهندسين." } },
      ],
    },
    advanced: {
      situation: { en: "Salma must tell a long-standing client about a price increase. Her account manager wants the news softened to protect the relationship; finance wants the new price stated with no room to haggle.", ar: "على سلمى أن تبلغ عميلًا قديمًا بزيادة في السعر. يريد مدير الحساب تلطيف الخبر حفاظًا على العلاقة، ويريد فريق المالية أن يُعلن السعر الجديد دون مجال للمساومة." },
      question: { en: "How should she frame it?", ar: "كيف تصوغ الرسالة؟" },
      options: [
        { text: { en: "Open with what the partnership has meant to both sides over the years, and mention the new price gently near the end.", ar: "تبدأ بالحديث عن قيمة الشراكة للطرفين على مدى السنين، وتذكر السعر الجديد بلطف قرب النهاية." }, correct: false, why: { en: "It protects the mood but blurs the price, and invites haggling later.", ar: "تحفظ الأجواء، لكنها تطمس السعر وتفتح باب المساومة لاحقًا." } },
        { text: { en: "State the new price plainly, then tie it to what the client asked for last year: faster support.", ar: "تذكر السعر الجديد بوضوح، ثم تربطه بما طلبه العميل في العام الماضي: دعم أسرع." }, correct: true, why: { en: "The price stays firm for finance, and tying it to the client's own request protects the relationship.", ar: "يبقى السعر ثابتًا كما تريد المالية، وربطه بطلب العميل نفسه يحمي العلاقة." } },
        { text: { en: "Forward the finance team's price notice unchanged, so nothing is open to interpretation.", ar: "تعيد إرسال إشعار المالية بالسعر دون تعديل، كي لا يحتمل أي تأويل." }, correct: false, why: { en: "It's clear, but it speaks finance's language, not the client's.", ar: "الرسالة واضحة، لكنها تتحدث بلغة المالية لا بلغة العميل." } },
      ],
    },
  },
  {
    skill: "communication.written-communication",
    lesson: {
      id: "communication.written-communication",
      title: { en: "Write for a busy reader", ar: "اكتب للقارئ المنشغل" },
      goals: ["communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Written communication", ar: "التواصل الكتابي" }, title: { en: "Assume they'll read two lines. Make those two lines enough.", ar: "افترض أنهم سيقرؤون سطرين فقط، واجعل هذين السطرين كافيين." } },
        { kind: "steps", title: { en: "Build the message from the top", ar: "ابنِ الرسالة من الأعلى" }, steps: [
          { en: "Subject: the topic and what you need, e.g. \"Approval needed: venue contract\".", ar: "العنوان: الموضوع وما تحتاج إليه، مثل «مطلوب اعتماد: عقد مكان الفعالية»." },
          { en: "First line: the request or decision, with its date.", ar: "السطر الأول: الطلب أو القرار، مع موعده." },
          { en: "Then only the facts they need, grouped and short.", ar: "ثم الوقائع التي يحتاج إليها القارئ فقط، مجمّعة وموجزة." },
          { en: "End with names and dates: who owns each next step.", ar: "اختم بالأسماء والمواعيد: من المسؤول عن كل خطوة تالية." },
        ] },
        { kind: "contrast", title: { en: "Where does the request live?", ar: "أين يقع الطلب؟" }, avoid: { en: "Four paragraphs of background, then \"let me know your thoughts\" at the bottom.", ar: "أربع فقرات من الخلفية، وفي آخرها «أخبرني برأيك»." }, instead: { en: "\"Can you approve the venue by the 12th? It's within budget; details below.\"", ar: "«هل يمكنك اعتماد مكان الفعالية قبل الثاني عشر من الشهر؟ التكلفة ضمن الميزانية، والتفاصيل أدناه»." } },
        { kind: "idea", title: { en: "Fit the channel", ar: "لكل وسيلة شكلها" }, body: { en: "A chat message carries one question. An email carries a decision and its context. A document holds anything people will come back to. If your chat message needs scrolling, it's an email.", ar: "رسالة المحادثة تحمل سؤالًا واحدًا، والبريد الإلكتروني يحمل قرارًا وسياقه، والمستند يحفظ ما سيعود إليه الناس لاحقًا. فإن احتاجت رسالتك في المحادثة إلى تمرير طويل، فمكانها البريد." } },
        { kind: "apply", title: { en: "Before you press send", ar: "قبل أن تضغط «إرسال»" }, body: { en: "Read only your subject and first line. If someone stopped there, would they know what you need and by when? If not, rewrite those two lines.", ar: "اقرأ العنوان والسطر الأول فقط. لو توقف القارئ عندهما، هل سيعرف ما تحتاج إليه وموعده؟ إن لم يعرف، فأعد كتابتهما." } },
      ],
      takeaway: { en: "Put the request and deadline in the opening lines, keep only the facts that matter, and name an owner for every next step.", ar: "ضع الطلب والموعد في السطور الأولى، واكتفِ بالوقائع المهمة، وسمِّ مسؤولًا عن كل خطوة تالية." },
      practice: {
        situation: { en: "Yousef needs his manager to approve a training budget by the 10th. His draft email opens with the history of the training programme.", ar: "يحتاج يوسف إلى أن يعتمد مديره ميزانية تدريب قبل العاشر من الشهر، ومسودة رسالته تبدأ بتاريخ برنامج التدريب." },
        question: { en: "What would improve the email most?", ar: "ما الذي يحسّن الرسالة أكثر من غيره؟" },
        options: [
          { text: { en: "Adding more of the programme's history, so the manager sees the full picture before deciding.", ar: "إضافة مزيد من تاريخ البرنامج، ليرى المدير الصورة كاملة قبل أن يقرر." }, correct: false, why: { en: "More background pushes the request even further down.", ar: "مزيد من الخلفية يدفن الطلب أعمق." } },
          { text: { en: "Opening with the request and the 10th, then giving the background briefly.", ar: "البدء بالطلب وموعد العاشر، ثم عرض الخلفية باختصار." }, correct: true, why: { en: "The manager sees what's needed and by when before anything else.", ar: "يرى المدير المطلوب وموعده قبل أي شيء آخر." } },
          { text: { en: "Marking the email urgent, so the manager reads all of it.", ar: "وضع علامة «عاجل» على الرسالة ليقرأها المدير كاملة." }, correct: false, why: { en: "Urgency gets an email opened, not understood, and the request is still buried.", ar: "العلامة تضمن فتح الرسالة لا فهمها، والطلب ما زال مدفونًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "After a client call, Layla writes the follow-up to five colleagues. Three tasks came out of the call, each for a different person, and the client expects answers by the end of the month.", ar: "بعد مكالمة مع عميل، تكتب ليلى رسالة متابعة إلى خمسة زملاء. نتجت عن المكالمة ثلاث مهام، لكل منها شخص مختلف، والعميل ينتظر الردود قبل نهاية الشهر." },
      question: { en: "Which follow-up works best?", ar: "أي رسالة متابعة أنجح؟" },
      options: [
        { text: { en: "One line on the outcome, then the three tasks as a list, each with a name and a date.", ar: "سطر واحد عن نتيجة المكالمة، ثم المهام الثلاث في قائمة، لكل منها اسم وموعد." }, correct: true, why: { en: "Each person finds their task and deadline at a glance.", ar: "يجد كل شخص مهمته وموعدها من نظرة واحدة." } },
        { text: { en: "A full, accurate summary of the call in well-written paragraphs, so everyone shares the same context.", ar: "ملخص كامل ودقيق للمكالمة في فقرات محكمة الصياغة، ليكون لدى الجميع السياق نفسه." }, correct: false, why: { en: "It's accurate, but each person has to dig through it to find what's theirs.", ar: "الملخص دقيق، لكن على كل شخص أن ينقّب فيه ليجد ما يخصه." } },
        { text: { en: "\"Great call, thanks all! Let's get the client what they need by month-end.\"", ar: "«مكالمة رائعة، شكرًا للجميع! لنوفر للعميل ما يحتاج إليه قبل نهاية الشهر»." }, correct: false, why: { en: "It's friendly, but nobody knows who owns which task.", ar: "الرسالة ودودة، لكن لا أحد يعرف من المسؤول عن أي مهمة." } },
      ],
    },
    advanced: {
      situation: { en: "Hamad must tell the whole department that a system migration slips by two weeks. His director wants it to sound positive, three teams need to know exactly what changes for them, and one of those teams caused the slip.", ar: "على حمد أن يراسل القسم كله بأن نقل النظام سيتأخر أسبوعين. يريد مديره أن تبدو الرسالة إيجابية، وتحتاج ثلاثة فرق إلى معرفة ما سيتغير في عملها بالضبط، وأحد هذه الفرق هو سبب التأخير." },
      question: { en: "How should he write it?", ar: "كيف يكتبها؟" },
      options: [
        { text: { en: "Open with the progress made so far, and give the new date in the third paragraph.", ar: "يبدأ بما أُنجز حتى الآن، ويذكر الموعد الجديد في الفقرة الثالثة." }, correct: false, why: { en: "It pleases the director, but most readers will miss the new date.", ar: "ترضي الرسالة المدير، لكن معظم القرّاء لن ينتبهوا إلى الموعد الجديد." } },
        { text: { en: "State the delay plainly, explain which team's work caused it so nobody else is blamed, then list the new dates.", ar: "يذكر التأخير صراحة، ويوضح عمل أي فريق تسبّب فيه كي لا يُلام غيره، ثم يسرد المواعيد الجديدة." }, correct: false, why: { en: "It's clear, but naming a team in front of the whole department invites blame and a defensive reply.", ar: "الرسالة واضحة، لكن تسمية فريق بعينه أمام القسم كله تزرع اللوم وتستدعي ردًا دفاعيًا." } },
        { text: { en: "Lead with the new date and what it means for each team, add one confident line on the next milestone, and take the cause up with that team privately.", ar: "يبدأ بالموعد الجديد وما يعنيه لكل فريق، ويضيف سطرًا واثقًا عن المرحلة التالية، ويناقش السبب مع الفريق المعني على انفراد." }, correct: true, why: { en: "Readers get the essentials up front, the tone stays constructive, and the cause is handled where it can be fixed.", ar: "يحصل القرّاء على الجوهر من البداية، وتبقى النبرة بنّاءة، ويُعالَج السبب حيث يمكن إصلاحه." } },
      ],
    },
  },
  {
    skill: "communication.persuasion",
    lesson: {
      id: "communication.persuasion",
      title: { en: "Build the case on their goals", ar: "ابنِ الحجة على أهدافهم" },
      goals: ["communicate", "influence"],
      roles: ["sales", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Persuasion", ar: "الإقناع" }, title: { en: "Your best reason is often not theirs. People move for their own goals, not yours.", ar: "أقوى أسبابك ليست بالضرورة أقواها عندهم، فالناس يتحركون من أجل أهدافهم لا أهدافك." } },
        { kind: "idea", title: { en: "Why good arguments fail", ar: "لماذا تفشل الحجج الجيدة؟" }, body: { en: "We lead with the reasons that convinced us. The other person weighs the idea against their own targets and worries, and the objection you never answer wins quietly.", ar: "نبدأ بالأسباب التي أقنعتنا نحن، أما الطرف الآخر فيزن الفكرة بأهدافه ومخاوفه، والاعتراض الذي لا تعالجه يكسب الجولة بصمت." } },
        { kind: "steps", title: { en: "Make the case in four moves", ar: "اعرض حجتك في أربع خطوات" }, steps: [
          { en: "Start from a goal they already have.", ar: "ابدأ بهدف يسعى إليه هو أصلًا." },
          { en: "Show how your proposal serves it, with one solid piece of evidence.", ar: "بيّن كيف يخدمه مقترحك، بدليل واحد متين." },
          { en: "Name the weak spot before they do, and say how you'll handle it.", ar: "اذكر نقطة الضعف قبل أن يذكرها، وقل كيف ستتعامل معها." },
          { en: "Ask for one small, specific next step.", ar: "اطلب خطوة تالية واحدة، صغيرة ومحددة." },
        ] },
        { kind: "script", title: { en: "Pitching a pilot to a cautious sales head", ar: "عرض تجربة على مدير مبيعات متحفّظ" }, lines: [
          { who: "you", text: { en: "You want shorter deal cycles this quarter. The new proposal tool took the Jeddah team's drafting from days to hours.", ar: "تريد أن تُقصّر مدة إتمام الصفقات هذا الربع، وأداة العروض الجديدة خفّضت وقت الإعداد لدى فريق جدة من أيام إلى ساعات." } },
          { who: "them", text: { en: "My team won't learn another tool mid-quarter.", ar: "فريقي لن يتعلم أداة جديدة في منتصف الربع." } },
          { who: "you", text: { en: "Fair, there's a learning cost. So let's start with two reps for a month, and I'll handle the setup.", ar: "معك حق، فللتعلّم كلفة. لذلك لنبدأ بمندوبَين لمدة شهر، وأتولى أنا الإعداد." } },
          { who: "them", text: { en: "Two reps, one month. Fine.", ar: "مندوبان لمدة شهر، لا بأس." } },
        ] },
        { kind: "contrast", title: { en: "Pressure or reasons?", ar: "الضغط أم الأسباب؟" }, avoid: { en: "Raising the same request in every meeting until they give in.", ar: "تكرار الطلب نفسه في كل اجتماع حتى يستسلموا." }, instead: { en: "Admitting the proposal's weak spot and offering a small test to settle it.", ar: "الاعتراف بنقطة ضعف المقترح، واقتراح تجربة صغيرة تحسم الأمر." } },
        { kind: "apply", title: { en: "This week", ar: "هذا الأسبوع" }, body: { en: "Pick something you want approved. Write down the decision-maker's top goal, the objection they'll raise, and the smallest yes you could ask for.", ar: "اختر أمرًا تريد اعتماده، واكتب أهم هدف لدى صاحب القرار، والاعتراض الذي سيطرحه، وأصغر موافقة يمكنك طلبها." } },
      ],
      takeaway: { en: "Anchor the case in their goals, admit the weak spot honestly, and ask for one specific next step.", ar: "اربط حجتك بأهدافهم، واعترف بنقطة الضعف بأمانة، واطلب خطوة تالية محددة." },
      practice: {
        situation: { en: "Mona wants her team to move to a shared task board. What worries her manager most is missed deadlines.", ar: "تريد منى أن ينتقل فريقها إلى لوحة مهام مشتركة، وأكثر ما يقلق مديرها هو المواعيد الفائتة." },
        question: { en: "Which argument is most likely to persuade him?", ar: "أي حجة يُرجَّح أن تقنعه؟" },
        options: [
          { text: { en: "\"With one board, we'll see which tasks are slipping days before they're due.\"", ar: "«بلوحة واحدة سنرى المهام المتأخرة قبل موعدها بأيام»." }, correct: true, why: { en: "It ties the change to the goal he cares about most.", ar: "تربط الحجة التغيير بأكثر ما يهمّه." } },
          { text: { en: "\"The board looks great, it's really easy to use, and it works on our phones too.\"", ar: "«شكل اللوحة جميل، واستخدامها سهل جدًا، وتعمل على هواتفنا أيضًا»." }, correct: false, why: { en: "These are reasons, but none of them touches his worry.", ar: "هذه أسباب، لكن أيًّا منها لا يمسّ ما يقلقه." } },
          { text: { en: "\"I've asked three times now. Can we just try it?\"", ar: "«طلبت ذلك ثلاث مرات، ألا يمكننا أن نجربها فحسب؟»" }, correct: false, why: { en: "Repetition is pressure, not a reason.", ar: "التكرار ضغط وليس سببًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Ziad wants to replace the team's manual weekly spreadsheet with an automated dashboard. His director likes the idea but says: \"The last automation broke, and we lost a week fixing it.\"", ar: "يريد زياد أن يُحلّ لوحة مؤشرات آلية محلّ الجدول الأسبوعي اليدوي لفريقه. تعجب الفكرة مديره، لكنه يقول: «آخر أتمتة تعطلت، وخسرنا أسبوعًا في إصلاحها»." },
      question: { en: "What's Ziad's best reply?", ar: "ما أفضل رد لزياد؟" },
      options: [
        { text: { en: "\"This tool is far more advanced than the one that broke, and the vendor guarantees it. It won't happen again.\"", ar: "«هذه الأداة أكثر تطورًا بكثير من التي تعطلت، والمورّد يضمنها، ولن يتكرر ذلك»." }, correct: false, why: { en: "A confident promise doesn't answer the risk he raised; it just asks him to trust you.", ar: "الوعد الواثق لا يعالج الخطر الذي أثاره، بل يطلب منه أن يثق بك فحسب." } },
        { text: { en: "\"Fair worry. Let's run both for a month, and keep the spreadsheet until the dashboard matches it.\"", ar: "«قلقك في محله. لنشغّل الطريقتين معًا شهرًا، ونُبقِ على الجدول حتى تطابق اللوحة نتائجه»." }, correct: true, why: { en: "It takes the objection seriously and answers it with a safe, specific step.", ar: "يأخذ الرد الاعتراض بجدية، ويعالجه بخطوة آمنة ومحددة." } },
        { text: { en: "\"Even so, the manual report eats hours of the team's time every week. We really can't keep doing this.\"", ar: "«ومع ذلك، يستهلك التقرير اليدوي ساعات من وقت الفريق كل أسبوع، ولا يمكننا الاستمرار هكذا حقًا»." }, correct: false, why: { en: "It's a real reason, but it skips past the objection he just raised.", ar: "سبب حقيقي، لكنه يتجاوز الاعتراض الذي طرحه للتو." } },
      ],
    },
    advanced: {
      situation: { en: "Rania wants to hire a contractor to clear a backlog. Her director's goal this year is to cut costs, the contractor is expensive, and Rania isn't sure the backlog won't build up again.", ar: "تريد رانيا الاستعانة بمتعاقد لإنهاء الأعمال المتراكمة. هدف مديرتها هذا العام خفض التكاليف، والمتعاقد مكلف، ورانيا غير متأكدة من أن التراكم لن يعود." },
      question: { en: "How should she make the case?", ar: "كيف تعرض حجتها؟" },
      options: [
        { text: { en: "Show what the backlog costs in delayed revenue, admit it may come back, and propose three months with a review at the end.", ar: "تبيّن كلفة التراكم في الإيرادات المتأخرة، وتعترف باحتمال عودته، وتقترح ثلاثة أشهر تعقبها مراجعة." }, correct: true, why: { en: "It speaks to the cost goal, is honest about the weak spot, and asks for a contained, specific step.", ar: "تخاطب الحجة هدف خفض التكاليف، وتصارح بنقطة الضعف، وتطلب خطوة محددة ومحدودة." } },
        { text: { en: "Stress how overloaded the team is and how morale is slipping.", ar: "تركّز على ضغط العمل على الفريق وتراجع معنوياته." }, correct: false, why: { en: "True and important, but it isn't the director's goal this year, so it won't carry the decision.", ar: "صحيح ومهم، لكنه ليس هدف المديرة هذا العام، فلن يحسم القرار." } },
        { text: { en: "Present the contractor as a sure fix and leave out the risk of the backlog returning.", ar: "تقدّم المتعاقد حلًّا مضمونًا، وتُغفل احتمال عودة التراكم." }, correct: false, why: { en: "It may win a yes today, but if the backlog returns, her next proposal will be met with doubt.", ar: "قد تنال الموافقة اليوم، لكن إن عاد التراكم فستُقابَل مقترحاتها القادمة بالشك." } },
      ],
    },
  },
  {
    skill: "communication.listening",
    lesson: {
      id: "communication.listening",
      title: { en: "Hear what isn't said", ar: "اسمع ما لم يُقَل" },
      goals: ["communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Listening", ar: "الإصغاء" }, title: { en: "Most people answer the words. Good listeners answer the worry behind them.", ar: "معظم الناس يردّون على الكلمات، أما المصغي الجيد فيردّ على القلق الكامن وراءها." } },
        { kind: "idea", title: { en: "Two layers in every message", ar: "في كل رسالة طبقتان" }, body: { en: "There's what someone says, and what they need. \"Is the report ready?\" can mean \"My boss is asking and I'm exposed.\" Answer only the first layer and they'll ask again.", ar: "هناك ما يقوله المرء، وهناك ما يحتاج إليه. فسؤال «هل التقرير جاهز؟» قد يعني «مديري يسألني وأنا في موقف حرج». إن رددت على الطبقة الأولى وحدها فسيعود إلى السؤال." } },
        { kind: "steps", title: { en: "Listen in three moves", ar: "أصغِ في ثلاث خطوات" }, steps: [
          { en: "Play back their key point in your own words.", ar: "أعد صياغة فكرته الأساسية بكلماتك." },
          { en: "Ask one question about what matters most to them.", ar: "اسأل سؤالًا واحدًا عن أهم ما يعنيه." },
          { en: "Check the concern you think sits underneath.", ar: "تحقّق من القلق الذي تظنه كامنًا وراء كلامه." },
        ] },
        { kind: "script", title: { en: "Answering the real question", ar: "الرد على السؤال الحقيقي" }, lines: [
          { who: "them", text: { en: "Is the dashboard still on for tomorrow?", ar: "هل ما زال موعد لوحة المؤشرات غدًا قائمًا؟" } },
          { who: "you", text: { en: "Yes. It sounds like tomorrow matters for something on your side?", ar: "نعم. يبدو أن الغد مهم لأمر ما لديك؟" } },
          { who: "them", text: { en: "I'm presenting it to the regional director. I can't show broken numbers.", ar: "سأعرضها على المدير الإقليمي، ولا يمكنني أن أعرض أرقامًا غير سليمة." } },
          { who: "you", text: { en: "Then I'll send it this afternoon so you can check the numbers first.", ar: "إذن سأرسلها بعد الظهر لتراجع الأرقام أولًا." } },
        ] },
        { kind: "rule", text: { en: "Before you answer, ask yourself: what are they worried about?", ar: "قبل أن تجيب، اسأل نفسك: ما الذي يقلقه؟" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next request from a colleague, restate it and ask one question before you reply. Note what you learn that the request didn't say.", ar: "في الطلب القادم من زميل، أعد صياغته واطرح سؤالًا واحدًا قبل أن ترد، ودوّن ما عرفته مما لم يقله الطلب." } },
      ],
      takeaway: { en: "Restate, ask, then check the concern underneath. Answer the need, not just the words.", ar: "أعد الصياغة، واسأل، ثم تحقّق من القلق الكامن. أجب عن الحاجة لا عن الكلمات وحدها." },
      practice: {
        situation: { en: "A teammate says: \"The client keeps changing the brief.\"", ar: "يقول زميل في الفريق: «العميل لا يتوقف عن تغيير المطلوب»." },
        question: { en: "Which reply shows you heard them?", ar: "أي رد يُظهر أنك سمعته؟" },
        options: [
          { text: { en: "\"Clients are like that. Just go with it.\"", ar: "«العملاء هكذا دائمًا، جارِهم فحسب»." }, correct: false, why: { en: "It brushes off the point instead of showing you understood it.", ar: "الرد يتجاهل الفكرة بدل أن يُظهر أنك فهمتها." } },
          { text: { en: "\"So the target keeps moving. What's that doing to your week?\"", ar: "«إذن الهدف يتحرك باستمرار. كيف يؤثر ذلك في أسبوعك؟»" }, correct: true, why: { en: "It plays back the point and asks about the impact on them.", ar: "الرد يعيد صياغة الفكرة ويسأل عن أثرها عليه." } },
          { text: { en: "\"I'll email the client and tell them to stop.\"", ar: "«سأراسل العميل وأطلب منه التوقف»." }, correct: false, why: { en: "It jumps to a fix before you know what they actually need.", ar: "الرد يقفز إلى حل قبل أن تعرف ما يحتاج إليه فعلًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your manager, Huda, asks: \"Can you give me the hiring numbers by end of day?\" She sounds tense and mentions the CEO twice.", ar: "تسألك مديرتك هدى: «هل يمكنك أن ترسل لي أرقام التوظيف قبل نهاية اليوم؟» وتبدو متوترة وتذكر الرئيس التنفيذي مرتين." },
      question: { en: "What's the best response?", ar: "ما أفضل رد؟" },
      options: [
        { text: { en: "\"Sure, I'll send the spreadsheet by five.\"", ar: "«بالتأكيد، سأرسل الجدول قبل الخامسة»." }, correct: false, why: { en: "It answers the literal request but misses why she's tense, so the numbers may not help her.", ar: "الرد يلبّي الطلب حرفيًا لكنه يتجاهل سبب توترها، فقد لا تفيدها الأرقام." } },
        { text: { en: "\"Yes. Is this for the CEO? If so, what does he want to know, so I can shape it?\"", ar: "«نعم. هل هي للرئيس التنفيذي؟ إن كانت كذلك فما الذي يريد معرفته لأرتّبها على هذا الأساس؟»" }, correct: true, why: { en: "It checks the concern behind the request and tailors the answer to the real need.", ar: "الرد يتحقّق من القلق وراء الطلب ويفصّل الإجابة على الحاجة الحقيقية." } },
        { text: { en: "\"You seem stressed. Do you want to talk about it?\"", ar: "«تبدين متوترة، هل تريدين أن نتحدث؟»" }, correct: false, why: { en: "It notices the feeling but leaves the work question unanswered.", ar: "الرد يلاحظ الشعور لكنه يترك سؤال العمل بلا جواب." } },
      ],
    },
    advanced: {
      situation: { en: "In a project review, Tariq says the plan is \"fine\" three times, but he doesn't mention his team's part, which is the riskiest piece.", ar: "في مراجعة مشروع يقول طارق إن الخطة «جيدة» ثلاث مرات، لكنه لا يذكر الجزء الخاص بفريقه، وهو أكثر الأجزاء خطورة." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Take \"fine\" at face value and move to the next item.", ar: "تأخذ كلمة «جيدة» على ظاهرها وتنتقل إلى البند التالي." }, correct: false, why: { en: "The gap between his words and what he avoids is the signal you'd miss.", ar: "الفجوة بين كلامه وما يتجنبه هي الإشارة التي ستفوتك." } },
        { text: { en: "Ask in front of everyone why he's avoiding his team's part.", ar: "تسأله أمام الجميع لماذا يتجنب الحديث عن جزء فريقه." }, correct: false, why: { en: "Putting him on the spot makes him defend himself rather than open up.", ar: "إحراجه أمام الآخرين يدفعه إلى الدفاع بدل الانفتاح." } },
        { text: { en: "After the meeting, ask him privately how his team's piece is really going, and what would help.", ar: "بعد الاجتماع تسأله على انفراد كيف يسير جزء فريقه فعلًا، وما الذي قد يساعد." }, correct: true, why: { en: "You noticed what was missing and explored it tactfully, where he can be honest.", ar: "لاحظت ما غاب عن كلامه واستكشفته بلباقة، حيث يستطيع أن يكون صريحًا." } },
      ],
    },
  },
  {
    skill: "communication.difficult-conversations",
    lesson: {
      id: "communication.difficult-conversations",
      title: { en: "Keep the message, lower the heat", ar: "خفّف التوتر وحافظ على الرسالة" },
      goals: ["communicate", "lead"],
      roles: ["manager", "hr"],
      minutes: 3,
      slides: [
        { kind: "cover", kicker: { en: "Difficult conversations", ar: "المحادثات الصعبة" }, title: { en: "Soften a hard message until it can't hurt, and it usually can't help either.", ar: "إن لطّفت الرسالة الصعبة حتى لا تؤلم، فلن تنفع غالبًا أيضًا." } },
        { kind: "idea", title: { en: "Two ways it goes wrong", ar: "طريقان إلى الفشل" }, body: { en: "Some people say it so bluntly that the other person hears only an attack. Others wrap it in so much praise that the person leaves thinking all is well. Both skip the hard part.", ar: "بعضهم يقولها بجفاء فلا يسمع الطرف الآخر إلا الهجوم، وبعضهم يغلّفها بالثناء حتى يخرج الطرف الآخر ظانًّا أن كل شيء على ما يرام. وكلاهما يتهرّب من الجزء الصعب." } },
        { kind: "contrast", title: { en: "A message lost in padding", ar: "رسالة ضاعت في الحشو" }, avoid: { en: "\"Overall it's going well, lots of positives… maybe just keep a bit more of an eye on deadlines?\"", ar: "«الأمور جيدة عمومًا، وهناك إيجابيات كثيرة… ربما تنتبه إلى المواعيد قليلًا فحسب؟»" }, instead: { en: "\"Three deliveries this month were late, and the client noticed. I want to fix that with you.\"", ar: "«تأخر التسليم ثلاث مرات هذا الشهر، ولاحظ العميل ذلك. أريد أن نعالج هذا معًا»." } },
        { kind: "steps", title: { en: "Hold the message, respect the person", ar: "تمسّك بالرسالة وراعِ الشخص" }, steps: [
          { en: "Say the core message in your first two sentences.", ar: "قل جوهر الرسالة في أول جملتين." },
          { en: "Acknowledge the reaction you see, without taking the message back.", ar: "اعترف بردّ الفعل الذي تراه، دون أن تتراجع عن الرسالة." },
          { en: "If voices rise, say so calmly and return to the goal you share.", ar: "إن علت الأصوات فقل ذلك بهدوء، وعُد إلى الهدف المشترك بينكما." },
          { en: "Close on a concrete next step you both agree on.", ar: "اختم بخطوة تالية محددة تتفقان عليها." },
        ] },
        { kind: "script", title: { en: "When it heats up", ar: "حين يحتدم النقاش" }, lines: [
          { who: "them", text: { en: "So I'm the problem? I've been carrying this project alone!", ar: "تقصد أنني أنا المشكلة؟ أنا أحمل هذا المشروع وحدي!" } },
          { who: "you", text: { en: "This is getting heated, and I don't want that. We both want this client to renew.", ar: "النقاش بدأ يحتدّ، ولا أريد ذلك. كلانا يريد أن يجدد هذا العميل عقده." } },
          { who: "them", text: { en: "Of course I do.", ar: "طبعًا أريد ذلك." } },
          { who: "you", text: { en: "Then the late deliveries are what we need to solve, and I'll look at your workload with you.", ar: "إذن فالتأخير في التسليم هو ما علينا حله، وسأراجع حجم عملك معك." } },
        ] },
        { kind: "rule", text: { en: "Be kind in how you say it, and clear in what you say.", ar: "كن لطيفًا في أسلوبك، وواضحًا في مضمونك." } },
        { kind: "apply", title: { en: "Before your next hard talk", ar: "قبل حديثك الصعب القادم" }, body: { en: "Write the one sentence the other person must leave with. Say it early, and if the talk drifts, steer back to it.", ar: "اكتب الجملة الواحدة التي يجب أن يخرج بها الطرف الآخر. قلها مبكرًا، وإن انحرف الحديث فأعده إليها." } },
      ],
      takeaway: { en: "Say the hard part early and plainly, acknowledge how it lands, and calm tension by returning to the goal you share.", ar: "قل الجزء الصعب مبكرًا وبوضوح، واعترف بوقعه على الآخر، وخفّف التوتر بالعودة إلى الهدف المشترك." },
      practice: {
        situation: { en: "Adel has to tell Sara that her proposal won't go ahead this year. She has worked on it for weeks.", ar: "على عادل أن يبلغ سارة بأن مقترحها لن يُنفَّذ هذا العام، وقد عملت عليه أسابيع." },
        question: { en: "Which opening is best?", ar: "أي بداية أفضل؟" },
        options: [
          { text: { en: "\"Your proposal has some really interesting ideas, and there's a lot in it I like, especially the pricing section…\"", ar: "«في مقترحك أفكار مثيرة للاهتمام حقًا، وفيه الكثير مما يعجبني، ولا سيما قسم التسعير…»" }, correct: false, why: { en: "Starting with praise delays the news, and she may think it's been approved.", ar: "البدء بالثناء يؤخر الخبر، وقد تظن أن المقترح قُبل." } },
          { text: { en: "\"It's not happening this year. The budget's gone.\"", ar: "«لن يُنفَّذ هذا العام، فالميزانية نفدت»." }, correct: false, why: { en: "It's clear, but abrupt, and it ignores the effort she put in.", ar: "الرد واضح لكنه جاف، ويتجاهل الجهد الذي بذلته." } },
          { text: { en: "\"I have disappointing news: the proposal won't go ahead this year. I know how hard you worked on it.\"", ar: "«لدي خبر مخيّب: المقترح لن يُنفَّذ هذا العام، وأعرف كم تعبتِ فيه»." }, correct: true, why: { en: "The message is clear and respectful, and it acknowledges her effort.", ar: "الرسالة واضحة ومحترمة، وتعترف بجهدها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Bassel tells a long-standing supplier that their contract won't be renewed. The supplier's manager is upset: \"After eight years, this is how you treat us?\"", ar: "يبلغ باسل مورّدًا قديمًا بأن عقده لن يُجدَّد، فينفعل مدير المورّد: «بعد ثماني سنوات، هكذا تعاملوننا؟»" },
      question: { en: "What's Bassel's best response?", ar: "ما أفضل رد من باسل؟" },
      options: [
        { text: { en: "\"You're right, eight years should count for something. Let me see if we can keep part of the contract going.\"", ar: "«معك حق، فثماني سنوات لها قيمتها. دعني أرى إن كان بإمكاننا الإبقاء على جزء من العقد»." }, correct: false, why: { en: "It calms the moment by giving way on the decision, a promise he can't keep.", ar: "يهدّئ اللحظة بالتراجع عن القرار، وهو وعد لا يملك الوفاء به." } },
        { text: { en: "\"Eight years is a long partnership, and I understand this hurts. The decision stands, and I'd like to plan a smooth handover with you.\"", ar: "«ثماني سنوات شراكة طويلة، وأتفهّم أن الأمر مؤلم. القرار نهائي، وأودّ أن نخطط معًا لتسليم سلس»." }, correct: true, why: { en: "It acknowledges the feeling, keeps the message intact and moves to next steps.", ar: "يعترف الرد بالشعور، ويحافظ على الرسالة، وينتقل إلى الخطوات التالية." } },
        { text: { en: "\"It's a business decision. Please don't take it personally.\"", ar: "«إنه قرار تجاري، فلا تأخذه على محمل شخصي من فضلك»." }, correct: false, why: { en: "True, but it brushes off his reaction and is likely to raise the tension.", ar: "صحيح، لكنه يتجاهل ردّ فعله، ويُرجَّح أن يرفع التوتر." } },
      ],
    },
    advanced: {
      situation: { en: "In a three-way meeting, Maha tells Hesham his team must hand a project to another team. Hesham's voice rises, the other team lead looks away, and the project director is watching how Maha handles it.", ar: "في اجتماع ثلاثي، تبلغ مها هشامًا بأن على فريقه تسليم مشروع إلى فريق آخر. يعلو صوت هشام، ويشيح قائد الفريق الآخر بنظره، ومدير المشاريع يراقب كيف تتصرف مها." },
      question: { en: "What should Maha do?", ar: "ماذا تفعل مها؟" },
      options: [
        { text: { en: "Say calmly that it's getting tense, remind everyone the goal is delivering for the client, and restate the decision with an offer to plan the handover together.", ar: "تقول بهدوء إن الحديث بدأ يتوتر، وتذكّر الجميع بأن الهدف خدمة العميل، ثم تؤكد القرار وتعرض التخطيط للتسليم معًا." }, correct: true, why: { en: "She lowers the heat by naming it and pointing to the shared goal, without bending the decision.", ar: "تخفّف التوتر بتسميته والإشارة إلى الهدف المشترك، دون أن تتنازل عن القرار." } },
        { text: { en: "Pause the meeting and promise to revisit the decision once things have cooled down.", ar: "توقف الاجتماع، وتعد بمراجعة القرار حين تهدأ الأمور." }, correct: false, why: { en: "It ends the tension but reopens a settled decision and leaves the other team in limbo.", ar: "تنهي التوتر، لكنها تعيد فتح قرار محسوم وتترك الفريق الآخر معلّقًا." } },
        { text: { en: "Tell Hesham firmly, in front of everyone, that raising his voice is unprofessional and the decision is final.", ar: "تقول لهشام بحزم وأمام الجميع إن رفع الصوت سلوك غير مهني وإن القرار نهائي." }, correct: false, why: { en: "The message holds, but calling him out in front of others escalates the conflict and hurts the relationship.", ar: "تحافظ على الرسالة، لكن توبيخه أمام الآخرين يصعّد الخلاف ويضرّ العلاقة." } },
      ],
    },
  },
];
