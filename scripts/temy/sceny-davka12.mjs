// Scény dávky 12 (13. 12.). Ilustrácie Microsoft Fluent Emoji (MIT, priečinok fluent/), ostatné kreslené.
import { svg, sky, lg, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const dash = (d, c, w = 4, sp = '12 10', dur = 1.2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${sp}"><animate attributeName="stroke-dashoffset" values="44;0" dur="${dur}s" repeatCount="indefinite"/></path>`;
const R = Math.PI / 180;
const fall = (n, x0, w, y0, y1, c, r, dur, seed = 1) => [...Array(n)].map((_, i) => { const x = x0 + ((i * 97 * seed) % w); return `<circle cx="${x}" cy="${y0}" r="${r}" fill="${c}"><animate attributeName="cy" values="${y0};${y1}" dur="${dur + (i % 3) * 0.4}s" begin="${(i * 0.37) % dur}s" repeatCount="indefinite"/></circle>`; }).join('');

/* 1 Prispôsobenie: Arktída, púšť, more */
const prisposobenie = (() => {
  let b = `<defs>${lg('pa1', '#d9f0fb', '#f4fbff')}${lg('pa2', '#ffd59a', '#fff1d6')}${lg('pa3', '#7cc8f0', '#1f6fb2')}</defs>`
    + `<rect width="400" height="640" fill="url(#pa1)"/><rect x="400" width="400" height="640" fill="url(#pa2)"/><rect x="800" width="400" height="640" fill="url(#pa3)"/>`
    // Arktída
    + `<path d="M0 470q100 -30 200 -10t200 0V640H0z" fill="#ffffff"/><path d="M0 520h400v120H0z" fill="#bfe3f5"/><path d="M40 500l60 -30l90 10l30 30z" fill="#eaf6fc"/>`
    + fall(18, 10, 380, -10, 640, '#ffffff', 3.500, 4) + `<ellipse cx="200" cy="500" rx="130" ry="34" fill="#2f80c9"/><ellipse cx="200" cy="492" rx="120" ry="24" fill="#4fa3e0"/>` + F('polar_bear', 200, 430, 180, { a: 'bob', amp: -5, dur: 3 }) + `<ellipse cx="200" cy="512" rx="132" ry="18" fill="#2f80c9"/>`
    // púšť
    + `<circle cx="700" cy="110" r="50" fill="#ffca28"><animate attributeName="r" values="46;54;46" dur="3s" repeatCount="indefinite"/></circle>`
    + `<path d="M400 470q100 -60 200 -20t200 -10V640H400z" fill="#f1c27d"/><path d="M400 540q150 -40 400 0V640H400z" fill="#e3a95e"/>`
    + `<path d="M420 380q60 -8 120 0M560 340q50 -6 100 0" stroke="#fff3c4" stroke-width="3" fill="none" opacity=".7"><animate attributeName="opacity" values=".2;.8;.2" dur="2s" repeatCount="indefinite"/></path>`
    + F('camel', 590, 420, 220, { a: 'bob', amp: -2, dur: 3.4 }) + F('cactus', 735, 470, 100)
    // more
    + `<path d="M800 150q50 -12 100 0t100 0t100 0t100 0" stroke="#e3f2fd" stroke-width="5" fill="none"><animate attributeName="d" values="M800 150q50 -12 100 0t100 0t100 0t100 0;M800 150q50 12 100 0t100 0t100 0t100 0;M800 150q50 -12 100 0t100 0t100 0t100 0" dur="3s" repeatCount="indefinite"/></path>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 40;0 -30;0 40" dur="4s" repeatCount="indefinite"/>${F('dolphin', 1000, 270, 170, { a: 'sway', amp: 10, dur: 4 })}</g>`
    + `<path d="M820 640q20 -90 50 -120q10 60 30 120zM1100 640q10 -70 40 -100q20 50 30 100z" fill="#ff8a80"/><path d="M880 640q30 -60 70 -70q-10 50 0 70z" fill="#ffb74d"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;60 -10;0 0" dur="5s" repeatCount="indefinite"/>${F('tropical_fish', 950, 520, 90)}</g>`
    + fall(8, 830, 340, 600, 40, '#e3f2fd', 4, 5, 3).replace(/cy="600"/g, 'cy="600" opacity=".7"')
    + `<path d="M400 0V640M800 0V640" stroke="#ffffff" stroke-width="6"/>`;
  return sc(b, { 'Ľadový medveď': [200, 420], 'Ťava': [590, 410], 'Delfín': [1000, 250], 'Kaktus': [735, 470], 'Ryby v koralovom útese': [950, 520] });
})();

/* 2 Stredoveké mesto */
const mesto = (() => {
  const house = (x, w, h, c, r) => `<rect x="${x}" y="${430 - h}" width="${w}" height="${h}" fill="${c}" stroke="#6d4c41" stroke-width="3"/><path d="M${x - 6} ${430 - h}l${w / 2 + 6} -${w * 0.55}l${w / 2 + 6} ${w * 0.55}z" fill="${r}" stroke="#6d4c41" stroke-width="3"/>`
    + [0, 1].map(k => `<rect x="${x + 12 + k * (w - 40)}" y="${430 - h + 22}" width="16" height="24" fill="#fff3c4" stroke="#6d4c41" stroke-width="2"/>`).join('');
  let b = K.sky('#bfe3f7', '#f2f9fd', 'sm0') + K.cloud({ x: 980, y: 70, s: 0.7 })
    + `<path d="M0 330q300 -70 600 -30t600 -10V430H0z" fill="#a5d68a"/>`
    // hradby a brána
    + `<rect x="0" y="300" width="330" height="130" fill="#b59a7a" stroke="#6d4c41" stroke-width="3"/>` + [...Array(11)].map((_, i) => `<rect x="${i * 30}" y="286" width="18" height="16" fill="#b59a7a" stroke="#6d4c41" stroke-width="2"/>`).join('')
    + `<rect x="120" y="210" width="110" height="220" fill="#a58866" stroke="#6d4c41" stroke-width="3"/><path d="M110 212l65 -70l65 70z" fill="#8d3b2b" stroke="#6d4c41" stroke-width="3"/><path d="M145 430v-80a30 30 0 0 1 60 0v80z" fill="#4e342e"/><path d="M145 360h60M145 380h60M145 400h60M160 350v80M175 345v85M190 350v80" stroke="#8d6e63" stroke-width="3"/>`
    // kostol
    + `<rect x="380" y="250" width="120" height="180" fill="#efe6d6" stroke="#6d4c41" stroke-width="3"/><rect x="410" y="120" width="60" height="140" fill="#e8dcc7" stroke="#6d4c41" stroke-width="3"/><path d="M405 122l35 -100l35 100z" fill="#5d7a8c" stroke="#6d4c41" stroke-width="3"/><path d="M440 6v20M432 14h16" stroke="#c9a227" stroke-width="4"/><path d="M425 330v-30a15 15 0 0 1 30 0v30z" fill="#6d4c41"/><circle cx="440" cy="180" r="14" fill="#fff" stroke="#6d4c41" stroke-width="3"/>`
    // radnica
    + `<rect x="620" y="240" width="200" height="190" fill="#f6d8a8" stroke="#6d4c41" stroke-width="3"/><rect x="690" y="140" width="60" height="110" fill="#f3cd92" stroke="#6d4c41" stroke-width="3"/><path d="M684 142l36 -50l36 50z" fill="#8d3b2b" stroke="#6d4c41" stroke-width="3"/><circle cx="720" cy="190" r="18" fill="#fff" stroke="#6d4c41" stroke-width="3"/><path d="M720 190v-12" stroke="#263238" stroke-width="3"><animateTransform attributeName="transform" type="rotate" values="0 720 190;360 720 190" dur="12s" repeatCount="indefinite"/></path>`
    + [0, 1, 2, 3].map(k => `<path d="M${640 + k * 46} 330v-40a12 12 0 0 1 24 0v40z" fill="#8d6e63"/>`).join('')
    + house(850, 90, 150, '#f8c6c6', '#c0563b') + house(950, 80, 180, '#c9e3f6', '#8d3b2b') + house(1040, 100, 140, '#fdeaa8', '#c0563b')
    // námestie
    + `<rect y="430" width="1200" height="210" fill="#d7c3a3"/>` + [...Array(60)].map((_, i) => `<rect x="${(i * 83) % 1200}" y="${445 + (i * 37) % 180}" width="26" height="12" rx="4" fill="#c4ad87" opacity=".7"/>`).join('')
    // trh
    + [480, 620].map((x, i) => `<rect x="${x - 60}" y="470" width="120" height="60" fill="#a1887f"/><path d="M${x - 70} 470l20 -40h100l20 40z" fill="${i ? '#42a5f5' : '#ef5350'}"/><path d="M${x - 50} 430l10 40M${x - 20} 430l5 40M${x + 10} 430v40M${x + 40} 430l-5 40" stroke="#fff" stroke-width="6"/>`).join('')
    + F('bread', 460, 455, 60) + F('red_apple', 505, 458, 46) + F('basket', 620, 452, 70)
    // dielňa kováča
    + `<rect x="880" y="430" width="140" height="110" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><path d="M870 432h160l-20 -40h-120z" fill="#6d4c41"/><rect x="920" y="500" width="60" height="20" rx="4" fill="#455a64"/><rect x="940" y="520" width="20" height="20" fill="#455a64"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-30 960 490;10 960 490;-30 960 490" dur=".8s" repeatCount="indefinite"/>${F('hammer', 975, 470, 60)}</g>`
    + [0, 1, 2].map(k => `<circle cx="950" cy="498" r="3" fill="#ffca28"><animate attributeName="cx" values="950;${930 + k * 20}" dur=".8s" repeatCount="indefinite"/><animate attributeName="cy" values="498;${470 - k * 6}" dur=".8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".8s" repeatCount="indefinite"/></circle>`).join('')
    // pranier
    + `<rect x="1080" y="440" width="22" height="130" fill="#795548"/><rect x="1060" y="460" width="62" height="16" fill="#5d4037"/><ellipse cx="1091" cy="572" rx="40" ry="10" fill="#a1887f"/>`;
  return sc(b, { 'Hradby a brána': [175, 330], 'Radnica': [720, 280], 'Kostol': [440, 230], 'Trh': [550, 500], 'Dielňa remeselníka': [950, 470], 'Pranier': [1091, 480] });
})();

/* 3 Opera: divadlo v reze */
const opera = (() => {
  let b = `<rect width="1200" height="640" fill="#3b1420"/>`
    + `<path d="M180 30H1020V400H180z" fill="#1d0c12"/><path d="M200 380H1000V400H200z" fill="#8d5a2b"/><path d="M200 330H1000L1020 400H180z" fill="#a0703f"/>`
    + `<path d="M320 60h560l-80 120h-400z" fill="#283b6b" opacity=".6"/>`
    // reflektory
    + [380, 600, 820].map((x, i) => `<path d="M${x} 30L${x - 70} 340H${x + 70}z" fill="#fff59d" opacity=".12"><animate attributeName="opacity" values=".06;.2;.06" dur="${2 + i * 0.6}s" repeatCount="indefinite"/></path>`).join('')
    + F('person_standing_l', 520, 280, 150) + F('person_standing_l', 680, 282, 140, { flip: true })
    + `<g fill="#ffe082">${[0, 1].map(k => `<path d="M${560 + k * 60} 180q10 -20 20 0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${k * 0.8}s" repeatCount="indefinite"/></path>`).join('')}</g>`
    // opona
    + `<g><animateTransform attributeName="transform" type="scale" values="1 1;1.03 1;1 1" dur="4s" repeatCount="indefinite"/><path d="M180 30h130q-20 180 -60 360h-70z" fill="#c62828"/><path d="M210 40q10 160 -10 340M250 40q0 170 -30 340" stroke="#8e1b1b" stroke-width="6" fill="none"/></g>`
    + `<path d="M1020 30h-130q20 180 60 360h70z" fill="#c62828"/><path d="M990 40q-10 160 10 340M950 40q0 170 30 340" stroke="#8e1b1b" stroke-width="6" fill="none"/>`
    + `<path d="M170 30H1030" stroke="#d4af37" stroke-width="16"/><path d="M180 30q420 70 840 0" fill="#a51c1c"/>`
    // orchestrisko
    + `<path d="M260 400H940L900 470H300z" fill="#120609"/>` + F('violin', 380, 440, 60, { a: 'sway', amp: 8, dur: 0.8 }) + F('violin', 450, 444, 56, { a: 'sway', amp: 8, dur: 0.8, begin: 0.2 }) + F('musical_score', 780, 444, 60) + F('musical_score', 840, 446, 56)
    + `<circle cx="600" cy="420" r="12" fill="#f3cfb0"/><path d="M600 432v26" stroke="#212121" stroke-width="14"/><path d="M606 440l34 -24" stroke="#212121" stroke-width="6" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 606 440;-30 606 440;10 606 440;0 606 440" dur="1s" repeatCount="indefinite"/></path>`
    // hľadisko a lóže
    + [...Array(3)].map((_, r) => [...Array(18)].map((_, i) => `<circle cx="${130 + i * 55 + (r % 2) * 25}" cy="${520 + r * 40}" r="16" fill="${['#5d4037', '#3e2723', '#6d4c41'][(i + r) % 3]}"/>`).join('')).join('')
    + `<path d="M0 470h1200v-6H0z" fill="#d4af37" opacity=".5"/>`
    + [60, 1140].map(x => `<rect x="${x - 50}" y="120" width="100" height="70" rx="10" fill="#7b1d2e" stroke="#d4af37" stroke-width="4"/><rect x="${x - 50}" y="240" width="100" height="70" rx="10" fill="#7b1d2e" stroke="#d4af37" stroke-width="4"/>`).join('')
    + F('performing_arts', 1110, 70, 90, { a: 'bob', amp: -4 });
  return sc(b, { Javisko: [600, 345], Opona: [250, 200], Dirigent: [600, 420], Orchestrisko: [420, 455], 'Hľadisko': [600, 580], 'Maska divadla': [1110, 70] });
})();

/* 4 Peniaze: obchodík */
const peniaze = (() => {
  const coin = (x, y, r, val, c1, c2, rim) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${rim || c1}" stroke="#8d6e3a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="${c2}"/>` + num(val, x - (String(val).length * (r * 0.42 + 4)) / 2, y - r * 0.38, r * 0.42, r * 0.76, '#5d4037', 3, 4);
  const tag = (x, y, eur, cent) => `<rect x="${x}" y="${y}" width="96" height="44" rx="8" fill="#fffde7" stroke="#f9a825" stroke-width="3"/>` + num(eur, x + 12, y + 8, 12, 26, '#c62828', 4, 4) + `<path d="M${x + 34} ${y + 30}q3 4 -3 9" stroke="#c62828" stroke-width="3.500" fill="none" stroke-linecap="round"/>` + num(cent, x + 42, y + 8, 12, 26, '#c62828', 4, 4);
  let b = sky('#fff6e8', '#fbe8cc', 'pe0')
    + `<rect x="60" y="40" width="1080" height="250" rx="14" fill="#e6cfa6"/><rect x="60" y="150" width="1080" height="14" fill="#c9a97a"/><rect x="60" y="280" width="1080" height="14" fill="#c9a97a"/>`
    + F('bread', 170, 105, 90) + tag(220, 90, 1, 20) + F('red_apple', 420, 110, 70) + tag(460, 90, 0, 40) + F('teddy_bear', 680, 100, 90) + tag(730, 90, 8, 50) + F('package', 950, 105, 80) + tag(1000, 90, 2, 99)
    + F('basket', 180, 235, 100) + F('shopping_cart', 420, 235, 100)
    + `<rect x="0" y="330" width="1200" height="310" fill="#c9a27a"/><rect x="0" y="330" width="1200" height="24" fill="#b38b5d"/>`
    // pokladňa
    + `<rect x="840" y="200" width="260" height="140" rx="12" fill="#546e7a"/><rect x="860" y="215" width="220" height="50" rx="6" fill="#1b2a2f"/>` + num(3, 900, 222, 16, 34, '#76ff03', 4, 6) + `<path d="M925 250q3 4 -3 9" stroke="#76ff03" stroke-width="4" fill="none"/>` + num(50, 934, 222, 16, 34, '#76ff03', 4, 6) + `<rect x="860" y="280" width="220" height="44" rx="6" fill="#78909c"/><rect x="820" y="330" width="300" height="20" fill="#37474f"/>`
    // mince
    + coin(120, 440, 30, 1, '#c77b3f', '#d98c4a') + coin(200, 440, 33, 2, '#c77b3f', '#d98c4a') + coin(290, 440, 36, 5, '#c77b3f', '#d98c4a')
    + coin(120, 540, 36, 10, '#d4b04a', '#e6c460') + coin(210, 540, 40, 20, '#d4b04a', '#e6c460') + coin(310, 540, 44, 50, '#d4b04a', '#e6c460')
    + coin(470, 450, 44, 1, '#c0c0c0', '#e0b94a', '#e0b94a') + coin(470, 450, 30, 1, '#c0c0c0', '#c9ccd0') + coin(580, 455, 48, 2, '#e0b94a', '#c9ccd0', '#c9ccd0') + coin(580, 455, 33, 2, '#e0b94a', '#e0b94a')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="2s" repeatCount="indefinite"/>${F('euro_banknote', 800, 480, 150)}</g>` + F('euro_banknote', 960, 500, 130, { rot: 12 })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;30 -60;30 -60" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/><circle cx="690" cy="560" r="20" fill="#e6c460" stroke="#8d6e3a" stroke-width="2"><animate attributeName="opacity" values="1;1;0" dur="3s" repeatCount="indefinite"/></circle></g>`;
  return sc(b, { 'Mince v centoch': [210, 490], 'Mince v eurách': [525, 455], 'Bankovka': [800, 480], 'Cenovka': [268, 112], 'Pokladňa': [970, 300], 'Košík': [180, 235] });
})();

/* 5 Súradnicová sústava: mapa pokladu */
const suradnice = (() => {
  const u = 60, ox = 600, oy = 330, P = (x, y) => [ox + x * u, oy - y * u];
  let b = `<defs>${lg('su0', '#f6e7c8', '#ead2a0')}</defs><rect width="1200" height="640" fill="url(#su0)"/><rect x="14" y="14" width="1172" height="612" rx="20" fill="none" stroke="#a1764a" stroke-width="6" stroke-dasharray="20 8"/>`
    + `<g stroke="#c9a978" stroke-width="1.500">${[...Array(21)].map((_, i) => `<path d="M${i * u} 0V640"/>`).join('')}${[...Array(11)].map((_, i) => `<path d="M0 ${oy - 5 * u + i * u}H1200"/>`).join('')}</g>`
    // more a ostrov
    + `<path d="M0 380q200 -40 380 20t300 160t520 10V640H0z" fill="#7fc3e6" opacity=".55"/>`
    + `<ellipse cx="${P(-3, 3)[0]}" cy="${P(-3, 3)[1] + 20}" rx="80" ry="34" fill="#e8c98a"/><path d="M${P(-3, 3)[0]} ${P(-3, 3)[1] + 10}q-6 -50 10 -80" stroke="#8d6e63" stroke-width="8" fill="none"/><path d="M${P(-3, 3)[0] + 10} ${P(-3, 3)[1] - 70}q-50 -10 -70 20q40 -10 70 -20q-20 -30 -60 -30q40 0 60 30q30 -40 70 -20q-40 0 -70 20q50 0 60 30q-30 -20 -60 -30" fill="#43a047"/>`
    // osi
    + `<path d="M20 ${oy}H1170M${ox} 620V30" stroke="#3e2723" stroke-width="5"/><path d="M1170 ${oy}l-20 -10v20zM${ox} 30l-10 20h20z" fill="#3e2723"/>`
    + [1, 2, 3, 4, 5].map(k => `<path d="M${ox + k * u} ${oy - 8}v16M${ox} ${oy - k * u}h16" stroke="#3e2723" stroke-width="4"/>` + num(k, ox + k * u - 6, oy + 14, 12, 22, '#5d4037', 3, 4) + num(k, ox - 30, oy - k * u - 11, 12, 22, '#5d4037', 3, 4)).join('')
    + `<circle cx="${ox}" cy="${oy}" r="10" fill="#c62828"/>`
    // cesty k pokladu
    + dash(`M${ox} ${oy}H${P(4, 3)[0]}V${P(4, 3)[1]}`, '#c62828', 5, '14 10', 1.4)
    + F('gem_stone', P(4, 3)[0], P(4, 3)[1], 80, { a: 'pulse', amp: 1.12, dur: 1.4 }) + F('pirate_flag', P(4, 3)[0] + 70, P(4, 3)[1] - 40, 60, { a: 'sway', amp: 6 })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.400s" repeatCount="indefinite"/>${F('sailboat', P(-4, -2)[0], P(-4, -2)[1] - 20, 110)}</g>`
    + `<circle cx="${P(-4, -2)[0]}" cy="${P(-4, -2)[1]}" r="8" fill="#1565c0"/><circle cx="${P(-3, 3)[0]}" cy="${P(-3, 3)[1]}" r="8" fill="#2e7d32"/>`;
  return sc(b, { 'Počiatok O': [ox, oy], 'Os x': [1120, oy], 'Os y': [ox, 60], 'Poklad [4; 3]': P(4, 3), 'Loď [−4; −2]': P(-4, -2), 'Ostrov [−3; 3]': P(-3, 3) });
})();

/* 6 Mocniny: štvorce a kocky */
const mocniny = (() => {
  const sq = (x, y, n, c, s = 34) => [...Array(n * n)].map((_, i) => `<rect x="${x + (i % n) * s}" y="${y + Math.floor(i / n) * s}" width="${s - 4}" height="${s - 4}" rx="5" fill="${c}"><animate attributeName="opacity" values="0;1;1" keyTimes="0;${((i + 1) / (n * n) * 0.6).toFixed(2)};1" dur="5s" repeatCount="indefinite"/></rect>`).join('');
  const cube = (cx, cy, n, s, top, left, right) => { let o = ''; for (let z = 0; z < n; z++) for (let yy = n - 1; yy >= 0; yy--) for (let x = 0; x < n; x++) { const px = cx + (x - yy) * s * 0.87, py = cy + (x + yy) * s * 0.5 - z * s; o += `<path d="M${px} ${py}l${s * 0.87} ${-s * 0.5}l${s * 0.87} ${s * 0.5}l${-s * 0.87} ${s * 0.5}z" fill="${top}" stroke="#fff" stroke-width="1.500"/><path d="M${px} ${py}v${s}l${s * 0.87} ${s * 0.5}v${-s}z" fill="${left}" stroke="#fff" stroke-width="1.500"/><path d="M${px + s * 0.87} ${py + s * 0.5}v${s}l${s * 0.87} ${-s * 0.5}v${-s}z" fill="${right}" stroke="#fff" stroke-width="1.500"/>`; } return o; };
  let b = `<defs>${lg('mo0', '#f3f6fb', '#e3eaf4')}</defs><rect width="1200" height="640" fill="url(#mo0)"/>`
    + `<g stroke="#dfe6ef" stroke-width="1">${[...Array(40)].map((_, i) => `<path d="M${i * 30} 0V640"/>`).join('')}${[...Array(22)].map((_, i) => `<path d="M0 ${i * 30}H1200"/>`).join('')}</g>`
    + panel(30, 40, 620, 330, '#ffffff', '#d6dde4')
    + sq(70, 210, 2, '#64b5f6') + sq(200, 160, 3, '#81c784') + sq(370, 100, 4, '#ffb74d')
    + panel(30, 400, 620, 210, '#ffffff', '#d6dde4') + `<rect x="80" y="440" width="136" height="136" fill="#ffe0b2" stroke="#ef6c00" stroke-width="4"/><path d="M80 600h136" stroke="#c62828" stroke-width="6"/><path d="M80 592v16M216 592v16" stroke="#c62828" stroke-width="4"/>`
    + `<path d="M300 508h120l-20 -14M420 508l-20 14" stroke="#455a64" stroke-width="5" fill="none"/>` + num(4, 460, 486, 24, 44, '#c62828', 6, 8)
    + panel(680, 40, 490, 570, '#ffffff', '#d6dde4')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3s" repeatCount="indefinite"/>${cube(790, 160, 2, 40, '#fff176', '#fbc02d', '#f9a825')}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3s" begin="1s" repeatCount="indefinite"/>${cube(900, 400, 3, 40, '#ce93d8', '#ab47bc', '#8e24aa')}</g>`;
  return sc(b, { '2² = 4': [100, 240], '3² = 9': [250, 210], '4² = 16': [435, 165], '2³ = 8': [830, 150], '3³ = 27': [980, 430], 'Odmocnina': [148, 508] });
})();

/* 7 Sériové a paralelné zapojenie: svetelné reťaze */
const zapojenie = (() => {
  const bulb = (x, y, on, broken, d = 0) => `<g transform="translate(${x} ${y})"><circle r="26" fill="${on ? '#fff176' : '#cfd8dc'}" stroke="#90a4ae" stroke-width="3">${on ? `<animate attributeName="fill" values="#fff176;#ffeb3b;#fff176" dur="1.400s" begin="${d}s" repeatCount="indefinite"/>` : ''}</circle>${on ? `<circle r="40" fill="#fff59d" opacity=".35"><animate attributeName="r" values="34;46;34" dur="1.400s" begin="${d}s" repeatCount="indefinite"/></circle>` : ''}<rect x="-12" y="24" width="24" height="18" rx="3" fill="#78909c"/>${broken ? '<path d="M-14 -14l28 28M14 -14l-28 28" stroke="#c62828" stroke-width="5" stroke-linecap="round"/>' : '<path d="M-8 4l4 -10l4 10l4 -10" stroke="#8d6e63" stroke-width="2" fill="none"/>'}</g>`;
  const bat = (x, y) => `<rect x="${x - 30}" y="${y - 50}" width="60" height="100" rx="8" fill="#37474f"/><rect x="${x - 30}" y="${y - 50}" width="60" height="30" rx="8" fill="#c62828"/><rect x="${x - 10}" y="${y - 60}" width="20" height="12" fill="#90a4ae"/>`;
  let b = sky('#1c2337', '#2a3350', 'zp0') + panel(30, 30, 555, 580, '#232b44', '#3f4b72') + panel(615, 30, 555, 580, '#232b44', '#3f4b72')
    // sériové
    + `<path d="M120 500V150H500V500H120" stroke="#cfd8dc" stroke-width="6" fill="none"/>` + bat(120, 330)
    + bulb(210, 150, false, false) + bulb(310, 150, false, true) + bulb(410, 150, false, false) + bulb(500, 300, false, false) + bulb(400, 500, false, false)
    // paralelné
    + `<path d="M700 520V120M1100 520V120M700 120H1100M700 520H1100" stroke="#cfd8dc" stroke-width="6" fill="none"/>` + [210, 310, 410].map(y => `<path d="M700 ${y}H1100" stroke="#cfd8dc" stroke-width="5"/>`).join('') + bat(700, 320)
    + bulb(900, 210, true, false, 0) + bulb(900, 310, false, true) + bulb(900, 410, true, false, 0.4) + bulb(900, 120, true, false, 0.2) + bulb(900, 520, true, false, 0.6)
    + dash('M730 520H1100V120H730', '#ffee58', 4, '6 16', 1);
  return sc(b, { 'Sériové zapojenie': [210, 150], 'Prerušená žiarovka': [310, 150], 'Paralelné zapojenie': [1100, 320], 'Ostatné svietia': [900, 410], 'Zdroj': [120, 330] });
})();

/* 8 Ropa: rafinéria */
const ropa = (() => {
  const frak = [['#cfd8dc', 140], ['#ffe082', 210], ['#ffcc80', 280], ['#bcaaa4', 350], ['#5d4037', 440]];
  let b = K.sky('#cfe6f5', '#eef6fb', 'rp0') + `<rect y="520" width="1200" height="120" fill="#9e9e9e"/><rect y="520" width="1200" height="12" fill="#757575"/>`
    // ťažobná veža (pumpa)
    + `<path d="M80 520L130 330L180 520" stroke="#455a64" stroke-width="10" fill="none"/><g><animateTransform attributeName="transform" type="rotate" values="-12 130 330;12 130 330;-12 130 330" dur="2.400s" repeatCount="indefinite"/><rect x="40" y="320" width="190" height="20" rx="6" fill="#37474f"/><path d="M40 330q-30 0 -30 40v60" stroke="#37474f" stroke-width="10" fill="none"/></g>`
    + `<path d="M10 520v-30" stroke="#212121" stroke-width="8"/>` + F('oil_drum', 240, 480, 80)
    + `<path d="M280 500H420" stroke="#212121" stroke-width="16"/>` + dash('M280 500H420', '#000000', 6, '10 14', 0.8)
    // kolóna
    + `<rect x="420" y="80" width="150" height="440" rx="60" fill="#b0bec5" stroke="#607d8b" stroke-width="5"/>`
    + frak.map(([c, y], i) => `<rect x="436" y="${y}" width="118" height="${i === 4 ? 70 : 50}" rx="10" fill="${c}" opacity=".85"/><path d="M570 ${y + 25}H${700}" stroke="#607d8b" stroke-width="10"/>` + dash(`M575 ${y + 25}H700`, c, 6, '10 10', 0.9 + i * 0.1)).join('')
    + F('fire', 495, 545, 70, { a: 'pulse', amp: 1.12, dur: 0.6 })
    + [0, 1, 2].map(k => `<circle cx="${495 + k * 8}" cy="70" r="${12 + k * 4}" fill="#eceff1" opacity=".7"><animate attributeName="cy" values="70;0" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('')
    // produkty
    + `<rect x="720" y="120" width="44" height="80" rx="16" fill="#e53935"/><rect x="732" y="106" width="20" height="16" fill="#90a4ae"/>` + F('fuel_pump', 760, 235, 70) + F('automobile', 860, 240, 90)
    + F('airplane', 790, 305, 90, { a: 'bob', amp: -6 }) + F('bus', 800, 375, 100)
    + `<path d="M710 470H1180V510H710z" fill="#424242"/><path d="M720 490H1180" stroke="#fff" stroke-width="5" stroke-dasharray="30 20"/>`
    + F('factory', 1080, 200, 150);
  return sc(b, { Ropa: [240, 480], 'Destilačná kolóna': [495, 300], Plyny: [742, 160], 'Benzín': [760, 235], Petrolej: [790, 305], Nafta: [800, 375], Asfalt: [940, 490] });
})();

/* 9 Od bunky k organizmu: priblíženie */
const organizacia = (() => {
  const ring = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="${c}" stroke-width="6"/>`;
  let b = `<defs>${lg('og0', '#eef4fb', '#dfe9f5')}<clipPath id="og1"><circle cx="560" cy="200" r="104"/></clipPath><clipPath id="og2"><circle cx="840" cy="320" r="104"/></clipPath><clipPath id="og3"><circle cx="1080" cy="470" r="94"/></clipPath></defs><rect width="1200" height="640" fill="url(#og0)"/>`
    + `<path d="M190 210L460 160M190 300L470 280M640 230L750 300M600 300L770 400M920 370L1000 430M880 420L1010 520" stroke="#90a4ae" stroke-width="3" stroke-dasharray="8 8"/>`
    + ring(150, 320, 140, '#42a5f5') + F('person_standing_l', 150, 320, 260)
    + `<path d="M150 230q-12 40 0 110M150 230q12 40 0 110" stroke="#e53935" stroke-width="3" fill="none" opacity=".8"/>`
    + ring(330, 120, 80, '#ab47bc') + `<path d="M330 70v110M300 90q30 40 0 80M360 90q-30 40 0 80" stroke="#e53935" stroke-width="5" fill="none"/><path d="M315 90q15 40 0 80M345 90q-15 40 0 80" stroke="#1e88e5" stroke-width="5" fill="none"/>` + F('anatomical_heart', 330, 120, 50, { a: 'pulse', amp: 1.1, dur: 0.8 })
    + ring(560, 200, 110, '#ef5350') + `<g clip-path="url(#og1)">${F('anatomical_heart', 560, 200, 190, { a: 'pulse', amp: 1.06, dur: 0.8 })}</g>`
    + ring(840, 320, 110, '#ff7043') + `<g clip-path="url(#og2)"><rect x="730" y="210" width="220" height="220" fill="#ffccbc"/>${[...Array(8)].map((_, i) => `<path d="M720 ${226 + i * 26}q60 -14 120 0t120 0" stroke="#e57373" stroke-width="16" fill="none"/><circle cx="${760 + (i % 3) * 60}" cy="${226 + i * 26}" r="5" fill="#8e24aa"/>`).join('')}</g>`
    + ring(1080, 470, 100, '#26a69a') + `<g clip-path="url(#og3)"><ellipse cx="1080" cy="470" rx="78" ry="54" fill="#ffcdd2" stroke="#e57373" stroke-width="5"/><circle cx="1080" cy="470" r="20" fill="#8e24aa"><animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite"/></circle><path d="M1030 450q10 -10 20 0M1110 500q10 -10 20 0" stroke="#e57373" stroke-width="4" fill="none"/></g>`
    + F('microscope', 560, 520, 150, { a: 'bob', amp: -4, dur: 3 });
  return sc(b, { Organizmus: [150, 330], 'Orgánová sústava': [330, 120], 'Orgán': [560, 200], Tkanivo: [840, 320], Bunka: [1080, 470], Mikroskop: [560, 520] });
})();

/* 10 In the town: plán mesta */
const town = (() => {
  let b = `<rect width="1200" height="640" fill="#c5e1a5"/>`
    + `<path d="M0 300H1200V380H0zM560 0H640V640H560z" fill="#90a4ae"/><path d="M0 340H1200M600 0V640" stroke="#fff" stroke-width="4" stroke-dasharray="26 20"/>`
    + `<path d="M0 290H1200M0 390H1200M550 0V640M650 0V640" stroke="#eceff1" stroke-width="12"/>`
    + [0, 1, 2, 3, 4].map(k => `<rect x="${520 - k * 0}" y="${302 + k * 16}" width="28" height="10" fill="#fff" transform="translate(0 0)"/>`).join('')
    + F('school', 140, 160, 170) + F('hospital', 400, 160, 160) + F('post_office', 820, 160, 160) + F('bank', 1060, 160, 150)
    + F('department_store', 140, 500, 160) + F('church', 400, 490, 170)
    + `<rect x="700" y="420" width="250" height="190" rx="30" fill="#8bc34a"/>` + F('fountain', 820, 500, 110) + K.tree({ x: 730, y: 600, s: 0.5 }) + K.tree({ x: 920, y: 600, s: 0.5 })
    + F('stadium', 1080, 500, 150)
    + `<g><animateMotion dur="10s" repeatCount="indefinite" path="M140 290L540 290L540 400L820 400L820 410"/><circle r="14" fill="#e53935" stroke="#fff" stroke-width="4"/></g>`
    + dash('M140 290H540V400H820', '#e53935', 4, '6 12', 1);
  return sc(b, { School: [140, 160], Hospital: [400, 160], 'Post office': [820, 160], Bank: [1060, 160], Shop: [140, 500], Church: [400, 490], Park: [820, 500], Stadium: [1080, 500] });
})();

/* 11 Sociálne siete: obrazovka telefónu */
const siete = (() => {
  let b = sky('#2b2153', '#45307a', 'ss0') + [...Array(10)].map((_, i) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;${(i % 2 ? 1 : -1) * 30} -420" dur="${5 + (i % 4)}s" begin="${i * 0.6}s" repeatCount="indefinite"/>${F('red_heart', 120 + i * 100 + (i > 4 ? 200 : 0), 640, 40 + (i % 3) * 10)}</g>`).join('')
    + `<rect x="420" y="20" width="360" height="610" rx="48" fill="#111827" stroke="#6b7280" stroke-width="6"/><rect x="440" y="70" width="320" height="530" rx="20" fill="#f9fafb"/><rect x="545" y="34" width="110" height="18" rx="9" fill="#1f2937"/>`
    + `<circle cx="470" cy="100" r="18" fill="#fbcfe8"/><rect x="500" y="88" width="120" height="12" rx="6" fill="#9ca3af"/><rect x="500" y="106" width="80" height="10" rx="5" fill="#d1d5db"/>`
    + `<rect x="640" y="86" width="110" height="28" rx="14" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/><rect x="654" y="97" width="82" height="7" rx="3" fill="#b45309"/>`
    + `<rect x="452" y="130" width="296" height="280" rx="14" fill="#dbeafe"/>` + F('national_park', 600, 270, 240)
    + F('red_heart', 480, 445, 50, { a: 'pulse', amp: 1.2, dur: 0.9 }) + F('speech_balloon', 545, 445, 50) + F('thumbs_up', 610, 445, 46, { a: 'bob', amp: -4 })
    + `<rect x="460" y="480" width="280" height="12" rx="6" fill="#d1d5db"/><rect x="460" y="500" width="200" height="12" rx="6" fill="#e5e7eb"/>` + F('speech_balloon', 490, 555, 60) + `<rect x="530" y="545" width="190" height="12" rx="6" fill="#d1d5db"/>`
    + F('bell', 860, 120, 100, { a: 'sway', amp: 14, dur: 0.8 }) + `<circle cx="900" cy="85" r="22" fill="#ef4444"><animate attributeName="r" values="20;25;20" dur="1s" repeatCount="indefinite"/></circle>` + num(9, 892, 72, 14, 26, '#ffffff', 4, 4);
  return sc(b, { 'Príspevok': [600, 300], 'Platená spolupráca': [695, 100], Lajky: [480, 445], Upozornenia: [860, 125], 'Komentáre': [490, 555] });
})();

/* 12 Meteorologická stanica */
const meteo = (() => {
  let b = K.sky('#a9d8f5', '#eaf6fd', 'mm0') + `<g><animateTransform attributeName="transform" type="translate" values="0 0;80 0;0 0" dur="16s" repeatCount="indefinite"/>${K.cloud({ x: 300, y: 90, s: 0.8 })}</g>` + K.cloud({ x: 900, y: 70, s: 0.6 })
    + `<path d="M0 430q300 -20 600 0t600 0V640H0z" fill="#8bc34a"/>` + [...Array(13)].map((_, i) => `<path d="M${40 + i * 90} 600v-70" stroke="#a1887f" stroke-width="8"/>`).join('') + `<path d="M40 545H1120M40 580H1120" stroke="#a1887f" stroke-width="6"/>`
    // búdka
    + `<path d="M210 520V400M330 520V400" stroke="#eceff1" stroke-width="10"/><rect x="190" y="250" width="160" height="160" fill="#ffffff" stroke="#90a4ae" stroke-width="4"/><path d="M180 252l90 -40l90 40z" fill="#ffffff" stroke="#90a4ae" stroke-width="4"/>` + [...Array(8)].map((_, i) => `<path d="M200 ${268 + i * 17}H340" stroke="#cfd8dc" stroke-width="5"/>`).join('')
    + F('thermometer', 400, 450, 90, { a: 'sway', amp: 4, dur: 3 })
    // barometer
    + `<rect x="500" y="300" width="20" height="220" fill="#8d6e63"/><circle cx="510" cy="290" r="60" fill="#fff8e1" stroke="#8d6e63" stroke-width="8"/><path d="M470 290a40 40 0 0 1 80 0" stroke="#90a4ae" stroke-width="4" fill="none"/><path d="M510 290L540 262" stroke="#c62828" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-10 510 290;10 510 290;-10 510 290" dur="6s" repeatCount="indefinite"/></path>`
    // zrážkomer
    + `<rect x="660" y="380" width="70" height="120" rx="6" fill="#e3f2fd" stroke="#78909c" stroke-width="4"/><path d="M650 380h90l-20 -20h-50z" fill="#b0bec5"/><rect x="664" y="460" width="62" height="36" fill="#4fc3f7"><animate attributeName="y" values="490;450;490" dur="6s" repeatCount="indefinite"/><animate attributeName="height" values="6;46;6" dur="6s" repeatCount="indefinite"/></rect><path d="M695 500v30" stroke="#78909c" stroke-width="8"/>`
    + `<g fill="#4fc3f7">${[0, 1, 2].map(k => `<ellipse cx="${680 + k * 16}" cy="300" rx="4" ry="8"><animate attributeName="cy" values="290;370" dur=".9s" begin="${k * 0.3}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
    // anemometer
    + `<path d="M880 530V250" stroke="#607d8b" stroke-width="10"/><g><animateTransform attributeName="transform" type="rotate" values="0 880 240;360 880 240" dur="1.200s" repeatCount="indefinite"/>${[0, 120, 240].map(a => { const x = 880 + 70 * Math.cos(a * R), y = 240 + 22 * Math.sin(a * R); return `<path d="M880 240L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#607d8b" stroke-width="5"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="#ef5350"/>`; }).join('')}</g>`
    // korúhvička
    + `<path d="M1060 530V200" stroke="#607d8b" stroke-width="8"/><g><animateTransform attributeName="transform" type="rotate" values="-8 1060 190;8 1060 190;-8 1060 190" dur="3s" repeatCount="indefinite"/><path d="M990 190H1130" stroke="#37474f" stroke-width="6"/><path d="M1130 190l-26 -14v28z" fill="#37474f"/><path d="M990 172l30 18l-30 18z" fill="#c62828"/></g><path d="M1040 230h40M1060 210v40" stroke="#90a4ae" stroke-width="3"/>`;
  return sc(b, { 'Meteorologická búdka': [270, 330], Teplomer: [400, 450], Barometer: [510, 290], 'Zrážkomer': [695, 430], Anemometer: [880, 260], 'Veterná korúhvička': [1060, 190] });
})();

/* 13 Rast a vývin: rad postáv pri metri */
const rast = (() => {
  let b = sky('#fff7ec', '#f4e5d1', 'rv0') + `<rect y="560" width="1200" height="80" fill="#d7b98f"/>`
    + `<rect x="30" y="60" width="40" height="500" fill="#ffe082" stroke="#f9a825" stroke-width="3"/>` + [...Array(11)].map((_, i) => `<path d="M30 ${560 - i * 50}h${i % 2 ? 14 : 26}" stroke="#795548" stroke-width="3"/>`).join('')
    + `<path d="M120 520C200 470 260 450 330 440S520 400 600 330S760 180 860 160S1000 150 1100 170" stroke="#ef6c00" stroke-width="5" fill="none" stroke-dasharray="10 8" opacity=".6"/>`
    + `<rect x="100" y="480" width="150" height="70" rx="16" fill="#bbdefb"/><path d="M100 550v10M250 550v10" stroke="#90caf9" stroke-width="8"/>` + F('baby_l', 175, 470, 110, { a: 'bob', amp: -3, dur: 2 })
    + F('person_standing_l', 380, 455, 220) + F('person_standing_l', 600, 405, 320) + F('person_standing_l', 850, 360, 410)
    + `<rect x="990" y="470" width="190" height="20" rx="8" fill="#8d6e63"/><path d="M1000 490v70M1170 490v70" stroke="#6d4c41" stroke-width="10"/><rect x="990" y="400" width="190" height="16" rx="6" fill="#8d6e63"/>` + F('older_person_l', 1085, 440, 130, { a: 'bob', amp: -2, dur: 3 });
  return sc(b, { 'Dojča': [175, 470], 'Dieťa': [380, 440], Puberta: [600, 380], 'Dospelosť': [850, 320], Staroba: [1085, 440], 'Rastová krivka': [730, 205] });
})();

/* 14 Klimatická zmena */
const klima = (() => {
  let b = sky('#0f2747', '#1f3f6b', 'kz0')
    + `<circle cx="600" cy="320" r="250" fill="none" stroke="#ffb74d" stroke-width="22" opacity=".25"><animate attributeName="stroke-width" values="16;30;16" dur="4s" repeatCount="indefinite"/></circle>`
    + `<circle cx="600" cy="320" r="200" fill="#2f80c9"/><path d="M470 220q60 -50 140 -20t70 80q-60 50 -130 20t-80 -80z" fill="#6fbf73"/><path d="M560 380q60 -10 100 40t-40 80q-60 0 -80 -60z" fill="#d9b26c"/><path d="M440 120q160 -40 320 0q-160 30 -320 0z" fill="#ffffff" opacity=".9"><animate attributeName="opacity" values=".9;.4;.9" dur="6s" repeatCount="indefinite"/></path>`
    + [...Array(12)].map((_, i) => { const a = i * 30 * R, x = 600 + 228 * Math.cos(a), y = 320 + 228 * Math.sin(a); return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="9" fill="#90a4ae"/><circle cx="-12" r="6" fill="#e57373"/><circle cx="12" r="6" fill="#e57373"/></g>`; }).join('')
    + F('sun', 130, 100, 130, { a: 'pulse', amp: 1.06, dur: 3 })
    + `<path d="M180 140L470 230" stroke="#ffd54f" stroke-width="6" stroke-dasharray="12 10"><animate attributeName="stroke-dashoffset" values="44;0" dur="1s" repeatCount="indefinite"/></path><path d="M440 260L380 190L420 150" stroke="#ff7043" stroke-width="6" fill="none" stroke-dasharray="10 10"><animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite"/></path>`
    + F('thermometer', 860, 160, 150, { a: 'sway', amp: 6, dur: 2.4 })
    + F('factory', 140, 520, 170) + [0, 1, 2].map(k => `<circle cx="${130 + k * 14}" cy="430" r="${18 + k * 6}" fill="#78909c" opacity=".7"><animate attributeName="cy" values="440;340" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('')
    + `<path d="M900 520l60 -40l70 20l60 -30l60 50z" fill="#e3f2fd"/>` + F('polar_bear', 1010, 470, 90) + fall(6, 920, 200, 540, 620, '#90caf9', 4, 2)
    + `<rect x="300" y="540" width="250" height="90" rx="14" fill="#c8a165"/><path d="M320 560l40 30l-20 30M400 555l20 40l40 10M480 560l-20 50" stroke="#8d6e3a" stroke-width="4" fill="none"/>` + F('wilted_flower', 425, 540, 80)
    + `<rect x="1020" y="250" width="120" height="70" rx="6" fill="#1565c0" stroke="#90caf9" stroke-width="4" transform="rotate(-10 1080 285)"/><path d="M1100 320v120" stroke="#eceff1" stroke-width="8"/><g><animateTransform attributeName="transform" type="rotate" values="0 1100 320;360 1100 320" dur="3s" repeatCount="indefinite"/><path d="M1100 320v-60M1100 320l52 30M1100 320l-52 30" stroke="#eceff1" stroke-width="8" stroke-linecap="round"/></g>`;
  return sc(b, { 'Skleníkové plyny': [828, 320], 'Topenie ľadovcov': [1010, 470], Sucho: [425, 560], 'Elektráreň': [140, 520], 'Riešenia': [1100, 300] });
})();

/* 15 Kružnica opísaná a vpísaná */
const kruznice = (() => {
  const A = [110, 520], B = [500, 520], C = [230, 150];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  // stred opísanej kružnice
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  const ux = ((A[0] ** 2 + A[1] ** 2) * (B[1] - C[1]) + (B[0] ** 2 + B[1] ** 2) * (C[1] - A[1]) + (C[0] ** 2 + C[1] ** 2) * (A[1] - B[1])) / d;
  const uy = ((A[0] ** 2 + A[1] ** 2) * (C[0] - B[0]) + (B[0] ** 2 + B[1] ** 2) * (A[0] - C[0]) + (C[0] ** 2 + C[1] ** 2) * (B[0] - A[0])) / d;
  const Ro = Math.hypot(A[0] - ux, A[1] - uy);
  const perp = (p, q, L = 260) => { const [mx, my] = mid(p, q), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return `M${(mx - dy / l * L).toFixed(1)} ${(my + dx / l * L).toFixed(1)}L${(mx + dy / l * L).toFixed(1)} ${(my - dx / l * L).toFixed(1)}`; };
  // vpísaná kružnica (druhý trojuholník posunutý doprava)
  const o = 620, A2 = [A[0] + o, A[1]], B2 = [B[0] + o, B[1]], C2 = [C[0] + o + 80, C[1]];
  const a = Math.hypot(B2[0] - C2[0], B2[1] - C2[1]), bb = Math.hypot(A2[0] - C2[0], A2[1] - C2[1]), c = Math.hypot(A2[0] - B2[0], A2[1] - B2[1]), p = a + bb + c;
  const ix = (a * A2[0] + bb * B2[0] + c * C2[0]) / p, iy = (a * A2[1] + bb * B2[1] + c * C2[1]) / p, ri = A2[1] - iy;
  const draw = (dd, col, w, delay, len = 900) => `<path d="${dd}" stroke="${col}" stroke-width="${w}" fill="none" stroke-dasharray="${len}" stroke-dashoffset="${len}"><animate attributeName="stroke-dashoffset" values="${len};${len};0;0" keyTimes="0;${delay};${Math.min(delay + 0.2, 0.95).toFixed(2)};1" dur="10s" repeatCount="indefinite"/></path>`;
  const circ = (cx, cy, r) => `M${(cx + r).toFixed(1)} ${cy.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0`;
  let b = `<rect width="1200" height="640" fill="#fbfaf6"/><g stroke="#e8eef3" stroke-width="1">${[...Array(40)].map((_, i) => `<path d="M${i * 30} 0V640"/>`).join('')}${[...Array(22)].map((_, i) => `<path d="M0 ${i * 30}H1200"/>`).join('')}</g>`
    + `<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}z" fill="#e3f2fd" stroke="#1565c0" stroke-width="5" stroke-linejoin="round"/>`
    + draw(perp(A, B), '#ef6c00', 3, 0.05, 560) + draw(perp(B, C), '#ef6c00', 3, 0.2, 560) + draw(perp(A, C), '#ef6c00', 3, 0.35, 560)
    + draw(circ(ux, uy, Ro), '#c62828', 4, 0.55, Math.ceil(2 * Math.PI * Ro) + 10) + `<circle cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="8" fill="#c62828"/>`
    + `<path d="M${A2[0]} ${A2[1]}L${B2[0]} ${B2[1]}L${C2[0]} ${C2[1]}z" fill="#e8f5e9" stroke="#2e7d32" stroke-width="5" stroke-linejoin="round"/>`
    + [A2, B2, C2].map((v, i) => draw(`M${v[0]} ${v[1]}L${(v[0] + (ix - v[0]) * 1.5).toFixed(1)} ${(v[1] + (iy - v[1]) * 1.5).toFixed(1)}`, '#7b1fa2', 3, 0.05 + i * 0.15, 520)).join('')
    + draw(circ(ix, iy, ri), '#00897b', 4, 0.55, Math.ceil(2 * Math.PI * ri) + 10) + `<circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="8" fill="#00897b"/><path d="M${ix.toFixed(1)} ${iy.toFixed(1)}V${A2[1]}" stroke="#00897b" stroke-width="3" stroke-dasharray="6 6"/>`
    + [A, B, C, A2, B2, C2].map(v => `<circle cx="${v[0]}" cy="${v[1]}" r="7" fill="#263238"/>`).join('');
  const ma = mid(A, B);
  return sc(b, { 'Os strany': [ma[0], ma[1] + 60], 'Stred opísanej kružnice': [ux, uy], 'Opísaná kružnica': [ux - Ro * 0.72, uy - Ro * 0.69], 'Os uhla': [(A2[0] + ix) / 2, (A2[1] + iy) / 2], 'Stred vpísanej kružnice': [ix, iy], 'Vpísaná kružnica': [ix + ri * 0.7, iy - ri * 0.7] });
})();

/* 16 Atmosférický tlak: hora */
const tlak = (() => {
  let b = K.sky('#5aa7e0', '#dff1fc', 'at0')
    + [...Array(60)].map((_, i) => { const y = 40 + (i * 53) % 560, x = (i * 211) % 1200; return `<circle cx="${x}" cy="${y}" r="3" fill="#ffffff" opacity="${(0.15 + y / 640 * 0.7).toFixed(2)}"/>`; }).join('')
    + [...Array(40)].map((_, i) => `<circle cx="${(i * 131) % 1200}" cy="${500 + (i * 17) % 120}" r="3" fill="#ffffff" opacity=".8"/>`).join('')
    + `<path d="M0 640V560q200 -10 380 -120L760 90L1200 560V640z" fill="#8d7b68"/><path d="M700 170L760 90L830 165L790 150L765 180L740 150z" fill="#ffffff"/><path d="M0 640V580q300 -20 1200 -20V640z" fill="#3f8fd8"/>`
    + F('balloon', 330, 470, 60, { a: 'bob', amp: -4, dur: 3 }) + dash('M345 440C430 380 520 320 590 270', '#ffffff', 3, '6 10', 1.4) + `<g transform="translate(620 230)"><g><animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="3s" repeatCount="indefinite"/>${F('balloon', 0, 0, 120)}</g></g>`
    + `<path d="M150 560l30 -80q10 -10 20 0q-8 20 4 30q-14 10 -2 24q-10 16 0 26z" fill="#b3e5fc" stroke="#4fc3f7" stroke-width="3"/><rect x="170" y="460" width="20" height="16" rx="3" fill="#1e88e5"/>`
    + `<circle cx="1060" cy="380" r="70" fill="#fff8e1" stroke="#8d6e63" stroke-width="8"/><path d="M1010 380a50 50 0 0 1 100 0" stroke="#90a4ae" stroke-width="4" fill="none"/><path d="M1060 380L1030 346" stroke="#c62828" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 1060 380;30 1060 380;0 1060 380" dur="6s" repeatCount="indefinite"/></path>`
    + F('airplane', 1000, 70, 90, { a: 'bob', amp: -6, dur: 3 });
  return sc(b, { 'Pri mori': [380, 600], 'Na vrchole': [760, 110], 'Balón': [620, 230], 'Stlačená fľaša': [180, 520], Barometer: [1060, 380], Lietadlo: [1000, 70] });
})();

/* 17 Znečistenie */
const znecistenie = (() => {
  let b = K.sky('#b0bec5', '#e0e6ea', 'zn0') + `<rect width="1200" height="260" fill="#8d8d7a" opacity=".25"><animate attributeName="opacity" values=".15;.35;.15" dur="6s" repeatCount="indefinite"/></rect>`
    + `<path d="M0 330q300 -30 600 0t600 -10V640H0z" fill="#9ccc65"/>`
    + F('factory', 180, 260, 220) + [0, 1, 2, 3].map(k => `<circle cx="${140 + (k % 2) * 40}" cy="140" r="${24 + k * 8}" fill="#616161" opacity=".6"><animate attributeName="cy" values="150;20" dur="4s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="cx" values="${140 + (k % 2) * 40};${260 + k * 30}" dur="4s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="4s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('')
    + `<path d="M0 390H1200V440H0z" fill="#78909c"/><path d="M0 415H1200" stroke="#fff" stroke-width="4" stroke-dasharray="30 22"/>`
    + F('automobile', 600, 400, 100, { flip: true, a: 'bob', amp: -2, dur: .5 }) + [0, 1].map(k => `<circle cx="${660 + k * 10}" cy="420" r="14" fill="#757575" opacity=".6"><animate attributeName="r" values="8;26" dur="1s" begin="${k * 0.5}s" repeatCount="indefinite"/><animate attributeName="cx" values="${660 + k * 10};${720 + k * 10}" dur="1s" begin="${k * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="1s" begin="${k * 0.5}s" repeatCount="indefinite"/></circle>`).join('')
    + `<path d="M0 520q300 -40 600 10t600 0V640H0z" fill="#5d9ec9"/><path d="M0 560q300 -30 600 10t600 0" stroke="#90caf9" stroke-width="4" fill="none" stroke-dasharray="20 16"><animate attributeName="stroke-dashoffset" values="0;-72" dur="2s" repeatCount="indefinite"/></path>`
    + `<path d="M300 470h60v60" stroke="#6d4c41" stroke-width="22" fill="none"/><path d="M330 540q20 30 80 40q60 10 120 0" fill="#8d6e3a" opacity=".7"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2s" repeatCount="indefinite"/><rect x="670" y="560" width="40" height="18" rx="8" fill="#e3f2fd" stroke="#64b5f6" stroke-width="3"/><rect x="730" y="575" width="30" height="14" rx="6" fill="#ffccbc"/></g>`
    + F('fish', 800, 600, 80, { rot: 180 })
    + `<path d="M980 330l40 -60l40 60z" fill="#2e7d32"/><path d="M1060 330l40 -80l40 80z" fill="#388e3c"/>` + F('wastebasket', 960, 360, 80) + `<ellipse cx="1040" cy="370" rx="40" ry="20" fill="#424242"/><ellipse cx="1090" cy="360" rx="30" ry="18" fill="#37474f"/>`;
  return sc(b, { 'Továreň': [180, 260], 'Výfukové plyny': [600, 400], 'Odpadová voda': [330, 520], 'Plasty v rieke': [705, 568], 'Čierna skládka': [1040, 360], 'Uhynutá ryba': [800, 600] });
})();

/* 18 Animácia */
const animacia = (() => {
  const ys = [60, 110, 170, 205, 170, 110];
  let b = sky('#262338', '#3a3456', 'an0')
    + `<rect x="20" y="20" width="1160" height="230" fill="#111111"/>` + [...Array(30)].map((_, i) => `<rect x="${30 + i * 39}" y="30" width="20" height="14" rx="3" fill="#3a3a3a"/><rect x="${30 + i * 39}" y="226" width="20" height="14" rx="3" fill="#3a3a3a"/>`).join('')
    + ys.map((y, i) => { const x = 40 + i * 190; const squash = i === 3; return `<rect x="${x}" y="56" width="170" height="160" fill="#fff8e1"/><path d="M${x} 206h170" stroke="#8d6e63" stroke-width="3"/>` + (squash ? `<ellipse cx="${x + 85}" cy="${y - 10}" rx="34" ry="18" fill="#ef5350"/>` : `<circle cx="${x + 85}" cy="${y - 2 + 30 - 30}" r="24" fill="#ef5350" transform="translate(0 ${30 - 30})"/>`) + `<rect x="${x}" y="56" width="170" height="160" fill="#ffd54f" opacity="0"><animate attributeName="opacity" values="0;.35;0;0" keyTimes="0;${(i / 6).toFixed(2)};${((i + 1) / 6).toFixed(2)};1" dur="1.200s" repeatCount="indefinite"/></rect>`; }).join('')
    // flipbook
    + `<g transform="translate(220 470)"><rect x="-150" y="-110" width="300" height="200" rx="6" fill="#e0d6c8"/>${[0, 1, 2, 3].map(k => `<rect x="${-150 + k * 3}" y="${-110 - k * 3}" width="300" height="200" rx="6" fill="#fffdf6" stroke="#d6cbb8" stroke-width="2"/>`).join('')}<circle cx="0" cy="-40" r="26" fill="#ef5350"><animate attributeName="cy" values="-60;30;-60" dur=".8s" repeatCount="indefinite"/></circle><path d="M-120 60h240" stroke="#8d6e63" stroke-width="3"/>`
    + `<path d="M150 -110q-60 40 -40 200" fill="#fffdf6" stroke="#d6cbb8" stroke-width="2"><animate attributeName="d" values="M150 -110q-10 100 0 200;M150 -110q-120 60 -120 200;M150 -110q-10 100 0 200" dur=".8s" repeatCount="indefinite"/></path></g>`
    + F('movie_camera', 940, 450, 220, { a: 'bob', amp: -4, dur: 2 }) + `<path d="M820 440L600 380L600 540z" fill="#fff59d" opacity=".12"><animate attributeName="opacity" values=".06;.2;.06" dur="2s" repeatCount="indefinite"/></path>`
    + F('film_frames', 620, 460, 120, { a: 'sway', amp: 6, dur: 3 });
  return sc(b, { 'Filmový pás': [125, 135], 'Fáza pohybu': [505, 120], 'Stlačenie pri dopade': [695, 160], Flipbook: [220, 470], Kamera: [940, 450] });
})();

export default { prisposobenie, 'stredoveke-mesto': mesto, 'opera-muzikal': opera, peniaze, 'suradnicova-sustava': suradnice, mocniny, 'seriove-paralelne': zapojenie, 'ropa-uhlovodiky': ropa, 'organizacia-tela': organizacia, 'in-the-town': town, 'socialne-siete': siete, 'meteorologicke-prvky': meteo, 'rast-vyvin': rast, 'klimaticka-zmena': klima, 'kruznica-trojuholnik': kruznice, 'atmosfericky-tlak': tlak, znecistenie, animacia };
