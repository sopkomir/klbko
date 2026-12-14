// Telesná výchova prekreslená piktogramami (14. 12.): autor našiel kreslené postavičky smiešne.
// Postavy sú športové piktogramy (piktogramy.mjs), pohyb je skutočný pohyb daného cviku.
import { svg, sky } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
import { pic, P, armCircle, roll } from './piktogramy.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const NAVY = '#1d2440', BLUE = '#2f5bd3', RED = '#d6334f', SOFT_B = '#9fb4ee', SOFT_R = '#f2a3b1';
const shadow = (x, y, w = 50) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="7" fill="#000" opacity=".12"/>`;

/* Volejbal: útok ľavého družstva, blok pravého */
const volejbal = (() => {
  const G = 540, s = 1.9, hip = G - 44 * s, D = 4;
  let b = sky('#e9f1fb', '#dbe7f6', 'vb0')
    + `<rect y="${G - 40}" width="1200" height="${640 - G + 40}" fill="#f4a64a"/><rect y="${G - 40}" width="1200" height="6" fill="#e08a2c"/><path d="M40 ${G + 10}H1160" stroke="#fff" stroke-width="5"/>`
    + `<path d="M470 ${G - 34}V${G + 20}M730 ${G - 34}V${G + 20}" stroke="#fff" stroke-width="6" stroke-dasharray="10 8"/>`
    + `<rect x="594" y="250" width="12" height="${G - 250 + 20}" fill="#546e7a"/><rect x="566" y="280" width="68" height="80" fill="url(#vbn)"/><path d="M566 280H634M566 360H634" stroke="#fff" stroke-width="6"/>`
    + `<defs><pattern id="vbn" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H12V12" fill="none" stroke="#37474f" stroke-width="1.500"/></pattern></defs>`
    + shadow(270, G + 4) + shadow(500, G + 4) + shadow(390, G + 4) + shadow(700, G + 4) + shadow(960, G + 4)
    // ľavé družstvo: prihrávka zdola, nahrávka, smeč
    + pic(270, hip, s, [{ ...P.bump, A: [62, 62], t: 18, y: 4 }, P.bump, P.bump, P.bump, { ...P.bump, A: [62, 62], t: 18, y: 4 }], { dur: D, kt: '0;.08;.5;.92;1', col: BLUE, far: SOFT_B })
    + pic(500, hip, s, [P.set, P.set, { ...P.set, A: [170, 160], y: -4 }, P.set, P.set], { dur: D, kt: '0;.18;.24;.32;1', col: BLUE, far: SOFT_B })
    + pic(390, hip, s, [P.stand, P.stand, P.squat, P.spike, P.spike, P.stand, P.stand], { dur: D, kt: '0;.38;.48;.56;.64;.74;1', col: BLUE, far: SOFT_B })
    // pravé družstvo: blok a hráč v poli
    + pic(700, hip, s, [P.stand, P.stand, P.squat, P.block, P.block, P.stand, P.stand], { dur: D, kt: '0;.42;.5;.58;.66;.76;1', col: RED, far: SOFT_R, flip: true })
    + pic(960, hip, s, [P.bump, P.bump], { dur: D, col: RED, far: SOFT_R, flip: true })
    // lopta: prihrávka, nahrávka, smeč do poľa súpera, nové podanie zľava
    + `<g><animateMotion path="M343 446Q430 200 532 340Q470 190 392 255L880 ${G - 8}L880 ${G - 8}Q600 40 343 446" keyPoints="0;.22;.36;.52;.6;1" keyTimes="0;.24;.56;.66;.8;1" calcMode="linear" dur="${D}s" repeatCount="indefinite"/>${F('volleyball', 0, 0, 36)}</g>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.65;.67;.78;1" dur="${D}s" repeatCount="indefinite"/><circle cx="880" cy="${G - 6}" r="30" fill="none" stroke="#fff" stroke-width="5"/></g>`;
  return sc(b, { 'Sieť': [600, 320], 'Odbitie zdola': [335, 440], 'Nahrávka zhora': [530, 345], 'Súperovo pole': [960, G + 40], 'Útočná čiara': [730, G - 10] });
})();

