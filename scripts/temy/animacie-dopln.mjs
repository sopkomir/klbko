// Doplnkové animácie (14. 12.) pre scény, ktoré sa takmer nehýbali (meranie: k/motion.cjs, podiel zmenených pixelov pod 1,25 %).
// 1) PREHLIADKA: krúžok postupne rozsvieti každý popísaný bod (poradie podľa bodov). Nič popísané sa nehýbe.
// 2) EXTRA: vecná animácia pre konkrétnu scénu (súradnice v rámci viewBox 0 0 1200 640).
import { F } from './kresby.mjs';
const mot = (path, dur, begin, body) => `<g><animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${body}</g>`;
const dots = (path, n, dur, body) => [...Array(n)].map((_, i) => mot(path, dur, -(dur / n) * i, body)).join('');
const flow = (d, c, w = 5, dur = 1) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="4 18"><animate attributeName="stroke-dashoffset" values="44;0" dur="${dur}s" repeatCount="indefinite"/></path>`;
const glow = (x, y, r, c, dur = 1.6, o = 0.45) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;${o};0" dur="${dur}s" repeatCount="indefinite"/></circle>`;
const blink = (x, y, r, c, dur, from, to) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${from};${from + 0.01};${to};${to + 0.01};1" dur="${dur}s" repeatCount="indefinite"/></circle>`;
const rise = (x, y, h, c, r, n, dur) => [...Array(n)].map((_, i) => `<circle cx="${x + (i % 3) * 14 - 14}" cy="${y}" r="${r}" fill="${c}" opacity="0"><animate attributeName="cy" values="${y};${y - h}" dur="${dur}s" begin="${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${dur}s" begin="${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('');
const drop = (x, y0, y1, c, dur, begin = 0) => `<ellipse cx="${x}" cy="${y0}" rx="6" ry="9" fill="${c}"><animate attributeName="cy" values="${y0};${y1}" keyTimes="0;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></ellipse>`
  + `<ellipse cx="${x}" cy="${y1}" rx="6" ry="2" fill="none" stroke="${c}" stroke-width="3" opacity="0"><animate attributeName="rx" values="4;4;30" keyTimes="0;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;.8;0" keyTimes="0;.84;.9;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></ellipse>`;
const wave = (x, y, dir, c, dur = 1.8) => [0, 1, 2].map(k => `<path d="M${x} ${y - 40}q${dir * 22} 40 0 80" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;${dir * 160} 0" dur="${dur}s" begin="${(k * dur / 3).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${dur}s" begin="${(k * dur / 3).toFixed(2)}s" repeatCount="indefinite"/></path>`).join('');

export const prehliadka = (points) => {
  const n = points.length, step = 1.4, D = Math.max(6, n * step);
  return `<g pointer-events="none">${points.map((p, i) => { const x = (p.x * 12).toFixed(1), y = (p.y * 6.4).toFixed(1), a = (0.05).toFixed(3), b = (step * 0.5 / D).toFixed(3), c = (step / D).toFixed(3);
    return `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#ffffff" stroke-width="7" opacity="0"><animate attributeName="r" values="16;16;44;44" keyTimes="0;${a};${c};1" dur="${D}s" begin="${(i * step).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.95;0;0" keyTimes="0;${b};${c};1" dur="${D}s" begin="${(i * step).toFixed(1)}s" repeatCount="indefinite"/></circle>`
      + `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#ff7043" stroke-width="3.500" opacity="0"><animate attributeName="r" values="16;16;44;44" keyTimes="0;${a};${c};1" dur="${D}s" begin="${(i * step).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;${b};${c};1" dur="${D}s" begin="${(i * step).toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join('')}</g>`;
};

const EXTRA = {
  // sústo putuje tráviacou sústavou, voda v pohári sa vlní
  travenie: dots('M548 140L598 190L598 300Q640 360 640 395Q610 430 560 440Q520 460 580 480Q640 500 600 520Q540 530 525 470', 3, 9, '<circle r="11" fill="#8d5a2b" stroke="#fff" stroke-width="3"/>')
    + `<path d="M1015 290q20 -8 40 0t40 0" stroke="#e3f2fd" stroke-width="4" fill="none"><animate attributeName="d" values="M1015 290q20 -8 40 0t40 0;M1015 290q20 8 40 0t40 0;M1015 290q20 -8 40 0t40 0" dur="2s" repeatCount="indefinite"/></path>` + glow(640, 395, 40, '#ff8a65', 2.4, 0.3),
  // vzruchy idú miechou a neurónom, mozog sa rozsvecuje
  'nervova-sustava': dots('M668 420L662 470L655 520L648 585', 3, 1.8, '<circle r="8" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>') + dots('M985 119H1160', 3, 1.5, '<circle r="7" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>')
    + [[420, 180], [560, 120], [700, 200], [480, 300], [620, 280]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="26" fill="#fff59d" opacity="0"><animate attributeName="opacity" values="0;.7;0;0" keyTimes="0;.1;.25;1" dur="3s" begin="${i * 0.6}s" repeatCount="indefinite"/></circle>`).join(''),
  // svetlo letí do oka a vzruch zrakovým nervom
  'oko-zrak': flow('M160 290L370 305L770 348', '#ffeb3b', 6, 0.8) + flow('M160 345L370 330L770 348', '#ffeb3b', 6, 0.8) + glow(770, 348, 26, '#fff176', 1.2, 0.7)
    + dots('M770 350L820 375L870 400', 2, 1.2, '<circle r="7" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>'),
  // krv prúdi tepnou a žilou, moč kvapká močovodmi do mechúra
  'vylucovacia-sustava': flow('M590 10V330', '#ffcdd2', 5, 0.8) + flow('M615 330V10', '#bbdefb', 5, 0.8)
    + dots('M492 290Q520 350 560 420', 2, 2.6, '<ellipse rx="6" ry="9" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/>') + dots('M715 290Q690 350 650 420', 2, 2.6, '<ellipse rx="6" ry="9" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/>')
    + `<ellipse cx="598" cy="480" rx="60" ry="40" fill="#ffd54f" opacity=".15"><animate attributeName="ry" values="30;48;30" dur="5s" repeatCount="indefinite"/></ellipse>`,
  // zvukové vlny vchádzajú do ucha, vzruch ide sluchovým nervom
  'ucho-sluch': wave(60, 380, 1, '#7e57c2', 2.2) + glow(796, 328, 34, '#ce93d8', 1.4, 0.5)
    + dots('M800 330L860 290L925 235', 2, 1.2, '<circle r="7" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>'),
  // elektróny obiehajú obvod, žiarovka žiari
  'elektricky-obvod': dots('M297 167H899V468H297Z', 10, 8, '<circle r="7" fill="#1e88e5" stroke="#fff" stroke-width="2"/>') + glow(598, 145, 75, '#fff59d', 1.4, 0.5),
  'seriove-paralelne': dots('M700 520V120H1100V520Z', 8, 6, '<circle r="6" fill="#ffee58"/>'),
  // svetelné impulzy po lúčoch, lúč do hranola, vlnky na hladine
  svetlo: dots('M180 200L385 485L560 230', 3, 2.4, '<circle r="9" fill="#fffde7" stroke="#ffeb3b" stroke-width="4"/>') + flow('M820 230L995 215', '#ffffff', 6, 0.6)
    + `<g opacity=".6"><animate attributeName="opacity" values=".2;.8;.2" dur="2s" repeatCount="indefinite"/><path d="M1080 230L1200 250M1080 245L1200 290" stroke="#ffffff" stroke-width="3"/></g>`
    + `<path d="M770 392q20 -6 40 0t40 0t40 0" stroke="#e3f2fd" stroke-width="3" fill="none"><animate attributeName="d" values="M770 392q20 -6 40 0t40 0t40 0;M770 392q20 6 40 0t40 0t40 0;M770 392q20 -6 40 0t40 0t40 0" dur="2s" repeatCount="indefinite"/></path>`,
  'odraz-lom-svetla': dots('M160 165L320 470L480 165', 3, 2.4, '<circle r="9" fill="#fffde7" stroke="#ffeb3b" stroke-width="4"/>') + dots('M680 130L800 300L850 530', 3, 2.4, '<circle r="9" fill="#fffde7" stroke="#ffeb3b" stroke-width="4"/>'),
  // plameň žiari a iskry stúpajú, pod pohárom dym po zhasnutí
  horenie: glow(415, 225, 70, '#ffb74d', 0.9, 0.35) + rise(415, 190, 120, '#ffcc80', 3.5, 6, 2) + rise(800, 280, 120, '#b0bec5', 9, 5, 3),
  // indikátor kvapká do kadičiek
  'kyseliny-zasady': drop(250, 395, 470, '#ef5350', 1.6, 0) + drop(610, 395, 470, '#ab47bc', 1.6, 0.5) + drop(970, 395, 470, '#43a047', 1.6, 1),
  // bublinky plynu stúpajú v uzavretej fľaši
  'chemicka-reakcia': rise(600, 525, 170, '#ffffff', 6, 9, 2.4),
  // voda stúpa od koreňov stonkou k listom a kvetu
  'casti-rastliny': dots('M600 560L600 420L600 300L600 80', 4, 4, '<circle r="7" fill="#4fc3f7" stroke="#fff" stroke-width="2"/>') + dots('M600 380Q560 360 520 330', 2, 2, '<circle r="6" fill="#4fc3f7" stroke="#fff" stroke-width="2"/>'),
  // lopta letí ponad sieť
  volejbal: mot('M330 360Q560 80 760 320', 2.4, 0, '<circle r="17" fill="#fffde7" stroke="#1e88e5" stroke-width="4"/><path d="M-12 -6q12 10 24 0" stroke="#1e88e5" stroke-width="3" fill="none"/>'),
  // semafor sa strieda a reflexná vesta sa leskne
  'bezpecne-na-ceste': blink(780, 245, 24, '#ff1744', 8, 0, 0.45) + blink(780, 290, 24, '#ffc400', 8, 0.45, 0.55) + blink(780, 335, 24, '#00e676', 8, 0.55, 0.95) + glow(600, 515, 40, '#fff59d', 1, 0.7),
  // zvuk do mikrofónu, vzorky sa postupne odčítajú, súbor sa plní
  'digitalny-zvuk': wave(-40, 300, 1, '#e91e63', 2)
    + [[360, 310], [390, 250], [420, 220], [450, 250], [480, 310], [510, 370], [540, 400], [570, 370], [600, 310], [630, 250], [660, 220], [690, 250], [720, 310], [750, 370], [780, 400], [810, 370]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" fill="#ff7043" opacity="0"><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.06;.2;1" dur="4.800s" begin="${(i * 0.3).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join('')
    + flow('M300 300H330', '#3949ab', 5, 0.6) + flow('M855 300H885', '#3949ab', 5, 0.6),
  // dirigent máva taktovkou, noty stúpajú z orchestra
  'symfonicky-orchester': `<path d="M620 570L660 515" stroke="#ffffff" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 620 570;-35 620 570;15 620 570;0 620 570" dur="1.200s" repeatCount="indefinite"/></path>`
    + [[300, 400], [600, 300], [900, 420], [480, 480]].map(([x, y], i) => `<path d="M${x} ${y}v-34l18 -6v34" stroke="#6d4c41" stroke-width="4" fill="none" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 20 : -20} -120" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;0" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/></path><circle cx="${x - 4}" cy="${y}" r="7" fill="#6d4c41" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 20 : -20} -120" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;0" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/></circle>`).join(''),
  // voda v odmerke stúpa po ryskách
  jednotky: `<rect x="937" y="400" width="126" height="65" fill="#4fc3f7" opacity=".55"><animate attributeName="y" values="460;330;460" dur="6s" repeatCount="indefinite"/><animate attributeName="height" values="5;135;5" dur="6s" repeatCount="indefinite"/></rect>`
    + `<path d="M60 400v20" stroke="#e53935" stroke-width="5"><animateTransform attributeName="transform" type="translate" values="0 0;340 0;0 0" dur="5s" repeatCount="indefinite"/></path>`,
};

const smoke = (x, y, n = 3) => [...Array(n)].map((_, k) => `<circle cx="${x + k * 8}" cy="${y}" r="${10 + k * 4}" fill="#eceff1" opacity="0"><animate attributeName="cy" values="${y};${y - 90}" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.75;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('');
const sound = (x, y, dir = 1, c = '#5c6bc0', begin = 0) => [0, 1, 2].map(k => `<path d="M${x + dir * (10 + k * 14)} ${y - 12 - k * 6}q${dir * 10} ${12 + k * 6} 0 ${24 + k * 12}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.15;.4;1" dur="2.400s" begin="${begin + k * 0.15}s" repeatCount="indefinite"/></path>`).join('');
const heart = (x, y, begin = 0) => `<path d="M${x} ${y + 12}l-16 -16a9 9 0 0 1 16 -10a9 9 0 0 1 16 10z" fill="#ef5350" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -40" dur="2.400s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="2.400s" begin="${begin}s" repeatCount="indefinite"/></path>`;
const drawLine = (d, c, w, dur, begin = 0, len = 300) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len}"><animate attributeName="stroke-dashoffset" values="${len};0;0;${len}" keyTimes="0;.4;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></path>`;
const fly = (name, path, dur, w, begin = 0) => mot(path, dur, begin, F(name, 0, 0, w, { a: 'bob', amp: -5, dur: 0.6 }));
const bird = (path, dur, begin = 0) => mot(path, dur, begin, `<path d="M-14 0q7 -9 14 0q7 -9 14 0" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"><animate attributeName="d" values="M-14 0q7 -9 14 0q7 -9 14 0;M-14 0q7 5 14 0q7 5 14 0;M-14 0q7 -9 14 0q7 -9 14 0" dur=".5s" repeatCount="indefinite"/></path>`);
const walker = (y, x0, x1, dur, c = '#5c6bc0') => mot(`M${x0} ${y}H${x1}H${x0}`, dur, 0, `<circle cy="-62" r="12" fill="#f3cfb0"/><rect x="-11" y="-50" width="22" height="34" rx="8" fill="${c}"/><path d="M-6 -16v26M6 -16v26" stroke="#4e342e" stroke-width="6"><animate attributeName="d" values="M-6 -16l-6 26M6 -16l6 26;M-6 -16l6 26M6 -16l-6 26;M-6 -16l-6 26M6 -16l6 26" dur=".6s" repeatCount="indefinite"/></path>`);
Object.assign(EXTRA, {
  sikanovanie: drawLine('M440 150H590', '#e8f5e9', 6, 6) + drawLine('M440 190H660', '#e8f5e9', 6, 6, 0.8) + drawLine('M440 230H560', '#e8f5e9', 6, 6, 1.6)
    + sound(410, 330, 1, '#e53935') + heart(830, 300, 1.2) + heart(600, 300, 2),
  'stredoveka-spolocnost': `<path d="M600 495L640 450" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 600 495;-35 600 495;0 600 495" dur="1.200s" repeatCount="indefinite"/></path>`
    + smoke(150, 400) + smoke(300, 440) + bird('M-40 120Q600 40 1260 140', 12) + bird('M-40 160Q600 80 1260 170', 14, 3),
  'ms-velkost': [[862, 915, 290], [930, 985, 240], [1000, 1055, 190]].map(([a, b, top], i) => `<rect x="${a}" y="330" width="${b - a}" height="0" fill="#ffffff" opacity=".45"><animate attributeName="y" values="330;${top};${top};330" keyTimes="0;.3;.8;1" dur="4s" begin="${i * 0.6}s" repeatCount="indefinite"/><animate attributeName="height" values="0;${330 - top};${330 - top};0" keyTimes="0;.3;.8;1" dur="4s" begin="${i * 0.6}s" repeatCount="indefinite"/></rect>`).join('')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;120 0;0 0" dur="20s" repeatCount="indefinite"/><ellipse cx="600" cy="80" rx="60" ry="22" fill="#ffffff" opacity=".9"/></g>`,
  'at-school': drawLine('M1122 140a60 60 0 1 1 -120 0a60 60 0 1 1 120 0', '#fff59d', 5, 6, 0, 380) + drawLine('M1000 210H1110', '#ffffff', 5, 6, 1) + sound(1880 - 1200 + 300, 200, 1, '#fbc02d', 0.5),
  'stredoveke-mesto': walker(610, 300, 820, 12, '#8d3b2b') + smoke(890, 260) + smoke(990, 230, 2) + bird('M-40 90Q600 20 1260 110', 13),
  'ovocie-zelenina': `<circle cx="150" cy="219" r="14" fill="#e53935"><animate attributeName="cy" values="219;219;515;515" keyTimes="0;.5;.75;1" dur="5s" repeatCount="indefinite"/><animate attributeName="cx" values="150;150;397;397" keyTimes="0;.5;.75;1" dur="5s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0" keyTimes="0;.5;.9;1" dur="5s" repeatCount="indefinite"/></circle>`
    + fly('honeybee', 'M700 260Q850 180 990 260T1100 180Q900 120 700 260', 8, 46) + drop(720, 380, 470, '#4fc3f7', 1.6) + drop(870, 380, 470, '#4fc3f7', 1.6, 0.8),
  'rast-vyvin': mot('M240 450C400 420 520 380 720 225S1000 140 1095 165', 6, 0, '<circle r="11" fill="#ef6c00" stroke="#fff" stroke-width="3"/>')
    + `<rect x="34" y="555" width="32" height="6" fill="#e53935"><animate attributeName="y" values="555;70;555" dur="6s" repeatCount="indefinite"/></rect>`,
  'my-family': glow(698, 128, 40, '#fff176', 2, 0.6) + glow(108, 255, 50, '#fff59d', 2.5, 0.5) + heart(500, 380, 0) + heart(700, 400, 1.2) + sound(860, 560, 1, '#8d6e63'),
  'my-home-en': smoke(780, 60) + `<rect x="470" y="470" width="50" height="34" fill="#80deea" opacity="0"><animate attributeName="opacity" values="0;.6;0;.4;0" dur="1.400s" repeatCount="indefinite"/></rect>` + rise(697, 480, 60, '#eceff1', 7, 4, 2),
  sturovci: glow(1130, 360, 40, '#ffe082', 0.8, 0.6) + glow(158, 117, 90, '#fff3c4', 4, 0.5) + bird('M-40 200Q500 120 1260 220', 14) + flow('M10 520Q300 480 620 470', '#ffffff', 4, 1.6),
  rodina: glow(600, 159, 70, '#ef5350', 1.2, 0.35) + smoke(687, 260) + heart(330, 430, 0) + heart(900, 430, 1.2),
  'domace-zvierata': fly('butterfly', 'M100 140Q300 60 500 160T900 120Q700 220 100 140', 12, 50) + bird('M-40 80Q600 20 1260 90', 11) + sound(560, 360, 1, '#795548'),
  obec: `<path d="M600 97V75" stroke="#263238" stroke-width="4" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 600 97;360 600 97" dur="8s" repeatCount="indefinite"/></path>`
    + `<rect x="222" y="400" width="22" height="28" fill="#ffffff" stroke="#90a4ae" stroke-width="2"><animate attributeName="y" values="380;450;450" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.6;1" dur="3s" repeatCount="indefinite"/></rect>`,
  rim: flow('M0 500Q600 470 1200 495', '#ffffff', 5, 1.6) + `<path d="M420 160l40 8l-40 12z" fill="#ffca28" opacity=".8"><animateTransform attributeName="transform" type="skewY" values="0;6;0" dur="1.400s" repeatCount="indefinite"/></path>`,
  'vybrane-slova-b': flow('M1185 330Q1120 460 1110 640', '#ffffff', 5, 1.2) + `<g><animateTransform attributeName="transform" type="translate" values="0 0;140 0;0 0" dur="18s" repeatCount="indefinite"/><ellipse cx="600" cy="75" rx="55" ry="20" fill="#ffffff" opacity=".9"/></g>` + bird('M-40 140Q600 70 1260 150', 12),
  'ms-kto-ako-robi': sound(600, 390) + sound(400, 545, 1, '#795548', 0.6) + sound(400, 320, 1, '#e53935', 1.2) + sound(1060, 420, 1, '#8d6e63', 1.8)
    + [0, 1].map(k => `<ellipse cx="1050" cy="560" rx="10" ry="4" fill="none" stroke="#e1f5fe" stroke-width="3" opacity="0"><animate attributeName="rx" values="10;70" dur="2.400s" begin="${k * 1.2}s" repeatCount="indefinite"/><animate attributeName="ry" values="4;20" dur="2.400s" begin="${k * 1.2}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.400s" begin="${k * 1.2}s" repeatCount="indefinite"/></ellipse>`).join(''),
  'ms-mladata': heart(225, 300, 0) + heart(450, 500, 0.6) + heart(780, 380, 1.2) + heart(1050, 350, 1.8) + sound(820, 390, 1, '#ff7043'),
  slovesa: mot('M75 579H1125', 6, 0, '<circle r="12" fill="#ff7043" stroke="#fff" stroke-width="3"/>') + drawLine('M630 250H730', '#3949ab', 5, 3) + glow(990, 129, 70, '#e1bee7', 2, 0.5),
  'druha-svetova-vojna': glow(870, 495, 30, '#ffca28', 0.8, 0.7) + `<g><animateTransform attributeName="transform" type="translate" values="0 0;100 0;0 0" dur="20s" repeatCount="indefinite"/><ellipse cx="900" cy="60" rx="70" ry="22" fill="#eceff1" opacity=".8"/></g>`,
  rozpravanie: mot('M105 517L420 367L600 150L780 330L1095 495', 9, 0, '<circle r="13" fill="#ffca28" stroke="#5d4037" stroke-width="3"/>'),
  'ms-voda': [0, 1, 2, 3, 4].map(i => drop(250 + i * 22, 90, 230, '#4fc3f7', 1.2, i * 0.25)).join('') + flow('M720 470Q950 380 1200 290', '#ffffff', 5, 1.2) + flow('M300 640Q500 560 720 470', '#ffffff', 5, 1.2),
  'ms-zuby': `<path d="M1068 300V330" stroke="#ffca28" stroke-width="4" stroke-dasharray="3 5"><animate attributeName="stroke-dashoffset" values="16;0" dur=".4s" repeatCount="indefinite"/></path>` + [[130, 110], [180, 150], [150, 190]].map(([x, y], i) => `<path d="M${x} ${y - 10}l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3z" fill="#fff176" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.400s" begin="${i * 0.45}s" repeatCount="indefinite"/></path>`).join('') + rise(610, 300, 70, '#ffffff', 6, 6, 2),
  bajka: sound(790, 200, 1, '#263238') + [0, 1, 2].map(i => mot(`M${300 + i * 120} 150Q${340 + i * 120} 300 ${280 + i * 140} 600`, 7, i * 2.3, '<path d="M0 -8q10 8 0 16q-10 -8 0 -16z" fill="#7cb342"/>')).join(''),
  'pomer-mierka': mot('M225 392L375 309L600 257L750 249L825 159', 6, 0, '<circle r="10" fill="#e53935" stroke="#fff" stroke-width="3"/>'),
  'atmosfericky-tlak': [...Array(14)].map((_, i) => `<circle cx="${(i * 89) % 1100 + 40}" cy="${560 - (i % 7) * 70}" r="5" fill="#ffffff" opacity=".7"><animateTransform attributeName="transform" type="translate" values="0 0;${(i % 3) * 6 - 6} ${(i % 2) * 6 - 3};0 0" dur="${0.6 + (i % 4) * 0.2}s" repeatCount="indefinite"/></circle>`).join(''),
});

Object.assign(EXTRA, {
  'kontinenty-oceany': fly('sailboat', 'M60 600H1140H60', 30, 50) + mot('M-60 40H1260', 14, 0, F('airplane', 0, 0, 50)),
  'zemepisna-siet': `<ellipse cx="380" cy="330" rx="320" ry="80" fill="none" stroke="#90caf9" stroke-width="1.500" stroke-dasharray="4 8" opacity=".6"/>` + mot('M700 330A320 80 0 1 1 60 330A320 80 0 1 1 700 330', 10, 0, '<rect x="-12" y="-6" width="24" height="12" rx="3" fill="#cfd8dc"/><rect x="-30" y="-4" width="16" height="8" fill="#42a5f5"/><rect x="14" y="-4" width="16" height="8" fill="#42a5f5"/>'),
  'europa-povrch': mot('M-60 30H1260', 16, 0, F('airplane', 0, 0, 44)),
  'susedne-staty': [[209, 307], [634, 92], [505, 566]].map(([x, y], i) => `<path d="M382 500L${x} ${y}" stroke="#ff7043" stroke-width="4" fill="none" stroke-dasharray="10 14" opacity=".85"><animate attributeName="stroke-dashoffset" values="48;0" dur="1.200s" repeatCount="indefinite"/></path>`).join('') + mot('M382 500L634 92', 7, 0, F('airplane', 0, 0, 40)),
  'suradnicova-sustava': `<path d="M360 450H480V150H840" stroke="#ff7043" stroke-width="5" fill="none" stroke-dasharray="8 10"><animate attributeName="stroke-dashoffset" values="36;0" dur="1s" repeatCount="indefinite"/></path>` + mot('M360 450H480V150H840', 7, 0, '<circle r="12" fill="#ff7043" stroke="#fff" stroke-width="3"/>'),
  'europa-staty': mot('M-60 30H1260', 16, 0, F('airplane', 0, 0, 44)),
  afrika: mot('M-60 600H1260', 22, 0, F('sailboat', 0, 0, 44)),
});

export const TOUR = new Set(['sikanovanie','kontinenty-oceany','bezpecne-na-ceste','travenie','stredoveka-spolocnost','europa-povrch','zemepisna-siet','jednotky','svetlo','casti-rastliny','stredoveke-mesto','ovocie-zelenina','at-school','ms-velkost','rieky-slovenska','pohoria-slovenska','nervova-sustava','narodne-parky','kraje-slovenska','rast-vyvin','europa-staty','oko-zrak','hrady-slovenska','vylucovacia-sustava','jaskyne-slovenska','my-family','my-home-en','sturovci','elektricky-obvod','kyseliny-zasady','atmosfericky-tlak','susedne-staty','suradnicova-sustava','pomer-mierka','horenie','volejbal','vybrane-slova-b','chemicka-reakcia','rim','domace-zvierata','obec','slovensko-povrch','afrika','organizacia-tela','rodina','kelti-rimania','ms-kto-ako-robi','ms-mladata','opis-predmetu','slovesa','in-the-town','symfonicky-orchester','druha-svetova-vojna','rozpravanie','mapa','ms-voda','ucho-sluch','stavba-zeme','ms-zuby','odraz-lom-svetla','bajka','seriove-paralelne','digitalny-zvuk','unesco-slovensko']);
export default { prehliadka, EXTRA, TOUR };
