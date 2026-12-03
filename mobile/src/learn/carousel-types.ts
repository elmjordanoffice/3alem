import type * as React from "react";

/** A post's horizontal carousel of slides (native: Reanimated + Gesture Handler; web: CSS scroll snapping). */
export interface CarouselProps {
  count: number;
  /** The width of the row the carousel spans (the screen); each card is inset from it. */
  rowWidth: number;
  /** Space between a card and the row's edges; cards are `2 × inset` apart, so the next one never peeks at rest. */
  inset: number;
  /** The card's height. */
  height: number;
  radius: number;
  /** Draws slide `i` (only slides near the current one are mounted). */
  renderSlide: (i: number) => React.ReactNode;
  onIndexChange: (i: number) => void;
  /** A double tap on a card, at a point inside it. */
  onDoubleTap?: (x: number, y: number) => void;
  /** What a screen reader hears for the carousel and the current slide. */
  label: string;
  valueText: string;
  /** A custom screen-reader action on the current slide (the apply slide's "I'll try it"). */
  extraAction?: { label: string; run: () => void } | null;
  /** The card's own background (seen only while a slide mounts). */
  background: string;
  testID?: string;
}

export interface CarouselHandle {
  goTo: (i: number) => void;
}
