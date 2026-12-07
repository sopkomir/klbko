// Ľudské telo v štýle atlasu (7. 12. 2026): jedna postava so správnymi pomermi (hlava, krk, ramená, ruky, pás, boky),
// do ktorej sa kreslia orgány. Súradnice postavy: stred tela x = 0, temeno hlavy y ≈ 14, stehná pokračujú pod y = 640.
// Popisky stoja mimo tela a s orgánom ich spája čiarkovaná čiara (popiska sa nehýbe, nič pod ňou sa neposúva).
import { svg, T, sky, lg, rg, flow, panel } from './sceny-pomocne.mjs';

const SKIN = '#f7d7c1', SKIN2 = '#e9b99b', LINE = '#c98f70', HAIR = '#5b3a29';
// hladká krivka cez body (Catmull-Rom → Bézier)
const smooth = (pts, close = false) => {
  const P = close ? [pts.at(-1), ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts.at(-1)];
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1.map(Math.round).join(' ')} ${c2.map(Math.round).join(' ')} ${p2.join(' ')}`;
  }
  return d + (close ? 'Z' : '');
};
const mirror = pts => pts.map(([x, y]) => [-x, y]);
// pravá polovica obrysu trupu od krku po stehno (šikmé plecia, hrudník, pás, boky)
const RIGHT = [[24, 146], [28, 170], [52, 182], [96, 190], [132, 198], [152, 214], [158, 240], [150, 266], [140, 282], [137, 320], [129, 364], [116, 408], [113, 440], [121, 480], [129, 530], [129, 590], [122, 660]];
const trunk = smooth([...RIGHT, [16, 660], [7, 604], [0, 590], [-7, 604], [-16, 660], ...mirror(RIGHT).reverse()], true);
// ruka: ramenný sval, biceps, lakeť, predlaktie, zápästie
const armR = smooth([[138, 200], [160, 212], [172, 240], [172, 290], [176, 340], [178, 392], [186, 440], [189, 496], [184, 542], [164, 546], [160, 500], [154, 440], [151, 396], [147, 350], [142, 300], [140, 270]], true);
const handR = `<path d="${smooth([[163, 540], [185, 542], [193, 570], [193, 600], [186, 618], [176, 620], [167, 606], [161, 578]], true)}"/><path d="${smooth([[165, 562], [153, 574], [151, 594], [158, 596], [166, 584]])}"/><path d="M178 602v14M185 598v14M171 604v12" fill="none" stroke-width="2" opacity=".6"/>`;
const headP = smooth([[0, 14], [38, 22], [54, 56], [55, 92], [46, 122], [26, 142], [0, 150], [-26, 142], [-46, 122], [-55, 92], [-54, 56], [-38, 22]], true);
const eye = x => `<path d="M${x - 11} 82Q${x} 72 ${x + 11} 82Q${x} 89 ${x - 11} 82z" fill="#fff" stroke="#8a5a44" stroke-width="1.5"/><circle cx="${x}" cy="81" r="4.6" fill="#5a3b2a"/><circle cx="${x}" cy="81" r="2.2" fill="#1d130e"/><circle cx="${x + 1.5}" cy="79.5" r="1.2" fill="#fff"/>`;

/** Postava. o.face = tvár, o.organs = vnútro (kreslí sa nad kožu, pod obrys), o.over = nad všetkým. */
export const body = (id, o = {}) => {
  const g = `<defs>${lg(id + 's', SKIN, SKIN2)}<radialGradient id="${id}h" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#fbe5d6"/><stop offset="1" stop-color="${SKIN2}"/></radialGradient>`
    + `<linearGradient id="${id}e" x1="0" x2="1"><stop offset="0" stop-color="#b9785a" stop-opacity=".38"/><stop offset=".22" stop-color="#b9785a" stop-opacity="0"/><stop offset=".78" stop-color="#b9785a" stop-opacity="0"/><stop offset="1" stop-color="#b9785a" stop-opacity=".38"/></linearGradient></defs>`;
  const skin = `fill="url(#${id}s)" stroke="${LINE}" stroke-width="2.600" stroke-linejoin="round"`;
  const armShade = `<path d="${armR}" fill="url(#${id}e)" stroke="none"/>`;
  const arms = `<g ${skin}><path d="${armR}"/><path d="${armR}" transform="scale(-1 1)"/><g>${handR}</g><g transform="scale(-1 1)">${handR}</g></g>${armShade}<g transform="scale(-1 1)">${armShade}</g>`
    + `<g stroke="${LINE}" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"><path d="M158 392q8 6 20 2M-158 392q-8 6 -20 2"/><path d="M146 250q10 16 24 18M-146 250q-10 16 -24 18"/></g>`;
  const neck = `<path d="M-25 118V172Q0 186 25 172V118z" fill="url(#${id}s)"/><path d="M-25 130Q-14 160 -6 182M25 130Q14 160 6 182" stroke="${LINE}" stroke-width="2" fill="none" opacity=".35"/><path d="M-25 124Q0 150 25 124V138Q0 160 -25 138z" fill="${SKIN2}" opacity=".8"/>`;
  const head = `<g><path d="M-52 74q-14 -4 -14 14q2 18 16 20z" fill="${SKIN2}" stroke="${LINE}" stroke-width="2.600"/><path d="M52 74q14 -4 14 14q-2 18 -16 20z" fill="${SKIN2}" stroke="${LINE}" stroke-width="2.600"/>`
    + `<path d="${headP}" fill="url(#${id}h)" stroke="${LINE}" stroke-width="2.600"/>`
    + `<path d="M-55 78Q-64 18 -8 10Q46 4 58 50Q60 66 55 80Q50 50 34 40Q10 48 -22 36Q-44 44 -55 78z" fill="${o.hair || HAIR}"/><path d="M-30 30Q0 20 34 34" stroke="#7a5038" stroke-width="3" fill="none" opacity=".6"/>`
    + (o.face === false ? '' : eye(-20) + eye(20)
      + `<path d="M-31 68q10 -6 21 -3M10 65q11 -3 21 3" stroke="#6b4430" stroke-width="3.400" fill="none" stroke-linecap="round"/>`
      + `<path d="M-1 84Q-5 100 -7 106Q0 110 7 106" stroke="${LINE}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`
      + `<path d="M-13 121Q0 117 13 121Q0 128 -13 121z" fill="#c9716a"/><path d="M-13 121Q0 124 13 121" stroke="#9e4f4a" stroke-width="1.600" fill="none"/>`
      + `<ellipse cx="-33" cy="104" rx="9" ry="6" fill="#f0a49a" opacity=".35"/><ellipse cx="33" cy="104" rx="9" ry="6" fill="#f0a49a" opacity=".35"/>`) + '</g>';
  const marks = `<g stroke="${LINE}" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".42"><path d="M-12 194Q-56 186 -104 200M12 194Q56 186 104 200"/><path d="M-100 268Q-60 300 -8 284M100 268Q60 300 8 284"/><path d="M0 300V420" opacity=".5"/><path d="M-3 446q3 6 6 0" stroke-width="3"/><path d="M-116 470Q-64 520 -8 588M116 470Q64 520 8 588" opacity=".6"/></g>`;
  return g + arms + `<path d="${trunk}" ${skin}/><path d="${trunk}" fill="url(#${id}e)"/>` + neck + marks + head + (o.organs || '') + `<path d="${trunk}" fill="none" stroke="${LINE}" stroke-width="2.600"/>` + (o.over || '');
};

