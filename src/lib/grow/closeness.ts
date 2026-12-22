/** Scoring for deep cases. Kept apart from the case content so the browser doesn't download every case. */

/** How close a set of ratings (1–4) is to ours: 1 is identical, 0 is as far off as possible. */
export function closenessOf(ours: number[], mine: number[]): number {
  let off = 0;
  let worst = 0;
  ours.forEach((r, i) => {
    off += Math.abs(r - mine[i]!);
    worst += Math.max(r - 1, 4 - r);
  });
  return 1 - off / worst;
}

/** Nearly the same view as ours. */
export const SAME = 0.88;
/** Close enough to count as good judgement on a case. Rating everything the same never gets there. */
export const GOOD = 0.74;

/** The level a closeness points to, Emerging (1) to Advanced (4). */
export const levelFromCloseness = (score: number): number => (score >= SAME ? 4 : score >= GOOD ? 3 : score >= 0.6 ? 2 : 1);
