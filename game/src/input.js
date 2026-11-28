// Mouse and keyboard for Lullock: pick a ring, turn it one notch, begin again.

import { RADII, NOTCHES, STEP } from './rings.js';

export function nearestRing(dx, dy) {
  const d = Math.sqrt(dx * dx + dy * dy);
  let best = 0;
  let gap = Infinity;
  for (let i = 0; i < RADII.length; i++) {
    const g = Math.abs(d - RADII[i]);
    if (g < gap) { gap = g; best = i; }
  }
  return best;
}

export function attachInput(canvas, api) {
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    api.onGesture();
    const box = canvas.getBoundingClientRect();
    const dx = e.clientX - box.left - box.width / 2;
    const dy = e.clientY - box.top - box.height * 0.52;
    const i = nearestRing(dx, dy);
    api.onSelect(i);
    api.onTurn(i, e.button === 2 || e.shiftKey ? -1 : 1);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') { api.onRestart(); return; }
    if (e.key === 'ArrowLeft') { api.onSelect((api.selected() + 3) % 4); e.preventDefault(); return; }
    if (e.key === 'ArrowRight') { api.onSelect((api.selected() + 1) % 4); e.preventDefault(); return; }
    if (e.key === ' ' || e.key === 'ArrowUp') { api.onGesture(); api.onTurn(api.selected(), 1); e.preventDefault(); return; }
    if (e.key === 'ArrowDown') { api.onGesture(); api.onTurn(api.selected(), -1); e.preventDefault(); }
  });
}

export function ringAtPointer(clientX, clientY, canvas, cx, cy) {
  const box = canvas.getBoundingClientRect();
  const dx = clientX - box.left - cx;
  const dy = clientY - box.top - cy;
  const i = nearestRing(dx, dy);
  return { index: i, angle: Math.atan2(dy, dx), step: STEP };
}
