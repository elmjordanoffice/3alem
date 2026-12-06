import * as React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, Ellipse, RadialGradient, Stop } from "react-native-svg";
import { useTheme } from "../theme";

/**
 * Soft washes of warm colour behind a Learn screen (peach, lilac, mint), the
 * same as behind the desktop app, so the liquid-glass tab bar and buttons have
 * something to bend. It sits on the paper, under the content, and is still.
 * With "Reduce transparency" it draws nothing. Not used in an assessment.
 */
export function Ambient() {
  const { c, reduceTransparency } = useTheme();
  const id = React.useId().replace(/:/g, "");
  if (reduceTransparency) return null;
  // Colours come as rgba(); SVG stops take the colour and its opacity apart.
  const split = (rgba: string) => {
    const m = rgba.match(/rgba?\(([^)]+)\)/);
    const [r = "0", g = "0", b = "0", a = "1"] = m?.[1]?.split(",").map((x) => x.trim()) ?? [];
    return { color: `rgb(${r},${g},${b})`, opacity: Number(a) };
  };
  const blobs = [
    { cx: "8%", cy: "4%", rx: "70%", ry: "34%", color: c.ambient[0] },
    { cx: "100%", cy: "38%", rx: "66%", ry: "30%", color: c.ambient[1] },
    { cx: "40%", cy: "100%", rx: "80%", ry: "32%", color: c.ambient[2] },
  ];
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height="100%">
        <Defs>
          {blobs.map((b, i) => (
            <RadialGradient key={i} id={`amb-${id}-${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor={split(b.color).color} stopOpacity={split(b.color).opacity} />
              <Stop offset="1" stopColor={split(b.color).color} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {blobs.map((b, i) => (
          <Ellipse key={i} cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill={`url(#amb-${id}-${i})`} />
        ))}
      </Svg>
    </View>
  );
}
