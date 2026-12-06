"use client";
import * as React from "react";

/**
 * The live half of liquid glass (D-082). Every `.glass` and `.glass-box` element on the page gets:
 * - refraction and a faint rainbow fringe at its edges, from an SVG displacement
 *   map sized to it (Chromium only: other browsers ignore a backdrop-filter that
 *   contains url(), so they keep the plain frost from globals.css);
 * - a rim and glare that turn towards the pointer.
 * Glass added later (menus, dialogs) is picked up by a MutationObserver. Nothing
 * runs when the person asks for reduced transparency.
 */
const NS = "http://www.w3.org/2000/svg";
const REFRACTION = 46;
const DISPERSION = 32;

type GlassEl = HTMLElement & {
  _key?: string;
  _filter?: SVGFilterElement;
  _dm?: SVGFEDisplacementMapElement[];
};

/** Red = x shift, green = y shift, 128 = none. Edge pixels sample inward, so nothing reads outside the element. */
function displacementMap(w: number, h: number, r: number, bezel: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const hw = w / 2;
  const hh = h / 2;
  for (let y = 0; y < h; y++) {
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
        const l = Math.hypot(qx, qy) || 1;
        dist = r - l;
        nx = qx / l;
        ny = qy / l;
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
      const m = dist < bezel ? Math.pow(1 - Math.max(0, dist) / bezel, 2.4) : 0;
      const i = (y * w + x) * 4;
      d[i] = 128 - nx * m * 127;
      d[i + 1] = 128 - ny * m * 127;
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

const channel = (n: string, row: string) =>
  `<feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>` +
  `<feColorMatrix in="d${n}" type="matrix" values="${row}" result="${n}"/>`;

export function LiquidGlass() {
  const defsRef = React.useRef<SVGDefsElement>(null);

  React.useEffect(() => {
    const defs = defsRef.current;
    if (!defs) return;
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? [];
    const ua = navigator.userAgent;
    const chromium = brands.some((b) => /Chromium/.test(b.brand)) || (/\bChrome\/\d+/.test(ua) && !/Firefox|FxiOS|CriOS|Edg\/.*Mobile/.test(ua));
    const finePointer = matchMedia("(pointer: fine)").matches;
    let uid = 0;
    const tracked = new Set<GlassEl>();

    const build = (el: GlassEl) => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      // Very large surfaces aren't worth a map (and full-width bars don't need one).
      if (!w || !h || w * h > 600_000) return;
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const key = `${w}x${h}r${r}`;
      if (el._key === key) return;
      el._key = key;
      const bezel = Math.min(Math.max(r, 14) * 1.15, Math.min(w, h) / 2);
      if (!el._filter) {
        const f = document.createElementNS(NS, "filter") as SVGFilterElement;
        f.id = `lg-${++uid}`;
        f.setAttribute("color-interpolation-filters", "sRGB");
        f.setAttribute("filterUnits", "userSpaceOnUse");
        f.setAttribute("primitiveUnits", "userSpaceOnUse");
        f.innerHTML =
          '<feImage result="map" preserveAspectRatio="none"/>' +
          channel("r", "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0") +
          channel("g", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0") +
          channel("b", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0") +
          '<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>';
        defs.appendChild(f);
        el._filter = f;
        el._dm = [...f.querySelectorAll("feDisplacementMap")] as SVGFEDisplacementMapElement[];
        el.style.setProperty("--lg", `url(#${f.id})`);
      }
      const f = el._filter;
      const img = f.firstChild as SVGFEImageElement;
      for (const [k, v] of [["x", 0], ["y", 0], ["width", w], ["height", h]] as const) {
        f.setAttribute(k, String(v));
        img.setAttribute(k, String(v));
      }
      img.setAttribute("href", displacementMap(w, h, r, bezel));
      const s = REFRACTION * Math.min(1, bezel / 30);
      const k = (DISPERSION / 100) * 0.38;
      el._dm?.[0]?.setAttribute("scale", (s * (1 + k)).toFixed(1));
      el._dm?.[1]?.setAttribute("scale", s.toFixed(1));
      el._dm?.[2]?.setAttribute("scale", (s * (1 - k)).toFixed(1));
    };

    const ro = chromium ? new ResizeObserver((entries) => entries.forEach((e) => build(e.target as GlassEl))) : null;
    if (chromium) root.classList.add("lg-on");

    // Only touch an element once React has hydrated it: changing its style
    // attribute before that would be a hydration mismatch.
    const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
    let pending = false;
    const add = (el: GlassEl) => {
      if (tracked.has(el)) return;
      if (!hydrated(el)) {
        pending = true;
        return;
      }
      tracked.add(el);
      ro?.observe(el);
    };
    const drop = (el: GlassEl) => {
      tracked.delete(el);
      ro?.unobserve(el);
      el._filter?.remove();
      el._filter = undefined;
      el._key = undefined;
    };
    const scan = (node: ParentNode) => node.querySelectorAll<GlassEl>(".glass, .glass-box").forEach(add);
    // Streamed parts of the page hydrate later, so look again for a while.
    scan(document);
    let tries = 0;
    const retry = window.setInterval(() => {
      pending = false;
      scan(document);
      if (!pending || ++tries > 20) window.clearInterval(retry);
    }, 500);

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.classList.contains("glass") || n.classList.contains("glass-box")) add(n as GlassEl);
          scan(n);
        });
      }
      for (const el of tracked) if (!el.isConnected) drop(el);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // The rim and glare follow the pointer.
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    const light = () => {
      raf = 0;
      for (const el of tracked) {
        const b = el.getBoundingClientRect();
        if (!b.width) continue;
        el.style.setProperty("--mx", `${(mx - b.left).toFixed(0)}px`);
        el.style.setProperty("--my", `${(my - b.top).toFixed(0)}px`);
        const a = (Math.atan2(my - (b.top + b.height / 2), mx - (b.left + b.width / 2)) * 180) / Math.PI + 90;
        el.style.setProperty("--ang", `${a.toFixed(1)}deg`);
      }
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(light);
    };
    if (finePointer) addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.clearInterval(retry);
      mo.disconnect();
      ro?.disconnect();
      removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
      tracked.forEach(drop);
      root.classList.remove("lg-on");
    };
  }, []);

  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs ref={defsRef} />
    </svg>
  );
}
