import type { SkillTrack } from "./types";

/**
 * Communication. Tracks are written against the framework's behavioural
 * anchors for each sub-skill (src/lib/framework/data.ts): the lesson teaches
 * the move from one level to the next, and the three practice questions are
 * pitched at Developing, Proficient and Advanced.
 */
export const communication: SkillTrack[] = [
  {
    skill: "communication.listening",
    lesson: {
      id: "communication.listening",
      title: { en: "Hear what isn't said", ar: "اسمع ما لم يُقَل" },
      goals: ["communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Listening", ar: "الإصغاء" }, title: { en: "Most people answer the words. Good listeners answer the worry behind them.", ar: "معظم الناس يردّون على الكلمات، أما المصغي الجيد فيردّ على القلق الكامن وراءها." } },
        { kind: "idea", title: { en: "Two layers in every message", ar: "في كل رسالة طبقتان" }, body: { en: "There's what someone says, and what they need. \"Is the report ready?\" can mean \"My boss is asking and I'm exposed.\" Answer only the first layer and they'll ask again.", ar: "هناك ما يقوله المرء، وهناك ما يحتاج إليه. فسؤال «هل التقرير جاهز؟» قد يعني «مديري يسألني وأنا في موقف حرج». إن رددت على الطبقة الأولى وحدها فسيعود إلى السؤال." } },
        { kind: "steps", title: { en: "Listen in three moves", ar: "أصغِ في ثلاث خطوات" }, steps: [
          { en: "Play back their key point in your own words.", ar: "أعد صياغة فكرته الأساسية بكلماتك." },
          { en: "Ask one question about what matters most to them.", ar: "اسأل سؤالًا واحدًا عن أهم ما يعنيه." },
          { en: "Check the concern you think sits underneath.", ar: "تحقّق من القلق الذي تظنه كامنًا وراء كلامه." },
        ] },
        { kind: "script", title: { en: "Answering the real question", ar: "الرد على السؤال الحقيقي" }, lines: [
          { who: "them", text: { en: "Is the dashboard still on for Thursday?", ar: "هل ما زال موعد لوحة المؤشرات يوم الخميس قائمًا؟" } },
          { who: "you", text: { en: "Yes. It sounds like Thursday matters for something on your side?", ar: "نعم. يبدو أن الخميس مهم لأمر ما لديك؟" } },
          { who: "them", text: { en: "I'm presenting it to the regional director. I can't show broken numbers.", ar: "سأعرضها على المدير الإقليمي، ولا يمكنني أن أعرض أرقامًا غير سليمة." } },
          { who: "you", text: { en: "Then I'll send it Wednesday so you can check the numbers first.", ar: "إذن سأرسلها يوم الأربعاء لتراجع الأرقام أولًا." } },
        ] },
        { kind: "rule", text: { en: "Before you answer, ask yourself: what are they worried about?", ar: "قبل أن تجيب، اسأل نفسك: ما الذي يقلقه؟" } },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "In your next request from a colleague, restate it and ask one question before you reply. Note what you learn that the request didn't say.", ar: "في الطلب القادم من زميل، أعد صياغته واطرح سؤالًا واحدًا قبل أن ترد، ودوّن ما عرفته مما لم يقله الطلب." } },
      ],
      takeaway: { en: "Restate, ask, then check the concern underneath. Answer the need, not just the words.", ar: "أعد الصياغة، واسأل، ثم تحقّق من القلق الكامن. أجب عن الحاجة لا عن الكلمات وحدها." },
      practice: {
        situation: { en: "A teammate says: \"The client keeps changing the brief.\"", ar: "يقول زميل في الفريق: «العميل لا يتوقف عن تغيير المطلوب»." },
        question: { en: "Which reply shows you heard them?", ar: "أي رد يُظهر أنك سمعته؟" },
        options: [
          { text: { en: "\"Clients are like that. Just go with it.\"", ar: "«العملاء هكذا دائمًا، جارِهم فحسب»." }, correct: false, why: { en: "It brushes off the point instead of showing you understood it.", ar: "الرد يتجاهل الفكرة بدل أن يُظهر أنك فهمتها." } },
          { text: { en: "\"So the target keeps moving. What's that doing to your week?\"", ar: "«إذن الهدف يتحرك باستمرار. كيف يؤثر ذلك في أسبوعك؟»" }, correct: true, why: { en: "It plays back the point and asks about the impact on them.", ar: "الرد يعيد صياغة الفكرة ويسأل عن أثرها عليه." } },
          { text: { en: "\"I'll email the client and tell them to stop.\"", ar: "«سأراسل العميل وأطلب منه التوقف»." }, correct: false, why: { en: "It jumps to a fix before you know what they actually need.", ar: "الرد يقفز إلى حل قبل أن تعرف ما يحتاج إليه فعلًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Your manager, Huda, asks: \"Can you give me the hiring numbers by end of day?\" She sounds tense and mentions the CEO twice.", ar: "تسألك مديرتك هدى: «هل يمكنك أن ترسل لي أرقام التوظيف قبل نهاية اليوم؟» وتبدو متوترة وتذكر الرئيس التنفيذي مرتين." },
      question: { en: "What's the best response?", ar: "ما أفضل رد؟" },
      options: [
        { text: { en: "\"Sure, I'll send the spreadsheet by five.\"", ar: "«بالتأكيد، سأرسل الجدول قبل الخامسة»." }, correct: false, why: { en: "It answers the literal request but misses why she's tense, so the numbers may not help her.", ar: "الرد يلبّي الطلب حرفيًا لكنه يتجاهل سبب توترها، فقد لا تفيدها الأرقام." } },
        { text: { en: "\"Yes. Is this for the CEO? If so, what does he want to know, so I can shape it?\"", ar: "«نعم. هل هي للرئيس التنفيذي؟ إن كانت كذلك فما الذي يريد معرفته لأرتّبها على هذا الأساس؟»" }, correct: true, why: { en: "It checks the concern behind the request and tailors the answer to the real need.", ar: "الرد يتحقّق من القلق وراء الطلب ويفصّل الإجابة على الحاجة الحقيقية." } },
        { text: { en: "\"You seem stressed. Do you want to talk about it?\"", ar: "«تبدين متوترة، هل تريدين أن نتحدث؟»" }, correct: false, why: { en: "It notices the feeling but leaves the work question unanswered.", ar: "الرد يلاحظ الشعور لكنه يترك سؤال العمل بلا جواب." } },
      ],
    },
    advanced: {
      situation: { en: "In a project review, Tariq says the plan is \"fine\" three times, but he doesn't mention his team's part, which is the riskiest piece.", ar: "في مراجعة مشروع يقول طارق إن الخطة «جيدة» ثلاث مرات، لكنه لا يذكر الجزء الخاص بفريقه، وهو أكثر الأجزاء خطورة." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Take \"fine\" at face value and move to the next item.", ar: "تأخذ كلمة «جيدة» على ظاهرها وتنتقل إلى البند التالي." }, correct: false, why: { en: "The gap between his words and what he avoids is the signal you'd miss.", ar: "الفجوة بين كلامه وما يتجنبه هي الإشارة التي ستفوتك." } },
        { text: { en: "Ask in front of everyone why he's avoiding his team's part.", ar: "تسأله أمام الجميع لماذا يتجنب الحديث عن جزء فريقه." }, correct: false, why: { en: "Putting him on the spot makes him defend himself rather than open up.", ar: "إحراجه أمام الآخرين يدفعه إلى الدفاع بدل الانفتاح." } },
        { text: { en: "After the meeting, ask him privately how his team's piece is really going, and what would help.", ar: "بعد الاجتماع تسأله على انفراد كيف يسير جزء فريقه فعلًا، وما الذي قد يساعد." }, correct: true, why: { en: "You noticed what was missing and explored it tactfully, where he can be honest.", ar: "لاحظت ما غاب عن كلامه واستكشفته بلباقة، حيث يستطيع أن يكون صريحًا." } },
      ],
    },
  },
];
