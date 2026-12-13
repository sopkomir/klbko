// Mapy 2: Slovensko so skutočnými hranicami, riekami a reliéfom pohorí.
// Hranice, rieky a jazerá: Natural Earth (voľné dielo), mapy-geo.mjs. Pohoria, nížiny, mestá a Poprad zadané súradnicami.
import { GEO } from './mapy-geo.mjs';
import { svg, rg, lg } from './sceny-pomocne.mjs';
import { F } from './kresby.mjs';

const mk = ([lon0, lat0, S]) => { const k = Math.cos(lat0 * Math.PI / 180); return (lon, lat) => [Math.round(600 + (lon - lon0) * k * S), Math.round(320 - (lat - lat0) * S)]; };
export const atSK = mk(GEO.sk.proj), atSE = mk(GEO.se.proj);
const pct = ([x, y]) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
export const pin = (at, lon, lat) => pct(at(lon, lat));

// pohoria: [názov, lon, lat, polos lon, polos lat, uhol, výška 1–3]
export const POHORIA = [
  ['Vysoké Tatry', 20.13, 49.18, 0.17, 0.045, -8, 3], ['Západné Tatry', 19.78, 49.2, 0.17, 0.035, 0, 2.6], ['Nízke Tatry', 19.65, 48.93, 0.52, 0.06, -4, 2.3],
  ['Malá Fatra', 19.0, 49.18, 0.2, 0.06, -35, 2], ['Veľká Fatra', 19.1, 48.93, 0.11, 0.12, 0, 2], ['Chočské vrchy', 19.35, 49.15, 0.1, 0.04, 0, 1.6],
  ['Strážovské vrchy', 18.5, 48.95, 0.18, 0.1, -30, 1.5], ['Malé Karpaty', 17.35, 48.42, 0.28, 0.05, -40, 1.3], ['Biele Karpaty', 17.9, 48.92, 0.32, 0.05, -45, 1.3],
  ['Javorníky', 18.45, 49.27, 0.22, 0.05, -15, 1.4], ['Kysucké Beskydy', 18.95, 49.45, 0.25, 0.04, -15, 1.5], ['Oravská Magura', 19.45, 49.35, 0.2, 0.04, -10, 1.6],
  ['Považský Inovec', 17.98, 48.62, 0.08, 0.15, 10, 1.3], ['Tribeč', 18.32, 48.48, 0.08, 0.12, 20, 1.2], ['Štiavnické vrchy', 18.85, 48.45, 0.17, 0.1, 0, 1.5],
  ['Kremnické vrchy', 18.95, 48.72, 0.07, 0.13, 0, 1.6], ['Poľana', 19.48, 48.64, 0.08, 0.05, 0, 1.8], ['Slovenské rudohorie', 20.25, 48.72, 0.7, 0.1, -6, 1.8],
  ['Slovenský raj', 20.4, 48.93, 0.12, 0.03, 0, 1.3], ['Levočské vrchy', 20.62, 49.12, 0.16, 0.07, 0, 1.4], ['Čergov', 21.15, 49.25, 0.15, 0.05, -20, 1.4],
  ['Slanské vrchy', 21.48, 48.82, 0.07, 0.25, 8, 1.4], ['Vihorlat', 22.1, 48.88, 0.2, 0.05, -10, 1.5], ['Bukovské vrchy', 22.35, 49.05, 0.13, 0.06, -25, 1.4], ['Pieniny', 20.35, 49.4, 0.1, 0.03, 0, 1.2],
];
export const NIZINY = [['Podunajská nížina', 17.95, 48.05, 0.8, 0.27, -15], ['Záhorská nížina', 17.08, 48.5, 0.2, 0.22, 10], ['Východoslovenská nížina', 21.95, 48.55, 0.45, 0.18, 0]];
export const MESTA = { Bratislava: [17.11, 48.15], Trnava: [17.59, 48.38], Trenčín: [18.04, 48.89], Nitra: [18.09, 48.31], Žilina: [18.74, 49.22], 'Banská Bystrica': [19.15, 48.74], Prešov: [21.24, 49.0], Košice: [21.26, 48.72], Poprad: [20.3, 49.06] };
const RUCNE = {
  torysa: [[20.85, 49.25], [21.0, 49.12], [21.2, 49.02], [21.25, 48.85], [21.25, 48.6]],
  ondava: [[21.55, 49.4], [21.6, 49.2], [21.65, 49.0], [21.72, 48.75], [21.8, 48.55], [21.85, 48.43]],
  laborec: [[22.05, 49.3], [21.98, 49.1], [21.92, 48.9], [21.95, 48.7], [21.9, 48.5], [21.85, 48.43]],
  bodrog: [[21.85, 48.43], [21.7, 48.33], [21.55, 48.25], [21.42, 48.12]],
  orava: [[19.55, 49.42], [19.4, 49.3], [19.25, 49.2], [19.15, 49.18]],
  kysuca: [[18.6, 49.45], [18.7, 49.35], [18.75, 49.22]],
};
const POPRAD = [[20.06, 49.14], [20.18, 49.08], [20.3, 49.06], [20.43, 49.13], [20.55, 49.2], [20.69, 49.3], [20.8, 49.3], [20.85, 49.38], [20.72, 49.45], [20.69, 49.56], [20.68, 49.64]];
export { curve };
export const ROZVODIE = [[18.85, 49.52], [19.3, 49.45], [19.55, 49.32], [19.85, 49.2], [20.07, 49.06], [20.45, 49.08], [20.75, 49.22], [21.0, 49.3], [21.25, 49.42], [21.45, 49.44]];

