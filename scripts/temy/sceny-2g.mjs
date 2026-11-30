// Druhé kolo: jazyk, prvý stupeň, materská škola.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, flame, fig, SKIN, SKO } from './sceny-pomocne.mjs';

const P = K.person;
const bubble = (x, y, w, h, inner, c = '#ffffff', tail = 'down') => T(x, y, `<path d="M${-w / 2 + 20} ${-h / 2}H${w / 2 - 20}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 20}V${h / 2 - 20}Q${w / 2} ${h / 2} ${w / 2 - 20} ${h / 2}H${tail === 'down' ? '14L0 ' + (h / 2 + 30) + 'L-14 ' + h / 2 : '0'}H${-w / 2 + 20}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 20}V${-h / 2 + 20}Q${-w / 2} ${-h / 2} ${-w / 2 + 20} ${-h / 2}z" fill="${c}" stroke="#d6dbe3" stroke-width="4"/>` + inner);
const easel = (x, y, inner, s = 1) => T(x, y, `<path d="M-60 0L-10 -260M60 0L10 -260M0 -260V-40" stroke="#8d6e4a" stroke-width="10" stroke-linecap="round"/><rect x="-80" y="-250" width="160" height="150" rx="4" fill="#fff" stroke="#d7c5a8" stroke-width="4"/><rect x="-90" y="-100" width="180" height="12" rx="4" fill="#8d6e4a"/>` + inner, s);

