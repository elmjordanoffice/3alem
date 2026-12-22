import type { BalancePair } from "@/lib/engine/balance";

/**
 * Fixed wording for "a strength that may be used more than the situation
 * needs" (D-089). Written without a subject, so the same line works for the
 * hiring team and for the person. Never "under stress", never a trait.
 */
type Text = { en: string; ar: string };

interface Side {
  /** The strength, as a heading. */
  name: Text;
  /** Where it fitted, and where it went too far. */
  body: Text;
  /** For the hiring team: a question for the interview. */
  ask: Text;
  /** For the person: one thing to try. */
  attempt: Text;
}

export const BALANCE_TEXT: Record<BalancePair, { a: Side; b: Side; adjusts: Text; name: Text }> = {
  decide: {
    name: { en: "Deciding alone or asking first", ar: "الحسم منفردًا أو الاستشارة أولًا" },
    adjusts: { en: "Decides alone or asks first, depending on what is at stake.", ar: "حسم منفرد أو استشارة مسبقة، بحسب ما يترتب على القرار." },
    a: {
      name: { en: "Deciding quickly", ar: "سرعة الحسم" },
      body: {
        en: "Fitted when the choice was small and time was short. Went just as far when the people affected had not been asked yet.",
        ar: "كانت مناسبة حين كان القرار صغيرًا والوقت ضيقًا، وتكررت بالقدر نفسه حين لم يُستشر المتأثرون بالقرار بعد.",
      },
      ask: { en: "Tell us about a decision you made quickly and later wished you had asked someone about first. Who was it?", ar: "حدّثنا عن قرار اتخذته بسرعة ثم تمنيت لو استشرت أحدًا قبله. من كان ذلك الشخص؟" },
      attempt: { en: "Before your next quick decision, name one person it lands on and ask them one question.", ar: "قبل قرارك السريع القادم، حدد شخصًا واحدًا سيتأثر به واطرح عليه سؤالًا واحدًا." },
    },
    b: {
      name: { en: "Bringing people in", ar: "إشراك الآخرين" },
      body: {
        en: "Fitted when the decision changed other people's work. Went just as far when the choice was small and waiting had a cost.",
        ar: "كان مناسبًا حين مسّ القرار عمل الآخرين، وتكرر بالقدر نفسه حين كان القرار صغيرًا وللانتظار ثمن.",
      },
      ask: { en: "Tell us about a decision you made on your own because there was no time to ask. What did you tell people afterwards?", ar: "حدّثنا عن قرار اتخذته بمفردك لأن الوقت لم يسمح بالاستشارة. ماذا قلت للآخرين بعدها؟" },
      attempt: { en: "Pick one small decision this week, make it alone, and tell the others afterwards.", ar: "اختر قرارًا صغيرًا هذا الأسبوع، واتخذه بمفردك، ثم أخبر الآخرين." },
    },
  },
  detail: {
    name: { en: "Checking or moving on", ar: "التدقيق أو المضي قدمًا" },
    adjusts: { en: "Checks closely or moves on, depending on what a mistake would cost.", ar: "تدقيق أو مضيّ قدمًا، بحسب كلفة الخطأ." },
    a: {
      name: { en: "Thoroughness", ar: "الدقة" },
      body: {
        en: "Fitted when a mistake would have been costly. Went just as far when a rough answer was all that was needed.",
        ar: "كانت مناسبة حين كان الخطأ مكلفًا، وتكررت بالقدر نفسه حين كانت إجابة تقريبية تكفي.",
      },
      ask: { en: "Tell us about something you handed over before it was perfect. How did you decide it was good enough?", ar: "حدّثنا عن عمل سلّمته قبل أن يكتمل تمامًا. كيف قررت أنه جيد بما يكفي؟" },
      attempt: { en: "Ask “how exact does this need to be?” before you start your next request.", ar: "اسأل «ما درجة الدقة المطلوبة؟» قبل أن تبدأ طلبك القادم." },
    },
    b: {
      name: { en: "Keeping things moving", ar: "الحفاظ على سير العمل" },
      body: {
        en: "Fitted when speed was worth more than polish. Went just as far when a mistake would have been costly.",
        ar: "كان مناسبًا حين كانت السرعة أهم من الإتقان، وتكرر بالقدر نفسه حين كان الخطأ مكلفًا.",
      },
      ask: { en: "Tell us about a time you stopped something from going out until it was checked. What made you stop?", ar: "حدّثنا عن مرة أوقفت فيها عملًا إلى أن تتم مراجعته. ما الذي دفعك إلى إيقافه؟" },
      attempt: { en: "For your next task, name the one part where a mistake would hurt and check only that part twice.", ar: "في مهمتك القادمة، حدد الجزء الوحيد الذي يؤذي فيه الخطأ وراجعه وحده مرتين." },
    },
  },
  candour: {
    name: { en: "Saying it plainly or gently", ar: "المصارحة أو التلطف" },
    adjusts: { en: "Speaks plainly or gently, depending on what the other person needs.", ar: "مصارحة أو تلطف، بحسب ما يحتاج إليه الطرف الآخر." },
    a: {
      name: { en: "Saying it plainly", ar: "المصارحة" },
      body: {
        en: "Fitted when someone needed the fact right away. Went just as far when the moment called for care first.",
        ar: "كانت مناسبة حين احتاج الشخص إلى المعلومة فورًا، وتكررت بالقدر نفسه حين كان الموقف يتطلب مراعاة أولًا.",
      },
      ask: { en: "Tell us about feedback you decided to give later, or in private. What made you wait?", ar: "حدّثنا عن ملاحظات قررت تأجيلها أو قولها على انفراد. ما الذي جعلك تنتظر؟" },
      attempt: { en: "Before your next piece of criticism, ask whether it has to be now and whether others need to hear it.", ar: "قبل نقدك القادم، اسأل نفسك: هل يجب أن يقال الآن؟ وهل يحتاج الآخرون إلى سماعه؟" },
    },
    b: {
      name: { en: "Tact", ar: "اللباقة" },
      body: {
        en: "Fitted when someone was new or having a hard time. Went just as far when they needed to hear the fact clearly.",
        ar: "كانت مناسبة حين كان الشخص جديدًا أو يمر بوقت صعب، وتكررت بالقدر نفسه حين كان يحتاج إلى سماع الأمر بوضوح.",
      },
      ask: { en: "Tell us about a time you had to say something unwelcome in one clear sentence. What was the sentence?", ar: "حدّثنا عن مرة اضطررت فيها إلى قول أمر غير مرحّب به في جملة واضحة. ما تلك الجملة؟" },
      attempt: { en: "Write the one sentence the other person must not miss, and say it first.", ar: "اكتب الجملة التي يجب ألا تفوت الطرف الآخر، وابدأ بها." },
    },
  },
  control: {
    name: { en: "Staying close or handing over", ar: "المتابعة عن قرب أو التفويض" },
    adjusts: { en: "Stays close or hands over, depending on how ready the other person is.", ar: "متابعة عن قرب أو تفويض، بحسب جاهزية الشخص." },
    a: {
      name: { en: "Staying close to the work", ar: "المتابعة عن قرب" },
      body: {
        en: "Fitted when someone was new and the risk was high. Went just as far with people who had already shown they could do it.",
        ar: "كانت مناسبة حين كان الشخص جديدًا والخطر مرتفعًا، وتكررت بالقدر نفسه مع من أثبتوا قدرتهم.",
      },
      ask: { en: "Tell us about work you handed over and left alone, even though you would have done it differently.", ar: "حدّثنا عن عمل فوّضته ولم تتدخل فيه، مع أنك كنت ستنجزه بطريقة مختلفة." },
      attempt: { en: "Hand over one task this week and agree on a single check-in, on a date you both choose.", ar: "فوّض مهمة واحدة هذا الأسبوع واتفقا على متابعة واحدة في موعد تختارانه معًا." },
    },
    b: {
      name: { en: "Trusting people with the work", ar: "الثقة بالآخرين" },
      body: {
        en: "Fitted with people who had shown they could do it. Went just as far when someone was new and the risk was high.",
        ar: "كانت مناسبة مع من أثبتوا قدرتهم، وتكررت بالقدر نفسه حين كان الشخص جديدًا والخطر مرتفعًا.",
      },
      ask: { en: "Tell us about a time you stepped in on someone else's task. What told you to step in?", ar: "حدّثنا عن مرة تدخلت فيها في مهمة أوكلتها إلى غيرك. ما الذي نبّهك إلى التدخل؟" },
      attempt: { en: "Next time you hand something over, ask “have you done this before?” and agree the first check before they start.", ar: "حين تفوّض مهمة في المرة القادمة، اسأل «هل أنجزت مثل هذا من قبل؟» واتفقا على أول متابعة قبل البدء." },
    },
  },
};