/* Rozcvička: beh na mieste, kruhy paží, strečing */
const rozcvicka = (() => {
  const G = 520, s = 2.2, hip = G - 44 * s;
  const mat = (x, c) => `<rect x="${x - 150}" y="${G - 6}" width="300" height="22" rx="8" fill="${c}"/>`;
  let b = K.sky('#cfeafb', '#f2fafe', 'rz0') + `<rect y="${G}" width="1200" height="140" fill="#9ccc65"/><path d="M0 ${G + 70}H1200" stroke="#fff" stroke-width="4" stroke-dasharray="40 30"/>`
    + K.tree({ x: 1130, y: G, s: 0.8 })
    + mat(250, '#ffb74d') + mat(600, '#4fc3f7') + mat(950, '#ba68c8')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur=".35s" repeatCount="indefinite"/>${pic(250, hip, s, [P.run1, P.run2, P.run1], { dur: .7, col: NAVY })}</g>`
    + pic(600, hip, s, [0, 90, 180, 270, 360].map(armCircle), { dur: 2.400, col: NAVY })
    + pic(950, hip, s, [P.stand, P.lunge, P.lunge, P.stand, P.stand], { dur: 6, kt: '0;.25;.6;.85;1', col: NAVY, spline: true })
    + `<g transform="translate(600 60)"><g><animateTransform attributeName="transform" type="scale" values="1;1.15;1;1.08;1" keyTimes="0;.12;.3;.42;1" dur=".9s" repeatCount="indefinite"/>${F('red_heart', 0, 0, 90)}</g></g>`
    + `<path d="M470 110H560L575 85L590 135L605 95L615 110H730" stroke="#e5376b" stroke-width="5" fill="none" stroke-linejoin="round" stroke-dasharray="300" stroke-dashoffset="300"><animate attributeName="stroke-dashoffset" values="300;0;-300" dur="1.800s" repeatCount="indefinite"/></path>`
    + `<g transform="translate(1044 590)"><circle r="30" fill="#12998a"/><path d="M-13 1l9 9l17 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return sc(b, { 'Zahriatie': [250, hip - 40], 'Rozhýbanie kĺbov': [600, hip - 30], 'Strečing': [950, hip - 30], 'Tep': [600, 60], 'Bez bolesti': [1044, 590] });
})();

/* Prvá pomoc: resuscitácia, 112, rytmus 100 – 120/min */
const prvaPomoc = (() => {
  const G = 540, s = 2.4;
  let b = sky('#eef6ee', '#dcebdc', 'pp0') + `<rect y="${G}" width="1200" height="120" fill="#8bc34a"/>` + shadow(450, G + 4, 160)
    + pic(380, G - 22 * s, s, [P.kneelCPR, P.kneelCPR2, P.kneelCPR], { dur: .55, col: NAVY })
    + pic(397, G - 12, s, P.lie, { col: '#78909c', far: '#90a4ae' })
    + `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur=".55s" repeatCount="indefinite"/><path d="M430 ${G - 60}l-14 -12M457 ${G - 66}v-18M484 ${G - 60}l14 -12" stroke="#e5376b" stroke-width="5" stroke-linecap="round"/></g>`
    + `<rect x="800" y="40" width="300" height="190" rx="22" fill="#fff" stroke="#d0dbe6" stroke-width="3"/>` + F('mobile_phone', 880, 135, 120) + `<path d="M950 135h60M995 120l15 15l-15 15" stroke="#12998a" stroke-width="6" fill="none"/>` + F('ambulance', 1050, 135, 80, { a: 'bob', amp: -3, dur: .6 })
    + [0, 1, 2].map(k => `<path d="M${940 + k * 16} ${100 - k * 6}q14 30 0 60" stroke="#12998a" stroke-width="4" fill="none" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.200s" begin="${k * .3}s" repeatCount="indefinite"/></path>`).join('')
    + `<rect x="800" y="280" width="300" height="200" rx="22" fill="#fff" stroke="#d0dbe6" stroke-width="3"/>`
    + `<path d="M820 400H870L885 360L900 440L915 400H935L950 360L965 440L980 400H1000L1015 360L1030 440L1045 400H1080" stroke="#e5376b" stroke-width="5" fill="none" stroke-linejoin="round" stroke-dasharray="700" stroke-dashoffset="700"><animate attributeName="stroke-dashoffset" values="700;0" dur="1.650s" repeatCount="indefinite"/></path>`
    + `<g transform="translate(950 320)"><g><animateTransform attributeName="transform" type="scale" values="1;1.18;1" dur=".55s" repeatCount="indefinite"/>${F('anatomical_heart', 0, 0, 50)}</g></g>`;
  return sc(b, { 'Postihnutý': [505, G - 14], 'Stláčanie hrudníka': [457, G - 38], 'Telefón': [880, 135], 'Rytmus': [950, 420] });
})();

