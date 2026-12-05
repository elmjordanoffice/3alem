import { BookOpen, Brain, Coins, Crown, Focus, Handshake, Magnet, MessageCircle, Repeat, Shield, Swords, TrendingUp, Users, type LucideIcon } from "lucide-react-native";
import type { IconKey, Tone } from "../../../src/lib/learn";
import type { Colors } from "../theme";

/**
 * Colour is content in Paper: each skill area and each book has one flat,
 * muted colour (a lesson's cover, its bold slides, its avatar). Eight hues,
 * one per skill area; books use the first six (their `tone`). White text is
 * AA (4.5:1) on every fill, so a slide's text can sit anywhere on it.
 *
 * `ink` is the hue as text and marks on the theme's own surfaces (AA on paper
 * and white, and on the dark surfaces), `wash` a quiet tint of it for grounds,
 * `tint1`/`tint2` two lighter steps of the fill for the cover's motif.
 */
export type Hue = Tone | "green" | "slate";

export interface ToneSpec {
  /** The flat fill. `from`, `via` and `to` are the same colour, kept for callers. */
  fill: string;
  from: string;
  via: string;
  to: string;
  tint1: string;
  tint2: string;
  ink: { dark: string; light: string };
  wash: { dark: string; light: string };
  /** Kept for callers: Paper draws no glow. */
  glow: string;
}

/** `a` mixed toward `b` by `t` (0–1), as #RRGGBB. */
function mix(a: string, b: string, t: number) {
  const p = (h: string) => [0, 2, 4].map((i) => parseInt(h.replace("#", "").slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i]! - v) * t).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

const spec = (fill: string, inkDark: string): ToneSpec => ({
  fill,
  from: fill,
  via: fill,
  to: fill,
  tint1: mix(fill, "#FFFFFF", 0.13),
  tint2: mix(fill, "#FFFFFF", 0.27),
  ink: { light: fill, dark: inkDark },
  wash: { light: mix(fill, "#FFFFFF", 0.88), dark: mix(fill, "#1E1C19", 0.78) },
  glow: fill,
});

export const TONES: Record<Hue, ToneSpec> = {
  /** Terracotta. */
  coral: spec("#B5482F", "#E8907C"),
  blue: spec("#2E5A96", "#8FB2E6"),
  plum: spec("#7A3E73", "#D9A0D2"),
  green: spec("#2E6A49", "#86C7A2"),
  slate: spec("#47566F", "#A9B7CF"),
  teal: spec("#1D6B66", "#6FCBC3"),
  violet: spec("#5847C4", "#B3A8FF"),
  /** Ochre. */
  amber: spec("#8F5E10", "#E2B35E"),
};

export const tone = (t: Hue | undefined): ToneSpec => TONES[t ?? "violet"] ?? TONES.violet;

/** The hue as text or a mark on the theme's surfaces. */
export const inkOf = (t: Hue | undefined, c: Colors) => tone(t).ink[c.scheme];

/** A quiet tint of the hue, for a ground on the theme's surfaces. */
export const washOf = (t: Hue | undefined, c: Colors) => tone(t).wash[c.scheme];

/** Text on a fill: white for titles, white a touch softer for reading, softer still for the quiet parts. */
export const ON_TONE = { text: "#FFFFFF", reading: "rgba(255,255,255,0.94)", soft: "rgba(255,255,255,0.82)", glass: "rgba(255,255,255,0.16)", glassStrong: "rgba(255,255,255,0.24)", edge: "rgba(255,255,255,0.26)" } as const;

/** A book's icon key, drawn with lucide. */
const ICONS: Record<IconKey, LucideIcon> = {
  handshake: Handshake,
  magnet: Magnet,
  users: Users,
  message: MessageCircle,
  crown: Crown,
  swords: Swords,
  shield: Shield,
  brain: Brain,
  coins: Coins,
  trending: TrendingUp,
  repeat: Repeat,
  focus: Focus,
};

export const iconOf = (k: IconKey | undefined): LucideIcon => (k ? ICONS[k] : undefined) ?? BookOpen;
