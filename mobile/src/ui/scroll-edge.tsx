import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { alpha, useTheme } from "../theme";

/**
 * The soft edge at the top of a screen whose content scrolls under floating
 * glass (as on iOS 26): the canvas fades in over the last stretch, so text
 * passing beneath the status bar and the glass buttons gives way instead of
 * colliding with them. It never takes touches.
 */
export function ScrollEdge({ height, solid = 0.55 }: { height: number; /** How much of the edge is fully canvas before it fades. */ solid?: number }) {
  const { c } = useTheme();
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height, zIndex: 5 }}>
      <LinearGradient colors={[alpha(c.canvas, 0.97), alpha(c.canvas, 0.9), alpha(c.canvas, 0)]} locations={[0, solid, 1]} style={{ flex: 1 }} />
    </View>
  );
}