/* Olympizmus: stupne víťazov, oheň, veniec */
const olympizmus = (() => {
  const G = 560, s = 1.5;
  const step = (x, w, h, c, m) => `<rect x="${x - w / 2}" y="${G - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x - w / 2}" y="${G - h}" width="${w}" height="10" fill="#fff" opacity=".35"/>` + F(m, x, G - h / 2, 70);
  let b = sky('#e6f0fb', '#f7fbff', 'ol0') + `<rect y="${G}" width="1200" height="80" fill="#cfd8dc"/>`
    + step(300, 190, 200, '#f6c343', 'medal1') + step(110, 170, 140, '#b0bec5', 'medal2') + step(490, 170, 100, '#d7a26b', 'medal3')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0;0 0" keyTimes="0;.15;.3;1" dur="2s" repeatCount="indefinite"/>${pic(300, G - 200 - 44 * s, s, P.armsUp, { col: NAVY })}</g>`
    + pic(110, G - 140 - 44 * s, s, [P.stand, { ...P.stand, A: [160, 170] }, { ...P.stand, A: [140, 190] }, P.stand], { dur: 3, kt: '0;.2;.45;1', col: NAVY })
    + pic(490, G - 100 - 44 * s, s, [P.stand, P.stand, { ...P.stand, A: [165, 175] }, P.stand], { dur: 3, kt: '0;.4;.6;1', col: NAVY })
    // oheň v mise
    + `<path d="M790 ${G}L820 400H908L938 ${G}z" fill="#90a4ae"/><path d="M770 400h188l-24 -40H794z" fill="#78909c"/>`
    + `<g transform="translate(864 360)"><path d="M0 -150C40 -100 60 -60 40 -10H-40C-60 -60 -30 -90 0 -150z" fill="#ff7043"><animate attributeName="d" values="M0 -150C40 -100 60 -60 40 -10H-40C-60 -60 -30 -90 0 -150z;M10 -165C50 -100 62 -55 40 -10H-40C-62 -55 -30 -100 10 -165z;M0 -150C40 -100 60 -60 40 -10H-40C-60 -60 -30 -90 0 -150z" dur="1s" repeatCount="indefinite"/></path><path d="M0 -100C22 -70 30 -40 20 -10H-20C-30 -40 -18 -60 0 -100z" fill="#ffd54f"><animate attributeName="d" values="M0 -100C22 -70 30 -40 20 -10H-20C-30 -40 -18 -60 0 -100z;M-6 -112C20 -70 30 -40 20 -10H-20C-30 -40 -22 -70 -6 -112z;M0 -100C22 -70 30 -40 20 -10H-20C-30 -40 -18 -60 0 -100z" dur=".8s" repeatCount="indefinite"/></path></g>`
    // olivový veniec
    + `<g transform="translate(1048 190)"><g><animateTransform attributeName="transform" type="rotate" values="-4;4;-4" dur="4s" repeatCount="indefinite"/><path d="M-60 10A62 62 0 0 0 60 10" fill="none" stroke="#7cb342" stroke-width="6"/>${[...Array(7)].map((_, i) => { const a = (200 + i * 22) * Math.PI / 180, x = Math.cos(a) * -62, y = -Math.sin(a) * 62 + 10; return `<ellipse cx="${(x).toFixed(1)}" cy="${y.toFixed(1)}" rx="14" ry="6" fill="#8bc34a" transform="rotate(${(i * 22 - 60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(-x).toFixed(1)}" cy="${y.toFixed(1)}" rx="14" ry="6" fill="#8bc34a" transform="rotate(${(60 - i * 22).toFixed(0)} ${(-x).toFixed(1)} ${y.toFixed(1)})"/>`; }).join('')}</g></g>`;
  return sc(b, { 'Stupne víťazov': [300, G - 60], 'Víťaz': [300, G - 200 - 44 * s - 40], 'Olympijský oheň': [864, 300], 'Olivový veniec': [1048, 190] });
})();

/* Atletika: skok do diaľky – rozbeh, odraz, let, doskok, meranie */
const atletika = (() => {
  const G = 500, s = 1.8, hip = G - 44 * s, D = 4.500;
  const run = [];for (let i = 0; i < 8; i++) run.push(i % 2 ? P.run2 : P.run1);
  const poses = [...run, P.takeoff, P.hang, P.hang, P.land, P.land, P.land];
  const kt = [...run.map((_, i) => (i / 8 * .55).toFixed(3)), '.56', '.66', '.76', '.84', '.95', '1'].join(';');
  let b = K.sky('#cfe9fb', '#f2fafe', 'at0') + `<rect y="${G}" width="1200" height="140" fill="#8bc34a"/>`
    + `<rect x="0" y="${G - 4}" width="720" height="34" fill="#d2552b"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 90} ${G - 4}v34" stroke="#e57a52" stroke-width="3"/>`).join('')
    + `<rect x="700" y="${G - 4}" width="20" height="34" fill="#fff"/><rect x="720" y="${G - 8}" width="420" height="40" rx="8" fill="#f1d9a0"/>`
    + `<path d="M710 ${hip - 10}Q850 ${hip - 230} 990 ${hip + 34}" stroke="#2f5bd3" stroke-width="4" fill="none" stroke-dasharray="8 10" opacity=".7"/>`
    + `<g><animateMotion path="M120 0H700Q850 -220 990 44V44" keyPoints="0;.5;.98;1" keyTimes="0;.55;.84;1" calcMode="linear" dur="${D}s" repeatCount="indefinite"/>${pic(0, hip, s, poses, { dur: D, kt, col: NAVY })}</g>`
    + `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.84;.86;.97;1" dur="${D}s" repeatCount="indefinite"/><path d="M712 ${G + 50}H985" stroke="#fff176" stroke-width="6"/><path d="M712 ${G + 40}v20M985 ${G + 40}v20" stroke="#fff176" stroke-width="5"/></g>`
    + `<path d="M712 ${G + 70}H1100" stroke="#fff" stroke-width="3"/>` + [...Array(14)].map((_, i) => `<path d="M${712 + i * 28} ${G + 64}v12" stroke="#fff" stroke-width="2"/>`).join('')
    + F('stopwatch', 1120, 110, 70);
  return sc(b, { 'Rozbeh': [300, G + 12], 'Odrazové brvno': [710, G + 12], 'Let': [850, hip - 120], 'Doskočisko': [1060, G + 12], 'Meranie': [850, G + 70] });
})();

