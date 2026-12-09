// Scény postavené na prevzatých ilustráciách (licencie: kniznica/ZDROJE.md).
// Ilustrácia je podklad, Klbko kreslí len popisky, čiary a pohyb.
import fs from 'node:fs';
import { svg, T, sky, panel, rg, flow } from './sceny-pomocne.mjs';
const asset = n => fs.readFileSync(new URL('./kniznica/' + n, import.meta.url), 'utf8');
const lead = (x1, y1, x2, y2, c = '#6d5a8e') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2.500" stroke-dasharray="6 6" fill="none"/><circle cx="${x1}" cy="${y1}" r="5.500" fill="#fff" stroke="${c}" stroke-width="3"/>`;
const half = t => Math.round(t.length * 4.1 + 24);
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const L = (name, x1, y1, xe, ye, side = 1) => [lead(x1, y1, xe, ye), name, pct(xe + side * half(name), ye)];
const r = v => Math.round(v);
// vloží ilustráciu (viewBox w×h) s výškou H tak, aby jej stred bol na cx; vráti aj prepočet bodov
const place = (file, w, h, cx, y0, H) => { const k = H / h, x0 = cx - w * k / 2; const at = (x, y) => [r(x0 + x * k), r(y0 + y * k)];
  const src = asset(file).replace('<svg ', `<svg x="${r(x0)}" y="${y0}" width="${r(w * k)}" height="${H}" `); return { src, at }; };
const scene = (base, labels, credit) => ({ svg: svg(base + labels.map(l => l[0]).join('')), pts: Object.fromEntries(labels.map(l => [l[1], l[2]])), credit });

/* ---------- Trávenie ---------- */
const tr = place('servier-traviaca-sustava.svg', 153.146, 561.071, 600, 14, 612);
const [ex, ey1] = tr.at(80.5, 150), [, ey2] = tr.at(80.5, 300), st = tr.at(104, 345);
const bolus = `M${ex} ${ey1}V${ey2}Q${ex + 6} ${st[1] - 20} ${st[0]} ${st[1]}`;
const travBase = sky('#fff4ea', '#ffe9d6', 'tk0') + `<circle cx="1040" cy="120" r="200" fill="#fff" opacity=".45"/><circle cx="140" cy="560" r="170" fill="#fff" opacity=".4"/>`
  + `<ellipse cx="600" cy="330" rx="150" ry="300" fill="#fff" opacity=".55"/>` + tr.src
  + `<circle r="7" fill="#8d6e63" stroke="#fff" stroke-width="2"><animateMotion path="${bolus}" dur="3.500s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="3.500s" repeatCount="indefinite"/></circle>`
  + T(170, 220, panel(-110, -80, 220, 160) + `<ellipse cx="0" cy="22" rx="80" ry="22" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/><path d="M-50 14q10 -40 50 -40q40 0 50 40z" fill="#ffcc80" stroke="#e0a050" stroke-width="3"/><circle cx="-10" cy="-6" r="14" fill="#e53935"/><path d="M14 -10q14 -14 28 0" stroke="#43a047" stroke-width="8" fill="none" stroke-linecap="round"/>`)
  + T(1040, 330, panel(-80, -100, 160, 200) + `<path d="M-34 -60h68l-8 130h-52z" fill="#e3f2fd" stroke="#90caf9" stroke-width="4"/><path d="M-30 -20h60l-6 86h-48z" fill="#64b5f6" opacity=".8"/>`);
const p = (n, x, y, xe, ye, s) => { const [a, b] = tr.at(x, y); return L(n, a, b, xe, ye, s); };


// pulz okolo bodu (cx, cy): obsah sa jemne zväčšuje a zmenšuje
const pulse = (cx, cy, inner, v, dur) => `<g transform="translate(${cx} ${cy})"><g><animateTransform attributeName="transform" type="scale" values="${v}" dur="${dur}s" repeatCount="indefinite"/><g transform="translate(${-cx} ${-cy})">${inner}</g></g></g>`;
const CREDIT = 'Ilustrácie: Servier Medical Art (smart.servier.com), CC BY 3.0, upravené';

