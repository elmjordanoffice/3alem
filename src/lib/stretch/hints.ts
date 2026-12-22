import type { Text } from "@/lib/learn/types";
import type { LadderKey, Lever, Move } from "./types";

/**
 * The hints, written in advance and always given in the same order (D-088):
 * a question to think about, then the kind of thing that is missing, then a
 * short lesson with an example from somewhere else, then the model answer.
 * Written once, not improvised, so everyone gets the same help.
 */

export const HINT_QUESTION: Text = {
  en: "Which one fact, if you knew it, would most change this decision? You can ask one more question.",
  ar: "ما المعلومة الواحدة التي لو عرفتها لغيّرت هذا القرار أكثر من غيرها؟ يمكنك طرح سؤال إضافي.",
};

/** What is missing, without saying which option it is. */
export const HINT_KIND: Record<Move, Text> = {
  fact: {
    en: "Your answer rests on something you have not checked. One of the questions you didn't ask changes what is possible.",
    ar: "تستند إجابتك إلى أمر لم تتحقق منه. أحد الأسئلة التي لم تطرحها يغيّر ما هو ممكن.",
  },
  course: {
    en: "Look again at your main decision. Something you now know counts against it.",
    ar: "راجع قرارك الأساسي. هناك أمر بتّ تعرفه الآن لا يصبّ في صالحه.",
  },
  knock: {
    en: "Your plan solves the problem in front of you. It leaves out someone, or something, this decision also touches.",
    ar: "خطتك تحل المشكلة المباشرة، لكنها تغفل طرفًا آخر، أو أمرًا آخر، يمسّه هذا القرار.",
  },
  owner: {
    en: "Your plan doesn't make clear who decides, or who carries it through.",
    ar: "لا توضح خطتك من يملك القرار، أو من يتولى تنفيذه حتى النهاية.",
  },
  fallback: {
    en: "Your plan works if everything goes well. It doesn't say what happens if it doesn't, or when you will check.",
    ar: "تنجح خطتك إن سار كل شيء كما يجب، لكنها لا تقول ماذا سيحدث إن لم يسِر كذلك، أو متى ستتحقق.",
  },
  voice: {
    en: "Someone who is affected by this would find out from somebody else, or too late.",
    ar: "هناك من يتأثر بهذا القرار وسيعرف به من شخص آخر، أو بعد فوات الأوان.",
  },
};

