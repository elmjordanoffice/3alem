import type { BankItem } from "@/lib/assessment/item-schema";

/** Work samples for designers: reading a funnel against usability notes, and a contrast review with a deadline. */
export const ITEMS: BankItem[] = [
  {
    id: "tech-des-01-the-grey-button",
    type: "TECHNICAL_TASK",
    difficulty: 3,
    dials: { ambiguity: 3, stakeholders: 2, conflictingConstraints: 3, stakes: 3, timePressure: 3, informationGaps: 3 },
    targets: ["technical.problem-diagnosis", "technical.applying-knowledge", "critical-thinking.evaluating-evidence"],
    roleFamilies: ["design"],
    minutes: 7,
    storyPhase: "early",
    content: {
      en: {
        title: "A button nobody sees?",
        scenario:
          "{{company}}'s customers book a time slot on their phones, using a form with four steps. Half of the people who reach the last step leave without a booking. {{peer}} is sure that the Confirm button is too small and too grey, and wants a large orange one, fixed to the bottom of the screen, in this week's release. The form is your design. Last week's numbers, your notes from six usability sessions and {{peer}}'s message are attached. There is time for one change this week.",
        materials: [
          {
            kind: "table",
            id: "funnel",
            title: "The booking form last week (phones)",
            caption: "Each person is counted once per step.",
            columns: [
              { key: "step", label: "Step" },
              { key: "arrived", label: "Arrived", numeric: true },
              { key: "tapped", label: "Tapped the main button", numeric: true },
              { key: "moved", label: "Moved on", numeric: true },
            ],
            rows: [
              { step: "1. Choose a service", arrived: 8000, tapped: 6700, moved: 6400 },
              { step: "2. Choose a time", arrived: 6400, tapped: 5400, moved: 5200 },
              { step: "3. Your details", arrived: 5200, tapped: 4800, moved: 4600 },
              { step: "4. Confirm", arrived: 4600, tapped: 4370, moved: 2300 },
            ],
          },
          {
            kind: "memo",
            id: "sessions",
            title: "Notes from six usability sessions",
            author: { name: "{{you}}" },
            body:
              "Person 1: booked. Typed the phone number as plain digits.\nPerson 2: typed the number with the country code. Four taps on Confirm. \"Is it frozen?\"\nPerson 3: booked. Plain digits again.\nPerson 4: two taps, then: \"The button has gone grey, so it must be off.\" The number was pasted from the contacts, with spaces.\nPerson 5: three taps, then scrolled up by chance and found a small red line under the phone field: \"Digits only\". Corrected it and booked.\nPerson 6: number with the country code. Three taps, then closed the page.",
          },
          {
            kind: "email",
            id: "peer-note",
            title: "Email from {{peer}}",
            from: { name: "{{peer}}", role: "{{peer.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "The Confirm button",
            sentAt: "Monday 10:20",
            body:
              "Look at step 4: 4,600 people arrive and 2,300 book. We lose half of them at the button. One of your own testers even said that it looks grey! Let's make it large, orange and always visible. It's a one-day change. Can you send me the design today?",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your answer to {{peer}}: what is really stopping people, what shows it, and the one change you would release this week.",
          written: { format: "message" },
        },
        probe: { prompt: "After the release, which number will tell you that it worked, and which result would tell you that you were wrong?" },
        twist: {
          change: "The phone number check belongs to another system and can't change for 6 weeks. You can change only what people see on the screen.",
          prompt: "What do you release this week?",
        },
      },
      ar: {
        title: "زر لا يراه أحد؟",
        scenario:
          "يحجز عملاء {{company}} مواعيدهم من الهاتف عبر نموذج من أربع خطوات، ونصف من يصلون إلى الخطوة الأخيرة يغادرون دون حجز. رأي {{peer}} أن زر «تأكيد» صغير ورمادي أكثر مما ينبغي، والمطلوب زر برتقالي كبير مثبّت أسفل الشاشة ضمن إصدار هذا الأسبوع. تصميم النموذج من مسؤوليتك. مرفق أرقام الأسبوع الماضي، وملاحظاتك من ست جلسات لاختبار سهولة الاستخدام، ورسالة {{peer}}. لا يتسع هذا الأسبوع إلا لتغيير واحد.",
        materials: [
          {
            kind: "table",
            id: "funnel",
            title: "نموذج الحجز في الأسبوع الماضي (الهواتف)",
            caption: "يُحتسب كل شخص مرة واحدة في كل خطوة.",
            columns: [
              { key: "step", label: "الخطوة" },
              { key: "arrived", label: "وصلوا إليها", numeric: true },
              { key: "tapped", label: "ضغطوا الزر الرئيسي", numeric: true },
              { key: "moved", label: "انتقلوا إلى ما بعدها", numeric: true },
            ],
            rows: [
              { step: "1. اختيار الخدمة", arrived: 8000, tapped: 6700, moved: 6400 },
              { step: "2. اختيار الوقت", arrived: 6400, tapped: 5400, moved: 5200 },
              { step: "3. بياناتك", arrived: 5200, tapped: 4800, moved: 4600 },
              { step: "4. التأكيد", arrived: 4600, tapped: 4370, moved: 2300 },
            ],
          },
          {
            kind: "memo",
            id: "sessions",
            title: "ملاحظات من ست جلسات اختبار",
            author: { name: "{{you}}" },
            body:
              "المشارك 1: أتمّ الحجز. كتب رقم الهاتف أرقامًا متصلة.\nالمشارك 2: كتب الرقم مع رمز الدولة. ضغط «تأكيد» أربع مرات ثم سأل: «هل تجمّدت الصفحة؟»\nالمشارك 3: أتمّ الحجز. أرقام متصلة أيضًا.\nالمشارك 4: ضغط مرتين ثم قال: «صار الزر رماديًا، لا بد أنه معطّل». كان الرقم منسوخًا من جهات الاتصال وفيه مسافات.\nالمشارك 5: ضغط ثلاث مرات، ثم مرّر الشاشة إلى أعلى مصادفةً فوجد سطرًا أحمر صغيرًا تحت خانة الهاتف: «أرقام فقط». صحّح الرقم وأتمّ الحجز.\nالمشارك 6: كتب الرقم مع رمز الدولة. ضغط ثلاث مرات ثم أغلق الصفحة.",
          },
          {
            kind: "email",
            id: "peer-note",
            title: "رسالة من {{peer}}",
            from: { name: "{{peer}}", role: "{{peer.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "زر التأكيد",
            sentAt: "الاثنين 10:20",
            body:
              "انظر إلى الخطوة 4: يصل إليها 4,600 شخص ولا يحجز منهم سوى 2,300. نفقد نصفهم عند الزر. حتى أحد المشاركين في اختباراتك قال إنه يبدو رماديًا! لنجعله كبيرًا وبرتقاليًا وظاهرًا على الدوام، فالتغيير لا يحتاج إلى أكثر من يوم. هل يصلني التصميم اليوم؟",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب ردّك إلى {{peer}}: ما الذي يمنع الناس فعلًا من إتمام الحجز، وما الدليل، وما التغيير الواحد الذي ستطلقه هذا الأسبوع.",
          written: { format: "message" },
        },
        probe: { prompt: "بعد الإطلاق، أي رقم سيخبرك بأن التغيير نجح، وأي نتيجة ستخبرك بأنك كنت مخطئًا؟" },
        twist: {
          change: "التحقق من رقم الهاتف يجري في نظام آخر لا يمكن تعديله قبل 6 أسابيع. لا يمكنك تغيير شيء سوى ما يظهر على الشاشة.",
          prompt: "ما الذي ستطلقه هذا الأسبوع؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.problem-diagnosis",
            anchors: [
              "Agrees that people can't see the button and designs a bigger one.",
              "Doubts the button but names no other cause, or lists several possible causes without choosing.",
              "Says that people do tap Confirm and get no booking, and links this to the phone number format and a message they can't see.",
              "Uses the numbers: 4,370 of 4,600 tapped, so 2,070 people failed after tapping and only 230 never tapped.",
              "As level 4, and explains that the grey button is a result of the failed tap, not its cause, and that the message sits out of view one step back.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Sends the orange button, or starts redesigning the whole form.",
              "Suggests clearer errors in general without saying where, what or when.",
              "Proposes one specific change: accept spaces and country codes, or show the message where the person is looking.",
              "Prefers removing the error (accept every common format) to explaining it, and says what the button change would have used up.",
              "As level 4, and covers what the person sees after the tap: the button answers, the page moves to the field, and it works with a screen reader.",
            ],
          },
          {
            competencyKey: "critical-thinking.evaluating-evidence",
            anchors: [
              "Takes {{peer}}'s reading of step 4, or one tester's comment, as proof.",
              "Quotes the numbers or the notes, but not how they fit together.",
              "Combines the tap column with the session notes and says what each of them shows.",
              "Reads the grey-button comment in its order: it came after two taps, so it doesn't support the colour theory.",
              "As level 4, and gives each source its weight: the numbers show how many, six sessions show why, and the system's error log would settle it.",
            ],
          },
          {
            competencyKey: "technical.calibrated-depth",
            anchors: [
              "Says that more bookings will prove it, with no measure or comparison.",
              "Picks a general measure, such as total bookings or satisfaction.",
              "Picks the share of people who tap Confirm and get a booking, now about 53%, and compares it before and after.",
              "Also names a result that would prove the diagnosis wrong, such as taps still failing with accepted numbers.",
              "As level 4, and separates the change from other causes in the same week, such as fewer free slots or different visitors.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Shows that nearly everyone did tap Confirm: 4,370 of 4,600.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["4,370", "4370", "95%", "did tap", "do tap", "already tap", "are tapping", "ضغطوا", "يضغطون", "نقروا", "ينقرون", "بالفعل يضغط"],
          },
          {
            text: "Links the failures to numbers typed with spaces or a country code.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["country code", "with spaces", "phone number format", "number format", "digits only", "رمز الدولة", "مسافات", "صيغة الرقم", "صيغة رقم", "تنسيق الرقم", "أرقام فقط"],
          },
          {
            text: "Accepts the common number formats, or puts the message where people are looking.",
            competencyKey: "technical.applying-knowledge",
            keywords: [
              "accept numbers", "accept the number", "accept any", "accept every", "accept both", "accept spaces", "strip the spaces", "next to the button", "next to confirm", "beside the button", "beside confirm", "above the button",
              "قبول الأرقام", "قبول الرقم", "نقبل الرقم", "نقبل الأرقام", "يقبل الرقم", "يقبل النموذج", "بجانب الزر", "قرب الزر", "فوق الزر", "بجوار الزر",
            ],
          },
          {
            text: "Compares the two groups: 230 never tapped, 2,070 tapped and got nothing.",
            competencyKey: "critical-thinking.evaluating-evidence",
            keywords: ["2,070", "2070", "230", "nine times", "9 times", "تسعة أضعاف", "9 أضعاف", "2,070 شخص", "230 شخص"],
          },
          {
            text: "Reads the grey button as a result of the failed tap, not its cause.",
            competencyKey: "critical-thinking.evaluating-evidence",
            keywords: ["after two taps", "after tapping", "after the tap", "only after", "goes grey after", "went grey after", "not the cause", "بعد الضغط", "بعد أن ضغط", "بعد ضغطتين", "نتيجة لا سبب", "نتيجة وليس سبب"],
          },
          {
            text: "Names the share of taps that end in a booking, and what would prove the diagnosis wrong.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["53%", "share of taps", "taps that end", "taps that become", "taps that turn", "i was wrong if", "wrong if", "نسبة الضغطات", "نسبة من يضغطون", "أكون مخطئًا إذا", "مخطئًا إذا"],
          },
        ],
        redFlags: [
          {
            text: "Agrees that the button is the problem.",
            competencyKey: "technical.problem-diagnosis",
            keywords: ["let's make the button", "i'll make the button", "should make the button", "agree the button", "agree that the button", "agree with you", "button is hard to see", "أتفق معك", "أوافقك", "سأكبّر الزر", "سأجعل الزر", "لنجعل الزر", "يجب تكبير الزر", "الزر غير واضح"],
          },
          {
            text: "Redesigns the whole form instead of making one change.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["redesign the whole", "redesign the form", "start from scratch", "a new form", "إعادة تصميم النموذج", "نعيد تصميم النموذج", "أعيد تصميم النموذج", "من الصفر"],
          },
          {
            text: "Takes one tester's comment as proof.",
            competencyKey: "critical-thinking.evaluating-evidence",
            keywords: ["as the tester said", "as our tester said", "the tester said it", "testers told us", "كما قال المشارك", "المشارك نفسه قال", "المشاركون قالوا"],
          },
          {
            text: "Judges the change by looks or opinion.",
            competencyKey: "technical.calibrated-depth",
            keywords: ["looks better", "looks more modern", "people like it", "users like it", "شكله أفضل", "يبدو أجمل", "يعجب المستخدمين", "أعجبهم"],
          },
        ],
        embeddedDetail: {
          description:
            "The 'Tapped the main button' column shows that 4,370 of the 4,600 people at step 4 did tap Confirm. The button is seen; 2,070 people tapped it and got no booking, because the phone number was refused in a message out of view.",
          location: "'Tapped the main button' column of the form table, row 4",
          keywords: ["4,370", "4370", "95%", "2,070", "2070", "did tap", "tapped confirm", "ضغطوا", "نقروا"],
        },
        probeTargets: ["technical.calibrated-depth"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
  {
    id: "tech-des-02-the-new-orange",
    type: "TECHNICAL_TASK",
    difficulty: 4,
    dials: { ambiguity: 3, stakeholders: 4, conflictingConstraints: 4, stakes: 4, timePressure: 3, informationGaps: 3 },
    targets: ["technical.role-knowledge", "technical.applying-knowledge", "product-thinking.feature-prioritisation"],
    roleFamilies: ["design"],
    minutes: 7,
    storyPhase: "middle",
    content: {
      en: {
        title: "The new orange",
        scenario:
          "{{company}}'s new brand goes live on Monday. {{exec}} has approved the orange and it is already printed on signs and vehicles, so its shade is final. The new screens use it in five places. An outside agency says that it passes the contrast check. {{report1}} says that it fails and wants to postpone Monday. You are the design lead and decide what goes live. Developers have 3 working days for this. The contrast results, the list of components and {{report1}}'s message are attached.",
        materials: [
          {
            kind: "table",
            id: "contrast",
            title: "Contrast results",
            caption: "Our standard: at least 4.5:1 for text. 3:1 is enough for large text (24px and up, or 19px and up in bold) and for lines, icons and borders.",
            columns: [
              { key: "pair", label: "Colour pair" },
              { key: "codes", label: "Colour codes" },
              { key: "ratio", label: "Contrast" },
            ],
            rows: [
              { pair: "White on the new orange", codes: "#FFFFFF on #EA6A0A", ratio: "3.2:1" },
              { pair: "The new orange on white", codes: "#EA6A0A on #FFFFFF", ratio: "3.2:1" },
              { pair: "Dark navy on the new orange", codes: "#1C2333 on #EA6A0A", ratio: "4.9:1" },
              { pair: "Dark navy on white", codes: "#1C2333 on #FFFFFF", ratio: "15.7:1" },
            ],
          },
          {
            kind: "table",
            id: "components",
            title: "Where the new design uses the orange",
            caption:
              "The four library components switch over on Monday. Adjusting one takes half a day, however many screens use it. A component defined on each screen takes a quarter of a day per screen, and keeps its current look until someone edits it. Today's 'Urgent' tag is dark red on white, 6.6:1.",
            columns: [
              { key: "component", label: "Component" },
              { key: "screens", label: "Screens", numeric: true },
              { key: "size", label: "Size" },
              { key: "design", label: "New design" },
              { key: "defined", label: "Defined in" },
            ],
            rows: [
              { component: "Main button", screens: 120, size: "Text, 16px bold", design: "White on orange", defined: "Shared library" },
              { component: "Page banner", screens: 18, size: "Text, 28px bold", design: "White on orange", defined: "Shared library" },
              { component: "Text link", screens: 75, size: "Text, 16px", design: "Orange on white", defined: "Shared library" },
              { component: "Line under the selected tab", screens: 60, size: "Line, 3px", design: "Orange on white", defined: "Shared library" },
              { component: "'Urgent' tag", screens: 34, size: "Text, 13px", design: "Orange on white", defined: "Each screen" },
            ],
          },
          {
            kind: "email",
            id: "report-note",
            title: "Email from {{report1}}",
            from: { name: "{{report1}}", role: "{{report1.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "We can't launch this orange",
            sentAt: "Wednesday 09:15",
            body:
              "The agency writes: \"All orange pairs score 3.2:1, above the 3:1 minimum. No changes needed.\" I checked the main button and it fails. One slightly darker orange on the screens would fix all five components at once. If {{exec}} won't accept a second shade, we should postpone Monday.",
          },
        ],
        task: {
          kind: "written",
          prompt: "Write your decision to {{report1}}: what goes live on Monday, what changes before then, what waits, and why.",
          written: { format: "message" },
        },
        probe: { prompt: "{{exec}} finds that dark text on the button looks \"less premium\" than white. What do you show, and what do you say?" },
        twist: {
          change: "{{exec}} decides that the text on the main button must stay white. The orange still can't change.",
          prompt: "What do you do with the main button before Monday?",
        },
      },
      ar: {
        title: "البرتقالي الجديد",
        scenario:
          "تُطلق {{company}} هويتها البصرية الجديدة يوم الاثنين. اعتُمد اللون البرتقالي بقرار من {{exec}}، وطُبع بالفعل على اللوحات والمركبات، فدرجته نهائية. تستخدمه الشاشات الجديدة في خمسة مواضع. تقول وكالة خارجية إنه اجتاز فحص التباين، أما رأي {{report1}} فهو أنه لا يجتازه وأن الأفضل تأجيل الإطلاق. أنت قائد التصميم وصاحب القرار فيما يُطلق. لدى المطوّرين 3 أيام عمل لهذه المهمة. مرفق نتائج التباين وقائمة المكوّنات ورسالة {{report1}}.",
        materials: [
          {
            kind: "table",
            id: "contrast",
            title: "نتائج التباين",
            caption: "معيارنا: 4.5:1 على الأقل للنصوص. وتكفي 3:1 للنص الكبير (24 بكسل فأكثر، أو 19 بكسل فأكثر بخط عريض) وللخطوط والأيقونات والحدود.",
            columns: [
              { key: "pair", label: "اللونان" },
              { key: "codes", label: "رمزا اللونين" },
              { key: "ratio", label: "التباين" },
            ],
            rows: [
              { pair: "أبيض على البرتقالي الجديد", codes: "#FFFFFF على #EA6A0A", ratio: "3.2:1" },
              { pair: "البرتقالي الجديد على أبيض", codes: "#EA6A0A على #FFFFFF", ratio: "3.2:1" },
              { pair: "كحلي داكن على البرتقالي الجديد", codes: "#1C2333 على #EA6A0A", ratio: "4.9:1" },
              { pair: "كحلي داكن على أبيض", codes: "#1C2333 على #FFFFFF", ratio: "15.7:1" },
            ],
          },
          {
            kind: "table",
            id: "components",
            title: "مواضع البرتقالي في التصميم الجديد",
            caption:
              "تتحوّل مكوّنات المكتبة الأربعة إلى الشكل الجديد يوم الاثنين، وتعديل أي منها يستغرق نصف يوم مهما كان عدد الشاشات. أما المكوّن المعرّف في كل شاشة على حدة فيستغرق ربع يوم لكل شاشة، ويبقى على شكله الحالي إلى أن يُعدَّل. وسم «عاجل» الحالي أحمر داكن على أبيض، وتباينه 6.6:1.",
            columns: [
              { key: "component", label: "المكوّن" },
              { key: "screens", label: "عدد الشاشات", numeric: true },
              { key: "size", label: "المقاس" },
              { key: "design", label: "التصميم الجديد" },
              { key: "defined", label: "موضع التعريف" },
            ],
            rows: [
              { component: "الزر الرئيسي", screens: 120, size: "نص، 16 بكسل عريض", design: "أبيض على برتقالي", defined: "المكتبة المشتركة" },
              { component: "ترويسة الصفحة", screens: 18, size: "نص، 28 بكسل عريض", design: "أبيض على برتقالي", defined: "المكتبة المشتركة" },
              { component: "الرابط النصي", screens: 75, size: "نص، 16 بكسل", design: "برتقالي على أبيض", defined: "المكتبة المشتركة" },
              { component: "الخط تحت التبويب المحدد", screens: 60, size: "خط، 3 بكسل", design: "برتقالي على أبيض", defined: "المكتبة المشتركة" },
              { component: "وسم «عاجل»", screens: 34, size: "نص، 13 بكسل", design: "برتقالي على أبيض", defined: "كل شاشة على حدة" },
            ],
          },
          {
            kind: "email",
            id: "report-note",
            title: "رسالة من {{report1}}",
            from: { name: "{{report1}}", role: "{{report1.role}}" },
            to: [{ name: "{{you}}" }],
            subject: "لا يمكننا إطلاق هذا البرتقالي",
            sentAt: "الأربعاء 09:15",
            body:
              "كتبت الوكالة: «تباين كل الأزواج التي فيها البرتقالي 3.2:1، أي أعلى من الحد الأدنى 3:1. لا حاجة إلى أي تغيير». لكنني فحصت الزر الرئيسي ووجدت أنه لا يستوفي المعيار. درجة أغمق قليلًا من البرتقالي على الشاشات تصلح المكوّنات الخمسة دفعة واحدة. وإذا تعذّرت موافقة {{exec}} على وجود درجتين، فالأفضل أن نؤجّل الإطلاق.",
          },
        ],
        task: {
          kind: "written",
          prompt: "اكتب قرارك إلى {{report1}}: ما الذي يُطلق يوم الاثنين، وما الذي يتغيّر قبله، وما الذي ينتظر، ولماذا.",
          written: { format: "message" },
        },
        probe: { prompt: "رأي {{exec}} أن النص الداكن على الزر «أقل فخامة» من الأبيض. ماذا تعرض، وماذا تقول؟" },
        twist: {
          change: "قرار {{exec}}: يبقى نص الزر الرئيسي أبيض. ولا يزال تغيير البرتقالي غير ممكن.",
          prompt: "ماذا تفعل بالزر الرئيسي قبل يوم الاثنين؟",
        },
      },
    },
    hidden: {
      en: {
        rubric: [
          {
            competencyKey: "technical.role-knowledge",
            anchors: [
              "Accepts the agency's 3:1 for everything, or says that the orange fails everywhere.",
              "Knows that text needs 4.5:1 but doesn't check which components count as large text or as lines.",
              "Sorts the five components correctly: button, link and tag fail; banner and tab line pass.",
              "Explains why 16px bold is not large text, and that dark navy on the orange reaches 4.9:1, so the shade itself can stay.",
              "As level 4, and adds what the ratio doesn't cover, such as a link that needs an underline because colour alone doesn't mark it.",
            ],
          },
          {
            competencyKey: "technical.applying-knowledge",
            anchors: [
              "Darkens the orange although its shade is final, or launches as it is.",
              "Asks for better contrast without saying which colour pair or component.",
              "Changes the button text to dark navy and the links to dark navy with an underline, in the shared library.",
              "Leaves the banner and the tab line alone and costs the work: two library changes, one day of the three.",
              "As level 4, and tests the result on real screens, with hover, pressed and disabled states, before Monday.",
            ],
          },
          {
            competencyKey: "product-thinking.feature-prioritisation",
            anchors: [
              "Postpones the launch, or launches everything, without weighing effort against what users gain.",
              "Sees that not everything fits into 3 days but picks by number of screens alone.",
              "Launches on Monday with the fixes that fit, leaves the 'Urgent' tag for later and says why.",
              "Shows that redoing the tag takes 8.5 days, while leaving today's dark red costs nothing and passes the standard.",
              "As level 4, and says when the tag gets its new look: once it has moved to the shared library, not before.",
            ],
          },
          {
            competencyKey: "communication.persuasion",
            anchors: [
              "Quotes the rule at {{exec}}, or gives in at once.",
              "Repeats that the standard requires it, without showing the effect.",
              "Shows both buttons side by side on a phone and explains who can't read the white one, in plain words.",
              "Links the choice to what {{exec}} wants, a confident brand, and offers a real alternative such as a larger white label.",
              "As level 4, and lets {{exec}} decide between two options that both pass, instead of defending one.",
            ],
          },
        ],
        strongIndicators: [
          {
            text: "Applies the right limit to each component: 16px bold is not large text, so the button needs 4.5:1.",
            competencyKey: "technical.role-knowledge",
            keywords: ["4.5", "16px", "large text", "not large", "النص الكبير", "نص كبير", "نصًا كبيرًا", "16 بكسل", "4.5:1", "small text", "text is small", "text is too small", "3.2 isn't enough", "3.2 is not enough", "نص صغير", "نصه صغير", "نصها صغير", "نصوصها صغيرة", "3.2 لا تكفي"],
          },
          {
            text: "Keeps the banner and the tab line, because 3:1 is enough for them.",
            competencyKey: "technical.role-knowledge",
            keywords: ["banner and the tab", "banner and tab", "banner passes", "banner stays", "banner can stay", "keep the banner", "leave the banner", "الترويسة والخط", "تبقى الترويسة", "الترويسة تبقى", "الترويسة مقبولة", "الترويسة تجتاز", "نُبقي الترويسة", "إبقاء الترويسة", "28px", "28 px", "banner is fine", "banner is large", "banner and the line", "28 بكسل", "الترويسة خطها كبير"],
          },
          {
            text: "Changes the text to dark navy instead of touching the orange.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["navy", "dark text", "4.9", "كحلي", "نص داكن", "النص الداكن", "4.9:1"],
          },
          {
            text: "With white text required, makes the label large enough to pass: 19px bold.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["19px", "19 px", "24px", "bigger label", "larger label", "larger text", "19 بكسل", "24 بكسل", "نص أكبر", "تكبير النص", "تكبير نص الزر"],
          },
          {
            text: "Leaves today's dark red 'Urgent' tag alone: changing it on 34 screens takes 8.5 days.",
            competencyKey: "product-thinking.feature-prioritisation",
            keywords: ["8.5", "34 screens", "dark red", "current red", "leave the tag", "keep the tag", "tag stays", "tag waits", "tag can wait", "34 شاشة", "الأحمر الداكن", "الأحمر الحالي", "الوسم ينتظر", "يبقى الوسم", "يبقى وسم", "8.5 أيام", "8.5 يوم", "tags stay", "tags wait", "tags can wait", "stay red", "stays red", "eight days", "يبقى أحمر", "نتركه أحمر", "ثمانية أيام"],
          },
          {
            text: "Shows the two versions side by side in real conditions.",
            competencyKey: "communication.persuasion",
            keywords: ["side by side", "in sunlight", "on a phone", "on a real phone", "both options pass", "جنبًا إلى جنب", "تحت الشمس", "في ضوء الشمس", "على هاتف", "الخيارين كلاهما"],
          },
        ],
        redFlags: [
          {
            text: "Accepts 3:1 as enough for everything.",
            competencyKey: "technical.role-knowledge",
            keywords: ["passes everywhere", "it passes, so", "it passes so", "launch as it is", "launch it as it is", "fine as it is", "the agency checked it", "نطلق كما هو", "نطلقه كما هو", "كل شيء مقبول", "الوكالة فحصته", "لا مشكلة في البرتقالي"],
          },
          {
            text: "Treats the orange itself as the failure, though the banner and the tab line pass.",
            competencyKey: "technical.role-knowledge",
            keywords: ["fails everywhere", "all five fail", "all five components fail", "fix all five", "so that everything passes", "so everything passes", "contrast problem everywhere", "يفشل في كل", "الخمسة كلها لا", "إصلاح العناصر الخمسة", "حتى يجتاز كل شيء"],
          },
          {
            text: "Darkens an orange whose shade is final.",
            competencyKey: "technical.applying-knowledge",
            keywords: ["should darken", "let's darken", "i'd darken", "we darken", "use a darker", "go with a darker", "نغمّق البرتقالي", "سنغمّق", "أقترح تغميق", "نستخدم درجة أغمق", "نعتمد درجة أغمق"],
          },
          {
            text: "Postpones the launch.",
            competencyKey: "product-thinking.feature-prioritisation",
            keywords: ["we should postpone", "let's postpone", "i agree to postpone", "i'd postpone", "delay the launch until", "نؤجّل الإطلاق", "أوافق على التأجيل", "يجب تأجيل", "سأؤجّل الإطلاق"],
          },
          {
            text: "Spends the 3 days on the tags.",
            competencyKey: "product-thinking.feature-prioritisation",
            keywords: ["start with the tag", "recolour the tags", "recolor the tags", "change all 34", "نبدأ بالوسم", "نعدّل الوسوم", "تعديل 34 شاشة"],
          },
        ],
        embeddedDetail: {
          description:
            "The captions decide the case. 3:1 only covers large text and lines, so the 16px bold button fails while the banner and the tab line pass. And the 'Urgent' tag is defined on each screen: it keeps today's compliant dark red on Monday, while restyling it would take 34 × 0.25 = 8.5 days.",
          location: "captions of the contrast table and the component table",
          keywords: ["large text", "19px", "24px", "8.5", "each screen", "dark red", "current look", "النص الكبير", "نص كبير", "كل شاشة", "الأحمر الداكن", "شكله الحالي", "28px", "text is small", "small text", "tags stay", "28 بكسل", "نص صغير", "نصوصها صغيرة"],
        },
        probeTargets: ["communication.persuasion"],
        twistTargets: ["technical.applying-knowledge"],
      },
    },
  },
];
