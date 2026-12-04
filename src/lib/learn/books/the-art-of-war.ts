import type { Book } from "../types";

/**
 * Ideas from Sun Tzu's "The Art of War" (c. 5th century BC), explained in our
 * own words and read as strategy for working life: preparation, avoiding
 * needless conflict, adapting, and leading people well.
 */
export const artOfWar: Book = {
  id: "the-art-of-war",
  title: { en: "The Art of War", ar: "فن الحرب" },
  author: "Sun Tzu",
  year: -500,
  published: { en: "c. 5th century BC", ar: "نحو القرن الخامس قبل الميلاد" },
  topic: "career",
  tone: "amber",
  icon: "swords",
  tagline: { en: "Ancient strategy for winning without needless battles", ar: "استراتيجية قديمة للفوز دون معارك لا داعي لها" },
  bigIdea: {
    en: "Sun Tzu treats conflict as costly and a last resort. The skilled strategist wins by knowing himself and the other side, preparing until the outcome is clear and adapting like water. The best victory needs no battle at all.",
    ar: "يرى صن تزو أن الصراع باهظ الكلفة وأنه آخر الحلول. فالاستراتيجي البارع ينتصر بمعرفة نفسه وخصمه، وبالاستعداد حتى تتضح النتيجة، وبالتكيّف كما يتكيّف الماء. وأفضل انتصار هو الذي لا يحتاج إلى معركة أصلًا.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "A 2,500-year-old book about war that keeps advising you not to fight.", ar: "كتاب عن الحرب عمره ألفان وخمسمئة عام، لا يكفّ عن نصحك بألّا تقاتل." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Tradition credits Sun Tzu, a general in ancient China; historians still debate the details. Its thirteen short chapters were studied by commanders for centuries, and today by executives and coaches too.", ar: "تنسبه الرواية التقليدية إلى صن تزو، القائد العسكري في الصين القديمة، وما زال المؤرخون يختلفون في التفاصيل. درس القادة فصوله الثلاثة عشر القصيرة قرونًا، ويدرسها اليوم المديرون والمدربون أيضًا." } },
    { kind: "steps", title: { en: "Its core moves", ar: "أفكاره الأساسية" }, steps: [
      { en: "Know yourself and the other side.", ar: "اعرف نفسك واعرف خصمك." },
      { en: "Win before the battle, through preparation.", ar: "انتصر قبل المعركة بالاستعداد." },
      { en: "Avoid strength, strike weakness and adapt like water.", ar: "تجنّب مواطن القوة، واقصد مواطن الضعف، وتكيّف كالماء." },
    ] },
    { kind: "rule", text: { en: "Winning without fighting is the highest skill.", ar: "أن تنتصر دون قتال هو أعلى درجات المهارة." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Knowing both sides, winning before you start, winning without a fight, being like water and leading with care and discipline. Read them as tools for work, not for war.", ar: "معرفة الطرفين، والفوز قبل البدء، والانتصار دون صراع، والتكيّف كالماء، والقيادة بالرعاية والانضباط. اقرأها على أنها أدوات للعمل لا للحرب." } },
  ],
  lessons: [
    {
      id: "the-art-of-war.know-both-sides",
      title: { en: "Know them and know yourself", ar: "اعرف الآخر واعرف نفسك" },
      goals: ["decide", "career"],
      roles: ["sales", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Know both sides", ar: "اعرف الطرفين" }, title: { en: "You can't plan a winning move if you can only see half the board.", ar: "لا يمكنك التخطيط لخطوة رابحة وأنت لا ترى إلا نصف الرقعة." } },
        { kind: "idea", title: { en: "Sun Tzu's best-known idea", ar: "أشهر أفكار صن تزو" }, body: { en: "Know both the other side and yourself, and you can face any contest with confidence. Know only yourself, and you'll lose about as often as you win. Know neither, and you'll lose almost every time.", ar: "إن عرفت الطرف الآخر وعرفت نفسك خضت أي مواجهة بثقة. وإن عرفت نفسك وحدها فكل نصر يقابله إخفاق. وإن جهلت الاثنين خسرت في كل مرة تقريبًا." } },
        { kind: "steps", title: { en: "Before any important meeting", ar: "قبل أي اجتماع مهم" }, steps: [
          { en: "Them: what do they want, what worries them, who do they answer to?", ar: "عنهم: ماذا يريدون؟ وممّ يقلقون؟ ومن يحاسبهم؟" },
          { en: "You: what are your real strengths, your limits and your walk-away point?", ar: "عنك: ما نقاط قوتك الحقيقية؟ وما حدودك؟ ومتى تنسحب؟" },
          { en: "Ask someone honest to check how you rated yourself.", ar: "اطلب من شخص صريح أن يراجع تقييمك لنفسك." },
        ] },
        { kind: "contrast", title: { en: "The half people skip", ar: "النصف الذي يغفله الناس" }, avoid: { en: "Researching the client for hours, then promising a deadline your team can't meet.", ar: "أن تقضي ساعات في دراسة العميل، ثم تعده بموعد لا يقدر فريقك على الالتزام به." }, instead: { en: "Checking your team's real capacity before the meeting, so every promise is one you can keep.", ar: "أن تتحقق من قدرة فريقك الفعلية قبل الاجتماع، فلا تقطع إلا وعدًا تستطيع الوفاء به." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Before your next important meeting, write three lines about the other side and three about yourself. Notice which list was harder to write.", ar: "قبل اجتماعك المهم القادم، اكتب ثلاثة أسطر عن الطرف الآخر وثلاثة عن نفسك، ولاحظ أي القائمتين كانت أصعب." } },
      ],
      takeaway: { en: "Study the other side, and be just as honest about yourself. Knowing only one of them is how good plans fail.", ar: "ادرس الطرف الآخر، وكن صادقًا مع نفسك بالقدر نفسه، فمعرفة أحدهما دون الآخر هي ما يُفشل الخطط الجيدة." },
      practice: {
        situation: { en: "Noura is pitching her agency's services to a large retail chain next week. She has studied their brand and past campaigns in depth.", ar: "تعرض نورة خدمات وكالتها على سلسلة متاجر كبرى الأسبوع القادم، وقد درست العلامة التجارية للسلسلة وحملاتها السابقة بعمق." },
        question: { en: "What is she most likely missing?", ar: "ما الذي يُرجَّح أنها أغفلته؟" },
        options: [
          { text: { en: "More detail on the chain's past campaigns, including what each one cost and the results it got.", ar: "مزيد من التفاصيل عن حملات السلسلة السابقة، وكلفة كل منها والنتائج التي حققتها." }, correct: false, why: { en: "She already knows the other side well; more of the same adds little.", ar: "هي تعرف الطرف الآخر جيدًا أصلًا، والمزيد من الشيء نفسه لا يضيف كثيرًا." } },
          { text: { en: "An honest look at what her agency can deliver, at what cost and how fast.", ar: "نظرة صادقة إلى ما تستطيع وكالتها تقديمه، وبأي كلفة، وفي أي مدة." }, correct: true, why: { en: "Knowing herself as well as she knows the client stops her winning a deal she can't deliver.", ar: "معرفتها بنفسها بقدر معرفتها بالعميل تمنعها من كسب صفقة لا تقدر على تنفيذها." } },
          { text: { en: "A more confident, polished pitch, so the chain doesn't notice any of the agency's weak spots.", ar: "عرض أكثر ثقة وإتقانًا، كي لا يلاحظ أحد في السلسلة أي نقطة ضعف لدى وكالتها." }, correct: false, why: { en: "Confidence can't replace knowing your limits, and hidden weaknesses surface after the contract is signed.", ar: "الثقة لا تغني عن معرفة حدودك، ونقاط الضعف المخفية تظهر بعد توقيع العقد." } },
        ],
      },
    },
    {
      id: "the-art-of-war.win-before-you-fight",
      title: { en: "Win before you fight", ar: "انتصر قبل المعركة" },
      goals: ["decide", "lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Preparation", ar: "الاستعداد" }, title: { en: "Winners settle the outcome before the battle starts. Losers start, then hope.", ar: "المنتصرون يحسمون النتيجة قبل أن تبدأ المعركة، والخاسرون يبدؤون ثم يأملون." } },
        { kind: "contrast", title: { en: "Launching a new service", ar: "إطلاق خدمة جديدة" }, avoid: { en: "Announcing the launch date first, then finding out you lack the staff and the budget.", ar: "أن تعلن موعد الإطلاق أولًا، ثم تكتشف أنك تفتقر إلى الموظفين والميزانية." }, instead: { en: "Checking people, money and timing first, then announcing a date you know you can hit.", ar: "أن تتحقق من الأشخاص والمال والتوقيت أولًا، ثم تعلن موعدًا تعرف أنك قادر على الالتزام به." } },
        { kind: "idea", title: { en: "Count before you commit", ar: "احسب قبل أن تلتزم" }, body: { en: "Sun Tzu describes weighing up both sides before any campaign: leadership, conditions, resources, discipline. The side that does more of this thinking usually wins. The battle should confirm a result, not search for one.", ar: "يصف صن تزو موازنة الطرفين قبل أي حملة: القيادة والظروف والموارد والانضباط. والطرف الذي يُكثر من هذا الحساب ينتصر غالبًا، فالمعركة تؤكد النتيجة ولا تبحث عنها." } },
        { kind: "steps", title: { en: "A quick check before you commit", ar: "فحص سريع قبل أن تلتزم" }, steps: [
          { en: "Do we have the people and skills this needs?", ar: "هل لدينا الأشخاص والمهارات اللازمة؟" },
          { en: "Is the timing right, or are we forcing it?", ar: "هل التوقيت مناسب، أم أننا نفرضه فرضًا؟" },
          { en: "Is the team behind it, starting with whoever leads it?", ar: "هل يقف الفريق خلفه، بدءًا بمن يقوده؟" },
          { en: "If the answers are weak, fix them or wait.", ar: "إن كانت الإجابات ضعيفة فعالجها أو انتظر." },
        ] },
        { kind: "rule", text: { en: "Prepare until the outcome is clear, then move.", ar: "استعد حتى تتضح النتيجة، ثم تحرّك." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Take a decision you're about to commit to. Score it from one to five on people, timing, resources and support, and fix the lowest score before you go.", ar: "خذ قرارًا توشك أن تلتزم به، وقيّمه من واحد إلى خمسة في الأشخاص والتوقيت والموارد والدعم، وعالج أدنى درجة قبل أن تمضي." } },
      ],
      takeaway: { en: "Do the thinking before you commit. A plan should go into battle already likely to win, not hoping to.", ar: "فكّر قبل أن تلتزم، فالخطة ينبغي أن تدخل المعركة وفوزها مرجّح، لا أن تدخلها وهي تأمل فيه." },
      practice: {
        situation: { en: "Your CEO, Tariq, wants to open a branch in Cairo next quarter. The team is excited, but nobody has looked into local hiring or licences yet.", ar: "يريد الرئيس التنفيذي طارق افتتاح فرع في القاهرة في الربع القادم. الفريق متحمس، لكن أحدًا لم يتحقق بعد من التوظيف المحلي أو التراخيص." },
        question: { en: "What would Sun Tzu advise?", ar: "بمَ كان صن تزو سينصح؟" },
        options: [
          { text: { en: "Assess hiring, licences and budget first, and set the date once the answers are clear.", ar: "تقييم التوظيف والتراخيص والميزانية أولًا، ثم تحديد الموعد حين تتضح الإجابات." }, correct: true, why: { en: "Winning first means checking the conditions before committing, so the launch confirms a likely success.", ar: "الفوز أولًا يعني التحقق من الظروف قبل الالتزام، فيأتي الإطلاق تأكيدًا لنجاح مرجّح." } },
          { text: { en: "Announce the Cairo date now to build momentum, and solve hiring and licence problems as they come up.", ar: "إعلان موعد افتتاح فرع القاهرة الآن لصنع الزخم، وحل مشكلات التوظيف والتراخيص حين تظهر." }, correct: false, why: { en: "That's fighting first and hoping to win, and a public date makes it hard to back out.", ar: "هذا قتال أولًا ثم أمل في الفوز، والموعد المعلن يصعّب التراجع." } },
          { text: { en: "Drop the idea. Expanding abroad is always too risky.", ar: "التخلي عن الفكرة، فالتوسع في الخارج محفوف بالمخاطر دائمًا." }, correct: false, why: { en: "Sun Tzu isn't against acting; he's against acting before you've done the sums.", ar: "صن تزو لا يعارض الإقدام، بل يعارض الإقدام قبل الحساب." } },
        ],
      },
    },
    {
      id: "the-art-of-war.win-without-fighting",
      title: { en: "Win without a fight", ar: "انتصر دون صراع" },
      goals: ["career", "lead"],
      roles: ["manager", "sales", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "The highest skill", ar: "أعلى درجات المهارة" }, title: { en: "Beating a rival in a long fight is good. Getting what you need without one is better.", ar: "أن تهزم منافسًا في صراع طويل أمر جيد، وأن تنال ما تحتاج إليه دون صراع أفضل." } },
        { kind: "script", title: { en: "Two teams, one budget", ar: "فريقان وميزانية واحدة" }, lines: [
          { who: "them", text: { en: "Marketing wants the same budget we asked for. It's going to be a fight in the leadership meeting.", ar: "يريد التسويق الميزانية نفسها التي طلبناها، وستكون معركة في اجتماع الإدارة." } },
          { who: "you", text: { en: "What if we meet their lead first? Our launch needs their campaign anyway. One joint request could win for both of us.", ar: "ماذا لو التقينا مسؤولهم أولًا؟ إطلاقنا يحتاج إلى حملتهم على أي حال، وقد يربح الفريقان بطلب مشترك." } },
          { who: "them", text: { en: "A joint proposal… they'd have no reason to oppose it.", ar: "مقترح مشترك… لن يجدوا سببًا لمعارضته." } },
        ] },
        { kind: "idea", title: { en: "Why fighting comes last", ar: "لماذا يأتي الصراع في آخر القائمة" }, body: { en: "Sun Tzu ranks the options: best is to defeat the other side's plan, next to prevail through diplomacy, then to fight in the open, and worst of all to lay siege. Every fight costs both sides, even the winner.", ar: "يرتّب صن تزو الخيارات: أفضلها إحباط خطة الطرف الآخر، ثم الغلبة بالدبلوماسية، ثم القتال في الميدان، وأسوؤها حصار المدن. فكل صراع يكلّف الطرفين، حتى المنتصر." } },
        { kind: "steps", title: { en: "Look for the win with no fight", ar: "ابحث عن فوز بلا صراع" }, steps: [
          { en: "Find out what the other side actually needs.", ar: "اعرف ما يحتاج إليه الطرف الآخر فعلًا." },
          { en: "Look for a plan where their gain also serves yours.", ar: "ابحث عن خطة يصبّ فيها مكسبه في مصلحتك أيضًا." },
          { en: "Talk before positions harden in public.", ar: "تحدّث معه قبل أن تتصلّب المواقف علنًا." },
          { en: "Keep open conflict for when nothing else works.", ar: "اجعل المواجهة المفتوحة آخر ما تلجأ إليه." },
        ] },
        { kind: "apply", title: { en: "Try it this week", ar: "جرّبه هذا الأسبوع" }, body: { en: "Think of a colleague or team you're competing with right now. Ask them for twenty minutes this week to find out what they need.", ar: "فكّر في زميل أو فريق تتنافس معه الآن، واطلب منه عشرين دقيقة هذا الأسبوع لتعرف ما يحتاج إليه." } },
      ],
      takeaway: { en: "The best win removes the reason to fight. Before you prepare for battle, look for a plan where both sides gain.", ar: "أفضل انتصار يزيل سبب الصراع. قبل أن تستعد للمواجهة، ابحث عن خطة يكسب فيها الطرفان." },
      practice: {
        situation: { en: "Two of your team leads, Lina and Basel, both want the same senior engineer for their projects. Each has asked you to back them in Sunday's meeting.", ar: "يريد كل من لينا وباسل، وهما قائدا فريقين لديك، المهندسَ الأول نفسه لمشروعه، وطلب كل منهما أن تدعمه في اجتماع الأحد." },
        question: { en: "What's the best approach?", ar: "ما أفضل نهج؟" },
        options: [
          { text: { en: "Let them each present their case on Sunday and argue it out; the stronger case should win.", ar: "تتركهما يعرضان حجتيهما يوم الأحد ويتجادلان، فالحجة الأقوى هي التي تفوز." }, correct: false, why: { en: "A public contest leaves one of them feeling defeated, and the rivalry carries into the next project.", ar: "المنافسة العلنية تترك أحدهما يشعر بالهزيمة، ويمتد التنافس إلى المشروع التالي." } },
          { text: { en: "Decide yourself and announce it, to avoid a fight.", ar: "تقرر بنفسك وتعلن القرار تجنبًا للخلاف." }, correct: false, why: { en: "It avoids the meeting but not the conflict; whoever loses still feels overruled.", ar: "يتجنب الاجتماع لكنه لا يتجنب الخلاف، فمن يخسر سيشعر بأن رأيه أُهمل." } },
          { text: { en: "Meet them together before Sunday and look for a split, like sharing the engineer's time in phases.", ar: "تجتمع بهما قبل الأحد وتبحث معهما عن تقسيم، كأن يُقسَّم وقت المهندس بين المشروعين على مراحل." }, correct: true, why: { en: "Solving it before positions harden can give both a win, so there's no battle left to fight.", ar: "الحل قبل أن تتصلّب المواقف قد يمنح الاثنين فوزًا، فلا تبقى معركة تُخاض." } },
        ],
      },
    },
    {
      id: "the-art-of-war.be-like-water",
      title: { en: "Be like water", ar: "كن كالماء" },
      goals: ["decide", "career"],
      roles: ["founder", "sales", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Strength and weakness", ar: "القوة والضعف" }, title: { en: "Water doesn't fight the rock. It finds the way around it.", ar: "الماء لا يصارع الصخرة، بل يجد طريقه حولها." } },
        { kind: "idea", title: { en: "Avoid strength, strike weakness", ar: "تجنّب القوة واقصد الضعف" }, body: { en: "Sun Tzu compares good strategy to water, which flows away from high ground and into low places. Don't attack the other side where it's strongest. Find where it's thin, and change shape as conditions change.", ar: "يشبّه صن تزو الاستراتيجية الجيدة بالماء، فهو ينصرف عن المرتفعات ويجري نحو المنخفضات. لا تهاجم الطرف الآخر حيث هو أقوى، بل ابحث عن مواضع ضعفه، وغيّر شكلك كلما تغيرت الظروف." } },
        { kind: "rule", text: { en: "Don't push against the rock. Flow where the way is open.", ar: "لا تدفع الصخرة، بل امضِ حيث الطريق مفتوح." } },
        { kind: "script", title: { en: "Up against a bigger rival", ar: "في مواجهة منافس أكبر" }, lines: [
          { who: "them", text: { en: "They're ten times our size. We can't match their prices.", ar: "حجمهم عشرة أضعاف حجمنا، ولا يمكننا مجاراة أسعارهم." } },
          { who: "you", text: { en: "Then let's not compete on price. Their customers wait a week for support. What if we answer within the hour?", ar: "إذن لا نتنافس على السعر. عملاؤهم ينتظرون الدعم أسبوعًا، فماذا لو رددنا خلال ساعة؟" } },
          { who: "them", text: { en: "That's something they can't easily copy.", ar: "هذا شيء لا يسهل عليهم تقليده." } },
        ] },
        { kind: "steps", title: { en: "Find the low ground", ar: "ابحث عن الأرض المنخفضة" }, steps: [
          { en: "Name where the other side is strongest, and stay out of it.", ar: "حدّد أين يكون الطرف الآخر في أقوى حالاته، وابتعد عن ذلك الموضع." },
          { en: "List what they do slowly, badly or not at all.", ar: "عدّد ما يفعله ببطء أو بضعف أو لا يفعله إطلاقًا." },
          { en: "Put your effort there, and check every month whether the ground has shifted.", ar: "ركّز جهدك هناك، وراجع كل شهر هل تغيّرت الأرض." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Write down one thing you keep hitting like a wall: a rival, a process, a person. Then ask what the way around it would be.", ar: "اكتب أمرًا تصطدم به مرارًا كأنه جدار، منافسًا كان أو إجراءً أو شخصًا، ثم اسأل: ما الطريق الذي يلتفّ حوله؟" } },
      ],
      takeaway: { en: "Don't attack where the other side is strongest. Find the gaps it leaves, and keep adapting as the ground shifts.", ar: "لا تهاجم حيث يكون الطرف الآخر أقوى. ابحث عن الثغرات التي يتركها، وواصل التكيّف كلما تغيرت الأرض." },
      practice: {
        situation: { en: "Youssef runs a small design studio in Amman. A large agency is pitching for the same hotel group's rebrand at a much lower price.", ar: "يدير يوسف استوديو تصميم صغيرًا في عمّان، وتنافسه وكالة كبرى بسعر أقل بكثير على مشروع لتجديد هوية مجموعة فنادق." },
        question: { en: "Which move is most like water?", ar: "أي خطوة أقرب إلى طبيعة الماء؟" },
        options: [
          { text: { en: "Cut his price below theirs to win the work.", ar: "يخفض سعره إلى ما دون سعرهم ليفوز بالمشروع." }, correct: false, why: { en: "He'd be attacking their strongest point, and a price war drains the smaller side first.", ar: "سيهاجم أقوى نقاطهم، وحرب الأسعار تستنزف الطرف الأصغر أولًا." } },
          { text: { en: "Pitch what the big agency can't offer: the founder in every meeting and faster turnarounds.", ar: "يعرض ما لا تستطيع الوكالة الكبرى تقديمه: حضور المؤسس في كل اجتماع، وسرعة أكبر في التسليم." }, correct: true, why: { en: "He avoids their strength and flows into the gap their size creates.", ar: "يتجنب مواطن قوتهم، وينساب إلى الثغرة التي يصنعها حجمهم." } },
          { text: { en: "Withdraw. A small studio can't beat an agency that size on a project this big.", ar: "ينسحب، فالاستوديو الصغير لا يستطيع هزيمة وكالة بهذا الحجم في مشروع كبير كهذا." }, correct: false, why: { en: "Water doesn't give up at a rock; it looks for the way around.", ar: "الماء لا يستسلم أمام الصخرة، بل يبحث عن طريق حولها." } },
        ],
      },
    },
    {
      id: "the-art-of-war.care-and-discipline",
      title: { en: "Lead with care and standards", ar: "قُد بالرعاية والانضباط" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Leading people", ar: "قيادة الناس" }, title: { en: "Kindness without standards spoils a team. Standards without kindness break it.", ar: "اللطف بلا معايير يُفسد الفريق، والمعايير بلا لطف تكسره." } },
        { kind: "idea", title: { en: "Sun Tzu on leading people", ar: "صن تزو في قيادة الناس" }, body: { en: "Sun Tzu says to care for your soldiers as you would your own children, and they'll follow you anywhere. But a leader who is kind yet can't make expectations stick ends up with a team that's spoiled and of little use.", ar: "يوصي صن تزو بأن تعتني بجنودك كما تعتني بأبنائك، فيتبعونك حيثما ذهبت. لكن القائد اللطيف الذي يعجز عن فرض توقعاته ينتهي بفريق مدلّل قليل النفع." } },
        { kind: "steps", title: { en: "Both at once", ar: "الاثنان معًا" }, steps: [
          { en: "Know what each person needs to do their best work.", ar: "اعرف ما يحتاج إليه كل فرد ليقدّم أفضل ما لديه." },
          { en: "Set clear expectations, the same for everyone.", ar: "ضع توقعات واضحة، وطبّقها على الجميع بالتساوي." },
          { en: "Follow through, kindly but every time.", ar: "تابع التنفيذ بلطف، ولكن في كل مرة." },
        ] },
        { kind: "contrast", title: { en: "When someone keeps missing deadlines", ar: "حين يتكرر تأخر أحدهم في التسليم" }, avoid: { en: "Covering for Sami again so you don't upset him, or snapping at him in front of the team.", ar: "أن تغطي على سامي مرة أخرى كي لا تزعجه، أو أن توبّخه أمام الفريق." }, instead: { en: "Asking him privately what's getting in the way, offering help and agreeing a clear date he owns.", ar: "أن تسأله على انفراد عمّا يعيقه، وتعرض المساعدة، وتتفقا على موعد واضح يتحمل مسؤوليته." } },
        { kind: "rule", text: { en: "Care earns loyalty. Clarity turns it into results.", ar: "الرعاية تكسبك الولاء، والوضوح يحوّله إلى نتائج." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick one person on your team. Ask what would help them this week, then make one expectation clear that you've left vague.", ar: "اختر فردًا من فريقك، واسأله عمّا يساعده هذا الأسبوع، ثم وضّح له توقعًا واحدًا تركته مبهمًا." } },
      ],
      takeaway: { en: "Care for your people and hold clear, fair standards. Either one alone leaves a team that won't follow you or can't deliver.", ar: "اعتنِ بفريقك والتزم بمعايير واضحة ومنصفة، فإحداهما دون الأخرى تترك فريقًا لا يتبعك أو لا ينجز." },
      practice: {
        situation: { en: "Dana, a well-liked analyst on your team, has handed in her last three reports late. Her colleagues have started to notice.", ar: "سلّمت دانة، وهي محللة يحبها الجميع في فريقك، تقاريرها الثلاثة الأخيرة متأخرة، وبدأ زملاؤها يلاحظون ذلك." },
        question: { en: "What's the best way to lead here?", ar: "ما أفضل تصرف قيادي هنا؟" },
        options: [
          { text: { en: "Talk to her privately, ask what's behind the delays, offer support and agree a firm date.", ar: "تتحدث معها على انفراد، وتسألها عن سبب التأخير، وتعرض الدعم، وتتفقان على موعد ثابت." }, correct: true, why: { en: "It combines care with a clear expectation, which is exactly the balance Sun Tzu describes.", ar: "يجمع بين الرعاية والتوقع الواضح، وهذا هو التوازن الذي يصفه صن تزو تمامًا." } },
          { text: { en: "Let it go. She's popular, and you don't want to hurt morale.", ar: "تتغاضى عن الأمر، فهي محبوبة ولا تريد أن تضر بمعنويات الفريق." }, correct: false, why: { en: "Kindness without standards is what spoils a team, and the others see the double standard.", ar: "اللطف بلا معايير هو ما يفسد الفريق، والآخرون يرون الكيل بمكيالين." } },
          { text: { en: "Raise it in Sunday's team meeting, using her late reports as the example, so everyone knows deadlines matter.", ar: "تثير الأمر في اجتماع الفريق يوم الأحد، وتتخذ تقاريرها المتأخرة مثالًا، ليعرف الجميع أن المواعيد مهمة." }, correct: false, why: { en: "Calling her out in public enforces the rule but costs you the loyalty that makes people follow.", ar: "انتقادها علنًا يفرض القاعدة، لكنه يكلّفك الولاء الذي يجعل الناس يتبعونك." } },
        ],
      },
    },
  ],
};
