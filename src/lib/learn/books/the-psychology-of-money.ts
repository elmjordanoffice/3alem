import type { Book } from "../types";

/**
 * Ideas from Morgan Housel's "The Psychology of Money" (2020), explained in
 * our own words. About behaviour with money, never specific investments:
 * examples stay with saving, spending, risk and patience.
 */
export const psychologyOfMoney: Book = {
  id: "the-psychology-of-money",
  title: { en: "The Psychology of Money", ar: "سيكولوجية المال" },
  author: "Morgan Housel",
  year: 2020,
  topic: "money",
  tone: "teal",
  icon: "trending",
  tagline: { en: "Why how you behave with money beats what you know", ar: "لماذا يتفوق سلوكك مع المال على ما تعرفه عنه" },
  bigIdea: {
    en: "Doing well with money is less about knowledge than behaviour, and behaviour is hard to teach, even to very clever people. Patience, humility, knowing what's enough and leaving room for error matter more than finding the perfect move.",
    ar: "النجاح مع المال يتعلق بالسلوك أكثر من المعرفة، والسلوك صعب التعليم حتى للأذكياء جدًا. فالصبر والتواضع ومعرفة حد الكفاية وترك هامش للخطأ أهم من البحث عن الخطوة المثالية.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Doing well with money has less to do with how smart you are than how you behave.", ar: "النجاح مع المال لا يتعلق بذكائك بقدر ما يتعلق بسلوكك." } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Morgan Housel writes about finance and investing. Instead of formulas, he uses short true stories to show why clever people make poor money choices and patient people quietly get ahead.", ar: "مورغان هاوسل كاتب متخصص في المال والاستثمار. يستعين بقصص قصيرة حقيقية بدل المعادلات، ليبيّن لماذا يخطئ الأذكياء في قرارات المال، ولماذا يتقدم الصبورون بهدوء." } },
    { kind: "steps", title: { en: "Three threads through the book", ar: "ثلاثة خيوط في الكتاب" }, steps: [
      { en: "Your past shapes how you see risk.", ar: "ماضيك يشكّل نظرتك إلى المخاطرة." },
      { en: "Patience and saving beat brilliance.", ar: "الصبر والادخار يتفوقان على الذكاء اللامع." },
      { en: "Money's best use is control over your time.", ar: "أفضل ما يمنحه المال هو التحكم في وقتك." },
    ] },
    { kind: "rule", text: { en: "Wealth is the money you chose not to spend.", ar: "الثروة هي المال الذي اخترت ألا تنفقه." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Everyone's money story, knowing what's enough, the wealth you can't see, room for error and the power of time. Scroll on to learn each one, then test yourself.", ar: "قصة كل منا مع المال، ومعرفة حد الكفاية، والثروة التي لا تُرى، وهامش الخطأ، وقوة الزمن. تابع التصفح لتتعلم كلًّا منها، ثم اختبر نفسك." } },
  ],
  lessons: [
    {
      id: "the-psychology-of-money.no-ones-crazy",
      title: { en: "No one's crazy about money", ar: "لا أحد مجنون في أمور المال" },
      goals: ["money", "decide"],
      roles: ["manager", "founder", "sales"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Your money story", ar: "قصتك مع المال" }, title: { en: "The colleague whose money habits seem crazy is following a logic you haven't lived.", ar: "الزميل الذي تبدو لك عاداته المالية جنونية يتبع منطقًا لم تعشه." } },
        { kind: "idea", title: { en: "Experience writes the rules", ar: "التجربة تكتب القواعد" }, body: { en: "Housel argues that our money choices come from what we lived through: the economy we grew up in, a family crisis, a lucky break. A choice that looks reckless to you can be perfectly sensible from inside someone's story.", ar: "يرى هاوسل أن قراراتنا المالية تنبع مما عشناه: الاقتصاد الذي نشأنا فيه، أو أزمة مرت بها أسرتنا، أو ضربة حظ. والقرار الذي يبدو لك متهورًا قد يكون معقولًا تمامًا من داخل قصة صاحبه." } },
        { kind: "script", title: { en: "The story behind a choice", ar: "القصة وراء القرار" }, lines: [
          { who: "them", text: { en: "I don't get why Sami won't spend our cash reserve on growth. It's just sitting there.", ar: "لا أفهم لماذا يرفض سامي إنفاق احتياطينا النقدي على التوسع، فهو مكدّس بلا فائدة." } },
          { who: "you", text: { en: "His family's business went under in a crisis when he was young. To him, that reserve means survival.", ar: "انهار مشروع عائلته في أزمة حين كان صغيرًا، والاحتياطي بالنسبة إليه يعني النجاة." } },
          { who: "them", text: { en: "That changes how I see it. Let's agree on a size for the cushion, then invest the rest.", ar: "هذا يغيّر نظرتي إلى الأمر. لنتفق على حجم الاحتياطي، ثم نستثمر الباقي." } },
        ] },
        { kind: "contrast", title: { en: "Ask about the story, not the choice", ar: "اسأل عن القصة لا عن القرار" }, avoid: { en: "\"That's a terrible way to handle money.\"", ar: "«هذه طريقة سيئة في التعامل مع المال»." }, instead: { en: "\"What happened that made this feel like the safe choice?\"", ar: "«ما الذي مررت به وجعل هذا يبدو الخيار الآمن؟»" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Pick one money habit of yours, cautious or bold, and trace where it came from. Next time a colleague or client surprises you, ask what shaped their view before you judge it.", ar: "اختر عادة مالية لديك، حذرة كانت أو جريئة، وتتبّع مصدرها. وحين يفاجئك زميل أو عميل في المرة القادمة، اسأل عما شكّل رأيه قبل أن تحكم عليه." } },
      ],
      takeaway: { en: "People's money choices reflect their own experiences. Understand the story before you judge the decision, and that includes your own.", ar: "تعكس قرارات الناس المالية تجاربهم الخاصة. افهم القصة قبل أن تحكم على القرار، وينطبق هذا على قراراتك أيضًا." },
      practice: {
        situation: { en: "Your manager, Mona, won't approve a new hire even though the budget allows it. Your team thinks she's being far too cautious.", ar: "ترفض مديرتك منى الموافقة على تعيين موظف جديد مع أن الميزانية تسمح بذلك، ويرى فريقك أنها حذرة أكثر من اللازم." },
        question: { en: "What's the most useful way to respond?", ar: "ما أنفع طريقة للتعامل مع الموقف؟" },
        options: [
          { text: { en: "Escalate to her manager with the budget sheet, since the numbers clearly support the hire.", ar: "ارفع الأمر إلى مديرها مرفقًا بجدول الميزانية، فالأرقام تؤيد التعيين بوضوح." }, correct: false, why: { en: "Going over her head treats her caution as irrational and ignores what may be driving it.", ar: "تجاوزها يعامل حذرها كأنه غير منطقي، ويتجاهل ما قد يكون دافعه." } },
          { text: { en: "Accept it and stop raising the topic.", ar: "تقبّل الأمر وتوقف عن طرح الموضوع." }, correct: false, why: { en: "Silence leaves the team frustrated and the real concern unspoken.", ar: "الصمت يترك الفريق محبطًا والقلق الحقيقي دون نقاش." } },
          { text: { en: "Ask her what past experience makes this feel risky, then plan around that concern.", ar: "اسألها عن التجربة التي تجعل هذا يبدو مخاطرة، ثم خطط بما يراعي قلقها." }, correct: true, why: { en: "Her caution probably makes sense given her experience. Understanding it opens a real conversation.", ar: "حذرها منطقي غالبًا في ضوء تجربتها، وفهمه يفتح بابًا لحوار حقيقي." } },
        ],
      },
    },
    {
      id: "the-psychology-of-money.enough",
      title: { en: "Know what \"enough\" is", ar: "اعرف حد «الكفاية»" },
      goals: ["money", "decide"],
      roles: [],
      minutes: 1,
      slides: [
        { kind: "cover", kicker: { en: "Enough", ar: "الكفاية" }, title: { en: "The hardest money skill is getting the finish line to stop moving.", ar: "أصعب مهارة مالية أن توقف خط النهاية عن الابتعاد." } },
        { kind: "idea", title: { en: "Moving goalposts", ar: "أهداف لا تكف عن الابتعاد" }, body: { en: "Each time we reach a goal, we start comparing ourselves with people a step ahead, and the target moves again. Housel warns that chasing more without limit leads people to risk what they already have and need.", ar: "كلما بلغنا هدفًا بدأنا نقارن أنفسنا بمن سبقونا بخطوة، فيبتعد الهدف من جديد. ويحذر هاوسل من أن السعي إلى المزيد بلا حد يدفع الناس إلى المجازفة بما يملكونه ويحتاجون إليه." } },
        { kind: "rule", text: { en: "Don't stake what you need on gaining what you don't.", ar: "لا تراهن بما تحتاج إليه لتكسب ما لا تحتاج إليه." } },
        { kind: "steps", title: { en: "Define your enough", ar: "حدّد كفايتك" }, steps: [
          { en: "Write down what a good, secure life costs you each month.", ar: "اكتب كم تكلفك شهريًا حياة كريمة وآمنة." },
          { en: "Notice who you compare yourself with, and why.", ar: "لاحظ بمن تقارن نفسك، ولماذا." },
          { en: "Decide which risks you'll never take, whatever the reward.", ar: "قرّر المخاطر التي لن تخوضها أبدًا مهما كان العائد." },
        ] },
        { kind: "apply", title: { en: "Ask yourself today", ar: "اسأل نفسك اليوم" }, body: { en: "Finish this sentence on paper: \"I'd feel secure if…\". Keep it where you'll see it the next time a shiny offer or a richer friend makes you restless.", ar: "أكمل هذه الجملة على الورق: «سأشعر بالأمان لو…». واحتفظ بها حيث تراها حين يقلقك عرض لامع أو صديق أغنى منك." } },
      ],
      takeaway: { en: "If your target keeps moving, you'll never feel rich, and you may risk too much. Define enough, and protect it.", ar: "إن ظل هدفك يتحرك فلن تشعر بالغنى أبدًا، وقد تجازف بأكثر مما ينبغي. حدّد كفايتك واحمها." },
      practice: {
        situation: { en: "Tariq, an engineer in Doha, lives comfortably and saves steadily. A friend urges him to put most of his savings into a fast-rising venture that \"everyone\" is joining.", ar: "يعيش طارق، المهندس في الدوحة، براحة ويدّخر بانتظام. ويلحّ عليه صديق أن يضع معظم مدخراته في مشروع تقفز قيمته بسرعة، ويقول إن «الجميع» يشاركون فيه." },
        question: { en: "What does the idea of \"enough\" suggest?", ar: "ماذا تقترح فكرة «الكفاية»؟" },
        options: [
          { text: { en: "Keep what secures his life safe, and only consider risking money he can truly do without.", ar: "يحمي ما يؤمّن حياته، ولا يفكر إلا في المجازفة بمال يستطيع الاستغناء عنه فعلًا." }, correct: true, why: { en: "He's already where he wants to be. Staking that security on more is exactly the trap Housel describes.", ar: "هو بالفعل حيث يريد، والمراهنة بأمانه طمعًا في المزيد هي الفخ الذي يصفه هاوسل تمامًا." } },
          { text: { en: "Join quickly before the chance is gone, since everyone else is getting rich.", ar: "ينضم سريعًا قبل أن تضيع الفرصة، فالجميع يزدادون ثراءً." }, correct: false, why: { en: "Fear of missing out moves the finish line and pushes people to risk what they need.", ar: "الخوف من تفويت الفرصة يحرّك خط النهاية ويدفع الناس إلى المجازفة بما يحتاجون إليه." } },
          { text: { en: "Stop saving altogether, since he already has enough.", ar: "يتوقف عن الادخار كليًا، فلديه ما يكفي." }, correct: false, why: { en: "Enough doesn't mean stopping effort. It means not gambling security for things he doesn't need.", ar: "الكفاية لا تعني التوقف عن السعي، بل ألا يقامر بأمانه من أجل ما لا يحتاج إليه." } },
        ],
      },
    },
    {
      id: "the-psychology-of-money.wealth-you-dont-see",
      title: { en: "Wealth is what you don't see", ar: "الثروة هي ما لا تراه" },
      goals: ["money"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Rich or wealthy", ar: "غني أم ثري" }, title: { en: "A flashy car tells you what someone spent, not what they have.", ar: "السيارة الفارهة تخبرك بما أنفقه صاحبها، لا بما يملكه." } },
        { kind: "contrast", title: { en: "Looking rich isn't being wealthy", ar: "مظهر الغنى ليس ثروة" }, avoid: { en: "Rich: a high income you can see, often spent on things others can see.", ar: "الغنى الظاهر: دخل مرتفع يراه الناس، يُنفق غالبًا على أشياء يرونها." }, instead: { en: "Wealthy: money earned and not spent, quietly giving you options later.", ar: "الثروة: مال كسبته ولم تنفقه، يمنحك الخيارات لاحقًا بهدوء." } },
        { kind: "idea", title: { en: "The paradox of the nice car", ar: "مفارقة السيارة الجميلة" }, body: { en: "Housel notes that when we see someone in an impressive car, we rarely admire the driver. We picture ourselves behind the wheel. So spending to win respect often wins less of it than we hope.", ar: "يلاحظ هاوسل أننا حين نرى شخصًا في سيارة مبهرة نادرًا ما نعجب بالسائق، بل نتخيل أنفسنا خلف المقود. لذا فالإنفاق لكسب الإعجاب يجلب منه أقل مما نأمل." } },
        { kind: "steps", title: { en: "Grow the part nobody sees", ar: "نمِّ الجزء الذي لا يراه أحد" }, steps: [
          { en: "Measure wealth by what you keep, not by what you earn.", ar: "قِس ثروتك بما تحتفظ به، لا بما تكسبه." },
          { en: "Before a visible purchase, ask who it's really for.", ar: "قبل أي شراء يراه الناس، اسأل: لمن هو في الحقيقة؟" },
          { en: "Let your savings rise faster than your lifestyle.", ar: "دع مدخراتك ترتفع أسرع من مستوى معيشتك." },
        ] },
        { kind: "rule", text: { en: "Spending to look rich is the quickest way to have less.", ar: "الإنفاق لتبدو غنيًا أسرع طريق إلى أن تملك أقل." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Look at your last three big purchases. For each, ask: did I buy it for me, or for how others would see me? Let the answer guide the next one.", ar: "انظر في آخر ثلاث مشتريات كبيرة لك، واسأل عن كل منها: هل اشتريتها لنفسي، أم لنظرة الآخرين إليّ؟ ودع الإجابة توجّه قرارك القادم." } },
      ],
      takeaway: { en: "Wealth is the income you didn't spend. It stays invisible, but it buys you options that showing off never will.", ar: "الثروة هي الدخل الذي لم تنفقه. تبقى خفية، لكنها تمنحك خيارات لن يمنحك إياها التباهي أبدًا." },
      practice: {
        situation: { en: "Yasmin, a sales manager in Jeddah, has just closed her best year. Her team expects her to arrive at the next offsite in a luxury car, as her predecessor did.", ar: "اختتمت ياسمين، مديرة المبيعات في جدة، أفضل أعوامها للتو. ويتوقع فريقها أن تصل إلى لقائهم القادم خارج المكتب بسيارة فاخرة كما كان يفعل سلفها." },
        question: { en: "What reflects Housel's idea of wealth?", ar: "ما الذي يعكس فكرة هاوسل عن الثروة؟" },
        options: [
          { text: { en: "Buy the car. Looking successful matters in sales, and her clients will notice it too.", ar: "تشتري السيارة، فالمظهر الناجح مهم في المبيعات، وسيلاحظه عملاؤها أيضًا." }, correct: false, why: { en: "People notice the car, not her. The money spent is wealth she no longer has.", ar: "يلاحظ الناس السيارة لا صاحبتها، والمال الذي تنفقه ثروة لم تعد تملكها." } },
          { text: { en: "Save most of the bonus, and spend on what she genuinely values.", ar: "تدّخر معظم المكافأة، وتنفق على ما تقدّره حقًا." }, correct: true, why: { en: "Wealth is what she keeps. It buys future options instead of a passing impression.", ar: "الثروة هي ما تحتفظ به، وهي تشتري خيارات المستقبل بدل انطباع عابر." } },
          { text: { en: "Spend it all now. She can start saving once her income is higher.", ar: "تنفق كل شيء الآن، ويمكنها أن تبدأ الادخار حين يرتفع دخلها." }, correct: false, why: { en: "Waiting for a higher income rarely works, because spending tends to rise with it.", ar: "انتظار الدخل الأعلى نادرًا ما ينجح، لأن الإنفاق يميل إلى الارتفاع معه." } },
        ],
      },
    },
    {
      id: "the-psychology-of-money.room-for-error",
      title: { en: "Leave room for error", ar: "اترك هامشًا للخطأ" },
      goals: ["money", "decide"],
      roles: ["freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Margin of safety", ar: "هامش الأمان" }, title: { en: "Plan for the chance that your plan won't go to plan.", ar: "خطط لاحتمال ألا تسير خطتك كما رسمتها." } },
        { kind: "idea", title: { en: "Savings buy options", ar: "المدخرات تشتري الخيارات" }, body: { en: "Housel argues that you don't need a specific reason to save. A cushion lets you survive bad luck, turn down a bad job or wait for the right opportunity. Its real return is control over your time.", ar: "يرى هاوسل أنك لا تحتاج إلى سبب محدد لتدّخر. فالاحتياطي يعينك على تجاوز سوء الحظ، أو رفض وظيفة سيئة، أو انتظار الفرصة المناسبة. وعائده الحقيقي هو تحكمك في وقتك." } },
        { kind: "steps", title: { en: "Build your buffer", ar: "ابنِ احتياطيك" }, steps: [
          { en: "Assume your income will dip at some point, and ask how long you could cope.", ar: "افترض أن دخلك سينخفض يومًا ما، واسأل نفسك: كم يمكنني الصمود؟" },
          { en: "Save a little from every payment, with or without a goal.", ar: "ادّخر قليلًا من كل دفعة تصلك، بهدف أو من دونه." },
          { en: "Keep the cushion easy to reach but separate from spending.", ar: "اجعل الاحتياطي سهل الوصول لكن منفصلًا عن مصاريفك." },
        ] },
        { kind: "script", title: { en: "When the big client pauses", ar: "حين يتوقف العميل الكبير" }, lines: [
          { who: "them", text: { en: "Our biggest client just froze all projects for three months.", ar: "جمّد عميلنا الأكبر كل المشاريع لثلاثة أشهر." } },
          { who: "you", text: { en: "That hurts, but we kept a cushion for exactly this. We can cover salaries while we look for new work.", ar: "هذا مؤلم، لكننا احتفظنا باحتياطي لمثل هذا اليوم، ونستطيع تغطية الرواتب ونحن نبحث عن عمل جديد." } },
        ] },
        { kind: "apply", title: { en: "Start today", ar: "ابدأ اليوم" }, body: { en: "Work out how many months your essentials would last if your income stopped tomorrow. Then choose one small, regular amount to grow that number.", ar: "احسب كم شهرًا تستطيع فيه تغطية أساسياتك إن توقف دخلك غدًا، ثم اختر مبلغًا صغيرًا منتظمًا تزيد به هذا الرقم." } },
      ],
      takeaway: { en: "The future rarely goes to plan. A cushion of savings helps you survive surprises and gives you the freedom to choose.", ar: "نادرًا ما يسير المستقبل وفق الخطة. والمدخرات الاحتياطية تعينك على تجاوز المفاجآت وتمنحك حرية الاختيار." },
      practice: {
        situation: { en: "Omar, a freelance designer in Amman, has just had a record month. He's thinking of spending all of it on new equipment, since next month looks just as busy.", ar: "حقق عمر، المصمم المستقل في عمّان، أفضل شهر في مسيرته. وهو يفكر في إنفاق الدخل كله على معدات جديدة، فالشهر القادم يبدو مزدحمًا بالقدر نفسه." },
        question: { en: "What would Housel most likely advise?", ar: "بمَ قد ينصحه هاوسل على الأرجح؟" },
        options: [
          { text: { en: "Spend it all. A full pipeline means the risk is low.", ar: "ينفقه كله، فكثرة الطلبات تعني أن المخاطرة منخفضة." }, correct: false, why: { en: "Busy months can end suddenly. Assuming good times will last leaves no room for error.", ar: "قد تنتهي الشهور المزدحمة فجأة، وافتراض دوام الرخاء لا يترك هامشًا للخطأ." } },
          { text: { en: "Spend nothing at all, not even on the laptop he needs, until he has saved a full year's income.", ar: "لا ينفق شيئًا، ولا حتى على الحاسوب الذي يحتاج إليه، إلى أن يدّخر دخل سنة كاملة." }, correct: false, why: { en: "A cushion matters, but freezing every investment in his work can hold him back too.", ar: "الاحتياطي مهم، لكن تجميد كل استثمار في عمله قد يعيقه أيضًا." } },
          { text: { en: "Buy what he truly needs and save a solid share as a buffer for slow months.", ar: "يشتري ما يحتاج إليه فعلًا، ويدّخر جزءًا معتبرًا احتياطًا للشهور الهادئة." }, correct: true, why: { en: "He invests in his work while keeping a margin of safety for the months that don't go to plan.", ar: "يستثمر في عمله ويحتفظ بهامش أمان للشهور التي لا تسير وفق الخطة." } },
        ],
      },
    },
    {
      id: "the-psychology-of-money.give-it-time",
      title: { en: "Give it time", ar: "امنح الوقت فرصته" },
      goals: ["money", "habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Compounding", ar: "قوة التراكم" }, title: { en: "The secret isn't a brilliant move. It's staying in the game for a very long time.", ar: "السر ليس في خطوة عبقرية، بل في البقاء في اللعبة وقتًا طويلًا جدًا." } },
        { kind: "idea", title: { en: "Time does the heavy lifting", ar: "الزمن يحمل العبء الأكبر" }, body: { en: "Housel points out that most of Warren Buffett's fortune came after he turned 65. His skill mattered, but the decades mattered more. Steady growth, left alone for long enough, becomes huge.", ar: "يشير هاوسل إلى أن معظم ثروة وارن بافيت جاءت بعد أن تجاوز الخامسة والستين. مهارته مهمة، لكن العقود الطويلة كانت أهم، فالنمو الثابت إن تُرك وقتًا كافيًا يصبح هائلًا." } },
        { kind: "rule", text: { en: "Pretty good, kept up for years, beats brilliant for a while.", ar: "الجيد الذي تستمر عليه سنوات يتفوق على الرائع الذي لا يدوم." } },
        { kind: "steps", title: { en: "Stay in the game", ar: "ابقَ في اللعبة" }, steps: [
          { en: "Avoid anything that could force you to quit: heavy debt, all-in bets.", ar: "تجنّب ما قد يجبرك على الانسحاب: الديون الثقيلة والرهان بكل ما تملك." },
          { en: "Pick a saving habit you can keep through good and bad years.", ar: "اختر عادة ادخار تستطيع الاستمرار عليها في السنوات الجيدة والسيئة." },
          { en: "Judge progress in years, not weeks.", ar: "قِس تقدمك بالسنوات لا بالأسابيع." },
        ] },
        { kind: "contrast", title: { en: "Patience at work, too", ar: "الصبر في العمل أيضًا" }, avoid: { en: "Salma jumps to a new side project every few months, starting from zero each time.", ar: "تنتقل سلمى إلى مشروع جانبي جديد كل بضعة أشهر، وتبدأ من الصفر في كل مرة." }, instead: { en: "Hany builds one skill and one reputation steadily for five years, and each year adds to the last.", ar: "يبني هاني مهارة واحدة وسمعة واحدة بثبات خمس سنوات، فتضيف كل سنة إلى ما قبلها." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Choose one saving or learning habit small enough to keep for ten years, not ten weeks. Start it today, and protect it in the hard months.", ar: "اختر عادة ادخار أو تعلّم صغيرة بما يكفي لتستمر عليها عشر سنوات لا عشرة أسابيع. ابدأها اليوم، واحمها في الأشهر الصعبة." } },
      ],
      takeaway: { en: "Growth builds on growth, but only with time. Avoid anything that could force you out early, and let patience work for you.", ar: "النمو يتراكم فوق النمو، لكنه يحتاج إلى وقت. تجنّب ما قد يُخرجك من اللعبة مبكرًا، ودع الصبر يعمل لصالحك." },
      practice: {
        situation: { en: "Rami, a junior analyst in Beirut, saves a little every month. Two years in, the total still looks small, and he's tempted to stop and enjoy the money instead.", ar: "يدّخر رامي، المحلل المبتدئ في بيروت، مبلغًا صغيرًا كل شهر. وبعد عامين ما زال المجموع يبدو صغيرًا، فيميل إلى التوقف والاستمتاع بالمال بدلًا من ذلك." },
        question: { en: "What does the book suggest?", ar: "ماذا يقترح الكتاب؟" },
        options: [
          { text: { en: "Stop. If it hasn't grown much in two years, it never will, so he may as well enjoy it now.", ar: "يتوقف، فما لم ينمُ كثيرًا في عامين لن ينمو أبدًا، والأولى أن يستمتع به الآن." }, correct: false, why: { en: "Growth that builds on itself looks slow at first. The big gains come later, to those who stay.", ar: "النمو الذي يتراكم على نفسه يبدو بطيئًا في البداية، والمكاسب الكبيرة تأتي لاحقًا لمن يستمر." } },
          { text: { en: "Keep going at a pace he can sustain, and measure progress in years.", ar: "يستمر بوتيرة يقدر عليها، ويقيس تقدمه بالسنوات." }, correct: true, why: { en: "Time is the engine. Staying consistent for long enough matters more than the size of each step.", ar: "الوقت هو المحرك، والثبات مدة كافية أهم من حجم كل خطوة." } },
          { text: { en: "Switch to a riskier plan, like a fast-rising fund, to make up for lost time quickly.", ar: "ينتقل إلى خطة أكثر مخاطرة، كصندوق يحقق قفزات كبيرة، ليعوّض الوقت الضائع بسرعة." }, correct: false, why: { en: "Chasing speed adds the kind of risk that can knock him out of the game entirely.", ar: "ملاحقة السرعة تضيف مخاطرة قد تُخرجه من اللعبة كليًا." } },
        ],
      },
    },
  ],
};
