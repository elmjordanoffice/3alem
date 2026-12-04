import type { Book } from "../types";

/**
 * Ideas from Jocko Willink and Leif Babin's "Extreme Ownership" (2015),
 * explained in our own words.
 */
export const extremeOwnership: Book = {
  id: "extreme-ownership",
  title: { en: "Extreme Ownership", ar: "المسؤولية المطلقة" },
  author: "Jocko Willink, Leif Babin",
  year: 2015,
  topic: "lead",
  tone: "blue",
  icon: "shield",
  tagline: { en: "Battlefield lessons in owning every result", ar: "دروس من ميدان المعركة في تحمّل مسؤولية كل نتيجة" },
  bigIdea: {
    en: "A leader owns everything in their world: every result, every mistake, every gap in training. When leaders stop blaming others and take ownership, their teams follow the example, and problems actually get solved.",
    ar: "القائد مسؤول عن كل شيء في نطاقه: كل نتيجة، وكل خطأ، وكل نقص في التدريب. وحين يكفّ القادة عن لوم الآخرين ويتحملون المسؤولية، يقتدي بهم فريقهم، وتُحل المشكلات فعلًا.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Great leaders blame no one: not the team, not the boss, not bad luck.", ar: "القائد العظيم لا يلوم أحدًا: لا فريقه، ولا مديره، ولا سوء الحظ." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلفان" }, body: { en: "Jocko Willink and Leif Babin led US Navy SEAL units in Ramadi during the Iraq war. Afterwards they began teaching the same principles to companies.", ar: "قاد جوكو ويلينك وليف بابين وحدات من القوات الخاصة في البحرية الأمريكية في مدينة الرمادي خلال حرب العراق، ثم بدآ يعلّمان المبادئ نفسها للشركات." } },
    { kind: "idea", title: { en: "Where it starts", ar: "من أين تبدأ" }, body: { en: "After a chaotic operation in which friendly units fired on each other, Willink could have blamed many people. He told his commanders the fault was his. Their trust in him grew.", ar: "بعد عملية فوضوية أطلقت فيها وحدات صديقة النار بعضها على بعض، كان بوسع ويلينك أن يلوم كثيرين، لكنه أخبر قادته بأن الخطأ خطؤه. فازدادت ثقتهم به." } },
    { kind: "steps", title: { en: "The core ideas", ar: "الأفكار الأساسية" }, steps: [
      { en: "Own every outcome in your world.", ar: "تحمّل مسؤولية كل نتيجة في نطاقك." },
      { en: "The standard is whatever you tolerate.", ar: "المعيار هو ما تتسامح معه." },
      { en: "When everything is urgent, pick one thing and act.", ar: "حين يصبح كل شيء عاجلًا، اختر أمرًا واحدًا وتحرّك." },
      { en: "Explain the why, then let people decide.", ar: "اشرح السبب، ثم دع الناس يقررون." },
    ] },
    { kind: "rule", text: { en: "Blame feels good for a minute. Ownership fixes the problem.", ar: "اللوم يريحك دقيقة، أما تحمّل المسؤولية فيحل المشكلة." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Own it, no bad teams, prioritise and execute, explain the why, and lead up the chain. Scroll to learn each one, then try it in practice.", ar: "تحمّل المسؤولية، ولا فرق سيئة، ورتّب الأولويات ونفّذ، واشرح السبب، وقُد مديرك أيضًا. تابع التصفح لتتعلم كلًّا منها، ثم جربه في التمرين." } },
  ],
  lessons: [
    {
      id: "extreme-ownership.own-it",
      title: { en: "Own everything in your world", ar: "تحمّل مسؤولية كل ما في نطاقك" },
      goals: ["lead", "career"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Extreme ownership", ar: "المسؤولية المطلقة" }, title: { en: "When something goes wrong on your watch, there's no one else to blame. Not even partly.", ar: "حين يقع خطأ في نطاق مسؤوليتك، فلا أحد غيرك يُلام، ولا حتى جزئيًا." } },
        { kind: "idea", title: { en: "What it means", ar: "ماذا تعني" }, body: { en: "If your team missed the target, you trained them, briefed them and set the plan. Owning it isn't self-punishment. It's the fastest way to find what to fix.", ar: "إذا أخفق فريقك في بلوغ الهدف، فأنت من درّبه وأطلعه على المهمة ووضع الخطة. وتحمّل المسؤولية ليس جلدًا للذات، بل أسرع طريق لمعرفة ما يجب إصلاحه." } },
        { kind: "script", title: { en: "In the debrief", ar: "في مراجعة ما بعد الإطلاق" }, lines: [
          { who: "them", text: { en: "The launch slipped because design delivered late and testing missed bugs.", ar: "تأخر الإطلاق لأن فريق التصميم سلّم متأخرًا وفريق الاختبار لم يكتشف الأخطاء." } },
          { who: "you", text: { en: "That's on me. I didn't make the priorities clear or check in early enough. Here's what I'll change for the next release.", ar: "هذا خطئي. لم أوضّح الأولويات ولم أتابع مبكرًا بما يكفي. وهذا ما سأغيّره في الإصدار القادم." } },
        ] },
        { kind: "rule", text: { en: "Blame protects your ego. Ownership protects the mission.", ar: "اللوم يحمي غرورك، والمسؤولية تحمي المهمة." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Think of one problem you've been blaming on someone else. Write down what you could have done differently, and do one of those things this week.", ar: "فكّر في مشكلة كنت تلقي لومها على غيرك، واكتب ما كان بوسعك أن تفعله بطريقة مختلفة، ثم نفّذ أمرًا واحدًا منه هذا الأسبوع." } },
      ],
      takeaway: { en: "Take full ownership of every result in your world. It earns trust and shows you what to fix.", ar: "تحمّل المسؤولية كاملة عن كل نتيجة في نطاقك، فهذا يكسبك الثقة ويريك ما يجب إصلاحه." },
      practice: {
        situation: { en: "Faisal's team lost a major client after a string of late deliveries. His director asks him what happened.", ar: "خسر فريق فيصل عميلًا كبيرًا بعد سلسلة من التأخيرات في التسليم، ويسأله مديره عمّا حدث." },
        question: { en: "Which answer shows ownership?", ar: "أي إجابة تُظهر تحمّل المسؤولية؟" },
        options: [
          { text: { en: "\"This is on me. I didn't flag our capacity problem early or reset the client's expectations. Here's my plan so it doesn't happen again.\"", ar: "«هذه مسؤوليتي. لم أنبّه مبكرًا إلى ضيق طاقتنا، ولم أُعِد ضبط توقعات العميل. وهذه خطتي كي لا يتكرر ذلك»." }, correct: true, why: { en: "He owns his part fully and moves straight to fixing it, which builds his director's trust.", ar: "يتحمل دوره كاملًا وينتقل مباشرة إلى الحل، وهذا يبني ثقة مديره به." } },
          { text: { en: "\"Two people on my team kept missing their deadlines.\"", ar: "«شخصان في فريقي كانا يتأخران عن مواعيدهما باستمرار»." }, correct: false, why: { en: "Blaming the team ignores that he's the one who leads, trains and supports them.", ar: "لوم الفريق يتجاهل أنه هو من يقوده ويدرّبه ويدعمه." } },
          { text: { en: "\"The client was very demanding. They changed the scope four times, and we still delivered most of it.\"", ar: "«كان العميل كثير المطالب، وغيّر نطاق العمل أربع مرات، ومع ذلك سلّمنا معظمه»." }, correct: false, why: { en: "It may be true, but managing a demanding client was still his job.", ar: "قد يكون هذا صحيحًا، لكن إدارة العميل كثير المطالب كانت من صميم عمله." } },
        ],
      },
    },
    {
      id: "extreme-ownership.no-bad-teams",
      title: { en: "No bad teams, only bad leaders", ar: "لا فرق سيئة، بل قادة سيئون" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Leaders set the level", ar: "القائد يحدد المستوى" }, title: { en: "Give the worst team the best leader, and watch the worst team rise.", ar: "امنح أسوأ فريق أفضل قائد، وراقبه وهو يرتقي." } },
        { kind: "idea", title: { en: "The boat crew story", ar: "قصة طواقم القوارب" }, body: { en: "In SEAL training, instructors swapped the leaders of the best and worst boat crews. With its new leader, the worst crew soon started winning races. Same people, different leadership.", ar: "في تدريب القوات الخاصة، بدّل المدربون قائدَي أفضل طاقم قارب وأسوئه. ومع قائده الجديد، سرعان ما بدأ أسوأ الطواقم يفوز بالسباقات. الأشخاص أنفسهم، والقيادة مختلفة." } },
        { kind: "rule", text: { en: "Your real standard is what you let slide, not what you say.", ar: "معيارك الحقيقي هو ما تسمح بمروره، لا ما تقوله." } },
        { kind: "steps", title: { en: "Raise the standard", ar: "ارفع المعيار" }, steps: [
          { en: "Decide what \"good\" looks like, and say it clearly.", ar: "حدد معنى «الجيد»، وقله بوضوح." },
          { en: "Don't let work below it pass, even when you're busy.", ar: "لا تمرّر عملًا دونه، حتى حين تكون مشغولًا." },
          { en: "Explain why the standard matters, so the team holds it themselves.", ar: "اشرح لماذا يهم هذا المعيار، ليحافظ عليه الفريق بنفسه." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Name one thing your team does below standard that you've let slide. Raise it calmly at your next check-in, and explain why it matters.", ar: "سمِّ أمرًا واحدًا يؤديه فريقك دون المعيار وتغاضيت عنه، واطرحه بهدوء في لقاء المتابعة القادم، واشرح لماذا يهم." } },
      ],
      takeaway: { en: "A team's performance reflects its leader. The standard isn't what you say; it's what you accept.", ar: "أداء الفريق مرآة لقائده، والمعيار ليس ما تقوله بل ما تقبل به." },
      practice: {
        situation: { en: "Rania takes over a support team known as the weakest in the company. Responses are slow and quality is patchy.", ar: "تتسلّم رانيا فريق دعم معروفًا بأنه الأضعف في الشركة، فالاستجابة بطيئة والجودة متذبذبة." },
        question: { en: "What should she do first?", ar: "ما أول ما تفعله؟" },
        options: [
          { text: { en: "Ask HR to replace the three weakest performers as soon as possible, so the rest see she means business.", ar: "تطلب من الموارد البشرية استبدال أضعف ثلاثة موظفين في أسرع وقت، ليدرك الباقون أنها جادة." }, correct: false, why: { en: "It assumes the people are the problem before she has tested her own leadership.", ar: "يفترض أن المشكلة في الأشخاص قبل أن تختبر قيادتها هي." } },
          { text: { en: "Accept that the team is weak, and lower its response and quality targets for now to protect morale.", ar: "تتقبّل ضعف الفريق، وتخفض أهدافه في سرعة الاستجابة والجودة مؤقتًا حفاظًا على المعنويات." }, correct: false, why: { en: "Lowering the bar tells the team that poor work is acceptable.", ar: "خفض المعيار يخبر الفريق بأن العمل الضعيف مقبول." } },
          { text: { en: "Set a clear standard, explain why it matters to customers, and stop passing work below it.", ar: "تضع معيارًا واضحًا، وتشرح أهميته للعملاء، وتتوقف عن تمرير أي عمل دونه." }, correct: true, why: { en: "Teams rise to what their leader expects and enforces; that's where change starts.", ar: "ترتقي الفرق إلى ما يتوقعه قائدها ويحرص على تطبيقه، ومن هنا يبدأ التغيير." } },
        ],
      },
    },
    {
      id: "extreme-ownership.prioritize-execute",
      title: { en: "Prioritise and execute", ar: "رتّب الأولويات ونفّذ" },
      goals: ["lead", "decide", "focus"],
      roles: ["manager", "founder", "engineer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Prioritise and execute", ar: "رتّب ونفّذ" }, title: { en: "When ten problems hit at once, trying to solve them all at once means solving none.", ar: "حين تداهمك عشر مشكلات معًا، فمحاولة حلها كلها دفعة واحدة تعني ألا تحل أيًّا منها." } },
        { kind: "steps", title: { en: "How to do it under pressure", ar: "كيف تفعل ذلك تحت الضغط" }, steps: [
          { en: "Pause, and step back from the details for a moment.", ar: "توقف، وابتعد عن التفاصيل لحظة." },
          { en: "Pick the single highest-priority problem.", ar: "اختر المشكلة الأعلى أولوية." },
          { en: "Tell the team clearly, and put everyone's effort on it.", ar: "أبلغ الفريق بوضوح، ووجّه جهد الجميع إليها." },
          { en: "When it's handled, move to the next one.", ar: "وحين تنتهي منها، انتقل إلى التالية." },
        ] },
        { kind: "contrast", title: { en: "One fire, not every fire", ar: "حريق واحد لا كل الحرائق" }, avoid: { en: "Splitting the team across every fire, so none of them goes out.", ar: "توزيع الفريق على كل الحرائق، فلا يُطفأ أيٌّ منها." }, instead: { en: "Putting the team on the one fire that, once out, makes the others easier.", ar: "توجيه الفريق إلى الحريق الذي إن أُطفئ سهُل إطفاء البقية." } },
        { kind: "rule", text: { en: "Relax, look around, make a call.", ar: "اهدأ، وانظر حولك، ثم اتخذ قرارك." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "When your list feels impossible today, circle the one task that unblocks the most others. Work only on that until it's done.", ar: "حين تبدو قائمتك اليوم مستحيلة، ضع دائرة حول المهمة التي تفتح الطريق لأكبر عدد من غيرها، ولا تعمل إلا عليها حتى تنجزها." } },
      ],
      takeaway: { en: "Under pressure, don't attack everything at once. Pick the top priority, focus the team on it, then move to the next.", ar: "تحت الضغط لا تهاجم كل شيء دفعة واحدة. اختر الأولوية القصوى، ووجّه الفريق إليها، ثم انتقل إلى التالية." },
      practice: {
        situation: { en: "On launch day, Huda's team faces a payment bug, a slow homepage, three angry client emails and a press request. Everyone is jumping between them.", ar: "في يوم الإطلاق، يواجه فريق هدى خللًا في الدفع، وبطئًا في الصفحة الرئيسية، وثلاث رسائل غاضبة من العملاء، وطلبًا صحفيًا. والجميع يتنقل بينها." },
        question: { en: "What should Huda do?", ar: "ماذا تفعل هدى؟" },
        options: [
          { text: { en: "Assign one person to each of the four problems, so everything moves at once and nothing sits waiting.", ar: "تكلّف شخصًا بكل مشكلة من المشكلات الأربع، لتتقدم كلها في آن واحد ولا يبقى شيء معلّقًا." }, correct: false, why: { en: "Spreading thin means the most critical problem gets a fraction of the effort it needs.", ar: "توزيع الجهد يعني أن المشكلة الأخطر لا تنال إلا جزءًا مما تحتاج إليه." } },
          { text: { en: "Pause, name the payment bug as priority one, focus the team on it, then work down the list.", ar: "تتوقف لحظة، وتعلن خلل الدفع أولوية قصوى، وتوجّه الفريق إليه، ثم تنتقل إلى ما يليه." }, correct: true, why: { en: "The payment bug blocks revenue on every sale; fixing it first is the clearest win.", ar: "خلل الدفع يعطّل الإيرادات في كل عملية بيع، وإصلاحه أولًا هو المكسب الأوضح." } },
          { text: { en: "Answer the angry clients first, since they're the loudest.", ar: "ترد على العملاء الغاضبين أولًا لأنهم الأعلى صوتًا." }, correct: false, why: { en: "Loudest isn't most important, and the payment bug may be what's fuelling their anger.", ar: "الأعلى صوتًا ليس الأهم، وربما كان خلل الدفع هو ما يغذّي غضبهم." } },
        ],
      },
    },
    {
      id: "extreme-ownership.explain-the-why",
      title: { en: "Explain the why, then let go", ar: "اشرح السبب ثم أفسح المجال" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Decentralised command", ar: "القيادة اللامركزية" }, title: { en: "If your team can only act when you're in the room, you haven't led them. You've just directed them.", ar: "إن كان فريقك لا يتحرك إلا في حضورك، فأنت لم تقده، بل وجّهته فقط." } },
        { kind: "idea", title: { en: "Intent beats instructions", ar: "الغاية قبل التعليمات" }, body: { en: "When people understand the purpose behind a task and the limits they work within, they can make good calls when plans change, without waiting for you.", ar: "حين يفهم الناس الغاية من المهمة والحدود التي يعملون ضمنها، يستطيعون اتخاذ قرارات صائبة حين تتغير الخطط، دون أن ينتظروك." } },
        { kind: "contrast", title: { en: "Brief the why, not just the what", ar: "اشرح «لماذا» لا «ماذا» فقط" }, avoid: { en: "\"Send the client the revised quote by Thursday.\"", ar: "«أرسل العرض المعدّل إلى العميل قبل الخميس»." }, instead: { en: "\"We want this client for the long run. Send a revised quote by Thursday; you decide the terms, within ten percent.\"", ar: "«نريد هذا العميل على المدى الطويل. أرسل العرض المعدّل قبل الخميس، والشروط متروكة لك في حدود عشرة في المئة»." } },
        { kind: "steps", title: { en: "What makes it work", ar: "ما الذي يُنجحها" }, steps: [
          { en: "Keep the plan simple enough for anyone to repeat it back.", ar: "اجعل الخطة بسيطة بحيث يستطيع أي فرد أن يعيدها بكلماته." },
          { en: "Believe in the mission yourself first, then explain it.", ar: "اقتنع بالمهمة أنت أولًا، ثم اشرحها." },
          { en: "Set clear limits, then let people decide inside them.", ar: "ضع حدودًا واضحة، ثم دع الناس يقررون ضمنها." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Next time you delegate, add one sentence on why the task matters and one on what they can decide without asking you.", ar: "حين تفوّض مهمة في المرة القادمة، أضف جملة عن سبب أهميتها، وجملة عمّا يستطيع صاحبها أن يقرره دون الرجوع إليك." } },
      ],
      takeaway: { en: "Explain the purpose and the limits, keep the plan simple, and trust people to decide. Teams that know why can act without you.", ar: "اشرح الغاية والحدود، وأبقِ الخطة بسيطة، وثق بالناس ليقرروا. الفريق الذي يعرف «لماذا» يتحرك من دونك." },
      practice: {
        situation: { en: "Sara's team keeps messaging her for approval on small client decisions, even while she's travelling. Work stalls whenever she's offline.", ar: "يواصل فريق سارة مراسلتها لطلب موافقتها على قرارات صغيرة تخص العملاء، حتى وهي في سفر، فيتوقف العمل كلما انقطع اتصالها." },
        question: { en: "What will fix this best?", ar: "ما أفضل حل لذلك؟" },
        options: [
          { text: { en: "Explain the goals behind client decisions, set clear limits, and let the team decide within them.", ar: "تشرح الغاية من قرارات العملاء، وتضع حدودًا واضحة، وتترك للفريق أن يقرر ضمنها." }, correct: true, why: { en: "When people understand the intent and the boundaries, they can act without waiting for her.", ar: "حين يفهم الناس الغاية والحدود، يستطيعون التصرف دون انتظارها." } },
          { text: { en: "Reply faster, even on holiday, so the team is never blocked.", ar: "ترد بسرعة أكبر، حتى في إجازتها، كي لا يتعطل الفريق أبدًا." }, correct: false, why: { en: "It keeps every decision with her and wears her out.", ar: "هذا يُبقي كل القرارات في يدها ويستنزفها." } },
          { text: { en: "Write a detailed rulebook covering every possible client situation, from refunds to deadline extensions.", ar: "تكتب دليلًا مفصّلًا يغطي كل موقف ممكن مع العملاء، من استرداد المبالغ إلى تمديد المواعيد." }, correct: false, why: { en: "No rulebook covers everything; without the why, people freeze when a case isn't listed.", ar: "لا دليل يغطي كل شيء، ومن دون معرفة السبب يتجمد الناس أمام أي حالة غير مذكورة." } },
        ],
      },
    },
    {
      id: "extreme-ownership.lead-up",
      title: { en: "Lead up the chain", ar: "قُد مديرك أيضًا" },
      goals: ["lead", "career", "communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Leading up the chain", ar: "القيادة نحو الأعلى" }, title: { en: "If your boss isn't giving you what you need, that's your problem to solve, not theirs.", ar: "إن لم يمنحك مديرك ما تحتاج إليه، فهذه مشكلتك أنت لتحلها، لا مشكلته." } },
        { kind: "idea", title: { en: "Why it's on you", ar: "لماذا تقع عليك" }, body: { en: "Your boss sees a bigger picture, with less detail about your work. If a decision from above seems wrong, you probably haven't explained your situation well enough.", ar: "يرى مديرك الصورة الأكبر بتفاصيل أقل عن عملك. فإذا بدا لك قرار من الأعلى خاطئًا، فالأرجح أنك لم تشرح وضعك بما يكفي." } },
        { kind: "contrast", title: { en: "Blame up or lead up", ar: "أتلوم من فوقك أم تقوده؟" }, avoid: { en: "\"Management has no idea what's happening on the ground.\"", ar: "«الإدارة لا تعرف ما يحدث على أرض الواقع»." }, instead: { en: "\"What does my manager need to see to understand this? I'll bring it, clearly, this week.\"", ar: "«ما الذي يحتاج مديري إلى رؤيته ليفهم الوضع؟ سأقدّمه له بوضوح هذا الأسبوع»." } },
        { kind: "script", title: { en: "Asking for support", ar: "عند طلب الدعم" }, lines: [
          { who: "you", text: { en: "I know you're balancing budgets across teams. Can I show you what this delay is costing us with customers?", ar: "أعرف أنك توازن الميزانيات بين الفرق. هل أريك ما يكلّفنا هذا التأخير مع العملاء؟" } },
          { who: "them", text: { en: "Go ahead. I didn't know it was hitting renewals.", ar: "تفضّل. لم أكن أعلم أنه يؤثر في تجديد العقود." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick one decision from above that frustrates you. Ask what your manager might not know, and send a short, clear update with the missing facts.", ar: "اختر قرارًا من الأعلى يزعجك، واسأل نفسك عمّا قد لا يعرفه مديرك، ثم أرسل إليه تحديثًا قصيرًا وواضحًا يتضمن الحقائق الناقصة." } },
      ],
      takeaway: { en: "Don't blame your boss; lead them. Give them the context they're missing, and respect the bigger picture they see.", ar: "لا تلُم مديرك، بل قُده: قدّم له السياق الذي ينقصه، واحترم الصورة الأكبر التي يراها." },
      practice: {
        situation: { en: "Majed's request for two more engineers was turned down. His team is overloaded, and he's tempted to complain to colleagues that leadership doesn't care.", ar: "رُفض طلب ماجد تعيين مهندسَين إضافيين، وفريقه مثقل بالعمل، وهو يميل إلى الشكوى لزملائه من أن الإدارة لا تهتم." },
        question: { en: "What does leading up look like here?", ar: "كيف تبدو القيادة نحو الأعلى هنا؟" },
        options: [
          { text: { en: "Accept the decision and ask the team to work longer hours.", ar: "يقبل القرار ويطلب من الفريق العمل ساعات أطول." }, correct: false, why: { en: "It hides the real problem from leadership and burns out the team.", ar: "هذا يخفي المشكلة الحقيقية عن الإدارة ويستنزف الفريق." } },
          { text: { en: "Tell his team honestly that leadership said no, so they know he fought for them.", ar: "يخبر فريقه بصراحة أن الإدارة رفضت طلبهم، ليعرفوا أنه دافع عنهم." }, correct: false, why: { en: "Passing the blame upward splits the team from leadership and solves nothing.", ar: "إلقاء اللوم على الأعلى يفرّق بين الفريق والإدارة ولا يحل شيئًا." } },
          { text: { en: "Ask what his director needed to see, then come back with clear data on delays, risks and options.", ar: "يسأل عمّا كان مديره يحتاج إلى رؤيته، ثم يعود ببيانات واضحة عن التأخيرات والمخاطر والخيارات." }, correct: true, why: { en: "He owns the failure to persuade and gives his boss what's needed to decide well.", ar: "يتحمل مسؤولية إخفاقه في الإقناع، ويمنح مديره ما يلزمه ليقرر جيدًا." } },
        ],
      },
    },
  ],
};
