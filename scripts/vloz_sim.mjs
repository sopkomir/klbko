// Vloží scripts/sim-src.js (simulácie) a scripts/zvuk-src.js (zvuky) do public/studio.js medzi značky.
// Spustenie: node scripts/vloz_sim.mjs
import fs from 'node:fs';
const f = 'public/studio.js';
let s = fs.readFileSync(f, 'utf8');
for (const [name, file] of [['SIM', 'scripts/sim-src.js'], ['ZVUK', 'scripts/zvuk-src.js']]) {
  const A = `/* ==== ${name} START ==== */`, B = `/* ==== ${name} END ==== */`, src = fs.readFileSync(file, 'utf8');
  if (!s.includes(A)) s = s.replace('/* ==== SIM START ==== */', `${A}\n${B}\n/* ==== SIM START ==== */`);
  s = s.slice(0, s.indexOf(A) + A.length) + '\n' + src + '\n' + s.slice(s.indexOf(B));
  console.log('ok', name, src.length);
}
fs.writeFileSync(f, s);
