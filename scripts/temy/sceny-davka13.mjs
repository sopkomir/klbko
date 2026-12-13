// Scény dávky 13 (14. 12.): každá s vecnou animáciou, popísané predmety stoja na mieste.
import { svg, sky, lg, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const mot = (path, dur, begin, body, rotate = '') => `<g><animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"${rotate ? ` rotate="${rotate}"` : ''}/>${body}</g>`;
const dots = (path, n, dur, body) => [...Array(n)].map((_, i) => mot(path, dur, -(dur / n) * i, body)).join('');
const draw = (d, c, w, dur, from, to, len = 600, extra = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${len}"${extra}><animate attributeName="stroke-dashoffset" values="${len};${len};0;0;${len}" keyTimes="0;${from};${to};.95;1" dur="${dur}s" repeatCount="indefinite"/></path>`;
const appear = (inner, dur, from, to = 0.95) => (from = +from, `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${from};${Math.min(from + 0.03, to - 0.01).toFixed(3)};${to};1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`);
const smoke = (x, y, n = 3, c = '#eceff1') => [...Array(n)].map((_, k) => `<circle cx="${x + k * 8}" cy="${y}" r="${10 + k * 4}" fill="${c}" opacity="0"><animate attributeName="cy" values="${y};${y - 90}" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.75;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('');
const L = { A: 'M0 24L9 0L18 24M4 14h10', B: 'M2 0V24M2 0h9a6 6 0 0 1 0 12H2M2 12h10a6 6 0 0 1 0 12H2', C: 'M18 4a11 11 0 1 0 0 16' };
const letter = (ch, x, y, c = '#37474f') => `<path d="${L[ch]}" transform="translate(${x} ${y})" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* 1 Ľudový ornament a modrotlač */
const ludove = (() => {
  const motif = (x, y, c = '#ffffff') => `<g transform="translate(${x} ${y})" fill="${c}"><circle r="9"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-18" rx="7" ry="11" transform="rotate(${a})"/>`).join('')}</g>`;
  let b = sky('#f6efe2', '#eadcc3', 'lu0') + `<rect y="520" width="1200" height="120" fill="#a1785a"/><rect y="520" width="1200" height="14" fill="#8a6447"/>`
    // bordúra hore: motív sa posúva v páse
    + `<defs><clipPath id="lu1"><rect x="0" y="20" width="1200" height="60"/></clipPath></defs><rect x="0" y="20" width="1200" height="60" fill="#1f4e9a"/><g clip-path="url(#lu1)"><g><animateTransform attributeName="transform" type="translate" values="0 0;-80 0" dur="2.400s" repeatCount="indefinite"/>${[...Array(17)].map((_, i) => motif(40 + i * 80, 50) + `<path d="M${80 + i * 80} 30l10 20l-10 20l-10 -20z" fill="#ffd54f"/>`).join('')}</g></g>`
    // modrotlač: modrá látka, vzory pribúdajú pod formou
    + `<rect x="60" y="400" width="520" height="110" fill="#1f4e9a" stroke="#163a73" stroke-width="4"/>`
    + [0, 1, 2, 3, 4].map(i => appear(motif(115 + i * 105, 455), 10, (0.1 + i * 0.16).toFixed(2))).join('')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 26;0 0;105 0;105 26;105 0;210 0;210 26;210 0;315 0;315 26;315 0;420 0;420 26;420 0;0 0" keyTimes="0;.05;.1;.16;.21;.26;.32;.37;.42;.48;.53;.58;.64;.69;.74;1" dur="10s" repeatCount="indefinite"/><rect x="80" y="370" width="70" height="40" rx="4" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><rect x="104" y="330" width="22" height="42" rx="6" fill="#6d4c41"/></g>`
    + `<rect x="600" y="455" width="70" height="40" rx="4" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><rect x="624" y="420" width="22" height="38" rx="6" fill="#6d4c41"/>`
    // keramika na hrnčiarskom kruhu
    + `<defs><clipPath id="lu2"><path d="M760 250q-40 40 -30 120q10 90 80 100q70 -10 80 -100q10 -80 -30 -120z"/></clipPath></defs><ellipse cx="810" cy="490" rx="110" ry="18" fill="#6d4c41"/><path d="M760 250q-40 40 -30 120q10 90 80 100q70 -10 80 -100q10 -80 -30 -120z" fill="#fff8e7" stroke="#8d6e63" stroke-width="4"/>`
    + `<g clip-path="url(#lu2)"><g><animateTransform attributeName="transform" type="translate" values="0 0;-120 0" dur="3s" repeatCount="indefinite"/>${[...Array(6)].map((_, i) => `<g transform="translate(${700 + i * 60} 350)"><circle r="12" fill="#e53935"/><circle r="5" fill="#ffd54f"/><path d="M-20 26q20 -14 40 0" stroke="#43a047" stroke-width="6" fill="none"/></g>`).join('')}</g><path d="M720 300H900M720 410H900" stroke="#1f4e9a" stroke-width="6"/></g>`
    + `<path d="M780 250q30 -20 60 0" stroke="#8d6e63" stroke-width="4" fill="none"/>`
    // čičmiansky dom
    + `<rect x="950" y="140" width="210" height="170" fill="#5d4037"/><path d="M935 142l120 -80l120 80z" fill="#3e2723"/>` + [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => draw(`M${968 + c * 40} ${170 + r * 36}l12 -12l12 12l-12 12z`, '#ffffff', 3, 10, (0.05 + (r * 5 + c) * 0.035).toFixed(3), (0.08 + (r * 5 + c) * 0.035).toFixed(3), 70)).join('')).join('')
    // výšivka v krúžku
    + `<circle cx="1050" cy="430" r="80" fill="#fffdf6" stroke="#bcaaa4" stroke-width="10"/>` + draw('M1050 470V420M1050 420q-30 -20 -30 -50q30 0 30 50q0 -50 30 -50q0 30 -30 50M1050 450q-30 0 -40 -20M1050 450q30 0 40 -20', '#d32f2f', 5, 8, 0.05, 0.75, 400)
    + `<path d="M1120 360l20 -40" stroke="#9e9e9e" stroke-width="3"/>`;
  return sc(b, { Modrotlač: [325, 455], 'Drevená forma': [635, 470], 'Ľudová keramika': [810, 360], 'Čičmany': [1055, 220], 'Výšivka': [1050, 440], 'Bordúra': [600, 50] });
})();

