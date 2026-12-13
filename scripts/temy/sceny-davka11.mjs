// Scény dávky 11 (12. 12.). Ilustrácie Microsoft Fluent Emoji (MIT, priečinok fluent/), ostatné kreslené.
import { svg, sky, lg, num, panel } from './sceny-pomocne.mjs';
import K, { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });
const half = t => Math.round(t.length * 4.1 + 24);
// popiska so spojnicou: z bodu (x,y) čiarkovaná čiara ku koncu (xe,ye); bod popisky leží za koncom čiary
const leads = (items, c = '#37474f') => ({ svg: items.map(([, x, y, xe, ye]) => `<path d="M${x} ${y}L${xe} ${ye}" stroke="${c}" stroke-width="2.500" stroke-dasharray="6 5" fill="none" opacity=".8"/><circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${c}" stroke-width="3"/>`).join(''),
  pts: Object.fromEntries(items.map(([n, , , xe, ye, sd = 1]) => [n, [xe + sd * half(n), ye]])) });
const pulseC = (x, y, r, c, d = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="3"><animate attributeName="r" values="${r};${r * 1.6};${r}" dur="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="${d}s" repeatCount="indefinite"/></circle>`;
const dash = (d, c, w = 4, sp = '12 10', dur = 1.2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${sp}"><animate attributeName="stroke-dashoffset" values="44;0" dur="${dur}s" repeatCount="indefinite"/></path>`;
const R = Math.PI / 180;

/* ===== 1 Stavba Zeme ===== */
const zeme = (() => {
  const cx = 360, cy = 360, L = [[300, '#8d6e63', '#a1887f'], [286, '#e5733f', '#f39a5b'], [165, '#f6b93b', '#ffd36b'], [92, '#fff176', '#fffde7']];
  const wedge = (r) => `M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(30 * R)).toFixed(1)} ${(cy + r * Math.sin(30 * R)).toFixed(1)}Z`;
  let b = sky('#0f1e3a', '#24365e', 'zs0') + [...Array(40)].map((_, i) => `<circle cx="${(i * 197) % 1200}" cy="${(i * 89) % 600}" r="${1 + (i % 3) * 0.6}" fill="#fff" opacity="${0.3 + (i % 4) * 0.15}"/>`).join('')
    + `<defs>${lg('zs1', '#4aa3df', '#1f6fb2')}<radialGradient id="zs2"><stop offset="0" stop-color="#fffde7"/><stop offset="1" stop-color="#ffd54f"/></radialGradient></defs>`
    + `<circle cx="${cx}" cy="${cy}" r="300" fill="url(#zs1)"/><path d="M120 250q60 -80 150 -40t60 90q-40 60 -120 40t-90 -90z" fill="#6fbf73"/><path d="M180 470q80 -30 140 20t-20 90q-90 20 -130 -40z" fill="#6fbf73"/><path d="M90 380q20 -30 50 -10t-10 40z" fill="#6fbf73"/>`
    + L.map(([r, a, c], i) => `<path d="${wedge(r)}" fill="${i === 3 ? 'url(#zs2)' : a}" stroke="${c}" stroke-width="2"/>`).join('')
    // prúdenie v plášti
    + [0, 1, 2].map(k => `<path d="M${cx + 30} ${cy - 200}q${80 + k * 20} -20 ${120 + k * 20} ${60 + k * 30}" stroke="#ffccbc" stroke-width="4" fill="none" stroke-dasharray="10 12" opacity=".7"><animate attributeName="stroke-dashoffset" values="44;0" dur="${1.6 + k * 0.4}s" repeatCount="indefinite"/></path>`).join('');
  // pravá časť: dve dosky, sopka
  b += panel(700, 120, 470, 400, '#fdf6ec', '#e2d3bd')
    + `<rect x="720" y="420" width="430" height="80" rx="8" fill="#e5733f"/>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;8 0;0 0" dur="3s" repeatCount="indefinite"/><path d="M720 360H930L950 420H720z" fill="#8d6e63"/><path d="M720 340H920L930 360H720z" fill="#6fbf73"/></g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-8 0;0 0" dur="3s" repeatCount="indefinite"/><path d="M960 380H1150V420H990z" fill="#795548"/><path d="M960 380H1150V360H970z" fill="#4aa3df"/></g>`
    + `<path d="M880 342L940 250L1000 342z" fill="#6d4c41"/><path d="M928 268L952 268L940 250z" fill="#ff7043"/>`
    + `<path d="M940 420L945 300" stroke="#ff7043" stroke-width="10" stroke-linecap="round"><animate attributeName="stroke" values="#ff7043;#ffca28;#ff7043" dur="1.2s" repeatCount="indefinite"/></path>`
    + [0, 1, 2].map(k => `<circle cx="${940 + k * 8}" cy="230" r="${14 + k * 6}" fill="#9e9e9e" opacity=".6"><animate attributeName="cy" values="240;150" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('')
    + `<path d="M760 470h80M760 470l14 -10M760 470l14 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M1110 470h-80M1110 470l-14 -10M1110 470l-14 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const P = (r, a) => [cx + r * Math.cos(a * R), cy + r * Math.sin(a * R)];
  return sc(b, { 'Zemská kôra': P(293, -78), 'Plášť': P(228, -40), 'Vonkajšie jadro': P(130, 15), 'Vnútorné jadro': P(55, -60), 'Litosférické dosky': [800, 395], 'Sopka': [940, 300] });
})();

/* ===== 2 Zemepisná sieť ===== */
const siet = (() => {
  const cx = 380, cy = 330, r = 270, f = 0.13;
  const par = (phi) => { const y = cy - r * Math.sin(phi * R), rx = r * Math.cos(phi * R); return { y, rx, ry: rx * f }; };
  const ell = (phi, c, w, d = '') => { const p = par(phi); return `<ellipse cx="${cx}" cy="${p.y.toFixed(1)}" rx="${p.rx.toFixed(1)}" ry="${p.ry.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" ${d ? `stroke-dasharray="${d}"` : ''}/>`; };
  let b = sky('#0f1e3a', '#1c2c4f', 'gs0') + [...Array(36)].map((_, i) => `<circle cx="${(i * 233) % 1200}" cy="${(i * 71) % 640}" r="${1 + (i % 3) * 0.6}" fill="#fff" opacity=".5"/>`).join('')
    + `<defs><radialGradient id="gs1" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#7cc4f0"/><stop offset="1" stop-color="#1c5f9e"/></radialGradient><clipPath id="gs2"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gs1)"/>`
    // pevnina (schematicky Európa a Afrika)
    + `<g clip-path="url(#gs2)" fill="#7cc576" opacity=".9"><path d="M330 120q50 -30 110 -10t70 60q-20 40 -70 40t-60 30q-40 10 -60 -30t10 -90z"/><path d="M330 250q70 -20 130 20t40 120q-20 80 -70 120t-70 -40q-30 -60 -50 -110t20 -110z"/></g>`
    + `<g clip-path="url(#gs2)" fill="none" stroke="#e3f2fd" stroke-width="1.600" opacity=".55">${[-60, -30, 30, 60].map(l => `<ellipse cx="${cx}" cy="${cy}" rx="${Math.abs(r * Math.sin(l * R)).toFixed(1)}" ry="${r}"/>`).join('')}${[-45, -15, 15, 45].map(l => ell(l, '#e3f2fd', 1.6)).join('')}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0" dur="1s" repeatCount="indefinite"/>`
    + ell(0, '#ffb300', 5) + ell(23.5, '#ffe082', 3.5, '10 8') + ell(-23.5, '#ffe082', 3.5, '10 8') + ell(66.5, '#b3e5fc', 3.5, '6 8') + ell(-66.5, '#b3e5fc', 3.5, '6 8')
    + `<path d="M${cx} ${cy - r}V${cy + r}" stroke="#ef5350" stroke-width="5"/></g>`
    + `<circle cx="${cx}" cy="${cy - r}" r="9" fill="#fff"/>` + pulseC(cx, cy - r, 12, '#fff')
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#bbdefb" stroke-width="3"/>`;
  const sk = [cx + r * Math.cos(48.7 * R) * Math.sin(19.5 * R), par(48.7).y + par(48.7).ry * 0.2];
  b += `<rect x="${sk[0] - 9}" y="${sk[1] - 9}" width="18" height="18" rx="4" fill="#c62828" stroke="#fff" stroke-width="3"/>` + pulseC(sk[0], sk[1], 12, '#ef5350');
  const e = phi => { const p = par(phi); return [cx + p.rx * 0.82, p.y + p.ry * 0.57]; };
  const L = leads([
    ['Severný pól', cx, cy - r, 760, 40], ['Severná polárna kružnica', ...e(66.5), 760, 110], ['Slovensko', ...sk, 760, 180], ['Obratník Raka', ...e(23.5), 760, 250],
    ['Rovník', ...e(0), 760, 330], ['Nultý poludník', cx, cy + 150, 760, 420], ['Obratník Kozorožca', ...e(-23.5), 760, 500]], '#e3f2fd');
  return sc(b + L.svg, L.pts);
})();

/* ===== 3 Lúka ===== */
const luka = (() => {
  let b = K.sky('#9fd7f7', '#e8f6fd', 'lk0') + K.sun({ x: 1090, y: 90, s: 0.9 }) + K.cloud({ x: 300, y: 90, s: 0.8 }) + K.cloud({ x: 640, y: 60, s: 0.6 })
    + `<path d="M0 300q300 -50 600 -10t600 -20V480H0z" fill="#b5e08b"/><path d="M0 360q400 -40 1200 10V500H0z" fill="#9bd16b"/>`
    + `<rect y="480" width="1200" height="160" fill="#8d6e4c"/><path d="M0 480q300 -12 600 0t600 0" stroke="#6d8f3a" stroke-width="10" fill="none"/>`
    + [...Array(24)].map((_, i) => `<path d="M${20 + i * 50} 480q4 -40 -6 -70M${32 + i * 50} 480q2 -30 10 -56" stroke="${i % 2 ? '#5e9e34' : '#78b84a'}" stroke-width="4" fill="none"/>`).join('')
    + F('blossom', 150, 400, 80, { a: 'sway', amp: 5, dur: 3 }) + F('tulip', 260, 420, 70, { a: 'sway', amp: 4, dur: 3.4 }) + F('sunflower', 440, 380, 110, { a: 'sway', amp: 3, dur: 4 }) + F('blossom', 820, 420, 64, { a: 'sway', amp: 5 }) + F('four_leaf_clover', 720, 455, 56) + F('herb', 1020, 430, 80, { a: 'sway', amp: 4 })
    // včela lieta medzi kvetmi
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;130 -40;290 -10;130 30;0 0" dur="8s" repeatCount="indefinite"/>${F('honeybee', 170, 320, 60, { a: 'bob', amp: -6, dur: 0.6 })}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-60 -30;-120 10;-60 20;0 0" dur="9s" repeatCount="indefinite"/>${F('butterfly', 640, 250, 90, { a: 'pulse', amp: 1.08, dur: 0.5 })}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;40 -50;80 0;80 0;40 -50;0 0" dur="6s" repeatCount="indefinite"/>${F('cricket', 560, 460, 90)}</g>`
    + F('lady_beetle', 1010, 380, 54, { a: 'bob', amp: -3 })
    // hraboš v nore a mravce v pôde
    + `<path d="M300 560q60 -40 120 0" stroke="#5d4037" stroke-width="40" fill="none" stroke-linecap="round"/><ellipse cx="360" cy="560" rx="70" ry="34" fill="#4e342e"/>` + F('mouse', 360, 548, 80, { a: 'bob', amp: -3, dur: 2 })
    + [0, 1, 2].map(k => `<g><animateTransform attributeName="transform" type="translate" values="0 0;160 0" dur="${6 + k}s" begin="${k * 1.5}s" repeatCount="indefinite"/>${F('ant', 760 + k * 40, 590 - (k % 2) * 16, 34)}</g>`).join('')
    + `<path d="M720 600q120 -30 300 0" stroke="#6d4c41" stroke-width="22" fill="none" opacity=".6"/>`;
  return sc(b, { 'Trávy a byliny': [150, 420], 'Včela medonosná': [170, 300], 'Motýľ': [640, 250], 'Kobylka': [560, 460], 'Lienka': [1010, 380], 'Hraboš': [360, 548], 'Mravce a rozkladači': [800, 582] });
})();

/* ===== 4 Odraz a lom ===== */
const svetlo = (() => {
  let b = sky('#1d2433', '#2c3446', 'os0')
    // zrkadlo
    + `<rect x="80" y="470" width="480" height="18" rx="4" fill="#cfe8f6" stroke="#90a4ae" stroke-width="3"/><path d="M80 488h480v14h-480z" fill="#607d8b"/>`
    + `<path d="M320 120V470" stroke="#b0bec5" stroke-width="3" stroke-dasharray="10 8"/>`
    + F('flashlight', 120, 130, 110, { rot: 30 })
    + `<path d="M160 165L320 470L480 165" stroke="#ffeb3b" stroke-width="14" fill="none" opacity=".25" stroke-linejoin="round"/>`
    + dash('M160 165L320 470', '#ffee58', 6) + dash('M320 470L480 165', '#ffca28', 6)
    + `<path d="M320 400A70 70 0 0 0 287 408" stroke="#80deea" stroke-width="4" fill="none"/><path d="M320 400A70 70 0 0 1 353 408" stroke="#80deea" stroke-width="4" fill="none"/>`
    // nádrž s vodou
    + `<rect x="640" y="160" width="500" height="380" rx="10" fill="#ffffff" opacity=".08" stroke="#cfd8dc" stroke-width="4"/><rect x="644" y="300" width="492" height="236" fill="#4fc3f7" opacity=".45"/><path d="M644 300h492" stroke="#b3e5fc" stroke-width="4"/>`
    + `<path d="M800 120V530" stroke="#b0bec5" stroke-width="3" stroke-dasharray="10 8"/>`
    + dash('M680 130L800 300', '#ffee58', 6) + dash('M800 300L850 530', '#ffee58', 6)
    // lyžička: nad vodou rovno, pod vodou posunutá
    + `<path d="M1000 150L1050 300" stroke="#cfd8dc" stroke-width="12" stroke-linecap="round"/><path d="M1060 300L1080 440" stroke="#cfd8dc" stroke-width="12" stroke-linecap="round" opacity=".85"/><ellipse cx="1082" cy="462" rx="18" ry="28" fill="#cfd8dc" opacity=".85"/>`
    + `<path d="M680 300q20 -6 40 0t40 0" stroke="#e1f5fe" stroke-width="3" fill="none"><animate attributeName="d" values="M680 300q20 -6 40 0t40 0;M680 300q20 6 40 0t40 0;M680 300q20 -6 40 0t40 0" dur="2s" repeatCount="indefinite"/></path>`;
  return sc(b, { 'Dopadajúci lúč': [220, 280], 'Kolmica dopadu': [320, 170], 'Odrazený lúč': [420, 280], 'Rovinné zrkadlo': [470, 480], 'Lom svetla': [800, 300], 'Zlomená lyžička': [1075, 410] });
})();

/* ===== 5 Živiny ===== */
const ziviny = (() => {
  const mat = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${c}" opacity=".85"/>`;
  let b = sky('#fff8ee', '#f7e6cc', 'zv0') + `<rect y="470" width="1200" height="170" fill="#d7b48a"/><path d="M0 470h1200" stroke="#b98d5e" stroke-width="6"/>`
    + mat(40, 80, 360, 230, '#fff1c1') + mat(420, 80, 360, 230, '#ffe0e6') + mat(800, 80, 360, 230, '#e3f2d9') + mat(40, 330, 520, 230, '#e3eefc')
    + F('bread', 120, 190, 110, { a: 'bob', amp: -4 }) + F('cooked_rice', 230, 210, 100) + F('potato', 330, 200, 90, { a: 'bob', amp: -3, begin: 0.5 })
    + F('honey_pot', 500, 190, 100) + F('chocolate_bar', 610, 200, 100, { a: 'sway', amp: 5 }) + F('red_apple', 710, 195, 86, { a: 'bob', amp: -4 })
    + F('butter', 880, 200, 100) + F('avocado', 990, 190, 100, { a: 'sway', amp: 4 }) + F('peanuts', 1090, 205, 86)
    + F('cut_of_meat', 120, 440, 110) + F('egg', 230, 450, 90, { a: 'bob', amp: -5 }) + F('cheese_wedge', 345, 445, 100) + F('glass_of_milk', 470, 440, 100)
    // pokus: jód na zemiaku
    + panel(620, 330, 520, 230, '#ffffff', '#d6dde4')
    + F('test_tube', 720, 430, 140, { rot: -20 })
    + `<ellipse cx="930" cy="470" rx="110" ry="60" fill="#f3e0b5" stroke="#d6b77d" stroke-width="4"/><ellipse cx="940" cy="465" rx="42" ry="24" fill="#2c2440"><animate attributeName="rx" values="4;42;42;4" keyTimes="0;.4;.9;1" dur="4s" repeatCount="indefinite"/><animate attributeName="ry" values="3;24;24;3" keyTimes="0;.4;.9;1" dur="4s" repeatCount="indefinite"/></ellipse>`
    + `<circle cx="800" cy="390" r="9" fill="#8d4b1c"><animate attributeName="cx" values="790;930" dur="4s" repeatCount="indefinite"/><animate attributeName="cy" values="390;460" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.35;.4;1" dur="4s" repeatCount="indefinite"/></circle>`;
  return sc(b, { 'Cukry: škrob': [120, 230], 'Jednoduché cukry': [500, 230], 'Tuky': [880, 235], 'Bielkoviny': [230, 485], 'Dôkaz škrobu': [940, 505] });
})();

/* ===== 6 Historické pramene: vitrína v múzeu ===== */
const pramene = (() => {
  const ped = (x, c) => `<rect x="${x - 80}" y="380" width="160" height="200" fill="#efe4d2"/><rect x="${x - 90}" y="370" width="180" height="16" rx="4" fill="#d7c4a4"/><rect x="${x - 80}" y="210" width="160" height="160" rx="6" fill="#e3f2fd" opacity=".35" stroke="#b0c4d4" stroke-width="3"/><path d="M${x - 60} 226l30 -10" stroke="#fff" stroke-width="5" opacity=".7"/><rect x="${x - 34}" y="440" width="68" height="20" rx="4" fill="${c}"/>`;
  let b = sky('#5b3b2a', '#7a5238', 'pm0') + `<rect y="560" width="1200" height="80" fill="#a47148"/><path d="M0 560h1200" stroke="#7b4f2e" stroke-width="8"/>`
    + [0, 1, 2, 3].map(i => `<path d="M${150 + i * 300} 0v40" stroke="#3e2719" stroke-width="3"/><path d="M${120 + i * 300} 40h60l20 30h-100z" fill="#ffd54f"/><path d="M${100 + i * 300} 70l-50 220h300l-50 -220z" fill="#fff59d" opacity=".08"/>`).join('')
    + [130, 360, 600, 840, 1070].map((x, i) => ped(x, ['#90a4ae', '#a1887f', '#8d6e63', '#78909c', '#9e9e9e'][i])).join('')
    + F('scroll', 130, 300, 120, { a: 'bob', amp: -4, dur: 3 }) + F('coin', 360, 300, 100, { a: 'pulse', amp: 1.06, dur: 2 }) + F('old_key', 600, 300, 110, { rot: -20 }) + F('framed_picture', 840, 300, 110) + F('classical_building', 1070, 300, 120)
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;230 0;470 0;710 0;940 0;710 0;470 0;230 0;0 0" dur="14s" repeatCount="indefinite"/>${F('magnifying_glass_tilted_left', 170, 150, 90, { a: 'bob', amp: -6 })}</g>`;
  return sc(b, { 'Listina': [130, 300], 'Minca': [360, 300], 'Starý kľúč': [600, 300], 'Fotografia': [840, 300], 'Stavba': [1070, 320], 'Lupa': [170, 140] });
})();

/* ===== 11 Geometrické tvary ===== */
const tvary = (() => {
  let b = sky('#fffaf0', '#fdf0d8', 'gt0') + panel(30, 30, 1140, 270, '#ffffff', '#f0dcc0') + panel(30, 330, 1140, 280, '#ffffff', '#f0dcc0');
  const S = [[150, `<circle cx="150" cy="165" r="62" fill="#ef5350"/>`, 'alarm_clock'], [430, `<rect x="372" y="107" width="116" height="116" rx="6" fill="#42a5f5"/>`, 'window'], [710, `<path d="M710 100L778 228H642z" fill="#ffca28" stroke-linejoin="round"/>`, 'pizza'], [990, `<rect x="912" y="125" width="156" height="90" rx="6" fill="#66bb6a"/>`, 'framed_picture']];
  b += S.map(([x, sh, ic], i) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.400s" begin="${i * 0.3}s" repeatCount="indefinite"/>${sh}</g>` + `<path d="M${x + 70} 165h20" stroke="#bdbdbd" stroke-width="4" stroke-dasharray="4 6"/>` + F(ic, x + 135, 165, 100)).join('');
  // telesá
  b += `<defs>${lg('gt1', '#7e57c2', '#b39ddb', false)}${lg('gt2', '#26a69a', '#80cbc4', false)}<radialGradient id="gt3" cx=".35" cy=".35"><stop offset="0" stop-color="#ffcc80"/><stop offset="1" stop-color="#ef6c00"/></radialGradient></defs>`
    + `<path d="M120 420l60 -30h110l-60 30z" fill="#b39ddb"/><path d="M120 420h110v110h-110z" fill="#7e57c2"/><path d="M230 420l60 -30v110l-60 30z" fill="#5e35b1"/>` + F('game_die', 350, 470, 100, { a: 'sway', amp: 8 })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;40 0;0 0" dur="3s" repeatCount="indefinite"/><circle cx="560" cy="470" r="62" fill="url(#gt3)"/></g>` + F('soccer_ball', 720, 480, 90, { a: 'bob', amp: -14, dur: 1 })
    + `<rect x="880" y="410" width="120" height="120" fill="url(#gt2)"/><ellipse cx="940" cy="530" rx="60" ry="16" fill="#26a69a"/><ellipse cx="940" cy="410" rx="60" ry="16" fill="#b2dfdb" stroke="#26a69a" stroke-width="3"/>` + F('canned_food', 1080, 470, 100);
  return sc(b, { Kruh: [150, 165], 'Štvorec': [430, 165], 'Trojuholník': [710, 190], 'Obdĺžnik': [990, 170], Kocka: [175, 470], 'Guľa': [560, 470], Valec: [940, 470] });
})();

/* ===== 13 Valec, kužeľ, guľa ===== */
const telesa = (() => {
  let b = sky('#f4f8fc', '#e6eef6', 'tl0') + `<defs>${lg('tl1', '#1e88e5', '#90caf9', false)}${lg('tl2', '#e53935', '#ef9a9a', false)}<radialGradient id="tl3" cx=".35" cy=".33"><stop offset="0" stop-color="#c5e1a5"/><stop offset="1" stop-color="#558b2f"/></radialGradient></defs>`;
  // valec
  b += `<path d="M130 160v240a90 26 0 0 0 180 0V160z" fill="url(#tl1)"/><ellipse cx="220" cy="160" rx="90" ry="26" fill="#bbdefb" stroke="#1565c0" stroke-width="3"/><path d="M130 400a90 26 0 0 0 180 0" fill="none" stroke="#1565c0" stroke-width="3"/><path d="M130 400a90 26 0 0 1 180 0" fill="none" stroke="#1565c0" stroke-width="2" stroke-dasharray="6 6"/>`
    + `<path d="M220 400h90" stroke="#d32f2f" stroke-width="5"/><circle cx="220" cy="400" r="5" fill="#d32f2f"/><path d="M330 160v240" stroke="#283593" stroke-width="4" stroke-dasharray="8 6"/>`;
  // kužeľ
  b += `<path d="M600 150L690 400a90 26 0 0 1 -180 0z" fill="url(#tl2)"/><path d="M510 400a90 26 0 0 0 180 0" fill="none" stroke="#b71c1c" stroke-width="3"/><path d="M510 400a90 26 0 0 1 180 0" fill="none" stroke="#b71c1c" stroke-width="2" stroke-dasharray="6 6"/>`
    + `<path d="M600 150V400" stroke="#283593" stroke-width="4" stroke-dasharray="8 6"/><path d="M600 400h90" stroke="#d32f2f" stroke-width="5"/>`;
  // guľa
  b += `<g><animateTransform attributeName="transform" type="rotate" values="0 980 280;360 980 280" dur="20s" repeatCount="indefinite"/><circle cx="980" cy="280" r="125" fill="url(#tl3)"/><path d="M855 280a125 34 0 0 0 250 0" fill="none" stroke="#33691e" stroke-width="3"/></g><path d="M980 280h125" stroke="#d32f2f" stroke-width="5"/><circle cx="980" cy="280" r="5" fill="#d32f2f"/>`;
  // predmety
  b += F('canned_food', 220, 520, 90) + F('soft_ice_cream', 600, 520, 90) + F('soccer_ball', 980, 500, 80, { a: 'bob', amp: -8 });
  // pomer 1 : 2 : 3
  b += panel(380, 470, 140, 140, '#ffffff', '#d6dde4') + [1, 2, 3].map(k => `<rect x="${388 + k * 32}" y="${590 - k * 32}" width="24" height="${k * 32}" rx="3" fill="${['#e53935', '#7cb342', '#1e88e5'][k - 1]}"><animate attributeName="height" values="0;${k * 32};${k * 32}" keyTimes="0;.4;1" dur="4s" repeatCount="indefinite"/><animate attributeName="y" values="590;${590 - k * 32};${590 - k * 32}" keyTimes="0;.4;1" dur="4s" repeatCount="indefinite"/></rect>`).join('');
  return sc(b, { Valec: [220, 300], 'Kužeľ': [600, 320], 'Guľa': [980, 230], 'Polomer r': [270, 400], 'Výška v': [600, 230], 'Pomer 1 : 2 : 3': [450, 540] });
})();

/* ===== 14 AI sa učí ===== */
const ai = (() => {
  const ph = (x, y, ic, ok) => `<rect x="${x - 46}" y="${y - 46}" width="92" height="92" rx="10" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>` + F(ic, x, y - 4, 70) + `<rect x="${x - 30}" y="${y + 32}" width="60" height="16" rx="8" fill="${ok}"/>`;
  let b = sky('#eef3fb', '#dfe8f5', 'ai0') + panel(30, 60, 330, 470, '#f7fafd', '#d4deea');
  b += [[90, 'cat', '#ffb74d'], [195, 'dog_face', '#64b5f6'], [300, 'cat', '#ffb74d']].map(([x, ic, c], i) => ph(x, 150, ic, c)).join('') + [[90, 'dog_face', '#64b5f6'], [195, 'cat', '#ffb74d'], [300, 'dog_face', '#64b5f6']].map(([x, ic, c]) => ph(x, 280, ic, c)).join('')
    + [[90, 'cat', '#ffb74d'], [195, 'dog_face', '#64b5f6'], [300, 'cat', '#ffb74d']].map(([x, ic, c]) => ph(x, 410, ic, c)).join('')
    + dash('M370 300H500', '#7e57c2', 6) + `<path d="M490 286l16 14l-16 14" stroke="#7e57c2" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + F('robot', 620, 300, 200, { a: 'bob', amp: -6, dur: 2 })
    + [0, 1, 2].map(k => `<circle cx="${690 + k * 26}" cy="${170 - k * 24}" r="${6 + k * 4}" fill="#b39ddb"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${k * 0.3}s" repeatCount="indefinite"/></circle>`).join('')
    + dash('M740 300H850', '#7e57c2', 6)
    + panel(870, 90, 290, 190, '#ffffff', '#c8e6c9') + F('cat', 960, 185, 110) + `<circle cx="1090" cy="185" r="34" fill="#43a047"/><path d="M1072 186l12 12l22 -24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + panel(870, 320, 290, 190, '#ffffff', '#ffcdd2') + F('rabbit', 960, 415, 110) + `<circle cx="1090" cy="415" r="34" fill="#e53935"><animate attributeName="r" values="30;36;30" dur="1.2s" repeatCount="indefinite"/></circle><path d="M1076 401l28 28M1104 401l-28 28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  return sc(b, { 'Údaje': [195, 120], 'Označenie': [300, 450], Model: [620, 300], 'Nový obrázok': [960, 185], Chyba: [960, 415] });
})();

/* ===== 15 Teplé a studené farby ===== */
const farby = (() => {
  const cx = 600, cy = 320, r = 230, r0 = 90;
  const C = ['#fdd835', '#fbb02d', '#fb8c00', '#f4511e', '#e53935', '#c2185b', '#8e24aa', '#5e35b1', '#1e63c4', '#0097a7', '#43a047', '#9ccc3c'];
  const seg = (i) => { const a0 = (-90 - 15 + i * 30) * R, a1 = a0 + 30 * R; const p = (rr, a) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; return `<path d="M${p(r0, a0)}L${p(r, a0)}A${r} ${r} 0 0 1 ${p(r, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}z" fill="${C[i]}" stroke="#fff" stroke-width="4"/>`; };
  let b = sky('#fbf7f2', '#f1ebe3', 'tf0')
    + `<path d="M0 0H600V640H0z" fill="#e3f2fd" opacity=".6"/><path d="M600 0H1200V640H600z" fill="#fff3e0" opacity=".7"/>`
    + C.map((_, i) => seg(i)).join('')
    + `<circle cx="${cx}" cy="${cy}" r="${r0 - 6}" fill="#fff"/>`
    + `<path d="M${cx + (r + 30) * Math.cos(-75 * R)} ${cy + (r + 30) * Math.sin(-75 * R)}L${cx - (r + 30) * Math.cos(-75 * R)} ${cy - (r + 30) * Math.sin(-75 * R)}" stroke="#455a64" stroke-width="4" stroke-dasharray="12 10"/>`
    + `<path d="M${cx} ${cy}m-60 0a60 60 0 1 0 120 0a60 60 0 1 0 -120 0" fill="none" stroke="#ffb74d" stroke-width="8" stroke-dasharray="60 40"><animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};360 ${cx} ${cy}" dur="10s" repeatCount="indefinite"/></path>`
    + F('fire', 990, 200, 140, { a: 'pulse', amp: 1.08, dur: 0.8 }) + F('sun', 1060, 440, 130, { a: 'sway', amp: 10, dur: 6 })
    + F('snowflake', 200, 200, 130, { a: 'sway', amp: 15, dur: 5 }) + F('droplet', 140, 440, 110, { a: 'bob', amp: -8 });
  const at = (deg, rr = 160) => [cx + rr * Math.cos((deg - 90) * R), cy + rr * Math.sin((deg - 90) * R)];
  return sc(b, { 'Teplé farby': at(75), 'Studené farby': at(255), 'Oheň': [990, 200], 'Ľad a sneh': [200, 200], 'Zelená a fialová': at(300) });
})();

/* ===== 16 My home ===== */
const home = (() => {
  let b = K.sky('#a9dcf7', '#e6f5fd', 'mh0') + K.cloud({ x: 140, y: 80, s: 0.7 }) + K.sun({ x: 1100, y: 80, s: 0.8 })
    + `<rect y="580" width="1200" height="60" fill="#8bc34a"/>`
    + `<path d="M180 200L600 40L1020 200z" fill="#c0563b" stroke="#8d3a25" stroke-width="6" stroke-linejoin="round"/><rect x="760" y="70" width="60" height="90" fill="#8d6e63"/>`
    + [0, 1, 2].map(k => `<circle cx="${790 + k * 10}" cy="60" r="${12 + k * 5}" fill="#eceff1" opacity=".7"><animate attributeName="cy" values="60;-20" dur="3s" begin="${k}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" begin="${k}s" repeatCount="indefinite"/></circle>`).join('')
    + `<rect x="200" y="200" width="800" height="380" fill="#f6e7cf" stroke="#8d6e63" stroke-width="6"/><path d="M600 200V580M200 390H1000" stroke="#8d6e63" stroke-width="6"/>`
    + `<rect x="203" y="203" width="394" height="184" fill="#e8eaf6"/><rect x="603" y="203" width="394" height="184" fill="#e0f7fa"/><rect x="203" y="393" width="394" height="184" fill="#fff3e0"/><rect x="603" y="393" width="394" height="184" fill="#f1f8e9"/>`
    + F('bed', 330, 320, 170) + F('teddy_bear', 470, 345, 70, { a: 'bob', amp: -3 }) + F('window', 470, 260, 90)
    + F('bathtub', 720, 320, 160) + F('toilet', 900, 325, 110)
    + F('couch_and_lamp', 300, 500, 170) + F('cat', 300, 470, 60, { a: 'bob', amp: -4, dur: 2 }) + F('television', 500, 500, 110) + F('framed_picture', 450, 430, 60)
    + F('teapot', 700, 500, 90, { a: 'sway', amp: 4 }) + F('fork_and_knife_with_plate', 810, 510, 90) + F('door', 935, 500, 120);
  return sc(b, { Bedroom: [270, 235], 'Living room': [230, 425], Kitchen: [760, 425], Bathroom: [810, 235], Bed: [330, 320], Sofa: [270, 525], Window: [470, 260], Door: [935, 500] });
})();

/* ===== 19 Ovocie a zelenina ===== */
const zahrada = (() => {
  let b = K.sky('#a9dcf7', '#eaf7fd', 'oz0') + K.sun({ x: 1110, y: 80, s: 0.8 }) + K.cloud({ x: 560, y: 70, s: 0.6 })
    + `<rect y="380" width="1200" height="260" fill="#8d6e4c"/><rect y="370" width="1200" height="20" fill="#7cb342"/>`
    + [...Array(30)].map((_, i) => `<circle cx="${(i * 137) % 1200}" cy="${410 + (i * 53) % 220}" r="${3 + (i % 3)}" fill="#6d4c35" opacity=".6"/>`).join('')
    + `<rect x="130" y="200" width="26" height="180" fill="#795548"/><circle cx="143" cy="170" r="100" fill="#5fae48"/><circle cx="90" cy="200" r="60" fill="#6cbf52"/><circle cx="200" cy="190" r="64" fill="#6cbf52"/>`
    + F('red_apple', 100, 180, 56, { a: 'sway', amp: 6 }) + F('red_apple', 190, 150, 56, { a: 'sway', amp: 6, begin: 0.6 }) + F('red_apple', 150, 230, 50, { a: 'sway', amp: 5, begin: 1 })
    + `<rect x="330" y="230" width="22" height="150" fill="#795548"/><circle cx="341" cy="200" r="80" fill="#68b04d"/>` + F('pear', 310, 215, 50, { a: 'sway', amp: 6 }) + F('pear', 375, 185, 50, { a: 'sway', amp: 6, begin: 0.8 })
    // mrkva v pôde
    + `<path d="M530 372q-20 -50 -6 -80M540 372q0 -60 10 -90M550 372q16 -40 34 -64" stroke="#43a047" stroke-width="8" fill="none" stroke-linecap="round"/>` + F('carrot', 540, 445, 130, { rot: -45 })
    // zemiak
    + `<path d="M700 372q-30 -40 -50 -50M700 372q0 -60 10 -80M700 372q30 -30 50 -40" stroke="#558b2f" stroke-width="7" fill="none"/><circle cx="650" cy="322" r="16" fill="#66bb6a"/><circle cx="710" cy="292" r="16" fill="#66bb6a"/><circle cx="750" cy="332" r="16" fill="#66bb6a"/><path d="M700 380q-20 40 -40 60M700 380q30 40 40 80" stroke="#bcaaa4" stroke-width="3" fill="none"/>` + F('potato', 655, 455, 70) + F('potato', 745, 480, 64)
    // cibuľa napoly v zemi
    + `<path d="M860 360q-6 -60 -16 -90M870 360q4 -70 10 -100" stroke="#7cb342" stroke-width="7" fill="none" stroke-linecap="round"/>` + F('onion', 865, 380, 80)
    // brokolica a rajčina
    + F('broccoli', 990, 320, 110, { a: 'sway', amp: 3 })
    + `<path d="M1120 372V180" stroke="#a1887f" stroke-width="8"/><path d="M1110 372q-10 -100 0 -180" stroke="#558b2f" stroke-width="6" fill="none"/>` + F('tomato', 1095, 230, 56, { a: 'sway', amp: 5 }) + F('tomato', 1140, 290, 52, { a: 'sway', amp: 5, begin: 0.7 })
    + F('basket', 400, 540, 130);
  return sc(b, { Jablko: [190, 150], 'Hruška': [310, 215], Mrkva: [540, 450], Zemiak: [655, 455], 'Cibuľa': [865, 380], Brokolica: [990, 320], 'Rajčina': [1095, 230] });
})();

/* ===== 20 Opis predmetu: budík ===== */
const budik = (() => {
  let b = sky('#fff7ee', '#f5e8d8', 'ob0') + `<rect y="560" width="1200" height="80" fill="#c9a27a"/><path d="M0 560h1200" stroke="#a37c55" stroke-width="6"/>`
    + `<ellipse cx="600" cy="565" rx="180" ry="18" fill="#000" opacity=".12"/>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 600 330;-3 600 330;3 600 330;-3 600 330;0 600 330;0 600 330" keyTimes="0;.1;.2;.3;.4;1" dur="3s" repeatCount="indefinite"/>${F('alarm_clock', 600, 330, 460)}</g>`
    + [0, 1].map(k => `<g fill="none" stroke="#ffb300" stroke-width="6" stroke-linecap="round"><path d="M${380 - k * 24} ${170 - k * 10}q-24 30 0 60"/><path d="M${820 + k * 24} ${170 - k * 10}q24 30 0 60"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.15;.4;1" dur="3s" repeatCount="indefinite"/></g>`).join('');
  return sc(b, { Celok: [800, 330], 'Ciferník': [600, 440], 'Ručičky': [600, 330], 'Zvončeky': [470, 175], 'Nožičky': [715, 555] });
})();

export default { 'stavba-zeme': zeme, 'zemepisna-siet': siet, luka, 'odraz-lom-svetla': svetlo, ziviny, 'historicke-pramene': pramene, 'geometricke-tvary': tvary, 'valec-kuzel-gula': telesa, 'ai-ucenie': ai, 'teple-studene-farby': farby, 'my-home-en': home, 'ovocie-zelenina': zahrada, 'opis-predmetu': budik };
