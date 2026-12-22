/**
 * Paper, the phone app's look: a calm daily coach. Warm paper and ink in the
 * light theme; a designed warm dark (four surface levels, lifted by luminance
 * and hairlines, never by glow). Colour is content: each skill area and book
 * has one flat colour (see learn/tones.ts), and the interface around it stays
 * ink on paper. Actions are ink; the brand's violet is kept for links and focus,
 * and its coral for the mark's dot and the few signals.
 *
 * Every text/background pair used on screen meets WCAG AA (4.5:1 for body
 * text). `muted` is for non-text marks only (grips, dividers, disabled icons).
 */
export const palette = {
  /** Ink: the deepest text colour and the highlight card. */
  night: "#1C1B22",
  white: "#FFFFFF",
  /** The coral of the mark's dot. */
  coral: "#FF5C7C",
  /** The highlight card: flat ink. White text on it is AA. */
  heroFrom: "#232129",
  heroVia: "#232129",
  heroTo: "#232129",
  heroText: "#FFFFFF",
  heroSecondary: "#D6D0C6",
  /** The logo tile: violet turning to navy. */
  logoFrom: "#7564EE",
  logoTo: "#1E2F86",
} as const;

/**
 * Stat tiles: flat blocks of the content colours, text AA on each.
 */
export const tiles = {
  violet: { from: "#5847C4", to: "#5847C4", text: "#FFFFFF", glow: "#5847C4" },
  blue: { from: "#2E5A96", to: "#2E5A96", text: "#FFFFFF", glow: "#2E5A96" },
  teal: { from: "#1D6B66", to: "#1D6B66", text: "#FFFFFF", glow: "#1D6B66" },
  coral: { from: "#B5482F", to: "#B5482F", text: "#FFFFFF", glow: "#B5482F" },
} as const;
export type TileTone = keyof typeof tiles;

export interface Colors {
  scheme: "light" | "dark";
  canvas: string;
  surface: string;
  surfaceSubtle: string;
  surfaceSunken: string;
  /** Text fields: a soft well, a step below the surface. */
  field: string;
  /** Dividers inside a card and quiet control edges. */
  hairline: string;
  hairlineStrong: string;
  text: string;
  secondary: string;
  tertiary: string;
  /** Non-text marks only. */
  muted: string;
  /** The usual action colour: ink on paper (paper on ink in the dark). */
  action: string;
  actionText: string;
  /** Primary actions and the current selection: ink, like action. */
  accent: string;
  accentPressed: string;
  /** Links and quiet emphasis: the brand's violet. */
  accentText: string;
  /** A quiet wash for selected rows and number badges. */
  accentSubtle: string;
  focus: string;
  /** The coral signal: the current chapter, a streak, a new mark. */
  signal: string;
  signalText: string;
  signalSubtle: string;
  /** The signal as text on surfaces. */
  signalInk: string;
  /** Data colours. */
  blue: string;
  blueDeep: string;
  teal: string;
  tealDeep: string;
  /** The highlight card (flat ink) and its text. */
  heroFrom: string;
  heroVia: string;
  heroTo: string;
  heroText: string;
  heroSecondary: string;
  success: string;
  successSubtle: string;
  warning: string;
  warningSubtle: string;
  critical: string;
  criticalSubtle: string;
  info: string;
  infoSubtle: string;
  chart: [string, string, string, string];
  chartGrid: string;
  /** The fill of the bottom bar and other docked chrome. */
  barFill: string;
  /** Soft washes of colour behind the Learn screens, for the glass to bend (D-082). */
  ambient: readonly [string, string, string];
  scrim: string;
  /** The colour of a card's soft shadow. */
  shadow: string;
}

