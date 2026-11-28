// The puzzle: four slow rings, each with one moon bead. Turn a ring until its
// bead rests under the still star at the top, then that ring settles for good.

import { RING, MOON, ACCENT, rgba, smooth } from './palette.js';

export const RADII = [98, 140, 182, 224];
export const NOTCHES = 6;
export const STEP = (Math.PI * 2) / NOTCHES;

// Where each bead starts, counted in notches clockwise from the still star.
const START_MARKS = [1, 5, 2, 4];

export function createRings() {
  return START_MARKS.map((mark) => ({ mark, steps: 0, angle: 0, target: 0, settleGlow: 0 }));
}

export function isSettled(ring) {
  return ((ring.mark + ring.steps) % NOTCHES + NOTCHES) % NOTCHES === 0;
}

export function settledCount(rings) {
  return rings.reduce((n, r) => n + (isSettled(r) ? 1 : 0), 0);
}

// One deliberate notch at a time. A settled ring no longer turns.
export function turnRing(ring, dir) {
  if (isSettled(ring)) return false;
  ring.steps += dir;
  ring.target = ring.steps * STEP;
  return true;
}

// The turn is eased over roughly a second and a half: never a snap.
export function advanceRings(rings, dt) {
  for (const r of rings) {
    const d = r.target - r.angle;
    r.angle += d * Math.min(1, dt * 1.8);
    r.settleGlow += ((isSettled(r) ? 1 : 0) - r.settleGlow) * Math.min(1, dt * 1.2);
  }
}

function drawBead(ctx, x, y, r, color, alpha) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  glow.addColorStop(0, rgba(color, alpha));
  glow.addColorStop(0.35, rgba(color, alpha * 0.35));
  glow.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = rgba(color, alpha);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.283);
  ctx.fill();
}

export function drawRings(ctx, cx, cy, rings, light, selected) {
  for (let i = rings.length - 1; i >= 0; i--) {
    const ring = rings[i];
    const radius = RADII[i];
    const settled = isSettled(ring);
    const chosen = i === selected;

    // Two faint grooves give each ring a little depth without any bright edges.
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = rgba(RING, (settled ? 0.2 : 0.13) * light + (chosen ? 0.16 : 0));
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 6.283);
    ctx.stroke();
    ctx.strokeStyle = rgba(RING, 0.05 * light);
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 7, 0, 6.283);
    ctx.stroke();

    // The notches are soft ticks, not a grid.
    for (let k = 0; k < NOTCHES; k++) {
      const a = -Math.PI / 2 + k * STEP;
      const x1 = cx + Math.cos(a) * (radius - 4);
      const y1 = cy + Math.sin(a) * (radius - 4);
      const x2 = cx + Math.cos(a) * (radius + 4);
      const y2 = cy + Math.sin(a) * (radius + 4);
      ctx.strokeStyle = rgba(RING, 0.18 * light + (chosen ? 0.1 : 0));
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // The bead: the one thing on a ring that brightens as it finds its rest.
    const a = -Math.PI / 2 + ring.mark * STEP + ring.angle;
    const bx = cx + Math.cos(a) * radius;
    const by = cy + Math.sin(a) * radius;
    const glow = 0.55 + 0.45 * smooth(ring.settleGlow);
    drawBead(ctx, bx, by, 5.2, settled ? ACCENT : MOON, glow * (0.55 + 0.45 * light));
  }

  // The still star at twelve o'clock, the same resting place for every ring.
  const sy = cy - RADII[RADII.length - 1] - 24;
  const star = ctx.createRadialGradient(cx, sy, 0, cx, sy, 22);
  star.addColorStop(0, rgba(MOON, 0.55 * light + 0.12));
  star.addColorStop(1, rgba(MOON, 0));
  ctx.fillStyle = star;
  ctx.beginPath();
  ctx.arc(cx, sy, 22, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = rgba(MOON, 0.85 * light + 0.1);
  ctx.beginPath();
  ctx.moveTo(cx, sy - 6);
  ctx.lineTo(cx + 5, sy);
  ctx.lineTo(cx, sy + 6);
  ctx.lineTo(cx - 5, sy);
  ctx.closePath();
  ctx.fill();
}
