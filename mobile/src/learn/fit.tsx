import * as React from "react";
import { View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from "react-native";

/**
 * Keeps a slide's text inside its card, whatever the language, the phone or
 * the person's text size. The content is laid out at its natural height in an
 * absolutely placed layer and measured against the box; if it is taller, the
 * type scale `k` steps down (by about the square root of the overflow, since
 * text grows in both directions) until it fits. While it fits, `align` places
 * it in the box: 0 top, 0.5 middle, 1 bottom.
 *
 * Slide sizes start from a guess based on the text's length, so most slides fit
 * on the first pass and never change.
 */
export function FitBox({ children, align = 0, style, minScale = 0.6 }: { children: (k: number) => React.ReactNode; align?: number; style?: StyleProp<ViewStyle>; minScale?: number }) {
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  const [content, setContent] = React.useState(0);
  const [k, setK] = React.useState(1);
  const tries = React.useRef(0);

  const onBox = (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    const h = Math.round(e.nativeEvent.layout.height);
    if (w !== box.w || h !== box.h) {
      // A new size: start again from the guess.
      tries.current = 0;
      setK(1);
      setBox({ w, h });
    }
  };

  React.useEffect(() => {
    if (!box.h || !content) return;
    if (content > box.h + 0.5 && tries.current < 6 && k > minScale) {
      tries.current += 1;
      setK((v) => Math.max(minScale, v * Math.min(0.97, Math.sqrt(box.h / content) * 0.99)));
    }
  }, [box.h, content]); // eslint-disable-line react-hooks/exhaustive-deps

  const fits = content > 0 && content <= box.h + 0.5;
  // Shown once it fits (or can shrink no further), so an overflowing first pass never flashes.
  const settled = fits || (content > 0 && (tries.current >= 6 || k <= minScale));
  const top = fits ? Math.max(0, (box.h - content) * align) : 0;
  return (
    <View style={[{ flex: 1, overflow: "hidden" }, style]} onLayout={onBox}>
      {box.w ? (
        <View style={{ position: "absolute", left: 0, right: 0, top, opacity: settled ? 1 : 0 }} onLayout={(e) => setContent(Math.ceil(e.nativeEvent.layout.height))}>
          {children(k)}
        </View>
      ) : null}
    </View>
  );
}
