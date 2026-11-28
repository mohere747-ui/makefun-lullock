# Lullock

[![make.fun badge](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![make.fun rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/mohere747-ui/makefun-lullock/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![make.fun reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/mohere747-ui/makefun-lullock/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

A bedtime puzzle for one quiet session. Turn each of four rings, one notch at a
time, until its moon bead rests under the still star. Every ring that settles
lets a little light and sound go. When all four rest, the app closes with three
slow breaths. There is no score, no timer, no fail state and no rush.

## Open it

Serve the `game/` folder with any static server and open `index.html` in desktop
Chrome. For example:

```
node serve.ts
# then open http://localhost:8080
```

No install, no build step and no network request: every file the game loads is
inside `game/`, and all sound is synthesised in the browser.

## Files

- `game/src/palette.js` — the colours, light ladder and easing curves.
- `game/src/stars.js` — the night sky, its halo and slow stars.
- `game/src/rings.js` — the four-ring puzzle and the still star.
- `game/src/moon.js` — the crescent at the centre.
- `game/src/breath.js` — the closing inhale / exhale cue.
- `game/src/audio.js` — the quiet drone, chime and breath tone.
- `game/src/input.js` — mouse and keyboard controls.
- `game/src/shots.js` — deterministic scenes used for the screenshots.
- `game/src/main.js` — the frame loop and session state.
- `main.ts` — hands `game/` and `screenshots/` to the grader as `dossier.json`.

Controls: click a ring (shift-click or right-click turns the other way), arrow
keys choose a ring, space turns it, and `R` starts a new session.

License: MIT. See `LICENSE`.