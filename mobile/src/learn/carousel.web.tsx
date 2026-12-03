import * as React from "react";
import { View } from "react-native";
import { useLocale, useT } from "../i18n";
import { lift, useTheme } from "../theme";
import type { CarouselHandle, CarouselProps } from "./carousel-types";

export type { CarouselHandle, CarouselProps } from "./carousel-types";

/**
 * The web carousel: the browser's own horizontal scroll with snapping, so
 * touch swipes, trackpads and shift-wheel all feel native. Direction comes
 * from the document (`dir="rtl"` in Arabic, set on the root view): the row
 * starts at the right and scrolls left, and the browser reports scrollLeft as
 * 0 at the start going negative, so the slide is |scrollLeft| / pitch in both
 * directions. On pointer devices, chevrons appear on hover.
 */
const CSS = `
[data-learn-carousel]::-webkit-scrollbar{display:none}
[data-learn-carousel-nav]{display:none}
@media (hover:hover) and (pointer:fine){
  [data-learn-carousel-wrap]:hover [data-learn-carousel-nav]{display:flex}
}
[data-learn-carousel-nav]{position:absolute;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:17px;border:0;align-items:center;justify-content:center;cursor:pointer;background:rgba(255,255,255,0.92);color:#1B1840;box-shadow:0 6px 16px -6px rgba(6,4,30,0.5);z-index:5;font:700 18px/1 system-ui}
[data-learn-carousel-nav][disabled]{opacity:0;pointer-events:none}
`;

function useCss() {
  React.useEffect(() => {
    if (typeof document === "undefined" || document.getElementById("learn-carousel-css")) return;
    const el = document.createElement("style");
    el.id = "learn-carousel-css";
    el.textContent = CSS;
    document.head.appendChild(el);
  }, []);
}

export const Carousel = React.forwardRef<CarouselHandle, CarouselProps>(function Carousel({ count, rowWidth, inset, height, radius, renderSlide, onIndexChange, onDoubleTap, label, valueText, extraAction, background, testID }, ref) {
  useCss();
  const { rtl } = useLocale();
  const ts = useT("mobile.learn.story");
  const { c, reduceMotion } = useTheme();
  const el = React.useRef<HTMLDivElement>(null);
  const width = rowWidth - inset * 2;
  const pitch = rowWidth;
  const [index, setIndex] = React.useState(0);
  const [reach, setReach] = React.useState(1);
  const current = React.useRef(0);
  const cb = React.useRef(onIndexChange);
  cb.current = onIndexChange;

  const goTo = React.useCallback(
    (i: number) => {
      const node = el.current;
      const target = Math.max(0, Math.min(count - 1, i));
      node?.scrollTo({ left: (rtl ? -1 : 1) * target * pitch, behavior: reduceMotion ? "instant" : "smooth" });
    },
    [count, pitch, rtl, reduceMotion],
  );
  React.useImperativeHandle(ref, () => ({ goTo }), [goTo]);

  React.useEffect(() => {
    const node = el.current;
    if (!node) return;
    const onScroll = () => {
      const i = Math.max(0, Math.min(count - 1, Math.round(Math.abs(node.scrollLeft) / pitch)));
      if (i !== current.current) {
        current.current = i;
        setIndex(i);
        setReach((r) => Math.max(r, i + 1));
        cb.current(i);
      }
    };
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, [count, pitch]);

  // A direction change keeps the same slide in view.
  React.useLayoutEffect(() => {
    const node = el.current;
    if (node) node.scrollLeft = (rtl ? -1 : 1) * current.current * pitch;
  }, [rtl, pitch]);

  // Double tap: two clicks close together in time and place (clicks never fire for a swipe).
  const lastTap = React.useRef({ t: 0, x: 0, y: 0 });
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest("[data-learn-card]");
    if (!card || (e.target as HTMLElement).closest("button,[role=button]")) return;
    const r = card.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const now = Date.now();
    const prev = lastTap.current;
    if (now - prev.t < 300 && Math.abs(px - prev.x) < 30 && Math.abs(py - prev.y) < 30) {
      lastTap.current = { t: 0, x: 0, y: 0 };
      onDoubleTap?.(px, py);
    } else lastTap.current = { t: now, x: px, y: py };
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const fwd = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) {
      e.preventDefault();
      goTo(current.current + 1);
    } else if (e.key === back) {
      e.preventDefault();
      goTo(current.current - 1);
    } else if ((e.key === "Enter" || e.key === " ") && extraAction && e.target === e.currentTarget) {
      e.preventDefault();
      extraAction.run();
    }
  };

  const shadow = String((lift("card", c) as { boxShadow?: string }).boxShadow ?? "");
  // The chevrons sit at the row's physical edges: "next" on the far side of the reading direction.
  const nav = (side: "start" | "end") => {
    const next = side === "end";
    const physicalRight = next !== rtl;
    return (
      <button
        type="button"
        data-learn-carousel-nav="true"
        aria-label={next ? ts("next") : ts("previous")}
        tabIndex={-1}
        disabled={next ? index >= count - 1 : index <= 0}
        onClick={() => goTo(current.current + (next ? 1 : -1))}
        style={physicalRight ? { right: inset + 10 } : { left: inset + 10 }}
      >
        {physicalRight ? "›" : "‹"}
      </button>
    );
  };

  return (
    <View testID={testID} style={{ width: rowWidth, height }}>
      <div data-learn-carousel-wrap="true" style={{ position: "relative", width: rowWidth, height }}>
        <div
          ref={el}
          data-learn-carousel="true"
          role="group"
          aria-roledescription="carousel"
          aria-label={`${label}. ${valueText}`}
          tabIndex={0}
          onClick={onClick}
          onKeyDown={onKey}
          style={{ display: "flex", flexDirection: "row", width: rowWidth, height, overflowX: "auto", overflowY: "hidden", scrollSnapType: "x mandatory", overscrollBehaviorX: "contain", scrollbarWidth: "none", outline: "none", touchAction: "pan-x pan-y" }}
        >
          {Array.from({ length: count }, (_, i) => (
            <div key={i} aria-hidden={i !== index} style={{ flex: `0 0 ${pitch}px`, width: pitch, height, scrollSnapAlign: "start", scrollSnapStop: "always", display: "flex", justifyContent: "center" }}>
              <div data-learn-card="true" style={{ width, height, borderRadius: radius, overflow: "hidden", position: "relative", backgroundColor: background, boxShadow: shadow, display: "flex", flexDirection: "column", isolation: "isolate", userSelect: "none", WebkitUserSelect: "none" }}>
                {i <= reach || i === index ? renderSlide(i) : null}
              </div>
            </div>
          ))}
        </div>
        {count > 1 ? (
          <>
            {nav("start")}
            {nav("end")}
          </>
        ) : null}
      </div>
    </View>
  );
});

export function announceSlide(_text: string) {
  // The post's live region speaks the slide on the web.
}
