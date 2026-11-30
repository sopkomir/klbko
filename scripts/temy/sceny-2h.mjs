// Druhé kolo: vesmír, atóm, látky, symboly.
import { K, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, flow, num, panel, flame, flagSK, pole } from './sceny-pomocne.mjs';

const stars = (n, seed = 7) => `<g fill="#fff">${Array.from({ length: n }, (_, i) => { const x = (i * 197 * seed) % 1200, y = (i * 113 * seed + 37) % 640, r = 1 + (i % 3) * 0.7; return `<circle cx="${x}" cy="${y}" r="${r}"${i % 4 === 0 ? `><animate attributeName="opacity" values="1;.2;1" dur="${2 + (i % 5) * 0.6}s" repeatCount="indefinite"/></circle>` : '/>'}`; }).join('')}</g>`;
const space = id => `<defs><radialGradient id="${id}" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#1b2550"/><stop offset="1" stop-color="#0b1026"/></radialGradient></defs><rect width="1200" height="640" fill="url(#${id})"/>`;
const earth = (r, id, rotate = true) => `<defs>${rg(id, '#64b5f6', '#1565c0')}<clipPath id="${id}c"><circle r="${r}"/></clipPath></defs><circle r="${r}" fill="url(#${id})"/><g clip-path="url(#${id}c)" fill="#66bb6a">${rotate ? `<g><animateTransform attributeName="transform" type="translate" values="${-2 * r} 0;0 0" dur="12s" repeatCount="indefinite"/>` : '<g>'}${[0, 2 * r].map(o => `<path d="M${o - r * 0.7} ${-r * 0.5}q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0q${r * 0.1} ${r * 0.4} ${-r * 0.2} ${r * 0.5}q${-r * 0.3} ${r * 0.1} ${-r * 0.4} ${-r * 0.5}z"/><path d="M${o + r * 0.1} ${-r * 0.2}q${r * 0.4} ${-r * 0.2} ${r * 0.6} ${r * 0.2}q${-r * 0.1} ${r * 0.6} ${-r * 0.4} ${r * 0.5}q${-r * 0.2} ${-r * 0.3} ${-r * 0.2} ${-r * 0.7}z"/><path d="M${o - r * 0.6} ${r * 0.3}q${r * 0.3} 0 ${r * 0.3} ${r * 0.4}q${-r * 0.3} ${r * 0.1} ${-r * 0.3} ${-r * 0.4}z"/>`).join('')}</g></g><ellipse cx="${-r * 0.35}" cy="${-r * 0.4}" rx="${r * 0.35}" ry="${r * 0.2}" fill="#fff" opacity=".18"/>`;
const sunBall = (r, id) => `<defs><radialGradient id="${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff59d"/><stop offset=".6" stop-color="#ffca28"/><stop offset="1" stop-color="#ff8f00"/></radialGradient><radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#ffb300" stop-opacity=".5"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient></defs><circle r="${r * 1.6}" fill="url(#${id}g)"><animate attributeName="r" values="${r * 1.5};${r * 1.7};${r * 1.5}" dur="3s" repeatCount="indefinite"/></circle><circle r="${r}" fill="url(#${id})"/>`;
const planet = (r, c1, c2, id, extra = '') => `<defs>${rg(id, c1, c2)}</defs><circle r="${r}" fill="url(#${id})"/>${extra}`;

