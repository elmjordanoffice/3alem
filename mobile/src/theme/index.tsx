import * as React from "react";
import { AccessibilityInfo, Platform, useColorScheme } from "react-native";
import { kv } from "../lib/storage";
import { dark, light, type Colors } from "./tokens";

export * from "./tokens";
export { alpha, lift, type LiftKind } from "./lift";

/**
 * Font families, loaded in app/_layout.tsx. Weight lives in the family, never in fontWeight.
 * Reading and interface: Plus Jakarta Sans for Latin, Readex Pro for Arabic.
 * Headlines: a serif, Fraunces for Latin and Noto Naskh Arabic for Arabic, each at one
 * weight (set through `headType` in ui/text, never on the heading itself).
 */
export const fonts = {
  serif: "Fraunces_500Medium",
  serifArabic: "NotoNaskhArabic_700Bold",
  sans: {
    400: "PlusJakartaSans_400Regular",
    500: "PlusJakartaSans_500Medium",
    600: "PlusJakartaSans_600SemiBold",
    700: "PlusJakartaSans_700Bold",
    800: "PlusJakartaSans_800ExtraBold",
  },
  /** Readex Pro stops at 700, its heaviest. */
  arabic: { 400: "ReadexPro_400Regular", 500: "ReadexPro_500Medium", 600: "ReadexPro_600SemiBold", 700: "ReadexPro_700Bold", 800: "ReadexPro_700Bold" },
} as const;

export type Scheme = "light" | "dark";
/** The person's choice: follow the phone's setting, or always light or dark. */
export type SchemePref = Scheme | "system";

interface ThemeValue {
  c: Colors;
  dark: boolean;
  /** What the person chose (kept on the device). "system" follows the phone, and is the default. */
  pref: SchemePref;
  setPref: (p: SchemePref) => void;
  /** An explicit light or dark choice (the quick switches). */
  setScheme: (s: Scheme) => void;
  /** The "Larger text" accommodation: every size steps up. */
  largerText: boolean;
  setLargerText: (v: boolean) => void;
  reduceMotion: boolean;
  /** The system's "Reduce transparency": glass becomes a solid surface. */
  reduceTransparency: boolean;
  screenReader: boolean;
}

const ThemeContext = React.createContext<ThemeValue>({
  c: light,
  dark: false,
  pref: "system",
  setPref: () => undefined,
  setScheme: () => undefined,
  largerText: false,
  setLargerText: () => undefined,
  reduceMotion: false,
  reduceTransparency: false,
  screenReader: false,
});

const LARGER_KEY = "aalim:largerText";
const SCHEME_KEY = "aalim:scheme";

/** The person's own choice, read once before the first frame (see loadScheme) so a light pick never flashes dark. */
let storedPref: SchemePref | null = null;
let schemeRead: Promise<void> | null = null;

/** Reads the saved theme choice. The root layout waits for it alongside the fonts. */
export function loadScheme(): Promise<void> {
  schemeRead ??= kv.get<SchemePref>(SCHEME_KEY).then((v) => {
    storedPref = v === "light" || v === "dark" || v === "system" ? v : null;
  });
  return schemeRead;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // By default the app follows the phone's light or dark setting (live, as it changes); a phone that
  // reports neither gets Paper's light. An explicit choice wins.
  const system = useColorScheme();
  const [pref, setPrefState] = React.useState<SchemePref>(() => storedPref ?? "system");
  const scheme: Scheme = pref === "system" ? (system === "dark" ? "dark" : "light") : pref;
  const [largerText, setLarger] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [reduceTransparency, setReduceTransparency] = React.useState(false);
  const [screenReader, setScreenReader] = React.useState(false);

  React.useEffect(() => {
    void loadScheme().then(() => storedPref && setPrefState(storedPref));
    kv.get<boolean>(LARGER_KEY).then((v) => v && setLarger(true));
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion).catch(() => undefined);
    // A browser can't say (react-native-web always answers yes), so only the phones are asked.
    if (Platform.OS !== "web") AccessibilityInfo.isScreenReaderEnabled().then(setScreenReader).catch(() => undefined);
    const a = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    const b = AccessibilityInfo.addEventListener("screenReaderChanged", setScreenReader);
    // Reduce transparency: iOS reports it; browsers expose it as a media query; Android has no such setting.
    let stopTransparency = () => undefined as void;
    if (Platform.OS === "web") {
      const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-transparency: reduce)") : null;
      if (mq) {
        setReduceTransparency(mq.matches);
        const on = (e: MediaQueryListEvent) => setReduceTransparency(e.matches);
        mq.addEventListener?.("change", on);
        stopTransparency = () => mq.removeEventListener?.("change", on);
      }
    } else if (Platform.OS === "ios") {
      AccessibilityInfo.isReduceTransparencyEnabled().then(setReduceTransparency).catch(() => undefined);
      const t = AccessibilityInfo.addEventListener("reduceTransparencyChanged", setReduceTransparency);
      stopTransparency = () => t.remove();
    }
    return () => {
      a.remove();
      b.remove();
      stopTransparency();
    };
  }, []);

  const value = React.useMemo<ThemeValue>(
    () => ({
      c: scheme === "dark" ? dark : light,
      dark: scheme === "dark",
      pref,
      setPref: (p) => {
        storedPref = p;
        setPrefState(p);
        void kv.set(SCHEME_KEY, p);
      },
      setScheme: (s) => {
        storedPref = s;
        setPrefState(s);
        void kv.set(SCHEME_KEY, s);
      },
      largerText,
      setLargerText: (v) => {
        setLarger(v);
        void kv.set(LARGER_KEY, v);
      },
      reduceMotion,
      reduceTransparency,
      screenReader,
    }),
    [scheme, pref, largerText, reduceMotion, reduceTransparency, screenReader],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}

/** Renders its children in the dark theme whatever the person chose: for immersive, full-screen surfaces (Learn's stories). */
export function DarkTheme({ children }: { children: React.ReactNode }) {
  const v = React.useContext(ThemeContext);
  const value = React.useMemo<ThemeValue>(() => ({ ...v, c: dark, dark: true }), [v]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