/* 2 Architektúra */
const architektura = (() => {
  let b = sky('#a9d7f5', '#eef8fd', 'ar0') + `<g><animateTransform attributeName="transform" type="translate" values="0 0;140 0;0 0" dur="24s" repeatCount="indefinite"/>${K.cloud({ x: 300, y: 70, s: 0.7 })}</g>`
    + mot('M-60 160Q600 -40 1260 160', 20, 0, '<circle r="30" fill="#ffd54f"/><circle r="40" fill="#fff59d" opacity=".4"/>')
    + `<rect y="520" width="1200" height="120" fill="#bdb29a"/><rect y="520" width="1200" height="10" fill="#9e937c"/>`
    // rotunda
    + `<rect x="60" y="380" width="140" height="140" fill="#d7ccc8" stroke="#8d6e63" stroke-width="3"/><path d="M50 382q80 -70 160 0z" fill="#8d6e63"/><path d="M115 520v-50a15 15 0 0 1 30 0v50z" fill="#5d4037"/><path d="M90 430v-16a6 6 0 0 1 12 0v16zM158 430v-16a6 6 0 0 1 12 0v16z" fill="#4e342e"/>`
    // gotika
    + `<rect x="250" y="260" width="200" height="260" fill="#cfd8dc" stroke="#607d8b" stroke-width="3"/><path d="M270 262l30 -170l30 170zM370 262l30 -170l30 170z" fill="#78909c" stroke="#546e7a" stroke-width="3"/><path d="M325 520v-70q25 -40 50 0v70z" fill="#455a64"/>`
    + `<circle cx="350" cy="340" r="36" fill="#263238"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path d="M350 340L${(350 + 34 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(340 + 34 * Math.sin(a * Math.PI / 180)).toFixed(1)}A34 34 0 0 1 ${(350 + 34 * Math.cos((a + 45) * Math.PI / 180)).toFixed(1)} ${(340 + 34 * Math.sin((a + 45) * Math.PI / 180)).toFixed(1)}z" fill="${['#e53935', '#1e88e5', '#fdd835', '#43a047'][i % 4]}" stroke="#263238" stroke-width="2"><animate attributeName="fill" values="${['#e53935', '#1e88e5', '#fdd835', '#43a047'][i % 4]};${['#1e88e5', '#fdd835', '#43a047', '#e53935'][i % 4]};${['#e53935', '#1e88e5', '#fdd835', '#43a047'][i % 4]}" dur="3s" repeatCount="indefinite"/></path>`).join('')
    + `<path d="M270 470v-60q10 -20 20 0v60zM410 470v-60q10 -20 20 0v60z" fill="#90caf9"/>`
    // renesancia
    + `<rect x="490" y="330" width="180" height="190" fill="#ffe0b2" stroke="#a1887f" stroke-width="3"/><path d="M490 330v-24h20v12h20v-12h20v12h20v-12h20v12h20v-12h20v12h20v-12h20v24z" fill="#a1887f"/>` + [0, 1, 2].map(i => `<path d="M${505 + i * 55} 520v-60a20 20 0 0 1 40 0v60z" fill="#8d6e63"/><rect x="${510 + i * 55}" y="360" width="30" height="40" fill="#fff8e1" stroke="#a1887f" stroke-width="2"/>`).join('')
    // barok
    + `<rect x="710" y="340" width="160" height="180" fill="#fff3e0" stroke="#bcaaa4" stroke-width="3"/><path d="M710 342q80 -60 160 0" fill="#ffe0b2" stroke="#bcaaa4" stroke-width="3"/><rect x="760" y="230" width="60" height="80" fill="#fff3e0" stroke="#bcaaa4" stroke-width="3"/><path d="M750 232q40 -80 80 0z" fill="#4db6ac" stroke="#00897b" stroke-width="3"/><circle cx="790" cy="150" r="10" fill="#ffd54f"><animate attributeName="opacity" values="1;.5;1" dur="2s" repeatCount="indefinite"/></circle><path d="M770 520v-60q20 -30 40 0v60z" fill="#8d6e63"/>`
    // moderná budova vo výstavbe
    + [...Array(8)].map((_, i) => appear(`<rect x="930" y="${480 - i * 40}" width="160" height="40" fill="${i % 2 ? '#81d4fa' : '#4fc3f7'}" stroke="#ffffff" stroke-width="3"/>`, 12, (0.03 + i * 0.09).toFixed(2))).join('') + `<rect x="930" y="500" width="160" height="20" fill="#546e7a"/>`
    + `<path d="M1150 520V90H990" stroke="#ffb300" stroke-width="10" fill="none"/><path d="M1150 90l-40 40" stroke="#ffb300" stroke-width="6"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 160;0 0" dur="6s" repeatCount="indefinite"/><path d="M1010 92v80" stroke="#455a64" stroke-width="3"/><rect x="990" y="172" width="40" height="20" fill="#4fc3f7" stroke="#fff" stroke-width="2"/></g>`;
  return sc(b, { 'Románska rotunda': [130, 440], 'Gotický chrám': [350, 260], 'Renesančný dom': [580, 420], 'Baroková kupola': [790, 205], 'Moderná budova': [1010, 440], 'Vitráž': [350, 340] });
})();

