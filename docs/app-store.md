# Phone app: store listing

Everything App Store Connect and the Google Play Console ask for, in English and Arabic, matching what the app does. [The deploy guide](deploy.md#optional-publish-the-phone-app) has the build steps. Character counts are within each store's limit; recount after any edit.

## Identity

| | |
|---|---|
| Identifier | `com.aalim.app` by default (`APP_ID` when building). It can be changed until the first release, never after. |
| Name on the home screen | Aalim / عالم (from `mobile/locales/`; the phone's language picks one) |
| Category | Education; secondary category Business (App Store only) |
| Price | Free, no in-app purchases |
| Languages | English, Arabic |
| Devices | iPhone and Android phones. `supportsTablet` is on, so iPad screenshots are needed too; turn it off in `mobile/app.json` before the first release if you'd rather not support iPad. |
| Privacy policy | `https://<your domain>/privacy` (it has a section on the phone app) |
| Support URL | `https://<your domain>/privacy#contact` (it lists the contact addresses), or a support page of your own |

## Listing text

### English

**Name** (30): Aalim: Learn work skills

**Subtitle**, App Store (30): A few short lessons a day

**Short description**, Google Play (80): Learn the skills behind good work, a few short lessons a day, with practice.

**Promotional text**, App Store (170): Learn how to communicate, think, lead and work with others, in a few short lessons a day. Practise on realistic moments from work. No account, no ads.

**Keywords**, App Store (100): `soft skills,communication,leadership,management,career,habits,teamwork,negotiation,thinking,books`

**Description:**

> Aalim teaches the skills that make people good at their work: how they communicate, think, judge, lead, manage, collaborate, build products and adapt. A few short lessons at a time.
>
> LEARN
> • 42 skills in eight areas, each a path you climb level by level.
> • Every lesson is a handful of cards you can read in a minute or two: the idea, what it looks like done well, the mistake to avoid, and something to try at work today.
> • Practise on short, realistic moments from work and see straight away what a stronger answer looks like. Questions come back just before you'd forget them.
> • Choose your role and up to three areas to focus on, and each day's set is built around them.
>
> LIBRARY
> • Big ideas from 12 well-known books on habits, focus, negotiation, influence, money and decisions, as 60 short lessons.
>
> A KIND HABIT
> • Each day's set ends: when it's done, you're done.
> • A streak that forgives one rest day a week. No notifications, no leaderboards, no follower counts.
>
> PRIVATE BY DESIGN
> • What you learn stays on your phone. No account, no ads, no tracking.
>
> ASSESSMENTS
> • If an organisation invites you to an Aalim assessment, open the link in the app to take it on your phone. Your answers are saved as you write, and wait if you lose signal.
>
> In English and Arabic, light and dark.

### Arabic

**الاسم** (30): عالِم: تعلّم مهارات العمل

**العنوان الفرعي**، App Store (30): دروس قصيرة كل يوم

**الوصف المختصر**، Google Play (80): تعلّم المهارات التي يقوم عليها العمل الجيد، في دروس قصيرة كل يوم، مع تمارين.

**النص الترويجي**، App Store (170): تعلّم كيف تتواصل وتفكّر وتقود وتعمل مع الآخرين، في دروس قصيرة كل يوم، وتمرّن على مواقف واقعية من العمل. بلا حساب وبلا إعلانات.

**الكلمات المفتاحية**، App Store (100): `مهارات,تواصل,قيادة,إدارة,عمل,وظيفة,مسار مهني,عادات,تفاوض,تفكير,كتب,تطوير الذات`

**الوصف:**

> يعلّمك عالِم المهارات التي تصنع التميّز في العمل: كيف تتواصل، وتفكّر، وتحكم على الأمور، وتقود، وتدير، وتتعاون، وتبني المنتجات، وتتكيّف مع التغيير. بضعة دروس قصيرة في كل مرة.
>
> التعلّم
> • 42 مهارة في ثمانية مجالات، لكل منها مسار تتقدّم فيه مستوى بعد مستوى.
> • كل درس بضع بطاقات تقرؤها في دقيقة أو دقيقتين: الفكرة، وكيف تبدو حين تُتقن، والخطأ الذي تتجنّبه، وأمر تجرّبه في عملك اليوم.
> • تمرّن على مواقف قصيرة وواقعية من العمل، واعرف فورًا كيف تبدو الإجابة الأقوى. وتعود إليك الأسئلة قبيل أن تنساها.
> • اختر دورك وما يصل إلى ثلاثة مجالات تركّز عليها، فتُبنى مجموعة كل يوم حولها.
>
> المكتبة
> • أفكار كبيرة من 12 كتابًا معروفًا في العادات، والتركيز، والتفاوض، والتأثير، والمال، واتخاذ القرار، في 60 درسًا قصيرًا.
>
> عادة لطيفة
> • لمجموعة كل يوم نهاية: متى أنهيتها انتهى يومك.
> • سلسلة أيام تتسامح مع يوم راحة واحد كل أسبوع. لا إشعارات، ولا لوحات صدارة، ولا أعداد متابعين.
>
> الخصوصية أولًا
> • ما تتعلّمه يبقى على هاتفك. بلا حساب، وبلا إعلانات، وبلا تتبّع.
>
> التقييمات
> • إذا دعتك مؤسسة إلى تقييم من عالِم، فافتح الرابط في التطبيق لتؤديه على هاتفك. تُحفظ إجاباتك أثناء الكتابة، وتنتظر إذا انقطع الاتصال.
>
> بالعربية والإنجليزية، في الوضعين الفاتح والداكن.

## App Privacy (App Store)

The answers below match the privacy manifest in `mobile/app.json` (`ios.privacyManifests`) and the privacy policy. Learn and the Library send nothing; everything here comes from assessments only, and goes to the inviting organisation's Aalim server.

- **Tracking:** No. The app doesn't track people across apps or websites, and has no advertising identifier.
- **Data collected**, all *linked to the person* and *not used for tracking*:

| Apple's data type | What it is in Aalim | Purpose |
|---|---|---|
| Other User Content | Assessment answers | App Functionality |
| Product Interaction | How long each answer took; paste sizes and leaving the app during a question (context for reviewers, never a verdict) | App Functionality |
| User ID | The invitation link's token | App Functionality |
| Sensitive Info | Disability, only if the candidate chooses to answer the equal-opportunity questions | Analytics (aggregate fairness reports) |
| Other Data Types | Gender, age band and first language, from the same optional questions | Analytics (aggregate fairness reports) |

Name and email aren't collected by the app: the organisation entered them when it sent the invitation.

## Data safety (Google Play)

- **Does the app collect or share user data?** Collects; doesn't share. (Sending assessment answers to the organisation's own Aalim server, which processes them for that organisation, is collection, not sharing.)
- **Encrypted in transit:** Yes (HTTPS).
- **Can people ask for deletion?** Yes: candidates ask the organisation, or write to the privacy address in the policy; Learn's progress is deleted with You → Reset progress or by removing the app.
- **Data types**, collected, *required* unless noted, purpose *App functionality* unless noted:
  - App activity → Other user-generated content: assessment answers.
  - App activity → App interactions: time per answer, paste sizes, leaving the app during a question.
  - Personal info → User IDs: the invitation token.
  - Personal info → Other info: gender, age band and first language; *optional*; purpose *Analytics*.
  - Health and fitness → Health info: disability; *optional*; purpose *Analytics*.

  Processed ephemerally: no. Collected from all users: no (only from candidates who take an assessment).

## Age rating

- **App Store:** answer the content questions honestly. The app has no violence, mature themes, gambling, web browsing, user-to-user contact or user-generated content visible to others, so the questionnaire gives the lowest rating. The privacy policy sets 16 as the minimum age for the service; set a higher rating to match if App Store Connect offers it.
- **Google Play:** content rating questionnaire as above (category: Reference, News or Educational). Under Target audience, choose 16 and over, so the app isn't treated as aimed at children.

## Screenshots

Phones first; each set in English and Arabic, from the store builds on real devices or simulators:

| Store | Size | Required |
|---|---|---|
| App Store | iPhone 6.9" (1320 × 2868 or 1290 × 2796) | Yes; smaller iPhones are scaled from it |
| App Store | iPad 13" (2064 × 2752) | Only while `supportsTablet` is on |
| Google Play | Phone, 9:16, at least 1080 px on the short side | 2 to 8 |
| Google Play | Feature graphic 1024 × 500 | Yes |

Suggested order, each with a short caption:

1. Home: today's set. "A few short lessons a day."
2. A lesson card. "One idea at a time, in a minute or two."
3. Practice with feedback. "Practise on real moments from work."
4. Skills: the eight areas and paths. "42 skills, level by level."
5. Library. "Big ideas from well-known books."
6. Dark mode, or the Arabic version of 1.

## App Review notes

App Review can't open an assessment without an invitation. Write in the review notes:

> Learn and the Library (the four tabs) need no account and work offline. The app can also open assessment invitations that organisations send by email. To try one, open this link on the device: `<an invitation link from a test organisation on your production server, valid for at least two weeks>`. Nothing is purchased in the app.

Create the test invitation from a test organisation on your production site, and send a fresh one if the review takes longer than it lasts.
