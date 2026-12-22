import { r, t, type DeepCase } from "./types";

export const leadershipCases: DeepCase[] = [
  {
    id: "case:ten-minute-fix",
    skill: "leadership.developing-others",
    level: 3,
    title: t("The ten-minute fix", "إصلاح في عشر دقائق"),
    scene: [
      t("Noura joined your team four months ago. Every week she brings you her client summary with the last section empty: “I wasn't sure about this part. Could you have a look?” You can finish it in ten minutes, and you usually do. The summaries that go out are excellent.", "انضمت نورة إلى فريقك قبل أربعة أشهر. تأتيك كل أسبوع بملخص العميل وقسمه الأخير فارغ: «لم أكن متأكدة من هذا الجزء، هل تلقي نظرة؟». يمكنك إنهاؤه في عشر دقائق، وهذا ما تفعله غالبًا، فتخرج الملخصات ممتازة."),
      t("It's 16:40. The client expects this one at 17:30, and she's at your desk again.", "الساعة الآن 16:40، والعميل ينتظر الملخص عند 17:30، ونورة تقف أمام مكتبك مرة أخرى."),
    ],
    ask: t("How good is each response, for today and for the months ahead?", "ما مدى جودة كل تصرف، لليوم وللأشهر القادمة؟"),
    responses: [
      r(2, "takeover", t("Finish it yourself so the client isn't kept waiting, then book an hour next week to show her how you build that section.", "تُكمله بنفسك كي لا ينتظر العميل، ثم تحجز معها ساعة كاملة في الأسبوع القادم لتريها خطوة بخطوة كيف تبني هذا القسم."), t("The client is safe today, but the section has landed on your desk again. An hour of watching you is not the same as trying it.", "العميل بخير اليوم، لكن القسم عاد إلى مكتبك من جديد. ومشاهدتك ساعة كاملة لا تعادل أن تجرّب بنفسها.")),
      r(4, null, t("Ask what she'd write if you were on a plane. Give her 15 minutes to draft it, then one comment before it goes.", "تسألها: ماذا كنتِ ستكتبين لو كنتُ في الطائرة؟ وتمنحها 15 دقيقة لكتابته، ثم تعلّق تعليقًا واحدًا قبل الإرسال."), t("She does the thinking while you're there to catch a serious mistake, and the client still gets it by 17:30.", "هي التي تفكر، وأنت حاضر لتدارك أي خطأ جسيم، ويصل الملخص إلى العميل في موعده.")),
      r(2, "push", t("Tell her the last section is hers from now on, and that you won't be checking it.", "تخبرها بأن القسم الأخير صار مسؤوليتها من الآن، وأنك لن تراجعه."), t("Right direction, wrong jump. Going from full rescue to no net, 50 minutes before a deadline, teaches fear more than skill.", "الاتجاه صحيح لكن القفزة خاطئة. الانتقال من إنقاذ كامل إلى غياب أي سند قبل الموعد بخمسين دقيقة يعلّم الخوف أكثر مما يعلّم المهارة.")),
      r(3, "takeover", t("Write the section together: you type, and explain each choice as you make it.", "تكتبان القسم معًا: أنت تكتب وتشرح كل اختيار أثناء ذلك."), t("She hears how you think, which helps once. But the keyboard is yours, so next week's section will probably be empty too.", "تسمع طريقة تفكيرك، وهذا مفيد مرة واحدة. لكن لوحة المفاتيح بيدك، والأرجح أن قسم الأسبوع القادم سيأتي فارغًا أيضًا.")),
      r(1, "smooth", t("Move the client summary to Sami, who needs less help, and give Noura work she can finish alone.", "تنقل ملخص العميل إلى سامي لأنه يحتاج إلى مساعدة أقل، وتعطي نورة عملًا تستطيع إنهاءه وحدها."), t("Everyone's week gets easier and Noura stops growing. She also learns that admitting doubt costs her the work.", "يصبح أسبوع الجميع أسهل ويتوقف نمو نورة. وتتعلم أيضًا أن الاعتراف بالتردد يكلّفها العمل نفسه.")),
    ],
    belief: {
      common: t("Stepping in is the supportive thing to do. People learn by seeing it done well.", "التدخل هو الدعم الحقيقي، فالناس يتعلمون حين يرون العمل متقنًا."),
      better: t("Each time you finish the work, the next step moves from their desk to yours. People build a skill by attempting it and getting a reaction. Help that removes the attempt mostly keeps today tidy.", "كلما أكملت العمل عنهم انتقلت الخطوة التالية من مكتبهم إلى مكتبك. تُبنى المهارة بالمحاولة ثم تلقّي ردّ عليها، أما المساعدة التي تلغي المحاولة فكل ما تفعله أنها ترتّب يومك."),
    },
    source: {
      cite: "Oncken & Wass, “Management Time: Who's Got the Monkey?”, Harvard Business Review, 1974",
      kind: "practice",
      finding: t("A classic article on how work climbs back up to the manager, one “could you have a look?” at a time. It's a working method, not an experiment.", "مقال كلاسيكي عن الطريقة التي يعود بها العمل إلى المدير مع كل «هل تلقي نظرة؟». وهو أسلوب عملي لا تجربة علمية."),
    },
    steps: [
      t("Before touching it, ask: “What would you write if I weren't here?”", "قبل أن تلمس العمل اسأل: «ماذا كنت ستكتب لو لم أكن هنا؟»."),
      t("Agree the smallest next step they own, and when you'll see it.", "اتفقا على أصغر خطوة تالية يملكها هو، ومتى ستراها."),
      t("React to their attempt with one comment, then hand it back.", "علّق على محاولته تعليقًا واحدًا، ثم أعد العمل إليه."),
    ],
    experiment: t("The next time someone brings you half-finished work, don't take it. Ask what they'd do, then stay quiet and count to ten.", "حين يأتيك أحد بعمل نصف مكتمل، لا تأخذه منه. اسأله عمّا كان سيفعله، ثم اصمت وعُدّ إلى عشرة."),
  },
  {
    id: "case:more-mistakes",
    skill: "leadership.ownership",
    level: 4,
    title: t("The number that doubled", "الرقم الذي تضاعف"),
    scene: [
      t("Three months ago you took over an operations team where people rarely raised problems. You've worked on that: you ask, you thank people, you fix what they report.", "تسلّمت قبل ثلاثة أشهر فريق عمليات نادرًا ما يبلّغ أفراده عن المشكلات. عملتَ على تغيير ذلك: تسأل، وتشكر، وتعالج ما يُبلَّغ عنه."),
      t("This morning your director called, worried: “Mistakes have more than doubled since you started. What's going wrong?”", "اتصل بك مديرك هذا الصباح قلقًا: «الأخطاء زادت على الضعف منذ توليت الفريق. ما الذي يحدث؟»."),
    ],
    facts: {
      head: [t("Per month", "شهريًا"), t("Before you", "قبلك"), t("Now", "الآن")],
      rows: [
        [t("Mistakes reported by the team", "أخطاء أبلغ عنها الفريق"), t("6", "6"), t("14", "14")],
        [t("Customer complaints", "شكاوى العملاء"), t("31", "31"), t("27", "27")],
        [t("Orders handled", "الطلبات المنجزة"), t("5,200", "5,200"), t("5,300", "5,300")],
      ],
    },
    ask: t("How good is each response to your director's question?", "ما مدى جودة كل رد على سؤال مديرك؟"),
    responses: [
      r(2, null, t("“You're right, this is on me. Give me a quarter and I'll turn it around.”", "«معك حق، والمسؤولية عليّ. امنحني ربع سنة وسأصلح الوضع»."), t("It sounds like ownership, but it accepts a story the numbers don't support. The people who spoke up will pay for it.", "يبدو تحمّلًا للمسؤولية، لكنه يقبل رواية لا تؤيدها الأرقام، وسيدفع ثمنها من تجرّؤوا على الكلام.")),
      r(1, "push", t("Set the team a target: back to six reported mistakes a month by March.", "تضع للفريق هدفًا: العودة إلى ستة أخطاء مبلّغ عنها شهريًا بحلول مارس."), t("You'll hit it. People will simply stop reporting, and the next serious problem will reach the customer first.", "ستحقق الهدف، لأن الناس سيتوقفون عن الإبلاغ ببساطة، وستصل المشكلة الكبيرة القادمة إلى العميل أولًا.")),
      r(4, null, t("Show both lines: reports up, complaints down, same volume. “We're now seeing what was already there.”", "تعرض المؤشرين معًا: البلاغات ارتفعت والشكاوى انخفضت وحجم العمل لم يتغير. «صرنا نرى ما كان موجودًا أصلًا»."), t("It answers the real question with evidence, and protects the behaviour you've spent three months building.", "يجيب عن السؤال الحقيقي بالدليل، ويحمي السلوك الذي بنيته خلال ثلاثة أشهر.")),
      r(2, "smooth", t("Ask the team to keep reporting, but only the serious ones, so the number is easier to explain.", "تطلب من الفريق مواصلة الإبلاغ عن الأخطاء الجسيمة فقط، ليسهل شرح الرقم."), t("Small slips are where patterns show first. And “only if it's serious” is an invitation to decide that it isn't.", "تظهر الأنماط أولًا في الهفوات الصغيرة. وعبارة «الجسيمة فقط» دعوة إلى اعتبار الخطأ غير جسيم.")),
      r(4, null, t("Go through the 14 with the team: which are new, and which used to happen without anyone saying so?", "تراجع البلاغات الأربعة عشر مع الفريق: أيها جديد، وأيها كان يحدث دون أن يذكره أحد؟"), t("You might be wrong, and this finds out. It also turns the reports into fixes, which is the point of having them.", "قد تكون مخطئًا، وهذه الخطوة تكشف ذلك. كما أنها تحوّل البلاغات إلى حلول، وهذه غايتها أصلًا.")),
    ],
    belief: {
      common: t("A good team makes fewer mistakes, so a rising count means things are getting worse.", "الفريق الجيد أخطاؤه أقل، فارتفاع العدد يعني أن الوضع يسوء."),
      better: t("The count you see is mistakes made multiplied by willingness to say so. When a team starts to feel safe, the number goes up first. Watch it next to something people can't hide, such as complaints.", "الرقم الذي تراه هو الأخطاء الفعلية مضروبة في الاستعداد للحديث عنها. حين يبدأ الفريق بالشعور بالأمان يرتفع الرقم أولًا. اقرأه إلى جانب مؤشر لا يمكن إخفاؤه، مثل الشكاوى."),
    },
    source: {
      cite: "Edmondson, “Learning from Mistakes Is Easier Said Than Done”, Journal of Applied Behavioral Science, 1996",
      kind: "research",
      finding: t("In eight hospital units, those with better leadership and teamwork had higher rates of detected medication errors. The likely reason: people there were more willing to report. It's a small study, so treat it as a strong hint.", "في ثماني وحدات بأحد المستشفيات، سجّلت الوحدات ذات القيادة والعمل الجماعي الأفضل معدلات أعلى من أخطاء الأدوية المكتشفة. والتفسير الأرجح أن العاملين فيها كانوا أكثر استعدادًا للإبلاغ. الدراسة صغيرة، فاعتبرها مؤشرًا قويًا."),
    },
    steps: [
      t("Pair every “bad news” number with one people can't hide.", "اقرن كل رقم يحمل خبرًا سيئًا برقم آخر لا يمكن إخفاؤه."),
      t("When someone reports a problem, thank them first and ask second.", "حين يبلّغك أحد عن مشكلة، اشكره أولًا ثم اسأل."),
      t("Tell people what changed because they spoke up.", "أخبر الناس بما تغيّر لأنهم تكلموا."),
    ],
    experiment: t("In your next team meeting, share a mistake you made this month and what it taught you. Notice who goes second.", "في اجتماع فريقك القادم، اذكر خطأ ارتكبته هذا الشهر وما تعلمته منه، ولاحظ من سيتكلم بعدك."),
  },
  {
    id: "case:borrowed-analyst",
    skill: "leadership.influence-without-authority",
    level: 3,
    title: t("Two days of Lama", "يومان من وقت لمى"),
    scene: [
      t("The customer list your project depends on is full of duplicates. Lama, an analyst in another department, could clean it in two days. Her manager Salem doesn't report to you, and his team is known to be stretched.", "قائمة العملاء التي يعتمد عليها مشروعك مليئة بالتكرار. تستطيع لمى، وهي محللة في إدارة أخرى، تنظيفها في يومين. مديرها سالم لا يتبعك، والمعروف أن فريقه مضغوط."),
      t("The board sees the list on the 28th. You're fairly sure he'll say no.", "سيطّلع مجلس الإدارة على القائمة يوم 28، وأنت شبه متأكد من أن سالمًا سيرفض."),
    ],
    ask: t("How good is each way of getting the help?", "ما مدى جودة كل طريقة للحصول على المساعدة؟"),
    responses: [
      r(2, "smooth", t("Mention to Salem how badly your project needs an analyst, and give him the chance to offer Lama himself.", "تذكر لسالم في حديث عابر مدى حاجة مشروعك إلى محلل، وتترك له الفرصة كي يعرض مساعدة لمى بنفسه."), t("Hints feel polite to the person hinting. The other person often doesn't notice they've been asked anything.", "التلميح يبدو مهذبًا لمن يلمّح، لكن الطرف الآخر كثيرًا ما لا ينتبه إلى أنه طُلب منه شيء.")),
      r(1, "push", t("Ask your director to raise it with Salem's director, so it comes with some weight.", "تطلب من مديرك أن يثير الأمر مع مدير سالم، ليأتي الطلب بثقل أكبر."), t("You may get the two days, and Salem will remember he was never asked. The next request starts from below zero.", "قد تحصل على اليومين، لكن سالمًا سيتذكر أن أحدًا لم يسأله، وسيبدأ طلبك القادم من تحت الصفر.")),
      r(3, null, t("Offer to take something off his team's plate first, then ask for Lama's time.", "تعرض أولًا أن تخفف عن فريقه عملًا ما، ثم تطلب وقت لمى."), t("A fair exchange builds goodwill. Just make the request itself clear, or it looks like a favour with a hidden price.", "التبادل العادل يبني حسن النية. لكن اجعل الطلب نفسه واضحًا، وإلا بدا معروفًا له ثمن خفي.")),
      r(4, null, t("Ask him: “Could Lama give me two days before the 28th? It fixes the list the board will see.”", "تسأله: «هل يمكن أن تعطيني لمى يومين قبل يوم 28؟ ستصلح القائمة التي سيراها مجلس الإدارة»."), t("Specific, honest and easy to answer. If it's a no, you'll hear the real reason and can work with it.", "طلب محدد وصادق ويسهل الرد عليه. وإن كان الجواب لا، فستعرف السبب الحقيقي وتتعامل معه.")),
      r(2, "stall", t("Wait for a quieter week in his team, and start the clean-up yourself in the meantime.", "تنتظر أسبوعًا أهدأ لدى فريقه، وتبدأ التنظيف بنفسك في هذه الأثناء."), t("Considerate, but you've answered for him. The quiet week may never come, and the 28th will.", "تصرّف مراعٍ، لكنك أجبت نيابة عنه. قد لا يأتي الأسبوع الهادئ أبدًا، أما يوم 28 فسيأتي.")),
    ],
    belief: {
      common: t("If people are busy they'll say no, so it's better to hint, wait or go through someone senior.", "المشغول سيرفض، فالأفضل أن تلمّح أو تنتظر أو تمرّ عبر مسؤول أعلى."),
      better: t("We think about what a yes would cost the other person. They think about how awkward it is to say no. So we expect far more refusals than we'd really get, and many useful requests are never made.", "نحن نفكر في كلفة الموافقة على الطرف الآخر، بينما يفكر هو في حرج الرفض. لذلك نتوقع رفضًا أكثر بكثير مما سنلقاه فعلًا، وتبقى طلبات مفيدة كثيرة دون أن تُطرح."),
    },
    source: {
      cite: "Flynn & Lake, “If You Need Help, Just Ask”, Journal of Personality and Social Psychology, 2008",
      kind: "research",
      finding: t("Across several studies, people asking for help consistently underestimated how likely others were to agree. Most requests were small and face to face, so expect less of an effect for big favours.", "في عدة دراسات، قلّل طالبو المساعدة باستمرار من احتمال موافقة الآخرين. كانت معظم الطلبات صغيرة ووجهًا لوجه، فتوقّع أثرًا أقل في الطلبات الكبيرة."),
    },
    steps: [
      t("Name the person, the amount and the date: “two days before the 28th”.", "سمِّ الشخص والمقدار والموعد: «يومان قبل يوم 28»."),
      t("Say what it makes possible, in one line.", "اذكر في سطر واحد ما الذي سيتيحه ذلك."),
      t("Make no easy: “If that doesn't work, what would?”", "سهّل عليه الرفض: «إن لم يناسبك ذلك، فما الذي يناسبك؟»."),
    ],
    experiment: t("Pick one request you've been putting off. Write down how likely a yes is, then ask directly and compare.", "اختر طلبًا كنت تؤجله. اكتب احتمال الموافقة كما تتوقعه، ثم اطلب مباشرة وقارن."),
  },
];
