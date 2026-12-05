import * as React from "react";
import { View } from "react-native";
import { useTheme } from "../theme";
import type { GlassProps } from "./glass";

export type { GlassProps, GlassVariant } from "./glass";

/**
 * Liquid glass in the browser, in five layers: frost (backdrop blur and
 * saturation over a light tint), refraction (an SVG displacement map in the
 * backdrop filter bends what is behind along the rim, like a thick lens),
 * dispersion (the three colour channels bend by slightly different amounts),
 * light (inset highlights and a 1px rim whose bright side faces the pointer)
 * and lift (a long, soft shadow).
 *
 * The blur sits on the glass layer's ::before, never on an ancestor of other
 * glass, so glass inside glass still sees the page. Refraction is Chromium
 * only: Safari and Firefox ignore a backdrop filter that contains url(), so the
 * plain frosted blur is the base rule and the bent version is added under
 * `.lg-on` once the browser is known to support it. Reduced transparency gets
 * a solid surface.
 */

/** No system material in the browser. */
export function hasLiquidGlass() {
  return false;
}

const CSS = `
.lg-glass{position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:inherit}
.lg-glass::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
  background:
    radial-gradient(circle 150px at var(--mx,30%) var(--my,-60%), var(--shine), transparent 70%),
    linear-gradient(180deg, var(--sheen), rgba(255,255,255,0) 55%),
    var(--tint);
  -webkit-backdrop-filter:blur(var(--blur)) saturate(var(--sat));
          backdrop-filter:blur(var(--blur)) saturate(var(--sat));
  box-shadow:
    inset 0 1px 0 var(--e1),
    inset 1px 0 0 var(--e4),
    inset 0 -1px 0 var(--e4),
    inset 0 12px 16px -14px var(--e2),
    inset 0 -14px 22px -16px var(--e3),
    inset 3px 4px 8px -5px var(--e4),
    var(--drop);
}
.lg-on .lg-glass[data-bend]::before{
  -webkit-backdrop-filter:blur(var(--blur)) var(--lg,) saturate(var(--sat));
          backdrop-filter:blur(var(--blur)) var(--lg,) saturate(var(--sat));
}
.lg-glass::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:1px;opacity:var(--rim);
  background:conic-gradient(from var(--ang,315deg),
    rgba(255,255,255,.98) 0deg, rgba(255,255,255,.3) 55deg, rgba(255,255,255,.08) 115deg,
    rgba(255,255,255,.65) 180deg,
    rgba(255,255,255,.08) 245deg, rgba(255,255,255,.3) 305deg, rgba(255,255,255,.98) 360deg);
  -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;
          mask:linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.lg-solid{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
@media (prefers-reduced-transparency:reduce){
  .lg-glass::before,.lg-on .lg-glass[data-bend]::before{-webkit-backdrop-filter:none;backdrop-filter:none;background:var(--solid)}
}`;

type Vars = Record<string, string>;