// čiarkovaná spojnica od orgánu k popiske (súradnice plátna)
const lead = (x1, y1, x2, y2, c = '#6d5a8e') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2.500" stroke-dasharray="6 6" fill="none"/><circle cx="${x1}" cy="${y1}" r="5.500" fill="#fff" stroke="${c}" stroke-width="3"/>`;
const half = t => Math.round(t.length * 4.1 + 24); // polovica šírky popisky v px plátna
const L = (name, x1, y1, xe, ye, side = 1) => { const cx = xe + side * half(name); return [lead(x1, y1, xe, ye), name, pct(cx, ye)]; };
const scene = (base, labels) => ({ svg: svg(base + labels.map(l => l[0]).join('')), pts: Object.fromEntries(labels.map(l => [l[1], l[2]])) });
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];

/* ---------- orgány v súradniciach postavy ---------- */
const lungPath = side => { const s = side; const p = [[-16 * s, 222], [-52 * s, 204], [-86 * s, 250], [-104 * s, 320], [-104 * s, 386], [-60 * s, 398], [-20 * s, 386], [-12 * s, 300]];
  if (s < 0) p.splice(6, 2, [-36 * s, 380], [-46 * s, 350], [-22 * s, 330], [-12 * s, 280]); return smooth(p, true); };
