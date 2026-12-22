import { r, t, type DeepCase } from "./types";

export const adaptabilityCases: DeepCase[] = [
  {
    id: "case:my-project",
    skill: "adaptability.handling-new-information",
    level: 4,
    title: t("The project you started", "المشروع الذي بدأته"),
    scene: [
      t("Eight months ago you convinced the board to fund a customer chatbot. You've spent 300,000 of the 450,000. It was meant to answer half of all questions without a person. It answers 18%.", "أقنعت مجلس الإدارة قبل ثمانية أشهر بتمويل روبوت محادثة للعملاء. أُنفق 300,000 من أصل 450,000. كان يُفترض أن يجيب عن نصف الأسئلة دون تدخل بشري، لكنه يجيب عن 18% منها."),
      t("The supplier says another 100,000 will fix it. The board wants your recommendation on Monday.", "يقول المورّد إن 100,000 أخرى ستحل المشكلة. ويريد المجلس توصيتك يوم الاثنين."),
    ],
    ask: t("How good is each way of reaching a recommendation?", "ما مدى جودة كل طريقة للوصول إلى توصية؟"),
    responses: [
      r(1, null, t("Recommend carrying on. Stopping now would waste the 300,000 already spent.", "توصي بالاستمرار، فالتوقف الآن يهدر الـ300,000 التي أُنفقت."), t("That money is gone either way. The only question is what the next 100,000 buys.", "ذلك المال ذهب في الحالتين. والسؤال الوحيد هو ما الذي ستشتريه الـ100,000 القادمة.")),
      r(4, null, t("Ask yourself in writing: “If I were starting today with 150,000, would I buy this?”", "تسأل نفسك كتابةً: «لو كنت أبدأ اليوم ومعي 150,000، فهل كنت سأشتري هذا؟»."), t("It drops the history and keeps the facts. Writing it down makes it harder to argue around the answer.", "يُسقط الماضي ويُبقي الحقائق. والكتابة تصعّب عليك الالتفاف على الإجابة.")),
      r(3, null, t("Offer the supplier the money in two halves, and stop after the first if it doesn't reach 30%.", "تعرض على المورّد المبلغ على دفعتين، وتتوقف إن لم تبلغ الأولى 30%."), t("Much better than an open cheque. It only works if someone other than you decides whether 28% is close enough.", "أفضل بكثير من شيك مفتوح. لكنه لا ينجح إلا إذا قرر شخص سواك هل نسبة 28% قريبة بما يكفي.")),
      r(2, "rush", t("Recommend stopping, to show the board you can admit a mistake.", "توصي بالإيقاف لتُظهر للمجلس أنك تستطيع الاعتراف بالخطأ."), t("Brave, but it's about how you look. The project might still be worth 100,000; you haven't checked.", "شجاعة، لكنها تتعلق بصورتك. قد يستحق المشروع الـ100,000، وأنت لم تتحقق بعد.")),
      r(4, null, t("Ask a colleague who had no part in the original decision to review it and recommend.", "تطلب من زميل لم يشارك في القرار الأصلي أن يراجعه ويقدم التوصية."), t("You're the person most likely to see reasons to continue. Someone who didn't start it doesn't need it to succeed.", "أنت أكثر شخص يُحتمل أن يرى أسبابًا للاستمرار. أما من لم يبدأه فلا يحتاج إلى نجاحه.")),
    ],
    belief: {
      common: t("The person who started it knows it best, so they should decide what happens next.", "من بدأ المشروع هو الأعرف به، فهو من يقرر مصيره."),
      better: t("Knowing it best and judging it best aren't the same. When a decision was ours and it's going badly, we tend to put more in, partly to prove that we were right.", "الأعرف بالمشروع ليس بالضرورة الأقدر على الحكم عليه. فحين يكون القرار قرارنا وتسوء نتائجه نميل إلى ضخ المزيد، جزئيًا لنثبت أننا كنا على حق."),
    },
    source: {
      cite: "Staw, “Knee-Deep in the Big Muddy”, Organizational Behavior and Human Performance, 1976",
      kind: "research",
      finding: t("Business students gave the most new money to a failing division when they had chosen it themselves. Students who inherited the choice gave less. A 2021 repeat with 365 people didn't find this, so use it as a question to ask yourself, not a rule about people.", "خصّص طلاب إدارة الأعمال أكبر قدر من المال الجديد لقسم متعثر حين كانوا هم من اختاره. أما من ورثوا القرار فخصصوا أقل. ولم تصل دراسة أُعيدت عام 2021 مع 365 مشاركًا إلى النتيجة نفسها، فخذها سؤالًا تطرحه على نفسك لا قاعدة عن الناس."),
    },
    steps: [
      t("Decide what would make you stop, before you see the next result.", "حدد ما الذي سيجعلك تتوقف قبل أن ترى النتيجة التالية."),
      t("Ask: “Would I start this today?”", "اسأل: «هل كنت سأبدأ هذا اليوم؟»."),
      t("Let someone who didn't start it hold the stop button.", "ضع زر الإيقاف في يد شخص لم يبدأه."),
    ],
    experiment: t("List what you're still doing because you started it. Pick one, and ask someone uninvolved whether they'd start it today.", "اكتب ما زلت تفعله لأنك بدأته فحسب. اختر واحدًا، واسأل شخصًا لا علاقة له به هل كان سيبدؤه اليوم."),
  },
  {
    id: "case:ten-minutes-before",
    skill: "adaptability.composure-under-pressure",
    level: 3,
    title: t("Ten minutes before", "قبل عشر دقائق"),
    scene: [
      t("In ten minutes you present to the board for the first time. You know the material. Your heart is racing, your hands are cold, and you've just read the same slide three times.", "ستقدّم عرضك الأول أمام مجلس الإدارة بعد عشر دقائق. أنت متمكن من المادة، لكن قلبك يخفق بسرعة ويديك باردتان، وقد قرأت الشريحة نفسها ثلاث مرات للتو."),
    ],
    ask: t("How good is each way of using the ten minutes?", "ما مدى جودة كل طريقة لاستغلال الدقائق العشر؟"),
    responses: [
      r(3, null, t("Say your first two sentences out loud, twice.", "تقول أول جملتين بصوت مسموع مرتين."), t("Nerves peak at the start. If the opening runs by itself, you have thirty seconds to settle.", "يبلغ التوتر ذروته في البداية. وإن انطلقت الافتتاحية تلقائيًا كسبت نصف دقيقة لتستقر.")),
      r(2, null, t("Tell yourself to calm down until your heart slows.", "تطلب من نفسك أن تهدأ حتى يبطئ نبضك."), t("Going from racing to calm in ten minutes is a long way. Trying and failing gives you something else to worry about.", "الانتقال من التسارع إلى الهدوء في عشر دقائق مسافة طويلة، والإخفاق فيه يضيف إليك قلقًا آخر.")),
      r(4, null, t("Tell yourself “I'm excited”, and think about what could go well.", "تقول لنفسك: «أنا متحمس»، وتفكر فيما قد يسير على ما يرام."), t("Excitement and nerves feel almost the same in the body. Changing the name is a much shorter step than calming down.", "الحماس والتوتر متشابهان جدًا في الجسد، وتغيير الاسم خطوة أقصر بكثير من التهدئة.")),
      r(2, null, t("Go through all 20 slides one last time.", "تراجع الشرائح العشرين كلها للمرة الأخيرة."), t("You know them. Racing through them now mostly finds small doubts to carry into the room.", "أنت تعرفها. والمرور السريع عليها الآن لا يفعل غالبًا سوى إثارة شكوك صغيرة تحملها معك إلى القاعة.")),
      r(1, "stall", t("Ask to be moved to the end of the agenda, so you have time to settle.", "تطلب تأجيل فقرتك إلى نهاية جدول الأعمال لتهدأ."), t("Another hour of the same feeling. And your body learns that the way out is to avoid it.", "ساعة أخرى من الشعور نفسه، ويتعلم جسدك أن المخرج هو التجنب.")),
    ],
    belief: {
      common: t("Nerves are the enemy. You have to calm down before you can do well.", "التوتر عدو، وعليك أن تهدأ قبل أن تؤدي جيدًا."),
      better: t("A racing heart is your body getting ready. Read as “I'm in trouble”, it eats your attention. Read as “I'm excited”, the same energy is on your side.", "خفقان القلب هو جسدك وهو يستعد. إن قرأته بمعنى «أنا في ورطة» استهلك انتباهك، وإن قرأته بمعنى «أنا متحمس» صارت الطاقة نفسها في صفك."),
    },
    source: {
      cite: "Brooks, “Get Excited: Reappraising Pre-Performance Anxiety as Excitement”, Journal of Experimental Psychology: General, 2014",
      kind: "research",
      finding: t("People who told themselves “I am excited” before singing, speaking or doing maths did better than those who told themselves to stay calm. These were short, everyday nerves, not anxiety disorders.", "من قالوا لأنفسهم «أنا متحمس» قبل الغناء أو الإلقاء أو حل مسائل رياضية أدّوا أفضل ممن طلبوا من أنفسهم الهدوء. والحديث هنا عن توتر عابر ومعتاد لا عن اضطرابات القلق."),
    },
    steps: [
      t("Name it aloud: “I'm excited.”", "سمِّه بصوت مسموع: «أنا متحمس»."),
      t("Know your first two sentences by heart.", "احفظ أول جملتين عن ظهر قلب."),
      t("Look at one friendly face while you say them.", "انظر إلى وجه ودود واحد وأنت تقولهما."),
    ],
    experiment: t("Before the next moment that makes you nervous, even a phone call, say “I'm excited” out loud. Note how the first minute goes.", "قبل الموقف القادم الذي يوترك، ولو كان مكالمة هاتفية، قل «أنا متحمس» بصوت مسموع، ولاحظ كيف تمر الدقيقة الأولى."),
  },
  {
    id: "case:three-weeks-later",
    skill: "adaptability.learning-speed",
    level: 3,
    title: t("After the course", "بعد الدورة"),
    scene: [
      t("You've just finished a two-day negotiation course, and it was excellent. In three weeks you'll negotiate the office lease, the biggest contract you've handled.", "أنهيت للتو دورة تفاوض ممتازة استمرت يومين. وبعد ثلاثة أسابيع ستتفاوض على عقد إيجار المكتب، وهو أكبر عقد توليته حتى الآن."),
      t("You can spare about 30 minutes a week until then.", "ولديك نحو 30 دقيقة في الأسبوع حتى ذلك الحين."),
    ],
    ask: t("How good is each way of using that time?", "ما مدى جودة كل طريقة لاستغلال هذا الوقت؟"),
    responses: [
      r(2, null, t("Reread the course notes every week and highlight the key points.", "تعيد قراءة ملاحظات الدورة كل أسبوع وتظلل النقاط الأساسية."), t("It feels productive because everything looks familiar. Recognising a page isn't the same as finding it in your head mid-negotiation.", "يبدو مثمرًا لأن كل شيء مألوف. لكن التعرف على الصفحة غير استحضارها من ذاكرتك وسط التفاوض.")),
      r(4, null, t("Once a week, close the notes, write down everything you remember, then check what you missed.", "مرة كل أسبوع تغلق الملاحظات وتكتب كل ما تتذكره ثم تراجع ما فاتك."), t("Harder and less pleasant, and that's why it works. Pulling something out of memory is what makes it stick.", "أصعب وأقل متعة، ولهذا ينجح. فاستخراج المعلومة من الذاكرة هو ما يثبّتها.")),
      r(4, null, t("Use one technique a week in a small real conversation, such as agreeing a deadline.", "تستخدم أسلوبًا واحدًا كل أسبوع في محادثة حقيقية صغيرة، كالاتفاق على موعد تسليم."), t("You practise when little is at stake, and find out which parts you can really do.", "تتدرب والمخاطرة قليلة، وتكتشف ما الذي تستطيع فعله حقًا.")),
      r(2, null, t("Watch talks by other negotiation experts to get a fuller picture.", "تشاهد محاضرات لخبراء تفاوض آخرين لتكتمل لديك الصورة."), t("More input on top of what you're already forgetting. Interesting, and easy to mistake for progress.", "مدخلات جديدة فوق ما بدأت تنساه. ممتعة، ويسهل أن تظنها تقدمًا.")),
      r(1, "stall", t("Leave it for now, and set aside the evening before the negotiation to review everything while it's fresh.", "تتركها الآن وتخصص الأمسية التي تسبق التفاوض لمراجعة كل شيء ليكون حاضرًا في ذهنك."), t("By then most of it will have gone, and there'll be no time to try any of it.", "عندها سيكون معظمها قد ضاع، ولن يبقى وقت لتجربة أي شيء.")),
    ],
    belief: {
      common: t("To remember something, go over it again.", "لتتذكر شيئًا راجعه مرة أخرى."),
      better: t("Going over it makes it feel known. Trying to recall it makes it known. If practice feels a little hard, that's a good sign.", "المراجعة تجعلك تشعر بأنك تعرفه، أما محاولة استحضاره فتجعلك تعرفه فعلًا. وإن بدا التدرب صعبًا قليلًا فتلك علامة جيدة."),
    },
    source: {
      cite: "Roediger & Karpicke, “Test-Enhanced Learning”, Psychological Science, 2006",
      kind: "research",
      finding: t("A week after reading a passage, students who had tested themselves remembered 61% of it. Those who had only reread it remembered 40%. Five minutes after studying, the rereaders were ahead, which is why it fools us.", "بعد أسبوع من قراءة نص، تذكر الطلاب الذين اختبروا أنفسهم 61% منه، وتذكر من اكتفوا بإعادة القراءة 40%. وبعد خمس دقائق من الدراسة كان معيدو القراءة متقدمين، ولهذا تخدعنا هذه الطريقة."),
    },
    steps: [
      t("Close the page and write what you remember.", "أغلق الصفحة واكتب ما تتذكره."),
      t("Check, and mark only the gaps.", "راجع وعلّم الثغرات فقط."),
      t("Use one idea in a real conversation within a week.", "استخدم فكرة واحدة في محادثة حقيقية خلال أسبوع."),
    ],
    experiment: t("Tomorrow, without looking, write down the main idea of this case. Then use the same trick on the last book or course you finished.", "غدًا، ودون أن تنظر، اكتب الفكرة الرئيسية لهذه الحالة. ثم طبّق الحيلة نفسها على آخر كتاب أو دورة أنهيتها."),
  },
];
