import type { SkillTrack } from "./types";

/**
 * Critical thinking. Tracks are written against the framework's behavioural
 * anchors for each sub-skill (src/lib/framework/data.ts): the lesson teaches
 * the move from one level to the next, and the three practice questions are
 * pitched at Developing, Proficient and Advanced.
 */
export const criticalThinking: SkillTrack[] = [
  {
    skill: "critical-thinking.evaluating-evidence",
    lesson: {
      id: "critical-thinking.evaluating-evidence",
      title: { en: "Weigh it before you lean on it", ar: "زِن الدليل قبل أن تستند إليه" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Evaluating evidence", ar: "تقييم الأدلة" }, title: { en: "Not all information is equal. Before you build on a fact, ask how much weight it can hold.", ar: "ليست المعلومات كلها سواء. قبل أن تبني على معلومة، اسأل: كم من الثقل تحتمل؟" } },
        { kind: "idea", title: { en: "One loud story isn't a pattern", ar: "قصة واحدة صاخبة لا تصنع نمطًا" }, body: { en: "One angry client in the group chat feels like proof. But one case shows that something happened, not how often. Ask who it's from, how many cases there are, and compared to what.", ar: "شكوى عميل غاضب في مجموعة المحادثة تبدو كأنها دليل، لكن الحالة الواحدة تدل على أن شيئًا حدث، لا على عدد مرات حدوثه. فاسأل: ممن جاءت؟ وكم حالة لدينا؟ ومقارنةً بماذا؟" } },
        { kind: "steps", title: { en: "Three questions for any claim", ar: "ثلاثة أسئلة تطرحها على أي ادعاء" }, steps: [
          { en: "Source: were they in a position to know, and do they gain if you believe it?", ar: "المصدر: هل كان في موقع يتيح له أن يعرف؟ وهل يستفيد إن صدّقته؟" },
          { en: "Size: is it one case, a few, or a full count?", ar: "الحجم: هل هي حالة واحدة، أم بضع حالات، أم حصر شامل؟" },
          { en: "Comparison: compared to what? Last month, another team, the usual rate?", ar: "المقارنة: مقارنةً بماذا؟ بالشهر الماضي، أم بفريق آخر، أم بالمعدل المعتاد؟" },
        ] },
        { kind: "contrast", title: { en: "Say what would change your mind", ar: "قل ما الذي قد يغيّر رأيك" }, avoid: { en: "\"The new supplier is unreliable. Everyone says so.\"", ar: "«المورّد الجديد غير موثوق، والجميع يقول ذلك»." }, instead: { en: "\"Two of twelve deliveries were late. If the next three arrive on time, I'll drop the concern.\"", ar: "«تأخرت شحنتان من أصل اثنتي عشرة. وإن وصلت الشحنات الثلاث القادمة في موعدها، فلن يبقى ما يقلقني»." } },
        { kind: "rule", text: { en: "The bigger the claim, the stronger the evidence it needs.", ar: "كلما كبر الادعاء، احتاج إلى دليل أقوى." } },
        { kind: "apply", title: { en: "Before you act on it", ar: "قبل أن تبني عليه" }, body: { en: "Pick one fact you're relying on this week. Note who it came from, how many cases sit behind it and what you're comparing it to. If you can't say, check before you act.", ar: "اختر معلومة واحدة تعتمد عليها هذا الأسبوع، ودوّن مصدرها، وعدد الحالات التي تقوم عليها، وما تقارنها به. فإن لم تعرف، فتحقّق قبل أن تتصرف." } },
      ],
      takeaway: { en: "Weigh the source, the number of cases and the comparison. Lean on the strongest evidence, and know what would change your mind.", ar: "زِن المصدر وعدد الحالات والمقارنة، واستند إلى أقوى الأدلة، واعرف ما الذي قد يغيّر رأيك." },
      practice: {
        situation: { en: "Your colleague Faisal says the new expense app is \"a disaster\" because a claim he made was rejected once.", ar: "يقول زميلك فيصل إن تطبيق المصروفات الجديد «كارثة» لأن طلبًا قدّمه رُفض مرة واحدة." },
        question: { en: "What's the sound way to treat his view?", ar: "كيف تتعامل مع رأيه على نحو سليم؟" },
        options: [
          { text: { en: "Treat it as one case, and check how other claims are going.", ar: "تعدّه حالة واحدة، وتنظر في سير الطلبات الأخرى." }, correct: true, why: { en: "One rejection shows something can go wrong, not how often it does.", ar: "رفضٌ واحد يدل على أن الخطأ ممكن، لا على عدد مرات وقوعه." } },
          { text: { en: "Agree the app is a disaster and pass his complaint on to the finance team.", ar: "توافقه على أن التطبيق كارثة، وترفع شكواه إلى فريق المالية." }, correct: false, why: { en: "You'd be treating a single story as proof.", ar: "تعدّ بذلك قصة واحدة دليلًا قاطعًا." } },
          { text: { en: "Ignore it: people always complain about new systems in the first few weeks.", ar: "تتجاهل رأيه، فالناس يشتكون دائمًا من أي نظام جديد في أسابيعه الأولى." }, correct: false, why: { en: "Dismissing it without checking is doubt with no basis.", ar: "رفض رأيه دون تحقق شكٌّ لا أساس له." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You're choosing between two training providers. One sends a glossy brochure promising big results. Mariam ran a pilot with the other last year and shares her team's scores before and after.", ar: "تفاضل بين جهتين للتدريب: الأولى أرسلت كتيّبًا أنيقًا يَعِد بنتائج كبيرة، والثانية جرّبتها مريم مع فريقها العام الماضي، وهي تعرض درجات فريقها قبل التدريب وبعده." },
      question: { en: "How should you weigh the two?", ar: "كيف توازن بين المصدرين؟" },
      options: [
        { text: { en: "Give them equal weight: each is a single source, and each side has its own view.", ar: "تمنحهما الوزن نفسه، فكلٌّ منهما مصدر واحد، ولكل طرف وجهة نظره." }, correct: false, why: { en: "A seller's promise and a colleague's measured results are not equally reliable.", ar: "وعد البائع ونتائج قاستها زميلة بنفسها لا يتساويان في الموثوقية." } },
        { text: { en: "Go with the brochure: it promises bigger results, and Mariam tested only one team.", ar: "تختار الجهة الأولى، فكتيّبها يعد بنتائج أكبر، وتجربة مريم اقتصرت على فريق واحد." }, correct: false, why: { en: "The bigger number comes from the side that gains most if you believe it.", ar: "الرقم الأكبر يأتي من الطرف الذي يستفيد أكثر من تصديقك له." } },
        { text: { en: "Lean on Mariam's results, and ask the first provider for a client reference.", ar: "تعتمد أكثر على نتائج مريم، وتطلب من الجهة الأولى عميلًا سابقًا تتصل به." }, correct: true, why: { en: "You base the view on the stronger source and name the gap to close.", ar: "تبني رأيك على المصدر الأقوى، وتحدّد الثغرة التي يلزم سدّها." } },
      ],
    },
    advanced: {
      situation: { en: "Nasser, your director, wants flexible hours for the whole company from next month. The trial team, all volunteers, reported higher output in their own survey. No other team was tracked.", ar: "يريد ناصر، مديرك، تطبيق ساعات العمل المرنة في الشركة كلها بدءًا من الشهر القادم. أفاد فريق التجربة، وكل أفراده متطوعون، بارتفاع إنتاجيتهم في استبيان أجروه بأنفسهم، ولم يُتابَع أي فريق آخر للمقارنة." },
      question: { en: "What do you tell Nasser?", ar: "ماذا تقول لناصر؟" },
      options: [
        { text: { en: "\"The trial team's output went up, so it works. Let's roll it out next month.\"", ar: "«ارتفعت إنتاجية فريق التجربة، وهذا يثبت نجاح الفكرة، فلنطبّقها الشهر القادم»." }, correct: false, why: { en: "Volunteers rating themselves, with nothing to compare against, prove very little.", ar: "متطوعون يقيّمون أنفسهم دون أي مقارنة لا يثبتون إلا القليل." } },
        { text: { en: "\"Promising, but weak: volunteers, self-rated, no comparison. Let's track real output for two teams for a month, then decide.\"", ar: "«النتيجة واعدة لكنها ضعيفة: متطوعون يقيّمون أنفسهم دون مقارنة. لنقِس الإنتاج الفعلي لفريقين مدة شهر، ثم نقرّر»." }, correct: true, why: { en: "It names the weaknesses, keeps the idea alive and says what evidence would settle it.", ar: "الرد يسمّي مواطن الضعف، ويُبقي الفكرة قائمة، ويحدّد الدليل الذي يحسم الأمر." } },
        { text: { en: "\"The survey is biased: volunteers rated themselves. We should drop the idea.\"", ar: "«الاستبيان متحيّز، فالمتطوعون قيّموا أنفسهم، لذا ينبغي أن نتخلى عن الفكرة»." }, correct: false, why: { en: "A weak test doesn't prove the idea wrong; it means you need a better test.", ar: "ضعف الاختبار لا يثبت خطأ الفكرة، بل يعني أنك تحتاج إلى اختبار أفضل." } },
      ],
    },
  },
  {
    skill: "critical-thinking.spotting-assumptions",
    lesson: {
      id: "critical-thinking.spotting-assumptions",
      title: { en: "Find the unspoken belief", ar: "اكشف القناعة الخفية" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Spotting assumptions", ar: "كشف الافتراضات" }, title: { en: "Every plan rests on beliefs nobody wrote down. The risky ones are those everyone shares.", ar: "كل خطة تقوم على قناعات لم يدوّنها أحد، وأخطرها تلك التي يشترك فيها الجميع." } },
        { kind: "script", title: { en: "Asking what the plan takes for granted", ar: "اسأل عمّا تسلّم به الخطة" }, lines: [
          { who: "them", text: { en: "If we open a branch in Jeddah, sales will double.", ar: "إذا افتتحنا فرعًا في جدة فستتضاعف مبيعاتنا." } },
          { who: "you", text: { en: "That holds if Jeddah customers buy like our Riyadh ones. Do we know they do?", ar: "يصحّ ذلك إن كان عملاء جدة يشترون كما يشتري عملاؤنا في الرياض. هل نعرف ذلك فعلًا؟" } },
          { who: "them", text: { en: "Not really. We assumed it.", ar: "ليس تمامًا، افترضنا ذلك." } },
          { who: "you", text: { en: "Then let's test that first, with a pop-up stand there for a month.", ar: "إذن لنختبر ذلك أولًا بجناح مؤقت هناك لمدة شهر." } },
        ] },
        { kind: "idea", title: { en: "Shared beliefs go unchecked", ar: "القناعات المشتركة لا يراجعها أحد" }, body: { en: "An assumption one person holds gets challenged. One the whole room holds never gets said aloud. Ask: what has to be true for this to work, and what if it isn't?", ar: "الافتراض الذي يتبنّاه شخص واحد يجد من يعترض عليه، أما الذي يتبنّاه الحاضرون جميعًا فلا يقوله أحد بصوت عالٍ. فاسأل: ما الذي يجب أن يصحّ لتنجح الخطة؟ وماذا لو لم يصحّ؟" } },
        { kind: "steps", title: { en: "Check a plan in three moves", ar: "افحص الخطة في ثلاث خطوات" }, steps: [
          { en: "Finish the sentence: \"This works only if…\"", ar: "أكمل الجملة: «لا تنجح هذه الخطة إلا إذا…»" },
          { en: "Mark which of those you've checked and which you've only assumed.", ar: "ميّز ما تحققت منه مما افترضته فحسب." },
          { en: "Take the riskiest one and ask what changes if it's wrong.", ar: "خذ أخطرها واسأل: ما الذي يتغيّر لو ثبت خطؤه؟" },
        ] },
        { kind: "apply", title: { en: "Use it this week", ar: "طبّقه هذا الأسبوع" }, body: { en: "In your next planning meeting, ask: \"What has to be true for this to work?\" Write the answers down and circle the one nobody has checked.", ar: "في اجتماع التخطيط القادم، اسأل: «ما الذي يجب أن يصحّ لتنجح هذه الخطة؟» ودوّن الإجابات، ثم ضع دائرة حول ما لم يتحقق منه أحد." } },
      ],
      takeaway: { en: "Every plan has an \"only if\". Name it, check the riskiest assumption, and know what changes if it's wrong.", ar: "لكل خطة شرط خفي. سمِّه، وتحقّق من أخطر افتراضاتها، واعرف ما الذي يتغيّر لو ثبت خطؤه." },
      practice: {
        situation: { en: "Rami proposes a weekly newsletter for clients: \"They'll read it. They love hearing from us.\"", ar: "يقترح رامي نشرة أسبوعية للعملاء قائلًا: «سيقرؤونها، فهم يحبون أن يسمعوا منا»." },
        question: { en: "What is his plan assuming?", ar: "ما الافتراض الذي تقوم عليه خطته؟" },
        options: [
          { text: { en: "That a weekly newsletter will be cheap and quick for the team to produce.", ar: "أن إعداد نشرة أسبوعية سيكون سريعًا وقليل التكلفة على الفريق." }, correct: false, why: { en: "He didn't rely on that; cost is a separate question.", ar: "لم يبنِ خطته على ذلك، والتكلفة مسألة أخرى." } },
          { text: { en: "That clients need more of your products than they buy today.", ar: "أن العملاء يحتاجون إلى منتجات منكم أكثر مما يشترونه اليوم." }, correct: false, why: { en: "Nothing in his plan depends on that.", ar: "لا شيء في خطته يتوقف على ذلك." } },
          { text: { en: "That clients want more emails from you and will open them.", ar: "أن العملاء يريدون رسائل أكثر منكم وسيفتحونها." }, correct: true, why: { en: "The plan works only if that's true, and he hasn't checked it.", ar: "لا تنجح الخطة إلا إذا صحّ ذلك، ولم يتحقق منه." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your team plans to cut phone support hours because visits to the online help centre have tripled. Everyone agrees it's the obvious move.", ar: "يخطط فريقك لتقليص ساعات الدعم الهاتفي لأن زيارات مركز المساعدة الإلكتروني تضاعفت ثلاث مرات، والجميع متفقون على أنها الخطوة البديهية." },
      question: { en: "What do you raise before agreeing?", ar: "ما الذي تطرحه قبل أن توافق؟" },
      options: [
        { text: { en: "That more visits don't mean questions get solved there. Did calls actually fall?", ar: "أن كثرة الزيارات لا تعني أن الأسئلة تُحَل هناك. فهل انخفضت المكالمات فعلًا؟" }, correct: true, why: { en: "It names the assumption the plan rests on and what to check.", ar: "تسمّي الافتراض الذي تقوم عليه الخطة، وتحدّد ما يلزم التحقق منه." } },
        { text: { en: "Nothing: visits have tripled, which clearly shows customers now prefer the help centre.", ar: "لا شيء، فتضاعف الزيارات ثلاث مرات دليل واضح على أن العملاء صاروا يفضّلون مركز المساعدة." }, correct: false, why: { en: "The numbers show visits, not preference or solved problems. That leap is the assumption.", ar: "الأرقام تُظهر الزيارات، لا التفضيل ولا حلّ المشكلات، وهذه القفزة هي الافتراض نفسه." } },
        { text: { en: "That cutting hours may upset the support team and push good agents to leave.", ar: "أن تقليص الساعات قد يزعج فريق الدعم ويدفع أكفأ موظفيه إلى الرحيل." }, correct: false, why: { en: "A fair concern, but it misses the belief the whole plan rests on.", ar: "قلق مشروع، لكنه يغفل القناعة التي تقوم عليها الخطة كلها." } },
      ],
    },
    advanced: {
      situation: { en: "Leadership approved budget for five more sales reps to hit next year's target. Reviewing the plan, you notice it assumes each new rep sells as much as your best current reps within three months.", ar: "اعتمدت الإدارة ميزانية لتوظيف خمسة مندوبي مبيعات إضافيين لتحقيق هدف العام القادم. وحين تراجع الخطة تلاحظ أنها تفترض أن يبيع كل مندوب جديد بقدر أفضل مندوبيكم الحاليين خلال ثلاثة أشهر." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Stay quiet: leadership has already approved the budget, and reopening it now would look negative.", ar: "تلتزم الصمت، فالإدارة اعتمدت الميزانية، وإعادة فتح الموضوع الآن ستبدو موقفًا سلبيًا." }, correct: false, why: { en: "The plan's biggest assumption goes unchallenged and shows up later as a missed target.", ar: "يبقى أكبر افتراضات الخطة دون مساءلة، ثم يظهر لاحقًا في صورة هدف لم يتحقق." } },
        { text: { en: "Rerun the numbers with a six-month ramp-up, and propose a revised forecast or earlier hiring.", ar: "تعيد حساب الهدف بفترة تأهيل مدتها ستة أشهر، وتقترح توقعات معدّلة أو توظيفًا أبكر." }, correct: true, why: { en: "You expose the shared assumption, show its effect on the conclusion and offer a way forward.", ar: "تكشف الافتراض المشترك، وتبيّن أثره في النتيجة، وتقترح مخرجًا عمليًا." } },
        { text: { en: "Argue that the hiring plan should be cancelled, since its forecast rests on an unrealistic assumption.", ar: "تطالب بإلغاء خطة التوظيف كلها، فتوقعاتها مبنية على افتراض غير واقعي عن أداء المندوبين الجدد." }, correct: false, why: { en: "One shaky assumption calls for adjusting the plan, not scrapping it.", ar: "افتراض واحد مهتز يستدعي تعديل الخطة لا إلغاءها." } },
      ],
    },
  },
  {
    skill: "critical-thinking.root-cause-analysis",
    lesson: {
      id: "critical-thinking.root-cause-analysis",
      title: { en: "Fix the cause, not the symptom", ar: "عالج السبب لا العَرَض" },
      goals: ["decide"],
      roles: ["engineer", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Root-cause analysis", ar: "تحليل السبب الجذري" }, title: { en: "If the same problem keeps coming back, you've been fixing the wrong thing.", ar: "إذا ظلت المشكلة نفسها تتكرر، فأنت تعالج غير موضع الداء." } },
        { kind: "contrast", title: { en: "Blame ends the search", ar: "اللوم يُنهي البحث" }, avoid: { en: "\"Ahmed forgot to update the price list again.\"", ar: "«نسي أحمد تحديث قائمة الأسعار مرة أخرى»." }, instead: { en: "\"Price updates depend on one person remembering. Let's have the system flag them.\"", ar: "«تحديث الأسعار يتوقف على أن يتذكّره شخص واحد، فلنجعل النظام ينبّه إليه»." } },
        { kind: "idea", title: { en: "The first cause is rarely the last", ar: "السبب الأول نادرًا ما يكون الأخير" }, body: { en: "A shipment was late because the driver left late. Why? The order reached the warehouse late. Why? Sales enter orders in one weekly batch. Stop at the driver and you'll blame him every time.", ar: "تأخرت شحنة لأن السائق انطلق متأخرًا. لماذا؟ لأن الطلب وصل إلى المستودع متأخرًا. ولماذا؟ لأن فريق المبيعات يُدخل الطلبات دفعة واحدة كل أسبوع. لو توقفت عند السائق لظللت تلومه في كل مرة." } },
        { kind: "steps", title: { en: "Trace it to the root", ar: "تتبّع المشكلة إلى جذرها" }, steps: [
          { en: "Describe what happened in facts, not names.", ar: "صِف ما حدث بالوقائع لا بالأسماء." },
          { en: "Ask \"why?\" and check each answer against what you actually know.", ar: "اسأل «لماذا؟» وتحقّق من كل إجابة في ضوء ما تعرفه فعلًا." },
          { en: "Separate what made it worse from what made it happen.", ar: "ميّز ما زاد المشكلة سوءًا مما تسبّب في وقوعها." },
          { en: "Stop when you reach a cause whose fix would stop it recurring.", ar: "توقّف حين تصل إلى سبب يمنع علاجُه تكرار المشكلة." },
        ] },
        { kind: "rule", text: { en: "If the fix is \"try harder\", you haven't found the cause.", ar: "إذا كان الحل «ابذل جهدًا أكبر»، فأنت لم تصل إلى السبب بعد." } },
        { kind: "apply", title: { en: "Pick a repeat problem", ar: "اختر مشكلة تتكرر" }, body: { en: "Take one problem that has happened more than twice. Ask \"why?\" until the answer is a process, not a person. Then propose one change that would stop it next time.", ar: "اختر مشكلة وقعت أكثر من مرتين، واسأل «لماذا؟» حتى تكون الإجابة إجراءً لا شخصًا، ثم اقترح تغييرًا واحدًا يمنع تكرارها." } },
      ],
      takeaway: { en: "Ask why until you reach a cause whose fix stops the problem returning. Fix that, not the person nearest to it.", ar: "اسأل «لماذا؟» حتى تصل إلى سبب يمنع علاجُه عودة المشكلة. عالج ذلك السبب، لا الشخص الأقرب إليها." },
      practice: {
        situation: { en: "The office printer jams every few days. Each time, someone pulls out the stuck paper and moves on.", ar: "تنحشر الأوراق في طابعة المكتب كل بضعة أيام، وفي كل مرة يُخرج أحدهم الورقة العالقة ويمضي في عمله." },
        question: { en: "What gets closer to the root cause?", ar: "ما الذي يقرّبك من السبب الجذري؟" },
        options: [
          { text: { en: "Put up a sign by the printer asking everyone to load paper carefully.", ar: "تعلّق بجوار الطابعة لافتة تطلب من الجميع أن يضعوا الورق فيها بعناية." }, correct: false, why: { en: "It treats the jams as carelessness without asking why they happen.", ar: "تعدّ الانحشار إهمالًا دون أن تسأل لماذا يحدث." } },
          { text: { en: "Ask why it jams: the paper, the tray, or one kind of print job?", ar: "تسأل عن سبب الانحشار: الورق، أم الدرج، أم مهام طباعة بعينها؟" }, correct: true, why: { en: "It looks behind the jam for what's causing it.", ar: "تبحث وراء الانحشار عمّا يسبّبه." } },
          { text: { en: "Keep clearing it: it only takes a minute.", ar: "تستمر في إخراج الورق العالق، فالأمر لا يستغرق سوى دقيقة." }, correct: false, why: { en: "That treats the symptom and guarantees it comes back.", ar: "هذا يعالج العَرَض ويضمن عودة المشكلة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Refund requests have doubled this month. Your team lead, Bassel, wants to retrain the support agents. Most of the requests mention the same delivery delays.", ar: "تضاعفت طلبات استرداد المبالغ هذا الشهر، ويريد قائد فريقك باسل إعادة تدريب موظفي الدعم. وتشير معظم الطلبات إلى التأخير نفسه في التوصيل." },
      question: { en: "What's the best next step?", ar: "ما أفضل خطوة تالية؟" },
      options: [
        { text: { en: "Retrain the agents so they handle requests better.", ar: "تعيد تدريب الموظفين ليتعاملوا مع الطلبات على نحو أفضل." }, correct: false, why: { en: "Agents handle the requests; they don't cause them. Training won't stop the delays.", ar: "الموظفون يتعاملون مع الطلبات ولا يسبّبونها، والتدريب لن يوقف التأخير." } },
        { text: { en: "Send a discount code to every customer who complains, so fewer of them ask for refunds.", ar: "ترسل رمز خصم لكل عميل يشتكي من التأخير، حتى يقلّ عدد من يطلبون استرداد أموالهم." }, correct: false, why: { en: "It soothes the symptom while the delays continue.", ar: "يهدّئ ذلك العَرَض بينما يستمر التأخير." } },
        { text: { en: "Trace the delays from the courier back to dispatch, and fix the step that's slipping.", ar: "تتعقّب التأخير من شركة الشحن إلى قسم الإرسال، وتعالج الخطوة المتعثرة." }, correct: true, why: { en: "The requests point to the delays; following that chain leads to a fix that brings refunds down.", ar: "الطلبات تشير إلى التأخير، وتتبّع هذه السلسلة يقود إلى حل يخفّض طلبات الاسترداد." } },
      ],
    },
    advanced: {
      situation: { en: "A data error has reached a client report for the third time, missed each time by a different analyst. Deadlines are tight and the review step often gets skipped. Your manager wants this analyst written up.", ar: "وصل خطأ في البيانات إلى تقرير أحد العملاء للمرة الثالثة، وفي كل مرة فات محللًا مختلفًا. المواعيد ضيقة، وخطوة المراجعة تُتجاوز كثيرًا، ومديرك يريد توجيه إنذار كتابي إلى المحلل هذه المرة." },
      question: { en: "What do you recommend?", ar: "بماذا توصي؟" },
      options: [
        { text: { en: "Note the analyst's part, but show reviews get skipped under deadlines, and make them mandatory.", ar: "تُقرّ بدور المحلل، لكنك تبيّن أن المراجعة تُتجاوز تحت ضغط المواعيد، وتقترح جعلها إلزامية." }, correct: true, why: { en: "It separates the contributing slip from the root cause and prevents a fourth repeat.", ar: "تميّز الهفوة المساهمة من السبب الجذري، وتمنع تكرار الخطأ للمرة الرابعة." } },
        { text: { en: "Write up the analyst as your manager asks, so everyone sees that errors reaching clients have consequences.", ar: "توجّه إنذارًا كتابيًا إلى المحلل كما يطلب مديرك، ليدرك الجميع أن للأخطاء التي تصل إلى العملاء عواقب." }, correct: false, why: { en: "Three different people made the same miss; punishing one leaves the cause in place.", ar: "ثلاثة أشخاص مختلفين وقعوا في الخطأ نفسه، ومعاقبة أحدهم تُبقي السبب قائمًا." } },
        { text: { en: "Ask every analyst to double-check their own work from now on, especially on tight deadlines.", ar: "تطلب من كل محلل أن يراجع عمله مرتين من الآن فصاعدًا، ولا سيما حين تضيق المواعيد." }, correct: false, why: { en: "It relies on more effort under the same pressure that caused the misses.", ar: "يعتمد ذلك على جهد إضافي تحت الضغط نفسه الذي أدى إلى الأخطاء." } },
      ],
    },
  },
  {
    skill: "critical-thinking.logical-reasoning",
    lesson: {
      id: "critical-thinking.logical-reasoning",
      title: { en: "Does it really follow?", ar: "هل تترتّب النتيجة حقًّا؟" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Logical reasoning", ar: "الاستدلال المنطقي" }, title: { en: "Every reason can be true and the conclusion still wrong. The flaw is in the link.", ar: "قد تصحّ الأسباب كلها وتبقى النتيجة خاطئة، فالخلل في الرابط بينهما." } },
        { kind: "idea", title: { en: "Two traps to watch for", ar: "احذر فخّين شائعين" }, body: { en: "\"Either we cut prices or we lose the client\" hides every other option. \"The plan is right because it's the plan we agreed\" proves itself with itself. Name the trap and the argument loosens.", ar: "عبارة «إما أن نخفض السعر وإما أن نخسر العميل» تُخفي الخيارات الأخرى كلها، وعبارة «الخطة صحيحة لأنها الخطة التي اتفقنا عليها» تستدل على نفسها بنفسها. سمِّ الفخ، فيتضح ضعف الحجة." } },
        { kind: "contrast", title: { en: "Together isn't because", ar: "الاقتران ليس سببية" }, avoid: { en: "\"Teams using the new tool hit their targets, so the tool works.\"", ar: "«الفرق التي تستخدم الأداة الجديدة تحقق أهدافها، إذن الأداة ناجحة»." }, instead: { en: "\"Maybe strong teams adopt new tools first. Let's compare the same teams before and after.\"", ar: "«ربما تتبنّى الفرق القوية الأدوات الجديدة قبل غيرها. لنقارن الفرق نفسها قبل الأداة وبعدها»." } },
        { kind: "steps", title: { en: "Test a conclusion", ar: "اختبر النتيجة" }, steps: [
          { en: "Write the reasons and the conclusion on separate lines.", ar: "اكتب الأسباب في سطور، والنتيجة في سطر مستقل." },
          { en: "Check each step: does it follow, or does it leap?", ar: "افحص كل خطوة: هل تترتب على ما قبلها أم تقفز فوقه؟" },
          { en: "Ask: if this were true, what else would we expect to see?", ar: "اسأل: لو صحّت النتيجة، فما الذي نتوقع أن نراه أيضًا؟" },
          { en: "If it isn't there, revise the conclusion.", ar: "فإن لم تجده، فراجع النتيجة." },
        ] },
        { kind: "apply", title: { en: "Try it on a claim", ar: "جرّبه على ادعاء" }, body: { en: "Take one claim from this week's meetings, like \"X caused Y\". Ask what else would be true if it held, and check one of those things.", ar: "خذ ادعاءً سمعته في اجتماعات هذا الأسبوع، مثل «أدى كذا إلى كذا»، واسأل: ما الذي يجب أن يصحّ أيضًا لو كان صحيحًا؟ ثم تحقّق من أمر واحد منها." } },
      ],
      takeaway: { en: "Link every conclusion to its reasons, watch for false either-ors and circular claims, and test it by what else should be true.", ar: "اربط كل نتيجة بأسبابها، واحذر حصر الخيارات في اثنين والاستدلال الدائري، واختبر النتيجة بما يجب أن يصحّ معها." },
      practice: {
        situation: { en: "Since a café opened downstairs, the team has been staying later. Lina says: \"The café is making people work longer.\"", ar: "منذ افتتاح مقهى في الطابق الأرضي صار الفريق يبقى في المكتب وقتًا أطول. تقول لينا: «المقهى يجعل الناس يعملون ساعات أطول»." },
        question: { en: "What's the gap in her reasoning?", ar: "ما الثغرة في استنتاجها؟" },
        options: [
          { text: { en: "There's none: the late nights started the week the café opened, so the timing proves it.", ar: "لا ثغرة، فالبقاء حتى ساعة متأخرة بدأ في أسبوع افتتاح المقهى، والتوقيت يثبت ذلك." }, correct: false, why: { en: "Timing alone can't show that one thing caused the other.", ar: "التوقيت وحده لا يثبت أن أحد الأمرين سبّب الآخر." } },
          { text: { en: "Cafés usually make people less productive.", ar: "المقاهي عادةً تقلل إنتاجية الناس." }, correct: false, why: { en: "That answers one unsupported claim with another.", ar: "هذا يرد على ادعاء لا دليل عليه بادعاء آخر مثله." } },
          { text: { en: "Happening together isn't proof of cause: it could just be a busy quarter.", ar: "الاقتران لا يعني السببية، فقد يكون السبب ضغط العمل في هذا الربع." }, correct: true, why: { en: "She treats a link in time as a cause and skips other explanations.", ar: "تعدّ لينا الاقتران الزمني سببًا، وتتجاوز التفسيرات الأخرى." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Omar argues for a new sales system: \"Sales fell last quarter and our system is slow, so the system caused the drop. A new one will fix it.\"", ar: "يدعو عمر إلى نظام مبيعات جديد قائلًا: «تراجعت المبيعات في الربع الماضي ونظامنا بطيء، إذن النظام سبب التراجع، والنظام الجديد سيعالجه»." },
      question: { en: "What's the strongest response?", ar: "ما أقوى رد؟" },
      options: [
        { text: { en: "Agree: sales fell while the team was stuck with a slow system, so the link is clear.", ar: "توافقه، فالمبيعات تراجعت بينما يعمل الفريق بنظام بطيء، والارتباط بينهما واضح." }, correct: false, why: { en: "Both can be true without one causing the other; the link is assumed, not shown.", ar: "قد يصحّ الأمران دون أن يكون أحدهما سببًا للآخر، فالرابط مفترض لا مثبت." } },
        { text: { en: "Ask what links them: did the system actually stall or lose any deals?", ar: "تسأله عمّا يربط بينهما: هل عطّل النظام صفقات أو أضاعها فعلًا؟" }, correct: true, why: { en: "It asks for the missing step that would connect the cause to the result.", ar: "تطلب الحلقة المفقودة التي تصل السبب بالنتيجة." } },
        { text: { en: "Reject it: sales always dip in that quarter, whatever system the team uses.", ar: "ترفض حجته، فالمبيعات تنخفض دائمًا في هذا الربع أيًّا كان النظام المستخدم." }, correct: false, why: { en: "It answers a leap with another leap instead of checking.", ar: "ترد على قفزة بقفزة أخرى بدل أن تتحقق." } },
      ],
    },
    advanced: {
      situation: { en: "The CEO wants a decision today. Hala from finance says: \"Either we freeze all hiring or we miss our margin. Freezing is the safe choice because it's the least risky.\" The room is nodding.", ar: "يريد الرئيس التنفيذي قرارًا اليوم. تقول هالة من الإدارة المالية: «إما أن نجمّد التوظيف كليًا وإما أن نخسر هامش الربح. والتجميد هو الخيار الآمن لأنه الأقل خطورة». والحاضرون يومئون موافقين." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Point out other options, like delaying some roles or cutting other costs, and ask what makes a freeze less risky in practice.", ar: "تنبّه إلى خيارات أخرى، كتأجيل بعض الوظائف أو خفض تكاليف أخرى، وتسأل عمّا يجعل التجميد أقل خطورة في الواقع." }, correct: true, why: { en: "It exposes the false either-or and the circular claim without stalling the decision.", ar: "تكشف حصر الخيارات في اثنين والاستدلال الدائري، دون أن تعطّل القرار." } },
        { text: { en: "Go along with it: the CEO needs a decision today, and there's no time left to debate.", ar: "تجاري الحاضرين، فالرئيس التنفيذي يريد قرارًا اليوم، ولم يبقَ وقت للنقاش." }, correct: false, why: { en: "Time pressure doesn't make a flawed argument sound.", ar: "ضيق الوقت لا يجعل الحجة المعيبة سليمة." } },
        { text: { en: "Tell the room the argument is illogical, and ask the CEO to postpone the decision.", ar: "تقول للحاضرين إن الحجة غير منطقية، وتطلب من الرئيس التنفيذي تأجيل القرار." }, correct: false, why: { en: "Calling it illogical without showing why convinces no one, and stalls the room.", ar: "وصفها بأنها غير منطقية دون بيان السبب لن يقنع أحدًا، وسيعطّل الاجتماع." } },
      ],
    },
  },
  {
    skill: "critical-thinking.quantitative-reasoning",
    lesson: {
      id: "critical-thinking.quantitative-reasoning",
      title: { en: "Ask what the number means", ar: "اسأل عن معنى الرقم" },
      goals: ["decide"],
      roles: ["founder", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Quantitative reasoning", ar: "الاستدلال الكمّي" }, title: { en: "A number with nothing to compare it to tells you little. Ask: out of how many, and compared to what?", ar: "الرقم الذي لا يُقارَن بشيء لا يقول إلا القليل. فاسأل: من أصل كم؟ ومقارنةً بماذا؟" } },
        { kind: "idea", title: { en: "Percent or count?", ar: "نسبة أم عدد؟" }, body: { en: "\"Complaints up 50%\" sounds alarming. From 4 to 6 in a month of 10,000 orders, it's noise. From 400 to 600, it's a real problem. Always ask for the rate and the count.", ar: "عبارة «ارتفعت الشكاوى 50%» تبدو مقلقة. فإن ارتفعت من 4 إلى 6 في شهر شهد عشرة آلاف طلب، فهي تقلّبات عادية. وإن ارتفعت من 400 إلى 600، فهي مشكلة حقيقية. اطلب دائمًا النسبة والعدد معًا." } },
        { kind: "rule", text: { en: "Never quote a percentage without the number behind it.", ar: "لا تذكر نسبة مئوية دون العدد الذي تقوم عليه." } },
        { kind: "steps", title: { en: "Before you use a number", ar: "قبل أن تستخدم رقمًا" }, steps: [
          { en: "Find the baseline: last month, last year, or the usual range.", ar: "ابحث عن خط الأساس: الشهر الماضي، أو العام الماضي، أو النطاق المعتاد." },
          { en: "Check the scale: out of how many?", ar: "تحقّق من الحجم: من أصل كم؟" },
          { en: "Do a rough sum to see if the claim is even possible.", ar: "أجرِ حسابًا تقريبيًا لترى هل الادعاء ممكن أصلًا." },
        ] },
        { kind: "contrast", title: { en: "Turn a claim into a quick check", ar: "حوّل الادعاء إلى فحص سريع" }, avoid: { en: "\"The campaign will bring 5,000 new customers.\" Sounds great.", ar: "«ستجلب الحملة خمسة آلاف عميل جديد». يبدو ذلك رائعًا." }, instead: { en: "\"We get 20,000 visits a month and 2% sign up: about 400. Reaching 5,000 needs a huge jump.\"", ar: "«يزور موقعنا عشرون ألف شخص شهريًا، ويسجّل منهم 2%، أي نحو 400. بلوغ خمسة آلاف يتطلب قفزة هائلة»." } },
        { kind: "apply", title: { en: "Check one number today", ar: "افحص رقمًا واحدًا اليوم" }, body: { en: "Take one figure from a report or dashboard you use. Find its baseline and the count behind it, and write one line on whether it's as big as it looks.", ar: "خذ رقمًا من تقرير أو لوحة مؤشرات تستخدمها، وابحث عن خط الأساس والعدد الذي يقوم عليه، ثم اكتب سطرًا واحدًا: هل هو كبير كما يبدو؟" } },
      ],
      takeaway: { en: "Ask for the count behind every rate and the baseline behind every change, and do a rough sum before you believe a big claim.", ar: "اطلب العدد وراء كل نسبة، وخط الأساس وراء كل تغيّر، وأجرِ حسابًا تقريبيًا قبل أن تصدّق أي ادعاء كبير." },
      practice: {
        situation: { en: "A report says returns at the Cairo branch rose 100% last month. Sami wants to call an urgent meeting.", ar: "يذكر تقرير أن المرتجعات في فرع القاهرة ارتفعت 100% الشهر الماضي، ويريد سامي الدعوة إلى اجتماع عاجل." },
        question: { en: "What should you check first?", ar: "ما الذي ينبغي أن تتحقق منه أولًا؟" },
        options: [
          { text: { en: "How many returns that is, and what's normal for that branch.", ar: "كم يبلغ عدد المرتجعات فعلًا، وما المعتاد في ذلك الفرع." }, correct: true, why: { en: "A rise from 3 to 6 is also 100%, and means something very different from 300 to 600.", ar: "الارتفاع من 3 إلى 6 يساوي 100% أيضًا، لكنه يختلف كثيرًا عن الارتفاع من 300 إلى 600." } },
          { text: { en: "Whether the other branches also report their returns as percentages.", ar: "هل تعرض الفروع الأخرى مرتجعاتها بالنسب المئوية في تقاريرها أيضًا." }, correct: false, why: { en: "That doesn't tell you whether this rise matters.", ar: "هذا لا يخبرك هل لهذا الارتفاع أهمية." } },
          { text: { en: "Nothing: a doubling is serious, so the meeting is right.", ar: "لا شيء، فالتضاعف أمر خطير والاجتماع في محله." }, correct: false, why: { en: "It takes the percentage at face value without checking its scale.", ar: "تأخذ النسبة على ظاهرها دون التحقق من حجمها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "A vendor says its tool saves each of your 40 agents 10 minutes a day. It costs 5,000 riyals a month. An hour of agent time costs about 60 riyals, and they work 22 days a month.", ar: "يقول أحد الموردين إن أداته توفّر على كل موظف من موظفيك الأربعين 10 دقائق يوميًا. تكلفتها 5000 ريال شهريًا، وساعة عمل الموظف تكلّف نحو 60 ريالًا، ويعمل الموظفون 22 يومًا في الشهر." },
      question: { en: "Is the tool worth it?", ar: "هل تستحق الأداة ثمنها؟" },
      options: [
        { text: { en: "No: 10 minutes is about 2% of a working day, too small to matter.", ar: "لا، فعشر دقائق تعادل نحو 2% من يوم العمل، وهي أقل من أن تُحدث فرقًا." }, correct: false, why: { en: "Small per person, but across 40 people and 22 days it adds up to about 147 hours.", ar: "الوقت قليل للفرد، لكنه يبلغ نحو 147 ساعة شهريًا لأربعين موظفًا على مدى 22 يومًا." } },
        { text: { en: "Probably yes: about 147 hours a month, worth around 8,800 riyals, against a 5,000 cost. Then check the 10 minutes is real.", ar: "على الأرجح نعم: نحو 147 ساعة شهريًا قيمتها قرابة 8800 ريال، مقابل تكلفة قدرها 5000. ثم تتحقق من أن توفير الدقائق العشر حقيقي." }, correct: true, why: { en: "It does the sum, compares it with the cost and flags the figure that needs checking.", ar: "تجري الحساب، وتقارنه بالتكلفة، وتنبّه إلى الرقم الذي يحتاج إلى تحقق." } },
        { text: { en: "Yes: 40 agents saving 10 minutes is 400 minutes a day, so it's worth any price.", ar: "نعم، فأربعون موظفًا يوفّرون معًا 400 دقيقة يوميًا، وهذا يستحق أي ثمن." }, correct: false, why: { en: "It uses one number without comparing it with the cost.", ar: "تستخدم رقمًا واحدًا دون أن تقارنه بالتكلفة." } },
      ],
    },
    advanced: {
      situation: { en: "Marketing says a new app feature lifted average order value from 180 to 210 riyals, and the CEO wants it in every market. The figure covers two weeks that included Eid; the old average was yearly.", ar: "يفيد فريق التسويق بأن ميزة جديدة في التطبيق رفعت متوسط قيمة الطلب من 180 ريالًا إلى 210، ويريد الرئيس التنفيذي تعميمها على كل الأسواق. لكن الرقم يغطي أسبوعين تخللهما العيد، والمتوسط القديم سنوي." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Back a full rollout now: 180 to 210 riyals is a rise of nearly 17%, a clear win.", ar: "تؤيد التعميم فورًا، فارتفاع المتوسط من 180 إلى 210 يعني زيادة بنحو 17%، وهذا مكسب واضح." }, correct: false, why: { en: "It takes the gap at face value, though Eid and the mismatched baseline could explain most of it.", ar: "تأخذ الفرق على ظاهره، مع أن العيد واختلاف خط الأساس قد يفسّران معظمه." } },
        { text: { en: "Dismiss the figure as meaningless because of Eid, and keep the feature in one market.", ar: "ترفض الرقم لأن العيد يُفقده أي معنى، وتُبقي الميزة في سوق واحدة." }, correct: false, why: { en: "The data is weak, not worthless; dismissing it could throw away a real gain.", ar: "البيانات ضعيفة لكنها ليست عديمة القيمة، ورفضها قد يضيّع مكسبًا حقيقيًا." } },
        { text: { en: "Compare with last year's Eid and with users without the feature, then decide.", ar: "تقارن الرقم بعيد العام الماضي وبمن لم تصلهم الميزة، ثم تقرّر التعميم." }, correct: true, why: { en: "It spots the misleading baseline, keeps momentum and finds the comparison that shows the real effect.", ar: "تكشف خط الأساس المضلّل، وتحافظ على الزخم، وتجد المقارنة التي تُظهر الأثر الحقيقي." } },
      ],
    },
  },
];
