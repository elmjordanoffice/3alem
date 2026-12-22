"use client";
import * as React from "react";

/** True once `busy` has lasted a few seconds: time to say why it is taking long. */
export function useSlow(busy: boolean, afterMs = 5000): boolean {
  const [slow, setSlow] = React.useState(false);
  React.useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setSlow(true), afterMs);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [busy, afterMs]);
  return busy && slow;
}
