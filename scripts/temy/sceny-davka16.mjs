// Scény dávky 16 (18. 12.): 10 tém ZŠ a 10 tém MŠ. Popísané predmety stoja na mieste, hýbe sa dej okolo nich.
import { svg, sky, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
import { pic, P } from './piktogramy.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const f1 = n => +(+n).toFixed(1);
const mot = (path, dur, begin, body) => `<g><animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${body}</g>`;
const show = (inner, dur, a, b) => `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${a};${(a + .01).toFixed(3)};${b};${Math.min(.999, b + .01).toFixed(3)};1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
const snow = (n, w = 1200, h = 640, c = '#fff', x0 = 0, y0 = 0) => [...Array(n)].map((_, i) => { const x = x0 + (i * 97) % w, d = 5 + (i % 5); return `<circle cx="${x}" cy="${y0 - 10}" r="${2 + (i % 3)}" fill="${c}" opacity=".9"><animate attributeName="cy" values="${y0 - 10};${y0 + h + 10}" dur="${d}s" begin="${-(i * 0.7) % d}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x + 20};${x - 10}" dur="${d}s" begin="${-(i * 0.7) % d}s" repeatCount="indefinite"/></circle>`; }).join('');
const steam = (x, y, n = 3) => [...Array(n)].map((_, k) => `<path d="M${x + k * 16} ${y}q-8 -14 0 -28q8 -14 0 -28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="2.400s" begin="${k * .8}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -24" dur="2.400s" begin="${k * .8}s" repeatCount="indefinite"/></path>`).join('');
const blink = (cx, cy, r, c, dur = 1.400, begin = 0) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"><animate attributeName="opacity" values="1;.25;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></circle>`;
const flame = (x, y, s = 1, begin = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26C9 -14 11 -6 7 0H-7C-11 -6 -8 -14 0 -26z" fill="#ffb300"><animate attributeName="d" values="M0 -26C9 -14 11 -6 7 0H-7C-11 -6 -8 -14 0 -26z;M2 -30C10 -14 11 -6 7 0H-7C-11 -6 -6 -16 2 -30z;M0 -26C9 -14 11 -6 7 0H-7C-11 -6 -8 -14 0 -26z" dur=".7s" begin="${begin}s" repeatCount="indefinite"/></path><path d="M0 -14C4 -8 5 -4 3 0H-3C-5 -4 -4 -8 0 -14z" fill="#fff59d"/></g>`;
const NAVY = '#1d2440';
const star5 = (x, y, r, c = '#ffc107') => `<path d="M${[...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; return f1(x + rr * Math.cos(a)) + ' ' + f1(y + rr * Math.sin(a)); }).join('L')}z" fill="${c}"/>`;

/* ---------------- ZŠ ---------------- */
const lyzovanie = (() => {
  let b = K.sky('#bfe3fb', '#eef8fd', 'ly0')
    + `<path d="M0 260L150 120L280 230L420 90L560 220L700 150L860 260V640H0z" fill="#cfd8dc"/><path d="M150 120L190 160L110 160zM420 90L470 140L370 140zM700 150L740 190L660 190z" fill="#fff"/>`
    + `<path d="M0 300Q500 260 1200 560V640H0z" fill="#fafdff"/><path d="M0 300Q500 260 1200 560" stroke="#dbe8f3" stroke-width="6" fill="none"/>`
    + snow(26)
    // vlek
    + `<path d="M1150 600L760 250" stroke="#455a64" stroke-width="3"/>` + [[1080, 537], [900, 375]].map(([x, y]) => `<path d="M${x} ${y}V${y + 90}" stroke="#607d8b" stroke-width="10"/>`).join('') + `<rect x="730" y="230" width="70" height="44" rx="6" fill="#78909c"/>`
    + [0, 1, 2].map(k => mot('M1150 600L760 250', 7, -k * 2.33, `<path d="M0 0v34" stroke="#455a64" stroke-width="3"/><rect x="-16" y="34" width="32" height="10" rx="4" fill="#e53935"/>`)).join('')
    // oblúk: stopa a lyžiar
    + `<path d="M260 330Q360 360 300 400Q240 440 360 470Q460 500 400 540" stroke="#90caf9" stroke-width="6" fill="none" stroke-dasharray="10 10"/>`
    + mot('M260 330Q360 360 300 400Q240 440 360 470Q460 500 400 540', 5, 0, `<g transform="translate(0 -40)">${pic(0, 0, .75, P.squat, { col: '#2f5bd3' })}</g>`)
    // pluh: lyžiar spredu
    + `<g transform="translate(640 420)"><g><animateTransform attributeName="transform" type="rotate" values="-3;3;-3" dur="2s" repeatCount="indefinite"/><path d="M-62 58L-6 104M62 58L6 104" stroke="#e53935" stroke-width="10" stroke-linecap="round"/>${pic(0, 0, 1.3, { t: 0, A: [40, 20], B: [-40, -20], L: [22, -12], P: [-22, 12], y: 0 }, { col: NAVY, far: NAVY })}<path d="M-16 -61a16 16 0 0 1 32 0z" fill="#ffb300"/></g></g>`
    + [0, 1, 2, 3].map(k => `<circle cx="640" cy="512" r="5" fill="#fff"><animate attributeName="cx" values="640;${600 + k * 26}" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/><animate attributeName="cy" values="512;480" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/></circle>`).join('')
    // sánky
    + `<path d="M20 560q100 -60 220 0" fill="#fff" stroke="#dbe8f3" stroke-width="4"/>` + mot('M40 548Q120 506 230 560', 3, 0, F('sled', 0, -14, 70))
    // záchranári
    + `<rect x="1020" y="140" width="120" height="90" rx="10" fill="#fff" stroke="#e53935" stroke-width="5"/><path d="M1080 160v50M1055 185h50" stroke="#e53935" stroke-width="12"/>` + blink(1080, 130, 9, '#ff5252');
  return sc(b, { Pluh: [640, 500], 'Oblúk': [300, 400], 'Sánkovanie': [130, 540], Vlek: [765, 250], Prilba: [640, 362], 'Záchranári': [1080, 185] });
})();

const vianoce = (() => {
  let b = `<rect width="1200" height="640" fill="#f6e7d3"/><rect y="500" width="1200" height="140" fill="#a1785a"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 100} 500V640" stroke="#8d6447" stroke-width="2"/>`).join('')
    + `<rect x="760" y="70" width="380" height="300" rx="10" fill="#1a2a4f"/>` + `<clipPath id="vzW"><rect x="770" y="80" width="360" height="280"/></clipPath><g clip-path="url(#vzW)"><rect x="770" y="300" width="360" height="60" fill="#e8f1fb"/>${snow(14, 360, 280, '#fff', 770, 80)}`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-12 0;0 0" dur="3s" repeatCount="indefinite"/>${pic(860, 290, .9, { ...P.stand, A: [150, 170] }, { col: '#2e3b6b' })}${pic(960, 290, .9, { ...P.stand, A: [150, 170] }, { col: '#2e3b6b' })}${F('bell', 1060, 220, 46, { a: 'sway', amp: 14, dur: .8 })}</g>`
    + [0, 1].map(k => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2.400s" begin="${k * 1.2}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;20 -40" dur="2.400s" begin="${k * 1.2}s" repeatCount="indefinite"/><path d="M${900 + k * 80} 200a8 6 -20 1 0 16 -2V170l12 4" stroke="#fff" stroke-width="4" fill="none"/></g>`).join('') + `</g>`
    + `<path d="M760 220H1140M950 70V370" stroke="#6d4c41" stroke-width="12"/><rect x="750" y="60" width="400" height="320" rx="12" fill="none" stroke="#8d6e63" stroke-width="16"/>`
    // stromček
    + `<path d="M210 80L330 420H90z" fill="#2e7d32"/><path d="M210 80L300 330H120z" fill="#388e3c"/><path d="M210 80L270 230H150z" fill="#43a047"/><rect x="190" y="420" width="40" height="50" fill="#6d4c41"/>` + star5(210, 74, 26)
    + [[180, 200], [240, 250], [160, 300], [260, 330], [200, 370], [130, 390], [290, 395], [215, 160]].map(([x, y], i) => blink(x, y, 9, ['#ff5252', '#ffd54f', '#40c4ff', '#ff80ab'][i % 4], 1.2, i * .3)).join('')
    + F('wrapped_gift', 120, 470, 80) + F('wrapped_gift', 300, 478, 64)
    // stôl
    + `<rect x="420" y="380" width="300" height="22" rx="6" fill="#8d6e63"/><path d="M440 402V500M700 402V500" stroke="#6d4c41" stroke-width="12"/><rect x="420" y="372" width="300" height="12" fill="#fff"/>`
    + `<circle cx="480" cy="356" r="28" fill="#fff8e1" stroke="#e0c890" stroke-width="3"/><circle cx="480" cy="356" r="9" fill="#ffb300" opacity=".8"/><path d="M600 372v-30h70v30z" fill="#b0bec5"/><ellipse cx="635" cy="342" rx="35" ry="8" fill="#c8a165"/>` + steam(615, 330)
    // adventný veniec
    + `<ellipse cx="560" cy="300" rx="80" ry="22" fill="none" stroke="#2e7d32" stroke-width="16"/>` + [500, 540, 580, 620].map((x, i) => `<rect x="${x - 8}" y="252" width="16" height="40" rx="3" fill="#c62828"/>` + show(flame(x, 252, 1), 8, +(i * .2).toFixed(2), .95)).join('');
  return sc(b, { 'Stromček': [210, 260], 'Oblátka s medom': [480, 356], Kapustnica: [635, 352], 'Koledníci': [910, 250], 'Adventný veniec': [560, 300], Darčeky: [120, 470] });
})();

const sviatky = (() => {
  const cx = 420, cy = 330, R = 220, D = 12;
  const ang = i => (-90 + i * 30 + 15) * Math.PI / 180, pos = (i, r = R) => [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r];
  const H = { 0: '#e53935', 6: '#8e24aa', 7: '#2e7d32', 8: '#1e88e5', 10: '#ff8f00' };
  let b = sky('#eef3fb', '#e2e9f5', 'ss0') + `<circle cx="${cx}" cy="${cy}" r="${R + 50}" fill="#fff" stroke="#d6dee9" stroke-width="4"/>`
    + [...Array(12)].map((_, i) => { const a0 = ang(i) - Math.PI / 12, a1 = ang(i) + Math.PI / 12, r1 = R + 40, r0 = R - 40; const p = (a, r) => `${f1(cx + Math.cos(a) * r)} ${f1(cy + Math.sin(a) * r)}`; return `<path d="M${p(a0, r0)}L${p(a0, r1)}A${r1} ${r1} 0 0 1 ${p(a1, r1)}L${p(a1, r0)}A${r0} ${r0} 0 0 0 ${p(a0, r0)}z" fill="${H[i] ? H[i] : ['#eceff1', '#f5f7fa'][i % 2]}" opacity="${H[i] ? .85 : 1}" stroke="#fff" stroke-width="3"/>` + num(i + 1, f1(pos(i)[0] - (i >= 9 ? 14 : 7)), f1(pos(i)[1] - 14), 12, 26, H[i] ? '#fff' : '#90a4ae', 4, i >= 9 ? 4 : 0); }).join('')
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};360 ${cx} ${cy}" dur="${D}s" repeatCount="indefinite"/><path d="M${cx} ${cy}L${cx} ${cy - R + 50}" stroke="${NAVY}" stroke-width="10" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="18" fill="${NAVY}"/>`
    + Object.keys(H).map(k => { const [x, y] = pos(+k, R + 78); const t0 = ((+k) / 12).toFixed(3); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="24" fill="${H[k]}" stroke="#fff" stroke-width="4"><animate attributeName="r" values="24;24;34;24;24" keyTimes="0;${t0};${(+t0 + .03).toFixed(3)};${(+t0 + .08).toFixed(3)};1" dur="${D}s" repeatCount="indefinite"/></circle>`; }).join('')
    // vlajka
    + `<path d="M960 120V560" stroke="#78909c" stroke-width="10"/><g><path d="M965 130h200v40h-200zM965 170h200v40h-200zM965 210h200v40h-200z" fill="none"/>`
    + ['#fff', '#1e5aa8', '#d52b1e'].map((c, i) => `<path d="M965 ${130 + i * 46}C1030 ${110 + i * 46} 1100 ${150 + i * 46} 1165 ${130 + i * 46}V${176 + i * 46}C1100 ${196 + i * 46} 1030 ${156 + i * 46} 965 ${176 + i * 46}z" fill="${c}" stroke="#ccd" stroke-width="${i ? 0 : 1}"><animate attributeName="d" values="M965 ${130 + i * 46}C1030 ${110 + i * 46} 1100 ${150 + i * 46} 1165 ${130 + i * 46}V${176 + i * 46}C1100 ${196 + i * 46} 1030 ${156 + i * 46} 965 ${176 + i * 46}z;M965 ${130 + i * 46}C1030 ${150 + i * 46} 1100 ${110 + i * 46} 1165 ${134 + i * 46}V${180 + i * 46}C1100 ${156 + i * 46} 1030 ${196 + i * 46} 965 ${176 + i * 46}z;M965 ${130 + i * 46}C1030 ${110 + i * 46} 1100 ${150 + i * 46} 1165 ${130 + i * 46}V${176 + i * 46}C1100 ${196 + i * 46} 1030 ${156 + i * 46} 965 ${176 + i * 46}z" dur="2.400s" repeatCount="indefinite"/></path>`).join('')
    + `<path d="M1000 150h50v50q0 26 -25 38q-25 -12 -25 -38z" fill="#d52b1e" stroke="#fff" stroke-width="3"/><path d="M1025 160v66M1012 176h26M1008 192h34" stroke="#fff" stroke-width="5"/><path d="M1002 220q8 -12 14 0q6 -14 12 0q8 -12 14 0q-6 16 -20 22q-14 -6 -20 -22z" fill="#1e5aa8"/></g>`;
  const p = (i) => pos(i, R + 78);
  return sc(b, { '1. január': p(0), '5. júl': p(6), '29. august': p(7), '1. september': p(8), '17. november': p(10), Vlajka: [1065, 200] });
})();

const christmasEn = (() => {
  let b = `<rect width="1200" height="640" fill="#e8eef7"/><rect y="500" width="1200" height="140" fill="#b0837a"/>`
    + `<rect x="80" y="70" width="320" height="260" rx="10" fill="#1a2a4f"/><clipPath id="ceW"><rect x="90" y="80" width="300" height="240"/></clipPath><g clip-path="url(#ceW)"><rect x="90" y="270" width="300" height="60" fill="#f4f8fc"/>${F('snowman', 300, 250, 90, { a: 'sway', amp: 3, dur: 3 })}`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="2s" repeatCount="indefinite"/><g transform="translate(160 140)"><path d="M-40 10h70l10 -14" stroke="#ffd54f" stroke-width="5" fill="none"/><path d="M-44 -6h70v18h-70z" fill="#c62828"/><circle cx="-18" cy="-16" r="10" fill="#e53935"/><path d="M40 2l40 -6M54 -8l6 -10M70 -10l6 -10" stroke="#8d6e63" stroke-width="5"/><circle cx="84" cy="-6" r="9" fill="#8d6e63"/><circle cx="92" cy="-8" r="3" fill="#e53935"/></g></g>`
    + `${[...Array(6)].map((_, i) => blink(110 + i * 50, 100 + (i % 2) * 30, 3, '#fff', 1 + i * .2, i * .2)).join('')}</g><rect x="80" y="70" width="320" height="260" rx="10" fill="none" stroke="#8d6e63" stroke-width="14"/><path d="M240 70v260" stroke="#8d6e63" stroke-width="8"/>`
    // kozub a pančuchy
    + `<rect x="760" y="250" width="320" height="250" fill="#b85c45"/><rect x="740" y="236" width="360" height="24" rx="6" fill="#8d4a37"/><rect x="830" y="330" width="180" height="170" rx="80" fill="#3e2723"/>` + flame(890, 490, 2.2) + flame(930, 490, 2.6, .3) + flame(970, 490, 2, .6)
    + [800, 1040].map((x, i) => `<g><animateTransform attributeName="transform" type="rotate" values="-4 ${x} 260;4 ${x} 260;-4 ${x} 260" dur="${2 + i * .4}s" repeatCount="indefinite"/><path d="M${x - 16} 262h32v60q0 10 10 14l14 8q10 12 -4 18l-38 -10q-14 -6 -14 -22z" fill="${['#e53935', '#2e7d32'][i]}"/><rect x="${x - 20}" y="256" width="40" height="16" rx="4" fill="#fff"/></g>`).join('')
    // stromček
    + `<path d="M560 90L680 470H440z" fill="#2e7d32"/><path d="M560 90L650 360H470z" fill="#388e3c"/><rect x="540" y="470" width="40" height="34" fill="#6d4c41"/>` + star5(560, 86, 26)
    + [[520, 230], [600, 280], [500, 350], [620, 400], [560, 430], [470, 440], [560, 180]].map(([x, y], i) => blink(x, y, 9, ['#ff5252', '#ffd54f', '#40c4ff'][i % 3], 1.2, i * .3)).join('')
    + F('bell', 600, 210, 50, { a: 'sway', amp: 16, dur: .9 }) + F('wrapped_gift', 470, 490, 80) + F('wrapped_gift', 650, 494, 66) + F('wrapped_gift', 560, 515, 54);
  return sc(b, { 'Christmas tree': [560, 300], Presents: [470, 490], Stocking: [800, 300], Snowman: [300, 250], Sleigh: [170, 140], Bell: [600, 210] });
})();

const melodia = (() => {
  const st = [...Array(5)].map((_, i) => [120 + i * 90, 470 - i * 60]);
  let b = sky('#f3f0fb', '#e8e2f6', 'me0') + `<rect y="520" width="1200" height="120" fill="#d1c4e9"/>`
    + st.map(([x, y], i) => `<rect x="${x - 40}" y="${y}" width="84" height="${520 - y}" fill="${['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5'][i]}" stroke="#fff" stroke-width="4"/>`).join('')
    + mot(`M${st.map(([x, y]) => `${x} ${y - 30}`).join('L')}L${st.slice().reverse().map(([x, y]) => `${x} ${y - 30}`).join('L')}`, 5, 0, F('bird', 0, 0, 56))
    + F('bird', 540, 120, 80, { a: 'bob', amp: -6, dur: .6 }) + F('bear', 1090, 450, 140, { a: 'bob', amp: -3, dur: 2 })
    + `<path d="M540 170q20 30 0 60" stroke="#8e24aa" stroke-width="4" fill="none" opacity=".6"/>`
    // opakuje sa
    + panel(640, 380, 300, 130, '#fff', '#d1c4e9') + [0, 1, 2].map(k => `<ellipse cx="${700 + k * 90}" cy="445" rx="16" ry="12" fill="#7e57c2" transform="rotate(-20 ${700 + k * 90} 445)"><animate attributeName="opacity" values=".3;1;.3" dur="1.500s" begin="${k * .5}s" repeatCount="indefinite"/></ellipse><path d="M${715 + k * 90} 440V400" stroke="#7e57c2" stroke-width="4"/>`).join('') + `<path d="M670 445H930" stroke="#d1c4e9" stroke-width="2"/>`
    // otázka a odpoveď
    + panel(640, 60, 520, 260, '#fff', '#d1c4e9')
    + `<path d="M680 220L740 190L800 160L860 140" stroke="#ef5350" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"><animate attributeName="stroke-dashoffset" values="300;0;0;300" keyTimes="0;.3;.9;1" dur="5s" repeatCount="indefinite"/></path>`
    + `<path d="M900 140L960 170L1020 200L1100 230" stroke="#42a5f5" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"><animate attributeName="stroke-dashoffset" values="300;300;0;0;300" keyTimes="0;.45;.75;.9;1" dur="5s" repeatCount="indefinite"/></path>`
    + `<circle cx="1100" cy="230" r="12" fill="#42a5f5" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.74;.76;.9;1" dur="5s" repeatCount="indefinite"/></circle>`
    + F('raising_hand_l', 700, 270, 70) + F('child_l', 1090, 120, 64);
  return sc(b, { 'Stúpa': [210, 380], 'Klesá': [390, 220], 'Opakuje sa': [790, 445], 'Vysoký tón': [540, 120], 'Nízky tón': [1090, 450], 'Otázka a odpoveď': [890, 160] });
})();

const predsudky = (() => {
  const D = 8, G = 520, s = 1.6, hip = G - 44 * s;
  const hob = ['guitar', 'books', 'soccer_ball', 'artist_palette'];
  let b = sky('#f2f4f8', '#e6eaf1', 'pr0') + `<rect y="${G}" width="1200" height="120" fill="#cfd8dc"/>`
    + [0, 1, 2, 3].map(i => { const x = 220 + i * 230; return pic(x, hip, s, i === 2 ? { ...P.stand, A: [160, 170] } : P.stand, { col: ['#5c6bc0', '#26a69a', '#ef6c00', '#8e24aa'][i] })
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;10 260;10 260;0 0" keyTimes="0;.35;.5;.9;1" dur="${D}s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${hip - 40};0 ${x} ${hip - 40};40 ${x} ${hip - 40};40 ${x} ${hip - 40};0 ${x} ${hip - 40}" keyTimes="0;.35;.5;.9;1" dur="${D}s" repeatCount="indefinite"/><rect x="${x - 40}" y="${hip - 66}" width="80" height="46" rx="6" fill="#fff59d" stroke="#f9a825" stroke-width="3"/><path d="M${x - 26} ${hip - 50}h52M${x - 26} ${hip - 36}h34" stroke="#bdbdbd" stroke-width="6"/></g></g>`
      + show(F(hob[i], x, hip - 160, 70, { a: 'bob', amp: -6 }), D, .5, .9); }).join('')
    + `<g transform="translate(130 90)"><path d="M0 40q-10 -40 30 -40q20 -30 60 -10q40 -10 50 30q20 30 -20 40q-30 20 -70 0q-40 10 -50 -20z" fill="#eceff1" stroke="#90a4ae" stroke-width="3"><animate attributeName="opacity" values="1;1;.2;.2;1" keyTimes="0;.35;.5;.9;1" dur="${D}s" repeatCount="indefinite"/></path><path d="M30 30h80" stroke="#b0bec5" stroke-width="6"/></g>`
    + `<g transform="translate(1060 150)"><circle r="56" fill="#fff" stroke="#e53935" stroke-width="10"/><path d="M-36 0h72" stroke="#e53935" stroke-width="14"/><animate attributeName="opacity" values="1;1;.2;.2;1" keyTimes="0;.35;.5;.9;1" dur="${D}s" repeatCount="indefinite"/></g>`
    + show(F('handshake', 1060, 420, 110, { a: 'pulse', amp: 1.1 }), D, .55, .9);
  return sc(b, { 'Nálepka': [220, hip - 43], Predsudok: [200, 120], 'Diskriminácia': [1060, 150], 'Skutočný človek': [680, hip - 160], 'Rešpekt': [1060, 420] });
})();

const plasty = (() => {
  let b = sky('#eef4f8', '#e1eaf1', 'pl0') + `<rect y="560" width="1200" height="80" fill="#90a4ae"/>`
    + `<rect x="60" y="200" width="90" height="130" rx="12" fill="#37474f"/><ellipse cx="105" cy="200" rx="45" ry="12" fill="#546e7a"/><path d="M80 250h50M80 280h50" stroke="#263238" stroke-width="6"/>` + `<path d="M105 330q-8 20 0 30q8 -10 0 -30z" fill="#212121"><animateTransform attributeName="transform" type="translate" values="0 0;0 30" dur="1.500s" repeatCount="indefinite"/></path>`
    + `<g>${[...Array(7)].map((_, i) => `<circle cx="${210 + i * 30}" cy="260" r="11" fill="${i % 2 ? '#4fc3f7' : '#0288d1'}"><animate attributeName="cy" values="260;250;260;270;260" dur="2s" begin="${i * .15}s" repeatCount="indefinite"/></circle>`).join('')}<path d="M210 260H390" stroke="#0288d1" stroke-width="3"/></g>`
    + `<g transform="translate(470 260)"><path d="M-22 -60h44v14q20 10 20 40v80a10 10 0 0 1 -10 10h-64a10 10 0 0 1 -10 -10v-80q0 -30 20 -40z" fill="#b3e5fc" stroke="#0288d1" stroke-width="4"/><rect x="-14" y="-76" width="28" height="18" rx="3" fill="#1565c0"/><rect x="-32" y="10" width="64" height="30" fill="#fff" opacity=".8"/></g>`
    + `<rect x="580" y="320" width="130" height="150" rx="10" fill="#fdd835"/><rect x="570" y="300" width="150" height="26" rx="6" fill="#f9a825"/>` + `<g><animateTransform attributeName="transform" type="translate" values="0 -150;0 0;0 0" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.48;.52;1" dur="3s" repeatCount="indefinite"/><path d="M632 250h26v60h-26z" fill="#b3e5fc" stroke="#0288d1" stroke-width="3"/></g>`
    + `<rect x="760" y="360" width="300" height="40" rx="20" fill="#455a64"/>` + [790, 850, 910, 970, 1030].map(x => `<g><animateTransform attributeName="transform" type="rotate" values="0 ${x} 380;360 ${x} 380" dur="1s" repeatCount="indefinite"/><circle cx="${x}" cy="380" r="14" fill="#78909c"/><path d="M${x - 12} 380h24" stroke="#37474f" stroke-width="3"/></g>`).join('')
    + [0, 1, 2].map(k => `<rect width="22" height="30" rx="4" fill="#b3e5fc" stroke="#0288d1" stroke-width="2"><animateMotion path="M760 345H1060" dur="3s" begin="${-k}s" repeatCount="indefinite"/></rect>`).join('')
    + `<g transform="translate(1110 300)">${F('yarn', 0, 0, 80, { a: 'pulse', amp: 1.08 })}</g>`
    + `<path d="M560 520L720 330M710 300L760 370" stroke="#43a047" stroke-width="4" stroke-dasharray="8 8" fill="none"><animate attributeName="stroke-dashoffset" values="32;0" dur="1s" repeatCount="indefinite"/></path>`
    // more a mikroplasty
    + `<path d="M0 470q60 -12 120 0t120 0t120 0t120 0V600H0z" fill="#4fa3e0"/>` + `<g><animateTransform attributeName="transform" type="translate" values="0 0;6 -4;0 0" dur="2s" repeatCount="indefinite"/><rect x="200" y="452" width="22" height="36" rx="4" fill="#b3e5fc" stroke="#0288d1" stroke-width="2" transform="rotate(70 211 470)"/></g>`
    + [...Array(10)].map((_, i) => `<rect x="${40 + i * 40}" y="${500 + (i % 3) * 25}" width="5" height="5" fill="${['#ef5350', '#ffee58', '#fff'][i % 3]}"><animate attributeName="y" values="${500 + (i % 3) * 25};${510 + (i % 3) * 25};${500 + (i % 3) * 25}" dur="${2 + i % 3}s" repeatCount="indefinite"/></rect>`).join('') + F('fish', 330, 540, 70, { a: 'bob', amp: -6 });
  return sc(b, { Ropa: [105, 265], 'Polymér': [300, 260], 'PET fľaša': [470, 260], 'Žltý kontajner': [645, 400], 'Triediaca linka': [910, 380], Mikroplasty: [160, 525] });
})();

const modelovanie = (() => {
  const D = 9;
  let b = sky('#f7efe6', '#eedfcd', 'mo0') + `<rect y="430" width="1200" height="210" fill="#bcaaa4"/><rect y="430" width="1200" height="16" fill="#a1887f"/>`
    + `<g transform="translate(150 380)"><circle r="40" fill="#c97b52"><animate attributeName="r" values="36;42;36" dur="1s" repeatCount="indefinite"/></circle><path d="M-30 -10q30 -20 60 0" stroke="#b4643c" stroke-width="3" fill="none"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="1s" repeatCount="indefinite"/></path></g>`
    + `<rect x="260" y="390" width="170" height="30" rx="15" fill="#c97b52"><animate attributeName="width" values="60;170;60" dur="2s" repeatCount="indefinite"/><animate attributeName="x" values="315;260;315" dur="2s" repeatCount="indefinite"/></rect>`
    // ježko skladaný
    + `<g transform="translate(580 380)"><ellipse cx="0" cy="0" rx="70" ry="48" fill="#c97b52"/>${show('<path d="M60 -10q40 6 46 22q-30 10 -50 0z" fill="#d48b60"/><circle cx="104" cy="12" r="6" fill="#3e2723"/><circle cx="72" cy="-4" r="5" fill="#3e2723"/>', D, .2, .95)}${show('<rect x="-50" y="34" width="18" height="28" rx="8" fill="#b4643c"/><rect x="-10" y="38" width="18" height="26" rx="8" fill="#b4643c"/><rect x="30" y="34" width="18" height="28" rx="8" fill="#b4643c"/>', D, .35, .95)}${show([...Array(12)].map((_, i) => `<path d="M${-56 + i * 10} ${-30 - Math.sin(i / 11 * Math.PI) * 18}l6 -16l4 16" stroke="#8d4a2c" stroke-width="3" fill="none"/>`).join(''), D, .5, .95)}</g>`
    + show(`<path d="M565 300l15 -20M600 300l-15 -20" stroke="#ff7043" stroke-width="4"/><circle cx="582" cy="310" r="14" fill="none" stroke="#ff7043" stroke-width="4"/>`, D, .35, .45)
    // socha na podstavci
    + `<rect x="790" y="330" width="120" height="100" fill="#e0e0e0"/><rect x="780" y="320" width="140" height="16" fill="#eeeeee"/>`
    + `<g><animateTransform attributeName="transform" type="scale" additive="sum" values="1 1;.6 1;1 1" dur="4s" repeatCount="indefinite"/><g transform="translate(850 230)"><g><animateTransform attributeName="transform" type="scale" values="1 1;.4 1;1 1" dur="4s" repeatCount="indefinite"/><ellipse cx="0" cy="40" rx="40" ry="50" fill="#9e9e9e"/><circle cx="0" cy="-26" r="26" fill="#a8a8a8"/></g></g></g>`
    + `<path d="M780 300q70 -30 140 0" stroke="#ff9800" stroke-width="3" fill="none" stroke-dasharray="8 6"/><path d="M912 296l10 6l-10 6" stroke="#ff9800" stroke-width="3" fill="none"/>`
    // reliéf
    + `<rect x="960" y="160" width="190" height="150" rx="8" fill="#d7ccc8"/><path d="M1010 270q45 -100 90 0z" fill="#c8b8b2" stroke="#efebe9" stroke-width="4"><animate attributeName="stroke" values="#efebe9;#8d6e63;#efebe9" dur="3s" repeatCount="indefinite"/></path><circle cx="1055" cy="215" r="16" fill="#c8b8b2" stroke="#efebe9" stroke-width="4"/>`
    // pec
    + `<rect x="980" y="440" width="170" height="150" rx="14" fill="#6d4c41"/><rect x="1005" y="470" width="120" height="80" rx="10" fill="#3e2723"/><rect x="1005" y="470" width="120" height="80" rx="10" fill="#ff7043"><animate attributeName="opacity" values=".3;.8;.3" dur="2s" repeatCount="indefinite"/></rect>`;
  return sc(b, { 'Guľa': [150, 380], 'Valček': [345, 405], 'Spájanie': [582, 310], Socha: [850, 250], 'Reliéf': [1055, 230], Pec: [1065, 510] });
})();

const drevo = (() => {
  let b = sky('#f6efe4', '#ece0cd', 'dr0') + `<rect y="450" width="1200" height="190" fill="#a1785a"/><rect x="40" y="420" width="1120" height="40" fill="#8d6447"/>`
    + `<g transform="translate(150 330)"><ellipse cx="0" cy="0" rx="90" ry="90" fill="#d7a86e"/>${[78, 60, 44, 28, 14].map((r, i) => `<circle r="${r}" fill="none" stroke="#a87a45" stroke-width="3"><animate attributeName="stroke" values="#a87a45;#e65100;#a87a45" dur="5s" begin="${i * .5}s" repeatCount="indefinite"/></circle>`).join('')}<circle r="90" fill="none" stroke="#6d4c41" stroke-width="10"/></g>`
    // meranie
    + `<rect x="300" y="390" width="260" height="30" fill="#e0b97c"/><rect x="300" y="360" width="200" height="16" fill="#fdd835"/>` + [...Array(11)].map((_, i) => `<path d="M${305 + i * 19} 360v${i % 5 ? 6 : 12}" stroke="#555" stroke-width="2"/>`).join('')
    + `<path d="M420 390v30" stroke="#263238" stroke-width="3" stroke-dasharray="30" stroke-dashoffset="30"><animate attributeName="stroke-dashoffset" values="30;0;0;30" keyTimes="0;.4;.9;1" dur="3s" repeatCount="indefinite"/></path>` + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 30;0 30;0 0" keyTimes="0;.4;.9;1" dur="3s" repeatCount="indefinite"/><path d="M420 388l-6 -60h12z" fill="#ffb300"/><path d="M420 388l-3 -10h6z" fill="#263238"/></g>`
    // zverák a pílka
    + `<rect x="640" y="380" width="120" height="40" fill="#546e7a"/><rect x="650" y="330" width="40" height="60" fill="#607d8b"/><rect x="740" y="330" width="40" height="60" fill="#607d8b"/><rect x="690" y="300" width="50" height="90" fill="#e0b97c"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="-40 0;40 0;-40 0" dur=".8s" repeatCount="indefinite"/><path d="M660 296h150v16H660z" fill="#b0bec5"/><path d="M660 312l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6" stroke="#78909c" stroke-width="2" fill="none"/><rect x="810" y="286" width="44" height="36" rx="10" fill="#c62828"/></g>`
    + [0, 1, 2, 3].map(k => `<circle cx="715" cy="320" r="3" fill="#f3d9a6"><animate attributeName="cy" values="320;420" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/><animate attributeName="cx" values="715;${700 + k * 10}" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/></circle>`).join('')
    // brúsenie
    + `<rect x="860" y="390" width="200" height="30" fill="#e0b97c"/><g><animateTransform attributeName="transform" type="translate" values="0 0;100 0;0 0" dur="1.200s" repeatCount="indefinite"/><rect x="870" y="362" width="60" height="30" rx="6" fill="#ff8a65"/><rect x="870" y="386" width="60" height="6" fill="#bcaaa4"/></g>`
    // okuliare
    + `<g transform="translate(1080 170)"><path d="M-70 0h140" stroke="#37474f" stroke-width="6"/><rect x="-66" y="-24" width="56" height="44" rx="14" fill="#b3e5fc" stroke="#37474f" stroke-width="6"/><rect x="10" y="-24" width="56" height="44" rx="14" fill="#b3e5fc" stroke="#37474f" stroke-width="6"/><path d="M-50 -10l16 -6M26 -10l16 -6" stroke="#fff" stroke-width="5"><animate attributeName="opacity" values="1;.2;1" dur="1.600s" repeatCount="indefinite"/></path></g>`;
  return sc(b, { 'Kmeň': [150, 330], Meranie: [400, 368], 'Pílka': [760, 304], 'Zverák': [715, 400], 'Brúsny papier': [960, 405], Okuliare: [1080, 170] });
})();

const kocky = (() => {
  const cols = ['#e53935', '#fdd835', '#1e88e5', '#43a047'], D = 10;
  const blk = (x, y, c, s = 70) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="8" fill="${c}" stroke="#fff" stroke-width="4"/>`;
  let b = `<rect width="1200" height="640" fill="#f3f6fb"/>` + panel(30, 40, 420, 560, '#fff', '#d6dee9')
    + [0, 1, 2, 3].map(i => { const y = 80 + i * 110; return `<rect x="60" y="${y}" width="360" height="90" rx="14" fill="#f5f7fa"/>` + num(i + 1, 80, y + 28, 14, 34, '#90a4ae', 4, 0) + blk(130, y + 12, cols[[0, 1, 2, 3][i]], 60)
      + (i === 1 ? `<path d="M230 ${y + 45}h70M286 ${y + 31}l14 14l-14 14" stroke="#1d2440" stroke-width="6" fill="none"/>` + `<g transform="translate(360 ${y + 45})"><circle r="22" fill="#ffebee"/><path d="M-7 -8a8 8 0 1 1 9 8v6M2 14v1" stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur="1s" repeatCount="indefinite"/></path></g>` : `<path d="M250 ${y + 70}v-50M236 ${y + 34}l14 -14l14 14" stroke="#1d2440" stroke-width="6" fill="none"/>`)
      + `<rect x="54" y="${y - 6}" width="372" height="102" rx="16" fill="none" stroke="#ffb300" stroke-width="6" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${(i * .2).toFixed(2)};${(i * .2 + .01).toFixed(2)};${(i * .2 + .19).toFixed(2)};${(i * .2 + .2).toFixed(2)};1" dur="${D}s" repeatCount="indefinite"/></rect>`; }).join('')
    + `<rect x="480" y="520" width="380" height="20" fill="#cfd8dc"/>`
    + show(blk(560, 450, cols[0]), D, .02, .95)
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;1;0" keyTimes="0;.21;.22;.9;.95;1" dur="${D}s" repeatCount="indefinite"/><g>${blk(0, 0, cols[1])}<animateTransform attributeName="transform" type="translate" values="490 450;490 450;490 450;630 450;630 450" keyTimes="0;.22;.33;.38;1" dur="${D}s" repeatCount="indefinite"/></g></g>`
    + show(blk(560, 380, cols[2]), D, .42, .95) + show(blk(560, 310, cols[3]), D, .62, .95)
    + panel(900, 60, 270, 300, '#fff', '#d6dee9') + blk(980, 270, cols[0], 50) + blk(1030, 270, cols[1], 50) + blk(980, 220, cols[2], 50) + blk(980, 170, cols[3], 50)
    + show(`<circle cx="1035" cy="430" r="46" fill="#e8f5e9"/><path d="M1012 430l16 16l30 -32" stroke="#2e7d32" stroke-width="10" fill="none" stroke-linecap="round"/>`, D, .82, .95);
  return sc(b, { 'Návod': [240, 70], 'Aktuálny krok': [130, 125], Stavba: [595, 415], Predloha: [1035, 220], 'Nejasný krok': [360, 235] });
})();

/* ---------------- MŠ ---------------- */
const msVianoce = (() => {
  let b = K.sky('#2a3a6e', '#6a7fb8', 'mv0') + snow(30) + `<path d="M0 480q300 -40 600 0t600 0V640H0z" fill="#f4f8fc"/>`
    + `<rect x="120" y="260" width="300" height="230" fill="#e57373"/><path d="M100 270L270 150L440 270z" fill="#8d4a37"/><path d="M100 270L270 150L440 270" stroke="#fff" stroke-width="10" fill="none"/>`
    + `<rect x="180" y="320" width="120" height="100" fill="#ffe082"/><path d="M240 330L270 400H210z" fill="#2e7d32"/>` + [[230, 360], [252, 380], [226, 392]].map(([x, y], i) => blink(x, y, 5, ['#ff5252', '#40c4ff', '#ffd54f'][i], 1, i * .3)).join('') + `<rect x="330" y="380" width="56" height="110" fill="#6d4c41"/>`
    + F('snowman', 600, 410, 160, { a: 'sway', amp: 3, dur: 3 })
    + `<path d="M900 480V330" stroke="#6d4c41" stroke-width="10"/><path d="M850 330h100l-20 -40h-60z" fill="#8d6e63"/><rect x="860" y="330" width="80" height="16" fill="#a1887f"/>` + F('bird', 870, 310, 50, { a: 'bob', amp: -6, dur: .6 }) + F('bird', 930, 312, 46, { a: 'bob', amp: -5, dur: .8, flip: true })
    + `<g transform="translate(1060 470)"><ellipse rx="80" ry="22" fill="none" stroke="#2e7d32" stroke-width="16"/>${[-48, -16, 16, 48].map((x, i) => `<rect x="${x - 7}" y="-48" width="14" height="36" rx="3" fill="#c62828"/>` + flame(x, -48, .9, i * .2)).join('')}</g>`
    + F('wrapped_gift', 740, 560, 80);
  return sc(b, { 'Stromček': [240, 370], 'Darčeky': [740, 560], 'Adventný veniec': [1060, 460], 'Snehuliak': [600, 410], 'Kŕmidlo': [900, 340] });
})();

const msTien = (() => {
  let b = `<rect width="1200" height="640" fill="#2c2f45"/><rect x="760" y="60" width="400" height="500" fill="#f3e9d6"/><rect y="560" width="1200" height="80" fill="#3c3f5a"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;70 0;0 0" dur="5s" repeatCount="indefinite"/><path d="M200 330L760 110V550z" fill="#fff59d" opacity=".25"/>${F('flashlight', 170, 330, 120, { rot: 45 })}</g>`
    + `<g transform="translate(480 470)">${F('rabbit', 0, -40, 120)}</g><rect x="420" y="500" width="120" height="16" rx="6" fill="#8d6e63"/>`
    + `<g transform="translate(960 300)"><g><animateTransform attributeName="transform" type="scale" values="1;1.5;1" dur="5s" repeatCount="indefinite"/><ellipse cx="0" cy="40" rx="70" ry="56" fill="#3e3a4f" opacity=".85"/><circle cx="-30" cy="-20" r="34" fill="#3e3a4f" opacity=".85"/><path d="M-50 -40l-20 -90l24 10zM-20 -46l10 -96l16 14z" fill="#3e3a4f" opacity=".85"/></g></g>`;
  return sc(b, { Baterka: [205, 330], Zvieratko: [480, 430], 'Tieň': [960, 320], Stena: [1120, 520] });
})();

const msDenNoc = (() => {
  const D = 10;
  let b = `<rect width="1200" height="640" fill="#87ceeb"/><rect width="1200" height="640" fill="#0b1030"><animate attributeName="opacity" values="0;0;.95;.95;0" keyTimes="0;.4;.5;.9;1" dur="${D}s" repeatCount="indefinite"/></rect>`
    + show([...Array(18)].map((_, i) => blink(60 + (i * 137) % 1100, 40 + (i * 71) % 280, 2 + i % 3, '#fff', 1 + (i % 4) * .4, i * .1)).join('') + `<g transform="translate(980 120)">${F('crescent_moon', 0, 0, 120)}</g>`, D, .5, .9)
    + `<g opacity="1"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.4;.5;.9;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(160 120)">${F('sun', 0, 0, 150, { a: 'pulse', amp: 1.06 })}</g></g>`
    + `<g transform="translate(600 420)"><circle r="150" fill="#1e88e5"/><path d="M-120 -40q40 -40 80 -10q30 30 70 0q30 -10 50 20q-30 40 -80 30q-50 20 -90 0q-30 -20 -30 -40z" fill="#43a047"/><path d="M-60 80q40 -20 90 10q-20 40 -70 30z" fill="#43a047"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="${D}s" repeatCount="indefinite"/><g transform="translate(0 -150)"><path d="M-18 0v-24l18 -16l18 16v24z" fill="#ffcc80" stroke="#6d4c41" stroke-width="3"/></g></g><circle r="150" fill="none" stroke="#bbdefb" stroke-width="6"/></g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -40;0 0" dur="3s" repeatCount="indefinite"/><g transform="translate(1020 470)">${F('rocket', 0, 0, 110)}</g></g>`;
  return sc(b, { Slnko: [160, 120], Zem: [600, 470], Mesiac: [980, 120], Hviezdy: [700, 80], Raketa: [1020, 470] });
})();

const msHoreDole = (() => {
  let b = `<rect width="1200" height="640" fill="#fdf3e1"/><rect y="520" width="1200" height="120" fill="#c8a879"/><rect x="380" y="510" width="460" height="30" rx="14" fill="#ef9a9a"/>`
    + `<path d="M600 0V110" stroke="#795548" stroke-width="4"/><g><animateTransform attributeName="transform" type="rotate" values="-6 600 0;6 600 0;-6 600 0" dur="3s" repeatCount="indefinite"/><path d="M540 160q60 -60 120 0z" fill="#ffca28"/><path d="M600 110v-4" stroke="#795548" stroke-width="4"/><ellipse cx="600" cy="170" rx="30" ry="10" fill="#fff59d" opacity=".8"/></g>`
    + `<rect x="420" y="330" width="360" height="24" rx="6" fill="#8d6e63"/><path d="M440 354V520M760 354V520" stroke="#6d4c41" stroke-width="16"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0;0 0" keyTimes="0;.15;.3;1" dur="2s" repeatCount="indefinite"/><g transform="translate(560 270)">${F('teddy_bear', 0, 0, 110)}</g></g>`
    + `<g transform="translate(620 470)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="4s" repeatCount="indefinite"/>${F('soccer_ball', 0, 0, 80)}</g></g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 30;0 30;0 -6;0 -6;0 30" keyTimes="0;.3;.4;.8;1" dur="4s" repeatCount="indefinite"/><g transform="translate(1000 360)">${F('mouse', 0, 0, 80)}</g></g>`
    + `<rect x="900" y="380" width="160" height="140" fill="#a1887f"/><path d="M900 380l20 -30h160l-20 30z" fill="#bcaaa4"/>`
    + `<g transform="translate(180 140)">${F('bird', 0, 0, 80, { a: 'bob', amp: -10, dur: 1 })}</g><g transform="translate(980 110)">${F('airplane', 0, 0, 110, { a: 'bob', amp: -6, dur: 3 })}</g>`;
  return sc(b, { 'Na stole': [560, 290], 'Pod stolom': [620, 470], 'Nad stolom': [600, 150], 'Za škatuľou': [980, 400] });
})();

const msVzory = (() => {
  const C = ['#e53935', '#1e88e5'], D = 8;
  let b = sky('#fff7e6', '#ffeccc', 'mz0') + `<rect y="520" width="1200" height="120" fill="#e0c9a6"/>` + [...Array(24)].map((_, i) => `<rect x="${i * 50}" y="560" width="50" height="40" fill="${['#ffcc80', '#90caf9'][i % 2]}" stroke="#fff" stroke-width="2"/>`).join('')
    + `<path d="M120 200Q600 260 1080 200" stroke="#6d4c41" stroke-width="5" fill="none"/>`
    + [...Array(8)].map((_, i) => { const x = 160 + i * 120, y = 200 + Math.sin((i + .5) / 8 * Math.PI) * 42; return i < 7 ? show(`<circle cx="${x}" cy="${y}" r="34" fill="${C[i % 2]}"/><circle cx="${x - 10}" cy="${y - 10}" r="9" fill="#fff" opacity=".5"/>`, D, +(i * .1).toFixed(2), .95) : `<g><circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="#90a4ae" stroke-width="4" stroke-dasharray="8 6"/><path d="M${x - 9} ${y - 10}a10 10 0 1 1 11 10v8M${x + 2} ${y + 16}v1" stroke="#90a4ae" stroke-width="5" fill="none" stroke-linecap="round"/><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.7;.72;.95;1" dur="${D}s" repeatCount="indefinite"/></g>` + show(`<circle cx="${x}" cy="${y}" r="34" fill="${C[1]}"/>`, D, .72, .95); }).join('')
    + `<path d="M0 500H1200" stroke="#8d6e63" stroke-width="8"/><path d="M0 500H1200" stroke="#bcaaa4" stroke-width="8" stroke-dasharray="20 24"><animate attributeName="stroke-dashoffset" values="0;44" dur=".6s" repeatCount="indefinite"/></path>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur=".4s" repeatCount="indefinite"/>` + ['#e53935', '#fdd835', '#43a047', '#e53935', '#fdd835', '#43a047'].map((c, i) => `<rect x="${200 + i * 140}" y="400" width="120" height="80" rx="10" fill="${c}"/><circle cx="${230 + i * 140}" cy="488" r="14" fill="#37474f"/><circle cx="${290 + i * 140}" cy="488" r="14" fill="#37474f"/>` + (i < 5 ? `<path d="M${320 + i * 140} 450h20" stroke="#37474f" stroke-width="6"/>` : '')).join('') + `</g>`;
  return sc(b, { 'Korálky': [400, 236], 'Čo príde ďalej': [1000, 219], 'Vláčik': [620, 440], Dlažba: [300, 580] });
})();

const msSlovensko = (() => {
  let b = K.sky('#cfe9fb', '#f2fafe', 'sk0') + `<rect y="430" width="1200" height="210" fill="#9ccc65"/>`
    + `<path d="M0 430L120 220L220 330L330 160L450 330L520 260L620 430z" fill="#78909c"/><path d="M120 220L160 290L90 280zM330 160L380 240L290 240zM520 260L550 310L495 305z" fill="#fff"/>` + snow(10, 620, 430)
    + `<path d="M620 640Q700 520 860 500T1200 470V520Q1000 540 880 560T700 640z" fill="#4fa3e0"/><path d="M700 600Q800 530 1000 515" stroke="#bbdefb" stroke-width="4" fill="none" stroke-dasharray="20 16"><animate attributeName="stroke-dashoffset" values="0;-72" dur="2s" repeatCount="indefinite"/></path>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-80 0;0 0" dur="10s" repeatCount="indefinite"/><g transform="translate(1000 520)">${F('sailboat', 0, 0, 70, { a: 'bob', amp: -3, dur: 1.6 })}</g></g>`
    + `<path d="M700 430q130 -90 260 0z" fill="#8bc34a"/><rect x="760" y="300" width="140" height="90" fill="#fafafa" stroke="#cfd8dc" stroke-width="3"/>` + [[760, 300], [882, 300], [760, 372], [882, 372]].map(([x, y]) => '').join('') + [760, 882].map(x => `<rect x="${x - 6}" y="270" width="24" height="40" fill="#fafafa" stroke="#cfd8dc" stroke-width="3"/><path d="M${x - 10} 272l16 -24l16 24z" fill="#c62828"/>`).join('') + `<path d="M754 300h152" stroke="#c62828" stroke-width="10"/>` + [790, 830, 870].map(x => `<rect x="${x - 6}" y="330" width="12" height="20" fill="#90a4ae"/>`).join('')
    + `<path d="M120 600V380" stroke="#78909c" stroke-width="8"/>` + ['#fff', '#1e5aa8', '#d52b1e'].map((c, i) => `<path d="M124 ${390 + i * 30}q60 -14 120 0t100 0v30q-50 14 -100 0t-120 0z" fill="${c}" stroke="${i ? 'none' : '#cfd8dc'}"><animate attributeName="d" values="M124 ${390 + i * 30}q60 -14 120 0t100 0v30q-50 14 -100 0t-120 0z;M124 ${390 + i * 30}q60 14 120 0t100 0v30q-50 -14 -100 0t-120 0z;M124 ${390 + i * 30}q60 -14 120 0t100 0v30q-50 14 -100 0t-120 0z" dur="2.400s" repeatCount="indefinite"/></path>`).join('')
    + `<path d="M150 398h40v40q0 20 -20 30q-20 -10 -20 -30z" fill="#d52b1e" stroke="#fff" stroke-width="3"/><path d="M170 404v54M160 418h20M156 430h28" stroke="#fff" stroke-width="4"/>`;
  return sc(b, { 'Zástava': [240, 420], 'Vysoké Tatry': [330, 220], Dunaj: [880, 540], 'Bratislavský hrad': [830, 330] });
})();

const msPecieme = (() => {
  const D = 8;
  let b = `<rect width="1200" height="640" fill="#fff3e0"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 120}" y="0" width="120" height="360" fill="${i % 2 ? '#ffe0b2' : '#fff3e0'}"/>`).join('') + `<rect y="380" width="1200" height="260" fill="#bcaaa4"/><rect y="360" width="1200" height="30" fill="#8d6e63"/>`
    + `<g transform="translate(420 330)">${F('bowl_with_spoon', 0, 0, 170)}</g>`
    + [['glass_of_milk', 250], ['butter', 600], ['honey_pot', 700]].map(([n, x], i) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${420 - x} -60;${420 - x} 0;${420 - x} 0" keyTimes="0;${(i * .2).toFixed(2)};${(i * .2 + .1).toFixed(2)};${(i * .2 + .15).toFixed(2)};1" dur="${D}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;${(i * .2).toFixed(2)};${(i * .2 + .1).toFixed(2)};${(i * .2 + .15).toFixed(2)};.97;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(${x} 320)">${F(n, 0, 0, 70)}</g></g>`).join('')
    + `<g transform="translate(150 320)">${F('egg', 0, 0, 64)}</g>` + `<g transform="translate(150 230)">${F('sheaf_of_rice', 0, 0, 80, { a: 'sway', amp: 4 })}</g>`
    + `<rect x="820" y="180" width="200" height="180" rx="14" fill="#546e7a"/><rect x="845" y="210" width="150" height="110" rx="10" fill="#263238"/><rect x="845" y="210" width="150" height="110" rx="10" fill="#ff8a65"><animate attributeName="opacity" values=".2;.6;.2" dur="2s" repeatCount="indefinite"/></rect>`
    + `<g transform="translate(920 300)"><path d="M-40 0h80v-10q0 -24 -40 -24q-40 0 -40 24z" fill="#ffcc80"><animate attributeName="d" values="M-40 0h80v-10q0 -10 -40 -10q-40 0 -40 10z;M-40 0h80v-10q0 -34 -40 -34q-40 0 -40 34z;M-40 0h80v-10q0 -10 -40 -10q-40 0 -40 10z" dur="${D}s" repeatCount="indefinite"/></path></g>`
    + `<rect x="1040" y="380" width="140" height="10" fill="#fff"/><g transform="translate(1110 360)">${F('shortcake', 0, -20, 70)}</g><g transform="translate(1110 430)">${F('fork_and_knife', 0, 0, 60)}</g>`;
  return sc(b, { Misa: [420, 340], 'Múka': [150, 230], 'Vajíčko': [150, 320], 'Rúra': [920, 265], 'Prestretý stôl': [1110, 390] });
})();

const msMilacik = (() => {
  let b = `<rect width="1200" height="640" fill="#f3ecf7"/><rect y="480" width="1200" height="160" fill="#c5a880"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 100} 480V640" stroke="#b08f68" stroke-width="2"/>`).join('')
    + `<g transform="translate(220 420)">${F('dog', 0, 0, 170, { a: 'bob', amp: -4, dur: .8 })}</g><g transform="translate(340 500)"><ellipse rx="44" ry="14" fill="#1e88e5"/><ellipse cy="-4" rx="34" ry="8" fill="#90caf9"><animate attributeName="ry" values="8;6;8" dur="2s" repeatCount="indefinite"/></ellipse></g>`
    + `<ellipse cx="520" cy="500" rx="110" ry="26" fill="#ce93d8"/><g transform="translate(520 450)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1.03 .97;1 1" dur="3s" repeatCount="indefinite"/>${F('cat', 0, 0, 140)}</g></g>`
    + `<rect x="680" y="300" width="220" height="180" rx="10" fill="none" stroke="#90a4ae" stroke-width="4"/>` + [...Array(10)].map((_, i) => `<path d="M${700 + i * 20} 300V480" stroke="#b0bec5" stroke-width="2"/>`).join('') + `<g><animateTransform attributeName="transform" type="rotate" values="0 830 420;360 830 420" dur="1.200s" repeatCount="indefinite"/><circle cx="830" cy="420" r="44" fill="none" stroke="#ff9800" stroke-width="6"/><path d="M786 420h88M830 376v88" stroke="#ff9800" stroke-width="3"/></g><g transform="translate(740 450)">${F('hamster', 0, 0, 70, { a: 'bob', amp: -3, dur: .5 })}</g>`
    + `<rect x="960" y="280" width="200" height="200" rx="12" fill="#b3e5fc" stroke="#4fc3f7" stroke-width="6"/>` + mot('M990 380H1130H990', 6, 0, F('fish', 0, 0, 60)) + [0, 1, 2].map(k => `<circle cx="${1100 + k * 12}" cy="460" r="5" fill="#fff" opacity=".8"><animate attributeName="cy" values="470;300" dur="${2 + k * .5}s" repeatCount="indefinite"/></circle>`).join('');
  return sc(b, { Pes: [220, 400], 'Mačka': [520, 440], 'Škrečok': [740, 450], 'Akvárium': [1060, 320], Miska: [340, 500] });
})();

const msPlava = (() => {
  let b = sky('#eef6fb', '#e0edf5', 'mp0') + `<rect y="560" width="1200" height="80" fill="#b0bec5"/>`
    + `<rect x="120" y="140" width="960" height="420" rx="20" fill="#b3e5fc" fill-opacity=".35" stroke="#90a4ae" stroke-width="10"/><rect x="130" y="230" width="940" height="320" fill="#4fc3f7" opacity=".55"/><path d="M130 230q40 -10 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t60 0" stroke="#e1f5fe" stroke-width="5" fill="none"><animate attributeName="d" values="M130 230q40 -10 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t60 0;M130 230q40 10 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t60 0;M130 230q40 -10 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t60 0" dur="3s" repeatCount="indefinite"/></path>`
    + [['feather', 230], ['duck', 420], ['wood', 620], ['sailboat', 820]].map(([n, x], i) => `<g transform="translate(${x} 212)">${F(n, 0, 0, 90, { a: 'bob', amp: -6, dur: 2 + i * .3 })}</g>`).join('')
    + [['key', 300], ['rock', 700], ['anchor', 960]].map(([n, x]) => `<g transform="translate(${x} 515)">${F(n, 0, 0, 80)}</g>`).join('')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 260;0 260" keyTimes="0;.7;1" dur="4s" repeatCount="indefinite"/><g transform="translate(500 250)">${F('coin', 0, 0, 50)}</g></g>`
    + [...Array(6)].map((_, i) => `<circle cx="${200 + i * 150}" cy="540" r="6" fill="#fff" opacity=".7"><animate attributeName="cy" values="540;240" dur="${3 + i % 3}s" begin="${i * .5}s" repeatCount="indefinite"/></circle>`).join('');
  return sc(b, { Pierko: [230, 212], 'Kačička': [420, 212], 'Kľúč': [300, 515], Kamienok: [700, 515], 'Loďka': [820, 212] });
})();

const msPrvy = (() => {
  const G = 520;
  let b = K.sky('#cfe9fb', '#f2fafe', 'pp0') + `<rect y="${G}" width="1200" height="120" fill="#9ccc65"/>`
    + `<path d="M900 ${G}V220M980 ${G}V220" stroke="#e53935" stroke-width="10"/>` + [0, 1, 2, 3, 4].map(k => `<path d="M900 ${G - 60 - k * 60}h80" stroke="#e53935" stroke-width="8"/>`).join('') + `<rect x="890" y="200" width="100" height="24" rx="6" fill="#ffb300"/><path d="M985 220Q1080 260 1100 400Q1110 480 1180 ${G}" stroke="#42a5f5" stroke-width="34" fill="none" stroke-linecap="round"/>`
    + mot(`M940 190Q1080 240 1100 400Q1110 480 1180 ${G - 20}`, 3, 0, `<g opacity="1"><animate attributeName="opacity" values="1;1;0" keyTimes="0;.9;1" dur="3s" repeatCount="indefinite"/>${F('rabbit', 0, -30, 60)}</g>`)
    + [['dog', 760], ['cat', 600], ['rabbit', 440], ['mouse', 290]].map(([n, x], i) => `<g transform="translate(${x} ${G - 50})">${F(n, 0, 0, [120, 110, 100, 80][i], { a: 'bob', amp: -6, dur: 1 + i * .2, begin: i * .2 })}</g>`).join('')
    + [[760, '1'], [600, '2'], [440, '3'], [290, '4']].map(([x, n]) => `<g transform="translate(${x} ${G + 50})"><circle r="26" fill="${n === '1' ? '#ffc107' : n === '4' ? '#90a4ae' : '#fff'}" stroke="#37474f" stroke-width="3"/>${num(+n, -8, -14, 14, 28, '#37474f', 4, 0)}</g>`).join('')
    + `<path d="M820 ${G - 120}l30 0M836 ${G - 132}l14 12l-14 12" stroke="#37474f" stroke-width="5" fill="none"/>`;
  return sc(b, { 'Prvý': [760, G - 50], 'Druhý': [600, G - 50], 'Posledný': [290, G - 50], 'Šmýkačka': [1080, 330] });
})();

export default { lyzovanie, 'vianoce-zvyky': vianoce, 'statne-sviatky': sviatky, 'christmas-en': christmasEn, melodia, predsudky, plasty, modelovanie, drevo, 'stavba-z-kociek': kocky,
  'ms-vianoce': msVianoce, 'ms-svetlo-tien': msTien, 'ms-den-noc': msDenNoc, 'ms-hore-dole': msHoreDole, 'ms-vzory': msVzory, 'ms-slovensko': msSlovensko, 'ms-pecieme': msPecieme, 'ms-milacik': msMilacik, 'ms-plava': msPlava, 'ms-prvy-posledny': msPrvy };