/* ---------- Dýchacia sústava ---------- */
const pl = place('servier-pluca.svg', 366.69, 417.109, 360, 110, 490);
const nk = 176 / 418.205, nose = (x, y) => [r(22 + x * nk), r(14 + y * nk)];
const [tx, ty0] = pl.at(175, 30), [, ty1] = pl.at(175, 200);
const air = `M200 120Q290 120 ${tx} ${ty0}V${ty1}`;
const dome = (a, b) => `M160 ${b}Q255 ${a} 360 ${b - 12}Q465 ${a} 560 ${b}`;
const dychBase = sky('#f5f1fb', '#eae4f6', 'dk0') + `<defs>${rg('dk3', '#ffffff', '#f3e5f5')}</defs>`
  + `<rect x="14" y="8" width="192" height="222" rx="22" fill="#fff" stroke="#e1d5ee" stroke-width="3"/>` + place('servier-nosova-dutina.svg', 418.205, 498.595, 110, 14, 210).src
  + pulse(360, 360, pl.src, '1 1;1.035 1.05;1 1', 4)
  + `<path d="${dome(540, 590)}" stroke="#c62828" stroke-width="10" fill="none" stroke-linecap="round"><animate attributeName="d" values="${dome(540, 590)};${dome(568, 598)};${dome(540, 590)}" dur="4s" repeatCount="indefinite"/></path>`
  + `<g fill="#42a5f5" stroke="#fff" stroke-width="2">${[0, 1, 2].map(i => `<circle r="6"><animateMotion path="${air}" dur="4s" begin="${i * 0.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.1;.45;.5;1" dur="4s" begin="${i * 0.4}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
  + `<path d="M476 440L752 370" stroke="#ab47bc" stroke-width="3" stroke-dasharray="8 8"/><circle cx="462" cy="444" r="14" fill="none" stroke="#ab47bc" stroke-width="3"/>`
  + T(920, 330, `<circle r="170" fill="url(#dk3)" stroke="#ce93d8" stroke-width="6"/><g>${[[-50, -40, 46], [30, -60, 44], [60, 20, 46], [-20, 40, 48], [-80, 30, 34]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#f8bbd0" stroke="#e57397" stroke-width="4"/><circle cx="${x - q * 0.3}" cy="${y - q * 0.3}" r="${q * 0.25}" fill="#fff" opacity=".5"/>`).join('')}</g>`
    + `<path d="M-150 90Q-60 140 20 110T160 60" stroke="#e53935" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-150 120Q-60 170 20 140T160 92" stroke="#5c6bc0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-20 -150v60" stroke="#b0bec5" stroke-width="18" stroke-linecap="round"/>`
    + `<g>${[0, 1, 2].map(i => `<circle r="9" fill="#42a5f5" stroke="#fff" stroke-width="2"><animateMotion path="M-20 -140L-10 -20L0 110" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle><circle r="9" fill="#8d6e63" stroke="#fff" stroke-width="2"><animateMotion path="M40 140L30 0L20 -140" dur="3s" begin="${i + 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`);
const [nx, ny] = nose(240, 300), [px, py] = pl.at(175, 120), [lx, ly] = pl.at(250, 200);

