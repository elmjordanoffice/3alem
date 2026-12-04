import type { SkillTrack } from "./types";

/**
 * Adaptability and learning. Tracks are written against the framework's
 * behavioural anchors for each sub-skill (src/lib/framework/data.ts): the
 * lesson teaches the move from one level to the next, and the three practice
 * questions are pitched at Developing, Proficient and Advanced. The framework
 * describes learning speed within an assessment session; here it's taught as
 * the everyday habit behind it: carrying lessons from one piece of work to
 * the next.
 */
export const adaptability: SkillTrack[] = [
  {
    skill: "adaptability.learning-speed",
    lesson: {
      id: "adaptability.learning-speed",
      title: { en: "Carry the lesson forward", ar: "انقل الدرس إلى ما بعده" },
      goals: ["habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Learning speed", ar: "سرعة التعلّم" }, title: { en: "Fixing a mistake once is a correction. Not making it again in another form is learning.", ar: "تصحيح الخطأ مرة واحدة تصويب، أما ألّا تقع فيه ثانيةً في صورة أخرى فذلك هو التعلّم." } },
        { kind: "contrast", title: { en: "Fix the instance, or learn the pattern", ar: "تصحيح الحالة أم تعلّم النمط" }, avoid: { en: "Your manager flags a quote missing the client's discount. You fix that quote and move on.", ar: "ينبّهك مديرك إلى عرض سعر خلا من خصم العميل، فتصحّح العرض وتمضي." }, instead: { en: "You fix it, then make a habit: check the client's terms before anything with a price goes out.", ar: "تصحّحه، ثم تجعل من ذلك عادة: تراجع شروط العميل قبل أن يخرج منك أي شيء فيه سعر." } },
        { kind: "steps", title: { en: "After any feedback or slip", ar: "بعد أي ملاحظة أو زلّة" }, steps: [
          { en: "Fix the thing itself.", ar: "أصلح الأمر نفسه." },
          { en: "Name the cause in one line: what did you skip or assume?", ar: "سمِّ السبب في سطر واحد: ما الذي أغفلته أو افترضته؟" },
          { en: "Ask where else that cause could show up, even if it looks different.", ar: "اسأل أين يمكن أن يظهر السبب نفسه أيضًا، ولو بدا مختلفًا." },
        ] },
        { kind: "script", title: { en: "Turning feedback into a rule", ar: "تحويل الملاحظة إلى قاعدة" }, lines: [
          { who: "them", text: { en: "The slides were good, but the board couldn't find the decision you needed from them.", ar: "كانت الشرائح جيدة، لكن أعضاء مجلس الإدارة لم يجدوا القرار الذي تحتاج إليه منهم." } },
          { who: "you", text: { en: "So I buried the ask. Next time the decision goes on the first slide.", ar: "إذن أخفيتُ المطلوب بين التفاصيل. في المرة القادمة سيكون القرار في الشريحة الأولى." } },
          { who: "them", text: { en: "Exactly.", ar: "تمامًا." } },
          { who: "you", text: { en: "And I'll do the same in my emails and reports: the ask first, the detail after.", ar: "وسأفعل الشيء نفسه في رسائلي وتقاريري: المطلوب أولًا، ثم التفاصيل." } },
        ] },
        { kind: "rule", text: { en: "Ask of every correction: where else does this apply?", ar: "اسأل عند كل تصحيح: أين ينطبق هذا أيضًا؟" } },
        { kind: "apply", title: { en: "Today's lesson log", ar: "سجلّ دروس اليوم" }, body: { en: "Think of the last feedback you got. Write the rule behind it in one line, then list two other tasks, different on the surface, where it applies.", ar: "تذكّر آخر ملاحظة تلقيتها، واكتب القاعدة الكامنة وراءها في سطر واحد، ثم اذكر مهمتين أخريين تختلفان عنها في الظاهر وتنطبق عليهما." } },
      ],
      takeaway: { en: "Fix the mistake, name its cause, then use the lesson in the next similar task, and in tasks that only look different.", ar: "أصلح الخطأ، وسمِّ سببه، ثم طبّق الدرس في المهمة المشابهة التالية، وفي المهام التي لا تختلف عنها إلا في الظاهر." },
      practice: {
        situation: { en: "Ziad's manager points out that one table in his monthly report still had last month's figures.", ar: "ينبّه المدير زيادًا إلى أن أحد الجداول في تقريره الشهري لا يزال يحمل أرقام الشهر الماضي." },
        question: { en: "Which response shows he's learning, not just correcting?", ar: "أي تصرّف يُظهر أنه يتعلّم لا أنه يصحّح فقط؟" },
        options: [
          { text: { en: "He fixes the table and sends the report again.", ar: "يصحّح الجدول ويعيد إرسال التقرير." }, correct: false, why: { en: "It corrects this error but carries nothing to the next report.", ar: "هذا يصحّح الخطأ الحالي، لكنه لا ينقل شيئًا إلى التقرير التالي." } },
          { text: { en: "He fixes it, and adds a quick date check to every report and dashboard he sends.", ar: "يصحّحه، ويضيف مراجعة سريعة للتواريخ في كل تقرير ولوحة مؤشرات يرسلها." }, correct: true, why: { en: "He turns one correction into a habit that covers similar work.", ar: "حوّل تصحيحًا واحدًا إلى عادة تشمل الأعمال المشابهة." } },
          { text: { en: "He apologises, promises to be more careful from now on, and rereads the whole report twice before resending it.", ar: "يعتذر لمديره، ويعد بأن يكون أكثر حرصًا من الآن فصاعدًا، ويراجع التقرير كله مرتين قبل إعادة إرساله." }, correct: false, why: { en: "The promise and the rereading fix today's report, but nothing carries to the next one.", ar: "الوعد ومراجعة هذا التقرير يعالجان خطأ اليوم، لكن لا شيء منهما ينتقل إلى التقرير التالي." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Last quarter, Maha's project slipped because a supplier's approval took longer than planned. Now she's leading an office move involving a landlord, a removals firm and the IT team.", ar: "تأخر مشروع مها في الربع الماضي لأن موافقة أحد الموردين استغرقت وقتًا أطول من المخطط. وهي الآن تقود عملية نقل مكتب يشارك فيها المالك وشركة نقل وفريق تقنية المعلومات." },
      question: { en: "What shows she learned from last time?", ar: "ما الذي يُظهر أنها تعلّمت من المرة السابقة؟" },
      options: [
        { text: { en: "She asks each outside party early how long their approvals take, and builds that time into the plan.", ar: "تسأل كل طرف خارجي مبكرًا عن المدة التي تستغرقها موافقاته، وتضيف تلك المدة إلى الخطة." }, correct: true, why: { en: "She spotted the pattern, outside approvals, and applied it to a different kind of project.", ar: "أدركت النمط، وهو موافقات الأطراف الخارجية، وطبّقته على مشروع من نوع مختلف." } },
        { text: { en: "She adds a spare week at the end of the plan, so a delay from any party can be absorbed without moving the date.", ar: "تضيف أسبوعًا احتياطيًا في نهاية الخطة، لتستوعب أي تأخير يأتي من أي طرف دون أن يتغيّر موعد الانتقال." }, correct: false, why: { en: "It feels prudent, but it's general padding, not the specific lesson about approvals.", ar: "يبدو هذا حكيمًا، لكنه هامش عام وليس الدرس المحدد عن الموافقات." } },
        { text: { en: "She makes sure not to use that supplier again.", ar: "تحرص على ألّا تتعامل مع ذلك المورد مجددًا." }, correct: false, why: { en: "It blames one supplier and misses the lesson that applies everywhere.", ar: "هذا يلقي اللوم على مورد واحد، ويُغفل الدرس الذي ينطبق في كل مكان." } },
      ],
    },
    advanced: {
      situation: { en: "As a new team lead, Sami learned that answering every question himself made his team stop thinking. Now an angry client escalates a complaint, his team waits for him, and he's short on time.", ar: "تعلّم سامي حين صار قائدًا لفريقه أن إجابته عن كل سؤال بنفسه جعلت الفريق يكفّ عن التفكير. والآن يصعّد عميل غاضب شكوى، وينتظره الفريق، ووقته ضيق." },
      question: { en: "What should he do?", ar: "ماذا ينبغي أن يفعل؟" },
      options: [
        { text: { en: "Handle the whole complaint himself this time; with an angry client and little time, coaching can wait for a calmer day.", ar: "يتولى الشكوى كلها بنفسه هذه المرة، فمع عميل غاضب ووقت ضيق يمكن أن ينتظر التوجيه يومًا أهدأ." }, correct: false, why: { en: "Understandable, but it repeats the old pattern in a new form, and the team learns to wait.", ar: "تصرّف مفهوم، لكنه يكرّر النمط القديم في صورة جديدة، فيتعلّم الفريق الانتظار." } },
        { text: { en: "Leave the team to handle it alone, because they'll only learn to think for themselves if he steps back completely.", ar: "يترك الفريق يتولى الأمر وحده، فلن يتعلّم أعضاؤه التفكير بأنفسهم إلا إذا تنحّى عن الأمر تمامًا." }, correct: false, why: { en: "It applies the lesson rigidly and puts the client relationship at risk.", ar: "هذا يطبّق الدرس بجمود، ويعرّض العلاقة مع العميل للخطر." } },
        { text: { en: "Call the client himself to calm things, and have a team member draft the fix after a short steer, then review it.", ar: "يتصل بالعميل بنفسه ليهدّئه، ويكلّف أحد أعضاء الفريق بإعداد الحل بعد توجيه قصير، ثم يراجعه." }, correct: true, why: { en: "He carries the lesson into a situation that looks different, while still protecting the client.", ar: "نقل الدرس إلى موقف يبدو مختلفًا، وحمى العميل في الوقت نفسه." } },
      ],
    },
  },
  {
    skill: "adaptability.handling-new-information",
    lesson: {
      id: "adaptability.handling-new-information",
      title: { en: "Update the part that changed", ar: "عدّل الجزء الذي تغيّر" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Handling new information", ar: "التعامل مع المعلومات الجديدة" }, title: { en: "When the facts change, don't ignore them or tear up the whole plan. Change what they touch.", ar: "حين تتغيّر المعطيات فلا تتجاهلها ولا تمزّق الخطة كلها، بل غيّر ما تمسّه وحده." } },
        { kind: "idea", title: { en: "Two easy traps", ar: "فخّان سهلان" }, body: { en: "The token change: you nod at the news and keep the plan. The panic reset: you scrap everything when only one part is hit. Both skip the real work, which is sorting.", ar: "الأول هو التعديل الشكلي: تقرّ بالخبر وتُبقي الخطة على حالها. والثاني هو الهلع: تلغي كل شيء مع أن الضرر أصاب جزءًا واحدًا. وكلاهما يتخطى العمل الحقيقي، وهو الفرز." } },
        { kind: "steps", title: { en: "Before you change course", ar: "قبل أن تغيّر مسارك" }, steps: [
          { en: "Check the source: who says so, and how do they know?", ar: "تحقّق من المصدر: من يقول ذلك، وكيف عرف؟" },
          { en: "Sort the plan: what does this touch, and what still stands?", ar: "افرز الخطة: ما الذي يمسّه الخبر، وما الذي يبقى قائمًا؟" },
          { en: "Update those parts, and say what changed and why.", ar: "عدّل تلك الأجزاء، ووضّح ما الذي تغيّر ولماذا." },
        ] },
        { kind: "script", title: { en: "Explaining a change of mind", ar: "شرح تغيّر الرأي" }, lines: [
          { who: "them", text: { en: "Last week you backed opening the new branch in the mall. Now you don't?", ar: "أيّدت الأسبوع الماضي افتتاح الفرع الجديد في المركز التجاري، والآن غيّرت رأيك؟" } },
          { who: "you", text: { en: "The area is still right. What changed is the rent: the landlord's final offer is far above the estimate I used.", ar: "المنطقة ما زالت مناسبة، أما الذي تغيّر فهو الإيجار، فقد جاء العرض النهائي من المالك أعلى بكثير من التقدير الذي اعتمدت عليه." } },
          { who: "them", text: { en: "So we drop it?", ar: "إذن نتخلى عن الفكرة؟" } },
          { who: "you", text: { en: "No. We stay in the area and compare two smaller units nearby. The rest of the plan stands.", ar: "لا. نبقى في المنطقة ونقارن بين وحدتين أصغر قريبتين منها، وتبقى بقية الخطة كما هي." } },
        ] },
        { kind: "apply", title: { en: "Next time news lands", ar: "حين يصلك خبر جديد" }, body: { en: "Before reacting, write two short lists: what this changes and what it doesn't. Check where it came from, then share the update in two lines: what changed and why.", ar: "قبل أن تتصرّف، اكتب قائمتين قصيرتين: ما يغيّره الخبر وما لا يغيّره. تحقّق من مصدره، ثم شارك التحديث في سطرين: ما الذي تغيّر ولماذا." } },
      ],
      takeaway: { en: "Check how reliable the news is, sort what it changes from what still stands, update those parts and explain why.", ar: "تحقّق من موثوقية الخبر، وافصل ما يغيّره عمّا يبقى قائمًا، ثم عدّل الأجزاء المتأثرة ووضّح السبب." },
      practice: {
        situation: { en: "Yousef is organising a team day at a hotel. A week before, the hotel says the main hall is no longer free, but the rooms and catering are still booked.", ar: "ينظّم يوسف يومًا للفريق في أحد الفنادق. وقبل الموعد بأسبوع يبلغه الفندق أن القاعة الرئيسية لم تعد متاحة، لكن الغرف والضيافة لا تزال محجوزة." },
        question: { en: "What's the sensible response?", ar: "ما التصرّف المعقول؟" },
        options: [
          { text: { en: "Cancel the day and plan it again next quarter, when the hotel can offer the full booking as it was agreed.", ar: "يلغي اليوم ويخطط له من جديد في الربع القادم، حين يستطيع الفندق تقديم الحجز كاملًا كما اتُّفق عليه." }, correct: false, why: { en: "It throws away the whole plan when only one part is affected.", ar: "هذا يتخلى عن الخطة كلها مع أن التأثر يقتصر على جزء واحد." } },
          { text: { en: "Keep the plan as it is and hope the hall frees up.", ar: "يُبقي الخطة كما هي ويأمل أن تصبح القاعة متاحة." }, correct: false, why: { en: "It acknowledges the news but changes nothing.", ar: "هذا يقرّ بالخبر لكنه لا يغيّر شيئًا." } },
          { text: { en: "Keep the rooms and catering, and find another space for the main sessions.", ar: "يُبقي على الغرف والضيافة، ويبحث عن مكان آخر للجلسات الرئيسية." }, correct: true, why: { en: "It updates only the part the news affects.", ar: "هذا يعدّل الجزء الذي مسّه الخبر وحده." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Mid-campaign, a colleague forwards a social media post claiming your main competitor is about to slash prices. Your manager, Rana, wants to cut yours tomorrow.", ar: "في منتصف الحملة يرسل إليك زميل منشورًا على وسائل التواصل يزعم أن منافسكم الرئيسي على وشك تخفيض أسعاره تخفيضًا كبيرًا. وتريد مديرتك رنا أن تخفّضوا أسعاركم غدًا." },
      question: { en: "What should you do?", ar: "ماذا ينبغي أن تفعل؟" },
      options: [
        { text: { en: "Cut prices tomorrow as Rana wants; if the competitor moves first, waiting even a few days could cost you loyal customers.", ar: "تخفّض الأسعار غدًا كما تريد رنا، فإن سبقكم المنافس فقد يكلّفكم انتظار أيام قليلة عملاء أوفياء." }, correct: false, why: { en: "It's decisive, but it acts on a post nobody has checked.", ar: "هذا تصرّف حاسم، لكنه يستند إلى منشور لم يتحقق منه أحد." } },
        { text: { en: "Ignore the post and carry on with the campaign; rumours like this spread all the time and are usually wrong.", ar: "تتجاهل المنشور وتمضي في الحملة، فالشائعات من هذا النوع تنتشر كل يوم وأغلبها خاطئ." }, correct: false, why: { en: "It dismisses something that could matter without checking it.", ar: "هذا يستبعد أمرًا قد يكون مهمًا دون أن يتحقق منه." } },
        { text: { en: "Check it fast with sales and the competitor's own channels, and have a response ready to launch if it's true.", ar: "تتحقّق منه سريعًا مع فريق المبيعات وفي قنوات المنافس الرسمية، وتُعدّ ردًا جاهزًا إن صحّ." }, correct: true, why: { en: "It checks reliability first without losing time if the news turns out to be real.", ar: "هذا يتحقّق من الموثوقية أولًا، دون أن يضيع الوقت إن تبيّن أن الخبر صحيح." } },
      ],
    },
    advanced: {
      situation: { en: "Three months into rolling out a new scheduling system across your clinics, one pilot site reports nurses spending longer on admin than before. Other sites are fine, and leadership has announced the system publicly.", ar: "بعد ثلاثة أشهر من تعميم نظام جديد للجدولة في عياداتكم، يفيد أحد المواقع التجريبية بأن الممرضين صاروا يقضون في الأعمال الإدارية وقتًا أطول من ذي قبل. أما المواقع الأخرى فلا مشكلة فيها، وكانت الإدارة العليا قد أعلنت النظام على الملأ." },
      question: { en: "What's the best move?", ar: "ما أفضل تصرّف؟" },
      options: [
        { text: { en: "Pause the rollout at every clinic until the problem is fully understood, so no other site runs into the same trouble.", ar: "توقف التعميم في كل العيادات حتى تُفهم المشكلة فهمًا كاملًا، كي لا يتعثر موقع آخر بالطريقة نفسها." }, correct: false, why: { en: "It halts the whole plan when the evidence points to one site.", ar: "هذا يوقف الخطة كلها، مع أن الأدلة تشير إلى موقع واحد." } },
        { text: { en: "Visit the pilot site to see what slows the nurses, fix what's local, and tell leadership plainly what changed and why.", ar: "تزور الموقع التجريبي لترى ما يبطئ الممرضين، وتعالج ما يخصّه، وتشرح للإدارة ما تغيّر ولماذا." }, correct: true, why: { en: "It checks the evidence first-hand, updates in proportion and explains the change openly.", ar: "هذا يتحقّق من الأدلة مباشرة، ويعدّل بقدرها، ويشرح التغيير بشفافية." } },
        { text: { en: "Carry on as announced; one site's complaints don't outweigh the rest, and a public reversal would damage trust in the project.", ar: "تمضي كما أُعلن، فشكاوى موقع واحد لا ترجح على البقية، والتراجع العلني سيهزّ الثقة بالمشروع." }, correct: false, why: { en: "It protects the public commitment but ignores evidence that may spread to other sites.", ar: "هذا يحمي الالتزام المعلن، لكنه يتجاهل أدلة قد تمتد إلى مواقع أخرى." } },
      ],
    },
  },
  {
    skill: "adaptability.composure-under-pressure",
    lesson: {
      id: "adaptability.composure-under-pressure",
      title: { en: "Think clearly when it's urgent", ar: "فكّر بوضوح حين يشتد الضغط" },
      goals: ["focus", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Composure under pressure", ar: "الاتزان تحت الضغط" }, title: { en: "Pressure makes you fast. It also makes you skip the one check that would have saved you.", ar: "الضغط يجعلك أسرع، لكنه يدفعك أيضًا إلى تخطي الفحص الوحيد الذي كان سينقذك." } },
        { kind: "steps", title: { en: "When everything feels urgent", ar: "حين يبدو كل شيء عاجلًا" }, steps: [
          { en: "Stop for one minute and list what's happening.", ar: "توقّف دقيقة واحدة ودوّن ما يحدث." },
          { en: "Split it: what must happen now, and what can wait.", ar: "قسّمه: ما يجب فعله الآن، وما يمكن تأجيله." },
          { en: "Do the most urgent first, but keep the key checks.", ar: "ابدأ بالأكثر إلحاحًا، لكن أبقِ على الفحوص الأساسية." },
          { en: "Tell people calmly what you're doing and when they'll hear next.", ar: "أخبر المعنيين بهدوء بما تفعله، ومتى يصلهم الخبر التالي." },
        ] },
        { kind: "script", title: { en: "A calm voice in a crisis", ar: "صوت هادئ في الأزمة" }, lines: [
          { who: "them", text: { en: "The payroll file failed and salaries are due tomorrow! What do we do?", ar: "فشل إرسال ملف الرواتب، والرواتب مستحقة غدًا! ماذا نفعل؟" } },
          { who: "you", text: { en: "First we resend the file for everyone not yet paid. That's the urgent part.", ar: "أولًا نعيد إرسال الملف لكل من لم يتسلّم راتبه بعد، فهذا هو الجزء العاجل." } },
          { who: "them", text: { en: "Should we skip the bank's check to save time?", ar: "هل نتخطى تدقيق البنك لنوفّر الوقت؟" } },
          { who: "you", text: { en: "No, the check stays; it takes ten minutes. I'll update everyone at two.", ar: "لا، يبقى التدقيق، فهو يستغرق عشر دقائق. وسأُطلع الجميع على المستجدات في الثانية." } },
        ] },
        { kind: "rule", text: { en: "Under pressure, cut the extras, never the checks.", ar: "تحت الضغط تخلَّ عن الكماليات، لا عن الفحوص." } },
        { kind: "apply", title: { en: "Prepare before it happens", ar: "استعدّ قبل أن يحدث" }, body: { en: "Pick one thing in your work that could go wrong under time pressure. Write down now the checks you'd never skip and who you'd update first.", ar: "اختر أمرًا في عملك قد يسوء تحت ضغط الوقت، واكتب الآن الفحوص التي لن تتخطاها أبدًا، ومن ستُطلعه على المستجدات أولًا." } },
      ],
      takeaway: { en: "Under pressure, split what's urgent from what can wait, deal with the urgent first, keep the key checks and keep people calmly informed.", ar: "تحت الضغط افصل العاجل عمّا يحتمل التأجيل، وابدأ بالعاجل، وأبقِ على الفحوص الأساسية، وأطلع الآخرين على المستجدات بهدوء." },
      practice: {
        situation: { en: "An hour before a client presentation, Amal finds a wrong figure on one slide, the projector won't connect, and an unrelated email asks for a quick reply.", ar: "قبل عرض أمام عميل بساعة، تكتشف أمل رقمًا خاطئًا في إحدى الشرائح، ويرفض جهاز العرض الاتصال، وتصلها رسالة لا علاقة لها بالعرض تطلب ردًا سريعًا." },
        question: { en: "Which plan keeps her priorities straight?", ar: "أي خطة تحافظ على ترتيب أولوياتها؟" },
        options: [
          { text: { en: "Fix the figure, sort out the projector, and answer the email after the meeting.", ar: "تصحّح الرقم، وتحلّ مشكلة جهاز العرض، وترد على الرسالة بعد الاجتماع." }, correct: true, why: { en: "She handles what the presentation needs first and parks what can wait.", ar: "تعالج ما يحتاج إليه العرض أولًا، وتؤجّل ما يحتمل الانتظار." } },
          { text: { en: "Answer the email first since it takes a minute, then turn to the slide and the projector with a clear head.", ar: "ترد على الرسالة أولًا لأنها لن تستغرق سوى دقيقة، ثم تلتفت إلى الشريحة وجهاز العرض بذهن صافٍ." }, correct: false, why: { en: "Starting with the easy, non-urgent task eats into time the presentation needs.", ar: "البدء بالمهمة السهلة غير العاجلة يقتطع من وقت يحتاج إليه العرض." } },
          { text: { en: "Go through every slide again to make sure there are no other wrong figures, before anything else.", ar: "تراجع الشرائح كلها من جديد لتتأكد من خلوّها من أي رقم خاطئ آخر، قبل أي شيء." }, correct: false, why: { en: "Checking every slide first eats the hour and leaves the projector unsolved.", ar: "مراجعة كل الشرائح أولًا تستهلك الساعة، وتترك مشكلة جهاز العرض بلا حل." } },
        ],
      },
    },
    proficient: {
      situation: { en: "A shipment of medical supplies is late, and a hospital client needs it by morning. Your warehouse team suggests skipping the usual count to load the truck faster.", ar: "تأخرت شحنة من المستلزمات الطبية، ويحتاج إليها مستشفى من عملائكم قبل الصباح. ويقترح فريق المستودع تخطي الجرد المعتاد لتحميل الشاحنة أسرع." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Skip the count this once and check the order with the hospital on arrival; their deadline matters most tonight.", ar: "تتخطى الجرد هذه المرة وتراجع الطلب مع المستشفى عند وصول الشاحنة، فموعدهم هو الأهم الليلة." }, correct: false, why: { en: "It meets the deadline, but checking on arrival is too late to fix a wrong or short delivery.", ar: "هذا يلتزم بالموعد، لكن المراجعة عند الوصول تأتي بعد فوات أوان إصلاح شحنة خاطئة أو ناقصة." } },
        { text: { en: "Put more people on loading and count as you load, so the check stays and the truck leaves on time.", ar: "تضيف أشخاصًا للتحميل وتجري الجرد في أثنائه، فيبقى الفحص وتنطلق الشاحنة في موعدها." }, correct: true, why: { en: "It deals with the urgent problem without giving up the quality check.", ar: "هذا يعالج المسألة العاجلة دون التخلي عن ضابط الجودة." } },
        { text: { en: "Tell the hospital the delivery will be late, because rushing causes mistakes.", ar: "تخبر المستشفى بأن التسليم سيتأخر، لأن الاستعجال يسبب الأخطاء." }, correct: false, why: { en: "It's careful, but it gives up on an urgent need that could still be met.", ar: "هذا تصرّف حذر، لكنه يتخلى عن حاجة عاجلة كان يمكن تلبيتها." } },
      ],
    },
    advanced: {
      situation: { en: "On day one of your restaurant group's delivery service, orders flood in, two went to the wrong address, the kitchen and drivers are blaming each other, and the owner keeps calling for news.", ar: "في اليوم الأول لخدمة التوصيل في مجموعة المطاعم التي تعمل فيها، تنهال الطلبات، ويصل طلبان إلى عنوان خاطئ، ويتبادل المطبخ والسائقون اللوم، والمالك لا يكفّ عن الاتصال ليعرف ما يجري." },
      question: { en: "What's your best first move?", ar: "ما أفضل خطوة أولى؟" },
      options: [
        { text: { en: "Hold a two-minute huddle: one address check before every handover, one driver fixes the two wrong orders. Then update the owner.", ar: "تجمع الفريق دقيقتين: مراجعة العنوان قبل كل تسليم، وسائق يعالج الطلبين الخاطئين. ثم تُطلع المالك على الوضع." }, correct: true, why: { en: "Short, clear steps steady the team, keep a quality check in place and keep the owner informed.", ar: "الخطوات القصيرة الواضحة تهدّئ الفريق، وتُبقي على ضابط الجودة، وتُطلع المالك على ما يجري." } },
        { text: { en: "Stop taking new orders for the rest of the day, apologise to customers, and restart tomorrow once the process is fixed.", ar: "توقف استقبال الطلبات الجديدة بقية اليوم، وتعتذر للعملاء المتضررين، وتستأنف العمل غدًا بعد إصلاح الإجراءات." }, correct: false, why: { en: "It ends the mistakes by ending the service, which hurts customers and the launch.", ar: "هذا ينهي الأخطاء بإنهاء الخدمة نفسها، فيضرّ بالعملاء وبالإطلاق." } },
        { text: { en: "Drive the two wrong orders out yourself so those customers are looked after, and let the kitchen and drivers cool down while you're away.", ar: "توصل الطلبين الخاطئين بنفسك ليحظى هذان العميلان بالاهتمام، وتترك المطبخ والسائقين يهدؤون في غيابك." }, correct: false, why: { en: "It fixes two orders but leaves the team, the cause and the owner unattended.", ar: "هذا يعالج طلبين، لكنه يترك الفريق والسبب والمالك بلا متابعة." } },
      ],
    },
  },
  {
    skill: "adaptability.comfort-with-ambiguity",
    lesson: {
      id: "adaptability.comfort-with-ambiguity",
      title: { en: "Move without the full picture", ar: "تقدّم دون أن تكتمل الصورة" },
      goals: ["decide"],
      roles: ["founder", "student"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Comfort with ambiguity", ar: "التعامل مع الغموض" }, title: { en: "Waiting for perfect instructions wastes time. Guessing in silence wastes more. There's a third way.", ar: "انتظار التعليمات الكاملة يضيّع الوقت، والتخمين الصامت يضيّع أكثر منه. وهناك طريق ثالث." } },
        { kind: "idea", title: { en: "Say your reading out loud", ar: "صرّح بفهمك" }, body: { en: "When a task is unclear, write down how you understand it and act on that. Now anyone can correct you early, before the work is built on the wrong idea.", ar: "حين تكون المهمة غير واضحة، اكتب كيف فهمتها وامضِ على أساس هذا الفهم. عندها يستطيع أي أحد أن يصحّحك مبكرًا، قبل أن يُبنى العمل على فكرة خاطئة." } },
        { kind: "contrast", title: { en: "Silent guess, or stated assumption", ar: "تخمين صامت أم افتراض معلن" }, avoid: { en: "Building the whole training plan on a private guess about who it's for.", ar: "أن تبني خطة التدريب كلها على تخمين لم تُطلع عليه أحدًا بشأن الفئة المستهدفة." }, instead: { en: "\"I'm assuming this is for new supervisors, not all staff. I'll draft one module and check it with you.\"", ar: "«أفترض أنها للمشرفين الجدد لا لجميع الموظفين. سأُعدّ وحدة واحدة وأراجعها معك»." } },
        { kind: "script", title: { en: "Small steps, the right question", ar: "خطوات صغيرة وسؤال في محلّه" }, lines: [
          { who: "them", text: { en: "We're losing customers. Can you look into it?", ar: "نخسر عملاءنا، فهل يمكنك أن تبحث في الأمر؟" } },
          { who: "you", text: { en: "I'll take it as: why do customers leave in their first year, and what could we try? Is that right?", ar: "سأفهم المهمة هكذا: لماذا يغادرنا العملاء في سنتهم الأولى، وما الذي يمكن أن نجرّبه؟ هل هذا صحيح؟" } },
          { who: "them", text: { en: "Mostly. Focus on business clients.", ar: "إلى حد كبير. ركّز على عملاء الشركات." } },
          { who: "you", text: { en: "Then I'll call five who left this year and bring back what I hear within a week.", ar: "إذن سأتصل بخمسة ممن غادروا هذا العام، وأعود إليك بما سمعته خلال أسبوع." } },
        ] },
        { kind: "apply", title: { en: "On your next fuzzy task", ar: "في مهمتك الغامضة القادمة" }, body: { en: "Write one sentence that starts \"I'm assuming…\" and send it to whoever set the task. Then take one small step you could easily undo while you wait.", ar: "اكتب جملة واحدة تبدأ بعبارة «أفترض أن…» وأرسلها إلى من كلّفك بالمهمة، ثم اتخذ خطوة صغيرة يسهل التراجع عنها ريثما يصلك الرد." } },
      ],
      takeaway: { en: "When things are unclear, state your reading, move on it in small steps you can undo, and ask the right person about the unknowns that matter most.", ar: "حين يغيب الوضوح، صرّح بفهمك، وامضِ وفقه بخطوات صغيرة يمكن التراجع عنها، واسأل الشخص المناسب عن أهم المجهولات." },
      practice: {
        situation: { en: "Your manager, Khalid, asks you to \"tidy up the supplier list\", then leaves for a week of meetings abroad.", ar: "يطلب منك مديرك خالد أن «ترتّب قائمة الموردين»، ثم يسافر لحضور اجتماعات تستغرق أسبوعًا." },
        question: { en: "Which response handles the unclear request best?", ar: "أي تصرّف يتعامل مع الطلب غير الواضح على أفضل وجه؟" },
        options: [
          { text: { en: "Leave the list alone until Khalid is back, then ask him exactly what he meant, so nothing is changed the wrong way.", ar: "تترك القائمة كما هي حتى يعود خالد، ثم تسأله عمّا يقصده بالضبط، كي لا يتغيّر فيها شيء على نحو خاطئ." }, correct: false, why: { en: "It stops at the lack of clarity and loses a week.", ar: "هذا يتوقف عند غياب الوضوح، ويضيّع أسبوعًا." } },
          { text: { en: "Delete the suppliers you think you no longer use and merge the duplicates, so the list is clean when he returns.", ar: "تحذف الموردين الذين تظن أنكم لم تعودوا تتعاملون معهم وتدمج المكرر، لتكون القائمة نظيفة حين يعود." }, correct: false, why: { en: "It acts on an unstated guess, and deleting is hard to undo.", ar: "هذا يمضي وفق تخمين غير معلن، والحذف يصعب التراجع عنه." } },
          { text: { en: "Message him your reading: remove duplicates, update contacts, flag inactive suppliers without deleting. Then start.", ar: "تراسله بما فهمته: حذف المكرر، وتحديث جهات الاتصال، وتمييز الموردين غير النشطين دون حذفهم. ثم تبدأ." }, correct: true, why: { en: "It states a reasonable reading, gets moving and leaves room to be corrected.", ar: "هذا يصرّح بفهم معقول، ويبدأ العمل، ويترك مجالًا للتصحيح." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You've joined a new team, and your role overlaps with a colleague, Mona. No one has said who owns client reports, and one is due to a client at the end of the week.", ar: "انضممت إلى فريق جديد، ويتداخل دورك مع دور زميلتك منى. ولم يحدد أحد من المسؤول عن تقارير العملاء، وأحدها مستحق لعميل في نهاية الأسبوع." },
      question: { en: "What's the best move?", ar: "ما أفضل تصرّف؟" },
      options: [
        { text: { en: "Write the report quietly yourself so at least it gets done, then sort out who owns reports once the deadline has passed.", ar: "تكتب التقرير بنفسك بهدوء حتى يُنجز على الأقل، ثم تحسم مسألة المسؤولية عن التقارير بعد انقضاء الموعد." }, correct: false, why: { en: "It's proactive, but it rests on an unstated assumption, and you may duplicate Mona's work.", ar: "هذا تصرّف مبادر، لكنه يقوم على افتراض غير معلن، وقد تكرر عمل منى." } },
        { text: { en: "Tell Mona and your manager you'll do this week's report unless she has it, and ask who should own reports from now on.", ar: "تخبر منى ومديرك أنك ستتولى تقرير هذا الأسبوع ما لم تكن بدأته، وتسأل من يتولى التقارير مستقبلًا." }, correct: true, why: { en: "It states your assumption, keeps the deadline safe and raises the question that needs settling.", ar: "هذا يعلن افتراضك، ويحمي الموعد، ويطرح السؤال الذي يجب حسمه." } },
        { text: { en: "Leave it to Mona: she's been on the team longer, probably knows what this client expects, and may already have started.", ar: "تتركه لمنى، فهي في الفريق منذ مدة أطول، وأعلم على الأرجح بما يتوقعه هذا العميل، وربما بدأت فيه." }, correct: false, why: { en: "It's another silent guess, and the report may fall between you.", ar: "هذا تخمين صامت آخر، وقد يضيع التقرير بينكما." } },
      ],
    },
    advanced: {
      situation: { en: "You're asked to launch a staff wellbeing programme. Leadership hasn't set a budget or goals, HR and Finance drop conflicting hints, and the CEO wants to hear something next month.", ar: "كُلّفت بإطلاق برنامج لرفاه الموظفين. لم تحدد الإدارة ميزانية ولا أهدافًا، وتلمّح الموارد البشرية والمالية إلى أمور متعارضة، ويريد الرئيس التنفيذي أن يسمع شيئًا الشهر القادم." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Wait until leadership agrees a budget and goals, so you don't waste effort on a plan that may be thrown out.", ar: "تنتظر حتى تتفق الإدارة على الميزانية والأهداف، كي لا تهدر جهدًا في خطة قد تُلغى." }, correct: false, why: { en: "It feels safe, but it stalls, and you'll have nothing to show next month.", ar: "تصرّف يبدو آمنًا، لكنه يعطّل العمل، ولن يكون لديك ما تعرضه الشهر القادم." } },
        { text: { en: "Design the full programme on your best guess, with a budget and goals, so the CEO sees something complete and polished next month.", ar: "تصمّم البرنامج كاملًا وفق أفضل تخمين لديك، بميزانية وأهداف، ليرى الرئيس التنفيذي الشهر القادم شيئًا مكتملًا ومتقنًا." }, correct: false, why: { en: "It looks impressive, but it's a large bet on assumptions nobody has checked.", ar: "يبدو مبهرًا، لكنه رهان كبير على افتراضات لم يتحقق منها أحد." } },
        { text: { en: "Run a cheap pilot, like a short survey and one trial session, and ask the CEO the key question: what should this achieve?", ar: "تجرّب شيئًا صغيرًا، كاستبيان قصير وجلسة تجريبية، وتسأل الرئيس التنفيذي: ما الذي ينبغي أن يحققه البرنامج؟" }, correct: true, why: { en: "Small, reversible steps produce real information while the key unknown is settled with the right person.", ar: "الخطوات الصغيرة القابلة للتراجع تُنتج معلومات حقيقية، فيما يُحسم المجهول الأهم مع الشخص المناسب." } },
      ],
    },
  },
];
