// Scény dávky 17 (22. 12.): 10 tém ZŠ a 10 tém MŠ. Popísané predmety stoja na mieste, hýbe sa dej okolo nich.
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
const wood = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c89b6d"/><stop offset="1" stop-color="#a87a4f"/></linearGradient></defs><rect width="1200" height="640" fill="url(#${id})"/>` + [...Array(9)].map((_, i) => `<path d="M0 ${40 + i * 70}Q300 ${30 + i * 70} 600 ${44 + i * 70}T1200 ${38 + i * 70}" stroke="#9b6e45" stroke-width="2" fill="none" opacity=".5"/>`).join('');
const kolaz = (() => {
  const D = 6;
  let b = wood('kz0')
    + `<rect x="128" y="92" width="500" height="440" rx="6" fill="#000" opacity=".12"/><rect x="120" y="84" width="500" height="440" rx="6" fill="#fdfbf5"/>`
    + `<rect x="140" y="104" width="460" height="230" fill="#7fb6e6"/><circle cx="520" cy="170" r="40" fill="#ffd54f"/>`
    + `<path d="M140 330L170 300L196 318L226 286L262 312L300 280L336 306L372 276L410 300L446 272L480 298L520 270L560 296L600 274V504H140z" fill="#fff" stroke="#e3e8ef" stroke-width="2"/>`
    + `<rect x="240" y="300" width="120" height="110" fill="#e5484d"/><path d="M226 304L300 236L374 304z" fill="#8d4a37"/><rect x="284" y="350" width="34" height="60" fill="#fff3c4"/>`
    + `<defs><pattern id="kzT" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#2e7d32"/><path d="M0 12L12 0" stroke="#66bb6a" stroke-width="3"/></pattern></defs><path d="M450 420L500 300L550 420z" fill="url(#kzT)"/><rect x="490" y="420" width="20" height="40" fill="#6d4c41"/>`
    + [[170, 150], [380, 140], [200, 220]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="16" fill="#fff" opacity=".9"/>`).join('')
    // stôl vpravo
    + `<g transform="translate(700 150)">${['#e5484d', '#ffd54f', '#3d8bff', '#2ec4b6'].map((c, i) => `<rect x="${i * 18}" y="${i * 12}" width="110" height="80" fill="${c}" transform="rotate(${-8 + i * 6})"/>`).join('')}</g>`
    + `<g transform="translate(760 400)"><path d="M0 0l40 -10l14 30l-30 24l-30 -14z" fill="#fff" stroke="#cfd8dc"/><path d="M50 10l36 -6l10 30l-34 10z" fill="#b3e5fc"/><path d="M-30 40l36 -2l6 30l-40 6z" fill="#f8bbd0"/></g>`
    + `<defs><pattern id="kzF" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#8e5bd6"/><circle cx="8" cy="8" r="3" fill="#cbb3f2"/></pattern></defs><path d="M920 150h150l-10 120h-140z" fill="url(#kzF)"/><path d="M930 300h140v90h-140z" fill="#c9a067"/><path d="M930 310h140M930 330h140M930 350h140M930 370h140" stroke="#a8824e" stroke-width="4"/>`
    + `<g transform="translate(1010 470)"><rect x="-22" y="-60" width="44" height="110" rx="10" fill="#7e57c2"/><rect x="-22" y="-60" width="44" height="30" rx="8" fill="#fff"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -26;0 -26;0 0" keyTimes="0;.3;.7;1" dur="${D}s" repeatCount="indefinite"/><rect x="-24" y="-92" width="48" height="36" rx="8" fill="#5e35b1"/></g></g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-14 0;0 0" dur=".6s" repeatCount="indefinite"/><g transform="translate(860 290) rotate(-20)"><circle cx="-30" cy="-12" r="14" fill="none" stroke="#e53950" stroke-width="7"/><circle cx="-30" cy="14" r="14" fill="none" stroke="#e53950" stroke-width="7"/><path d="M-18 -6L50 6M-18 8L50 -4" stroke="#90a4ae" stroke-width="8" stroke-linecap="round"/></g></g>`
    + `<g><animateMotion path="M820 440Q620 380 470 380" dur="${D}s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.4;.8;1" calcMode="linear"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.39;.4;.8;1" dur="${D}s" repeatCount="indefinite"/><path d="M-20 -10l30 -6l10 20l-24 14z" fill="#f8bbd0"/></g>`
    + `<rect x="120" y="84" width="500" height="440" rx="6" fill="none" stroke="#ffb300" stroke-width="5" stroke-dasharray="14 10" opacity="0"><animate attributeName="opacity" values="0;0;.9;0" keyTimes="0;.8;.9;1" dur="${D}s" repeatCount="indefinite"/></rect>`;
  return sc(b, { Podklad: [160, 480], 'Výstrižky': [760, 200], 'Natrhaný papier': [790, 420], 'Textúra': [995, 210], Lepidlo: [1010, 470], 'Kompozícia': [300, 330] });
})();

const krmidlo = (() => {
  const D = 8;
  let b = `<rect width="1200" height="640" fill="#e9dcc8"/><rect y="460" width="1200" height="180" fill="#a1785a"/><rect y="440" width="820" height="30" fill="#8d6447"/>`
    + `<rect x="840" y="0" width="360" height="460" fill="#cfe9fb"/>` + snow(12, 360, 460, '#fff', 840, 0) + `<path d="M840 460V0" stroke="#8d6e63" stroke-width="14"/>`
    + `<path d="M1060 460V60" stroke="#6d4c41" stroke-width="30"/><path d="M1060 200L920 150" stroke="#6d4c41" stroke-width="14"/><path d="M1000 177V215" stroke="#795548" stroke-width="3"/>`
    + `<g transform="translate(1000 260)"><path d="M-70 -40L0 -78L70 -40z" fill="#c62828"/><rect x="-56" y="-40" width="112" height="60" fill="#d7a86e"/><rect x="-46" y="-30" width="92" height="40" fill="#5d4037"/><rect x="-66" y="20" width="132" height="14" fill="#a1785a"/>${[...Array(8)].map((_, i) => `<circle cx="${-40 + i * 11}" cy="16" r="4" fill="#ffcc80"/>`).join('')}</g>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.3;.4;.9;1" dur="${D}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="200 -120;200 -120;0 0;0 0" keyTimes="0;.3;.45;1" dur="${D}s" repeatCount="indefinite"/>${F('bird', 960, 255, 56, { a: 'bob', amp: -4, dur: .5 })}</g>`
    + F('bird', 1110, 100, 50, { a: 'bob', amp: -6, dur: .8, flip: true })
    // náčrt na stene
    + `<rect x="60" y="60" width="240" height="180" fill="#fff" transform="rotate(-3 180 150)"/><g transform="rotate(-3 180 150)" fill="none" stroke="#37474f" stroke-width="3" stroke-dasharray="600" stroke-dashoffset="600"><animate attributeName="stroke-dashoffset" values="600;0;0" keyTimes="0;.4;1" dur="${D}s" repeatCount="indefinite"/><path d="M110 150L180 100L250 150zM120 150h120v50H120zM110 200h140"/><path d="M110 225h140M110 220v10M250 220v10"/></g>`
    + `<g transform="translate(150 410)">${[0, 1, 2].map(i => `<rect x="${-80 + i * 4}" y="${-i * 22}" width="200" height="20" rx="3" fill="${['#d7a86e', '#c89a5e', '#e0b97c'][i]}" stroke="#a87a45"/>`).join('')}<rect x="60" y="-70" width="40" height="70" fill="#eceff1" stroke="#b0bec5"/><path d="M80 -70v-14" stroke="#90a4ae" stroke-width="6"/></g>`
    // zverák a pílka
    + `<rect x="440" y="400" width="140" height="40" fill="#546e7a"/><rect x="452" y="350" width="40" height="60" fill="#607d8b"/><rect x="528" y="350" width="40" height="60" fill="#607d8b"/><rect x="492" y="320" width="36" height="90" fill="#e0b97c"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="-40 0;40 0;-40 0" dur=".9s" repeatCount="indefinite"/><path d="M450 316h150v14H450z" fill="#b0bec5"/><rect x="600" y="306" width="44" height="34" rx="10" fill="#1565c0"/></g>`
    + [0, 1, 2].map(k => `<circle cx="510" cy="335" r="3" fill="#f3d9a6"><animate attributeName="cy" values="335;440" dur="1s" begin="${k * .33}s" repeatCount="indefinite"/></circle>`).join('')
    // spájanie
    + `<g transform="translate(720 410)"><rect x="-60" y="-10" width="120" height="16" fill="#d7a86e"/><rect x="-60" y="-56" width="14" height="46" fill="#c89a5e"/><rect x="46" y="-56" width="14" height="46" fill="#c89a5e"/><path d="M-70 -56L0 -96L70 -56" fill="none" stroke="#c62828" stroke-width="12"/></g>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 790 300;-30 790 300;0 790 300" dur=".8s" repeatCount="indefinite"/><rect x="752" y="300" width="70" height="14" rx="4" fill="#8d6e63"/><rect x="730" y="290" width="30" height="34" rx="4" fill="#455a64"/></g>`
    + `<g transform="translate(620 505)"><ellipse rx="60" ry="18" fill="#795548"/><ellipse cy="-4" rx="50" ry="12" fill="#ffcc80"/>${[...Array(10)].map((_, i) => `<circle cx="${-36 + i * 8}" cy="${-6 + (i % 3) * 2}" r="3" fill="#5d4037"/>`).join('')}</g>`;
  return sc(b, { 'Náčrt': [180, 150], 'Materiál': [170, 390], 'Pílka': [510, 380], Spájanie: [720, 400], 'Kŕmidlo': [1000, 240], Semienka: [620, 500] });
})();

const upcyklacia = (() => {
  const D = 7;
  let b = sky('#eef6ef', '#e1efe3', 'up0') + `<rect y="470" width="1200" height="170" fill="#c8b6a0"/><rect y="460" width="1200" height="20" fill="#a1887f"/>`
    + `<g transform="translate(150 360)"><path d="M-22 -110h44v18q24 12 24 46v130a12 12 0 0 1 -12 12h-68a12 12 0 0 1 -12 -12v-130q0 -34 24 -46z" fill="#b3e5fc" stroke="#0288d1" stroke-width="4"/><rect x="-16" y="-128" width="32" height="20" rx="4" fill="#1565c0"/><path d="M-36 -20h72" stroke="#0288d1" stroke-width="3" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" values="0;-28" dur="1s" repeatCount="indefinite"/></path></g>`
    + `<path d="M220 330h70M276 316l14 14l-14 14" stroke="#43a047" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<g transform="translate(380 400)"><path d="M-46 -60h92v74a14 14 0 0 1 -14 14h-64a14 14 0 0 1 -14 -14z" fill="#b3e5fc" stroke="#0288d1" stroke-width="4"/><path d="M-46 -60l12 -12M46 -60l-12 -12" stroke="#0288d1" stroke-width="4"/><rect x="-42" y="-30" width="84" height="40" fill="#8d6e63"/><g><animateTransform attributeName="transform" type="scale" values=".3;1;1;.3" keyTimes="0;.4;.9;1" dur="${D}s" repeatCount="indefinite"/><path d="M0 -30V-110" stroke="#43a047" stroke-width="6"/><path d="M0 -70q-36 -6 -40 -30q30 0 40 20zM0 -86q34 -8 38 -32q-30 2 -38 22z" fill="#66bb6a"/>${[0, 72, 144, 216, 288].map(a => `<ellipse rx="10" ry="18" transform="translate(0 -118) rotate(${a}) translate(0 -12)" fill="#ff7aa8"/>`).join('')}<circle cy="-118" r="8" fill="#ffd54f"/></g></g>`
    + `<g transform="translate(600 360)"><path d="M-40 -100l10 -16h60l10 16z" fill="#e0e0e0"/><rect x="-40" y="-100" width="80" height="160" fill="#fff" stroke="#90a4ae" stroke-width="3"/><rect x="-40" y="-60" width="80" height="60" fill="#42a5f5"/><circle cx="0" cy="-30" r="16" fill="#fff"/></g>`
    + `<path d="M660 330h60M706 316l14 14l-14 14" stroke="#43a047" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(780 400)"><rect x="-44" y="-30" width="88" height="56" rx="8" fill="#42a5f5"/><path d="M-44 -6h88" stroke="#fff" stroke-width="3"/><circle cx="30" cy="10" r="6" fill="#fff"/></g>`
    + `<g transform="translate(980 290)"><rect x="-80" y="-170" width="160" height="340" rx="16" fill="#37474f"/><rect x="-62" y="-150" width="124" height="80" rx="8" fill="#80deea"/><path d="M-40 -120h80M-40 -100h50" stroke="#006064" stroke-width="6"/><rect x="-30" y="-40" width="60" height="70" rx="30" fill="#263238"/><rect x="-36" y="70" width="72" height="40" rx="6" fill="#263238"/>${blink(54, -160, 8, '#76ff03', 1)}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;90 0;90 0;90 0" keyTimes="0;.4;.5;1" dur="${D}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.42;.45;.98;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(860 270) rotate(90)"><rect x="-12" y="-36" width="24" height="72" rx="8" fill="#b3e5fc" stroke="#0288d1" stroke-width="3"/></g></g>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.5;.55;.85;1" dur="${D}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 30;0 30" keyTimes="0;.5;.7;1" dur="${D}s" repeatCount="indefinite"/>${F('coin', 980, 370, 44)}</g>`
    + `<g transform="translate(700 120)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="9s" repeatCount="indefinite"/>${F('recycling_symbol', 0, 0, 110)}</g></g>`
    + `<g transform="translate(1110 500)"><path d="M-36 -40h72l-8 80h-56z" fill="#78909c"/><rect x="-42" y="-50" width="84" height="12" rx="4" fill="#546e7a"/></g>`;
  return sc(b, { 'Plastová fľaša': [150, 330], 'Kvetináč': [380, 380], Tetrapak: [600, 300], 'Zálohomat': [980, 230], 'Recyklácia': [700, 120], 'Kôš': [1110, 500] });
})();

const korculovanie = (() => {
  const G = 470;
  const s1 = { t: 28, A: [40, 20], B: [-40, -30], L: [30, -20], P: [-55, -55], n: 10 }, s2 = { t: 28, A: [-40, -30], B: [40, 20], L: [-55, -55], P: [30, -20], n: 10 };
  let b = sky('#d8ecf8', '#eef7fc', 'ko0') + `<rect y="330" width="1200" height="310" fill="#e6f4fb"/><path d="M0 330H1200" stroke="#b3d7ee" stroke-width="4"/>`
    + [...Array(6)].map((_, i) => `<path d="M${-200 + i * 260} 560q120 -30 240 0" stroke="#c9e3f2" stroke-width="4" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;-260 0" dur="2.600s" repeatCount="indefinite"/></path>`).join('')
    + `<rect x="0" y="250" width="1200" height="90" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>` + [...Array(12)].map((_, i) => `<rect x="${20 + i * 100}" y="262" width="80" height="34" rx="6" fill="${['#e53950', '#3d8bff', '#ffc83d'][i % 3]}" opacity=".85"/>`).join('') + `<path d="M0 250H1200" stroke="#1565c0" stroke-width="8"/>`
    + `<ellipse cx="380" cy="${G + 10}" rx="90" ry="10" fill="#b3d7ee"/>` + pic(380, G - 66, 1.5, [s1, s2], { dur: 1.6, col: '#2f5bd3' })
    + `<path d="M300 ${G + 2}h-100" stroke="#90caf9" stroke-width="4" stroke-dasharray="20 14"><animate attributeName="stroke-dashoffset" values="0;-68" dur=".8s" repeatCount="indefinite"/></path>`
    + `<g transform="translate(820 ${G - 70})"><g><animateTransform attributeName="transform" type="rotate" values="-3;3;-3" dur="2s" repeatCount="indefinite"/><path d="M-56 66L-6 112M56 66L6 112" stroke="#37474f" stroke-width="9" stroke-linecap="round"/>${pic(0, 0, 1.4, { t: 0, A: [40, 20], B: [-40, -20], L: [22, -12], P: [-22, 12], y: 0 }, { col: '#e53950', far: '#b0174f' })}<path d="M-17 -66a17 17 0 0 1 34 0z" fill="#ffb300"/></g></g>`
    + [0, 1, 2, 3].map(k => `<circle cx="820" cy="${G + 40}" r="5" fill="#fff"><animate attributeName="cx" values="820;${780 + k * 26}" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/><animate attributeName="cy" values="${G + 40};${G + 10}" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1s" begin="${k * .25}s" repeatCount="indefinite"/></circle>`).join('')
    + snow(16, 1200, 250);
  return sc(b, { Postoj: [395, G - 110], Odraz: [330, G - 20], 'Kĺzanie': [250, G + 2], Pluh: [820, G + 30], Prilba: [820, G - 140], Mantinel: [1000, 290] });
})();

const zdravyTanier = (() => {
  const cx = 600, cy = 330, R = 230;
  let b = `<rect width="1200" height="640" fill="#f6efe4"/>` + [...Array(13)].map((_, i) => `<rect x="${i * 100}" y="0" width="50" height="640" fill="#efe3d0"/>`).join('')
    + `<ellipse cx="${cx + 8}" cy="${cy + 16}" rx="${R + 26}" ry="${R + 22}" fill="#000" opacity=".08"/><circle cx="${cx}" cy="${cy}" r="${R + 24}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fafafa" stroke="#eceff1" stroke-width="4"/>`
    + `<path d="M${cx} ${cy - R}A${R} ${R} 0 0 0 ${cx} ${cy + R}z" fill="#e8f5e9"/><path d="M${cx} ${cy}V${cy - R}A${R} ${R} 0 0 1 ${cx + R} ${cy}z" fill="#fff8e1"/><path d="M${cx} ${cy}H${cx + R}A${R} ${R} 0 0 1 ${cx} ${cy + R}z" fill="#fce4ec"/><path d="M${cx} ${cy - R}V${cy + R}M${cx} ${cy}H${cx + R}" stroke="#fff" stroke-width="8"/>`
    + F('broccoli', 470, 240, 110, { a: 'bob', amp: -4, dur: 2.4 }) + F('carrot', 440, 380, 100, { a: 'sway', amp: 5, dur: 3 }) + F('red_apple', 540, 450, 80, { a: 'bob', amp: -4, dur: 2, begin: .5 }) + F('tomato', 540, 170, 70, { a: 'bob', amp: -3, dur: 2.6 })
    + F('bread', 690, 210, 100, { a: 'bob', amp: -3, dur: 2.8 }) + F('cooked_rice', 760, 290, 70)
    + F('egg', 680, 420, 70, { a: 'bob', amp: -3, dur: 2.2 }) + F('fish', 760, 390, 90, { a: 'sway', amp: 4 })
    + `<g transform="translate(1020 220)"><path d="M-46 -90h92l-10 170h-72z" fill="#e1f5fe" stroke="#90caf9" stroke-width="4"/><path d="M-42 -40h84l-7 116h-70z" fill="#4fc3f7"><animate attributeName="d" values="M-42 -40h84l-7 116h-70z;M-41 -60h82l-6 136h-70z;M-42 -40h84l-7 116h-70z" dur="4s" repeatCount="indefinite"/></path>${[0, 1, 2].map(k => `<circle cx="${-14 + k * 14}" cy="60" r="4" fill="#fff" opacity=".8"><animate attributeName="cy" values="64;-30" dur="${2 + k * .4}s" begin="${k * .5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
    + `<g transform="translate(180 210)">${F('glass_of_milk', 0, 0, 120, { a: 'bob', amp: -3, dur: 3 })}</g>`
    + `<g transform="translate(1040 500)"><ellipse rx="80" ry="22" fill="#fff" stroke="#eceff1" stroke-width="3"/><g><animate attributeName="opacity" values="1;.45;1" dur="3s" repeatCount="indefinite"/>${F('chocolate_bar', -24, -24, 60, { rot: -15 })}${F('cookie', 30, -18, 50)}</g></g>`
    + `<path d="M150 340v220M136 340v60M164 340v60M136 400q14 14 28 0" stroke="#b0bec5" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M230 330q24 40 0 110v120" stroke="#b0bec5" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  return sc(b, { 'Zelenina a ovocie': [480, 320], 'Pečivo a obilniny': [690, 210], Bielkoviny: [700, 420], Mlieko: [180, 210], Voda: [1020, 230], Sladkosti: [1040, 480] });
})();

const hesla = (() => {
  const D = 8;
  let b = sky('#eef2f8', '#e2e8f2', 'he0') + `<rect y="500" width="1200" height="140" fill="#b0bec5"/><rect y="490" width="1200" height="20" fill="#90a4ae"/>`
    + `<g transform="translate(420 300)"><rect x="-230" y="-170" width="460" height="290" rx="18" fill="#263238"/><rect x="-212" y="-152" width="424" height="254" rx="8" fill="#eceff1"/><path d="M-270 120h540l-30 40h-480z" fill="#455a64"/>`
    + `<rect x="-180" y="-120" width="360" height="40" rx="8" fill="#cfd8dc"/><rect x="-176" y="-116" width="120" height="32" rx="6" fill="#fff"/><path d="M-160 -100h80" stroke="#90a4ae" stroke-width="6"/>`
    + `<rect x="-180" y="-60" width="360" height="56" rx="10" fill="#fff" stroke="#1565c0" stroke-width="3"/>` + [...Array(14)].map((_, i) => show(`<circle cx="${-160 + i * 24}" cy="-32" r="7" fill="#1d2440"/>`, D, +(i * .035).toFixed(3), .9)).join('')
    + `<rect x="-180" y="12" width="360" height="14" rx="7" fill="#eceff1" stroke="#cfd8dc"/><rect x="-180" y="12" width="0" height="14" rx="7" fill="#e53950"><animate attributeName="width" values="0;120;240;360;360;0" keyTimes="0;.15;.3;.5;.9;1" dur="${D}s" repeatCount="indefinite"/><animate attributeName="fill" values="#e53950;#ffb300;#43a047;#43a047;#43a047" keyTimes="0;.2;.4;.9;1" dur="${D}s" repeatCount="indefinite"/></rect>`
    + `<g transform="translate(176 -136)"><circle r="16" fill="#43a047"/><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="2s" repeatCount="indefinite"/><path d="M-8 -2a8 8 0 1 1 3 7" stroke="#fff" stroke-width="3" fill="none"/><path d="M-12 -4l4 4l4 -5" stroke="#fff" stroke-width="3" fill="none"/></g></g></g>`
    + `<g transform="translate(860 330)"><rect x="-70" y="-130" width="140" height="250" rx="22" fill="#1d2440"/><rect x="-58" y="-112" width="116" height="210" rx="10" fill="#e8f0fe"/><rect x="-44" y="-80" width="88" height="40" rx="8" fill="#fff"/>` + [0, 1, 2, 3, 4, 5].map(i => show(num((i * 7 + 3) % 10, -40 + i * 14, -72, 8, 22, '#1565c0', 3, 0), D, +(.5 + i * .04).toFixed(2), .95)).join('') + show(`<circle cy="30" r="30" fill="#43a047"/><path d="M-14 30l10 10l20 -22" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`, D, .78, .95) + `</g>`
    + `<g transform="translate(1060 140)"><rect x="-70" y="-44" width="140" height="88" rx="8" fill="#fff" stroke="#ef9a9a" stroke-width="4"/><path d="M-70 -44l70 50l70 -50" fill="none" stroke="#ef9a9a" stroke-width="4"/><g><animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur="1.200s" repeatCount="indefinite"/><circle cx="62" cy="-40" r="22" fill="#e53950"/><path d="M62 -52v14M62 -30v1" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`
    + `<g transform="translate(180 470)">${F('locked', 0, 0, 100, { a: 'bob', amp: -5, dur: 2.4 })}</g><g transform="translate(1060 470)">${F('shield', 0, 0, 110, { a: 'pulse', amp: 1.05, dur: 3 })}</g>`;
  return sc(b, { 'Silné heslo': [420, 268], 'Dvojfaktorové overenie': [860, 300], 'Podvodný e-mail': [1060, 150], 'Aktualizácia': [596, 164], 'Zámok obrazovky': [180, 470], 'Súkromné údaje': [1060, 470] });
})();

const dobrovolnictvo = (() => {
  const D = 8;
  let b = K.sky('#cfe9fb', '#f2fafe', 'do0') + `<rect y="430" width="1200" height="210" fill="#d7ccc8"/>` + [...Array(13)].map((_, i) => `<path d="M${i * 100} 430V640" stroke="#c4b5ae" stroke-width="2"/>`).join('') + `<path d="M0 470H1200M0 540H1200" stroke="#c4b5ae" stroke-width="2"/>`
    + panel(380, 50, 440, 200, '#fff', '#d6dee9') + [0, 1, 2, 3].map(i => `<rect x="410" y="${80 + i * 40}" width="26" height="26" rx="6" fill="#fff" stroke="#90a4ae" stroke-width="3"/><path d="M450 ${93 + i * 40}h${[260, 200, 280, 180][i]}" stroke="#cfd8dc" stroke-width="10" stroke-linecap="round"/>` + show(`<path d="M415 ${92 + i * 40}l7 8l12 -14" stroke="#43a047" stroke-width="5" fill="none" stroke-linecap="round"/>`, D, +(.1 + i * .2).toFixed(2), .95)).join('')
    + `<g transform="translate(1000 150)">${F('red_heart', 0, 0, 120, { a: 'pulse', amp: 1.12, dur: 1.2 })}</g>`
    + `<g transform="translate(180 450)"><path d="M-80 -40h160v100h-160z" fill="#c89a5e"/><path d="M-80 -40l-20 -30h200l-20 30" fill="#b0874f"/><path d="M-40 10h80" stroke="#8d6447" stroke-width="6"/></g>`
    + [0, 1, 2].map(k => `<g opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.8;1" dur="3s" begin="${k}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="${-30 + k * 30} -140;${-30 + k * 30} -40" dur="3s" begin="${k}s" repeatCount="indefinite"/><g transform="translate(180 450)">${F(['canned_food', 'bread', 'cheese_wedge'][k], 0, 0, 50)}</g></g>`).join('')
    + `<g transform="translate(470 350)"><path d="M-60 0L0 -50L60 0z" fill="#8d4a37"/><rect x="-48" y="0" width="96" height="80" fill="#ffcc80"/><path d="M-20 80v-46a20 20 0 0 1 40 0v46z" fill="#5d4037"/></g>`
    + `<g transform="translate(470 500)">${F('dog', 0, 0, 120, { a: 'bob', amp: -6, dur: .5 })}</g><path d="M520 470q40 -60 60 -40" stroke="#e53950" stroke-width="4" fill="none"/>${pic(600, 452, 1, [P.walkA, P.walkB], { dur: 1, col: '#26a69a' })}`
    + `<rect x="680" y="440" width="140" height="16" rx="6" fill="#8d6e63"/><path d="M690 456v40M810 456v40M680 400h140" stroke="#6d4c41" stroke-width="8"/>` + F('older_person_l', 720, 395, 90) + F('child_l', 790, 400, 80, { a: 'bob', amp: -3, dur: 1.6 }) + `<g transform="translate(760 330)">${F('teapot', 0, 0, 50)}</g>` + steam(752, 300, 2)
    + `<path d="M1000 440V330" stroke="#6d4c41" stroke-width="14"/><circle cx="1000" cy="300" r="60" fill="#66bb6a"/><circle cx="1050" cy="330" r="40" fill="#43a047"/>` + `<g transform="translate(1100 480)">${F('wastebasket', 0, 0, 90)}</g>`
    + [0, 1, 2].map(k => `<path d="M0 0q8 -10 16 0q-8 10 -16 0z" fill="${['#ffb300', '#e65100', '#8d6e63'][k]}"><animateMotion path="M${960 + k * 30} 330Q1060 380 1095 460" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></path>`).join('')
    + pic(930, 460, 1, { ...P.stand, A: [60, 30] }, { col: '#ef6c00' });
  return sc(b, { 'Potravinová zbierka': [180, 460], 'Útulok': [470, 380], Seniori: [740, 420], 'Čistenie parku': [1000, 310], 'Plán projektu': [600, 150], Solidarita: [1000, 150] });
})();

const koledy = (() => {
  const G = 500, s = 1.5, hip = G - 44 * s;
  let b = K.sky('#1b2350', '#3d4c8a', 'kl0') + [...Array(20)].map((_, i) => blink(40 + (i * 137) % 1120, 30 + (i * 71) % 200, 2, '#fff', 1.4 + (i % 4) * .4, i * .2)).join('') + snow(20) + `<path d="M0 ${G}q300 -30 600 0t600 0V640H0z" fill="#f4f8fc"/>`
    + `<rect x="760" y="270" width="340" height="${G - 270}" fill="#c96a4a"/><path d="M730 280L930 150L1130 280z" fill="#5d4037"/><path d="M730 280L930 150L1130 280" stroke="#fff" stroke-width="10" fill="none"/><rect x="800" y="320" width="110" height="90" fill="#ffd54f"><animate attributeName="opacity" values="1;.8;1" dur="3s" repeatCount="indefinite"/></rect><path d="M855 320v90M800 365h110" stroke="#8d4a37" stroke-width="6"/><rect x="960" y="360" width="80" height="${G - 360}" fill="#6d4c41"/><circle cx="1025" cy="430" r="5" fill="#ffd54f"/>`
    + `<g transform="translate(900 ${G - 20})">${F('wrapped_gift', 0, 0, 70)}</g>`
    + [0, 1, 2].map(i => pic(300 + i * 110, hip, s, i === 0 ? { ...P.stand, A: [160, 170] } : P.stand, { col: ['#e53950', '#2f5bd3', '#2e9b62'][i] }) + `<path d="M${300 + i * 110 - 22} ${hip - 96}l22 -26l22 26z" fill="#ffd54f"/>`).join('')
    + `<path d="M280 ${hip - 60}L260 200" stroke="#8d6e63" stroke-width="6"/><g transform="translate(258 196)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite"/>${star5(0, 0, 40, '#ffd54f')}</g><circle r="10" fill="#e53950"/></g>`
    + `<g transform="translate(560 ${hip - 20})">${F('bell', 0, 0, 56, { a: 'sway', amp: 18, dur: .7 })}</g>`
    + `<g transform="translate(445 ${hip - 120})"><ellipse rx="22" ry="14" fill="#fff" opacity=".7"><animate attributeName="rx" values="10;26;10" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".2;.8;.2" dur="3s" repeatCount="indefinite"/></ellipse></g>`
    + `<g transform="translate(420 140)">${F('musical_score', 0, 0, 100, { a: 'bob', amp: -6, dur: 2 })}</g>`
    + [0, 1, 2].map(k => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${k}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="${360 + k * 60} ${hip - 140};${380 + k * 60} ${hip - 260}" dur="3s" begin="${k}s" repeatCount="indefinite"/><path d="M0 0a8 6 -20 1 0 16 -2V-30l12 4" stroke="#ffd54f" stroke-width="4" fill="none"/></g>`).join('');
  return sc(b, { 'Koledníci': [300, hip - 40], Hviezda: [258, 196], 'Zvonček': [560, hip - 20], Dych: [445, hip - 120], 'Spoločný spev': [420, 140], Dar: [900, G - 20] });
})();