export default {
  /* ===== Hodiny a čas ===== */
  'hodiny-cas': {
    svg: svg(sky('#eef4fa', '#e2ebf4', 'hc0')
      + T(420, 300, `<circle r="262" fill="#000" opacity=".08" transform="translate(6 10)"/><circle r="260" fill="#1e88e5"/><circle r="236" fill="#fff"/><circle r="236" fill="none" stroke="#e3f2fd" stroke-width="12"/>`
        + Array.from({ length: 60 }, (_, i) => `<path d="M0 -224v${i % 5 ? 8 : 20}" stroke="${i % 5 ? '#b0bec5' : '#37474f'}" stroke-width="${i % 5 ? 2 : 5}" transform="rotate(${i * 6})"/>`).join('')
        + [[12, 0], [3, 90], [6, 180], [9, 270]].map(([n, a]) => { const x = r1(170 * Math.sin(a * Math.PI / 180)), y = r1(-170 * Math.cos(a * Math.PI / 180)); const s = String(n); return num(s, x - (s.length * 26 - 8) / 2, y - 22, 18, 44, '#263238', 7, 8); }).join('')
        + `<path d="M0 0L90 -52" stroke="#e53935" stroke-width="16" stroke-linecap="round"/><path d="M0 0V-190" stroke="#1e88e5" stroke-width="10" stroke-linecap="round"/>`
        + rot(`<path d="M0 30V-210" stroke="#ffb300" stroke-width="4" stroke-linecap="round"/>`, 0, 0, [0, 360], 12) + `<circle r="16" fill="#263238"/><circle r="6" fill="#ffb300"/>`)
      + T(900, 200, `<rect x="-170" y="-90" width="340" height="180" rx="30" fill="#263238"/><rect x="-150" y="-70" width="300" height="140" rx="16" fill="#102027"/>` + num('2', -110, -44, 40, 88, '#69f0ae', 11, 20) + `<g><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/><circle cx="-34" cy="-18" r="7" fill="#69f0ae"/><circle cx="-34" cy="18" r="7" fill="#69f0ae"/></g>` + num('00', -2, -44, 40, 88, '#69f0ae', 11, 22))
      + T(900, 470, `<g transform="scale(1.1)">${K.sun({ s: 0.7 })}</g>`)),
    pts: { 'Malá ručička': [44, 33], 'Veľká ručička': [35, 22], 'Dvanástka': [35, 7], 'Šestka': [35, 85], 'Digitálne hodiny': [75, 9] },
  },

  /* ===== At school ===== */
  'at-school': {
    svg: svg(sky('#fff8e6', '#fbefd2', 'as0') + `<rect y="520" width="1200" height="120" fill="#c8a97e"/><rect y="520" width="1200" height="12" fill="#d8bd96"/>`
      + T(940, 160, `<rect x="-230" y="-130" width="460" height="260" rx="12" fill="#6d4c41"/><rect x="-214" y="-114" width="428" height="228" rx="6" fill="#2e7d4f"/><path d="M-170 -60q40 -40 80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/><path d="M-160 20h80M-160 50h120" stroke="#fff" stroke-width="5" opacity=".7"/><circle cx="110" cy="-20" r="44" fill="none" stroke="#fff59d" stroke-width="5" opacity=".85"/><path d="M60 60h100" stroke="#fff" stroke-width="5" opacity=".7" stroke-dasharray="300" stroke-dashoffset="300"><animate attributeName="stroke-dashoffset" values="300;0;0" keyTimes="0;.5;1" dur="4s" repeatCount="indefinite"/></path><rect x="-200" y="116" width="400" height="12" rx="4" fill="#8d6e4a"/><rect x="120" y="106" width="30" height="10" rx="3" fill="#fff"/>`)
      + T(340, 520, `<rect x="-260" y="-150" width="520" height="24" rx="6" fill="#a1785a"/><rect x="-260" y="-150" width="520" height="8" rx="4" fill="#bf946f"/><path d="M-230 -126V0M230 -126V0" stroke="#78909c" stroke-width="12"/>`
        + `<g transform="translate(-180 -150)"><path d="M-60 0V-14L0 -30L60 -14V0z" fill="#1e88e5"/><path d="M-60 -14L0 -30V-74L-60 -58z" fill="#e3f2fd" stroke="#90caf9" stroke-width="3"/><path d="M60 -14L0 -30V-74L60 -58z" fill="#fff" stroke="#90caf9" stroke-width="3"/><path d="M-50 -52l40 -10M-50 -40l40 -10M10 -60l40 10M10 -48l40 10" stroke="#90a4ae" stroke-width="3"/></g>`
        + `<g transform="translate(-50 -178) rotate(-90)"><rect x="-10" y="-90" width="20" height="160" fill="#ffe082" stroke="#e0b74a" stroke-width="3"/><g stroke="#6d5a2a" stroke-width="2">${Array.from({ length: 15 }, (_, i) => `<path d="M-10 ${-84 + i * 10}h${i % 5 ? 6 : 12}"/>`).join('')}</g></g>`
        + `<g transform="translate(190 -164) scale(.7)"><rect x="-80" y="-9" width="150" height="18" fill="#fdd835"/><rect x="-80" y="-9" width="150" height="6" fill="#fff176"/><path d="M70 -9l26 9l-26 9z" fill="#ffe0b2"/><path d="M88 -3l8 3l-8 3z" fill="#37474f"/><rect x="-96" y="-9" width="16" height="18" fill="#f48fb1"/></g>`
        + `<g transform="translate(80 -168)"><rect x="-40" y="-14" width="80" height="32" rx="6" fill="#f48fb1"/><rect x="-40" y="-14" width="34" height="32" rx="6" fill="#90caf9"/></g>`)
      + T(920, 540, shadow(0, 0, 120) + `<path d="M-120 -10V-200Q-120 -250 -70 -250H70Q120 -250 120 -200V-10Q120 0 110 0H-110Q-120 0 -120 -10z" fill="#e53935"/><path d="M-60 -250V-290Q-60 -310 -40 -310H40Q60 -310 60 -290V-250" stroke="#b71c1c" stroke-width="14" fill="none"/><rect x="-90" y="-150" width="180" height="110" rx="16" fill="#ef5350"/><rect x="-24" y="-158" width="48" height="24" rx="6" fill="#ffca28"/><path d="M-120 -200H120" stroke="#c62828" stroke-width="6"/>`)
      + bob(T(620, 560, P({ h: 220, top: '#43a047', bottom: '#1565c0', style: 'short', hair: '#f9a825', arm: 'wave' })), -3, 1.6)),
    pts: { 'book': [13, 53], 'pencil': [44, 60], 'ruler': [24, 50], 'rubber': [35, 51], 'board': [78, 5], 'schoolbag': [77, 70] },
  },

  /* ===== Synonymá a antonymá ===== */
  synonyma: {
    svg: svg(sky('#f3f5f8', '#e8ecf2', 'sy0')
      + panel(30, 170, 360, 440, '#ffffff', '#dde3ea', 26) + panel(420, 170, 360, 440, '#ffffff', '#dde3ea', 26) + panel(810, 170, 360, 440, '#ffffff', '#dde3ea', 26)
      // deň – noc
      + `<clipPath id="sy1"><rect x="50" y="190" width="320" height="400" rx="18"/></clipPath><g clip-path="url(#sy1)"><rect x="50" y="190" width="320" height="200" fill="#9fd8f7"/><rect x="50" y="390" width="320" height="200" fill="#1d2a52"/>${K.sun({ x: 150, y: 290, s: 0.8 })}<path d="M300 440a50 50 0 1 0 30 90a40 40 0 1 1 -30 -90z" fill="#fff59d"/><g fill="#fff">${[[100, 440], [140, 520], [240, 470], [200, 560]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3"><animate attributeName="opacity" values="1;.2;1" dur="${1.5 + i * 0.4}s" repeatCount="indefinite"/></circle>`).join('')}</g>${K.cloud({ x: 290, y: 240, s: 0.6 })}</g>`
      // veľký – malý
      + K.elephant({ x: 580, y: 560, s: 1.5 }) + bob(K.mouse({ x: 720, y: 560, s: 1.1 }), -3, 0.8)
      // rýchlo – pomaly
      + move(`<g transform="translate(900 330)">${rot('<circle r="36" fill="#e53935"/><path d="M-36 0Q0 -20 36 0M0 -36Q20 0 0 36" stroke="#fff" stroke-width="5" fill="none"/><circle cx="-12" cy="-14" r="8" fill="#fff" opacity=".4"/>', 0, 0, [0, 360], 0.6)}<path d="M-60 -10h-50M-60 10h-36" stroke="#b0bec5" stroke-width="5" stroke-linecap="round"/></g>`, '0 0;180 0;180 0;0 0', 3, ' keyTimes="0;.4;.6;1"') + `<path d="M830 400H1150M830 570H1150" stroke="#e0e0e0" stroke-width="4"/>`
      + move(K.snail({ x: 900, y: 560, s: 1.4 }), '0 0;40 0;0 0', 12)
      // veľký – obrovský
      + T(600, 80, panel(-200, -60, 400, 120, '#fffdf5', '#e8dcc4', 20) + K.dog({ x: -110, y: 44, s: 0.6 }) + `<path d="M-30 -10h50l-10 -10M20 -10l-10 10" stroke="#90a4ae" stroke-width="5" fill="none" stroke-linecap="round"/>` + K.elephant({ x: 110, y: 50, s: 0.6 }))),
    pts: { 'deň – noc': [17, 50], 'veľký – malý': [50, 33], 'rýchlo – pomaly': [83, 50], 'veľký – obrovský': [50, 22] },
  },

  /* ===== Podstatné mená ===== */
  'podstatne-mena': {
    svg: svg(sky('#f4f6fb', '#e8ecf6', 'pm0')
      + [[200, '#1e88e5', '#e3f2fd'], [600, '#d81b60', '#fce4ec'], [1000, '#43a047', '#e8f5e9']].map(([x, c, bg]) => T(x, 360, `<rect x="-170" y="-180" width="340" height="380" rx="28" fill="#000" opacity=".07" transform="translate(5 8)"/><rect x="-170" y="-180" width="340" height="380" rx="28" fill="${bg}" stroke="${c}" stroke-width="6"/><rect x="-170" y="-180" width="340" height="56" rx="28" fill="${c}"/><rect x="-170" y="-150" width="340" height="26" fill="${c}"/>`)).join('')
      + bob(K.dog({ x: 200, y: 470, s: 1.6 }), -4, 1.4)
      + bob(K.cat({ x: 600, y: 470, s: 1.7 }), -4, 1.6, 0.4) + K.flower({ x: 690, y: 470, h: 60, color: '#ec407a' })
      + T(1000, 390, `<rect x="-80" y="-90" width="160" height="170" rx="6" fill="#8d6e4a"/><rect x="-66" y="-76" width="132" height="142" fill="#bfe3f7"/><path d="M0 -76V66M-66 -6H66" stroke="#8d6e4a" stroke-width="8"/>` + K.cloud({ x: -20, y: -40, s: 0.3 }) + `<path d="M-90 -96h180" stroke="#6d4c41" stroke-width="8" stroke-linecap="round"/>` + rot('<path d="M-84 -92q-10 80 10 160h20q-16 -80 -10 -160z" fill="#ef9a9a"/>', -84, -92, [-3, 3, -3], 3) + rot('<path d="M84 -92q10 80 -10 160h-20q16 -80 10 -160z" fill="#ef9a9a"/>', 84, -92, [3, -3, 3], 3) + `<rect x="-90" y="80" width="180" height="12" rx="4" fill="#a1785a"/>` + K.flower({ x: 50, y: 80, h: 40, color: '#ec407a' }))
      + T(600, 70, `<circle r="44" fill="#fff59d"/><path d="M-20 34h40v20h-40z" fill="#b0bec5"/><path d="M-16 60h32" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/><path d="M-12 0q12 -20 24 0" stroke="#f9a825" stroke-width="5" fill="none"/><g stroke="#ffca28" stroke-width="5" stroke-linecap="round"><animate attributeName="opacity" values=".3;1;.3" dur="1.6s" repeatCount="indefinite"/><path d="M-70 0h-20M70 0h20M-50 -50l-14 -14M50 -50l14 -14M0 -66v-18"/></g>`)),
    pts: { 'ten: mužský rod': [17, 32], 'tá: ženský rod': [50, 32], 'to: stredný rod': [83, 32], 'Pomôcka': [50, 11] },
  },

  /* ===== Slovesá ===== */
  slovesa: {
    svg: svg(sky('#f6eff9', '#ece2f3', 'sl0') + `<rect y="470" width="1200" height="170" fill="#e1d4ea"/>`
      + T(250, 470, easel(80, 0, `<g transform="translate(0 0)">${[0, 1, 2, 3, 4].map(i => `<path d="M-50 ${-220 + i * 24}h${100 - (i % 2) * 24}" stroke="#5c6bc0" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M24 -116l10 10l20 -24" stroke="#43a047" stroke-width="6" fill="none" stroke-linecap="round"/></g>`) + P({ x: -60, h: 190, top: '#8e24aa', bottom: '#4a148c', style: 'long', hair: '#5d4037', arm: 'wave' }), 1)
      + T(600, 470, easel(80, 0, `<g transform="translate(0 0)">${[0, 1, 2, 3, 4].map(i => `<path d="M-50 ${-220 + i * 24}h${100 - (i % 2) * 24}" stroke="#5c6bc0" stroke-width="5" stroke-linecap="round" stroke-dasharray="120" stroke-dashoffset="120"><animate attributeName="stroke-dashoffset" values="120;120;0;0" keyTimes="0;${(i * 0.18).toFixed(2)};${(i * 0.18 + 0.16).toFixed(2)};1" dur="6s" repeatCount="indefinite"/></path>`).join('')}</g>`) + P({ x: -60, h: 190, top: '#ab47bc', bottom: '#4a148c', style: 'long', hair: '#5d4037', arm: 'hold' }) + move(`<path d="M34 -222L64 -272" stroke="#fdd835" stroke-width="10" stroke-linecap="round"/><path d="M34 -222l-4 10l8 -6z" fill="#37474f"/>`, '0 0;90 0;0 24;80 24;0 48;90 48;0 72;80 72;0 0', 6))
      + T(950, 470, easel(80, 0, '') + P({ x: -60, h: 190, top: '#ce93d8', bottom: '#4a148c', style: 'long', hair: '#5d4037' }) + `<g opacity=".95"><circle cx="-30" cy="-250" r="8" fill="#fff"/><circle cx="-10" cy="-280" r="12" fill="#fff"/><ellipse cx="40" cy="-340" rx="80" ry="50" fill="#fff" stroke="#e1bee7" stroke-width="3"/><g transform="translate(40 -340)">${[0, 1, 2].map(i => `<path d="M-40 ${-20 + i * 18}h${80 - (i % 2) * 20}" stroke="#b39ddb" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 8"/>`).join('')}</g></g>`)
      + `<path d="M80 580H1110" stroke="#8e24aa" stroke-width="10" stroke-linecap="round"/><path d="M1130 580l-30 -18v36z" fill="#8e24aa"/>` + [250, 600, 950].map(x => `<circle cx="${x}" cy="580" r="14" fill="#fff" stroke="#8e24aa" stroke-width="6"/>`).join('') + `<g><animateTransform attributeName="transform" type="translate" values="0 0;700 0" dur="9s" repeatCount="indefinite"/><circle cx="250" cy="580" r="9" fill="#ff7043"/></g>`),
    pts: { 'Minulý čas': [21, 84], 'Prítomný čas': [50, 84], 'Budúci čas': [79, 84], 'Časová priamka': [50, 96] },
  },

  /* ===== Druhy viet ===== */
  'druhy-viet': {
    svg: svg(sky('#fffbe8', '#fdf3cc', 'dv0') + `<rect y="430" width="1200" height="210" fill="#f3e3b5"/>`
      + [[180, '#1e88e5', 'dot', 'short', '#3e2723'], [450, '#43a047', 'q', 'long', '#8d5a3b'], [740, '#e64a19', 'ex', 'cap', '#212121'], [1010, '#d81b60', 'wish', 'bun', '#f9a825']].map(([x, c, k, st, h], i) => T(x, 0,
        bubble(0, 170, 210, 170, k === 'dot' ? `<circle cy="20" r="16" fill="${c}"/>` : k === 'q' ? `<path d="M-26 -30q0 -36 28 -36q30 0 30 30q0 20 -24 32q-6 4 -6 20" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="2" cy="52" r="9" fill="${c}"/>` : `<path d="M0 -60V16" stroke="${c}" stroke-width="18" stroke-linecap="round"/><circle cy="50" r="11" fill="${c}"/>${k === 'wish' ? `<g transform="translate(50 -40)">${rot('<path d="M0 -20l6 12l14 2l-10 10l2 14l-12 -6l-12 6l2 -14l-10 -10l14 -2z" fill="#ffca28"/>', 0, 0, [0, 360], 4)}</g>` : ''}`, '#ffffff')
        + bob(P({ x: 0, y: 470, h: 170, top: c, style: st, hair: h, arm: k === 'ex' ? 'wave' : k === 'wish' ? 'hold' : undefined, mood: k === 'ex' ? 'angry' : undefined }), -4, 1.6, i * 0.3)
        + `<path d="${k === 'dot' ? 'M-80 560Q0 540 80 590' : k === 'q' ? 'M-80 590Q0 590 80 540' : k === 'ex' ? 'M-80 570L0 540L80 600' : 'M-80 580Q0 520 80 580'}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="240" stroke-dashoffset="240"><animate attributeName="stroke-dashoffset" values="240;0;0" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/></path>`)).join('')),
    pts: { 'Bodka': [15, 10], 'Otáznik': [37, 10], 'Výkričník pri rozkaze': [62, 10], 'Výkričník pri želaní': [84, 10], 'Melódia vety': [50, 96] },
  },

  /* ===== Báseň ===== */
  basen: {
    svg: svg(sky('#fff9e8', '#fdf0cf', 'ba0')
      + T(340, 330, `<rect x="-250" y="-290" width="500" height="580" rx="12" fill="#000" opacity=".07" transform="translate(6 8)"/><rect x="-250" y="-290" width="500" height="580" rx="12" fill="#fffdf6" stroke="#e8d9b5" stroke-width="4"/><path d="M-200 -290V290" stroke="#f8bbd0" stroke-width="3"/>`
        + `<rect x="-220" y="-250" width="440" height="200" rx="14" fill="none" stroke="#43a047" stroke-width="4" stroke-dasharray="12 10"><animate attributeName="stroke-dashoffset" values="44;0" dur="1.5s" repeatCount="indefinite"/></rect>`
        + [[-220, 360, '#e53935'], [-180, 330, '#e53935'], [-140, 370, '#1e88e5'], [-100, 320, '#1e88e5']].map(([y, w, c], i) => `<path d="M-180 ${y + 30}h${w - 60}" stroke="#a1887f" stroke-width="10" stroke-linecap="round"/><circle cx="${-180 + w - 30}" cy="${y + 30}" r="14" fill="${c}"><animate attributeName="r" values="14;18;14" dur="1.6s" begin="${(i % 2) * 0.8}s" repeatCount="indefinite"/></circle>`).join('')
        + [10, 50, 90, 130].map((y, i) => `<path d="M-180 ${y + 30}h${300 - (i % 2) * 40}" stroke="#d7ccc8" stroke-width="10" stroke-linecap="round"/>`).join(''))
      + T(870, 280, `<g stroke="#ffb300" stroke-width="12" stroke-linecap="round">${rot(Array.from({ length: 12 }, (_, i) => `<path d="M0 -150V-122" transform="rotate(${i * 30})"/>`).join(''), 0, 0, [0, 360], 20)}</g><circle r="110" fill="#ffd54f"/><circle r="110" fill="#ffb300" opacity=".2"/>` + blinkEyes() + `<path d="M-50 30Q0 80 50 30" stroke="#6d4c41" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-66" cy="20" r="16" fill="#ff8a65" opacity=".5"/><circle cx="66" cy="20" r="16" fill="#ff8a65" opacity=".5"/>`
        + `<g transform="translate(130 60)">${rot(`<path d="M0 0q30 -40 60 -20" stroke="#ffb300" stroke-width="14" fill="none" stroke-linecap="round"/>`, 0, 0, [-10, 20, -10], 1)}</g>`)
      + T(820, 560, `<path d="M-220 0q26 -60 52 0q14 -30 28 0q26 -60 52 0q14 -30 28 0q26 -60 52 0q14 -30 28 0q26 -60 52 0q14 -30 28 0" stroke="#7e57c2" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="560" stroke-dashoffset="560"><animate attributeName="stroke-dashoffset" values="560;0;0" keyTimes="0;.7;1" dur="4s" repeatCount="indefinite"/></path>`)),
    pts: { 'Verš': [15, 16], 'Strofa': [28, 7], 'Rým': [44, 18], 'Zosobnenie': [72, 47], 'Rytmus': [68, 93] },
  },

  /* ===== Rozprávanie (dejová krivka) ===== */
  rozpravanie: {
    svg: svg(sky('#e7f5ea', '#f6fbf4', 'ro0') + `<path d="M0 560Q110 520 260 470Q420 400 600 140Q760 330 900 420Q1050 500 1200 520V640H0z" fill="#a5d6a7"/><path d="M0 600Q300 560 600 580T1200 580V640H0z" fill="#81c784"/>`
      + `<path d="M100 520Q260 470 420 370Q530 260 600 150Q680 260 780 330Q950 450 1100 500" stroke="#6d4c41" stroke-width="7" fill="none" stroke-dasharray="16 12"/>`
      + [[100, 520, '#43a047', 'book'], [420, 370, '#fb8c00', 'knot'], [600, 150, '#e53935', 'star'], [780, 330, '#8e24aa', 'turn'], [1100, 500, '#1e88e5', 'smile']].map(([x, y, c, k]) => T(x, y, `<circle r="40" fill="#fff" stroke="${c}" stroke-width="7"/>` + (k === 'book' ? `<path d="M-22 -10q11 -6 22 0q11 -6 22 0v24q-11 -6 -22 0q-11 -6 -22 0z" fill="${c}"/>` : k === 'knot' ? `<path d="M-22 10q10 -30 22 0t22 -10M-10 -12q20 10 10 30" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>` : k === 'star' ? `<path d="M0 -24l7 14l16 2l-12 11l3 16l-14 -8l-14 8l3 -16l-12 -11l16 -2z" fill="${c}"/>` : k === 'turn' ? `<path d="M-16 10q-4 -26 20 -26h10" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M12 -26l-8 -10v20z" fill="${c}"/>` : `<circle cx="-9" cy="-6" r="4" fill="${c}"/><circle cx="9" cy="-6" r="4" fill="${c}"/><path d="M-14 6q14 14 28 0" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`))).join('')
      + `<path d="M600 110v-60" stroke="#5d4037" stroke-width="5"/><path d="M600 50h44l-10 12l10 12h-44z" fill="#ffb300"/>`
      + `<g><animateMotion path="M100 520Q260 470 420 370Q530 260 600 150Q680 260 780 330Q950 450 1100 500" dur="10s" repeatCount="indefinite"/><g transform="translate(0 -40)">${P({ h: 80, top: '#e53935', bottom: '#37474f', style: 'cap', capColor: '#1e88e5', shadow: false })}</g></g>`),
    pts: { 'Úvod': [8, 89], 'Zápletka': [35, 67], 'Vyvrcholenie': [50, 6], 'Obrat': [65, 60], 'Rozuzlenie': [92, 88] },
  },

  /* ===== MŠ: Tvary okolo nás ===== */
  'ms-tvary': {
    svg: svg(sky('#d8effc', '#f2fafe', 'mt0') + `<path d="M0 520Q600 490 1200 520V640H0z" fill="#9ccc65"/>`
      + T(420, 520, shadow(0, 2, 170) + `<rect x="-140" y="-280" width="280" height="280" fill="#ffe082"/><path d="M-170 -272L0 -430L170 -272z" fill="#ef5350"/><path d="M-170 -272L0 -430L20 -416L-150 -262z" fill="#fff" opacity=".15"/><rect x="-110" y="-220" width="90" height="90" fill="#bbdefb" stroke="#fff" stroke-width="8"/><path d="M-65 -220v90M-110 -175h90" stroke="#fff" stroke-width="5"/><rect x="30" y="-170" width="80" height="170" fill="#8d6e63"/><circle cx="96" cy="-80" r="7" fill="#ffca28"/><circle cx="0" cy="-340" r="30" fill="#bbdefb" stroke="#fff" stroke-width="6"/>`)
      + T(900, 220, K.sun({ s: 1.3 }))
      + bob(T(790, 560, `<circle cy="-50" r="50" fill="#e53935"/><path d="M-50 -50Q0 -20 50 -50" stroke="#fff" stroke-width="6" fill="none"/><path d="M-6 -100Q20 -50 -6 0" stroke="#fff" stroke-width="6" fill="none"/><circle cx="-18" cy="-70" r="12" fill="#fff" opacity=".4"/>`), -30, 1)
      + T(1030, 560, shadow(0, 2, 60) + `<path d="M-60 0V-100L-20 -130H60V-30L20 0z" fill="#fff" stroke="#37474f" stroke-width="4" stroke-linejoin="round"/><path d="M-60 -100H20V0M20 -100L60 -130" stroke="#37474f" stroke-width="4" fill="none"/><g fill="#37474f"><circle cx="-36" cy="-76" r="7"/><circle cx="-20" cy="-50" r="7"/><circle cx="-4" cy="-24" r="7"/><circle cx="40" cy="-100" r="6"/></g>`)
      + T(1130, 560, `<ellipse cy="-110" rx="36" ry="12" fill="#bbdefb" stroke="#1e88e5" stroke-width="4"/><path d="M-36 -110V0Q0 14 36 0V-110" fill="#90caf9" stroke="#1e88e5" stroke-width="4"/><ellipse cy="-110" rx="36" ry="12" fill="#e3f2fd" stroke="#1e88e5" stroke-width="4"/>`)),
    pts: { 'Trojuholník': [35, 23], 'Štvorec': [26, 70], 'Obdĺžnik': [40, 84], 'Kruh': [75, 50], 'Guľa': [66, 96], 'Kocka a valec': [90, 62] },
  },

  /* ===== MŠ: Umývame si ruky ===== */
  'ms-ruky': {
    svg: svg(sky('#e0f5f8', '#f2fbfc', 'mr0') + `<g fill="#b2ebf2" stroke="#fff" stroke-width="4">${Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, c) => `<rect x="${c * 110 + (r % 2) * 55 - 55}" y="${r * 70}" width="110" height="70"/>`).join('')).join('')}</g><rect y="280" width="1200" height="360" fill="#e0f7fa"/>`
      + T(420, 470, `<path d="M-240 -40H240L200 120H-200z" fill="#fff" stroke="#cfd8dc" stroke-width="6"/><rect x="-260" y="-60" width="520" height="34" rx="12" fill="#eceff1" stroke="#cfd8dc" stroke-width="4"/><ellipse cy="-28" rx="180" ry="18" fill="#cfd8dc"/>`
        + `<path d="M-30 -60V-200H90V-170" stroke="#90a4ae" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-60" y="-80" width="60" height="20" rx="8" fill="#78909c"/>`
        + `<g fill="#4fc3f7">${[0, 1, 2, 3].map(i => `<ellipse cx="${84 + (i % 2) * 8}" cy="-150" rx="6" ry="12"><animate attributeName="cy" values="-150;-40" dur=".7s" begin="${i * 0.18}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
        + `<g transform="translate(-160 -90)"><rect x="-40" y="-26" width="80" height="44" rx="20" fill="#f48fb1"/><rect x="-30" y="-20" width="60" height="16" rx="8" fill="#f8bbd0"/></g>`)
      + T(800, 420, rot(`<path d="M-80 30q-30 -70 20 -90l70 -10q30 6 14 34l-50 16q26 20 -6 50z" fill="${SKIN}" stroke="${SKO}" stroke-width="4"/>`, 0, 0, [-8, 8, -8], 0.6) + rot(`<path d="M80 30q30 -70 -20 -90l-70 -10q-30 6 -14 34l50 16q-26 20 6 50z" fill="#f1c19f" stroke="${SKO}" stroke-width="4"/>`, 0, 0, [8, -8, 8], 0.6)
        + `<g fill="#fff" stroke="#b3e5fc" stroke-width="3">${[[-70, -80, 16], [60, -90, 12], [-20, -110, 10], [90, -40, 14], [-100, -20, 10], [20, 40, 12]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}"><animate attributeName="cy" values="${y};${y - 60}" dur="2s" begin="${i * 0.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" begin="${i * 0.3}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)
      + T(1050, 380, `<rect x="-14" y="-200" width="28" height="20" rx="4" fill="#8d6e63"/><path d="M-80 -190H80" stroke="#8d6e63" stroke-width="12" stroke-linecap="round"/>` + rot(`<rect x="-70" y="-186" width="140" height="260" rx="14" fill="#ffb74d"/><path d="M-70 30H70M-70 50H70" stroke="#fff" stroke-width="8"/><circle cy="-120" r="22" fill="#fff"/><path d="M-10 -126l8 8l14 -14" stroke="#ffb74d" stroke-width="5" fill="none"/>`, 0, -190, [-3, 3, -3], 3))),
    pts: { 'Voda': [42, 52], 'Mydlo': [22, 63], 'Trieme ruky': [67, 82], 'Vlastný uterák': [87, 64] },
  },

  /* ===== MŠ: Farby ===== */
  'ms-farby': {
    svg: svg(sky('#fffdf6', '#fbf3e2', 'mf0')
      + T(600, 300, (() => { const C = [[-80, -60], [80, -60], [0, 70]], R = 130, cid = i => `mfc${i}`; const circ = (i, f) => `<circle cx="${C[i][0]}" cy="${C[i][1]}" r="${R}" fill="${f}"/>`;
        return `<defs>${C.map((_, i) => `<clipPath id="${cid(i)}"><circle cx="${C[i][0]}" cy="${C[i][1]}" r="${R}"/></clipPath>`).join('')}</defs>` + circ(0, '#e53935') + circ(1, '#fdd835') + circ(2, '#1e88e5')
          + `<g clip-path="url(#${cid(0)})">${circ(1, '#fb8c00')}${circ(2, '#8e24aa')}</g><g clip-path="url(#${cid(1)})"><g clip-path="url(#${cid(2)})">${circ(2, '#43a047')}</g></g><g clip-path="url(#${cid(0)})"><g clip-path="url(#${cid(1)})"><g clip-path="url(#${cid(2)})">${circ(2, '#6d4c41')}</g></g></g>`
          + C.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#fff" stroke-width="5"/>`).join('') + `<circle r="150" fill="none" stroke="#fff" stroke-width="0"><animate attributeName="r" values="140;150;140" dur="3s" repeatCount="indefinite"/></circle>`; })())
      + T(160, 470, `<path d="M-110 -40Q-130 -140 -10 -150Q110 -150 120 -60Q124 0 70 0Q40 -6 40 26Q30 70 -40 60Q-100 40 -110 -40z" fill="#d7ccc8" stroke="#a1887f" stroke-width="5"/><circle cx="20" cy="-40" r="22" fill="#fffdf6"/>${[[-70, -60, '#e53935'], [-40, -110, '#fdd835'], [20, -110, '#1e88e5'], [80, -80, '#43a047'], [-60, 0, '#fb8c00'], [-10, 30, '#8e24aa']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}"/>`).join('')}`)
      + T(1010, 470, rot(`<path d="M0 0L-100 -300" stroke="#8d6e63" stroke-width="16" stroke-linecap="round"/><rect x="-10" y="-30" width="22" height="40" rx="4" fill="#b0bec5" transform="rotate(-18)"/><path d="M-4 6q20 50 -10 70q-20 -40 10 -70z" fill="#8e24aa"/>`, -100, -300, [-6, 6, -6], 2) + `<g fill="#8e24aa" opacity=".8">${[0, 1, 2].map(i => `<circle cx="${-20 + i * 20}" cy="110" r="6"><animate attributeName="r" values="0;8;0" dur="1.5s" begin="${i * 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)),
    pts: { 'Červená': [33, 30], 'Oranžová': [50, 24], 'Žltá': [67, 30], 'Zelená': [57, 56], 'Modrá': [50, 76], 'Fialová': [43, 56] },
  },

  /* ===== MŠ: Moje pocity ===== */
  'ms-pocity': {
    svg: svg(sky('#f6effa', '#ede2f5', 'mp0')
      + [[180, '#ffd54f', '#fff8e1', 'joy'], [450, '#90caf9', '#e3f2fd', 'sad'], [750, '#ef5350', '#ffebee', 'angry'], [1020, '#ce93d8', '#f3e5f5', 'fear']].map(([x, c, bg, k], i) => T(x, 330, `<rect x="-120" y="-200" width="240" height="380" rx="30" fill="#000" opacity=".07" transform="translate(5 8)"/><rect x="-120" y="-200" width="240" height="380" rx="30" fill="${bg}" stroke="${c}" stroke-width="5"/>`
        + bob(`<circle cy="-20" r="96" fill="${c}"/><circle cx="-30" cy="-60" r="20" fill="#fff" opacity=".3"/>`
          + (k === 'joy' ? `<path d="M-46 -36q14 -18 28 0M18 -36q14 -18 28 0" stroke="#3e2723" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-50 4Q0 70 50 4z" fill="#6d2c1e"/><path d="M-30 30Q0 56 30 30z" fill="#ef7a8a"/><circle cx="-60" cy="0" r="14" fill="#ff8a65" opacity=".6"/><circle cx="60" cy="0" r="14" fill="#ff8a65" opacity=".6"/>`
            : k === 'sad' ? `<circle cx="-32" cy="-34" r="9" fill="#263238"/><circle cx="32" cy="-34" r="9" fill="#263238"/><path d="M-50 -62l30 10M50 -62l-30 10" stroke="#263238" stroke-width="6" stroke-linecap="round"/><path d="M-36 40Q0 10 36 40" stroke="#263238" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-34 -20q-8 20 0 30q8 -10 0 -30z" fill="#1e88e5"><animateTransform attributeName="transform" type="translate" values="0 0;0 40" dur="1.6s" repeatCount="indefinite"/></path>`
            : k === 'angry' ? `<path d="M-56 -66l40 18M56 -66l-40 18" stroke="#263238" stroke-width="9" stroke-linecap="round"/><circle cx="-32" cy="-32" r="9" fill="#263238"/><circle cx="32" cy="-32" r="9" fill="#263238"/><path d="M-40 34h80" stroke="#263238" stroke-width="9" stroke-linecap="round"/><g fill="none" stroke="#c62828" stroke-width="5" stroke-linecap="round"><path d="M-80 -120q-10 -20 0 -36M80 -120q10 -20 0 -36"><animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite"/></path></g>`
            : `<circle cx="-32" cy="-34" r="20" fill="#fff"/><circle cx="32" cy="-34" r="20" fill="#fff"/><circle cx="-32" cy="-32" r="9" fill="#263238"/><circle cx="32" cy="-32" r="9" fill="#263238"/><path d="M-50 -74q16 -12 32 -4M50 -74q-16 -12 -32 -4" stroke="#263238" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cy="30" rx="18" ry="24" fill="#263238"/>`), -6, 1.6 + i * 0.2)
        + `<rect x="-70" y="120" width="140" height="16" rx="8" fill="${c}" opacity=".5"/>`)).join('')),
    pts: { 'Radosť': [15, 82], 'Smútok': [38, 82], 'Hnev': [62, 82], 'Strach': [85, 82] },
  },
};

function blinkEyes() {
  return `<g><ellipse cx="-38" cy="-24" rx="12" ry="16" fill="#5d4037"><animate attributeName="ry" values="16;16;2;16" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></ellipse><ellipse cx="38" cy="-24" rx="12" ry="16" fill="#5d4037"><animate attributeName="ry" values="16;16;2;16" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></ellipse></g>`;
}
