/**
 * Picture clean-up before text recognition (D-094): even out shadow and grey
 * paper, and find how far the page is tilted. Greyscale pixels, one byte
 * each, row by row. Pure.
 */
export interface Gray {
  data: Uint8Array;
  width: number;
  height: number;
}

const SHRINK = 8;

/** Divide by the local paper colour, so a shadow or grey paper becomes white and the ink stays dark. */
export function evenOut({ data, width, height }: Gray): Gray {
  const w = Math.max(1, Math.ceil(width / SHRINK));
  const h = Math.max(1, Math.ceil(height / SHRINK));
  // The brightest pixel of each small block is paper, except inside large dark shapes.
  let paper = new Float32Array(w * h);
  for (let y = 0; y < height; y++) {
    const row = Math.floor(y / SHRINK) * w;
    for (let x = 0; x < width; x++) {
      const i = row + Math.floor(x / SHRINK);
      const v = data[y * width + x]!;
      if (v > paper[i]!) paper[i] = v;
    }
  }
  paper = spread(paper, w, h, 3, Math.max);
  for (let n = 0; n < 2; n++) paper = blur(paper, w, h, 5);

  const out = new Uint8Array(data.length);
  for (let y = 0; y < height; y++) {
    const fy = Math.min(h - 1, Math.max(0, (y + 0.5) / SHRINK - 0.5));
    const y0 = Math.floor(fy);
    const y1 = Math.min(h - 1, y0 + 1);
    const ty = fy - y0;
    for (let x = 0; x < width; x++) {
      const fx = Math.min(w - 1, Math.max(0, (x + 0.5) / SHRINK - 0.5));
      const x0 = Math.floor(fx);
      const x1 = Math.min(w - 1, x0 + 1);
      const tx = fx - x0;
      const top = paper[y0 * w + x0]! * (1 - tx) + paper[y0 * w + x1]! * tx;
      const low = paper[y1 * w + x0]! * (1 - tx) + paper[y1 * w + x1]! * tx;
      const p = Math.max(30, top * (1 - ty) + low * ty);
      out[y * width + x] = Math.min(255, (data[y * width + x]! / p) * 255);
    }
  }
  return { data: out, width, height };
}

/** The largest (or smallest) neighbour within r, rows then columns. */
function spread(src: Float32Array<ArrayBuffer>, w: number, h: number, r: number, pick: (a: number, b: number) => number): Float32Array<ArrayBuffer> {
  const pass = (from: Float32Array, along: number, across: number, at: (i: number, j: number) => number) => {
    const to = new Float32Array(from.length);
    for (let j = 0; j < across; j++)
      for (let i = 0; i < along; i++) {
        let v = from[at(i, j)]!;
        for (let k = Math.max(0, i - r); k <= Math.min(along - 1, i + r); k++) v = pick(v, from[at(k, j)]!);
        to[at(i, j)] = v;
      }
    return to;
  };
  return pass(pass(src, w, h, (i, j) => j * w + i), h, w, (i, j) => i * w + j);
}

/** A box blur of radius r, rows then columns. */
function blur(src: Float32Array<ArrayBuffer>, w: number, h: number, r: number): Float32Array<ArrayBuffer> {
  const pass = (from: Float32Array, along: number, across: number, at: (i: number, j: number) => number) => {
    const to = new Float32Array(from.length);
    for (let j = 0; j < across; j++)
      for (let i = 0; i < along; i++) {
        let sum = 0;
        let n = 0;
        for (let k = Math.max(0, i - r); k <= Math.min(along - 1, i + r); k++, n++) sum += from[at(k, j)]!;
        to[at(i, j)] = sum / n;
      }
    return to;
  };
  return pass(pass(src, w, h, (i, j) => j * w + i), h, w, (i, j) => i * w + j);
}

export const MAX_TILT = 6;

/**
 * How many degrees to turn the page so its lines are level (positive is
 * clockwise). Level lines make the ink pile up in some rows and leave others
 * empty, so the best angle has the sharpest change from row to row.
 */
export function tiltOf({ data, width, height }: Gray): number {
  // A quarter of the pixels is plenty.
  const step = Math.max(1, Math.round(width / 800));
  const xs: number[] = [];
  const ys: number[] = [];
  for (let y = 0; y < height; y += step)
    for (let x = 0; x < width; x += step)
      if (data[y * width + x]! < 128) {
        xs.push(x / step);
        ys.push(y / step);
      }
  const w = width / step;
  const h = height / step;
  // Hardly any ink, or mostly ink: nothing to go by.
  if (xs.length < 200 || xs.length > w * h * 0.5) return 0;
  const sharpness = (deg: number) => {
    const slope = Math.tan((deg * Math.PI) / 180);
    const pad = Math.ceil(Math.abs(slope) * w) + 2;
    const rows = new Float32Array(Math.ceil(h) + pad * 2);
    for (let i = 0; i < xs.length; i++) rows[Math.round(ys[i]! + xs[i]! * slope) + pad]!++;
    let sum = 0;
    for (let i = 1; i < rows.length; i++) sum += (rows[i]! - rows[i - 1]!) ** 2;
    return sum;
  };
  const best = (from: number, to: number, by: number) => {
    let angle = 0;
    let top = sharpness(0) * 1.02;
    for (let a = from; a <= to + 1e-9; a += by) {
      const s = sharpness(a);
      if (s > top) [top, angle] = [s, a];
    }
    return angle;
  };
  const rough = best(-MAX_TILT, MAX_TILT, 0.5);
  return Math.round(best(rough - 0.4, rough + 0.4, 0.1) * 10) / 10;
}
