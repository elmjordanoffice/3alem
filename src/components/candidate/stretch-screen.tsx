"use client";
import * as React from "react";
import type { CandidateView } from "@/lib/hire/candidate-state";
import type { StretchAction } from "@/lib/stretch/engine";
import { StretchPlayer } from "@/components/stretch/stretch-player";
import { LadderSteps } from "@/components/stretch/ladder-steps";
import { CandidateShell } from "./shell";

/** The last part of a longer hiring session: scenes that get harder, then help (D-088). */
export function StretchScreen({ v, send, onStop }: { v: Extract<CandidateView, { view: "stretch" }>; send: (action: StretchAction, ms: number) => Promise<{ ok: boolean; error?: string }>; onStop?: () => Promise<void> }) {
  return (
    <CandidateShell branding={v.branding} center={<LadderSteps v={v.stretch} />}>
      <StretchPlayer v={v.stretch} send={send} onStop={onStop} />
    </CandidateShell>
  );
}