/** The glass's tint, light and shadow, per theme and variant. */
function varsFor(dark: boolean, clear: boolean, shadow: boolean): Vars {
  if (clear)
    return {
      "--tint": "rgba(28,27,34,.22)",
      "--sheen": "rgba(255,255,255,.14)",
      "--shine": "rgba(255,255,255,.22)",
      "--blur": "10px",
      "--sat": "1.6",
      "--e1": "rgba(255,255,255,.55)",
      "--e2": "rgba(255,255,255,.35)",
      "--e3": "rgba(255,255,255,.22)",
      "--e4": "rgba(255,255,255,.16)",
      "--rim": ".7",
      "--drop": "0 6px 16px -8px rgba(0,0,0,.35)",
      "--solid": "rgba(20,19,17,.72)",
    };
  if (dark)
    return {
      "--tint": "rgba(38,35,31,.52)",
      "--sheen": "rgba(255,255,255,.07)",
      "--shine": "rgba(255,255,255,.12)",
      "--blur": "16px",
      "--sat": "1.6",
      "--e1": "rgba(255,255,255,.34)",
      "--e2": "rgba(255,255,255,.16)",
      "--e3": "rgba(255,255,255,.1)",
      "--e4": "rgba(255,255,255,.08)",
      "--rim": ".45",
      "--drop": shadow ? "0 18px 36px -12px rgba(0,0,0,.6), 0 3px 10px rgba(0,0,0,.3)" : "none",
      "--solid": "rgb(30,28,25)",
    };
  return {
    "--tint": "rgba(255,255,255,.56)",
    "--sheen": "rgba(255,255,255,.3)",
    "--shine": "rgba(255,255,255,.4)",
    "--blur": "14px",
    "--sat": "1.8",
    "--e1": "rgba(255,255,255,.95)",
    "--e2": "rgba(255,255,255,.9)",
    "--e3": "rgba(255,255,255,.75)",
    "--e4": "rgba(255,255,255,.45)",
    "--rim": "1",
    "--drop": shadow ? "0 18px 36px -12px rgba(74,58,44,.3), 0 3px 10px rgba(74,58,44,.1)" : "none",
    "--solid": "rgb(251,249,246)",
  };
}

// ——— Refraction (Chromium) ———

const NS = "http://www.w3.org/2000/svg";
let setup: { on: boolean; defs: SVGDefsElement | null } | null = null;
let uid = 0;
const lit = new Set<HTMLElement>();

/** Injects the stylesheet and, where the browser can bend a backdrop, the filter defs and the pointer light. */
function ensureSetup() {
  if (setup || typeof document === "undefined") return setup;
  const style = document.createElement("style");
  style.setAttribute("data-liquid-glass", "");
  style.textContent = CSS;
  document.head.appendChild(style);
  const ua = navigator.userAgent;
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands ?? [];
  const chromium = brands.some((b) => /Chromium/.test(b.brand)) || (/\bChrome\/\d+/.test(ua) && !/Firefox|FxiOS|CriOS|EdgiOS/.test(ua));
  const reduced = window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches ?? false;
  const on = chromium && !reduced;
  let defs: SVGDefsElement | null = null;
  if (on) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    defs = document.createElementNS(NS, "defs");
    svg.appendChild(defs);
    document.body.appendChild(svg);
    document.documentElement.classList.add("lg-on");
  }
  // The rim's bright side and the glare follow a mouse or trackpad (touch has no hover).
  let mx = 0;
  let my = 0;
  let raf = 0;
  const light = () => {
    raf = 0;
    for (const el of lit) {
      const b = el.getBoundingClientRect();
      if (!b.width) continue;
      el.style.setProperty("--mx", `${(mx - b.left).toFixed(0)}px`);
      el.style.setProperty("--my", `${(my - b.top).toFixed(0)}px`);
      el.style.setProperty("--ang", `${((Math.atan2(my - (b.top + b.height / 2), mx - (b.left + b.width / 2)) * 180) / Math.PI + 90).toFixed(1)}deg`);
    }
  };
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(light);
    },
    { passive: true },
  );
  setup = { on, defs };
  return setup;
}

