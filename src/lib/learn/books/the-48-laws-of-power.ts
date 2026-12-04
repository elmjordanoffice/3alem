import type { Book } from "../types";

/**
 * Ideas from Robert Greene's "The 48 Laws of Power" (1998), explained in our
 * own words. Read as power literacy, not as a manual: five laws with a fair,
 * constructive reading, each with a caution on how to spot it being used on
 * you or where it turns into manipulation.
 */
export const fortyEightLaws: Book = {
  id: "the-48-laws-of-power",
  title: { en: "The 48 Laws of Power", ar: "قوانين القوة الثمانية والأربعون" },
  author: "Robert Greene",
  year: 1998,
  topic: "career",
  tone: "plum",
  icon: "crown",
  tagline: { en: "Understand the power game at work without losing your integrity", ar: "افهم لعبة النفوذ في العمل دون أن تتخلى عن نزاهتك" },
  bigIdea: {
    en: "Greene distilled three thousand years of rulers, courtiers and con artists into 48 blunt laws of how power is won and lost. Read with care, the book is a map of the games people play at work: useful for spotting them and protecting yourself, not a licence to deceive.",
    ar: "استخلص غرين من ثلاثة آلاف عام من سِيَر الحكّام ورجال البلاط والمحتالين ثمانية وأربعين قانونًا صريحًا لكسب القوة وفقدانها. وإذا قُرئ الكتاب بحذر صار خريطة لألعاب النفوذ في العمل، تعينك على كشفها وحماية نفسك منها، لا رخصة للخداع.",
  },
  note: {
    en: "Power dynamics exist in every workplace, and understanding them protects you and helps you lead fairly. Some of the laws describe deception or cruelty that we don't recommend. We teach the useful reading of five laws, and how to recognise the others when someone uses them on you.",
    ar: "في كل بيئة عمل موازين قوة، وفهمها يحميك ويعينك على القيادة بإنصاف. بعض القوانين يصف خداعًا أو قسوة لا نوصي بهما، لذلك نقدّم القراءة النافعة لخمسة قوانين، ونعلّمك كيف تميّز البقية حين يستعملها أحد معك.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Power is part of every workplace. You can ignore it, abuse it or understand it.", ar: "النفوذ حاضر في كل بيئة عمل، ويمكنك أن تتجاهله أو تسيء استعماله أو تفهمه." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Robert Greene studied classics and draws on history's courts, wars and scandals. Each law comes with stories of people who followed it and people who paid for breaking it.", ar: "درس روبرت غرين الآداب الكلاسيكية، واستقى مادته من قصور التاريخ وحروبه وفضائحه. ومع كل قانون قصص عمّن التزم به وعمّن دفع ثمن مخالفته." } },
    { kind: "idea", title: { en: "How we read it", ar: "كيف نقرؤه" }, body: { en: "Some laws are about tact, focus and reliability. Others are about deceit. We teach the first kind, and show you how to recognise the second when someone tries it on you.", ar: "بعض القوانين يدور حول اللباقة والتركيز والموثوقية، وبعضها يقوم على الخداع. نعلّمك النوع الأول، ونريك كيف تكشف الثاني حين يجرّبه أحد معك." } },
    { kind: "rule", text: { en: "Understanding power is one thing. Abusing it is another.", ar: "أن تفهم القوة شيء، وأن تسيء استعمالها شيء آخر." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Making your manager look good, saying less, guarding your reputation, winning with results and planning to the end. Each comes with a note on using it fairly.", ar: "أن تُبرز مديرك، وأن تقول أقل، وأن تحرس سمعتك، وأن تنتصر بالنتائج، وأن تخطط حتى النهاية. ومع كل درس تنبيه يعينك على استعماله بإنصاف." } },
  ],
  lessons: [
    {
      id: "the-48-laws-of-power.outshine",
      title: { en: "Make your manager look good", ar: "ساعد مديرك على التألق" },
      goals: ["career"],
      roles: ["engineer", "sales", "hr", "student"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Law 1: Never outshine the master", ar: "القانون 1: لا تحجب بريق رئيسك أبدًا" }, title: { en: "Correcting your boss in front of their boss might be right. It's rarely wise.", ar: "قد تكون محقًا حين تصحّح مديرك أمام مديره، لكنك نادرًا ما تكون حكيمًا." } },
        { kind: "idea", title: { en: "What the law means", ar: "معنى القانون" }, body: { en: "Greene's point: the people above you want to feel secure in their role. If your brilliance makes them look small, they may start to see you as a threat. Help them succeed instead, and your own work gets room to grow.", ar: "يرى غرين أن من فوقك يريد أن يشعر بالأمان في موقعه، فإن جعله تألقك يبدو صغيرًا فقد يراك تهديدًا. ساعده على النجاح بدلًا من ذلك، وسيتّسع المجال لعملك أنت." } },
        { kind: "contrast", title: { en: "Disagree in private, credit in public", ar: "اعترض على انفراد، وأثنِ علنًا" }, avoid: { en: "Pointing out your manager's mistake in the leadership meeting, to show you spotted it first.", ar: "أن تكشف خطأ مديرك في اجتماع الإدارة لتثبت أنك لاحظته قبله." }, instead: { en: "Flagging it to them beforehand and letting them present the fix. They'll remember who caught it.", ar: "أن تنبّهه إليه قبل الاجتماع وتتركه يعرض التصحيح. سيتذكر هو من لاحظ الخطأ." } },
        { kind: "script", title: { en: "The day before the big review", ar: "قبل المراجعة الكبيرة بيوم" }, lines: [
          { who: "you", text: { en: "Before tomorrow: I think slide six counts the Riyadh sales twice. Here's a corrected version if you want it.", ar: "قبل اجتماع الغد: أظن أن الشريحة السادسة تحسب مبيعات الرياض مرتين، وهذه نسخة مصححة إن أردتها." } },
          { who: "them", text: { en: "Good catch, thank you. Why don't you walk everyone through the new numbers tomorrow?", ar: "ملاحظة دقيقة، شكرًا لك. ما رأيك أن تشرح الأرقام الجديدة للجميع غدًا؟" } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Ask your manager what would make this month a win for them. Pick one thing on that list you can help with, and do it well.", ar: "اسأل مديرك: ما الذي يجعل هذا الشهر ناجحًا بالنسبة إليك؟ ثم اختر أمرًا واحدًا من إجابته تستطيع المساعدة فيه، وأتقنه." } },
      ],
      takeaway: { en: "Help your manager succeed and raise disagreements in private. Their success tends to open doors for yours.", ar: "ساعد مديرك على النجاح، واطرح اعتراضاتك على انفراد، فنجاحه كثيرًا ما يفتح الأبواب لنجاحك." },
      practice: {
        situation: { en: "Tomorrow your manager, Faisal, presents the quarterly plan to the CEO. Reviewing his slides, you notice the growth forecast uses last year's prices.", ar: "سيعرض مديرك فيصل خطة الربع على الرئيس التنفيذي غدًا، وفي أثناء مراجعتك للشرائح لاحظت أن توقع النمو مبني على أسعار العام الماضي." },
        question: { en: "What's the wisest move?", ar: "ما التصرف الأحكم؟" },
        options: [
          { text: { en: "Tell him today, privately, and offer the corrected figures for him to present.", ar: "تخبره اليوم على انفراد، وتعرض عليه الأرقام المصححة ليقدّمها هو." }, correct: true, why: { en: "He avoids an awkward moment, the CEO gets the right numbers, and Faisal learns he can rely on you.", ar: "يتجنب موقفًا محرجًا، ويحصل الرئيس التنفيذي على أرقام صحيحة، ويعرف فيصل أنه يستطيع الاعتماد عليك." } },
          { text: { en: "Wait for the meeting and correct him in front of the CEO, so leadership sees your eye for detail.", ar: "تنتظر الاجتماع وتصحّحه أمام الرئيس التنفيذي، ليرى الجميع دقة ملاحظتك." }, correct: false, why: { en: "You'd be right about the numbers, but embarrassing your manager costs more, and for longer, than the credit is worth.", ar: "ستكون محقًا في الأرقام، لكن إحراج مديرك يكلّفك أكثر من أي ثناء، ويدوم أثره أطول." } },
          { text: { en: "Say nothing. It's his presentation and his responsibility, and pointing it out could look like overstepping.", ar: "تصمت، فالعرض عرضه والمسؤولية مسؤوليته، وقد يبدو تنبيهك تجاوزًا لحدودك." }, correct: false, why: { en: "Letting your manager fail when you could help isn't neutral, and wrong numbers hurt the whole team.", ar: "ترك مديرك يخطئ وأنت قادر على مساعدته ليس حيادًا، والأرقام الخاطئة تضر الفريق كله." } },
        ],
      },
      caution: {
        en: "If a manager needs you to hide good work, or takes credit for it as a habit, that's a warning sign, not this law used well. Keep a record of what you deliver. And if you lead a team, be glad when it outshines you.",
        ar: "إن طلب منك مدير أن تخفي عملًا جيدًا، أو اعتاد أن ينسب فضلك إلى نفسه، فهذه إشارة تحذير لا تطبيق سليم للقانون. احتفظ بسجل لما تنجزه، وإن كنت تقود فريقًا فافرح حين يتفوق عليك.",
      },
    },
    {
      id: "the-48-laws-of-power.say-less",
      title: { en: "Say less than necessary", ar: "قل أقل مما يلزم" },
      goals: ["career", "communicate"],
      roles: ["manager", "sales", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Law 4: Always say less than necessary", ar: "القانون 4: قل دائمًا أقل مما يلزم" }, title: { en: "The more you explain, the less sure you sound.", ar: "كلما أطلت الشرح، بدوت أقل ثقة." } },
        { kind: "idea", title: { en: "Why fewer words carry more weight", ar: "لماذا تحمل الكلمات القليلة وزنًا أكبر" }, body: { en: "Greene notes that people who talk too much give away their plans, promise more than they can deliver and say things they regret. Fewer, well-chosen words sound confident and give you time to think before you commit.", ar: "يلاحظ غرين أن كثير الكلام يكشف خططه، ويَعِد بأكثر مما يستطيع، ويقول ما يندم عليه. أما الكلمات القليلة المختارة فتبدو واثقة، وتمنحك وقتًا للتفكير قبل أن تلتزم." } },
        { kind: "script", title: { en: "No rushed promises", ar: "لا وعود متسرعة" }, lines: [
          { who: "them", text: { en: "Can your team deliver the whole system by the end of the month?", ar: "هل يستطيع فريقك تسليم النظام كاملًا بنهاية الشهر؟" } },
          { who: "you", text: { en: "Let me check with the team and come back to you tomorrow with a date I can stand behind.", ar: "دعني أراجع الفريق وأعود إليك غدًا بموعد أستطيع الالتزام به." } },
          { who: "them", text: { en: "Fair enough. Tomorrow, then.", ar: "معقول. ننتظرك غدًا إذن." } },
        ] },
        { kind: "steps", title: { en: "How to say less, well", ar: "كيف تقول أقل بإتقان" }, steps: [
          { en: "Make your point in one or two sentences, then stop.", ar: "اعرض فكرتك في جملة أو جملتين، ثم توقف." },
          { en: "Don't rush to fill a silence, especially after naming a price or a date.", ar: "لا تسارع إلى ملء الصمت، خصوصًا بعد أن تذكر سعرًا أو موعدًا." },
          { en: "Before you commit, say you'll check and come back.", ar: "قبل أن تلتزم، قل إنك ستتحقق وتعود." },
          { en: "Keep half-formed plans to yourself until they're ready.", ar: "احتفظ بالخطط غير المكتملة لنفسك حتى تنضج." },
        ] },
        { kind: "rule", text: { en: "You'll rarely regret what you didn't say.", ar: "نادرًا ما تندم على كلام لم تقله." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next meeting, make each point in two sentences or fewer. When you've said it, stop, even if a pause follows.", ar: "في اجتماعك القادم، اعرض كل فكرة في جملتين أو أقل. وحين تنتهي توقف، حتى لو ساد الصمت." } },
      ],
      takeaway: { en: "Speak briefly, promise carefully and let pauses work for you. The fewer your words, the more each one counts.", ar: "تكلم باختصار، وعِد بحذر، ودع لحظات الصمت تعمل لصالحك. كلما قلّت كلماتك زاد وزن كل منها." },
      practice: {
        situation: { en: "In a budget meeting, the finance director asks why your project needs two more developers. You have a solid reason ready.", ar: "في اجتماع الميزانية، يسألك المدير المالي لماذا يحتاج مشروعك إلى مطوّرَين إضافيين، ولديك سبب وجيه جاهز." },
        question: { en: "How should you answer?", ar: "كيف تجيب؟" },
        options: [
          { text: { en: "Walk through the project's history in detail, from the start, so he understands the full context.", ar: "تستعرض تاريخ المشروع بالتفصيل منذ انطلاقه، ليفهم السياق كاملًا." }, correct: false, why: { en: "The key reason gets lost in the detail, and a long explanation can sound defensive.", ar: "يضيع السبب الأساسي وسط التفاصيل، والشرح الطويل قد يبدو دفاعيًا." } },
          { text: { en: "Give your reason, add a few more just in case, and mention you could manage with one.", ar: "تذكر سببك، وتضيف أسبابًا أخرى احتياطًا، وتلمّح إلى أنك قد تكتفي بمطوّر واحد." }, correct: false, why: { en: "Piling on reasons and offering a fallback nobody asked for weakens your case before anyone pushes back.", ar: "تكديس الأسباب وعرض بديل لم يُطلب منك يضعفان موقفك قبل أي اعتراض." } },
          { text: { en: "State the main reason in two sentences, then stop and wait for his questions.", ar: "تذكر السبب الرئيسي في جملتين، ثم تتوقف وتنتظر أسئلته." }, correct: true, why: { en: "A short, clear answer sounds confident, and his questions show you what he actually needs to hear.", ar: "الإجابة القصيرة الواضحة تبدو واثقة، وأسئلته تكشف لك ما يحتاج إلى سماعه فعلًا." } },
        ],
      },
      caution: {
        en: "Saying less means being precise, not secretive. Holding back what your team needs to do its job, or staying vague to seem impressive or dodge accountability, is manipulation. When someone's silence leaves you guessing, ask them directly.",
        ar: "أن تقول أقل يعني الدقة لا الكتمان. أما حجب ما يحتاج إليه فريقك ليؤدي عمله، أو الإبهام المتعمد لتوحي بالهيبة أو تتهرب من المساءلة، فتلاعب. وإن تركك صمت أحدهم في حيرة فاسأله مباشرة.",
      },
    },
    {
      id: "the-48-laws-of-power.reputation",
      title: { en: "Guard your reputation", ar: "احرس سمعتك" },
      goals: ["career"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Law 5: Guard your reputation", ar: "القانون 5: احرس سمعتك" }, title: { en: "People decide how to treat you before you walk into the room.", ar: "يقرر الناس كيف يعاملونك قبل أن تدخل الغرفة." } },
        { kind: "rule", text: { en: "Your reputation arrives before you and stays after you leave.", ar: "سمعتك تسبقك إلى المكان، وتبقى فيه بعد رحيلك." } },
        { kind: "idea", title: { en: "Why it matters so much", ar: "لماذا هي مهمة إلى هذا الحد" }, body: { en: "Greene calls reputation the cornerstone of power. Once people believe you're reliable, they take your word without checking. One careless slip can undo years, so build it on purpose and protect it.", ar: "يرى غرين أن السمعة حجر الأساس في القوة، فمتى صدّق الناس أنك موثوق قبلوا كلمتك دون تحقق. وقد تمحو زلة واحدة سنوات من الجهد، فابنِ سمعتك عن قصد واحمِها." } },
        { kind: "steps", title: { en: "Build it, then protect it", ar: "ابنِها ثم احمِها" }, steps: [
          { en: "Choose one quality to be known for, like always delivering on time.", ar: "اختر صفة واحدة تُعرف بها، كأن تسلّم في الموعد دائمًا." },
          { en: "Keep small promises as carefully as big ones.", ar: "احرص على الوعود الصغيرة حرصك على الكبيرة." },
          { en: "When you slip, own it fast and fix it in the open.", ar: "إن أخطأت فاعترف بسرعة، وأصلح الخطأ علنًا." },
          { en: "Answer rumours with facts and calm, never with gossip of your own.", ar: "واجه الشائعات بالحقائق والهدوء، لا بشائعات مضادة." },
        ] },
        { kind: "contrast", title: { en: "When a colleague blames you in the group chat", ar: "حين يلومك زميل في مجموعة المحادثة" }, avoid: { en: "Firing back in the thread, or hinting to others that he's the unreliable one.", ar: "أن ترد عليه بحدة في المجموعة، أو تلمّح للآخرين بأنه هو غير الموثوق." }, instead: { en: "Replying once, calmly, with the date you sent the file, then talking to him in person.", ar: "أن ترد مرة واحدة بهدوء وتذكر تاريخ إرسال الملف، ثم تكلّمه وجهًا لوجه." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Write down the one word you'd like colleagues to use about you. Then name one habit this week that proves it, and one that undermines it.", ar: "اكتب الكلمة التي تتمنى أن يصفك بها زملاؤك، ثم سمِّ عادة لديك هذا الأسبوع تثبتها، وأخرى تهدمها." } },
      ],
      takeaway: { en: "Your reputation works for you before you speak. Build it on one clear strength, keep your small promises and own mistakes quickly.", ar: "سمعتك تعمل لصالحك قبل أن تتكلم. ابنِها على قوة واحدة واضحة، وأوفِ بوعودك الصغيرة، واعترف بأخطائك بسرعة." },
      practice: {
        situation: { en: "You missed a client deadline because of a mix-up on your side. Your manager hasn't noticed yet, but the client, Mona, has emailed asking for an update.", ar: "فاتك موعد تسليم لعميلة بسبب خطأ من جهتك. لم يلاحظ مديرك بعد، لكن العميلة منى راسلتك تسأل عن آخر المستجدات." },
        question: { en: "What protects your reputation best?", ar: "ما الذي يحمي سمعتك أكثر؟" },
        options: [
          { text: { en: "Send Mona a vague update saying it's nearly done, and hope to finish before anyone asks again.", ar: "ترسل إلى منى تحديثًا مبهمًا يوحي بأن العمل شارف على الانتهاء، وتأمل أن تنتهي قبل أن يسأل أحد مجددًا." }, correct: false, why: { en: "If the delay surfaces later, the cover-up does more damage than the original slip.", ar: "إن انكشف التأخير لاحقًا فسيضر التستر أكثر من الخطأ نفسه." } },
          { text: { en: "Tell Mona and your manager what happened, give a new date and deliver on it.", ar: "تخبر منى ومديرك بما حدث، وتحدد موعدًا جديدًا وتلتزم به." }, correct: true, why: { en: "Owning a slip quickly and then keeping your new promise builds trust instead of eroding it.", ar: "الاعتراف السريع بالخطأ ثم الوفاء بالوعد الجديد يبنيان الثقة بدل أن يهدماها." } },
          { text: { en: "Explain to Mona that another team sent their input late.", ar: "تشرح لمنى أن فريقًا آخر تأخر في إرسال مدخلاته." }, correct: false, why: { en: "Shifting blame may work once, but people notice, and here it isn't even true.", ar: "قد ينجح إلقاء اللوم على غيرك مرة، لكن الناس يلاحظون، فضلًا عن أنه غير صحيح هنا." } },
        ],
      },
      caution: {
        en: "The book also suggests damaging rivals' reputations. Don't. If someone is quietly undermining yours, with hints in meetings or stories told when you're not there, answer with facts, speak to them directly and keep a record.",
        ar: "يقترح الكتاب أيضًا تشويه سمعة المنافسين، فلا تفعل. وإن كان أحد ينال من سمعتك بصمت، بتلميحات في الاجتماعات أو روايات تُروى في غيابك، فرُدّ بالوقائع، وكلّمه مباشرة، واحتفظ بسجل.",
      },
    },
    {
      id: "the-48-laws-of-power.actions-not-arguments",
      title: { en: "Win with results, not arguments", ar: "انتصر بالأفعال لا بالجدال" },
      goals: ["career", "influence"],
      roles: ["engineer", "manager", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Law 9: Win through actions, not argument", ar: "القانون 9: انتصر بأفعالك لا بالجدال" }, title: { en: "You can win the argument and still lose the person.", ar: "قد تكسب النقاش وتخسر صاحبه." } },
        { kind: "contrast", title: { en: "Show, don't argue", ar: "أرِهم ولا تجادلهم" }, avoid: { en: "Debating for forty minutes to prove your design is better.", ar: "أن تجادل أربعين دقيقة لتثبت أن تصميمك أفضل." }, instead: { en: "Building a rough prototype in two days and letting people try it.", ar: "أن تبني نموذجًا أوليًا في يومين وتدع الناس يجرّبونه." } },
        { kind: "idea", title: { en: "Why arguing backfires", ar: "لماذا ينقلب الجدال عليك" }, body: { en: "Greene's point: even when you win a debate, the other person often feels beaten and holds on to the resentment. A demonstration persuades without a loser, because people reach the conclusion themselves.", ar: "يرى غرين أنك حتى لو كسبت النقاش، فإن الطرف الآخر يشعر غالبًا بالهزيمة ويحمل في نفسه الضغينة. أما البرهان العملي فيقنع دون خاسر، لأن الناس يصلون إلى النتيجة بأنفسهم." } },
        { kind: "steps", title: { en: "How to demonstrate", ar: "كيف تبرهن عمليًا" }, steps: [
          { en: "Stop arguing once positions harden.", ar: "توقف عن الجدال حين تتصلّب المواقف." },
          { en: "Propose a small, cheap test: a pilot, a sample, a prototype.", ar: "اقترح تجربة صغيرة قليلة الكلفة: مشروعًا تجريبيًا أو عينة أو نموذجًا أوليًا." },
          { en: "Agree in advance on what result counts as success.", ar: "اتفق معهم مسبقًا على النتيجة التي تُعدّ نجاحًا." },
          { en: "Share the result without a hint of \"I told you so\".", ar: "اعرض النتيجة دون أي تلميح إلى «ألم أقل لكم؟»." },
        ] },
        { kind: "script", title: { en: "Turning a debate into a test", ar: "حين يتحول الجدال إلى تجربة" }, lines: [
          { who: "them", text: { en: "We've always sent the report by email. A dashboard is a waste of time.", ar: "اعتدنا إرسال التقرير بالبريد الإلكتروني، ولوحة البيانات مضيعة للوقت." } },
          { who: "you", text: { en: "Maybe. Could we try the dashboard with your team for two weeks and compare how often people open each?", ar: "ربما. ما رأيك أن نجرّب اللوحة مع فريقك أسبوعين، ونقارن كم مرة يفتح الناس كلًّا منهما؟" } },
          { who: "them", text: { en: "Two weeks. Fine, let's see.", ar: "أسبوعان. حسنًا، لنرَ." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick a disagreement that keeps coming back at work. Instead of making your case again, propose one small test that would settle it.", ar: "اختر خلافًا يتكرر في عملك، وبدل أن تعرض حجتك مرة أخرى، اقترح تجربة صغيرة تحسمه." } },
      ],
      takeaway: { en: "Arguments create losers; demonstrations create believers. When a debate stalls, propose a small test.", ar: "الجدال يصنع خاسرين، والبرهان يصنع مقتنعين. وحين يتعثر النقاش، اقترح تجربة صغيرة." },
      practice: {
        situation: { en: "Karim, a senior engineer, insists your idea for automating the weekly report won't work. The team meeting is turning into a back-and-forth between you two.", ar: "يصرّ كريم، وهو مهندس أول، على أن فكرتك لأتمتة التقرير الأسبوعي لن تنجح، وقد تحوّل اجتماع الفريق إلى سجال بينكما." },
        question: { en: "What's your best next move?", ar: "ما أفضل خطوة تالية؟" },
        options: [
          { text: { en: "Suggest pausing the debate, automating one week's report as a test and reviewing it together.", ar: "تقترح إيقاف النقاش، وأتمتة تقرير أسبوع واحد على سبيل التجربة، ثم تراجعانه معًا." }, correct: true, why: { en: "A small test lets the result decide, and Karim gets to judge it rather than lose an argument.", ar: "التجربة الصغيرة تجعل النتيجة هي الحكم، ويصبح كريم مقيّمًا لها بدل أن يخسر نقاشًا." } },
          { text: { en: "Keep arguing until the others side with you, since you're sure you're right.", ar: "تواصل الجدال حتى ينحاز إليك الآخرون، فأنت واثق من صواب رأيك." }, correct: false, why: { en: "Even if you win the room, Karim may quietly resist the idea from then on.", ar: "حتى لو كسبت تأييد الحاضرين، فقد يقاوم كريم الفكرة بصمت من بعدها." } },
          { text: { en: "Drop it in the meeting, then build the automation anyway without telling anyone.", ar: "تتراجع في الاجتماع، ثم تنفّذ الأتمتة دون أن تخبر أحدًا." }, correct: false, why: { en: "Going around the team damages trust, even if the automation works.", ar: "الالتفاف على الفريق يضر بالثقة، حتى لو نجحت الأتمتة." } },
        ],
      },
      caution: {
        en: "Demonstrating doesn't mean going around a decision you lost, or using results to brush aside safety or ethics concerns. And if someone shuts down every discussion with \"just watch\", ask them to agree first on what success looks like.",
        ar: "البرهنة العملية لا تعني الالتفاف على قرار خسرته، ولا استعمال النتائج لإسكات مخاوف تتعلق بالسلامة أو الأخلاق. وإن أغلق أحدهم كل نقاش بعبارة «انتظر وسترى»، فاطلب منه أن تتفقا أولًا على معيار النجاح.",
      },
    },
    {
      id: "the-48-laws-of-power.plan-to-the-end",
      title: { en: "Plan all the way to the end", ar: "خطط حتى النهاية" },
      goals: ["career", "decide"],
      roles: ["manager", "founder", "engineer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Law 29: Plan all the way to the end", ar: "القانون 29: خطط حتى النهاية" }, title: { en: "Most plans describe a great start. The good ones also describe the finish.", ar: "معظم الخطط تصف بداية رائعة، والجيدة منها تصف النهاية أيضًا." } },
        { kind: "script", title: { en: "A launch with no ending", ar: "إطلاق بلا نهاية" }, lines: [
          { who: "them", text: { en: "The new app launches on Sunday. The team is thrilled.", ar: "نطلق التطبيق الجديد يوم الأحد، والفريق متحمس جدًا." } },
          { who: "you", text: { en: "Great. Who handles support requests after launch, and what happens to the old system?", ar: "رائع. من سيتولى طلبات الدعم بعد الإطلاق؟ وماذا سيحدث للنظام القديم؟" } },
          { who: "them", text: { en: "…We haven't decided yet.", ar: "…لم نقرر بعد." } },
        ] },
        { kind: "idea", title: { en: "What the law means", ar: "معنى القانون" }, body: { en: "Greene warns that many people lose what they've won because they stop thinking at the first success. Picture the ending you want, then think through the consequences and obstacles that could undo your work on the way.", ar: "يحذّر غرين من أن كثيرين يخسرون ما كسبوه لأنهم يتوقفون عن التفكير عند أول نجاح. تخيّل النهاية التي تريدها، ثم فكّر في العواقب والعقبات التي قد تقوّض عملك في الطريق إليها." } },
        { kind: "steps", title: { en: "Before you start", ar: "قبل أن تبدأ" }, steps: [
          { en: "Write in one sentence what \"done\" looks like.", ar: "اكتب في جملة واحدة كيف تبدو النهاية المنشودة." },
          { en: "List what could reverse it: people, budget, timing.", ar: "عدّد ما قد يقلبها: الأشخاص والميزانية والتوقيت." },
          { en: "Decide who owns it after you hand it over.", ar: "حدّد من سيتولاه بعد أن تسلّمه." },
          { en: "Know when you'll stop, and what you won't push for.", ar: "اعرف متى ستتوقف، وما الذي لن تسعى إليه." },
        ] },
        { kind: "rule", text: { en: "A plan that ends on launch day isn't finished.", ar: "الخطة التي تنتهي يوم الإطلاق خطة ناقصة." } },
        { kind: "apply", title: { en: "Ten minutes today", ar: "عشر دقائق اليوم" }, body: { en: "Take one project you're starting. Spend ten minutes writing how it should end, and the three things most likely to derail it.", ar: "خذ مشروعًا تبدؤه الآن، وخصّص عشر دقائق لتكتب كيف ينبغي أن ينتهي، وأكثر ثلاثة أمور قد تعرقله." } },
      ],
      takeaway: { en: "Don't plan only for the start. Decide how it should end, what could undo it and when to stop.", ar: "لا تخطط للبداية وحدها. حدّد كيف ينبغي أن ينتهي الأمر، وما قد يقوّضه، ومتى تتوقف." },
      practice: {
        situation: { en: "Your director, Omar, asks you to lead a new customer loyalty programme. He wants a launch plan by Thursday.", ar: "يطلب منك المدير عمر أن تقود برنامج ولاء جديدًا للعملاء، ويريد خطة الإطلاق قبل الخميس." },
        question: { en: "What makes your plan strongest?", ar: "ما الذي يجعل خطتك أقوى؟" },
        options: [
          { text: { en: "A detailed launch-day schedule with marketing, design and a big announcement.", ar: "جدول مفصّل ليوم الإطلاق يشمل التسويق والتصميم وإعلانًا كبيرًا." }, correct: false, why: { en: "It covers the start well but says nothing about running and sustaining the programme.", ar: "يغطي البداية جيدًا، لكنه لا يقول شيئًا عن تشغيل البرنامج واستمراره." } },
          { text: { en: "A short plan for now, staying flexible and working out the rest after launch.", ar: "خطة قصيرة الآن مع إبقاء الأمور مرنة، وترك الباقي لما بعد الإطلاق." }, correct: false, why: { en: "Flexibility helps, but leaving the ending open is how good launches fade.", ar: "المرونة مفيدة، لكن ترك النهاية مفتوحة هو ما يجعل الإطلاقات الجيدة تخبو." } },
          { text: { en: "A plan that defines success after a year, who runs it after launch, the main risks and when you'd stop.", ar: "خطة تحدد معنى النجاح بعد عام، ومن يديره بعد الإطلاق، وأبرز المخاطر، ومتى توقفه." }, correct: true, why: { en: "Thinking all the way to the end protects the result, not just the launch.", ar: "التفكير حتى النهاية يحمي النتيجة، لا الإطلاق وحده." } },
        ],
      },
      caution: {
        en: "Planning ahead is wise; scripting other people isn't. Be wary when someone leads you through small, harmless-looking steps toward a commitment you'd never accept all at once. Ask early: where is this heading?",
        ar: "التخطيط المسبق حكمة، أما رسم مسار الآخرين دون علمهم فلا. احذر حين يقودك أحدهم بخطوات صغيرة تبدو بريئة نحو التزام ما كنت لتقبله دفعة واحدة، واسأل مبكرًا: إلى أين يتجه هذا؟",
      },
    },
  ],
};