const lungs = (fill, line) => [1, -1].map(s => `<path d="${lungPath(s)}" fill="${fill}" stroke="${line}" stroke-width="3"/><g stroke="${line}" stroke-width="2.500" fill="none" opacity=".5"><path d="M${-30 * s} 280Q${-62 * s} 300 ${-80 * s} 350M${-26 * s} 300Q${-48 * s} 340 ${-50 * s} 380"/></g>`).join('');
const trachea = `<path d="M0 150V268" stroke="#b0bec5" stroke-width="20" stroke-linecap="round"/><path d="M0 156V266" stroke="#eceff1" stroke-width="20" stroke-dasharray="4 8"/><path d="M0 266Q-18 282 -42 296M0 266Q18 282 42 296" stroke="#b0bec5" stroke-width="13" fill="none" stroke-linecap="round"/>`
  + `<path d="M-42 296Q-60 320 -72 352M-42 296Q-38 330 -46 368M42 296Q60 320 72 352M42 296Q38 330 46 368" stroke="#b0bec5" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const heartP = 'M0 44C-34 22 -56 0 -50 -24C-44 -44 -18 -48 -4 -32Q0 -28 0 -28Q0 -28 4 -32C18 -48 44 -44 50 -24C56 0 34 22 0 44Z';
const heart = (id, x = 22, y = 330, k = 1) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${k})"><g><animateTransform attributeName="transform" type="scale" values="1;1.08;1;1" keyTimes="0;.15;.35;1" dur="1s" repeatCount="indefinite"/><path d="${heartP}" fill="url(#${id})" stroke="#8e1b1b" stroke-width="3"/><path d="M-50 -24C-44 -44 -18 -48 -4 -32Q0 -28 0 -28V44C-34 22 -56 0 -50 -24Z" fill="#5c7bd0" opacity=".85"/><path d="M-30 -30q-10 6 -12 18" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/></g></g>`;

/* ---------- Dýchacia sústava ---------- */
const BX = 330; // stred postavy
const dychBase = (sky('#f5f1fb', '#eae4f6', 'dt0') + `<defs>${rg('dt1', '#fbc8da', '#e57397')}${rg('dt3', '#ffffff', '#f3e5f5')}</defs>`
  + T(BX, 0, body('dtb', { organs: `<path d="M-30 86q-4 -22 22 -24q24 2 22 22q-10 14 -22 14q-14 -2 -22 -12z" fill="#f2a7a7" opacity=".9"/>` + trachea
    + `<g><animateTransform attributeName="transform" type="scale" values="1 1;1.05 1.05;1 1" dur="4s" repeatCount="indefinite" additive="sum"/>${lungs('url(#dt1)', '#c95f84')}</g>`
    + `<path d="M-112 404Q0 352 112 404" stroke="#c62828" stroke-width="11" fill="none" stroke-linecap="round"><animate attributeName="d" values="M-112 404Q0 352 112 404;M-112 412Q0 392 112 412;M-112 404Q0 352 112 404" dur="4s" repeatCount="indefinite"/></path>`
    + `<g fill="#64b5f6">${[0, 1, 2].map(i => `<circle r="5"><animateMotion path="M0 74V150L0 260" dur="4s" begin="${i * 0.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.1;.45;.5;1" dur="4s" begin="${i * 0.4}s" repeatCount="indefinite"/></circle>`).join('')}</g>` }))
  + `<path d="M${BX + 70} 350L752 350" stroke="#ab47bc" stroke-width="3" stroke-dasharray="8 8"/><circle cx="${BX + 70}" cy="350" r="14" fill="none" stroke="#ab47bc" stroke-width="3"/>`
  + T(920, 330, `<circle r="170" fill="url(#dt3)" stroke="#ce93d8" stroke-width="6"/><g>${[[-50, -40, 46], [30, -60, 44], [60, 20, 46], [-20, 40, 48], [-80, 30, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f8bbd0" stroke="#e57397" stroke-width="4"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.25}" fill="#fff" opacity=".5"/>`).join('')}</g>`
    + `<path d="M-150 90Q-60 140 20 110T160 60" stroke="#e53935" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-150 120Q-60 170 20 140T160 92" stroke="#5c6bc0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-20 -150v60" stroke="#b0bec5" stroke-width="18" stroke-linecap="round"/>`
    + `<g>${[0, 1, 2].map(i => `<circle r="9" fill="#42a5f5" stroke="#fff" stroke-width="2"><animateMotion path="M-20 -140L-10 -20L0 110" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle><circle r="9" fill="#8d6e63" stroke="#fff" stroke-width="2"><animateMotion path="M40 140L30 0L20 -140" dur="3s" begin="${i + 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`));