const toysEn = (() => {
  let b = `<rect width="1200" height="640" fill="#fdf1e3"/>` + [...Array(12)].map((_, i) => `<circle cx="${50 + i * 100}" cy="${60 + (i % 2) * 40}" r="6" fill="#f5d6b4"/>`).join('') + `<rect y="500" width="1200" height="140" fill="#c9a77c"/><ellipse cx="600" cy="570" rx="420" ry="50" fill="#7fb6e6" opacity=".8"/>`
    + `<rect x="80" y="300" width="560" height="22" rx="4" fill="#8d6e63"/><rect x="80" y="170" width="560" height="0" fill="none"/>`
    + `<g transform="translate(180 250)">${F('teddy_bear', 0, 0, 110, { a: 'bob', amp: -6, dur: 1.4 })}</g>`
    + `<g transform="translate(360 250)">${F('nesting_dolls', 0, 0, 100, { a: 'sway', amp: 8, dur: 1.2 })}</g>`
    + `<g transform="translate(540 255)"><g><animateTransform attributeName="transform" type="rotate" values="-10;10;-10" dur="1.600s" repeatCount="indefinite"/>${F('puzzle_piece', 0, 0, 90)}</g></g>`
    + `<g transform="translate(900 200)">${F('kite', 0, 0, 160, { a: 'sway', amp: 10, dur: 2.4 })}</g><path d="M880 270q-30 80 0 160" stroke="#8d6e63" stroke-width="3" fill="none"/>`
    + `<g transform="translate(300 490)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -70;0 0" dur="1s" calcMode="spline" keySplines=".3 0 .7 1;.3 0 .7 1" repeatCount="indefinite"/>${F('soccer_ball', 0, 0, 90)}</g></g><ellipse cx="300" cy="540" rx="40" ry="8" fill="#000" opacity=".15"/>`
    + `<g transform="translate(760 500)"><g><animateTransform attributeName="transform" type="translate" values="-30 0;30 0;-30 0" dur="3s" repeatCount="indefinite"/>${F('automobile', 0, 0, 130)}</g></g>`
    + `<g transform="translate(1050 470)">${F('robot', 0, 0, 110, { a: 'bob', amp: -4, dur: .8 })}</g>`;
  return sc(b, { ball: [300, 470], doll: [360, 250], 'teddy bear': [180, 250], kite: [900, 200], car: [760, 500], puzzle: [540, 255] });
})();

