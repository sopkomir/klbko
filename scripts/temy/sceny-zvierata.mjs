// Scény so zvieratami z ilustrácií DBCLS (CC BY 4.0) a Servier Medical Art (CC BY 3.0), 10. 12.
import fs from 'node:fs';
import { svg, T, sky, rg, lg } from './sceny-pomocne.mjs';
const asset = n => fs.readFileSync(new URL('./kniznica/' + n, import.meta.url), 'utf8');
const r = Math.round;
// vloží ilustráciu so šírkou W (alebo výškou H) s ľavým horným rohom x0, y0; at() prepočíta bod zo súradníc ilustrácie
const put = (file, vw, vh, x0, y0, H, flip) => { const k = H / vh, w = r(vw * k);
  let src = asset(file).replace('<svg ', `<svg x="${r(x0)}" y="${r(y0)}" width="${w}" height="${r(H)}" `);
  if (flip) src = `<g transform="translate(${r(2 * x0 + w)} 0) scale(-1 1)">${src}</g>`;
  return { src, at: (x, y) => [r(flip ? x0 + w - x * k : x0 + x * k), r(y0 + y * k)] }; };
const pct = ([x, y]) => [r(x / 12 * 10) / 10, r(y / 6.4 * 10) / 10];
const scene = (base, pts, credit) => ({ svg: svg(base), pts, credit });
const CREDIT = 'Ilustrácie: DBCLS (CC BY 4.0), Servier Medical Art (CC BY 3.0), upravené';
const bob = (inner, dy, dur, dx = 0) => `<g>${inner}<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${dur}s" repeatCount="indefinite"/></g>`;

/* ---------- Bezstavovce ---------- */
const ant = put('dbcls-ant.svg', 1000, 1000, 60, 62, 480);
const spider = put('dbcls-common-house-spider.svg', 400, 500, 818, 40, 270);
const worm = put('dbcls-japanese-earthworm.svg', 400, 500, 520, 498, 170);
const snail = put('servier-slimak.svg', 527.546, 256.29, 610, 448, 78);
const bee = put('dbcls-western-honey-bee.svg', 1000, 1000, 640, 20, 130);
const [sx, sy] = spider.at(240, 200);
const lead = ([x1, y1], x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#6d5a8e" stroke-width="2.500" stroke-dasharray="6 6" fill="none"/><circle cx="${x1}" cy="${y1}" r="6" fill="#fff" stroke="#6d5a8e" stroke-width="3"/>`;
const half = t => r(t.length * 4.1 + 24);
const AL = [['Hlava hmyzu', 225, 150], ['Hruď hmyzu', 340, 285], ['Bruško', 690, 420]];
const antLeads = AL.map(([n, sy2, ly]) => lead(ant.at(500, sy2), 590, ly)).join('');
const bez = sky('#eaf5fb', '#f7fbf2', 'bz0') + `<defs>${lg('bz1', '#8a6a4a', '#6b4f36')}${rg('bz2', '#ffffff', '#eef4ea')}</defs>`
  + `<path d="M0 520Q300 505 600 518T1200 512V640H0z" fill="url(#bz1)"/><path d="M0 520Q300 505 600 518T1200 512" fill="none" stroke="#7cb342" stroke-width="14"/>`
  + `<g fill="#5d4330" opacity=".5"><ellipse cx="120" cy="590" rx="16" ry="7"/><ellipse cx="520" cy="610" rx="12" ry="6"/><ellipse cx="760" cy="580" rx="14" ry="6"/><ellipse cx="1150" cy="600" rx="10" ry="5"/></g>`
  + `<circle cx="300" cy="300" r="262" fill="url(#bz2)" stroke="#c9d8bd" stroke-width="6"/><circle cx="300" cy="300" r="262" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`
  + ant.src
  + `<path d="M${sx} 0V${sy - 40}" stroke="#9e9e9e" stroke-width="2"/>` + bob(spider.src, 18, 4)
  + snail.src + worm.src + bob(bee.src, -14, 1.6, 10) + antLeads;
const bezPts = { ...Object.fromEntries(AL.map(([n, , ly]) => [n, pct([590 + half(n), ly])])), Pavúk: pct([sx, sy]), Dážďovka: pct(worm.at(230, 330)) };

/* ---------- Stavovce ---------- */
const carp = put('dbcls-common-carp.svg', 400, 500, 137, 390, 250);
const frog = put('dbcls-african-clawed-frog.svg', 400, 400, 440, 372, 150);
const liz = put('dbcls-lizard-reptile-anole.svg', 400, 500, 640, 292, 300);
const crow = put('dbcls-crow.svg', 400, 500, 860, -14, 330, true);
const mouse = put('dbcls-mouse.svg', 400, 400, 900, 332, 240);
const stav = sky('#dff1fb', '#f4faef', 'sv0') + `<defs>${lg('sv1', '#9ccc65', '#7cb342')}${lg('sv2', '#81d4fa', '#29b6f6')}</defs>`
  + `<path d="M0 390Q260 360 600 385T1200 370V640H0z" fill="url(#sv1)"/>`
  + `<ellipse cx="240" cy="520" rx="250" ry="98" fill="url(#sv2)"/><ellipse cx="240" cy="520" rx="250" ry="98" fill="none" stroke="#e1f5fe" stroke-width="5"/>`
  + `<g stroke="#e1f5fe" stroke-width="3" fill="none" opacity=".8"><path d="M120 470q20 -8 40 0"><animate attributeName="d" values="M120 470q20 -8 40 0;M116 470q24 -10 48 0;M120 470q20 -8 40 0" dur="3s" repeatCount="indefinite"/></path><path d="M330 560q20 -8 40 0"/></g>`
  + bob(carp.src, 0, 4, 22)
  + `<path d="M1170 640V120" stroke="#795548" stroke-width="40"/><circle cx="1170" cy="80" r="90" fill="#7cb342"/><circle cx="1110" cy="120" r="60" fill="#8bc34a"/>`
  + `<path d="M1200 210Q1050 236 900 250" stroke="#6d4c41" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M1080 226q20 -30 50 -30M980 242q10 -26 36 -32" stroke="#6d4c41" stroke-width="7" stroke-linecap="round" fill="none"/>`
  + `<g fill="#66bb6a"><ellipse cx="1130" cy="190" rx="26" ry="12" transform="rotate(-20 1130 190)"/><ellipse cx="1012" cy="206" rx="22" ry="10" transform="rotate(-30 1012 206)"/></g>`
  + crow.src
  + `<ellipse cx="752" cy="510" rx="120" ry="30" fill="#8d8d8d"/><ellipse cx="742" cy="500" rx="110" ry="24" fill="#bdbdbd"/><ellipse cx="715" cy="494" rx="50" ry="8" fill="#e0e0e0"/>`
  + liz.src + frog.src + mouse.src
  + `<g fill="#689f38">${[[560, 600], [890, 610], [1160, 600], [420, 420], [800, 420]].map(([x, y]) => `<path d="M${x - 14} ${y}L${x - 8} ${y - 26}L${x - 2} ${y}L${x + 3} ${y - 34}L${x + 8} ${y}L${x + 14} ${y - 22}L${x + 18} ${y}z"/>`).join('')}</g>`;
const stavPts = { Ryba: pct(carp.at(200, 270)), Obojživelník: pct(frog.at(210, 260)), Plaz: pct(liz.at(150, 325)), Vták: pct(crow.at(210, 300)), Cicavec: pct(mouse.at(220, 300)) };

export default { bezstavovce: scene(bez, bezPts, CREDIT), stavovce: scene(stav, stavPts, CREDIT) };
