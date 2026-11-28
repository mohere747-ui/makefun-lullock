// Shared palette, easing and a small deterministic random source for Lullock.
// One job: give every other module the same calm colours and the same soft curves.

export const NIGHT_TOP = [40, 54, 108];
export const NIGHT_BOTTOM = [5, 7, 17];
export const MOON = [247, 233, 205];
export const RING = [154, 170, 216];
export const ACCENT = [131, 214, 199];

// One light level per settled ring: a slow, even glide from dusk to deep night.
export const LIGHTS = [1, 0.84, 0.68, 0.52, 0.36];

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function smooth(t) {
  t = clamp01(t);
  return t * t * (3 - 2 * t);
}

export function rgba(c, a) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

export function mix(a, b, t) {
  const k = smooth(t);
  return a.map((v, i) => Math.round(v + (b[i] - v) * k));
}

// A tiny seeded generator so the star field is the same on every render.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
