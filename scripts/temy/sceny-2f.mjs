// Druhé kolo: šport, hudba, výtvarná výchova, zdravie.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, flame, steam, fig, SKIN, SKO } from './sceny-pomocne.mjs';

const note8 = (x, y, c = '#5c6bc0', s = 1) => T(x, y, `<ellipse cx="0" cy="0" rx="13" ry="10" transform="rotate(-20)" fill="${c}"/><path d="M11 -4V-56q14 6 20 22" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`, s);
const floatNotes = (x, y, c, n = 3) => Array.from({ length: n }, (_, i) => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 40 + i * 10} ${y - 120}" dur="3s" begin="${i}s" repeatCount="indefinite"/>${note8(0, 0, c, 0.9)}</g>`).join('');
const ball = (r = 22) => `<circle r="${r}" fill="#fff" stroke="#1e88e5" stroke-width="3"/><path d="M${-r} 0Q0 ${-r * 0.6} ${r} 0M0 ${-r}Q${r * 0.5} 0 0 ${r}" stroke="#ffca28" stroke-width="4" fill="none"/>`;

export default {
  /* ===== Volejbal ===== */
  volejbal: {
    svg: svg(sky('#dceefa', '#f3f9fd', 'vb0') + `<path d="M0 330H1200V640H0z" fill="#90a4ae"/><path d="M100 360H1100L1180 600H20z" fill="#ffb74d"/><path d="M100 360H1100L1180 600H20z" fill="none" stroke="#fff" stroke-width="8"/><path d="M600 360V600" stroke="#fff" stroke-width="6"/><path d="M420 360L390 600M780 360L810 600" stroke="#fff" stroke-width="5"/>`
      + `<path d="M596 140V600M604 140V600" stroke="#546e7a" stroke-width="8"/><path d="M600 170V330" stroke="#263238" stroke-width="0"/><rect x="560" y="170" width="80" height="130" fill="none"/><g stroke="#37474f" stroke-width="2" opacity=".7">${Array.from({ length: 7 }, (_, i) => `<path d="M560 ${180 + i * 18}H640"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<path d="M${560 + i * 20} 170V300"/>`).join('')}</g><path d="M556 172H644" stroke="#fff" stroke-width="8"/><path d="M590 300V310M610 300V310" stroke="#37474f" stroke-width="2"/>`
      + `<rect x="586" y="170" width="28" height="130" fill="none"/><path d="M570 170V300M630 170V300" stroke="#e53935" stroke-width="4"/>`
      + fig({ x: 260, y: 520, s: 1.25, top: '#1e88e5', bottom: '#0d47a1', lean: 22, la: [-30, -30], ra: [-34, -34], ll: [-30, 20], rl: [30, 10], hair: '#3e2723' })
      + fig({ x: 420, y: 480, s: 1.15, top: '#1e88e5', bottom: '#0d47a1', lean: -6, la: [170, 160], ra: [190, 200], ll: [4, 0], rl: [-6, 0], hair: '#f9a825' })
      + fig({ x: 880, y: 500, s: 1.15, top: '#e53935', bottom: '#b71c1c', lean: -4, la: [30, 20], ra: [-30, -20], ll: [10, 0], rl: [-10, 0], hair: '#212121', extra: '' }).replace('<g transform="translate(880 500) scale(1.15)">', '<g transform="translate(880 500) scale(-1.15 1.15)">')
      + fig({ x: 1010, y: 560, s: 1.2, top: '#e53935', bottom: '#b71c1c', lean: 10, la: [-20, -30], ra: [-30, -40], ll: [-10, 10], rl: [20, 0], hair: '#8d5a3b' }).replace('<g transform="translate(1010 560) scale(1.2)">', '<g transform="translate(1010 560) scale(-1.2 1.2)">')
      + `<path d="M260 420Q330 260 440 260Q560 150 760 330" stroke="#fff" stroke-width="3" stroke-dasharray="8 10" fill="none" opacity=".9"/>`
      + `<g><animateMotion path="M260 420Q330 260 440 280Q560 120 760 330" dur="3s" repeatCount="indefinite"/>${rot(ball(20), 0, 0, [0, 360], 1)}</g>`),
    pts: { 'Sieť': [50, 22], 'Odbitie zdola': [22, 87], 'Nahrávka zhora': [35, 42], 'Súperovo pole': [75, 92], 'Útočná čiara': [66, 72] },
  },

  /* ===== Atletika – skok do diaľky ===== */
  atletika: {
    svg: svg(sky('#d9eefb', '#f3faff', 'at0') + `<path d="M0 360Q600 330 1200 360V640H0z" fill="#8bc34a"/><g fill="#bdbdbd">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 64}" y="250" width="54" height="80" rx="8" opacity=".6"/>`).join('')}</g><path d="M0 330H1200" stroke="#9e9e9e" stroke-width="6"/>`
      + `<path d="M0 470H700L720 520H0z" fill="#e65100"/><path d="M0 470H700" stroke="#fff" stroke-width="4"/><g stroke="#fff" stroke-width="3" opacity=".6">${[100, 250, 400, 550].map(x => `<path d="M${x} 470l10 50"/>`).join('')}</g>`
      + `<rect x="690" y="466" width="26" height="56" fill="#fff"/><rect x="700" y="466" width="8" height="56" fill="#cfd8dc"/>`
      + `<path d="M730 470H1160L1180 530H740z" fill="#f2d98d"/><path d="M730 470H1160" stroke="#d6b25a" stroke-width="5"/><g fill="#e2c172">${[[800, 495], [900, 510], [1000, 490], [1100, 505]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="4"/>`).join('')}</g>`
      + `<g opacity=".25">${fig({ x: 300, y: 492, top: '#5c6bc0', bottom: '#283593', lean: 18, la: [50, 90], ra: [-50, -10], ll: [-30, 10], rl: [50, -20], shadow: false })}${fig({ x: 820, y: 300, top: '#5c6bc0', bottom: '#283593', lean: 10, la: [150, 160], ra: [130, 150], ll: [60, 0], rl: [40, 10], shadow: false })}</g>`
      + `<path d="M300 400Q530 380 710 400Q840 180 990 470" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-dasharray="8 10"/>`
      + `<g><animateMotion path="M100 0H410L600 0Q730 -230 890 70" dur="4s" repeatCount="indefinite"/>${T(0, 420, fig({ top: '#5c6bc0', bottom: '#283593', lean: 16, la: [40, 80], ra: [-40, 0], ll: [-28, 20], rl: [44, -10], shadow: false }))}</g>`
      + `<path d="M710 576H980" stroke="#fdd835" stroke-width="10"/><g stroke="#37474f" stroke-width="3">${Array.from({ length: 10 }, (_, i) => `<path d="M${712 + i * 30} 570v12"/>`).join('')}</g><path d="M980 560v30M710 560v30" stroke="#e53935" stroke-width="4"/>`),
    pts: { 'Rozbeh': [22, 87], 'Odrazové brvno': [59, 70], 'Let': [70, 38], 'Doskočisko': [85, 79], 'Meranie': [70, 95] },
  },

  /* ===== Olympijské hry a fair play ===== */
  olympizmus: {
    svg: svg(sky('#d3ecfb', '#f2f9fe', 'ol0') + `<path d="M0 470Q600 450 1200 470V640H0z" fill="#9ccc65"/>`
      + `<g fill="#fff" opacity=".9">${Array.from({ length: 12 }, (_, i) => `<path d="M${40 + i * 30} ${40 + (i % 3) * 30}l6 12l12 -2l-8 10l4 12l-12 -6l-10 8l2 -12l-10 -8l12 0z" fill="${['#ffca28', '#ef5350', '#42a5f5', '#66bb6a'][i % 4]}"><animateTransform attributeName="transform" type="translate" values="0 0;0 360" dur="${4 + (i % 3)}s" begin="${i * 0.3}s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + T(300, 520, `<rect x="-80" y="-170" width="160" height="170" fill="#ffd54f"/><rect x="-80" y="-170" width="160" height="16" fill="#ffe082"/><rect x="-240" y="-110" width="160" height="110" fill="#cfd8dc"/><rect x="-240" y="-110" width="160" height="14" fill="#eceff1"/><rect x="80" y="-80" width="160" height="80" fill="#ffab91"/><rect x="80" y="-80" width="160" height="12" fill="#ffccbc"/><circle cy="-90" r="30" fill="#fff" opacity=".6"/><path d="M-8 -104h10v34" stroke="#e0a800" stroke-width="8" fill="none"/><path d="M-170 -60q20 -16 30 0q0 14 -30 30h30" stroke="#90a4ae" stroke-width="7" fill="none"/><path d="M150 -50q20 -10 26 4q-4 10 -16 10q16 4 14 14q-6 12 -26 4" stroke="#e57373" stroke-width="6" fill="none"/>`
        + fig({ x: 0, y: -170, s: 1.1, top: '#1e88e5', bottom: '#0d47a1', la: [160, 170], ra: [-160, -170], ll: [6, 0], rl: [-6, 0], hair: '#3e2723', extra: `<path d="M0 -140l-10 30h20z" fill="#e53935"/><circle cy="-104" r="11" fill="#ffca28" stroke="#c49000" stroke-width="3"><animate attributeName="r" values="11;13;11" dur="1s" repeatCount="indefinite"/></circle>` })
        + fig({ x: -160, y: -110, s: 1, top: '#43a047', bottom: '#1b5e20', la: [30, 160], ra: [-20, -10], hair: '#f9a825', extra: `<circle cy="-100" r="9" fill="#cfd8dc" stroke="#90a4ae" stroke-width="3"/>` })
        + fig({ x: 160, y: -80, s: 1, top: '#e53935', bottom: '#b71c1c', la: [20, 10], ra: [-140, -170], hair: '#212121', extra: `<circle cy="-100" r="9" fill="#ffab91" stroke="#d84315" stroke-width="3"/>` }))
      + T(860, 470, shadow(0, 0, 90) + `<path d="M-30 0L-16 -190H16L30 0z" fill="#b0bec5"/><path d="M-90 -220H90L60 -180H-60z" fill="#90a4ae"/><path d="M-90 -220H90" stroke="#cfd8dc" stroke-width="6"/>` + flame(0, -218, 1.6))
      + T(1050, 160, rot(`<g fill="none" stroke="#7cb342" stroke-width="8" stroke-linecap="round"><path d="M-10 70Q-90 40 -80 -40"/><path d="M10 70Q90 40 80 -40"/></g><g fill="#8bc34a">${[[-74, -20, -30], [-80, 10, -10], [-70, 38, 20], [-50, 58, 40], [74, -20, 30], [80, 10, 10], [70, 38, -20], [50, 58, -40]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="8" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`, 0, 0, [-6, 6, -6], 3))),
    pts: { 'Stupne víťazov': [25, 93], 'Víťaz': [25, 23], 'Olympijský oheň': [72, 72], 'Olivový veniec': [87, 8] },
  },

  /* ===== Hudobné nástroje ===== */
  'hudobne-nastroje': {
    svg: svg(sky('#fdf6ee', '#f7ead8', 'hn0') + `<rect y="540" width="1200" height="100" fill="#c8a97e"/><rect y="540" width="1200" height="10" fill="#d8bd96"/>`
      + T(230, 290, `<g transform="rotate(-18)"><defs>${lg('hn1', '#c66a2c', '#8a3f12')}</defs><path d="M0 -190Q-60 -190 -64 -130Q-66 -96 -44 -84Q-66 -60 -66 -20Q-66 60 0 64Q66 60 66 -20Q66 -60 44 -84Q66 -96 64 -130Q60 -190 0 -190z" fill="url(#hn1)" stroke="#5d2e0f" stroke-width="4"/><path d="M-24 -96q-8 10 0 22M24 -96q8 10 0 22" stroke="#3e1f0a" stroke-width="5" fill="none"/><rect x="-12" y="-330" width="24" height="200" rx="6" fill="#2b1a10"/><path d="M-10 -350q10 -30 20 0q10 20 -10 24q-20 -4 -10 -24z" fill="#5d2e0f"/><path d="M-20 30h40" stroke="#2b1a10" stroke-width="8"/><g stroke="#f5f5f5" stroke-width="1.6">${[-6, -2, 2, 6].map(x => `<path d="M${x} -330V30"/>`).join('')}</g><path d="M-14 -30h28" stroke="#e0c08a" stroke-width="6"/></g>`
        + move(`<path d="M-180 -40L180 -150" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/><path d="M-176 -36L176 -142" stroke="#eceff1" stroke-width="2"/>`, '0 0;-60 18;0 0', 1.2) + floatNotes(60, -160, '#8e24aa'))
      + T(600, 540, shadow(0, 0, 140) + `<path d="M-130 -150V-20Q-130 0 -110 0H110Q130 0 130 -20V-150z" fill="#e53935"/><path d="M-130 -150L-90 -10L-40 -150L10 -10L60 -150L110 -10" stroke="#ffca28" stroke-width="6" fill="none"/><ellipse cy="-150" rx="130" ry="30" fill="#fff3e0" stroke="#d7ccc8" stroke-width="5"/><path d="M-130 -150V-20M130 -150V-20" stroke="#b71c1c" stroke-width="8"/>`
        + rot(`<path d="M-30 -160L-150 -280" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/><circle cx="-30" cy="-160" r="12" fill="#a1887f"/>`, -150, -280, [0, 14, 0], 0.5) + rot(`<path d="M30 -160L150 -280" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/><circle cx="30" cy="-160" r="12" fill="#a1887f"/>`, 150, -280, [14, 0, 14], 0.5)
        + `<g fill="none" stroke="#ffb74d" stroke-width="5" stroke-linecap="round">${[60, 90].map((r, i) => `<ellipse cy="-150" rx="${r + 60}" ry="${r / 2}"><animate attributeName="opacity" values="0;1;0" dur=".5s" begin="${i * 0.25}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`)
      // fujara: dlhá píšťala s vedľajšou vzduchovou trubicou a tromi dierkami dole
      + T(930, 560, `<g transform="rotate(8)"><rect x="-16" y="-500" width="32" height="490" rx="12" fill="#c9905a"/><rect x="-16" y="-500" width="10" height="490" fill="#dba875" opacity=".7"/><g stroke="#7a4a24" stroke-width="3" fill="none">${[-440, -360, -280, -200].map(y => `<path d="M-16 ${y}h32"/><path d="M-12 ${y + 10}q12 8 24 0"/>`).join('')}</g><rect x="22" y="-500" width="12" height="200" rx="5" fill="#b07a46"/><path d="M16 -300h18M16 -490h18" stroke="#7a4a24" stroke-width="6"/><g fill="#3e2310">${[-130, -96, -62].map(y => `<ellipse cx="0" cy="${y}" rx="7" ry="9"/>`).join('')}</g><rect x="-16" y="-24" width="32" height="14" fill="#7a4a24"/></g>` + floatNotes(40, -480, '#2e7d32'))),
    pts: { 'Husle': [19, 42], 'Bubon': [50, 75], 'Fujara': [78, 50], 'Zvuk': [60, 12] },
  },

  /* ===== Dynamika a tempo ===== */
  'dynamika-tempo': {
    svg: svg(sky('#f5eefa', '#ece0f5', 'dt0')
      + `<path d="M80 300L560 150M80 300L560 450" stroke="#8e24aa" stroke-width="10" stroke-linecap="round"/>`
      + `<path d="M80 300Q110 290 130 300T180 300T230 300T290 300T350 300T420 300T490 300T560 300" stroke="#ce93d8" stroke-width="6" fill="none"><animate attributeName="d" values="M80 300Q100 296 120 300T160 300T200 300T240 300T280 300T320 300T360 300T400 300;M80 300Q100 290 120 300T160 280T200 330T240 260T280 350T320 230T360 380T400 200" dur="3s" repeatCount="indefinite"/></path>`
      + [[110, 0.4, 0], [200, 0.6, .4], [300, 0.85, .8], [420, 1.15, 1.2], [520, 1.5, 1.6]].map(([x, s, d]) => `<g transform="translate(${x} 300) scale(${s})"><g><animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur="1s" begin="${d}s" repeatCount="indefinite"/>${note8(0, 24, '#6a1b9a')}</g></g>`).join('')
      + T(160, 470, `<path d="M-40 -30h30l40 -30v120l-40 -30h-30z" fill="#b39ddb"/><path d="M50 -10q10 10 0 20" stroke="#b39ddb" stroke-width="5" fill="none"/>`)
      + T(520, 520, `<path d="M-60 -50h50l60 -50v200l-60 -50h-50z" fill="#7b1fa2"/>${[0, 1, 2].map(i => `<path d="M${70 + i * 28} ${-40 - i * 14}q${30 + i * 10} ${40 + i * 14} 0 ${80 + i * 28}" stroke="#7b1fa2" stroke-width="7" fill="none" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur=".8s" begin="${i * 0.2}s" repeatCount="indefinite"/></path>`).join('')}`)
      + T(920, 560, shadow(0, 0, 120) + `<path d="M-110 0L-50 -400H50L110 0z" fill="#8d5a3b"/><path d="M-50 -400H50L46 -370H-46z" fill="#6d4430"/><path d="M-70 -40L-36 -330H36L70 -40z" fill="#f3e1c6"/><g stroke="#a1785a" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<path d="M-10 ${-80 - i * 28}h20"/>`).join('')}</g>`
        + rot(`<path d="M0 -60V-360" stroke="#455a64" stroke-width="8" stroke-linecap="round"/><rect x="-18" y="-280" width="36" height="30" rx="4" fill="#ffca28"/>`, 0, -60, [-28, 28, -28], 1.2) + `<circle cy="-60" r="14" fill="#263238"/><rect x="-60" y="-34" width="120" height="20" rx="4" fill="#6d4430"/>`)),
    pts: { 'Pianissimo': [12, 64], 'Crescendo': [30, 20], 'Fortissimo': [46, 66], 'Metronóm': [77, 8] },
  },

  /* ===== Noty a rytmus ===== */
  'noty-rytmus': {
    svg: svg(sky('#fff8ef', '#fbefdf', 'nr0') + panel(60, 70, 1080, 300, '#fffdf8', '#ecdcc4', 24)
      + `<g stroke="#5d4037" stroke-width="3">${[0, 1, 2, 3, 4].map(i => `<path d="M100 ${150 + i * 34}H1100"/>`).join('')}</g><path d="M100 150V286M1094 150V286M1100 150V286" stroke="#5d4037" stroke-width="5"/>`
      + `<path d="M330 150V286" stroke="#e53935" stroke-width="7"/><path d="M570 150V286M830 150V286" stroke="#5d4037" stroke-width="4"/>`
      + `<g fill="#3e2723"><g transform="translate(200 252)"><ellipse rx="24" ry="16" transform="rotate(-20)"/><ellipse rx="12" ry="8" transform="rotate(-50)" fill="#fffdf8"/></g>`
      + `<g transform="translate(400 235)"><ellipse rx="20" ry="14" transform="rotate(-20)"/><ellipse rx="10" ry="6" transform="rotate(-40)" fill="#fffdf8"/><path d="M18 -4V-110" stroke="#3e2723" stroke-width="5"/></g>`
      + `<g transform="translate(640 252)"><ellipse rx="20" ry="14" transform="rotate(-20)"/><path d="M18 -4V-110" stroke="#3e2723" stroke-width="5"/></g><g transform="translate(720 235)"><ellipse rx="20" ry="14" transform="rotate(-20)"/><path d="M18 -4V-93" stroke="#3e2723" stroke-width="5"/></g><path d="M656 -2L740 -2" transform="translate(0 144)" stroke="#3e2723" stroke-width="14"/>`
      + `<g transform="translate(920 218)"><ellipse rx="20" ry="14" transform="rotate(-20)"/><path d="M18 -4V-100" stroke="#3e2723" stroke-width="5"/></g>`
      + `<path d="M1030 180l18 22l-16 18l20 26q-30 -10 -20 18" stroke="#3e2723" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`
      + `<g><animateMotion path="M200 120H400H640H720H920H1040" dur="6s" repeatCount="indefinite"/><circle r="14" fill="#ff7043"/><circle r="22" fill="#ff7043" opacity=".25"/></g>`
      + T(600, 520, rot(`<path d="M-80 0q-16 -50 14 -60l44 -6q18 4 8 22l-30 10q16 14 -4 30z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/>`, -40, 0, [0, 18, 0], 0.5) + rot(`<path d="M80 0q16 -50 -14 -60l-44 -6q-18 4 -8 22l30 10q-16 14 4 30z" fill="#f1c19f" stroke="${SKO}" stroke-width="3"/>`, 40, 0, [0, -18, 0], 0.5)
        + `<g stroke="#ffb300" stroke-width="5" stroke-linecap="round"><path d="M-10 -100v-24M-40 -90l-14 -18M20 -90l14 -18"><animate attributeName="opacity" values="1;0;1" dur=".5s" repeatCount="indefinite"/></path></g>`)),
    pts: { 'Celá nota': [16, 49], 'Polová nota': [34, 12], 'Štvrťová nota': [77, 12], 'Dve osminové': [57, 12], 'Pomlčka': [87, 49], 'Taktová čiara': [28, 52], 'Tlieskanie': [50, 92] },
  },

  /* ===== Miešanie farieb ===== */
  'miesanie-farieb': {
    svg: svg(sky('#fffaf2', '#f8eedd', 'mf0')
      + T(330, 330, `<circle r="230" fill="#fff" stroke="#e8dcc8" stroke-width="6"/>` + rot(['#fdd835', '#fb8c00', '#e53935', '#8e24aa', '#1e88e5', '#43a047'].map((c, i) => `<path d="M0 0L${r1(200 * Math.sin(i * Math.PI / 3))} ${r1(-200 * Math.cos(i * Math.PI / 3))}A200 200 0 0 1 ${r1(200 * Math.sin((i + 1) * Math.PI / 3))} ${r1(-200 * Math.cos((i + 1) * Math.PI / 3))}z" fill="${c}"/>`).join('') + `<circle r="60" fill="#fff"/>`, 0, 0, [0, 0], 1)
        + [0, 2, 4].map(i => `<circle cx="${r1(140 * Math.sin((i + 0.5) * Math.PI / 3))}" cy="${r1(-140 * Math.cos((i + 0.5) * Math.PI / 3))}" r="16" fill="#fff" stroke="#37474f" stroke-width="4"/>`).join(''))
      + T(870, 420, `<ellipse cy="110" rx="300" ry="60" fill="#e9dcc6"/>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;70 40;70 40;0 0" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/><circle cx="-120" cy="-140" r="90" fill="#fdd835"/><circle cx="-150" cy="-170" r="22" fill="#fff" opacity=".4"/></g>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-70 40;-70 40;0 0" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/><circle cx="160" cy="-140" r="90" fill="#1e88e5"/><circle cx="130" cy="-170" r="22" fill="#fff" opacity=".4"/></g>`
        + `<circle cx="20" cy="-100" r="0" fill="#43a047"><animate attributeName="r" values="0;0;100;100;0" keyTimes="0;.35;.45;.8;1" dur="6s" repeatCount="indefinite"/></circle>`
        + rot(`<path d="M20 -100L200 -330" stroke="#8d6e63" stroke-width="14" stroke-linecap="round"/><path d="M20 -100l-14 -10l10 -18l18 8z" fill="#43a047"/><rect x="24" y="-142" width="20" height="30" rx="4" fill="#b0bec5" transform="rotate(38 34 -127)"/>`, 200, -330, [-6, 10, -6], 2))),
    pts: { 'Základné farby': [27, 4], 'Zmiešané farby': [16, 80], 'Žltá': [62, 36], 'Modrá': [86, 36], 'Zelená': [74, 62] },
  },

  /* ===== Triedenie odpadu ===== */
  'triedenie-odpadu': {
    svg: svg(sky('#eaf5e6', '#f5faf2', 'to0') + `<rect y="500" width="1200" height="140" fill="#b0bec5"/><rect y="500" width="1200" height="12" fill="#cfd8dc"/>` + K.tree({ x: 1130, y: 500, s: 0.9, shadow: false }) + K.bush({ x: 60, y: 504, s: 0.9 })
      + [[180, '#1e88e5', 'paper'], [460, '#fdd835', 'plast'], [740, '#43a047', 'glass'], [1020, '#795548', 'bio']].map(([x, c, k], i) => T(x, 500, shadow(0, 0, 100)
        + `<path d="M-90 -230H90L76 0H-76z" fill="${c}"/><path d="M-90 -230H-60L-50 0H-76z" fill="#fff" opacity=".15"/>`
        + rot(`<rect x="-100" y="-262" width="200" height="34" rx="10" fill="${c}"/><rect x="-100" y="-262" width="200" height="34" rx="10" fill="#000" opacity=".15"/><rect x="-30" y="-276" width="60" height="16" rx="6" fill="#000" opacity=".25"/>`, -100, -230, [0, 0, -40, -40, 0], 4, ` keyTimes="0;${(0.1 + i * 0.2).toFixed(2)};${(0.15 + i * 0.2).toFixed(2)};${(0.25 + i * 0.2).toFixed(2)};1"`)
        + `<g transform="translate(0 -110)"><circle r="44" fill="#fff" opacity=".9"/>${k === 'paper' ? '<rect x="-24" y="-28" width="48" height="56" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/><path d="M-14 -14h28M-14 -2h28M-14 10h20" stroke="#90a4ae" stroke-width="4"/>' : k === 'plast' ? '<path d="M-12 -34h24v10l8 10v44q0 6 -6 6h-28q-6 0 -6 -6v-44l8 -10z" fill="#81d4fa" stroke="#0288d1" stroke-width="3"/>' : k === 'glass' ? '<path d="M-20 -30h40v8q10 8 10 22v28q0 6 -6 6h-48q-6 0 -6 -6v-28q0 -14 10 -22z" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/>' : '<path d="M-14 -20q-16 30 0 50q14 4 28 0q16 -20 0 -50q-14 -6 -28 0z" fill="#e53935"/><path d="M0 -20q4 -14 14 -16" stroke="#5d4037" stroke-width="4" fill="none"/><path d="M-10 -6q10 10 0 26" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>'}</g>`
        + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${(0.1 + i * 0.2).toFixed(2)};${(0.12 + i * 0.2).toFixed(2)};${(0.22 + i * 0.2).toFixed(2)};${(0.24 + i * 0.2).toFixed(2)};1" dur="4s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 -420;0 -420;0 -420;0 -240;0 -240;0 -240" keyTimes="0;${(0.1 + i * 0.2).toFixed(2)};${(0.12 + i * 0.2).toFixed(2)};${(0.22 + i * 0.2).toFixed(2)};${(0.24 + i * 0.2).toFixed(2)};1" dur="4s" repeatCount="indefinite"/><circle r="22" fill="#fff" stroke="${c}" stroke-width="5"/></g>`)).join('')),
    pts: { 'Papier': [15, 92], 'Plasty': [38, 92], 'Sklo': [62, 92], 'Bioodpad': [85, 92], 'Farby nádob': [50, 20] },
  },

  /* ===== Zdravá výživa ===== */
  'zdrava-vyziva': {
    svg: svg(sky('#fffbea', '#fdf2cc', 'zv0') + `<rect y="560" width="1200" height="80" fill="#e8d5b0"/>`
      + T(500, 560, `<path d="M-330 0L0 -480L330 0z" fill="#fff" stroke="#e0d0a8" stroke-width="6"/><path d="M-330 0L-220 -160H220L330 0z" fill="#dcedc8"/><path d="M-220 -160L-110 -320H110L220 -160z" fill="#fff3e0"/><path d="M-110 -320L0 -480L110 -320z" fill="#fce4ec"/><path d="M-220 -160H220M-110 -320H110" stroke="#e0d0a8" stroke-width="6"/>`
        + `<g transform="translate(-180 -40)"><path d="M-36 0q-6 -40 36 -44q42 4 36 44z" fill="#d7a35a"/><path d="M-24 -20h48" stroke="#b07a2a" stroke-width="3"/></g>` + K.apple({ x: -90, y: -20, s: 1.3 }) + K.carrot({ x: 0, y: -10, s: 1.2 }) + K.cabbage({ x: 90, y: -10, s: 1.1 }) + `<g transform="translate(190 -40)"><circle r="22" fill="#fdd835"/><circle cx="18" cy="10" r="20" fill="#fbc02d"/></g>`
        + `<g transform="translate(-110 -210)"><rect x="-22" y="-60" width="44" height="64" rx="6" fill="#fff" stroke="#90caf9" stroke-width="3"/><path d="M-22 -40h44" stroke="#90caf9" stroke-width="10"/></g><g transform="translate(-20 -200)"><path d="M-30 0l30 -40l30 40z" fill="#ffe082" stroke="#ffb300" stroke-width="3"/><circle cx="-6" cy="-12" r="4" fill="#ffca28"/></g><g transform="translate(60 -200)"><ellipse rx="28" ry="20" fill="#fff" stroke="#e0e0e0" stroke-width="3"/><circle cx="4" r="10" fill="#ffca28"/></g><g transform="translate(130 -210)"><path d="M-30 0q30 -26 60 0q-30 20 -60 0zM30 0l14 -12v24z" fill="#81d4fa"/></g>`
        + `<g transform="translate(-30 -370)"><rect x="-20" y="-20" width="40" height="40" rx="4" fill="#795548"/><path d="M-20 -6h40M-6 -20v40" stroke="#5d4037" stroke-width="3"/></g><g transform="translate(30 -370)"><circle r="18" fill="#ec407a"/><path d="M-16 0l-12 -10v20zM16 0l12 -10v20z" fill="#ec407a"/></g>`)
      + T(880, 520, shadow(0, 2, 60) + `<path d="M-40 -200H40L32 0H-32z" fill="#e1f5fe" stroke="#81d4fa" stroke-width="5"/><path d="M-37 -140H37L32 -4H-32z" fill="#4fc3f7"><animate attributeName="d" values="M-37 -140H37L32 -4H-32z;M-37 -60H37L32 -4H-32z;M-37 -140H37L32 -4H-32z" dur="6s" repeatCount="indefinite"/></path><path d="M-24 -180V-20" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>`)
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -40;0 0" dur=".8s" repeatCount="indefinite"/>${fig({ x: 1070, y: 500, s: 1.2, top: '#43a047', bottom: '#1565c0', la: [150, 170], ra: [-150, -170], ll: [20, -10], rl: [-20, 10], hair: '#8d5a3b' })}</g><ellipse cx="1070" cy="502" rx="40" ry="7" fill="#000" opacity=".12"/>`),
    pts: { 'Spodok pyramídy': [42, 80], 'Stred pyramídy': [42, 55], 'Vrchol pyramídy': [42, 30], 'Voda': [73, 47], 'Pohyb': [89, 26] },
  },
};
