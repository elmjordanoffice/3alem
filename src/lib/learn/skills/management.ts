import type { SkillTrack } from "./types";

/**
 * Management. Tracks are written against the framework's behavioural anchors
 * for each sub-skill (src/lib/framework/data.ts): the lesson teaches the move
 * from Developing towards Advanced, and the three practice questions are
 * pitched at Developing, Proficient and Advanced.
 */
export const management: SkillTrack[] = [
  {
    skill: "management.planning-prioritisation",
    lesson: {
      id: "management.planning-prioritisation",
      title: { en: "Decide what won't get done", ar: "قرّر ما لن يُنجَز" },
      goals: ["lead", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Planning and prioritisation", ar: "التخطيط وتحديد الأولويات" }, title: { en: "A plan that says yes to everything is a wish list. A real plan says what waits.", ar: "الخطة التي تقبل كل شيء قائمة أمنيات، أما الخطة الحقيقية فتحدد ما الذي سينتظر." } },
        { kind: "idea", title: { en: "Loud isn't the same as important", ar: "الإلحاح لا يعني الأهمية" }, body: { en: "The loudest task isn't always the one that matters. Ask what each task achieves, what it unblocks and how much effort it takes, before asking how soon someone wants it.", ar: "المهمة الأعلى صوتًا ليست دائمًا الأهم. اسأل عمّا تحققه كل مهمة، وما الذي تفتح الطريق إليه، وكم تتطلب من جهد، قبل أن تسأل متى يريدها صاحبها." } },
        { kind: "steps", title: { en: "Sort your week in four moves", ar: "رتّب أسبوعك في أربع خطوات" }, steps: [
          { en: "Rank tasks by importance, then by urgency.", ar: "رتّب المهام بحسب أهميتها، ثم بحسب إلحاحها." },
          { en: "Move up anything others are waiting on.", ar: "قدّم كل ما ينتظره غيرك." },
          { en: "Leave slack for the tasks you already know tend to slip.", ar: "اترك هامشًا زمنيًا للمهام التي تعلم أنها تتأخر عادة." },
          { en: "Say what's deferred or dropped, and tell the people affected.", ar: "أعلن ما سيُؤجَّل أو يُستبعَد، وأبلغ به المتأثرين." },
        ] },
        { kind: "contrast", title: { en: "Explain the trade-off", ar: "اشرح المفاضلة" }, avoid: { en: "Quietly push a request to next month and hope nobody asks.", ar: "أن تؤجل الطلب بصمت إلى الشهر القادم، وتأمل ألا يسأل عنه أحد." }, instead: { en: "\"Your report moves to next month because the audit fixes come first. Here's the new date.\"", ar: "«سيتأجل تقريرك إلى الشهر القادم لأن معالجة ملاحظات التدقيق تأتي أولًا، وهذا هو الموعد الجديد»." } },
        { kind: "apply", title: { en: "Start today", ar: "ابدأ اليوم" }, body: { en: "List everything on your plate. Mark the three things that matter most and anything others are waiting on. Pick one thing to defer and tell the person affected today.", ar: "اكتب كل ما لديك من مهام، وحدّد أهم ثلاث منها وكل ما ينتظره غيرك. ثم اختر مهمة تؤجلها، وأبلغ صاحبها اليوم." } },
      ],
      takeaway: { en: "Rank by importance and urgency, start what others wait on, leave slack for known risks, and say clearly what waits.", ar: "رتّب بحسب الأهمية والإلحاح، وابدأ بما ينتظره غيرك، واترك هامشًا للمخاطر المعروفة، وصرّح بما سينتظر." },
      practice: {
        situation: { en: "Hiba has a client proposal due in two days, a colleague's draft to review and a pile of routine emails. The proposal needs figures from finance first.", ar: "لدى هبة مقترح لعميل موعد تسليمه بعد يومين، ومسودة زميل تحتاج إلى مراجعة، وكومة من الرسائل الروتينية. والمقترح يحتاج أولًا إلى أرقام من فريق المالية." },
        question: { en: "Which plan shows good prioritisation?", ar: "أي خطة تعكس ترتيبًا سليمًا للأولويات؟" },
        options: [
          { text: { en: "Request finance's figures now, review the draft while she waits, then write the proposal; emails can wait.", ar: "تطلب الأرقام من المالية الآن، وتراجع المسودة ريثما تصل، ثم تكتب المقترح وتؤجل الرسائل." }, correct: true, why: { en: "It starts what the proposal depends on first, ranks by importance and is clear about what waits.", ar: "تبدأ بما يعتمد عليه المقترح، وترتّب بحسب الأهمية، وتحدد بوضوح ما سينتظر." } },
          { text: { en: "Clear the routine emails first so her inbox is empty and her head is clear, then give the proposal her full attention.", ar: "تنجز الرسائل الروتينية أولًا حتى يفرغ بريدها ويصفو ذهنها، ثم تمنح المقترح كامل انتباهها دون مقاطعة." }, correct: false, why: { en: "Emails feel urgent but matter least, and finance would get her request late.", ar: "الرسائل تبدو عاجلة لكنها الأقل أهمية، وسيصل طلبها إلى المالية متأخرًا." } },
          { text: { en: "Take each task as it comes, since all of it needs doing this week.", ar: "تتناول المهام بحسب ورودها، فكلها يجب أن تُنجز هذا الأسبوع." }, correct: false, why: { en: "Treating everything as equally urgent leaves the most important work to chance.", ar: "معاملة كل المهام على أنها متساوية في الإلحاح تترك أهمها للمصادفة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your team has two weeks. The CEO's office wants a slide deck by tomorrow, a key client's integration is blocked waiting on your API change, and three minor bugs are open.", ar: "أمام فريقك أسبوعان. مكتب الرئيس التنفيذي يريد عرضًا تقديميًا بحلول الغد، وربط الأنظمة لدى عميل مهم متوقف بانتظار تعديل في واجهة البرمجة من جهتكم، وثلاثة أخطاء بسيطة ما زالت مفتوحة." },
      question: { en: "How do you sequence the work?", ar: "كيف ترتّب العمل؟" },
      options: [
        { text: { en: "Start with the CEO's deck, since it's due first and most visible.", ar: "تبدأ بعرض الرئيس التنفيذي، فموعده الأقرب وهو الأبرز." }, correct: false, why: { en: "It's the most urgent, but it leaves the client blocked and others waiting on you.", ar: "هو الأكثر إلحاحًا، لكن العميل يبقى متوقفًا وغيرك ينتظرك." } },
        { text: { en: "Put someone on the API change first and one person on the deck, and tell the bug reporters their fixes wait a week.", ar: "تكلّف أحدهم بتعديل الواجهة أولًا، وآخر بالعرض، وتبلغ من أبلغوا عن الأخطاء بأن إصلاحها سينتظر أسبوعًا." }, correct: true, why: { en: "It ranks by importance and dependencies and says what's deferred.", ar: "ترتّب العمل بحسب الأهمية والترابط، وتحدد ما سيُؤجَّل." } },
        { text: { en: "Have the whole team fix the three bugs first to clear the board, then move on to the deck and the API change together.", ar: "تكلّف الفريق كله بإصلاح الأخطاء الثلاثة أولًا للفراغ منها، ثم ينتقل الجميع معًا إلى إعداد العرض وتعديل الواجهة." }, correct: false, why: { en: "Quick wins feel productive but delay the work that matters and that others are waiting on.", ar: "الإنجازات السريعة تعطي إحساسًا بالإنتاجية، لكنها تؤخر العمل الأهم الذي ينتظره غيرك." } },
      ],
    },
    advanced: {
      situation: { en: "You're planning a store opening in six weeks. Fit-out depends on a permit that has come late twice before, hiring staff takes four weeks, and the owner, Faisal, wants a marketing launch date locked in now.", ar: "تخطط لافتتاح متجر بعد ستة أسابيع. أعمال التجهيز تتوقف على تصريح تأخر صدوره مرتين من قبل، وتوظيف العاملين يستغرق أربعة أسابيع، والمالك فيصل يريد تثبيت موعد الحملة التسويقية الآن." },
      question: { en: "What's the strongest plan?", ar: "ما أمتن خطة؟" },
      options: [
        { text: { en: "Lock in the launch date now, as Faisal asks, and push every team to hit it.", ar: "تثبّت موعد الإطلاق الآن كما يريد فيصل، وتدفع كل الفرق إلى الالتزام به." }, correct: false, why: { en: "It pleases the owner today but ignores the permit risk that could break the date.", ar: "يرضي ذلك المالك اليوم، لكنه يتجاهل خطر التصريح الذي قد يُسقط الموعد." } },
        { text: { en: "Wait for the permit before planning anything else.", ar: "تنتظر صدور التصريح قبل أن تخطط لأي شيء آخر." }, correct: false, why: { en: "It avoids the permit risk but wastes hiring weeks you need either way.", ar: "تتجنب خطر التصريح، لكنك تهدر أسابيع التوظيف التي تحتاج إليها في كل الأحوال." } },
        { text: { en: "Chase the permit and start hiring now, build in a buffer for the permit, and show Faisal why the launch date should follow it.", ar: "تتابع التصريح وتبدأ التوظيف الآن، وتضع هامشًا زمنيًا لتأخر التصريح، وتشرح لفيصل لماذا ينبغي أن يُحدَّد موعد الإطلاق بعده." }, correct: true, why: { en: "It works the critical path, plans for a known risk and explains the trade-off to the person it affects.", ar: "تعمل على المسار الحرج، وتخطط لخطر معروف، وتشرح المفاضلة لمن يتأثر بها." } },
      ],
    },
  },
  {
    skill: "management.delegation",
    lesson: {
      id: "management.delegation",
      title: { en: "Delegate the outcome, not just the task", ar: "فوّض النتيجة لا المهمة وحدها" },
      goals: ["lead"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Delegation", ar: "التفويض" }, title: { en: "\"Can you handle this?\" isn't delegation. It's a guessing game with a deadline.", ar: "سؤال «هل يمكنك أن تتولى هذا؟» ليس تفويضًا، بل لعبة تخمين لها موعد نهائي." } },
        { kind: "steps", title: { en: "Three things to say when you hand over", ar: "ثلاثة أمور تقولها حين تسلّم مهمة" }, steps: [
          { en: "The outcome: what done looks like.", ar: "النتيجة: كيف يبدو العمل حين يكتمل." },
          { en: "The deadline, and any checkpoints before it.", ar: "الموعد النهائي، وأي محطات متابعة قبله." },
          { en: "The authority: what they decide alone, and what needs you.", ar: "الصلاحيات: ما يقرره وحده، وما يحتاج فيه إليك." },
        ] },
        { kind: "idea", title: { en: "Check in by risk, not by habit", ar: "تابع بقدر المخاطرة لا بحكم العادة" }, body: { en: "An experienced person on a low-risk task may need one check-in. Someone new on client-facing work needs more. When they hit trouble, help them through it rather than taking it back.", ar: "صاحب الخبرة في مهمة قليلة المخاطر قد تكفيه متابعة واحدة، أما المبتدئ في عمل يطّلع عليه العميل فيحتاج إلى أكثر. وحين يتعثر، ساعده على تجاوز العقبة بدل أن تستعيد المهمة منه." } },
        { kind: "script", title: { en: "When it gets hard", ar: "حين تصعب المهمة" }, lines: [
          { who: "them", text: { en: "The vendor won't accept our terms. Maybe you should take this one.", ar: "المورّد يرفض شروطنا، وربما الأفضل أن تتولى الأمر بنفسك." } },
          { who: "you", text: { en: "You've got further than you think. What exactly are they objecting to?", ar: "لقد قطعت شوطًا أبعد مما تظن. على ماذا يعترضون تحديدًا؟" } },
          { who: "them", text: { en: "Payment terms. They want thirty days, not sixty.", ar: "على شروط الدفع، يريدون ثلاثين يومًا بدل ستين." } },
          { who: "you", text: { en: "You can agree to anything down to forty-five. Below that, call me first.", ar: "لك أن توافق على أي مدة حتى خمسة وأربعين يومًا، وما دون ذلك اتصل بي أولًا." } },
        ] },
        { kind: "apply", title: { en: "Hand one over", ar: "سلّم مهمة واحدة" }, body: { en: "Pick one task you've been holding on to. Hand it over with the outcome, the deadline and what they can decide alone. Agree one check-in and keep to it.", ar: "اختر مهمة ما زلت تحتفظ بها، وسلّمها مع النتيجة المطلوبة والموعد وما يحق للمكلَّف أن يقرره وحده. ثم اتفقا على موعد متابعة واحد والتزم به." } },
      ],
      takeaway: { en: "Match the task to the person, then state the outcome, deadline and authority. Check in by risk, and don't take it back at the first bump.", ar: "اختر الشخص المناسب للمهمة، وحدّد النتيجة والموعد والصلاحيات. تابع بقدر المخاطرة، ولا تستعد المهمة عند أول عثرة." },
      practice: {
        situation: { en: "Laila asked Sherif to \"look into the new payroll software\". A week later he's still reading reviews, and she needed a recommendation yesterday.", ar: "طلبت ليلى من شريف أن «يطّلع على برنامج الرواتب الجديد». وبعد أسبوع ما زال يقرأ المراجعات، بينما كانت تحتاج إلى توصية منذ الأمس." },
        question: { en: "What was missing from her request?", ar: "ما الذي غاب عن طلبها؟" },
        options: [
          { text: { en: "She picked the wrong person: someone more decisive would have come back with a recommendation on time.", ar: "اختارت الشخص الخطأ، فزميل أكثر حسمًا كان سيعود إليها بتوصية في الموعد." }, correct: false, why: { en: "Nothing suggests Sherif can't do it; he just didn't know what was expected.", ar: "لا شيء يدل على أن شريف عاجز عن المهمة، فهو لم يعرف ما المتوقع منه فحسب." } },
          { text: { en: "She should have done the research herself.", ar: "كان عليها أن تجري البحث بنفسها." }, correct: false, why: { en: "Keeping the task wouldn't fix the real gap, and would add to her own load.", ar: "الاحتفاظ بالمهمة لا يعالج الثغرة الحقيقية، ويزيد عبء عملها." } },
          { text: { en: "She didn't say what she needed back, by when, or what he could decide.", ar: "لم تحدد ما تريده منه، ولا موعده، ولا ما يحق له أن يقرره." }, correct: true, why: { en: "Without the outcome, deadline and authority, he had to guess what done looked like.", ar: "دون النتيجة والموعد والصلاحيات، اضطر إلى تخمين ما يعنيه إنجاز المهمة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You need someone to organise the team's annual client event. Rami has run events before but is swamped with a product launch. Mona is keen, has time, and has helped on two events.", ar: "تحتاج إلى من ينظّم فعالية العملاء السنوية لفريقك. سبق أن نظّم رامي فعاليات، لكنه غارق في إطلاق منتج جديد. أما منى فمتحمسة ولديها وقت، وقد ساعدت في فعاليتين من قبل." },
      question: { en: "How do you delegate it?", ar: "كيف تفوّض المهمة؟" },
      options: [
        { text: { en: "Give it to Mona with a clear budget, date and guest target, say what she can approve alone, and point her to Rami.", ar: "تسندها إلى منى مع ميزانية واضحة وموعد وعدد مستهدف من الضيوف، وتبيّن ما تعتمده وحدها، وتوجهها إلى رامي." }, correct: true, why: { en: "It matches the task to capacity and skill, and makes the outcome and authority clear.", ar: "توائم بين المهمة والطاقة والمهارة، وتوضح النتيجة المطلوبة والصلاحيات." } },
        { text: { en: "Give it to Rami: he's run these events before, knows the suppliers, and will get it right even with the launch on his plate.", ar: "تسندها إلى رامي، فقد نظّم فعاليات كهذه من قبل ويعرف الموردين، وسينجزها على أكمل وجه رغم انشغاله بالإطلاق." }, correct: false, why: { en: "Experience counts, but loading someone already swamped puts both the launch and the event at risk.", ar: "الخبرة مهمة، لكن تحميل شخص غارق في العمل أصلًا يعرّض الإطلاق والفعالية معًا للخطر." } },
        { text: { en: "Ask both to share it and work out the details between them.", ar: "تطلب منهما أن يتشاركاها ويتفقا على التفاصيل فيما بينهما." }, correct: false, why: { en: "Shared ownership with no clear lead or limits often means no one owns it.", ar: "المسؤولية المشتركة دون قائد واضح أو حدود معروفة تعني غالبًا ألا يتحملها أحد." } },
      ],
    },
    advanced: {
      situation: { en: "You delegated a client's quarterly review to Hala, who is capable but new to this client. Three days before it, she sends a draft with weak analysis. The client matters a lot, and your own week is full.", ar: "فوّضت إلى هالة إعداد المراجعة الفصلية لأحد العملاء، وهي كفؤة لكنها جديدة على هذا العميل. وقبل الموعد بثلاثة أيام أرسلت مسودة تحليلها ضعيف. العميل مهم جدًا، وأسبوعك مزدحم." },
      question: { en: "What's the best move?", ar: "ما أفضل ما تفعله؟" },
      options: [
        { text: { en: "Take the review back and redo the analysis yourself this time, since the client matters too much to risk, and debrief her afterwards.", ar: "تستعيد المراجعة وتعيد التحليل بنفسك هذه المرة، فالعميل أهم من أن تخاطر به، وتناقش معها ما حدث بعد التسليم." }, correct: false, why: { en: "It protects this review but tells Hala she isn't trusted, and fills your week further.", ar: "يحمي ذلك هذه المراجعة، لكنه يوحي إلى هالة بأنك لا تثق بها، ويزيد أسبوعك ازدحامًا." } },
        { text: { en: "Meet her today, point to the gaps, agree the fixes, and set one more check before it goes out.", ar: "تلتقيها اليوم، وتشير إلى مواضع الضعف، وتتفقان على التعديلات، وتحدد مراجعة أخرى قبل الإرسال." }, correct: true, why: { en: "It matches your support to the risk and her experience without taking the task away.", ar: "تجعل دعمك على قدر المخاطرة وخبرتها، دون أن تسحب المهمة منها." } },
        { text: { en: "Leave it with her, since she's capable and needs to learn.", ar: "تتركها لها، فهي كفؤة وتحتاج إلى أن تتعلم." }, correct: false, why: { en: "Trust matters, but with an important client a weak draft needs more support than none.", ar: "الثقة مهمة، لكن المسودة الضعيفة لعميل مهم تحتاج إلى دعم لا إلى تركها وحدها." } },
      ],
    },
  },
  {
    skill: "management.resource-allocation",
    lesson: {
      id: "management.resource-allocation",
      title: { en: "Spend effort where it pays most", ar: "وجّه الجهد إلى حيث يُثمر أكثر" },
      goals: ["lead", "decide"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Resource allocation", ar: "توزيع الموارد" }, title: { en: "Every yes to one request is a no to another. Good managers choose their no on purpose.", ar: "كل موافقة على طلب هي رفض لطلب آخر، والمدير الجيد يختار ما يرفضه عن قصد." } },
        { kind: "contrast", title: { en: "Loudest request vs most valuable", ar: "الطلب الأعلى صوتًا أم الأعلى قيمة" }, avoid: { en: "Give the spare developer to whoever escalated hardest this week.", ar: "أن تمنح المطوّر المتاح لمن صعّد طلبه بإلحاح أكبر هذا الأسبوع." }, instead: { en: "Give them to the work that best serves this quarter's priority, and tell the others what slows down.", ar: "أن تمنحه للعمل الذي يخدم أولوية هذا الربع أكثر من غيره، وتخبر الآخرين بما سيتباطأ." } },
        { kind: "idea", title: { en: "Compare returns, keep a reserve", ar: "قارن العوائد واحتفظ باحتياطي" }, body: { en: "Before committing people or budget, ask what each option would actually return. Then hold a little back: something unplanned always arrives, and a fully booked team can't absorb it.", ar: "قبل أن تخصّص الأفراد أو الميزانية، اسأل عمّا سيعود به كل خيار فعلًا. ثم احتفظ بقدر يسير، فلا بد أن يطرأ ما لم يُخطَّط له، والفريق المشغول بالكامل لا يستطيع استيعابه." } },
        { kind: "script", title: { en: "Saying what gets less", ar: "التصريح بما سيقل نصيبه" }, lines: [
          { who: "them", text: { en: "Why did my project lose its designer?", ar: "لماذا خسر مشروعي مصممه؟" } },
          { who: "you", text: { en: "Because the checkout redesign is this quarter's top priority, and it was short-handed.", ar: "لأن إعادة تصميم صفحة الدفع هي الأولوية الأولى هذا الربع، وكان ينقصها من يعمل عليها." } },
          { who: "them", text: { en: "So what happens to my timeline?", ar: "وماذا عن جدولي الزمني؟" } },
          { who: "you", text: { en: "It slips a month. If that hurts something I don't know about, tell me now.", ar: "سيتأخر شهرًا. وإن كان ذلك يضر بأمر لا أعرفه، فأخبرني الآن." } },
        ] },
        { kind: "apply", title: { en: "Before you next assign work", ar: "قبل أن توزع العمل في المرة القادمة" }, body: { en: "List where your team's time went last month. Mark what served your top priority and what didn't. Move one piece of effort, and keep a small slice free for surprises.", ar: "اكتب أين ذهب وقت فريقك الشهر الماضي، وحدّد ما خدم أولويتك الأولى وما لم يخدمها. انقل جزءًا من الجهد، واترك شريحة صغيرة من الوقت متاحة للمفاجآت." } },
      ],
      takeaway: { en: "Give time, money and people to the highest-value work, say what gets less as a result, and keep a reserve for surprises.", ar: "امنح الوقت والمال والأفراد للعمل الأعلى قيمة، وصرّح بما سيقل نصيبه نتيجة لذلك، واحتفظ باحتياطي للمفاجآت." },
      practice: {
        situation: { en: "Nadia has budget for one hire. Sales complains loudest about workload, but this year's company priority is keeping existing customers, and support is stretched thin.", ar: "لدى نادية ميزانية لتعيين موظف واحد. فريق المبيعات هو الأعلى شكوى من ضغط العمل، لكن أولوية الشركة هذا العام هي الحفاظ على العملاء الحاليين، وفريق الدعم مُنهَك." },
        question: { en: "Which choice reflects good resource allocation?", ar: "أي خيار يعكس توزيعًا سليمًا للموارد؟" },
        options: [
          { text: { en: "Hire for sales, since they've raised it most often.", ar: "تعيّن موظفًا للمبيعات، فهي الأكثر مطالبة." }, correct: false, why: { en: "It answers the loudest request rather than the one that serves the priority.", ar: "يلبّي الطلب الأعلى صوتًا لا الطلب الذي يخدم الأولوية." } },
          { text: { en: "Hire for support, and tell sales how their workload will be handled in the meantime.", ar: "تعيّن موظفًا للدعم، وتوضح لفريق المبيعات كيف سيُعالَج ضغط العمل لديه في هذه الأثناء." }, correct: true, why: { en: "It follows the stated priority and is open about what goes under-resourced.", ar: "يتبع الأولوية المعلنة، ويصرّح بما سيعاني نقصًا في الموارد." } },
          { text: { en: "Split the budget into two part-time roles, one for sales and one for support, so both teams get some relief.", ar: "تقسم الميزانية على وظيفتين بدوام جزئي، واحدة للمبيعات وأخرى للدعم، لينال كل فريق شيئًا من التخفيف." }, correct: false, why: { en: "Splitting evenly avoids choosing, but may leave neither team helped enough.", ar: "القسمة بالتساوي هروب من الاختيار، وقد لا تكفي أيًّا من الفريقين." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your marketing budget for the quarter is fixed. The CEO loves a highly visible billboard idea. Your own tracking shows referrals bring most paying customers, and that channel is underfunded.", ar: "ميزانية التسويق لهذا الربع ثابتة. الرئيس التنفيذي متحمس لفكرة لوحة إعلانية لافتة، بينما تُظهر متابعتك أن الإحالات تجلب معظم العملاء الذين يدفعون، وهذه القناة تعاني نقص التمويل." },
      question: { en: "What do you recommend?", ar: "بماذا توصي؟" },
      options: [
        { text: { en: "Fund the billboard: the CEO backs it, the whole city will see it, and a visible win this quarter could unlock more budget.", ar: "تموّل اللوحة الإعلانية، فالرئيس التنفيذي يؤيدها وسيراها الجميع في المدينة، ونجاح لافت هذا الربع قد يفتح الباب أمام ميزانية أكبر." }, correct: false, why: { en: "Visibility and backing are tempting, but the budget would skip the channel that brings customers.", ar: "الظهور والتأييد مغريان، لكن الميزانية ستتجاوز القناة التي تجلب العملاء." } },
        { text: { en: "Split the budget equally across every channel to be fair.", ar: "تقسم الميزانية بالتساوي على كل القنوات إنصافًا لها." }, correct: false, why: { en: "Even spreading ignores which spending actually serves the goal.", ar: "التوزيع المتساوي يتجاهل أي إنفاق يخدم الهدف فعلًا." } },
        { text: { en: "Fund referrals first, show the CEO why, and be clear that the billboard gets a small test or waits.", ar: "تموّل الإحالات أولًا، وتشرح السبب للرئيس التنفيذي، وتوضح أن اللوحة ستحظى بتجربة محدودة أو ستنتظر." }, correct: true, why: { en: "It puts money where the value comes from and is open about what gets less.", ar: "تضع المال حيث تأتي القيمة، وتصرّح بما سيقل نصيبه." } },
      ],
    },
    advanced: {
      situation: { en: "You run an engineering team of eight. Three projects want more people: a feature sales has promised a client, an upgrade that cuts outages, and an internal tool. Outages have hit twice this quarter.", ar: "تدير فريقًا هندسيًا من ثمانية أفراد، وثلاثة مشاريع تطلب مزيدًا منهم: خاصية وعد بها فريق المبيعات أحد العملاء، وتحديث يقلل الأعطال، وأداة داخلية. وقد وقعت أعطال كبيرة مرتين هذا الربع." },
      question: { en: "How do you allocate the team?", ar: "كيف توزّع الفريق؟" },
      options: [
        { text: { en: "Weigh what each would return, staff the upgrade and the feature, pause the tool, and keep one person free for incidents.", ar: "تقارن عائد كل مشروع، وتخصص أفرادًا للتحديث والخاصية، وتؤجل الأداة، وتُبقي شخصًا واحدًا متاحًا للطوارئ." }, correct: true, why: { en: "It weighs the returns, makes the trade-off explicit and holds capacity for the surprises you know are coming.", ar: "توازن بين العوائد، وتوضح المفاضلة، وتحتفظ بطاقة للمفاجآت التي تعلم أنها آتية." } },
        { text: { en: "Give each project people in the order they asked.", ar: "تمنح كل مشروع أفرادًا بحسب أسبقية طلبه." }, correct: false, why: { en: "Order of asking says nothing about value, and leaves no slack for outages.", ar: "أسبقية الطلب لا تدل على القيمة، ولا تترك هامشًا للأعطال." } },
        { text: { en: "Put all eight on the upgrade until the outages stop, then return to the feature and the internal tool once things are stable.", ar: "تضع الأفراد الثمانية جميعًا على التحديث حتى تتوقف الأعطال، ثم تعود إلى الخاصية والأداة الداخلية بعد أن تستقر الأمور." }, correct: false, why: { en: "It tackles the outages but breaks a promise to a client, and eight people on one job rarely makes it faster.", ar: "يعالج ذلك الأعطال، لكنه يُخلف وعدًا قُطع لعميل، ونادرًا ما يتسارع عمل واحد بحشد ثمانية أفراد عليه." } },
      ],
    },
  },
  {
    skill: "management.performance-management",
    lesson: {
      id: "management.performance-management",
      title: { en: "Name the gap, find the cause", ar: "سمِّ الفجوة وابحث عن سببها" },
      goals: ["lead", "communicate"],
      roles: ["manager", "founder", "hr"],
      minutes: 3,
      slides: [
        { kind: "cover", kicker: { en: "Performance management", ar: "إدارة الأداء" }, title: { en: "\"You need to step up\" tells someone they're falling short. It doesn't tell them how to stop.", ar: "عبارة «عليك أن تبذل جهدًا أكبر» تخبر الموظف بأنه مقصّر، لكنها لا تخبره كيف يتجاوز تقصيره." } },
        { kind: "idea", title: { en: "Specific beats general", ar: "التحديد أنفع من التعميم" }, body: { en: "\"Your reports are sloppy\" starts an argument. \"Two of last month's reports had wrong totals\" starts a conversation. Examples make the gap visible, and the judgment fair.", ar: "عبارة «تقاريرك مهملة» تفتح باب الجدال، أما «في تقريرين من تقارير الشهر الماضي كانت المجاميع خاطئة» فتفتح باب الحوار. الأمثلة تجعل الفجوة واضحة والحكم منصفًا." } },
        { kind: "steps", title: { en: "A performance conversation in four parts", ar: "حديث الأداء في أربعة أجزاء" }, steps: [
          { en: "Describe the gap with one or two real examples.", ar: "صف الفجوة بمثال أو مثالين من الواقع." },
          { en: "Ask what's getting in the way, and listen.", ar: "اسأل عمّا يعيق العمل، وأصغِ." },
          { en: "Agree what good looks like from here.", ar: "اتفقا على الأداء المطلوب من الآن فصاعدًا." },
          { en: "Set a date to review it together.", ar: "حدّدا موعدًا لمراجعته معًا." },
        ] },
        { kind: "script", title: { en: "Finding the cause", ar: "البحث عن السبب" }, lines: [
          { who: "you", text: { en: "Your last three client replies went out two days late. What's happening?", ar: "تأخرت ردودك الثلاثة الأخيرة على العملاء يومين. ما الذي يحدث؟" } },
          { who: "them", text: { en: "Since Ahmad left, I've been covering his accounts as well.", ar: "منذ أن غادر أحمد وأنا أتولى حساباته أيضًا." } },
          { who: "you", text: { en: "Then it's a workload problem, not a skill one. Let's see what we can take off your desk.", ar: "إذن هي مشكلة في حجم العمل لا في المهارة. لنرَ ما الذي يمكن أن نخففه عنك." } },
        ] },
        { kind: "contrast", title: { en: "Skill, motivation or workload?", ar: "مهارة أم دافعية أم عبء عمل؟" }, avoid: { en: "Give the same warning to everyone who misses a target.", ar: "أن توجّه الإنذار نفسه لكل من يخفق في بلوغ هدفه." }, instead: { en: "Teach a skill gap, talk through a motivation dip, and fix a workload problem.", ar: "أن تعلّم من تنقصه المهارة، وتحاور من فترت دافعيته، وتعالج عبء العمل حين يكون هو السبب." } },
        { kind: "rule", text: { en: "Name what's working in the same conversation. It makes the rest believable.", ar: "اذكر ما يُحسنه في الحديث نفسه، فذلك يجعل بقية كلامك أجدر بالتصديق." } },
        { kind: "apply", title: { en: "In your next one-to-one", ar: "في لقائك الفردي القادم" }, body: { en: "If someone's work has slipped, bring two specific examples, ask what's in the way before suggesting anything, and leave with an agreed expectation and a review date.", ar: "إن تراجع أداء أحد أفراد فريقك، فأحضر مثالين محددين، واسأله عمّا يعيقه قبل أن تقترح شيئًا، ولا تنهِ اللقاء قبل الاتفاق على توقع واضح وموعد للمراجعة." } },
      ],
      takeaway: { en: "Use specific examples, find the cause before the fix, agree expectations and a follow-up date, and say what's going well.", ar: "استخدم أمثلة محددة، وابحث عن السبب قبل الحل، واتفق على توقعات واضحة وموعد للمتابعة، واذكر ما يُحسنه الشخص." },
      practice: {
        situation: { en: "Hani's sales calls have dropped from about twenty a week to eight over the past month. His manager, Mahmoud, wants to raise it.", ar: "تراجعت مكالمات هاني البيعية خلال الشهر الماضي من نحو عشرين مكالمة أسبوعيًا إلى ثماني مكالمات، ويريد مديره محمود أن يفاتحه في الأمر." },
        question: { en: "Which opening is most useful?", ar: "أي افتتاحية أنفع؟" },
        options: [
          { text: { en: "\"Your calls went from about twenty a week to eight this month. What's changed?\"", ar: "«انخفضت مكالماتك هذا الشهر من نحو عشرين في الأسبوع إلى ثماني. ما الذي تغيّر؟»" }, correct: true, why: { en: "It names the gap with a specific example and opens a look at the cause.", ar: "تحدد الفجوة بمثال ملموس، وتفتح باب البحث في السبب." } },
          { text: { en: "\"I need to see more effort from you.\"", ar: "«أريد أن أرى منك جهدًا أكبر»." }, correct: false, why: { en: "It's general, so Hani doesn't know what's wrong or what to do about it.", ar: "العبارة عامة، فلا يعرف هاني موضع الخلل ولا ما ينبغي أن يفعله." } },
          { text: { en: "Say nothing for now: one slow month can happen to anyone, and raising it too early might knock his confidence.", ar: "لا يقول شيئًا الآن، فقد يمر أي شخص بشهر بطيء، وفتح الموضوع مبكرًا قد يهز ثقته بنفسه." }, correct: false, why: { en: "Ignoring a clear drop lets the problem grow and makes it look acceptable.", ar: "تجاهل تراجع واضح يترك المشكلة تكبر، ويوحي بأنها مقبولة." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your designer, Aisha, has missed three of her last five handoff dates. Her work, when it arrives, is excellent. You've decided to talk to her this week.", ar: "تأخرت المصممة عائشة عن ثلاثة من آخر خمسة مواعيد تسليم، مع أن عملها حين يصل ممتاز. وقد قررت أن تتحدث معها هذا الأسبوع." },
      question: { en: "How do you run the conversation?", ar: "كيف تدير الحديث؟" },
      options: [
        { text: { en: "List the three missed dates, ask her to be on time from now on, and leave it there.", ar: "تعدد المواعيد الثلاثة التي فاتتها، وتطلب منها الالتزام من الآن فصاعدًا، وتكتفي بذلك." }, correct: false, why: { en: "The examples are specific, but you skip the cause and set no follow-up, so it may happen again.", ar: "الأمثلة محددة، لكنك تتجاوز السبب ولا تحدد موعدًا للمتابعة، فقد يتكرر الأمر." } },
        { text: { en: "Show the three missed dates, ask what's getting in the way, agree how handoffs will work, and set a date to review.", ar: "تعرض المواعيد الثلاثة، وتسألها عمّا يعيقها، وتتفقان على طريقة التسليم، وتحددان موعدًا للمراجعة." }, correct: true, why: { en: "It's specific, explores the cause and ends with clear expectations and a follow-up.", ar: "الحديث محدد، ويبحث في السبب، وينتهي بتوقعات واضحة وموعد للمتابعة." } },
        { text: { en: "Praise her work so she doesn't feel criticised, and hint that timing could be better.", ar: "تمدح عملها كي لا تشعر بالانتقاد، وتلمّح إلى أن الالتزام بالمواعيد يمكن أن يكون أفضل." }, correct: false, why: { en: "Softening it into a hint leaves the problem unaddressed.", ar: "تحويل المشكلة إلى تلميح يتركها دون معالجة." } },
      ],
    },
    advanced: {
      situation: { en: "Two of your agents have low customer ratings. Bilal is new and struggles with the booking system. Rasha, five years in and handling the hardest cases, has seemed disengaged since missing a promotion.", ar: "حصل اثنان من موظفي خدمة العملاء لديك على تقييمات منخفضة: بلال جديد ويواجه صعوبة في نظام الحجز، ورشا، التي أمضت خمس سنوات تتولى فيها أصعب الحالات، تبدو فاترة الحماس منذ أن فاتتها الترقية." },
      question: { en: "How do you handle it?", ar: "كيف تتعامل مع الموقف؟" },
      options: [
        { text: { en: "Put both on the same refresher training so it's fair.", ar: "تُلحقهما بالدورة التدريبية نفسها حرصًا على العدل." }, correct: false, why: { en: "Equal treatment looks fair, but training won't touch Rasha's motivation.", ar: "المساواة في المعاملة تبدو عدلًا، لكن التدريب لن يعالج فتور دافعية رشا." } },
        { text: { en: "Focus on Bilal and give Rasha time, since she knows the job.", ar: "تركز على بلال وتمنح رشا وقتًا، فهي تعرف عملها جيدًا." }, correct: false, why: { en: "It helps one, but leaves a disengaged strong performer drifting.", ar: "يساعد ذلك أحدهما، لكنه يترك موظفة متميزة فاترة الحماس دون اهتمام." } },
        { text: { en: "Coach Bilal on the system; with Rasha, acknowledge her strengths and talk openly about the promotion and what's next for her.", ar: "تدرّب بلال على النظام، وتشيد بنقاط قوة رشا وتتحدث معها بصراحة عن الترقية وما ينتظرها." }, correct: true, why: { en: "It treats a skill gap and a motivation dip differently, and recognises what each does well.", ar: "تعالج نقص المهارة وفتور الدافعية كلًّا بما يناسبه، وتعترف بما يُحسنه كل منهما." } },
      ],
    },
  },
  {
    skill: "management.follow-through",
    lesson: {
      id: "management.follow-through",
      title: { en: "Catch the slip before the deadline", ar: "التقط التعثّر قبل فوات الموعد" },
      goals: ["lead"],
      roles: ["manager", "founder", "freelancer"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Follow-through", ar: "المتابعة حتى الإنجاز" }, title: { en: "A missed deadline is rarely a surprise. The signs were there weeks earlier.", ar: "نادرًا ما يكون فوات الموعد مفاجأة، فعلاماته تظهر قبله بأسابيع." } },
        { kind: "idea", title: { en: "Track milestones, not just deadlines", ar: "تابع المراحل لا المواعيد النهائية وحدها" }, body: { en: "A single deadline only tells you you're late when it's too late. Break the work into milestones, each with one owner, and check against them, so you see a slip while there's still time to act.", ar: "الموعد النهائي الواحد لا يخبرك بالتأخر إلا بعد فوات الأوان. قسّم العمل إلى مراحل لكل منها مسؤول واحد، وتابع التقدم وفقها، فترى التعثّر وما زال لديك وقت للتصرف." } },
        { kind: "steps", title: { en: "Early signs a commitment is slipping", ar: "علامات مبكرة على تعثّر الالتزام" }, steps: [
          { en: "Updates get vaguer: \"nearly there\" two weeks running.", ar: "تصبح التحديثات أكثر غموضًا: «أوشكنا على الانتهاء» أسبوعين متتاليين." },
          { en: "Something the work depends on is late, even if your part looks fine.", ar: "يتأخر أمر يعتمد عليه العمل، حتى لو بدا جزؤك سليمًا." },
          { en: "The owner gets pulled onto something else.", ar: "يُسحب المسؤول عن المهمة إلى عمل آخر." },
        ] },
        { kind: "contrast", title: { en: "When you spot it", ar: "حين تلحظ التعثّر" }, avoid: { en: "Wait for the deadline, then explain why it slipped.", ar: "أن تنتظر الموعد النهائي، ثم تشرح أسباب التأخر." }, instead: { en: "Cut scope, add help or move the date now, and tell everyone affected why.", ar: "أن تقلّص النطاق أو تضيف دعمًا أو تنقل الموعد الآن، وتشرح السبب لكل المتأثرين." } },
        { kind: "rule", text: { en: "Bad news early is a plan. Bad news late is an apology.", ar: "الخبر السيئ المبكر خطة، والخبر السيئ المتأخر اعتذار." } },
        { kind: "apply", title: { en: "Start with one commitment", ar: "ابدأ بالتزام واحد" }, body: { en: "Take your biggest open commitment. Split it into three milestones with one owner each, and put the check-ins in your calendar now.", ar: "خذ أكبر التزام مفتوح لديك، وقسّمه إلى ثلاث مراحل لكل منها مسؤول واحد، وضع مواعيد المتابعة في تقويمك الآن." } },
      ],
      takeaway: { en: "Set milestones with one owner each, check against them, and act on early signs by adjusting scope, help or dates, telling those affected.", ar: "حدّد مراحل لكل منها مسؤول واحد، وتابع التقدم وفقها، وتصرّف عند أول علامة تعثّر بتعديل النطاق أو الدعم أو الموعد، مع إبلاغ المتأثرين." },
      practice: {
        situation: { en: "Ihab's team agreed to launch a new help centre by month end. He set the date but no checkpoints, and a week before launch he finds half the articles unwritten.", ar: "اتفق فريق إيهاب على إطلاق مركز مساعدة جديد بنهاية الشهر. حدّد الموعد دون أي محطات متابعة، وقبل الإطلاق بأسبوع اكتشف أن نصف المقالات لم يُكتب بعد." },
        question: { en: "What would have prevented this?", ar: "ما الذي كان سيمنع ذلك؟" },
        options: [
          { text: { en: "A firmer reminder about the deadline at the kickoff meeting.", ar: "تذكير أكثر حزمًا بالموعد في اجتماع الانطلاق." }, correct: false, why: { en: "A reminder repeats the date but shows nothing about progress along the way.", ar: "التذكير يكرر الموعد، لكنه لا يكشف شيئًا عن التقدم في أثناء العمل." } },
          { text: { en: "Clearing his own calendar in the final week to write the remaining articles himself and make sure they're done.", ar: "أن يفرّغ جدوله في الأسبوع الأخير ليكتب المقالات المتبقية بنفسه ويضمن اكتمالها." }, correct: false, why: { en: "It rescues this launch late and doesn't change how progress is tracked.", ar: "ينقذ ذلك هذا الإطلاق في اللحظة الأخيرة، لكنه لا يغيّر طريقة متابعة التقدم." } },
          { text: { en: "Weekly milestones with an owner for each batch of articles, checked as they went.", ar: "مراحل أسبوعية لكل دفعة من المقالات مسؤول عنها، تُتابَع أولًا بأول." }, correct: true, why: { en: "Milestones and owners would have shown the gap weeks earlier, while there was time to act.", ar: "تحديد المراحل والمسؤولين كان سيكشف الفجوة قبل أسابيع، حين كان في الوقت متسع للتصرف." } },
        ],
      },
    },
    proficient: {
      situation: { en: "You're coordinating a website refresh with three owners. At the halfway check, content is on track, design is a week behind, and development can't start without the designs.", ar: "تنسّق تحديث موقع إلكتروني مع ثلاثة مسؤولين. في مراجعة منتصف المدة، كان المحتوى في موعده، والتصميم متأخرًا أسبوعًا، والتطوير لا يمكن أن يبدأ دون التصاميم." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Meet the designer now to find what's blocking, agree a recovery plan, and update the developer on the new start date.", ar: "تلتقي المصمم الآن لتعرف ما يعيقه، وتتفقان على خطة لتدارك التأخر، وتبلغ المطوّر بموعد البدء الجديد." }, correct: true, why: { en: "You act as soon as work falls behind and keep the owner who depends on it informed.", ar: "تتدخل بمجرد أن يتأخر العمل، وتُبقي المسؤول الذي ينتظر التصاميم على اطلاع." } },
        { text: { en: "Note it and check again at the next milestone: there's still slack in the overall plan, and the designer may well catch up alone.", ar: "تدوّن الأمر وتعود إليه في المرحلة التالية، فما زال في الخطة الكلية متسع، وقد يتدارك المصمم التأخر من تلقاء نفسه." }, correct: false, why: { en: "There may be time on paper, but the delay is already eating into development's window.", ar: "قد يكون في الجدول متسع على الورق، لكن التأخر بدأ يقتطع من الوقت المخصص للتطوير." } },
        { text: { en: "Ask development to start anyway with rough designs.", ar: "تطلب من فريق التطوير البدء على أي حال بتصاميم أولية." }, correct: false, why: { en: "It keeps people busy but risks rework that costs more time than it saves.", ar: "يُبقي ذلك الجميع مشغولين، لكنه يعرّضهم لإعادة عمل تستهلك وقتًا أكثر مما توفّر." } },
      ],
    },
    advanced: {
      situation: { en: "Your team promised a client a reporting dashboard in five weeks. In week two, updates turn vague, a data feed the client owes you is late, and your lead developer is being pulled onto an urgent internal fix.", ar: "وعد فريقك عميلًا بلوحة تقارير خلال خمسة أسابيع. وفي الأسبوع الثاني صارت التحديثات مبهمة، وتأخرت بيانات يُفترض أن يرسلها العميل، وبدأ المطوّر الرئيسي يُسحب إلى إصلاح داخلي عاجل." },
      question: { en: "What's the best move?", ar: "ما أفضل ما تفعله؟" },
      options: [
        { text: { en: "Ask the team to work longer hours for the next three weeks to keep the date, and spare the client the worry by not raising it yet.", ar: "تطلب من الفريق العمل ساعات أطول في الأسابيع الثلاثة القادمة للحفاظ على الموعد، وتُجنّب العميل القلق فلا تفاتحه بالأمر بعد." }, correct: false, why: { en: "It hides the risk and wears the team out, and the date may still slip.", ar: "يُخفي ذلك الخطر ويستنزف الفريق، وقد يفوت الموعد مع ذلك." } },
        { text: { en: "Tell the client now about the late data, agree which reports come first, and protect your developer's time for the project.", ar: "تخبر العميل الآن بتأخر بياناته، وتتفق معه على التقارير التي تأتي أولًا، وتحمي وقت المطوّر للمشروع." }, correct: true, why: { en: "You act on early signs, adjusting scope and resources before the date is at risk, and the client hears it in time.", ar: "تتصرف عند العلامات المبكرة، فتعدّل النطاق والموارد قبل أن يتعرض الموعد للخطر، ويعلم العميل في الوقت المناسب." } },
        { text: { en: "Wait until week four to see whether things recover before saying anything.", ar: "تنتظر حتى الأسبوع الرابع لترى هل تتحسن الأمور قبل أن تقول شيئًا." }, correct: false, why: { en: "By week four there are fewer options, and the client hears it late.", ar: "في الأسبوع الرابع تكون الخيارات أقل، ويعلم العميل متأخرًا." } },
      ],
    },
  },
];
