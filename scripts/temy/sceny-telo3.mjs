// Moje telo, Zmysly, Prvá pomoc – prekreslené s ilustráciami Microsoft Fluent Emoji (MIT), 10. 12.
import { svg, sky, panel, num, lg } from './sceny-pomocne.mjs';
import { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const card = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
const arrow = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2}" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"><animate attributeName="stroke-dashoffset" values="32;0" dur="1s" repeatCount="indefinite"/></path><path d="M${x - 12} ${y2 - 10}L${x} ${y2 + 4}L${x + 12} ${y2 - 10}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ===== Zmysly: päť kariet – orgán a podnet ===== */
const ZM = [
  ['Zrak: oči', 'eye', '#e3f2fd', '#90caf9', '#1e88e5', [['rainbow', 10, 20, 170, 'pulse']]],
  ['Sluch: uši', 'ear_l', '#f3e5f5', '#ce93d8', '#8e24aa', [['musical_notes', -36, -10, 100, 'bob'], ['bell', 44, 20, 90, 'sway']]],
  ['Čuch: nos', 'nose_l', '#fce4ec', '#f48fb1', '#d81b60', [['rose', 0, 10, 140, 'sway']]],
  ['Chuť: jazyk', 'face_savoring_food', '#fff8e1', '#ffd54f', '#f9a825', [['cherries', -40, -6, 100, 'bob'], ['lemon', 46, 26, 86, 'bob']]],
  ['Hmat: koža', 'hand_with_fingers_splayed_l', '#e8f5e9', '#a5d6a7', '#43a047', [['teddy_bear', -40, 0, 110, 'bob'], ['cactus', 50, 4, 96, '']]],
];
let zm = sky('#fffaf2', '#fdf0e0', 'zq0');
const zpts = {};
ZM.forEach(([name, organ, bg, st, ac, stim], i) => {
  const cx = 124 + i * 238;
  zm += card(cx - 108, 40, 216, 560, bg, st);
  zm += F(organ, cx, 170, 150, { a: 'pulse', amp: 1.06, dur: 2.2, begin: i * 0.3 });
  zm += `<path d="M${cx} 340V268" stroke="${ac}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"><animate attributeName="stroke-dashoffset" values="0;32" dur="1s" repeatCount="indefinite"/></path><path d="M${cx - 12} 274L${cx} 260L${cx + 12} 274" stroke="${ac}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  stim.forEach(([n, dx, dy, w, a], j) => { zm += F(n, cx + dx, 450 + dy, w, { a, dur: 1.8 + j * 0.5, begin: i * 0.2 + j * 0.4, amp: a === 'sway' ? 7 : a === 'pulse' ? 1.08 : -8 }); });
  zpts[name] = pct(cx, 238);
});
// vôňa ruže stúpa k nosu
zm += `<g fill="none" stroke="#d81b60" stroke-width="4" stroke-linecap="round" opacity=".7">${[0, 1, 2].map(k => `<path d="M${626 + k * 18} 400q-12 -16 0 -32t0 -32"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${k * 0.5}s" repeatCount="indefinite"/></path>`).join('')}</g>`;
const zmysly = { svg: svg(zm), pts: zpts };

/* ===== Moje telo ===== */
let mt = sky('#fff8e6', '#fdf0c9', 'mq0') + `<rect y="575" width="1200" height="65" fill="#e8d5b0"/><path d="M0 575H1200" stroke="#d7bf93" stroke-width="4"/>`
  + `<ellipse cx="330" cy="582" rx="110" ry="14" fill="#000" opacity=".12"/>`
  + F('person_standing_l', 330, 318, 560, { a: 'bob', amp: -6, dur: 3 })
  // dve hygienické karty
  + card(640, 90, 250, 420, '#ffffff', '#d6e7f2') + card(920, 90, 250, 420, '#ffffff', '#d6e7f2')
  + F('hand_with_fingers_splayed_l', 765, 230, 150, { a: 'sway', amp: 8, dur: 1.2 })
  + F('soap', 720, 400, 110, { a: 'bob', amp: -6, dur: 1.6 }) + F('bubbles', 820, 380, 90, { a: 'bob', amp: -18, dur: 2.4 })
  + `<g fill="#4fa8e0">${[0, 1, 2].map(i => `<ellipse cx="${740 + i * 26}" cy="120" rx="5" ry="8"><animate attributeName="cy" values="110;170" dur=".8s" begin="${i * 0.27}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".8s" begin="${i * 0.27}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
  + F('tooth', 1045, 240, 150, { a: 'pulse', amp: 1.05, dur: 1.6 })
  + `<g fill="#fff59d" stroke="#fbc02d" stroke-width="2">${[[985, 175], [1110, 200], [1100, 300]].map(([x, y], i) => `<path d="M${x} ${y - 14}l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4l10 -4z"><animate attributeName="opacity" values="0;1;0" dur="1.4s" begin="${i * 0.45}s" repeatCount="indefinite"/></path>`).join('')}</g>`
  + F('toothbrush', 1045, 410, 130, { a: 'sway', amp: 14, dur: 0.6 });
const mojeTelo = { svg: svg(mt), pts: { Hlava: pct(330, 78), Trup: pct(330, 245), Ruky: pct(258, 300), Nohy: pct(310, 470), 'Umývanie rúk': pct(722, 400), 'Čistenie zubov': pct(1045, 410) } };

/* ===== Prvá pomoc ===== */
let pp = sky('#eef6ea', '#e2efd9', 'pq0') + `<path d="M0 500q300 -20 600 0t600 0V640H0z" fill="#9ccc65"/><path d="M0 540q400 -14 1200 0V640H0z" fill="#8bc34a"/>`
  + `<ellipse cx="600" cy="548" rx="230" ry="16" fill="#000" opacity=".12"/>`
  // záchranca kľačí za postihnutým a stláča hrudník
  + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 12;0 0" dur=".55s" repeatCount="indefinite"/>`
  + F('person_kneeling_l', 545, 386, 330)
  + `<path d="M572 324L606 386" stroke="#ff6a00" stroke-width="20" stroke-linecap="round"/><path d="M606 386L636 446" stroke="#f3cfb0" stroke-width="15" stroke-linecap="round"/>`
  + `<ellipse cx="640" cy="452" rx="20" ry="11" fill="#f3cfb0" stroke="#d9a47f" stroke-width="2"/></g>`
  // postihnutý leží na chrbte (hlava vpravo)
  + F('person_standing_l', 600, 498, 400, { rot: 90 })
  + `<g stroke="#ef5350" stroke-width="5" fill="none" stroke-linecap="round"><path d="M610 430l-20 -14M676 432l20 -16M650 414v-22"><animate attributeName="opacity" values="1;0;1" dur=".55s" repeatCount="indefinite"/></path></g>`
  // sanitka prichádza
  + `<g><animateTransform attributeName="transform" type="translate" values="260 0;0 0;0 0" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/>${F('ambulance', 1080, 520, 170, { flip: true })}</g>`
  // telefón 112
  + F('mobile_phone', 950, 170, 250, { a: 'sway', amp: 4, dur: 0.5 })
  + `<rect x="900" y="110" width="100" height="56" rx="10" fill="#ffffff"/>` + num('112', 910, 120, 20, 36, '#c62828', 6, 10)
  + `<g fill="none" stroke="#43a047" stroke-width="5" stroke-linecap="round">${[0, 1].map(k => `<path d="M${1060 + k * 18} ${120 - k * 10}q${22 + k * 10} ${40 + k * 10} 0 ${80 + k * 20}"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="${k * 0.3}s" repeatCount="indefinite"/></path>`).join('')}</g>`
  // rytmus 100–120 za minútu
  + card(800, 330, 300, 140, '#ffffff', '#cfe3c6')
  + `<path d="M815 410H870L886 360L906 450L924 390H950L966 354L986 446L1002 410H1085" stroke="#e53935" stroke-width="6" fill="none" stroke-linejoin="round" stroke-dasharray="520" stroke-dashoffset="520"><animate attributeName="stroke-dashoffset" values="520;0" dur="1.1s" repeatCount="indefinite"/></path>`
  + F('anatomical_heart', 1060, 330, 90, { a: 'pulse', amp: 1.15, dur: 0.55 });
const prvaPomoc = { svg: svg(pp), pts: { 'Postihnutý': pct(480, 505), 'Stláčanie hrudníka': pct(612, 392), 'Telefón': pct(950, 60), 'Rytmus': pct(960, 400) } };

export default { zmysly, 'moje-telo': mojeTelo, 'prva-pomoc': prvaPomoc };