/* ---------- Tráviaca sústava ---------- */
const TX = 600;
const liver = `<path d="M-108 412Q-110 392 -80 388Q-10 384 34 398Q44 412 20 424Q-30 452 -92 450Q-110 440 -108 412z" fill="#9c4a3c" stroke="#6d2f25" stroke-width="3"/><path d="M-90 410Q-40 404 10 410" stroke="#c46b5a" stroke-width="4" fill="none" opacity=".6"/>`;
const stomach = `<path d="M18 398Q30 382 56 388Q96 398 92 436Q88 470 52 476Q22 478 10 462Q2 452 18 448Q40 450 46 436Q48 418 28 414Q16 412 18 398z" fill="#f48fb1" stroke="#c2185b" stroke-width="3"/>`;
const colonD = 'M-80 560V492Q-80 476 -64 476H64Q80 476 80 492V560Q80 580 56 584';
const colon = `<path d="${colonD}" stroke="#b5835a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${colonD}" stroke="#d9a57a" stroke-width="12" fill="none" stroke-dasharray="10 8" stroke-linecap="round"/>`;
const smallD = 'M-52 504Q-20 494 0 504T52 504Q60 516 44 522Q20 530 0 522T-44 522Q-60 532 -48 544Q-20 552 0 544T48 544Q60 556 40 564Q10 570 -20 564';
const small = `<path d="${smallD}" stroke="#e9a0a6" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${smallD}" stroke="#c96b77" stroke-width="3" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>`;
const esoD = 'M0 116Q-2 140 0 160V380Q2 398 20 404';
const travBase = (sky('#fff4ea', '#ffe9d6', 'tt0') + `<circle cx="1040" cy="120" r="200" fill="#fff" opacity=".45"/><circle cx="140" cy="560" r="170" fill="#fff" opacity=".4"/>`
  + T(TX, 0, body('ttb', { organs: `<path d="${esoD}" stroke="#ef9a9a" stroke-width="13" fill="none" stroke-linecap="round"/>` + colon + small + liver + stomach
    + `<circle r="8" fill="#8d6e63" stroke="#fff" stroke-width="2"><animateMotion path="${esoD}" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="3s" repeatCount="indefinite"/></circle>`
    + flow(smallD, '#fff3e0', 4, 6, 4) + flow(colonD, '#fbe3c8', 3, 7, 5) }))
  + T(170, 220, panel(-110, -80, 220, 160) + `<ellipse cx="0" cy="22" rx="80" ry="22" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/><path d="M-50 14q10 -40 50 -40q40 0 50 40z" fill="#ffcc80" stroke="#e0a050" stroke-width="3"/><circle cx="-10" cy="-6" r="14" fill="#e53935"/><path d="M14 -10q14 -14 28 0" stroke="#43a047" stroke-width="8" fill="none" stroke-linecap="round"/>`)
  + T(1040, 330, panel(-80, -100, 160, 200) + `<path d="M-34 -60h68l-8 130h-52z" fill="#e3f2fd" stroke="#90caf9" stroke-width="4"/><path d="M-30 -20h60l-6 86h-48z" fill="#64b5f6" opacity=".8"/>`));