let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const line = (at, pts) => 'M' + pts.map(p => at(...p).join(' ')).join('L');
// hladká krivka cez body (Catmull-Rom), pre ručne zadané rieky
const curve = (at, pts) => { const q = pts.map(p => at(...p)); let d = `M${q[0][0]} ${q[0][1]}`;
  for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], e = q[i + 2] || c;
    d += `C${Math.round(b[0] + (c[0] - a[0]) / 6)} ${Math.round(b[1] + (c[1] - a[1]) / 6)} ${Math.round(c[0] - (e[0] - b[0]) / 6)} ${Math.round(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`; }
  return d; };
const ell = (at, lon, lat, a, b, ang, fill, op = 1) => { const [x, y] = at(lon, lat), [x2] = at(lon + a, lat), [, y2] = at(lon, lat - b); return `<ellipse cx="${x}" cy="${y}" rx="${x2 - x}" ry="${y2 - y}" transform="rotate(${ang} ${x} ${y})" fill="${fill}" opacity="${op}"/>`; };
// jeden kopec: svetlý a tmavý svah, pri vysokých sneh
const hill = (x, y, h, snow) => { const w = h * 0.95; return `<path d="M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}z" fill="#b9915f"/><path d="M${x - w} ${y}L${x} ${y - h}L${x - w * 0.15} ${y}z" fill="#e2c9a0"/>` + (snow ? `<path d="M${x - h * 0.32} ${y - h * 0.66}L${x} ${y - h}L${x + h * 0.32} ${y - h * 0.66}L${x + h * 0.1} ${y - h * 0.58}L${x - h * 0.08} ${y - h * 0.7}z" fill="#fff"/>` : ''); };
const range = (at, [, lon, lat, a, b, ang, v], dens = 1) => {
  const [cx, cy] = at(lon, lat), [ex] = at(lon + a, lat), [, ey] = at(lon, lat - b), rx = ex - cx, ry = ey - cy, t = ang * Math.PI / 180;
  const n = Math.max(3, Math.round(rx * ry / 60 * dens)), hs = [];
  for (let i = 0; i < n; i++) { const r = Math.sqrt(rnd()), f = rnd() * Math.PI * 2, u = Math.cos(f) * r * rx, w = Math.sin(f) * r * ry * 0.8;
    hs.push([cx + u * Math.cos(t) - w * Math.sin(t), cy + u * Math.sin(t) + w * Math.cos(t), (4 + v * 5) * (0.75 + rnd() * 0.5) * (1 - r * 0.35)]); }
  return hs.sort((p, q) => p[1] - q[1]).map(([x, y, h]) => hill(Math.round(x), Math.round(y), Math.round(h), v >= 2.5 && h > 14)).join('');
};
const rose = (x, y) => `<g transform="translate(${x} ${y})"><circle r="34" fill="#fffdf6" stroke="#b9a27c" stroke-width="3"/><path d="M0 -28L8 0L0 28L-8 0z" fill="#8d6e4a"/><path d="M0 -28L8 0H-8z" fill="#c62828"/><path d="M-28 0L0 -6L28 0L0 6z" fill="#d7c5a8"/><circle r="4" fill="#fff"/></g>`;

