# Aalim mobile (عالم)

Two things in one app. Expo SDK 58, React Native 0.88 (New Architecture),
expo-router, Reanimated 4 and Gesture Handler 3. English and Arabic (full RTL).
The look is **Paper** (D-073): a calm daily coach. Warm paper and ink in the
light theme, a warm near-black in the dark one (designed, not inverted: four
surface levels, hairlines instead of shadows); flat colour, no glow, over soft
washes of warm colour behind the Learn screens (`ui/ambient`, D-082); a serif
for headlines (Fraunces, and Noto Naskh Arabic in Arabic) over Plus Jakarta Sans
and Readex Pro; ink buttons (paper in dark). Colour is content: each skill area
and book has one muted hue with its own geometric motif, which replaces artwork
on covers. By default the app follows the phone's light or dark setting (light
when it says nothing); a sun/moon switch on Home flips it in one tap, and You →
Theme offers Auto, Light or Dark (the choice is kept on the device).

It is drawn with the web's "Paper, refined" rules (D-087), colours unchanged:

- Three corner sizes in `theme/tokens.ts` (`radius`): controls 10, tiles 12,
  cards 16; a sheet's top corners are 24. Only avatars, dots and small labels
  are fully round; a button never is.
- One headline weight and tracking per language (`headType` in `ui/text`;
  Arabic is never tracked), and one style for big numbers (the `stat` variant,
  tabular figures; `StatRow` lays them out).
- One left edge per screen (`GUTTER`, 20). Hairlines separate things inside a
  card; there are no boxes inside boxes. Bars are thin and charts are plain.