/** A 90-second lesson: one idea, and how it worked somewhere quite different. */
export const HINT_LESSON: Record<Move, { idea: Text; example: Text }> = {
  fact: {
    idea: {
      en: "Before choosing between options, look for the fact that could rule one out. Facts about limits (time, capacity, rules, who can say no) change a decision far more often than facts about size or opinion.",
      ar: "قبل أن تختار بين البدائل، ابحث عن المعلومة التي قد تُسقط أحدها. المعلومات عن الحدود (الوقت والطاقة والقواعد ومن يملك حق الرفض) تغيّر القرارات أكثر بكثير من المعلومات عن الحجم أو الآراء.",
    },
    example: {
      en: "A wedding planner compared two halls by price and views for a week. One call settled it: the cheaper hall had to be empty by 10 pm. The question was “What could stop this?”, not “Which is nicer?”.",
      ar: "قضت منسقة أعراس أسبوعًا تقارن بين قاعتين من حيث السعر والإطلالة، ثم حسمت مكالمة واحدة الأمر: يجب إخلاء القاعة الأرخص بحلول العاشرة مساءً. كان السؤال المفيد «ما الذي قد يمنع هذا؟» لا «أيهما أجمل؟».",
    },
  },
  course: {
    idea: {
      en: "The option that sounds fairest or safest is not always the one the facts allow. Test your choice by asking what would have to be true for it to work, then check each of those things against what you know.",
      ar: "الخيار الذي يبدو الأعدل أو الأسلم ليس دائمًا الخيار الذي تسمح به الوقائع. اختبر قرارك بسؤال: ما الذي يجب أن يكون صحيحًا لينجح؟ ثم قارن كل نقطة بما تعرفه.",
    },
    example: {
      en: "A clinic with one nurse too few split the day evenly between two wards. It sounded fair. But one ward's work all came before 11, so “even” left it short exactly when it mattered.",
      ar: "وزّعت عيادة ينقصها ممرض واحد اليوم بالتساوي بين جناحين. بدا ذلك عادلًا، لكن عمل أحد الجناحين كله كان قبل الحادية عشرة، فترك «التساوي» ذلك الجناح ناقصًا في أهم ساعاته.",
    },
  },
  knock: {
    idea: {
      en: "Every decision has a second circle: people and work that weren't in the room but will feel it. Ask “Who else will notice this by Friday?” before you act, not after.",
      ar: "لكل قرار دائرة ثانية: أشخاص وأعمال لم يكونوا حاضرين لكنهم سيشعرون بأثره. اسأل «من غيرنا سيلاحظ هذا قبل نهاية الأسبوع؟» قبل أن تتصرف، لا بعد ذلك.",
    },
    example: {
      en: "A shop closed one till to save a shift. The queue moved to the pharmacy counter, which had to stop filling prescriptions. The saving was real; the bill arrived next door.",
      ar: "أغلق متجر إحدى نقاط الدفع لتوفير وردية، فانتقل الطابور إلى نافذة الصيدلية التي اضطرت إلى إيقاف صرف الوصفات. كان التوفير حقيقيًا، لكن من دفع الثمن هو القسم المجاور.",
    },
  },
  owner: {
    idea: {
      en: "When it isn't clear who decides, the loudest person does. Name one person who decides and one who carries it out, in writing, before the work starts.",
      ar: "حين لا يتضح من يملك القرار، يتخذه صاحب الصوت الأعلى. سمِّ شخصًا يقرر وشخصًا ينفذ، كتابةً، قبل أن يبدأ العمل.",
    },
    example: {
      en: "Two managers each thought the other had told the caterer that the date had moved. Forty lunches arrived for an empty room. One line would have prevented it: “Sami confirms with the caterer by 3 pm.”",
      ar: "ظن كل من مديرَين أن الآخر أبلغ متعهد الطعام بتغيّر الموعد، فوصلت أربعون وجبة إلى قاعة فارغة. سطر واحد كان يكفي: «يؤكد سامي مع المتعهد قبل الثالثة عصرًا».",
    },
  },
  fallback: {
    idea: {
      en: "A plan isn't finished until it says what you will do if it fails, and the moment you will know. Set the check before you need it: a date, a number, a sign.",
      ar: "لا تكتمل الخطة حتى تقول ماذا ستفعل إن فشلت، ومتى ستعرف ذلك. حدد نقطة التحقق قبل أن تحتاج إليها: تاريخ أو رقم أو علامة.",
    },
    example: {
      en: "A team moved its website on a Saturday and agreed one line first: “If orders aren't normal by noon, we switch back.” At noon they weren't. Nobody argued; they switched back in ten minutes.",
      ar: "نقل فريق موقعه الإلكتروني يوم سبت واتفق أولًا على سطر واحد: «إن لم تعد الطلبات إلى طبيعتها عند الظهر، نرجع إلى النسخة السابقة». عند الظهر لم تعد، فلم يتجادل أحد ورجعوا خلال عشر دقائق.",
    },
  },
  voice: {
    idea: {
      en: "People accept a decision that costs them far better when they hear it early, from the person who made it, with the reason. Silence is always read as something worse.",
      ar: "يتقبل الناس قرارًا يكلّفهم شيئًا على نحو أفضل بكثير حين يسمعونه مبكرًا، ممن اتخذه، ومعه السبب. أما الصمت فيُفهم دائمًا على أنه أسوأ.",
    },
    example: {
      en: "A landlord had to move a tenant's repair by a week. He rang first and said why and when. The neighbour, who got no call about a two-day delay, was the one who complained.",
      ar: "اضطر مالك عقار إلى تأجيل إصلاح لدى أحد المستأجرين أسبوعًا، فاتصل به أولًا وشرح السبب والموعد. أما من اشتكى فهو الجار الذي تأخر إصلاحه يومين ولم يتصل به أحد.",
    },
  },
};