/* ---------- Krvný obeh ---------- */
const sp = place('servier-srdce-pluca.svg', 427.994, 520.819, 600, 10, 430);
const [hx, hy] = sp.at(215, 350), [ux, uy] = sp.at(60, 380);
const red = 'M660 392Q712 420 712 470V540', blue = 'M488 540V470Q488 420 540 392';
const icon = (f, w, h, cx, cy, H) => place(f, w, h, cx, cy - H / 2, H).src;
const obehBase = sky('#f7f3fb', '#efe8f7', 'ok0')
  + pulse(hx, hy, sp.src, '1;1.018;1;1', 1)
  + `<g fill="none" stroke-linecap="round" stroke-width="14"><path d="${red}" stroke="#d32f2f"/><path d="${blue}" stroke="#3f5fb8"/></g>`
  + flow(red, '#ffcdd2', 4, 3, 5) + flow(blue, '#c5d3f5', 4, 3, 5)
  + `<rect x="440" y="532" width="320" height="100" rx="22" fill="#fff" stroke="#e1d5ee" stroke-width="3"/>`
  + icon('servier-mozog.svg', 346.696, 244.951, 515, 582, 62) + icon('servier-pecen.svg', 329.235, 275.225, 600, 582, 66) + icon('servier-crevo.svg', 374.513, 378.331, 690, 582, 80)
  + T(150, 210, panel(-100, -70, 200, 150) + `<circle cx="-30" cy="0" r="26" fill="#d93a3a"/><circle cx="-38" cy="-8" r="8" fill="#fff" opacity=".4"/><circle cx="36" cy="0" r="26" fill="#4f6fc4"/><circle cx="28" cy="-8" r="8" fill="#fff" opacity=".4"/>`)
  + T(1050, 210, panel(-100, -70, 200, 150) + `<g fill="#e53935">${[[-40, -20], [0, -30], [40, -20], [-20, 20], [20, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="13"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="#b71c1c" opacity=".6"/>`).join('')}</g>`);

/* ---------- Ucho a sluch ---------- */
const uc = place('servier-ucho.svg', 545.386, 451.2, 560, 20, 600);
const [, cy] = uc.at(0, 250), [bx] = uc.at(322, 0);
const wave = i => `<path d="M0 -34Q16 0 0 34" stroke="#7e57c2" stroke-width="5" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="80 ${cy};${bx - 14} ${cy}" dur="2.400s" begin="-${i * 0.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="2.400s" begin="-${i * 0.8}s" repeatCount="indefinite"/></path>`;
const nerve = (() => { const [a, b] = uc.at(415, 215), [c, d] = uc.at(470, 190), [e, f] = uc.at(540, 168); return `M${a} ${b}Q${c} ${d} ${e} ${f}`; })();
const uchoBase = sky('#fdf6f2', '#f8ebe4', 'uk0') + uc.src + [0, 1, 2].map(wave).join('')
  + flow(nerve, '#ffeb3b', 3, 1.500, 5, ' stroke="#f57f17" stroke-width="2"');
const u = (n, x, y, xe, ye, sd) => { const [a, b] = uc.at(x, y); return L(n, a, b, xe, ye, sd); };

/* ---------- Kostra a svaly ---------- */
// celá kostra: Mariana Ruiz Villarreal (LadyofHats), voľné dielo; ruka v priblížení z tej istej kresby
const ks = place('kostra-ladyofhats.svg', 435.687, 841.89, 900, 10, 620);
const arm = f => asset(f).replace('<svg ', '<svg x="180" y="-274" width="871" height="1684" ');
const EL = '340 336';
const bic = ['M415 95C458 194 453 280 400 352C417 269 422 183 415 95Z', 'M415 95C470 177 454 238 366 280C396 222 412 161 415 95Z'];
const tri = ['M385 90C311 155 290 235 322 330C333 247 354 167 385 90Z', 'M385 90C335 162 314 242 322 330C335 248 356 168 385 90Z'];
const mus = (d, c) => `<path d="${d[0]}" fill="url(#kk1)" stroke="#8e2a1f" stroke-width="3" opacity=".9"><animate attributeName="d" values="${d[0]};${d[1]};${d[0]}" keyTimes="0;.5;1" dur="4s" repeatCount="indefinite"/></path>`;
const kostraBase = sky('#fbf7ef', '#f3ecdd', 'kk0') + `<defs>${rg('kk1', '#e57368', '#a93226')}</defs>`
  + `<rect x="200" y="18" width="500" height="604" rx="26" fill="#fff" stroke="#eadfca" stroke-width="3"/>`
  + `<path d="M700 200L801 192" stroke="#b08d57" stroke-width="3" stroke-dasharray="8 8"/><circle cx="813" cy="190" r="12" fill="none" stroke="#b08d57" stroke-width="3"/>`
  + ks.src + mus(tri) + arm('kostra-rameno.svg')
  + `<g><animateTransform attributeName="transform" type="rotate" values="-60 ${EL};-140 ${EL};-60 ${EL}" keyTimes="0;.5;1" dur="4s" repeatCount="indefinite"/>${arm('kostra-predlaktie.svg')}</g>` + mus(bic);
const k = (n, x, y, xe, ye) => { const [a, b] = ks.at(x, y); return L(n, a, b, xe, ye); };

