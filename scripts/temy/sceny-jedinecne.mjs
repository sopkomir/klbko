// Scény prekreslené 13. 12., aby sa nepodobali iným témam. Ilustrácie Microsoft Fluent Emoji (MIT).
import { svg, sky, panel } from './sceny-pomocne.mjs';
import { F } from './kresby.mjs';
const pct = (x, y) => [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10];
const sc = (body, pts) => ({ svg: svg(body), pts: Object.fromEntries(Object.entries(pts).map(([k, [x, y]]) => [k, pct(x, y)])) });

/* Weather: televízna predpoveď počasia na päť dní (MŠ Počasie má krajinu so štyrmi obdobiami) */
const weather = (() => {
  const D = [['sun', '#ffe082', 'pulse'], ['cloud_with_rain', '#b3e5fc', 'bob'], ['cloud_with_snow', '#e3f2fd', 'bob'], ['wind_face', '#c8e6c9', 'sway'], ['cloud', '#cfd8dc', 'bob']];
  let b = sky('#1f2f57', '#15213f', 'we0')
    + `<rect x="40" y="40" width="1120" height="470" rx="28" fill="#2a3f74" stroke="#7fa6e8" stroke-width="6"/><rect x="40" y="40" width="1120" height="70" rx="28" fill="#3a5596"/><rect x="40" y="82" width="1120" height="28" fill="#3a5596"/>`
    + [0, 1, 2].map(k => `<circle cx="${90 + k * 34}" cy="75" r="11" fill="${['#ef5350', '#ffca28', '#66bb6a'][k]}"/>`).join('')
    + `<circle cx="1110" cy="75" r="12" fill="#ef5350"><animate attributeName="opacity" values="1;.2;1" dur="1.400s" repeatCount="indefinite"/></circle>`
    + D.map(([ic, c, a], i) => { const x = 150 + i * 225; return `<rect x="${x - 95}" y="140" width="190" height="330" rx="22" fill="#ffffff" opacity=".1"/><rect x="${x - 70}" y="150" width="140" height="22" rx="11" fill="${c}"/>` + F(ic, x, 280, 150, { a, amp: a === 'pulse' ? 1.1 : a === 'sway' ? 8 : -8, dur: 2 + i * 0.3, begin: i * 0.2 })
      + `<rect x="${x - 60}" y="400" width="120" height="44" rx="22" fill="#ffffff" opacity=".9"/><rect x="${x - 40}" y="416" width="${[78, 50, 22, 44, 56][i]}" height="12" rx="6" fill="${['#ef6c00', '#29b6f6', '#1565c0', '#43a047', '#78909c'][i]}"/>`; }).join('')
    + `<path d="M0 640V560h1200v80z" fill="#0f1830"/>` + F('thermometer', 1120, 580, 90, { a: 'sway', amp: 6, dur: 3 }) + F('umbrella_with_rain_drops', 80, 580, 90, { a: 'sway', amp: 6, dur: 2.6 });
  return sc(b, { sunny: [150, 280], rainy: [375, 280], snowy: [600, 280], windy: [825, 280], cloudy: [1050, 280] });
})();

