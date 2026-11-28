// All sound is synthesised in the browser: a soft drone that quiets as rings
// settle, one low chime on each rest, and a breath swell at the close.
// No files, no network, and nothing starts until the player's first gesture.

let ac = null;
let master = null;
let droneGain = null;
let started = false;

export function startAudio() {
  if (started) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    master = ac.createGain();
    master.gain.value = 0.5;
    master.connect(ac.destination);

    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    droneGain = ac.createGain();
    droneGain.gain.value = 0.055;
    filter.connect(droneGain);
    droneGain.connect(master);

    for (const f of [110, 164.81, 220.5]) {
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ac.createGain();
      g.gain.value = f === 110 ? 0.55 : 0.22;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    }
    started = true;
  } catch (e) {
    void e;
  }
}

export function setHush(settled, total) {
  if (!started || !ac || !droneGain) return;
  const level = 0.055 * (1 - 0.82 * (settled / total));
  droneGain.gain.setTargetAtTime(level, ac.currentTime, 1.2);
}

export function chime() {
  if (!started || !ac) return;
  try {
    const t = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(659.25, t);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 2.7);
  } catch (e) {
    void e;
  }
}

export function breathTone(inhale) {
  if (!started || !ac) return;
  try {
    const t = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(inhale ? 220 : 174.6, t);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 1.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (inhale ? 3.8 : 5.8));
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 6);
  } catch (e) {
    void e;
  }
}