export const LADDER_NAME: Record<LadderKey, Text> = {
  decisions: { en: "Hard decisions", ar: "القرارات الصعبة" },
  people: { en: "Leading people", ar: "قيادة الناس" },
  partners: { en: "Working with people you don't manage", ar: "العمل مع من لا تديرهم" },
};

/** What each step adds, as the end of "It got hard when…". */
export const LEVER_NAME: Record<Lever, Text> = {
  hidden: { en: "a key fact was missing", ar: "غابت معلومة أساسية" },
  goals: { en: "two fair demands pulled in opposite directions", ar: "تعارض مطلبان كلاهما مشروع" },
  knockon: { en: "the decision also touched other people's work", ar: "امتد أثر القرار إلى عمل آخرين" },
  authority: { en: "someone senior pushed for one answer", ar: "ضغط شخص ذو منصب باتجاه إجابة بعينها" },
  change: { en: "the facts changed halfway through", ar: "تغيّرت الوقائع في منتصف الطريق" },
  stakes: { en: "the stakes were high", ar: "ارتفعت كلفة الخطأ" },
};

export const MOVE_NAME: Record<Move, Text> = {
  fact: { en: "finding the fact that changes the decision", ar: "الوصول إلى المعلومة التي تغيّر القرار" },
  course: { en: "choosing the option the facts support", ar: "اختيار البديل الذي تدعمه الوقائع" },
  knock: { en: "seeing who else is affected", ar: "رؤية من يتأثر أيضًا" },
  owner: { en: "making clear who decides", ar: "توضيح من يملك القرار" },
  fallback: { en: "planning for what happens if it fails", ar: "التخطيط لما يحدث إن فشلت الخطة" },
  voice: { en: "telling the people affected early", ar: "إبلاغ المتأثرين مبكرًا" },
};

/** One thing to try at work this week, for the move that was missing most. */
export const MOVE_TRY: Record<Move, Text> = {
  fact: {
    en: "Before one decision this week, write down the fact that would change your mind. Then go and check that one fact before anything else.",
    ar: "قبل أحد قراراتك هذا الأسبوع، اكتب المعلومة التي لو عرفتها لغيّرت رأيك، ثم تحقق منها قبل أي شيء آخر.",
  },
  course: {
    en: "Take one decision you have already leaned towards. List what must be true for it to work, and check the item you are least sure of.",
    ar: "خذ قرارًا تميل إليه بالفعل. اكتب ما يجب أن يكون صحيحًا لينجح، وتحقق من أقل بند أنت واثق به.",
  },
  knock: {
    en: "Before you announce one decision this week, name two people outside the conversation who will feel it, and ask one of them what it changes.",
    ar: "قبل أن تعلن قرارًا هذا الأسبوع، سمِّ شخصين من خارج النقاش سيشعران بأثره، واسأل أحدهما عما سيتغيّر لديه.",
  },
  owner: {
    en: "End one meeting this week with a single line in writing: who decides, who carries it out, and by when.",
    ar: "أنهِ اجتماعًا واحدًا هذا الأسبوع بسطر مكتوب: من يقرر، ومن ينفذ، ومتى.",
  },
  fallback: {
    en: "For one plan you are running now, set the date and the sign that would make you change it, and tell someone both.",
    ar: "لخطة تعمل عليها الآن، حدد التاريخ والعلامة اللذين سيجعلانك تغيّرها، وأخبر شخصًا بهما.",
  },
  voice: {
    en: "Think of one person a recent decision of yours cost something. Tell them yourself, with the reason, before they hear it elsewhere.",
    ar: "فكّر في شخص كلّفه قرار اتخذته مؤخرًا شيئًا. أخبره بنفسك مع السبب قبل أن يسمعه من غيرك.",
  },
};