/* MŠ Ako rastie rastlina: štyri kvetináče na parapete (Klíčenie v 5. ročníku má rez pôdou) */
const msRastlina = (() => {
  const pot = x => `<path d="M${x - 70} 430h140l-16 110h-108z" fill="#d9774a"/><rect x="${x - 78}" y="416" width="156" height="26" rx="8" fill="#e98c5b"/><ellipse cx="${x}" cy="430" rx="66" ry="10" fill="#6d4c35"/>`;
  let b = sky('#fff6e6', '#fbe6c6', 'rs0')
    + `<rect x="120" y="40" width="960" height="380" rx="16" fill="#cfeaf8" stroke="#ffffff" stroke-width="18"/><path d="M600 40V420M120 230H1080" stroke="#ffffff" stroke-width="14"/>`
    + `<path d="M140 400q200 -90 450 -40t470 -30V412H140z" fill="#b9e08f" opacity=".8"/>` + F('sun', 960, 130, 130, { a: 'pulse', amp: 1.06, dur: 3 })
    + [0, 1, 2].map(k => `<path d="M${880 - k * 40} ${180 + k * 30}L${560 - k * 120} 470" stroke="#fff59d" stroke-width="${16 - k * 4}" opacity=".35"/>`).join('')
    + `<rect x="60" y="540" width="1080" height="40" rx="8" fill="#f1dcc0"/><rect x="60" y="580" width="1080" height="60" fill="#e2c7a2"/>`
    + [180, 440, 700, 960].map(pot).join('')
    + `<ellipse cx="180" cy="436" rx="14" ry="9" fill="#c59a5b" stroke="#8d6e3a" stroke-width="2"/><path d="M180 446q4 14 -2 26" stroke="#e0c9a6" stroke-width="2" fill="none" opacity=".7"/>`
    + F('seedling', 440, 380, 110, { a: 'sway', amp: 6, dur: 3 })
    + `<g><animateTransform attributeName="transform" type="scale" values="1 1;1 1.04;1 1" dur="4s" repeatCount="indefinite"/>${F('herb', 700, 340, 190, { a: 'sway', amp: 3, dur: 4 })}</g>`
    + `<path d="M960 430V300" stroke="#4e8a2e" stroke-width="12"/><path d="M960 390q-60 -10 -80 -50q50 0 80 30M960 370q60 -10 80 -50q-50 0 -80 30" fill="#6aa84f"/>` + F('hibiscus', 960, 270, 170, { a: 'sway', amp: 3, dur: 5 })
    // krhla a kvapky
    + `<g transform="translate(560 270) rotate(20)"><path d="M-40 -20h70v60h-70z" fill="#4fa3e0"/><path d="M30 -10l50 -20v14l-50 26z" fill="#3b8ccc"/><path d="M-40 -16q-30 10 0 40" stroke="#3b8ccc" stroke-width="8" fill="none"/></g>`
    + [0, 1, 2].map(k => `<circle cx="${650 + k * 10}" cy="270" r="6" fill="#4fc3f7"><animate attributeName="cy" values="270;400" dur="1s" begin="${k * 0.33}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1s" begin="${k * 0.33}s" repeatCount="indefinite"/></circle>`).join('');
  return sc(b, { Semienko: [180, 440], 'Klíčok': [440, 380], Rastlinka: [700, 340], Kvet: [960, 250], Voda: [620, 300], Slnko: [960, 130] });
})();

/* MŠ Aké je dnes počasie: kolotoč počasia zo škôlky so šípkou */
const msPocasie = (() => {
  const cx = 470, cy = 330, r = 260;
  const C = ['#fff3c4', '#e7eef6', '#e3f4e3', '#dbeefc', '#f1f5fb'], I = ['sun', 'sun_behind_cloud', 'wind_face', 'cloud_with_rain', 'cloud_with_snow'];
  const P = (rr, a) => [cx + rr * Math.cos((a - 90) * Math.PI / 180), cy + rr * Math.sin((a - 90) * Math.PI / 180)];
  let b = sky('#fdf2e2', '#f7e2c7', 'po0') + `<rect x="0" y="560" width="1200" height="80" fill="#e8cfa8"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="#ffffff" stroke="#e0a85a" stroke-width="10"/>`
    + C.map((c, i) => { const a0 = i * 72 - 36, a1 = a0 + 72, [x0, y0] = P(r, a0), [x1, y1] = P(r, a1); return `<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}z" fill="${c}" stroke="#e0a85a" stroke-width="5"/>`; }).join('')
    + I.map((ic, i) => { const [x, y] = P(170, i * 72); return F(ic, x, y, 120, { a: 'bob', amp: -5, dur: 2.4 + i * 0.3, begin: i * 0.2 }); }).join('')
    + `<g><animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};0 ${cx} ${cy};72 ${cx} ${cy};72 ${cx} ${cy};144 ${cx} ${cy};144 ${cx} ${cy};216 ${cx} ${cy};216 ${cx} ${cy};288 ${cx} ${cy};288 ${cx} ${cy};360 ${cx} ${cy}" keyTimes="0;.15;.2;.35;.4;.55;.6;.75;.8;.95;1" dur="15s" repeatCount="indefinite"/><path d="M${cx - 16} ${cy}L${cx} ${cy - 150}L${cx + 16} ${cy}z" fill="#c62828"/></g><circle cx="${cx}" cy="${cy}" r="26" fill="#e0a85a" stroke="#fff" stroke-width="6"/>`
    + `<rect x="840" y="120" width="300" height="400" rx="24" fill="#ffffff" stroke="#e0a85a" stroke-width="6"/>` + F('umbrella_with_rain_drops', 990, 240, 140, { a: 'sway', amp: 6, dur: 2.6 }) + F('thermometer', 990, 410, 130, { a: 'sway', amp: 4, dur: 3 });
  const at = i => P(170, i * 72);
  return sc(b, { 'Slnečno': at(0), 'Oblačno': at(1), 'Fúka vietor': at(2), 'Prší': at(3), 'Sneží': at(4) });
})();