/* ---------- Krvný obeh ---------- */
const KX = 600;
// cesty krvi v súradniciach postavy
const A = { pulmOut: 'M14 300Q30 250 70 262Q90 270 84 300', pulmBack: 'M-84 300Q-90 268 -66 262Q-32 252 -10 296', aortaUp: 'M30 300Q34 240 20 200Q10 170 18 120', aortaDown: 'M34 330Q44 380 40 440L36 540Q34 580 60 620', veinUp: 'M-50 620Q-30 580 -32 540L-30 440Q-28 380 -20 352', veinHead: 'M-18 120Q-10 170 -16 220Q-20 260 -14 300' };
const blood = `<g fill="none" stroke-linecap="round" stroke-width="12"><path d="${A.aortaUp}" stroke="#d32f2f"/><path d="${A.aortaDown}" stroke="#d32f2f"/><path d="${A.pulmBack}" stroke="#d32f2f"/><path d="${A.veinUp}" stroke="#3f5fb8"/><path d="${A.veinHead}" stroke="#3f5fb8"/><path d="${A.pulmOut}" stroke="#3f5fb8"/></g>`
  + `<g fill="none" stroke-width="3" opacity=".55"><path d="M-46 586q20 -14 46 0t46 0" stroke="#e57373"/><path d="M-40 600q20 10 40 0t40 0" stroke="#7986cb"/><path d="M-20 104q10 -8 20 0t20 0" stroke="#e57373"/></g>`
  + flow(A.aortaUp, '#ffcdd2', 2, 2.4, 4) + flow(A.aortaDown, '#ffcdd2', 4, 3.6, 4) + flow(A.pulmBack, '#ffcdd2', 2, 2, 4) + flow(A.veinUp, '#c5d3f5', 4, 3.6, 4) + flow(A.veinHead, '#c5d3f5', 2, 2.4, 4) + flow(A.pulmOut, '#c5d3f5', 2, 2, 4);
const obehBase = (sky('#f7f3fb', '#efe8f7', 'ob0') + `<defs>${rg('ob1', '#ef5350', '#b71c1c')}${rg('ob2', '#fde1ea', '#f4a8c0')}</defs>`
  + T(KX, 0, body('obb', { organs: `<g opacity=".8">${lungs('url(#ob2)', '#d9708f')}</g>` + blood + heart('ob1', 6, 326, 1.05) }))
  + T(150, 210, panel(-100, -70, 200, 150) + `<circle cx="-30" cy="0" r="26" fill="#d93a3a"/><circle cx="-38" cy="-8" r="8" fill="#fff" opacity=".4"/><circle cx="36" cy="0" r="26" fill="#4f6fc4"/><circle cx="28" cy="-8" r="8" fill="#fff" opacity=".4"/>`)
  + T(1050, 210, panel(-100, -70, 200, 150) + `<g fill="#e53935">${[[-40, -20], [0, -30], [40, -20], [-20, 20], [20, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="13"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="#b71c1c" opacity=".6"/>`).join('')}</g>`));

export default {
  'dychacia-sustava': scene(dychBase, [L('Nosová dutina', BX, 74, 590, 74), L('Priedušnica', BX, 210, 590, 200), L('Pľúca', BX - 70, 320, 590, 280), L('Bránica', BX + 90, 404, 590, 440), ['', 'Pľúcny mechúrik', pct(920, 140)]]),
  travenie: scene(travBase, [L('Ústna dutina', TX, 114, 800, 110), L('Pažerák', TX, 260, 800, 250), L('Pečeň', TX - 70, 430, 400, 400, -1), L('Žalúdok', TX + 70, 440, 800, 420), L('Hrubé črevo', TX - 80, 520, 400, 520, -1), L('Tenké črevo', TX + 20, 540, 800, 570)]),
  'krvny-obeh': scene(obehBase, [L('Pľúca', KX - 80, 300, 420, 260, -1), L('Krv s málom kyslíka', KX - 30, 470, 420, 470, -1), L('Srdce', KX + 6, 330, 790, 330), L('Okysličená krv', KX + 38, 470, 790, 470), L('Orgány tela', KX, 596, 790, 590)]),
};
