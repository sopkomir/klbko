// Scény dávky 14 (14. 12.): každá s vecnou animáciou, popísané predmety stoja na mieste.
import { svg, sky, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const mot = (path, dur, begin, body, rotate = '') => `<g><animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"${rotate ? ` rotate="${rotate}"` : ''}/>${body}</g>`;
const appear = (inner, dur, from, to = 0.95) => { from = +from; return `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${from};${Math.min(from + 0.03, to - 0.01).toFixed(3)};${to};1" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`; };
const note = (x, y, k, c = '#8a4fd3') => `<g opacity="0"><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 40} ${y - 160}" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.7;1" dur="3s" begin="${k}s" repeatCount="indefinite"/><ellipse cx="0" cy="0" rx="10" ry="7" fill="${c}" transform="rotate(-20)"/><path d="M9 -3V-38l14 6" stroke="${c}" stroke-width="4" fill="none"/></g>`;
const waves = (x, y, n = 3, c = '#3b6be0', dur = 1.800) => [...Array(n)].map((_, k) => `<path d="M${x} ${y - 30}q24 30 0 60" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;90 0" dur="${dur}s" begin="${k * dur / n}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${dur}s" begin="${k * dur / n}s" repeatCount="indefinite"/></path>`).join('');

const STAR = (x, y, w, o = {}) => { const r = w / 2, pts = [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; return (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); }).join('L'); const st = `<path d="M${pts}z" fill="#ffc107" stroke="#e09d00" stroke-width="3" stroke-linejoin="round"/>`; return o.a === 'pulse' ? `<g transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="scale" values="1;${o.amp || 1.15};1" dur="${o.dur || 1.200}s" repeatCount="indefinite"/><g transform="translate(${-x} ${-y})">${st}</g></g></g>` : st; };

/* 1 Hlas a spev */
const hlas = (() => {
  let b = sky('#2b2350', '#4a3b7a', 'hs0')
    + [0, 1, 2].map(k => `<path d="M${160 + k * 140} 0L${100 + k * 180} 560H${220 + k * 180}z" fill="#fff59d" opacity=".08"><animate attributeName="opacity" values=".05;.14;.05" dur="${3 + k}s" repeatCount="indefinite"/></path>`).join('')
    + `<rect y="520" width="1200" height="120" fill="#5d3a28"/><rect y="520" width="1200" height="12" fill="#3e2418"/>`
    + `<path d="M0 0H1200V40Q900 90 600 40Q300 90 0 40z" fill="#8e1b3c"/>`
    + F('singer_l', 270, 380, 260, { a: 'bob', amp: -4, dur: 1.2 }) + F('studio_microphone', 390, 470, 90)
    + [0, 1, 2, 3].map(k => note(400, 300, k * 0.75, ['#ffd54f', '#80deea', '#f48fb1', '#a5d6a7'][k])).join('')
    + waves(420, 320, 3, '#ffd54f', 1.6)
    // panel: cesta hlasu
    + panel(640, 60, 520, 470, '#fffaf3', '#e0d6c8')
    + F('lungs', 820, 360, 200, { a: 'pulse', amp: 1.1, dur: 3 })
    + `<path d="M720 470Q820 440 920 470" stroke="#e5376b" stroke-width="8" fill="none" stroke-linecap="round"><animate attributeName="d" values="M720 470Q820 440 920 470;M720 485Q820 500 920 485;M720 470Q820 440 920 470" dur="3s" repeatCount="indefinite"/></path>`
    + `<path d="M820 250V170" stroke="#90a4ae" stroke-width="18" stroke-linecap="round"/>`
    + `<g><path d="M806 175L818 140M834 175L822 140" stroke="#e5376b" stroke-width="5" stroke-linecap="round"><animate attributeName="d" values="M806 175L818 140M834 175L822 140;M808 175L819 140M832 175L821 140;M806 175L818 140M834 175L822 140" dur=".12s" repeatCount="indefinite"/></path></g>`
    + `<path d="M820 260V160" stroke="#64b5f6" stroke-width="5" stroke-dasharray="10 12"><animate attributeName="stroke-dashoffset" values="44;0" dur=".8s" repeatCount="indefinite"/></path>`
    + `<path d="M760 130Q820 70 880 130" stroke="#8a4fd3" stroke-width="6" fill="none"/>` + `<circle cx="820" cy="100" r="10" fill="#8a4fd3" opacity=".3"><animate attributeName="r" values="10;40;10" dur="1.600s" repeatCount="indefinite"/><animate attributeName="opacity" values=".4;0;.4" dur="1.600s" repeatCount="indefinite"/></circle>`
    + F('droplet', 1070, 440, 70, { a: 'bob', amp: -5, dur: 2 }) + `<rect x="1040" y="440" width="60" height="80" rx="10" fill="#bbdefb" opacity=".6"/>`;
  return sc(b, { 'Pľúca': [820, 360], 'Bránica': [820, 470], 'Hlasivky': [820, 160], 'Rezonancia': [820, 100], 'Speváčka': [270, 380], 'Voda': [1070, 470] });
})();