/* MŠ Hmyz na lúke: pohľad lupou zblízka, rozmazané pozadie */
const msHmyz = (() => {
  let b = sky('#cfe9c9', '#a9d38f', 'hm0')
    + [...Array(14)].map((_, i) => `<circle cx="${(i * 197) % 1200}" cy="${60 + (i * 113) % 400}" r="${30 + (i % 4) * 18}" fill="${['#fff59d', '#f8bbd0', '#ffffff', '#c5e1a5'][i % 4]}" opacity=".35"/>`).join('')
    + `<path d="M300 640C320 480 340 400 330 300" stroke="#4e8a2e" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M330 470q-120 -40 -170 -130q110 10 170 90" fill="#6aa84f"/>`
    + F('blossom', 330, 230, 300, { a: 'sway', amp: 2, dur: 5 })
    + F('honeybee', 330, 200, 110, { a: 'bob', amp: -8, dur: 0.8 })
    + `<path d="M780 640C800 520 860 430 980 360" stroke="#5f9e3a" stroke-width="40" fill="none" stroke-linecap="round"/>` + F('lady_beetle', 900, 410, 120, { a: 'bob', amp: -3, dur: 2 })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-40 -30;20 -60;0 0" dur="7s" repeatCount="indefinite"/>${F('butterfly', 640, 150, 150, { a: 'pulse', amp: 1.1, dur: 0.5 })}</g>`
    + `<path d="M520 640C530 560 560 520 600 480" stroke="#6d9b3a" stroke-width="16" fill="none"/>` + `<g><animateTransform attributeName="transform" type="translate" values="0 40;0 0;0 40" dur="5s" repeatCount="indefinite"/>${F('ant', 555, 545, 80, { rot: -60 })}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-50 -60;-100 0;-100 0;-50 -60;0 0" dur="6s" repeatCount="indefinite"/>${F('cricket', 1040, 560, 140)}</g>`
    + [...Array(18)].map((_, i) => `<path d="M${i * 70} 640q10 -80 ${-10 + (i % 3) * 10} -${120 + (i % 4) * 30}" stroke="${i % 2 ? '#4f8a2b' : '#6fae3f'}" stroke-width="8" fill="none"/>`).join('');
  return sc(b, { 'Včela': [330, 200], 'Motýľ': [640, 150], 'Lienka': [900, 410], 'Mravec': [555, 530], 'Cvrček': [1040, 560] });
})();