The navigation layer is **Liquid Glass** (D-074): the tab bar is a sheet of glass
floating over the content, with a lens that slides to the current tab; pushed
screens float a glass back button over a soft scroll edge; the slide counter on
lesson cards and the story's buttons are glass too. Content itself stays on
paper, and so do the bars pinned to an edge (`EdgeBar`), which are solid with
one hairline. One component,
`ui/glass`, draws it per platform: Apple's own material on iOS 26 and later
(`GlassView` from expo-glass-effect, following the app's theme), the frosted
system material on earlier iOS (expo-blur), a translucent surface on Android
(which has no system glass), and in browsers a CSS liquid glass (backdrop blur,
highlights and a light rim, plus edge refraction and colour fringing from an SVG
displacement filter in Chromium; Safari and Firefox show the frosted blur
without the bending). With "Reduce transparency" on (iOS, or the browser's
`prefers-reduced-transparency`), every glass surface is solid.

- **Aalim Learn**, what the app opens on: it teaches **Aalim's skills**, the
  same competency framework the desktop assessment measures, as paths with
  levels, in an Instagram-style feed of short, swipeable slide lessons with
  practice at three levels. The twelve books are one part of it, the Library.
  Everything stays on the device and it needs no server. See [Learn](#learn)
  below.
- **The candidate journey**: a week at a fictional company, one scene at a
  time, as a vertical stack of cards you swipe up through. Reached from an
  invitation link (`/a/<token>`) or by pasting one on `/invite`.

The candidate journey talks only to the candidate API in the web app
(`/api/m/:token`, see `src/app/api/m/[token]/route.ts` and
`src/lib/hire/candidate-actions.ts`), and to `/api/a/:token/cv` to turn a CV
file into text (D-093). The invitation token is the only credential.

The CV step (`screens/cv-card.tsx`) picks files with expo-document-picker and
sends them with expo-file-system (`lib/cv-file.ts`; `lib/cv-file.web.ts` in a
browser). Both are native modules: an app built before D-093 needs a new build.
It also takes a photo or a scanned PDF (D-094). The server reads the picture, and
the text opens in an editable box so the candidate can correct it.

## Run it

```bash
cd mobile
npm install
npx expo start            # then scan the QR code with Expo Go (iOS / Android)
npx expo start --web      # or in a browser
```

Start the backend first, from the repo root: `npm run build && AUTH_RATE_LIMIT=off npm run start -- -p 3400`.

On a phone, `localhost` is the phone itself: point the app at your computer's
LAN address, either with the env var below or from the server link at the
bottom of the invitation screen (`/invite`; it is remembered on the device).
Learn works without the backend.

Everything the app uses ships in Expo Go, so no custom native code is needed.
For a development build (needed for universal links and the app's own icon and
splash): `npx expo run:ios` or `npx expo run:android`, locally.

| Env var | Default | What it does |
| --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | `http://localhost:3400` | API base URL, baked in at build time |
| `APP_LINK_HOST` | (unset) | Host for universal links, e.g. `aalim.example.com` (read by `app.config.ts`) |

Checks: `npx tsc --noEmit`, `npx expo-doctor`, `npx expo export --platform web`.

## Links

- `aalim://a/<token>` opens the invitation (custom scheme, works in dev builds).
- `https://<APP_LINK_HOST>/a/<token>`, the same path as the web invitation
  email, opens the app once the host serves the usual
  `apple-app-site-association` / `assetlinks.json` files.
- Or paste the link or bare code on `/invite` ("I have an invitation" in the
  You tab, or the small link on onboarding's first step). The token is kept in
  the Keychain / Keystore (expo-secure-store; AsyncStorage on web). While one is
  saved, Home shows a slim "Your assessment is waiting" banner.
- `aalim://plan?s=<skill>,<skill>,<skill>` (or `https://<APP_LINK_HOST>/plan?s=…`)
  opens a learning plan from someone's desktop results (D-076): the QR code and
  link under Grow results and a Team member's own report. It carries skill keys
  only. Without the app, the same address is a web page with the lessons.

## Architecture

```
src/
  app/                 expo-router routes
    _layout.tsx        fonts, splash, providers (theme, locale, session, Learn, gestures), the root stack
    (tabs)/            Learn's tabs, scrolling under the floating glass tab bar (the first run goes to /onboarding)
      index.tsx        Home: today's case first, then today's lessons and the path
      skills.tsx       the eight skill areas, in your path's order
      library.tsx      the books: search, topics, book covers
      you.tsx          profile, stats, your areas, saved and liked, settings
    onboarding.tsx     three skippable steps (?edit=1 from You; &step=2 opens on the skill areas)
    area/[areaKey].tsx an area of the framework, like a profile, with its sub-skills
    skill/[skillKey].tsx  a sub-skill: your level, the five levels, the lesson, three practice levels, books
    story/[bookId].tsx a book's story, full screen (a transparent modal over the feed)
    book/[bookId].tsx  a book, like a profile
    case/[caseId].tsx  a case: read, rate, compare, the idea, try it (?review=1 reopens a finished one)
    lesson/[lessonId].tsx  one lesson (a skill's, by its sub-skill key, or a book's): the post and its practice
    invite.tsx         paste an invitation link, or continue the saved one
    a/[token].tsx      deep / universal link → save token → /assessment
    assessment.tsx     the journey: one screen per server view, inside <Flow>
  learn/               Aalim Learn (skills, lessons and logic shared from ../src/lib/learn and ../src/lib/framework)
    state.tsx          LearnProvider: profile (role, focus, goals, lessons a day) and progress on the device
    cases.tsx          CasesProvider: ratings, scores, today's case and the experiment, on the device
    case-parts.tsx     the rating control, "you and us" on one line, Home's cards, the pattern, your cases
    tones.ts           the eight hues (fill, motif tints, ink and wash per theme), the books' icons
    motif.tsx          each hue's geometric motif for covers (mirrored in Arabic)
    areas.ts           each skill area's tone and icon; where a lesson comes from (originOf)
    slides.tsx, fit.tsx  one design per slide kind; text kept inside its card
    carousel.tsx(.web) a post's horizontal slides (direction-aware), double tap to like
    post.tsx           a lesson as a post: its skill area or book, carousel, actions, caption
    practice.tsx       a practice question (a book's, or a skill's practice level) and the level-up moment
    skill-parts.tsx    level chip, area cards, sub-skill rows, the level ladder, practice levels
    caught-up.tsx      the end of a set; stories.tsx: which book's story plays next
    parts.tsx          avatars (tone, book, area), progress bar and ring, covers, thumbnails, screen bar
    tab-bar.tsx        the floating Liquid Glass tab bar; share.ts: the share sheet, or the clipboard
    screens/           home, case, skills, area, skill, library, you, onboarding, story, book, lesson
  api/                 client.ts (fetch, timeouts, errors, link parsing), types.ts
  state/
    session.tsx        token + API base URL
    assessment.ts      view state machine, the offline outbox and its retries
    drafts.ts          per-stage drafts on the device (same keys as the web)
    integrity.ts       context events for reviewers (paste-sized inserts, app backgrounded)
  deck/                the scene deck
    pager.tsx          native vertical pager, full-bleed or a card stack (Reanimated + Gesture Handler)
    pager.web.tsx      web pager (CSS scroll snapping; depth from scroll-driven animations)
    pager-context.ts   the pager's contract and the card geometry (radius, inset, peek)
    slide.tsx(.web)    one page; its own scroller, edge hand-off to the pager; card surface
    flow.tsx           screen-to-screen motion: the old one slides up, the next rises
    scene.tsx          builds a scene's cards, follow-ups, sealed answers, submit bar
    cover.tsx, art.tsx the situation card and its scene art (../src/lib/brand/scene-art.ts)
    story.tsx          the week, alive: the in-story clock in the bar, a colleague's note on the cover
    chrome.tsx         floating top bar, chapter rail, page rail, quiet timer, next hint
    materials.tsx      email, memo (letterhead), table (sticky column), chart (react-native-svg)
    index-store.ts     the current page outside React state
  tasks/               one hook per task kind, returning its pages and its answer
    choice, ranking (+ allocation), written (+ design, follow-ups), inbox,
    sequence (chain, forced choice, how much), roleplay, rank-list (drag to reorder)
  screens/             invitation (welcome), landing, briefing + world intro, chapter break,
                       paused, complete (+ recap, feedback, fairness), state screens, AI sheet;
                       an unknown view or question kind shows "This step needs a newer app" with the web link
  ui/                  type scale, buttons, press feedback, sheet, brand mark, primitives,
                       glass (Liquid Glass surface; glass.web.tsx for browsers), scroll-edge,
                       motion (drawn check, entrances, burst, count-up)
  theme/               Paper tokens (light default, warm dark), shadows (lift), fonts
                       (Fraunces, Noto Naskh Arabic, Plus Jakarta Sans, Readex Pro), reduced motion, larger text
  i18n/                translator over ../messages/*.json + mobile-only copy (all of Learn's under `learn`)
```

## Learn

The desktop app is Aalim's skills assessment; the phone app is for learning,
and it teaches the skills of the same competency framework the desktop
measures. Each of the eight non-technical areas (communication, critical
thinking, judgment, leadership, management, collaboration, product thinking,
adaptability) is a path of sub-skills, and each sub-skill is a **skill
track**: a lesson (Aalim's own teaching, built on the framework's behavioural
anchors) and practice at three levels named after the framework's own:
Developing, Proficient and Advanced. Expert, the fifth, is never claimed from
practice; the app says so and points to a real assessment on the desktop app.
The twelve books are one part of the app, the **Library**, and a book lesson
that builds a skill you're learning shows up beside it ("From the library ·
builds Listening").

All the logic is shared with the web app and imported directly (pure
TypeScript; Metro watches `src/lib/learn` and `src/lib/framework`):

- `src/lib/learn/skills`: `SKILL_AREAS` (from the framework), `ALL_TRACKS`,
  `trackOf`, `tracksIn`, `subSkillOf`, `areaOf`, `levelName`, `practiceId`,
  `ROLE_FOCUS`, `suggestedFocus`, `text`.
- `src/lib/learn/path.ts`: `buildPath` (the day's path), `skillStatus`,
  `areaProgress`, `pathAreas`, `goalsForFocus`, `practiceFor`.
- `src/lib/learn/book-skills.ts`: `bookLessonsFor` (books that go deeper).
- `src/lib/learn/feed.ts`: `markSeen`, `recordAnswer`, `markStory`, `toggle`,
  `streak`, `stats`, `dayKey`, `DAILY_OPTIONS`; `src/lib/learn`: `BOOKS`,
  `LESSONS`, `bookOf`, `searchLessons`, `publishedLabel`.
- `src/lib/framework/data.ts`: area and sub-skill names, descriptions, "what
  great looks like", the five level anchors and `LEVEL_NAMES` (bilingual).

Skill tracks are being written; a sub-skill without one is still shown (its
name, description and levels, "Coming soon"), and every screen works with one
track or all 42. A book without lessons stays hidden.

### Cases

The first thing on Home is **Today's case** (D-083, D-085): a real work scene
with five believable responses. The 24 cases (`src/lib/learn/cases`) and every
rule (`src/lib/grow/cases.ts`, `closeness.ts`) are the web app's own, imported
directly; Metro resolves the `@/lib/learn/*` imports inside them from
`tsconfig.json`. Only the storage is local.

1. **The scene**, with its facts as a small table when it has them.
2. **Rate each response**, one at a time: Makes it worse, Weak, Helps, Strong,
   in the thumb's reach. Picking one moves on; the scene is a tap away. With a
   screen reader on, nothing moves by itself. Then all five on one page, where
   any rating can be changed.
3. **Compare**: your mark and ours on one line per response, biggest
   differences first, each with its reason.
4. **The idea**: what most people think, what holds up better, and the named
   source, with a note that our ratings are a judgement.
5. **How to do it**, in steps, and one thing to try at work. "I'll try this"
   puts it on Home until you say what happened or let it go.

A half-rated case waits on Home ("Carry on", "2 of 5 rated"). From the fourth
case, Home shows the pattern the rules find (`patternIn`: the kinds of response
you keep rating higher than we do), or says there isn't one. Finished cases are
listed in You and can be reopened. There are no points, and practice levels
don't move with cases.

### Lessons and practice

- **Onboarding** (first run, skippable): what you do (one role); what you want
  to get better at: the eight skill areas with the framework's names and
  one-line descriptions, the role's three (`suggestedFocus`) picked to start
  with, one to three allowed; how many lessons a day (3, 5 or 8; five by
  default). Saves `focus`, and `goals = goalsForFocus(focus)` for the Library.
  Editable from You. A profile saved before skills existed has no focus: the
  path follows the role, and You offers to choose one.
- **Home, your path** (under today's case): the logo, the sun/moon switch and a kind streak chip
  (one rest day a week is forgiven; the copy never talks of loss);
  "x of N lessons" today; then the path from `buildPath`: skill lesson posts
  (the area's avatar and name, the sub-skill, a level chip from
  `skillStatus`), a practice card after every second lesson labelled with its
  level ("Developing practice", "Proficient practice", "Advanced practice", or
  "Review · …"), one library post a day, and "You're all caught up" (keep
  going, explore skills, open the library). Answers are recorded with
  `recordAnswer(progress, practiceId(skill, level), …)`; reaching a new level
  gets a short celebration (a badge on the area's tone pops and bursts, the
  practice steps fill; a fade under reduced motion). Pull to refresh re-reads
  the day. Practice comes from a snapshot of the review log taken when the
  path is built, so answering never swaps out the card you just answered.
- **A post**: where it comes from (a skill's area, or a book), the slides as a
  carousel of 4:5 cards with a "2/6" pill and dots, double tap to like (a
  heart blooms where you tapped, with a light haptic), like, practise (a
  sheet: a skill's Developing level, or the book lesson's question), share
  (the system share sheet with the title, the takeaway and "via Aalim"; the
  clipboard on a browser without one) and save, the takeaway as the caption,
  and "Use it well" when the lesson has a caution. A lesson is learned once
  its last slide is reached (`markSeen` with the lesson id; a skill lesson's id
  is its sub-skill key). Nothing is ever counted.
- **Slides**, one design per kind: cover (the flat hue and its motif, a
  kicker, a large serif title, the area or book at the foot), idea (on paper: a
  kicker, a serif title and the body), steps (serif numerals), contrast
  ("Instead of" with ✕ and a quiet edge, above "Try" with ✓ and an ink edge),
  script (a chat: them on the reading start, you on the end), rule (one serif
  statement on the hue) and apply ("Try it today", "I'll try it", which answers
  back with a drawn check). Sizes start from the text's
  length and a `FitBox` steps the type down if it would still overflow, so no
  slide scrolls or clips at any phone size, in either language or with larger
  text (checked at 320, 360 and 390pt wide in both languages with the longest
  lessons).
- **The carousel and RTL.** Native: the position is kept in slides, not points,
  and each card is placed with the reading direction's sign, so in Arabic the
  next slide waits on the left and a swipe to the right brings it in. The
  direction is applied here rather than left to the platform's horizontal
  scroll view, whose RTL handling follows the app-wide setting (and that only
  changes on the next launch). The pan claims horizontal drags only, so the
  feed still scrolls. Web: the browser's own horizontal scroll with snapping,
  in the document's direction (`dir="rtl"`), so touch, trackpads and the arrow
  keys (mirrored) all go the right way; chevrons appear on hover.
- **Stories** (`/story/[bookId]`): the book in a minute, full screen and always
  dark. Progress bars; each page stays long enough to read (5–15 s by its
  length); tap the far side for next and the near side for previous (mirrored
  in Arabic); hold to pause; swipe down to close; after the last page the next
  unwatched book's story follows. With a screen reader on, pages never advance
  by themselves and there are Previous and Next buttons; on the web, arrows,
  space and Escape.
- **Skills**: the eight areas in your path's order (your focus first, marked
  "Your focus"), rows of one list, each with its avatar on its hue, the
  framework's name and description, a thin progress bar and "x of y learned"
  (and "· z at Proficient+" once there are any). **Area** (`/area/[areaKey]`): a header on the area's hue
  with its motif, name and description; skills, learned and Proficient+ with a
  progress bar; "Next lesson"; "What great looks like" (the framework's high
  level) as a quote; and the sub-skills, each with its level chip and next step (learn, practise
  at a level, done, or coming soon). **Sub-skill** (`/skill/[skillKey]`): the
  name and description; "Your level" (the practice level from `skillStatus`,
  named with `levelName`, with five steps whose fifth is only an outline); the
  five framework levels as a path, reached ones filled, "You're here", each
  anchor two lines and opening on a tap, and on Expert the honest note that
  practice can't show it and a real assessment can, on Aalim's desktop app;
  "Learn" (the lesson); three practice level cards, each locked until the one
  before is passed (a question opens in place; a passed level shows a check
  and comes back only when its review is due); "Go deeper" with the book
  lessons from `bookLessonsFor`.
- **Library**: search in either language, topic chips
  (the ones that go with your focus first), the books as covers (the hue and
  its motif, the title in the serif) with a small ring of lessons read.
  **Book**: a cover-style header (tap it for the story); lessons, read and
  minutes; "Watch story"; the big idea as a quote; "How we read this book" when
  the book has a note; the lessons as a grid of covers.
- **You**: an initials avatar with an optional name; skills learned,
  sub-skills at Proficient or above, day streak and practice accuracy; "Choose
  what to focus on" when the profile has no focus; your areas with their
  progress; saved and liked (skill and book lessons); and the settings (role
  and focus, lessons a day, language, theme (Auto, Light or Dark), "I have an
  invitation", "About these lessons", reset progress). "About these lessons":
  skill lessons are Aalim's own teaching on its framework; book lessons are our
  summaries of the books' ideas; practice levels are practice, not measured
  levels.
- **Your plan** (D-076, `/plan`): the skills an assessment on the desktop
  points to (up to three, `cleanPlan`), each with its area, the lesson's
  takeaway and where you are with it. "Start with these" saves `plan` on the
  profile and puts the plan's areas first in the focus; `nextTracks` then opens
  plan skills first and `practiceQueue` ranks their level-ups first. On a new
  phone it stands in for onboarding. Home shows a plan card until every skill
  reaches Proficient practice, then suggests a new assessment and offers to
  clear it; You has a "Your plan" row.
- **Did you try it?** (D-079): "I'll try it" records the day (`markTried`). On
  a later day within a week (`pendingCheckIn`, `CHECK_IN_DAYS`), Home asks once
  how it went: It helped, Partly or Not yet (`reflect`), and answers in a
  sentence. One at a time, never the same day, never a notification.
- **Area looks** (`learn/areas.ts`): each area has its own hue (white text on
  every fill and each hue's ink on the theme's surfaces pass AA in light and
  dark), a motif and a lucide icon: communication terracotta / message-circle,
  critical thinking blue / brain, judgment plum / scale, leadership green /
  compass, management slate / list-checks, collaboration teal / users, product
  thinking violet / lightbulb, adaptability ochre / shuffle. Books use the first
  six hues (their `tone`).
- **Healthy by design** (D-059): nothing social is counted, the path ends and
  going further is a choice, the streak is kind, and there are no
  notifications.

| Key | What |
| --- | --- |
| `aalim:learn:profile` | role, focus (one to three skill areas; empty on profiles saved before skills), goals (from the focus, for the Library), lessons a day, name, onboarded, plan (up to three skill keys from a desktop result, D-076) |
| `aalim:learn:cases` | cases: the log (case, time, your five ratings, score), a half-rated case, today's case, the experiment you took on and what happened |
| `aalim:learn:progress` | `LearnProgress` from `src/lib/learn/feed.ts`: lessons learned (by day; skill lessons by sub-skill key), liked, saved, the review log (book lessons by id, skill practice by `practiceId(skill, level)`: the lesson id for Developing, `skill@3` and `skill@4`), stories watched, days learned, ideas tried (by day) and how they went (D-079) |

Days are local calendar days (`dayKey`). A practice level is reached by
answering its question right, in order (`skillStatus`). Today's answers, "I'll
try it" and extra pages of the path last for the session only.

### The deck

A scene is a list of pages: the situation, one page per material, then the
task's own pages (a choice and its "why", one page per forced-choice pair,
chain round, design section or inbox message, then the inbox's priority order
and replies). Each task is a hook (`src/tasks/*`) that returns its pages, its
answer (or `null` until complete) and a digest for later.

- **Cards.** Each page is a rounded card (radius 16) inset 12pt from the sides,
  under the floating bar, lifted by a soft shadow rather than a hairline; the
  next card peeks 20pt at the bottom. The situation is the dark highlight
  card: the scene's art (`sceneArt(title)` from the web app's
  `src/lib/brand/scene-art.ts`, imported directly so both draw the same picture;
  Metro watches that folder), then the chapter, the title, the situation, the
  materials and the people it names. "About you" questions sit outside the
  story: the cover says so, with no clock, note or cast; a guest case says which
  company it is set in and uses that company's people (`aboutYou`, `guest`).
  Materials are paper cards: an email, a memo, a table whose first column stays
  put (it reads from the right in Arabic), and a plain chart (upright bars or
  lines; sideways bars when the names are long). Task cards open with a header
  line and a small label saying how to answer.
- **Depth.** Every card is placed from the pager's one shared position on the
  UI thread: the card leaving upward sinks to 0.94, dims toward the canvas and
  drifts up 28pt under the next card, which grows from 0.95 to full size with
  its top edge fixed (so the peek never slips off screen). Dimming is an
  overlay, never transparency, so the card underneath never shows through. The
  web gets the same from CSS scroll-driven animations where the browser has
  them. Paging never re-renders the scene: the current page lives in a small
  store (`index-store.ts`) read only by the page rail and each card's
  screen-reader visibility; the situation and materials are memoised.
- **Swipe hint.** The first time a deck appears on a device, its first card
  lifts 12pt and settles, twice (stored under `aalim:deck:swipeHint`).
- **Reduced motion.** No scaling, dimming, nudge or art draw-in; cards move
  only under the finger, and a card reached by a tap simply fades in.

- **Gestures (native).** The pager's pan runs simultaneously with each page's
  native scroller (`useNativeGesture({ simultaneousWith: pan })`). Scroll
  offsets are tracked on the UI thread; the pager claims a drag only when the
  page is at its top edge (dragging down) or bottom edge (dragging up), then
  pins the scroller so only the pages move. Release projects the fling and
  settles one page at a time on a velocity-aware spring; touching a page
  mid-flight catches it. Horizontal drags (tables, sliders) fail the pager.
- **Gestures (web).** The browser's own scroll snapping (`scroll-snap-stop:
  always`); a page's scroller keeps the gesture until its edge, then the next
  gesture chains to the pager.
- **Gates.** A page that must be answered before the next can exist (a chain
  round, a forced-choice pair) hides everything after it.
- **Follow-ups.** When the server moves to PROBE or TWIST, the task folds into a
  sealed "Answer sent" page with a digest, and the follow-up arrives as a new
  page below; the deck springs to it.
- **Scenes.** A new item id is a new `<Flow>` key: the old scene slides up and
  away while the next rises, like the next video. Earlier scenes are gone;
  pulling down past the first page rubber-bands and says they are sealed.
- **Progress.** Chapters on the top rail (never a question count); pages down
  the trailing edge; a quiet, hideable timer only on timed tasks.

### Moments

Small rewards for moving through the story. They never touch the assessment:
no points, no scores, no streaks, no urgency, and the answer is already on the
server before any of them plays. All run on the UI thread (Reanimated), on
springs from `theme/tokens.ts`; under reduced motion each becomes a short fade
where nothing moves and nothing bursts.

- **Sent.** A freshly sealed "Answer sent" page settles its disc, draws its
  check and drops a coral dot into the trailing corner (~530 ms, never
  holding the deck's spring to the follow-up). When the answer leads out of the
  scene, the submit button draws the check instead as the scene slides away.
  The success haptic fires when the server accepts.
- **Inside a scene.** The first time the deck comes to rest on the task, the
  page dots ripple down to the current one. A chapter's last answer fills that
  chapter on the top rail; the chapter break rises after a 480 ms beat
  (`CHAPTER_BEAT` in `state/assessment.ts`).
- **Chapter break.** A "Day 1 done" stamp lands (light haptic), tilted toward
  the reading start; the rail fills to the new chapter; the next title rises;
  your decisions are dealt in one by one from the reading side. The stamp's day
  comes from the chapter title ("Day 1: …", "اليوم الأول: …"), else "Chapter N".
- **Finish.** The Narrowing's dot pops with a ring and a few particles (~1 s,
  success haptic); the recap counts up from 0 in tabular figures; the habits
  fade in one by one.

### The week, alive

The item view's optional `story` (`src/lib/hire/story.ts`; older servers don't
send it, and then none of this shows) places each scene in the in-story week
and can open it with a note from a colleague. Nothing here reacts to answers:
the note's text comes from the server as it is, with no added reactions,
emoji or colour, and there is no copy that evaluates.

- **The clock.** "Mon 09:10" in the top bar, after the chapter; "Day 1: The
  brief · Monday 09:10" on the cover's eyebrow. Day 1 is Monday in English and
  Sunday in Arabic (a Sunday–Thursday week), weekday from `Intl.DateTimeFormat`
  (short in the bar, long on the cover), 24-hour time in the app's numerals,
  always left to right. Each page keeps its own moment: the situation, the
  materials and the first answer stay at the scene's opening time, a
  follow-up at its own, so the bar moves on as the follow-up card arrives
  and goes back if you swipe up to reread. When it changes, the changed
  characters tick over (`Swap` in `ui/motion.tsx`: the old slide up and fade,
  the new rise, digits carrying from the last one); a new scene's bar starts
  at the last scene's moment and ticks over once it has risen, so a chapter
  break turns Monday into Tuesday. Under reduced motion, a crossfade.
- **The note.** Sent only as a new scene opens (after a previous one); it stays
  on the cover through the scene's follow-ups. Between the art and the title:
  a "New message" eyebrow, initials, name · time, role, then the text in a
  bubble (a fine edge, a tail on the start side). Its space
  is kept from the start; about half a second after the cover settles
  (`NOTE_DELAY`) it slides in from the reading start with a light haptic.
  Under reduced motion it fades in. The art is a little shorter on a cover
  with a note (22% of the screen, at most 200pt).
- **Loading.** While the week is set up (and while the app first reaches the
  server), the Narrowing loops, "Setting up your week", and a line about what
  is happening changes every 1.8 s with a soft rise: "Unlocking the office…"
  first, the middle lines in a fresh order, then "Almost there…" for as long as
  it takes. It holds nothing up: when the view changes it goes. Under reduced
  motion the Narrowing is still and the lines crossfade.

### Saving and sending

Drafts are written to the device as you type (debounced) under the web's keys
(`aalim:draft:<item>:<stage>`) and read into memory before a scene appears.
A submit writes the payload to `aalim:outbox:<token>` first, then sends it with
a fresh `clientId`; if the network fails it stays there and is retried with
backoff, on reconnect (NetInfo) and on return to the app, and is dropped once
the server has moved past it.

### Copy and types

UI strings come from the web app's `messages/en.json` and `messages/ar.json`
(the `candidate` and `components` namespaces), imported directly; Metro watches
`../messages` (see `metro.config.js`). Strings only the app needs live in
`src/i18n/mobile.ts`. `src/i18n/fallback.ts` holds shared copy newer than this
branch's messages (the complete screen's recap) and is consulted only when a
key is missing, so the shared files always win.

Item and response shapes are type-only imports from
`src/lib/assessment/{item-schema,response-schema,materials}.ts`; `CandidateView`
mirrors `src/lib/hire/candidate-state.ts` (server-only, so it can't be imported).

### RTL

Every screen sets `direction` on its root, so Arabic mirrors immediately;
`I18nManager` is updated too, so system surfaces agree from the next launch
(no forced reload mid-assessment). Layout uses logical `start`/`end`; numbers
stay left to right; tables, charts and the 1–5 rating run right to left. On web, react-native-web resolves logical styles (`start`/`end`,
`marginStart`, `textAlign: "start"`) from a `dir` attribute rather than the
`direction` style, so the root view in `app/_layout.tsx` carries `dir` too.
Transforms are physical everywhere: a slide in from the reading start passes
a mirrored x in Arabic. Arabic reading text is at least 17pt with line height of at least 1.7,
and never letter-spaced.
