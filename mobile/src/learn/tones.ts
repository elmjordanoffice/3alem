import { BookOpen, Brain, Coins, Crown, Focus, Handshake, Magnet, MessageCircle, Repeat, Shield, Swords, TrendingUp, Users, type LucideIcon } from "lucide-react-native";
import type { IconKey, Tone } from "../../../src/lib/learn";
import type { Colors } from "../theme";

/**
 * A book's colour in the app: its cover, its story ring, the bold slides of
 * its lessons. Six deep gradients in Night's family (violet, a navy blue,
 * teal, coral, plum and a burnt amber), lit from the top corner. White text
 * is AA (4.5:1) on every stop, so a slide's text can sit anywhere on it.
 *
 * `ink` is the tone as text and marks on the theme's own surfaces (AA on the
 * dark surface and on white), `wash` a quiet tint of it for slide grounds.
 */
export interface ToneSpec {
  from: string;
  via: string;
  to: string;
  ink: { dark: string; light: string };
  /** The tone's glow under a lifted control. */
  glow: string;
}

export const TONES: Record<Tone, ToneSpec> = {
  violet: { from: "#7060EC", via: "#5544D2", to: "#3B2CAE", ink: { dark: "#B3A8FF", light: "#4636C2" }, glow: "#6C5CE7" },
  blue: { from: "#3A5FCE", via: "#2747AB", to: "#152C7A", ink: { dark: "#9DB6FF", light: "#22449F" }, glow: "#3558C4" },
  teal: { from: "#0F8377", via: "#0C6D64", to: "#08504A", ink: { dark: "#5FE0D2", light: "#0A7A6F" }, glow: "#12A597" },
  coral: { from: "#D2375F", via: "#BE2D53", to: "#961C40", ink: { dark: "#FF8AA0", light: "#B8284F" }, glow: "#FF5C7C" },
  plum: { from: "#9346BE", via: "#7731A3", to: "#55207C", ink: { dark: "#DCA8F5", light: "#7A2FA3" }, glow: "#9346BE" },
  amber: { from: "#B65A0C", via: "#9A4A08", to: "#733505", ink: { dark: "#FFC562", light: "#8A5600" }, glow: "#D9821E" },
};

export const tone = (t: Tone | undefined): ToneSpec => TONES[t ?? "violet"] ?? TONES.violet;

/** The tone as text or a mark on the theme's surfaces. */
export const inkOf = (t: Tone | undefined, c: Colors) => tone(t).ink[c.scheme];

/** Text on a tone: white for titles, white a touch softer for reading, softer still for the quiet parts. */
export const ON_TONE = { text: "#FFFFFF", reading: "rgba(255,255,255,0.93)", soft: "rgba(255,255,255,0.8)", glass: "rgba(255,255,255,0.15)", glassStrong: "rgba(255,255,255,0.22)", edge: "rgba(255,255,255,0.22)" } as const;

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

/** The ring round an unwatched story: coral into lavender into violet, Night's take on the familiar gradient. */
export const STORY_RING = ["#FF5C7C", "#B07CFF", "#6C5CE7"] as const;