/* 3 Portrét */
const portret = (() => {
  const D = 12;
  let b = sky('#fbf8f3', '#f1ebe2', 'po0') + `<rect x="300" y="40" width="440" height="560" rx="6" fill="#ffffff" stroke="#e0d6c8" stroke-width="4"/>`
    + draw('M520 120C620 120 670 210 670 320S610 520 520 520S370 430 370 320S420 120 520 120Z', '#5d4037', 4, D, 0.02, 0.12, 1200)
    + draw('M520 110V530', '#90a4ae', 2, D, 0.12, 0.18, 430) + draw('M360 320H680', '#90a4ae', 2, D, 0.15, 0.2, 330) + draw('M380 290H660M390 367H650M400 418H640', '#cfd8dc', 2, D, 0.18, 0.26, 800)
    + draw('M437 320a18 12 0 1 0 36 0a18 12 0 1 0 -36 0M567 320a18 12 0 1 0 36 0a18 12 0 1 0 -36 0', '#37474f', 4, D, 0.28, 0.38, 260)
    + draw('M430 292q25 -12 50 0M560 292q25 -12 50 0', '#5d4037', 5, D, 0.38, 0.44, 140)
    + draw('M520 330V360q-8 8 -20 6M520 366q8 2 18 -2', '#795548', 4, D, 0.44, 0.52, 90)
    + draw('M485 418q35 22 70 0', '#d32f2f', 5, D, 0.52, 0.58, 90)
    + draw('M372 296q-22 0 -22 36t22 34M668 296q22 0 22 36t-22 34', '#795548', 4, D, 0.58, 0.66, 200)
    + draw('M370 300q0 -190 150 -190q150 0 150 190q-40 -120 -150 -110q-110 -10 -150 110z', '#6d4c41', 5, D, 0.66, 0.8, 900)
    + `<circle cx="455" cy="320" r="7" fill="#37474f" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.37;.38;.95;1" dur="${D}s" repeatCount="indefinite"/></circle><circle cx="585" cy="320" r="7" fill="#37474f" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.37;.38;.95;1" dur="${D}s" repeatCount="indefinite"/></circle>`
    + F('pencil', 980, 470, 140, { rot: -20 }) + F('artist_palette', 960, 230, 150, { a: 'sway', amp: 5, dur: 3 })
    + `<path d="M780 320H860M780 367H860M780 418H860" stroke="#ff8a65" stroke-width="3" stroke-dasharray="6 6"/>`;
  return sc(b, { 'Stredová čiara': [520, 170], 'Oči v polovici': [585, 320], Nos: [520, 367], 'Ústa': [520, 418], 'Uši': [690, 330], Ceruzka: [980, 470] });
})();