/* ---------- Oko a zrak ---------- */
const ok = place('servier-oko.svg', 377.348, 328.932, 600, 80, 480);
const [lx1, ly1] = ok.at(66, 128), [lx2, ly2] = ok.at(66, 205), [fx, fy] = ok.at(298, 182);
const ray = (x0, y0, x1, y1, i) => `<path d="M${x0} ${y0}L${x1} ${y1}L${fx} ${fy}" stroke="#ffca28" stroke-width="5" fill="none" stroke-dasharray="14 10" opacity=".9"><animate attributeName="stroke-dashoffset" values="48;0" dur="1s" repeatCount="indefinite"/></path>`;
const optic = (() => { const [a, b] = ok.at(305, 188), [c, d] = ok.at(377, 200); return `M${a} ${b}L${c} ${d}`; })();
const okoBase = sky('#f4f8fc', '#e8f0f8', 'ok1')
  + `<g transform="translate(110 323)"><circle r="44" fill="#fff59d" opacity=".6"><animate attributeName="r" values="40;50;40" dur="2s" repeatCount="indefinite"/></circle><path d="M-16 -22h32l-6 34h-20z" fill="#fff8e1" stroke="#f9a825" stroke-width="4"/><circle cy="-30" r="18" fill="#ffee58" stroke="#f9a825" stroke-width="4"/></g>`
  + ok.src + ray(150, 300, lx1, ly1, 0) + ray(150, 346, lx2, ly2, 1)
  + flow(optic, '#ffeb3b', 3, 1.200, 5, ' stroke="#f57f17" stroke-width="2"');
const o = (n, x, y, xe, ye, sd) => { const [a, b] = ok.at(x, y); return L(n, a, b, xe, ye, sd); };

/* ---------- Nervová sústava ---------- */
const mz = place('servier-mozog-2.svg', 391.03, 398.362, 560, 20, 600);
const spine = (() => { const [a, b] = mz.at(205, 250), [c, d] = mz.at(195, 392); return `M${a} ${b}L${c} ${d}`; })();
const neuron = `<rect x="880" y="30" width="300" height="180" rx="24" fill="#fff" stroke="#e1d5ee" stroke-width="3"/>`
  + `<g stroke="#8e6bbf" stroke-width="5" fill="none" stroke-linecap="round"><path d="M940 120l-30 -30M940 120l-36 6M940 120l-14 40M950 104l6 -40M960 126l20 40"/><path d="M960 120H1130"/><path d="M1130 120l26 -24M1130 120l30 4M1130 120l22 28"/></g>`
  + `<circle cx="945" cy="118" r="22" fill="#b39ddb" stroke="#7e57c2" stroke-width="4"/><circle cx="945" cy="118" r="8" fill="#5e35b1"/>`
  + [990, 1030, 1070, 1110].map(x => `<rect x="${x - 14}" y="110" width="28" height="20" rx="10" fill="#ede7f6" stroke="#9575cd" stroke-width="3"/>`).join('')
  + flow('M968 120H1128', '#ffeb3b', 2, 1.500, 7, ' stroke="#f57f17" stroke-width="2"');
const nervBase = sky('#f8f4fb', '#efe8f6', 'nv0') + mz.src + flow(spine, '#ffeb3b', 4, 2, 6, ' stroke="#f57f17" stroke-width="2"') + neuron;
const m = (n, x, y, xe, ye, sd) => { const [a, b] = mz.at(x, y); return L(n, a, b, xe, ye, sd); };

