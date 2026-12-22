import type { StretchCase } from "../types";

/**
 * Ladder 3: working with people you don't manage. "You" never have authority
 * over the other side. Each scene could be one of four situations, and in each
 * of them a different course is best. The scene doesn't say which one it is:
 * only the answers do.
 */
export const CASES: StretchCase[] = [
  {
    id: "w2a",
    ladder: "partners",
    rung: 2,
    form: "a",
    title: { en: "Eight days with Legal", ar: "ثمانية أيام لدى الشؤون القانونية" },
    place: { en: "A bank", ar: "بنك" },
    scene: [
      {
        en: "You run campaigns at a bank in Riyadh. The poster for a new kind of savings account has to be at the printer's on Thursday at noon. Today is Monday.",
        ar: "تدير الحملات الإعلانية في بنك بالرياض. يجب أن يصل ملصق نوع جديد من حسابات الادخار إلى المطبعة يوم الخميس ظهرًا، واليوم هو الاثنين.",
      },
      {
        en: "The text went to Rana in Legal eight days ago. You have asked her three times, and each time she says: “It isn't ready yet.” Her only colleague is on leave this month. The form needs her signature and Treasury's.",
        ar: "أرسلت النص إلى رنا في الشؤون القانونية قبل ثمانية أيام. سألتها ثلاث مرات، وتجيب في كل مرة: «ليس جاهزًا بعد». زميلتها الوحيدة في إجازة هذا الشهر. ويحتاج النموذج إلى توقيع رنا وتوقيع الخزينة.",
      },
      {
        en: "The main line is “the best rate in town”. The account opens in the branches on Sunday, and the printer's next free slot is in two weeks.",
        ar: "العبارة الرئيسية هي «أفضل عائد في المدينة». يُطرح الحساب في الفروع يوم الأحد، وأقرب موعد آخر لدى المطبعة بعد أسبوعين.",
      },
    ],
    asks: [
      { id: "line", q: { en: "What does Legal think of lines like “the best rate in town”?", ar: "ما رأي الشؤون القانونية في عبارات مثل «أفضل عائد في المدينة»؟" }, a: { en: "They are fine as long as the figures are attached. Yours are.", ar: "لا بأس بها ما دامت الأرقام مرفقة، وأرقامك مرفقة." } },
      { id: "pile", q: { en: "How many files does Rana have to read before yours?", ar: "كم ملفًا على رنا أن تقرأه قبل ملفك؟" }, a: { en: "None. Even this month she reads everything within a day.", ar: "لا شيء. حتى في هذا الشهر تقرأ كل ما يصلها خلال يوم." } },
      { id: "usual", q: { en: "How long does a poster normally take?", ar: "كم يستغرق اعتماد الملصق عادةً؟" }, a: { en: "Four days, from sending it to the last signature.", ar: "أربعة أيام، من إرساله إلى آخر توقيع." } },
      { id: "form", q: { en: "What has happened to the form since you sent it?", ar: "ماذا حدث للنموذج منذ أن أرسلته؟" }, a: { en: "Rana read it on the first day and passed it to Treasury, because she signs last. Walid there took it for a copy. New wording would need a new form.", ar: "قرأته رنا في اليوم الأول وأحالته إلى الخزينة، لأن توقيعها هو الأخير. لكن وليد هناك ظنه نسخة للاطلاع. وأي صياغة جديدة تحتاج إلى نموذج جديد." }, decisive: true },
      { id: "account", q: { en: "What has Rana asked about the new account?", ar: "عمّ سألت رنا بشأن الحساب الجديد؟" }, a: { en: "Nothing. She helped to write its terms in the spring.", ar: "لم تسأل عن شيء، فقد شاركت في كتابة شروطه في الربيع." } },
    ],
    courses: [
      { id: "safer", text: { en: "Take out the line about the rate and send Rana a safer text.", ar: "حذف العبارة الخاصة بالعائد وإرسال نص أكثر حذرًا إلى رنا." }, why: { en: "New wording needs a new form, and Treasury would have to sign that one too.", ar: "الصياغة الجديدة تحتاج إلى نموذج جديد، وعلى الخزينة أن توقّعه هو أيضًا." } },
      { id: "treasury", text: { en: "Go to Treasury and make sure that it signs its part.", ar: "الذهاب إلى الخزينة والتأكد من أنها توقّع ما يخصها." }, right: true, why: { en: "Rana signs last. The form is lying with Walid, and he doesn't know that anyone is waiting for it.", ar: "توقيع رنا هو الأخير. النموذج على مكتب وليد، وهو لا يعلم أن أحدًا ينتظره." } },
      { id: "manager", text: { en: "Ask Rana's manager to move your file to the top of her pile.", ar: "الطلب من مدير رنا أن يضع ملفك في مقدمة ملفاتها." }, why: { en: "The form left her pile on the first day.", ar: "غادر النموذج مكتبها في اليوم الأول." } },
      { id: "explain", text: { en: "Take Rana through the new account, so that she can judge the text.", ar: "شرح الحساب الجديد لرنا حتى تستطيع الحكم على النص." }, why: { en: "She read the text on the first day and passed it on. What she is missing is a signature.", ar: "قرأت النص في اليوم الأول وأحالته. ما ينقصها هو توقيع لا شرح." } },
    ],
    steps: [
      { id: "spare", text: { en: "Have a second text without the rate ready for Thursday.", ar: "جهّز نصًا ثانيًا من دون عبارة العائد ليوم الخميس." }, why: { en: "It would need a form of its own, with both signatures again.", ar: "سيحتاج إلى نموذج خاص به وإلى التوقيعين من جديد." } },
      { id: "printer", text: { en: "Tell the printer today that it will be a close thing.", ar: "أبلغ المطبعة اليوم أن الوقت سيكون ضيقًا." }, move: "voice", why: { en: "Two signatures are still missing. The printer can plan for a late file, but not for silence.", ar: "ما زال ينقص توقيعان. تستطيع المطبعة أن تستعد لملف متأخر، لا للصمت." } },
      { id: "help", text: { en: "Ask Legal for someone to stand in for Rana's colleague.", ar: "اطلب من الشؤون القانونية من يحلّ محل زميلة رنا." }, why: { en: "Legal did its part on the first day. Another pair of hands there changes nothing by Thursday.", ar: "أنجزت الشؤون القانونية ما عليها في اليوم الأول. شخص إضافي هناك لن يغيّر شيئًا قبل الخميس." } },
      { id: "final", text: { en: "Tell Rana and her manager that Thursday noon is final.", ar: "أخبر رنا ومديرها أن ظهر الخميس موعد نهائي." }, why: { en: "Rana knows the date and has passed the form on. The one who doesn't know is in Treasury.", ar: "تعرف رنا الموعد وقد أحالت النموذج. من لا يعرف هو في الخزينة." } },
      { id: "old", text: { en: "Pick an approved poster that can hang on Sunday.", ar: "اختر ملصقًا معتمدًا يمكن تعليقه في الفروع يوم الأحد." }, move: "fallback", why: { en: "If Thursday is missed, the next slot is in two weeks. The account opens all the same.", ar: "إن فات الخميس فالموعد التالي بعد أسبوعين، والحساب سيُطرح في كل الأحوال." } },
      { id: "note", text: { en: "Send Rana one page on how the new account works.", ar: "أرسل إلى رنا صفحة واحدة عن طريقة عمل الحساب الجديد." }, why: { en: "The form isn't on her desk any more. The page would go to someone who has already read the text.", ar: "لم يعد النموذج على مكتبها. ستصل الصفحة إلى من قرأ النص أصلًا." } },
      { id: "carry", text: { en: "Agree with Rana who carries the form between the offices.", ar: "اتفق مع رنا على من ينقل النموذج بين المكتبين." }, move: "owner", why: { en: "It has already got lost between two offices once. This week somebody has to walk with it.", ar: "ضاع مرة بين مكتبين. هذا الأسبوع يجب أن يحمله شخص بيده." } },
    ],
  },
  {
    id: "w2b",
    ladder: "partners",
    rung: 2,
    form: "b",
    title: { en: "The price of boxes", ar: "سعر العلب" },
    place: { en: "A shoe company", ar: "شركة أحذية" },
    scene: [
      {
        en: "You buy packaging for a shoe company in Cairo. Sherif has made your boxes for six years. This morning, Monday, he wrote: “Paper costs so much more now. From 1 April I need 15% on top. Can you confirm by Thursday?”",
        ar: "تشتري مواد التغليف لشركة أحذية في القاهرة. يصنع شريف علبكم منذ ست سنوات. وكتب هذا الصباح، الاثنين: «ارتفع ثمن الورق كثيرًا. أحتاج إلى زيادة 15% ابتداءً من 1 أبريل. هل يمكن التأكيد قبل الخميس؟».",
      },
      {
        en: "The colleague who had your job before you agreed this year's terms with him in January. Head office wants costs to stay flat this year, and two other box makers have asked for your business.",
        ar: "شروط هذا العام اتفق عليها معه في يناير الزميل الذي شغل وظيفتك قبلك. وتريد الإدارة أن تبقى التكاليف ثابتة هذا العام، وقد عرض صانعا علب آخران خدماتهما عليك.",
      },
      {
        en: "The summer price list goes to the shops on 28 March.",
        ar: "تُرسل قائمة أسعار الصيف إلى المتاجر في 28 مارس.",
      },
    ],
    asks: [
      { id: "market", q: { en: "What would the other two box makers charge?", ar: "كم سيطلب صانعا العلب الآخران؟" }, a: { en: "About what Sherif wants now. Paper is dear for everyone.", ar: "ما يطلبه شريف الآن تقريبًا، فالورق غالٍ على الجميع." } },
      { id: "january", q: { en: "What did your colleague agree with him in January?", ar: "على ماذا اتفق زميلك معه في يناير؟" }, a: { en: "That the price follows a published paper index, up or down, every quarter. This quarter the index is up 17%. Until December you buy all your boxes from him.", ar: "أن يتبع السعر مؤشرًا منشورًا لأسعار الورق، صعودًا وهبوطًا، كل ثلاثة أشهر. ارتفع المؤشر هذه المرة 17%. وتشترون منه كل العلب حتى ديسمبر." }, decisive: true },
      { id: "room", q: { en: "How far does Sherif usually move on a price?", ar: "إلى أي حد يتنازل شريف عادةً في السعر؟" }, a: { en: "Not at all. A shirt maker offered him half of a rise, and he let her go.", ar: "لا يتنازل أبدًا. عرضت عليه صاحبة مصنع قمصان نصف الزيادة، ففضّل أن يخسرها." } },
      { id: "stock", q: { en: "How long would the boxes in the warehouse last?", ar: "كم تكفي العلب الموجودة في المستودع؟" }, a: { en: "Until the middle of April.", ar: "حتى منتصف أبريل." } },
      { id: "paper", q: { en: "What has the price of paper done this year?", ar: "كيف تحرّك سعر الورق هذا العام؟" }, a: { en: "It has gone up by more than 15% since January. He isn't making it up.", ar: "ارتفع بأكثر من 15% منذ يناير. شريف لا يبالغ." } },
    ],
    courses: [
      { id: "confirm", text: { en: "Confirm the 15% from 1 April and keep everything else as it is.", ar: "تأكيد نسبة 15% من 1 أبريل، وإبقاء كل شيء آخر كما هو." }, right: true, why: { en: "By the index that you agreed on he could ask for 17%. No answer gets you a better price this quarter.", ar: "بحسب المؤشر المتفق عليه كان يستطيع طلب 17%. لا جواب آخر يمنحك سعرًا أفضل في هذا الربع." } },
      { id: "hold", text: { en: "Answer that the terms from January stand, and keep the old price.", ar: "الرد بأن شروط يناير قائمة، والإبقاء على السعر القديم." }, why: { en: "The terms from January are what gives him the rise. They would even give him 17%.", ar: "شروط يناير هي التي تمنحه الزيادة، بل تمنحه 17%." } },
      { id: "part", text: { en: "Offer him 8% from 1 April, and talk about the rest in the summer.", ar: "عرض 8% عليه من 1 أبريل، والحديث عن الباقي في الصيف." }, why: { en: "The index sets the price, so there is nothing to bargain over. He might notice that it says 17%.", ar: "المؤشر يحدد السعر، فلا شيء للتفاوض عليه. وقد يتنبه إلى أن المؤشر يقول 17%." } },
      { id: "others", text: { en: "Get a price from the two other box makers before you answer him.", ar: "طلب سعر من صانعَي العلب الآخرين قبل الرد عليه." }, why: { en: "Until December you buy all your boxes from Sherif. You couldn't accept a better offer.", ar: "تشتري كل العلب من شريف حتى ديسمبر، فلن تستطيع قبول عرض أفضل." } },
    ],
    steps: [
      { id: "budget", text: { en: "Ask head office whose budget carries the difference.", ar: "اسأل الإدارة أي ميزانية ستتحمل الفرق." }, move: "owner", why: { en: "It wants flat costs, and this cost can't be refused. Somebody has to decide where the money comes from.", ar: "تريد الإدارة تكاليف ثابتة، وهذه كلفة لا يمكن رفضها. يجب أن يقرر أحد من أين يأتي المال." } },
      { id: "letter", text: { en: "Have Sherif apply the January terms to the letter.", ar: "اطلب من شريف أن يطبّق شروط يناير حرفيًا." }, why: { en: "To the letter, they mean 17% this quarter. He is asking for 15%.", ar: "التطبيق الحرفي يعني 17% في هذا الربع، وهو يطلب 15%." } },
      { id: "last", text: { en: "Have him promise that this is the only rise this year.", ar: "اجعله يتعهد بأن تكون هذه الزيادة الوحيدة هذا العام." }, why: { en: "That would end the quarterly rule, and the same rule brings the price down again.", ar: "ينهي ذلك قاعدة المراجعة كل ثلاثة أشهر، وهي نفسها التي تعيد السعر إلى الانخفاض." } },
      { id: "sales", text: { en: "Give the sales team the new box cost before the 28th.", ar: "أعطِ فريق المبيعات كلفة العلب الجديدة قبل يوم 28." }, move: "knock", why: { en: "The price list goes out then. Afterwards the shops sell all summer with the wrong cost in it.", ar: "تُرسل قائمة الأسعار في ذلك اليوم. بعدها ستبيع المتاجر طوال الصيف بأسعار بُنيت على كلفة خاطئة." } },
      { id: "june", text: { en: "Look at the paper price yourself at the end of June.", ar: "راجع سعر الورق بنفسك في نهاية يونيو." }, move: "fallback", why: { en: "The price follows paper down as well, quarter by quarter. Sherif won't be the one to mention it.", ar: "يتبع السعر الورق هبوطًا أيضًا، كل ثلاثة أشهر، ولن يكون شريف من يذكّرك بذلك." } },
      { id: "trial", text: { en: "Order one month of boxes from a second maker as a trial.", ar: "اطلب علب شهر واحد من صانع ثانٍ على سبيل التجربة." }, why: { en: "Until December all your boxes come from Sherif. That was the other half of the deal.", ar: "حتى ديسمبر تأتي كل علبكم من شريف، وهذا هو الشق الثاني من الاتفاق." } },
      { id: "approve", text: { en: "Get head office to approve the rise before you answer.", ar: "احصل على موافقة الإدارة على الزيادة قبل أن ترد." }, why: { en: "It follows from terms that are already signed. There is nothing to approve, and Thursday would pass.", ar: "الزيادة نتيجة لشروط موقّعة. لا شيء يحتاج إلى موافقة، وسيفوت يوم الخميس." } },
    ],
  },
  {
    id: "w2t",
    ladder: "partners",
    rung: 2,
    form: "t",
    title: { en: "240 pages by Sunday", ar: "240 صفحة قبل الأحد" },
    place: { en: "A translation agency", ar: "مكتب ترجمة" },
    scene: [
      {
        en: "You manage projects at a translation agency in Amman. An engineering firm, a new client, wants its 240-page safety manual in Arabic by Sunday the 14th. Lina coordinates it for the firm. Today is Tuesday the 9th.",
        ar: "تدير المشاريع في مكتب ترجمة بعمّان. تريد شركة هندسية، وهي عميل جديد، ترجمة دليل السلامة لديها إلى العربية، ويقع في 240 صفحة، قبل الأحد 14. وتتابع لينا الأمر من جانب الشركة. واليوم هو الثلاثاء 9.",
      },
      {
        en: "Your two translators know this field. If they work through the weekend, they can finish 160 pages by Sunday. The whole manual, properly checked, would take until the evening of Wednesday the 17th. Two freelancers are free too, and a program could make a rough version overnight.",
        ar: "لديك مترجمان يعرفان هذا المجال. إن عملا في عطلة نهاية الأسبوع أنجزا 160 صفحة قبل الأحد. أما الدليل كله، مع مراجعة دقيقة، فيمتد العمل عليه حتى مساء الأربعاء 17. وهناك مترجمان مستقلان متاحان أيضًا، ويستطيع برنامج أن يُعدّ نسخة أولية بين ليلة وضحاها.",
      },
      {
        en: "Lina needs your offer this afternoon. “Just tell me what you can do.”",
        ar: "تنتظر لينا عرضك بعد ظهر اليوم: «أريد فقط أن أعرف ما يمكنكم إنجازه».",
      },
    ],
    asks: [
      { id: "free", q: { en: "How well do the two freelancers know this field?", ar: "ما مدى معرفة المترجمَين المستقلَّين بهذا المجال؟" }, a: { en: "One has done a manual before. Each of them has words of their own.", ar: "ترجم أحدهما دليلًا من قبل، ولكل منهما مصطلحاته الخاصة." } },
      { id: "chapters", q: { en: "Which chapters could be used without the others?", ar: "أي الفصول يمكن استخدامها دون غيرها؟" }, a: { en: "None, really. Every chapter points to the parts list at the end.", ar: "لا شيء منها في الواقع، فكل فصل يحيل إلى قائمة القطع في النهاية." } },
      { id: "rough", q: { en: "What would the firm do with a rough version?", ar: "ماذا ستفعل الشركة بنسخة أولية؟" }, a: { en: "“We had one like that last year,” says Lina. “We spent a month correcting it.”", ar: "تقول لينا: «تسلّمنا نسخة كهذه العام الماضي، وقضينا شهرًا في تصحيحها»." } },
      { id: "late", q: { en: "What happens if it comes later than Sunday?", ar: "ماذا يحدث إن وصل الدليل بعد الأحد؟" }, a: { en: "Lina would have to ask. “Sunday is simply the date on my list.”", ar: "على لينا أن تسأل: «الأحد هو التاريخ المكتوب في قائمتي لا أكثر»." } },
      { id: "reader", q: { en: "Who will work with the manual at the firm?", ar: "من سيعمل على الدليل في الشركة؟" }, a: { en: "Nizar, the safety officer. He is away until Thursday the 18th. He builds his training on the first file that he gets, and sends it back if one part has two names.", ar: "نزار، مسؤول السلامة. هو في إجازة حتى الخميس 18. يبني تدريبه على أول ملف يصله، ويعيده إن وجد للقطعة الواحدة اسمين." }, decisive: true },
    ],
    courses: [
      { id: "parts", text: { en: "Offer the 160 most important pages on Sunday and the rest on Thursday.", ar: "عرض أهم 160 صفحة يوم الأحد والباقي يوم الخميس." }, why: { en: "Nizar builds on the first file that he gets. It would be two thirds of a manual, waiting for a man who is away.", ar: "يبني نزار على أول ملف يصله. سيكون ثلثَي دليل ينتظران شخصًا في إجازة." } },
      { id: "four", text: { en: "Offer all 240 pages on Sunday, with two freelancers on board.", ar: "عرض الصفحات الـ240 كلها يوم الأحد بمساعدة المترجمَين المستقلَّين." }, why: { en: "Four people with words of their own is how one part gets two names. Then the file comes back.", ar: "أربعة مترجمين لكل منهم مصطلحاته: هكذا تحمل القطعة الواحدة اسمين، فيعود الملف." } },
      { id: "both", text: { en: "Offer a rough version of everything on Sunday and the checked one on Thursday.", ar: "عرض نسخة أولية كاملة يوم الأحد والنسخة المراجَعة يوم الخميس." }, why: { en: "The first file is the one that he builds on, and that would be the rough one.", ar: "الملف الأول هو ما سيبني عليه، وسيكون هو النسخة الأولية." } },
      { id: "whole", text: { en: "Offer the whole manual, properly checked, on Thursday the 18th.", ar: "عرض الدليل كاملًا ومراجَعًا بدقة يوم الخميس 18." }, right: true, why: { en: "Nobody opens it before Thursday. By then it is complete, and each part has one name.", ar: "لن يفتحه أحد قبل الخميس. وعندها يكون كاملًا، ولكل قطعة اسم واحد." } },
    ],
    steps: [
      { id: "early", text: { en: "Send the firm two chapters early, so that they can comment.", ar: "أرسل إلى الشركة فصلين مبكرًا لتبدي ملاحظاتها." }, why: { en: "The first file is the one that he builds on, and he isn't there to comment before Thursday.", ar: "الملف الأول هو ما سيبني عليه، ولن يكون هناك ليعلّق قبل الخميس." } },
      { id: "names", text: { en: "Let one of the two translators decide on every unclear term.", ar: "اجعل أحد المترجمَين صاحب القرار في كل مصطلح غير واضح." }, move: "owner", why: { en: "One part with two names sends the whole file back. Two translators need one who decides.", ar: "قطعة واحدة باسمين تعيد الملف كله. وحيث يعمل مترجمان، يجب أن يقرر أحدهما." } },
      { id: "others", text: { en: "Check who else the two are working for this week.", ar: "تحقق لمن يعمل المترجمان أيضًا هذا الأسبوع." }, move: "knock", why: { en: "They weren't idle this morning. Another client is about to wait without knowing it.", ar: "لم يكونا بلا عمل هذا الصباح. هناك عميل آخر سينتظر دون أن يعلم." } },
      { id: "last40", text: { en: "Give a freelancer the last 40 pages to win some time.", ar: "أعطِ أحد المستقلين آخر 40 صفحة لكسب بعض الوقت." }, why: { en: "A third person names the parts in their own way, and one part with two names sends the file back.", ar: "للشخص الثالث مصطلحاته الخاصة، والقطعة التي تحمل اسمين تعيد الملف." } },
      { id: "director", text: { en: "Have your director clear the date with theirs first.", ar: "اطلب من مديرك أن يتفق مع مديرهم على الموعد أولًا." }, why: { en: "Lina asked what you can do, and she needs it this afternoon. Nobody there has said no to anything yet.", ar: "سألت لينا عمّا يمكنكم إنجازه وتنتظر الجواب بعد ظهر اليوم. لم يرفض أحد هناك شيئًا بعد." } },
      { id: "sunday", text: { en: "Count the finished pages on Sunday, with three days to go.", ar: "احسب الصفحات المنجزة يوم الأحد، وما زالت أمامك ثلاثة أيام." }, move: "fallback", why: { en: "160 should be done by then. If they aren't, you can still act, and Lina hears of it well before Thursday.", ar: "يُفترض أن تكون 160 صفحة قد أُنجزت عندها. وإن لم تُنجز، فما زلت تستطيع التصرف، وتعرف لينا قبل الخميس بوقت كافٍ." } },
      { id: "check", text: { en: "Finish the check after delivery if time runs short.", ar: "أكمل المراجعة بعد التسليم إن ضاق الوقت." }, why: { en: "The check is what finds a part with two names. Afterwards he has already built on the file.", ar: "المراجعة هي ما يكشف القطعة ذات الاسمين. وبعد التسليم يكون قد بنى على الملف." } },
    ],
  },
  {
    id: "w3a",
    ladder: "partners",
    rung: 3,
    form: "a",
    title: { en: "The packing hall floor", ar: "أرضية صالة التعبئة" },
    place: { en: "A medicine plant", ar: "مصنع أدوية" },
    scene: [
      {
        en: "You look after the buildings at a medicine plant near Dammam. The floor of the packing hall is cracked. Inspectors noted it last year, and they come back on the 30th. Today is the 8th.",
        ar: "تتولى شؤون المباني في مصنع أدوية قرب الدمام. أرضية صالة التعبئة متشققة. سجّل المفتشون ذلك العام الماضي، وسيعودون يوم 30. واليوم هو الثامن من الشهر.",
      },
      {
        en: "Samer runs production. “A hospital order leaves on the 28th. You can have the hall at night, from ten to six.” Hala runs quality. “We tried that once, and it didn't hold. Close the hall and do it properly.”",
        ar: "يقول سامر، مدير الإنتاج: «لدينا طلبية لمستشفى تغادر يوم 28. الصالة لكم ليلًا، من العاشرة إلى السادسة». وتقول هالة، مديرة الجودة: «جرّبنا ذلك مرة ولم تصمد الأرضية. أغلقوا الصالة وأنجزوا العمل كما يجب».",
      },
      {
        en: "The hall has two packing lines, one on each side. The worst cracks are by the doors, and in July the whole plant stops for a week. Neither of the two reports to you. The flooring company wants your plan today.",
        ar: "في الصالة خطّان للتعبئة، واحد في كل جانب. أسوأ الشقوق قرب الأبواب، ويتوقف المصنع كله أسبوعًا في يوليو. ولا يتبعك أي من الاثنين إداريًا. وتريد شركة الأرضيات خطتك اليوم.",
      },
    ],
    asks: [
      { id: "slack", q: { en: "How many spare days does the hospital order have?", ar: "كم يومًا احتياطيًا في طلبية المستشفى؟" }, a: { en: "Two, if no machine breaks down.", ar: "يومان، إن لم تتعطل أي آلة." } },
      { id: "company", q: { en: "How would the flooring company go about it?", ar: "كيف ستنفّذ شركة الأرضيات العمل؟" }, a: { en: "In ten sections, with three hours of work on each. The new coating can take carts after five hours, as long as nothing in the hall moves until then.", ar: "على عشرة أجزاء، في كل منها ثلاث ساعات عمل. يتحمل الطلاء الجديد العربات بعد خمس ساعات، بشرط ألا يتحرك شيء في الصالة خلالها." }, decisive: true },
      { id: "lines", q: { en: "Can one line run without the other?", ar: "هل يعمل أحد الخطين دون الآخر؟" }, a: { en: "For an hour or two. They share one wrapping machine in the middle.", ar: "ساعة أو ساعتين فقط، فهما يشتركان في آلة تغليف واحدة في الوسط." } },
      { id: "inspectors", q: { en: "What do the inspectors want to see?", ar: "ماذا يريد المفتشون أن يروا؟" }, a: { en: "A whole floor. They wrote that single repairs won't be enough.", ar: "أرضية سليمة كلها. وقد كتبوا أن الإصلاحات المتفرقة لا تكفي." } },
      { id: "before", q: { en: "What went wrong the last time?", ar: "ما الذي حدث في المرة السابقة؟" }, a: { en: "That was nine years ago, with another coating. The carts came back too early, and it lifted.", ar: "كان ذلك قبل تسع سنوات وبطلاء مختلف. عادت العربات مبكرًا فتقشّر." } },
    ],
    courses: [
      { id: "nights", text: { en: "Do the whole floor at night, one section after another.", ar: "تنفيذ الأرضية كلها خلال الليالي القادمة، جزءًا بعد جزء." }, right: true, why: { en: "Three hours of work and five of rest fit exactly between ten and six. After ten nights it is done, and no packing day is lost.", ar: "ثلاث ساعات عمل وخمس للجفاف تساوي تمامًا ما بين العاشرة والسادسة. ينتهي العمل بعد عشر ليالٍ دون خسارة يوم تعبئة." } },
      { id: "halves", text: { en: "Do one side after the other, so that one line always runs.", ar: "تنفيذ جانب بعد الآخر، ليبقى أحد الخطين يعمل دائمًا." }, why: { en: "Nothing in the hall may move while a section hardens. A running line would ruin it.", ar: "يجب ألا يتحرك شيء في الصالة أثناء جفاف أي جزء. والخط العامل سيفسده." } },
      { id: "close", text: { en: "Close the hall for four days next week and do it all at once.", ar: "إغلاق الصالة أربعة أيام الأسبوع القادم وإنجاز العمل دفعة واحدة." }, why: { en: "The floor would hold. But it costs four days of a tight order for work that fits into the nights.", ar: "ستصمد الأرضية، لكن ذلك يقتطع أربعة أيام من طلبية ضيقة الوقت من أجل عمل تتسع له الليالي." } },
      { id: "doors", text: { en: "Repair the worst cracks now and do the floor in July.", ar: "إصلاح أسوأ الشقوق الآن وتنفيذ الأرضية كلها في يوليو." }, why: { en: "The inspectors come on the 30th, and the whole floor can be ready well before that.", ar: "يأتي المفتشون يوم 30، ويمكن أن تكون الأرضية كلها جاهزة قبل ذلك بكثير." } },
    ],
    steps: [
      { id: "ahead", text: { en: "Ask Samer to pack ahead, so that he has a few days in hand.", ar: "اطلب من سامر أن يعبّئ مسبقًا ليكسب بضعة أيام." }, why: { en: "Each section can take carts again at six. He doesn't lose a day that he would have to make up for.", ar: "يتحمل كل جزء العربات من جديد في السادسة. لن يخسر يومًا يحتاج إلى تعويضه." } },
      { id: "hala", text: { en: "Let Hala say each morning whether the floor can be used.", ar: "اجعل هالة تقرر كل صباح إن كان استخدام الأرضية ممكنًا." }, move: "owner", why: { en: "Samer will want to start at six sharp. The person with the doubts should be the one who opens the door.", ar: "سيرغب سامر في البدء عند السادسة تمامًا. ومن لديه الشكوك أحق بأن يفتح الباب." } },
      { id: "crews", text: { en: "Tell the packing crews this week about their new hours.", ar: "أبلغ فرق التعبئة هذا الأسبوع بمواعيد عملهم الجديدة." }, why: { en: "They have none. By six the hall is theirs again.", ar: "لا مواعيد جديدة لهم. في السادسة تعود الصالة إليهم." } },
      { id: "wall", text: { en: "Hang a dust wall between the two packing lines.", ar: "ركّب ستارًا عازلًا للغبار بين خطَّي التعبئة." }, why: { en: "The coating needs a hall in which nothing moves. A wall doesn't make a line stand still.", ar: "يحتاج الطلاء إلى صالة لا يتحرك فيها شيء. والستار لا يوقف خطًا عن العمل." } },
      { id: "wait", text: { en: "Do one section, and see after two weeks whether it holds.", ar: "نفّذ جزءًا واحدًا، ثم انظر بعد أسبوعين هل صمد." }, why: { en: "One night, two weeks and nine more nights run past the 30th.", ar: "ليلة وأسبوعان ثم تسع ليالٍ أخرى تتجاوز يوم 30." } },
      { id: "who", text: { en: "Find out who else is in the hall during the night.", ar: "اعرف من يدخل الصالة أيضًا أثناء الليل." }, move: "knock", why: { en: "Nothing may move for five hours. Cleaners and guards have their own rounds, and nobody has asked them.", ar: "يجب ألا يتحرك شيء خمس ساعات. لعمال النظافة والحراس جولاتهم، ولم يسألهم أحد." } },
      { id: "six", text: { en: "Agree with Samer on a plan for a floor that isn't ready.", ar: "اتفق مع سامر على خطة إن لم تجهز الأرضية في موعدها." }, move: "fallback", why: { en: "Eight hours of work in an eight-hour night leave no room. One morning out of ten may start late.", ar: "عمل من ثماني ساعات في ليلة من ثماني ساعات لا يترك هامشًا. قد يتأخر صباح من عشرة." } },
    ],
  },
  {
    id: "w3b",
    ladder: "partners",
    rung: 3,
    form: "b",
    title: { en: "Nearly there", ar: "اقتربنا كثيرًا" },
    place: { en: "A telecom company", ar: "شركة اتصالات" },
    scene: [
      {
        en: "You find sites for a telecom company in Sharjah, and you want to put an antenna on an office building. Nabil manages it for its six owners. For two months he has said that you are nearly there.",
        ar: "تبحث عن مواقع لشركة اتصالات في الشارقة، وتريد تركيب هوائي على مبنى مكاتب. يدير نبيل المبنى نيابةً عن مُلّاكه الستة، ويقول منذ شهرين إنكم اقتربتم كثيرًا.",
      },
      {
        en: "First he wanted more rent, then quieter equipment. You agreed both times. Now he wants the crane to come at a weekend. “Nobody can work with that over their head.” Your engineers want a weekday, because at weekends the crane costs double. Both have a point.",
        ar: "طلب أولًا إيجارًا أعلى، ثم معدات أهدأ، فوافقت في المرتين. والآن يريد أن تأتي الرافعة في عطلة نهاية الأسبوع: «لا أحد يستطيع العمل وهي فوق رأسه». أما مهندسوك فيريدون يوم عمل، لأن أجرة الرافعة تتضاعف في العطلة. ولكل منهما وجهة نظر.",
      },
      {
        en: "The building is full, from the dentist on the ground floor to the studio at the top. A roof three streets away is free as well. Nabil would like your answer tomorrow.",
        ar: "المبنى مؤجَّر بالكامل، من طبيب الأسنان في الطابق الأرضي إلى الاستوديو في الأخير. وهناك سطح متاح أيضًا على بُعد ثلاثة شوارع. ويود نبيل أن يسمع جوابك غدًا.",
      },
    ],
    asks: [
      { id: "after", q: { en: "What happened after you agreed the first two times?", ar: "ماذا حدث بعد أن وافقت في المرتين السابقتين؟" }, a: { en: "It was quiet for a week. Then there was something new.", ar: "ساد الهدوء أسبوعًا، ثم ظهر طلب جديد." } },
      { id: "owners", q: { en: "What do the owners leave to Nabil?", ar: "ما الذي يتركه المُلّاك لنبيل؟" }, a: { en: "Everything except selling the building. He can sign for the roof.", ar: "كل شيء ما عدا بيع المبنى. ويحق له التوقيع بشأن السطح." } },
      { id: "wishes", q: { en: "Where do Nabil's wishes come from?", ar: "من أين تأتي طلبات نبيل؟" }, a: { en: "From the studio on the top floor. Its lease lets it stop any work on the roof. The weekend was Nabil's own idea, and he hasn't mentioned it upstairs. They record live shows then.", ar: "من الاستوديو في الطابق الأخير. يتيح له عقد الإيجار إيقاف أي عمل على السطح. أما العطلة ففكرة نبيل نفسه، ولم يخبر بها أحدًا هناك، وهم يسجّلون فيها عروضًا مباشرة." }, decisive: true },
      { id: "crane", q: { en: "How much more would a weekend cost you?", ar: "كم ستزيد الكلفة عليك في العطلة؟" }, a: { en: "6,000 dirhams. There is money for it.", ar: "6 آلاف درهم، والمبلغ متوفر." } },
      { id: "other", q: { en: "How good is the other roof?", ar: "ما مدى ملاءمة السطح الآخر؟" }, a: { en: "It is too low. About 900 homes would have a weak signal.", ar: "منخفض أكثر من اللازم. ستضعف الإشارة لدى نحو 900 منزل." } },
    ],
    courses: [
      { id: "weekend", text: { en: "Agree to a weekend and pay the higher price for the crane.", ar: "الموافقة على العطلة ودفع أجرة الرافعة الأعلى." }, why: { en: "They record live at weekends, and their lease lets them stop the work. You would pay double for a crane that stands still.", ar: "يسجّل الاستوديو عروضًا مباشرة في العطلة، ويتيح له عقده إيقاف العمل. ستدفع الضعف لرافعة لا تتحرك." } },
      { id: "owners", text: { en: "Ask Nabil to put your offer before the six owners this week.", ar: "الطلب من نبيل أن يقدّم عرضك إلى المُلّاك الستة هذا الأسبوع." }, why: { en: "The owners aren't holding this up. The one who can stop the crane is a tenant.", ar: "المُلّاك ليسوا سبب التأخير. من يستطيع إيقاف الرافعة هو أحد المستأجرين." } },
      { id: "tenant", text: { en: "Ask Nabil for a meeting with the tenant on the top floor.", ar: "الطلب من نبيل ترتيب لقاء مع مستأجر الطابق الأخير." }, right: true, why: { en: "They can say no to anything on that roof, and so far you have only heard them through Nabil, one wish at a time.", ar: "يستطيع الاستوديو رفض أي شيء على ذلك السطح، ولم يصلك كلامه حتى الآن إلا عبر نبيل، طلبًا بعد طلب." } },
      { id: "roof", text: { en: "Tell Nabil that you are starting talks about the other roof.", ar: "إبلاغ نبيل بأنك ستبدأ التفاوض على السطح الآخر." }, why: { en: "It gives up a good roof before anyone has asked the one tenant who can say no.", ar: "يعني التخلي عن سطح جيد قبل أن يسأل أحد المستأجر الوحيد الذي يملك حق الرفض." } },
    ],
    steps: [
      { id: "dates", text: { en: "Get two possible dates from your engineers.", ar: "احصل من مهندسيك على موعدين ممكنين." }, move: "fallback", why: { en: "Any date can be stopped from the top floor. With two, one no doesn't send you back to the start.", ar: "يمكن للطابق الأخير إيقاف أي موعد. بموعدين، لا يعيدك رفض واحد إلى البداية." } },
      { id: "reserve", text: { en: "Reserve the crane for the first free weekend.", ar: "احجز الرافعة لأول عطلة متاحة." }, why: { en: "They record live shows at weekends, and they can stop the work.", ar: "تُسجَّل العروض المباشرة في العطلة، ويستطيع الاستوديو إيقاف العمل." } },
      { id: "signed", text: { en: "Have Nabil sign that this is his last condition.", ar: "اجعل نبيل يوقّع أن هذا شرطه الأخير." }, why: { en: "The conditions aren't his. His signature doesn't bind the people upstairs.", ar: "الشروط ليست شروطه، وتوقيعه لا يُلزم من في الطابق الأخير." } },
      { id: "nabil", text: { en: "Let Nabil be the first to bring up the crane upstairs.", ar: "دع نبيل يكون أول من يذكر الرافعة لمن في الأعلى." }, move: "voice", why: { en: "They are his tenants, and he hasn't told them about the weekend. If they hear it from you, you lose him too.", ar: "هم مستأجروه، ولم يخبرهم بفكرة العطلة. إن سمعوا بها منك خسرت نبيل أيضًا." } },
      { id: "figures", text: { en: "Prepare one page of figures for the six owners.", ar: "حضّر صفحة أرقام واحدة للمُلّاك الستة." }, why: { en: "What is missing isn't money, and it isn't the owners' yes.", ar: "ما ينقص ليس المال، ولا موافقة المُلّاك." } },
      { id: "offices", text: { en: "Ask what a crane would mean for the other floors.", ar: "اسأل عمّا تعنيه الرافعة لبقية الطوابق." }, move: "knock", why: { en: "If the work moves to a weekday, the dentist and the offices have a crane over their heads.", ar: "إن انتقل العمل إلى يوم عادي، فستعمل العيادة والمكاتب تحت الرافعة." } },
      { id: "deadline", text: { en: "Give Nabil two more weeks, then take the other roof.", ar: "امنح نبيل أسبوعين آخرين، ثم انتقل إلى السطح الآخر." }, why: { en: "He is passing on somebody else's wishes. A deadline for him doesn't reach them.", ar: "هو ينقل رغبات غيره، والمهلة التي تعطيها له لا تصل إليهم." } },
    ],
  },
  {
    id: "w3t",
    ladder: "partners",
    rung: 3,
    form: "t",
    title: { en: "Twelve places for 24 students", ar: "12 مكانًا لـ24 متدربًا" },
    place: { en: "A technical college", ar: "كلية تقنية" },
    scene: [
      {
        en: "You run practical training at a technical college in Aqaba. 24 students need three full weeks at the container terminal before the national crane exam, which is four weeks away. Whoever misses it waits a year.",
        ar: "تدير التدريب العملي في كلية تقنية بالعقبة. يحتاج 24 متدربًا إلى ثلاثة أسابيع كاملة في محطة الحاويات قبل الامتحان الوطني لمشغّلي الرافعات، وموعده بعد أربعة أسابيع. ومن يفوته ينتظر سنة.",
      },
      {
        en: "The terminal is a partner, and nobody there has to say yes. Maha, who runs operations, offers 12 places from Sunday. “The yard is full in the mornings, and I won't risk an accident.” That is fair.",
        ar: "المحطة شريك، ولا شيء يُلزم أحدًا فيها بالموافقة. تعرض مها، مديرة العمليات، 12 مكانًا ابتداءً من الأحد: «الساحة مزدحمة صباحًا، ولن أخاطر بحادث». وكلامها منصف.",
      },
      {
        en: "Your buses are booked for the mornings, and your instructors teach all day. The college owns a simulator, and two years ago it signed an agreement with the terminal. Maha wants your answer today, Tuesday.",
        ar: "حافلاتكم محجوزة للفترة الصباحية، ومدرّبوكم يدرّسون طوال النهار. تملك الكلية جهاز محاكاة، ووقّعت اتفاقية مع المحطة قبل عامين. وتريد مها جوابك اليوم، الثلاثاء.",
      },
    ],
    asks: [
      { id: "evening", q: { en: "What goes on at the terminal in the evening?", ar: "كيف يكون العمل في المحطة مساءً؟" }, a: { en: "Not much. Half of the cranes stand still, and nobody is there who could teach.", ar: "محدود. نصف الرافعات متوقف، ولا يوجد من يستطيع التدريب." } },
      { id: "count", q: { en: "How does the exam office count the training?", ar: "كيف يحتسب مكتب الامتحانات التدريب؟" }, a: { en: "In full days on a real crane, fifteen of them. The simulator doesn't count.", ar: "بأيام كاملة على رافعة حقيقية، وعددها 15. ولا يُحتسب جهاز المحاكاة." } },
      { id: "agreement", q: { en: "What does the agreement with the terminal promise?", ar: "بماذا تتعهد المحطة في الاتفاقية؟" }, a: { en: "“Places for students of the college.” It gives no number.", ar: "«أماكن لمتدربي الكلية»، دون ذكر أي عدد." } },
      { id: "last", q: { en: "How did it go last year?", ar: "كيف سار الأمر العام الماضي؟" }, a: { en: "Well. There were 11 students, and one of them bent a barrier.", ar: "جيدًا. كانوا 11 متدربًا، وصدم أحدهم حاجزًا." } },
      { id: "twelve", q: { en: "How does Maha get to twelve?", ar: "كيف وصلت مها إلى الرقم 12؟" }, a: { en: "The port wants one licensed supervisor for six students, and she can spare two. Supervisors may come from outside. Two of your instructors have the licence. They only need the port's safety day, this Thursday.", ar: "يشترط الميناء مشرفًا مرخّصًا لكل ستة متدربين، ولديها اثنان متاحان. ويجوز أن يأتي المشرفون من الخارج. يحمل اثنان من مدرّبيك الرخصة، ولا ينقصهما سوى يوم السلامة في الميناء، هذا الخميس." }, decisive: true },
    ],
    courses: [
      { id: "evenings", text: { en: "Ask for evenings for the other 12, and book new buses.", ar: "طلب الفترة المسائية للـ12 الآخرين، وحجز حافلات جديدة لهم." }, why: { en: "Maha can spare two supervisors, whatever the hour. In the evening the other 12 would have none.", ar: "لدى مها مشرفان متاحان فقط، أيًّا كانت الساعة. ولن يكون للـ12 الآخرين مشرف مساءً." } },
      { id: "turns", text: { en: "Send two groups of 12 in turn, and fill the gaps with the simulator.", ar: "إرسال مجموعتين من 12 بالتناوب، وسد النقص بجهاز المحاكاة." }, why: { en: "Each student needs three full weeks, and there are four. Two groups would need six.", ar: "يحتاج كل متدرب إلى ثلاثة أسابيع كاملة، والمتاح أربعة. مجموعتان تحتاجان إلى ستة." } },
      { id: "director", text: { en: "Ask the terminal's director for all 24 places under the agreement.", ar: "طلب الأماكن الـ24 كلها من مدير المحطة بموجب الاتفاقية." }, why: { en: "The port wants a supervisor for every six students. A director's yes doesn't add one.", ar: "يشترط الميناء مشرفًا لكل ستة متدربين، وموافقة المدير لا تضيف مشرفًا." } },
      { id: "instructors", text: { en: "Offer Maha two of your instructors to look after the other 12.", ar: "عرض اثنين من مدرّبيك على مها للإشراف على الـ12 الآخرين." }, right: true, why: { en: "What is short is supervisors, not space. Two more licence holders make exactly 12 more places.", ar: "النقص في المشرفين لا في المساحة. مرخّصان إضافيان يعنيان 12 مكانًا إضافيًا بالضبط." } },
    ],
    steps: [
      { id: "classes", text: { en: "Find cover for the lessons that will fall out.", ar: "دبّر من يغطي الدروس التي ستتأثر." }, move: "knock", why: { en: "Your instructors teach all day. For three weeks somebody else's students would sit without a teacher.", ar: "مدرّبوك يدرّسون طوال النهار. ثلاثة أسابيع سيبقى فيها متدربون آخرون بلا مدرّب." } },
      { id: "home", text: { en: "Ask the students which of them can get home late.", ar: "اسأل المتدربين من منهم يستطيع العودة إلى منزله متأخرًا." }, why: { en: "All 24 can train in the mornings. The buses stay as they are.", ar: "يستطيع الـ24 جميعًا التدرب صباحًا، وتبقى الحافلات كما هي." } },
      { id: "word", text: { en: "Settle with Maha who has the last word on the crane.", ar: "اتفق مع مها على صاحب الكلمة الأخيرة عند الرافعة." }, move: "owner", why: { en: "Supervisors from two houses will work in one yard. The question has to be settled before the first near miss.", ar: "سيعمل مشرفون من جهتين في ساحة واحدة. يجب حسم المسألة قبل أول موقف خطر." } },
      { id: "warn", text: { en: "Warn the students today that some may miss the exam.", ar: "نبّه المتدربين اليوم إلى أن بعضهم قد يفوته الامتحان." }, why: { en: "By Thursday there can be a supervisor for every six. You would frighten 24 people for two days.", ar: "بحلول الخميس يمكن أن يكون لكل ستة مشرف. ستقلق 24 شخصًا يومين دون داعٍ." } },
      { id: "number", text: { en: "Have the number 24 written into the agreement.", ar: "اطلب إدراج الرقم 24 في الاتفاقية." }, why: { en: "The number depends on supervisors, not on paper. And a new agreement won't be signed by Sunday.", ar: "العدد يتوقف على المشرفين لا على الورق. ولن تُوقَّع اتفاقية جديدة قبل الأحد." } },
      { id: "ill", text: { en: "Agree with Maha what happens if a supervisor falls ill.", ar: "اتفق مع مها على ما يحدث إن مرض أحد المشرفين." }, move: "fallback", why: { en: "There is exactly one supervisor for every six students. One sick day sends six of them home.", ar: "لكل ستة متدربين مشرف واحد بالضبط. إن غاب أحدهم يومًا، أُعيد ستة متدربين إلى منازلهم." } },
      { id: "simulator", text: { en: "Draw up a timetable for the simulator from Sunday.", ar: "ضع جدولًا لجهاز المحاكاة ابتداءً من الأحد." }, why: { en: "Nobody has to wait for a place, so there is no time to fill.", ar: "لن ينتظر أحد مكانًا، فلا وقت يحتاج إلى ملء." } },
    ],
  },
  {
    id: "w4a",
    ladder: "partners",
    rung: 4,
    form: "a",
    title: { en: "Thirty workers, then eleven", ar: "30 عاملًا ثم 11" },
    place: { en: "A hotel project", ar: "مشروع فندق" },
    scene: [
      {
        en: "You coordinate the building of a new wing for a hotel in Muscat. None of the companies on site reports to you.",
        ar: "تنسّق أعمال بناء جناح جديد لفندق في مسقط. ولا تتبعك أي من الشركات العاملة في الموقع.",
      },
      {
        en: "Adel's company is building the top floor. In March it had 30 workers there, today it has 11. “Thirty people cost money,” he says. “They'll be back when it makes sense.” He has won a second job across town. Steel has become dear, the hotel is known to pay late, and it has changed the plans twice.",
        ar: "تبني شركة عادل الطابق الأخير. كان لديها فيه 30 عاملًا في مارس، واليوم 11. يقول: «30 شخصًا يكلّفون مالًا، وسيعودون حين يكون لعودتهم معنى». وقد فاز بمشروع ثانٍ في الطرف الآخر من المدينة. وارتفع سعر الحديد، والفندق معروف بتأخره في الدفع، وقد عدّل المخططات مرتين.",
      },
      {
        en: "The kitchen fitters come from abroad in four weeks. If they can't start, they are gone until September, and rooms are sold from July.",
        ar: "يصل فنيو المطبخ من الخارج بعد أربعة أسابيع. إن لم يستطيعوا البدء غادروا حتى سبتمبر، والغرف محجوزة ابتداءً من يوليو.",
      },
      {
        en: "Mr Mazen, one of the owners, wants a formal warning. “Builders move when it costs them.” The general manager decides, and he wants your recommendation by four o'clock.",
        ar: "يريد السيد مازن، أحد المُلّاك، توجيه إنذار رسمي: «المقاول يتحرك حين يخسر». والقرار للمدير العام، وهو ينتظر توصيتك قبل الرابعة.",
      },
    ],
    asks: [
      { id: "workers", q: { en: "Where are the other 19 workers now?", ar: "أين العمال الـ19 الآخرون الآن؟" }, a: { en: "On his other site, by the day. Adel says that he can call them back overnight.", ar: "في موقعه الآخر، ويعملون باليومية. ويقول عادل إنه يستطيع إعادتهم بين ليلة وضحاها." } },
      { id: "kitchen", q: { en: "What is still open in the plans?", ar: "ما الذي لم يُحسم بعد في المخططات؟" }, a: { en: "Two openings for the kitchen. The architect has been waiting since April for the fitters to confirm them, and nobody has asked the fitters. Until then Adel can only build the east side, which takes ten people.", ar: "فتحتان في الأرضية من أجل المطبخ. ينتظر المهندس المعماري منذ أبريل أن يؤكدهما الفنيون، ولم يسألهم أحد. وحتى ذلك الحين لا يستطيع عادل سوى بناء الجهة الشرقية، ويكفيها عشرة أشخاص." }, decisive: true },
      { id: "bills", q: { en: "Which of Adel's bills are still open?", ar: "أي فواتير عادل لم تُدفع بعد؟" }, a: { en: "None. The last one was paid two weeks ago.", ar: "لا شيء. دُفعت الأخيرة قبل أسبوعين." } },
      { id: "steel", q: { en: "How is the steel coming in?", ar: "كيف يصل الحديد؟" }, a: { en: "As ordered. It was bought in January, at the old price.", ar: "بحسب الطلب. وقد اشتُري في يناير بالسعر القديم." } },
      { id: "contract", q: { en: "What does the contract say about delays?", ar: "ماذا يقول العقد عن التأخير؟" }, a: { en: "After a warning, 1% a week, unless the hotel caused the delay.", ar: "بعد الإنذار 1% عن كل أسبوع، إلا إن كان الفندق سبب التأخير." } },
    ],
    courses: [
      { id: "warn", text: { en: "Send the warning, with a date for the first penalty.", ar: "إرسال الإنذار، مع تاريخ لأول غرامة." }, why: { en: "He can't build what hasn't been drawn. The hotel would be fining him for its own delay.", ar: "لا يستطيع بناء ما لم يُرسم. سيغرّمه الفندق على تأخير سببه الفندق." } },
      { id: "pay", text: { en: "Have his open bills paid this week, in return for a full crew.", ar: "دفع فواتيره المتبقية هذا الأسبوع مقابل عودة الفريق كاملًا." }, why: { en: "There is work for ten people up there. Money doesn't give the others anything to build.", ar: "العمل هناك يكفي عشرة أشخاص، والمال لا يمنح الآخرين شيئًا يبنونه." } },
      { id: "plans", text: { en: "Get the final plans for the floor into his hands this week.", ar: "تسليمه المخططات النهائية للطابق هذا الأسبوع." }, right: true, why: { en: "Two answers from the fitters release the plans, and the plans release the rest of the floor. Then 30 people make sense again.", ar: "جوابان من الفنيين يكفيان لاعتماد المخططات، وعندها يبدأ العمل في بقية الطابق ويصبح لوجود 30 عاملًا معنى." } },
      { id: "steel", text: { en: "Have the hotel buy the steel itself and hand it to him on site.", ar: "أن يشتري الفندق الحديد بنفسه ويسلّمه إياه في الموقع." }, why: { en: "Nobody can lay steel around two openings whose place isn't fixed.", ar: "لا أحد يستطيع مدّ الحديد حول فتحتين لم يُحدد مكانهما." } },
    ],
    steps: [
      { id: "count", text: { en: "Tell Adel in writing that the delay counts from today.", ar: "أبلغ عادل كتابةً أن التأخير يُحتسب من اليوم." }, why: { en: "The missing answer is on the hotel's side. It would count against you.", ar: "الجواب الناقص عند الفندق، وسيُحتسب ذلك عليكم." } },
      { id: "second", text: { en: "Ask a second builder what he would charge for half of the floor.", ar: "اطلب من مقاول ثانٍ سعرًا لنصف الطابق." }, why: { en: "He would stand in front of the same missing plan.", ar: "سيقف أمام المخطط الناقص نفسه." } },
      { id: "cables", text: { en: "Ask the pipe and cable crews what changes for them.", ar: "اسأل فرق الأنابيب والكابلات عمّا يتغير لديها." }, move: "knock", why: { en: "When openings move, pipes and cables move with them. Otherwise the next stop comes in two weeks.", ar: "حين تنتقل الفتحات تنتقل معها الأنابيب والكابلات. وإلا جاء التوقف التالي بعد أسبوعين." } },
      { id: "release", text: { en: "Settle with the general manager who releases the plans.", ar: "اتفق مع المدير العام على من يعتمد المخططات." }, move: "owner", why: { en: "This one has been waiting since April, and nobody felt responsible for it.", ar: "هذا المخطط ينتظر منذ أبريل، ولم يشعر أحد بأنه مسؤول عنه." } },
      { id: "foreman", text: { en: "Have Adel name a foreman who brings all 30 back by Sunday.", ar: "اطلب من عادل تسمية مشرف يعيد العمال الـ30 قبل الأحد." }, why: { en: "There is work for ten. The other 20 would stand and wait for the plans.", ar: "العمل المتاح يكفي عشرة. وسيقف الـ20 الآخرون في انتظار المخططات." } },
      { id: "old", text: { en: "Have Adel go on with the old plans, so that no day is lost.", ar: "اطلب من عادل المتابعة وفق المخططات القديمة حتى لا يضيع يوم." }, why: { en: "The two openings are exactly what isn't settled. He would soon be cutting through new concrete.", ar: "الفتحتان هما بالضبط ما لم يُحسم بعد. سيضطر قريبًا إلى قطع خرسانة جديدة." } },
      { id: "day", text: { en: "Give Adel a day from which he can plan with everyone.", ar: "أعطِ عادل يومًا يخطط بدءًا منه بفريقه الكامل." }, move: "voice", why: { en: "His people are on another site. He needs a date that he can trust, not a push.", ar: "عماله في موقع آخر. يحتاج إلى تاريخ يثق به، لا إلى ضغط." } },
    ],
  },
  {
    id: "w4b",
    ladder: "partners",
    rung: 4,
    form: "b",
    title: { en: "The partner who always agrees", ar: "الشريك الذي يوافق دائمًا" },
    place: { en: "A ministry service centre", ar: "مركز خدمات تابع لوزارة" },
    scene: [
      {
        en: "You run online renewals at a ministry's service centre in Jeddah. An outside company answers the phones, and its 120 agents should show callers how to renew online. After six weeks only 4% of callers have heard of it, and the branches are full of people who could have stayed at home.",
        ar: "تدير خدمة التجديد الإلكتروني في مركز خدمات تابع لوزارة في جدة. تردّ شركة خارجية على الهاتف، ويُفترض أن يشرح موظفوها الـ120 للمتصلين طريقة التجديد عبر الإنترنت. بعد ستة أسابيع لم يسمع بالخدمة سوى 4% من المتصلين، والفروع مليئة بمن كان يمكنهم البقاء في منازلهم.",
      },
      {
        en: "Omar manages the company, which has grown fast. He agrees with everything: “Good idea, we're on it.” But callers wait eleven minutes, he says, and your script adds two more. Some also get stuck online and ring again.",
        ar: "يدير عمر الشركة التي نمت سريعًا، ويوافق على كل شيء: «فكرة جيدة، نحن نعمل عليها». لكنه يقول إن المتصل ينتظر 11 دقيقة، ونصّك يضيف دقيقتين. وهناك من يتعثر في الموقع فيتصل من جديد.",
      },
      {
        en: "The undersecretary wants all 120 agents trained, soon. Omar says that he can't take them off the phones. The undersecretary's office expects your proposal by Sunday.",
        ar: "يريد وكيل الوزارة تدريب الموظفين الـ120 جميعًا، وقريبًا. ويقول عمر إنه لا يستطيع إبعادهم عن الهاتف. وينتظر مكتب الوكيل مقترحك قبل الأحد.",
      },
    ],
    asks: [
      { id: "paid", q: { en: "What is Omar's company paid for?", ar: "على أي أساس تتقاضى شركة عمر أجرها؟" }, a: { en: "A fixed amount each month, whatever people ring about.", ar: "مبلغ ثابت كل شهر، أيًّا كان سبب الاتصال." } },
      { id: "script", q: { en: "What does your script do to the waiting time?", ar: "كيف يؤثر نصّك في وقت الانتظار؟" }, a: { en: "Very little. Five agents read all of it, and their callers wait no longer than the rest.", ar: "تأثيره طفيف. يقرؤه خمسة موظفين كاملًا، ولا ينتظر المتصلون بهم أطول من غيرهم." } },
      { id: "know", q: { en: "What do the agents know about the online form?", ar: "ماذا يعرف الموظفون عن النموذج الإلكتروني؟" }, a: { en: "Five of them were shown it at the start and were meant to pass it on. The other 115 have never seen it. About ten new ones come every month.", ar: "عُرض النموذج على خمسة منهم في البداية، وكان عليهم أن يشرحوه لغيرهم. أما الـ115 الآخرون فلم يروه قط. وينضم نحو عشرة موظفين جدد كل شهر." }, decisive: true },
      { id: "form", q: { en: "How many people get through the online form?", ar: "كم شخصًا يُكمل النموذج الإلكتروني؟" }, a: { en: "Eight out of ten, at the first try.", ar: "ثمانية من كل عشرة، من المحاولة الأولى." } },
      { id: "omar", q: { en: "What did Omar do after your last meeting?", ar: "ماذا فعل عمر بعد اجتماعكما الأخير؟" }, a: { en: "He sent the script to every team the same day.", ar: "أرسل النص إلى جميع الفرق في اليوم نفسه." } },
    ],
    courses: [
      { id: "short", text: { en: "Propose a script of twenty seconds, with a link by text message.", ar: "اقتراح نص مدته 20 ثانية، مع رابط يُرسل برسالة نصية." }, why: { en: "115 agents have never seen what the link leads to. The first question from a caller would stop them.", ar: "لم يرَ 115 موظفًا ما يؤدي إليه الرابط. سيوقفهم أول سؤال من متصل." } },
      { id: "training", text: { en: "Propose training for all 120 agents, as the undersecretary wants.", ar: "اقتراح تدريب الموظفين الـ120 كما يريد وكيل الوزارة." }, right: true, why: { en: "115 of the 120 agents have never seen the form that they are supposed to explain. This is the only proposal that changes that.", ar: "لم يرَ 115 من الموظفين الـ120 النموذج الذي يُفترض أن يشرحوه. هذا هو المقترح الوحيد الذي يغيّر ذلك." } },
      { id: "terms", text: { en: "Propose new terms that tie part of the pay to online renewals.", ar: "اقتراح شروط جديدة تربط جزءًا من الأجر بالتجديد الإلكتروني." }, why: { en: "It would pay the company for something that almost none of its people have been shown.", ar: "ستدفعون للشركة مقابل أمر لم يره معظم موظفيها أصلًا." } },
      { id: "simple", text: { en: "Propose a simpler online form first, and a new start in the autumn.", ar: "اقتراح تبسيط النموذج أولًا، ثم انطلاقة جديدة في الخريف." }, why: { en: "Hardly any caller hears of the form today. A simpler one would be just as unknown to 115 agents.", ar: "لا يكاد أي متصل يسمع بالنموذج اليوم. والنموذج الأبسط سيبقى مجهولًا لدى 115 موظفًا." } },
    ],
    steps: [
      { id: "relay", text: { en: "Train one agent in each team, who then shows the others.", ar: "درّب موظفًا واحدًا في كل فريق ليشرح لبقية الفريق." }, why: { en: "That is how it began. Five were meant to pass it on, and 115 still haven't seen the form.", ar: "هكذا بدأ الأمر. كان على خمسة أن يشرحوه لغيرهم، وما زال 115 لم يروا النموذج." } },
      { id: "groups", text: { en: "Plan it in small groups, so that the phones stay staffed.", ar: "وزّع العمل على مجموعات صغيرة حتى لا تخلو الهواتف." }, move: "knock", why: { en: "Callers already wait eleven minutes. Omar is right that he can't empty the room.", ar: "ينتظر المتصلون 11 دقيقة أصلًا. وعمر محق في أنه لا يستطيع إخلاء القاعة." } },
      { id: "cut", text: { en: "Shorten the script first, so that there is less to learn.", ar: "اختصر النص أولًا ليقلّ ما يجب تعلّمه." }, why: { en: "They have the words. What 115 of them have never seen is the form.", ar: "الكلمات لديهم. ما لم يره 115 منهم هو النموذج." } },
      { id: "target", text: { en: "Agree with Omar on a weekly target for each agent.", ar: "اتفق مع عمر على هدف أسبوعي لكل موظف." }, why: { en: "It would measure most of them on something that nobody has shown them.", ar: "سيُقاس معظمهم على أمر لم يعرضه عليهم أحد." } },
      { id: "newcomers", text: { en: "Agree with Omar who looks after people who join later.", ar: "اتفق مع عمر على من يتولى أمر المنضمين لاحقًا." }, move: "owner", why: { en: "Ten new people come every month. In a year you would be back where you are today.", ar: "ينضم عشرة موظفين كل شهر. بعد عام ستعود إلى ما أنت عليه اليوم." } },
      { id: "stuck", text: { en: "Ask callers who got stuck in the online form what went wrong.", ar: "اسأل المتصلين الذين تعثروا في الموقع عمّا حدث." }, why: { en: "Useful one day. But 96 callers out of 100 never hear of the form, so they can't get stuck in it.", ar: "مفيد في يوم ما. لكن 96 من كل 100 متصل لا يسمعون بالنموذج أصلًا، فلا يمكن أن يتعثروا فيه." } },
      { id: "compare", text: { en: "Compare the first group with the others after a week.", ar: "قارن المجموعة الأولى بغيرها بعد أسبوع." }, move: "fallback", why: { en: "If their figure doesn't move, you know it before all 120 have been off the phones.", ar: "إن لم تتغير نسبتها، عرفت ذلك قبل أن يغيب الـ120 جميعًا عن الهاتف." } },
    ],
  },
  {
    id: "w4t",
    ladder: "partners",
    rung: 4,
    form: "t",
    title: { en: "The heart in October", ar: "مجسّم القلب في أكتوبر" },
    place: { en: "A children's museum", ar: "متحف للأطفال" },
    scene: [
      {
        en: "You look after partners at a children's museum in Abu Dhabi. Its favourite exhibit is a giant heart that children can walk through. It was built together with a university.",
        ar: "تتولى العلاقة مع الشركاء في متحف للأطفال في أبوظبي. أحب معروضاته إلى الزوار مجسّم ضخم للقلب يمشي الأطفال داخله، وقد بُني بالتعاون مع إحدى الجامعات.",
      },
      {
        en: "The university turns 50, and the dean wants the heart on campus for the whole of October. But 40 schools have booked visits for that month, and your guides have built their tours around it. “We promised those children,” says your head of education.",
        ar: "تحتفل الجامعة بعامها الخمسين، ويريد العميد المجسّم في الحرم الجامعي طوال أكتوبر. لكن 40 مدرسة حجزت زيارات في ذلك الشهر، وبنى المرشدون جولاتهم حوله. وتقول مديرة البرامج التعليمية: «لقد وعدنا هؤلاء الأطفال».",
      },
      {
        en: "Mrs Noura, who chairs your board, is an old friend of the dean. “Give him half of the month. That is how friends do it.” It is early September, and the dean wants an answer by Thursday.",
        ar: "السيدة نورة، رئيسة مجلس الإدارة، صديقة قديمة للعميد، وتقول: «أعطوه نصف الشهر، فهكذا يفعل الأصدقاء». نحن في أوائل سبتمبر، ويريد العميد جوابًا قبل الخميس.",
      },
    ],
    asks: [
      { id: "dean", q: { en: "What does the dean want to do with the heart?", ar: "ماذا يريد العميد أن يفعل بالمجسّم؟" }, a: { en: "He wants 3,000 guests to walk through it on the campus square. The invitations are printed.", ar: "يريد أن يمشي 3 آلاف ضيف داخله في ساحة الجامعة، وقد طُبعت الدعوات." } },
      { id: "schools", q: { en: "What would the 40 schools do without it?", ar: "ماذا ستفعل المدارس الأربعون من دونه؟" }, a: { en: "25 could come in November. The others would like the new water hall just as much.", ar: "تستطيع 25 منها الحضور في نوفمبر. أما الباقية فستسعدها قاعة الماء الجديدة بالقدر نفسه." } },
      { id: "move", q: { en: "What does it take to move it?", ar: "ماذا يتطلب نقله؟" }, a: { en: "Ten days each way, with the people who built it.", ar: "عشرة أيام في كل اتجاه، بحضور من بنوه." } },
      { id: "built", q: { en: "What was agreed when the heart was built?", ar: "على ماذا اتُّفق حين بُني المجسّم؟" }, a: { en: "That it belongs to the university and stands with us on loan. The university may have it for any one month a year if it asks 30 days ahead. It asked in August.", ar: "أنه ملك للجامعة ومُعار لنا. ويحق للجامعة أن تأخذه أي شهر واحد في السنة إن طلبته قبل 30 يومًا. وقد طلبته في أغسطس." }, decisive: true },
      { id: "money", q: { en: "What does the university do for the museum?", ar: "ماذا تقدّم الجامعة للمتحف؟" }, a: { en: "It pays for about a third of the new exhibits.", ar: "تموّل نحو ثلث المعروضات الجديدة." } },
    ],
    courses: [
      { id: "all", text: { en: "Let the university have the heart for the whole of October.", ar: "ترك المجسّم للجامعة طوال شهر أكتوبر كما طلب العميد." }, right: true, why: { en: "It is their heart and their month, and they asked in time. What you can still shape is the schools' October.", ar: "المجسّم لهم والشهر من حقهم، وقد طلبوه في الموعد. ما زال بيدك أن ترتّب أكتوبر المدارس." } },
      { id: "half", text: { en: "Give the campus the first two weeks and the schools the last two.", ar: "منح الجامعة الأسبوعين الأولين والمدارس الأسبوعين الأخيرين." }, why: { en: "The whole month is the university's by right. And the way back would take ten of the schools' fourteen days.", ar: "الشهر كله من حق الجامعة. وستستهلك إعادة المجسّم عشرة من أيام المدارس الـ14." } },
      { id: "keep", text: { en: "Keep the heart for the schools and offer the dean November.", ar: "إبقاء المجسّم للمدارس وعرض شهر نوفمبر على العميد." }, why: { en: "It isn't yours to keep. The university may choose the month, and it has.", ar: "ليس لكم حق إبقائه. للجامعة أن تختار الشهر، وقد اختارته." } },
      { id: "host", text: { en: "Offer the dean the museum for his celebration, with the heart in it.", ar: "عرض المتحف على العميد لإقامة احتفاله والمجسّم في مكانه." }, why: { en: "He has the right to have it on campus. You would be offering him less than he already has.", ar: "من حقه أن يكون المجسّم في الحرم الجامعي. ستعرض عليه أقل مما يملك أصلًا." } },
    ],
    steps: [
      { id: "persuade", text: { en: "Ask Mrs Noura to win the dean over to November.", ar: "اطلب من السيدة نورة إقناع العميد بشهر نوفمبر." }, why: { en: "The month is his to choose, and he asked in time. It would spend a friendship on a no.", ar: "اختيار الشهر من حقه، وقد طلبه في الموعد. سيستهلك ذلك صداقة للحصول على رفض." } },
      { id: "guides", text: { en: "Go through the October tours with the guides.", ar: "راجع جولات أكتوبر مع المرشدين." }, move: "knock", why: { en: "They built them around the heart. New tours need weeks, and it is already September.", ar: "بنوها حول المجسّم. الجولات الجديدة تحتاج إلى أسابيع، ونحن في سبتمبر." } },
      { id: "agree", text: { en: "Have Mrs Noura and the head of education agree first.", ar: "اجعل السيدة نورة ومديرة البرامج تتفقان أولًا." }, why: { en: "Neither of them can give the month or refuse it. That was settled when the heart was built.", ar: "لا تملك أي منهما منح الشهر أو رفضه، فقد حُسم ذلك حين بُني المجسّم." } },
      { id: "ask", text: { en: "Ask the schools this week what would suit them instead.", ar: "اسأل المدارس هذا الأسبوع عمّا يناسبها بدلًا منه." }, move: "voice", why: { en: "They have buses to book. In early September they still have a choice, in late September they don't.", ar: "عليها حجز حافلات. لديها خيار في أوائل سبتمبر، ولن يبقى لها خيار في أواخره." } },
      { id: "return", text: { en: "Get the day of its return in writing before you book November.", ar: "احصل كتابةً على يوم إعادته قبل أن تحجز لشهر نوفمبر." }, move: "fallback", why: { en: "If it comes back late, you would be moving the same schools a second time.", ar: "إن عاد متأخرًا، فستغيّر موعد المدارس نفسها مرة ثانية." } },
      { id: "guests", text: { en: "Find out how many guests the museum can hold in one evening.", ar: "اعرف كم ضيفًا يتسع لهم المتحف في أمسية واحدة." }, why: { en: "The heart is going to the campus. Nobody has asked for an evening at the museum.", ar: "سينتقل المجسّم إلى الجامعة، ولم يطلب أحد أمسية في المتحف." } },
      { id: "contract", text: { en: "Draw up a new agreement that keeps October for the schools.", ar: "أعدّ اتفاقية جديدة تُبقي أكتوبر للمدارس." }, why: { en: "That can help next year. This October falls under the old one, and the dean wants an answer by Thursday.", ar: "قد تفيد العام القادم. أما أكتوبر هذا فتحكمه الاتفاقية القائمة، والعميد يريد جوابًا قبل الخميس." } },
    ],
  },
  {
    id: "w5a",
    ladder: "partners",
    rung: 5,
    form: "a",
    title: { en: "800 uniforms", ar: "800 زي جديد" },
    place: { en: "An airline", ar: "شركة طيران" },
    scene: [
      {
        en: "You run the uniform project at an airline in Amman. On 1 October the airline gets a new name and new colours. Its 800 crew members still wear the old ones.",
        ar: "تدير مشروع الزي الموحد في شركة طيران بعمّان. في 1 أكتوبر تعتمد الشركة اسمًا جديدًا وألوانًا جديدة، وما زال أفراد طواقمها الـ800 يرتدون القديم.",
      },
      {
        en: "Basil's factory has dressed them for 20 years. Now, on 20 August, he has run out of cash. He wants half the price before he starts to sew, and then he needs four weeks. A factory in Zarqa also needs four weeks, for 15% more.",
        ar: "يخيط مصنع باسل ملابسهم منذ 20 عامًا. واليوم، 20 أغسطس، نفدت السيولة لديه. يريد نصف المبلغ قبل أن يبدأ الخياطة، ثم يحتاج إلى أربعة أسابيع. وهناك مصنع في الزرقاء يحتاج أيضًا إلى أربعة أسابيع، بزيادة 15%.",
      },
      {
        en: "Finance doesn't want to pay in advance. The commercial director would: “800 people in new uniforms on one day. That is the picture I want.” Training days and photos are booked around that date. Your recommendation is due tonight.",
        ar: "لا تريد المالية الدفع مقدمًا. أما المدير التجاري فيوافق: «800 شخص بالزي الجديد في يوم واحد، هذه هي الصورة التي أريدها». أيام التدريب وجلسات التصوير محجوزة حول ذلك التاريخ. وتوصيتك مطلوبة الليلة.",
      },
    ],
    asks: [
      { id: "fabric", q: { en: "Where is the fabric for the new uniforms?", ar: "أين قماش الزي الجديد؟" }, a: { en: "In Basil's hall, already cut. The mill has enough left for about 50 more. Beyond that, a new batch takes six weeks.", ar: "في صالة باسل، وقد قُصّ. وبقي لدى مصنع النسيج ما يكفي نحو 50 زيًا آخر، وما زاد على ذلك يحتاج إلى ستة أسابيع." } },
      { id: "past", q: { en: "How have Basil's orders gone so far?", ar: "كيف سارت طلبيات باسل حتى الآن؟" }, a: { en: "On time for 20 years. Since June, 15 of his 60 people have left.", ar: "في موعدها طوال 20 عامًا. لكن 15 من عماله الـ60 غادروا منذ يونيو." } },
      { id: "wear", q: { en: "What do the crews have to wear on 1 October?", ar: "ماذا يجب أن يرتدي أفراد الطواقم في 1 أكتوبر؟" }, a: { en: "The new name, on the chest and on the badge. For the uniform itself the rules allow until the end of the year. Only the 40 people in the photos need it on the day.", ar: "الاسم الجديد على الصدر وعلى البطاقة. أما الزي نفسه فتمهلهم اللوائح حتى نهاية العام. ولا يحتاج إليه في ذلك اليوم سوى الـ40 الذين سيظهرون في الصور." }, decisive: true },
      { id: "bank", q: { en: "How does Basil stand with his bank?", ar: "كيف علاقة باسل ببنكه؟" }, a: { en: "Badly. It has stopped lending to him, and it wants to see his books every week.", ar: "سيئة. أوقف البنك إقراضه، ويطلب الاطلاع على دفاتره كل أسبوع." } },
      { id: "press", q: { en: "Who has been told about the big picture?", ar: "من أُبلغ بأمر الصورة الكبيرة؟" }, a: { en: "Nobody outside yet. The press invitations go out on 10 September.", ar: "لا أحد من الخارج بعد. ستُرسل دعوات الصحافة في 10 سبتمبر." } },
    ],
    turn: {
      en: "Three days later Basil calls. His bank has taken charge of the factory. “They say that we can finish our orders,” he tells you. “But nothing leaves the building without their signature, and I can't say how long that takes.”",
      ar: "بعد ثلاثة أيام يتصل باسل: وضع البنك يده على المصنع. يقول: «أخبرونا أننا نستطيع إتمام طلبياتنا، لكن لا شيء يغادر المبنى دون توقيعهم، ولا أستطيع أن أقول كم يستغرق ذلك».",
    },
    courses: [
      { id: "weekly", text: { en: "Stay with Basil, and pay him each week for what is finished.", ar: "الاستمرار مع باسل، والدفع له كل أسبوع مقابل ما أُنجز." }, why: { en: "The best answer until the bank came in. Now you would pay for uniforms that can't leave the building.", ar: "كان أفضل جواب إلى أن تدخّل البنك. أما الآن فستدفع ثمن زي لا يستطيع مغادرة المبنى." } },
      { id: "zarqa", text: { en: "Move the whole order to Zarqa now, and accept the 15%.", ar: "نقل الطلبية كلها إلى الزرقاء الآن، وقبول زيادة 15%." }, why: { en: "It pays 15% more for a date that the uniform doesn't have. And the fabric is in Basil's hall, behind the bank's signature.", ar: "يعني دفع 15% إضافية من أجل موعد لا يُلزم الزي. والقماش في صالة باسل، رهن توقيع البنك." } },
      { id: "bank", text: { en: "Agree with Basil's bank that your money goes only into your order.", ar: "الاتفاق مع بنك باسل على ألا يُصرف مالكم إلا على طلبيتكم." }, why: { en: "It ties 1 October to someone who is in no hurry. What you need on that day doesn't depend on the bank.", ar: "يربط 1 أكتوبر بمن ليس في عجلة. وما تحتاج إليه في ذلك اليوم لا يتوقف على البنك." } },
      { id: "name", text: { en: "Put the new name on the old uniforms, and change them later.", ar: "وضع الاسم الجديد على الزي القديم، ثم استبداله لاحقًا." }, right: true, why: { en: "The rules ask for the name on the day and give the uniform until the end of the year. Nothing on 1 October hangs on the bank any more.", ar: "تطلب اللوائح الاسم في ذلك اليوم، وتمهل الزي حتى نهاية العام. فلا يبقى شيء في 1 أكتوبر رهن البنك." } },
    ],
    steps: [
      { id: "hold", text: { en: "Pay the factory in Zarqa to keep four weeks free for you.", ar: "ادفع لمصنع الزرقاء ليحجز لكم أربعة أسابيع." }, why: { en: "There are not 800 uniforms to sew by 1 October. You would be paying for time that you don't need.", ar: "ليس هناك 800 زي يجب خياطتها قبل 1 أكتوبر. ستدفع مقابل وقت لا تحتاج إليه." } },
      { id: "small", text: { en: "Have a small workshop sew what the photos need.", ar: "كلّف ورشة صغيرة بخياطة ما تحتاج إليه الصور." }, move: "fallback", why: { en: "Those 40 are the only ones with a fixed day, and they can't wait for the bank.", ar: "هؤلاء الـ40 هم وحدهم المرتبطون بيوم محدد، ولا يمكنهم انتظار البنك." } },
      { id: "authority", text: { en: "Ask the aviation authority for more time for the uniforms.", ar: "اطلب من هيئة الطيران مهلة أطول للزي الجديد." }, why: { en: "The rules already give the uniform until the end of the year. There is nothing to ask for.", ar: "تمهل اللوائح الزي أصلًا حتى نهاية العام، فلا شيء يحتاج إلى طلب." } },
      { id: "wages", text: { en: "Send Basil small sums, so that his people stay.", ar: "أرسل إلى باسل مبالغ صغيرة ليبقى عماله." }, why: { en: "What they sew can't leave the building, and the factory's money is now in the bank's hands.", ar: "ما يخيطونه لا يستطيع مغادرة المبنى، وأموال المصنع الآن بيد البنك." } },
      { id: "rota", text: { en: "Plan with the crew managers who hands in a jacket when.", ar: "رتّب مع مديري الطواقم من يسلّم سترته ومتى." }, move: "knock", why: { en: "800 people fly in those jackets until the last day. The change has to fit into their rota.", ar: "يعمل 800 شخص بهذه السترات حتى اليوم الأخير، ويجب أن يتسع جدولهم للتغيير." } },
      { id: "november", text: { en: "Ask the board to move the new name to 1 November.", ar: "اطلب من مجلس الإدارة تأجيل الاسم الجديد إلى 1 نوفمبر." }, why: { en: "The name isn't what is late. And the uniform has until the end of the year.", ar: "ليس الاسم هو المتأخر. والمهلة أمام الزي تمتد حتى نهاية العام." } },
      { id: "director", text: { en: "Win the commercial director over before the crews hear.", ar: "أقنع المدير التجاري قبل أن تعرف الطواقم." }, move: "voice", why: { en: "It is his picture that changes. If he hears it in the corridor, he will fight it.", ar: "صورته هي التي ستتغير. إن سمع بذلك في الممرات فسيعارضه." } },
    ],
  },
  {
    id: "w5b",
    ladder: "partners",
    rung: 5,
    form: "b",
    title: { en: "Sixty monitors", ar: "60 جهازًا لمراقبة المرضى" },
    place: { en: "A private hospital", ar: "مستشفى خاص" },
    scene: [
      {
        en: "You buy equipment for a private hospital in Khobar. A new wing with 60 beds opens on 1 June, and each bed needs a monitor. The first patients are booked. The old wing goes back to its landlord the same week.",
        ar: "تشتري المعدات لمستشفى خاص في الخبر. يُفتتح جناح جديد من 60 سريرًا في 1 يونيو، ويحتاج كل سرير إلى جهاز مراقبة. وقد حجز أول المرضى. أما الجناح القديم فيعود إلى مالكه في الأسبوع نفسه.",
      },
      {
        en: "You ordered all 60 from Sanad in February. Yesterday Ghada, who runs it, moved delivery from 5 May to 19 May. “The screens are late, and I won't pretend otherwise.” Fitting takes eight days, and the nurses have trained on this model.",
        ar: "طلبت الأجهزة الستين من شركة «سند» في فبراير. وأمس أجّلت مديرتها غادة التسليم من 5 مايو إلى 19 مايو: «الشاشات متأخرة، ولن أتظاهر بغير ذلك». يستغرق التركيب ثمانية أيام، وقد تدرب طاقم التمريض على هذا الطراز.",
      },
      {
        en: "Khalid, the general manager, wants to cancel. He knows the owner of Yusr, the only other maker your doctors accept. “He won't play games with us.” He wants your plan tonight.",
        ar: "يريد المدير العام خالد إلغاء الطلبية. وهو يعرف مالك «يُسر»، الشركة الأخرى الوحيدة التي يقبلها أطباؤكم: «لن يتلاعب بنا». وينتظر خطتك الليلة.",
      },
    ],
    asks: [
      { id: "screens", q: { en: "Where do these companies get their screens?", ar: "من أين تحصل الشركتان على الشاشات؟" }, a: { en: "From one and the same factory. Nobody has any in stock, and it works by order date. Yours is fourth in line, a new order would be about fortieth. A changed order counts as a new one.", ar: "من المصنع نفسه. لا مخزون لدى أحد، والمصنع يعمل بحسب تاريخ الطلب. طلبيتكم الرابعة في الصف، وأي طلبية جديدة ستكون الأربعين تقريبًا. والطلبية المعدّلة تُعدّ جديدة." }, decisive: true },
      { id: "yusr", q: { en: "How long does Yusr normally need?", ar: "كم تحتاج «يُسر» عادةً؟" }, a: { en: "About three weeks. It builds every order from scratch.", ar: "نحو ثلاثة أسابيع. وهي تصنع كل طلبية من البداية." } },
      { id: "record", q: { en: "How reliable has Sanad been so far?", ar: "ما مدى التزام «سند» حتى الآن؟" }, a: { en: "Nine orders in four years. One came four days late.", ar: "تسع طلبيات في أربع سنوات، تأخرت واحدة منها أربعة أيام." } },
      { id: "beds", q: { en: "Could the wing open with fewer beds?", ar: "هل يمكن افتتاح الجناح بعدد أقل من الأسرّة؟" }, a: { en: "No. The licence is for the whole wing or nothing.", ar: "لا. الترخيص للجناح كاملًا أو لا شيء." } },
      { id: "old", q: { en: "How long can the old wing be used?", ar: "إلى متى يمكن استخدام الجناح القديم؟" }, a: { en: "Until the evening of 5 June. The builders come the next morning.", ar: "حتى مساء 5 يونيو. ويأتي عمال البناء في الصباح التالي." } },
    ],
    turn: {
      en: "Ten days later Ghada calls again: 25 May, and she can't rule out another delay. With eight days of fitting, the wing couldn't open before 2 June. Within the hour the owner of Yusr writes to Khalid: “All 60 on 12 May, if you sign today.” Khalid forwards it to you with two words: “Your move.”",
      ar: "بعد عشرة أيام تتصل غادة مجددًا: 25 مايو، ولا تستبعد تأخيرًا آخر. ومع ثمانية أيام للتركيب، لن يُفتتح الجناح قبل 2 يونيو. وخلال ساعة يكتب مالك «يُسر» إلى خالد: «الأجهزة الستون في 12 مايو إن وقّعتم اليوم». ويحوّل خالد الرسالة إليك مع كلمتين: «القرار عندك».",
    },
    courses: [
      { id: "switch", text: { en: "Cancel with Sanad and order all 60 from Yusr.", ar: "إلغاء طلبية «سند» وطلب الأجهزة الستين من «يُسر»." }, why: { en: "Yusr waits for the same screens, and a new order goes to the back of the line. There is nothing behind 12 May.", ar: "تنتظر «يُسر» الشاشات نفسها، والطلبية الجديدة تذهب إلى آخر الصف. لا شيء يسند موعد 12 مايو." } },
      { id: "split", text: { en: "Take 30 from Yusr and leave the other 30 with Sanad.", ar: "طلب 30 جهازًا من «يُسر» وترك الـ30 الأخرى لدى «سند»." }, why: { en: "It looks like insurance. But a changed order counts as new, so both halves would go to the back.", ar: "يبدو تأمينًا ضد الخطر. لكن الطلبية المعدّلة تُعدّ جديدة، فيذهب النصفان إلى آخر الصف." } },
      { id: "stay", text: { en: "Leave the order for all 60 with Sanad as it is.", ar: "إبقاء طلبية الأجهزة الستين لدى «سند» كما هي." }, right: true, why: { en: "Fourth in line is the best place to be, and nobody can be faster. One day late still leaves you the old wing until the 5th.", ar: "المركز الرابع في الصف أفضل مكان ممكن، ولا أحد يستطيع أن يكون أسرع. والتأخير يوم واحد، والجناح القديم لكم حتى يوم 5." } },
      { id: "half", text: { en: "Have Sanad send 30 first, and open half of the wing with those.", ar: "الطلب من «سند» إرسال 30 جهازًا أولًا، وافتتاح نصف الجناح بها." }, why: { en: "A changed order counts as new and loses its place. You would have neither half on time.", ar: "الطلبية المعدّلة تُعدّ جديدة وتفقد مكانها. ولن يصل أي من النصفين في موعده." } },
    ],
    steps: [
      { id: "booked", text: { en: "Move the patients booked for 1 June, and tell them now.", ar: "غيّر مواعيد المرضى المحجوزين في 1 يونيو، وأبلغهم الآن." }, move: "voice", why: { en: "The wing can't open that day, and there are weeks left to find each of them another date.", ar: "لا يمكن افتتاح الجناح في ذلك اليوم، وأمامكم أسابيع لإيجاد موعد آخر لكل منهم." } },
      { id: "spares", text: { en: "Add a few spare monitors to the order with Sanad.", ar: "أضف بضعة أجهزة احتياطية إلى الطلبية لدى «سند»." }, why: { en: "That changes the order, and a changed order starts again at the back.", ar: "ذلك يعدّل الطلبية، والطلبية المعدّلة تبدأ من آخر الصف." } },
      { id: "open", text: { en: "Have Khalid ask Yusr to keep its offer open for a week.", ar: "اطلب من خالد أن تُبقي «يُسر» عرضها قائمًا أسبوعًا." }, why: { en: "The offer hangs on the same factory. In a week its place in the line is only further back.", ar: "العرض متوقف على المصنع نفسه. وبعد أسبوع سيتراجع مكانه في الصف أكثر." } },
      { id: "contact", text: { en: "Name one person who speaks to Sanad from now on.", ar: "سمِّ شخصًا واحدًا يتحدث إلى «سند» من الآن فصاعدًا." }, why: { en: "That is you already, and Ghada has rung each time. What is late is the factory behind her.", ar: "هذا الشخص هو أنت أصلًا، وغادة تتصل كل مرة. المتأخر هو المصنع الذي وراءها." } },
      { id: "wards", text: { en: "Work out with the wards how to move within days.", ar: "رتّب مع الأقسام الانتقال خلال أيام قليلة." }, move: "knock", why: { en: "The new wing opens on the 2nd at best, and the old one goes back that week. Beds, cleaning and kitchen all move in between.", ar: "يُفتتح الجديد يوم 2 في أحسن الأحوال، ويُسلَّم القديم في الأسبوع نفسه. وبينهما تنتقل الأسرّة والتنظيف والمطبخ." } },
      { id: "charge", text: { en: "Charge Sanad for every day that it delivers after 5 May.", ar: "احتسب غرامة على «سند» عن كل يوم تأخير بعد 5 مايو." }, why: { en: "Ghada can't make the factory faster, and you need her to go on ringing early.", ar: "لا تستطيع غادة تسريع المصنع، وأنت تحتاج إلى أن تواصل الاتصال مبكرًا." } },
      { id: "nearby", text: { en: "Ask a nearby hospital to take patients if the date slips.", ar: "اطلب من مستشفى قريب استقبال المرضى إن تأخر الموعد." }, move: "fallback", why: { en: "Ghada can't rule out another delay, and the old wing goes back that week. The patients need somewhere to be.", ar: "لا تستبعد غادة تأخيرًا آخر، ويُسلَّم الجناح القديم في ذلك الأسبوع. يحتاج المرضى إلى مكان." } },
    ],
  },
  {
    id: "w5t",
    ladder: "partners",
    rung: 5,
    form: "t",
    title: { en: "“Consider it done”", ar: "«اعتبروه منتهيًا»" },
    place: { en: "A training charity", ar: "جمعية خيرية للتدريب" },
    scene: [
      {
        en: "You look after partners at a charity in Cairo that trains young electricians. An electronics company wants to pay for 90 apprentices over three years, 600,000 pounds in all.",
        ar: "تتولى العلاقة مع الشركاء في جمعية خيرية بالقاهرة تدرّب شبابًا على مهنة الكهرباء. تريد شركة إلكترونيات تمويل 90 متدربًا على مدى ثلاث سنوات، بمبلغ 600 ألف جنيه إجمالًا.",
      },
      {
        en: "Hani, its regional director, is all for it. “Consider it done. But please let it go through me.” Nothing is signed. The first 30 start on 1 September, and the landlord keeps the workshop free until 25 August. The company's board meets on the 20th.",
        ar: "هاني، المدير الإقليمي للشركة، متحمس للفكرة: «اعتبروه منتهيًا، لكن أرجو أن يمر الأمر عبري». ولا شيء موقّع بعد. يبدأ أول 30 متدربًا في 1 سبتمبر، ويحجز المالك الورشة لكم حتى 25 أغسطس. ويجتمع مجلس إدارة الشركة يوم 20.",
      },
      {
        en: "Samia, who chairs your charity, knows the company's chief executive. “Let me call him.” Last year one of her calls cost you a partner, who felt passed over. Today is 8 August, and she wants your plan tonight.",
        ar: "تعرف سامية، رئيسة الجمعية، الرئيس التنفيذي للشركة، وتقول: «دعوني أتصل به». وقد كلّفتكم إحدى مكالماتها العام الماضي شريكًا شعر بأنكم تخطيتموه. اليوم 8 أغسطس، وتريد سامية خطتك الليلة.",
      },
    ],
    asks: [
      { id: "year", q: { en: "Would one year be enough to start with?", ar: "هل تكفي سنة واحدة للبداية؟" }, a: { en: "No. The landlord only lets the workshop for three years at a time.", ar: "لا. فالمالك لا يؤجر الورشة لأقل من ثلاث سنوات." } },
      { id: "hani", q: { en: "How have Hani's projects gone before?", ar: "كيف سارت مشاريع هاني من قبل؟" }, a: { en: "He has brought four charities to the company. All four got their money.", ar: "قدّم أربع جمعيات إلى الشركة، وحصلت كلها على التمويل." } },
      { id: "board", q: { en: "What is on the board's agenda for the 20th?", ar: "ما جدول أعمال المجلس يوم 20؟" }, a: { en: "The half-year figures. It looks at projects in November.", ar: "نتائج نصف السنة. أما المشاريع فينظر فيها في نوفمبر." } },
      { id: "signs", q: { en: "How do agreements like this get signed there?", ar: "كيف تُوقَّع اتفاقيات كهذه لديهم؟" }, a: { en: "Only the chief executive signs, even for one year. Regional directors bring him their projects in person, once a month. The next time is the 19th. He reads one page, no more.", ar: "لا يوقّعها إلا الرئيس التنفيذي، ولو لسنة واحدة. يعرض عليه المديرون الإقليميون مشاريعهم شخصيًا مرة في الشهر، والموعد القادم يوم 19. وهو يقرأ صفحة واحدة لا أكثر." }, decisive: true },
      { id: "samia", q: { en: "How well does Samia know the chief executive?", ar: "ما مدى معرفة سامية بالرئيس التنفيذي؟" }, a: { en: "They worked together for nine years. He rang her last week.", ar: "عملا معًا تسع سنوات، واتصل بها الأسبوع الماضي." } },
    ],
    turn: {
      en: "On 10 August Hani calls. He is joining another company, and the 13th is his last day. His successor starts in October. “I can still get it through before I go,” he says. “Please don't go past me now.”",
      ar: "في 10 أغسطس يتصل هاني: سينتقل إلى شركة أخرى، وآخر يوم له هو 13 أغسطس. ويبدأ خلفه في أكتوبر. يقول: «ما زلت أستطيع إنجاز الأمر قبل رحيلي. أرجو ألا تتخطوني الآن».",
    },
    courses: [
      { id: "hani", text: { en: "Let Hani take all three years through his company.", ar: "ترك هاني يمرّر السنوات الثلاث كلها داخل شركته." }, why: { en: "The best way until he resigned. Projects are next heard on the 19th, in person, and by then he is gone.", ar: "كان أفضل طريق إلى أن استقال. تُعرض المشاريع شخصيًا يوم 19، وسيكون قد غادر." } },
      { id: "samia", text: { en: "Let Samia put all three years to the chief executive.", ar: "ترك سامية تعرض السنوات الثلاث على الرئيس التنفيذي." }, right: true, why: { en: "Only he can sign, and Hani leaves before he next hears projects. Until October nobody else can bring it to him.", ar: "لا يوقّع سواه، وهاني يغادر قبل موعد عرض المشاريع القادم. ولا أحد غيرها يستطيع إيصال الأمر إليه قبل أكتوبر." } },
      { id: "first", text: { en: "Have Hani sign for the first year, and settle the rest later.", ar: "جعل هاني يوقّع على السنة الأولى، وحسم الباقي لاحقًا." }, why: { en: "Even one year needs the chief executive's signature. A smaller sum doesn't make Hani's count.", ar: "حتى السنة الواحدة تحتاج إلى توقيع الرئيس التنفيذي. والمبلغ الأصغر لا يجعل توقيع هاني كافيًا." } },
      { id: "board", text: { en: "Send all three years to the company's board for the 20th.", ar: "إرسال السنوات الثلاث إلى مجلس إدارة الشركة لجلسة يوم 20." }, why: { en: "The board doesn't sign these agreements. The chief executive does.", ar: "المجلس لا يوقّع هذه الاتفاقيات، بل الرئيس التنفيذي." } },
    ],
    steps: [
      { id: "file", text: { en: "Put together a full file with budget and references.", ar: "أعدّ ملفًا كاملًا يضم الميزانية والمراجع." }, why: { en: "The man who signs reads one page. The file costs days that you don't have before the 25th.", ar: "من يوقّع يقرأ صفحة واحدة. والملف يستهلك أيامًا لا تملكها قبل يوم 25." } },
      { id: "confirm", text: { en: "Have Hani confirm the 600,000 in writing before he goes.", ar: "اطلب من هاني تأكيد مبلغ الـ600 ألف كتابةً قبل رحيله." }, why: { en: "He can present a project, not promise one. Only the chief executive's signature counts.", ar: "يستطيع أن يعرض مشروعًا لا أن يتعهد به. لا يُعتدّ إلا بتوقيع الرئيس التنفيذي." } },
      { id: "goodword", text: { en: "Talk to Hani before he goes, and ask for a good word.", ar: "تحدّث إلى هاني قبل رحيله، واطلب منه تزكية." }, move: "voice", why: { en: "He asked you not to go past him, so he should hear your plan from you. And his chief may well ask him.", ar: "طلب ألا تتخطوه، فمن حقه أن يسمع بخطتك منك. وقد يسأله رئيسه عن رأيه." } },
      { id: "one", text: { en: "Cut the request to one year, so that a yes is easier.", ar: "قلّص الطلب إلى سنة واحدة لتسهيل الموافقة." }, why: { en: "One year needs the same signature as three.", ar: "السنة الواحدة تحتاج إلى التوقيع نفسه الذي تحتاج إليه الثلاث." } },
      { id: "landlord", text: { en: "Ask the landlord how long he can wait beyond 25 August.", ar: "اسأل المالك كم يستطيع الانتظار بعد 25 أغسطس." }, move: "fallback", why: { en: "Nobody knows how fast the chief executive will sign. After the 25th the money may come, but the workshop is gone.", ar: "لا أحد يعلم متى سيوقّع الرئيس التنفيذي. بعد يوم 25 قد يأتي المال، لكن الورشة تكون قد ضاعت." } },
      { id: "until", text: { en: "Ask who at the company looks after it until October.", ar: "اسأل عمّن يتابع الأمر في الشركة حتى أكتوبر." }, move: "owner", why: { en: "Between the 13th and October there is no regional director. Even a signed project needs someone who sends the money.", ar: "بين 13 أغسطس وأكتوبر لا يوجد مدير إقليمي. وحتى المشروع الموقّع يحتاج إلى من يحوّل المال." } },
      { id: "successor", text: { en: "Have Hani's successor approve the budget before it is signed.", ar: "اطلب من خلف هاني اعتماد الميزانية قبل التوقيع." }, why: { en: "The successor starts in October. The landlord keeps the workshop only until 25 August.", ar: "يبدأ الخلف في أكتوبر، والمالك لا يحجز الورشة إلا حتى 25 أغسطس." } },
    ],
  },
];
