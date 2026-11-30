// Druhé kolo: dejepis a občianska náuka.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, flame, steam, flagSK, flagCS, pole, SKIN, SKO } from './sceny-pomocne.mjs';

const P = K.person;
const bricks = (x, y, w, h, c = '#a0522d') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><g stroke="#000" stroke-opacity=".12" stroke-width="2">${Array.from({ length: Math.floor(h / 20) }, (_, i) => `<path d="M${x} ${y + i * 20 + 20}h${w}"/>${Array.from({ length: Math.floor(w / 40) }, (_, k) => `<path d="M${x + k * 40 + (i % 2) * 20} ${y + i * 20}v20"/>`).join('')}`).join('')}</g>`;
const puff = (x, y, c = '#9e9e9e', n = 3, dur = 4, dx = 60) => `<g fill="${c}">${Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${y}" r="20"><animate attributeName="cy" values="${y};${y - 160}" dur="${dur}s" begin="${r1(i * dur / n)}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x + dx}" dur="${dur}s" begin="${r1(i * dur / n)}s" repeatCount="indefinite"/><animate attributeName="r" values="16;46" dur="${dur}s" begin="${r1(i * dur / n)}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="${dur}s" begin="${r1(i * dur / n)}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;
const dove = (x, y, s = 1) => T(x, y, `<path d="M-40 6Q-10 -8 20 0Q40 -2 50 -14Q52 -2 40 8Q20 26 -20 20Q-34 18 -48 26Q-46 12 -40 6z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>` + rot(`<path d="M-6 0Q-20 -50 10 -70Q8 -40 20 -4z" fill="#f5f7fa" stroke="#cfd8dc" stroke-width="2"/>`, 0, 0, [-12, 14, -12], 1) + `<circle cx="40" cy="-6" r="2.6" fill="#37474f"/><path d="M50 -10l12 2l-12 4z" fill="#ffb300"/><path d="M58 -6q10 6 24 4" stroke="#558b2f" stroke-width="3" fill="none"/><ellipse cx="72" cy="-6" rx="6" ry="3" fill="#7cb342"/><ellipse cx="80" cy="0" rx="6" ry="3" fill="#7cb342"/>`, s);
const crowdHead = (x, y, c, skin = SKIN, hair = '#4e342e', d = 0) => `<g transform="translate(${x} ${y})"><path d="M-30 60Q-30 10 0 10Q30 10 30 60z" fill="${c}"/><circle cy="-8" r="20" fill="${skin}"/><path d="M-20 -10Q-20 -32 0 -30Q20 -32 20 -10Q12 -22 0 -20Q-12 -22 -20 -10z" fill="${hair}"/></g>`;

