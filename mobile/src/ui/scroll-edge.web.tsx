import { View } from "react-native";
import { alpha, useTheme } from "../theme";

/**
 * The soft edge at the top of a screen whose content scrolls under floating
 * glass: a progressive blur (the backdrop blur fades out with a mask) over a
 * fade of the canvas, so text passing beneath the status bar and the glass
 * buttons gives way. It never takes touches.
 */
export function ScrollEdge({ height, solid = 0.55 }: { height: number; solid?: number }) {
  const { c, reduceTransparency } = useTheme();
  const mask = `linear-gradient(180deg, #000 ${Math.round(solid * 100)}%, transparent)`;
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height, zIndex: 5 }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${alpha(c.canvas, 0.94)} 0%, ${alpha(c.canvas, 0.86)} ${Math.round(solid * 100)}%, ${alpha(c.canvas, 0)} 100%)`,
          ...(reduceTransparency ? {} : { backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", maskImage: mask, WebkitMaskImage: mask }),
        }}
      />
    </View>
  );
}