/* ---------- Vylučovacia sústava ---------- */
const obL = place('servier-oblicka.svg', 270.652, 482.154, 427, 30, 260);
const obR = { src: `<g transform="translate(1200 0) scale(-1 1)">${obL.src.replace(/srvOb/g, 'srvOc')}</g>` };
const me = place('servier-mechur.svg', 306.973, 496.441, 600, 330, 300);
const ureR = 'M722 286C722 312 690 312 651 336', ureL = 'M478 286C478 312 510 312 549 336';
const vylBase = sky('#fbf6f2', '#f3ebe4', 'vy0')
  + `<g fill="none" stroke-linecap="round"><path d="M588 0V330" stroke="#d32f2f" stroke-width="16"/><path d="M614 0V330" stroke="#3f5fb8" stroke-width="16"/><path d="M588 140C650 140 700 140 744 148" stroke="#d32f2f" stroke-width="9"/><path d="M588 140C540 140 500 140 456 148" stroke="#d32f2f" stroke-width="9"/><path d="M614 168C660 168 700 166 744 160" stroke="#3f5fb8" stroke-width="9"/><path d="M614 168C560 168 500 166 456 160" stroke="#3f5fb8" stroke-width="9"/></g>`
  + flow('M588 140C650 140 700 140 744 148', '#ffcdd2', 3, 2, 5) + flow('M588 140C540 140 500 140 456 148', '#ffcdd2', 3, 2, 5)
  + obL.src + obR.src + `<g fill="none" stroke="#e0a24a" stroke-width="9" stroke-linecap="round"><path d="${ureR}"/><path d="${ureL}"/></g>` + me.src
  + flow(ureR, '#fff59d', 3, 2.400, 5, ' stroke="#f9a825" stroke-width="2"') + flow(ureL, '#fff59d', 3, 2.400, 5, ' stroke="#f9a825" stroke-width="2"');

export default {
  'vylucovacia-sustava': scene(vylBase, [L('Oblička', 798, 138, 960, 90), L('Obličková tepna', 690, 141, 960, 210), L('Močovod', 697, 309, 960, 330), L('Močový mechúr', 600, 470, 260, 450, -1), L('Močová rúra', 600, 612, 260, 590, -1)], CREDIT),
  'oko-zrak': scene(okoBase, [o('Rohovka', 18, 150, 290, 120, -1), o('Dúhovka', 44, 222, 290, 560, -1), o('Šošovka', 68, 165, 930, 90), o('Sklovec', 160, 120, 930, 200), o('Sietnica', 290, 120, 930, 300), o('Zrakový nerv', 350, 205, 930, 440)], CREDIT),
  'nervova-sustava': scene(nervBase, [m('Veľký mozog', 150, 90, 230, 110, -1), m('Mozoček', 160, 285, 230, 450, -1), m('Mozgový kmeň', 210, 290, 890, 420), m('Miecha', 196, 380, 890, 560), ['', 'Neurón', pct(1030, 245)]], CREDIT),
  'kostra-svaly': scene(kostraBase, [L('Dvojhlavý sval', 440, 215, 190, 150, -1), L('Trojhlavý sval', 322, 210, 190, 250, -1), L('Lakťový kĺb', 335, 335, 190, 380, -1), k('Lebka', 203, 55, 1075, 50), k('Hrudník', 245, 215, 1075, 170), k('Chrbtica', 203, 320, 1075, 300)], 'Kostra: Mariana Ruiz Villarreal (LadyofHats), voľné dielo, upravené'),
  travenie: scene(travBase, [p('Ústna dutina', 45, 117, 800, 140), p('Pažerák', 80.5, 220, 800, 250), p('Pečeň', 16, 318, 400, 350, -1), p('Žalúdok', 112, 352, 800, 400), p('Hrubé črevo', 12, 470, 400, 520, -1), p('Tenké črevo', 75, 466, 800, 560)],
    CREDIT),
  'dychacia-sustava': scene(dychBase, [L('Nosová dutina', nx, ny, 590, 60), L('Priedušnica', px, py, 600, 200), L('Pľúca', lx, ly, 600, 290), L('Bránica', 462, 572, 600, 480), ['', 'Pľúcny mechúrik', pct(920, 140)]], CREDIT),
  'ucho-sluch': scene(uchoBase, [u('Ušnica', 40, 200, 185, 120, -1), u('Zvukovod', 200, 250, 185, 470, -1), u('Polkruhovité kanáliky', 385, 165, 950, 70), u('Sluchový nerv', 480, 185, 950, 160), u('Sluchové kostičky', 398, 212, 950, 245), u('Slimák', 450, 232, 950, 330), u('Bubienok', 322, 250, 950, 420), u('Eustachova trubica', 440, 375, 950, 520)], CREDIT),
  'krvny-obeh': scene(obehBase, [L('Pľúca', ux, uy, 380, 300, -1), L('Krv s málom kyslíka', 488, 480, 380, 470, -1), L('Srdce', hx, hy, 840, 320), L('Okysličená krv', 712, 480, 840, 450), L('Orgány tela', 760, 590, 840, 590)], CREDIT),
};
