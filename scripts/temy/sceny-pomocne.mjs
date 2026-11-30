// Pomocné funkcie pre scény druhého kola (sceny-nove-2.mjs a sceny-2*.mjs).
import K from './kresby.mjs';

const svg = inner => `<svg viewBox="0 0 1200 640" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const r1 = v => Math.round(v * 10) / 10;
const T = (x, y, inner, s = 1) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}">${inner}</g>`;
const sky = (a, b, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="640" fill="url(#${id})"/>`;
const lg = (id, a, b, vert = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vert ? 0 : 1}" y2="${vert ? 1 : 0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg = (id, a, b) => `<radialGradient id="${id}" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const shadow = (x, y, rx, o = 0.13) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${r1(rx * 0.14)}" fill="#000" opacity="${o}"/>`;
const bob = (inner, dy = -4, dur = 2, begin = 0) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${inner}</g>`;
const rot = (inner, cx, cy, vals, dur, extra = '') => `<g><animateTransform attributeName="transform" type="rotate" values="${vals.map(v => `${v} ${cx} ${cy}`).join(';')}" dur="${dur}s" repeatCount="indefinite"${extra}/>${inner}</g>`;
const move = (inner, vals, dur, extra = '') => `<g><animateTransform attributeName="transform" type="translate" values="${vals}" dur="${dur}s" repeatCount="indefinite"${extra}/>${inner}</g>`;
const blink = (inner, dur = 4) => `<g><animate attributeName="opacity" values="1;1;0;1" keyTimes="0;.9;.95;1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
const flow = (d, c, n, dur, r = 7, extra = '') => Array.from({ length: n }, (_, i) => `<circle r="${r}" fill="${c}"${extra}><animateMotion path="${d}" dur="${dur}s" begin="${r1(-i * dur / n)}s" repeatCount="indefinite"/></circle>`).join('');
// sedemsegmentová číslica (bez textu), w × h, hrúbka t
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const digit = (d, x, y, w = 20, h = 36, c = '#263238', t = 5) => {
  const L = { a: `M${x} ${y}h${w}`, b: `M${x + w} ${y}v${h / 2}`, c: `M${x + w} ${y + h / 2}v${h / 2}`, d: `M${x} ${y + h}h${w}`, e: `M${x} ${y + h / 2}v${h / 2}`, f: `M${x} ${y}v${h / 2}`, g: `M${x} ${y + h / 2}h${w}` };
  return `<path d="${[...SEG[d]].map(s => L[s]).join('')}" stroke="${c}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
};
const num = (s, x, y, w = 20, h = 36, c = '#263238', t = 5, gap = 12) => [...String(s)].map((ch, i) => ch === '1' ? `<path d="M${x + i * (w + gap) + w * 0.6} ${y}v${h}M${x + i * (w + gap) + w * 0.6} ${y}l-${w * 0.4} ${h * 0.2}" stroke="${c}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` : ch === ':' ? `<circle cx="${x + i * (w + gap) + w / 2}" cy="${y + h * 0.3}" r="${t * 0.7}" fill="${c}"/><circle cx="${x + i * (w + gap) + w / 2}" cy="${y + h * 0.7}" r="${t * 0.7}" fill="${c}"/>` : ch === '.' ? `<circle cx="${x + i * (w + gap) + w / 2}" cy="${y + h}" r="${t * 0.8}" fill="${c}"/>` : digit(+ch, x + i * (w + gap), y, w, h, c, t)).join('');
const panel = (x, y, w, h, fill = '#ffffff', stroke = '#e0e6ec', rx = 18) => `<rect x="${x + 4}" y="${y + 6}" width="${w}" height="${h}" rx="${rx}" fill="#000" opacity=".08"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

/* ---------- ľudské telo (anatómia) ---------- */
const SKIN = '#f6d3bb', SKIN2 = '#ecb898', SKO = '#d79c7c';
// trup s hlavou a rukami, stredná os x = 0, hlava cy = hy, s = šírka
const torso = (id, hy = 100, face = true, hair = '#6b4430') => `<defs>${lg(id, SKIN, SKIN2)}</defs>`
  + `<path d="M-150 640L-150 ${hy + 200}Q-150 ${hy + 116} -72 ${hy + 106}L72 ${hy + 106}Q150 ${hy + 116} 150 ${hy + 200}L150 640z" fill="url(#${id})" stroke="${SKO}" stroke-width="3"/>`
  + `<path d="M-150 ${hy + 196}Q-206 ${hy + 220} -212 ${hy + 340}L-220 640H-166L-156 ${hy + 330}z" fill="url(#${id})" stroke="${SKO}" stroke-width="3"/><path d="M150 ${hy + 196}Q206 ${hy + 220} 212 ${hy + 340}L220 640H166L156 ${hy + 330}z" fill="url(#${id})" stroke="${SKO}" stroke-width="3"/>`
  + `<path d="M-30 ${hy + 50}V${hy + 112}Q0 ${hy + 128} 30 ${hy + 112}V${hy + 50}z" fill="${SKIN2}"/>`
  + `<ellipse cx="-64" cy="${hy + 6}" rx="12" ry="20" fill="${SKIN2}"/><ellipse cx="64" cy="${hy + 6}" rx="12" ry="20" fill="${SKIN2}"/><ellipse cx="0" cy="${hy}" rx="64" ry="74" fill="url(#${id})" stroke="${SKO}" stroke-width="3"/>`
  + `<path d="M-64 ${hy - 6}Q-70 ${hy - 84} 0 ${hy - 76}Q70 ${hy - 84} 64 ${hy - 6}Q56 ${hy - 50} 20 ${hy - 54}Q-30 ${hy - 40} -64 ${hy - 6}z" fill="${hair}"/>`
  + (face ? blink(`<ellipse cx="-24" cy="${hy + 4}" rx="7" ry="8" fill="#3b2a22"/><ellipse cx="24" cy="${hy + 4}" rx="7" ry="8" fill="#3b2a22"/><circle cx="-21" cy="${hy + 1}" r="2.4" fill="#fff"/><circle cx="27" cy="${hy + 1}" r="2.4" fill="#fff"/>`, 5)
    + `<path d="M-34 ${hy - 14}q10 -6 20 -2M14 ${hy - 16}q10 -4 20 2" stroke="#7a4a33" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M0 ${hy + 10}q-6 16 4 18" stroke="${SKO}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-38" cy="${hy + 24}" r="9" fill="#f19c9c" opacity=".35"/><circle cx="38" cy="${hy + 24}" r="9" fill="#f19c9c" opacity=".35"/>` : '');

const lungL = (c1 = '#f48fb1', c2 = '#e57397') => `<path d="M-14 -96Q-60 -110 -92 -40Q-116 30 -104 104Q-60 118 -12 96Q-4 20 -14 -96z" fill="${c1}"/><path d="M-30 -60Q-70 -40 -84 20M-24 0Q-60 20 -76 70M-18 40Q-44 60 -50 92" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const lungR = (c1, c2) => `<g transform="scale(-1 1)">${lungL(c1, c2)}</g>`;


export { K, SKIN2, SKO, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, blink, flow, SEG, digit, num, panel, SKIN, torso, lungL, lungR };

/* ---------- laboratórium ---------- */
// lavica: horná hrana y
const bench = (y = 520, c1 = '#c9a77c', c2 = '#a9865c') => `<rect y="${y}" width="1200" height="${640 - y}" fill="${c2}"/><rect y="${y}" width="1200" height="18" fill="${c1}"/><path d="M0 ${y}H1200" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`;
// kadička: (x, y) stred dna, w × h, hladina lv (0–1), farba kvapaliny
const beaker = (x, y, w, h, liq = '#64b5f6', lv = 0.5, o = {}) => {
  const l = x - w / 2, t = y - h, ly = y - h * lv;
  return `<g>${o.shadow === false ? '' : shadow(x, y + 2, w * 0.6)}`
    + (lv > 0 ? `<path d="M${l + 4} ${ly}Q${x} ${ly + 6} ${l + w - 4} ${ly}V${y - 8}Q${l + w - 4} ${y - 2} ${l + w - 12} ${y - 2}H${l + 12}Q${l + 4} ${y - 2} ${l + 4} ${y - 8}z" fill="${liq}" opacity="${o.op ?? 0.85}"/><path d="M${l + 4} ${ly}Q${x} ${ly + 6} ${l + w - 4} ${ly}" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/>` : '')
    + `<path d="M${l - 6} ${t}H${l}V${y - 10}Q${l} ${y} ${l + 10} ${y}H${l + w - 10}Q${l + w} ${y} ${l + w} ${y - 10}V${t}" stroke="#90a4ae" stroke-width="4" fill="#e3f2fd" fill-opacity=".25" stroke-linejoin="round"/>`
    + (o.marks === false ? '' : `<g stroke="#90a4ae" stroke-width="2.5">${[0.25, 0.45, 0.65].map(k => `<path d="M${l + w - 4} ${r1(y - h * k)}h-${w * 0.18}"/>`).join('')}</g>`)
    + `<path d="M${l + 10} ${t + 14}V${y - 16}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/></g>`;
};
// plameň, (x, y) spodok
const flame = (x, y, s = 1, id = 'fl') => T(x, y, `<g><animateTransform attributeName="transform" type="scale" values="1 1;.92 1.08;1.04 .95;1 1" dur=".5s" repeatCount="indefinite"/><path d="M0 0C-26 0 -30 -30 -14 -56C-6 -70 -4 -86 0 -100C8 -82 30 -64 28 -34C28 -10 18 0 0 0z" fill="#ff9800"/><path d="M0 0C-14 0 -16 -18 -8 -34C-4 -42 -2 -52 0 -60C6 -48 16 -38 14 -20C14 -6 8 0 0 0z" fill="#ffeb3b"/><ellipse cx="0" cy="-8" rx="5" ry="9" fill="#90caf9" opacity=".8"/></g>`, s);
// liehový kahan
const burner = (x, y, s = 1) => T(x, y, `${shadow(0, 2, 60)}<path d="M-56 0Q-60 -60 0 -64Q60 -60 56 0z" fill="#e3f2fd" stroke="#90a4ae" stroke-width="4"/><path d="M-50 -4Q-52 -36 0 -38Q52 -36 50 -4z" fill="#81d4fa" opacity=".7"/><rect x="-14" y="-82" width="28" height="22" rx="4" fill="#9e9e9e"/><path d="M-26 -50q10 -14 4 -30" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>` + flame(0, -84, 0.9), s);
// trojnožka so sieťkou: horná plocha y - h
const tripod = (x, y, h = 150, w = 150) => `<g stroke="#607d8b" stroke-width="8" stroke-linecap="round"><path d="M${x - w / 2 + 10} ${y - h}L${x - w / 2 - 10} ${y}M${x + w / 2 - 10} ${y - h}L${x + w / 2 + 10} ${y}M${x} ${y - h}L${x} ${y - 10}"/></g><rect x="${x - w / 2 - 6}" y="${y - h - 8}" width="${w + 12}" height="10" rx="3" fill="#90a4ae"/><path d="M${x - w / 2} ${y - h - 3}H${x + w / 2}" stroke="#cfd8dc" stroke-width="3" stroke-dasharray="6 5"/>`;
// stojan: tyč a rameno s držiakom vo výške ay
const stand = (x, y, h, ax, ay) => `<rect x="${x - 70}" y="${y - 16}" width="140" height="18" rx="6" fill="#546e7a"/><rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="5" fill="#78909c"/><rect x="${Math.min(x, ax)}" y="${ay - 5}" width="${Math.abs(ax - x)}" height="10" rx="4" fill="#78909c"/><circle cx="${x}" cy="${ay}" r="10" fill="#455a64"/>`;
const steam = (x, y, n = 3, c = '#ffffff', sp = 30) => `<g fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round">${Array.from({ length: n }, (_, i) => `<path d="M${x + (i - (n - 1) / 2) * sp} ${y}q-14 -24 0 -48t0 -48" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin="${r1(i * 0.6)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 10;0 -30" dur="2.4s" begin="${r1(i * 0.6)}s" repeatCount="indefinite"/></path>`).join('')}</g>`;
const bubbles = (x0, x1, y0, y1, n, c = '#ffffff', r = 6) => `<g fill="${c}" opacity=".85">${Array.from({ length: n }, (_, i) => { const x = r1(x0 + ((i * 37) % 100) / 100 * (x1 - x0)); const d = r1((i * 0.43) % 2); return `<circle cx="${x}" cy="${y0}" r="${r1(r * (0.5 + (i % 3) * 0.3))}"><animate attributeName="cy" values="${y0};${y1}" dur="2s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.8;1" dur="2s" begin="${d}s" repeatCount="indefinite"/></circle>`; }).join('')}</g>`;
export { bench, beaker, flame, burner, tripod, stand, steam, bubbles };

/* ---------- vlajky (pomery podľa zákona) ---------- */
// slovenská vlajka 3 : 2, w = šírka; znak podľa scény Štátne symboly
const flagSK = (w = 300) => { const h = w * 2 / 3, k = w / 540; return `<rect width="${w}" height="${r1(h / 3)}" fill="#ffffff"/><rect y="${r1(h / 3)}" width="${w}" height="${r1(h / 3)}" fill="#0b4ea2"/><rect y="${r1(2 * h / 3)}" width="${w}" height="${r1(h / 3)}" fill="#ee1c25"/><g transform="translate(${r1(190 * k)} ${r1(180 * k)}) scale(${r1(k * 100) / 100})"><path d="M-86 -116H86V30Q86 96 0 128Q-86 96 -86 30Z" fill="#ee1c25" stroke="#ffffff" stroke-width="8"/><path d="M-60 100Q-60 58 -30 58Q-14 58 -10 74Q0 40 30 40Q60 40 60 100Q30 118 0 122Q-30 118 -60 100Z" fill="#0b4ea2"/><path d="M-9 60V-96H9V60Z" fill="#ffffff"/><path d="M-56 -50H56V-30H-56Z" fill="#ffffff"/><path d="M-40 -80H40V-62H-40Z" fill="#ffffff"/></g>`; };
// československá vlajka 3 : 2, klin do polovice dĺžky
const flagCS = (w = 300) => { const h = w * 2 / 3; return `<rect width="${w}" height="${r1(h / 2)}" fill="#ffffff"/><rect y="${r1(h / 2)}" width="${w}" height="${r1(h / 2)}" fill="#d7141a"/><path d="M0 0L${w / 2} ${r1(h / 2)}L0 ${r1(h)}z" fill="#11457e"/>`; };
// vlajka na žrdi s vlnením; inner = obsah vlajky
const pole = (x, y, h, inner, w = 300) => `<g transform="translate(${x} ${y})"><rect x="-8" y="-10" width="10" height="${h + 10}" rx="4" fill="#8d6e63"/><circle cx="-3" cy="-14" r="8" fill="#ffca28"/><g><animateTransform attributeName="transform" type="skewY" values="0;2.5;0;-2.5;0" dur="4s" repeatCount="indefinite"/>${inner}<rect width="${w}" height="${r1(w * 2 / 3)}" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/></g></g>`;
export { flagSK, flagCS, pole };

/* ---------- postava s kĺbmi (športové pózy) ---------- */
// uhly v stupňoch od zvislice dolu (kladné = dopredu, doprava); la/ra = [rameno, predlaktie], ll/rl = [stehno, lýtko]
const lim = (x, y, a1, a2, l1, l2, c, w, c2) => { const r = d => d * Math.PI / 180; const x1 = x + Math.sin(r(a1)) * l1, y1 = y + Math.cos(r(a1)) * l1, x2 = x1 + Math.sin(r(a2)) * l2, y2 = y1 + Math.cos(r(a2)) * l2; return { d: `<path d="M${r1(x)} ${r1(y)}L${r1(x1)} ${r1(y1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c2 || c}" stroke-width="${w - 2}" stroke-linecap="round"/>`, x2: r1(x2), y2: r1(y2) }; };
const fig = (o = {}) => {
  const { top = '#1e88e5', bottom = '#37474f', skin = '#f2c49b', hair = '#5b3a26', lean = 0, la = [20, 10], ra = [-20, -10], ll = [8, 0], rl = [-8, 0], sleeve = true, shorts = true } = o;
  const hip = [0, -86], rr = d => d * Math.PI / 180, sh = [r1(Math.sin(rr(lean)) * 62), r1(-86 - Math.cos(rr(lean)) * 62)], hd = [r1(Math.sin(rr(lean)) * 88), r1(-86 - Math.cos(rr(lean)) * 88)];
  const L1 = lim(hip[0] - 6, hip[1], ll[0], ll[1], 44, 42, shorts ? bottom : bottom, 15, shorts ? skin : bottom), L2 = lim(hip[0] + 6, hip[1], rl[0], rl[1], 44, 42, bottom, 15, shorts ? skin : bottom);
  const A1 = lim(sh[0], sh[1], la[0], la[1], 32, 30, sleeve ? top : skin, 12, skin), A2 = lim(sh[0], sh[1], ra[0], ra[1], 32, 30, sleeve ? top : skin, 12, skin);
  const foot = (p, d) => `<path d="M${p.x2 - 6} ${p.y2}h${18 * d}" stroke="#2f2f36" stroke-width="9" stroke-linecap="round"/>`;
  return T(o.x || 0, o.y || 0, (o.shadow === false ? '' : `<ellipse cy="2" rx="34" ry="6" fill="#000" opacity=".12"/>`) + A2.d + L2.d + foot(L2, 1) + `<path d="M${hip[0]} ${hip[1]}L${sh[0]} ${sh[1]}" stroke="${top}" stroke-width="34" stroke-linecap="round"/><path d="M${hip[0] - 14} ${hip[1] - 4}h28" stroke="${bottom}" stroke-width="16" stroke-linecap="round"/>` + L1.d + foot(L1, 1) + A1.d
    + `<circle cx="${hd[0]}" cy="${hd[1]}" r="18" fill="${skin}"/><path d="M${hd[0] - 18} ${hd[1] - 2}q0 -20 18 -20q18 0 18 18q-8 -10 -18 -8q-10 0 -18 10z" fill="${hair}"/><circle cx="${hd[0] + 7}" cy="${hd[1] - 2}" r="2.4" fill="#2b2b2b"/><path d="M${hd[0] + 3} ${hd[1] + 8}q5 3 10 0" stroke="#9a5b4a" stroke-width="2" fill="none" stroke-linecap="round"/>` + (o.extra || ''), o.s || 1);
};
export { fig };
