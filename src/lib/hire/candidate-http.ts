import "server-only";
import { NextResponse } from "next/server";

/**
 * What the candidate endpoints share (/api/m/:token and /api/a/:token/cv).
 * The invitation token in the path is the credential and no cookies are used,
 * so any origin may call them; that is what lets the phone app do it.
 */
export const CANDIDATE_CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export function candidateJson(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { ...CANDIDATE_CORS, "Cache-Control": "no-store" } });
}

export function candidatePreflight() {
  return new NextResponse(null, { status: 204, headers: CANDIDATE_CORS });
}

/** A small per-invitation limit: generous for a person, tight for a script. */
export function tokenLimiter(limit: number, windowMs = 60_000) {
  const hits = new Map<string, { n: number; reset: number }>();
  return function limited(token: string): boolean {
    const now = Date.now();
    const h = hits.get(token);
    if (!h || h.reset < now) {
      hits.set(token, { n: 1, reset: now + windowMs });
      if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
      return false;
    }
    h.n++;
    return h.n > limit;
  };
}
