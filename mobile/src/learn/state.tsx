import * as React from "react";
import { AppState } from "react-native";
import { kv } from "../lib/storage";
// Shared with the web app (metro.config.js watches ../src/lib/learn): the lessons and the feed's logic.
import { DAILY_OPTIONS, DEFAULT_PROFILE, REFLECTIONS, dayKey, emptyProgress, markSeen, markStory, markTried, recordAnswer, reflect, toggle, type Day, type LearnProfile, type LearnProgress, type Reflection } from "../../../src/lib/learn/feed";
import { GOAL_KEYS, ROLE_KEYS } from "../../../src/lib/learn";
import { SKILL_AREAS, areaOf } from "../../../src/lib/learn/skills";
import { cleanPlan } from "../../../src/lib/learn/plan";

/** How many skill areas someone can focus on at once. */
export const MAX_FOCUS = 3;
const AREA_KEYS = SKILL_AREAS.map((a) => a.key);

/**
 * Learn's state on the device: who the person is (role, the skill areas they
 * focus on, the Library's goals that follow from them, how many lessons a day,
 * an optional name) and what they have done (lessons learned, likes, saves,
 * practice and its levels, stories watched, the days they learned). Kept with
 * `kv` under `aalim:learn:profile` and `aalim:learn:progress`; all the logic
 * is the shared feed's (pure functions: state in, state out).
 *
 * Two contexts, so a feed post can call the actions without re-rendering on
 * every change: `useLearn()` for the state, `useLearnActions()` for stable
 * functions.
 */
export const PROFILE_KEY = "aalim:learn:profile";
export const PROGRESS_KEY = "aalim:learn:progress";

export interface Profile extends LearnProfile {
  name: string;
  /** The three onboarding steps were finished (or skipped). */
  onboarded: boolean;
}

const DEFAULTS: Profile = { ...DEFAULT_PROFILE, name: "", onboarded: false };

export interface LearnState {
  ready: boolean;
  profile: Profile;
  progress: LearnProgress;
  /** The local day, refreshed when the app comes back to the foreground. */
  today: Day;
  /**
   * Practice answered today, by review-log id (a book lesson's id, or `practiceId(skill, level)` for a skill's
   * practice levels): the option chosen, so a card shows its answer wherever it appears.
   */
  answers: Record<string, number>;
  /** Lessons whose "I'll try it" was tapped today. */
  tried: Record<string, true>;
  /** Extra pages of the feed the person chose to add today. */
  pages: number;
}

export interface LearnActions {
  setProfile: (patch: Partial<Profile>) => void;
  /** A lesson read to its last slide (a skill lesson's id is its sub-skill key). */
  read: (lessonId: string) => void;
  /** A practice answer under its review-log id: records it for spaced practice (and levels) and remembers the choice for today. */
  answer: (practiceId: string, choice: number, correct: boolean) => void;
  watchStory: (bookId: string) => void;
  toggleLike: (lessonId: string) => void;
  toggleSave: (lessonId: string) => void;
  tryIt: (lessonId: string) => void;
  /** How trying a lesson's idea went, answered on a later day. */
  reflect: (lessonId: string, how: Reflection) => void;
  /**
   * Takes on a plan from an assessment (skill keys): the path leads with those
   * skills, and their areas join the focus (first, up to three). An empty list clears it.
   */
  setPlan: (skills: string[]) => void;
  /** Counts today as a day with some learning (a case rated, see cases.tsx). */
  countDay: () => void;
  /** "Keep going": one more page of today's feed. */
  addPage: () => void;
  /** Re-reads the day (pull to refresh, back from the background). */
  refreshDay: () => void;
  /** Clears progress (not the profile). */
  reset: () => void;
}

const StateContext = React.createContext<LearnState | null>(null);
const ActionsContext = React.createContext<LearnActions | null>(null);

function cleanProfile(raw: Partial<Profile> | null): Profile {
  if (!raw) return DEFAULTS;
  const daily = (DAILY_OPTIONS as readonly number[]).includes(Number(raw.daily)) ? Number(raw.daily) : DEFAULTS.daily;
  return {
    role: raw.role && ROLE_KEYS.includes(raw.role) ? raw.role : null,
    goals: Array.isArray(raw.goals) ? raw.goals.filter((g) => GOAL_KEYS.includes(g)) : [],
    // Profiles saved before skills existed have no focus: the path then follows the role (You offers to choose).
    focus: Array.isArray(raw.focus) ? [...new Set(raw.focus.filter((k) => AREA_KEYS.includes(k)))].slice(0, MAX_FOCUS) : [],
    plan: cleanPlan(raw.plan),
    daily,
    name: typeof raw.name === "string" ? raw.name.slice(0, 40) : "",
    onboarded: Boolean(raw.onboarded),
  };
}