/* Gymnastika: kotúľ vpred, kladina, preskok, kruhy */
const gymnastika = (() => {
  const G = 520, s = 1.3, hip = G - 44 * s;
  const st = { col: NAVY };
  let b = sky('#fdf6ea', '#f3e6cf', 'gy0') + `<rect y="${G}" width="1200" height="120" fill="#d7a86e"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 100} ${G}V640" stroke="#c4935a" stroke-width="3"/>`).join('') + `<rect x="0" y="40" width="1200" height="14" fill="#bcaaa4"/>`
    // žinenka a kotúľ vpred
    + `<rect x="50" y="${G - 22}" width="400" height="26" rx="8" fill="#1e88e5"/><path d="M150 ${G - 22}v26M250 ${G - 22}v26M350 ${G - 22}v26" stroke="#1565c0" stroke-width="3"/>`
    + `<g><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.04;.9;.96;1" dur="5s" repeatCount="indefinite"/>${pic(110, G - 22, s, roll(), { dur: 5, kt: '0;.1;.2;.3;.38;.46;.54;.62;.72;.84;1', ...st })}</g>`
    // kladina
    + `<rect x="520" y="${G - 130}" width="280" height="16" rx="4" fill="#a1887f"/><path d="M560 ${G - 114}L545 ${G}M760 ${G - 114}L775 ${G}" stroke="#6d4c41" stroke-width="10"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;160 0;160 0;0 0" keyTimes="0;.45;.55;1" dur="8s" repeatCount="indefinite"/>${pic(570, G - 130 - 44 * s, s, [P.walkA, P.walkB, P.walkA, P.walkB, P.walkA], { dur: 2.600, ...st })}</g>`
    // švédska debna a preskok
    + `<path d="M890 ${G}l20 -150h130l20 150z" fill="#8d6e63"/>` + [0, 1, 2, 3].map(i => `<path d="M${894 + i * 5} ${G - 40 - i * 36}H${1056 - i * 5}" stroke="#6d4c41" stroke-width="3"/>`).join('') + `<rect x="906" y="${G - 158}" width="138" height="16" rx="6" fill="#fff8e1"/><path d="M840 ${G}l46 -18v18z" fill="#455a64"/>`
    + `<g><animateMotion path="M800 0H860Q975 -210 1100 0" keyPoints="0;.2;1;1" keyTimes="0;.3;.75;1" calcMode="linear" dur="4s" repeatCount="indefinite"/>${pic(0, hip, 1.1, [P.run1, P.run2, P.takeoff, { t: 90, A: [90, 90], B: [88, 88], L: [-90, -90], P: [-92, -92] }, P.squat, P.stand], { dur: 4, kt: '0;.15;.3;.5;.75;1', ...st })}</g>`
    // kruhy
    + `<g><animateTransform attributeName="transform" type="rotate" values="-14 1130 54;14 1130 54;-14 1130 54" dur="3s" repeatCount="indefinite"/><path d="M1110 54V200M1150 54V200" stroke="#6d4c41" stroke-width="4"/><circle cx="1110" cy="214" r="14" fill="none" stroke="#8d6e63" stroke-width="6"/><circle cx="1150" cy="214" r="14" fill="none" stroke="#8d6e63" stroke-width="6"/>${pic(1130, 287, 1.1, P.armsUp, st)}</g>`;
  return sc(b, { 'Žinenka': [90, G - 10], 'Kotúľ vpred': [210, G - 40], Kladina: [700, G - 122], 'Švédska debna': [975, G - 60], Kruhy: [1110, 214] });
})();

export default { volejbal, rozcvicka, 'prva-pomoc': prvaPomoc, olympizmus, atletika, gymnastika };
