// Druhé kolo: fyzika.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, bench, beaker, flame, burner, tripod, stand, steam, bubbles, SKIN, SKO } from './sceny-pomocne.mjs';

const wall = (id, a = '#eef4f6', b = '#e2ebef') => sky(a, b, id) + `<g stroke="#d5e0e5" stroke-width="2">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${80 + i * 80}H1200"/>`).join('')}</g>`;
const arrowsOn = (d, c, n, dur, s = 1) => Array.from({ length: n }, (_, i) => `<path d="M-9 -8L9 0L-9 8z" fill="${c}" transform="scale(${s})"><animateMotion path="${d}" dur="${dur}s" begin="${r1(-i * dur / n)}s" rotate="auto" repeatCount="indefinite"/></path>`).join('');
const arrow = (x1, y1, x2, y2, c, w = 10, head = 22) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * head, hy = y2 - Math.sin(a) * head, px = Math.sin(a) * head * 0.6, py = -Math.cos(a) * head * 0.6; return `<path d="M${x1} ${y1}L${r1(hx)} ${r1(hy)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${r1(hx + px)} ${r1(hy + py)}L${r1(hx - px)} ${r1(hy - py)}z" fill="${c}"/>`; };
const battery = (x, y, s = 1, vertical = false) => T(x, y, `<g transform="rotate(${vertical ? -90 : 0})">${shadow(0, 46, 90)}<rect x="-90" y="-40" width="170" height="80" rx="14" fill="#37474f"/><rect x="-90" y="-40" width="70" height="80" rx="14" fill="#fbc02d"/><rect x="-30" y="-40" width="10" height="80" fill="#fbc02d"/><rect x="80" y="-18" width="16" height="36" rx="4" fill="#9e9e9e"/><rect x="-86" y="-34" width="160" height="14" rx="7" fill="#fff" opacity=".2"/><path d="M40 -12v24M28 0h24" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M-66 0h22" stroke="#37474f" stroke-width="6" stroke-linecap="round"/></g>`, s);
const bulb = (x, y, on, id) => T(x, y, `<defs>${rg(id, '#fffde7', '#ffd54f')}</defs><circle r="70" fill="#ffeb3b" opacity="0">${on}</circle><path d="M-34 30Q-56 -6 -48 -36Q-34 -76 0 -76Q34 -76 48 -36Q56 -6 34 30z" fill="url(#${id})" stroke="#e0b74a" stroke-width="3"/><path d="M-14 26Q-14 -10 -6 -22Q0 -30 6 -22Q14 -10 14 26" stroke="#8d6e63" stroke-width="3" fill="none"/><path d="M-26 -40q6 -20 22 -24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><rect x="-30" y="30" width="60" height="40" rx="6" fill="#9e9e9e"/><path d="M-30 42h60M-30 54h60" stroke="#757575" stroke-width="4"/><path d="M-12 70h24l-6 12h-12z" fill="#424242"/>`);

