import * as React from "react";
import { kv } from "../lib/storage";
import { newClientId } from "../lib/ids";
// Shared with the web app: the 24 cases, how they're scored and which one is next (see metro.config.js).
import { areaOfCase, caseOf } from "../../../src/lib/learn/cases";
import { closeness, patternIn, rankCases, todaysCase, type Pattern } from "../../../src/lib/grow/cases";
import type { AnswerLog } from "../../../src/lib/grow/situations";
import { pathAreas } from "../../../src/lib/learn/path";
import type { Day } from "../../../src/lib/learn/feed";
import { useLearn, useLearnActions } from "./state";

/**
 * The deep cases on this device (D-085): what the person rated and how close
 * it was to our view, today's case, and the one experiment they're trying at
 * work. Kept with `kv` under `aalim:learn:cases` and never sent anywhere. The
 * content and every rule are the web app's own; only the storage is local.
 *
 * The shared rules count days in UTC. Here a day is the person's own, so times
 * are kept as local wall-clock times and handed to the rules as if they were UTC.
 */
export const CASES_KEY = "aalim:learn:cases";

export interface CaseAnswer {
  id: string;
  /** Local wall-clock time, without a zone: "2026-12-22T09:30:00". */
  at: string;
  /** The rating given to each response, in the case's own order. */
  ratings: number[];
  /** How close they were to ours, 0 to 1. */
  score: number;
}

export interface Experiment {
  caseId: string;
  /** The day it was taken on. */
  day: Day;
}

export interface TriedExperiment extends Experiment {
  closed: Day;
  tried: boolean;
  /** What happened, in the person's words. Optional. */
  note: string;
}

interface Store {
  /** This device's own order of cases and responses, so it stays put between visits. */
  seed: string;
  log: CaseAnswer[];
  /** Ratings of a case left half way, by the response's own index. */
  draft: { id: string; ratings: Record<number, number> } | null;
  /** The case picked for a day, kept so that changing your focus doesn't swap it under you. */
  today: { day: Day; id: string } | null;
  experiment: Experiment | null;
  tries: TriedExperiment[];
}

const EMPTY: Store = { seed: "", log: [], draft: null, today: null, experiment: null, tries: [] };
/** Plenty for the rules, which only look at the latest answer to each case. */
const KEEP = 300;

const isCase = (id: unknown): id is string => typeof id === "string" && Boolean(caseOf(id));
const isRating = (r: unknown): r is number => typeof r === "number" && [1, 2, 3, 4].includes(r);

/** Stored state is read defensively: a case that no longer exists, or ratings that don't fit it, are dropped. */
function clean(raw: Partial<Store> | null): Store {
  if (!raw || typeof raw !== "object") return { ...EMPTY, seed: newClientId() };
  const log = (Array.isArray(raw.log) ? raw.log : []).flatMap((a) => {
    const score = a && typeof a.at === "string" && Array.isArray(a.ratings) ? closeness(a.id, a.ratings) : null;
    return score === null || Number.isNaN(toDate(a.at).getTime()) ? [] : [{ id: a.id, at: a.at, ratings: a.ratings, score }];
  });
  const draft = raw.draft && isCase(raw.draft.id) && raw.draft.ratings ? { id: raw.draft.id, ratings: Object.fromEntries(Object.entries(raw.draft.ratings).filter(([, r]) => isRating(r))) } : null;
  return {
    seed: typeof raw.seed === "string" && raw.seed ? raw.seed : newClientId(),
    log,
    draft,
    today: raw.today && isCase(raw.today.id) ? raw.today : null,
    experiment: raw.experiment && isCase(raw.experiment.caseId) ? raw.experiment : null,
    tries: Array.isArray(raw.tries) ? raw.tries.filter((x) => x && isCase(x.caseId)) : [],
  };
}

const toDate = (at: string) => new Date(`${at}Z`);
const clock = (d = new Date()) => [d.getHours(), d.getMinutes(), d.getSeconds()].map((x) => String(x).padStart(2, "0")).join(":");
const toLog = (a: CaseAnswer): AnswerLog => {
  const c = caseOf(a.id)!;
  return { itemId: a.id, areaKey: areaOfCase(c), level: c.level, correct: true, createdAt: toDate(a.at), source: "daily", ratings: a.ratings, score: a.score };
};

export interface CasesState {
  ready: boolean;
  seed: string;
  /** Today's case, whether a case was done today, and another one for anyone who wants it. */
  today: { id: string; done: boolean; another: string };
  /** The latest answer to each case, newest first. */
  answered: CaseAnswer[];
  draft: Store["draft"];
  experiment: Experiment | null;
  tries: TriedExperiment[];
  /** What their ratings keep showing, once there are enough cases to say. */
  pattern: Pattern;
}