const ladovce = (() => {
  let b = K.sky('#cfe9fb', '#f2fafe', 'la0') + `<g transform="translate(1110 100)"><circle r="44" fill="#ffd54f"/>${[...Array(8)].map((_, i) => `<path d="M0 -56V-74" stroke="#ffb300" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 45})"><animate attributeName="opacity" values="1;.3;1" dur="2s" begin="${i * .25}s" repeatCount="indefinite"/></path>`).join('')}</g>`
    + `<path d="M0 520L80 300L170 120L260 260L330 100L420 300L520 420L640 520z" fill="#8d9aa6"/><path d="M170 120L200 170L150 175zM330 100L362 160L300 160z" fill="#fff"/>`
    + `<path d="M210 230Q270 210 330 150L360 210Q420 300 480 380Q500 410 470 430Q420 420 380 380Q320 320 230 280z" fill="#d7eefa" stroke="#9fd0ec" stroke-width="4"/>`
    + [0, 1, 2].map(k => `<path d="M${260 + k * 30} ${250 + k * 10}Q${340 + k * 20} ${290 + k * 20} ${420 + k * 10} ${370 + k * 10}" stroke="#9fd0ec" stroke-width="3" fill="none" stroke-dasharray="14 18"><animate attributeName="stroke-dashoffset" values="0;-64" dur="4s" repeatCount="indefinite"/></path>`).join('')
    + `<path d="M440 440q30 -30 70 -10q20 -16 40 6q-10 24 -60 24q-40 0 -50 -20z" fill="#8d7b6a"/>` + [[462, 432], [490, 424], [520, 434], [500, 446]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#6d5c4d"/>`).join('')
    + `<ellipse cx="600" cy="520" rx="90" ry="24" fill="#4fa3e0"/><path d="M540 520q20 -6 40 0t40 0" stroke="#bbdefb" stroke-width="3" fill="none"><animate attributeName="d" values="M540 520q20 -6 40 0t40 0;M540 520q20 6 40 0t40 0;M540 520q20 -6 40 0t40 0" dur="3s" repeatCount="indefinite"/></path>`
    + `<path d="M640 520L720 460H1200V640H640z" fill="#3b82c4"/><path d="M640 640V560H1200V640z" fill="#2f6fa8"/>`
    + `<path d="M760 460V240Q900 200 1200 230V460z" fill="#eef8ff" stroke="#b6dcf2" stroke-width="4"/><path d="M760 300H1200M760 360H1200M760 420H1200" stroke="#cfe8f7" stroke-width="3"/>`
    + [0, 1, 2, 3].map(k => `<circle cx="${790 + k * 40}" cy="465" r="4" fill="#9fd0ec"><animate attributeName="cy" values="465;540" dur="1.500s" begin="${k * .35}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.500s" begin="${k * .35}s" repeatCount="indefinite"/></circle>`).join('')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="3s" repeatCount="indefinite"/><path d="M960 520l30 -40l40 10l20 30z" fill="#fff" stroke="#b6dcf2" stroke-width="3"/><path d="M950 520l-20 70l60 40l90 -20l20 -90z" fill="#bfe3f7" opacity=".6"/></g><path d="M640 520H1200" stroke="#bbdefb" stroke-width="3"/>`
    + `<g transform="translate(1080 205)">${F('penguin', 0, 0, 60, { a: 'sway', amp: 6, dur: 1 })}</g>`;
  return sc(b, { 'Horský ľadovec': [330, 260], 'Moréna': [495, 434], Pleso: [600, 520], 'Pevninský ľadovec': [940, 330], 'Ľadová kryha': [1000, 500], Topenie: [830, 450] });
})();

/* ---------------- MŠ ---------------- */
const msPrezimovanie = (() => {
  let b = K.sky('#cfe0ef', '#eef4fa', 'mz1') + snow(22, 1200, 380) + `<path d="M0 380q300 -30 600 0t600 0V640H0z" fill="#f4f8fc"/><path d="M0 420H1200V640H0z" fill="#8d6e63"/><path d="M0 420q300 -14 600 0t600 0" stroke="#f4f8fc" stroke-width="18" fill="none"/>`
    + `<ellipse cx="250" cy="520" rx="170" ry="80" fill="#5d4037"/><g transform="translate(250 525)">${F('bear', 0, 0, 150)}</g>` + [0, 1, 2].map(k => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${k}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="320 470;350 400" dur="3s" begin="${k}s" repeatCount="indefinite"/><path d="M0 0h16l-16 16h16" stroke="#fff" stroke-width="4" fill="none"/></g>`).join('')
    + `<path d="M480 560q80 -70 160 0z" fill="#d4874a"/>` + [[500, 548, '#e65100'], [560, 530, '#ffb300'], [620, 548, '#8d6e63'], [530, 515, '#d84315']].map(([x, y, c]) => `<path d="M${x} ${y}q14 -14 28 0q-14 14 -28 0z" fill="${c}"/>`).join('') + `<g transform="translate(560 545)"><g><animateTransform attributeName="transform" type="scale" values="1;1.04;1" dur="3s" repeatCount="indefinite"/>${F('hedgehog', 0, 0, 80)}</g></g>`
    + `<path d="M860 420V120" stroke="#6d4c41" stroke-width="60"/><path d="M860 200L760 140M860 160L960 100" stroke="#6d4c41" stroke-width="18"/><ellipse cx="860" cy="270" rx="26" ry="36" fill="#3e2723"/><g transform="translate(860 268)">${F('chipmunk', 0, 0, 56, { a: 'bob', amp: -4, dur: .8 })}</g>` + [0, 1, 2].map(k => `<circle cx="${840 + k * 18}" cy="300" r="7" fill="#a1683a"/>`).join('')
    + `<path d="M1090 420V200" stroke="#6d4c41" stroke-width="20"/><g transform="translate(1090 260)"><path d="M-60 -30L0 -64L60 -30z" fill="#c62828"/><rect x="-46" y="-30" width="92" height="40" fill="#d7a86e"/><rect x="-56" y="10" width="112" height="12" fill="#a1785a"/></g>` + F('bird', 1060, 262, 48, { a: 'bob', amp: -6, dur: .4 }) + F('bird', 1120, 262, 44, { a: 'bob', amp: -5, dur: .5, flip: true })
    + `<g transform="translate(560 110)"><g><animateTransform attributeName="transform" type="translate" values="0 0;-20 -6;0 0" dur="4s" repeatCount="indefinite"/>${[[0, 0], [30, 16], [-30, 16], [60, 32], [-60, 32]].map(([x, y]) => `<path d="M${x - 12} ${y}q6 -8 12 0q6 -8 12 0" stroke="#37474f" stroke-width="3" fill="none"/>`).join('')}</g></g>`;
  return sc(b, { 'Medveď': [250, 510], 'Ježko': [560, 540], 'Veverička': [860, 268], 'Kŕmidlo': [1090, 240], 'Lastovičky': [560, 120] });
})();