/* MŠ Moje telo: obkreslená postava na veľkom papieri, voskovky okolo */
const msTelo = (() => {
  const st = 'stroke="#2d6cdf" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  let b = sky('#f6efe4', '#ecdfca', 'mt0') + `<rect x="0" y="0" width="1200" height="640" fill="#d9b98c" opacity=".35"/>`
    + `<rect x="150" y="20" width="560" height="600" rx="10" fill="#fffdf8" stroke="#e8dcc6" stroke-width="4" transform="rotate(-2 430 320)"/>`
    + `<g stroke-dasharray="1600" stroke-dashoffset="1600"><animate attributeName="stroke-dashoffset" values="1600;0;0" keyTimes="0;.5;1" dur="8s" repeatCount="indefinite"/>`
    + `<circle cx="430" cy="110" r="62" ${st}/><path d="M405 172v26h50v-26M300 220q130 -30 260 0l70 170M300 220l-70 170M330 230v190h200V230M330 420l-20 180h70l50 -150l50 150h70l-20 -180" ${st}/></g>`
    + `<circle cx="408" cy="104" r="7" fill="#2d6cdf"/><circle cx="452" cy="104" r="7" fill="#2d6cdf"/><path d="M410 135q20 16 40 0" stroke="#ef5350" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + `<path d="M380 60q50 -40 100 0" stroke="#ff9800" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + F('crayon', 770, 120, 120, { rot: -30, a: 'bob', amp: -4 }) + F('crayon', 820, 540, 110, { rot: 60 }) + F('crayon', 110, 560, 100, { rot: 10 })
    + `<rect x="790" y="230" width="340" height="320" rx="24" fill="#ffffff" stroke="#e8dcc6" stroke-width="4"/>` + F('person_running_l', 960, 390, 230, { a: 'bob', amp: -14, dur: 0.6 });
  return sc(b, { Hlava: [430, 52], 'Oči': [408, 106], Ruky: [255, 360], Brucho: [430, 320], Nohy: [395, 560], Pohyb: [960, 390] });
})();

/* MŠ Bezpečne na ulici: hrací koberec s cestami a autíčkami (Bezpečne na ceste v 1. – 4. má skutočnú ulicu) */
const msUlica = (() => {
  let b = sky('#f3ece2', '#e8ddcd', 'ul0')
    + `<rect x="30" y="20" width="1140" height="600" rx="40" fill="#8bc34a" stroke="#e57373" stroke-width="16"/><rect x="48" y="38" width="1104" height="564" rx="30" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>`
    + `<rect x="48" y="250" width="1104" height="150" fill="#78909c"/><path d="M48 325h1104" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>`
    + `<rect x="48" y="214" width="1104" height="36" fill="#e0d6c8"/><rect x="48" y="400" width="1104" height="36" fill="#e0d6c8"/>`
    + [0, 1, 2, 3, 4, 5].map(k => `<rect x="${560 + k * 26}" y="256" width="16" height="138" fill="#ffffff"/>`).join('')
    + `<rect x="120" y="70" width="160" height="130" rx="8" fill="#ffcc80"/><path d="M110 76l90 -50l90 50z" fill="#e57373"/><rect x="180" y="140" width="40" height="60" fill="#8d6e63"/>`
    + `<rect x="880" y="80" width="200" height="120" rx="8" fill="#90caf9"/><path d="M870 86l110 -56l110 56z" fill="#5c6bc0"/>`
    + `<rect x="760" y="100" width="72" height="72" rx="8" fill="#1e88e5"/><path d="M796 112l26 48h-52z" fill="#fff"/><circle cx="796" cy="138" r="6" fill="#1e88e5"/><rect x="792" y="172" width="8" height="42" fill="#78909c"/>`
    + F('vertical_traffic_light', 520, 160, 110)
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-1300 0" keyTimes="0;.4;1" dur="9s" repeatCount="indefinite"/>${F('automobile', 1000, 290, 120, { flip: true })}</g>`
    + `<g><animateTransform attributeName="transform" type="translate" values="-300 0;1500 0" dur="12s" repeatCount="indefinite"/>${F('bus', 150, 360, 130)}</g>`
    + F('person_standing_l', 470, 395, 150) + F('person_standing_l', 505, 418, 95)
    + F('bicycle', 300, 500, 110) + F('kick_scooter', 1000, 510, 100) + F('potted_plant', 700, 520, 80);
  return sc(b, { 'Chodník': [300, 425], 'Značka priechodu': [796, 136], 'Priechod pre chodcov': [625, 300], 'Semafor pre chodcov': [520, 150], 'S dospelým za ruku': [480, 380] });
})();

export default { weather, 'ms-rastlina': msRastlina, 'ms-pocasie': msPocasie, 'ms-hmyz': msHmyz, 'ms-telo': msTelo, 'ms-ulica': msUlica };
