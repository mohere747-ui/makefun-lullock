// Deterministic screenshot scenes. Each ?shot= value freezes one honest moment
// of the real game so the maker can take real renders of its own code.

import { STEP } from './rings.js';

export const SHOTS = {
  begin: { settled: 0, phase: 'play', offsets: [2, -1, 3, -2], breathT: 0 },
  dimming: { settled: 2, phase: 'play', offsets: [null, null, 2, -1], breathT: 0 },
  breathing: { settled: 4, phase: 'breath', offsets: [null, null, null, null], breathT: 2 },
  breathout: { settled: 4, phase: 'breath', offsets: [null, null, null, null], breathT: 9 },
  rest: { settled: 4, phase: 'rest', offsets: [null, null, null, null], breathT: 0 },
};

export function applyShot(rings, name) {
  const s = SHOTS[name];
  if (!s) return null;
  rings.forEach((ring, i) => {
    if (i < s.settled) {
      ring.steps = -ring.mark;
      ring.settleGlow = 1;
    } else {
      ring.steps = -ring.mark + s.offsets[i];
      ring.settleGlow = 0;
    }
    ring.target = ring.steps * STEP;
    ring.angle = ring.target;
  });
  return s;
}
