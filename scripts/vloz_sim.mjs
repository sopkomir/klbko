// Vloží scripts/sim-src.js do public/studio.js medzi značky simulácií. Spustenie: node scripts/vloz_sim.mjs
import fs from 'node:fs';
const A = '/* ==== SIM START ==== */', B = '/* ==== SIM END ==== */';
const f = 'public/studio.js', src = fs.readFileSync('scripts/sim-src.js', 'utf8');
let s = fs.readFileSync(f, 'utf8');
if (!s.includes(A)) s = s.replace('const R={', `${A}\n${B}\nconst R={`);
s = s.slice(0, s.indexOf(A) + A.length) + '\n' + src + '\n' + s.slice(s.indexOf(B));
fs.writeFileSync(f, s);
console.log('ok', src.length);