const msSnehLad = (() => {
  const D = 10;
  let b = `<rect width="1200" height="640" fill="#fff3e0"/><rect x="600" y="40" width="560" height="420" fill="#cfe3f5"/>` + `<clipPath id="slW"><rect x="600" y="40" width="560" height="420"/></clipPath><g clip-path="url(#slW)"><path d="M600 340q140 -30 280 0t280 0V460H600z" fill="#fff"/>${snow(16, 560, 420, '#fff', 600, 40)}</g>`
    + `<path d="M600 40h560v420H600z" fill="none" stroke="#8d6e63" stroke-width="18"/><path d="M880 40V460" stroke="#8d6e63" stroke-width="12"/><path d="M590 30h580l-20 24H610z" fill="#eceff1"/>`
    + [0, 1, 2, 3, 4].map(k => `<path d="M${700 + k * 90} 52l6 ${40 + (k % 2) * 20}l6 -${40 + (k % 2) * 20}z" fill="#e1f5fe" stroke="#b3e5fc"/><circle cx="${706 + k * 90}" cy="${94 + (k % 2) * 20}" r="4" fill="#4fc3f7"><animate attributeName="cy" values="${94 + (k % 2) * 20};200" dur="2s" begin="${k * .4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" begin="${k * .4}s" repeatCount="indefinite"/></circle>`).join('')
    + `<rect x="560" y="460" width="640" height="26" fill="#a1887f"/><rect y="486" width="1200" height="154" fill="#bcaaa4"/>`
    + `<g transform="translate(980 440)"><path d="M-70 0h140l-16 36h-108z" fill="#42a5f5"/><path d="M-60 2q60 -70 120 0z" fill="#fff"/></g>`
    + `<g transform="translate(140 440)"><rect x="-90" y="-120" width="180" height="140" rx="10" fill="#eceff1"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-80 + i * 28}" y="-110" width="20" height="120" rx="8" fill="#fff" stroke="#cfd8dc"/>`).join('')}${[0, 1, 2].map(k => `<path d="M${-40 + k * 40} -130q-10 -20 0 -40q10 -20 0 -40" stroke="#ffab91" stroke-width="5" fill="none" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2s" begin="${k * .6}s" repeatCount="indefinite"/></path>`).join('')}</g>`
    + `<g transform="translate(380 470)"><path d="M-70 0h140l-16 36h-108z" fill="#42a5f5"/><path d="M-62 0h124" stroke="#81d4fa" stroke-width="8"><animate attributeName="stroke-width" values="0;14;14;0" keyTimes="0;.7;.95;1" dur="${D}s" repeatCount="indefinite"/></path><path d="M-60 2q60 -70 120 0z" fill="#fff"><animateTransform attributeName="transform" type="scale" values="1 1;1 .1;1 .1;1 1" keyTimes="0;.7;.95;1" dur="${D}s" repeatCount="indefinite"/></path></g>`
    + `<g transform="translate(600 250)"><rect x="-14" y="-110" width="28" height="200" rx="14" fill="#fff" stroke="#90a4ae" stroke-width="3"/><circle cy="100" r="22" fill="#e53950"/><rect x="-6" y="-20" width="12" height="120" fill="#e53950"><animate attributeName="y" values="-20;-80;-20" dur="${D}s" repeatCount="indefinite"/><animate attributeName="height" values="120;180;120" dur="${D}s" repeatCount="indefinite"/></rect></g>`;
  return sc(b, { 'Miska vonku': [980, 420], 'Miska v triede': [380, 470], 'Radiátor': [140, 380], 'Cencúle': [790, 70], Teplomer: [600, 230] });
})();

const msHracky = (() => {
  const D = 8;
  let b = `<rect width="1200" height="640" fill="#fdf3e6"/><rect y="480" width="1200" height="160" fill="#d8b98f"/><ellipse cx="600" cy="560" rx="460" ry="60" fill="#f48fb1" opacity=".55"/>`
    + `<rect x="420" y="250" width="200" height="16" rx="4" fill="#8d6e63"/><g transform="translate(520 200)">${F('teddy_bear', 0, 0, 100, { a: 'bob', amp: -4, dur: 2 })}</g>`
    + `<g transform="translate(330 470)"><rect x="-80" y="-60" width="160" height="90" rx="6" fill="#ffb74d"/><g><animateTransform attributeName="transform" type="rotate" values="0 -80 -60;-25 -80 -60;-25 -80 -60;0 -80 -60" keyTimes="0;.2;.8;1" dur="${D}s" repeatCount="indefinite"/><rect x="-86" y="-74" width="172" height="18" rx="6" fill="#ff9800"/></g></g>`
    + [0, 1, 2, 3].map(i => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${-i * 10 + 15} -${80 + i * 10};${-i * 10 + 15} 30;${-i * 10 + 15} 30" keyTimes="0;${(.2 + i * .12).toFixed(2)};${(.26 + i * .12).toFixed(2)};${(.3 + i * .12).toFixed(2)};1" dur="${D}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;${(.2 + i * .12).toFixed(2)};${(.29 + i * .12).toFixed(2)};${(.3 + i * .12).toFixed(2)};.97;1" dur="${D}s" repeatCount="indefinite"/><rect x="${120 + i * 0}" y="${520 - i * 40}" width="40" height="40" rx="6" fill="${['#e53950', '#3d8bff', '#ffc83d', '#2ec4b6'][i]}" stroke="#fff" stroke-width="3"/></g>`).join('')
    + `<g transform="translate(820 470)"><path d="M-90 30V-50L0 -100L90 -50V30z" fill="#90a4ae"/><rect x="-60" y="-40" width="120" height="70" fill="#455a64"/></g><g><animateTransform attributeName="transform" type="translate" values="120 0;0 0;0 0;120 0" keyTimes="0;.3;.8;1" dur="${D}s" repeatCount="indefinite"/><g transform="translate(820 480)">${F('automobile', 0, 0, 90)}</g></g>`
    + `<rect x="980" y="120" width="180" height="360" rx="6" fill="#8d6e63"/>` + [0, 1, 2].map(r => `<rect x="992" y="${190 + r * 100}" width="156" height="10" fill="#6d4c41"/>` + [...Array(5)].map((_, i) => `<rect x="${1000 + i * 28}" y="${130 + r * 100}" width="22" height="60" rx="3" fill="${['#e53950', '#3d8bff', '#ffc83d', '#2ec4b6', '#b05cff'][(i + r) % 5]}"/>`).join('')).join('')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -40;0 0;0 0" keyTimes="0;.6;.7;.8;1" dur="${D}s" repeatCount="indefinite"/><rect x="1088" y="330" width="22" height="60" rx="3" fill="#ff8a3d"/></g>`
    + `<g transform="translate(200 160)">${F('kite', 0, 0, 120, { a: 'sway', amp: 8, dur: 2.4 })}</g>`;
  return sc(b, { Kocky: [140, 500], Macko: [520, 200], 'Autíčka': [820, 470], Knihy: [1070, 260], 'Škatuľa': [330, 450] });
})();