export const light: Colors = {
  scheme: "light",
  canvas: "#F6F3EE",
  surface: "#FFFFFF",
  surfaceSubtle: "#FBF9F6",
  surfaceSunken: "#EEE9E1",
  field: "#F1EDE6",
  hairline: "#E6E0D6",
  hairlineStrong: "#D2CABD",
  text: "#1C1B22",
  secondary: "#57534F",
  tertiary: "#6B665F",
  muted: "#B7AFA3",
  action: "#1C1B22",
  actionText: "#FFFFFF",
  accent: "#1C1B22",
  accentPressed: "#000000",
  accentText: "#4B3BC9",
  accentSubtle: "#EEE9E1",
  focus: "#5847C4",
  signal: "#C8364F",
  signalText: "#FFFFFF",
  signalSubtle: "#FBE6E8",
  signalInk: "#B02E45",
  blue: "#2E5A96",
  blueDeep: "#22477A",
  teal: "#1D6B66",
  tealDeep: "#155550",
  heroFrom: palette.heroFrom,
  heroVia: palette.heroVia,
  heroTo: palette.heroTo,
  heroText: palette.heroText,
  heroSecondary: palette.heroSecondary,
  success: "#2E6A49",
  successSubtle: "#E3F0E7",
  warning: "#8A5600",
  warningSubtle: "#F8EDDA",
  critical: "#B4233C",
  criticalSubtle: "#FBE6E8",
  info: "#2E5A96",
  infoSubtle: "#E5EDF7",
  chart: ["#1C1B22", "#2E5A96", "#1D6B66", "#B5482F"],
  chartGrid: "#EEE9E1",
  barFill: "#FFFFFF",
  ambient: ["rgba(255,184,140,0.55)", "rgba(184,168,255,0.46)", "rgba(140,212,196,0.42)"],
  scrim: "rgba(28,27,34,0.5)",
  shadow: "#3B2F1E",
};

export const dark: Colors = {
  scheme: "dark",
  canvas: "#141311",
  surface: "#1E1C19",
  surfaceSubtle: "#26231F",
  surfaceSunken: "#0E0D0C",
  field: "#1A1816",
  hairline: "#2E2B26",
  hairlineStrong: "#433E37",
  text: "#F2EEE6",
  secondary: "#B8B1A5",
  tertiary: "#9E978B",
  muted: "#5C564D",
  action: "#F2EEE6",
  actionText: "#141311",
  accent: "#F2EEE6",
  accentPressed: "#FFFFFF",
  accentText: "#B3A8FF",
  accentSubtle: "#2C2925",
  focus: "#B3A8FF",
  signal: "#FF7A8A",
  signalText: "#141311",
  signalSubtle: "#3A2224",
  signalInk: "#FF8A99",
  blue: "#8FB2E6",
  blueDeep: "#5E86C4",
  teal: "#6FCBC3",
  tealDeep: "#3FA39A",
  heroFrom: "#2C2925",
  heroVia: "#2C2925",
  heroTo: "#2C2925",
  heroText: "#F2EEE6",
  heroSecondary: "#C2BBAF",
  success: "#86C7A2",
  successSubtle: "#1C2B22",
  warning: "#E2B35E",
  warningSubtle: "#2E2618",
  critical: "#FF8A96",
  criticalSubtle: "#3A2224",
  info: "#8FB2E6",
  infoSubtle: "#1C2533",
  chart: ["#F2EEE6", "#8FB2E6", "#6FCBC3", "#E8907C"],
  chartGrid: "#2E2B26",
  barFill: "#1A1816",
  ambient: ["rgba(214,118,76,0.2)", "rgba(132,110,236,0.22)", "rgba(48,152,140,0.18)"],
  scrim: "rgba(0,0,0,0.6)",
  shadow: "#000000",
};

/**
 * Three corners, no others (D-087): 10 for controls (buttons, fields, options),
 * 12 for a tile inside a card, 16 for cards. The sheet keeps a larger top corner.
 * Fully round is only for avatars, dots and small labels; a button is never a pill.
 */
export const radius = { control: 10, tile: 12, card: 16, sheet: 24, pill: 999 } as const;

/** The one left edge: every screen's text and cards start here. */
export const GUTTER = 20;

/** 4pt grid. */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 48 } as const;

/** Minimum touch target. */
export const HIT = 44;

/** One spring language for the whole app: quick, settled, barely any overshoot. */
export const spring = {
  page: { mass: 1, stiffness: 340, damping: 36 },
  scene: { mass: 1, stiffness: 210, damping: 28 },
  pop: { mass: 1, stiffness: 420, damping: 26 },
  sheet: { mass: 1, stiffness: 380, damping: 40 },
  /** Text and rows arriving: settled, no visible overshoot. */
  rise: { mass: 1, stiffness: 260, damping: 30 },
  /** A stamp meeting paper: stiff and quick, a hair of give on contact. */
  land: { mass: 1, stiffness: 600, damping: 38 },
  /** A small mark dropping into its place (the coral dot). */
  settle: { mass: 1, stiffness: 480, damping: 30 },
  /** Liquid glass moving between places: quick, with a little wobble. */
  liquid: { mass: 1, stiffness: 320, damping: 22 },
} as const;
