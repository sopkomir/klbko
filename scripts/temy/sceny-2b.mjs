// Druhé kolo: chémia a meranie.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, bench, beaker, flame, burner, tripod, stand, steam, bubbles } from './sceny-pomocne.mjs';

const wall = (id, a = '#eef4f6', b = '#e2ebef') => sky(a, b, id) + `<g stroke="#d5e0e5" stroke-width="2">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${80 + i * 80}H1200"/>`).join('')}</g>`;
const lemon = (x, y, s = 1) => T(x, y, `<ellipse rx="40" ry="30" fill="#fdd835"/><ellipse cx="-38" rx="8" ry="6" fill="#fbc02d"/><ellipse cx="38" rx="8" ry="6" fill="#fbc02d"/><ellipse cx="-12" cy="-10" rx="14" ry="7" fill="#fff59d"/>`, s);
const soap = (x, y, s = 1) => T(x, y, `<rect x="-44" y="-26" width="88" height="52" rx="20" fill="#b39ddb"/><rect x="-36" y="-20" width="72" height="20" rx="10" fill="#d1c4e9"/><g fill="#fff" stroke="#e1bee7" stroke-width="2"><circle cx="30" cy="-34" r="10"/><circle cx="44" cy="-48" r="6"/></g>`, s);
const drop = (x, y, s = 1, c = '#4fc3f7') => T(x, y, `<path d="M0 -40C14 -18 26 -6 26 10A26 26 0 0 1 -26 10C-26 -6 -14 -18 0 -40z" fill="${c}"/><ellipse cx="-8" cy="4" rx="6" ry="10" fill="#fff" opacity=".6"/>`, s);

export default {
  /* ===== Zmesi a ich oddeľovanie ===== */
  zmesi: {
    svg: svg(wall('zm0') + bench(540)
      + stand(640, 540, 420, 560, 210)
      // lievik s filtračným papierom
      + `<path d="M470 200H650L580 290V340H540V290z" fill="#e3f2fd" fill-opacity=".5" stroke="#90a4ae" stroke-width="4" stroke-linejoin="round"/><path d="M486 206H634L560 300z" fill="#fffde7" stroke="#e0d8b0" stroke-width="3"/><path d="M510 214H610L560 270z" fill="#bca07a"><animate attributeName="d" values="M540 240H580L560 262z;M510 214H610L560 270z;M510 214H610L560 270z" dur="6s" repeatCount="indefinite"/></path><g fill="#8d6e4a">${[[530, 222], [552, 230], [580, 220], [568, 246], [546, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`
      + `<path d="M560 340v6" stroke="#4fc3f7" stroke-width="5"/><g fill="#4fc3f7">${[0, 1, 2].map(i => `<ellipse cx="560" cy="350" rx="5" ry="8"><animate attributeName="cy" values="350;470" dur="1.2s" begin="${i * 0.4}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
      + beaker(560, 540, 150, 170, '#b3e5fc', 0.32)
      // naliatie zmesi z kadičky
      + T(270, 170, rot(`<g transform="rotate(-38)">${beaker(0, 90, 120, 140, '#a1887f', 0.55, { shadow: false })}<g fill="#6d4c41">${[[-30, 60], [-10, 74], [14, 66], [30, 78], [-20, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g></g>`, 0, 0, [-4, 4, -4], 4)
        + `<path d="M74 -20Q140 -10 220 40" stroke="#a1887f" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="20 14"><animate attributeName="stroke-dashoffset" values="68;0" dur=".8s" repeatCount="indefinite"/></path>`)
      // odparovanie
      + tripod(900, 540, 170, 170) + burner(900, 540, 0.85)
      + `<path d="M820 360Q900 400 980 360" fill="#e0e0e0" stroke="#9e9e9e" stroke-width="4"/><path d="M836 366Q900 392 964 366" fill="#b3e5fc"><animate attributeName="d" values="M836 366Q900 392 964 366;M870 376Q900 384 930 376;M836 366Q900 392 964 366" dur="8s" repeatCount="indefinite"/></path><g fill="#fff" stroke="#cfd8dc" stroke-width="1.5">${[[880, 378], [900, 382], [918, 377]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(20 ${x} ${y})"/>`).join('')}</g>`
      + steam(900, 330, 3, '#ffffff', 34)),
    pts: { 'Zmes piesku a vody': [22, 20], 'Filtračný papier': [47, 30], 'Filtrát': [47, 78], 'Odparovanie': [75, 42] },
  },

  /* ===== Horenie a hasenie ===== */
  horenie: {
    svg: svg(sky('#2b2f44', '#3d3550', 'ho0') + `<circle cx="330" cy="300" r="190" fill="#ffb74d" opacity=".12"><animate attributeName="r" values="180;200;180" dur="1s" repeatCount="indefinite"/></circle>` + bench(500, '#8d6e4a', '#6d4c33')
      + T(330, 500, shadow(0, 0, 60) + `<rect x="-34" y="-200" width="68" height="200" rx="8" fill="#fff3e0"/><rect x="-34" y="-200" width="22" height="200" fill="#ffffff" opacity=".6"/><path d="M-34 -196q14 16 26 0q10 22 22 0q10 14 20 0v20h-68z" fill="#ffe0b2"/><path d="M0 -200v-22" stroke="#3e2723" stroke-width="4"/>` + flame(0, -214, 1.2))
      // sviečka pod pohárom – plameň zhasne, stúpa dym
      + T(800, 500, shadow(0, 0, 90) + `<rect x="-34" y="-140" width="68" height="140" rx="8" fill="#fff3e0"/><rect x="-34" y="-140" width="22" height="140" fill="#ffffff" opacity=".6"/><path d="M0 -140v-20" stroke="#3e2723" stroke-width="4"/>`
        + `<g><animateTransform attributeName="transform" type="scale" values="1;1;.2;0;0;1" keyTimes="0;.3;.5;.52;.98;1" dur="8s" repeatCount="indefinite" additive="sum"/><g transform="translate(0 -152)">${flame(0, 0, 0.8)}</g></g>`
        + `<g fill="none" stroke="#b0bec5" stroke-width="6" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;.5;.6;.9;1" dur="8s" repeatCount="indefinite"/><path d="M0 -160q-14 -20 0 -40t0 -40t0 -40"/></g>`
        + `<path d="M-110 0V-300Q-110 -330 -80 -330H80Q110 -330 110 -300V0" fill="#bbdefb" fill-opacity=".18" stroke="#90caf9" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -300V-30" stroke="#fff" stroke-width="10" opacity=".35" stroke-linecap="round"/>`
        + `<g fill="#4fc3f7">${[[-60, -240], [50, -260], [-30, -180], [60, -150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9"><animate attributeName="r" values="9;9;0;0;9" keyTimes="0;.2;.5;.98;1" dur="8s" begin="0s" repeatCount="indefinite"/></circle>`).join('')}</g>`)
      // trojuholník horenia
      + T(1050, 170, panel(-120, -130, 240, 250, '#fffaf2', '#e8d6bb', 22) + `<path d="M0 -84L84 66H-84z" fill="none" stroke="#e53935" stroke-width="10" stroke-linejoin="round"/>`
        + T(0, -84, `<circle r="30" fill="#fff"/>` + flame(0, 20, 0.36)) + T(-84, 66, `<circle r="30" fill="#e3f2fd"/><circle r="16" fill="#4fc3f7"/><circle cx="-5" cy="-5" r="5" fill="#fff"/>`)
        + T(84, 66, `<circle r="30" fill="#efebe9"/><rect x="-20" y="-8" width="40" height="16" rx="6" fill="#8d6e4a"/><rect x="-14" y="-20" width="34" height="14" rx="6" fill="#a1887f"/>`))),
    pts: { 'Horiaca sviečka': [28, 50], 'Pohár': [67, 28], 'Dym po zhasnutí': [67, 54], 'Trojuholník horenia': [87, 4] },
  },

  /* ===== Chemická reakcia (zákon zachovania hmotnosti) ===== */
  'chemicka-reakcia': {
    svg: svg(wall('cr0', '#f3f6f9', '#e7edf2') + bench(560)
      // váha
      + T(600, 560, shadow(0, 0, 200) + `<path d="M-200 0L-180 -60H180L200 0z" fill="#546e7a"/><rect x="-170" y="-80" width="340" height="24" rx="8" fill="#90a4ae"/><rect x="-90" y="-46" width="180" height="40" rx="8" fill="#263238"/>` + `<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.66;.68;.97;1" dur="6s" repeatCount="indefinite"/>${num('250', -56, -40, 16, 28, '#69f0ae', 4, 18)}</g><g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.66;.68;.97;1" dur="6s" repeatCount="indefinite"/>${num('248', -56, -40, 16, 28, '#ffca28', 4, 18)}</g>`)
      // fľaša so šumivou tabletou
      + T(600, 480, `<path d="M-70 0V-170Q-70 -210 -30 -230V-280H30V-230Q70 -210 70 -170V0z" fill="#e1f5fe" fill-opacity=".45" stroke="#90a4ae" stroke-width="5" stroke-linejoin="round"/><path d="M-62 -8V-150Q0 -140 62 -150V-8z" fill="#fff59d" opacity=".85"/><path d="M-50 -170V-20" stroke="#fff" stroke-width="10" opacity=".5" stroke-linecap="round"/>`
        + bubbles(-50, 50, -16, -150, 14, '#ffffff', 7) + `<path d="M-14 -250h28v34q0 10 -14 14q-14 -4 -14 -14z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/><g fill="#fff">${[[-6, -200], [4, -190], [-2, -178]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4"><animate attributeName="cy" values="${y};-20" dur="1.6s" begin="${i * 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -70;0 -70;0 0" keyTimes="0;.6;.66;.95;1" dur="6s" repeatCount="indefinite"/><rect x="-36" y="-306" width="72" height="34" rx="8" fill="#43a047"/><path d="M-36 -296h72M-36 -286h72" stroke="#2e7d32" stroke-width="3"/></g>`
        + `<g fill="none" stroke="#cfd8dc" stroke-width="6" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.62;.7;.9;1" dur="6s" repeatCount="indefinite"/><path d="M-16 -290q-16 -30 0 -60M16 -290q16 -30 0 -60"/></g>`)
      + T(220, 330, panel(-130, -150, 260, 300) + `<rect x="-90" y="70" width="180" height="20" rx="6" fill="#546e7a"/><rect x="-46" y="94" width="92" height="30" rx="6" fill="#263238"/>` + num('250', -32, 99, 10, 20, '#69f0ae', 3, 12)
        + `<path d="M-70 70V-30Q-70 -60 -50 -70V-100H-20V-70Q0 -60 0 -30V70z" fill="#e1f5fe" stroke="#90a4ae" stroke-width="4"/><path d="M-66 66V-10H-4V66z" fill="#b3e5fc"/><rect x="-54" y="-118" width="38" height="20" rx="5" fill="#43a047"/><ellipse cx="44" cy="60" rx="30" ry="10" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>`)
      + T(980, 330, panel(-130, -150, 260, 300) + `<path d="M-60 -30h120M-60 20h120" stroke="#455a64" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="100" r="30" fill="#43a047"/><path d="M-14 100l10 10l18 -20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)),
    pts: { 'Uzavretá fľaša': [50, 55], 'Bublinky': [56, 42], 'Váha': [50, 92], 'Otvorenie': [50, 12] },
  },

  /* ===== Kyseliny a zásady ===== */
  'kyseliny-zasady': {
    svg: svg(wall('kz0', '#f7f6fb', '#ebe8f3') + bench(540)
      + `<defs><linearGradient id="kz1" x1="0" x2="1"><stop offset="0" stop-color="#d32f2f"/><stop offset=".25" stop-color="#ff9800"/><stop offset=".4" stop-color="#fdd835"/><stop offset=".5" stop-color="#66bb6a"/><stop offset=".7" stop-color="#26a69a"/><stop offset=".85" stop-color="#1e88e5"/><stop offset="1" stop-color="#1a3d9e"/></linearGradient></defs>`
      + `<rect x="150" y="60" width="900" height="50" rx="25" fill="url(#kz1)"/><rect x="150" y="60" width="900" height="18" rx="9" fill="#fff" opacity=".25"/><g fill="#fff">${Array.from({ length: 15 }, (_, i) => `<circle cx="${175 + i * (850 / 14)}" cy="85" r="4"/>`).join('')}</g>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;360 0;360 0;720 0;720 0;0 0" keyTimes="0;.2;.33;.53;.66;.86;1" dur="9s" repeatCount="indefinite"/><path d="M252 40l-16 -26h32z" fill="#37474f"/><path d="M252 120v14" stroke="#37474f" stroke-width="4"/></g>`
      + [[252, '#e53935', 'lemon'], [612, '#8e24aa', 'drop'], [972, '#43a047', 'soap']].map(([x, c, it]) => beaker(x, 540, 170, 200, c, 0.55) + T(x, 300, `<rect x="-8" y="-60" width="16" height="70" rx="6" fill="#e3f2fd" stroke="#90a4ae" stroke-width="3"/><path d="M-14 -90h28v34h-28z" fill="#37474f" rx="8"/><ellipse cx="0" cy="18" rx="6" ry="9" fill="${c}"><animate attributeName="cy" values="18;150" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.9;1" dur="1.6s" repeatCount="indefinite"/></ellipse>`)
        + (it === 'lemon' ? lemon(x - 140, 520, 0.9) : it === 'drop' ? drop(x - 130, 530, 0.9) : soap(x + 140, 530, 0.9))).join('')),
    pts: { 'Škála pH': [50, 3], 'Kyslý roztok': [21, 75], 'Neutrálny roztok': [51, 75], 'Zásaditý roztok': [81, 75] },
  },

  /* ===== Voda: pitná a odpadová ===== */
  'voda-chemia': {
    svg: svg(sky('#d9effc', '#f1f9ff', 'vc0') + `<path d="M0 330q300 -20 600 0t600 0V640H0z" fill="#a5d67a"/><rect y="360" width="1200" height="280" fill="#8d6e4a"/><path d="M0 360q300 -10 600 0t600 0" stroke="#7cb342" stroke-width="16" fill="none"/>`
      + T(100, 360, `${shadow(0, 2, 90)}<rect x="-70" y="-150" width="140" height="150" fill="#ffe0b2"/><path d="M-90 -146l90 -80l90 80z" fill="#e57373"/><rect x="-20" y="-70" width="40" height="70" fill="#8d6e63"/><rect x="-56" y="-120" width="34" height="30" fill="#bbdefb" stroke="#fff" stroke-width="4"/><rect x="22" y="-120" width="34" height="30" fill="#bbdefb" stroke="#fff" stroke-width="4"/>`)
      + `<path d="M150 410H1080" stroke="#546e7a" stroke-width="30"/><path d="M150 410H1080" stroke="#78909c" stroke-width="18"/>` + flow('M160 410H1080', '#795548', 10, 8, 6)
      + T(340, 410, `<rect x="-70" y="-110" width="140" height="220" rx="10" fill="#cfd8dc" stroke="#78909c" stroke-width="4"/><g stroke="#455a64" stroke-width="7">${[-44, -22, 0, 22, 44].map(x => `<path d="M${x} -100V100"/>`).join('')}</g><g><path d="M-50 -30q20 -20 40 0" stroke="#8d6e63" stroke-width="10" fill="none"/><rect x="10" y="10" width="34" height="22" rx="4" fill="#e57373"/><path d="M-40 50l24 -6l6 16z" fill="#fdd835"/></g>`)
      + T(565, 420, `<path d="M-110 -100H110V110H-110z" fill="#4e6b7a" stroke="#37474f" stroke-width="6"/><rect x="-104" y="-60" width="208" height="166" fill="#6d8e9c"/><path d="M-104 50Q0 30 104 50V106H-104z" fill="#6d4c33"><animate attributeName="d" values="M-104 80Q0 70 104 80V106H-104z;M-104 50Q0 30 104 50V106H-104z;M-104 80Q0 70 104 80V106H-104z" dur="8s" repeatCount="indefinite"/></path><g fill="#5d4037">${[[-60, -40], [10, -30], [50, -50], [-20, -10]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5"><animate attributeName="cy" values="${y};70" dur="${3 + i}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)
      + T(815, 420, `<path d="M-110 -100H110V110H-110z" fill="#4b8b85" stroke="#2e6b65" stroke-width="6"/><rect x="-104" y="-60" width="208" height="166" fill="#7cc4bc"/>` + bubbles(-90, 90, 100, -50, 18, '#e0f7fa', 6)
        + `<g fill="#aed581" stroke="#689f38" stroke-width="2">${[[-50, 20], [30, -10], [60, 50], [-10, 60]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${rot('<ellipse rx="12" ry="7"/><path d="M12 0l8 -4M12 0l8 4" stroke="#689f38"/>', 0, 0, [0, 360], 6 + i)}</g>`).join('')}</g>`)
      + `<path d="M1080 410Q1110 410 1110 460V520" stroke="#78909c" stroke-width="18" fill="none"/>`
      + `<path d="M980 640Q1040 560 1200 540V640z" fill="#4fa8e0"/><path d="M1020 620q60 -50 180 -64" stroke="#b3e5fc" stroke-width="5" fill="none" stroke-dasharray="24 20"><animate attributeName="stroke-dashoffset" values="88;0" dur="1.6s" repeatCount="indefinite"/></path>`
      + `<g fill="#4fc3f7">${[0, 1, 2].map(i => `<ellipse cx="1110" cy="525" rx="5" ry="8"><animate attributeName="cy" values="525;580" dur=".9s" begin="${i * 0.3}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
      + K.fish({ x: 1130, y: 600, s: 0.9, color: '#ffb74d' }) + K.cloud({ x: 400, y: 100, s: 0.8 }) + K.cloud({ x: 900, y: 70, s: 0.6 })),
    pts: { 'Domácnosť': [8, 22], 'Hrablice': [28, 44], 'Usadzovacia nádrž': [47, 47], 'Biologické čistenie': [68, 44], 'Rieka': [94, 82] },
  },

  /* ===== Vzduch ===== */
  vzduch: {
    svg: svg(sky('#bfe4fb', '#eaf7ff', 'vz0') + `<path d="M440 470q380 -40 760 0V640H440z" fill="#9ccc65"/><path d="M440 520q380 -24 760 0V640H440z" fill="#8bc34a"/><rect x="440" y="560" width="760" height="80" fill="#78909c"/><path d="M440 600H1200" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>`
      + T(220, 330, panel(-200, -290, 400, 560, '#ffffff', '#d6e7f2', 26)
        + `<circle r="150" fill="none" stroke="#1e88e5" stroke-width="80" stroke-dasharray="${r1(0.78 * 2 * Math.PI * 150)} 1000" transform="rotate(-90)"/><circle r="150" fill="none" stroke="#81d4fa" stroke-width="80" stroke-dasharray="0 ${r1(0.78 * 2 * Math.PI * 150)} ${r1(0.21 * 2 * Math.PI * 150)} 1000" transform="rotate(-90)"/><circle r="150" fill="none" stroke="#9e9e9e" stroke-width="80" stroke-dasharray="0 ${r1(0.99 * 2 * Math.PI * 150)} ${r1(0.012 * 2 * Math.PI * 150)} 1000" transform="rotate(-90)"/>`
        + `<circle r="110" fill="#fff"/>`)
      + K.tree({ x: 560, y: 480, s: 1.3 }) + `<g fill="#81d4fa" stroke="#fff" stroke-width="2">${[0, 1, 2, 3].map(i => `<circle cx="${520 + i * 26}" cy="250" r="9"><animate attributeName="cy" values="300;120" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
      + T(860, 480, `${shadow(0, 2, 150)}<rect x="-130" y="-140" width="260" height="140" fill="#a1887f"/><path d="M-130 -140l60 -40v40l60 -40v40l60 -40v40l80 -40v40z" fill="#8d6e63"/><rect x="80" y="-300" width="40" height="200" fill="#795548"/><rect x="80" y="-300" width="40" height="14" fill="#e53935"/><g fill="#fff59d">${[-100, -50, 0, 40].map(x => `<rect x="${x}" y="-90" width="30" height="36" rx="3"/>`).join('')}</g>`
        + `<g fill="#90a4ae">${[0, 1, 2].map(i => `<circle cx="100" cy="-320" r="22"><animate attributeName="cy" values="-310;-470" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/><animate attributeName="cx" values="100;160" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/><animate attributeName="r" values="18;40" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)
      + move(`<g transform="translate(560 590) scale(.8)"><ellipse cy="4" rx="110" ry="10" fill="#000" opacity=".15"/><path d="M-110 -20q0 -30 30 -34l40 -40q10 -8 30 -8h60q20 0 30 12l26 34q34 4 34 36v20h-250z" fill="#ff7043"/><path d="M-30 -86h46v34h-76zM26 -86h34q10 0 16 8l20 26h-70z" fill="#cfe9f7"/><g fill="#2f2f36"><circle cx="-60" r="22"/><circle cx="90" r="22"/></g><g fill="#bdbdbd"><circle cx="-60" r="9"/><circle cx="90" r="9"/></g><g fill="#9e9e9e">${[0, 1, 2].map(i => `<circle cx="-130" cy="-10" r="10"><animate attributeName="cx" values="-120;-220" dur="1.5s" begin="${i * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="1.5s" begin="${i * 0.5}s" repeatCount="indefinite"/><animate attributeName="r" values="8;20" dur="1.5s" begin="${i * 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g></g>`, '0 0;400 0;400 0;0 0', 10, ' keyTimes="0;.45;.5;1"')),
    pts: { 'Dusík': [26, 70], 'Kyslík': [10, 34], 'Argón a ďalšie plyny': [18, 18], 'Továreň': [77, 20], 'Doprava': [52, 85], 'Strom': [47, 52] },
  },

  /* ===== Meranie objemu ===== */
  meranie: {
    svg: svg(wall('me0', '#f4f7f9', '#e8eef2') + bench(560)
      + T(540, 560, shadow(0, 0, 110) + `<rect x="-100" y="-16" width="200" height="16" rx="6" fill="#90a4ae"/>`
        + `<path d="M-64 -470V-16H64V-470" fill="#e3f2fd" fill-opacity=".3" stroke="#90a4ae" stroke-width="5"/><path d="M-76 -470H-64M64 -470H76" stroke="#90a4ae" stroke-width="5" stroke-linecap="round"/>`
        + `<path d="M-60 -230Q0 -220 60 -230V-20H-60z" fill="#4fc3f7" opacity=".75"><animate attributeName="d" values="M-60 -230Q0 -220 60 -230V-20H-60z;M-60 -230Q0 -220 60 -230V-20H-60z;M-60 -310Q0 -300 60 -310V-20H-60z;M-60 -310Q0 -300 60 -310V-20H-60z;M-60 -230Q0 -220 60 -230V-20H-60z" keyTimes="0;.3;.5;.85;1" dur="8s" repeatCount="indefinite"/></path>`
        + `<g stroke="#546e7a" stroke-width="3">${Array.from({ length: 22 }, (_, i) => `<path d="M64 ${-40 - i * 20}h${i % 5 === 0 ? -34 : -18}"/>`).join('')}</g><path d="M-44 -450V-40" stroke="#fff" stroke-width="10" opacity=".45" stroke-linecap="round"/>`
        + `<path d="M-64 -230H160" stroke="#e53935" stroke-width="4" stroke-dasharray="10 8"/>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 -400;0 -400;0 0;0 0;0 -400" keyTimes="0;.15;.5;.85;1" dur="8s" repeatCount="indefinite"/><path d="M0 -60V-600" stroke="#795548" stroke-width="3"/><path d="M-40 -30Q-48 -70 -10 -76Q34 -80 42 -46Q46 -14 10 -12Q-34 -8 -40 -30z" fill="#8d8d8d"/><path d="M-26 -50q10 -14 30 -14" stroke="#bdbdbd" stroke-width="6" fill="none" stroke-linecap="round"/></g>`)
      + T(900, 330, `<path d="M-60 0H-300" stroke="#43a047" stroke-width="4" stroke-dasharray="6 8"><animate attributeName="d" values="M-60 0H-300;M-60 0H-300;M-60 -80H-300;M-60 -80H-300;M-60 0H-300" keyTimes="0;.3;.5;.85;1" dur="8s" repeatCount="indefinite"/></path>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -80;0 -80;0 0" keyTimes="0;.3;.5;.85;1" dur="8s" repeatCount="indefinite"/><ellipse cx="0" cy="0" rx="60" ry="36" fill="#fff" stroke="#546e7a" stroke-width="5"/><circle cx="-14" cy="0" r="22" fill="#5d8fd6"/><circle cx="-14" cy="0" r="10" fill="#1b1b1b"/><circle cx="-8" cy="-6" r="5" fill="#fff"/><path d="M-60 -10Q0 -60 60 -10" stroke="#6d4c41" stroke-width="6" fill="none"/></g>`)),
    pts: { 'Odmerný valec': [45, 10], 'Hladina pred': [60, 49], 'Ponorený kameň': [45, 84], 'Oko vo výške hladiny': [75, 62] },
  },

  /* ===== Jednotky dĺžky, hmotnosti, objemu ===== */
  jednotky: {
    svg: svg(sky('#fbf7ee', '#f3ead8', 'jd0') + bench(470, '#d7b98a', '#b89668')
      + T(250, 470, `<rect x="-200" y="-40" width="400" height="40" rx="4" fill="#ffe082" stroke="#e0b74a" stroke-width="3"/><g stroke="#6d5a2a" stroke-width="3">${Array.from({ length: 21 }, (_, i) => `<path d="M${-190 + i * 19} -40v${i % 5 === 0 ? 22 : 12}"/>`).join('')}</g>`
        + `<g transform="translate(-190 -66)"><rect x="0" y="-12" width="280" height="24" fill="#fdd835"/><rect x="0" y="-12" width="280" height="8" fill="#fff176"/><path d="M280 -12l40 12l-40 12z" fill="#ffe0b2"/><path d="M308 -4l12 4l-12 4z" fill="#37474f"/><rect x="-24" y="-12" width="24" height="24" fill="#f48fb1"/></g>`
        + `<path d="M-190 -96V-36M90 -96V-36" stroke="#e53935" stroke-width="3" stroke-dasharray="5 5"/>`)
      + T(640, 470, shadow(0, 2, 140) + `<path d="M-130 0L-110 -70H110L130 0z" fill="#eceff1" stroke="#b0bec5" stroke-width="3"/><rect x="-60" y="-56" width="120" height="40" rx="6" fill="#263238"/>` + num('750', -44, -50, 14, 26, '#69f0ae', 4, 14)
        + `<rect x="-20" y="-96" width="40" height="26" fill="#cfd8dc"/><path d="M-150 -96H150Q140 -70 110 -70H-110Q-140 -70 -150 -96z" fill="#b0bec5"/>`
        + `<circle cx="-70" cy="-134" r="40" fill="#e53935"/><circle cx="-84" cy="-150" r="10" fill="#fff" opacity=".4"/><path d="M-70 -172q6 -16 18 -18" stroke="#5d4037" stroke-width="4" fill="none"/><circle cx="10" cy="-134" r="40" fill="#7cb342"/><circle cx="-4" cy="-150" r="10" fill="#fff" opacity=".4"/><circle cx="84" cy="-130" r="36" fill="#fbc02d"/><circle cx="72" cy="-144" r="9" fill="#fff" opacity=".4"/>`)
      + T(1000, 470, shadow(0, 2, 90) + `<path d="M-70 -300H70L64 0H-64z" fill="#e3f2fd" fill-opacity=".35" stroke="#90a4ae" stroke-width="5" stroke-linejoin="round"/><path d="M70 -260q50 10 50 70q0 60 -54 70" stroke="#90a4ae" stroke-width="12" fill="none"/><path d="M-70 -300l-20 -14" stroke="#90a4ae" stroke-width="5" stroke-linecap="round"/>`
        + `<path d="M-66 -160Q0 -150 66 -160L64 -4H-64z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"><animate attributeName="d" values="M-66 -60Q0 -50 66 -60L64 -4H-64z;M-66 -200Q0 -190 66 -200L64 -4H-64z;M-66 -200Q0 -190 66 -200L64 -4H-64z;M-66 -60Q0 -50 66 -60L64 -4H-64z" keyTimes="0;.4;.8;1" dur="7s" repeatCount="indefinite"/></path>`
        + `<g stroke="#1e88e5" stroke-width="4">${Array.from({ length: 10 }, (_, i) => `<path d="M-64 ${-30 - i * 26}h${i % 2 ? 20 : 40}"/>`).join('')}</g><path d="M40 -280V-30" stroke="#fff" stroke-width="8" opacity=".5" stroke-linecap="round"/>`)),
    pts: { 'Pravítko': [22, 78], 'Váha': [53, 80], 'Odmerka': [86, 80], 'Rysky na odmerke': [76, 40] },
  },
};