/* 4 Papier: papiereň a recyklácia */
const papier = (() => {
  let b = sky('#eef5f9', '#dfe9f0', 'pa0') + `<rect y="520" width="1200" height="120" fill="#9e9e9e"/><rect y="520" width="1200" height="10" fill="#757575"/>`
    + K.tree({ x: 110, y: 520, s: 0.9 }) + F('wood', 210, 480, 90)
    + `<path d="M250 470L330 400" stroke="#78909c" stroke-width="16"/>` + dots('M260 460L330 400L345 420', 4, 2, '<rect x="-5" y="-4" width="10" height="8" fill="#a1887f"/>')
    // kaďa s drevnou hmotou
    + `<path d="M320 400h160l-16 120h-128z" fill="#90a4ae" stroke="#607d8b" stroke-width="4"/><ellipse cx="400" cy="402" rx="80" ry="14" fill="#efe6d2"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-25 400 330;25 400 330;-25 400 330" dur="2s" repeatCount="indefinite"/><path d="M400 330V440M380 440h40" stroke="#455a64" stroke-width="8" stroke-linecap="round"/></g>`
    // papierenský stroj
    + `<rect x="520" y="380" width="360" height="140" rx="12" fill="#b0bec5" stroke="#607d8b" stroke-width="4"/><path d="M480 420H560" stroke="#efe6d2" stroke-width="10"/>`
    + [590, 660, 730, 800].map((x, i) => `<g><animateTransform attributeName="transform" type="rotate" values="0 ${x} 430;360 ${x} 430" dur="1.500s" repeatCount="indefinite"/><circle cx="${x}" cy="430" r="26" fill="${i < 2 ? '#78909c' : '#ef9a9a'}" stroke="#37474f" stroke-width="3"/><path d="M${x - 20} 430H${x + 20}" stroke="#37474f" stroke-width="4"/></g>`).join('')
    + `<path d="M560 400H860" stroke="#ffffff" stroke-width="8" stroke-dasharray="20 8"><animate attributeName="stroke-dashoffset" values="56;0" dur="1s" repeatCount="indefinite"/></path>`
    + smoke(780, 370, 3)
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 940 450;360 940 450" dur="3s" repeatCount="indefinite"/><circle cx="940" cy="450" r="46" fill="#fffdf6" stroke="#cfd8dc" stroke-width="4"/><circle cx="940" cy="450" r="14" fill="#90a4ae"/><path d="M940 410v20" stroke="#cfd8dc" stroke-width="3"/></g><path d="M880 410H940" stroke="#fffdf6" stroke-width="8"/>`
    // modrý kontajner
    + `<rect x="1040" y="390" width="130" height="130" rx="10" fill="#1e88e5"/><rect x="1030" y="370" width="150" height="26" rx="6" fill="#1565c0"/>` + F('recycling_symbol', 1105, 460, 70)
    + [0, 1, 2].map(i => `<g><animateTransform attributeName="transform" type="translate" values="0 -200;0 0;0 0" keyTimes="0;.5;1" dur="3s" begin="${i}s" repeatCount="indefinite"/><g opacity="1"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.48;.55;1" dur="3s" begin="${i}s" repeatCount="indefinite"/>${F(['newspaper', 'closed_book', 'package'][i], 1080 + i * 25, 360, 54)}</g></g>`).join('')
    + `<path d="M1105 300Q700 120 220 330" stroke="#43a047" stroke-width="5" fill="none" stroke-dasharray="14 12"><animate attributeName="stroke-dashoffset" values="0;52" dur="1.400s" repeatCount="indefinite"/></path><path d="M232 318l-16 14l22 2" stroke="#43a047" stroke-width="5" fill="none"/>`;
  return sc(b, { Strom: [110, 430], 'Drevná hmota': [400, 470], 'Papierenský stroj': [700, 480], 'Rolka papiera': [940, 450], 'Modrý kontajner': [1105, 470] });
})();

/* 5 Mosty */
const mosty = (() => {
  const car = (c) => `<rect x="-24" y="-18" width="48" height="16" rx="6" fill="${c}"/><rect x="-14" y="-28" width="26" height="12" rx="4" fill="${c}"/><circle cx="-14" cy="-2" r="6" fill="#263238"/><circle cx="14" cy="-2" r="6" fill="#263238"/>`;
  let b = sky('#b3e0fa', '#eef8fd', 'mo0') + `<path d="M0 470q300 -16 600 0t600 0V640H0z" fill="#4fa3e0"/><path d="M0 520q300 -10 600 0t600 0" stroke="#bbdefb" stroke-width="4" fill="none" stroke-dasharray="30 20"><animate attributeName="stroke-dashoffset" values="0;-100" dur="3s" repeatCount="indefinite"/></path>`
    + `<path d="M0 360H40V640H0zM1160 360H1200V640H1160z" fill="#8d6e63"/>`
    // trámový s priehradou
    + `<rect x="40" y="360" width="340" height="18" fill="#795548"/><rect x="150" y="378" width="20" height="120" fill="#8d6e63"/><rect x="270" y="378" width="20" height="120" fill="#8d6e63"/>`
    + `<path d="M40 360L95 300L150 360L205 300L260 360L315 300L370 360M95 300H315" stroke="#5d4037" stroke-width="6" fill="none"/>`
    + mot('M20 358H400', 6, 0, car('#e53935'))
    // oblúkový
    + `<rect x="420" y="360" width="360" height="16" fill="#9e9e9e"/><path d="M420 520Q600 260 780 520" stroke="#757575" stroke-width="22" fill="none"/>` + [480, 540, 600, 660, 720].map(x => `<path d="M${x} 376V${x === 600 ? 392 : 420}" stroke="#9e9e9e" stroke-width="8"/>`).join('')
    + `<g><path d="M600 300V340" stroke="#d32f2f" stroke-width="6"/><path d="M590 330l10 14l10 -14" fill="#d32f2f"/><animate attributeName="opacity" values=".3;1;.3" dur="1.200s" repeatCount="indefinite"/></g>`
    + `<g><path d="M470 470L430 510M730 470L770 510" stroke="#d32f2f" stroke-width="5"/><path d="M425 498l4 16l14 -6M775 498l-4 16l-14 -6" stroke="#d32f2f" stroke-width="4" fill="none"/><animate attributeName="opacity" values=".3;1;.3" dur="1.200s" begin=".6s" repeatCount="indefinite"/></g>`
    + mot('M400 358H800', 6, 2, car('#1e88e5'))
    // visutý
    + `<rect x="820" y="370" width="340" height="14" fill="#546e7a"/><rect x="900" y="200" width="16" height="300" fill="#c62828"/><rect x="1060" y="200" width="16" height="300" fill="#c62828"/>`
    + `<path d="M820 300Q860 240 908 205Q990 360 1068 205Q1110 260 1160 300" stroke="#37474f" stroke-width="5" fill="none"/>` + [940, 970, 1000, 1030].map(x => `<path d="M${x} ${x === 1000 || x === 970 ? 300 : 260}V370" stroke="#607d8b" stroke-width="2.500"/>`).join('')
    + `<g><animate attributeName="opacity" values=".3;1;.3" dur="1.200s" repeatCount="indefinite"/><path d="M908 230l-10 -10M1068 230l10 -10" stroke="#ff9800" stroke-width="5"/></g>`
    + mot('M800 368H1180', 6, 4, car('#43a047'));
  return sc(b, { 'Trámový most': [210, 400], 'Oblúkový most': [600, 450], 'Visutý most': [990, 330], 'Pylón': [1068, 260], 'Tlak': [600, 320], 'Trojuholník': [150, 335] });
})();

