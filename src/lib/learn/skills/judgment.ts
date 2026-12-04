import type { SkillTrack } from "./types";

/**
 * Decision-making and judgment. Tracks are written against the framework's
 * behavioural anchors for each sub-skill (src/lib/framework/data.ts): the
 * lesson teaches the move from one level to the next, and the three practice
 * questions are pitched at Developing, Proficient and Advanced.
 */
export const judgment: SkillTrack[] = [
  {
    skill: "judgment.trade-off-reasoning",
    lesson: {
      id: "judgment.trade-off-reasoning",
      title: { en: "Every option has a price", ar: "لكل خيار ثمن" },
      goals: ["decide"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Trade-off reasoning", ar: "الموازنة بين البدائل" }, title: { en: "There's rarely a free option. Good decisions name the cost and choose it on purpose.", ar: "نادرًا ما يوجد خيار بلا ثمن، والقرار الجيد يسمّي الثمن ويختاره عن قصد." } },
        { kind: "idea", title: { en: "A pros-and-cons list isn't a decision", ar: "قائمة المزايا والعيوب ليست قرارًا" }, body: { en: "Ten pros can lose to one con if that con hits what matters most. Start with the goal, pick the two or three factors that serve it, and weigh the options on those.", ar: "قد تخسر عشر مزايا أمام عيب واحد إذا أصاب ذلك العيب أهم ما تسعى إليه. ابدأ بالهدف، واختر عاملين أو ثلاثة تخدمه، ثم وازن بين الخيارات على أساسها." } },
        { kind: "steps", title: { en: "Make the trade-off visible", ar: "اجعل المفاضلة واضحة" }, steps: [
          { en: "Name what matters most here, in order.", ar: "سمِّ أهم ما يعنيك في هذا القرار، مرتّبًا بحسب الأولوية." },
          { en: "Compare the options on those factors, not on everything.", ar: "قارن بين الخيارات على أساس هذه العوامل وحدها، لا على كل شيء." },
          { en: "Say what you're giving up, and why that's acceptable.", ar: "قل ما الذي تتخلى عنه، ولماذا تقبل بذلك." },
          { en: "Note what would make you choose differently.", ar: "دوّن ما قد يدفعك إلى اختيار مختلف." },
        ] },
        { kind: "script", title: { en: "Explaining a choice", ar: "شرح الاختيار" }, lines: [
          { who: "them", text: { en: "Why the cheaper agency? The other one is better.", ar: "لماذا اخترت الوكالة الأرخص؟ الأخرى أفضل." } },
          { who: "you", text: { en: "It is better. But our goal this quarter is launching fast, and this one can start next week.", ar: "صحيح أنها أفضل، لكن هدفنا هذا الربع هو الإطلاق السريع، وهذه الوكالة تستطيع البدء الأسبوع القادم." } },
          { who: "them", text: { en: "And the quality gap?", ar: "وماذا عن فارق الجودة؟" } },
          { who: "you", text: { en: "We'll review their first designs ourselves. If quality slips, we switch next quarter.", ar: "سنراجع تصاميمهم الأولى بأنفسنا، وإن تراجعت الجودة انتقلنا إلى الأخرى في الربع القادم." } },
        ] },
        { kind: "apply", title: { en: "Use it on your next choice", ar: "طبّقه على قرارك القادم" }, body: { en: "Before your next decision, write one line: \"I'm choosing X to reach Y, accepting Z, and I'd switch if W.\" Share it with whoever the decision affects.", ar: "قبل قرارك القادم، اكتب سطرًا واحدًا: «أختار كذا لأحقق كذا، وأقبل بكذا ثمنًا، وسأغيّر رأيي إن حدث كذا». ثم شاركه مع من يتأثرون بالقرار." } },
      ],
      takeaway: { en: "Weigh options against the goal, say what you're giving up and why it's acceptable, and name what would change your choice.", ar: "وازن بين الخيارات في ضوء الهدف، وقل ما تتخلى عنه ولماذا تقبل به، وسمِّ ما قد يغيّر اختيارك." },
      practice: {
        situation: { en: "Karim has two job offers. He lists five pros for each, then says: \"They're equal, so I'll take whichever calls back first.\"", ar: "تلقّى كريم عرضَي عمل، فعدّد خمس مزايا لكل منهما، ثم قال: «إنهما متساويان، لذا سأقبل عرض من يتصل بي أولًا»." },
        question: { en: "What is Karim missing?", ar: "ما الذي يغفل عنه كريم؟" },
        options: [
          { text: { en: "A longer list of pros for each offer, so one of them finally pulls ahead.", ar: "قائمة أطول من المزايا لكل عرض، حتى يتفوّق أحدهما على الآخر في النهاية." }, correct: false, why: { en: "More items don't help if he never weighs them.", ar: "كثرة البنود لا تفيد إن لم يوازن بينها." } },
          { text: { en: "Deciding what matters most to him, and weighing the offers on that.", ar: "أن يحدّد ما يهمه أكثر، ويوازن بين العرضين على أساسه." }, correct: true, why: { en: "Listing isn't weighing: equal counts can hide very different value.", ar: "التعداد ليس موازنة، فتساوي عدد المزايا قد يخفي تفاوتًا كبيرًا في قيمتها." } },
          { text: { en: "Asking both companies for a higher salary, so money can break the tie.", ar: "أن يطلب من الشركتين راتبًا أعلى، فيكون المال هو الفيصل بينهما." }, correct: false, why: { en: "That might help, but it skips the actual choice.", ar: "قد يفيد ذلك، لكنه يتجاوز الاختيار نفسه." } },
        ],
      },
    },
    proficient: {
      situation: { en: "This month your team only has time to fix a set of small bugs customers complain about, or to build the reporting feature a big prospect asked for. Keeping customers is this year's top goal.", ar: "لا يتسع وقت فريقك هذا الشهر إلا لأحد أمرين: معالجة أخطاء صغيرة يشتكي منها العملاء، أو بناء ميزة التقارير التي طلبها عميل محتمل كبير. والاحتفاظ بالعملاء هو الهدف الأول هذا العام." },
      question: { en: "What's the best call?", ar: "ما القرار الأفضل؟" },
      options: [
        { text: { en: "Fix the bugs, since retention is the goal, and give the prospect a date for the feature.", ar: "تعالج الأخطاء، فالهدف الاحتفاظ بالعملاء، وتُبلغ العميل المحتمل بموعد الميزة." }, correct: true, why: { en: "It weighs the options against the main goal and manages the cost it accepts.", ar: "توازن بين الخيارين في ضوء الهدف الأهم، وتتعامل مع الثمن الذي قبلته." } },
        { text: { en: "Build the feature: landing a big new client is worth far more than a handful of small bug fixes.", ar: "تبني الميزة، فكسب عميل جديد كبير أثمن بكثير من حفنة إصلاحات صغيرة لأخطاء متفرقة." }, correct: false, why: { en: "It sounds bigger, but it trades this year's main goal for a deal that isn't signed.", ar: "يبدو الخيار أكبر، لكنه يضحّي بالهدف الأهم هذا العام من أجل صفقة لم تُوقَّع بعد." } },
        { text: { en: "Split the team and do half of each.", ar: "تقسم الفريق وتنجز نصف كل منهما." }, correct: false, why: { en: "Half a fix and half a feature may leave neither done, and dodges the choice.", ar: "نصف إصلاح ونصف ميزة قد لا يكتمل معهما شيء، وهذا تهرّب من الاختيار." } },
      ],
    },
    advanced: {
      situation: { en: "Your biggest client wants a custom version in six weeks. Saying yes delays an update promised to your other 200 clients for next month. Sales wants the big client happy; product wants the promise kept.", ar: "يطلب أكبر عملائكم نسخة مخصصة خلال ستة أسابيع، والموافقة تعني تأجيل تحديث وعدتم بقية العملاء، وعددهم 200، بإطلاقه في الشهر القادم. فريق المبيعات يريد إرضاء العميل الكبير، وفريق المنتج يريد الوفاء بالوعد." },
      question: { en: "What's the strongest way forward?", ar: "ما أفضل طريق للمضي قدمًا؟" },
      options: [
        { text: { en: "Say yes: the biggest client brings the most revenue, and the update can slip a month.", ar: "توافق، فأكبر العملاء يحقق أكبر الإيرادات، ويمكن تأجيل التحديث شهرًا." }, correct: false, why: { en: "Revenue matters, but this ignores the cost in trust with 200 clients.", ar: "الإيرادات مهمة، لكنك بذلك تتجاهل ما ستخسره من ثقة 200 عميل." } },
        { text: { en: "Say no: you promised 200 clients the update, and a promise is a promise.", ar: "ترفض، فقد وعدتم 200 عميل بالتحديث، والوعد وعد." }, correct: false, why: { en: "It protects one goal by ignoring the other, and the real risk of losing the client.", ar: "تحمي هدفًا واحدًا وتتجاهل الآخر، وتغفل خطرًا حقيقيًا بخسارة العميل." } },
        { text: { en: "Lay out what each choice risks in revenue and trust, then offer the client a first part in six weeks and the rest after the update.", ar: "تعرض ما قد يكلّفه كل خيار من إيرادات وثقة، ثم تقترح على العميل تسليم جزء أول خلال ستة أسابيع والباقي بعد إطلاق التحديث." }, correct: true, why: { en: "It makes the trade-off explicit, then uses sequencing to keep both the client and the promise.", ar: "تجعل المفاضلة صريحة، ثم تستعين بترتيب الخطوات للحفاظ على العميل والوعد معًا." } },
      ],
    },
  },
  {
    skill: "judgment.risk-calibration",
    lesson: {
      id: "judgment.risk-calibration",
      title: { en: "Match the caution to the risk", ar: "اجعل حذرك على قدر الخطر" },
      goals: ["decide"],
      roles: ["founder", "manager", "engineer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Risk calibration", ar: "تقدير المخاطر" }, title: { en: "Treating every risk as serious is as poor a call as ignoring them all.", ar: "أن تعدّ كل خطر جسيمًا خطأ لا يقل عن تجاهل المخاطر كلها." } },
        { kind: "contrast", title: { en: "From a list of worries to a ranking", ar: "من قائمة مخاوف إلى ترتيب واضح" }, avoid: { en: "A long list of risks, all marked \"high\", and a launch that never happens.", ar: "قائمة طويلة من المخاطر، كلها موسومة بأنها «عالية»، وإطلاق لا يحدث أبدًا." }, instead: { en: "Two risks that are likely and costly, a safeguard for each, and the rest noted and watched.", ar: "خطران مرجّحان ومكلفان، لكل منهما ضمانة، والبقية مدوّنة وتحت المتابعة." } },
        { kind: "idea", title: { en: "Can you undo it?", ar: "هل يمكن التراجع؟" }, body: { en: "A wrong price in a promotion can be fixed in an hour. A leaked customer file can't be taken back. Move fast on what you can undo, and slow down for what you can't.", ar: "السعر الخاطئ في عرض ترويجي يُصحَّح في ساعة، أما ملف العملاء المسرّب فلا سبيل إلى استرجاعه. تحرّك بسرعة فيما يمكن التراجع عنه، وتمهّل فيما لا يمكن." } },
        { kind: "steps", title: { en: "Size a risk in four questions", ar: "قدّر الخطر بأربعة أسئلة" }, steps: [
          { en: "How likely is it, honestly?", ar: "ما مدى احتماله فعلًا؟" },
          { en: "If it happens, how bad is it, and can we undo it?", ar: "إن وقع، فما حجم ضرره؟ وهل يمكن تداركه؟" },
          { en: "What early sign would tell us it's starting?", ar: "ما الإشارة المبكرة التي تنبئنا ببدايته؟" },
          { en: "And what does doing nothing risk?", ar: "وما الذي نخاطر به إن لم نفعل شيئًا؟" },
        ] },
        { kind: "apply", title: { en: "Rank your open risks", ar: "رتّب مخاطرك المفتوحة" }, body: { en: "List the risks on one project you're running. Mark each likely or unlikely, minor or severe, undoable or not. Add safeguards only to the worst, with a warning sign for each.", ar: "دوّن مخاطر مشروع تعمل عليه، وصنّف كلًّا منها: مرجّح أم مستبعد؟ بسيط أم جسيم؟ يمكن تداركه أم لا؟ ثم ضع ضمانات لأخطرها فقط، وحدّد لكل منها إشارة إنذار." } },
      ],
      takeaway: { en: "Rank risks by likelihood and impact, slow down for what can't be undone, and watch for early warning signs.", ar: "رتّب المخاطر بحسب احتمالها وأثرها، وتمهّل فيما لا يمكن تداركه، وراقب إشارات الإنذار المبكر." },
      practice: {
        situation: { en: "Before a team day out, Noura lists the risks: the heat, a late bus, weak Wi-Fi at the venue, someone forgetting a charger. She treats them all as equally serious.", ar: "قبل يوم يقضيه الفريق خارج المكتب، تعدّد نورة المخاطر: الحرّ، وتأخر الحافلة، وضعف الإنترنت في المكان، ونسيان أحدهم شاحن هاتفه. وتتعامل معها كلها على أنها بالخطورة نفسها." },
        question: { en: "What's missing from her approach?", ar: "ما الذي ينقص طريقتها؟" },
        options: [
          { text: { en: "A longer list that adds parking, food and first aid, so nothing is missed.", ar: "قائمة أطول تضيف المواقف والطعام والإسعافات الأولية، حتى لا يفوتها شيء." }, correct: false, why: { en: "More items without a ranking only adds noise.", ar: "زيادة البنود دون ترتيب لا تضيف إلا التشويش." } },
          { text: { en: "Cancelling the day until every risk on her list has been removed.", ar: "إلغاء اليوم حتى تزول كل المخاطر التي في قائمتها." }, correct: false, why: { en: "Minor risks are no reason not to act at all.", ar: "المخاطر البسيطة ليست مبررًا للامتناع عن التصرف كليًا." } },
          { text: { en: "Sorting them by how likely and how serious each one is.", ar: "ترتيبها بحسب احتمال كل منها وخطورته." }, correct: true, why: { en: "A forgotten charger and heat exhaustion don't deserve the same attention.", ar: "نسيان شاحن وإصابة أحدهم بالإجهاد الحراري لا يستحقان القدر نفسه من الاهتمام." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You're launching a new checkout page in two days. Testing found a rare bug: about one payment in a thousand shows an error message, though the charge still goes through correctly.", ar: "تستعد لإطلاق صفحة دفع جديدة بعد يومين، وقد كشف الاختبار خللًا نادرًا: نحو عملية دفع واحدة من كل ألف تُظهر رسالة خطأ، مع أن المبلغ يُخصم على نحو صحيح." },
      question: { en: "What's the proportionate move?", ar: "ما التصرف المتناسب؟" },
      options: [
        { text: { en: "Launch, add a clear message for that error, and watch payments closely the first week.", ar: "تُطلق الصفحة مع رسالة واضحة لذلك الخطأ، وتراقب المدفوعات عن كثب في الأسبوع الأول." }, correct: true, why: { en: "The risk is rare and the money is safe, so a light safeguard and close monitoring fit it.", ar: "الخطر نادر والأموال سليمة، فتكفي ضمانة خفيفة ومراقبة دقيقة." } },
        { text: { en: "Delay the launch until the bug is fixed: an error on a payment page scares customers off.", ar: "تؤجّل الإطلاق حتى يُصلَح الخلل تمامًا، فظهور رسالة خطأ في صفحة الدفع يُنفّر العملاء." }, correct: false, why: { en: "It sounds careful, but it treats a rare, low-harm glitch as a reason to stop.", ar: "يبدو ذلك حذرًا، لكنه يجعل خللًا نادرًا قليل الضرر سببًا للتوقف." } },
        { text: { en: "Launch and ignore it: one payment in a thousand is nothing, and the money still goes through.", ar: "تُطلق الصفحة وتتجاهل الخلل، فعملية من كل ألف لا تُذكر، والمبلغ يُخصم صحيحًا على أي حال." }, correct: false, why: { en: "Rare isn't zero: confused customers may pay twice if nothing explains the error.", ar: "النادر ليس معدومًا، فقد يدفع عملاء مرتبكون مرتين إن لم يوضّح لهم شيءٌ ما حدث." } },
      ],
    },
    advanced: {
      situation: { en: "A partner wants to connect to your system next month, opening a big market. Their security review isn't finished, and the link would let them read customer contact data. Sales says waiting means losing the deal.", ar: "يريد شريك أن يرتبط بنظامكم في الشهر القادم، وهذا يفتح لكم سوقًا كبيرة. لم تنتهِ مراجعته الأمنية بعد، والربط سيتيح له الاطلاع على بيانات التواصل مع العملاء. ويقول فريق المبيعات إن الانتظار يعني خسارة الصفقة." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Go ahead next month: a market this big is too much to lose over security paperwork.", ar: "تمضي قدمًا في الشهر القادم، فسوق بهذا الحجم أكبر من أن تخسرها بسبب إجراءات أمنية ورقية." }, correct: false, why: { en: "A data leak can't be undone; calling the review paperwork ignores that.", ar: "تسرّب البيانات لا يمكن تداركه، ووصف المراجعة بأنها إجراءات ورقية يتجاهل ذلك." } },
        { text: { en: "Connect next month without customer data, and add it once the review passes.", ar: "تبدأ الربط في الشهر القادم دون بيانات العملاء، ثم تتيحها بعد اجتياز المراجعة." }, correct: true, why: { en: "It keeps the deal moving and holds back only the part that can't be undone.", ar: "تحافظ على سير الصفقة، ولا تؤجّل إلا الجزء الذي لا يمكن التراجع عنه." } },
        { text: { en: "Refuse until the partner passes every check you can think of.", ar: "ترفض حتى يجتاز الشريك كل فحص يخطر ببالك." }, correct: false, why: { en: "It weighs only the risk of acting, not the cost of losing the market.", ar: "تزن مخاطر التصرف وحدها، وتغفل ثمن خسارة السوق." } },
      ],
    },
  },
  {
    skill: "judgment.deciding-under-ambiguity",
    lesson: {
      id: "judgment.deciding-under-ambiguity",
      title: { en: "Decide before the fog lifts", ar: "قرّر قبل أن ينقشع الضباب" },
      goals: ["decide"],
      roles: ["founder", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Deciding under ambiguity", ar: "اتخاذ القرار في ظل الغموض" }, title: { en: "You'll rarely have all the facts. The skill is deciding well with the ones you have.", ar: "نادرًا ما تملك الحقائق كلها، والمهارة أن تُحسن القرار بما لديك منها." } },
        { kind: "idea", title: { en: "Name the guess you're making", ar: "سمِّ التخمين الذي تبني عليه" }, body: { en: "Every decision with gaps fills them with assumptions. Say yours out loud: \"I'm assuming demand holds through summer.\" Then you know what to watch, and others can tell you if you're wrong.", ar: "كل قرار فيه ثغرات تسدّها الافتراضات، فصرّح بافتراضاتك: «أفترض أن الطلب سيبقى ثابتًا طوال الصيف». حينها تعرف ما تراقبه، ويستطيع غيرك أن ينبّهك إن كنت مخطئًا." } },
        { kind: "script", title: { en: "Splitting now from later", ar: "الفصل بين العاجل والمؤجَّل" }, lines: [
          { who: "them", text: { en: "We don't know yet if the client will renew. Should we hold off hiring?", ar: "لا نعرف بعد هل سيجدد العميل عقده. هل نؤجل التوظيف؟" } },
          { who: "you", text: { en: "What do we have to decide today, and what can wait?", ar: "ما الذي يجب أن نحسمه اليوم، وما الذي يحتمل الانتظار؟" } },
          { who: "them", text: { en: "Ziad's offer expires this week. The second hire can wait.", ar: "عرض زياد ينتهي هذا الأسبوع، أما الوظيفة الثانية فيمكن تأجيلها." } },
          { who: "you", text: { en: "Then we hire Ziad, since we need him either way, and decide the second role after the renewal call.", ar: "إذن نمضي في توظيف زياد، فنحن بحاجة إليه في الحالتين، ونحسم الوظيفة الثانية بعد مكالمة التجديد." } },
        ] },
        { kind: "steps", title: { en: "Four moves when facts are missing", ar: "أربع خطوات حين تغيب المعطيات" }, steps: [
          { en: "Split it: what must be decided now, and what can wait?", ar: "افصل بين ما يجب حسمه الآن وما يمكن تأجيله." },
          { en: "Decide the urgent part on what you know, and write down your assumptions.", ar: "احسم الجزء العاجل بما تعرفه، ودوّن افتراضاتك." },
          { en: "Chase only the information that would change the decision.", ar: "لا تبحث إلا عن المعلومات التي قد تغيّر القرار." },
          { en: "Set a date or a signal to revisit it.", ar: "حدّد موعدًا أو إشارة لمراجعته." },
        ] },
        { kind: "rule", text: { en: "Waiting for certainty is also a decision, and often the costliest one.", ar: "انتظار اليقين قرار هو الآخر، وكثيرًا ما يكون القرار الأعلى تكلفة." } },
        { kind: "apply", title: { en: "Unstick one decision", ar: "حرّك قرارًا متعثرًا" }, body: { en: "Pick a decision you've been delaying for more information. Write the part that must be settled now, your best assumption, and the one fact that would change your mind. Then decide that part.", ar: "اختر قرارًا تؤجّله بانتظار مزيد من المعلومات، واكتب الجزء الذي يجب حسمه الآن، وأفضل افتراض لديك، والمعلومة الوحيدة التي قد تغيّر رأيك. ثم احسم ذلك الجزء." } },
      ],
      takeaway: { en: "Decide what must be decided now on what you know, state your assumptions, and seek only the facts that would change your mind.", ar: "احسم ما يجب حسمه الآن بما تعرفه، وصرّح بافتراضاتك، ولا تبحث إلا عن المعلومات التي قد تغيّر قرارك." },
      practice: {
        situation: { en: "Hassan must book a venue for a client event before he knows the final guest count. He books the medium hall but tells no one why.", ar: "على حسن أن يحجز قاعة لفعالية أحد العملاء قبل أن يعرف العدد النهائي للضيوف، فيحجز القاعة المتوسطة دون أن يوضّح السبب لأحد." },
        question: { en: "What would make his decision stronger?", ar: "ما الذي يجعل قراره أمتن؟" },
        options: [
          { text: { en: "Saying he's assuming 80 guests, and when he'll check that against replies.", ar: "أن يصرّح بافتراضه، كأن يكون 80 ضيفًا، ويحدّد متى يقارنه بالردود." }, correct: true, why: { en: "Saying the assumption and how to check it turns a guess into a plan.", ar: "التصريح بالافتراض وطريقة التحقق منه يحوّلان التخمين إلى خطة." } },
          { text: { en: "Waiting until every guest has confirmed, so he can book the right size of hall.", ar: "أن ينتظر حتى يؤكد جميع الضيوف حضورهم، فيحجز قاعة تناسب عددهم الفعلي." }, correct: false, why: { en: "By then the suitable halls may be taken.", ar: "قد تكون القاعات المناسبة قد حُجزت حينها." } },
          { text: { en: "Booking the largest hall instead, so there's room whatever the final guest count.", ar: "أن يحجز أكبر قاعة احتياطًا، كي تتسع للضيوف مهما بلغ عددهم النهائي." }, correct: false, why: { en: "That's just another unstated guess, at a higher cost.", ar: "هذا تخمين آخر غير معلن، وتكلفته أعلى." } },
        ],
      },
    },
    proficient: {
      situation: { en: "A supplier may raise prices next quarter but won't confirm. Rasha, your manager, asks whether to sign the annual contract now at today's price or wait.", ar: "قد يرفع أحد الموردين أسعاره في الربع القادم، لكنه يرفض التأكيد. وتسألك مديرتك رشا: هل نوقّع العقد السنوي الآن بسعر اليوم أم ننتظر؟" },
      question: { en: "What's the best response?", ar: "ما أفضل رد؟" },
      options: [
        { text: { en: "\"Let's wait until the supplier confirms the new prices, so we decide with full information.\"", ar: "«لننتظر حتى يؤكد المورّد أسعاره الجديدة، فنقرّر ونحن نملك المعلومات كاملة»." }, correct: false, why: { en: "Full information may arrive after the lower price is gone.", ar: "قد تصل المعلومات الكاملة بعد أن يفوت السعر الأدنى." } },
        { text: { en: "\"Sign now. Prices always go up, so locking in today's rate is the safe bet.\"", ar: "«لنوقّع الآن، فالأسعار ترتفع دائمًا، وتثبيت سعر اليوم هو الخيار الآمن»." }, correct: false, why: { en: "It decides, but on a sweeping belief, with nothing to check or watch.", ar: "الرد يحسم الأمر، لكن بناءً على تعميم، ودون ما يُتحقق منه أو يُتابَع." } },
        { text: { en: "\"Sign now if sales confirm next year's volumes. That's the assumption to check.\"", ar: "«نوقّع الآن إن أكّدت المبيعات كميات العام القادم، وهذا ما نتحقق منه»." }, correct: true, why: { en: "It decides on what's known and names the assumption the decision rests on.", ar: "الرد يقرّر بناءً على المعلوم، ويسمّي الافتراض الذي يقوم عليه القرار." } },
      ],
    },
    advanced: {
      situation: { en: "A regulator has hinted at new data rules, with no date or detail. Your team is about to start a six-month build that stores customer data. The CTO wants to pause everything; the CEO wants to ignore the hint.", ar: "ألمحت جهة تنظيمية إلى قواعد جديدة للبيانات دون موعد أو تفاصيل، وفريقك على وشك بدء مشروع يستغرق ستة أشهر ويخزّن بيانات العملاء. المدير التقني يريد إيقاف كل شيء، والرئيس التنفيذي يريد تجاهل التلميح." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Pause the build until the rules are published, so six months of work isn't built on a guess.", ar: "توقف المشروع حتى تُنشر القواعد، كي لا تقوم ستة أشهر من العمل على تخمين." }, correct: false, why: { en: "With no date, the pause could last indefinitely while costs pile up.", ar: "في غياب موعد محدد قد يطول التوقف بلا نهاية بينما تتراكم التكاليف." } },
        { text: { en: "Start with the parts the rules won't touch, keep customer data in one easy-to-change module, and review when a draft appears.", ar: "تبدأ بالأجزاء التي لن تمسّها القواعد، وتجمع بيانات العملاء في وحدة واحدة يسهل تعديلها، وتراجع القرار حين تظهر مسودة." }, correct: true, why: { en: "It separates what must be decided now, keeps the plan sound either way and sets a point to revisit.", ar: "تفصل ما يجب حسمه الآن، وتُبقي الخطة سليمة في الحالتين، وتحدّد نقطة للمراجعة." } },
        { text: { en: "Go ahead as the CEO wants: hints aren't rules, and there's no date yet.", ar: "تمضي في المشروع كما يريد الرئيس التنفيذي، فالتلميحات ليست قواعد، ولا موعد لها بعد." }, correct: false, why: { en: "It ignores a real possibility that could force a costly rebuild.", ar: "تتجاهل احتمالًا قائمًا قد يفرض إعادة بناء مكلفة." } },
      ],
    },
  },
  {
    skill: "judgment.ethical-judgment",
    lesson: {
      id: "judgment.ethical-judgment",
      title: { en: "Hit the goal, keep the line", ar: "حقّق الهدف ولا تتجاوز الحدّ" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Ethical judgment", ar: "الحكم الأخلاقي" }, title: { en: "The ethical question rarely announces itself. It usually turns up looking like a shortcut.", ar: "نادرًا ما تعلن المسألة الأخلاقية عن نفسها، فهي تأتي غالبًا في صورة طريق مختصر." } },
        { kind: "idea", title: { en: "Look past the rule to the people", ar: "انظر إلى الناس لا إلى القاعدة وحدها" }, body: { en: "\"It's against policy\" ends the conversation but teaches nothing. Ask instead: who is affected, how, and would they call it fair if they could see what we're doing?", ar: "عبارة «هذا مخالف للسياسة» تُنهي النقاش ولا تعلّم شيئًا. اسأل بدلًا من ذلك: من يتأثر؟ وكيف؟ وهل سيراه عادلًا لو اطّلع على ما نفعله؟" } },
        { kind: "script", title: { en: "Holding the line, keeping the goal", ar: "تمسّك بالحد وحافظ على الهدف" }, lines: [
          { who: "them", text: { en: "Book the deal this quarter. They'll sign next week anyway.", ar: "سجّل الصفقة في هذا الربع، فهم سيوقّعون الأسبوع القادم على أي حال." } },
          { who: "you", text: { en: "Recording it before they sign would misstate our results. I won't do that.", ar: "تسجيلها قبل توقيعهم يُظهر نتائجنا على غير حقيقتها، ولن أفعل ذلك." } },
          { who: "them", text: { en: "Then we miss the target.", ar: "إذن لن نحقق الهدف." } },
          { who: "you", text: { en: "Not necessarily. They're keen. I'll ask them today if they can sign before the quarter closes.", ar: "ليس بالضرورة. إنهم متحمسون، وسأسألهم اليوم هل يمكنهم التوقيع قبل إغلاق الربع." } },
        ] },
        { kind: "rule", text: { en: "If you'd be uneasy explaining it to the people it affects, don't do it.", ar: "إن كنت ستتحرّج من شرحه لمن يتأثرون به، فلا تفعله." } },
        { kind: "apply", title: { en: "Before your next shortcut", ar: "قبل طريقك المختصر القادم" }, body: { en: "Next time a shortcut is on the table, name who it affects and how. If it isn't fair to them, find an honest way to reach the same goal and propose that instead.", ar: "حين يُطرح طريق مختصر في المرة القادمة، سمِّ من يتأثر به وكيف. فإن لم يكن منصفًا لهم، فابحث عن طريقة نزيهة تبلغ بها الهدف نفسه، واقترحها بديلًا." } },
      ],
      takeaway: { en: "Name who is affected and how, hold the line under pressure, and offer an honest way to reach the goal.", ar: "سمِّ من يتأثر وكيف، وتمسّك بالحد تحت الضغط، واقترح طريقًا نزيهًا لبلوغ الهدف." },
      practice: {
        situation: { en: "A candidate did poorly in her interview, but Majed, the hiring manager, knows her father and wants to move her to the final round.", ar: "كان أداء إحدى المرشحات في المقابلة ضعيفًا، لكن ماجد، مدير التوظيف، يعرف والدها ويريد أن ينقلها إلى المرحلة النهائية." },
        question: { en: "What's the ethical issue here?", ar: "ما المسألة الأخلاقية هنا؟" },
        options: [
          { text: { en: "That the interview may have been too hard to show what she can really do.", ar: "أن المقابلة ربما كانت أصعب من اللازم، فلم تُظهر قدراتها الحقيقية." }, correct: false, why: { en: "A fair question, but not the ethical one.", ar: "سؤال وجيه، لكنه ليس المسألة الأخلاقية." } },
          { text: { en: "Favouring her is unfair to the others, who were judged on merit.", ar: "تفضيلها ظلم لبقية المرشحين، فقد قُيّموا بحسب جدارتهم." }, correct: true, why: { en: "It names the issue and who it harms.", ar: "يسمّي المسألة ومن يتضرر منها." } },
          { text: { en: "Majed should have told HR he knows her family before getting involved.", ar: "كان على ماجد أن يُبلغ الموارد البشرية بمعرفته بعائلتها قبل أن يتدخل." }, correct: false, why: { en: "Disclosure is a rule worth following, but it misses the harm to the others.", ar: "الإفصاح قاعدة تستحق الالتزام، لكن هذا يغفل الضرر الواقع على الآخرين." } },
        ],
      },
    },
    proficient: {
      situation: { en: "A client asks if your product can handle ten thousand users. It has only been tested to three thousand. Adel, your sales lead, says: \"Just say yes. Engineering will figure it out.\"", ar: "يسألك عميل هل يستطيع منتجكم خدمة عشرة آلاف مستخدم، مع أنه لم يُختبر إلا على ثلاثة آلاف. ويقول عادل، مسؤول المبيعات: «قل نعم فحسب، وسيتدبّر المهندسون الأمر»." },
      question: { en: "What do you tell the client?", ar: "ماذا تقول للعميل؟" },
      options: [
        { text: { en: "\"Yes, it will cope,\" as Adel suggests: it handled three thousand in tests, so it probably can.", ar: "«نعم، سيتحمّل ذلك»، كما يقترح عادل، فقد نجح مع ثلاثة آلاف في الاختبار، والأرجح أنه يستطيع." }, correct: false, why: { en: "It may be true, but you'd be promising what you don't know, and the client carries the risk.", ar: "قد يكون ذلك صحيحًا، لكنك تَعِد بما لا تعرفه، والعميل هو من يتحمّل الخطر." } },
        { text: { en: "\"Company policy doesn't let me answer that.\"", ar: "«سياسة الشركة لا تسمح لي بالإجابة عن ذلك»." }, correct: false, why: { en: "It hides behind a rule and leaves the client without an honest answer.", ar: "تحتمي بالقاعدة، وتترك العميل دون جواب صادق." } },
        { text: { en: "\"It's proven at three thousand. We can test it at your size before you commit.\"", ar: "«أثبت المنتج كفاءته مع ثلاثة آلاف مستخدم، ويمكننا اختباره بحجمكم قبل أن تلتزموا»." }, correct: true, why: { en: "It's honest about what's known and still gives the client a path to yes.", ar: "تصدُق فيما هو معلوم، وتفتح للعميل طريقًا إلى الموافقة." } },
      ],
    },
    advanced: {
      situation: { en: "Your director wants a supplier's bid rejected for arriving an hour late, though the bidding portal was down for everyone that morning. It's the cheapest bid; he prefers a firm he's used for years.", ar: "يريد مديرك استبعاد عرض أحد الموردين لأنه وصل متأخرًا ساعة، مع أن بوابة العروض كانت معطّلة على الجميع ذلك الصباح. العرض هو الأرخص، والمدير يفضّل شركة يتعامل معها منذ سنوات." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Propose accepting every bid the outage delayed, and if reliability is his worry, score it openly in the evaluation.", ar: "تقترح قبول كل العروض التي أخّرها العطل، وإن كانت الموثوقية ما يقلقه فلتُقيَّم علنًا ضمن معايير التقييم." }, correct: true, why: { en: "It holds the line on fairness and gives his legitimate concern a proper place.", ar: "تتمسّك بالإنصاف، وتمنح قلقه المشروع مكانه الصحيح." } },
        { text: { en: "Reject the bid as asked: the deadline was public, late is late, and he's the director.", ar: "تستبعد العرض كما طُلب منك، فالموعد كان معلنًا، والتأخير تأخير، وهو المدير." }, correct: false, why: { en: "It uses a technicality to tilt the result, and sets a precedent other suppliers will notice.", ar: "تستغل ذريعة شكلية لترجيح النتيجة، وترسي سابقة سيلاحظها الموردون الآخرون." } },
        { text: { en: "Report the director to compliance straight away for trying to steer the tender.", ar: "تبلّغ إدارة الامتثال فورًا عن محاولة المدير توجيه نتيجة المناقصة." }, correct: false, why: { en: "It may come to that, but jumping there before making a fair proposal escalates before trying to fix it.", ar: "قد يصل الأمر إلى ذلك، لكن القفز إليه قبل تقديم مقترح منصف تصعيدٌ سابق لأوانه." } },
      ],
    },
  },
  {
    skill: "judgment.second-order-thinking",
    lesson: {
      id: "judgment.second-order-thinking",
      title: { en: "And then what?", ar: "ثم ماذا؟" },
      goals: ["decide", "lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Second-order thinking", ar: "التفكير في العواقب اللاحقة" }, title: { en: "Every decision has a result, then a reaction to that result. Plans usually go wrong at the second step.", ar: "لكل قرار نتيجة، ثم ردّ فعل على تلك النتيجة، وعند الخطوة الثانية تتعثر الخطط عادةً." } },
        { kind: "steps", title: { en: "Ask \"and then what?\" three times", ar: "اسأل «ثم ماذا؟» ثلاث مرات" }, steps: [
          { en: "What happens right away?", ar: "ما الذي يحدث فورًا؟" },
          { en: "How will the people affected react?", ar: "كيف سيتصرف المتأثرون بالقرار؟" },
          { en: "Where does their reaction lead in three months?", ar: "وإلى أين تقود ردود أفعالهم بعد ثلاثة أشهر؟" },
        ] },
        { kind: "idea", title: { en: "Watch what you reward", ar: "انتبه لما تكافئ عليه" }, body: { en: "Reward a support team for closing tickets fast, and tickets get closed fast, solved or not. People respond to what a decision rewards, not to what you meant it to reward.", ar: "إن كافأت فريق الدعم على سرعة إغلاق التذاكر، فستُغلق التذاكر بسرعة، حُلّت أم لم تُحَل. فالناس يستجيبون لما يكافئ عليه القرار، لا لما قصدته منه." } },
        { kind: "contrast", title: { en: "Look one step further", ar: "انظر خطوة أبعد" }, avoid: { en: "\"Free delivery will boost orders.\" Decision made.", ar: "«التوصيل المجاني سيزيد الطلبات». وانتهى الأمر." }, instead: { en: "\"It will. Then people place more small orders and delivery costs climb. Let's set a minimum.\"", ar: "«سيزيدها فعلًا، لكن العملاء سيُكثرون من الطلبات الصغيرة، فترتفع تكاليف التوصيل. لنضع حدًّا أدنى للطلب»." } },
        { kind: "apply", title: { en: "Run it on one decision", ar: "جرّبه على قرار واحد" }, body: { en: "Take a change you're about to make. Write what happens next, how two groups it affects will react, and where that leads. Adjust the decision if the third step looks bad.", ar: "خذ تغييرًا توشك على إجرائه، واكتب ما سيحدث بعده، وكيف ستتصرف فئتان متأثرتان به، وإلى أين يقود ذلك. وعدّل القرار إن بدت الخطوة الثالثة سيئة." } },
      ],
      takeaway: { en: "Look past the first result: ask how people will react, where that leads, and what your decision really rewards.", ar: "انظر إلى ما بعد النتيجة الأولى: كيف سيتصرف الناس؟ وإلى أين يقود ذلك؟ وما الذي يكافئ عليه قرارك فعلًا؟" },
      practice: {
        situation: { en: "To cut costs, Ghada's company stops paying for team lunches during crunch weeks on big projects.", ar: "لخفض التكاليف، توقفت شركة غادة عن دفع ثمن وجبات الغداء للفرق في أسابيع ضغط العمل على المشاريع الكبيرة." },
        question: { en: "Which answer looks beyond the first result?", ar: "أي إجابة تنظر إلى ما بعد النتيجة الأولى؟" },
        options: [
          { text: { en: "The company will save a noticeable amount on food in every crunch week.", ar: "ستوفّر الشركة مبلغًا ملحوظًا من نفقات الطعام في كل أسبوع من أسابيع الضغط." }, correct: false, why: { en: "That's only the immediate result.", ar: "هذه النتيجة الفورية وحدها." } },
          { text: { en: "There might be some effects on the team later on, depending on the project.", ar: "قد تظهر على الفريق بعض الآثار لاحقًا، بحسب طبيعة المشروع ومدته." }, correct: false, why: { en: "It says effects exist but not what they are.", ar: "تقرّ الإجابة بوجود آثار دون أن تحدّدها." } },
          { text: { en: "People may eat out, so crunch weeks run longer and goodwill drops.", ar: "قد يخرج الموظفون للغداء، فتطول أسابيع الضغط ويتراجع رضاهم." }, correct: true, why: { en: "It names a likely follow-on effect on time and morale.", ar: "تحدّد الإجابة أثرًا لاحقًا مرجّحًا في الوقت والروح المعنوية." } },
        ],
      },
    },
    proficient: {
      situation: { en: "To speed up approvals, you propose letting team leads approve expenses up to 5,000 dirhams without finance review. It would save finance about a day a week.", ar: "لتسريع الموافقات، تقترح أن يعتمد قادة الفرق المصروفات حتى 5000 درهم دون مراجعة المالية، وهذا يوفّر على فريق المالية نحو يوم عمل كل أسبوع." },
      question: { en: "What should you factor in before proposing it?", ar: "ما الذي ينبغي أن تأخذه في الحسبان قبل أن تقترحه؟" },
      options: [
        { text: { en: "Only the time saved: a day a week back for finance is the whole point of the change.", ar: "الوقت الموفَّر فقط، فاستعادة المالية يومًا كل أسبوع هي الغاية من التغيير كله." }, correct: false, why: { en: "The saving is real, but it ignores how behaviour shifts once the check is gone.", ar: "التوفير حقيقي، لكن هذا يتجاهل كيف يتغيّر السلوك حين تغيب الرقابة." } },
        { text: { en: "That claims may bunch up just under 5,000, so add a monthly spot check.", ar: "أن المطالبات قد تتكدّس تحت سقف 5000 مباشرة، فيلزمها تدقيق عشوائي شهري." }, correct: true, why: { en: "It anticipates how people will respond to the new limit and adjusts the plan.", ar: "تتوقّع كيف سيتعامل الناس مع السقف الجديد، وتعدّل الخطة وفقًا لذلك." } },
        { text: { en: "That finance may feel their role is shrinking.", ar: "أن فريق المالية قد يشعر بتقلّص دوره." }, correct: false, why: { en: "Worth a conversation, but it misses the bigger effect on spending.", ar: "أمر يستحق الحوار، لكنه يغفل الأثر الأكبر في الإنفاق." } },
      ],
    },
    advanced: {
      situation: { en: "Sales are behind target. Your boss proposes a bonus for every deal closed this month, at any discount. It would likely hit the number, but many of these clients usually renew next month anyway.", ar: "المبيعات متأخرة عن الهدف، ويقترح مديرك مكافأة على كل صفقة تُغلق هذا الشهر، مهما بلغ الخصم. سيحقق ذلك الرقم على الأرجح، لكن كثيرًا من هؤلاء العملاء يجددون عادةً في الشهر القادم على أي حال." },
      question: { en: "What's the best advice?", ar: "ما أفضل نصيحة؟" },
      options: [
        { text: { en: "Keep a push, but pay only on new deals within a discount cap, so clients don't learn to wait.", ar: "الإبقاء على حافز يقتصر على الصفقات الجديدة ضمن سقف للخصم، كي لا يعتاد العملاء الانتظار." }, correct: true, why: { en: "It still pushes for the number without pulling renewals forward or teaching clients to wait for discounts.", ar: "تدفع النصيحة نحو تحقيق الرقم، دون تقديم التجديدات قبل أوانها أو تعويد العملاء على انتظار الخصومات." } },
        { text: { en: "Backing the plan: hitting the target is what matters this month, and those clients renew anyway.", ar: "تأييد الخطة، فتحقيق الهدف هو الأهم هذا الشهر، وكثير من هؤلاء العملاء سيجددون في كل الأحوال." }, correct: false, why: { en: "It wins this month by borrowing from next month and cutting into margins.", ar: "تكسب هذا الشهر على حساب الشهر القادم، وتقتطع من هوامش الربح." } },
        { text: { en: "Opposing any bonus, since incentives always backfire and end up rewarding the wrong things.", ar: "رفض أي مكافأة، فالحوافز تأتي دائمًا بنتائج عكسية، وتنتهي بمكافأة السلوك الخاطئ." }, correct: false, why: { en: "Some incentives work; the question is what this one rewards.", ar: "بعض الحوافز ينجح، والمسألة هي ما تكافئ عليه هذه المكافأة تحديدًا." } },
      ],
    },
  },
  {
    skill: "judgment.knowing-when-to-escalate",
    lesson: {
      id: "judgment.knowing-when-to-escalate",
      title: { en: "Escalate early, with a plan", ar: "صعّد مبكرًا ومعك خطة" },
      goals: ["decide", "communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Knowing when to escalate", ar: "تقدير متى يلزم التصعيد" }, title: { en: "Escalating isn't passing the problem up. It's bringing the right person the facts, a plan and a clear ask.", ar: "التصعيد ليس رمي المشكلة إلى الأعلى، بل أن تحمل إلى الشخص المناسب الوقائع وخطة وطلبًا واضحًا." } },
        { kind: "contrast", title: { en: "Bring a decision, not just a problem", ar: "احمل قرارًا لا مشكلة فحسب" }, avoid: { en: "\"The vendor is late again. What should we do?\"", ar: "«تأخر المورّد مرة أخرى، ماذا نفعل؟»" }, instead: { en: "\"The vendor is two weeks late. I've lined up a backup. I need your OK to spend 15% more.\"", ar: "«تأخر المورّد أسبوعين، وقد جهّزت بديلًا، وأحتاج إلى موافقتك على زيادة التكلفة 15%»." } },
        { kind: "steps", title: { en: "Before you escalate", ar: "قبل أن تصعّد" }, steps: [
          { en: "Ask: is this beyond my authority, or more risk than I can accept?", ar: "اسأل نفسك: هل يتجاوز الأمر صلاحياتي أو حدود المخاطر التي أستطيع قبولها؟" },
          { en: "Contain what you can now, within your own remit.", ar: "احتوِ ما تستطيع الآن ضمن صلاحياتك." },
          { en: "Go to whoever can decide, with the facts, the options and your recommendation.", ar: "توجّه إلى من يملك القرار، ومعك الوقائع والبدائل وتوصيتك." },
          { en: "Say exactly what you need from them, and by when.", ar: "حدّد بدقة ما تحتاج إليه منه، ومتى." },
        ] },
        { kind: "script", title: { en: "Escalating while containing", ar: "التصعيد مع الاحتواء" }, lines: [
          { who: "you", text: { en: "A wrong price went out to 300 customers an hour ago. I've already paused the campaign.", ar: "وصل سعر خاطئ إلى 300 عميل قبل ساعة، وقد أوقفت الحملة مؤقتًا." } },
          { who: "them", text: { en: "How bad is it?", ar: "ما حجم الضرر؟" } },
          { who: "you", text: { en: "Twelve orders at the low price. I suggest we honour them and correct the rest. It's above my limit, so I need your OK.", ar: "اثنا عشر طلبًا بالسعر المنخفض. أقترح أن نلتزم بها ونصحّح السعر لبقية العملاء، وهذا يتجاوز صلاحياتي، لذا أحتاج إلى موافقتك." } },
        ] },
        { kind: "rule", text: { en: "Bad news gets worse with age. Raise it while there are still options.", ar: "الخبر السيئ يزداد سوءًا كلما تأخر، فارفعه ما دامت الخيارات متاحة." } },
        { kind: "apply", title: { en: "Check what's worrying you", ar: "راجع ما يقلقك" }, body: { en: "List what's worrying you at work right now. For each, ask if it's beyond your authority or risk limit. If it is, write a short note to the right person: the facts, what you've done, what you need.", ar: "دوّن ما يقلقك في العمل الآن، واسأل عن كل مسألة: هل تتجاوز صلاحياتي أو حدود المخاطر المقبولة؟ فإن كانت كذلك، فاكتب رسالة قصيرة إلى الشخص المناسب: الوقائع، وما فعلته، وما تحتاج إليه." } },
      ],
      takeaway: { en: "Escalate when it's beyond your authority or risk limit: contain what you can, then bring the right person facts, a recommendation and a clear ask.", ar: "صعّد حين يتجاوز الأمر صلاحياتك أو حدود المخاطر المقبولة: احتوِ ما تستطيع، ثم احمل إلى الشخص المناسب الوقائع وتوصية وطلبًا واضحًا." },
      practice: {
        situation: { en: "Sara sees that a software subscription renews in two days at a price nobody approved. She mentions it to her manager in passing: \"Something's off with that renewal.\"", ar: "تلاحظ سارة أن اشتراكًا في أحد البرامج سيتجدد بعد يومين بسعر لم يوافق عليه أحد، فتذكر الأمر لمديرها على عجل: «هناك أمر غير سليم في ذلك التجديد»." },
        question: { en: "How could Sara escalate better?", ar: "كيف يمكن لسارة أن تصعّد على نحو أفضل؟" },
        options: [
          { text: { en: "Give the facts and the ask: \"It renews in two days at 20% more. Shall I stop it?\"", ar: "أن تعرض الوقائع والطلب: «يتجدد بعد يومين بزيادة 20%. هل أوقف التجديد؟»" }, correct: true, why: { en: "Her manager can act at once because the facts and the decision needed are clear.", ar: "يستطيع مديرها التصرف فورًا، لأن الوقائع والقرار المطلوب واضحان." } },
          { text: { en: "Wait until it renews, to see whether the higher price is a real problem or a mistake.", ar: "أن تنتظر حتى يتجدد الاشتراك لترى هل السعر الأعلى مشكلة حقيقية أم مجرد خطأ." }, correct: false, why: { en: "By then the higher cost is locked in.", ar: "حينها تكون التكلفة الأعلى قد ثبتت." } },
          { text: { en: "Cancel the whole subscription herself, just in case.", ar: "أن تلغي الاشتراك كله بنفسها احتياطًا." }, correct: false, why: { en: "Cutting off a tool the team relies on is a call above her role.", ar: "قطع أداة يعتمد عليها الفريق قرار يتجاوز دورها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Preparing an invoice, you find a client has been undercharged for six months, about 40,000 dirhams in total. Waleed, the account manager, asks you to fix it from next month and keep it quiet.", ar: "أثناء إعداد فاتورة، تكتشف أن أحد العملاء يُحاسَب بأقل من المستحق منذ ستة أشهر، بفارق إجمالي يبلغ نحو 40 ألف درهم. ويطلب منك وليد، مدير الحساب، أن تصحّح الأمر من الشهر القادم وتلتزم الصمت." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Fix it from next month as Waleed asks: the past invoices are closed, and he owns the account.", ar: "تصحّح الفوترة من الشهر القادم كما يطلب وليد، فالفواتير السابقة أُغلقت، والحساب من مسؤوليته." }, correct: false, why: { en: "A loss that size, and whether to recover it, is too big for you or Waleed to settle by keeping quiet.", ar: "خسارة بهذا الحجم، وقرار استردادها، أكبر من أن تحسمها أنت أو وليد بالسكوت." } },
        { text: { en: "Take it to the finance manager with the figures, and propose correcting it now and agreeing the past amount with the client.", ar: "ترفع الأمر إلى مدير المالية مع الأرقام، وتقترح تصحيح الفوترة الآن والاتفاق مع العميل على المبلغ السابق." }, correct: true, why: { en: "It goes to the person with authority, with the facts and a proposed action.", ar: "يصل الأمر إلى صاحب الصلاحية، ومعه الوقائع وإجراء مقترح." } },
        { text: { en: "Email the client yourself, explain the error and ask them to pay the full 40,000 dirhams.", ar: "تراسل العميل بنفسك، وتشرح له الخطأ، وتطالبه بسداد مبلغ الأربعين ألف درهم كاملًا." }, correct: false, why: { en: "Acting alone on a client's money goes beyond your role and could damage the relationship.", ar: "التصرف منفردًا في أموال عميل يتجاوز دورك، وقد يضر بالعلاقة معه." } },
      ],
    },
    advanced: {
      situation: { en: "Late in the evening, you see a contractor's account downloading large amounts of customer data. You can suspend accounts, but your manager is on a flight until morning and the security lead isn't answering.", ar: "في وقت متأخر من المساء، تلاحظ أن حساب أحد المتعاقدين يُنزّل كميات كبيرة من بيانات العملاء. لديك صلاحية تعليق الحسابات، لكن مديرك على متن طائرة حتى الصباح، ومسؤول الأمن لا يرد." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Wait for your manager to land and keep an eye on the logs: it may be legitimate work.", ar: "تنتظر حتى تهبط طائرة مديرك وتراقب السجلات في أثناء ذلك، فقد يكون عملًا مشروعًا." }, correct: false, why: { en: "If it isn't, hours of data loss can't be undone.", ar: "إن لم يكن كذلك، فساعات من تسرّب البيانات لا يمكن تداركها." } },
        { text: { en: "Delete the contractor's account at once and email every client to warn them their data has been breached.", ar: "تحذف حساب المتعاقد فورًا، وتراسل جميع العملاء لتحذّرهم من أن بياناتهم تعرّضت للاختراق." }, correct: false, why: { en: "Deleting evidence and alarming clients goes beyond containing, and beyond your authority.", ar: "حذف الأدلة وإثارة قلق العملاء يتجاوزان الاحتواء ويتجاوزان صلاحياتك." } },
        { text: { en: "Suspend it, keep the logs, and message both: what you saw, what you did, what they must decide.", ar: "تعلّق الحساب، وتحتفظ بالسجلات، وتراسلهما بما رأيت وما فعلت وما عليهما أن يقرّراه." }, correct: true, why: { en: "You contain the risk within your authority and clearly hand the real decision to the right people.", ar: "تحتوي الخطر ضمن صلاحياتك، وتترك القرار الفعلي لأصحابه بوضوح." } },
      ],
    },
  },
];