/** Red is the x shift and green the y shift (128 is none); pixels near the rim sample inward, toward the centre. */
function displacementMap(w: number, h: number, r: number, bezel: number, exp: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const hw = w / 2;
  const hh = h / 2;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const ax = Math.abs(px);
      const ay = Math.abs(py);
      const qx = ax - (hw - r);
      const qy = ay - (hh - r);
      let dist: number;
      let nx: number;
      let ny: number;
      if (qx > 0 && qy > 0) {
        const L = Math.hypot(qx, qy) || 1;
        dist = r - L;
        nx = qx / L;
        ny = qy / L;
      } else if (qx > qy) {
        dist = hw - ax;
        nx = 1;
        ny = 0;
      } else {
        dist = hh - ay;
        nx = 0;
        ny = 1;
      }
      nx *= px < 0 ? -1 : 1;
      ny *= py < 0 ? -1 : 1;
      const m = dist < bezel ? Math.pow(1 - Math.max(0, dist) / bezel, exp) : 0;
      const i = (y * w + x) * 4;
      d[i] = 128 - nx * m * 127;
      d[i + 1] = 128 - ny * m * 127;
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

const channel = (n: string, row: string) =>
  `<feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>` + `<feColorMatrix in="d${n}" type="matrix" values="${row}" result="${n}"/>`;

/** Builds (and rebuilds on resize) the element's own displacement filter, sized to it and its corners. */
function useRefraction(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean, strength: number, dispersion: number) {
  React.useEffect(() => {
    const el = ref.current;
    const s = ensureSetup();
    if (!el) return;
    lit.add(el);
    if (!enabled || !s?.on || !s.defs) return () => void lit.delete(el);
    const defs = s.defs;
    const filter = document.createElementNS(NS, "filter");
    filter.id = `lg-${++uid}`;
    filter.setAttribute("color-interpolation-filters", "sRGB");
    filter.setAttribute("filterUnits", "userSpaceOnUse");
    filter.setAttribute("primitiveUnits", "userSpaceOnUse");
    filter.innerHTML =
      '<feImage result="map" preserveAspectRatio="none"/>' +
      channel("r", "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0") +
      channel("g", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0") +
      channel("b", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0") +
      '<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>';
    defs.appendChild(filter);
    el.style.setProperty("--lg", `url(#${filter.id})`);
    const maps = [...filter.querySelectorAll("feDisplacementMap")];
    let key = "";
    const build = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const k = `${w}x${h}r${r}`;
      if (k === key) return;
      key = k;
      const bezel = Math.min(Math.max(r, 14) * 1.15, Math.min(w, h) / 2);
      const img = filter.firstChild as SVGFEImageElement;
      for (const [a, v] of [
        ["x", 0],
        ["y", 0],
        ["width", w],
        ["height", h],
      ] as const) {
        filter.setAttribute(a, String(v));
        img.setAttribute(a, String(v));
      }
      img.setAttribute("href", displacementMap(w, h, r, bezel, 2.4));
      const sc = strength * Math.min(1, bezel / 30);
      const kk = (dispersion / 100) * 0.38;
      maps[0]?.setAttribute("scale", (sc * (1 + kk)).toFixed(1));
      maps[1]?.setAttribute("scale", sc.toFixed(1));
      maps[2]?.setAttribute("scale", (sc * (1 - kk)).toFixed(1));
    };
    const ro = new ResizeObserver(build);
    ro.observe(el);
    build();
    return () => {
      ro.disconnect();
      filter.remove();
      lit.delete(el);
    };
  }, [ref, enabled, strength, dispersion]);
}

export function GlassSurface({ children, radius = 999, variant = "regular", shadow = true, style, interactive: _interactive, ...rest }: GlassProps) {
  const { dark, reduceTransparency } = useTheme();
  const ref = React.useRef<HTMLDivElement>(null);
  const clear = variant === "clear";
  const vars = React.useMemo(() => varsFor(dark, clear, shadow), [dark, clear, shadow]);
  React.useState(ensureSetup);
  useRefraction(ref, !reduceTransparency, clear ? 34 : 64, clear ? 25 : 40);
  return (
    <View {...rest} style={[{ borderRadius: radius }, style]}>
      {reduceTransparency ? (
        <div aria-hidden className="lg-solid" style={{ background: vars["--solid"], border: `1px solid ${dark || clear ? "rgba(255,255,255,.12)" : "rgba(28,27,34,.1)"}` }} />
      ) : (
        <div aria-hidden ref={ref} className="lg-glass" data-bend="" style={vars as React.CSSProperties} />
      )}
      {children}
    </View>
  );
}