/* 6 Povolania */
const povolania = (() => {
  let b = sky('#c6e7fa', '#f2fafe', 'pv0') + `<rect y="520" width="1200" height="120" fill="#9ccc65"/>`
    + [0, 1, 2, 3, 4, 5].map(i => panel(20 + i * 197, 130, 182, 380, '#ffffff', '#d9e3ec')).join('')
    // lekárka: EKG
    + F('health_worker_l', 111, 400, 140) + `<path d="M40 220H80L92 190L106 250L118 210H182" stroke="#e53935" stroke-width="4" fill="none" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" values="200;0" dur="1.200s" repeatCount="indefinite"/></path>`
    // hasič: voda strieka
    + F('firefighter_l', 308, 400, 140) + [0, 1, 2, 3].map(k => `<circle cx="340" cy="320" r="7" fill="#4fc3f7"><animate attributeName="cx" values="340;370" dur=".8s" begin="${k * 0.2}s" repeatCount="indefinite"/><animate attributeName="cy" values="320;200" dur=".8s" begin="${k * 0.2}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".8s" begin="${k * 0.2}s" repeatCount="indefinite"/></circle>`).join('') + F('fire', 365, 200, 60, { a: 'pulse', amp: 0.7, dur: 1.6 })
    // kuchár: para
    + F('cook_l', 505, 400, 140) + F('teapot', 560, 220, 60) + smoke(560, 190, 3)
    // programátorka: kód sa píše
    + F('technologist_l', 702, 400, 140) + `<rect x="640" y="170" width="130" height="80" rx="6" fill="#263238"/>` + [0, 1, 2].map(i => `<path d="M650 ${190 + i * 20}H${700 + i * 20}" stroke="${['#80cbc4', '#ffcc80', '#90caf9'][i]}" stroke-width="5" stroke-dasharray="80" stroke-dashoffset="80"><animate attributeName="stroke-dashoffset" values="80;0;0" keyTimes="0;.3;1" dur="3s" begin="${i}s" repeatCount="indefinite"/></path>`).join('')
    // stavbár: tehly rastú
    + F('construction_worker_l', 899, 400, 140) + [0, 1, 2, 3].map(i => `<rect x="${910 + (i % 2) * 34}" y="${250 - Math.floor(i / 2) * 22}" width="32" height="20" fill="#d84315" stroke="#fff" stroke-width="2" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;${(0.2 * i + 0.1).toFixed(1)};${(0.2 * i + 0.15).toFixed(2)};1" dur="4s" repeatCount="indefinite"/></rect>`).join('')
    // učiteľka: písanie na tabuľu
    + F('teacher_l', 1096, 400, 140) + `<rect x="1040" y="170" width="120" height="70" rx="4" fill="#2e7d32"/><path d="M1052 192q15 -12 30 0t30 0t30 0M1052 220H1120" stroke="#ffffff" stroke-width="4" fill="none" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" values="200;0;0" keyTimes="0;.6;1" dur="3s" repeatCount="indefinite"/></path>`;
  return sc(b, { 'Lekárka': [111, 380], 'Hasič': [308, 380], 'Kuchár': [505, 380], 'Programátorka': [702, 380], 'Stavbár': [899, 380], 'Učiteľka': [1096, 380] });
})();

