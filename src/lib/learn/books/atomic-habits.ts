import type { Book } from "../types";

/**
 * Ideas from James Clear's "Atomic Habits" (2018), explained in our own
 * words: systems over goals, identity, habit stacking, environment design
 * and the two-minute rule.
 */
export const atomicHabits: Book = {
  id: "atomic-habits",
  title: { en: "Atomic Habits", ar: "العادات الذرية" },
  author: "James Clear",
  year: 2018,
  topic: "habits",
  tone: "coral",
  icon: "repeat",
  tagline: { en: "Small habits that add up to big change", ar: "عادات صغيرة تتراكم لتصنع تغييرًا كبيرًا" },
  bigIdea: {
    en: "Lasting change comes from small habits repeated until they compound, not from bursts of motivation. Clear shows how to build good habits and break bad ones by shaping your identity, your surroundings and the four steps every habit follows.",
    ar: "التغيير الدائم يأتي من عادات صغيرة تتكرر حتى تتراكم، لا من دفعات الحماس. ويبيّن كلير كيف تبني العادات الجيدة وتتخلص من السيئة عبر تشكيل هويتك ومحيطك والمراحل الأربع التي تمر بها كل عادة.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "You don't need huge willpower. You need better systems, built from tiny habits.", ar: "لا تحتاج إلى إرادة جبارة، بل إلى أنظمة أفضل تبنيها من عادات صغيرة." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "James Clear writes about habits and getting better. After a serious injury at school, he rebuilt his life through small, steady habits, then turned what he learned into a practical method.", ar: "يكتب جيمس كلير عن العادات وتطوير الذات. بعد إصابة خطيرة في أيام الدراسة، أعاد بناء حياته بعادات صغيرة ثابتة، ثم حوّل ما تعلمه إلى منهج عملي." } },
    { kind: "steps", title: { en: "The four laws of behaviour change", ar: "القوانين الأربعة لتغيير السلوك" }, steps: [
      { en: "Make it obvious.", ar: "اجعلها واضحة." },
      { en: "Make it attractive.", ar: "اجعلها جذابة." },
      { en: "Make it easy.", ar: "اجعلها سهلة." },
      { en: "Make it satisfying.", ar: "اجعلها مُرضية." },
    ] },
    { kind: "rule", text: { en: "To break a bad habit, flip the laws: invisible, unattractive, hard, unsatisfying.", ar: "لتتخلص من عادة سيئة، اعكس القوانين: اجعلها خفية ومنفّرة وصعبة وغير مُرضية." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Systems over goals, habits built on identity, habit stacking, designing your space and the two-minute rule. Scroll on to learn each one, then try it in practice.", ar: "الأنظمة قبل الأهداف، والعادات المبنية على الهوية، وربط العادات، وتصميم محيطك، وقاعدة الدقيقتين. تابع التصفح لتتعلم كلًّا منها، ثم جرّبه في التمرين." } },
  ],
  lessons: [
    {
      id: "atomic-habits.systems-over-goals",
      title: { en: "Fix the system, not the goal", ar: "أصلح النظام لا الهدف" },
      goals: ["habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Systems over goals", ar: "الأنظمة قبل الأهداف" }, title: { en: "Winners and losers often share the same goals. What differs is their daily system.", ar: "كثيرًا ما يتشارك الفائزون والخاسرون الأهداف نفسها، والفرق في أنظمتهم اليومية." } },
        { kind: "idea", title: { en: "Goals set direction. Systems make progress.", ar: "الأهداف تحدد الاتجاه، والأنظمة تصنع التقدم" }, body: { en: "Clear argues that a goal is the result you want, while a system is the set of small daily actions that gets you there. Improve the system a little at a time, even by one percent, and the results follow.", ar: "يرى كلير أن الهدف هو النتيجة التي تريدها، أما النظام فمجموعة الأفعال اليومية الصغيرة التي توصلك إليها. حسّن النظام قليلًا كل مرة، ولو بنسبة واحد في المئة، وستتبعه النتائج." } },
        { kind: "contrast", title: { en: "From target to routine", ar: "من الهدف إلى الروتين" }, avoid: { en: "\"I want to close more deals this quarter.\"", ar: "«أريد أن أغلق صفقات أكثر هذا الربع»." }, instead: { en: "\"Every morning I call three past clients before I open email.\"", ar: "«كل صباح أتصل بثلاثة عملاء سابقين قبل أن أفتح بريدي»." } },
        { kind: "idea", title: { en: "Why tiny gains feel useless at first", ar: "لماذا تبدو المكاسب الصغيرة بلا جدوى في البداية" }, body: { en: "Small improvements stay invisible for weeks, so people give up. Clear compares it to ice that won't melt until the temperature crosses one point: the earlier warming wasn't wasted, it was building up.", ar: "تبقى التحسينات الصغيرة غير مرئية لأسابيع، فيستسلم الناس. ويشبّه كلير ذلك بالجليد الذي لا يذوب حتى تتجاوز الحرارة نقطة معينة، فالدفء السابق لم يضع، بل كان يتراكم." } },
        { kind: "rule", text: { en: "Care about the result, but work on the routine.", ar: "اهتم بالنتيجة، لكن اعمل على الروتين." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Take one goal you have at work. Write down the smallest daily action that would move it forward, and do it today. Judge yourself on the action, not the result.", ar: "خذ هدفًا واحدًا لديك في العمل، واكتب أصغر فعل يومي يدفعه إلى الأمام، ثم نفّذه اليوم. حاسب نفسك على الفعل لا على النتيجة." } },
      ],
      takeaway: { en: "Goals tell you where to go; systems get you there. Improve your daily routine a little at a time and let the gains add up.", ar: "الأهداف تخبرك إلى أين تذهب، والأنظمة توصلك. حسّن روتينك اليومي قليلًا كل مرة، ودع المكاسب تتراكم." },
      practice: {
        situation: { en: "Khalid wants to finish the quarterly report early this time. Like last quarter, he plans to block a whole weekend and do it in one go.", ar: "يريد خالد أن ينجز التقرير الفصلي مبكرًا هذه المرة، وهو يخطط كما في الربع الماضي لحجز عطلة نهاية أسبوع كاملة لإنجازه دفعة واحدة." },
        question: { en: "What would Clear suggest instead?", ar: "ماذا كان كلير سيقترح بدلًا من ذلك؟" },
        options: [
          { text: { en: "Write a small section every day after his morning coffee, starting now.", ar: "يكتب جزءًا صغيرًا كل يوم بعد قهوة الصباح، بدءًا من الآن." }, correct: true, why: { en: "A small daily system makes progress steady and doesn't depend on one heroic weekend.", ar: "النظام اليومي الصغير يجعل التقدم ثابتًا، ولا يعتمد على عطلة بطولية واحدة." } },
          { text: { en: "Set a more ambitious goal, like finishing a full week early, so he feels more motivated.", ar: "يضع هدفًا أكثر طموحًا، كأن ينهي التقرير قبل موعده بأسبوع كامل، ليشعر بحماس أكبر." }, correct: false, why: { en: "A bigger goal doesn't change what he does each day, and that's what decides the result.", ar: "الهدف الأكبر لا يغيّر ما يفعله كل يوم، وهذا ما يحدد النتيجة." } },
          { text: { en: "Keep the weekend plan, but promise himself a reward, like a day off, if he finishes on time.", ar: "يبقي خطة عطلة نهاية الأسبوع، ويعد نفسه بمكافأة، كيوم إجازة، إن أنهى العمل في موعده." }, correct: false, why: { en: "A reward helps a little, but the system that failed last time stays the same.", ar: "المكافأة تساعد قليلًا، لكن النظام الذي فشل في المرة الماضية يبقى كما هو." } },
        ],
      },
    },
    {
      id: "atomic-habits.identity",
      title: { en: "Habits start with who you are", ar: "العادات تبدأ بمن تكون" },
      goals: ["habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Identity-based habits", ar: "عادات مبنية على الهوية" }, title: { en: "\"I'm trying to be on time\" and \"I'm a punctual person\" lead to very different weeks.", ar: "«أحاول الالتزام بالمواعيد» و«أنا شخص منضبط في مواعيده» تقودان إلى أسبوعين مختلفين تمامًا." } },
        { kind: "idea", title: { en: "Every action is a vote", ar: "كل فعل صوت" }, body: { en: "Clear suggests starting with the person you want to become, not the result you want. Each time you act like that person, you cast a vote for that identity, and the habit starts to feel like you.", ar: "يقترح كلير أن تبدأ بالشخص الذي تريد أن تكونه، لا بالنتيجة التي تريدها. فكلما تصرفت مثل هذا الشخص أدليت بصوت لصالح هذه الهوية، وصارت العادة تشبهك." } },
        { kind: "steps", title: { en: "Two steps", ar: "خطوتان" }, steps: [
          { en: "Decide who you want to be: \"I'm someone who comes prepared.\"", ar: "قرّر من تريد أن تكون: «أنا شخص يأتي مستعدًا»." },
          { en: "Prove it with small wins: five minutes of prep before each meeting.", ar: "أثبت ذلك بانتصارات صغيرة: خمس دقائق من التحضير قبل كل اجتماع." },
        ] },
        { kind: "script", title: { en: "Saying no like it's who you are", ar: "الرفض بلغة الهوية" }, lines: [
          { who: "them", text: { en: "There's kunafa in the kitchen to celebrate Bader's promotion. Come!", ar: "في المطبخ كنافة احتفالًا بترقية بدر، تعال!" } },
          { who: "you", text: { en: "I'll come and congratulate him. I'm just not a sweets person on workdays.", ar: "سآتي لأهنئه، لكنني لست ممن يأكلون الحلويات في أيام العمل." } },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Finish the sentence \"I'm the kind of person who…\" for one habit you want. Then do one tiny thing today that proves it.", ar: "أكمل جملة «أنا من النوع الذي…» لعادة واحدة تريدها، ثم افعل اليوم شيئًا صغيرًا يثبت ذلك." } },
      ],
      takeaway: { en: "Lasting habits come from identity. Decide who you want to be, then prove it to yourself with small, repeated actions.", ar: "العادات الدائمة تنبع من الهوية. قرّر من تريد أن تكون، ثم أثبت ذلك لنفسك بأفعال صغيرة متكررة." },
      practice: {
        situation: { en: "Noura wants to get better at speaking in public. Yet she keeps telling colleagues, \"I'm terrible at presentations, but I'm trying.\"", ar: "تريد نورة أن تتحسن في التحدث أمام الجمهور، لكنها تقول لزملائها دائمًا: «أنا سيئة في العروض، لكنني أحاول»." },
        question: { en: "According to Clear, what change would help her most?", ar: "وفق كلير، أي تغيير يفيدها أكثر؟" },
        options: [
          { text: { en: "Wait until she feels confident, then volunteer for a big presentation to prove she can do it.", ar: "تنتظر حتى تشعر بالثقة، ثم تتطوع لتقديم عرض كبير تثبت به أنها قادرة عليه." }, correct: false, why: { en: "Confidence usually follows action. Waiting for it delays the very votes that build it.", ar: "الثقة تأتي غالبًا بعد الفعل، وانتظارها يؤخر الأصوات التي تبنيها." } },
          { text: { en: "Set a goal to win the company's best-presenter award.", ar: "تضع هدفًا للفوز بجائزة أفضل مقدّم في الشركة." }, correct: false, why: { en: "An outcome goal doesn't change how she sees herself or what she does each week.", ar: "هدف النتيجة لا يغيّر نظرتها إلى نفسها ولا ما تفعله كل أسبوع." } },
          { text: { en: "See herself as someone who shares ideas, and speak up once in every meeting.", ar: "ترى نفسها شخصًا يشارك أفكاره، وتتحدث مرة واحدة في كل اجتماع." }, correct: true, why: { en: "A new identity, backed by small repeated actions, is what makes the habit stick.", ar: "الهوية الجديدة المدعومة بأفعال صغيرة متكررة هي ما يجعل العادة راسخة." } },
        ],
      },
    },
    {
      id: "atomic-habits.habit-stacking",
      title: { en: "Stack it on a habit you have", ar: "اربطها بعادة لديك" },
      goals: ["habits"],
      roles: [],
      minutes: 1,
      slides: [
        { kind: "cover", kicker: { en: "Habit stacking", ar: "ربط العادات" }, title: { en: "The best trigger for a new habit is one you already do every day.", ar: "أفضل محفز لعادة جديدة عادة تمارسها كل يوم أصلًا." } },
        { kind: "contrast", title: { en: "Swap the wish for a plan", ar: "استبدل الأمنية بخطة" }, avoid: { en: "\"I'll read more this year.\" No time, no place, no trigger.", ar: "«سأقرأ أكثر هذا العام». لا وقت ولا مكان ولا محفز." }, instead: { en: "\"After I sit down on the metro, I'll read one page.\" The old habit cues the new one.", ar: "«بعد أن أجلس في المترو، سأقرأ صفحة واحدة». العادة القديمة تستدعي الجديدة." } },
        { kind: "idea", title: { en: "Why stacking works", ar: "لماذا ينجح الربط" }, body: { en: "Clear's first law is to make a habit obvious. Your day is already full of habits you never forget. Tie a new one to one of them, and it inherits a clear time and place.", ar: "القانون الأول عند كلير أن تجعل العادة واضحة. ويومك مليء أصلًا بعادات راسخة لا تنساها أبدًا، فاربط العادة الجديدة بإحداها لترث منها وقتًا ومكانًا واضحين." } },
        { kind: "steps", title: { en: "\"After I…, I will…\" at work", ar: "«بعد أن… سأفعل…» في العمل" }, steps: [
          { en: "After I pour my morning coffee, I'll write my top three tasks.", ar: "بعد أن أسكب قهوة الصباح، سأكتب أهم ثلاث مهام لديّ." },
          { en: "After I end a client call, I'll send a two-line summary.", ar: "بعد أن أنهي مكالمة مع عميل، سأرسل ملخصًا من سطرين." },
          { en: "After I close my laptop, I'll clear my desk.", ar: "بعد أن أغلق حاسوبي، سأرتب مكتبي." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "List three things you do every workday without thinking. Attach one small new habit to one of them, write the sentence down, and stick it where you'll see it.", ar: "اكتب ثلاثة أشياء تفعلها كل يوم عمل دون تفكير، واربط عادة جديدة صغيرة بواحد منها. اكتب الجملة وألصقها حيث تراها." } },
      ],
      takeaway: { en: "Anchor each new habit to something you already do. \"After I…, I will…\" turns a vague intention into a clear plan.", ar: "اربط كل عادة جديدة بشيء تفعله أصلًا، فالخطة التي تبدأ بـ«بعد أن…» تحوّل النية المبهمة إلى موعد واضح." },
      practice: {
        situation: { en: "Mostafa, a team lead in Cairo, keeps forgetting to give his team feedback. He has already promised himself three times to \"do it more often\".", ar: "ينسى مصطفى، قائد الفريق في القاهرة، تقديم الملاحظات لفريقه باستمرار، وقد وعد نفسه ثلاث مرات أن «يفعل ذلك أكثر»." },
        question: { en: "Which plan is most likely to stick?", ar: "أي خطة يرجح أن تصمد؟" },
        options: [
          { text: { en: "Promise himself again, but really mean it this time.", ar: "يعد نفسه مرة أخرى، لكن بجدية هذه المرة." }, correct: false, why: { en: "Intentions without a cue tend to fade, however sincere they are.", ar: "النوايا التي لا ترتبط بإشارة تتلاشى غالبًا مهما كانت صادقة." } },
          { text: { en: "\"After our Sunday stand-up, I'll give one person specific feedback.\"", ar: "«بعد اجتماعنا القصير صباح الأحد، سأقدّم ملاحظة محددة لشخص واحد»." }, correct: true, why: { en: "Tying the habit to an existing routine gives it a clear time and trigger.", ar: "ربط العادة بروتين قائم يمنحها وقتًا ومحفزًا واضحين." } },
          { text: { en: "Set a quarterly goal to give every team member detailed written feedback before reviews.", ar: "يضع هدفًا فصليًا لتقديم ملاحظات مكتوبة ومفصلة لكل عضو في الفريق قبل التقييمات." }, correct: false, why: { en: "A distant goal has no daily trigger, so it's easy to put off until the deadline.", ar: "الهدف البعيد لا محفز يوميًا له، فيسهل تأجيله حتى الموعد النهائي." } },
        ],
      },
    },
    {
      id: "atomic-habits.environment",
      title: { en: "Design your space", ar: "صمّم محيطك" },
      goals: ["habits", "focus"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Environment design", ar: "تصميم البيئة" }, title: { en: "Willpower loses to a phone left on the desk.", ar: "قوة الإرادة تخسر أمام هاتف متروك على المكتب." } },
        { kind: "idea", title: { en: "Self-control is often setup", ar: "الانضباط غالبًا مسألة ترتيب" }, body: { en: "Clear notes that people with strong self-control often just face fewer temptations. They shape their space so good habits are obvious and easy, and bad ones are hidden and hard.", ar: "يلاحظ كلير أن أصحاب الانضباط القوي كثيرًا ما يواجهون إغراءات أقل فحسب، إذ يرتبون محيطهم بحيث تكون العادات الجيدة واضحة وسهلة، والسيئة مخفية وصعبة." } },
        { kind: "contrast", title: { en: "Change the room, not your resolve", ar: "غيّر المكان لا عزيمتك" }, avoid: { en: "Telling yourself to stop checking your phone while it buzzes beside your keyboard.", ar: "أن تطلب من نفسك التوقف عن تفقد هاتفك وهو يهتز بجوار لوحة المفاتيح." }, instead: { en: "Putting the phone in a drawer and leaving the project file open on your screen.", ar: "أن تضع الهاتف في درج، وتترك ملف المشروع مفتوحًا على شاشتك." } },
        { kind: "steps", title: { en: "Two directions", ar: "اتجاهان" }, steps: [
          { en: "For good habits: make the cue visible and the first step easy.", ar: "للعادات الجيدة: اجعل الإشارة ظاهرة والخطوة الأولى سهلة." },
          { en: "For bad habits: hide the cue and add friction.", ar: "للعادات السيئة: أخفِ الإشارة وأضف عائقًا." },
          { en: "Give each space one job: the desk for work, the sofa for rest.", ar: "خصّص لكل مكان وظيفة واحدة: المكتب للعمل، والأريكة للراحة." },
        ] },
        { kind: "rule", text: { en: "Make the right thing the easy thing.", ar: "اجعل الصواب هو الأسهل." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Look at your desk. Remove one cue for a habit you want to drop, and add one cue for a habit you want to build, like a notebook open at today's priorities.", ar: "انظر إلى مكتبك. أزل إشارة لعادة تريد تركها، وضع إشارة لعادة تريد بناءها، كدفتر مفتوح على أولويات اليوم." } },
      ],
      takeaway: { en: "Don't rely on willpower. Shape your surroundings so good habits are obvious and easy, and bad ones are out of sight and hard.", ar: "لا تعتمد على قوة الإرادة. رتّب محيطك بحيث تكون العادات الجيدة واضحة وسهلة، والسيئة بعيدة عن النظر وصعبة." },
      practice: {
        situation: { en: "Huda works from home and keeps losing her mornings to the TV, which sits right next to the dining table she uses as a desk.", ar: "تعمل هدى من المنزل، وتهدر صباحاتها باستمرار أمام التلفاز القريب من طاولة الطعام التي تستخدمها مكتبًا." },
        question: { en: "What would Clear suggest first?", ar: "ماذا كان كلير سيقترح أولًا؟" },
        options: [
          { text: { en: "Move her work to another corner, facing away from the TV, with the remote put away.", ar: "تنقل عملها إلى ركن آخر تدير فيه ظهرها للتلفاز، وتخبئ جهاز التحكم." }, correct: true, why: { en: "Changing the space removes the cue and adds friction, so focus no longer depends on willpower.", ar: "تغيير المكان يزيل الإشارة ويضيف عائقًا، فلا يعود التركيز رهنًا بقوة الإرادة." } },
          { text: { en: "Promise herself to be more disciplined every morning.", ar: "تعد نفسها بأن تكون أكثر انضباطًا كل صباح." }, correct: false, why: { en: "Relying on willpower while the temptation stays in view usually fails.", ar: "الاعتماد على الإرادة والإغراء أمام عينيها يفشل غالبًا." } },
          { text: { en: "Reward herself with fifteen minutes of TV whenever she works for a full hour.", ar: "تكافئ نفسها بربع ساعة أمام التلفاز كلما عملت ساعة كاملة." }, correct: false, why: { en: "A reward can help, but the cue still sits beside her all morning.", ar: "المكافأة قد تساعد، لكن الإشارة تبقى بجوارها طوال الصباح." } },
        ],
      },
    },
    {
      id: "atomic-habits.two-minute-rule",
      title: { en: "Start with two minutes", ar: "ابدأ بدقيقتين" },
      goals: ["habits"],
      roles: ["student"],
      minutes: 1,
      slides: [
        { kind: "cover", kicker: { en: "The two-minute rule", ar: "قاعدة الدقيقتين" }, title: { en: "Want to read more? Start by reading one page.", ar: "تريد أن تقرأ أكثر؟ ابدأ بقراءة صفحة واحدة." } },
        { kind: "idea", title: { en: "Master showing up", ar: "أتقن الحضور أولًا" }, body: { en: "Clear's rule: shrink a new habit until it takes two minutes or less. The point isn't the two minutes; it's becoming someone who shows up every day. You can't improve a habit that doesn't exist yet.", ar: "قاعدة كلير: صغّر العادة الجديدة حتى لا تستغرق أكثر من دقيقتين. والغاية ليست الدقيقتين في ذاتهما، بل أن تصبح شخصًا يحضر كل يوم، فلا يمكنك تحسين عادة لم توجد بعد." } },
        { kind: "steps", title: { en: "Shrink it", ar: "صغّرها" }, steps: [
          { en: "\"Write the report\" becomes \"write the first line\".", ar: "«اكتب التقرير» تصبح «اكتب السطر الأول»." },
          { en: "\"Exercise every day\" becomes \"put on my trainers\".", ar: "«مارس الرياضة كل يوم» تصبح «ارتدِ حذاءك الرياضي»." },
          { en: "\"Learn a new tool\" becomes \"open it and try one feature\".", ar: "«تعلّم أداة جديدة» تصبح «افتحها وجرّب ميزة واحدة»." },
        ] },
        { kind: "rule", text: { en: "Never miss twice: one off day is normal, a second starts a new pattern.", ar: "لا تفوّت مرتين: يوم متعثر أمر طبيعي، والثاني يبدأ نمطًا جديدًا." } },
        { kind: "apply", title: { en: "Do it now", ar: "افعلها الآن" }, body: { en: "Pick a habit you keep postponing. Shrink it to a two-minute version and do it right now. Do it again tomorrow, and grow it only once showing up feels automatic.", ar: "اختر عادة تؤجلها دائمًا، وصغّرها إلى نسخة تستغرق دقيقتين، ونفّذها الآن. كرّرها غدًا، ولا تكبّرها إلا حين يصبح الحضور تلقائيًا." } },
      ],
      takeaway: { en: "Make a new habit so small it takes two minutes. Show up every day first; improve it later.", ar: "اجعل العادة الجديدة صغيرة بحيث لا تستغرق أكثر من دقيقتين. احضر كل يوم أولًا، وحسّنها لاحقًا." },
      practice: {
        situation: { en: "Aya wants to learn data analysis. She planned an hour of study every evening, but two weeks later she has skipped most days.", ar: "تريد آية أن تتعلم تحليل البيانات، فخططت لساعة دراسة كل مساء، لكنها بعد أسبوعين تخطّت معظم الأيام." },
        question: { en: "What would the two-minute rule suggest?", ar: "ماذا تقترح قاعدة الدقيقتين؟" },
        options: [
          { text: { en: "Double down: two hours at the weekend to make up for the evenings she missed.", ar: "تضاعف الجهد: ساعتان في عطلة نهاية الأسبوع لتعويض الأمسيات التي فاتتها." }, correct: false, why: { en: "Longer sessions make the habit even harder to start, which is the problem in the first place.", ar: "الجلسات الأطول تزيد صعوبة البدء بالعادة، وهذه هي المشكلة أصلًا." } },
          { text: { en: "Drop it until she has more free time.", ar: "تتوقف حتى يتوفر لها وقت فراغ أكبر." }, correct: false, why: { en: "Waiting for free time rarely works, so the habit never gets a chance to form.", ar: "انتظار وقت الفراغ نادرًا ما ينجح، فلا تُمنح العادة فرصة لتتكوّن." } },
          { text: { en: "Open the course and do one short exercise every evening, then build up.", ar: "تفتح الدورة وتحل تمرينًا قصيرًا واحدًا كل مساء، ثم تزيد تدريجيًا." }, correct: true, why: { en: "A tiny daily version builds the routine first. She can extend it once it's automatic.", ar: "النسخة اليومية الصغيرة تبني الروتين أولًا، ويمكنها توسيعها حين يصبح تلقائيًا." } },
        ],
      },
    },
  ],
};