export interface CasesActions {
  /** Keeps the ratings given so far, so a case can be left and picked up again. */
  keepDraft: (id: string, ratings: Record<number, number>) => void;
  /** Rates a case (in its own order) and returns how close it was, or null if the ratings don't fit it. */
  answer: (id: string, ratings: number[]) => number | null;
  /** Takes the case's experiment on; it takes the place of any other. */
  startExperiment: (caseId: string) => void;
  /** Closes the experiment: tried, with a line on what happened, or let go. */
  closeExperiment: (tried: boolean, note?: string) => void;
  reset: () => void;
}

const StateContext = React.createContext<CasesState | null>(null);
const ActionsContext = React.createContext<CasesActions | null>(null);

export function CasesProvider({ children }: { children: React.ReactNode }) {
  const { ready: learnReady, profile, today: day } = useLearn();
  const { countDay } = useLearnActions();
  const [store, setStore] = React.useState<Store>(EMPTY);
  const [ready, setReady] = React.useState(false);
  const dayRef = React.useRef(day);
  dayRef.current = day;

  React.useEffect(() => {
    void kv.get<Partial<Store>>(CASES_KEY).then((raw) => {
      setStore(clean(raw));
      setReady(true);
    });
  }, []);
  // Written back on every change, once the stored state has been read.
  React.useEffect(() => {
    if (ready) void kv.set(CASES_KEY, store);
  }, [ready, store]);

  const history = React.useMemo(() => store.log.map(toLog), [store.log]);
  const areas = React.useMemo(() => (profile.focus?.length ? profile.focus : pathAreas(profile).slice(0, 3)), [profile]);
  const today = React.useMemo(() => {
    const input = { userId: store.seed, now: toDate(`${day}T12:00:00`), areas, history };
    const picked = todaysCase(input);
    const kept = store.today?.day === day ? store.today.id : null;
    if (!kept || kept === picked.id) return picked;
    // The case picked this morning stays, even after a change of focus.
    const answered = new Set(store.log.filter((a) => a.at.startsWith(day)).map((a) => a.id));
    const another = picked.done && !answered.has(kept) ? kept : rankCases(input).find((c) => c.id !== kept && !answered.has(c.id))!.id;
    return { id: kept, done: picked.done, another };
  }, [store.seed, store.today, store.log, day, areas, history]);

  // Remember today's pick, once the profile it depends on is known.
  React.useEffect(() => {
    if (ready && learnReady && profile.onboarded && store.today?.day !== day) setStore((s) => ({ ...s, today: { day, id: today.id } }));
  }, [ready, learnReady, profile.onboarded, store.today, day, today.id]);

  const actions = React.useMemo<CasesActions>(
    () => ({
      keepDraft: (id, ratings) => setStore((s) => ({ ...s, draft: { id, ratings } })),
      answer: (id, ratings) => {
        const score = closeness(id, ratings);
        if (score === null) return null;
        const at = `${dayRef.current}T${clock()}`;
        setStore((s) => ({ ...s, log: [...s.log, { id, at, ratings, score }].slice(-KEEP), draft: s.draft?.id === id ? null : s.draft }));
        countDay();
        return score;
      },
      startExperiment: (caseId) => setStore((s) => ({ ...s, experiment: { caseId, day: dayRef.current } })),
      closeExperiment: (tried, note = "") =>
        setStore((s) => (s.experiment ? { ...s, experiment: null, tries: [...s.tries, { ...s.experiment, closed: dayRef.current, tried, note: note.trim().slice(0, 1000) }].slice(-KEEP) } : s)),
      reset: () => setStore({ ...EMPTY, seed: newClientId() }),
    }),
    [countDay],
  );

  const state = React.useMemo<CasesState>(() => {
    const latest = new Map<string, CaseAnswer>();
    for (const a of store.log) latest.set(a.id, a);
    return {
      ready: ready && learnReady,
      seed: store.seed,
      today,
      answered: [...latest.values()].sort((a, b) => b.at.localeCompare(a.at)),
      draft: store.draft,
      experiment: store.experiment,
      tries: store.tries,
      pattern: patternIn(history),
    };
  }, [ready, learnReady, store, today, history]);

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  );
}

export function useCases(): CasesState {
  const v = React.useContext(StateContext);
  if (!v) throw new Error("useCases outside CasesProvider");
  return v;
}

export function useCaseActions(): CasesActions {
  const v = React.useContext(ActionsContext);
  if (!v) throw new Error("useCaseActions outside CasesProvider");
  return v;
}
