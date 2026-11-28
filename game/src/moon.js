// The small crescent at the centre of the mandala. It watches over the session
// and follows the breath with a barely perceptible swell.

import { MOON, NIGHT_BOTTOM, NIGHT_TOP, mix, rgba, smooth } from './palette.js';

export function drawMoon(ctx, cx, cy, radius, light, breath) {
  const r = radius * (1 + 0.035 * breath);
  const shade = mix(NIGHT_BOTTOM, NIGHT_TOP, light);

  const halo = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 3.4);
  halo.addColorStop(0, rgba(MOON, 0.16 * light + 0.05 * breath));
  halo.addColorStop(1, rgba(MOON, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 3.4, 0, 6.283);
  ctx.fill();

  const disc = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  disc.addColorStop(0, rgba(MOON, 0.9 * light + 0.1));
  disc.addColorStop(1, rgba(MOON, 0.72 * light + 0.06));
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, 6.283);
  ctx.fill();

  // Carve the crescent with a circle shifted toward the light.
  ctx.fillStyle = rgba(shade, 1);
  ctx.beginPath();
  ctx.arc(cx + r * 0.52, cy - r * 0.2, r * 0.94, 0, 6.283);
  ctx.fill();

  ctx.strokeStyle = rgba(MOON, 0.22 * light);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.5, 0, 6.283);
  ctx.stroke();
  void smooth;
}