/* 7 Plávanie */
const plavanie = (() => {
  let b = `<rect width="1200" height="640" fill="#e3f2fd"/><rect x="0" y="0" width="1200" height="120" fill="#cfd8dc"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 100}" y="0" width="100" height="120" fill="${i % 2 ? '#eceff1' : '#e0e6ea'}"/>`).join('')
    + `<rect x="60" y="150" width="1000" height="420" rx="10" fill="#29b6f6" stroke="#ffffff" stroke-width="12"/>`
    + `<path d="M80 200q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" stroke="#b3e5fc" stroke-width="3" fill="none" opacity=".7"><animate attributeName="d" values="M80 200q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0;M80 200q30 10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0;M80 200q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" dur="3s" repeatCount="indefinite"/></path>`
    + [255, 360, 465].map((y, i) => `<path d="M66 ${y}H1054" stroke="${['#ef5350', '#ffeb3b', '#ef5350'][i]}" stroke-width="8" stroke-dasharray="16 12"/>`).join('')
    + [200, 305, 410, 515].map((y, i) => mot(`M120 ${y}H1000H120`, 10 + i * 1.5, -i * 2, F('person_swimming_l', 0, 0, 80, { a: 'bob', amp: -4, dur: 0.6 }))).join('')
    + [200, 305, 410, 515].map(y => `<rect x="20" y="${y - 22}" width="46" height="44" rx="6" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/>`).join('')
    + `<rect x="1090" y="250" width="12" height="300" fill="#ffffff"/><rect x="1150" y="250" width="12" height="300" fill="#ffffff"/><rect x="1090" y="250" width="72" height="12" fill="#ffffff"/>` + F('person_standing_l', 1126, 200, 110)
    + `<circle cx="1126" cy="160" r="70" fill="none" stroke="#fff59d" stroke-width="4" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="2s" repeatCount="indefinite"/></circle>`
    + F('ring_buoy', 1130, 600, 70, { a: 'sway', amp: 6, dur: 3 })
    + `<rect x="430" y="122" width="90" height="26" rx="4" fill="#ffffff" stroke="#0277bd" stroke-width="2"/>` + num(1, 446, 126, 10, 18, '#0277bd', 3, 3) + `<circle cx="462" cy="142" r="2.500" fill="#0277bd"/>` + num(2, 468, 126, 10, 18, '#0277bd', 3, 3) + `<path d="M490 142v-12a6 6 0 0 1 12 0v12M502 130a6 6 0 0 1 12 0v12" stroke="#0277bd" stroke-width="2.500" fill="none"/>`;
  return sc(b, { 'Plavecké dráhy': [560, 255], 'Štartovací blok': [43, 305], 'Plavčík': [1126, 200], 'Záchranný kruh': [1130, 600], 'Hĺbka vody': [475, 135] });
})();

/* 8 Gymnastika */
const gymnastika = (() => {
  const fig = `<circle cy="-62" r="12" fill="#f3cfb0"/><rect x="-10" y="-50" width="20" height="32" rx="8" fill="#e53935"/><path d="M-5 -18v26M5 -18v26" stroke="#1565c0" stroke-width="6" stroke-linecap="round"/><path d="M-10 -46l-14 -18M10 -46l14 -18" stroke="#f3cfb0" stroke-width="5" stroke-linecap="round"/>`;
  let b = sky('#fdf6ea', '#f3e6cf', 'gy0') + `<rect y="520" width="1200" height="120" fill="#d7a86e"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 100} 520V640" stroke="#c4935a" stroke-width="3"/>`).join('')
    + `<rect x="0" y="40" width="1200" height="14" fill="#bcaaa4"/>`
    // žinenka a kotúľ
    + `<rect x="60" y="490" width="380" height="34" rx="8" fill="#1e88e5"/><path d="M155 490v34M250 490v34M345 490v34" stroke="#1565c0" stroke-width="3"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="110 0;110 0;360 0;360 0" keyTimes="0;.2;.7;1" dur="5s" repeatCount="indefinite"/><g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.2;.21;.69;.7;1" dur="5s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="rotate" values="0 0 466;0 0 466;360 0 466;360 0 466" keyTimes="0;.2;.7;1" dur="5s" repeatCount="indefinite"/><circle cx="0" cy="466" r="24" fill="#e53935"/><circle cx="0" cy="436" r="11" fill="#f3cfb0"/><path d="M-14 470q14 20 28 0" stroke="#1565c0" stroke-width="7" fill="none"/></g></g></g>`
    + `<g opacity="1"><animate attributeName="opacity" values="1;1;0;0;1;1" keyTimes="0;.19;.2;.7;.71;1" dur="5s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="translate" values="110 490;110 490;360 490;360 490" keyTimes="0;.2;.7;1" dur="5s" repeatCount="indefinite"/>${fig}</g></g>`
    // kladina a chodec
    + `<rect x="520" y="390" width="280" height="16" rx="4" fill="#a1887f"/><path d="M560 406L545 520M760 406L775 520" stroke="#6d4c41" stroke-width="10"/>`
    + mot('M545 390H775H545', 8, 0, `<g transform="scale(.85)">${fig}</g>`)
    // švédska debna a mostík
    + `<path d="M880 520l20 -170h150l20 170z" fill="#8d6e63"/>` + [0, 1, 2, 3].map(i => `<path d="M${884 + i * 5} ${480 - i * 40}H${1066 - i * 5}" stroke="#6d4c41" stroke-width="3"/>`).join('') + `<rect x="898" y="340" width="154" height="16" rx="6" fill="#fff8e1"/><path d="M820 520l50 -20v20z" fill="#455a64"/>`
    // kruhy
    + `<g><animateTransform attributeName="transform" type="rotate" values="-4 1130 54;4 1130 54;-4 1130 54" dur="2.400s" repeatCount="indefinite"/><path d="M1110 54V230M1150 54V230" stroke="#6d4c41" stroke-width="4"/><circle cx="1110" cy="248" r="18" fill="none" stroke="#8d6e63" stroke-width="7"/><circle cx="1150" cy="248" r="18" fill="none" stroke="#8d6e63" stroke-width="7"/></g>`;
  return sc(b, { 'Žinenka': [100, 507], 'Kotúľ vpred': [250, 460], Kladina: [660, 398], 'Švédska debna': [975, 430], Kruhy: [1130, 248] });
})();

