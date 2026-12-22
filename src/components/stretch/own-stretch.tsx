"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { growStretchAction } from "@/app/actions/grow";
import type { LadderKey } from "@/lib/stretch/types";
import type { StretchView } from "@/lib/stretch/view";
import { StretchPlayer } from "./stretch-player";

/** The ladder on its own in My growth. Leaving is enough to stop: it opens again where it was. */
export function OwnStretch({ ladder, v }: { ladder: LadderKey; v: StretchView }) {
  const router = useRouter();
  const [view, setView] = React.useState(v);
  return (
    <StretchPlayer
      own
      v={view}
      send={async (action, ms) => {
        const r = await growStretchAction(ladder, { action, ms });
        if (r.view && r.view.step !== "done") setView(r.view);
        if (r.view?.step === "done") {
          // The page itself shows the result. Until it arrives, the button keeps its spinner.
          router.refresh();
          await new Promise((done) => setTimeout(done, 8000));
        }
        return { ok: r.ok, error: r.error };
      }}
    />
  );
}