export default {
  /* ===== Šírenie tepla ===== */
  'sirenie-tepla': {
    svg: svg(sky('#fbf3ea', '#f3e6d6', 'st0') + `<rect y="500" width="1200" height="140" fill="#cdb89c"/><rect y="500" width="1200" height="14" fill="#dccab0"/>`
      + T(480, 500, `<rect x="-200" y="-40" width="400" height="40" rx="8" fill="#37474f"/><rect x="-200" y="-40" width="400" height="10" rx="5" fill="#546e7a"/>` + [-60, -20, 20, 60].map(x => flame(x, -40, 0.42)).join(''))
      + T(480, 410, `<path d="M-170 0V-240H170V0Q170 10 160 10H-160Q-170 10 -170 0z" fill="#90a4ae"/><path d="M-160 0V-200H160V0z" fill="#4fc3f7" opacity=".85"/><rect x="-190" y="-252" width="380" height="20" rx="8" fill="#78909c"/><path d="M-170 -180h-40M170 -180h40" stroke="#546e7a" stroke-width="16" stroke-linecap="round"/>`
        + `<g fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="20 16"><path d="M-30 -20Q-110 -40 -110 -110T-30 -180" stroke="#ef5350"><animate attributeName="stroke-dashoffset" values="72;0" dur="1.2s" repeatCount="indefinite"/></path><path d="M-110 -110" stroke="#ef5350"/><path d="M-30 -180Q30 -160 30 -110T-30 -20" stroke="#42a5f5"><animate attributeName="stroke-dashoffset" values="72;0" dur="1.2s" repeatCount="indefinite"/></path></g>`
        + flow('M-30 -20Q-110 -40 -110 -110T-30 -180Q30 -160 30 -110T-30 -20', '#ffffff', 6, 4, 5)
        + `<defs><linearGradient id="st1" x1="0" x2="1"><stop offset="0" stop-color="#e53935"/><stop offset="1" stop-color="#b0bec5"><animate attributeName="offset" values=".05;1;1" dur="6s" repeatCount="indefinite"/></stop></linearGradient></defs><path d="M60 -150L330 -300" stroke="url(#st1)" stroke-width="16" stroke-linecap="round"/><ellipse cx="54" cy="-144" rx="26" ry="14" fill="#e53935" transform="rotate(-30 54 -144)"/>`
        + `<g fill="none" stroke="#ff7043" stroke-width="5" stroke-linecap="round"><path d="M340 -320q-10 -16 0 -30t0 -30"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.6;.8;1" dur="6s" repeatCount="indefinite"/></path></g>`)
      + T(1030, 160, K.sun({ s: 1.2 }) + `<g fill="none" stroke="#ffa000" stroke-width="6" stroke-linecap="round">${[-50, 0, 50].map((dx, i) => `<path d="M${dx} 90q12 18 0 36t0 36t0 36" stroke-dasharray="30 200"><animate attributeName="stroke-dashoffset" values="230;0" dur="1.4s" begin="${i * 0.3}s" repeatCount="indefinite"/></path>`).join('')}</g>`)
      + T(1030, 480, `<rect x="-22" y="-200" width="44" height="200" rx="22" fill="#fff" stroke="#b0bec5" stroke-width="4"/><circle cy="-6" r="32" fill="#e53935"/><rect x="-9" y="-120" width="18" height="120" fill="#e53935"><animate attributeName="y" values="-60;-170;-60" dur="6s" repeatCount="indefinite"/><animate attributeName="height" values="60;170;60" dur="6s" repeatCount="indefinite"/></rect><g stroke="#90a4ae" stroke-width="3">${[0, 1, 2, 3, 4].map(i => `<path d="M22 ${-60 - i * 26}h-12"/>`).join('')}</g>`)),
    pts: { 'Vedenie': [62, 30], 'Prúdenie': [35, 51], 'Žiarenie': [86, 40], 'Zdroj tepla': [40, 74] },
  },

  /* ===== Elektrický obvod ===== */
  'elektricky-obvod': {
    svg: svg(wall('eo0', '#f1f5f8', '#e6edf2') + bench(560)
      + `<path d="M300 280V170H560M640 170H900V290M900 360V470H300V380" stroke="#e53935" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M300 280V170H560M640 170H900V290M900 360V470H300V380" stroke="#ff8a80" stroke-width="3" fill="none" stroke-linejoin="round"/>`
      + `<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.5;.5;.99;1" dur="6s" repeatCount="indefinite"/>${arrowsOn('M380 170H560M640 170H900V290M900 360V470H300V380', '#1565c0', 1, 1)}${arrowsOn('M300 280V170H560', '#1565c0', 3, 2.4)}${arrowsOn('M900 360V470H300V380', '#1565c0', 4, 3.2)}</g>`
      + battery(300, 330, 1, true)
      + bulb(600, 170, `<animate attributeName="opacity" values=".5;.5;0;0;.5" keyTimes="0;.5;.5;.99;1" dur="6s" repeatCount="indefinite"/>`, 'eo1')
      + T(900, 325, `<rect x="-40" y="-50" width="80" height="100" rx="12" fill="#eceff1" stroke="#b0bec5" stroke-width="3"/><circle cy="-35" r="9" fill="#546e7a"/><circle cy="35" r="9" fill="#546e7a"/>` + rot(`<path d="M0 35L0 -32" stroke="#37474f" stroke-width="9" stroke-linecap="round"/>`, 0, 35, [0, 0, 30, 30, 0], 6, ' keyTimes="0;.5;.52;.98;1"'))),
    pts: { 'Zdroj': [20, 52], 'Žiarovka': [50, 10], 'Vodiče': [75, 23], 'Spínač': [81, 51], 'Smer prúdu': [50, 78] },
  },

  /* ===== Elektromagnet ===== */
  elektromagnet: {
    svg: svg(wall('em0', '#f2f5f8', '#e6ecf1') + bench(560)
      + T(240, 470, `${shadow(0, 70, 110)}<rect x="-100" y="-60" width="200" height="130" rx="10" fill="#1565c0"/><rect x="-100" y="-60" width="200" height="40" rx="10" fill="#fbc02d"/><rect x="-90" y="-10" width="180" height="70" rx="6" fill="#1976d2"/><path d="M-50 -60V-110M50 -60V-90" stroke="#b0bec5" stroke-width="16"/><path d="M-50 -110q0 -10 10 -10M50 -90q0 -10 10 -10" stroke="#b0bec5" stroke-width="16" fill="none"/>` + num('4', -56, 4, 20, 40, '#ffca28', 6) + `<path d="M-22 42l-4 10" stroke="#ffca28" stroke-width="6" stroke-linecap="round"/>` + num('5', -14, 4, 20, 40, '#ffca28', 6) + `<path d="M22 4l12 40l12 -40" stroke="#ffca28" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)
      + `<path d="M190 360V120H520M290 380V400H640V460" stroke="#e53935" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M520 120Q560 120 560 160" stroke="#e53935" stroke-width="8" fill="none"/>`
      + T(600, 0, `<rect x="-26" y="130" width="52" height="330" rx="6" fill="#9e9e9e"/><rect x="-26" y="130" width="16" height="330" fill="#bdbdbd"/><path d="M-36 130h72v-16h-72z" fill="#757575"/>`
        + `<g stroke="#e08a2a" stroke-width="9" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<path d="M-38 ${170 + i * 18}Q0 ${180 + i * 18} 38 ${164 + i * 18}"/>`).join('')}</g><g stroke="#ffcc80" stroke-width="3" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<path d="M-30 ${168 + i * 18}Q0 ${176 + i * 18} 30 ${163 + i * 18}"/>`).join('')}</g><path d="M40 420Q40 460 40 460" stroke="#e53935" stroke-width="8"/>`
        + `<g fill="none" stroke="#7e57c2" stroke-width="3" stroke-dasharray="6 6" opacity=".7">${[60, 100, 140].map(w => `<ellipse cx="0" cy="300" rx="${w}" ry="${180 + w / 3}"><animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
        + [[-40, 0], [0, 1], [36, 2]].map(([dx, i]) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${-dx} ${-74 + i * 2};${-dx} ${-74 + i * 2};0 0" keyTimes="0;.25;.35;.85;1" dur="6s" repeatCount="indefinite"/><path d="M${dx - 22} 540h44v-14h-36v-10h30" stroke="#78909c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(''))
      + T(980, 220, `<circle r="100" fill="#fff" stroke="#546e7a" stroke-width="8"/><g stroke="#b0bec5" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -88v14" transform="rotate(${i * 30})"/>`).join('')}</g>` + rot(`<path d="M0 -76L14 0H-14z" fill="#e53935"/><path d="M0 76L14 0H-14z" fill="#90a4ae"/><circle r="8" fill="#37474f"/>`, 0, 0, [0, 0, -70, -70, 0], 6, ' keyTimes="0;.25;.35;.85;1"'))),
    pts: { 'Zdroj': [20, 66], 'Cievka': [57, 45], 'Železné jadro': [50, 74], 'Spinky': [50, 89], 'Magnetka': [82, 10] },
  },

  /* ===== Magnet ===== */
  magnet: {
    svg: svg(sky('#f3f6fa', '#e7edf4', 'mg0') + bench(540, '#d7c2a0', '#bfa47e')
      + T(360, 210, `<g transform="scale(1 -1)">`
        + `<path d="M-110 -100V30A110 110 0 0 0 110 30V-100H50V30A50 50 0 0 1 -50 30V-100z" fill="#e53935"/><path d="M-110 30A110 110 0 0 0 110 30H50A50 50 0 0 1 -50 30z" fill="#c62828"/><rect x="-110" y="-150" width="60" height="50" fill="#b0bec5"/><rect x="50" y="-150" width="60" height="50" fill="#b0bec5"/><path d="M-110 -150h60M50 -150h60" stroke="#78909c" stroke-width="6"/><path d="M-96 -60V30" stroke="#fff" stroke-width="10" opacity=".35" stroke-linecap="round"/></g>`)
      + `<g fill="none" stroke="#7e57c2" stroke-width="3" stroke-dasharray="8 8" opacity=".8">${[50, 100, 150].map(k => `<path d="M280 360Q360 ${360 + k * 1.6} 440 360"><animate attributeName="stroke-dashoffset" values="32;0" dur="1.2s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + [[280, 0], [360, 1], [440, 2]].map(([x, i]) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${(x < 360 ? 280 - x : x > 360 ? 440 - x : 0)} ${-140 - i * 4};${(x < 360 ? 280 - x : x > 360 ? 440 - x : 0)} ${-140 - i * 4};0 0" keyTimes="0;.2;.3;.85;1" dur="6s" repeatCount="indefinite"/>${i === 1 ? `<path d="M${x - 40} 520h80l-6 -8M${x - 40} 520l-10 -10" stroke="#78909c" stroke-width="10" stroke-linecap="round" fill="none"/>` : `<path d="M${x - 20} 524h40v-14h-32v-10h26" stroke="#90a4ae" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}</g>`).join('')
      + T(660, 540, shadow(0, 0, 80) + `<rect x="-70" y="-60" width="140" height="60" rx="6" fill="#a1785a"/><rect x="-70" y="-60" width="140" height="14" rx="6" fill="#bf946f"/><path d="M-50 -36q30 10 60 -4q20 -6 40 4M-60 -18q40 8 100 -4" stroke="#8a6346" stroke-width="3" fill="none"/>`)
      + T(940, 330, `<circle r="120" fill="#fff" stroke="#546e7a" stroke-width="10"/><g stroke="#b0bec5" stroke-width="3">${Array.from({ length: 16 }, (_, i) => `<path d="M0 -104v${i % 4 ? 10 : 18}" transform="rotate(${i * 22.5})"/>`).join('')}</g>` + rot(`<path d="M0 -92L16 0H-16z" fill="#e53935"/><path d="M0 92L16 0H-16z" fill="#90a4ae"/><circle r="10" fill="#37474f"/>`, 0, 0, [-12, 8, -12], 3))),
    pts: { 'Magnet': [30, 12], 'Železné predmety': [30, 89], 'Drevo': [55, 89], 'Magnetické pole': [30, 66], 'Kompas': [78, 74] },
  },

  /* ===== Plávanie telies ===== */
  'plavanie-telies': {
    svg: svg(sky('#f2f7fb', '#e5eef5', 'pt0') + `<rect y="580" width="1200" height="60" fill="#cfd8dc"/>`
      + `<defs>${lg('pt1', '#81d4fa', '#1e88e5')}</defs><rect x="120" y="60" width="960" height="520" rx="20" fill="#e3f2fd" fill-opacity=".4" stroke="#90a4ae" stroke-width="8"/><path d="M128 200Q360 186 600 200T1072 200V572H128z" fill="url(#pt1)" opacity=".85"><animate attributeName="d" values="M128 200Q360 186 600 200T1072 200V572H128z;M128 200Q360 214 600 200T1072 200V572H128z;M128 200Q360 186 600 200T1072 200V572H128z" dur="3s" repeatCount="indefinite"/></path>`
      + `<path d="M150 540q40 -40 80 0q40 -30 70 0" fill="#c8b07a"/><path d="M128 560H1072V572H128z" fill="#d7c08a"/>` + `<g fill="#43a047">${[860, 900].map(x => `<path d="M${x} 560q-20 -80 6 -140q-4 70 10 140z"/>`).join('')}</g>`
      + bob(T(300, 200, `<rect x="-70" y="-40" width="140" height="80" rx="8" fill="#bf946f"/><rect x="-70" y="-40" width="140" height="18" rx="8" fill="#d7ae86"/><path d="M-50 -10q40 10 100 0M-50 14q40 -8 100 0" stroke="#a1785a" stroke-width="3" fill="none"/>`
        + arrow(0, 40, 0, 150, '#e53935', 10, 26) + arrow(0, -40, 0, -140, '#43a047', 10, 26)), -6, 3)
      + bob(T(600, 340, `<circle r="50" fill="#ffb74d"/><path d="M-50 0A50 50 0 0 0 50 0" fill="#fb8c00"/><circle cx="-16" cy="-18" r="12" fill="#fff" opacity=".5"/>`), -10, 4)
      + `<g><animateTransform attributeName="transform" type="translate" values="0 -300;0 0;0 0" keyTimes="0;.5;1" dur="6s" repeatCount="indefinite"/>${T(900, 500, `<rect x="-60" y="-60" width="120" height="120" rx="10" fill="#607d8b"/><rect x="-60" y="-60" width="120" height="30" rx="10" fill="#78909c"/>`)}</g>`
      + move(K.fish({ x: 450, y: 470, s: 1.1, color: '#ff8a65' }), '0 0;80 -10;0 0', 6) + bubbles(200, 1000, 560, 210, 12, '#ffffff', 5)),
    pts: { 'Pláva': [25, 23], 'Vznáša sa': [50, 66], 'Klesá': [75, 70], 'Vztlaková sila': [25, 9], 'Gravitačná sila': [25, 56] },
  },

  /* ===== Sila a pohyb ===== */
  'sila-pohyb': {
    svg: svg(sky('#e8f3fb', '#f5f9fc', 'sp0') + `<rect y="470" width="1200" height="170" fill="#78909c"/><rect y="470" width="1200" height="12" fill="#9ccc65"/><path d="M0 560H1200" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/>`
      + `<path d="M120 30H420" stroke="#8d6e63" stroke-width="14" stroke-linecap="round"/>`
      + T(264, 30, `<path d="M0 0V40" stroke="#546e7a" stroke-width="4"/><rect x="-22" y="40" width="44" height="160" rx="10" fill="#eceff1" stroke="#90a4ae" stroke-width="4"/><g stroke="#90a4ae" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-22 ${70 + i * 22}h12"/>`).join('')}</g>`
        + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 26;0 18;0 22;0 20" dur="3s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" keyTimes="0;.25;.5;.75;1"/><path d="M0 60V210" stroke="#e53935" stroke-width="5"/><path d="M-14 64h28" stroke="#e53935" stroke-width="6"/><path d="M0 210V240" stroke="#546e7a" stroke-width="4"/><path d="M-36 240H36L28 310H-28z" fill="#455a64"/><rect x="-36" y="240" width="72" height="14" fill="#607d8b"/>` + arrow(0, 320, 0, 400, '#e53935', 10, 24) + `</g>`)
      // preťahovanie lanom – vyrovnané sily
      + T(760, 150, `<path d="M-230 0H230" stroke="#a1785a" stroke-width="8"/><rect x="-40" y="-34" width="80" height="68" rx="6" fill="#c8a27a" stroke="#8d6e4a" stroke-width="4"/><path d="M-40 -10H40M0 -34V34" stroke="#a1785a" stroke-width="4"/>` + arrow(-120, -50, -230, -50, '#1e88e5', 8, 20) + arrow(120, -50, 230, -50, '#43a047', 8, 20)
        + bob(`<g transform="translate(-200 120) rotate(12)">${K.person({ h: 150, top: '#1e88e5', bottom: '#37474f', arm: 'hold', flip: true })}</g>`, 2, 1.2) + bob(`<g transform="translate(200 120) rotate(-12)">${K.person({ h: 150, top: '#43a047', bottom: '#37474f', arm: 'hold', style: 'long', hair: '#8d5a3b' })}</g>`, 2, 1.2, 0.6))
      + move(`<g transform="translate(160 520)">${`<ellipse cy="4" rx="110" ry="10" fill="#000" opacity=".15"/><path d="M-110 -20q0 -30 30 -34l40 -40q10 -8 30 -8h60q20 0 30 12l26 34q34 4 34 36v20h-250z" fill="#e53935"/><path d="M-30 -86h46v34h-76zM26 -86h34q10 0 16 8l20 26h-70z" fill="#cfe9f7"/><g fill="#2f2f36"><circle cx="-60" r="22"/><circle cx="90" r="22"/></g><g fill="#bdbdbd"><circle cx="-60" r="9"/><circle cx="90" r="9"/></g>`}</g>`, '0 0;900 0', 8)
      + T(1020, 560, panel(-90, -60, 180, 120, '#ffffff', '#cfd8dc', 16) + num('90', -66, -36, 14, 28, '#37474f', 4, 10) + `<path d="M-10 -22h20l-6 -6M10 -22l-6 6" stroke="#e53935" stroke-width="4" fill="none" stroke-linecap="round"/>` + num('25', 22, -36, 14, 28, '#1e88e5', 4, 10) + `<path d="M-60 20h120" stroke="#cfd8dc" stroke-width="6" stroke-linecap="round"/>`)),
    pts: { 'Silomer': [22, 18], 'Gravitačná sila': [22, 66], 'Vyrovnané sily': [63, 8], 'Rovnomerný pohyb': [40, 90], 'Prevod jednotiek': [85, 95] },
  },

  /* ===== Trenie ===== */
  trenie: {
    svg: svg(sky('#f4f6f8', '#e9edf1', 'tr0')
      + `<rect x="60" y="300" width="600" height="40" fill="#a1887f"/><g fill="#8d6e63">${Array.from({ length: 40 }, (_, i) => `<path d="M${64 + i * 15} 300l7 -10l7 10z"/>`).join('')}</g>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;120 0;120 0;0 0" keyTimes="0;.4;.9;1" dur="5s" repeatCount="indefinite"/><rect x="150" y="200" width="140" height="100" rx="8" fill="#ffb74d"/><rect x="150" y="200" width="140" height="22" rx="8" fill="#ffcc80"/>` + arrow(300, 250, 420, 250, '#1e88e5', 10, 24) + arrow(150, 290, 70, 290, '#e53935', 10, 22) + `</g>`
      + `<rect x="60" y="540" width="600" height="40" fill="#b3e5fc"/><rect x="60" y="540" width="600" height="10" fill="#e1f5fe"/><path d="M120 548h60M300 552h90M480 548h50" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;360 0;360 0;0 0" keyTimes="0;.5;.9;1" dur="5s" repeatCount="indefinite"/><rect x="150" y="440" width="140" height="100" rx="8" fill="#ffb74d"/><rect x="150" y="440" width="140" height="22" rx="8" fill="#ffcc80"/>` + arrow(300, 490, 420, 490, '#1e88e5', 10, 24) + arrow(150, 530, 126, 530, '#e53935', 6, 16) + `</g>`
      + `<rect x="720" y="560" width="440" height="20" fill="#90a4ae"/>`
      + move(T(940, 560, `<rect x="-130" y="-70" width="260" height="40" rx="20" fill="#26a69a"/><rect x="-130" y="-70" width="260" height="12" rx="6" fill="#4db6ac"/>` + [-80, 80].map(x => T(x, -24, rot(`<circle r="24" fill="#37474f"/><circle r="9" fill="#cfd8dc"/><path d="M0 -20V20M-20 0H20" stroke="#cfd8dc" stroke-width="3"/>`, 0, 0, [0, 360], 1.2))).join('')), '-60 0;60 0;-60 0', 4)
      + T(900, 110, rot(`<path d="M-70 0q-10 -50 20 -60l40 -4q20 4 10 24l-30 6q16 16 -4 30z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/>`, 0, 0, [0, 0], 1) + move(`<path d="M70 10q10 -50 -20 -60l-40 -4q-20 4 -10 24l30 6q-16 16 4 30z" fill="#f1c19f" stroke="${SKO}" stroke-width="3"/>`, '-8 0;8 0;-8 0', 0.5)
        + `<g fill="none" stroke="#ff7043" stroke-width="5" stroke-linecap="round">${[-30, 0, 30].map((x, i) => `<path d="M${x} -70q-10 -16 0 -30t0 -30"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${i * 0.4}s" repeatCount="indefinite"/></path>`).join('')}</g>`)),
    pts: { 'Drsný povrch': [30, 51], 'Trecia sila': [9, 37], 'Hladký povrch': [30, 89], 'Kolesá': [78, 93], 'Teplo z trenia': [75, 4] },
  },

  /* ===== Svetlo ===== */
  svetlo: {
    svg: svg(sky('#1d2440', '#2b3456', 'sv0') + `<rect y="560" width="1200" height="80" fill="#3a4466"/>`
      // baterka, lúč na zrkadlo, odraz
      + T(110, 140, `<g transform="rotate(38)"><rect x="-70" y="-24" width="110" height="48" rx="10" fill="#607d8b"/><path d="M40 -24L80 -40V40L40 24z" fill="#90a4ae"/><rect x="-50" y="-24" width="20" height="48" fill="#455a64"/></g>`)
      + `<path d="M180 200L384 486L560 230" stroke="#fff59d" stroke-width="10" fill="none" stroke-linejoin="round" opacity=".9"/><path d="M180 200L384 486L560 230" stroke="#fffde7" stroke-width="3" fill="none" stroke-dasharray="14 18"><animate attributeName="stroke-dashoffset" values="64;0" dur=".8s" repeatCount="indefinite"/></path>`
      + `<path d="M384 486V250" stroke="#cfd8dc" stroke-width="3" stroke-dasharray="8 8"/><path d="M384 446a40 40 0 0 0 -22 -32M384 446a40 40 0 0 1 22 -32" stroke="#ffca28" stroke-width="3" fill="none"/>`
      + `<rect x="260" y="486" width="250" height="16" fill="#b3e5fc"/><rect x="260" y="502" width="250" height="10" fill="#607d8b"/><path d="M280 490h80" stroke="#fff" stroke-width="3"/>`
      // pohár s ceruzkou – lom
      + T(840, 540, `<path d="M-90 -260H90L80 0H-80z" fill="#e3f2fd" fill-opacity=".2" stroke="#b3e5fc" stroke-width="5"/><path d="M-86 -150H86L80 -4H-80z" fill="#4fc3f7" opacity=".55"/><path d="M-86 -150H86" stroke="#e1f5fe" stroke-width="3"/>`
        + `<path d="M-130 -330L-36 -150" stroke="#fdd835" stroke-width="18" stroke-linecap="round"/><path d="M14 -150L56 -20" stroke="#fdd835" stroke-width="18" stroke-linecap="round" opacity=".9"/><path d="M50 -24l12 24l2 -28z" fill="#37474f"/><path d="M-144 -356l14 26" stroke="#f48fb1" stroke-width="18" stroke-linecap="round"/>`)
      // hranol a rozklad
      + T(1060, 220, `<path d="M-150 10L-46 0" stroke="#ffffff" stroke-width="8"/><path d="M0 -70L64 50H-64z" fill="#b3e5fc" fill-opacity=".35" stroke="#e1f5fe" stroke-width="5" stroke-linejoin="round"/>`
        + ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#5e35b1'].map((c, i) => `<path d="M30 ${4 + i * 4}L150 ${30 + i * 22}" stroke="${c}" stroke-width="7"/>`).join(''))
      + `<g fill="#fff">${[[620, 60], [700, 120], [980, 420], [1140, 80], [520, 120]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.5"><animate attributeName="opacity" values="1;.2;1" dur="${2 + i * 0.4}s" repeatCount="indefinite"/></circle>`).join('')}</g>`),
    pts: { 'Zdroj svetla': [9, 11], 'Odraz': [32, 82], 'Kolmica': [32, 38], 'Lom': [71, 63], 'Rozklad svetla': [91, 13] },
  },

  /* ===== Jednoduché stroje ===== */
  'jednoduche-stroje': {
    svg: svg(sky('#fff8e8', '#fbefd2', 'js0') + `<rect y="560" width="1200" height="80" fill="#c9a77c"/><rect y="560" width="1200" height="12" fill="#d8b98e"/>`
      + T(560, 560, `<path d="M-40 0L0 -70L40 0z" fill="#8d6e63"/><circle cy="-70" r="10" fill="#5d4037"/>` + rot(`<rect x="-200" y="-86" width="520" height="20" rx="8" fill="#a1785a"/><rect x="-200" y="-86" width="520" height="6" rx="3" fill="#c79d74"/>`
        + `<rect x="-180" y="-206" width="150" height="120" rx="8" fill="#546e7a"/><rect x="-180" y="-206" width="150" height="24" rx="8" fill="#78909c"/><path d="M-150 -150h90M-150 -120h90" stroke="#455a64" stroke-width="5"/>`
        + `<rect x="260" y="-146" width="56" height="60" rx="6" fill="#ef6c00"/><rect x="260" y="-146" width="56" height="14" rx="6" fill="#ffa040"/>`, 0, -70, [3, -3, 3], 4)
        + `<g stroke="#90a4ae" stroke-width="3" stroke-dasharray="6 6"><path d="M-105 -40H0M288 -40H0"/></g>`)
      + `<path d="M900 30H1120" stroke="#8d6e63" stroke-width="14" stroke-linecap="round"/><path d="M984 30V90" stroke="#546e7a" stroke-width="6"/>`
      + T(984, 128, rot(`<circle r="40" fill="#b0bec5" stroke="#78909c" stroke-width="8"/><path d="M-30 0H30M0 -30V30" stroke="#78909c" stroke-width="4"/><circle r="8" fill="#546e7a"/>`, 0, 0, [0, -360], 6))
      + `<path d="M944 128V0" stroke="#8d6e63" stroke-width="4"/><path d="M1024 128V0" stroke="#8d6e63" stroke-width="4"/>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -150;0 0" dur="6s" repeatCount="indefinite"/><path d="M944 128V420" stroke="#8d6e63" stroke-width="4"/><path d="M904 420H984L972 500H916z" fill="#90a4ae"/><path d="M904 420H984" stroke="#78909c" stroke-width="6"/><path d="M912 420Q944 380 976 420" stroke="#546e7a" stroke-width="4" fill="none"/></g>`
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 150;0 0" dur="6s" repeatCount="indefinite"/><path d="M1024 128V250" stroke="#8d6e63" stroke-width="4"/><path d="M1024 250l-10 14q10 16 20 0z" fill="${SKIN}" stroke="${SKO}" stroke-width="2"/></g>`
),
    pts: { 'Os otáčania': [47, 92], 'Ťažký náklad': [41, 54], 'Malé závažie': [72, 58], 'Pevná kladka': [82, 12] },
  },

  /* ===== Skupenstvá vody ===== */
  'skupenstva-vody': {
    svg: svg(sky('#eaf5fc', '#f6fbff', 'sk0') + `<rect y="500" width="1200" height="140" fill="#d7c5ab"/><rect y="500" width="1200" height="12" fill="#e5d6bf"/>`
      + T(216, 500, shadow(0, 2, 120) + `<ellipse cy="-6" rx="120" ry="20" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/><ellipse cy="-8" rx="90" ry="12" fill="#b3e5fc"><animate attributeName="rx" values="40;100;40" dur="8s" repeatCount="indefinite"/></ellipse>`
        + [[-40, -50, 0], [30, -46, 1], [-4, -96, 2]].map(([x, y, i]) => `<g transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="scale" values="1;.55;1" dur="8s" repeatCount="indefinite"/><rect x="-34" y="-34" width="68" height="68" rx="12" fill="#e1f5fe" stroke="#81d4fa" stroke-width="4"/><path d="M-20 -20h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`).join('')
        + `<g fill="#81d4fa">${[0, 1].map(i => `<ellipse cx="${-30 + i * 60}" cy="-20" rx="4" ry="6"><animate attributeName="cy" values="-30;-10" dur="1s" begin="${i * 0.5}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`)
      + `<path d="M330 400h80" stroke="#ff7043" stroke-width="8" stroke-linecap="round"/><path d="M410 400l-16 -12v24z" fill="#ff7043"/>`
      + T(600, 500, shadow(0, 2, 90) + `<path d="M-80 -220H80L66 0H-66z" fill="#e3f2fd" fill-opacity=".3" stroke="#90a4ae" stroke-width="5" stroke-linejoin="round"/><path d="M-74 -130Q0 -122 74 -130L66 -4H-66z" fill="#4fc3f7" opacity=".85"/><path d="M-52 -200V-20" stroke="#fff" stroke-width="8" opacity=".45" stroke-linecap="round"/>`)
      + `<path d="M720 400h80" stroke="#ff7043" stroke-width="8" stroke-linecap="round"/><path d="M800 400l-16 -12v24z" fill="#ff7043"/>`
      + T(960, 500, `<rect x="-130" y="-30" width="260" height="30" rx="8" fill="#37474f"/>` + [-50, 0, 50].map(x => flame(x, -30, 0.35)).join('') + `<path d="M-110 -40V-180H110V-40Q110 -30 100 -30H-100Q-110 -30 -110 -40z" fill="#90a4ae"/><path d="M-100 -40V-130H100V-40z" fill="#4fc3f7" opacity=".85"/><path d="M-110 -180h-30M110 -180h30" stroke="#546e7a" stroke-width="12" stroke-linecap="round"/>`
        + bubbles(-80, 80, -50, -130, 10, '#e1f5fe', 6) + steam(0, -200, 3, '#ffffff', 50))
      + T(600, 110, `<path d="M-260 30Q-180 -40 0 -36Q180 -40 260 30" stroke="#90caf9" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="20 14"><animate attributeName="stroke-dashoffset" values="68;0" dur="1.4s" repeatCount="indefinite"/></path><path d="M-260 30l6 -26l20 18z" fill="#90caf9"/>`
        + K.cloud({ x: 0, y: -10, s: 1.1, color: '#e3f2fd' }) + `<g fill="#4fc3f7">${[-30, 10, 40].map((x, i) => `<ellipse cx="${x}" cy="20" rx="5" ry="8"><animate attributeName="cy" values="20;90" dur="1.4s" begin="${i * 0.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.4s" begin="${i * 0.4}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`)),
    pts: { 'Ľad sa topí': [18, 58], 'Voda': [50, 62], 'Vyparovanie': [80, 25], 'Ochladenie': [50, 4] },
  },

  /* ===== Zdroje energie ===== */
  'zdroje-energie': {
    svg: svg(sky('#a9dcf7', '#e8f6fd', 'ze0') + K.sun({ x: 110, y: 90, s: 0.9 }) + K.cloud({ x: 560, y: 80, s: 0.7 })
      + `<path d="M0 420q300 -40 620 -10t580 -20V640H0z" fill="#9ccc65"/><path d="M0 470q400 -20 1200 0V640H0z" fill="#8bc34a"/>`
      + [[90, 400], [200, 410]].map(([x, y]) => T(x, y, `<path d="M0 0V40" stroke="#546e7a" stroke-width="6"/><g transform="skewX(-20)"><rect x="-60" y="-50" width="120" height="60" fill="#1e4f9c" stroke="#cfd8dc" stroke-width="4"/><path d="M-20 -50V10M20 -50V10M-60 -20H60" stroke="#90caf9" stroke-width="2"/></g>`)).join('')
      + `<path d="M120 150L160 330" stroke="#ffeb3b" stroke-width="4" stroke-dasharray="10 10"><animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite"/></path>`
      + [[400, 420, 1], [330, 440, 0.7]].map(([x, y, s]) => T(x, y, `<path d="M-8 0L-4 -250H4L8 0z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2"/>` + T(0, -250, rot(`${[0, 120, 240].map(a => `<path d="M0 0L-8 -130Q0 -140 8 -130z" fill="#fafafa" stroke="#cfd8dc" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="12" fill="#cfd8dc"/>`, 0, 0, [0, 360], 3)), s)).join('')
      + T(660, 440, `<path d="M-120 0L-60 -170H60L120 0z" fill="#b0bec5"/><path d="M-60 -170H60L50 -150H-50z" fill="#90a4ae"/><path d="M-200 -120Q-140 -130 -60 -160V0H-200z" fill="#4fa8e0"/><path d="M60 -40Q100 -30 160 -10V0H60z" fill="#4fa8e0"/><g stroke="#e1f5fe" stroke-width="4" stroke-dasharray="16 12" fill="none"><path d="M70 -30Q110 -20 150 -8"><animate attributeName="stroke-dashoffset" values="56;0" dur=".8s" repeatCount="indefinite"/></path></g><rect x="-30" y="-120" width="60" height="40" fill="#78909c"/>`)
      + T(990, 440, `<path d="M-80 0Q-50 -100 -70 -200H70Q50 -100 80 0z" fill="#cfd8dc"/><path d="M-70 -200H70" stroke="#b0bec5" stroke-width="8"/><rect x="100" y="-90" width="80" height="90" fill="#90a4ae"/><rect x="140" y="-160" width="20" height="80" fill="#78909c"/>` + steam(0, -210, 3, '#ffffff', 40))
      + `<g stroke="#455a64" stroke-width="5"><path d="M80 560L1120 560"/></g>` + [160, 440, 760, 1060].map(x => `<path d="M${x} 640V540M${x - 30} 548H${x + 30}" stroke="#607d8b" stroke-width="8"/>`).join('')
      + `<path d="M130 548Q290 572 440 548T760 548T1090 548" stroke="#37474f" stroke-width="3" fill="none"/>` + flow('M130 548Q290 572 440 548T760 548T1090 548', '#ffeb3b', 8, 4, 6)),
    pts: { 'Slnečné panely': [12, 70], 'Veterná elektráreň': [33, 15], 'Vodná elektráreň': [55, 58], 'Chladiaca veža': [83, 56], 'Elektrická sieť': [50, 92] },
  },
};
