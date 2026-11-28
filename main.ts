// Lullock hand-in program (Node 22, standard library only, CommonJS).
// Copies game/ and screenshots/ to /output and writes the judge's dossier.json
// with make.fun's unchanged vendored library, under the scorer's own caps.
const fs = require('node:fs');
const path = require('node:path');
const { buildDossier, DossierError } = require('./vendor/makefun-game.ts');

// Lullock hands in a static game with no build step.
const here = __dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// These caps mirror the grader's gate.json; text_max_bytes shapes the dossier bytes.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(here, 'game'), path.join(out, 'game'), { recursive: true });
fs.mkdirSync(path.join(out, 'screenshots'), { recursive: true });
fs.cpSync(path.join(here, 'screenshots'), path.join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, caps);
  fs.writeFileSync(path.join(out, 'dossier.json'), dossier);
  console.log('dossier.json written:', dossier.length, 'bytes');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('buildDossier refused the entry:', err.message);
  process.exitCode = 1;
}