/* 9 Tabuľka a graf */
const tabulka = (() => {
  const vals = [5, 3, 7, 2, 4], ic = ['red_apple', 'carrot', 'pear', 'cherries', 'lemon'], col = ['#e53935', '#fbc02d', '#7cb342', '#ad1457', '#fdd835'];
  const x0 = 60, y0 = 120, cw = [60, 110, 110], rh = 56;
  let b = sky('#f4f6f9', '#e7ebf0', 'tg0') + panel(30, 30, 560, 580, '#ffffff', '#cfd8dc')
    + `<rect x="${x0}" y="50" width="500" height="44" rx="6" fill="#eceff1" stroke="#b0bec5" stroke-width="2"/><path d="M${x0 + 14} 66h18M${x0 + 14} 78h18" stroke="#37474f" stroke-width="4"/>` + draw(`M${x0 + 50} 64h30M${x0 + 50} 82h30`, '#1565c0', 4, 10, 0.75, 0.82, 80) + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.82;.83;.95;1" dur="10s" repeatCount="indefinite"/>${num(21, x0 + 100, 58, 14, 28, '#1565c0', 4, 6)}</g>`
    + `<rect x="${x0}" y="${y0}" width="${cw[0] + cw[1] + cw[2]}" height="${rh * 7}" fill="#ffffff" stroke="#b0bec5" stroke-width="2"/><rect x="${x0}" y="${y0}" width="${cw[0] + cw[1] + cw[2]}" height="${rh}" fill="#eceff1"/><rect x="${x0}" y="${y0}" width="${cw[0]}" height="${rh * 7}" fill="#eceff1"/>`
    + [...Array(8)].map((_, r) => `<path d="M${x0} ${y0 + r * rh}H${x0 + 280}" stroke="#b0bec5" stroke-width="2"/>`).join('') + `<path d="M${x0 + cw[0]} ${y0}V${y0 + rh * 7}M${x0 + cw[0] + cw[1]} ${y0}V${y0 + rh * 7}" stroke="#b0bec5" stroke-width="2"/>`
    + letter('A', x0 + cw[0] + 45, y0 + 16) + letter('B', x0 + cw[0] + cw[1] + 45, y0 + 16) + [1, 2, 3, 4, 5, 6].map(r => num(r, x0 + 22, y0 + r * rh + 16, 10, 24, '#546e7a', 3, 3)).join('')
    + ic.map((n, i) => appear(F(n, x0 + cw[0] + 55, y0 + (i + 1.5) * rh, 44), 10, (0.03 + i * 0.07).toFixed(2))).join('')
    + vals.map((v, i) => appear(num(v, x0 + cw[0] + cw[1] + 46, y0 + (i + 1) * rh + 14, 12, 28, '#263238', 4, 4), 10, (0.06 + i * 0.07).toFixed(2))).join('')
    + appear(`<rect x="${x0 + cw[0] + cw[1] + 4}" y="${y0 + 6 * rh + 4}" width="${cw[2] - 8}" height="${rh - 8}" fill="#e3f2fd"/>` + num(21, x0 + cw[0] + cw[1] + 34, y0 + 6 * rh + 14, 12, 28, '#1565c0', 4, 4), 10, 0.83)
    + `<rect x="${x0 + cw[0] + cw[1]}" y="${y0 + 2 * rh}" width="${cw[2]}" height="${rh}" fill="none" stroke="#1e88e5" stroke-width="4"/>`
    // graf
    + panel(620, 30, 550, 580, '#ffffff', '#cfd8dc') + `<path d="M680 520H1120M680 520V120" stroke="#546e7a" stroke-width="3"/>` + [1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M676 ${520 - k * 50}H1120" stroke="#eceff1" stroke-width="2"/>`).join('')
    + vals.map((v, i) => { const x = 710 + i * 82, h = v * 50, t0 = (0.4 + i * 0.06).toFixed(2), t1 = (0.48 + i * 0.06).toFixed(2); return `<rect x="${x}" y="520" width="56" height="0" rx="6" fill="${col[i]}"><animate attributeName="y" values="520;520;${520 - h};${520 - h};520" keyTimes="0;${t0};${t1};.95;1" dur="10s" repeatCount="indefinite"/><animate attributeName="height" values="0;0;${h};${h};0" keyTimes="0;${t0};${t1};.95;1" dur="10s" repeatCount="indefinite"/></rect>` + F(ic[i], x + 28, 556, 36); }).join('')
    + `<rect x="950" y="60" width="200" height="110" rx="8" fill="#fafafa" stroke="#cfd8dc" stroke-width="2"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${966 + (i % 3) * 62}" y="${78 + Math.floor(i / 3) * 46}" width="18" height="18" rx="3" fill="${col[i]}"/>` + F(ic[i], 1000 + (i % 3) * 62, 87 + Math.floor(i / 3) * 46, 24)).join('');
  return sc(b, { 'Stĺpec': [x0 + cw[0] + cw[1] + 55, y0 + 28], Riadok: [x0 + 30, y0 + 3.5 * rh], 'Bunka B3': [x0 + cw[0] + cw[1] + 55, y0 + 2.5 * rh], Vzorec: [x0 + 160, 72], 'Stĺpcový graf': [860, 400], Legenda: [1050, 115] });
})();

