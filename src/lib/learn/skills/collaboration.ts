import type { SkillTrack } from "./types";

/**
 * Collaboration and emotional intelligence. Tracks are written against the
 * framework's behavioural anchors for each sub-skill
 * (src/lib/framework/data.ts): the lesson teaches the move from one level to
 * the next, and the three practice questions are pitched at Developing,
 * Proficient and Advanced.
 */
export const collaboration: SkillTrack[] = [
  {
    skill: "collaboration.self-awareness",
    lesson: {
      id: "collaboration.self-awareness",
      title: { en: "Find your part in it", ar: "ابحث عن دورك في الموقف" },
      goals: ["communicate", "decide"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Self-awareness", ar: "الوعي الذاتي" }, title: { en: "\"I'm a perfectionist\" isn't self-awareness. \"I sat on this report for a week\" is.", ar: "قولك «أنا أسعى إلى الكمال» ليس وعيًا ذاتيًا، أما «أخّرت هذا التقرير أسبوعًا» فهو كذلك." } },
        { kind: "contrast", title: { en: "General or specific?", ar: "عام أم محدد؟" }, avoid: { en: "\"I can be impatient sometimes.\"", ar: "«أفقد صبري أحيانًا»." }, instead: { en: "\"I cut Lina off twice in the review, so she stopped raising issues. Next time I'll let her finish.\"", ar: "«قاطعت لينا مرتين في المراجعة فتوقفت عن طرح المشكلات، وفي المرة القادمة سأدعها تكمل»." } },
        { kind: "idea", title: { en: "Know your usual pull", ar: "اعرف ميلك المعتاد" }, body: { en: "Everyone has habits that bend their judgment: trusting people who think like them, defending their own idea, rushing when tired. Knowing yours tells you when to slow down.", ar: "لكل منا عادات تحرف حكمه: أن يثق بمن يفكر مثله، أو يدافع عن فكرته، أو يستعجل حين يتعب. ومعرفة عاداتك تخبرك متى تتمهّل." } },
        { kind: "steps", title: { en: "Before a tense meeting or a big call", ar: "قبل اجتماع متوتر أو قرار مهم" }, steps: [
          { en: "Ask yourself: how might I be making this harder?", ar: "اسأل نفسك: كيف قد أكون سببًا في تعقيد هذا الأمر؟" },
          { en: "Name the habit most likely to sway your judgment here.", ar: "سمِّ العادة التي يُرجَّح أن تؤثر في حكمك هنا." },
          { en: "Pick one concrete check, like asking someone to argue the other side.", ar: "اختر ضابطًا عمليًا واحدًا، كأن تطلب من أحدهم أن يدافع عن الرأي المقابل." },
        ] },
        { kind: "apply", title: { en: "Try it today", ar: "جرّبه اليوم" }, body: { en: "Think of a work problem that's frustrating you. Write one thing you did that fed it, and one thing you'll do differently this week.", ar: "فكّر في مشكلة في العمل تزعجك، واكتب شيئًا فعلته زادها، وشيئًا ستفعله بطريقة مختلفة هذا الأسبوع." } },
      ],
      takeaway: { en: "Link your habits to this situation: name how you're contributing, the bias most likely to sway you, and one way to check it.", ar: "اربط عاداتك بهذا الموقف: حدّد كيف تسهم فيه، والتحيّز الذي يُرجَّح أن يؤثر فيك، وطريقة واحدة لضبطه." },
      practice: {
        situation: { en: "Majed's project is late. His manager asks what he could have done differently.", ar: "تأخر مشروع ماجد، فيسأله مديره عمّا كان بوسعه أن يفعله بطريقة مختلفة." },
        question: { en: "Which answer shows self-awareness?", ar: "أي إجابة تُظهر وعيًا ذاتيًا؟" },
        options: [
          { text: { en: "\"Honestly, the design team kept sending changes right up to the end. There wasn't much I could have done.\"", ar: "«بصراحة، ظل فريق التصميم يرسل التعديلات حتى اللحظة الأخيرة، ولم يكن بيدي الكثير لأفعله»." }, correct: false, why: { en: "It puts all the difficulty on others.", ar: "تنسب الإجابة الصعوبة كلها إلى الآخرين." } },
          { text: { en: "\"I accepted every change without checking the deadline. Next time I'll flag what each change costs first.\"", ar: "«قبلت كل تعديل دون أن أراجع أثره في الموعد، وفي المرة القادمة سأوضح كلفة كل تعديل أولًا»." }, correct: true, why: { en: "It names his own part in the delay and what he'll change.", ar: "تحدد الإجابة دوره في التأخير وما سيغيّره." } },
          { text: { en: "\"I guess I'm not great at time management in general.\"", ar: "«أظن أنني لست بارعًا في إدارة الوقت عمومًا»." }, correct: false, why: { en: "It admits a general weakness but doesn't link it to what happened.", ar: "تقرّ الإجابة بضعف عام، لكنها لا تربطه بما حدث." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Dana is chairing a meeting where her idea competes with one from Hani, a junior colleague. She notices she has only pointed out problems with his idea.", ar: "تدير دانة اجتماعًا تتنافس فيه فكرتها مع فكرة زميلها المبتدئ هاني، وتلاحظ أنها لم تذكر مشكلات إلا في فكرته." },
      question: { en: "What should Dana do next?", ar: "ماذا تفعل دانة بعد ذلك؟" },
      options: [
        { text: { en: "Push ahead with her own idea; she has more experience with this kind of project and is probably right.", ar: "تمضي في فكرتها، فخبرتها في هذا النوع من المشاريع أكبر من خبرة زميلها، والأرجح أنها محقة." }, correct: false, why: { en: "Her experience may be real, but it's exactly the reasoning that hides a bias towards her own idea.", ar: "قد تكون خبرتها حقيقية، لكنها بالضبط الحجة التي تُخفي انحيازها إلى فكرتها." } },
        { text: { en: "Drop her own idea so she doesn't look biased.", ar: "تتخلى عن فكرتها كي لا تبدو منحازة." }, correct: false, why: { en: "It swaps one bias for another instead of judging both ideas fairly.", ar: "تستبدل تحيزًا بآخر بدل أن تحكم على الفكرتين بإنصاف." } },
        { text: { en: "Say she may be favouring her own idea, then list the weaknesses of both against the same criteria.", ar: "تقول إنها قد تكون منحازة إلى فكرتها، ثم تعدّد نقاط ضعف الفكرتين وفق المعايير نفسها." }, correct: true, why: { en: "She names the specific bias and uses a concrete check to counter it.", ar: "تسمّي التحيز بعينه، وتستخدم ضابطًا عمليًا للحدّ منه." } },
      ],
    },
    advanced: {
      situation: { en: "Walid is about to choose a vendor. The one he prefers is run by a former colleague he trusts. The deadline is tomorrow, and his manager wants a recommendation, not a long process.", ar: "يوشك وليد أن يختار مورّدًا، والمورّد الذي يفضّله يديره زميل سابق يثق به. الموعد النهائي غدًا، ومديره يريد توصية لا إجراءات مطوّلة." },
      question: { en: "How should Walid handle his own bias?", ar: "كيف يتعامل وليد مع انحيازه؟" },
      options: [
        { text: { en: "Tell his manager about the relationship, score both vendors on the same three criteria, and have a colleague check the scores before he recommends.", ar: "يُفصح لمديره عن العلاقة، ويقيّم المورّدَين وفق المعايير الثلاثة نفسها، ويطلب من زميل مراجعة التقييم قبل أن يوصي." }, correct: true, why: { en: "It names the bias openly and adds a quick, concrete check that still meets the deadline.", ar: "يسمّي التحيز علنًا، ويضيف ضابطًا عمليًا سريعًا لا يخلّ بالموعد النهائي." } },
        { text: { en: "Recommend his former colleague; trust is a fair reason to choose a vendor.", ar: "يوصي بزميله السابق، فالثقة سبب مشروع لاختيار مورّد." }, correct: false, why: { en: "Trust matters, but undisclosed it looks like favouritism and may hide a weaker offer.", ar: "الثقة مهمة، لكن إخفاء العلاقة يجعلها تبدو محاباة، وقد تحجب الثقة ضعف العرض." } },
        { text: { en: "Step away from the decision entirely and hand it to someone else.", ar: "ينسحب من القرار كليًا ويسلّمه لغيره." }, correct: false, why: { en: "It avoids the bias, but wastes his expertise and puts the deadline at risk.", ar: "يتجنب التحيز، لكنه يُهدر خبرته ويعرّض الموعد النهائي للخطر." } },
      ],
    },
  },
  {
    skill: "collaboration.empathy",
    lesson: {
      id: "collaboration.empathy",
      title: { en: "Go past \"I understand\"", ar: "تجاوز عبارة «أتفهّم ذلك»" },
      goals: ["communicate", "lead"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Empathy", ar: "التعاطف" }, title: { en: "\"I understand how you feel\" means little until you show you know why they feel it.", ar: "عبارة «أتفهّم شعورك» لا تعني الكثير حتى تُظهر أنك تعرف سببه." } },
        { kind: "script", title: { en: "Empathy that fits the person", ar: "تعاطف يناسب صاحبه" }, lines: [
          { who: "them", text: { en: "I've just been told my role is moving to the Riyadh office.", ar: "أُبلغت للتو بأن وظيفتي ستنتقل إلى مكتب الرياض." } },
          { who: "you", text: { en: "That's a big change. With your kids settled in school here, it must feel like the ground has shifted.", ar: "هذا تغيير كبير، وأطفالك مستقرون في مدرستهم هنا، فلا بد أنك تشعر بأن الأرض اهتزت تحت قدميك." } },
          { who: "them", text: { en: "Exactly. Nobody asked about my family.", ar: "بالضبط، لم يسألني أحد عن عائلتي." } },
          { who: "you", text: { en: "Let's list what you'd need to decide, and I'll take it to HR with you.", ar: "لنكتب ما تحتاج إليه لتتخذ قرارك، وسأعرضه معك على الموارد البشرية." } },
        ] },
        { kind: "idea", title: { en: "The feeling and its reason", ar: "الشعور وسببه" }, body: { en: "Generic sympathy names a feeling. Real empathy names the feeling and the reason for it in this person's situation, then responds to that reason.", ar: "التعاطف العام يسمّي الشعور، أما التعاطف الحقيقي فيسمّي الشعور وسببه في وضع هذا الشخص تحديدًا، ثم يتجاوب مع ذلك السبب." } },
        { kind: "contrast", title: { en: "When they see it differently", ar: "حين يرى الأمر بعين مختلفة" }, avoid: { en: "\"Finance is just being difficult about the budget.\"", ar: "«المالية تتعنّت في الميزانية فحسب»." }, instead: { en: "\"Finance has to justify every riyal at the year-end review, so an open-ended cost looks like a risk to them.\"", ar: "«على المالية أن تبرّر كل ريال في مراجعة نهاية العام، لذا تبدو لها التكلفة المفتوحة خطرًا»." } },
        { kind: "rule", text: { en: "If they wouldn't sign off on your summary of their view, you don't understand it yet.", ar: "إن لم يوافق على وصفك لموقفه، فأنت لم تفهمه بعد." } },
        { kind: "apply", title: { en: "This week", ar: "هذا الأسبوع" }, body: { en: "Pick a colleague you disagree with. Write their position the way they'd describe it, then check it with them.", ar: "اختر زميلًا تختلف معه، واكتب موقفه كما سيصفه هو، ثم تحقّق منه معه." } },
      ],
      takeaway: { en: "Name the feeling and its reason in their situation, and describe their view in words they would accept.", ar: "سمِّ الشعور وسببه في وضعه هو، وصِف موقفه بكلمات يقبلها." },
      practice: {
        situation: { en: "Hala was off for a week while her father was in hospital. On her first day back, she seems distracted.", ar: "غابت هالة أسبوعًا لأن والدها كان في المستشفى، وفي أول يوم بعد عودتها تبدو شاردة الذهن." },
        question: { en: "Which response shows empathy?", ar: "أي تصرّف يُظهر التعاطف؟" },
        options: [
          { text: { en: "\"Welcome back. Focusing must be hard while your father recovers. Shall I take your client calls for now?\"", ar: "«أهلًا بعودتك. لا بد أن التركيز صعب ووالدك ما زال يتعافى، هل أتولى مكالمات عملائك مؤقتًا؟»" }, correct: true, why: { en: "It names why she's likely struggling and offers help that fits.", ar: "يسمّي الرد السبب المرجّح لصعوبة وضعها، ويعرض مساعدة تناسبه." } },
          { text: { en: "\"Sorry to hear that, these things are always tough on a family. Anyway, the quarterly report is due soon.\"", ar: "«آسف لما حدث، فهذه الأمور صعبة دائمًا على العائلة. على كل حال، موعد التقرير الربعي قريب جدًا»." }, correct: false, why: { en: "The sympathy is generic, and it heads straight back to the task.", ar: "التعاطف عام، ثم يعود الرد مباشرة إلى المهمة." } },
          { text: { en: "Say nothing, to respect her privacy, and forward her the work that piled up.", ar: "تلتزم الصمت احترامًا لخصوصيتها، وتحيل إليها الأعمال المتراكمة." }, correct: false, why: { en: "Privacy matters, but ignoring her situation and adding to her load misses how she feels.", ar: "الخصوصية مهمة، لكن تجاهل وضعها وزيادة أعبائها يغفلان عن شعورها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Samer, a senior engineer, objects to a code review rule you introduced, calling it \"bureaucracy\". You believe it will cut bugs.", ar: "يعترض سامر، وهو مهندس خبير، على قاعدة لمراجعة الشيفرة وضعتها أنت، ويصفها بأنها «بيروقراطية»، وأنت ترى أنها ستقلل الأخطاء." },
      question: { en: "Which reply shows you understand his view?", ar: "أي رد يُظهر أنك تفهم موقفه؟" },
      options: [
        { text: { en: "\"You've shipped safely for years without it, and now every change waits on someone else. Is that the cost?\"", ar: "«سلّمتَ عملك بأمان سنوات دونها، والآن ينتظر كل تعديل موافقة غيرك، أهذه هي الكلفة؟»" }, correct: true, why: { en: "It states his position in terms he'd accept, then checks it with him.", ar: "يصوغ الرد موقفه بعبارات يقبلها، ثم يتحقق منه معه." } },
        { text: { en: "\"I hear you, and that's completely normal. Change always feels like bureaucracy at first, then people get used to it.\"", ar: "«أسمعك، وهذا طبيعي تمامًا، فكل تغيير يبدو بيروقراطية في البداية ثم يعتاده الناس»." }, correct: false, why: { en: "It sounds kind, but it treats his objection as something he'll get used to, which he wouldn't accept.", ar: "يبدو لطيفًا، لكنه يعامل اعتراضه كأنه أمر سيعتاده، وهو وصف لن يقبله." } },
        { text: { en: "\"Reviews catch bugs before release, so it's the right call.\"", ar: "«المراجعة تكشف الأخطاء قبل الإصدار، فالقرار صائب»." }, correct: false, why: { en: "It may be true, but it argues past his concern instead of understanding it.", ar: "قد يكون صحيحًا، لكنه يتجاوز قلقه بدل أن يفهمه." } },
      ],
    },
    advanced: {
      situation: { en: "You have to cancel one of two projects. The cancelled project's team is upset and vocal. Aisha, the quietest of them, spent months on it and hasn't said a word. The decision is due this week.", ar: "عليك أن تلغي أحد مشروعين. فريق المشروع الملغى منزعج ويعبّر عن ذلك بصوت عالٍ، أما عائشة، أهدأ أعضائه، فقد أمضت فيه شهورًا ولم تنطق بكلمة. والقرار مطلوب هذا الأسبوع." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Delay the decision until the team has had time to absorb it.", ar: "تؤجل القرار حتى يستوعب الفريق الأمر." }, correct: false, why: { en: "It's considerate, but it dodges a decision that has to be made.", ar: "فيه مراعاة للمشاعر، لكنه تهرّب من قرار لا بد منه." } },
        { text: { en: "Announce the decision firmly, then give the rest of the meeting to answering the loudest objections one by one.", ar: "تعلن القرار بحزم، ثم تخصص بقية الاجتماع للرد على أعلى الاعتراضات صوتًا واحدًا تلو الآخر." }, correct: false, why: { en: "It's decisive, but the quietest person, who may feel the loss most, goes unnoticed.", ar: "قرار حاسم، لكن عائشة، وهي أهدأ الحاضرين وربما أكثرهم تأثرًا، تبقى خارج دائرة الاهتمام." } },
        { text: { en: "Decide on time, acknowledge what the team built, and ask Aisha privately what she'd like to work on next.", ar: "تتخذ القرار في موعده، وتعترف بما بناه الفريق، وتسأل عائشة على انفراد عمّا تودّ العمل عليه لاحقًا." }, correct: true, why: { en: "The decision holds, the team's feelings are respected, and you notice the person others overlook.", ar: "يبقى القرار قائمًا، وتُراعى مشاعر الفريق، وتنتبه إلى من يغفل عنه الآخرون." } },
      ],
    },
  },
  {
    skill: "collaboration.stakeholder-management",
    lesson: {
      id: "collaboration.stakeholder-management",
      title: { en: "Who cares, and about what?", ar: "من يعنيه الأمر، وماذا يعنيه؟" },
      goals: ["communicate", "influence"],
      roles: ["manager", "founder"],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Stakeholder management", ar: "إدارة أصحاب المصلحة" }, title: { en: "The person who asked for the work is rarely the only one who will judge it.", ar: "نادرًا ما يكون صاحب الطلب هو الوحيد الذي سيحكم على العمل." } },
        { kind: "steps", title: { en: "Map it in ten minutes", ar: "ارسم الخريطة في عشر دقائق" }, steps: [
          { en: "List everyone the work affects, not just the person who asked.", ar: "اكتب كل من يتأثر بالعمل، لا صاحب الطلب وحده." },
          { en: "Next to each name, write what they care about most.", ar: "اكتب بجانب كل اسم أكثر ما يهمّه." },
          { en: "Decide who needs to be consulted and who just needs updates.", ar: "حدّد من يجب استشارته، ومن يكفيه أن يُطلَع على المستجدات." },
          { en: "Mark where two people want opposite things.", ar: "ضع علامة حيث يريد شخصان أمرين متعارضين." },
        ] },
        { kind: "idea", title: { en: "Clashes don't fade on their own", ar: "التعارض لا يختفي وحده" }, body: { en: "If sales wants the launch early and support wants it late, someone will be disappointed. Tell both now, while there's still room to adjust, not on launch day.", ar: "إن أراد فريق المبيعات إطلاقًا مبكرًا وأراده فريق الدعم متأخرًا، فسيخيب أمل أحدهما. أخبر الطرفين الآن، ما دام هناك متسع للتعديل، لا يوم الإطلاق." } },
        { kind: "script", title: { en: "Setting expectations early", ar: "ضبط التوقعات مبكرًا" }, lines: [
          { who: "you", text: { en: "Before we lock the plan: support has asked for two weeks of training before launch.", ar: "قبل أن نعتمد الخطة: طلب فريق الدعم أسبوعين من التدريب قبل الإطلاق." } },
          { who: "them", text: { en: "That pushes us past the trade show. Sales won't like it.", ar: "هذا يؤخرنا إلى ما بعد المعرض، ولن يعجب ذلك فريق المبيعات." } },
          { who: "you", text: { en: "Agreed. What if sales demos it at the show, and we go live a week later?", ar: "صحيح. ما رأيك أن يعرض فريق المبيعات المنتج في المعرض، ثم نطلقه فعليًا بعد أسبوع؟" } },
          { who: "them", text: { en: "That could work. Let's take it to both team heads today.", ar: "قد ينجح ذلك. لنعرضه على مديري الفريقين اليوم." } },
        ] },
        { kind: "apply", title: { en: "On your current project", ar: "في مشروعك الحالي" }, body: { en: "Write three names the work affects besides the requester, and one thing each cares about. Today, send a short update to the one who'd be most surprised.", ar: "اكتب ثلاثة أسماء يتأثر أصحابها بالعمل غير صاحب الطلب، وأهم ما يعني كلًّا منهم. ثم أرسل اليوم تحديثًا قصيرًا إلى أكثرهم عرضة للمفاجأة." } },
      ],
      takeaway: { en: "Map everyone the work affects and what each cares about, then raise clashes early instead of surprising anyone later.", ar: "حدّد كل من يتأثر بالعمل وما يهمّ كلًّا منهم، واطرح التعارض مبكرًا بدل أن تفاجئ أحدًا لاحقًا." },
      practice: {
        situation: { en: "Mazen's manager asks him to redo the office seating plan to fit in a new team.", ar: "يطلب المدير من مازن إعادة وضع مخطط الجلوس في المكتب لاستيعاب فريق جديد." },
        question: { en: "Who should Mazen consider before he finalises the plan?", ar: "من يجب أن يراعيه مازن قبل أن يعتمد المخطط؟" },
        options: [
          { text: { en: "Only his manager, who made the request.", ar: "مديره فقط، فهو صاحب الطلب." }, correct: false, why: { en: "It overlooks everyone whose desk or routine will change.", ar: "يغفل عن كل من سيتغير مكتبه أو روتينه." } },
          { text: { en: "Everyone affected, with one clear email telling them all the new plan and the date it starts.", ar: "كل المتأثرين، برسالة واحدة واضحة يخبرهم فيها جميعًا بالمخطط الجديد وموعد بدئه." }, correct: false, why: { en: "It names the people but treats them all the same, though their needs differ.", ar: "يذكر الأشخاص، لكنه يعاملهم جميعًا بالطريقة نفسها، مع أن احتياجاتهم مختلفة." } },
          { text: { en: "His manager, the teams moving, the new team and facilities, each on what matters to them.", ar: "مديره، والفرق التي ستنتقل، والفريق الجديد، وإدارة المرافق، كلٌّ فيما يعنيه." }, correct: true, why: { en: "It covers everyone affected and recognises that each cares about something different.", ar: "يشمل كل المتأثرين، ويدرك أن لكل منهم اهتمامًا مختلفًا." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Lamia is rolling out a new expenses system. Finance wants stricter receipt rules; the sales team, who travel most, want fewer steps. Go-live is in six weeks.", ar: "تطلق لمياء نظامًا جديدًا للمصروفات. تريد المالية قواعد أشد للإيصالات، ويريد فريق المبيعات، وهو الأكثر سفرًا، خطوات أقل. وموعد التشغيل بعد ستة أسابيع." },
      question: { en: "What should Lamia do now?", ar: "ماذا تفعل لمياء الآن؟" },
      options: [
        { text: { en: "Build what finance asks for, since they own the expenses policy, and run a training session for sales at launch.", ar: "تنفّذ ما تطلبه المالية لأنها صاحبة سياسة المصروفات، وتعقد جلسة تدريبية لفريق المبيعات عند الإطلاق." }, correct: false, why: { en: "Finance does own the policy, but sales will only discover the extra steps at launch, as an unwelcome surprise.", ar: "المالية صاحبة السياسة فعلًا، لكن فريق المبيعات لن يكتشف الخطوات الإضافية إلا عند الإطلاق، مفاجأةً غير سارة." } },
        { text: { en: "Meet both now, show where their needs clash, and agree the trade-off before anything is built.", ar: "تجتمع بالطرفين الآن، وتبيّن مواضع تعارض احتياجاتهما، وتتفق معهما على الحل الوسط قبل التنفيذ." }, correct: true, why: { en: "She surfaces the clash early, while there's still room to shape the solution.", ar: "تكشف التعارض مبكرًا، ما دام هناك متسع لتشكيل الحل." } },
        { text: { en: "Send both teams the same project update every two weeks.", ar: "ترسل إلى الفريقين التحديث نفسه كل أسبوعين." }, correct: false, why: { en: "Regular updates help, but the same update for both ignores that they want opposite things.", ar: "التحديثات المنتظمة مفيدة، لكن إرسال التحديث نفسه يتجاهل أنهما يريدان أمرين متعارضين." } },
      ],
    },
    advanced: {
      situation: { en: "Fahd's team is building a client portal. The commercial director has promised the client it will launch next month, IT security says it needs a six-week review, and nobody has spoken to the client's own IT team.", ar: "يبني فريق فهد بوابة لأحد العملاء. وعد المدير التجاري العميل بإطلاقها الشهر القادم، ويقول فريق أمن المعلومات إنها تحتاج إلى مراجعة تستغرق ستة أسابيع، ولم يتواصل أحد بعدُ مع فريق التقنية لدى العميل." },
      question: { en: "What's Fahd's best move?", ar: "ما أفضل خطوة لفهد؟" },
      options: [
        { text: { en: "Get the director and security to agree a realistic date this week, and bring in the client's IT team before anyone confirms a date.", ar: "يجمع المدير التجاري وفريق الأمن هذا الأسبوع للاتفاق على موعد واقعي، ويُشرك فريق التقنية لدى العميل قبل تأكيد أي موعد." }, correct: true, why: { en: "He tackles the clash early and brings in the overlooked stakeholder before they become a blocker.", ar: "يعالج التعارض مبكرًا، ويُشرك صاحب المصلحة المنسيّ قبل أن يتحول إلى عائق." } },
        { text: { en: "Ask security to shorten the review, since the client has already been promised a date.", ar: "يطلب من فريق الأمن اختصار المراجعة، لأن العميل وُعد بموعد مسبقًا." }, correct: false, why: { en: "It sides with the loudest promise and pushes the risk onto security without resolving the clash.", ar: "ينحاز إلى الوعد الأعلى صوتًا، ويحمّل فريق الأمن المخاطرة دون أن يحل التعارض." } },
        { text: { en: "Keep building, and raise the timing once security has finished its review.", ar: "يواصل التنفيذ، ويطرح مسألة التوقيت حين ينتهي فريق الأمن من المراجعة." }, correct: false, why: { en: "Waiting turns a clash he could manage into a broken promise to the client.", ar: "الانتظار يحوّل تعارضًا يمكن إدارته إلى وعد منقوض للعميل." } },
      ],
    },
  },
  {
    skill: "collaboration.taking-feedback",
    lesson: {
      id: "collaboration.taking-feedback",
      title: { en: "Turn feedback into a change", ar: "حوّل الملاحظة إلى تغيير" },
      goals: ["communicate"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Taking feedback", ar: "تقبّل الملاحظات" }, title: { en: "\"Thanks for the feedback\" is polite. It's also where most feedback goes to die.", ar: "عبارة «شكرًا على ملاحظاتك» مهذبة، لكنها غالبًا المكان الذي تموت فيه الملاحظات." } },
        { kind: "idea", title: { en: "Polite isn't the same as open", ar: "اللباقة ليست انفتاحًا" }, body: { en: "Nodding along feels gracious, but the person giving feedback is watching for one thing: will anything change? If they never see it, they stop telling you.", ar: "الإيماء بالموافقة يبدو لطيفًا، لكن من يقدّم الملاحظة يترقّب أمرًا واحدًا: هل سيتغيّر شيء؟ فإن لم يرَ تغييرًا، توقف عن مصارحتك." } },
        { kind: "script", title: { en: "Ask before you answer", ar: "اسأل قبل أن تجيب" }, lines: [
          { who: "them", text: { en: "Your presentation was too long. People lost interest.", ar: "عرضك كان طويلًا، وفقد الحاضرون اهتمامهم." } },
          { who: "you", text: { en: "Thanks. Where did you notice it dropping?", ar: "شكرًا. في أي جزء لاحظت أن الاهتمام بدأ يتراجع؟" } },
          { who: "them", text: { en: "The methodology section. Nobody needed all of it.", ar: "في قسم المنهجية، فلم يكن أحد يحتاج إليه كله." } },
          { who: "you", text: { en: "Fair. Next time I'll keep that to one slide and put the rest in an appendix.", ar: "معك حق. في المرة القادمة سأختصره في شريحة واحدة، وأضع الباقي في ملحق." } },
        ] },
        { kind: "steps", title: { en: "When you don't agree with all of it", ar: "حين لا توافق على كل ما قيل" }, steps: [
          { en: "Find the part that's true, even if it's small.", ar: "ابحث عن الجزء الصحيح، ولو كان صغيرًا." },
          { en: "Say what you'll change because of it.", ar: "قل ما ستغيّره بناءً عليه." },
          { en: "Explain calmly where you see it differently, and why.", ar: "اشرح بهدوء أين ترى الأمر بطريقة مختلفة، ولماذا." },
        ] },
        { kind: "contrast", title: { en: "Defending or explaining?", ar: "الدفاع أم الشرح؟" }, avoid: { en: "\"That's not fair. You don't know how little time I had.\"", ar: "«هذا ليس عدلًا، فأنت لا تعرف كم كان وقتي ضيقًا»." }, instead: { en: "\"You're right about the typos; I'll add a proofread. I kept the long section because legal asked for it.\"", ar: "«معك حق في الأخطاء المطبعية، وسأضيف مراجعة لغوية. أما القسم الطويل فأبقيته لأن الإدارة القانونية طلبته»." } },
        { kind: "apply", title: { en: "Next time you get feedback", ar: "حين تتلقى ملاحظة في المرة القادمة" }, body: { en: "Ask one question before you respond, and end with a sentence that starts \"So I'll…\". Within a week, show the person what you changed.", ar: "اطرح سؤالًا واحدًا قبل أن ترد، واختم بجملة تبدأ بـ«إذن سأفعل…». وخلال أسبوع، أطلع صاحب الملاحظة على ما غيّرته." } },
      ],
      takeaway: { en: "Ask to understand, act on what's valid, explain calmly where you disagree, and say exactly what you'll change.", ar: "اسأل لتفهم، واعمل بالصائب، واشرح بهدوء ما تختلف فيه، وحدّد ما ستغيّره بالضبط." },
      practice: {
        situation: { en: "Jana's manager tells her that her weekly updates are hard to follow.", ar: "يخبر المدير جنى بأن تحديثاتها الأسبوعية صعبة المتابعة." },
        question: { en: "Which reply shows she's taking the feedback well?", ar: "أي رد يُظهر أنها تتقبّل الملاحظة جيدًا؟" },
        options: [
          { text: { en: "\"Thanks, I really appreciate you telling me.\" Then she carries on writing them as before.", ar: "«شكرًا، أقدّر حقًا أنك أخبرتني بذلك»، ثم تواصل كتابة تحديثاتها كما كانت تفعل." }, correct: false, why: { en: "It's polite, but nothing changes.", ar: "الرد مهذب، لكن لا شيء يتغير." } },
          { text: { en: "\"Thanks. What's hardest, the length or the order? I'll restructure the next one.\"", ar: "«شكرًا. ما الأصعب: الطول أم الترتيب؟ سأعيد تنظيم التحديث القادم»." }, correct: true, why: { en: "She asks to understand the feedback and commits to a specific change.", ar: "تسأل لتفهم الملاحظة، وتلتزم بتغيير محدد." } },
          { text: { en: "\"Nobody else has complained, though.\"", ar: "«لكن لم يشتكِ أحد غيرك»." }, correct: false, why: { en: "It dismisses the feedback instead of considering it.", ar: "يستخف الرد بالملاحظة بدل أن ينظر فيها." } },
        ],
      },
    },
    proficient: {
      situation: { en: "In a review, a colleague says Amal's report on a pilot is \"too negative\". Amal thinks the pilot's results really were weak.", ar: "في مراجعة، يقول زميل إن تقرير أمل عن مشروع تجريبي «سلبي أكثر من اللازم»، وأمل ترى أن نتائج المشروع كانت ضعيفة فعلًا." },
      question: { en: "What's Amal's best response?", ar: "ما أفضل رد لأمل؟" },
      options: [
        { text: { en: "Ask which parts read as negative, tone down any loaded wording, and keep the weak results stated plainly.", ar: "تسأل عن المواضع التي بدت سلبية، وتلطّف أي عبارات مبالغ فيها، وتُبقي النتائج الضعيفة واضحة كما هي." }, correct: true, why: { en: "She acts on the valid point about tone without giving up an accurate finding.", ar: "تعمل بالملاحظة الصائبة عن النبرة، دون أن تتخلى عن نتيجة دقيقة." } },
        { text: { en: "Rewrite the report in a more positive, balanced tone, so the review goes smoothly and the pilot team isn't upset.", ar: "تعيد كتابة التقرير بنبرة أكثر إيجابية وتوازنًا، لتمرّ المراجعة بسلاسة ولا ينزعج فريق المشروع." }, correct: false, why: { en: "It looks open to feedback, but it blurs the facts the report exists to give.", ar: "يبدو انفتاحًا على الملاحظات، لكنه يطمس الحقائق التي كُتب التقرير لعرضها." } },
        { text: { en: "Explain that the numbers speak for themselves, and leave the report as it is.", ar: "تردّ بأن الأرقام لا تكذب، وتترك التقرير كما هو." }, correct: false, why: { en: "The numbers may be right, but she never checks whether the wording itself is the problem.", ar: "قد تكون الأرقام صحيحة، لكنها لا تتحقق من احتمال أن تكون الصياغة نفسها هي المشكلة." } },
      ],
    },
    advanced: {
      situation: { en: "Your director criticises your project plan bluntly in front of the team, calling it \"unrealistic\" and \"careless\". Some of it is unfair, but he's right that you underestimated testing time.", ar: "ينتقد مديرك خطتك للمشروع بحدة أمام الفريق، ويصفها بأنها «غير واقعية» و«متسرعة». بعض كلامه مجحف، لكنه محق في أنك قلّلت من تقدير وقت الاختبار." },
      question: { en: "How do you respond?", ar: "كيف ترد؟" },
      options: [
        { text: { en: "Defend the plan point by point, so the team doesn't lose confidence in you.", ar: "تدافع عن الخطة نقطة نقطة، كي لا يفقد الفريق ثقته بك." }, correct: false, why: { en: "It protects your image, but it sounds defensive and buries the point he got right.", ar: "يحمي صورتك، لكنه يبدو دفاعيًا ويطمس النقطة التي أصاب فيها." } },
        { text: { en: "Accept all of it in the meeting to avoid conflict, and redo the plan from scratch.", ar: "تقبل كل ما قاله في الاجتماع تجنبًا للخلاف، وتعيد الخطة من الصفر." }, correct: false, why: { en: "It avoids friction, but throws away the good parts and lets the unfair points stand.", ar: "يتجنب الاحتكاك، لكنه يهدر الأجزاء الجيدة ويترك النقاط المجحفة بلا رد." } },
        { text: { en: "Agree now that testing time is short and say you'll revise it; take up the points you disagree with privately, with your reasons.", ar: "تُقرّ الآن بأن وقت الاختبار غير كافٍ وتقول إنك ستعدّله، ثم تناقش معه على انفراد النقاط التي تختلف فيها، مع أسبابك." }, correct: true, why: { en: "You act on the valid point openly and explain your disagreement where it can be heard without defensiveness.", ar: "تعمل بالنقطة الصائبة علنًا، وتشرح اختلافك حيث يمكن سماعه دون مواقف دفاعية." } },
      ],
    },
  },
  {
    skill: "collaboration.team-orientation",
    lesson: {
      id: "collaboration.team-orientation",
      title: { en: "Make the team's win your job", ar: "اجعل نجاح الفريق مهمتك" },
      goals: ["communicate", "lead"],
      roles: [],
      minutes: 2,
      slides: [
        { kind: "cover", kicker: { en: "Team orientation", ar: "العمل بروح الفريق" }, title: { en: "You can finish every task on your list and still watch the team miss its goal.", ar: "قد تنجز كل المهام في قائمتك، ثم ترى الفريق يخفق في بلوغ هدفه." } },
        { kind: "idea", title: { en: "Helping when asked isn't enough", ar: "التعاون عند الطلب لا يكفي" }, body: { en: "Most people help when asked. Team players notice first: a colleague stuck, information someone else needs, two pieces of work about to collide. Then they act without waiting.", ar: "معظم الناس يساعدون حين يُطلب منهم، أما من يعمل بروح الفريق فيلاحظ أولًا: زميلًا متعثرًا، أو معلومة يحتاج إليها غيره، أو عملين على وشك التصادم. ثم يتحرك دون انتظار." } },
        { kind: "contrast", title: { en: "Credit, said out loud", ar: "انسب الفضل علنًا" }, avoid: { en: "\"We hit the target this quarter. Great work, team.\"", ar: "«حققنا الهدف هذا الربع، أحسنتم يا فريق»." }, instead: { en: "\"We hit the target because Nadia rebuilt the pricing sheet in two days. That's what turned it.\"", ar: "«حققنا الهدف لأن نادية أعادت بناء جدول الأسعار في يومين، وهذا ما قلب الموازين»." } },
        { kind: "steps", title: { en: "Three habits of a team player", ar: "ثلاث عادات لمن يعمل بروح الفريق" }, steps: [
          { en: "Share what you learn as soon as someone else could use it.", ar: "شارك ما تعرفه بمجرد أن يستطيع غيرك الاستفادة منه." },
          { en: "When the team's goal is at risk, ask whether your priorities should move.", ar: "حين يتعرض هدف الفريق للخطر، راجع أولوياتك واسأل: هل ينبغي أن تتغير؟" },
          { en: "Say who did what, by name, in front of people whose opinion matters to them.", ar: "انسب كل إنجاز إلى صاحبه بالاسم، أمام أشخاص يهمّه رأيهم." },
        ] },
        { kind: "apply", title: { en: "This week", ar: "هذا الأسبوع" }, body: { en: "Ask one teammate what's slowing them down, and offer one concrete thing. In your next update, credit someone by name for something specific.", ar: "اسأل زميلًا في الفريق عمّا يعطّله، واعرض عليه مساعدة محددة. وفي تحديثك القادم، انسب الفضل إلى أحدهم بالاسم في أمر بعينه." } },
      ],
      takeaway: { en: "Offer help and information before you're asked, shift your priorities when the team needs it, and credit people by name.", ar: "بادر بالمساعدة والمعلومة قبل أن يُطلب منك، وعدّل أولوياتك حين يحتاج الفريق، وانسب الفضل إلى أصحابه بأسمائهم." },
      practice: {
        situation: { en: "Rashed hears from a client that the launch date has moved. His colleague Ghada is preparing marketing material for the old date.", ar: "يعرف راشد من أحد العملاء أن موعد الإطلاق تغيّر، وزميلته غادة تُعدّ المواد التسويقية للموعد القديم." },
        question: { en: "What shows team orientation?", ar: "أي تصرف يُظهر روح الفريق؟" },
        options: [
          { text: { en: "Tell Ghada right away, so she can adjust before doing more work.", ar: "يخبر غادة فورًا، لتعدّل عملها قبل أن تقطع فيه شوطًا أطول." }, correct: true, why: { en: "He shares useful information unprompted, before it costs a teammate time.", ar: "يشارك معلومة مفيدة دون أن يُطلب منه، قبل أن تكلّف زميلته وقتًا." } },
          { text: { en: "Mention it if Ghada asks about the launch.", ar: "يذكر الأمر إن سألته غادة عن الإطلاق." }, correct: false, why: { en: "He'd help if asked, but she may lose days before she thinks to ask.", ar: "سيتعاون إن سُئل، لكنها قد تضيّع أيامًا قبل أن يخطر لها أن تسأل." } },
          { text: { en: "Stay focused on his own client work; marketing isn't his area, and Ghada will hear soon enough.", ar: "يركّز على عمله مع العملاء، فالتسويق ليس من اختصاصه، وستعرف غادة بالأمر قريبًا على أي حال." }, correct: false, why: { en: "It protects his time but lets the team's work go off track.", ar: "يحمي وقته، لكنه يترك عمل الفريق ينحرف عن مساره." } },
        ],
      },
    },
    proficient: {
      situation: { en: "Tamer is ahead on his own tasks. A teammate's part of the release, the part everyone depends on, is behind.", ar: "تامر متقدم في مهامه، أما الجزء الذي يتولاه زميله في الإصدار، وهو الجزء الذي يعتمد عليه الجميع، فمتأخر." },
      question: { en: "What's Tamer's best move?", ar: "ما أفضل تصرف لتامر؟" },
      options: [
        { text: { en: "Start his next planned task early, so his own delivery is even safer.", ar: "يبدأ مهمته المخططة التالية مبكرًا، ليزداد تسليمه هو أمانًا." }, correct: false, why: { en: "It looks diligent, but it polishes his part while the team's release slips.", ar: "يبدو اجتهادًا، لكنه يُتقن جزءه بينما يتأخر إصدار الفريق." } },
        { text: { en: "Let the manager know his teammate is behind, so the risk is on record and the manager can decide what to do.", ar: "يُعلم المدير بأن زميله متأخر، ليكون الخطر موثقًا ويقرر المدير ما يراه مناسبًا." }, correct: false, why: { en: "Flagging a risk can help, but on its own it protects him rather than the release.", ar: "التنبيه إلى الخطر قد يفيد، لكنه وحده يحميه هو لا الإصدار." } },
        { text: { en: "Offer to take one piece of his teammate's work, and agree with the manager which of his own tasks can wait.", ar: "يعرض أن يتولى جزءًا من عمل زميله، ويتفق مع المدير على ما يمكن تأجيله من مهامه." }, correct: true, why: { en: "He shifts his priorities to the team's goal and coordinates so nothing falls through.", ar: "يعدّل أولوياته لخدمة هدف الفريق، وينسّق كي لا يسقط شيء." } },
      ],
    },
    advanced: {
      situation: { en: "Your team has won a big deal, and your manager praises you at the all-hands for \"leading the win\". In fact Rasha wrote the technical proposal, and you're up for promotion next month.", ar: "فاز فريقك بصفقة كبيرة، وأثنى عليك مديرك في الاجتماع العام لأنك «قدت الفوز». والواقع أن رشا هي من كتبت العرض الفني، وأنت مرشح للترقية الشهر القادم." },
      question: { en: "What do you do?", ar: "ماذا تفعل؟" },
      options: [
        { text: { en: "Thank him and leave it there; you did lead the deal, and the promotion matters.", ar: "تشكره وتكتفي بذلك، فأنت قدت الصفقة فعلًا والترقية مهمة." }, correct: false, why: { en: "It's partly true, but taking sole credit costs you Rasha's trust and the team's.", ar: "صحيح جزئيًا، لكن الاستئثار بالفضل يكلّفك ثقة رشا والفريق." } },
        { text: { en: "Thank him, and say in the same meeting that Rasha's technical proposal is what won the client over.", ar: "تشكره، وتقول في الاجتماع نفسه إن العرض الفني الذي كتبته رشا هو ما كسب العميل." }, correct: true, why: { en: "You accept your share and make her contribution visible, which builds the trust a leader needs.", ar: "تقبل نصيبك وتُبرز إسهامها علنًا، فتبني الثقة التي يحتاج إليها القائد." } },
        { text: { en: "Correct him publicly on the spot: say you only coordinated, and that the win belongs entirely to Rasha.", ar: "تصحّح كلامه علنًا في الحال، وتقول إنك نسّقت فقط وإن الفوز كله يعود إلى رشا." }, correct: false, why: { en: "Generous, but inaccurate: it plays down your real role and can embarrass your manager.", ar: "كرم منك، لكنه غير دقيق: يقلّل من دورك الفعلي وقد يُحرج مديرك." } },
      ],
    },
  },
];