const msNastroj = (() => {
  let b = sky('#fff4e6', '#ffe9cc', 'mn0') + `<rect y="430" width="1200" height="210" fill="#c8a879"/><rect y="420" width="1200" height="20" fill="#a1785a"/>`
    + `<g transform="translate(200 360)"><g><animateTransform attributeName="transform" type="rotate" values="-20;20;-20" dur=".5s" repeatCount="indefinite"/><path d="M-26 -80h52v16q20 10 20 40v90a10 10 0 0 1 -10 10h-72a10 10 0 0 1 -10 -10v-90q0 -30 20 -40z" fill="#e1f5fe" stroke="#4fc3f7" stroke-width="4"/><rect x="-20" y="-96" width="40" height="18" rx="4" fill="#ff7043"/>${[...Array(16)].map((_, i) => `<ellipse cx="${-26 + (i % 6) * 10}" cy="${60 - Math.floor(i / 6) * 10}" rx="4" ry="2.5" fill="#fff8e1" stroke="#d7ccc8"/>`).join('')}</g></g>`
    + `<g transform="translate(470 390)"><path d="M-80 -40h160v60a20 20 0 0 1 -20 20h-120a20 20 0 0 1 -20 -20z" fill="#90a4ae"/><ellipse cy="-40" rx="80" ry="16" fill="#cfd8dc"/><path d="M-96 -20h16M80 -20h16" stroke="#607d8b" stroke-width="8"/></g><g><animateTransform attributeName="transform" type="rotate" values="0 560 250;24 560 250;0 560 250" dur=".5s" repeatCount="indefinite"/><path d="M560 250L470 340" stroke="#a1683a" stroke-width="12" stroke-linecap="round"/><ellipse cx="470" cy="342" rx="16" ry="10" fill="#a1683a"/></g>`
    + `<g transform="translate(780 400)">${[0, 1, 2, 3, 4].map(i => `<path d="M${-110 + i * 50} -70h40l-4 80h-32z" fill="#e1f5fe" stroke="#90caf9" stroke-width="3"/><path d="M${-109 + i * 50} ${-60 + i * 12}h38l-3 ${70 - i * 12}h-32z" fill="${['#e53950', '#ff8a3d', '#ffc83d', '#2ec4b6', '#3d8bff'][i]}" opacity=".8"/>`).join('')}</g>`
    + `<g><animateMotion path="M690 300H930H690" dur="2.500s" repeatCount="indefinite"/><path d="M0 0l20 -30" stroke="#b0bec5" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="2" rx="9" ry="6" fill="#b0bec5"/></g>`
    + pic(1060, 380, 1.5, [{ ...P.stand, A: [150, 170], B: [-150, -170] }, { ...P.stand, A: [60, 40], B: [-60, -40] }], { dur: 2, col: '#7e57c2' })
    + `<g transform="translate(620 130)">${F('musical_notes', 0, 0, 100, { a: 'bob', amp: -10, dur: 2 })}</g>`;
  return sc(b, { 'Hrkálka': [200, 360], Bubon: [470, 370], 'Xylofón': [780, 380], Dirigent: [1060, 320], Noty: [620, 130] });
})();