/** Podklad Slovenska. o.kraje = farby krajov, o.relief, o.rieky, o.mesta, o.extra */
export const TEMY_MAP = {
  voda: { bg: ['#d4ebf9', '#bcdcf2'], land: ['#f1f6ee', '#e2ecdc'], okolie: '#e9eef0', okS: '#c9d4da', border: '#5b7b8f', grid: '#b5d3e8', znak: 'water_wave', ram: '#3f8fd8' },
  zlato: { bg: ['#fbf3df', '#f3e3bd'], land: ['#fff8e6', '#f1e2bb'], okolie: '#f4ecd9', okS: '#dcc9a0', border: '#a0773a', grid: '#ead7ad', znak: 'classical_building', ram: '#c9a227' },
  hory: { bg: ['#e4ecf2', '#cfdce6'], land: ['#e6efd7', '#d2e0b9'], okolie: '#ebe8e0', okS: '#cfc8b8', border: '#6b5a44', grid: '#c4d4e0', znak: 'mountain', ram: '#8d6e63' },
  les: { bg: ['#e5f1e3', '#d3e6cf'], land: ['#d6ebc4', '#b9d89e'], okolie: '#ebeee0', okS: '#c9d1b8', border: '#4f6b3a', grid: '#c3dbbd', znak: 'national_park', ram: '#2e7d32' },
  pergamen: { bg: ['#f3e7cf', '#e6d2ab'], land: ['#f6ecd2', '#e8d6ad'], okolie: '#efe3c8', okS: '#d6c19a', border: '#7a5a32', grid: '#d9c39c', znak: 'castle', ram: '#8d5a2b' },
  podzemie: { bg: ['#3e3128', '#2b221c'], land: ['#e2d2b2', '#cbb48c'], okolie: '#56473a', okS: '#6d5a48', border: '#3b2d22', grid: '#4e4034', znak: 'bat', ram: '#a1887f' },
  antika: { bg: ['#efe0c2', '#dcc59a'], land: ['#f2e4c4', '#e0c99b'], okolie: '#e8d6b0', okS: '#cdb48a', border: '#6d4c2a', grid: '#cdb48a', znak: 'shield', ram: '#8d3b2b' },
};
// medailón s ilustráciou Fluent Emoji (MIT) v pravom hornom rohu, odlíši mapy na prvý pohľad
export const znak = (name, c) => `<g><circle cx="1124" cy="566" r="54" fill="#fff" stroke="${c}" stroke-width="5"/><circle cx="1124" cy="566" r="46" fill="none" stroke="${c}" stroke-width="1.500" stroke-dasharray="3 5" opacity=".7"/>${F(name, 1124, 566, 66, { a: 'bob', amp: -3, dur: 3 })}</g>`;
export const mapaSK = (id, o = {}) => {
  seed = 7; const at = atSK, G = GEO.sk, T = TEMY_MAP[o.tema] || {};
  const defs = `<defs>${lg(id + 'b', ...(T.bg || ['#eaf3f8', '#d9e8f1']))}${lg(id + 'l', ...(T.land || ['#e3f0cf', '#cfe3b2']))}${rg(id + 'm', '#b48a5a', '#d9c4a0')}`
    + `<radialGradient id="${id}n"><stop offset="0" stop-color="#bfe3a0"/><stop offset="1" stop-color="#bfe3a0" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="${id}h"><stop offset="0" stop-color="#a77b4b" stop-opacity=".55"/><stop offset="1" stop-color="#a77b4b" stop-opacity="0"/></radialGradient>`
    + `<clipPath id="${id}c"><path d="${G.land}"/></clipPath></defs>`;
  const grid = `<g stroke="${T.grid || '#c9dbe6'}" stroke-width="1.500" fill="none" opacity=".8">${[17, 18, 19, 20, 21, 22].map(l => `<path d="${line(at, [[l, 47.4], [l, 50]])}"/>`).join('')}${[48, 49].map(l => `<path d="${line(at, [[16.5, l], [23, l]])}"/>`).join('')}</g>`;
  const kraje = o.kraje ? Object.entries(G.kraje).map(([k, d]) => `<path d="${d}" fill="${o.kraje[k] || '#e8f1d8'}" opacity=".78"/>`).join('') : '';
  const relief = o.relief === false ? '' : `<g clip-path="url(#${id}c)">${(o.kraje ? [] : NIZINY).map(n => ell(at, n[1], n[2], n[3], n[4], n[5], `url(#${id}n)`)).join('')}${POHORIA.map(p => ell(at, p[1], p[2], p[3] * 1.25 + 0.05, p[4] * 1.6 + 0.03, p[5], `url(#${id}h)`, p[6] / 3)).join('')}</g>`
    + `<g>${POHORIA.map(p => range(at, p, o.husto || 1)).join('')}</g>`;
  const krajHr = o.kraje ? `<g fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".95">${Object.values(G.kraje).map(d => `<path d="${d}"/>`).join('')}</g>` : '';
  const riv = o.rieky === false ? '' : `<path d="${G.jazera}" fill="#5aa7e6" stroke="#3a7fc4" stroke-width="1.500"/>`
    + `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${G.rieky.dunaj}" stroke="#fff" stroke-width="9" opacity=".7"/>`
    + Object.entries({ ...G.rieky, poprad: curve(at, POPRAD), ...Object.fromEntries(Object.entries(RUCNE).map(([k, v]) => [k, curve(at, v)])) }).map(([k, d]) => `<path d="${d}" stroke="#3f8fd8" stroke-width="${k === 'dunaj' ? 6 : k === 'mdunaj' ? 3.500 : 3}"/>`).join('')
    + `<path d="${G.rieky.dunaj}" stroke="#bfe0ff" stroke-width="2" stroke-dasharray="10 16"><animate attributeName="stroke-dashoffset" values="0;-52" dur="2.500s" repeatCount="indefinite"/></path>`
    + Object.entries({ ...G.rieky, poprad: curve(at, POPRAD), ...Object.fromEntries(Object.entries(RUCNE).map(([k, v]) => [k, curve(at, v)])) }).filter(([k]) => k !== 'dunaj').map(([, d], i) => `<path d="${d}" stroke="#e3f2fd" stroke-width="1.600" stroke-dasharray="5 22" opacity=".9"><animate attributeName="stroke-dashoffset" values="0;-54" dur="${(2.4 + (i % 3) * 0.4).toFixed(1)}s" repeatCount="indefinite"/></path>`).join('') + '</g>';
  const mesta = o.mesta === false ? '' : `<g>${Object.entries(MESTA).filter(([n]) => !o.mesta || o.mesta.includes(n)).map(([n, [lo, la]]) => { const [x, y] = at(lo, la); return n === 'Bratislava' ? `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="#c62828" stroke="#fff" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="6.500" fill="#37474f" stroke="#fff" stroke-width="3"/>`; }).join('')}</g>`;
  return defs + `<rect width="1200" height="640" fill="url(#${id}b)"/>` + grid
    + `<path d="${G.okolie}" fill="${T.okolie || '#efe9dc'}" stroke="${T.okS || '#d3c8b3'}" stroke-width="2"/>`
    + `<path d="${G.land}" fill="#5d4a2e" opacity=".18" transform="translate(7 9)"/><path d="${G.land}" fill="url(#${id}l)"/>` + kraje + relief + krajHr + `<path d="${G.land}" fill="none" stroke="${T.border || '#7b6a4f'}" stroke-width="3.500" stroke-linejoin="round"/>` + riv
    + mesta + (o.extra || '') + (o.rose === false ? '' : rose(64, 70)) + (T.znak ? znak(T.znak, T.ram) : '');
};

/** Slovensko a susedia (stredná Európa). */
export const mapaSE = (id, o = {}) => {
  const at = atSE, G = GEO.se, C = o.farby || {};
  return `<defs>${lg(id + 'b', '#d6ebf7', '#c4e0f2')}</defs><rect width="1200" height="640" fill="url(#${id}b)"/>`
    + `<path d="${G.okolie}" fill="#ece7dc" stroke="#d1c7b4" stroke-width="2"/>`
    + Object.entries(G.staty).map(([k, d]) => `<path d="${d}" fill="#5d4a2e" opacity=".14" transform="translate(6 8)"/><path d="${d}" fill="${C[k] || '#f3ecd8'}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`).join('')
    + `<g fill="none" stroke="#3f8fd8" stroke-width="3.500" stroke-linecap="round">${Object.values(G.rieky).map(d => `<path d="${d}"/>`).join('')}</g>`
    + `<path d="${G.staty.SVK}" fill="none" stroke="#c62828" stroke-width="4"><animate attributeName="stroke-opacity" values="1;.45;1" dur="2.400s" repeatCount="indefinite"/></path>`
    + (o.extra || '') + rose(64, 70);
};
export const capital = (at, lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y})"><circle r="11" fill="#fff" stroke="#37474f" stroke-width="3"/><circle r="5" fill="#c62828"/></g>`; };
export const sk = (o) => svg(o);