export default {
  /* ===== Priemyselná revolúcia ===== */
  'priemyselna-revolucia': {
    svg: svg(sky('#d8cfc2', '#f0e6d6', 'pr0') + `<rect y="470" width="1200" height="170" fill="#8d7b68"/><rect y="470" width="1200" height="10" fill="#a08b74"/>`
      + puff(470, 60, '#8a8178', 4, 5, 80) + puff(540, 90, '#9a9086', 3, 5, 60)
      + T(0, 0, bricks(60, 250, 420, 220, '#a0522d') + `<path d="M60 250l70 -60v60l70 -60v60l70 -60v60l70 -60v60l70 -60v60l70 -60v60z" fill="#6d4c41"/><path d="M130 190v60M200 190v60M270 190v60M340 190v60M410 190v60" stroke="#b0bec5" stroke-width="5"/>`
        + `<g fill="#ffd27a">${[90, 170, 250, 330, 410].map(x => `<path d="M${x} 300h50v60h-50z"/><path d="M${x} 330h50M${x + 25} 300v60" stroke="#6d4c41" stroke-width="3"/>`).join('')}</g><rect x="230" y="400" width="60" height="70" fill="#4e342e"/>`
        + `<rect x="450" y="70" width="40" height="180" fill="#7b3f2a"/><rect x="444" y="62" width="52" height="16" fill="#5d2e1f"/><rect x="520" y="110" width="34" height="140" fill="#7b3f2a"/><rect x="514" y="102" width="46" height="14" fill="#5d2e1f"/>`)
      // parný stroj so zotrvačníkom
      + T(720, 470, `<rect x="-160" y="-40" width="320" height="40" fill="#5d4037"/><rect x="-140" y="-150" width="150" height="110" rx="10" fill="#455a64"/><rect x="-140" y="-150" width="150" height="22" rx="10" fill="#607d8b"/><circle cx="-110" cy="-90" r="10" fill="#cfd8dc"/><circle cx="-60" cy="-90" r="10" fill="#cfd8dc"/>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;50 0;0 0" dur="1.6s" repeatCount="indefinite"/><path d="M10 -100H70" stroke="#90a4ae" stroke-width="14" stroke-linecap="round"/></g>`
        + T(110, -120, rot(`<circle r="76" fill="none" stroke="#37474f" stroke-width="16"/><g stroke="#455a64" stroke-width="9">${[0, 45, 90, 135].map(a => `<path d="M-70 0H70" transform="rotate(${a})"/>`).join('')}</g><circle r="16" fill="#263238"/><circle cx="50" cy="0" r="8" fill="#b0bec5"/>`, 0, 0, [0, 360], 1.6)) + steam(-120, -160, 2, '#ffffff', 40))
      // lokomotíva
      + `<path d="M0 600H1200" stroke="#5d4037" stroke-width="10"/><g stroke="#6d4c41" stroke-width="10">${Array.from({ length: 24 }, (_, i) => `<path d="M${10 + i * 50} 604v14"/>`).join('')}</g><path d="M0 590H1200" stroke="#9e9e9e" stroke-width="6"/>`
      + move(T(1090, 586, `<rect x="-150" y="-110" width="190" height="80" rx="10" fill="#263238"/><rect x="-170" y="-150" width="90" height="120" rx="6" fill="#37474f"/><rect x="-160" y="-140" width="60" height="44" fill="#ffe082"/><rect x="0" y="-160" width="30" height="50" fill="#263238"/><path d="M-6 -164h42v-10h-42z" fill="#212121"/><path d="M40 -60l40 30H40z" fill="#c62828"/><rect x="-170" y="-34" width="230" height="14" fill="#b71c1c"/>`
        + [-120, -50, 20].map(x => T(x, -20, rot(`<circle r="26" fill="#212121"/><circle r="18" fill="#424242"/><path d="M-18 0H18M0 -18V18" stroke="#9e9e9e" stroke-width="3"/>`, 0, 0, [0, -360], 1.2))).join('')
        + puff(15, -180, '#cfd8dc', 3, 3, -80)), '0 0;-30 0;0 0', 4)),
    pts: { 'Továreň': [22, 60], 'Komíny a dym': [42, 7], 'Parný stroj': [69, 36], 'Parná lokomotíva': [88, 70] },
  },

  /* ===== Prvá svetová vojna ===== */
  'prva-svetova-vojna': {
    svg: svg(sky('#efe7d8', '#e3d6c0', 'pv0') + `<path d="M60 320H1140" stroke="#6d4c41" stroke-width="10" stroke-linecap="round"/><path d="M60 320H1140" stroke="#a1887f" stroke-width="3" stroke-dasharray="2 18"/>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;1000 0" dur="14s" repeatCount="indefinite"/><circle cx="80" cy="320" r="16" fill="#c62828" stroke="#fff" stroke-width="4"/></g>`
      + [[156, 0], [336, 1], [516, 0], [720, 1], [900, 0], [1056, 1]].map(([x, b]) => `<path d="M${x} 320V${b ? 360 : 280}" stroke="#6d4c41" stroke-width="4"/><circle cx="${x}" cy="320" r="12" fill="#fff" stroke="#6d4c41" stroke-width="5"/>` + panel(x - 95, b ? 360 : 90, 190, 180, '#fffaf0', '#d7c5a8', 16)).join('')
      // 1914 atentát – otvorené auto
      + T(156, 200, `<path d="M-70 10h140v-24q-10 -16 -40 -16h-30l-20 -16h-30q-14 0 -20 16z" fill="#37474f"/><path d="M-40 -30h22l14 14h-36z" fill="#b0bec5"/><g fill="#212121"><circle cx="-44" cy="12" r="16"/><circle cx="44" cy="12" r="16"/></g><g fill="#9e9e9e"><circle cx="-44" cy="12" r="6"/><circle cx="44" cy="12" r="6"/></g><path d="M-8 -46q14 -10 28 0v4h-28z" fill="#2e3b4e"/><circle cx="6" cy="-52" r="8" fill="${SKIN}"/><path d="M-2 -60q8 -12 18 0" fill="#33691e"/><path d="M30 -40q20 -20 40 -10" stroke="#ef5350" stroke-width="4" fill="none" stroke-dasharray="6 6"/>`)
      // 1914 mobilizácia – pochodujúci vojaci
      + T(336, 500, [-50, 0, 50].map((x, i) => bob(`<g transform="translate(${x} 20)">${P({ h: 110, top: '#6b7a4a', bottom: '#56633a', style: 'cap', capColor: '#5b6b3a', shadow: false })}<path d="M${10} -70l10 -50" stroke="#5d4037" stroke-width="4"/></g>`, -4, 0.6, i * 0.2)).join(''))
      // zákop
      + T(516, 200, `<path d="M-90 40V-10Q-60 -30 -30 -10Q0 -30 30 -10Q60 -30 90 -10V40z" fill="#8d6e4a"/><g fill="#c2a36b" stroke="#9c7f4a" stroke-width="2">${[-70, -30, 10, 50].map(x => `<ellipse cx="${x}" cy="-14" rx="22" ry="12"/>`).join('')}${[-50, -10, 30, 70].map(x => `<ellipse cx="${x}" cy="-30" rx="22" ry="12"/>`).join('')}</g><path d="M-90 -54l20 14l20 -14l20 14l20 -14l20 14l20 -14l20 14l20 -14l20 14" stroke="#616161" stroke-width="3" fill="none"/><path d="M-12 -40q12 -20 24 0z" fill="#5b6b3a"/><path d="M-20 -40h40" stroke="#4a5a2f" stroke-width="4"/>`)
      // 1917 USA – loď cez oceán
      + T(720, 470, `<path d="M-90 40q20 -10 45 0t45 0t45 0t45 0V60H-90z" fill="#4fa8e0"/>` + move(`<path d="M-60 30h120l-16 20h-88z" fill="#455a64"/><rect x="-40" y="0" width="70" height="30" fill="#78909c"/><rect x="-20" y="-24" width="16" height="26" fill="#37474f"/><rect x="6" y="-18" width="14" height="20" fill="#37474f"/>` + puff(-12, -30, '#cfd8dc', 2, 3, -30), '-20 0;20 0;-20 0', 6))
      // 28. 10. 1918 – vlajka ČSR
      + T(830, 120, `<g transform="translate(20 10)">${pole(0, 0, 130, flagCS(110), 110)}</g>`)
      // 11. 11. 1918 – prímerie: holubica
      + dove(1056, 450, 1.1)),
    pts: { '1914: atentát': [13, 6], '1914: začiatok vojny': [28, 95], 'Zákopová vojna': [43, 6], '1917: vstup USA': [60, 95], '28. 10. 1918': [75, 6], '11. 11. 1918': [88, 95] },
  },

  /* ===== Druhá svetová vojna (SNP) ===== */
  'druha-svetova-vojna': {
    svg: svg(sky('#c9d6e3', '#eef1f4', 'dv0') + `<path d="M0 330L160 170L260 240L420 90L560 220L700 120L860 250L1000 150L1200 300V640H0z" fill="#7d8e9e"/><path d="M420 90L470 140L440 136L420 160L400 130z" fill="#eceff1"/><path d="M700 120L740 160L712 156L700 176L686 150z" fill="#eceff1"/>`
      + `<path d="M0 380Q300 300 600 360T1200 340V640H0z" fill="#5f8a4a"/><path d="M0 460Q400 400 1200 450V640H0z" fill="#86b25e"/>`
      + [[120, 360], [200, 380], [960, 350], [1060, 360], [300, 340]].map(([x, y]) => K.conifer({ x, y, s: 0.7, shadow: false })).join('')
      + T(456, 140, pole(0, -70, 70, flagCS(66), 66).replace('<circle cx="-3" cy="-14" r="8" fill="#ffca28"/>', ''))
      // Banská Bystrica
      + T(640, 430, `<rect x="-160" y="-60" width="320" height="60" fill="#e8dcc8"/>${[-130, -70, 20, 90].map((x, i) => `<rect x="${x}" y="${-90 - (i % 2) * 20}" width="50" height="${90 + (i % 2) * 20}" fill="${['#f3e5c8', '#e9d3b0', '#f6ead4', '#ecd9b8'][i]}"/><path d="M${x - 6} ${-90 - (i % 2) * 20}l31 -26l31 26z" fill="#b5533e"/><rect x="${x + 16}" y="${-60 - (i % 2) * 10}" width="16" height="20" fill="#90caf9"/>`).join('')}<rect x="-20" y="-200" width="34" height="200" fill="#f0e2c6"/><path d="M-24 -200l21 -50l21 50z" fill="#4e6b5c"/><circle cx="-3" cy="-170" r="10" fill="#fff" stroke="#8d6e63" stroke-width="3"/>`)
      // dediny
      + T(170, 560, `<rect x="-60" y="-60" width="120" height="60" fill="#d7ccc8"/><path d="M-70 -56l70 -46l70 46z" fill="#5d4037" opacity=".85"/><path d="M-30 -102l10 -20l10 22" fill="#5d4037"/><rect x="-14" y="-36" width="28" height="36" fill="#4e342e"/>` + puff(0, -110, '#90a4ae', 3, 5, 40) + `<rect x="80" y="-50" width="90" height="50" fill="#d7ccc8"/><path d="M72 -46l53 -34l53 34z" fill="#6d4c41"/>`)
      // pamätník SNP – dve polovice
      + T(870, 560, `${shadow(0, 2, 150)}<rect x="-170" y="-14" width="340" height="14" fill="#9e9e9e"/><path d="M-150 -14L-110 -200Q-60 -240 -14 -220L-14 -14z" fill="#bdbdbd"/><path d="M150 -14L110 -200Q60 -240 14 -220L14 -14z" fill="#a8a8a8"/><path d="M-14 -220V-14M14 -220V-14" stroke="#757575" stroke-width="3"/><g><animate attributeName="opacity" values=".5;1;.5" dur="2s" repeatCount="indefinite"/><path d="M0 -40C-12 -40 -14 -54 -6 -66C0 -74 0 -80 0 -86C6 -78 12 -70 12 -56C12 -46 8 -40 0 -40z" fill="#ff9800"/></g>`)
      + dove(330, 110, 1)),
    pts: { 'Povstanie v horách': [38, 8], 'Banská Bystrica': [53, 57], 'Dediny': [15, 92], 'Pamätník': [73, 50], 'Mier': [28, 26] },
  },

  /* ===== Nežná revolúcia ===== */
  'nezna-revolucia': {
    svg: svg(sky('#1c2742', '#33405f', 'nr0') + `<g fill="#fff">${[[100, 40], [300, 80], [880, 50], [1100, 90], [700, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`
      + `<rect x="0" y="180" width="260" height="280" fill="#3c4a68"/><rect x="940" y="160" width="260" height="300" fill="#3c4a68"/><g fill="#ffd54f" opacity=".75">${[[30, 220], [110, 220], [190, 220], [30, 320], [190, 320], [970, 200], [1050, 200], [1130, 200], [1050, 300], [1130, 300]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="54" rx="3"/>`).join('')}</g>`
      + `<rect x="330" y="110" width="540" height="350" fill="#58698a"/><path d="M310 110L600 30L890 110z" fill="#4a5a7a"/><g fill="#ffe082" opacity=".85">${[380, 480, 580, 680, 780].map(x => `<rect x="${x}" y="150" width="44" height="70" rx="20"/><rect x="${x}" y="270" width="44" height="70" rx="4"/>`).join('')}</g><rect x="500" y="240" width="200" height="16" fill="#8090b0"/><g stroke="#8090b0" stroke-width="4">${[510, 540, 570, 600, 630, 660, 690].map(x => `<path d="M${x} 256v24"/>`).join('')}</g><path d="M500 280H700" stroke="#8090b0" stroke-width="5"/>`
      + T(560, 30, pole(0, 0, 90, flagCS(84), 84).replace('<circle cx="-3" cy="-14" r="8" fill="#ffca28"/>', ''))
      + `<rect y="460" width="1200" height="180" fill="#2c3550"/>`
      + Array.from({ length: 22 }, (_, i) => crowdHead(40 + i * 54 + (i % 2) * 10, 520 + (i % 3) * 8, ['#7986cb', '#e57373', '#81c784', '#ffb74d', '#4db6ac', '#ba68c8', '#90a4ae'][i % 7], ['#f2c49b', '#e0ac7e', '#f6d3bb'][i % 3], ['#4e342e', '#212121', '#8d5a3b', '#bdbdbd'][i % 4])).join('')
      + [60, 200, 400, 980, 1110].map((x, i) => `<g transform="translate(${x} 520)">${rot(`<path d="M10 20L30 -50" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/><g transform="translate(32 -58)"><circle r="8" fill="none" stroke="#ffd54f" stroke-width="4"/><path d="M6 6l14 14m-6 -6l-4 4m10 2l-4 4" stroke="#ffd54f" stroke-width="4" stroke-linecap="round"/></g>`, 10, 20, [-14, 14, -14], 0.45 + i * 0.05)}</g>`).join('')
      + Array.from({ length: 22 }, (_, i) => crowdHead(20 + i * 56, 600, ['#5c6bc0', '#ef5350', '#66bb6a', '#ffa726', '#26a69a', '#ab47bc'][i % 6], ['#e0ac7e', '#f6d3bb', '#f2c49b'][i % 3], ['#212121', '#4e342e', '#8d5a3b'][i % 3])).join('')
      + [800, 870, 930].map((x, i) => `<g transform="translate(${x} 470)"><rect x="-8" y="-40" width="16" height="40" rx="3" fill="#fff8e1"/>${flame(0, -40, 0.32)}<circle cy="-50" r="30" fill="#ffca28" opacity=".15"/></g>`).join('')),
    pts: { 'Námestie': [50, 52], 'Cinkanie kľúčmi': [14, 66], 'Sviečky': [72, 62], 'Štátna vlajka': [50, 3] },
  },

  /* ===== Štúrovci ===== */
  sturovci: {
    svg: svg(sky('#f3e9d9', '#e8d9c0', 'su0') + `<rect x="760" y="60" width="300" height="300" rx="8" fill="#9fc6e3"/><path d="M760 280Q860 250 960 270T1060 260V360H760z" fill="#7da35a"/><path d="M820 280V230l20 -10v-20h20v10l30 -10v40l20 10v30z" fill="#a1887f"/><path d="M850 200v-20h10v20" fill="#8d6e63"/><path d="M760 300Q900 290 1060 310V360H760z" fill="#4f9fd1"/><path d="M910 60V360M760 210H1060" stroke="#6d4c41" stroke-width="12"/><rect x="760" y="60" width="300" height="300" fill="none" stroke="#6d4c41" stroke-width="16"/>`
      + `<rect y="420" width="1200" height="220" fill="#6d4c41"/><rect y="420" width="1200" height="20" fill="#8d6e4a"/>`
      + T(600, 430, shadow(0, 0, 260, 0.2) + `<path d="M-250 -10Q-130 -60 0 -40Q130 -60 250 -10V10Q130 -40 0 -20Q-130 -40 -250 10z" fill="#5d4037"/><path d="M-240 -16Q-130 -60 -4 -44V-200Q-130 -220 -240 -180z" fill="#fffaf0" stroke="#e0d0b0" stroke-width="3"/><path d="M240 -16Q130 -60 4 -44V-200Q130 -220 240 -180z" fill="#fffaf0" stroke="#e0d0b0" stroke-width="3"/>`
        + `<g stroke="#5d4037" stroke-width="4" stroke-linecap="round" opacity=".7">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-210 ${-170 + i * 22}Q-120 ${-186 + i * 20} -30 ${-176 + i * 22}"/><path d="M30 ${-176 + i * 22}Q120 ${-186 + i * 20} 210 ${-170 + i * 22}"/>`).join('')}</g><path d="M-190 -196q20 -6 40 0" stroke="#c62828" stroke-width="10" stroke-linecap="round"/>`
        + `<g><animateTransform attributeName="transform" type="rotate" values="0 0 -44;-6 0 -44;0 0 -44" dur="5s" repeatCount="indefinite"/></g>`)
      + T(440, 300, `<path d="M-30 120h60l-8 -50h-44z" fill="#263238"/><ellipse cx="0" cy="70" rx="22" ry="6" fill="#111"/>` + rot(`<path d="M0 80L60 -120" stroke="#8d6e63" stroke-width="3"/><path d="M60 -120Q20 -100 10 -30Q40 -70 60 -120z" fill="#fafafa" stroke="#cfd8dc" stroke-width="2"/><path d="M60 -120Q90 -80 40 -10Q50 -70 60 -120z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2"/>`, 0, 80, [-4, 4, -4], 3))
      + T(1070, 420, `<ellipse cy="0" rx="50" ry="10" fill="#bcaaa4"/><rect x="-22" y="-120" width="44" height="120" rx="6" fill="#fff8e1"/><path d="M-22 -110q12 14 22 0q10 14 22 0v-10h-44z" fill="#ffe0b2"/><path d="M0 -120v-14" stroke="#3e2723" stroke-width="3"/>` + flame(0, -130, 0.6) + `<circle cy="-160" r="60" fill="#ffca28" opacity=".15"><animate attributeName="r" values="56;66;56" dur="1s" repeatCount="indefinite"/></circle>`)),
    pts: { 'Kniha v slovenčine': [50, 46], 'Pero a atrament': [40, 18], 'Sviečka': [89, 38] },
  },

  /* ===== Studená vojna ===== */
  'studena-vojna': {
    svg: svg(sky('#c5ccd3', '#e3e6ea', 'sw0') + `<rect x="600" width="600" height="640" fill="#bfe3f7" opacity=".55"/>`
      + [[30, 170, 120, 300], [170, 150, 140, 320], [330, 200, 110, 270]].map(([x, w, ww, h]) => `<rect x="${x}" y="${470 - h}" width="${ww + 20}" height="${h}" fill="#8f979e"/>${Array.from({ length: Math.floor(h / 44) - 1 }, (_, r) => Array.from({ length: 3 }, (_, c) => `<rect x="${x + 14 + c * 40}" y="${470 - h + 20 + r * 44}" width="24" height="26" fill="#a9b1b8"/>`).join('')).join('')}`).join('')
      + [[700, '#ef9a9a', 260], [840, '#90caf9', 330], [990, '#ffe082', 280], [1100, '#a5d6a7', 300]].map(([x, c, h]) => `<rect x="${x}" y="${470 - h}" width="${110}" height="${h}" fill="${c}"/>${Array.from({ length: Math.floor(h / 44) - 1 }, (_, r) => Array.from({ length: 2 }, (_, k) => `<rect x="${x + 18 + k * 46}" y="${470 - h + 20 + r * 44}" width="28" height="26" fill="#fffde7"/>`).join('')).join('')}`).join('')
      + `<rect y="470" width="1200" height="170" fill="#9e9e9e"/><rect x="600" y="470" width="600" height="170" fill="#b0b7bd"/>`
      + `<rect x="480" y="236" width="40" height="230" fill="#9e9e9e"/><rect x="466" y="210" width="68" height="40" fill="#757575"/><rect x="474" y="218" width="52" height="16" fill="#cfd8dc"/>`
      + `<path d="M560 300H640V560H560z" fill="#d6d2c8"/><path d="M560 300Q600 280 640 300" fill="#c9c4b8"/><g stroke="#bdb6a8" stroke-width="3">${[340, 380, 420, 460, 500, 540].map(y => `<path d="M560 ${y}H640"/>`).join('')}</g><g opacity=".9"><path d="M630 330q-10 30 6 60" stroke="#e91e63" stroke-width="8" fill="none"/><path d="M626 420q-14 20 4 40" stroke="#2196f3" stroke-width="8" fill="none"/><circle cx="630" cy="500" r="8" fill="#ffeb3b"/></g>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-30 60;-30 60;0 0" keyTimes="0;.4;.6;.95;1" dur="6s" repeatCount="indefinite"/><path d="M560 470h40v34h-40z" fill="#d6d2c8"/></g><g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;40 70;40 70;0 0" keyTimes="0;.45;.65;.95;1" dur="6s" repeatCount="indefinite"/><path d="M600 500h40v30h-40z" fill="#cfcabd"/></g>`
      + T(720, 600, P({ h: 140, top: '#e53935', bottom: '#37474f', style: 'cap', capColor: '#1e88e5', arm: 'hold' }) + rot(`<path d="M40 -84L-60 -150" stroke="#6d4c41" stroke-width="7" stroke-linecap="round"/><rect x="-84" y="-166" width="34" height="22" rx="4" fill="#757575" transform="rotate(-30 -66 -156)"/>`, 40, -84, [10, -20, 10], 0.8))
      + T(470, 600, P({ h: 140, top: '#5c6bc0', bottom: '#455a64', style: 'long', hair: '#8d5a3b', arm: 'wave' }))
      + move(T(200, 560, `<path d="M-70 0V-30Q-60 -60 -30 -60H30Q60 -60 70 -30V0z" fill="#7cb3b0"/><path d="M-40 -56H30L44 -30H-50z" fill="#cfe9f7"/><g fill="#263238"><circle cx="-40" cy="0" r="16"/><circle cx="40" cy="0" r="16"/></g>`), '0 0;60 0;0 0', 5)),
    pts: { 'Berlínsky múr': [50, 40], 'Východný Berlín': [14, 20], 'Západný Berlín': [86, 20], 'Pád múru': [55, 86] },
  },

  /* ===== Renesancia a kníhtlač ===== */
  'renesancia-knihtlac': {
    svg: svg(sky('#f6e9e2', '#ecd8cc', 'rk0') + `<rect y="520" width="1200" height="120" fill="#8d6e63"/><g stroke="#795548" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 110} 520V640"/>`).join('')}</g>`
      + T(440, 520, `<rect x="-180" y="-460" width="40" height="460" fill="#6d4c41"/><rect x="140" y="-460" width="40" height="460" fill="#6d4c41"/><rect x="-200" y="-470" width="400" height="44" rx="6" fill="#5d4037"/><rect x="-180" y="-190" width="360" height="30" fill="#795548"/>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 40;0 0" dur="3s" repeatCount="indefinite"/><rect x="-14" y="-430" width="28" height="160" fill="#8d6e63"/><g stroke="#5d4037" stroke-width="4">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-14 ${-420 + i * 24}l28 12"/>`).join('')}</g><rect x="-110" y="-270" width="220" height="30" rx="4" fill="#a1887f"/></g>`
        + rot(`<path d="M0 -380H170" stroke="#5d4037" stroke-width="12" stroke-linecap="round"/><circle cx="170" cy="-380" r="12" fill="#4e342e"/>`, 0, -380, [-20, 20, -20], 3)
        + `<rect x="-120" y="-160" width="240" height="20" fill="#e0d4bf"/><rect x="-110" y="-146" width="220" height="8" fill="#fffaf0"/>`)
      // sadzobnica s písmenkami
      + T(440, 470, `<rect x="-150" y="-30" width="300" height="70" rx="6" fill="#4e342e"/><g fill="#9e9e9e">${Array.from({ length: 14 }, (_, i) => `<rect x="${-140 + i * 20}" y="-22" width="16" height="22" rx="2"/><rect x="${-140 + i * 20}" y="6" width="16" height="22" rx="2"/>`).join('')}</g><g fill="#616161">${Array.from({ length: 14 }, (_, i) => `<rect x="${-136 + i * 20}" y="${-18 + (i % 3) * 2}" width="8" height="${10 + (i % 2) * 4}"/>`).join('')}</g>`)
      // kôpka listov
      + T(880, 520, shadow(0, 0, 130) + Array.from({ length: 7 }, (_, i) => `<rect x="${-110 + (i % 2) * 6}" y="${-12 - i * 12}" width="220" height="12" fill="${i % 2 ? '#fffaf0' : '#f5ecd9'}" stroke="#d7c5a8" stroke-width="1.5"/>`).join('')
        + `<g transform="translate(-10 -100) rotate(-6)"><rect x="-90" y="-60" width="180" height="120" fill="#fffaf0" stroke="#d7c5a8" stroke-width="2"/><rect x="-70" y="-44" width="30" height="30" fill="#c62828"/><g stroke="#5d4037" stroke-width="4" stroke-linecap="round" opacity=".6">${[0, 1, 2, 3, 4].map(i => `<path d="M-30 ${-38 + i * 18}h${100 - (i % 2) * 20}"/>`).join('')}</g></g>`)
      // renesančný portrét (vymyslená osoba)
      + T(1050, 190, `<rect x="-100" y="-130" width="200" height="250" rx="6" fill="#c9a24a"/><rect x="-84" y="-114" width="168" height="218" fill="#5d6b4a"/><path d="M-84 60Q-60 -10 0 -10Q60 -10 84 60V104H-84z" fill="#7b1f2b"/><path d="M-30 -6Q0 20 30 -6" stroke="#ffd54f" stroke-width="4" fill="none"/><ellipse cx="0" cy="-50" rx="34" ry="42" fill="#f1cfae"/><path d="M-36 -50Q-40 -100 0 -96Q40 -100 36 -50Q30 -80 0 -80Q-30 -80 -36 -50z" fill="#4e342e"/><circle cx="-12" cy="-52" r="3" fill="#3e2723"/><circle cx="12" cy="-52" r="3" fill="#3e2723"/><path d="M-8 -30q8 4 16 0" stroke="#9a5b4a" stroke-width="2.4" fill="none"/>`)),
    pts: { 'Tlačiarenský lis': [37, 30], 'Sádzanie písmen': [37, 70], 'Kôpka listov': [73, 64], 'Renesančný portrét': [87, 8] },
  },

  /* ===== Zámorské objavy ===== */
  'zamorske-objavy': {
    svg: svg(sky('#bfe3f7', '#e8f6fd', 'zo0') + `<defs>${lg('zo1', '#3d9ad6', '#1d5f9c')}</defs><rect y="250" width="1200" height="390" fill="url(#zo1)"/>`
      + `<g stroke="#9fd3f2" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round">${[300, 380, 460, 540].map((y, i) => `<path d="M${-60 + (i % 2) * 40} ${y}q30 -12 60 0t60 0t60 0"><animateTransform attributeName="transform" type="translate" values="0 0;200 0" dur="${8 + i}s" repeatCount="indefinite"/></path><path d="M${600 + (i % 2) * 40} ${y + 20}q30 -12 60 0t60 0t60 0"><animateTransform attributeName="transform" type="translate" values="0 0;200 0" dur="${9 + i}s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + `<path d="M0 0H190Q170 80 200 160Q220 230 150 290Q80 320 0 330z" fill="#c9b58c"/><path d="M0 0H170Q150 80 180 160Q196 220 130 270Q70 296 0 300z" fill="#8bb36a"/>`
      + `<path d="M1200 0H1010Q1040 70 1000 150Q970 230 1040 300Q1110 330 1200 340z" fill="#c9b58c"/><path d="M1200 0H1030Q1060 70 1020 150Q994 220 1060 280Q1130 306 1200 310z" fill="#5fa046"/>` + [1090, 1150, 1110].map((x, i) => K.tree({ x, y: 120 + i * 70, s: 0.55, shadow: false })).join('')
      + `<path d="M190 200Q600 330 1000 200" stroke="#fff" stroke-width="5" stroke-dasharray="14 14" fill="none" opacity=".85"><animate attributeName="stroke-dashoffset" values="56;0" dur="1.5s" repeatCount="indefinite"/></path>`
      + `<g><animateMotion path="M260 220Q600 330 940 220" dur="14s" repeatCount="indefinite" rotate="0"/>${T(0, 0, bob(`<path d="M-90 0H90Q80 40 50 46H-60Q-86 36 -90 0z" fill="#8d5a3b"/><path d="M-90 0H90" stroke="#5d4037" stroke-width="5"/><path d="M-96 -6h40v8h-40z" fill="#6d4c41"/><path d="M-50 0V-150M10 0V-170M60 0V-110" stroke="#5d4037" stroke-width="6"/><path d="M-90 -130Q-50 -110 -14 -136V-36Q-50 -16 -90 -40z" fill="#fff8e1" stroke="#e0d0b0" stroke-width="2"/><path d="M-30 -160Q10 -140 50 -166V-40Q10 -20 -30 -44z" fill="#fffaf0" stroke="#e0d0b0" stroke-width="2"/><path d="M60 -110L100 -40H60z" fill="#fff8e1" stroke="#e0d0b0" stroke-width="2"/><path d="M10 -170l24 8l-24 8z" fill="#c62828"/>`, -6, 2.4))}</g>`
      + T(1080, 520, `<circle r="76" fill="#fffaf0" stroke="#8d6e4a" stroke-width="8"/><path d="M0 -60L12 0L0 60L-12 0z" fill="#c62828"/><path d="M0 60L12 0H-12z" fill="#37474f"/><path d="M-60 0L0 -10L60 0L0 10z" fill="#bcaaa4" opacity=".8"/>` + rot(`<path d="M0 -50L8 0H-8z" fill="#c62828"/>`, 0, 0, [-8, 8, -8], 3))),
    pts: { 'Európa': [7, 8], 'Karavela': [42, 21], 'Atlantický oceán': [50, 75], 'Amerika': [92, 8], 'Kompas': [90, 95] },
  },

  /* ===== Cesta k samostatnosti ===== */
  'cesta-k-samostatnosti': {
    svg: svg(sky('#eceff8', '#dfe3f2', 'cs0')
      + T(140, 60, pole(0, 0, 330, flagCS(250), 250)) + T(700, 60, `<g><animate attributeName="opacity" values=".35;.35;1;1;.35" keyTimes="0;.6;.7;.95;1" dur="12s" repeatCount="indefinite"/>${pole(0, 0, 330, flagSK(270), 270)}</g>`)
      + `<path d="M80 540H1120" stroke="#5c6bc0" stroke-width="12" stroke-linecap="round"/>`
      + [[156, '#11457e'], [560, '#78909c'], [760, '#ffb300'], [1000, '#0b4ea2']].map(([x, c]) => `<circle cx="${x}" cy="540" r="20" fill="#fff" stroke="${c}" stroke-width="8"/>`).join('')
      + `<path d="M400 540H720" stroke="#90a4ae" stroke-width="12"/>`
      + T(156, 470, `<g transform="translate(-40 -40) scale(.32)">${flagCS(250)}</g>`)
      + T(560, 470, `<rect x="-50" y="-36" width="100" height="44" rx="6" fill="#cfd8dc"/><path d="M-50 -20h100M-50 -4h100" stroke="#90a4ae" stroke-width="3"/><path d="M-60 -50l10 8l10 -8l10 8l10 -8l10 8l10 -8l10 8l10 -8l10 8l10 -8l10 8" stroke="#616161" stroke-width="3" fill="none"/>`)
      + T(760, 470, `<g transform="translate(-14 0)"><circle r="8" fill="none" stroke="#ffb300" stroke-width="4"/><path d="M6 6l16 16m-6 -6l-4 4m10 2l-4 4" stroke="#ffb300" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(26 4)"><rect x="-6" y="-26" width="12" height="26" rx="2" fill="#fff8e1"/>${flame(0, -26, 0.25)}</g>`)
      + T(1000, 470, `<g transform="translate(-40 -40) scale(.32)">${flagSK(250)}</g>`)
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;844 0;844 0" keyTimes="0;.8;1" dur="12s" repeatCount="indefinite"/><path d="M156 510l-14 -22h28z" fill="#c62828"/></g>`),
    pts: { '1918': [13, 92], 'Vlajka Československa': [21, 6], '1948 až 1989': [47, 92], '1989': [63, 92], 'Slovenská vlajka': [69, 6] },
  },

  /* ===== Ľudské práva ===== */
  'ludske-prava': {
    svg: svg(sky('#e8f1fb', '#f5f9fd', 'lp0') + `<defs>${rg('lp1', '#8fd3ff', '#1e88e5')}</defs>`
      + T(600, 340, rot(`<circle r="170" fill="url(#lp1)"/><path d="M-120 -80Q-60 -120 -20 -90Q0 -50 -50 -30Q-80 0 -60 40Q-90 60 -130 20Q-160 -40 -120 -80z" fill="#7cc35a"/><path d="M30 -140Q90 -130 120 -80Q100 -40 60 -60Q20 -70 30 -140z" fill="#7cc35a"/><path d="M40 10Q100 0 130 40Q120 110 70 130Q30 90 40 10z" fill="#7cc35a"/><path d="M-40 100Q0 90 10 130Q-10 160 -40 150z" fill="#7cc35a"/>`, 0, 0, [0, 0], 1) + `<ellipse cx="-60" cy="-70" rx="50" ry="30" fill="#fff" opacity=".2"/>`
        + `<circle r="210" fill="none" stroke="#ffb74d" stroke-width="4" stroke-dasharray="10 12"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="40s" repeatCount="indefinite"/></circle>`)
      + [[-90, '#e53935', '#f2c49b', 'short'], [-30, '#43a047', '#8d5524', 'long'], [30, '#fdd835', '#e0ac7e', 'cap'], [90, '#8e24aa', '#f6d3bb', 'bun'], [150, '#1e88e5', '#c68642', 'short'], [210, '#ff7043', '#f2c49b', 'long']].map(([a, c, sk, st], i) => { const rr = 250, x = 600 + rr * Math.cos(a * Math.PI / 180), y = 340 + rr * Math.sin(a * Math.PI / 180); return T(r1(x), r1(y + 60), bob(P({ h: 130, top: c, skin: sk, style: st, hair: ['#3e2723', '#212121', '#8d5a3b'][i % 3], arm: 'wave', shadow: false }), -5, 1.6, i * 0.2)); }).join('')
      + T(1030, 160, panel(-110, -100, 220, 220, '#fffaf2', '#e8d6bb', 20) + `<path d="M0 -70V70M-50 70H50" stroke="#6d4c41" stroke-width="10" stroke-linecap="round"/>` + rot(`<path d="M-70 -50H70" stroke="#6d4c41" stroke-width="8" stroke-linecap="round"/><path d="M-70 -50l-24 50h48zM70 -50l-24 50h48z" fill="none" stroke="#8d6e63" stroke-width="3"/><path d="M-94 0a24 12 0 0 0 48 0zM46 0a24 12 0 0 0 48 0z" fill="#ffca28"/>`, 0, -50, [-4, 4, -4], 3))
      + T(160, 460, panel(-110, -140, 220, 260, '#fffaf2', '#e8d6bb', 20) + `<path d="M-70 -100H70V80H-70z" fill="#fffdf5" stroke="#d7c5a8" stroke-width="3"/><g stroke="#8d6e63" stroke-width="5" stroke-linecap="round" opacity=".7">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-50 ${-74 + i * 24}h${90 - (i % 2) * 24}"/>`).join('')}</g><circle cx="44" cy="60" r="22" fill="#c62828"/><path d="M34 80l-8 30l18 -12l18 12l-8 -30" fill="#c62828"/>`)),
    pts: { 'Každý človek': [50, 10], 'Celý svet': [50, 50], 'Spravodlivosť': [86, 8], 'Dokumenty': [13, 93] },
  },

  /* ===== Rozprávka a povesť ===== */
  'rozpravka-povest': {
    svg: svg(sky('#9cc7ec', '#e9f4fb', 'rp0') + K.cloud({ x: 160, y: 80, s: 0.8 }) + K.cloud({ x: 1000, y: 120, s: 0.6 })
      + `<path d="M0 360Q200 250 420 320T820 300T1200 340V640H0z" fill="#8fbf66"/><path d="M0 430Q300 380 600 430T1200 410V640H0z" fill="#79ad52"/>`
      + `<path d="M290 340L440 160L590 340z" fill="#8a9a7a"/><path d="M375 240L440 160L505 240Q440 220 375 240z" fill="#9daf8c"/>`
      + T(440, 215, `<rect x="-90" y="-40" width="180" height="70" fill="#d8cbb4"/><g fill="#d8cbb4">${[-90, -60, -30, 0, 30, 60].map(x => `<rect x="${x + 4}" y="-54" width="20" height="16"/>`).join('')}</g><rect x="-120" y="-110" width="50" height="140" fill="#c9bba2"/><rect x="60" y="-90" width="50" height="120" fill="#c9bba2"/><path d="M-126 -110l31 -40l31 40zM54 -90l31 -40l31 40z" fill="#9c4a3a"/><rect x="-18" y="-10" width="36" height="40" rx="18" fill="#5d4037"/><g fill="#5d4f40">${[[-104, -80], [-104, -40], [76, -60], [76, -20], [-50, -20], [40, -20]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="22" rx="7"/>`).join('')}</g><path d="M-95 -150v-30" stroke="#5d4037" stroke-width="3"/><path d="M-95 -180h30l-8 8l8 8h-30z" fill="#e53935"><animate attributeName="d" values="M-95 -180h30l-8 8l8 8h-30z;M-95 -180q14 6 30 -2l-8 10l8 8q-14 -6 -30 0z;M-95 -180h30l-8 8l8 8h-30z" dur="1.4s" repeatCount="indefinite"/></path>`)
      + `<g><animateMotion path="M840 200Q720 110 640 170T840 200" dur="10s" repeatCount="indefinite"/>${T(0, 0, `<path d="M-60 0Q-20 -20 30 -6Q60 -10 80 -30Q90 -10 70 6Q40 30 -20 24Q-60 30 -90 20Q-70 10 -60 0z" fill="#43a047"/><path d="M-90 20q-20 -10 -40 6q20 0 30 10z" fill="#43a047"/><path d="M80 -30l10 -20l4 22z" fill="#2e7d32"/><circle cx="74" cy="-20" r="4" fill="#fff"/><circle cx="75" cy="-20" r="2" fill="#000"/><path d="M90 -14q16 0 22 -10" stroke="#ff7043" stroke-width="5" fill="none" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite"/></path><g fill="#a5d6a7">${[-40, -20, 0, 20].map(x => `<path d="M${x} -10l8 -14l8 14z"/>`).join('')}</g>` + rot(`<path d="M-10 -10Q-40 -90 20 -100Q10 -60 30 -10z" fill="#66bb6a"/>`, 0, -10, [-18, 18, -18], 0.8))}</g>`
      + `<path d="M0 520Q150 500 300 520V640H0z" fill="#e0c98f"/>` + [[60, 470], [160, 460]].map(([x, y]) => T(x, y, `${shadow(0, 2, 50)}<rect x="-36" y="-50" width="72" height="50" fill="#f6e6c4"/><path d="M-44 -46l44 -36l44 36z" fill="#a1785a"/><rect x="-10" y="-30" width="20" height="30" fill="#6d4c41"/>`)).join('')
      + `<g stroke="#c9a640" stroke-width="3">${Array.from({ length: 8 }, (_, i) => `<path d="M${30 + i * 30} 600v-30"/>`).join('')}</g>`
      + T(900, 520, shadow(0, 30, 220, 0.18) + `<path d="M-210 30Q-110 -10 0 10Q110 -10 210 30V-120Q110 -150 0 -130Q-110 -150 -210 -120z" fill="#fffaf0" stroke="#d7c5a8" stroke-width="3"/><path d="M0 10V-130" stroke="#d7c5a8" stroke-width="3"/><path d="M-210 30Q-110 -10 0 10Q110 -10 210 30v10Q110 0 0 20Q-110 0 -210 40z" fill="#8d3f2c"/>`
        + `<path d="M-180 -40L-140 -100L-100 -40z" fill="#9daf8c"/><rect x="-150" y="-80" width="20" height="24" fill="#d8cbb4"/><g stroke="#8d6e63" stroke-width="4" stroke-linecap="round" opacity=".6">${[0, 1, 2].map(i => `<path d="M40 ${-104 + i * 24}h${140 - i * 20}"/>`).join('')}<path d="M-180 -20h150"/></g>`)),
    pts: { 'Skutočný hrad': [37, 31], 'Drak': [66, 17], 'Kniha povestí': [75, 93], 'Kraj': [13, 66] },
  },
};