/* 2 Ľudový tanec */
const tanec = (() => {
  const orn = (x, y, c) => `<g transform="translate(${x} ${y})" fill="${c}"><circle r="8"/>${[0, 90, 180, 270].map(a => `<ellipse cx="0" cy="-16" rx="6" ry="10" transform="rotate(${a})"/>`).join('')}</g>`;
  let b = `<rect width="1200" height="640" fill="#fff3e0"/>` + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-120 0" dur="6s" repeatCount="indefinite"/>${[...Array(12)].map((_, i) => orn(60 + i * 120, 40, i % 2 ? '#c62828' : '#2e7d32')).join('')}</g>`
    + `<rect y="70" width="1200" height="8" fill="#c62828"/><rect y="460" width="1200" height="180" fill="#a1785a"/><path d="M0 460H1200" stroke="#8a6447" stroke-width="10"/>`
    // stopy krokov
    + [[420, 540], [470, 515], [520, 540], [570, 515], [620, 540], [670, 515]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="#ffd54f" opacity=".15"><animate attributeName="opacity" values=".15;.15;1;.15" keyTimes="0;${(i / 6).toFixed(2)};${(i / 6 + 0.08).toFixed(2)};1" dur="3s" repeatCount="indefinite"/></ellipse>`).join('')
    // pár tanečníkov
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;30 -6;60 0;30 -6;0 0" dur="3s" repeatCount="indefinite"/>${F('woman_dancing_l', 500, 330, 210)}${F('man_dancing_l', 640, 330, 210, { flip: true })}</g>`
    + `<path d="M470 450q90 -30 200 0" stroke="#c62828" stroke-width="6" fill="none" stroke-dasharray="6 10" opacity=".7"/>`
    // kapela
    + F('violin', 150, 300, 150, { a: 'sway', amp: 6, dur: .75 }) + F('accordion', 960, 330, 160, { a: 'pulse', amp: 1.08, dur: .75 })
    + `<g><animateTransform attributeName="transform" type="rotate" values="-3 1110 400;3 1110 400;-3 1110 400" dur=".75s" repeatCount="indefinite"/><path d="M1080 180q40 -20 50 30l-8 240h-44l-6 -240q0 -20 8 -30z" fill="#6d4c41" stroke="#3e2723" stroke-width="4"/><path d="M1105 180V430" stroke="#ffe0b2" stroke-width="3"/><path d="M1060 300h-30" stroke="#5d4037" stroke-width="5"/></g>`
    + [0, 1, 2].map(k => note(150, 230, k, '#c62828')).join('') + [0, 1].map(k => note(960, 240, k * 1.5 + .4, '#2e7d32')).join('')
    + `<g transform="translate(570 150)">${[0, 1, 2, 3, 4].map(k => `<path d="M${-60 + k * 30} 0l6 -14l6 14z" fill="#c62828"/>`).join('')}<path d="M-70 8H90" stroke="#2e7d32" stroke-width="4"/></g>`;
  return sc(b, { 'Tanečný pár': [570, 330], 'Prímáš': [150, 300], 'Heligónka': [960, 330], 'Basa': [1105, 320], 'Kroky': [545, 528], 'Kroj': [500, 400] });
})();

/* 3 Demokracia a voľby */
const demokracia = (() => {
  let b = sky('#e8f1fb', '#d6e6f7', 'dm0') + `<rect y="520" width="1200" height="120" fill="#c5cdd8"/>`
    // volebná miestnosť
    + panel(30, 60, 520, 470, '#fff', '#cfd8dc') + `<rect x="60" y="300" width="140" height="210" fill="#90a4ae"/><rect x="60" y="290" width="140" height="16" fill="#607d8b"/><path d="M80 306V500" stroke="#78909c" stroke-width="3"/>`
    + F('raising_hand_l', 130, 250, 110)
    + F('ballot_box_with_ballot', 380, 420, 190)
    + `<g><animateTransform attributeName="transform" type="translate" values="0 -160;0 -160;0 -40;0 -40" keyTimes="0;.2;.6;1" dur="3s" repeatCount="indefinite"/><g opacity="1"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.2;.55;.62;1" dur="3s" repeatCount="indefinite"/><rect x="360" y="270" width="44" height="30" rx="3" fill="#fff" stroke="#3b6be0" stroke-width="3"/><path d="M368 285l6 6l12 -12" stroke="#e5376b" stroke-width="3" fill="none"/></g></g>`
    // parlament s kreslami
    + panel(580, 60, 590, 300, '#fff', '#cfd8dc') + F('classical_building', 875, 150, 150)
    + (() => { let s = ''; let n = 0; for (let r = 0; r < 3; r++) { const R = 70 + r * 40, cnt = 9 + r * 4; for (let i = 0; i < cnt; i++) { const a = Math.PI * (i / (cnt - 1)), x = 875 - R * Math.cos(a), y = 330 - R * Math.sin(a) * 0.55; const c = ['#e5376b', '#3b6be0', '#12998a', '#ee7f1a', '#8a4fd3'][(i + r) % 5]; const t0 = (n * 0.02).toFixed(2); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#e0e0e0"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${t0};${(+t0 + .03).toFixed(2)};.95;1" dur="8s" repeatCount="indefinite"/></circle>`; n++ } } return s; })()
    // súd, sloboda slova, ústava
    + panel(580, 380, 180, 150, '#fff', '#cfd8dc') + F('balance_scale', 670, 455, 110, { a: 'sway', amp: 5, dur: 3 })
    + panel(780, 380, 180, 150, '#fff', '#cfd8dc') + F('megaphone', 870, 455, 100, { a: 'pulse', amp: 1.1, dur: 1.200 }) + waves(915, 455, 2, '#ee7f1a', 1.200)
    + panel(980, 380, 190, 150, '#fff', '#cfd8dc') + F('scroll', 1075, 455, 110);
  return sc(b, { 'Volebná urna': [380, 420], 'Plenta': [130, 400], 'Parlament': [875, 150], 'Súd': [670, 455], 'Sloboda slova': [870, 455], 'Ústava': [1075, 455] });
})();

/* 4 Práva dieťaťa */
const prava = (() => {
  let b = K.sky('#bfe6fb', '#f1fafe', 'pd0') + `<g><animateTransform attributeName="transform" type="translate" values="0 0;120 0;0 0" dur="22s" repeatCount="indefinite"/>${K.cloud({ x: 300, y: 70, s: 0.7 })}${K.cloud({ x: 850, y: 60, s: 0.6 })}</g>`
    + `<rect y="430" width="1200" height="210" fill="#a5d66f"/><path d="M0 520H1200" stroke="#e0e0e0" stroke-width="40"/><path d="M0 520H1200" stroke="#fff" stroke-width="4" stroke-dasharray="30 20"><animate attributeName="stroke-dashoffset" values="0;-100" dur="4s" repeatCount="indefinite"/></path>`
    + F('school', 140, 340, 220) + F('hospital', 420, 330, 210) + F('house', 690, 350, 200) + F('playground_slide', 960, 380, 170)
    + mot('M-60 560H1260', 14, 0, F('child_l', 0, -40, 70, { a: 'bob', amp: -4, dur: .5 }))
    + F('kite', 1080, 150, 90, { a: 'sway', amp: 10, dur: 2.400 }) + `<path d="M1070 190Q1020 300 990 360" stroke="#795548" stroke-width="2" fill="none"/>`
    + F('raising_hand_l', 560, 520, 100) + appear(F('speech_balloon', 620, 440, 70), 4, 0.1, 0.85)
    + F('shield', 1110, 520, 90, { a: 'pulse', amp: 1.1, dur: 2 })
    + [140, 420, 690, 960].map((x, i) => `<circle cx="${x}" cy="${i === 3 ? 380 : 340}" r="110" fill="none" stroke="#ffd54f" stroke-width="5" opacity="0"><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;${(i * 0.25).toFixed(2)};${(i * 0.25 + 0.08).toFixed(2)};${(i * 0.25 + 0.2).toFixed(2)};1" dur="8s" repeatCount="indefinite"/></circle>`).join('');
  return sc(b, { 'Škola': [140, 340], 'Nemocnica': [420, 330], 'Domov': [690, 350], 'Ihrisko': [960, 380], 'Môj názor': [560, 520], 'Ochrana': [1110, 520] });
})();

/* 5 Free time */
const freetime = (() => {
  let b = K.sky('#b3e5fc', '#f1fafe', 'ft0') + `<rect y="380" width="1200" height="260" fill="#9ccc65"/><path d="M0 380q300 -30 600 0t600 0" fill="#8bc34a"/>`
    + `<path d="M0 560Q600 470 1200 560" stroke="#e0c9a6" stroke-width="44" fill="none"/>`
    + K.tree({ x: 80, y: 420, s: 0.9 }) + K.tree({ x: 1140, y: 410, s: 0.8 })
    + `<path d="M0 560Q600 470 1200 560" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="26 22"><animate attributeName="stroke-dashoffset" values="0;96" dur="1s" repeatCount="indefinite"/></path>` + F('person_biking_l', 720, 500, 120, { a: 'bob', amp: -4, dur: .5 })
    + F('handball_l', 330, 380, 120) + mot('M380 430Q440 320 500 420', 1.600, 0, F('soccer_ball', 0, 0, 40)) + F('goal_net', 530, 400, 110)
    + F('guitar', 790, 400, 110, { a: 'sway', amp: 8, dur: 1 }) + [0, 1].map(k => note(820, 340, k * 1.5, '#e5376b')).join('')
    + F('books', 960, 450, 100) + F('artist_palette', 240, 520, 80, { a: 'sway', amp: 6, dur: 2.200 })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;20 -18;0 0" dur="3.500s" repeatCount="indefinite"/>${F('kite', 520, 120, 100)}</g><path d="M520 165Q560 300 600 380" stroke="#795548" stroke-width="2" fill="none"/>`;
  return sc(b, { 'Riding a bike': [720, 500], 'Playing football': [330, 380], 'Playing the guitar': [790, 400], 'Reading': [960, 450], 'Painting': [240, 520], 'Flying a kite': [520, 120] });
})();

/* 6 What time is it */
const cas = (() => {
  const cx = 420, cy = 320, R = 230;
  const ticks = [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${(cx + Math.sin(a) * (R - 14)).toFixed(1)} ${(cy - Math.cos(a) * (R - 14)).toFixed(1)}L${(cx + Math.sin(a) * (R - 40)).toFixed(1)} ${(cy - Math.cos(a) * (R - 40)).toFixed(1)}" stroke="#37474f" stroke-width="${i % 3 ? 5 : 10}" stroke-linecap="round"/>`; }).join('');
  const nums = [[12, 0], [3, 3], [6, 6], [9, 9]].map(([n, h]) => { const a = h * Math.PI / 6, x = cx + Math.sin(a) * (R - 75), y = cy - Math.cos(a) * (R - 75); return num(n, x - (n > 9 ? 16 : 8), y - 16, 14, 32, '#37474f', 4, n > 9 ? 4 : 0); }).join('');
  const QK = i => { const a = i * .25; return i === 0 ? `0;.02;.24;.25;1` : i === 3 ? `0;.75;.77;.99;1` : `0;${a};${(a + .02).toFixed(2)};${(a + .24).toFixed(2)};${(a + .25).toFixed(2)};1`; };
  const QV = (i, on, off) => (i === 0 ? [off, on, on, off, off] : i === 3 ? [off, off, on, on, off] : [off, off, on, on, off, off]).join(';');
  const quarter = [[0, '#ffd54f'], [90, '#80deea'], [180, '#f48fb1'], [270, '#a5d6a7']];
  let b = sky('#fff8e1', '#ffecb3', 'tm0')
    + quarter.map(([a, c], i) => `<path d="M${cx} ${cy}L${(cx + Math.sin(a * Math.PI / 180) * R).toFixed(1)} ${(cy - Math.cos(a * Math.PI / 180) * R).toFixed(1)}A${R} ${R} 0 0 1 ${(cx + Math.sin((a + 90) * Math.PI / 180) * R).toFixed(1)} ${(cy - Math.cos((a + 90) * Math.PI / 180) * R).toFixed(1)}z" fill="${c}" opacity="0"><animate attributeName="opacity" values="${QV(i, '.55', 0)}" keyTimes="${QK(i)}" dur="12s" repeatCount="indefinite"/></path>`).join('')
    + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fffdf6" fill-opacity=".6" stroke="#6d4c41" stroke-width="16"/>` + ticks + nums
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};360 ${cx} ${cy}" dur="12s" repeatCount="indefinite"/><path d="M${cx} ${cy + 20}V${cy - R + 50}" stroke="#e5376b" stroke-width="10" stroke-linecap="round"/></g>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="210 ${cx} ${cy};240 ${cx} ${cy}" dur="12s" repeatCount="indefinite"/><path d="M${cx} ${cy + 16}V${cy - 120}" stroke="#263238" stroke-width="16" stroke-linecap="round"/></g>`
    + `<circle cx="${cx}" cy="${cy}" r="14" fill="#263238"/>`
    + panel(760, 60, 400, 520, '#ffffff', '#e0d6c8')
    + quarter.map(([, c], i) => `<rect x="790" y="${110 + i * 110}" width="340" height="86" rx="16" fill="${c}" opacity=".35"><animate attributeName="opacity" values="${QV(i, 1, '.35')}" keyTimes="${QK(i)}" dur="12s" repeatCount="indefinite"/></rect>`
      + `<circle cx="840" cy="${153 + i * 110}" r="30" fill="#fff" stroke="#6d4c41" stroke-width="4"/><path d="M840 ${153 + i * 110}V${126 + i * 110}" stroke="#e5376b" stroke-width="4" stroke-linecap="round" transform="rotate(${i * 90} 840 ${153 + i * 110})"/><path d="M840 ${153 + i * 110}L${840 + 12} ${153 + i * 110 - 12}" stroke="#263238" stroke-width="5" stroke-linecap="round"/>`).join('');
  return sc(b, { "o'clock": [960, 153], 'quarter past': [960, 263], 'half past': [960, 373], 'quarter to': [960, 483], clock: [cx - 110, cy + 90] });
})();

/* 7 Futbal */
const futbal = (() => {
  const pl = (x, y, c) => `<g transform="translate(${x} ${y})"><circle r="20" fill="${c}" stroke="#fff" stroke-width="4"/><circle cy="-4" r="7" fill="#f3cfb0"/></g>`;
  let b = `<rect width="1200" height="640" fill="#4caf50"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 150}" y="0" width="75" height="640" fill="#43a047"/>`).join('')
    + `<g fill="none" stroke="#fff" stroke-width="5"><rect x="40" y="40" width="1120" height="560"/><path d="M600 40V600"/><circle cx="600" cy="320" r="80"/><rect x="40" y="170" width="160" height="300"/><rect x="1000" y="170" width="160" height="300"/><path d="M200 260a70 70 0 0 1 0 120M1000 260a70 70 0 0 0 0 120"/></g><circle cx="600" cy="320" r="7" fill="#fff"/>`
    + `<rect x="1160" y="270" width="30" height="100" fill="none" stroke="#fff" stroke-width="6"/><path d="M1160 270h30v100h-30" stroke="#e0e0e0" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`
    + `<g opacity=".25">${[1162, 1172, 1182].map(x => `<path d="M${x} 270V370" stroke="#fff" stroke-width="1.500"/>`).join('')}</g>`
    + pl(300, 200, '#e53935') + pl(480, 420, '#e53935') + pl(820, 250, '#e53935') + pl(720, 460, '#1e88e5') + pl(900, 380, '#1e88e5') + pl(1120, 320, '#fbc02d')
    + `<path d="M300 220L480 400L820 270L1110 320" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="10 12" opacity=".8"><animate attributeName="stroke-dashoffset" values="44;0" dur="1s" repeatCount="indefinite"/></path>`
    + `<g><animateMotion path="M300 220L480 400L820 270L1110 320L300 220" dur="6s" repeatCount="indefinite"/>${F('soccer_ball', 0, 0, 34)}</g>`
    + `<g>${F('judge_l', 600, 160, 80)}<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.7;.75;.85;1" dur="6s" repeatCount="indefinite"/><rect x="640" y="110" width="26" height="36" rx="4" fill="#ffeb3b" stroke="#333" stroke-width="2"/></g></g>`
    + `<circle cx="600" cy="160" r="50" fill="none" stroke="#fff" stroke-width="3" opacity="0"><animate attributeName="r" values="40;70" dur="1.500s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="1.500s" repeatCount="indefinite"/></circle>`
    + `<rect x="230" y="520" width="140" height="70" rx="14" fill="#fff" opacity=".9"/>` + F('handshake', 300, 555, 64, { a: 'pulse', amp: 1.12, dur: 1.500 });
  return sc(b, { 'Brána': [1175, 320], 'Prihrávka': [390, 310], 'Rozhodca': [600, 160], 'Pokutové územie': [1080, 220], 'Fair play': [300, 555], 'Stredový kruh': [600, 260] });
})();

/* 8 Textil (dielňa) */
const textil = (() => {
  let b = sky('#fdf6ec', '#f3e6d4', 'tx0') + `<rect y="520" width="1200" height="120" fill="#bcaaa4"/>`
    // bavlna
    + `<path d="M100 520V330" stroke="#6d4c41" stroke-width="8"/>` + [[100, 330], [70, 390], [135, 380], [80, 450], [125, 455]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle r="22" fill="#fff"><animate attributeName="r" values="18;24;18" dur="3s" begin="${i * .4}s" repeatCount="indefinite"/></circle><circle cx="-12" cy="6" r="14" fill="#fafafa"/><circle cx="12" cy="6" r="14" fill="#fafafa"/><path d="M-14 18l14 -6l14 6" stroke="#8d6e63" stroke-width="4" fill="none"/></g>`).join('')
    // klbko nite (kolovrat)
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 280 420;360 280 420" dur="2s" repeatCount="indefinite"/><circle cx="280" cy="420" r="70" fill="none" stroke="#8d6e63" stroke-width="8"/>${[0, 45, 90, 135].map(a => `<path d="M280 420L${(280 + 70 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(420 + 70 * Math.sin(a * Math.PI / 180)).toFixed(1)}M280 420L${(280 - 70 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(420 - 70 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="#a1887f" stroke-width="4"/>`).join('')}</g>`
    + `<path d="M140 400Q210 330 280 350" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" values="28;0" dur=".6s" repeatCount="indefinite"/></path>` + F('yarn', 330, 250, 100)
    // tkáčsky stav
    + `<rect x="430" y="240" width="260" height="280" fill="none" stroke="#6d4c41" stroke-width="12"/>` + [...Array(11)].map((_, i) => `<path d="M${450 + i * 22} 250V510" stroke="#e57373" stroke-width="4"/>`).join('')
    + [...Array(8)].map((_, r) => `<path d="M440 ${490 - r * 26}H680" stroke="#64b5f6" stroke-width="8" stroke-dasharray="22 22" stroke-dashoffset="${r % 2 ? 22 : 0}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${(r * .1).toFixed(2)};${(r * .1 + .04).toFixed(2)};.95;1" dur="9s" repeatCount="indefinite"/></path>`).join('')
    + `<g><animateMotion path="M440 0H680H440" dur="1.800s" repeatCount="indefinite"/><path d="M-20 300h40l-10 -10h-20z" fill="#8d6e63"/></g>`
    // šitie
    + `<path d="M760 520V400h200v-60h-170" fill="none" stroke="#455a64" stroke-width="22" stroke-linejoin="round"/><rect x="740" y="500" width="260" height="24" rx="6" fill="#37474f"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 18;0 0" dur=".25s" repeatCount="indefinite"/><path d="M800 345V420" stroke="#b0bec5" stroke-width="5"/></g>`
    + `<rect x="760" y="440" width="200" height="56" fill="#64b5f6"/><path d="M770 470H950" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" values="0;-28" dur=".5s" repeatCount="indefinite"/></path>`
    // tričko a etiketa
    + F('tshirt', 1080, 300, 170, { a: 'bob', amp: -6, dur: 2.400 })
    + `<g transform="translate(1030 440)"><rect width="110" height="70" rx="6" fill="#fff" stroke="#bdbdbd" stroke-width="3"/><path d="M14 22h30l-4 22h-22z" fill="none" stroke="#37474f" stroke-width="3"/><circle cx="29" cy="34" r="0" fill="#3b6be0"><animate attributeName="r" values="0;3;0" dur="2s" repeatCount="indefinite"/></circle><rect x="58" y="20" width="30" height="30" fill="none" stroke="#37474f" stroke-width="3"/><circle cx="73" cy="35" r="10" fill="none" stroke="#37474f" stroke-width="3"/></g>`;
  return sc(b, { Bavlna: [100, 390], 'Klbko nite': [330, 250], 'Tkáčsky stav': [560, 380], 'Šijací stroj': [860, 420], Etiketa: [1085, 475], 'Tričko': [1080, 300] });
})();

/* 9 Komiks */
const komiks = (() => {
  const P = [[60, 50, 520, 260], [620, 50, 520, 260], [60, 340, 340, 250], [430, 340, 340, 250], [800, 340, 340, 250]];
  const D = 10;
  let b = `<rect width="1200" height="640" fill="#fffdf4"/>` + `<g opacity=".12">${[...Array(40)].map((_, i) => `<circle cx="${(i % 10) * 125 + 30}" cy="${Math.floor(i / 10) * 170 + 40}" r="4" fill="#3b6be0"/>`).join('')}</g>`
    + P.map(([x, y, w, h], i) => appear(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#1d2440" stroke-width="6"/>`, D, (0.02 + i * 0.12).toFixed(2))).join('')
    // 1: chlapec na skejte, pohybové čiary
    + appear(`<path d="M120 270h220" stroke="#90a4ae" stroke-width="4"/>${F('person_running_l', 300, 200, 120)}<g stroke="#1d2440" stroke-width="5" stroke-linecap="round"><path d="M120 170h80"><animate attributeName="d" values="M120 170h80;M140 170h60;M120 170h80" dur=".6s" repeatCount="indefinite"/></path><path d="M100 200h100"/><path d="M130 230h70"/></g>`, D, 0.05)
    // bublina reči
    + appear(`<g><animateTransform attributeName="transform" type="scale" values=".2;1.05;1" dur=".6s" begin="0s" fill="freeze" additive="sum"/></g><path d="M380 80h170a20 20 0 0 1 20 20v60a20 20 0 0 1 -20 20h-110l-40 30l10 -30h-30a20 20 0 0 1 -20 -20v-60a20 20 0 0 1 20 -20z" fill="#fff" stroke="#1d2440" stroke-width="5"/><path d="M400 115h140M400 145h100" stroke="#90a4ae" stroke-width="8" stroke-linecap="round"/>`, D, 0.1)
    // 2: BUM hviezda
    + appear(`<g transform="translate(880 180)"><g><animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur=".5s" repeatCount="indefinite"/><path d="M0 -110L30 -40L100 -70L60 -10L120 30L50 40L60 110L0 60L-60 110L-50 40L-120 30L-60 -10L-100 -70L-30 -40z" fill="#ffd54f" stroke="#e5376b" stroke-width="8" stroke-linejoin="round"/><path d="M-50 -20v40h20a10 10 0 0 0 0 -20a10 10 0 0 0 0 -20zM-10 -20v28a12 12 0 0 0 24 0v-28M28 20v-40l14 24l14 -24v40" fill="none" stroke="#e5376b" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></g></g>`, D, 0.18)
    // 3: myšlienková bublina
    + appear(`${F('student_l', 160, 520, 110)}<circle cx="215" cy="455" r="8" fill="#fff" stroke="#1d2440" stroke-width="4"/><circle cx="240" cy="430" r="12" fill="#fff" stroke="#1d2440" stroke-width="4"/><path d="M250 380q-10 -40 30 -40q20 -24 50 -6q40 -6 40 30q20 30 -14 46q-20 26 -56 10q-40 10 -50 -40z" fill="#fff" stroke="#1d2440" stroke-width="5"/>${STAR(310, 375, 40, { a: 'pulse', amp: 1.2, dur: 1 })}`, D, 0.3)
    // 4: detail oka
    + appear(`<ellipse cx="600" cy="465" rx="120" ry="60" fill="#fff" stroke="#1d2440" stroke-width="6"/><circle cx="600" cy="465" r="40" fill="#3b6be0"><animate attributeName="cx" values="580;620;580" dur="2s" repeatCount="indefinite"/></circle><circle cx="600" cy="465" r="18" fill="#1d2440"><animate attributeName="cx" values="580;620;580" dur="2s" repeatCount="indefinite"/></circle><path d="M480 400q120 -60 240 0" stroke="#1d2440" stroke-width="8" fill="none"/>`, D, 0.42)
    // 5: rozprávač
    + appear(`<rect x="820" y="360" width="200" height="56" fill="#fff59d" stroke="#1d2440" stroke-width="4"/><path d="M836 380h150M836 398h110" stroke="#8a6500" stroke-width="6" stroke-linecap="round"/>${F('house', 1010, 510, 130)}<path d="M880 440a30 30 0 1 0 20 50a24 24 0 1 1 -20 -50z" fill="#ffd54f"/>`, D, 0.54);
  return sc(b, { 'Políčko': [80, 70], 'Bublina': [475, 130], 'Myšlienka': [310, 375], 'Zvukové slovo': [965, 120], 'Pohybové čiary': [150, 200], 'Detail': [600, 465] });
})();

/* 10 Algoritmus robot */
const robot = (() => {
  const g0x = 80, g0y = 80, s = 80, cols = 7, rows = 6;
  const cell = (c, r) => [g0x + c * s + s / 2, g0y + r * s + s / 2];
  const path = [[0, 5], [1, 5], [2, 5], [2, 4], [2, 3], [3, 3], [4, 3], [4, 2]];
  const [ex, ey] = cell(4, 2);
  const dirs = ['→', '→', '↑', '↑', '→', '→', '↑'];
  const n = path.length - 1, D = 8;
  const kt = path.map((_, i) => (i / n * 0.85).toFixed(3)).concat(['1']).join(';');
  const vals = path.map(([c, r]) => cell(c, r).join(' ')).concat([cell(0, 5).join(' ')]).join(';');
  const arrow = (d, x, y, c) => { const rot = { '→': 0, '↑': -90 }[d]; return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-18 0H14M4 -12l12 12l-12 12" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; };
  let b = sky('#eef4ff', '#e2ebfb', 'ro0') + panel(50, 50, 620, 540, '#ffffff', '#cfd8dc')
    + [...Array(cols + 1)].map((_, i) => `<path d="M${g0x + i * s} ${g0y}V${g0y + rows * s}" stroke="#cfd8dc" stroke-width="2"/>`).join('') + [...Array(rows + 1)].map((_, i) => `<path d="M${g0x} ${g0y + i * s}H${g0x + cols * s}" stroke="#cfd8dc" stroke-width="2"/>`).join('')
    + [[1, 4], [3, 4], [3, 2], [5, 3], [1, 2]].map(([c, r]) => `<rect x="${g0x + c * s + 6}" y="${g0y + r * s + 6}" width="${s - 12}" height="${s - 12}" rx="10" fill="#8d6e63"/>` + F('brick', ...cell(c, r), 50)).join('')
    + `<path d="M${path.map(p => cell(...p).join(' ')).join('L')}" stroke="#ffcc80" stroke-width="10" fill="none" stroke-dasharray="4 14" stroke-linecap="round"/>`
    + STAR(ex, ey, 64, { a: 'pulse', amp: 1.15, dur: 1.200 })
    + `<g><animateTransform attributeName="transform" type="translate" values="${vals}" keyTimes="${kt}" calcMode="discrete" dur="${D}s" repeatCount="indefinite"/>${F('robot', 0, 0, 66)}</g>`
    + panel(710, 80, 450, 480, '#fffaf3', '#e0d6c8')
    + dirs.map((d, i) => { const x = 780 + (i % 4) * 100, y = 180 + Math.floor(i / 4) * 110; const t0 = ((i + 1) / n * 0.85).toFixed(3), t1 = (Math.min(0.99, (i + 2) / n * 0.85)).toFixed(3); return `<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="16" fill="#e3f2fd" stroke="#3b6be0" stroke-width="3"/><rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="16" fill="#ffd54f" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${(+t0 - 0.105).toFixed(3)};${(+t0 - 0.1).toFixed(3)};${t0};1" dur="${D}s" repeatCount="indefinite"/></rect>` + arrow(d, x, y, '#1d2440'); }).join('')
    + `<rect x="740" y="420" width="390" height="110" rx="18" fill="#e8f5e9" stroke="#12998a" stroke-width="3"/>` + F('flag_in_hole', 800, 475, 70) + `<path d="M870 475h120M976 461l14 14l-14 14" stroke="#12998a" stroke-width="5" fill="none" stroke-dasharray="12 8"><animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite"/></path>` + F('robot', 1060, 475, 64, { a: 'bob', amp: -4, dur: 1.200 });
  return sc(b, { Robot: [1060, 475], 'Cieľ': [ex, ey], 'Príkazy': [930, 180], 'Prekážka': [...cell(3, 4)], 'Štvorcová sieť': [...cell(6, 0)] });
})();

export default { 'hlas-spev': hlas, 'ludovy-tanec': tanec, 'demokracia-volby': demokracia, 'prava-dietata': prava, 'free-time-en': freetime, 'telling-time-en': cas, 'futbal-fair-play': futbal, textil, komiks, 'algoritmus-robot': robot };