const msSnehoveGule = (() => {
  const D = 10;
  let b = K.sky('#cfe0ef', '#eef4fa', 'mg0') + snow(18) + `<path d="M0 380q300 -30 600 0t600 0V640H0z" fill="#f7fbff"/>`
    + `<g transform="translate(250 400)"><circle cy="110" r="80" fill="#fff" stroke="#b9cfe3" stroke-width="5"/><circle cy="0" r="60" fill="#fff" stroke="#b9cfe3" stroke-width="5"/><circle cy="-90" r="42" fill="#fff" stroke="#b9cfe3" stroke-width="5"/><path d="M-70 140a80 80 0 0 0 140 0" fill="#dfeaf5"/><circle cx="-14" cy="-96" r="5" fill="#263238"/><circle cx="14" cy="-96" r="5" fill="#263238"/><path d="M0 -86l26 8l-26 6z" fill="#ff7043"/><path d="M-30 -126h60l-8 -34h-44z" fill="#37474f"/>${[-10, 10, 30].map(y => `<circle cx="0" cy="${y}" r="5" fill="#37474f"/>`).join('')}<g><animateTransform attributeName="transform" type="rotate" values="-10 50 -10;10 50 -10;-10 50 -10" dur="2s" repeatCount="indefinite"/><path d="M50 -10l60 -40" stroke="#6d4c41" stroke-width="6"/></g></g>`
    + `<ellipse cx="620" cy="575" rx="150" ry="26" fill="#e3eef8"/>` + [[540, 540], [620, 540], [700, 540], [580, 480], [660, 480]].map(([x, y], i) => show(`<circle cx="${x}" cy="${y}" r="36" fill="#fff" stroke="#cfe0ef" stroke-width="4"/>` + num(i + 1, x - 7, y - 14, 14, 28, '#3d8bff', 4, 0), D, +(.05 + i * .15).toFixed(2), .92)).join('')
    + `<path d="M820 360H1160" stroke="#8d6e63" stroke-width="10"/>` + [...Array(8)].map((_, i) => `<rect x="${830 + i * 42}" y="320" width="18" height="110" rx="4" fill="#a1887f"/>`).join('') + `<path d="M820 400H1160" stroke="#8d6e63" stroke-width="10"/>`
    + [0, 1, 2, 3, 4].map(i => F('bird', 860 + i * 64, 296, 50, { a: 'bob', amp: -6, dur: .6 + i * .1, begin: i * .15, flip: i % 2 === 1 })).join('')
    + `<g transform="translate(990 530)"><rect x="-60" y="-60" width="120" height="110" rx="14" fill="#fff" stroke="#3d8bff" stroke-width="5"/>${num(5, -16, -36, 30, 60, '#3d8bff', 8, 0)}</g>`;
  return sc(b, { Snehuliak: [250, 400], 'Kôpka': [620, 520], 'Vtáčiky': [990, 296], 'Číslo': [990, 530] });
})();