function cleanProgress(raw: Partial<LearnProgress> | null): LearnProgress {
  const e = emptyProgress();
  if (!raw || typeof raw !== "object") return e;
  return {
    seen: raw.seen && typeof raw.seen === "object" ? raw.seen : e.seen,
    liked: Array.isArray(raw.liked) ? raw.liked : e.liked,
    saved: Array.isArray(raw.saved) ? raw.saved : e.saved,
    reviews: raw.reviews && typeof raw.reviews === "object" ? raw.reviews : e.reviews,
    stories: raw.stories && typeof raw.stories === "object" ? raw.stories : e.stories,
    days: Array.isArray(raw.days) ? raw.days : e.days,
    tries: raw.tries && typeof raw.tries === "object" ? raw.tries : {},
    reflections: raw.reflections && typeof raw.reflections === "object" ? Object.fromEntries(Object.entries(raw.reflections).filter(([, v]) => REFLECTIONS.includes(v))) : {},
  };
}

/** Today's session state resets with the day. */
interface Session {
  day: Day;
  answers: Record<string, number>;
  tried: Record<string, true>;
  pages: number;
}
const freshSession = (day: Day): Session => ({ day, answers: {}, tried: {}, pages: 1 });

export function LearnProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = React.useState(false);
  const [profile, setProfileState] = React.useState<Profile>(DEFAULTS);
  const [progress, setProgress] = React.useState<LearnProgress>(emptyProgress);
  const [session, setSession] = React.useState<Session>(() => freshSession(dayKey()));
  const loaded = React.useRef(false);
  // Actions use the session's day, so everything done today agrees with the feed built for today (even past midnight,
  // until the app comes back to the foreground or the feed is refreshed).
  const dayRef = React.useRef(session.day);
  dayRef.current = session.day;

  React.useEffect(() => {
    Promise.all([kv.get<Partial<Profile>>(PROFILE_KEY), kv.get<Partial<LearnProgress>>(PROGRESS_KEY)]).then(([p, g]) => {
      setProfileState(cleanProfile(p));
      setProgress(cleanProgress(g));
      loaded.current = true;
      setReady(true);
    });
  }, []);

  // Written back on every change, once the stored state has been read (so the defaults never overwrite it).
  React.useEffect(() => {
    if (loaded.current) void kv.set(PROFILE_KEY, profile);
  }, [profile]);
  React.useEffect(() => {
    if (loaded.current) void kv.set(PROGRESS_KEY, progress);
  }, [progress]);

  // A new local day starts a new session (today's answers, the extra pages).
  const refreshDay = React.useCallback(() => {
    const d = dayKey();
    setSession((s) => (s.day === d ? s : freshSession(d)));
  }, []);
  React.useEffect(() => {
    const sub = AppState.addEventListener("change", (st) => {
      if (st === "active") refreshDay();
    });
    return () => sub.remove();
  }, [refreshDay]);

  const actions = React.useMemo<LearnActions>(() => {
    const today = () => dayRef.current;
    return {
      setProfile: (patch) => setProfileState((p) => cleanProfile({ ...p, ...patch })),
      read: (id) => setProgress((p) => markSeen(p, id, today())),
      answer: (id, choice, correct) => {
        setProgress((p) => recordAnswer(p, id, correct, today()));
        setSession((s) => ({ ...s, answers: { ...s.answers, [id]: choice } }));
      },
      watchStory: (id) => setProgress((p) => markStory(p, id, today())),
      toggleLike: (id) => setProgress((p) => ({ ...p, liked: toggle(p.liked, id) })),
      toggleSave: (id) => setProgress((p) => ({ ...p, saved: toggle(p.saved, id) })),
      tryIt: (id) => {
        setSession((s) => ({ ...s, tried: { ...s.tried, [id]: true } }));
        setProgress((p) => markTried(p, id, today()));
      },
      reflect: (id, how) => setProgress((p) => reflect(p, id, how)),
      setPlan: (skills) =>
        setProfileState((p) => {
          const plan = cleanPlan(skills);
          const areas = plan.map((k) => areaOf(k)?.key).filter((k): k is string => Boolean(k));
          return cleanProfile({ ...p, plan, focus: plan.length ? [...new Set([...areas, ...(p.focus ?? [])])] : p.focus });
        }),
      countDay: () => setProgress((p) => (p.days.includes(today()) ? p : { ...p, days: [...p.days, today()].sort() })),
      addPage: () => setSession((s) => ({ ...s, pages: s.pages + 1 })),
      refreshDay,
      reset: () => {
        setProgress(emptyProgress());
        setSession(freshSession(dayKey()));
      },
    };
  }, [refreshDay]);

  const state = React.useMemo<LearnState>(
    () => ({ ready, profile, progress, today: session.day, answers: session.answers, tried: session.tried, pages: session.pages }),
    [ready, profile, progress, session],
  );

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  );
}

export function useLearn(): LearnState {
  const v = React.useContext(StateContext);
  if (!v) throw new Error("useLearn outside LearnProvider");
  return v;
}

export function useLearnActions(): LearnActions {
  const v = React.useContext(ActionsContext);
  if (!v) throw new Error("useLearnActions outside LearnProvider");
  return v;
}