export default {
  /* ===== Stavba atómu ===== */
  atom: {
    svg: svg(space('at0') + stars(40)
      + T(600, 320, `<circle r="90" fill="#ffffff" opacity=".05"/>` + [0, 60, 120].map((a, i) => `<g transform="rotate(${a})"><ellipse rx="300" ry="100" fill="none" stroke="#7fa7ff" stroke-width="3" opacity=".6"/><g><animateMotion path="M300 0A300 100 0 1 1 -300 0A300 100 0 1 1 300 0" dur="${4 + i}s" repeatCount="indefinite"/><circle r="16" fill="#42a5f5"/><circle r="22" fill="#42a5f5" opacity=".25"/><path d="M-7 0h14" stroke="#fff" stroke-width="3"/></g></g>`).join('')
        + `<g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="20s" repeatCount="indefinite"/>${[[-14, -14, 'p'], [14, -12, 'n'], [-12, 14, 'n'], [14, 14, 'p'], [0, 0, 'p'], [0, -26, 'n'], [-26, 0, 'p'], [26, 2, 'n']].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="17" fill="${k === 'p' ? '#e53935' : '#9e9e9e'}"/><circle cx="${x - 5}" cy="${y - 5}" r="5" fill="#fff" opacity=".35"/>${k === 'p' ? `<path d="M${x - 6} ${y}h12M${x} ${y - 6}v12" stroke="#fff" stroke-width="3"/>` : ''}`).join('')}</g>`)),
    pts: { 'Jadro': [50, 50], 'Protón': [44, 41], 'Neutrón': [56, 59], 'Elektrón': [25, 50], 'Obal': [75, 26] },
  },

  /* ===== Slnečná sústava ===== */
  'slnecna-sustava': {
    svg: svg(space('ss0') + stars(60, 3)
      + T(600, 330, `<g transform="scale(1 .36)">${[70, 100, 135, 170, 250, 330, 410, 480].map(r => `<circle r="${r}" fill="none" stroke="#5c6bc0" stroke-width="${r === 135 ? 5 : 3}" opacity="${r === 135 ? 0.9 : 0.5}"/>`).join('')}</g>`
        + sunBall(46, 'ss1')
        + [[70, 5, '#bcaaa4', '#8d6e63', 3], [100, 8, '#ffe0b2', '#ffb74d', 5], [135, 9, '#64b5f6', '#1565c0', 7], [170, 7, '#ff8a65', '#d84315', 9], [250, 22, '#ffe0b2', '#bf8f5f', 16], [330, 18, '#fff3c4', '#d8b46a', 22, true], [410, 13, '#b2ebf2', '#4dd0e1', 30], [480, 13, '#90caf9', '#3949ab', 38]].map(([r, pr, c1, c2, dur, ring], i) => `<g><animateMotion path="M${r} 0A${r} ${r1(r * 0.36)} 0 1 1 ${-r} 0A${r} ${r1(r * 0.36)} 0 1 1 ${r} 0" dur="${dur}s" begin="-${i * 3}s" repeatCount="indefinite"/>${planet(pr, c1, c2, 'ssp' + i, ring ? `<ellipse rx="${pr * 2}" ry="${pr * 0.6}" fill="none" stroke="#e6d3a3" stroke-width="5" transform="rotate(-14)"/>` : i === 4 ? `<path d="M${-pr} -4h${2 * pr}M${-pr} 6h${2 * pr}" stroke="#a1785a" stroke-width="3" opacity=".6"/>` : '')}</g>`).join(''))),
    pts: { 'Slnko': [50, 52], 'Vnútorné planéty': [62, 36], 'Zem': [39, 54], 'Vonkajšie planéty': [88, 40], 'Dráhy planét': [16, 66] },
  },

  /* ===== Deň a noc ===== */
  'den-a-noc': {
    svg: svg(space('dn0') + stars(50, 5)
      + T(80, 320, sunBall(120, 'dn1'))
      + `<g stroke="#ffe082" stroke-width="5" stroke-dasharray="20 18" opacity=".7">${[200, 270, 340, 410, 480].map(y => `<path d="M230 ${y}H520"><animate attributeName="stroke-dashoffset" values="76;0" dur="1.4s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + T(720, 330, `<g transform="rotate(23)">${earth(200, 'dn2')}<path d="M0 0H200A200 200 0 0 1 0 200A200 200 0 0 1 0 -200A200 200 0 0 1 200 0z" fill="none"/><path d="M0 -200A200 200 0 0 1 0 200z" fill="#0b1026" opacity=".55" transform="rotate(-23)"/>`
        + `<path d="M0 -260V260" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><path d="M-30 -240a30 10 0 1 0 60 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M28 -236l6 -10l-12 0z" fill="#fff"/>`
        + `<g><animateMotion path="M-170 -40A170 50 0 1 0 170 -40A170 50 0 1 0 -170 -40" dur="12s" repeatCount="indefinite"/><circle r="12" fill="#e53935" stroke="#fff" stroke-width="4"/></g></g>`)),
    pts: { 'Slnko': [7, 50], 'Deň': [52, 34], 'Noc': [72, 34], 'Zemská os': [57, 4], 'Naše miesto': [62, 55] },
  },

  /* ===== Podnebné pásma ===== */
  'podnebne-pasma': {
    svg: svg(space('pp0') + stars(40, 9)
      + T(60, 320, sunBall(150, 'pp1'))
      + `<g stroke="#ffe082" stroke-width="5" stroke-dasharray="20 18" opacity=".8">${[120, 200, 260, 320, 380, 440, 520].map(y => `<path d="M240 ${y}H${760 - Math.sqrt(Math.max(0, 250 * 250 - (y - 320) * (y - 320)))}"><animate attributeName="stroke-dashoffset" values="76;0" dur="1.4s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + T(760, 320, `<defs><clipPath id="pp2"><circle r="250"/></clipPath></defs><g clip-path="url(#pp2)">${[[-250, -190, '#e3f2fd'], [-190, -140, '#80cbc4'], [-140, -70, '#81c784'], [-70, -30, '#ffe082'], [-30, 30, '#ffb74d'], [30, 70, '#ffe082'], [70, 140, '#81c784'], [140, 190, '#80cbc4'], [190, 250, '#e3f2fd']].map(([a, b, c]) => `<rect x="-250" y="${a}" width="500" height="${b - a}" fill="${c}"/>`).join('')}<path d="M-250 0H250" stroke="#e53935" stroke-width="4" stroke-dasharray="14 10"/></g><circle r="250" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="-90" cy="-110" rx="80" ry="40" fill="#fff" opacity=".15"/>`
        + `<g transform="translate(-200 0)"><rect x="-20" y="-20" width="40" height="40" fill="#e53935" opacity=".5"><animate attributeName="opacity" values=".3;.8;.3" dur="2s" repeatCount="indefinite"/></rect></g><g transform="translate(-110 -210)"><rect x="-30" y="-14" width="60" height="28" fill="#1e88e5" opacity=".5" transform="rotate(-30)"><animate attributeName="opacity" values=".3;.8;.3" dur="2s" repeatCount="indefinite"/></rect></g>`)),
    pts: { 'Slnko': [6, 50], 'Tropické pásmo': [63, 50], 'Mierne pásmo': [63, 32], 'Polárne pásmo': [63, 15], 'Subtropické a subpolárne': [88, 64] },
  },

  /* ===== Fázy Mesiaca ===== */
  'fazy-mesiaca': {
    svg: svg(space('fm0') + stars(50, 11)
      + T(20, 320, sunBall(110, 'fm1')) + `<g stroke="#ffe082" stroke-width="4" stroke-dasharray="18 16" opacity=".6">${[180, 260, 320, 380, 460].map(y => `<path d="M150 ${y}H360"><animate attributeName="stroke-dashoffset" values="68;0" dur="1.4s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + T(640, 320, `<ellipse rx="200" ry="200" fill="none" stroke="#9fa8da" stroke-width="3" stroke-dasharray="10 10" opacity=".8"/>` + earth(70, 'fm2')
        + `<g><animateTransform attributeName="transform" type="rotate" values="0;-360" dur="16s" repeatCount="indefinite"/><g transform="translate(200 0)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="16s" repeatCount="indefinite"/><circle r="34" fill="#cfd8dc"/><path d="M0 -34A34 34 0 0 1 0 34z" fill="#1d2440" opacity=".85"/><circle cx="-12" cy="-8" r="6" fill="#b0bec5"/><circle cx="-6" cy="14" r="4" fill="#b0bec5"/></g></g></g>`)
      + T(1040, 320, panel(-110, -260, 220, 520, '#151c3a', '#2c3768', 22) + [[-190, 'new'], [-65, 'first'], [60, 'full'], [185, 'last']].map(([y, k]) => T(0, y, `<circle r="44" fill="#2a3355"/>` + (k === 'full' ? '<circle r="44" fill="#eceff1"/>' : k === 'first' ? '<path d="M0 -44A44 44 0 0 1 0 44z" fill="#eceff1"/>' : k === 'last' ? '<path d="M0 -44A44 44 0 0 0 0 44z" fill="#eceff1"/>' : '<circle r="44" fill="none" stroke="#546e7a" stroke-width="3"/>'))).join(''))),
    pts: { 'Slnko': [5, 50], 'Zem': [53, 50], 'Mesiac': [70, 50], 'Dráha Mesiaca': [53, 14], 'Odvrátená strana': [72, 64] },
  },

  /* ===== Skupenské premeny ===== */
  'skupenske-premeny': {
    svg: svg(sky('#f3f7fb', '#e6eef6', 'sp0')
      + [[200, 'solid'], [600, 'liquid'], [1000, 'gas']].map(([x, k]) => T(x, 330, `<rect x="-160" y="-170" width="320" height="300" rx="26" fill="#000" opacity=".07" transform="translate(5 8)"/><rect x="-160" y="-170" width="320" height="300" rx="26" fill="#fff" stroke="#90caf9" stroke-width="6"/><rect x="-140" y="-150" width="280" height="260" rx="16" fill="${k === 'solid' ? '#e3f2fd' : k === 'liquid' ? '#e1f5fe' : '#f3f8ff'}"/>`
        + (k === 'solid' ? Array.from({ length: 25 }, (_, i) => { const cx = -96 + (i % 5) * 48, cy = -116 + Math.floor(i / 5) * 48; return `<circle cx="${cx}" cy="${cy}" r="20" fill="#1e88e5"><animate attributeName="cx" values="${cx - 3};${cx + 3};${cx - 3}" dur="${0.3 + (i % 3) * 0.1}s" repeatCount="indefinite"/></circle>`; }).join('')
          : k === 'liquid' ? `<path d="M-140 -20Q0 -36 140 -20V110H-140z" fill="#bbdefb"/>` + Array.from({ length: 16 }, (_, i) => { const cx = -110 + (i % 6) * 44 + (Math.floor(i / 6) % 2) * 20, cy = 0 + Math.floor(i / 6) * 40; return `<circle cx="${cx}" cy="${cy}" r="20" fill="#1e88e5"><animate attributeName="cx" values="${cx};${cx + 18};${cx - 10};${cx}" dur="${2 + (i % 4) * 0.4}s" repeatCount="indefinite"/></circle>`; }).join('')
            : Array.from({ length: 7 }, (_, i) => `<circle r="20" fill="#1e88e5"><animateMotion path="M${-100 + i * 30} ${-100 + (i * 53) % 180}L${100 - i * 20} ${60 - (i * 37) % 160}L${-60 + i * 10} ${80 - i * 20}z" dur="${2 + i * 0.3}s" repeatCount="indefinite"/></circle>`).join('')))).join('')
      + [[365, 435], [765, 835]].map(([a, b]) => `<path d="M${a} 250H${b}" stroke="#ff7043" stroke-width="12" stroke-linecap="round"/><path d="M${b + 10} 250l-24 -18v36z" fill="#ff7043"/><path d="M${b} 420H${a}" stroke="#42a5f5" stroke-width="12" stroke-linecap="round"/><path d="M${a - 10} 420l24 -18v36z" fill="#42a5f5"/>`).join('')
      + flame(400, 225, 0.3) + flame(800, 225, 0.3) + `<g fill="#90caf9">${[400, 800].map(x => `<path d="M${x} 452l6 10l-6 10l-6 -10z"/><path d="M${x - 14} 462h28M${x} 448v28" stroke="#90caf9" stroke-width="3"/>`).join('')}</g>`),
    pts: { 'Tuhá látka': [17, 18], 'Kvapalina': [50, 18], 'Plyn': [83, 18], 'Zohrievanie': [50, 31], 'Ochladzovanie': [50, 75] },
  },

  /* ===== Periodická tabuľka ===== */
  'periodicka-tabulka': {
    svg: svg(sky('#f7f9fb', '#eef2f6', 'pt0') + (() => {
      const S = 56, X0 = 96, Y0 = 70, MET = new Set(['2-13', '3-14', '4-14', '4-15', '5-15', '5-16', '6-17']), NON = new Set(['1-1', '2-14', '2-15', '2-16', '2-17', '3-15', '3-16', '3-17', '4-16', '4-17', '5-17']);
      const has = (p, g) => p === 1 ? g === 1 || g === 18 : p <= 3 ? g <= 2 || g >= 13 : true;
      let out = '';
      for (let p = 1; p <= 7; p++) for (let g = 1; g <= 18; g++) {
        if (!has(p, g)) continue; const k = `${p}-${g}`, c = g === 18 ? '#ce93d8' : MET.has(k) ? '#ffe082' : NON.has(k) ? '#a5d6a7' : (p >= 6 && g === 3) ? '#b3e5fc' : '#90caf9';
        out += `<rect x="${X0 + (g - 1) * S + 2}" y="${Y0 + (p - 1) * S + 2}" width="${S - 4}" height="${S - 4}" rx="6" fill="${c}"/><rect x="${X0 + (g - 1) * S + 8}" y="${Y0 + (p - 1) * S + 8}" width="${S - 32}" height="6" rx="3" fill="#fff" opacity=".7"/>`;
      }
      for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) out += `<rect x="${X0 + (i + 3) * S + 2}" y="${Y0 + 7 * S + 30 + r * S + 2}" width="${S - 4}" height="${S - 4}" rx="6" fill="#b3e5fc"/>`;
      out += `<path d="M${X0 + 12 * S} ${Y0 + S}H${X0 + 13 * S}V${Y0 + 2 * S}H${X0 + 14 * S}V${Y0 + 4 * S}H${X0 + 15 * S}V${Y0 + 5 * S}H${X0 + 16 * S}V${Y0 + 7 * S}" stroke="#f9a825" stroke-width="5" fill="none"/>`;
      out += `<rect x="${X0 + 2}" y="${Y0 + 2}" width="${S - 4}" height="${S - 4}" rx="6" fill="none" stroke="#2e7d32" stroke-width="5"><animate attributeName="stroke-width" values="3;8;3" dur="1.6s" repeatCount="indefinite"/></rect>`;
      out += `<rect x="${X0 - 6}" y="${Y0 - 4}" width="${18 * S + 12}" height="${S + 8}" rx="10" fill="none" stroke="#e53935" stroke-width="6"><animateTransform attributeName="transform" type="translate" values="0 0;0 ${S};0 ${2 * S};0 ${3 * S};0 ${4 * S};0 ${5 * S};0 ${6 * S};0 0" keyTimes="0;.14;.28;.42;.56;.7;.84;1" calcMode="discrete" dur="10s" repeatCount="indefinite"/></rect>`;
      return out;
    })()),
    pts: { 'Vodík': [10, 6], 'Kovy': [35, 55], 'Polokovy': [66, 33], 'Nekovy': [76, 24], 'Vzácne plyny': [90, 45], 'Perióda': [50, 6] },
  },

  /* ===== Štátne symboly ===== */
  'statne-symboly': {
    svg: svg(sky('#d6ecfa', '#f1f8fd', 'sy0') + K.cloud({ x: 900, y: 70, s: 0.6 }) + `<path d="M0 560Q600 530 1200 560V640H0z" fill="#a5d67a"/>`
      + T(120, 80, pole(0, 0, 480, flagSK(450), 450))
      + T(930, 320, `<g transform="scale(1.45)"><path d="M-120 -160H120V40Q120 130 0 170Q-120 130 -120 40Z" fill="#ee1c25" stroke="#ffffff" stroke-width="10"/><path d="M-120 -160H120V40Q120 130 0 170Q-120 130 -120 40Z" fill="none" stroke="#37474f" stroke-width="3" opacity=".3"/><path d="M-86 136Q-86 76 -44 76Q-20 76 -14 98Q0 52 42 52Q86 52 86 136Q44 162 0 166Q-44 162 -86 136Z" fill="#0b4ea2"/><path d="M-12 84V-132H12V84Z" fill="#ffffff"/><path d="M-78 -70H78V-42H-78Z" fill="#ffffff"/><path d="M-56 -112H56V-88H-56Z" fill="#ffffff"/></g><g opacity=".0"><animate attributeName="opacity" values="0;.35;0" dur="3s" repeatCount="indefinite"/><path d="M-60 -220L-20 -260" stroke="#fff" stroke-width="20" stroke-linecap="round"/></g>`)),
    pts: { 'Štátna vlajka': [40, 22], 'Znak na vlajke': [27, 38], 'Červený štít': [69, 27], 'Dvojkríž': [78, 20], 'Trojvršie': [78, 76] },
  },

  /* ===== Európska únia ===== */
  'europska-unia': {
    svg: svg(sky('#d8ebf9', '#f2f8fd', 'eu0') + K.cloud({ x: 1050, y: 90, s: 0.7 }) + K.cloud({ x: 140, y: 120, s: 0.5 }) + `<path d="M0 580Q600 550 1200 580V640H0z" fill="#a5d67a"/>`
      + T(240, 60, pole(0, 0, 520, (() => { const W = 660, H = 440, cx = W / 2, cy = H / 2, R = H / 3, sr = H / 18; const star = (x, y) => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? sr * 0.382 : sr; return `${i ? 'L' : 'M'}${r1(x + rr * Math.cos(a))} ${r1(y + rr * Math.sin(a))}`; }).join('')}z" fill="#ffdd00"/>`;
        return `<rect width="${W}" height="${H}" fill="#003399"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return star(r1(cx + R * Math.sin(a)), r1(cy - R * Math.cos(a))); }).join('') + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffdd00" stroke-width="2" stroke-dasharray="6 10" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="4s" repeatCount="indefinite"/></circle>`; })(), 660))),
    pts: { 'Dvanásť hviezd': [48, 19], 'Kruh': [65, 45], 'Modrá farba': [30, 72] },
  },
};
