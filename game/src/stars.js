// The night sky behind the puzzle: a quiet gradient, a soft halo and slow stars.
// One job: draw the background and let it grow darker as the session settles.

import { NIGHT_TOP, NIGHT_BOTTOM, MOON, rgba, mix, seededRandom, smooth } from './palette.js';

const rand = seededRandom(20261128);
export const STARS = Array.from({ length: 96 }, () => ({
  x: rand(),
  y: rand() * 0.86,
  r: 0.5 + rand() * 1.25,
  phase: rand() * 6.283,
}));

export function drawSky(ctx, w, h, light, time, breath) {
  const top = mix(NIGHT_BOTTOM, NIGHT_TOP, light);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, rgba(top, 1));
  grad.addColorStop(1, rgba(NIGHT_BOTTOM, 1));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // A soft pool of moonlight behind the rings, fading with each settled ring.
  const cx = w / 2;
  const cy = h / 2;
  const haloR = Math.min(w, h) * (0.52 + 0.05 * breath);
  const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, haloR);
  halo.addColorStop(0, rgba(MOON, 0.1 * light + 0.015 * breath));
  halo.addColorStop(0.55, rgba(MOON, 0.035 * light));
  halo.addColorStop(1, rgba(MOON, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Stars brighten as the light goes down; they never twinkle quickly.
  for (const s of STARS) {
    const twinkle = 0.6 + 0.4 * Math.sin(time * 0.35 + s.phase);
    const a = (0.16 + 0.5 * (1 - light)) * twinkle;
    ctx.fillStyle = rgba(MOON, a);
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, 6.283);
    ctx.fill();
  }
}

export function drawHorizon(ctx, w, h, light) {
  const glow = ctx.createLinearGradient(0, h * 0.74, 0, h);
  glow.addColorStop(0, rgba([70, 84, 130], 0));
  glow.addColorStop(1, rgba([52, 64, 106], 0.16 * light));
  ctx.fillStyle = glow;
  ctx.fillRect(0, h * 0.74, w, h * 0.26);
}
