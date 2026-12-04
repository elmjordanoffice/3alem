import type { SkillTrack } from "./types";

/**
 * Creativity and product thinking. Tracks are written against the
 * framework's behavioural anchors for each sub-skill
 * (src/lib/framework/data.ts): the lesson teaches the move from one level to
 * the next, and the three practice questions are pitched at Developing,
 * Proficient and Advanced. Examples reach beyond software (services,
 * processes, internal tools, client offers), so anyone who shapes something
 * for other people can use them.
 */
export const productThinking: SkillTrack[] = [
  {
    skill: "product-thinking.problem-framing",
    lesson: {
      id: "product-thinking.problem-framing",
      title: { en: "Define the problem before the fix", ar: "حدّد المشكلة قبل الحل" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Problem framing", ar: "صياغة المشكلة" }, title: { en: "\"We need an app\" is a solution. Until you can name the problem, you can't tell if it's the right one.", ar: "«نحتاج إلى تطبيق» حلٌّ وليس مشكلة، وما لم تحدّد المشكلة فلن تعرف إن كان هذا الحل هو المناسب." } },
        { kind: "contrast", title: { en: "A vague problem and a sharp one", ar: "مشكلة مبهمة ومشكلة محددة" }, avoid: { en: "\"Customers are unhappy with our service.\" Too broad to tell you what to fix.", ar: "«العملاء غير راضين عن خدمتنا». عبارة أوسع من أن تدلّك على ما ينبغي إصلاحه." }, instead: { en: "\"New customers wait days for setup help in their first week, and some leave. Success: same-day help.\"", ar: "«ينتظر العملاء الجدد أيامًا للحصول على المساعدة في الإعداد خلال أسبوعهم الأول، فيغادر بعضهم. والنجاح: مساعدة في اليوم نفسه»." } },
        { kind: "steps", title: { en: "Three questions that sharpen it", ar: "ثلاثة أسئلة تزيدها وضوحًا" }, steps: [
          { en: "Who has it? Name the group, not just \"users\".", ar: "من يواجهها؟ سمِّ الفئة بعينها، لا «المستخدمين» عمومًا." },
          { en: "When does it happen? Find the moment it hurts.", ar: "متى تقع؟ حدّد اللحظة التي تظهر فيها." },
          { en: "How will you know it's solved? Pick a sign you can see.", ar: "كيف ستعرف أنها حُلّت؟ اختر علامة يمكنك ملاحظتها." },
        ] },
        { kind: "idea", title: { en: "Then ask: is this the real problem?", ar: "ثم اسأل: هل هذه هي المشكلة الحقيقية؟" }, body: { en: "A branch manager asks for more cashiers because queues are long. Look closer: most of the wait is customers filling in forms at the counter. The problem worth solving is the forms, not the headcount.", ar: "يطلب مدير فرع زيادة عدد الصرّافين لأن الطوابير طويلة. لكن النظرة الأدق تكشف أن معظم الانتظار يضيع في تعبئة النماذج عند الشبّاك، فالمشكلة الجديرة بالحل هي النماذج لا عدد الموظفين." } },
        { kind: "rule", text: { en: "If you can't say who, when and what success looks like, you have a topic, not a problem.", ar: "إن عجزت عن تحديد من ومتى وما علامة النجاح، فلديك موضوع لا مشكلة." } },
        { kind: "apply", title: { en: "Use it on your next request", ar: "طبّقه على الطلب القادم" }, body: { en: "Take one request on your list and rewrite it as a problem: who has it, when, and how you'd know it's fixed. Then check with the person behind it that this is the part that matters most.", ar: "اختر طلبًا من قائمتك وأعد كتابته في صورة مشكلة: من يواجهها، ومتى، وكيف ستعرف أنها حُلّت. ثم تحقّق مع صاحب الطلب أن هذا هو الجزء الأهم." } },
      ],
      takeaway: { en: "Say who has the problem, when it happens and what success looks like. Then check it's the real problem before you choose a fix.", ar: "حدّد من يواجه المشكلة ومتى تقع وما علامة النجاح، ثم تأكد أنها المشكلة الحقيقية قبل أن تختار الحل." },
      practice: {
        situation: { en: "Your team lead, Reem, asks each of you to write down the problem a new staff handbook should solve.", ar: "تطلب قائدة فريقك ريم من كل واحد منكم أن يكتب المشكلة التي ينبغي أن يعالجها دليل جديد للموظفين." },
        question: { en: "Which one frames the problem well?", ar: "أي صياغة تحدّد المشكلة جيدًا؟" },
        options: [
          { text: { en: "\"Onboarding is a mess and new people are frustrated, so we need to make the whole experience better.\"", ar: "«استقبال الموظفين الجدد فوضوي ومحبط لهم، فلا بد أن نحسّن التجربة كلها من أولها إلى آخرها»." }, correct: false, why: { en: "It shows there's pain, but it's too broad to guide any solution.", ar: "الصياغة تُظهر أن هناك معاناة، لكنها أوسع من أن توجّه أي حل." } },
          { text: { en: "\"We need a handbook with a chapter for every department, a welcome letter from the CEO and a full policy list.\"", ar: "«نحتاج إلى دليل فيه فصل لكل إدارة، ورسالة ترحيب من الرئيس التنفيذي، وقائمة كاملة بكل السياسات المعمول بها»." }, correct: false, why: { en: "That's a solution. It never says what problem it fixes.", ar: "هذا حل، ولا يذكر المشكلة التي يعالجها." } },
          { text: { en: "\"New hires spend their first week asking the same leave and payroll questions. Success: fewer repeats.\"", ar: "«يقضي الموظفون الجدد أسبوعهم الأول في طرح الأسئلة نفسها عن الإجازات والرواتب. النجاح: تكرار أقل»." }, correct: true, why: { en: "It says who has the problem, when it happens and how success would show.", ar: "الصياغة تحدّد من يواجه المشكلة ومتى تقع وكيف يظهر النجاح." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Omar, a client of your events company, asks for \"a mobile app for our annual conference\". Last year, his attendees complained they couldn't find which hall each session was in.", ar: "يطلب عمر، أحد عملاء شركتك لتنظيم الفعاليات، «تطبيقًا للهاتف لمؤتمرنا السنوي». وفي العام الماضي اشتكى الحضور من صعوبة معرفة القاعة التي تُعقد فيها كل جلسة." },
      question: { en: "What's your best first move?", ar: "ما أفضل خطوة أولى؟" },
      options: [
        { text: { en: "Ask what the app is meant to fix, and check whether the real problem is people finding the right hall on the day.", ar: "تسأله عمّا يُفترض أن يعالجه التطبيق، وتتحقق: هل المشكلة الحقيقية وصول الحضور إلى القاعة الصحيحة؟" }, correct: true, why: { en: "It turns a request into a problem, so you can tell whether an app is the right fix at all.", ar: "هذه الخطوة تحوّل الطلب إلى مشكلة محددة، فتعرف إن كان التطبيق هو الحل المناسب أصلًا." } },
        { text: { en: "Quote for an app with a schedule, hall maps and networking, so every need he might have is covered and he sees you're thorough.", ar: "تقدّم عرض سعر لتطبيق فيه جدول وخرائط للقاعات وخاصية للتعارف، لتغطي كل حاجة محتملة ويرى أنك دقيق في عملك." }, correct: false, why: { en: "It feels generous, but it builds a costly solution before anyone has named the problem.", ar: "يبدو العرض سخيًا، لكنه يبني حلًا مكلفًا قبل أن يحدّد أحد المشكلة." } },
        { text: { en: "Tell him an app is a waste of money for a two-day event, and suggest clear printed signs at each hall instead.", ar: "تخبره أن التطبيق إهدار للمال في فعالية تستمر يومين، وتقترح بدلًا منه لافتات مطبوعة واضحة عند كل قاعة." }, correct: false, why: { en: "It swaps one solution for another and skips asking what he needs.", ar: "هذا يستبدل حلًا بحل آخر، ويتخطى سؤاله عمّا يحتاج إليه." } },
      ],
    },
    advanced: {
      situation: { en: "Your director wants a sales dashboard by month-end because \"we keep missing targets\". The sales team tells you most misses come from one region, where stock arrives late. The director is impatient.", ar: "يريد المدير لوحة لمؤشرات المبيعات قبل نهاية الشهر، ويقول: «ما زلنا نخفق في تحقيق الأهداف». ويخبرك فريق المبيعات أن معظم الإخفاق يأتي من منطقة واحدة تتأخر البضائع في الوصول إليها. والمدير نافد الصبر." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Reframe it: most misses come from late stock in one region. Offer a simple view of that region's stock and sales by month-end, then decide next steps.", ar: "تعيد صياغة المشكلة: معظم الإخفاق سببه تأخر البضائع في منطقة واحدة. وتقترح عرضًا بسيطًا لمخزونها ومبيعاتها قبل نهاية الشهر، ثم تقرران الخطوة التالية." }, correct: true, why: { en: "It narrows the problem to the part that matters and still gives the director something useful on time.", ar: "هذا يحصر المشكلة في جزئها الأهم، ويقدّم للمدير مع ذلك شيئًا مفيدًا في الموعد المطلوب." } },
        { text: { en: "Build the full dashboard as asked and on time; questioning a director's brief now would look like stalling, and the data may show the cause anyway.", ar: "تبني اللوحة كاملة كما طُلبت وتسلّمها في موعدها، فالتشكيك في طلب المدير الآن سيبدو مماطلة منك، وقد تكشف البيانات نفسها السبب على أي حال." }, correct: false, why: { en: "It avoids friction, but it answers a reporting problem when the cause is late stock.", ar: "هذا يجنّبك الاحتكاك، لكنه يعالج مشكلة في التقارير بينما السبب هو تأخر البضائع." } },
        { text: { en: "Tell the director the dashboard won't fix anything, and hold off until the stock problem in that region is sorted out.", ar: "تخبر المدير أن اللوحة لن تصلح شيئًا، وتؤجل العمل حتى تُحل مشكلة البضائع في تلك المنطقة." }, correct: false, why: { en: "You've found the real problem, but brushing aside his need to see the numbers, and his deadline, will lose him.", ar: "وجدت المشكلة الحقيقية، لكن إغفالك موعده وحاجته إلى رؤية الأرقام سيُفقدك تعاونه." } },
      ],
    },
  },
  {
    skill: "product-thinking.user-empathy",
    lesson: {
      id: "product-thinking.user-empathy",
      title: { en: "See it from where they stand", ar: "انظر من موقع المستخدم" },
      goals: ["decide"],
      roles: ["founder", "engineer", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "User empathy", ar: "فهم المستخدم" }, title: { en: "You are not your user. What feels obvious to you may be the hardest part of their day.", ar: "أنت لست المستخدم، وما يبدو لك بديهيًا قد يكون أصعب ما في يومه." } },
        { kind: "idea", title: { en: "Context changes the answer", ar: "السياق يغيّر الإجابة" }, body: { en: "\"Patients want easy booking\" helps no one. \"A mother booking a clinic visit on her phone, one-handed, with a sick child\" tells you to cut steps and use big buttons.", ar: "عبارة «المرضى يريدون حجزًا سهلًا» لا تفيد أحدًا. أما «أمّ تحجز موعدًا في العيادة من هاتفها بيد واحدة وطفلها مريض» فتخبرك أن تختصر الخطوات وتكبّر الأزرار." } },
        { kind: "steps", title: { en: "Describe a person, not \"the user\"", ar: "صف شخصًا لا «مستخدمًا» مجرّدًا" }, steps: [
          { en: "Goal: what are they trying to get done?", ar: "الهدف: ما الذي يحاول إنجازه؟" },
          { en: "Situation: where are they, and with what time, tools and pressure?", ar: "الوضع: أين هو، وما لديه من وقت وأدوات، وما الضغوط التي يواجهها؟" },
          { en: "Frustration: what slows them down or worries them most?", ar: "الإحباط: ما أكثر ما يعطّله أو يقلقه؟" },
          { en: "Then judge every idea against those three.", ar: "ثم احكم على كل فكرة في ضوء هذه الثلاثة." },
        ] },
        { kind: "idea", title: { en: "Watch for groups that pull apart", ar: "انتبه إلى الفئات التي تتعارض حاجاتها" }, body: { en: "In a staff canteen, night-shift workers want hot food late, while office staff want a fast lunch queue. One design rarely suits both. Name each group and its need before you choose.", ar: "في مطعم الموظفين، يريد عمال الوردية الليلية طعامًا ساخنًا في وقت متأخر، ويريد موظفو المكاتب طابورًا سريعًا وقت الغداء. ونادرًا ما يناسب تصميم واحد الفئتين، فسمِّ كل فئة وحاجتها قبل أن تختار." } },
        { kind: "contrast", title: { en: "Assume, or check", ar: "تفترض أم تتحقّق" }, avoid: { en: "Deciding in a meeting room what users want, then building it.", ar: "أن تقرر في غرفة الاجتماعات ما يريده المستخدمون، ثم تبنيه." }, instead: { en: "Watching or calling a few real users before you decide, and noting what surprises you.", ar: "أن تراقب بضعة مستخدمين حقيقيين أو تتصل بهم قبل أن تقرر، وتدوّن ما يفاجئك." } },
        { kind: "apply", title: { en: "This week", ar: "هذا الأسبوع" }, body: { en: "Pick something you make for others: a report, a form, a service. Watch one person use it without helping, and note every place they hesitate.", ar: "اختر شيئًا تصنعه لغيرك: تقريرًا أو نموذجًا أو خدمة. راقب شخصًا واحدًا يستخدمه دون أن تساعده، ودوّن كل موضع يتردد فيه." } },
      ],
      takeaway: { en: "Describe the user's goal, situation and main frustration concretely, notice groups whose needs conflict, and check your guesses with real people.", ar: "صف هدف المستخدم ووضعه ومصدر إحباطه الرئيسي وصفًا ملموسًا، وانتبه إلى الفئات التي تتعارض حاجاتها، وتحقّق من تخميناتك مع أشخاص حقيقيين." },
      practice: {
        situation: { en: "Nour is improving her company's expense claim form. She writes a short note about the people who use it.", ar: "تعمل نور على تحسين نموذج المطالبة بالمصروفات في شركتها، وتكتب ملاحظة قصيرة عن الذين يستخدمونه." },
        question: { en: "Which note shows she understands her users?", ar: "أي ملاحظة تُظهر أنها تفهم مستخدميها؟" },
        options: [
          { text: { en: "\"Staff find the current form slow and confusing. They want something simple and modern that works on any device.\"", ar: "«يجد الموظفون النموذج الحالي بطيئًا ومربكًا، ويريدون نموذجًا بسيطًا وعصريًا يعمل بسهولة على أي جهاز يستخدمونه»." }, correct: false, why: { en: "It states needs in general terms, with nothing about who they are or their situation.", ar: "الملاحظة تذكر الحاجات بعبارات عامة، ولا تقول شيئًا عن هوية المستخدمين أو وضعهم." } },
          { text: { en: "\"Field engineers claim meals and fuel by phone at the end of long site days, and often lose receipts.\"", ar: "«يطالب مهندسو المواقع بمصروفات الوجبات والوقود من هواتفهم بعد يوم عمل طويل، وكثيرًا ما تضيع منهم الإيصالات»." }, correct: true, why: { en: "It describes their goal, situation and frustration concretely enough to judge a design.", ar: "الملاحظة تصف هدفهم ووضعهم ومصدر إحباطهم وصفًا ملموسًا يكفي للحكم على التصميم." } },
          { text: { en: "\"The form should match the fields in the new finance system, so claims flow straight into payroll without retyping.\"", ar: "«ينبغي أن يطابق النموذج حقول النظام المالي الجديد، لتنتقل المطالبات إلى الرواتب مباشرة دون إعادة إدخال»." }, correct: false, why: { en: "It describes what the system needs, not the people filling the form in.", ar: "الملاحظة تصف ما يحتاج إليه النظام، لا من يعبّئون النموذج." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You're redesigning check-in at a hospital's outpatient clinics. Your team proposes a touchscreen kiosk with a seven-step form. Many patients are elderly and come with a family member.", ar: "تعيد تصميم إجراءات تسجيل الوصول في العيادات الخارجية بأحد المستشفيات. يقترح فريقك جهازًا بشاشة لمس ونموذجًا من سبع خطوات، وكثير من المرضى كبار في السن ويأتون برفقة أحد أفراد عائلاتهم." },
      question: { en: "What's the best way to judge the proposal?", ar: "ما أفضل طريقة للحكم على هذا الاقتراح؟" },
      options: [
        { text: { en: "Walk through it as an older, anxious patient with a relative beside them. Can they get through seven steps easily?", ar: "تمرّ بالخطوات كما يمرّ بها مريض مسنّ قلق يرافقه أحد أقاربه. هل يستطيع إتمام سبع خطوات بسهولة؟" }, correct: true, why: { en: "It judges the design by the real user's goal, situation and frustration.", ar: "هذا يحكم على التصميم بهدف المستخدم الحقيقي ووضعه ومصدر إحباطه." } },
        { text: { en: "Approve it: kiosks cut staff costs and waiting times, and almost everyone uses touchscreens on their phones these days.", ar: "توافق عليه، فالأجهزة الذاتية تخفّض تكاليف الموظفين ومدة الانتظار، والجميع تقريبًا يستخدم شاشات اللمس في هواتفهم هذه الأيام." }, correct: false, why: { en: "It judges by the team's goals and assumes patients are like the team.", ar: "هذا يحكم وفق أهداف الفريق، ويفترض أن المرضى يشبهون الفريق." } },
        { text: { en: "Add a large-text option and a help button to the kiosk, then launch it as planned and fix issues as they come up.", ar: "تضيف إلى الجهاز خيارًا للخط الكبير وزرًّا للمساعدة، ثم تطلقه كما هو مخطط وتعالج المشكلات حين تظهر." }, correct: false, why: { en: "It patches details but never asks whether seven steps suit an anxious, older patient.", ar: "هذا يرقّع تفاصيل، لكنه لا يسأل إن كانت سبع خطوات تناسب مريضًا مسنًّا قلقًا." } },
      ],
    },
    advanced: {
      situation: { en: "Your company is changing its internal IT help desk. Office staff want a chat channel for quick answers. Warehouse staff rarely sit at a screen and prefer to call. Your manager, Faisal, wants one channel to save money.", ar: "تغيّر شركتك نظام الدعم الفني الداخلي. يريد موظفو المكاتب قناة محادثة للحصول على إجابات سريعة، أما موظفو المستودع فنادرًا ما يجلسون أمام شاشة ويفضّلون الاتصال. ويريد مديرك فيصل قناة واحدة توفيرًا للمال." },
      question: { en: "What do you recommend?", ar: "بماذا توصي؟" },
      options: [
        { text: { en: "Choose chat for everyone: it's cheaper, most requests come from the office, and warehouse staff can learn to use it on their phones.", ar: "تختار المحادثة للجميع، فهي أقل تكلفة، ومعظم الطلبات تأتي من المكاتب، ويستطيع موظفو المستودع أن يتعلّموا استخدامها من هواتفهم." }, correct: false, why: { en: "It serves the bigger group and assumes the other will adapt, without checking how warehouse staff actually work.", ar: "هذا يخدم الفئة الأكبر، ويفترض أن الأخرى ستتكيّف، دون التحقق من طريقة عمل موظفي المستودع فعلًا." } },
        { text: { en: "Keep both channels exactly as they are, so neither group is upset, and look for savings somewhere else in the budget.", ar: "تُبقي القناتين كما هما تمامًا حتى لا تنزعج أي فئة، وتبحث عن وفورات في بند آخر من الميزانية." }, correct: false, why: { en: "It avoids the conflict but dodges the cost limit and tests nothing.", ar: "هذا يتجنب التعارض، لكنه يتهرّب من قيد التكلفة ولا يختبر شيئًا." } },
        { text: { en: "Name both groups' needs, then test a cheap middle option with a few warehouse staff, like call-back requests from a shared tablet.", ar: "تسمّي حاجات الفئتين، ثم تختبر خيارًا وسطًا قليل التكلفة مع عدد من موظفي المستودع، كطلب معاودة الاتصال من جهاز لوحي مشترك." }, correct: true, why: { en: "It names the conflicting needs and checks an assumption with real users while respecting the budget.", ar: "هذا يسمّي الحاجات المتعارضة، ويتحقق من الافتراض مع مستخدمين حقيقيين، ويراعي الميزانية في الوقت نفسه." } },
      ],
    },
  },
  {
    skill: "product-thinking.idea-generation",
    lesson: {
      id: "product-thinking.idea-generation",
      title: { en: "Make the options truly different", ar: "اجعل البدائل مختلفة حقًا" },
      goals: ["decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Idea generation", ar: "توليد الأفكار" }, title: { en: "Three versions of the same idea are still one idea.", ar: "ثلاث صيغ للفكرة نفسها تبقى فكرة واحدة." } },
        { kind: "contrast", title: { en: "Variations or real options", ar: "صيغ متقاربة أم بدائل حقيقية" }, avoid: { en: "To win gym members: a discount, a bigger discount, a family discount. All three are about price.", ar: "لجذب مشتركين إلى نادٍ رياضي: خصم، ثم خصم أكبر، ثم خصم عائلي. والثلاثة كلها تدور حول السعر." }, instead: { en: "A discount, a free week for a member's friend, women-only evening hours. Price, referral and access: three routes.", ar: "خصم، وأسبوع مجاني لصديق المشترك، وساعات مسائية للنساء فقط. السعر والتوصية وسهولة الحضور: ثلاثة طرق مختلفة." } },
        { kind: "steps", title: { en: "Change one assumption at a time", ar: "غيّر افتراضًا واحدًا في كل مرة" }, steps: [
          { en: "Cost: what if it had to be free, or premium?", ar: "التكلفة: ماذا لو كان مجانيًا، أو فاخرًا؟" },
          { en: "User: what if it were for a different group?", ar: "المستخدم: ماذا لو كان لفئة أخرى؟" },
          { en: "Channel: what if it happened by phone, in person or online?", ar: "القناة: ماذا لو جرى بالهاتف أو حضوريًا أو عبر الإنترنت؟" },
        ] },
        { kind: "script", title: { en: "Pushing past the first idea", ar: "تجاوز الفكرة الأولى" }, lines: [
          { who: "them", text: { en: "Clients don't read our monthly report. Let's make it shorter.", ar: "لا يقرأ العملاء تقريرنا الشهري، فلنختصره." } },
          { who: "you", text: { en: "That's one route. What if it weren't a report at all, but a ten-minute call?", ar: "هذا طريق واحد. وماذا لو لم يكن تقريرًا أصلًا، بل مكالمة من عشر دقائق؟" } },
          { who: "them", text: { en: "Or a single alert when something needs their attention.", ar: "أو تنبيه واحد حين يحتاج أمر ما إلى انتباههم." } },
          { who: "you", text: { en: "Good. Let's combine them: a one-page summary, plus an alert when they need to act.", ar: "فكرة جيدة. لنجمع بينهما: ملخص في صفحة واحدة، وتنبيه حين يلزمهم التصرّف." } },
        ] },
        { kind: "rule", text: { en: "If all your ideas share the same cost, user and channel, you have one idea.", ar: "إن تشابهت أفكارك كلها في التكلفة والمستخدم والقناة، فلديك فكرة واحدة." } },
        { kind: "apply", title: { en: "Try it on a live problem", ar: "جرّبه على مشكلة قائمة" }, body: { en: "Write your first idea for a problem you have now. Add two more that change the cost, the user or the channel. Then pick one and say why.", ar: "اكتب فكرتك الأولى لمشكلة تواجهها الآن، ثم أضف فكرتين تغيّران التكلفة أو المستخدم أو القناة. بعد ذلك اختر واحدة واذكر السبب." } },
      ],
      takeaway: { en: "Generate options that differ in cost, user or channel, not just in size. Then combine the strongest parts and say why you prefer one.", ar: "ولّد بدائل تختلف في التكلفة أو المستخدم أو القناة، لا في الحجم وحده. ثم اجمع أقوى عناصرها، واذكر سبب تفضيلك أحدها." },
      practice: {
        situation: { en: "Karim owns a bakery and wants more customers in the mornings. He asks his staff for ideas.", ar: "يملك كريم مخبزًا ويريد زيادة زبائنه في الصباح، فيطلب أفكارًا من موظفيه." },
        question: { en: "Which list offers genuinely different options?", ar: "أي قائمة تقدّم بدائل مختلفة حقًا؟" },
        options: [
          { text: { en: "A morning discount, a bigger one for anyone in before eight, and a stamp card that gives regulars every tenth coffee free.", ar: "خصم صباحي، وخصم أكبر لمن يأتي قبل الثامنة، وبطاقة تمنح الزبون الدائم القهوة العاشرة مجانًا." }, correct: false, why: { en: "All three pull the same lever: a lower price.", ar: "الثلاثة كلها تعتمد على الوسيلة نفسها: سعر أقل." } },
          { text: { en: "A morning discount, pre-orders by message for nearby offices, and a stand at the metro station.", ar: "خصم صباحي، وطلبات مسبقة عبر الرسائل للمكاتب المجاورة، وكشك عند محطة المترو." }, correct: true, why: { en: "Each one changes a different assumption: price, channel and location.", ar: "كل بديل يغيّر افتراضًا مختلفًا: السعر والقناة والمكان." } },
          { text: { en: "A bigger sign, a brighter sign, and a second sign on the next street.", ar: "لافتة أكبر، ولافتة أكثر إضاءة، ولافتة ثانية في الشارع المجاور." }, correct: false, why: { en: "These are variations of one idea: make the shop easier to spot.", ar: "هذه صيغ لفكرة واحدة: أن يصبح المخبز أوضح للمارة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your HR team has a budget to keep good staff from leaving. In the meeting, Salma suggests a pay rise, a bonus after two years and a yearly loyalty award.", ar: "لدى فريق الموارد البشرية ميزانية للحفاظ على الموظفين المتميزين. وفي الاجتماع تقترح سلمى زيادة في الرواتب، ومكافأة بعد عامين، وجائزة سنوية للولاء." },
      question: { en: "What's the most useful thing to add?", ar: "ما أنفع ما يمكنك إضافته؟" },
      options: [
        { text: { en: "Call a vote on the three ideas now, so the meeting ends with a clear decision and the budget is spent before the year ends.", ar: "تدعو إلى التصويت على الأفكار الثلاث الآن، لينتهي الاجتماع بقرار واضح وتُصرف الميزانية قبل نهاية العام." }, correct: false, why: { en: "Deciding feels productive, but all three options rest on the same assumption: money.", ar: "اتخاذ القرار يبدو مثمرًا، لكن الخيارات الثلاثة تقوم على افتراض واحد هو المال." } },
        { text: { en: "Note that all three are about money, and add options that aren't, such as clearer promotion paths or flexible hours.", ar: "تلاحظ أن الثلاثة كلها تدور حول المال، وتضيف بدائل لا تقوم عليه، كمسارات ترقية أوضح أو ساعات عمل مرنة." }, correct: true, why: { en: "It widens the options beyond one approach, so the choice becomes a real one.", ar: "هذا يوسّع البدائل إلى ما بعد نهج واحد، فيصبح الاختيار حقيقيًا." } },
        { text: { en: "Suggest a larger pay rise instead of the other two, since money is what most people leave for and it's the simplest to apply.", ar: "تقترح زيادة أكبر في الرواتب بدل الفكرتين الأخريين، فالمال هو أكثر ما يغادر الناس من أجله، وهو الأسهل تطبيقًا." }, correct: false, why: { en: "It adds another variation of the same approach rather than a new one.", ar: "هذا يضيف صيغة أخرى للنهج نفسه بدل بديل جديد." } },
      ],
    },
    advanced: {
      situation: { en: "Your clinic group wants fewer missed appointments. You have a week to recommend something, on a small budget. Ideas so far: reminder texts, a deposit at booking, and a waiting list that fills empty slots.", ar: "تريد مجموعة العيادات التي تعمل فيها تقليل المواعيد الفائتة، ولديك أسبوع لتقديم توصية بميزانية صغيرة. والأفكار المطروحة: رسائل تذكير، ودفعة مقدمة عند الحجز، وقائمة انتظار تملأ المواعيد الشاغرة." },
      question: { en: "What's your best recommendation?", ar: "ما أفضل توصية تقدّمها؟" },
      options: [
        { text: { en: "Combine them: a reminder text that lets patients hand their slot to the waiting list in one tap, tried in one clinic first.", ar: "تدمج فكرتين: رسالة تذكير تتيح للمريض ترك موعده لقائمة الانتظار بلمسة واحدة، وتجرّبها في عيادة أولًا." }, correct: true, why: { en: "It blends the best parts of two ideas, fits the budget and can be tested quickly.", ar: "هذا يمزج أفضل ما في فكرتين، ويلائم الميزانية، ويمكن اختباره بسرعة." } },
        { text: { en: "Recommend the deposit alone: it's the strongest deterrent, it costs nothing to run, and patients who have paid will turn up.", ar: "توصي بالدفعة المقدمة وحدها، فهي أقوى رادع عن التغيّب، ولا يكلّف تطبيقها شيئًا، والمريض الذي دفع مسبقًا سيحضر في موعده." }, correct: false, why: { en: "It's cheap, but it may push patients away, and it ignores what the other ideas offer.", ar: "هي زهيدة التكلفة، لكنها قد تنفّر المرضى، وتتجاهل ما تقدّمه الأفكار الأخرى." } },
        { text: { en: "Ask for another month to collect more ideas from staff and patients, since none of the three is good enough on its own.", ar: "تطلب شهرًا إضافيًا لجمع مزيد من الأفكار من الموظفين والمرضى، فلا فكرة من الأفكار الثلاث جيدة بما يكفي وحدها." }, correct: false, why: { en: "More ideas won't help when the strong parts are already on the table and the deadline is close.", ar: "مزيد من الأفكار لن يفيد ما دامت العناصر القوية مطروحة أمامك والموعد قريبًا." } },
      ],
    },
  },
  {
    skill: "product-thinking.solution-design",
    lesson: {
      id: "product-thinking.solution-design",
      title: { en: "Design for how it's used", ar: "صمّم للاستخدام الفعلي" },
      goals: ["decide"],
      roles: ["founder", "engineer", "manager"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Solution design", ar: "تصميم الحلول" }, title: { en: "A solution that works on paper but confuses the people using it doesn't work.", ar: "الحل الذي ينجح على الورق ويُربك من يستخدمه حلٌّ لا ينجح." } },
        { kind: "contrast", title: { en: "Describe the experience, not the parts", ar: "صف التجربة لا المكوّنات" }, avoid: { en: "\"A shared drive with a folder per client and a file-naming rule.\"", ar: "«مساحة تخزين مشتركة، فيها مجلد لكل عميل وقاعدة لتسمية الملفات»." }, instead: { en: "\"An account manager opens the client's folder and finds the latest contract at the top, without asking anyone.\"", ar: "«يفتح مدير الحساب مجلد العميل فيجد أحدث عقد في أعلاه، دون أن يسأل أحدًا»." } },
        { kind: "idea", title: { en: "Walk through it as the user", ar: "امشِ في الحل كما يمشي فيه المستخدم" }, body: { en: "Tell the story step by step: who starts, what they see, what they do next. Every point where you'd say \"they'll figure it out\" is a gap to design.", ar: "احكِ القصة خطوة خطوة: من يبدأ، وماذا يرى، وماذا يفعل بعد ذلك. وكل موضع تقول فيه «سيعرف ما يفعله» ثغرة تحتاج إلى تصميم." } },
        { kind: "steps", title: { en: "Then make it lean and sturdy", ar: "ثم اجعله بسيطًا ومتينًا" }, steps: [
          { en: "Cut it to the parts that serve the core need.", ar: "اختصره إلى العناصر التي تخدم الحاجة الأساسية." },
          { en: "Ask what could break it: no signal, a wrong entry, a rush.", ar: "اسأل ما الذي قد يُفشله: انقطاع الشبكة، أو إدخال خاطئ، أو ساعة ذروة." },
          { en: "Launch a small first version and watch it in real use.", ar: "أطلق نسخة أولى صغيرة وراقبها في أثناء الاستخدام الفعلي." },
        ] },
        { kind: "rule", text: { en: "If you can't describe a user's first five minutes with it, it isn't designed yet.", ar: "إن لم تستطع أن تصف الدقائق الخمس الأولى للمستخدم معه، فهو لم يُصمَّم بعد." } },
        { kind: "apply", title: { en: "Before your next proposal", ar: "قبل اقتراحك القادم" }, body: { en: "Write three lines: who uses it first, what they do, and what could go wrong. Then remove one part you added only because it was easy to build.", ar: "اكتب ثلاثة أسطر: من يستخدمه أولًا، وماذا يفعل، وما الذي قد يسوء. ثم احذف جزءًا أضفته لمجرد أنه سهل البناء." } },
      ],
      takeaway: { en: "Describe how people will use it within the real limits, cut it to the essentials, plan for what could break, and test a small version first.", ar: "صف كيف سيستخدمه الناس ضمن القيود الفعلية، واختصره إلى عناصره الأساسية، واستعدّ لما قد يُفشله، واختبر نسخة صغيرة أولًا." },
      practice: {
        situation: { en: "Lina asks three colleagues how they'd let staff book meeting rooms at the office.", ar: "تسأل لينا ثلاثة من زملائها كيف يمكن أن يحجز الموظفون غرف الاجتماعات في المكتب." },
        question: { en: "Which answer shows how people would actually use it?", ar: "أي إجابة تُظهر كيف سيستخدمه الناس فعلًا؟" },
        options: [
          { text: { en: "\"Staff see which rooms are free on a screen by each door and book by tapping their badge. No login.\"", ar: "«يرى الموظفون الغرف الشاغرة على شاشة بجوار كل باب، ويحجزون بلمس بطاقاتهم، دون تسجيل دخول»." }, correct: true, why: { en: "It walks through what people see and do, step by step.", ar: "الإجابة تصف خطوة خطوة ما يراه الناس وما يفعلونه." } },
          { text: { en: "\"A calendar system linked to the email server, with an integration for each room and automatic reports for facilities.\"", ar: "«نظام تقويم مرتبط بخادم البريد الإلكتروني، مع ربط تقني لكل غرفة وتقارير تلقائية تُرسل إلى إدارة المرافق»." }, correct: false, why: { en: "It's workable, but it lists technical parts and says nothing about the experience.", ar: "الفكرة قابلة للتطبيق، لكنها تسرد مكوّنات تقنية ولا تقول شيئًا عن التجربة." } },
          { text: { en: "\"Tablets, sensors and a booking app with ten settings in every room.\"", ar: "«أجهزة لوحية وأجهزة استشعار وتطبيق حجز فيه عشرة إعدادات في كل غرفة»." }, correct: false, why: { en: "It piles on features without asking whether people could use them quickly.", ar: "الإجابة تكدّس الميزات دون أن تسأل إن كان الناس يستطيعون استخدامها بسرعة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "A charity asks you to design how volunteers record the food parcels they deliver. They use their own phones, often where signal is weak, and many aren't comfortable with apps. The budget is small.", ar: "تطلب منك جمعية خيرية أن تصمّم طريقة يسجّل بها المتطوعون الطرود الغذائية التي يوصلونها. يستخدم المتطوعون هواتفهم الخاصة، وكثيرًا ما تكون الشبكة ضعيفة حيث يعملون، وكثير منهم لا يرتاح إلى التطبيقات. والميزانية صغيرة." },
      question: { en: "Which design fits best?", ar: "أي تصميم هو الأنسب؟" },
      options: [
        { text: { en: "A custom app with maps, photo proof of delivery and live tracking, so the charity gets complete data for its donors.", ar: "تطبيق خاص فيه خرائط وتوثيق للتسليم بالصور وتتبّع مباشر، لتحصل الجمعية على بيانات كاملة تعرضها على المتبرعين." }, correct: false, why: { en: "It's impressive, but it ignores the budget, the weak signal and the volunteers' comfort.", ar: "يبدو مبهرًا، لكنه يتجاهل الميزانية وضعف الشبكة وراحة المتطوعين." } },
        { text: { en: "A three-question form opened from a link in their messages, which saves offline and sends once there's signal.", ar: "نموذج من ثلاثة أسئلة يُفتح من رابط في رسائلهم، يحفظ البيانات دون اتصال ويرسلها حين تتوفر الشبكة." }, correct: true, why: { en: "It meets the core need within every stated constraint and is easy for volunteers to use.", ar: "يلبّي الحاجة الأساسية ضمن كل القيود المعلنة، ويسهل على المتطوعين استخدامه." } },
        { text: { en: "A spreadsheet shared with all volunteers so anyone can update it.", ar: "جدول بيانات مشترك بين المتطوعين جميعًا ليحدّثه أي منهم." }, correct: false, why: { en: "It's cheap, but it's awkward on a phone and easy to overwrite by mistake.", ar: "تكلفته زهيدة، لكنه مزعج على الهاتف ويسهل أن تُمحى بياناته خطأً." } },
      ],
    },
    advanced: {
      situation: { en: "You're designing self-service returns for a chain of electronics stores. The operations head wants every case handled at launch: damaged goods, gifts without receipts, online orders. Launch is in six weeks.", ar: "تصمّم نظامًا للإرجاع الذاتي في سلسلة متاجر للإلكترونيات. ويريد رئيس العمليات أن يعالج النظام كل الحالات منذ الإطلاق: البضائع التالفة، والهدايا بلا إيصال، والطلبات الإلكترونية. والإطلاق بعد ستة أسابيع." },
      question: { en: "What's the best approach?", ar: "ما أفضل نهج؟" },
      options: [
        { text: { en: "Build every case into the first release, as the operations head asked, so customers never meet a gap and complaints don't pile up.", ar: "تُدخل كل الحالات في الإصدار الأول كما طلب رئيس العمليات، حتى لا يصادف العملاء أي ثغرة ولا تتراكم الشكاوى." }, correct: false, why: { en: "It pleases the operations head now, but it risks a late, complicated launch that serves no one well.", ar: "يرضي رئيس العمليات الآن، لكنه يعرّضك لإطلاق متأخر ومعقّد لا يخدم أحدًا جيدًا." } },
        { text: { en: "Launch only the simplest case on time, and leave the others to be worked out once the first version is running.", ar: "تطلق الحالة الأبسط وحدها في موعدها، وتترك الحالات الأخرى لتُحسم بعد أن تعمل النسخة الأولى." }, correct: false, why: { en: "It's small, but customers with any other case hit a dead end, with no plan for them.", ar: "النسخة صغيرة، لكن أصحاب الحالات الأخرى يصلون إلى طريق مسدود دون خطة لهم." } },
        { text: { en: "Launch the most common case first, hand damaged goods and missing receipts to staff, then add cases as you learn.", ar: "تطلق الحالة الأشيع أولًا، وتحيل حالات التلف وفقدان الإيصال إلى الموظفين، ثم تضيف الحالات كلما تعلّمت." }, correct: true, why: { en: "It keeps the first version small, covers the failure points and grows from real use.", ar: "هذا يُبقي النسخة الأولى صغيرة، ويغطي مواضع الإخفاق، وينمو من الاستخدام الفعلي." } },
      ],
    },
  },
  {
    skill: "product-thinking.feature-prioritisation",
    lesson: {
      id: "product-thinking.feature-prioritisation",
      title: { en: "Pick what comes first", ar: "اختر ما يأتي أولًا" },
      goals: ["decide"],
      roles: ["founder", "manager", "engineer"],
      minutes: 3,
      slides: [
        { kind: "cover", kicker: { en: "Feature prioritisation", ar: "ترتيب أولويات الميزات" }, title: { en: "The loudest request isn't the most valuable. Weigh what each item is worth against what it costs.", ar: "الطلب الأعلى صوتًا ليس الأعلى قيمة. زِن ما يستحقه كل بند مقابل ما يكلّفه." } },
        { kind: "idea", title: { en: "Look at both sides", ar: "انظر إلى الجانبين" }, body: { en: "Judge by value alone and you chase big, slow projects. Judge by effort alone and your list fills with easy trivia. For each item ask: how much does it help, and for how much work?", ar: "إن حكمت بالقيمة وحدها انجررت إلى مشاريع كبيرة بطيئة، وإن حكمت بالجهد وحده امتلأت قائمتك بأمور سهلة قليلة النفع. فاسأل عن كل بند: كم يفيد، وبأي قدر من العمل؟" } },
        { kind: "steps", title: { en: "Order the list in three moves", ar: "رتّب القائمة في ثلاث خطوات" }, steps: [
          { en: "Rate each item's value to users and the business, and its effort.", ar: "قدّر قيمة كل بند للمستخدمين وللمؤسسة، والجهد الذي يتطلبه." },
          { en: "Check what depends on what: some items unlock others.", ar: "تحقّق مما يعتمد على غيره، فبعض البنود يمهّد الطريق لغيره." },
          { en: "Write down what you're deferring, and why.", ar: "دوّن ما تؤجّله وسبب تأجيله." },
        ] },
        { kind: "contrast", title: { en: "Opinion or evidence", ar: "رأي أم دليل" }, avoid: { en: "\"I'm sure guests want a gym.\"", ar: "«أنا متأكد أن النزلاء يريدون صالة رياضية»." }, instead: { en: "\"Guests keep asking reception for late checkout, and reviews mention it. Start there.\"", ar: "«يطلب النزلاء من الاستقبال تأخير موعد المغادرة مرارًا، وتذكر التقييمات ذلك. لنبدأ من هنا»." } },
        { kind: "script", title: { en: "Deferring without dismissing", ar: "التأجيل دون تجاهل" }, lines: [
          { who: "them", text: { en: "The CEO wants the loyalty card added this quarter.", ar: "يريد الرئيس التنفيذي إضافة بطاقة الولاء هذا الربع." } },
          { who: "you", text: { en: "It's on the list. But online orders are failing at payment right now, which loses sales every day, and the fix is small.", ar: "إنها على القائمة. لكن الطلبات الإلكترونية تتعثر عند الدفع حاليًا، فنخسر مبيعات كل يوم، وإصلاح ذلك لا يتطلب جهدًا كبيرًا." } },
          { who: "them", text: { en: "So the card waits?", ar: "إذن ستنتظر البطاقة؟" } },
          { who: "you", text: { en: "Until the new customer database is ready next month. The card can't work without it, and I'll show him that order.", ar: "حتى تجهز قاعدة بيانات العملاء الجديدة الشهر القادم، فالبطاقة لا تعمل من دونها. وسأعرض عليه هذا الترتيب." } },
        ] },
        { kind: "apply", title: { en: "On your own list", ar: "على قائمتك أنت" }, body: { en: "Take your to-do or project list. Mark each item high or low for value and for effort, note any that must come first, and write one line on what waits.", ar: "خذ قائمة مهامك أو مشاريعك، وضع لكل بند تقديرًا مرتفعًا أو منخفضًا للقيمة وللجهد، وأشِر إلى ما يجب أن يسبق غيره، واكتب سطرًا واحدًا عمّا سيُؤجَّل." } },
      ],
      takeaway: { en: "Rank by value to users and the business against effort, trust evidence over opinion, and say what waits and why.", ar: "رتّب البنود بحسب قيمتها للمستخدمين وللمؤسسة مقارنة بالجهد، وقدّم الدليل على الرأي، ووضّح ما يُؤجَّل ولماذا." },
      practice: {
        situation: { en: "A small online shop has time for one improvement this month. Three team members explain how they'd choose.", ar: "لدى متجر إلكتروني صغير وقت لتحسين واحد هذا الشهر، ويشرح ثلاثة من أعضاء الفريق كيف سيختار كلٌّ منهم." },
        question: { en: "Who is prioritising well?", ar: "من يرتّب الأولويات جيدًا؟" },
        options: [
          { text: { en: "Hisham: \"The hardest one. It's the most interesting to build, and the team will learn the most from it.\"", ar: "هشام: «نختار الأصعب، فهو الأمتع في التنفيذ، وسيتعلّم الفريق منه أكثر مما يتعلّمه من أي خيار آخر»." }, correct: false, why: { en: "That's personal interest, with no reference to value.", ar: "هذا اهتمام شخصي لا علاقة له بالقيمة." } },
          { text: { en: "Dalia: \"The quickest one, whatever it's worth.\"", ar: "داليا: «الأسرع إنجازًا، أيًّا كانت قيمته»." }, correct: false, why: { en: "It weighs effort but ignores value.", ar: "هذا يراعي الجهد ويتجاهل القيمة." } },
          { text: { en: "Majed: \"The one that helps the most customers for the least work. The big redesign can wait.\"", ar: "ماجد: «ما يفيد أكبر عدد من العملاء بأقل جهد، وإعادة التصميم الكبيرة تنتظر»." }, correct: true, why: { en: "It weighs value against effort and says what's deferred.", ar: "هذا يوازن بين القيمة والجهد، ويوضّح ما سيُؤجَّل." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You run training at a bank and have time for one project this quarter: a leadership course a senior VP keeps pushing, a fix to the compliance course staff fail most often, or a nicer course portal.", ar: "تدير التدريب في أحد البنوك، ولديك وقت لمشروع واحد هذا الربع: دورة في القيادة يلحّ عليها نائب رئيس أول، أو إصلاح دورة الامتثال التي يرسب فيها الموظفون أكثر من غيرها، أو واجهة أجمل لمنصة الدورات." },
      question: { en: "What should come first?", ar: "ما الذي ينبغي أن يأتي أولًا؟" },
      options: [
        { text: { en: "The leadership course: the VP is senior and keeps asking, his support matters for your budget, and good leaders lift everyone.", ar: "دورة القيادة، فنائب الرئيس صاحب منصب رفيع ويلحّ في طلبها، ودعمه مهم لميزانيتك، والقادة الجيدون يرتقون بالفريق كله." }, correct: false, why: { en: "It sounds strategic, but it ranks by seniority and persistence, not by evidence of value.", ar: "يبدو هذا استراتيجيًا، لكنه ترتيب بحسب المنصب والإلحاح لا بحسب أدلة القيمة." } },
        { text: { en: "The compliance fix: failures waste staff time and expose the bank, and the work is modest. Tell the VP when his course fits.", ar: "إصلاح دورة الامتثال، فالرسوب يهدر وقت الموظفين ويعرّض البنك للخطر، والعمل محدود. وتبلغ نائب الرئيس موعد دورته." }, correct: true, why: { en: "It weighs value to staff and the bank against effort, and explains what's deferred.", ar: "هذا يوازن بين القيمة للموظفين وللبنك والجهد المطلوب، ويوضّح ما سيُؤجَّل." } },
        { text: { en: "The portal: it's quick to do and everyone will notice it.", ar: "المنصة، فإنجازها سريع وسيلاحظها الجميع." }, correct: false, why: { en: "It's easy and visible, but it adds little real value.", ar: "هي سهلة وظاهرة للعيان، لكن قيمتها الفعلية قليلة." } },
      ],
    },
    advanced: {
      situation: { en: "Next quarter's plan for a home-services booking app: sales wants corporate accounts, citing big clients. Data shows many customers quit at the address step, which corporate accounts would also rely on.", ar: "تضع خطة الربع القادم لتطبيق حجز الخدمات المنزلية. يريد فريق المبيعات حسابات للشركات، مستندًا إلى طلبات عملاء كبار. وتُظهر البيانات أن كثيرًا من العملاء يتركون الحجز عند خطوة إدخال العنوان، وهي خطوة ستعتمد عليها حسابات الشركات أيضًا." },
      question: { en: "How do you order the work?", ar: "كيف ترتّب العمل؟" },
      options: [
        { text: { en: "Fix the address step first, as the data supports, since corporate accounts depend on it. Then build those accounts on top.", ar: "تُصلح خطوة العنوان أولًا كما تشير البيانات، فحسابات الشركات تعتمد عليها، ثم تبني تلك الحسابات فوقها." }, correct: true, why: { en: "It ranks by evidence of impact and respects the dependency, so sales still gets its feature, on a sturdier base.", ar: "هذا يرتّب بحسب أدلة الأثر ويراعي الترابط، فيحصل فريق المبيعات على ما يريد فوق أساس أمتن." } },
        { text: { en: "Corporate accounts first: big clients bring the most revenue, sales knows the market, and the address step can be patched later.", ar: "حسابات الشركات أولًا، فالعملاء الكبار يجلبون أكبر الإيرادات، وفريق المبيعات أعلم بالسوق، ويمكن ترقيع خطوة العنوان لاحقًا." }, correct: false, why: { en: "It rests on opinion and misses that the feature depends on the address fix.", ar: "هذا يقوم على الرأي، ويغفل أن هذه الميزة تعتمد على إصلاح خطوة العنوان." } },
        { text: { en: "Split the team and build both at once, so corporate accounts start this quarter and support still sees progress.", ar: "تقسم الفريق وتبني الأمرين معًا، فيبدأ العمل على حسابات الشركات هذا الربع، ويرى فريق الدعم تقدّمًا أيضًا." }, correct: false, why: { en: "It keeps everyone happy for now, but it ignores the dependency and slows both pieces.", ar: "هذا يُرضي الجميع مؤقتًا، لكنه يتجاهل الترابط ويبطئ العملين كليهما." } },
      ],
    },
  },
];