/* 10 Cesta správy internetom */
const internet = (() => {
  const pk = (n, c) => `<rect x="-16" y="-14" width="32" height="28" rx="6" fill="${c}" stroke="#fff" stroke-width="3"/>` + num(n, -6, -10, 10, 20, '#ffffff', 3, 3);
  let b = sky('#eaf2fb', '#dce8f6', 'in0') + `<path d="M0 470q150 -20 300 0t300 0t300 0t300 0V640H0z" fill="#64b5f6" opacity=".6"/>`
    + F('mobile_phone', 110, 300, 150) + F('envelope', 110, 290, 56, { a: 'pulse', amp: 1.08, dur: 1.4 })
    + [0, 1, 2].map(k => `<path d="M${180 + k * 18} ${270 - k * 8}q14 30 0 60" stroke="#1e88e5" stroke-width="5" fill="none" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.200s" begin="${k * 0.3}s" repeatCount="indefinite"/></path>`).join('')
    + `<rect x="290" y="280" width="120" height="50" rx="10" fill="#37474f"/><path d="M310 280v-40M390 280v-40" stroke="#37474f" stroke-width="6"/>` + [0, 1, 2].map(k => `<circle cx="${320 + k * 20}" cy="305" r="5" fill="#76ff03"><animate attributeName="opacity" values="1;.2;1" dur="${0.5 + k * 0.2}s" repeatCount="indefinite"/></circle>`).join('')
    + `<path d="M410 305Q520 300 560 420Q620 560 800 540Q960 520 980 360" stroke="#607d8b" stroke-width="10" fill="none"/><path d="M410 305Q520 300 560 420Q620 560 800 540Q960 520 980 360" stroke="#ffeb3b" stroke-width="3" fill="none" stroke-dasharray="10 20"><animate attributeName="stroke-dashoffset" values="60;0" dur=".6s" repeatCount="indefinite"/></path>`
    + `<path d="M410 300Q600 150 870 200" stroke="#90a4ae" stroke-width="6" fill="none" stroke-dasharray="4 8"/>`
    + `<rect x="840" y="160" width="160" height="200" rx="10" fill="#263238"/>` + [0, 1, 2, 3, 4].map(r => `<rect x="856" y="${176 + r * 36}" width="128" height="26" rx="4" fill="#37474f"/>` + [0, 1, 2].map(k => `<circle cx="${870 + k * 16}" cy="${189 + r * 36}" r="4" fill="${['#76ff03', '#29b6f6', '#ffca28'][k]}"><animate attributeName="opacity" values="1;.1;1" dur="${0.4 + ((r + k) % 4) * 0.25}s" repeatCount="indefinite"/></circle>`).join('')).join('')
    + `<path d="M1000 260H1050" stroke="#607d8b" stroke-width="8"/>` + F('laptop', 1110, 280, 150) + F('envelope', 1110, 262, 46, { a: 'bob', amp: -4, dur: 1.2 })
    + `<g transform="translate(300 220)">${pk(1, '#e53935')}</g><g transform="translate(330 205)">${pk(2, '#fb8c00')}</g><g transform="translate(360 220)">${pk(3, '#43a047')}</g>`
    + mot('M180 300H300M410 305Q520 300 560 420Q620 560 800 540Q960 520 980 360L920 300', 5, 0, pk(1, '#e53935'))
    + mot('M180 300H300M410 300Q600 150 870 200L920 260', 5, 0.8, pk(2, '#fb8c00'))
    + mot('M180 300H300M410 305Q520 300 560 420Q620 560 800 540Q960 520 980 360L920 300', 5, 1.6, pk(3, '#43a047'))
    + mot('M1000 260H1080', 2, 0.4, pk(1, '#e53935')) + mot('M1000 260H1080', 2, 1.1, pk(2, '#fb8c00'));
  return sc(b, { 'Odosielateľ': [110, 330], Router: [350, 305], 'Optický kábel': [600, 480], Server: [920, 330], Paket: [330, 215], 'Príjemca': [1110, 300] });
})();

export default { 'ludove-umenie': ludove, 'architektura-slohy': architektura, portret, 'papier-recyklacia': papier, 'mosty-konstrukcie': mosty, povolania, plavanie, gymnastika, 'tabulka-graf': tabulka, 'internet-cesta': internet };
