import * as React from "react";
import { View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { useLocale } from "../i18n";
import { tone, type Hue } from "./tones";

/**
 * A hue's motif: one simple geometric figure in two lighter steps of the fill,
 * in the top corner of a cover (the reading end, so it mirrors in Arabic). It
 * replaces artwork: the colour says which skill area or book, the shape gives
 * each a face of its own.
 *
 * - coral (communication): two circles, a voice carrying.
 * - blue (critical thinking): arcs from the corner, thoughts widening.
 * - plum (judgment): a half disc on a beam, a balance.
 * - green (leadership): steps up.
 * - slate (management): a short list of bars.
 * - teal (collaboration): two circles overlapping.
 * - violet (product thinking): four squares, a grid of parts.
 * - amber (adaptability): two waves.
 */
export const Motif = React.memo(function Motif({ hue, size, inset = 0 }: { hue: Hue | undefined; size: number; inset?: number }) {
  const { rtl } = useLocale();
  const s = tone(hue);
  const [a, b] = [s.tint1, s.tint2];
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: "absolute", top: inset, end: inset, width: size, height: size, transform: rtl ? [{ scaleX: -1 }] : undefined }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {figure(hue ?? "violet", a, b)}
      </Svg>
    </View>
  );
});

function figure(hue: Hue, a: string, b: string) {
  switch (hue) {
    case "coral":
      return (
        <>
          <Circle cx={76} cy={24} r={50} fill={a} />
          <Circle cx={76} cy={24} r={26} fill={b} />
        </>
      );
    case "blue":
      return (
        <>
          <Path d="M100 26 A26 26 0 0 1 74 0" stroke={b} strokeWidth={10} fill="none" />
          <Path d="M100 50 A50 50 0 0 1 50 0" stroke={a} strokeWidth={10} fill="none" />
          <Path d="M100 74 A74 74 0 0 1 26 0" stroke={b} strokeWidth={10} fill="none" />
        </>
      );
    case "plum":
      return (
        <>
          <Path d="M36 52 A30 30 0 0 1 96 52 Z" fill={a} />
          <Rect x={22} y={56} width={88} height={7} rx={3.5} fill={b} />
          <Circle cx={66} cy={78} r={7} fill={b} />
        </>
      );
    case "green":
      return (
        <>
          <Rect x={34} y={64} width={24} height={44} fill={a} />
          <Rect x={58} y={40} width={24} height={68} fill={a} />
          <Rect x={82} y={16} width={24} height={92} fill={b} />
        </>
      );
    case "slate":
      return (
        <>
          <Rect x={46} y={14} width={60} height={10} rx={5} fill={b} />
          <Rect x={62} y={32} width={44} height={10} rx={5} fill={a} />
          <Rect x={36} y={50} width={70} height={10} rx={5} fill={a} />
          <Rect x={70} y={68} width={36} height={10} rx={5} fill={a} />
        </>
      );
    case "teal":
      return (
        <>
          <Circle cx={54} cy={36} r={26} fill={a} />
          <Circle cx={80} cy={36} r={26} fill={b} fillOpacity={0.85} />
        </>
      );
    case "violet":
      return (
        <>
          <Rect x={46} y={10} width={24} height={24} rx={5} fill={b} />
          <Rect x={76} y={10} width={24} height={24} rx={5} fill={a} />
          <Rect x={46} y={40} width={24} height={24} rx={5} fill={a} />
          <Rect x={76} y={40} width={24} height={24} rx={5} fill={b} />
        </>
      );
    case "amber":
      return (
        <>
          <Path d="M20 30 Q35 14 50 30 T80 30 T110 30" stroke={a} strokeWidth={9} fill="none" strokeLinecap="round" />
          <Path d="M20 54 Q35 38 50 54 T80 54 T110 54" stroke={b} strokeWidth={9} fill="none" strokeLinecap="round" />
        </>
      );
  }
}