const msPijemeVodu = (() => {
  let b = sky('#eaf6ff', '#f5fbff', 'mv1') + `<rect y="470" width="1200" height="170" fill="#c5e1a5"/>`
    + `<rect x="40" y="330" width="330" height="150" fill="#d7ccc8"/><rect x="30" y="320" width="350" height="20" fill="#a1887f"/><path d="M300 320V230h40" stroke="#90a4ae" stroke-width="12" fill="none"/><circle cx="300" cy="230" r="10" fill="#607d8b"/>`
    + `<circle cx="340" cy="244" r="5" fill="#4fc3f7"><animate attributeName="cy" values="244;318" dur="1.200s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.200s" repeatCount="indefinite"/></circle>`
    + `<g transform="translate(150 270)"><path d="M-36 -60h72l-8 110h-56z" fill="#e1f5fe" stroke="#90caf9" stroke-width="4"/><path d="M-32 -20h64l-6 70h-52z" fill="#4fc3f7"><animate attributeName="d" values="M-32 -20h64l-6 70h-52z;M-30 0h60l-5 50h-50z;M-32 -20h64l-6 70h-52z" dur="4s" repeatCount="indefinite"/></path></g>`
    + `<g transform="translate(520 380)">${F('playground_slide', 0, 0, 200)}</g><g transform="translate(520 110)">${F('sun', 0, 0, 110, { a: 'pulse', amp: 1.08 })}</g>` + pic(640, 434, 1.1, [P.run1, P.run2], { dur: .6, col: '#ef6c00' })
    + `<rect x="760" y="430" width="380" height="20" rx="6" fill="#8d6e63"/><path d="M780 450v40M1120 450v40" stroke="#6d4c41" stroke-width="10"/>`
    + `<g transform="translate(850 360)"><rect x="-28" y="-60" width="56" height="130" rx="18" fill="#80deea" stroke="#00838f" stroke-width="4"/><rect x="-18" y="-80" width="36" height="24" rx="6" fill="#00838f"/><rect x="-24" y="-20" width="48" height="86" rx="12" fill="#26c6da"><animate attributeName="y" values="-20;0;-20" dur="5s" repeatCount="indefinite"/></rect></g>`
    + `<g transform="translate(1030 370)"><g><animate attributeName="opacity" values="1;.55;1" dur="3s" repeatCount="indefinite"/>${F('cup_with_straw', 0, 0, 110)}</g>${[0, 1, 2].map(i => `<rect x="${44 + i * 0}" y="${30 - i * 22}" width="20" height="20" rx="3" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>`).join('')}</g>`;
  return sc(b, { 'Pohár vody': [150, 270], Ihrisko: [520, 380], 'Fľaška': [850, 360], 'Limonáda': [1030, 370], 'Kohútik': [300, 230] });
})();

const msZimnaRozcvicka = (() => {
  let b = K.sky('#d6e6f5', '#f2f7fc', 'mr0') + snow(18) + `<path d="M0 400q300 -30 600 0t600 0V640H0z" fill="#f7fbff"/>`
    + `<g transform="translate(180 470)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -70;0 0" dur=".8s" calcMode="spline" keySplines=".3 0 .7 1;.3 0 .7 1" repeatCount="indefinite"/>${F('rabbit', 0, 0, 120)}</g></g><ellipse cx="180" cy="530" rx="40" ry="8" fill="#000" opacity=".12"/>`
    + `<g transform="translate(420 470)"><g><animateTransform attributeName="transform" type="rotate" values="-12 0 50;12 0 50;-12 0 50" dur="1s" repeatCount="indefinite"/>${F('penguin', 0, 0, 130)}</g></g>`
    + `<g transform="translate(660 470)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0;0 -8;0 0" dur="1.600s" repeatCount="indefinite"/>${F('bear', 0, 0, 150)}</g></g>`
    + `<path d="M820 400V150" stroke="#6d4c41" stroke-width="30"/><path d="M820 250H1000" stroke="#6d4c41" stroke-width="16"/><g transform="translate(910 210)"><g><animateTransform attributeName="transform" type="rotate" values="-25;25;-25" dur="2.400s" repeatCount="indefinite"/>${F('owl', 0, 0, 90)}</g></g>`
    + `<g transform="translate(1080 500)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -90;0 0" keyTimes="0;.4;.7;1" dur="1.400s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="scale" additive="sum" values="1 1;1.1 .8;1 1.1;1 1" keyTimes="0;.4;.7;1" dur="1.400s" repeatCount="indefinite"/>${F('frog', 0, 0, 100)}</g></g>`;
  return sc(b, { Zajac: [180, 470], 'Tučniak': [420, 460], 'Medveď': [660, 470], Sova: [910, 210], 'Žabka': [1080, 500] });
})();

const msLudoveRemesla = (() => {
  let b = K.sky('#cfe9fb', '#fff7e8', 'rm0') + `<rect y="460" width="1200" height="180" fill="#d7c2a0"/>`
    + `<path d="M80 80Q600 140 1120 80" stroke="#8d6e63" stroke-width="3" fill="none"/>` + [...Array(12)].map((_, i) => { const x = 130 + i * 84, y = 86 + Math.sin(i / 11 * Math.PI) * 26; return `<path d="M${x - 18} ${y}h36l-18 34z" fill="${['#e53950', '#ffc83d', '#2e9b62', '#3d8bff'][i % 4]}"><animateTransform attributeName="transform" type="rotate" values="-6 ${x} ${y};6 ${x} ${y};-6 ${x} ${y}" dur="${2 + i % 3 * .4}s" repeatCount="indefinite"/></path>`; }).join('')
    + [0, 1, 2, 3].map(i => { const x = 200 + i * 270; return `<rect x="${x - 110}" y="230" width="220" height="230" fill="#fff8ee" stroke="#d7ccc8" stroke-width="3"/><path d="M${x - 124} 230L${x - 100} 180H${x + 100}L${x + 124} 230z" fill="${['#e53950', '#2e9b62', '#3d8bff', '#ff8a3d'][i]}"/>` + [0, 1, 2, 3, 4].map(k => `<path d="M${x - 124 + k * 50} 230q25 22 50 0" fill="#fff"/>`).join('') + `<rect x="${x - 120}" y="380" width="240" height="20" fill="#a1785a"/>`; }).join('')
    + `<g transform="translate(200 330)">${F('basket', 0, 0, 120)}</g><path d="M150 300q50 -50 100 0" stroke="#c8a06a" stroke-width="5" fill="none" stroke-dasharray="120" stroke-dashoffset="120"><animate attributeName="stroke-dashoffset" values="120;0;0;120" keyTimes="0;.5;.9;1" dur="3s" repeatCount="indefinite"/></path>`
    + `<g transform="translate(470 330)">${F('wood', 0, 0, 110)}</g><g><animateTransform attributeName="transform" type="translate" values="0 0;30 10;0 0" dur=".8s" repeatCount="indefinite"/><path d="M500 280l40 -30" stroke="#b0bec5" stroke-width="6" stroke-linecap="round"/><rect x="536" y="236" width="30" height="14" rx="4" fill="#6d4c41" transform="rotate(-36 550 243)"/></g>` + [0, 1, 2].map(k => `<path d="M510 300q6 -8 12 0" stroke="#e0b97c" stroke-width="3" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0;${10 + k * 12} 80" dur="1.200s" begin="${k * .4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.200s" begin="${k * .4}s" repeatCount="indefinite"/></path>`).join('')
    + `<g transform="translate(740 320)"><rect x="-70" y="-50" width="140" height="100" fill="#fff" stroke="#e53950" stroke-width="4"/>${[...Array(5)].map((_, i) => `<path d="M${-50 + i * 25} 0l10 -16l10 16l-10 16z" fill="${i % 2 ? '#e53950' : '#2e9b62'}"/>`).join('')}<path d="M-56 30H56" stroke="#e53950" stroke-width="4" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" values="0;-24" dur="1s" repeatCount="indefinite"/></path></g><g><animateMotion path="M690 360H790H690" dur="2s" repeatCount="indefinite"/>${F('sewing_needle', 0, -10, 50)}</g>`
    + `<g transform="translate(1010 340)"><path d="M-60 0h120l-20 30h-80z" fill="#455a64"/><rect x="-20" y="30" width="40" height="40" fill="#37474f"/><rect x="-40" y="-14" width="70" height="14" rx="6" fill="#ff7043"><animate attributeName="fill" values="#ff7043;#ffb300;#ff7043" dur="1s" repeatCount="indefinite"/></rect></g>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-40 1100 300;10 1100 300;-40 1100 300" dur=".7s" repeatCount="indefinite"/><g transform="translate(1040 270)">${F('hammer', 0, 0, 80, { rot: -30 })}</g></g>` + [0, 1, 2, 3].map(k => `<circle cx="1000" cy="320" r="3" fill="#ffd54f"><animate attributeName="cx" values="1000;${970 + k * 20}" dur=".7s" repeatCount="indefinite"/><animate attributeName="cy" values="320;${280 + k * 6}" dur=".7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".7s" repeatCount="indefinite"/></circle>`).join('');
  return sc(b, { 'Košikár': [200, 340], 'Drevorezbár': [470, 340], 'Vyšívačka': [740, 320], 'Kováč': [1010, 350], Jarmok: [600, 110] });
})();

