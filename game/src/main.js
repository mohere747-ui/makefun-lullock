// Lullock — one slow rotating puzzle that dims and quiets, then closes on a
// short breathing cue. No score, no timer, no fail state, no fast action.
// This file only ties the other modules together and drives the frame loop.

import { MOON, rgba, LIGHTS } from './palette.js';
import { drawSky, drawHorizon } from './stars.js';
import { createRings, turnRing, advanceRings, settledCount, drawRings } from './rings.js';
import { drawMoon } from './moon.js';
import { breathAt, drawBreath, drawRest } from './breath.js';
import { startAudio, setHush, chime, breathTone } from './audio.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const query = new URLSearchParams(location.search);
const shotName = query.get('shot');

let W = 0;
let H = 0;
let dpr = 1;

function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);

let rings = createRings();
let selected = 0;
let phase = 'play';
let breathT = 0;
let elapsed = 0;
let lastBreathPhase = '';
let shotInfo = null;

if (shotName) {
  shotInfo = applyShot(rings, shotName);
  if (shotInfo) {
    phase = shotInfo.phase;
    breathT = shotInfo.breathT;
  }
}

function say(text) {
  if (status) status.textContent = text;
}

function onGesture() {
  startAudio();
}

function onTurn(i, dir) {
  if (phase !== 'play') return;
  if (!turnRing(rings[i], dir)) return;
  const n = settledCount(rings);
  setHush(n, rings.length);
  chime();
  say(n === rings.length ? 'All rings at rest. A breath is beginning.' : `${n} of ${rings.length} rings at rest.`);
  if (n === rings.length) {
    phase = 'breath';
    breathT = 0;
    breathTone(true);
  }
}

function onRestart() {
  rings = createRings();
  selected = 0;
  phase = 'play';
  breathT = 0;
  lastBreathPhase = '';
  setHush(0, 4);
  say('A new session begins.');
}

attachInput(canvas, {
  onGesture,
  onTurn,
  onSelect: (i) => { selected = i; },
  onRestart,
  selected: () => selected,
});

function drawWords(light) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (shotName === 'begin') {
    ctx.fillStyle = rgba(MOON, 0.9 * light + 0.08);
    ctx.font = '600 54px Georgia, serif';
    ctx.fillText('Lullock', W / 2, 60);
    ctx.fillStyle = rgba(MOON, 0.48 * light + 0.1);
    ctx.font = '400 19px Georgia, serif';
    ctx.fillText('turn the rings, let the day go', W / 2, 96);
    ctx.fillStyle = rgba(MOON, 0.3 * light + 0.08);
    ctx.font = '400 16px Georgia, serif';
    ctx.fillText('click a ring to turn it   ·   arrow keys choose   ·   space turns', W / 2, H - 42);
  } else if (shotName === 'dimming') {
    ctx.fillStyle = rgba(MOON, 0.7 * light + 0.12);
    ctx.font = '500 48px Georgia, serif';
    ctx.fillText('the light is softening', W / 2, 62);
  } else if (!shotName) {
    ctx.fillStyle = rgba(MOON, 0.3 * light + 0.08);
    ctx.font = '500 20px Georgia, serif';
    ctx.fillText('Lullock', 34, 40);
    ctx.textAlign = 'left';
    ctx.font = '400 15px Georgia, serif';
    ctx.fillText('turn the rings  ·  space  ·  R restarts', 34, H - 38);
  }
}

function render(dt) {
  elapsed += dt;
  advanceRings(rings, dt);

  const n = settledCount(rings);
  const light = LIGHTS[n];
  const cx = W / 2;
  const cy = H * 0.52;

  let breath = { expand: 0, label: '' };
  if (phase === 'breath') {
    breathT += dt;
    breath = breathAt(breathT);
    if (breath.done) {
      phase = 'rest';
      say('Rest well.');
    } else if (breath.phase !== lastBreathPhase) {
      lastBreathPhase = breath.phase;
      breathTone(breath.phase === 'in');
    }
  }

  drawSky(ctx, W, H, light, elapsed, breath.expand);
  drawHorizon(ctx, W, H, light);
  drawRings(ctx, cx, cy, rings, light, selected);
  drawMoon(ctx, cx, cy, 44, light, breath.expand);
  if (phase === 'breath' || (shotName === 'breathing' && phase === 'breath')) {
    drawBreath(ctx, cx, cy, light, breath);
  }
  if (phase === 'rest') {
    drawRest(ctx, W, H, cx, cy, light);
  }
  drawWords(light);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  render(dt);
  requestAnimationFrame(loop);
}

if (shotName) {
  render(0);
} else {
  requestAnimationFrame(loop);
}