/* ---------- Európa (Lambertova azimutálna projekcia, body sú už premietnuté v GEO.eu) ---------- */
const EUR = 'ALB AND AUT BEL BGR BIH BLR CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA KOS LIE LTU LUX LVA MCO MDA MKD MLT MNE NLD NOR POL PRT ROU SMR SRB SVK SVN SWE UKR VAT RUS'.split(' ');
const PAL = ['#f6d6a8', '#cfe5b4', '#c8dcf2', '#f2c9cf', '#e2d3f1', '#fbe7a6', '#bfe3dc', '#f6cdb2'];
export const EU_BODY = GEO.eu.body;
// pohoria ako rad kopcov pozdĺž lomenej čiary
export const horyEU = () => Object.values(GEO.eu.hory).map(pts => { let o = `<path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="#b58a5c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".28"/>`;
  for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 20));
    for (let j = 0; j < n; j++) { const x = Math.round(a + (c - a) * j / n), y = Math.round(b + (d - b) * j / n), h = 9 + ((i * 7 + j * 3) % 3) * 3, x0 = x + ((j % 2) ? 3 : -3);
      o += `<path d="M${x - h * 0.8} ${y}L${x} ${y - h}L${x + h * 0.8} ${y}z" fill="#a1764a"/><path d="M${x - h * 0.8} ${y}L${x} ${y - h}L${x - h * 0.1} ${y}z" fill="#dcc196"/>`; } }
  return o; }).join('');
