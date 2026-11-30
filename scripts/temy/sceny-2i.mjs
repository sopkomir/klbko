// Druhé kolo: matematika a informatika – jednotný štýl „zošit so štvorčekmi“.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel } from './sceny-pomocne.mjs';

const paper = (id, c = '#fbfcfe') => `<defs><pattern id="${id}" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="${c}"/><path d="M32 0H0V32" fill="none" stroke="#dfe7f1" stroke-width="1.5"/></pattern></defs><rect width="1200" height="640" fill="url(#${id})"/>`;
const card = (x, y, w, h, c = '#ffffff', st = '#dfe5ee') => panel(x, y, w, h, c, st, 22);
const apple = (x, y, s = 1) => T(x, y, `<circle r="22" fill="#e53935"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".45"/><path d="M0 -22q2 -10 8 -12" stroke="#5d4037" stroke-width="3" fill="none"/><path d="M4 -24q12 -8 16 2q-10 4 -16 -2z" fill="#7cb342"/>`, s);
const appear = (inner, t0, t1, dur, extra = '') => `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${t0};${t1};.95;1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
const cube = (x, y, a, c = '#90caf9') => `<g transform="translate(${x} ${y})"><path d="M0 0L${a} ${-a / 2}L${2 * a} 0L${a} ${a / 2}z" fill="${c}" stroke="#1565c0" stroke-width="2"/><path d="M0 0V${a}L${a} ${1.5 * a}V${a / 2}z" fill="#64b5f6" stroke="#1565c0" stroke-width="2"/><path d="M${2 * a} 0V${a}L${a} ${1.5 * a}V${a / 2}z" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/></g>`;

export default {
  /* ===== Zlomky ===== */
  zlomky: {
    svg: svg(paper('zl0') + card(40, 60, 480, 520, '#fffaf2', '#f0dfc6')
      + T(280, 330, `<circle r="200" fill="#d39b52"/><circle r="184" fill="#f3c25a"/><circle r="176" fill="#ffd77a"/>` + [[-80, -70], [60, -110], [100, 40], [-40, 90], [-110, 30], [20, -20], [-20, -130], [120, -40], [-70, 140], [60, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#d84315"/><circle cx="${x - 5}" cy="${y - 5}" r="5" fill="#ff8a65"/>`).join('')
        + `<g fill="#7cb342">${[[-30, 40], [80, -80], [-120, -40], [40, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5"/>`).join('')}</g>`
        + `<path d="M0 -200V200M-200 0H200" stroke="#8d5a2b" stroke-width="6"/>`
        + [0, 1, 2].map(i => appear(`<path d="M0 0L${[0, 200, 0][i]} ${[-200, 0, 200][i]}A200 200 0 0 1 ${[200, 0, -200][i]} ${[0, 200, 0][i]}z" fill="#ff7043" opacity=".55" stroke="#fff" stroke-width="5"/>`, (0.05 + i * 0.25).toFixed(2), (0.1 + i * 0.25).toFixed(2), 9)).join(''))
      + card(580, 60, 580, 520)
      + [[160, 2, '#1e88e5', '#e3f2fd', 1], [330, 4, '#43a047', '#e8f5e9', 2], [500, 8, '#8e24aa', '#f3e5f5', 4]].map(([y, n, c, bg, k]) => `<rect x="640" y="${y - 40}" width="460" height="80" rx="10" fill="${bg}" stroke="${c}" stroke-width="4"/>` + Array.from({ length: k }, (_, i) => `<rect x="${640 + i * 460 / n}" y="${y - 40}" width="${460 / n}" height="80" fill="${c}"><animate attributeName="opacity" values=".55;1;.55" dur="2s" begin="${i * 0.3}s" repeatCount="indefinite"/></rect>`).join('') + Array.from({ length: n - 1 }, (_, i) => `<path d="M${640 + (i + 1) * 460 / n} ${y - 40}v80" stroke="#fff" stroke-width="4"/>`).join('')).join('')
      + `<path d="M870 100V560" stroke="#e53935" stroke-width="4" stroke-dasharray="12 10"/>`),
    pts: { 'Celok': [23, 5], '1/4': [29, 37], '1/2': [64, 25], '2/4': [64, 52], '4/8': [64, 78] },
  },

  /* ===== Druhy trojuholníkov ===== */
  trojuholniky: {
    svg: svg(paper('tr0') + [[40, '#1e88e5', '#bbdefb'], [430, '#43a047', '#c8e6c9'], [820, '#fb8c00', '#ffe0b2']].map(([x]) => card(x, 170, 340, 420)).join('')
      + `<path d="M90 520L210 260L330 520z" fill="#bbdefb" stroke="#1e88e5" stroke-width="6" stroke-linejoin="round"/>` + `<path d="M130 520a40 40 0 0 0 -16 -36M290 520a40 40 0 0 1 16 -36M196 290a36 36 0 0 0 28 0" stroke="#e53935" stroke-width="4" fill="none"/>`
      + `<path d="M490 520V260L730 520z" fill="#c8e6c9" stroke="#43a047" stroke-width="6" stroke-linejoin="round"/><path d="M490 486h34v34" stroke="#e53935" stroke-width="4" fill="none"/>`
      + `<path d="M850 520L990 400L1130 520z" fill="#ffe0b2" stroke="#fb8c00" stroke-width="6" stroke-linejoin="round"/><path d="M960 426a40 40 0 0 0 60 0" stroke="#e53935" stroke-width="5" fill="none"/>`
      + T(600, 80, card(-210, -60, 420, 120, '#fffdf5', '#eadcc0') + `<path d="M-150 30H150" stroke="#37474f" stroke-width="4"/>` + [['#e53935', 0, 60], ['#43a047', 60, 120], ['#1e88e5', 120, 180]].map(([c, a, b], i) => `<path d="M0 30L${r1(-110 * Math.cos(a * Math.PI / 180))} ${r1(30 - 110 * Math.sin(a * Math.PI / 180))}A110 110 0 0 1 ${r1(-110 * Math.cos(b * Math.PI / 180))} ${r1(30 - 110 * Math.sin(b * Math.PI / 180))}z" fill="${c}" opacity=".75"><animate attributeName="opacity" values="0;0;.8;.8" keyTimes="0;${(i * 0.25).toFixed(2)};${(i * 0.25 + 0.2).toFixed(2)};1" dur="6s" repeatCount="indefinite"/></path>`).join('') + `<circle cy="30" r="6" fill="#37474f"/>`)),
    pts: { 'Ostrouhlý': [18, 32], 'Pravouhlý': [45, 34], 'Tupouhlý': [78, 54], 'Súčet uhlov 180°': [50, 3] },
  },

  /* ===== Pytagorova veta ===== */
  'pytagorova-veta': {
    svg: svg(paper('py0') + (() => {
      const u = 46, A = [380, 250], B = [380, 250 + 3 * u], C = [380 + 4 * u, 250 + 3 * u]; // pravý uhol pri B
      const grid = (pts, n, c, f) => `<path d="M${pts.map(p => p.join(' ')).join('L')}z" fill="${f}" stroke="${c}" stroke-width="4"/>` + Array.from({ length: n - 1 }, (_, i) => { const k = (i + 1) / n; const P = (a, b) => [r1(a[0] + (b[0] - a[0]) * k), r1(a[1] + (b[1] - a[1]) * k)]; const p1 = P(pts[0], pts[1]), p2 = P(pts[3], pts[2]), q1 = P(pts[1], pts[2]), q2 = P(pts[0], pts[3]); return `<path d="M${p1.join(' ')}L${p2.join(' ')}M${q1.join(' ')}L${q2.join(' ')}" stroke="${c}" stroke-width="1.5" opacity=".7"/>`; }).join('');
      const sqA = [A, B, [B[0] - 3 * u, B[1]], [A[0] - 3 * u, A[1]]], sqB = [B, C, [C[0], C[1] + 4 * u], [B[0], B[1] + 4 * u]];
      const dx = C[0] - A[0], dy = C[1] - A[1]; const sqC = [A, [A[0] + dy, A[1] - dx], [C[0] + dy, C[1] - dx], C];
      return grid(sqA, 3, '#e53935', '#ffcdd2') + grid(sqB, 4, '#43a047', '#c8e6c9') + grid(sqC, 5, '#1e88e5', '#bbdefb')
        + `<path d="M${A.join(' ')}L${B.join(' ')}L${C.join(' ')}z" fill="#fff59d" stroke="#37474f" stroke-width="5" stroke-linejoin="round"/><path d="M${B[0]} ${B[1] - 26}h26v26" stroke="#37474f" stroke-width="4" fill="none"/>`
        + `<path d="M${sqC.map(p => p.join(' ')).join('L')}z" fill="#1e88e5" opacity="0"><animate attributeName="opacity" values="0;.35;0" dur="3s" repeatCount="indefinite"/></path>`;
    })()
      + T(1000, 320, card(-150, -150, 300, 300) + [[-60, -70, '#e53935', 3], [60, -70, '#43a047', 4], [0, 70, '#1e88e5', 5]].map(([x, y, c, n]) => `<g transform="translate(${x} ${y})"><rect x="-${n * 9}" y="-${n * 9}" width="${n * 18}" height="${n * 18}" fill="${c}" opacity=".25" stroke="${c}" stroke-width="3"/>${Array.from({ length: n - 1 }, (_, i) => `<path d="M${-n * 9 + (i + 1) * 18} ${-n * 9}v${n * 18}M${-n * 9} ${-n * 9 + (i + 1) * 18}h${n * 18}" stroke="${c}" stroke-width="1"/>`).join('')}</g>`).join('') + `<path d="M-8 -70h16M0 -78v16" stroke="#37474f" stroke-width="5"/><path d="M-30 -4h60M-30 8h60" stroke="#37474f" stroke-width="5"/>`)),
    pts: { 'Odvesna a = 3': [26, 50], 'Odvesna b = 4': [39, 76], 'Prepona c = 5': [46, 24], 'Pravý uhol': [36, 56], '9 + 16 = 25': [83, 6] },
  },

  /* ===== Algoritmus ===== */
  algoritmus: {
    svg: svg(paper('al0', '#f6f9fc') + card(110, 40, 660, 560, '#ffffff', '#d5deea')
      + (() => { const S = 120, X = 140, Y = 70; let g = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) g += `<rect x="${X + c * S + 4}" y="${Y + r * S + 4}" width="${S - 8}" height="${S - 8}" rx="12" fill="${(r + c) % 2 ? '#f1f5fa' : '#e8eef6'}"/>`;
        g += `<rect x="${X + 4 * S + 4}" y="${Y + 4}" width="${S - 8}" height="${S - 8}" rx="12" fill="#c8e6c9"/><path d="M${X + 4 * S + 40} ${Y + 96}V${Y + 24}l44 14l-44 14" stroke="#2e7d32" stroke-width="6" fill="#43a047" stroke-linejoin="round"/>`;
        g += `<rect x="${X + 3 * S + 4}" y="${Y + 2 * S + 4}" width="${S - 8}" height="${S - 8}" rx="12" fill="#ffcdd2"/><g transform="translate(${X + 3.5 * S} ${Y + 2.5 * S})"><rect x="-34" y="-30" width="68" height="60" rx="6" fill="#8d6e63"/><path d="M-34 -10h68M-34 10h68M-10 -30v20M14 -10v20M-4 10v20" stroke="#6d4c41" stroke-width="3"/></g>`;
        const path = `M${X + 60} ${Y + 3 * S + 60}H${X + 2 * S + 60}V${Y + 60}H${X + 4 * S + 60}`;
        g += `<path d="${path}" stroke="#ffa726" stroke-width="6" fill="none" stroke-dasharray="14 12" stroke-linejoin="round"/>`;
        g += `<g><animateMotion path="${path}" dur="9s" repeatCount="indefinite" rotate="auto"/><g><rect x="-34" y="-30" width="68" height="60" rx="14" fill="#5c6bc0"/><rect x="-24" y="-20" width="48" height="26" rx="8" fill="#e8eaf6"/><circle cx="-8" cy="-7" r="5" fill="#1a237e"/><circle cx="12" cy="-7" r="5" fill="#1a237e"/><path d="M34 -10l14 10l-14 10z" fill="#ffca28"/><rect x="-30" y="30" width="20" height="10" rx="3" fill="#3949ab"/><rect x="10" y="30" width="20" height="10" rx="3" fill="#3949ab"/></g></g>`;
        g += `<circle cx="${X + 60}" cy="${Y + 3 * S + 60}" r="14" fill="none" stroke="#5c6bc0" stroke-width="4"/>`;
        return g; })()
      + T(990, 320, card(-170, -260, 340, 520) + [['step', '#43a047'], ['step', '#43a047'], ['left', '#fb8c00'], ['step', '#43a047'], ['step', '#43a047'], ['step', '#43a047'], ['right', '#1e88e5'], ['step', '#43a047'], ['step', '#43a047']].map(([k, c], i) => `<g transform="translate(0 ${-216 + i * 54}) scale(.82)"><rect x="-130" y="-30" width="260" height="60" rx="14" fill="${c}" opacity=".15"/><rect x="-130" y="-30" width="260" height="60" rx="14" fill="none" stroke="${c}" stroke-width="3"/>${k === 'step' ? `<path d="M-40 0H30M14 -16l20 16l-20 16" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${k === 'left' ? '20 16V0Q20 -18 0 -18H-30' : '-20 16V0Q-20 -18 0 -18H30'}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${k === 'left' ? '-40 -18l16 -14v28z' : '40 -18l-16 -14v28z'}" fill="${c}"/>`}<rect x="-130" y="-30" width="260" height="60" rx="14" fill="#ffeb3b" opacity="0"><animate attributeName="opacity" values="0;0;.45;0;0" keyTimes="0;${(i / 9).toFixed(3)};${((i + 0.5) / 9).toFixed(3)};${((i + 1) / 9).toFixed(3)};1" dur="9s" repeatCount="indefinite"/></rect></g>`).join(''))),
    pts: { 'Štart': [17, 71], 'Príkaz: krok': [83, 8], 'Otočenie': [83, 33], 'Prekážka': [47, 50], 'Cieľ': [57, 9] },
  },

  /* ===== Obvod a obsah obdĺžnika ===== */
  'obvod-obsah': {
    svg: svg(paper('oo0') + (() => { const u = 80, X = 200, Y = 120; let g = `<rect x="${X}" y="${Y}" width="${5 * u}" height="${3 * u}" fill="#fff"/>`;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c; g += `<rect x="${X + c * u + 3}" y="${Y + r * u + 3}" width="${u - 6}" height="${u - 6}" rx="6" fill="#81c784"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(0.03 + i * 0.05).toFixed(2)};${(0.06 + i * 0.05).toFixed(2)};.95;1" dur="10s" repeatCount="indefinite"/></rect>`; }
      g += `<rect x="${X}" y="${Y}" width="${5 * u}" height="${3 * u}" fill="none" stroke="#1e88e5" stroke-width="8"/>` + Array.from({ length: 16 }, (_, i) => { const p = i < 5 ? [X + i * u, Y] : i < 8 ? [X + 5 * u, Y + (i - 5) * u] : i < 13 ? [X + 5 * u - (i - 8) * u, Y + 3 * u] : [X, Y + 3 * u - (i - 13) * u]; return `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#1565c0"/>`; }).join('');
      g += `<g><animateMotion path="M${X} ${Y}h${5 * u}v${3 * u}h${-5 * u}z" dur="8s" repeatCount="indefinite" rotate="auto"/><g transform="translate(0 -14)"><ellipse cx="-14" rx="10" ry="7" fill="#4e342e"/><ellipse cx="2" rx="7" ry="6" fill="#5d4037"/><circle cx="16" r="7" fill="#4e342e"/><path d="M-14 0l-6 12M-14 0l-6 -12M2 0l0 12M2 0l0 -12M10 0l6 12M10 0l6 -12M20 -4l8 -10M20 4l8 10" stroke="#4e342e" stroke-width="2"/></g></g>`;
      g += `<path d="M${X} ${Y + 3 * u + 40}h${5 * u}" stroke="#e53935" stroke-width="4"/><path d="M${X} ${Y + 3 * u + 30}v20M${X + 5 * u} ${Y + 3 * u + 30}v20" stroke="#e53935" stroke-width="4"/>`;
      return g; })()
      + T(960, 300, card(-150, -150, 300, 300) + `<path d="M-90 -60H90" stroke="#1e88e5" stroke-width="10" stroke-linecap="round"/><path d="M-90 -76v32M90 -76v32" stroke="#1e88e5" stroke-width="4"/><rect x="-40" y="10" width="80" height="80" rx="6" fill="#81c784" stroke="#2e7d32" stroke-width="4"/>`)),
    pts: { 'Obvod': [33, 14], 'Obsah': [33, 38], 'Strana a = 5': [33, 72], 'Jednotky': [80, 15] },
  },

  /* ===== Percentá ===== */
  percenta: {
    svg: svg(paper('pc0') + card(70, 40, 560, 560)
      + (() => { const S = 48, X = 110, Y = 80; let g = ''; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const col = r < 2 ? '#ffb74d' : r < 5 ? '#64b5f6' : '#81c784'; g += `<rect x="${X + c * S + 2}" y="${Y + r * S + 2}" width="${S - 4}" height="${S - 4}" rx="5" fill="${col}"><animate attributeName="opacity" values=".25;.25;1;1;.25" keyTimes="0;${(r * 0.08).toFixed(2)};${(r * 0.08 + 0.04).toFixed(2)};.95;1" dur="9s" repeatCount="indefinite"/></rect>`; }
        g += `<rect x="${X}" y="${Y}" width="${S}" height="${S}" rx="6" fill="none" stroke="#e53935" stroke-width="6"><animate attributeName="stroke-width" values="4;9;4" dur="1.4s" repeatCount="indefinite"/></rect>`; return g; })()
      + T(930, 320, card(-210, -230, 420, 460) + `<circle r="150" fill="#eceff1"/><path d="M0 0V-150A150 150 0 0 1 150 0z" fill="#29b6f6"><animateTransform attributeName="transform" type="scale" values="1;1.06;1" dur="2s" repeatCount="indefinite"/></path><circle r="150" fill="none" stroke="#fff" stroke-width="4"/><path d="M0 0V-150M0 0H150" stroke="#fff" stroke-width="5"/>`)),
    pts: { '1 %': [9, 17], '20 %': [33, 21], '30 %': [33, 42], '50 %': [33, 73], 'Koláčový graf': [78, 50] },
  },

  /* ===== Násobilka ===== */
  nasobilka: {
    svg: svg(paper('na0') + card(60, 50, 520, 540, '#fffaf6', '#f1ddd0')
      + Array.from({ length: 12 }, (_, i) => apple(150 + (i % 4) * 100, 170 + Math.floor(i / 4) * 130, 1.6)).join('')
      + `<rect x="96" y="120" width="428" height="100" rx="20" fill="none" stroke="#1e88e5" stroke-width="5" stroke-dasharray="14 10"><animateTransform attributeName="transform" type="translate" values="0 0;0 130;0 260;0 0" keyTimes="0;.33;.66;1" calcMode="discrete" dur="6s" repeatCount="indefinite"/></rect>`
      + card(640, 50, 500, 250) + T(890, 175, rot(Array.from({ length: 12 }, (_, i) => apple(-90 + Math.floor(i / 3) * 60, -60 + (i % 3) * 60, 1)).join(''), 0, 0, [0, 0], 1))
      + card(640, 340, 500, 250) + [0, 1, 2].map(b => T(740 + b * 150, 520, `<path d="M-60 -40H60L48 30H-48z" fill="#d7a35a"/><path d="M-60 -40H60" stroke="#a1783a" stroke-width="8"/><path d="M-40 -10h80M-44 10h88" stroke="#b8894a" stroke-width="3"/>` + [0, 1, 2, 3].map(i => apple(-36 + i * 24, -54, 0.8)).join(''))).join('')),
    pts: { 'Jeden rad': [26, 13], '3 rady po 4': [26, 85], 'Vymeň činitele': [75, 6], 'Delenie': [75, 56] },
  },

  /* ===== Uhly ===== */
  uhly: {
    svg: svg(paper('uh0') + T(600, 480, `<path d="M-400 0A400 400 0 0 1 400 0z" fill="#e3f2fd" fill-opacity=".8" stroke="#90caf9" stroke-width="4"/>` + Array.from({ length: 37 }, (_, i) => `<path d="M${r1(-400 * Math.cos(i * 5 * Math.PI / 180))} ${r1(-400 * Math.sin(i * 5 * Math.PI / 180))}L${r1(-(i % 2 ? 380 : 360) * Math.cos(i * 5 * Math.PI / 180))} ${r1(-(i % 2 ? 380 : 360) * Math.sin(i * 5 * Math.PI / 180))}" stroke="#64b5f6" stroke-width="${i % 2 ? 2 : 4}"/>`).join('')
      + `<path d="M-60 0H-20V-40" fill="none"/><path d="M0 0H440" stroke="#1e88e5" stroke-width="10" stroke-linecap="round"/>`
      + `<path d="M0 0L120 0A120 120 0 0 0 0 -120" fill="none"/>`
      + `<g><animateTransform attributeName="transform" type="rotate" values="0;-30;-90;-90;-140;-180;-180;0" keyTimes="0;.12;.3;.42;.6;.75;.9;1" dur="12s" repeatCount="indefinite"/><path d="M0 0H430" stroke="#e53935" stroke-width="10" stroke-linecap="round"/><circle cx="430" r="10" fill="#e53935"/></g>`
      + `<path d="M28 -28v-0" />` + `<path d="M0 -40h40v40" stroke="#e53935" stroke-width="3" fill="none" opacity=".5"/>`
      + `<circle r="14" fill="#263238"/>`) + `<rect y="480" width="1200" height="160" fill="#f6f9fc" opacity=".6"/>`),
    pts: { 'Vrchol': [50, 82], 'Rameno': [82, 82], 'Ostrý uhol': [76, 50], 'Pravý uhol': [50, 5], 'Tupý uhol': [27, 22], 'Priamy uhol': [16, 82] },
  },

  /* ===== Kruh a kružnica ===== */
  'kruh-kruznica': {
    svg: svg(paper('kk0') + card(40, 60, 540, 520) + card(620, 60, 540, 520)
      + T(310, 330, `<circle r="200" fill="none" stroke="#1e88e5" stroke-width="10"/>` + rot(`<path d="M0 0H200" stroke="#e53935" stroke-width="8" stroke-linecap="round"/><circle cx="200" r="10" fill="#e53935"/>`, 0, 0, [0, 360], 8) + `<circle r="12" fill="#263238"/>`)
      + T(890, 330, `<circle r="200" fill="#ffe082"/><circle r="200" fill="none" stroke="#1e88e5" stroke-width="10"/>` + rot(`<path d="M-200 0H200" stroke="#43a047" stroke-width="8" stroke-linecap="round"/>`, 0, 0, [0, 180], 8) + `<circle r="10" fill="#263238"/><circle cx="-60" cy="-80" r="40" fill="#fff" opacity=".25"/>`)),
    pts: { 'Kružnica': [12, 14], 'Polomer': [36, 45], 'Stred': [26, 56], 'Kruh': [86, 14], 'Priemer': [74, 45] },
  },

  /* ===== Lineárne rovnice ===== */
  rovnice: {
    svg: svg(paper('ro0') + T(600, 600, `<path d="M-90 0L-50 -40H50L90 0z" fill="#6d4c41"/><rect x="-12" y="-420" width="24" height="390" rx="6" fill="#8d6e63"/><path d="M0 -440l-20 28h40z" fill="#ffca28"/>`
      + `<g><path d="M-420 -400H420" stroke="#6d4c41" stroke-width="14" stroke-linecap="round"/>`
      + [-1, 1].map(sd => `<path d="M${sd * 400} -400L${sd * 400 - 110} -260M${sd * 400} -400L${sd * 400 + 110} -260" stroke="#8d6e63" stroke-width="3"/><path d="M${sd * 400 - 140} -260H${sd * 400 + 140}Q${sd * 400 + 120} -220 ${sd * 400} -220Q${sd * 400 - 120} -220 ${sd * 400 - 140} -260z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4"/>`).join('')
      + [-500, -430, -360].map(x => `<rect x="${x - 28}" y="-326" width="56" height="64" rx="8" fill="#1e88e5"/><rect x="${x - 28}" y="-326" width="56" height="16" rx="8" fill="#64b5f6"/><path d="M${x - 10} -298l20 20M${x + 10} -298l-20 20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')
      + `<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.4;.5;.95;1" dur="8s" repeatCount="indefinite"/><path d="M-300 -262L-286 -318H-234L-220 -262z" fill="#546e7a"/><rect x="-272" y="-334" width="24" height="16" rx="6" fill="none" stroke="#546e7a" stroke-width="5"/>${num('5', -268, -306, 14, 26, '#fff', 4)}</g>`
      + `<path d="M256 -262L270 -340H330L344 -262z" fill="#455a64"/><rect x="284" y="-358" width="32" height="20" rx="8" fill="none" stroke="#455a64" stroke-width="6"/>` + num('15', 278, -320, 14, 28, '#fff', 4, 12)
      + `<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.4;.5;.95;1" dur="8s" repeatCount="indefinite"/><path d="M390 -262L404 -318H456L470 -262z" fill="#455a64"/><rect x="418" y="-334" width="24" height="16" rx="6" fill="none" stroke="#455a64" stroke-width="5"/>${num('5', 422, -306, 14, 26, '#fff', 4)}</g>`
      + `</g>`)
      + T(600, 560, appear(`<rect x="-190" y="-50" width="380" height="80" rx="20" fill="#fff" stroke="#43a047" stroke-width="4"/><rect x="-150" y="-30" width="40" height="44" rx="6" fill="#1e88e5"/><path d="M-80 -16h30M-80 0h30" stroke="#37474f" stroke-width="5"/>` + num('5', -20, -30, 16, 40, '#2e7d32', 6) + `<path d="M60 -8l20 20l40 -44" stroke="#43a047" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, '.55', '.6', 8))),
    pts: { 'Neznáma': [12, 47], 'Ľavá strana': [22, 24], 'Pravá strana': [82, 24], 'Rovnováha': [50, 4], 'Riešenie': [50, 97] },
  },

  /* ===== Desatinné čísla ===== */
  'desatinne-cisla': {
    svg: svg(paper('dc0') + card(60, 60, 1080, 220)
      + `<path d="M120 200H1080" stroke="#37474f" stroke-width="6" stroke-linecap="round"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${120 + i * 96} ${i === 5 ? 160 : i % 10 ? 176 : 150}V224" stroke="${i === 5 ? '#e53935' : '#37474f'}" stroke-width="${i % 5 ? 4 : 7}"/>`).join('')
      + num('0', 110, 236, 16, 28, '#37474f', 4) + num('1', 1070, 236, 16, 28, '#37474f', 4) + num('0', 554, 236, 12, 22, '#e53935', 4) + `<path d="M574 258l-4 8" stroke="#e53935" stroke-width="4" stroke-linecap="round"/>` + num('5', 580, 236, 12, 22, '#e53935', 4)
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;96 0;192 0;288 0;384 0;480 0;576 0;672 0;768 0;864 0;960 0" calcMode="discrete" dur="11s" repeatCount="indefinite"/><path d="M120 140l-18 -30h36z" fill="#ff7043"/></g>`
      + card(60, 320, 500, 280, '#fffaf0', '#ead8b5') + T(310, 460, `<circle cx="-120" r="80" fill="#e0e0e0" stroke="#bdbdbd" stroke-width="6"/><circle cx="-120" r="54" fill="#ffd54f" stroke="#f9a825" stroke-width="5"/>` + num('1', -132, -22, 14, 40, '#795548', 6) + [[40, -40, 1], [110, -20, 0.8], [60, 40, 0.7], [140, 60, 0.6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="44" fill="#d7a35a" stroke="#a1783a" stroke-width="5"/><circle r="30" fill="none" stroke="#a1783a" stroke-width="3"/></g>`).join(''))
      + card(620, 320, 520, 280) + T(880, 460, `<rect x="-220" y="-50" width="440" height="100" rx="10" fill="#e3f2fd" stroke="#1e88e5" stroke-width="4"/>` + Array.from({ length: 4 }, (_, i) => `<rect x="${-220 + i * 44}" y="-50" width="44" height="100" fill="#42a5f5"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;${(i * 0.2).toFixed(1)};${(i * 0.2 + 0.1).toFixed(2)};1" dur="6s" repeatCount="indefinite"/></rect>`).join('') + Array.from({ length: 9 }, (_, i) => `<path d="M${-176 + i * 44} -50v100" stroke="#fff" stroke-width="3"/>`).join(''))),
    pts: { 'Číselná os': [8, 18], 'Polovica': [50, 38], 'Peniaze': [26, 56], 'Desatiny': [73, 56], 'Šípka': [50, 12] },
  },

  /* ===== Deliteľnosť ===== */
  delitelnost: {
    svg: svg(paper('de0') + card(40, 40, 560, 270) + card(40, 340, 560, 270) + card(640, 40, 520, 570)
      + Array.from({ length: 12 }, (_, i) => `<circle cx="${210 + (i % 4) * 66}" cy="${100 + Math.floor(i / 4) * 66}" r="24" fill="#42a5f5"/>`).join('') + `<rect x="166" y="56" width="352" height="220" rx="24" fill="none" stroke="#1e88e5" stroke-width="4" stroke-dasharray="12 10"/>`
      + Array.from({ length: 12 }, (_, i) => `<circle cx="${120 + (i % 6) * 72}" cy="${440 + Math.floor(i / 6) * 76}" r="24" fill="#66bb6a"/>`).join('') + `<rect x="80" y="400" width="440" height="160" rx="24" fill="none" stroke="#43a047" stroke-width="4" stroke-dasharray="12 10"/>`
      + Array.from({ length: 11 }, (_, i) => `<circle cx="${700 + i * 42}" cy="150" r="17" fill="#ef5350"/>`).join('')
      + Array.from({ length: 11 }, (_, i) => `<circle r="20" fill="#ef5350"><animate attributeName="cx" values="${700 + i * 42};${700 + i * 42};${i < 10 ? 740 + (i % 5) * 76 : 900};${i < 10 ? 740 + (i % 5) * 76 : 900}" keyTimes="0;.2;.5;1" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="150;150;${i < 10 ? 330 + Math.floor(i / 5) * 76 : 520};${i < 10 ? 330 + Math.floor(i / 5) * 76 : 520}" keyTimes="0;.2;.5;1" dur="6s" repeatCount="indefinite"/></circle>`).join('')
      + `<circle cx="900" cy="520" r="34" fill="none" stroke="#e53935" stroke-width="5" stroke-dasharray="8 6"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.5;.55;1" dur="6s" repeatCount="indefinite"/></circle>`),
    pts: { '12 = 3 · 4': [14, 9], '12 = 2 · 6': [14, 57], '11 bodiek': [74, 15], 'Zvyšok': [82, 88] },
  },

  /* ===== Kocka a kváder ===== */
  'kocka-kvader': {
    svg: svg(paper('kq0') + card(40, 40, 560, 570) + card(640, 40, 520, 570)
      + (() => { const a = 56; let g = ''; for (let l = 0; l < 3; l++) { const cubes = [0, 1, 2, 3].map(i => cube(120 + i * a, 470 - l * a - i * a / 2, a)).join(''); g += `<g><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(l * 0.22).toFixed(2)};${(l * 0.22 + 0.08).toFixed(2)};.95;1" dur="8s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 -60;0 -60;0 0;0 0;0 0" keyTimes="0;${(l * 0.22).toFixed(2)};${(l * 0.22 + 0.08).toFixed(2)};.95;1" dur="8s" repeatCount="indefinite"/>${cubes}</g>`; } return g; })()
      + (() => { const s = 100, X = 760, Y = 90; const sq = (c, r, f) => `<rect x="${X + c * s}" y="${Y + r * s}" width="${s}" height="${s}" fill="${f}" stroke="#ef6c00" stroke-width="4"/>`;
        return sq(1, 0, '#ffcc80') + sq(0, 1, '#ffe0b2') + sq(1, 1, '#ffb74d') + sq(2, 1, '#ffe0b2') + sq(3, 1, '#ffe0b2') + sq(1, 2, '#ffcc80')
          + `<g fill="none" stroke="#e53935" stroke-width="5" stroke-dasharray="10 8"><rect x="${X + s + 8}" y="${Y + 8}" width="${s - 16}" height="${s - 16}"/><rect x="${X + s + 8}" y="${Y + 2 * s + 8}" width="${s - 16}" height="${s - 16}"/><animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></g>`
          + `<path d="M${X + 1.5 * s} ${Y + s * 0.5}C${X + 2.6 * s} ${Y + s * 0.6} ${X + 2.6 * s} ${Y + 2.4 * s} ${X + 1.5 * s} ${Y + 2.5 * s}" stroke="#e53935" stroke-width="3" fill="none" stroke-dasharray="6 6"/>`; })()
      + T(900, 520, cube(-50, 0, 50, '#ffcc80').replace(/#64b5f6/g, '#ffb74d').replace(/#42a5f5/g, '#ffa726').replace(/#1565c0/g, '#ef6c00'))),
    pts: { 'Jednotkové kocky': [22, 82], 'Vrstvy': [32, 30], 'Sieť kocky': [74, 6], 'Dno a veko': [86, 39] },
  },

  /* ===== Sčítanie cez desiatku ===== */
  'scitanie-cez-desiatku': {
    svg: svg(paper('sd0') + card(120, 60, 600, 300) + card(780, 60, 360, 300)
      + (() => { const S = 108, X = 150, Y = 100; let g = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) g += `<rect x="${X + c * S + 4}" y="${Y + r * S + 4}" width="${S - 8}" height="${S - 8}" rx="14" fill="#fff" stroke="#8d6e63" stroke-width="4"/>`;
        for (let i = 0; i < 8; i++) g += `<circle cx="${X + (i % 5) * S + S / 2}" cy="${Y + Math.floor(i / 5) * S + S / 2}" r="36" fill="#e53935"/><circle cx="${X + (i % 5) * S + S / 2 - 10}" cy="${Y + Math.floor(i / 5) * S + S / 2 - 10}" r="9" fill="#fff" opacity=".4"/>`;
        for (let c = 0; c < 3; c++) g += `<rect x="${830 + c * 100}" y="${110 + 4}" width="92" height="92" rx="14" fill="#fff" stroke="#8d6e63" stroke-width="4"/>`;
        const dst = [[X + 3 * S + S / 2, Y + S + S / 2], [X + 4 * S + S / 2, Y + S + S / 2], [876, 160], [976, 160], [1076, 160]];
        for (let i = 0; i < 5; i++) { const sx = 680 + i * 100, sy = 520; const [dx, dy] = dst[i]; const t0 = (0.1 + i * 0.12).toFixed(2), t1 = (0.18 + i * 0.12).toFixed(2); g += `<circle r="36" fill="#1e88e5"><animate attributeName="cx" values="${sx};${sx};${dx};${dx}" keyTimes="0;${t0};${t1};1" dur="9s" repeatCount="indefinite"/><animate attributeName="cy" values="${sy};${sy};${dy};${dy}" keyTimes="0;${t0};${t1};1" dur="9s" repeatCount="indefinite"/></circle>`; }
        g += `<rect x="${X - 6}" y="${Y - 6}" width="${5 * S + 12}" height="${2 * S + 12}" rx="20" fill="none" stroke="#43a047" stroke-width="8" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.3;.35;1" dur="9s" repeatCount="indefinite"/></rect>`;
        return g; })()
      + `<rect x="620" y="460" width="560" height="130" rx="22" fill="#e3f2fd" stroke="#90caf9" stroke-width="3"/>`.replace('<rect', '<rect opacity=".7"')),
    pts: { 'Osem červených': [30, 7], 'Päť modrých': [78, 96], 'Plná desiatka': [45, 59], 'Zvyšok': [80, 7] },
  },
};
