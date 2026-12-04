import type { Book } from "../types";

/**
 * Ideas from Robert T. Kiyosaki's "Rich Dad Poor Dad" (1997), explained in
 * our own words. A money book with debated specifics, so it carries a note
 * and every lesson a caution: general ideas, not personal financial advice.
 */
export const richDadPoorDad: Book = {
  id: "rich-dad-poor-dad",
  title: { en: "Rich Dad Poor Dad", ar: "الأب الغني والأب الفقير" },
  author: "Robert T. Kiyosaki",
  year: 1997,
  topic: "money",
  tone: "amber",
  icon: "coins",
  tagline: { en: "Why what you own matters more than what you earn", ar: "لماذا يهم ما تملكه أكثر مما تكسبه" },
  bigIdea: {
    en: "Most people work for money and spend each raise on things that cost them more. Kiyosaki argues for learning how money works and building assets, things that bring money in, so your income stops depending only on your time.",
    ar: "يعمل معظم الناس من أجل المال وينفقون كل زيادة على أشياء تكلفهم أكثر. ويدعو كيوساكي إلى فهم طريقة عمل المال وبناء الأصول، أي ما يجلب لك المال، حتى لا يبقى دخلك رهنًا بوقتك وحده.",
  },
  note: {
    en: "What we share here are general ideas about money and mindset, not personal financial advice. Some of the book's specific claims and tips are debated, so take the principles and check the specifics against your own situation.",
    ar: "ما نقدمه هنا أفكار عامة عن المال وطريقة التفكير فيه، لا نصيحة مالية شخصية. وبعض ما يطرحه الكتاب من أمثلة ونصائح محددة محل جدل، فخذ المبادئ وتحقق من التفاصيل بما يناسب وضعك.",
  },
  story: [
    { kind: "cover", kicker: { en: "The book in a minute", ar: "الكتاب في دقيقة" }, title: { en: "Two fathers, two opposite lessons about money. Which one are you following?", ar: "أبوان ودرسان متعاكسان عن المال، فأيهما تتبع؟" } },
    { kind: "idea", title: { en: "Who wrote it", ar: "من المؤلف" }, body: { en: "Robert Kiyosaki grew up between two father figures: his own father, a highly educated civil servant who struggled with money, and his friend's father, who left school early and built a fortune.", ar: "نشأ روبرت كيوساكي بين أبوين: أبيه، وهو موظف حكومي عالي التعليم ظل يعاني ماليًا، ووالد صديقه الذي ترك الدراسة مبكرًا وبنى ثروة." } },
    { kind: "steps", title: { en: "What his rich dad taught", ar: "ما علّمه إياه الأب الغني" }, steps: [
      { en: "The rich don't work for money; they make money work for them.", ar: "الأغنياء لا يعملون من أجل المال، بل يجعلون المال يعمل من أجلهم." },
      { en: "Know assets from liabilities, and buy assets first.", ar: "ميّز بين الأصول والخصوم، واشترِ الأصول أولًا." },
      { en: "Keep your job, but build your own business beside it.", ar: "حافظ على وظيفتك، لكن ابنِ مشروعك الخاص إلى جانبها." },
    ] },
    { kind: "rule", text: { en: "What you keep and own matters more than what you earn.", ar: "ما تحتفظ به وما تملكه أهم مما تكسبه." } },
    { kind: "apply", title: { en: "Five lessons inside", ar: "خمسة دروس في الداخل" }, body: { en: "Assets and liabilities, financial literacy, paying yourself first, working to learn and minding your own business. Take them as ideas to test, not rules to follow blindly.", ar: "الأصول والخصوم، والثقافة المالية، والدفع لنفسك أولًا، والعمل من أجل التعلم، والاهتمام بمشروعك الخاص. خذها أفكارًا تختبرها، لا قواعد تتبعها دون تفكير." } },
  ],
  lessons: [
    {
      id: "rich-dad-poor-dad.assets-vs-liabilities",
      title: { en: "Buy assets, not liabilities", ar: "اشترِ الأصول لا الخصوم" },
      goals: ["money", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Assets and liabilities", ar: "الأصول والخصوم" }, title: { en: "A raise won't make you richer if it only buys bigger monthly bills.", ar: "لن تجعلك زيادة راتبك أغنى إن كانت تشتري فواتير شهرية أكبر فحسب." } },
        { kind: "idea", title: { en: "The simplest definition", ar: "أبسط تعريف" }, body: { en: "Kiyosaki keeps it blunt: assets put money in your pocket, liabilities take money out. By that test, much of what we call an asset, like a car bought on instalments, is really a liability.", ar: "يبسّط كيوساكي الأمر: الأصول تضع المال في جيبك، والخصوم تسحبه منه. وبهذا المقياس، كثير مما نسميه أصولًا، كسيارة اشتريناها بالتقسيط، هو في الحقيقة من الخصوم." } },
        { kind: "contrast", title: { en: "Where the raise goes", ar: "أين تذهب الزيادة" }, avoid: { en: "Fahad gets a raise and moves to a bigger car on instalments. His pay rose, and so did his monthly payments.", ar: "يحصل فهد على زيادة فينتقل إلى سيارة أكبر بالتقسيط. ارتفع راتبه، وارتفعت معه أقساطه الشهرية." }, instead: { en: "Reem keeps her old car and puts the raise into something that brings money in: a skill she sells, or a stake in a small business.", ar: "تحتفظ ريم بسيارتها القديمة وتوجّه الزيادة إلى ما يدرّ دخلًا: مهارة تبيعها، أو حصة في مشروع صغير." } },
        { kind: "steps", title: { en: "Ask before you buy", ar: "اسأل قبل أن تشتري" }, steps: [
          { en: "Will this put money in my pocket, or take it out every month?", ar: "هل سيضع هذا المال في جيبي، أم سيسحبه منه كل شهر؟" },
          { en: "What will it cost to keep: fees, upkeep, insurance?", ar: "كم سيكلفني الاحتفاظ به من رسوم وصيانة وتأمين؟" },
          { en: "Could I build an asset first and let it pay for this later?", ar: "هل أستطيع أن أبني أصلًا أولًا وأدعه يدفع ثمن هذا لاحقًا؟" },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "List five things you own or pay for. Mark each one: does it bring money in, or send money out each month? Then look at which column is growing.", ar: "اكتب خمسة أشياء تملكها أو تدفع مقابلها، وحدّد لكل منها: هل يجلب لك المال كل شهر أم يأخذه منك؟ ثم انظر أي العمودين يكبر." } },
      ],
      takeaway: { en: "Assets put money in your pocket; liabilities take it out. Grow the first column before the second.", ar: "الأصول تضع المال في جيبك، والخصوم تسحبه منه. نمِّ العمود الأول قبل الثاني." },
      practice: {
        situation: { en: "Hala, a marketing specialist in Amman, has just been promoted. Her colleagues suggest she celebrate by moving to a bigger flat with a higher rent.", ar: "حصلت هالة، أخصائية التسويق في عمّان، على ترقية للتو، ويقترح زملاؤها أن تحتفل بالانتقال إلى شقة أكبر بإيجار أعلى." },
        question: { en: "Following the book's idea, what should she do first?", ar: "وفق فكرة الكتاب، ماذا تفعل أولًا؟" },
        options: [
          { text: { en: "Move now. A bigger home in a better area is an asset, and it shows clients and colleagues her success.", ar: "تنتقل الآن، فالبيت الأكبر في حي أرقى يُعدّ أصلًا يُظهر نجاحها أمام العملاء والزملاء." }, correct: false, why: { en: "By the book's test, a higher rent takes more money out each month, so it's a liability however good it looks.", ar: "وفق مقياس الكتاب، يُخرج الإيجار الأعلى مالًا أكثر كل شهر، فهو من الخصوم مهما بدا مغريًا." } },
          { text: { en: "Keep her current rent for now and put the raise into something that can bring in income.", ar: "تبقي على إيجارها الحالي مؤقتًا، وتوجّه الزيادة إلى شيء قد يدرّ دخلًا." }, correct: true, why: { en: "She grows her asset column first. Later, those assets can help pay for the bigger flat.", ar: "تنمّي عمود أصولها أولًا، ولاحقًا يمكن لهذه الأصول أن تساعدها في دفع إيجار الشقة الأكبر." } },
          { text: { en: "Spend the raise on a holiday, since money is meant to be enjoyed.", ar: "تنفق الزيادة على رحلة، فالمال وُجد للاستمتاع به." }, correct: false, why: { en: "Enjoying money isn't wrong, but spending every raise keeps her exactly where she was.", ar: "الاستمتاع بالمال ليس خطأ، لكن إنفاق كل زيادة يبقيها حيث كانت تمامًا." } },
        ],
      },
      caution: { en: "This is a cash-flow test, not a verdict on every purchase: a family home can still be a wise choice. And assets carry risk: a rental can sit empty and a business can fail, so don't borrow heavily to buy them.", ar: "هذا مقياس للتدفق النقدي لا حكم على كل شراء، فبيت الأسرة قد يبقى خيارًا حكيمًا. وللأصول مخاطرها: قد يبقى العقار شاغرًا وقد يتعثر المشروع، فلا تقترض بكثرة لشرائها." },
    },
    {
      id: "rich-dad-poor-dad.financial-literacy",
      title: { en: "Learn to read the numbers", ar: "تعلّم قراءة الأرقام" },
      goals: ["money"],
      roles: ["student", "freelancer", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Financial literacy", ar: "الثقافة المالية" }, title: { en: "It's not how much you earn. It's whether you know where it goes.", ar: "العبرة ليست بما تكسبه، بل بمعرفتك أين يذهب." } },
        { kind: "idea", title: { en: "The skill school skipped", ar: "المهارة التي أغفلتها المدرسة" }, body: { en: "Kiyosaki's point: school teaches you to earn, not to manage what you earn. Without basic money literacy, even a high salary can leave you anxious at the end of every month.", ar: "يرى كيوساكي أن المدرسة تعلّمك كيف تكسب، لا كيف تدير ما تكسبه. ومن دون ثقافة مالية أساسية، قد يتركك الراتب المرتفع نفسه قلقًا في آخر كل شهر." } },
        { kind: "steps", title: { en: "Where the money flows", ar: "إلى أين يتدفق المال" }, steps: [
          { en: "Many people: the salary comes in and goes straight out on expenses.", ar: "كثيرون: يدخل الراتب ثم يخرج مباشرة إلى المصاريف." },
          { en: "Others: it comes in and goes on instalments for a bigger car and home.", ar: "آخرون: يدخل الراتب ويذهب إلى أقساط سيارة أكبر وبيت أكبر." },
          { en: "The goal: assets bring money in, and that money covers the expenses.", ar: "الهدف: أصول تجلب المال، وهذا المال يغطي المصاريف." },
        ] },
        { kind: "script", title: { en: "A five-minute money check", ar: "مراجعة مالية في خمس دقائق" }, lines: [
          { who: "them", text: { en: "I earn well, but I have no idea where my salary goes.", ar: "دخلي جيد، لكنني لا أعرف أين يذهب راتبي." } },
          { who: "you", text: { en: "Let's split last month into three lines: what came in, what went out, and what you own that pays you.", ar: "لنقسم الشهر الماضي إلى ثلاثة بنود: ما دخل، وما خرج، وما تملكه ويدرّ عليك دخلًا." } },
          { who: "them", text: { en: "The third line is empty. That's the real problem, isn't it?", ar: "البند الثالث فارغ. هذه هي المشكلة الحقيقية، أليس كذلك؟" } },
        ] },
        { kind: "rule", text: { en: "Money you can't see is money you can't direct.", ar: "المال الذي لا تراه لا تستطيع توجيهه." } },
        { kind: "apply", title: { en: "Your move today", ar: "خطوتك اليوم" }, body: { en: "Write last month's numbers on one page: money in, money out, and anything you own that earns. It doesn't need to be exact. It needs to be honest.", ar: "اكتب أرقام الشهر الماضي في صفحة واحدة: ما دخل، وما خرج، وكل ما تملكه ويدرّ دخلًا. لا يلزم أن تكون الأرقام دقيقة، بل صادقة." } },
      ],
      takeaway: { en: "Financial literacy means knowing where your money comes from and where it goes. Without it, more income rarely means more wealth.", ar: "الثقافة المالية أن تعرف من أين يأتي مالك وإلى أين يذهب. ومن دونها، نادرًا ما يعني الدخل الأكبر ثروة أكبر." },
      practice: {
        situation: { en: "Karim, a software engineer in Cairo, earns more than most of his friends but runs short before every payday. He's planning to ask for a raise.", ar: "يكسب كريم، مهندس البرمجيات في القاهرة، أكثر من معظم أصدقائه، لكن ماله ينفد قبل كل راتب. وهو يخطط لطلب زيادة." },
        question: { en: "What would help him most first?", ar: "ما الذي يفيده أكثر في البداية؟" },
        options: [
          { text: { en: "Track a month of income and spending to see exactly where the money goes.", ar: "يتتبع دخله ومصاريفه شهرًا كاملًا ليرى بدقة أين يذهب المال." }, correct: true, why: { en: "Without knowing the flow, a raise usually disappears into the same pattern. Literacy comes before more income.", ar: "من دون معرفة مسار المال، تختفي الزيادة غالبًا في النمط نفسه. الثقافة المالية تسبق الدخل الأكبر." } },
          { text: { en: "Ask for the raise. His results this year justify it, and more money will fix the shortfall.", ar: "يطلب الزيادة، فنتائجه هذا العام تبررها، والمال الإضافي سيسد العجز." }, correct: false, why: { en: "If his spending rises with his income, the shortfall simply grows with it.", ar: "إن ارتفعت مصاريفه مع دخله، يكبر العجز معها ببساطة." } },
          { text: { en: "Cut every small pleasure, from coffee out to streaming subscriptions, until the problem goes away.", ar: "يقطع كل متعة صغيرة، من القهوة خارج البيت إلى اشتراكات البث، حتى تختفي المشكلة." }, correct: false, why: { en: "Cutting blindly is hard to keep up, and it misses the real leaks he hasn't measured yet.", ar: "التقشف العشوائي يصعب الاستمرار فيه، ويغفل مواطن الهدر الحقيقية التي لم يقسها بعد." } },
        ],
      },
      caution: { en: "Literacy helps you see clearly, but it doesn't remove risk. Some of the book's tips on taxes and companies reflect US rules and are disputed, so check local rules before acting on them.", ar: "الثقافة المالية تمنحك رؤية أوضح لكنها لا تلغي المخاطرة. وبعض نصائح الكتاب عن الضرائب والشركات مبنية على القوانين الأمريكية ومحل جدل، فتحقق من القوانين المحلية قبل العمل بها." },
    },
    {
      id: "rich-dad-poor-dad.pay-yourself-first",
      title: { en: "Pay yourself first", ar: "ادفع لنفسك أولًا" },
      goals: ["money", "habits"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Your first bill", ar: "فاتورتك الأولى" }, title: { en: "Most people pay everyone else, then save what's left. Usually nothing is left.", ar: "يدفع معظم الناس للجميع ثم يدّخرون ما تبقى، وغالبًا لا يتبقى شيء." } },
        { kind: "contrast", title: { en: "Flip the order", ar: "اقلب الترتيب" }, avoid: { en: "Salary arrives, bills and shopping go out, and whatever survives the month gets saved.", ar: "يصل الراتب، فتخرج الفواتير والمشتريات، وما ينجو حتى آخر الشهر يُدّخر." }, instead: { en: "Salary arrives, a set share moves at once to building assets, and you live on the rest.", ar: "يصل الراتب، فتنتقل حصة محددة فورًا إلى بناء الأصول، وتعيش بما تبقى." } },
        { kind: "idea", title: { en: "Why the order matters", ar: "لماذا يهم الترتيب" }, body: { en: "Kiyosaki says the money you set aside first is for building your asset column, not for spending. When the rest feels tight, the pressure pushes you to find new ways to earn instead of raiding your savings.", ar: "يقول كيوساكي إن المال الذي تقتطعه أولًا مخصص لبناء عمود أصولك لا للإنفاق. وحين يضيق ما تبقى، يدفعك الضغط إلى البحث عن طرق جديدة للكسب بدل أن تمس مدخراتك." } },
        { kind: "steps", title: { en: "Set it up once", ar: "رتّبه مرة واحدة" }, steps: [
          { en: "Pick a share of your pay you can keep up, even a small one.", ar: "اختر نسبة من راتبك تستطيع الالتزام بها، ولو كانت صغيرة." },
          { en: "Move it automatically on payday, before you spend anything.", ar: "حوّلها تلقائيًا يوم الراتب، قبل أن تنفق أي شيء." },
          { en: "Keep it in a separate account you never use for daily spending.", ar: "احتفظ بها في حساب منفصل لا تستخدمه أبدًا في مصاريفك اليومية." },
          { en: "Raise the share a little whenever your income grows.", ar: "ارفع النسبة قليلًا كلما زاد دخلك." },
        ] },
        { kind: "apply", title: { en: "Before your next payday", ar: "قبل راتبك القادم" }, body: { en: "Decide your number today and set up an automatic transfer for the morning your salary lands. Start smaller than feels impressive: keeping it up matters more.", ar: "حدّد رقمك اليوم، وجهّز تحويلًا تلقائيًا في صباح يوم إيداع الراتب. ابدأ بأقل مما يبدو مبهرًا، فالاستمرار أهم." } },
      ],
      takeaway: { en: "Treat building your assets as the first bill you pay each month, not as whatever is left over.", ar: "اجعل بناء أصولك أول فاتورة تدفعها كل شهر، لا ما يتبقى في آخره." },
      practice: {
        situation: { en: "Sultan, a sales rep in Riyadh, wants to start saving. His plan is to wait until the end of each month and save whatever is left in his account.", ar: "يريد سلطان، مندوب المبيعات في الرياض، أن يبدأ الادخار. وخطته أن ينتظر نهاية كل شهر ويدّخر ما يتبقى في حسابه." },
        question: { en: "What would make his plan work better?", ar: "ما الذي يجعل خطته أنجح؟" },
        options: [
          { text: { en: "Keep the plan, but try harder to spend less during the month so more is left to save.", ar: "يحتفظ بخطته، لكن يجتهد أكثر في تقليل إنفاقه خلال الشهر ليتبقى له ما يدّخره." }, correct: false, why: { en: "Relying on willpower all month usually fails: spending tends to fill whatever room it's given.", ar: "الاعتماد على قوة الإرادة طوال الشهر يفشل غالبًا، فالإنفاق يملأ أي مساحة متاحة له." } },
          { text: { en: "Wait until his next raise or a bigger commission comes in, then start saving properly.", ar: "ينتظر حتى تأتيه زيادة أو عمولة أكبر، ثم يبدأ الادخار كما ينبغي." }, correct: false, why: { en: "Waiting delays the habit, and spending often rises with income anyway.", ar: "الانتظار يؤجل العادة، والإنفاق يرتفع مع الدخل غالبًا على أي حال." } },
          { text: { en: "Move a fixed amount to a separate account the day his salary arrives.", ar: "يحوّل مبلغًا ثابتًا إلى حساب منفصل يوم إيداع راتبه." }, correct: true, why: { en: "Paying himself first makes saving the default, so it no longer depends on what's left.", ar: "حين يدفع لنفسه أولًا يصبح الادخار هو الأصل، فلا يعود رهنًا بما يتبقى." } },
        ],
      },
      caution: { en: "Kiyosaki suggests paying yourself even before bills, but missing rent or a loan payment brings penalties and stress. Cover essentials, keep a small emergency cushion, and start with an amount you can sustain.", ar: "يقترح كيوساكي أن تدفع لنفسك حتى قبل الفواتير، لكن التأخر في الإيجار أو الأقساط يجلب الغرامات والضغط. غطِّ الأساسيات، واحتفظ باحتياطي صغير للطوارئ، وابدأ بمبلغ تقدر على الاستمرار فيه." },
    },
    {
      id: "rich-dad-poor-dad.work-to-learn",
      title: { en: "Work to learn, not just to earn", ar: "اعمل لتتعلم لا لتكسب فقط" },
      goals: ["money"],
      roles: ["student", "engineer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Skills before salary", ar: "المهارات قبل الراتب" }, title: { en: "Early in your career, the best job may not be the one that pays most.", ar: "في بداية مسيرتك، قد لا تكون أفضل وظيفة هي الأعلى أجرًا." } },
        { kind: "rule", text: { en: "A job pays you twice: in money, and in what it teaches you.", ar: "الوظيفة تدفع لك مرتين: مالًا، وما تتعلمه منها." } },
        { kind: "idea", title: { en: "Choose jobs for what they teach", ar: "اختر الوظيفة لما تعلّمك إياه" }, body: { en: "Rich dad urged Kiyosaki to pick jobs for the skills they built. So he joined a sales team to beat his fear of rejection, because the ability to sell and communicate pays off in any field.", ar: "حثّ الأب الغني كيوساكي على اختيار الوظائف للمهارات التي تبنيها، فانضم إلى فريق مبيعات ليتغلب على خوفه من الرفض، لأن القدرة على البيع والتواصل تؤتي ثمارها في أي مجال." } },
        { kind: "steps", title: { en: "Skills that pay everywhere", ar: "مهارات تنفعك في كل مكان" }, steps: [
          { en: "Selling and communicating: explaining why your idea matters.", ar: "البيع والتواصل: أن تشرح لماذا تستحق فكرتك الاهتمام." },
          { en: "Managing cash flow: knowing what comes in and what goes out.", ar: "إدارة التدفق النقدي: أن تعرف ما يدخل وما يخرج." },
          { en: "Managing people and systems: getting things done through others.", ar: "إدارة الناس والأنظمة: أن تنجز الأعمال عبر الآخرين." },
        ] },
        { kind: "script", title: { en: "Asking for the stretch", ar: "حين تطلب التحدي" }, lines: [
          { who: "you", text: { en: "I'd like to join the client presentations next quarter, even if it's just preparing the slides.", ar: "أودّ المشاركة في عروض العملاء الربع القادم، ولو بإعداد الشرائح فقط." } },
          { who: "them", text: { en: "You're an engineer. Why sales meetings?", ar: "أنت مهندس، فلماذا اجتماعات المبيعات؟" } },
          { who: "you", text: { en: "Because explaining what we build is a skill I'll need in every role I ever have.", ar: "لأن شرح ما نبنيه مهارة سأحتاج إليها في كل دور أشغله." } },
        ] },
        { kind: "apply", title: { en: "Start today", ar: "ابدأ اليوم" }, body: { en: "Name one skill outside your specialty that would make you more valuable, such as presenting or budgeting. Today, ask for one small task that lets you practise it.", ar: "سمِّ مهارة واحدة خارج تخصصك تزيد قيمتك، كالعرض أو إعداد الميزانية، واطلب اليوم مهمة صغيرة تتدرب فيها عليها." } },
      ],
      takeaway: { en: "Judge a job by the skills it builds as well as the pay. Selling, managing money and leading people pay off in any career.", ar: "قيّم الوظيفة بالمهارات التي تبنيها لا بالراتب وحده. فالبيع وإدارة المال وقيادة الناس مهارات تؤتي ثمارها في أي مسار." },
      practice: {
        situation: { en: "Dana, a junior accountant in Beirut, has two offers: slightly higher pay for the same tasks, or a role at a fast-growing firm where she'd also handle clients and budgets.", ar: "لدى دانة، المحاسبة المبتدئة في بيروت، عرضان: راتب أعلى قليلًا للمهام نفسها، أو دور في شركة تنمو بسرعة تتعامل فيه أيضًا مع العملاء والميزانيات." },
        question: { en: "Which way does the book's idea point her?", ar: "إلى أي خيار تدفعها فكرة الكتاب؟" },
        options: [
          { text: { en: "The higher pay. Money now is always the better choice.", ar: "الراتب الأعلى، فالمال الآن هو الخيار الأفضل دائمًا." }, correct: false, why: { en: "A small pay gap now can matter less than skills that raise her value for years.", ar: "فارق صغير في الراتب الآن قد يكون أقل أهمية من مهارات ترفع قيمتها لسنوات." } },
          { text: { en: "The broader role, if she can afford it, for the client and budgeting skills she'd build.", ar: "الدور الأوسع إن سمح وضعها المالي، للمهارات التي ستكتسبها مع العملاء والميزانيات." }, correct: true, why: { en: "Working to learn means weighing what a job teaches, especially early on, as long as her basic needs are covered.", ar: "العمل من أجل التعلم يعني أن تزن ما تعلّمها إياه الوظيفة، خاصة في البداية، ما دامت احتياجاتها الأساسية مغطاة." } },
          { text: { en: "Neither. She should stay put until she's an expert in accounting.", ar: "لا هذا ولا ذاك، بل تبقى مكانها حتى تصبح خبيرة في المحاسبة." }, correct: false, why: { en: "Depth helps, but the book warns that narrow expertise alone can limit both income and options.", ar: "العمق مفيد، لكن الكتاب يحذر من أن التخصص الضيق وحده قد يحدّ من الدخل والخيارات." } },
        ],
      },
      caution: { en: "Taking lower pay to learn isn't realistic for everyone, especially with a family to support. Look for learning inside your current job first, and don't trade real depth in your field for a little of everything.", ar: "قبول راتب أقل من أجل التعلم ليس واقعيًا للجميع، خاصة لمن يعول أسرة. ابحث عن فرص التعلم في وظيفتك الحالية أولًا، ولا تضحِّ بعمق مهارتك في مجالك مقابل القليل من كل شيء." },
    },
    {
      id: "rich-dad-poor-dad.mind-your-own-business",
      title: { en: "Mind your own business", ar: "اهتمّ بمشروعك الخاص" },
      goals: ["money"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Your job and your business", ar: "وظيفتك ومشروعك" }, title: { en: "Your job pays your bills. Your own business is what you build beside it.", ar: "وظيفتك تدفع فواتيرك، أما مشروعك فهو ما تبنيه إلى جانبها." } },
        { kind: "idea", title: { en: "Two different things", ar: "أمران مختلفان" }, body: { en: "Kiyosaki separates your profession, how you earn a salary, from your business, the assets you own. Many people spend their careers building someone else's business. Keep your job, he says, but build your own too.", ar: "يفرّق كيوساكي بين مهنتك، أي ما تكسب منه راتبك، ومشروعك، أي الأصول التي تملكها. يقضي كثيرون حياتهم المهنية في بناء مشروع غيرهم، وهو يدعوك إلى أن تحتفظ بوظيفتك وتبني مشروعك أيضًا." } },
        { kind: "steps", title: { en: "Start small, beside your job", ar: "ابدأ صغيرًا إلى جانب وظيفتك" }, steps: [
          { en: "List what you could own: a product, a stake in a business, content, a rental.", ar: "اكتب ما يمكنك امتلاكه: منتجًا، أو حصة في مشروع، أو محتوى، أو عقارًا للإيجار." },
          { en: "Pick one you can test with spare hours and money you can afford to lose.", ar: "اختر واحدًا تستطيع تجربته في أوقات فراغك وبمال تتحمل خسارته." },
          { en: "Reinvest what it earns before you spend any of it.", ar: "أعد استثمار ما يجنيه قبل أن تنفق منه شيئًا." },
        ] },
        { kind: "contrast", title: { en: "Let assets buy the luxuries", ar: "دع الأصول تشتري الكماليات" }, avoid: { en: "Lina wants a new phone, so she buys it on instalments out of her salary.", ar: "تريد لينا هاتفًا جديدًا، فتشتريه بالتقسيط من راتبها." }, instead: { en: "Lina sells design templates online at weekends, and buys the phone once that income can pay for it.", ar: "تبيع لينا قوالب تصميم عبر الإنترنت في عطلات نهاية الأسبوع، وتشتري الهاتف حين يصبح ذلك الدخل قادرًا على دفع ثمنه." } },
        { kind: "rule", text: { en: "Work for a salary, and build something you own beside it.", ar: "اعمل براتب، وابنِ إلى جانبه شيئًا تملكه." } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Write down one small asset you could start with a few hours a week. Check your employment contract, then take a first step: one product page, one listing, one pitch.", ar: "اكتب أصلًا صغيرًا واحدًا يمكنك أن تبدأه بساعات قليلة في الأسبوع. راجع عقد عملك، ثم اتخذ الخطوة الأولى: صفحة منتج، أو إعلانًا، أو عرضًا واحدًا." } },
      ],
      takeaway: { en: "Keep your job, but don't stop there. Build assets of your own beside it, and let them, not your salary, pay for the extras.", ar: "حافظ على وظيفتك، لكن لا تقف عندها. ابنِ أصولك الخاصة إلى جانبها، ودعها هي لا راتبك تدفع ثمن الكماليات." },
      practice: {
        situation: { en: "Ziad, a project manager in Dubai, likes his job but has no income outside his salary. He's wondering whether to quit and start a business.", ar: "يحب زياد، مدير المشاريع في دبي، وظيفته، لكن لا دخل له خارج راتبه. وهو يتساءل إن كان عليه أن يستقيل ويبدأ مشروعًا." },
        question: { en: "What fits the book's idea best?", ar: "ما الأنسب لفكرة الكتاب؟" },
        options: [
          { text: { en: "Keep the job and start a small asset beside it, growing it step by step.", ar: "يحتفظ بوظيفته ويبدأ أصلًا صغيرًا إلى جانبها، وينمّيه خطوة بخطوة." }, correct: true, why: { en: "Minding your own business means building assets beside your profession, not betting your income on one leap.", ar: "الاهتمام بمشروعك الخاص يعني بناء الأصول إلى جانب مهنتك، لا المجازفة بدخلك في قفزة واحدة." } },
          { text: { en: "Quit now. He can't build anything real while he's employed.", ar: "يستقيل الآن، فلا يمكنه بناء شيء حقيقي وهو موظف." }, correct: false, why: { en: "Quitting with no assets or savings adds pressure and risk. The book suggests building first.", ar: "الاستقالة بلا أصول أو مدخرات تزيد الضغط والمخاطرة، والكتاب يقترح البناء أولًا." } },
          { text: { en: "Focus only on promotion, since in the long run a higher salary is the safest asset.", ar: "يركز على الترقية وحدها، فالراتب الأعلى هو أكثر الأصول أمانًا على المدى الطويل." }, correct: false, why: { en: "A salary depends on his time and his employer. By the book's definition, it isn't an asset he owns.", ar: "الراتب مرتبط بوقته وبصاحب العمل، ووفق تعريف الكتاب فهو ليس أصلًا يملكه." } },
        ],
      },
      caution: { en: "Side projects take time and can lose money. Check your contract for conflicts of interest, protect your performance at work, and only put in money you can afford to lose.", ar: "المشاريع الجانبية تستهلك الوقت وقد تخسر المال. راجع عقدك بحثًا عن أي تعارض في المصالح، وحافظ على أدائك في العمل، ولا تضع فيها إلا مالًا تتحمل خسارته." },
    },
  ],
};