/** o.zvyrazni = { ISO3: farba }, o.rieky, o.mesta (hlavné mestá), o.extra */
export const mapaEU = (id, o = {}) => {
  const G = GEO.eu, N = o.noc;
  const fill = (k, i) => (o.zvyrazni && o.zvyrazni[k]) || (N ? (EUR.includes(k) && k !== 'RUS' ? ['#30466b', '#384f76', '#2b3f62'][i % 3] : '#26344e') : (k === 'RUS' ? '#f1e6d6' : EUR.includes(k) ? (o.jednotna || PAL[i % PAL.length]) : '#e7e2d6'));
  return `<defs>${N ? lg(id + 'b', '#132036', '#0b1424') : lg(id + 'b', '#cfe6f5', '#a9d2ee')}</defs><rect width="1200" height="640" fill="url(#${id}b)"/>`
    + `<g stroke="#b9d7ec" stroke-width="1.500" fill="none" opacity=".7">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M0 ${60 + i * 90}Q600 ${30 + i * 90} 1200 ${60 + i * 90}"/>`).join('')}</g>`
    + Object.entries(G.staty).map(([k, d]) => `<path d="${d}" fill="#4a5a6a" opacity=".12" transform="translate(4 6)"/>`).join('')
    + Object.entries(G.staty).map(([k, d], i) => `<path d="${d}" fill="${fill(k, i)}" stroke="${N ? '#5a7299' : '#fff'}" stroke-width="1.800" stroke-linejoin="round"/>`).join('')
    + (o.rieky === false ? '' : `<g fill="none" stroke="#3f8fd8" stroke-width="2.600" stroke-linecap="round">${Object.values(G.rieky).map(d => `<path d="${d}"/>`).join('')}</g><g fill="none" stroke="#e3f2fd" stroke-width="1.400" stroke-dasharray="5 22">${Object.values(G.rieky).map((d, i) => `<path d="${d}"><animate attributeName="stroke-dashoffset" values="0;-54" dur="${(2.6 + (i % 3) * 0.4).toFixed(1)}s" repeatCount="indefinite"/></path>`).join('')}</g>`)
    + `<path d="${G.rieky.dunaj}" fill="none" stroke="#bfe0ff" stroke-width="1.600" stroke-dasharray="8 12"><animate attributeName="stroke-dashoffset" values="0;-40" dur="2.500s" repeatCount="indefinite"/></path>`
    + (o.mesta === false ? '' : `<g>${Object.entries(G.mesta).filter(([k]) => EUR.includes(k)).map(([k, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${k === 'SVK' ? 6 : 4}" fill="${k === 'SVK' ? '#c62828' : '#37474f'}" stroke="#fff" stroke-width="2"/>`).join('')}</g>`)
    + (o.extra || '') + rose(64, 70) + (o.znak ? znak(o.znak, o.ram || '#f9a825') : '');
};
