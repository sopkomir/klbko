// Scény dávky 15 (14. 12.): telesná výchova s piktogramami, ostatné s vecným pohybom. Popísané predmety stoja na mieste.
import { svg, sky, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
import { pic, P, hand } from './piktogramy.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const f1 = n => +(+n).toFixed(1);
// pohyb podľa funkcie času: fn(u) -> [x, y], u od 0 do 1; vzorkuje sa na n bodov
const follow = (fn, dur, body, n = 48) => { const ks = [...Array(n + 1)].map((_, i) => i / n); return `<g><animateTransform attributeName="transform" type="translate" values="${ks.map(u => fn(u).map(f1).join(' ')).join(';')}" keyTimes="${ks.map(u => +u.toFixed(4)).join(';')}" dur="${dur}s" repeatCount="indefinite"/>${body}</g>`; };
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (u, segs) => { for (const [u0, u1, g] of segs) if (u <= u1) return g(Math.max(0, Math.min(1, (u - u0) / (u1 - u0 || 1)))); return segs.at(-1)[2](1); };
const draw = (d, c, w, dur, from, to, len = 900, extra = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${len}"${extra}><animate attributeName="stroke-dashoffset" values="${len};${len};0;0;${len}" keyTimes="0;${from};${to};.95;1" dur="${dur}s" repeatCount="indefinite"/></path>`;
const show = (inner, dur, a, b) => `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${a};${(a + .01).toFixed(3)};${b};${(Math.min(.999, b + .01)).toFixed(3)};1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
const NAVY = '#1d2440', BLUE = '#2f5bd3', SOFT_B = '#9fb4ee', RED = '#d6334f', SOFT_R = '#f2a3b1';
const L = { A: 'M0 24L9 0L18 24M4 14h10', B: 'M2 0V24M2 0h9a6 6 0 0 1 0 12H2M2 12h10a6 6 0 0 1 0 12H2' };
const letter = (ch, x, y, c = '#fff', s = 1) => `<path d="${L[ch]}" transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="${3.5 / s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* 1 Basketbal */
const basketbal = (() => {
  const G = 540, s = 1.8, hip = G - 44 * s, D = 5;
  const dr = { t: 14, A: [38, 20], B: [-30, -10], L: [30, -10], P: [-15, -25], y: 8 };
  const dr2 = { ...dr, A: [30, 35] };
  const catchP = { t: 8, A: [80, 140], B: [75, 135], L: [20, -10], P: [-8, -12], y: 6 };
  const shootP = { t: -4, A: [168, 175], B: [150, 120], L: [6, 0], P: [-6, -4], y: -34 };
  const [hx, hy] = hand(dr, 300, hip, s), [cx, cy] = hand(catchP, 720, hip, s, true), [sx, sy] = hand(shootP, 720, hip, s, true);
  const rimX = 1040, rimY = G - 265;
  const ball = u => seg(u, [
    [0, .36, v => { const k = (v * 3) % 1; return [hx + 6, lerp(hy + 6, G - 14, 1 - Math.abs(1 - 2 * k))]; }],
    [.36, .46, v => [lerp(hx + 6, cx, v), lerp(hy + 6, cy, v) - Math.sin(v * Math.PI) * 30]],
    [.46, .56, v => [lerp(cx, sx, v), lerp(cy, sy, v)]],
    [.56, .8, v => [lerp(sx, rimX, v), lerp(sy, rimY - 8, v) - Math.sin(v * Math.PI) * 190]],
    [.8, .9, v => [rimX, lerp(rimY - 8, rimY + 70, v)]],
    [.9, 1, v => [lerp(rimX, hx + 6, v), lerp(rimY + 70, hy + 6, v) - Math.sin(v * Math.PI) * 60]],
  ]);
  let b = sky('#eef2f8', '#dfe6f1', 'bb0') + `<rect y="${G - 30}" width="1200" height="${640 - G + 30}" fill="#d9a46a"/>` + [...Array(13)].map((_, i) => `<path d="M${i * 100} ${G - 30}V640" stroke="#c68d52" stroke-width="2"/>`).join('')
    + `<path d="M0 ${G + 14}H1200" stroke="#fff" stroke-width="5"/><path d="M800 ${G - 26}V${G + 40}" stroke="#fff" stroke-width="6"/>`
    + `<rect x="1100" y="${rimY - 140}" width="14" height="${G - rimY + 140 - 30}" fill="#546e7a"/><rect x="1070" y="${rimY - 120}" width="12" height="130" rx="3" fill="#fff" stroke="#90a4ae" stroke-width="3"/><path d="M1082 ${rimY - 50}H1100" stroke="#546e7a" stroke-width="8"/>`
    + `<ellipse cx="${rimX}" cy="${rimY}" rx="32" ry="7" fill="none" stroke="#e65100" stroke-width="6"/><path d="M1010 ${rimY + 3}L1022 ${rimY + 50}H1058L1070 ${rimY + 3}M1022 ${rimY + 50}L1040 ${rimY + 5}L1058 ${rimY + 50}" stroke="#eceff1" stroke-width="3" fill="none"/>`
    + `<ellipse cx="300" cy="${G + 4}" rx="50" ry="7" opacity=".12"/><ellipse cx="720" cy="${G + 4}" rx="50" ry="7" opacity=".12"/>`
    + pic(300, hip, s, [dr, dr2, dr, dr2, dr, dr2, dr, { ...dr, A: [90, 90] }, { ...dr, A: [70, 60] }, dr], { dur: D, kt: '0;.06;.12;.18;.24;.3;.36;.42;.5;1', col: BLUE, far: SOFT_B })
    + pic(720, hip, s, [P.stand, P.stand, catchP, catchP, shootP, shootP, P.stand, P.stand], { dur: D, kt: '0;.4;.46;.52;.58;.66;.76;1', col: BLUE, far: SOFT_B, flip: true })
    + `<path d="M${hx + 6} ${hy + 6}Q${(hx + cx) / 2} ${Math.min(hy, cy) - 40} ${cx} ${cy}" stroke="#fff" stroke-width="3" stroke-dasharray="6 8" fill="none"/>`
    + follow(ball, D, F('basketball', 0, 0, 34), 80)
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.8;.82;.9;1" dur="${D}s" repeatCount="indefinite"/><circle cx="${rimX}" cy="${rimY}" r="46" fill="none" stroke="#ffd54f" stroke-width="5"/></g>`;
  return sc(b, { Dribling: [hx + 10, G - 50], 'Prihrávka': [(hx + cx) / 2, Math.min(hy, cy) - 20], 'Streľba': [720, hip - 60], 'Kôš': [rimX, rimY], 'Trojbodový oblúk': [800, G + 20] });
})();

/* 2 Štafeta */
const stafeta = (() => {
  const G = 540, s = 2.1, hip = G - 44 * s, D = 4;
  const runK = n => [...Array(n)].map((_, i) => (i % 2 ? P.run2 : P.run1));
  const recv = { ...P.run1, B: [-70, -40] };
  let b = sky('#e8f3fb', '#f6fbff', 'st0') + `<rect y="230" width="1200" height="270" fill="#cfd8e3"/>` + [...Array(5)].map((_, r) => `<rect y="${250 + r * 48}" width="1200" height="8" fill="#b0bec5"/>` + [...Array(30)].map((_, k) => `<circle cx="${20 + k * 40 + (r % 2) * 20}" cy="${240 + r * 48}" r="11" fill="${['#90a4ae', '#a1887f', '#9fa8da', '#bcaaa4', '#b0bec5'][(k + r) % 5]}"/>`).join('')).join('') + `<rect y="${G - 40}" width="1200" height="160" fill="#c8553d"/>` + [0, 1, 2].map(k => `<path d="M0 ${G - 40 + k * 55}H1200" stroke="#fff" stroke-width="4"/>`).join('')
    + `<rect x="430" y="${G - 40}" width="440" height="55" fill="#ffd54f" opacity=".45"/><path d="M430 ${G - 40}v55M870 ${G - 40}v55" stroke="#ffd54f" stroke-width="8"/>`
    + `<path d="M300 ${G - 40}v55" stroke="#fff" stroke-width="10" stroke-dasharray="8 6"/>`
    + `<path d="M0 ${G + 40}H1200" stroke="#fff" stroke-width="3" stroke-dasharray="40 40"><animate attributeName="stroke-dashoffset" values="0;80" dur=".4s" repeatCount="indefinite"/></path>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.05;.85;.92;1" dur="${D}s" repeatCount="indefinite"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="-300 0;0 0;0 0" keyTimes="0;.3;1" dur="${D}s" repeatCount="indefinite"/>${pic(520, hip, s, runK(9), { dur: D, col: NAVY })}</g>`
    + pic(720, hip, s, [P.stand, P.stand, recv, { ...recv, L: P.run2.L, P: P.run2.P }, recv, { ...recv, L: P.run2.L, P: P.run2.P }, P.run1, P.run2, P.run1], { dur: D, kt: '0;.22;.3;.4;.5;.6;.7;.8;1', col: RED, far: SOFT_R })
    + (() => { const a = hand(P.run1, 520, hip, s), r = hand({ ...recv, A: recv.B }, 720, hip, s); return `<g><animateTransform attributeName="transform" type="translate" values="-300 0;0 0;${f1(r[0] - a[0])} ${f1(r[1] - a[1])};${f1(r[0] - a[0])} ${f1(r[1] - a[1])}" keyTimes="0;.3;.5;1" dur="${D}s" repeatCount="indefinite"/><rect x="${f1(a[0] - 4)}" y="${f1(a[1] - 18)}" width="9" height="36" rx="3" fill="#2e7d32" stroke="#fff" stroke-width="2"/></g>`; })()
    + `</g>` + F('stopwatch', 1110, 90, 70);
  return sc(b, { 'Odovzdávajúci': [520, hip - 50], 'Prijímajúci': [720, hip - 50], 'Kolík': [640, hip + 10], 'Odovzdávacie územie': [820, G - 12], 'Kontrolná značka': [300, G - 12] });
})();

/* 3 Kompozícia */
const kompozicia = (() => {
  let b = `<rect width="1200" height="640" fill="#f4efe6"/>` + panel(60, 50, 500, 290, '#fff', '#ddd3c4') + panel(640, 50, 500, 290, '#fff', '#ddd3c4') + panel(60, 370, 500, 230, '#fff', '#ddd3c4') + panel(640, 370, 500, 230, '#fff', '#ddd3c4')
    // rovnováha: veľký svetlý kruh vyváži malý tmavý štvorec
    + `<path d="M310 300l-24 30h48z" fill="#8d6e63"/><g><animateTransform attributeName="transform" type="rotate" values="-9 310 298;5 310 298;-2 310 298;0 310 298;0 310 298;-9 310 298" keyTimes="0;.15;.3;.4;.9;1" dur="6s" repeatCount="indefinite"/><rect x="110" y="292" width="400" height="12" rx="6" fill="#5d4037"/><circle cx="170" cy="222" r="70" fill="#ffe0b2"/><rect x="420" y="240" width="52" height="52" fill="#263238"/></g>`
    // kontrast
    + `<rect x="660" y="70" width="230" height="250" fill="#111"/><rect x="890" y="70" width="230" height="250" fill="#fafafa"/><circle cx="775" cy="195" r="56" fill="#fafafa"><animate attributeName="r" values="56;64;56" dur="2s" repeatCount="indefinite"/></circle><circle cx="1005" cy="195" r="20" fill="#111"><animate attributeName="r" values="20;14;20" dur="2s" repeatCount="indefinite"/></circle>`
    // rytmus
    + [...Array(7)].map((_, i) => `<circle cx="${110 + i * 66}" cy="485" r="${14 + i * 4}" fill="${i % 2 ? '#3b6be0' : '#12998a'}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(i * .1).toFixed(2)};${(i * .1 + .05).toFixed(2)};.9;1" dur="5s" repeatCount="indefinite"/></circle>`).join('')
    // dominanta a pravidlo tretín
    + [...Array(12)].map((_, i) => { const x = 690 + (i % 6) * 72, y = 420 + Math.floor(i / 6) * 90; const d = i === 7; return `<path d="M${x} ${y + 60}l26 -50l26 50z" fill="${d ? '#e53935' : '#b0bec5'}">${d ? '<animateTransform attributeName="transform" type="scale" additive="sum" values="1;1;1" dur="1s" repeatCount="indefinite"/>' : ''}</path>`; }).join('')
    + `<circle cx="${690 + 72 + 26}" cy="${420 + 90 + 35}" r="44" fill="none" stroke="#e53935" stroke-width="4" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="1.600s" repeatCount="indefinite"/><animate attributeName="r" values="34;54" dur="1.600s" repeatCount="indefinite"/></circle>`
    + `<g stroke="#ff9800" stroke-width="3" stroke-dasharray="10 8" opacity="0"><animate attributeName="opacity" values="0;0;.9;.9;0" keyTimes="0;.4;.5;.9;1" dur="6s" repeatCount="indefinite"/><path d="M807 370V600M973 370V600M640 447H1140M640 523H1140"/></g>`;
  return sc(b, { 'Rovnováha': [310, 300], 'Rytmus': [310, 485], 'Kontrast': [890, 195], 'Dominanta': [788, 545], 'Pravidlo tretín': [973, 447] });
})();

/* 4 Perspektíva */
const perspektiva = (() => {
  const VX = 600, VY = 250, D = 10;
  const pole = (x, i) => { const k = (x - VX) / (100 - VX); const h = 220 * Math.abs(k); const yb = VY + (560 - VY) * Math.abs(k); return show(`<path d="M${f1(x)} ${f1(yb)}V${f1(yb - h)}" stroke="#5d4037" stroke-width="${f1(2 + 8 * Math.abs(k))}" stroke-linecap="round"/><path d="M${f1(x - 18 * k)} ${f1(yb - h + 10 * Math.abs(k))}h${f1(36 * k)}" stroke="#5d4037" stroke-width="${f1(1 + 4 * Math.abs(k))}"/>`, D, +(0.4 + i * 0.05).toFixed(2), .95); };
  let b = `<rect width="1200" height="640" fill="#fffdf6"/>` + panel(40, 30, 1120, 580, '#ffffff', '#e0d6c8')
    + show(`<rect x="60" y="50" width="1080" height="${VY - 50}" fill="#e3f2fd"/><path d="M60 ${VY}L220 150L360 ${VY}L520 120L700 ${VY}L880 140L1060 ${VY}" fill="#c5d7ea"/>`, D, .7, .95)
    + draw(`M60 ${VY}H1140`, '#1d2440', 4, D, .02, .12, 1100)
    + show(`<circle cx="${VX}" cy="${VY}" r="9" fill="#e53935"/><circle cx="${VX}" cy="${VY}" r="22" fill="none" stroke="#e53935" stroke-width="3"><animate attributeName="r" values="12;28;12" dur="1.500s" repeatCount="indefinite"/></circle>`, D, .14, .95)
    + draw(`M200 600L${VX} ${VY}`, '#1d2440', 4, D, .18, .28, 600) + draw(`M1000 600L${VX} ${VY}`, '#1d2440', 4, D, .2, .3, 600)
    + show(`<path d="M200 600L${VX} ${VY}L1000 600z" fill="#b0bec5" opacity=".6"/>`, D, .32, .95) + draw(`M600 600L${VX} ${VY + 6}`, '#fff', 6, D, .34, .4, 400, ' stroke-dasharray="30 24"')
    + [100, 250, 360, 440, 490].map((x, i) => pole(x, i)).join('') + [1100, 950, 840, 760, 710].map((x, i) => pole(x, i)).join('')
    + draw(`M100 ${560 - 220}L${VX} ${VY}M1100 ${560 - 220}L${VX} ${VY}`, '#ff9800', 2, D, .62, .7, 600, ' opacity=".8"');
  return sc(b, { Horizont: [250, VY], 'Úbežník': [VX, VY], 'Zbiehajúce sa čiary': [400, 425], 'Zmenšovanie': [250, 420], 'Vzdušná perspektíva': [880, 170] });
})();

/* 5 Elektrina doma */
const elektrina = (() => {
  const D = 4;
  const loop = 'M180 360V200H560V360H180';
  let b = sky('#f6f1e8', '#ece3d3', 'el0') + `<rect y="470" width="1200" height="170" fill="#a1785a"/><rect x="60" y="430" width="640" height="40" fill="#8d6e63"/>`
    + panel(80, 150, 600, 270, '#fffdf6', '#e0d6c8')
    + `<path d="${loop}" stroke="#ef6c00" stroke-width="7" fill="none"/>`
    + `<rect x="150" y="300" width="60" height="100" rx="8" fill="#37474f"/><rect x="166" y="290" width="28" height="12" fill="#90a4ae"/><path d="M180 320v20M170 330h20" stroke="#fff" stroke-width="4"/>`
    + `<rect x="330" y="190" width="80" height="20" fill="#fffdf6"/><circle cx="340" cy="200" r="7" fill="#37474f"/><circle cx="400" cy="200" r="7" fill="#37474f"/>`
    + `<path d="M340 200L404 200" stroke="#37474f" stroke-width="7" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-35 340 200;-35 340 200;0 340 200;0 340 200;-35 340 200;-35 340 200" keyTimes="0;.18;.25;.72;.78;1" dur="${D}s" repeatCount="indefinite"/></path>`
    + `<circle cx="560" cy="280" r="40" fill="#fff59d" opacity=".25"><animate attributeName="opacity" values=".1;.1;1;1;.1;.1" keyTimes="0;.24;.27;.74;.77;1" dur="${D}s" repeatCount="indefinite"/></circle><circle cx="560" cy="280" r="70" fill="#fff59d" opacity="0"><animate attributeName="opacity" values="0;0;.5;.5;0;0" keyTimes="0;.24;.27;.74;.77;1" dur="${D}s" repeatCount="indefinite"/></circle><rect x="545" y="315" width="30" height="30" fill="#90a4ae"/>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.25;.27;.72;.74;1" dur="${D}s" repeatCount="indefinite"/>${[...Array(10)].map((_, i) => `<circle r="6" fill="#2f5bd3"><animateMotion path="${loop}" dur="3s" begin="${-i * .3}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
    // stena so zásuvkou a úsporou
    + `<rect x="760" y="60" width="400" height="410" fill="#eef3f8"/><rect x="820" y="230" width="110" height="110" rx="16" fill="#fff" stroke="#b0bec5" stroke-width="4"/><circle cx="855" cy="285" r="8" fill="#37474f"/><circle cx="895" cy="285" r="8" fill="#37474f"/>`
    + `<g><circle cx="875" cy="285" r="78" fill="none" stroke="#e53935" stroke-width="10"/><path d="M820 230L930 340" stroke="#e53935" stroke-width="10"/><animate attributeName="opacity" values="1;.4;1" dur="1.400s" repeatCount="indefinite"/></g>`
    + `<g transform="translate(1060 180)"><path d="M0 -50a34 34 0 0 1 22 60v14h-44v-14a34 34 0 0 1 22 -60z" fill="#fff59d" stroke="#f9a825" stroke-width="4"><animate attributeName="fill" values="#fff59d;#fffde7;#fff59d" dur="2s" repeatCount="indefinite"/></path><rect x="-20" y="26" width="40" height="18" rx="4" fill="#90a4ae"/><path d="M-12 0q12 -26 24 0q-12 14 -24 0z" fill="#43a047"/></g>`;
  return sc(b, { 'Batéria': [180, 350], 'Vodič': [460, 360], 'Spínač': [370, 200], 'Žiarovka': [560, 280], 'Zásuvka 230 V': [875, 285], 'Úspora': [1060, 190] });
})();

/* 6 Roboty a stroje */
const roboty = (() => {
  const D = 6, BY = 450;
  const box = `<rect x="-30" y="-50" width="60" height="50" rx="4" fill="#c8a165" stroke="#8d6e63" stroke-width="3"/><path d="M-30 -30H30" stroke="#8d6e63" stroke-width="3"/>`;
  let b = sky('#eef2f6', '#dde4ec', 'rb0') + `<rect y="540" width="1200" height="100" fill="#90a4ae"/>`
    + `<rect x="40" y="${BY}" width="760" height="34" rx="17" fill="#37474f"/>` + [80, 200, 320, 440, 560, 680, 760].map(x => `<g><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${BY + 17};360 ${x} ${BY + 17}" dur="1s" repeatCount="indefinite"/><circle cx="${x}" cy="${BY + 17}" r="12" fill="#78909c"/><path d="M${x - 10} ${BY + 17}h20" stroke="#455a64" stroke-width="3"/></g>`).join('')
    + `<path d="M60 ${BY + 34}V540M780 ${BY + 34}V540" stroke="#546e7a" stroke-width="10"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;520 0;520 0;520 0" keyTimes="0;.45;.5;1" dur="${D}s" repeatCount="indefinite"/><g opacity="1"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.55;.56;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(120 ${BY})">${box}</g></g></g>`
    // senzor
    + `<path d="M640 260V300" stroke="#546e7a" stroke-width="8"/><rect x="610" y="230" width="60" height="34" rx="8" fill="#455a64"/><circle cx="640" cy="247" r="9" fill="#4fc3f7"><animate attributeName="fill" values="#4fc3f7;#4fc3f7;#ff5252;#4fc3f7;#4fc3f7" keyTimes="0;.42;.45;.55;1" dur="${D}s" repeatCount="indefinite"/></circle>`
    + `<path d="M640 300L640 ${BY}" stroke="#ff5252" stroke-width="3" stroke-dasharray="6 6" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.42;.44;.55;.57;1" dur="${D}s" repeatCount="indefinite"/></path>`
    // riadiaca jednotka
    + `<rect x="880" y="20" width="220" height="130" rx="14" fill="#263238"/>` + [0, 1, 2, 3].map(i => `<circle cx="${920 + i * 46}" cy="55" r="9" fill="${['#76ff03', '#29b6f6', '#ffca28', '#ff5252'][i]}"><animate attributeName="opacity" values="1;.2;1" dur="${.5 + i * .3}s" repeatCount="indefinite"/></circle>`).join('') + `<path d="M910 100h160M910 122h110" stroke="#546e7a" stroke-width="6" stroke-linecap="round"/>`
    + `<path d="M880 85H640V230M1090 150V430" stroke="#ffb300" stroke-width="4" fill="none" stroke-dasharray="8 8"><animate attributeName="stroke-dashoffset" values="32;0" dur=".8s" repeatCount="indefinite"/></path>`
    // robotické rameno
    + `<rect x="960" y="430" width="100" height="110" rx="10" fill="#ff8f00"/><circle cx="1010" cy="430" r="26" fill="#ef6c00"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 1010 430;0 1010 430;-40 1010 430;-40 1010 430;10 1010 430;10 1010 430;0 1010 430" keyTimes="0;.45;.55;.65;.78;.9;1" dur="${D}s" repeatCount="indefinite"/>`
    + `<rect x="996" y="270" width="28" height="170" rx="12" fill="#ffa726"/><circle cx="1010" cy="280" r="18" fill="#ef6c00"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-60 1010 280;-60 1010 280;-95 1010 280;-95 1010 280;-30 1010 280;-30 1010 280;-60 1010 280" keyTimes="0;.45;.55;.65;.78;.9;1" dur="${D}s" repeatCount="indefinite"/><rect x="996" y="140" width="26" height="150" rx="11" fill="#ffb74d"/>`
    + `<path d="M995 140l-12 -30M1025 140l12 -30" stroke="#455a64" stroke-width="8" stroke-linecap="round"><animate attributeName="d" values="M995 140l-12 -30M1025 140l12 -30;M995 140l-12 -30M1025 140l12 -30;M995 140l2 -30M1025 140l-2 -30;M995 140l2 -30M1025 140l-2 -30;M995 140l-12 -30M1025 140l-12 -30;M995 140l-12 -30M1025 140l12 -30" keyTimes="0;.55;.58;.86;.9;1" dur="${D}s" repeatCount="indefinite"/></path>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.56;.57;.88;.89;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(1010 110) rotate(180)">${box}</g></g></g></g>`
    // ozubené kolesá
    + [[160, 340, 40, 1], [222, 340, 26, -1]].map(([x, y, r, d]) => `<g><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};${360 * d} ${x} ${y}" dur="${r / 10}s" repeatCount="indefinite"/><circle cx="${x}" cy="${y}" r="${r}" fill="#78909c" stroke="#546e7a" stroke-width="${r / 3}" stroke-dasharray="${f1(r * .45)} ${f1(r * .3)}"/><circle cx="${x}" cy="${y}" r="${r / 3}" fill="#455a64"/></g>`).join('');
  return sc(b, { 'Senzor': [640, 247], 'Riadiaca jednotka': [990, 100], 'Motor': [1010, 470], 'Robotické rameno': [1010, 360], 'Dopravník': [420, BY + 17], 'Ozubené kolesá': [160, 340] });
})();

/* 7 Pixely */
const pixely = (() => {
  const H = ['00000000', '01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000'];
  const gx = 660, gy = 120, c = 46, D = 9;
  let b = `<rect width="1200" height="640" fill="#f3f6fb"/>` + panel(40, 60, 520, 520, '#fff', '#d6dee9') + panel(620, 60, 540, 520, '#fff', '#d6dee9')
    + `<path d="M200 250c-40 -60 -130 -10 -90 60l90 90l90 -90c40 -70 -50 -120 -90 -60z" fill="#e53935"/>`
    + `<g><circle cx="380" cy="400" r="110" fill="#fff" stroke="#455a64" stroke-width="12"/><clipPath id="pxc"><circle cx="380" cy="400" r="104"/></clipPath><g clip-path="url(#pxc)">${[...Array(7)].map((_, r) => [...Array(7)].map((_, k) => `<rect x="${290 + k * 30}" y="${310 + r * 30}" width="29" height="29" fill="${(r + k) % 5 < 3 && r > 0 ? '#e53935' : '#fff'}" stroke="#eceff1"/>`).join('')).join('')}</g><path d="M455 480l70 70" stroke="#455a64" stroke-width="22" stroke-linecap="round"/><animateTransform attributeName="transform" type="scale" additive="sum" values="1;1" dur="1s" repeatCount="indefinite"/></g>`
    + `<path d="M260 300L300 340" stroke="#90a4ae" stroke-width="3" stroke-dasharray="6 6"/>`
    + H.map((row, r) => [...row].map((v, k) => `<rect x="${gx + k * c}" y="${gy + r * c}" width="${c - 2}" height="${c - 2}" fill="#eceff1"/>` + (v === '1' ? `<rect x="${gx + k * c}" y="${gy + r * c}" width="${c - 2}" height="${c - 2}" fill="#e53935" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(.05 + r * .1).toFixed(2)};${(.08 + r * .1).toFixed(2)};.95;1" dur="${D}s" repeatCount="indefinite"/></rect>` : '')).join('')
      + `<rect x="${gx - 4}" y="${gy + r * c - 3}" width="${8 * c + 4}" height="${c + 2}" fill="none" stroke="#ffb300" stroke-width="4" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${(.05 + r * .1).toFixed(2)};${(.06 + r * .1).toFixed(2)};${(.15 + r * .1).toFixed(2)};1" dur="${D}s" repeatCount="indefinite"/></rect>`).join('')
    + H.map((row, r) => `<g transform="translate(${gx + 8 * c + 12} ${gy + r * c + 12})">${[...row].map((v, k) => v === '1' ? `<rect x="${k * 9}" y="0" width="6" height="20" rx="2" fill="#263238"/>` : `<rect x="${k * 9}" y="0" width="7" height="20" rx="3.500" fill="none" stroke="#263238" stroke-width="2"/>`).join('')}</g>`).join('')
    + `<g transform="translate(140 520)" opacity=".85"><circle cx="0" cy="0" r="26" fill="#ff1744" opacity=".7"><animate attributeName="r" values="22;28;22" dur="2s" repeatCount="indefinite"/></circle><circle cx="30" cy="0" r="26" fill="#00e676" opacity=".7"><animate attributeName="r" values="22;28;22" dur="2s" begin=".6s" repeatCount="indefinite"/></circle><circle cx="15" cy="-24" r="26" fill="#2979ff" opacity=".7"><animate attributeName="r" values="22;28;22" dur="2s" begin="1.200s" repeatCount="indefinite"/></circle></g>`;
  return sc(b, { Pixel: [gx + 1 * c + 22, gy + 1 * c + 22], Lupa: [380, 400], 'Kód riadku': [gx + 8 * c + 46, gy + 3 * c + 22], 'Mriežka': [gx + 4 * c, gy + 7 * c + 22], RGB: [155, 510] });
})();

/* 8 Triedenie údajov: bublinkové triedenie */
const triedenie = (() => {
  const vals = [5, 2, 6, 1, 4, 3], n = vals.length, W = 110, X0 = 110, BASE = 520, D = 14;
  const order = vals.map((_, i) => i), states = [order.slice()], cmp = [];
  const a = vals.slice();
  for (let p = 0; p < n - 1; p++) for (let i = 0; i < n - 1 - p; i++) { cmp.push([i, a[i] > a[i + 1]]); if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; const o = states.at(-1).slice();[o[i], o[i + 1]] = [o[i + 1], o[i]]; states.push(o); } else states.push(states.at(-1).slice()); }
  const S = states.length, kt = states.map((_, k) => (k / (S - 1) * .9).toFixed(3)).concat(['1']);
  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  let b = `<rect width="1200" height="640" fill="#f5f7fb"/>` + panel(60, 50, 820, 540, '#fff', '#d6dee9') + `<path d="M90 ${BASE}H860" stroke="#90a4ae" stroke-width="4"/>`
    + vals.map((v, j) => { const pos = states.map(st => st.indexOf(j)); const xs = pos.map(p => X0 + p * W).concat([X0 + pos[0] * W]); const h = v * 60; return `<g><animateTransform attributeName="transform" type="translate" values="${xs.map(x => `${x} 0`).join(';')}" keyTimes="${kt.join(';')}" dur="${D}s" repeatCount="indefinite"/><rect x="0" y="${BASE - h}" width="${W - 24}" height="${h}" rx="10" fill="${cols[v - 1]}"/>${num(v, 30, BASE - h + 14, 14, 30, '#fff', 5, 0)}</g>`; }).join('')
    + `<rect x="0" y="120" width="${2 * W - 4}" height="${BASE - 100}" rx="14" fill="none" stroke="#1d2440" stroke-width="5" stroke-dasharray="14 8"><animateTransform attributeName="transform" type="translate" values="${cmp.map(([i]) => `${X0 - 10 + i * W} 0`).concat([`${X0 - 10} 0`, `${X0 - 10} 0`]).join(';')}" keyTimes="${kt.slice(0, -1).concat(['1']).join(';')}" calcMode="discrete" dur="${D}s" repeatCount="indefinite"/></rect>`
    // legenda
    + panel(920, 50, 230, 540, '#fff', '#d6dee9')
    + `<g transform="translate(1035 140)"><rect x="-50" y="-30" width="30" height="60" rx="5" fill="#90caf9"/><rect x="-10" y="-10" width="30" height="40" rx="5" fill="#90caf9"/><path d="M30 -20h20M30 -8h20" stroke="#1d2440" stroke-width="4"/></g>`
    + `<g transform="translate(1035 260)"><path d="M-40 -10h70l-14 -14M40 12h-70l14 14" stroke="#1d2440" stroke-width="6" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;6 0;0 0" dur="1s" repeatCount="indefinite"/></path></g>`
    + `<g transform="translate(1035 380)"><path d="M-36 14l-8 -34l22 16l22 -30l22 30l22 -16l-8 34z" fill="#ffc107" stroke="#e09d00" stroke-width="3"/></g>`
    + `<g transform="translate(1035 500)"><rect x="-50" y="-34" width="100" height="68" rx="8" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/><path d="M-38 -14h76M-38 4h76M-38 22h50" stroke="#607d8b" stroke-width="5"/></g>`
    + `<path d="M120 575H840" stroke="#43a047" stroke-width="5"/><path d="M826 563l14 12l-14 12" stroke="#43a047" stroke-width="5" fill="none"/>`;
  return sc(b, { 'Porovnanie': [1035, 140], 'Výmena': [1035, 260], 'Zoradená časť': [1035, 375], 'Údaje': [1035, 500], 'Vzostupne': [480, 575] });
})();

/* 9 Kovy a korózia */
const kovy = (() => {
  const D = 9;
  const tube = (x, inner) => `<path d="M${x - 40} 150V470a40 40 0 0 0 80 0V150" fill="#e3f2fd" fill-opacity=".5" stroke="#90a4ae" stroke-width="5"/>${inner}<path d="M${x - 48} 150H${x + 48}" stroke="#90a4ae" stroke-width="6"/>`;
  const nail = (x, rust) => `<rect x="${x - 6}" y="210" width="12" height="250" rx="4" fill="#9e9e9e"/><path d="M${x - 18} 210h36" stroke="#757575" stroke-width="10" stroke-linecap="round"/><path d="M${x - 6} 460l6 24l6 -24" fill="#9e9e9e"/>` + (rust ? `<rect x="${x - 7}" y="330" width="14" height="140" rx="5" fill="#bf5a1c" opacity="0"><animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.7;.95;1" dur="${D}s" repeatCount="indefinite"/></rect>${[0, 1, 2].map(k => `<circle cx="${x - 10 + k * 10}" cy="${360 + k * 30}" r="5" fill="#d0743c" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${.3 + k * .1};${.4 + k * .1};.95;1" dur="${D}s" repeatCount="indefinite"/></circle>`).join('')}` : '');
  let b = sky('#f4f7fa', '#e6ecf2', 'kv0') + `<rect y="540" width="1200" height="100" fill="#cfd8dc"/><rect x="60" y="500" width="520" height="40" rx="8" fill="#8d6e63"/>`
    + tube(140, `<path d="M100 330V470a40 40 0 0 0 80 0V330z" fill="#64b5f6" opacity=".6"/>` + nail(140, true) + [0, 1].map(k => `<circle cx="${125 + k * 25}" cy="460" r="5" fill="#fff" opacity=".8"><animate attributeName="cy" values="470;335" dur="${2 + k}s" repeatCount="indefinite"/></circle>`).join(''))
    + tube(320, `<path d="M280 420V470a40 40 0 0 0 80 0V420z" fill="#fff"/>${[...Array(12)].map((_, i) => `<circle cx="${290 + (i % 6) * 12}" cy="${436 + Math.floor(i / 6) * 18}" r="5" fill="#cfd8dc"/>`).join('')}` + nail(320, false) + `<rect x="276" y="138" width="88" height="20" rx="6" fill="#6d4c41"/>`)
    + tube(500, `<path d="M460 300V470a40 40 0 0 0 80 0V300z" fill="#64b5f6" opacity=".6"/><rect x="460" y="290" width="80" height="34" fill="#ffd54f" opacity=".85"><animate attributeName="y" values="290;294;290" dur="3s" repeatCount="indefinite"/></rect>` + nail(500, false))
    // vedenie tepla
    + `<rect x="660" y="160" width="440" height="30" rx="8" fill="url(#kvh)"/><defs><linearGradient id="kvh"><stop offset="0" stop-color="#ff5722"><animate attributeName="offset" values="0;.6;0" dur="4s" repeatCount="indefinite"/></stop><stop offset=".3" stop-color="#b0bec5"><animate attributeName="offset" values=".1;.9;.1" dur="4s" repeatCount="indefinite"/></stop></linearGradient></defs>`
    + `<path d="M690 260q-20 -30 0 -60q20 30 0 60z" fill="#ff7043"><animate attributeName="d" values="M690 260q-20 -30 0 -60q20 30 0 60z;M690 260q-24 -34 4 -70q18 34 -4 70z;M690 260q-20 -30 0 -60q20 30 0 60z" dur=".8s" repeatCount="indefinite"/></path><rect x="670" y="258" width="40" height="30" rx="4" fill="#78909c"/>`
    // vedenie prúdu
    + `<path d="M700 330H1080V440H700z" stroke="#455a64" stroke-width="5" fill="none"/><rect x="820" y="318" width="160" height="24" rx="6" fill="#b0bec5"/><rect x="680" y="400" width="40" height="70" rx="6" fill="#37474f"/>`
    + `<circle cx="1080" cy="385" r="26" fill="#fff59d" stroke="#f9a825" stroke-width="4"><animate attributeName="fill" values="#fff59d;#ffee58;#fff59d" dur="1s" repeatCount="indefinite"/></circle>` + [...Array(8)].map((_, i) => `<circle r="5" fill="#2f5bd3"><animateMotion path="M700 330H1080V440H700z" dur="3.200s" begin="${-i * .4}s" repeatCount="indefinite"/></circle>`).join('')
    // náter
    + `<rect x="660" y="490" width="440" height="40" rx="6" fill="#9e9e9e"/><rect x="660" y="490" width="0" height="40" rx="6" fill="#2e7d32"><animate attributeName="width" values="0;440;440;0" keyTimes="0;.7;.95;1" dur="5s" repeatCount="indefinite"/></rect>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;440 0;440 0;0 0" keyTimes="0;.7;.95;1" dur="5s" repeatCount="indefinite"/><rect x="650" y="470" width="24" height="30" fill="#8d6e63"/><rect x="646" y="500" width="32" height="14" fill="#2e7d32"/></g>`;
  return sc(b, { 'Voda a vzduch': [140, 260], 'Suchý vzduch': [320, 260], 'Pod olejom': [500, 260], 'Vedenie tepla': [880, 175], 'Vedenie prúdu': [900, 330], 'Náter': [1000, 510] });
})();

/* 10 Piesňová forma */
const piesen = (() => {
  const parts = [['Predohra', '#8e24aa', ''], ['Sloha', '#1e88e5', 'A'], ['Refrén', '#e53935', 'B'], ['Sloha', '#1e88e5', 'A'], ['Refrén', '#e53935', 'B'], ['Dohra', '#8e24aa', '']];
  const D = 12, W = 160, X0 = 80, Y = 300;
  let b = K.sky('#cfe9fb', '#f2fafe', 'pf0') + `<rect y="440" width="1200" height="200" fill="#9ccc65"/><path d="M0 452H1200" stroke="#6d4c41" stroke-width="8"/><path d="M0 452H1200" stroke="#a1887f" stroke-width="8" stroke-dasharray="20 24"><animate attributeName="stroke-dashoffset" values="0;44" dur=".7s" repeatCount="indefinite"/></path>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur=".35s" repeatCount="indefinite"/>`
    + parts.map(([, c, l], i) => { const x = X0 + i * (W + 26); const t0 = (i / 6 * .9).toFixed(3), t1 = ((i + 1) / 6 * .9).toFixed(3); return `<rect x="${x}" y="${Y}" width="${W}" height="120" rx="14" fill="${c}" opacity=".35"><animate attributeName="opacity" values=".35;.35;1;1;.35;.35" keyTimes="0;${t0};${(+t0 + .01).toFixed(3)};${t1};${(+t1 + .01).toFixed(3)};1" dur="${D}s" repeatCount="indefinite"/></rect><rect x="${x + 20}" y="${Y + 20}" width="${W - 40}" height="44" rx="8" fill="#fff" opacity=".85"/>${l ? letter(l, x + W / 2 - 13, Y + 28, c, 1.1) : `<path d="M${x + W / 2 - 12} ${Y + 52}a8 6 -20 1 0 16 -2V${Y + 26}h12" stroke="${c}" stroke-width="4" fill="none"/>`}<circle cx="${x + 34}" cy="${Y + 124}" r="18" fill="#37474f"/><circle cx="${x + W - 34}" cy="${Y + 124}" r="18" fill="#37474f"/>` + (i < 5 ? `<path d="M${x + W} ${Y + 90}h26" stroke="#37474f" stroke-width="8"/>` : ''); }).join('')
    + `</g>` + [...Array(6)].map((_, i) => { const x = X0 + i * (W + 26) + W / 2; const t0 = (i / 6 * .9); return `<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${t0.toFixed(3)};${(t0 + .03).toFixed(3)};${(t0 + .14).toFixed(3)};1" dur="${D}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -80;0 -80" keyTimes="0;${t0.toFixed(3)};${(t0 + .14).toFixed(3)};1" dur="${D}s" repeatCount="indefinite"/><path d="M${x - 6} ${Y - 20}a9 7 -20 1 0 18 -2V${Y - 56}l14 6" stroke="#37474f" stroke-width="5" fill="none"/></g>`; }).join('')
    + `<rect x="420" y="120" width="360" height="80" rx="16" fill="#fff" stroke="#d6dee9" stroke-width="3"/>${letter('A', 480, 146, '#1e88e5', 1.4)}${letter('B', 560, 146, '#e53935', 1.4)}${letter('A', 640, 146, '#1e88e5', 1.4)}${letter('B', 720, 146, '#e53935', 1.4)}`;
  const cx = i => X0 + i * (W + 26) + W / 2;
  return sc(b, { Predohra: [cx(0), Y + 70], Sloha: [cx(1), Y + 70], 'Refrén': [cx(2), Y + 70], Dohra: [cx(5), Y + 70], 'Forma AB': [600, 160] });
})();

export default { basketbal, stafeta, kompozicia, perspektiva, 'elektrina-doma': elektrina, 'roboty-stroje': roboty, pixely, 'triedenie-udajov': triedenie, 'kovy-korozia': kovy, 'piesnova-forma': piesen };