const msZimnaDoprava = (() => {
  const G = 430;
  let b = K.sky('#d6e2ee', '#eef3f8', 'zd0') + snow(24, 1200, 380) + `<rect y="300" width="1200" height="40" fill="#fff"/><rect y="330" width="1200" height="180" fill="#78909c"/><path d="M0 420H1200" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"><animate attributeName="stroke-dashoffset" values="0;70" dur=".8s" repeatCount="indefinite"/></path><rect y="510" width="1200" height="130" fill="#f4f8fc"/>`
    + `<g transform="translate(260 ${G - 10})">${F('articulated_lorry', 0, 0, 200)}<path d="M-118 20l-30 -40v60z" fill="#ffb300" stroke="#e65100" stroke-width="4"/></g>` + [0, 1, 2, 3].map(k => `<circle cx="130" cy="${G + 10}" r="8" fill="#fff"><animate attributeName="cx" values="130;${60 - k * 20}" dur=".9s" begin="${k * .2}s" repeatCount="indefinite"/><animate attributeName="cy" values="${G + 10};${G - 40 + k * 10}" dur=".9s" begin="${k * .2}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".9s" begin="${k * .2}s" repeatCount="indefinite"/></circle>`).join('')
    + `<g transform="translate(600 ${G - 10})">${F('tractor', 0, 0, 150)}</g>` + [0, 1, 2, 3, 4, 5].map(k => `<circle cx="${540 + k * 6}" cy="${G + 20}" r="3" fill="#8d6e63"><animate attributeName="cy" values="${G + 20};${G + 70}" dur=".8s" begin="${k * .13}s" repeatCount="indefinite"/><animate attributeName="cx" values="${540 + k * 6};${500 + k * 10}" dur=".8s" begin="${k * .13}s" repeatCount="indefinite"/></circle>`).join('')
    + `<g transform="translate(920 ${G - 20})">${F('bus', 0, 0, 170)}</g>`
    + `<g transform="translate(1050 570)">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-110 + i * 38}" y="-50" width="22" height="100" fill="#fff" stroke="#cfd8dc"/>`).join('')}</g><rect x="940" y="520" width="220" height="100" fill="none"/>`
    + pic(1060, 548, 1.1, [P.walkA, P.walkB], { dur: 1, col: '#ffb300' }) + `<path d="M1048 520h24" stroke="#c6ff00" stroke-width="8"/>`;
  return sc(b, { 'Snežný pluh': [260, G - 10], 'Posypové auto': [600, G - 10], Autobus: [920, G - 20], Priechod: [970, 590], 'Reflexná vesta': [1060, 515] });
})();

const msFarbyZimy = (() => {
  const D = 10;
  let b = `<rect width="1200" height="640" fill="#fbe9d0"/><rect x="560" y="50" width="600" height="440" fill="#7fb0e6"/><clipPath id="fzW"><rect x="560" y="50" width="600" height="440"/></clipPath><g clip-path="url(#fzW)"><rect x="560" y="50" width="600" height="440" fill="url(#fzG)"/><defs><linearGradient id="fzG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b7fd6"/><stop offset="1" stop-color="#c3b3ef"/></linearGradient></defs>`
    + `<path d="M560 380q150 -40 300 0t300 0V490H560z" fill="#fff"/><path d="M700 420q80 -10 160 6" stroke="#b4c2f0" stroke-width="16" fill="none" stroke-linecap="round"/>`
    + [0, 1].map(k => `<g transform="translate(${880 + k * 140} ${360 - k * 20})"><path d="M0 -150L56 -20H-56z" fill="#1f5f45"/><path d="M0 -150L40 -70H-40z" fill="#27795a"/><rect x="-8" y="-20" width="16" height="30" fill="#5d4037"/><path d="M0 -150L22 -110H-22z" fill="#fff"/></g>`).join('')
    + snow(14, 600, 440, '#fff', 560, 50) + `</g><rect x="560" y="50" width="600" height="440" fill="none" stroke="#8d6e63" stroke-width="18"/><path d="M860 50V490M560 270H1160" stroke="#8d6e63" stroke-width="10"/>`
    + `<rect x="1160" y="50" width="0" height="440" fill="#fbe9d0"><animate attributeName="width" values="0;0;600;0" keyTimes="0;.72;.84;1" dur="${D}s" repeatCount="indefinite"/><animate attributeName="x" values="1160;1160;560;1160" keyTimes="0;.72;.84;1" dur="${D}s" repeatCount="indefinite"/></rect>`
    + `<rect y="490" width="1200" height="150" fill="#b98a5e"/>`
    + `<path d="M200 0V120" stroke="#6d4c41" stroke-width="4"/><path d="M140 180q60 -90 120 0z" fill="#ffb300"/><ellipse cx="200" cy="200" rx="120" ry="60" fill="#ffd54f" opacity=".35"><animate attributeName="opacity" values=".2;.5;.2" dur="3s" repeatCount="indefinite"/></ellipse>`
    + `<path d="M260 300H420" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="rotate" values="-5 340 300;5 340 300;-5 340 300" dur="3s" repeatCount="indefinite"/><path d="M320 300h40v150l-20 20l-20 -20z" fill="#e53950"/><path d="M322 440l18 20l18 -20" stroke="#fff" stroke-width="4" fill="none"/><path d="M320 330h40M320 360h40" stroke="#b71c1c" stroke-width="5"/></g>`
    + `<g transform="translate(150 450)"><ellipse rx="50" ry="14" fill="#8d6e63"/>${F('hot_beverage', 0, -40, 80)}</g>` + steam(140, 380, 2);
  return sc(b, { Sneh: [720, 450], Obloha: [700, 150], Lampa: [200, 160], 'Šál': [340, 380], Smrek: [880, 280] });
})();

export default { kolaz, krmidlo, upcyklacia, korculovanie, 'zdravy-tanier': zdravyTanier, hesla, dobrovolnictvo, koledy, 'toys-en': toysEn, ladovce,
  'ms-prezimovanie': msPrezimovanie, 'ms-sneh-lad': msSnehLad, 'ms-hracky': msHracky, 'ms-nastroj': msNastroj, 'ms-snehove-gule': msSnehoveGule, 'ms-pijeme-vodu': msPijemeVodu, 'ms-zimna-rozcvicka': msZimnaRozcvicka, 'ms-ludove-remesla': msLudoveRemesla, 'ms-zimna-doprava': msZimnaDoprava, 'ms-farby-zimy': msFarbyZimy };
