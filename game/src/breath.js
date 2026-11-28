// The closing cue: three slow breaths, four seconds in and six seconds out.
// One job: hold the breath state and draw the halo and its large, calm label.

import { MOON, ACCENT, rgba, smooth } from './palette.js';

export const INHALE = 4;
export const EXHALE = 6;
export const CYCLES = 3;

export function breathAt(t) {
  const cycle = INHALE + EXHALE;
  const n = Math.floor(t / cycle);
  if (n >= CYCLES) return { done: true, phase: 'rest', expand: 0, label: '' };
  const p = t - n * cycle;
  if (p < INHALE) {
    return { done: false, phase: 'in', expand: smooth(p / INHALE), label: 'Breathe in' };
  }
  return { done: false, phase: 'out', expand: 1 - smooth((p - INHALE) / EXHALE), label: 'Breathe out' };
}

export function drawBreath(ctx, cx, cy, light, b) {
  const r = 78 + 120 * b.expand;

  const glow = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r * 1.45);
  glow.addColorStop(0, rgba(ACCENT, 0.2 * light + 0.1));
  glow.addColorStop(0.6, rgba(MOON, 0.13 * light + 0.05));
  glow.addColorStop(1, rgba(MOON, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.45, 0, 6.283);
  ctx.fill();

  ctx.strokeStyle = rgba(MOON, 0.42 + 0.28 * b.expand);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, 6.283);
  ctx.stroke();
  ctx.strokeStyle = rgba(ACCENT, 0.18 + 0.12 * b.expand);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.82, 0, 6.283);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(MOON, 0.82 + 0.14 * light);
  ctx.font = '600 46px Georgia, serif';
  ctx.fillText(b.label, cx, cy + 224);
  ctx.fillStyle = rgba(MOON, 0.4 * light + 0.2);
  ctx.font = '400 20px Georgia, serif';
  ctx.fillText('follow the light', cx, cy + 266);
}

export function drawRest(ctx, w, h, cx, cy, light) {
  const veil = ctx.createLinearGradient(0, 0, 0, h);
  veil.addColorStop(0, rgba([5, 7, 17], 0.1));
  veil.addColorStop(1, rgba([5, 7, 17], 0.55));
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, w, h);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(MOON, 0.86);
  ctx.font = '600 74px Georgia, serif';
  ctx.fillText('Rest well.', cx, cy + 8);
  ctx.fillStyle = rgba(MOON, 0.42);
  ctx.font = '400 20px Georgia, serif';
  ctx.fillText('Press R to begin again', cx, cy + 70);
  void light;
}
