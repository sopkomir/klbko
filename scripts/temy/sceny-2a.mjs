// Druhé kolo prerobených scén (30. 11. 2026). Rovnaký formát ako sceny-nove.mjs:
// kľúč je id témy, svg nahradí pôvodnú scénu, pts posunie popisky { 'Názov bodu': [x, y] } v percentách.
import { K, SKIN2, SKO, svg, r1, T, sky, lg, rg, shadow, bob, rot, move, blink, flow, SEG, digit, num, panel, SKIN, torso, lungL, lungR } from './sceny-pomocne.mjs';

const telo = {
  /* ===== Tráviaca sústava ===== */
  travenie: {
    svg: svg(sky('#fff4ea', '#ffe9d6', 'tv0') + `<circle cx="1010" cy="140" r="210" fill="#ffffff" opacity=".45"/><circle cx="150" cy="520" r="160" fill="#ffffff" opacity=".4"/>`
      + T(600, 0, torso('tv1', 110)
        + `<path d="M-22 136q22 18 44 0q-6 22 -22 22q-16 0 -22 -22z" fill="#c0504d"/><path d="M-14 140h28v5h-28z" fill="#fff"/><ellipse cx="0" cy="150" rx="9" ry="5" fill="#f28b8b"/>`
        + `<path d="M0 190V318Q2 340 26 342" stroke="#e98a7a" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 190V318Q2 340 26 342" stroke="#f6b2a6" stroke-width="8" fill="none" stroke-linecap="round"/>`
        + `<path d="M-122 300Q-50 268 26 296Q44 318 12 342Q-50 372 -108 352Q-132 330 -122 300z" fill="#b5513f"/><path d="M-110 306Q-50 284 10 300" stroke="#d17562" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-60 300Q-50 330 -30 350" stroke="#8f3a2d" stroke-width="3" fill="none"/>`
        + `<g><animateTransform attributeName="transform" type="scale" values="1 1;1.04 .97;1 1" dur="2.4s" repeatCount="indefinite" additive="sum"/><path d="M20 330Q70 300 108 330Q132 366 104 404Q74 438 30 428Q6 420 12 402Q44 408 62 390Q76 366 54 350Q34 340 20 330z" fill="#f48fb1" stroke="#d96a91" stroke-width="3"/><path d="M40 360q20 10 30 30M30 396q20 4 40 -6" stroke="#e57397" stroke-width="3" fill="none"/></g>`
        + `<path d="M-94 590V448Q-94 424 -70 424H70Q96 424 96 448V560Q96 584 70 584H40" stroke="#c98552" stroke-width="34" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-94 590V448Q-94 424 -70 424H70Q96 424 96 448V560Q96 584 70 584H40" stroke="#e3a875" stroke-width="22" fill="none" stroke-dasharray="14 6" stroke-linejoin="round"/>`
        + `<path d="M-58 460q30 -12 60 0t56 0M-58 492q30 12 60 0t56 0M-58 524q30 -12 60 0t56 0M-58 556q30 12 60 0" stroke="#e8877e" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-58 460q30 -12 60 0t56 0M-58 492q30 12 60 0t56 0M-58 524q30 -12 60 0t56 0M-58 556q30 12 60 0" stroke="#f7b2a8" stroke-width="5" fill="none" stroke-linecap="round"/>`
        + `<circle r="9" fill="#a1683d"><animateMotion path="M0 150V318Q2 340 26 342L60 370" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite"/></circle>`)
      + T(200, 300, panel(-120, -110, 240, 200) + `<ellipse cx="0" cy="20" rx="90" ry="22" fill="#e9eef2"/><ellipse cx="0" cy="14" rx="90" ry="22" fill="#fff" stroke="#cfd8dc" stroke-width="3"/><circle cx="-30" cy="0" r="22" fill="#e53935"/><path d="M-30 -22q4 -10 12 -12" stroke="#5d4037" stroke-width="3" fill="none"/><path d="M0 10q20 -40 50 -10q-20 20 -50 10z" fill="#f2b632"/><path d="M14 6q14 -18 30 -10" stroke="#e09a1a" stroke-width="3" fill="none"/><path d="M-60 16q16 -18 34 0" fill="#7cb342"/>`)
      + T(1000, 300, panel(-120, -110, 240, 200) + `<rect x="-36" y="-70" width="72" height="120" rx="10" fill="#bfe3f7" stroke="#90a4ae" stroke-width="3"/><rect x="-36" y="-20" width="72" height="70" rx="8" fill="#4fa8e0"><animate attributeName="height" values="70;40;70" dur="5s" repeatCount="indefinite"/><animate attributeName="y" values="-20;10;-20" dur="5s" repeatCount="indefinite"/></rect><path d="M-26 -60v90" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`)),
    pts: { 'Ústna dutina': [50, 23], 'Pažerák': [50, 40], 'Pečeň': [44, 51], 'Žalúdok': [57, 58], 'Hrubé črevo': [58.5, 72], 'Tenké črevo': [50, 82] },
  },

  /* ===== Krvný obeh ===== */
  'krvny-obeh': {
    svg: svg(sky('#f7f3fb', '#efe8f7', 'ko0') + `<defs>${rg('ko1', '#ef5350', '#b71c1c')}${rg('ko2', '#f8bbd0', '#ec7fa3')}</defs>`
      + T(600, 120, T(-80, 0, lungL('url(#ko2)', '#d9708f')) + T(80, 0, lungR('url(#ko2)', '#d9708f')) + `<path d="M0 -130V-60M0 -60Q-20 -40 -44 -30M0 -60Q20 -40 44 -30" stroke="#cfd8dc" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M0 -130V-60" stroke="#eceff1" stroke-width="6" stroke-dasharray="6 6"/>`
        + `<g><animateTransform attributeName="transform" type="scale" values="1;1.04;1" dur="4s" repeatCount="indefinite"/></g>`)
      + `<g fill="none" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M440 560V400Q440 360 480 352L560 340" stroke="#4f6fc4"/><path d="M570 300Q520 250 510 170" stroke="#4f6fc4"/><path d="M690 170Q680 250 630 300" stroke="#d93a3a"/><path d="M640 360L720 352Q760 360 760 400V560" stroke="#d93a3a"/></g>`
      + `<g fill="none" stroke-width="8" stroke-linecap="round" opacity=".45" stroke="#fff"><path d="M440 560V400Q440 360 480 352L560 340M570 300Q520 250 510 170M690 170Q680 250 630 300M640 360L720 352Q760 360 760 400V560"/></g>`
      + flow('M440 560V400Q440 360 480 352L560 340', '#c5d3f5', 4, 3, 6) + flow('M570 300Q520 250 510 170', '#c5d3f5', 3, 2.4, 6) + flow('M690 170Q680 250 630 300', '#ffcdd2', 3, 2.4, 6) + flow('M640 360L720 352Q760 360 760 400V560', '#ffcdd2', 4, 3, 6)
      + T(600, 350, `<g><animateTransform attributeName="transform" type="scale" values="1;1.08;1;1" keyTimes="0;.15;.35;1" dur="1s" repeatCount="indefinite"/><path d="M0 92C-70 50 -110 0 -100 -46C-92 -86 -40 -96 -10 -64Q0 -54 0 -54Q0 -54 10 -64C40 -96 92 -86 100 -46C110 0 70 50 0 92Z" fill="url(#ko1)"/><path d="M-100 -46C-92 -86 -40 -96 -10 -64Q0 -54 0 -54V92C-70 50 -110 0 -100 -46Z" fill="#5c7bd0" opacity=".85"/><path d="M0 -50V88" stroke="#fff" stroke-width="4" opacity=".55"/><path d="M-60 -60q-16 10 -18 30" stroke="#fff" stroke-width="7" opacity=".45" fill="none" stroke-linecap="round"/></g>`)
      + T(600, 560, `<rect x="-200" y="-30" width="400" height="80" rx="40" fill="#ffe0cc" stroke="#f0b996" stroke-width="3"/><g stroke="#e57373" stroke-width="3" fill="none" opacity=".8"><path d="M-160 -10q40 30 80 0t80 0t80 0t80 0"/><path d="M-160 20q40 -30 80 0t80 0t80 0t80 0"/></g><g stroke="#7986cb" stroke-width="3" fill="none" opacity=".8"><path d="M-160 4q40 20 80 0t80 0t80 0t80 0"/></g>`
        + `<path d="M-120 -4q-16 -30 10 -36q16 4 6 20q-4 14 -16 16z" fill="#c2185b" opacity=".75"/><ellipse cx="0" cy="8" rx="34" ry="20" fill="#d4775f" opacity=".85"/><path d="M110 -10q20 -20 40 0q-6 30 -24 26q-20 -4 -16 -26z" fill="#a1887f" opacity=".85"/>`)
      + T(150, 200, panel(-100, -70, 200, 150) + `<circle cx="-30" cy="0" r="26" fill="#d93a3a"/><circle cx="-38" cy="-8" r="8" fill="#fff" opacity=".4"/><circle cx="36" cy="0" r="26" fill="#4f6fc4"/><circle cx="28" cy="-8" r="8" fill="#fff" opacity=".4"/>`)
      + T(1050, 200, panel(-100, -70, 200, 150) + `<g fill="#e53935">${[[-40, -20], [0, -30], [40, -20], [-20, 20], [20, 20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="13"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="#b71c1c" opacity=".6"/>`).join('')}</g>`)),
    pts: { 'Pľúca': [50, 12], 'Krv s málom kyslíka': [37, 36], 'Okysličená krv': [63, 36], 'Srdce': [50, 55], 'Orgány tela': [50, 90] },
  },

  /* ===== Dýchacia sústava ===== */
  'dychacia-sustava': {
    svg: svg(sky('#f5f1fb', '#eae4f6', 'ds0') + `<defs>${rg('ds1', '#f8bbd0', '#e57397')}${rg('ds3', '#ffffff', '#f3e5f5')}</defs>`
      + T(360, 0, `<g transform="translate(0 30) scale(1.02)">${torso('ds2', 100, true, '#4e342e')}</g>`
        + `<path d="M-52 120q-6 -26 20 -40q30 -10 50 6" fill="#f2a7a7" opacity=".85"/><path d="M-40 112q20 -14 40 -4" stroke="#d47c7c" stroke-width="3" fill="none"/>`
        + `<path d="M0 160V300" stroke="#b0bec5" stroke-width="22" stroke-linecap="round"/><path d="M0 170V300" stroke="#eceff1" stroke-width="22" stroke-dasharray="5 9"/><path d="M0 300Q-20 320 -46 330M0 300Q20 320 46 330" stroke="#b0bec5" stroke-width="14" fill="none" stroke-linecap="round"/>`
        + `<g><animateTransform attributeName="transform" type="scale" values="1 1;1.07 1.06;1 1" dur="4s" repeatCount="indefinite"/><g transform="translate(-30 430)">${lungL('url(#ds1)', '#c95f84')}</g><g transform="translate(30 430)">${lungR('url(#ds1)', '#c95f84')}</g></g>`
        + `<path d="M-46 330Q-60 360 -74 390M-46 330Q-40 370 -50 410M46 330Q60 360 74 390M46 330Q40 370 50 410" stroke="#b0bec5" stroke-width="7" fill="none" stroke-linecap="round"/>`
        + `<path d="M-150 556Q0 500 150 556" stroke="#c62828" stroke-width="12" fill="none" stroke-linecap="round"><animate attributeName="d" values="M-150 556Q0 500 150 556;M-150 566Q0 548 150 566;M-150 556Q0 500 150 556" dur="4s" repeatCount="indefinite"/></path>`
        + `<g fill="#90caf9" opacity=".9">${[0, 1, 2].map(i => `<circle cx="${-10 + i * 10}" cy="120" r="5"><animate attributeName="cy" values="60;125;125" keyTimes="0;.5;1" dur="4s" begin="${i * 0.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.3;.5;1" dur="4s" begin="${i * 0.3}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)
      + `<path d="M400 420L760 250" stroke="#ab47bc" stroke-width="3" stroke-dasharray="8 8"/><circle cx="400" cy="420" r="16" fill="none" stroke="#ab47bc" stroke-width="3"/>`
      + T(900, 250, `<circle r="170" fill="url(#ds3)" stroke="#ce93d8" stroke-width="6"/><g>${[[-50, -40, 46], [30, -60, 44], [60, 20, 46], [-20, 40, 48], [-80, 30, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f8bbd0" stroke="#e57397" stroke-width="4"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.25}" fill="#fff" opacity=".5"/>`).join('')}</g><path d="M-150 90Q-60 140 20 110T160 60" stroke="#e53935" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-150 120Q-60 170 20 140T160 92" stroke="#5c6bc0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-20 -150v60" stroke="#b0bec5" stroke-width="18" stroke-linecap="round"/>`
        + `<g>${[0, 1, 2].map(i => `<circle r="9" fill="#42a5f5" stroke="#fff" stroke-width="2"><animateMotion path="M-20 -140L-10 -20L0 110" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle><circle r="9" fill="#8d6e63" stroke="#fff" stroke-width="2"><animateMotion path="M40 140L30 0L20 -140" dur="3s" begin="${i + 0.5}s" repeatCount="indefinite"/></circle>`).join('')}</g>`)),
    pts: { 'Nosová dutina': [30, 15], 'Priedušnica': [33, 38], 'Pľúca': [22, 66], 'Bránica': [42, 87], 'Pľúcny mechúrik': [75, 10] },
  },

  /* ===== Kostra a svaly ===== */
  'kostra-svaly': {
    svg: svg(sky('#fdf7f0', '#f6ece0', 'ks0') + `<defs>${lg('ks1', '#ef7a6e', '#c9473d')}${lg('ks2', '#fffdf6', '#e9dfc8')}</defs>`
      + panel(40, 30, 600, 580, '#fffaf4', '#efdcc8', 26) + panel(680, 30, 480, 580, '#fffaf4', '#efdcc8', 26)
      // ruka: rameno zvislo, predlaktie sa ohýba v lakti (360, 345)
      + `<path d="M300 40Q360 20 420 40L410 120H310z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/>`
      + `<path d="M318 80H402L396 340H324z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M352 70V332" stroke="url(#ks2)" stroke-width="26" stroke-linecap="round"/><path d="M352 70V332" stroke="#e0d5bd" stroke-width="3" fill="none"/>`
      + `<path d="M326 110Q290 220 330 320" stroke="url(#ks1)" stroke-width="30" fill="none" stroke-linecap="round"><animate attributeName="stroke-width" values="34;26;34" dur="3s" repeatCount="indefinite"/></path>`
      + `<path d="M382 110Q430 210 384 320" stroke="url(#ks1)" stroke-width="30" fill="none" stroke-linecap="round"><animate attributeName="d" values="M382 110Q412 210 384 320;M382 110Q456 210 384 320;M382 110Q412 210 384 320" dur="3s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="26;40;26" dur="3s" repeatCount="indefinite"/></path>`
      + `<g stroke="#ffb3a7" stroke-width="2" fill="none" opacity=".7"><path d="M392 140q14 60 0 160M330 140q-12 60 0 160"/></g>`
      + rot(`<path d="M352 330H590V376H352z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M360 344H580M360 362H580" stroke="url(#ks2)" stroke-width="11" stroke-linecap="round"/><path d="M580 326q40 -4 56 20q4 30 -36 34h-20z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M600 330q10 -20 24 -18" stroke="${SKO}" stroke-width="3" fill="none"/>`, 360, 352, [0, -62, 0], 3)
      + `<circle cx="360" cy="350" r="22" fill="url(#ks2)" stroke="#cbbd9e" stroke-width="3"/><circle cx="360" cy="350" r="8" fill="#e0d5bd"/>`
      // kostra
      + T(864, 0, `<g fill="url(#ks2)" stroke="#bcae8f" stroke-width="3">`
        + `<path d="M-46 70Q-50 22 0 18Q50 22 46 70Q46 96 30 104V122H-30V104Q-46 96 -46 70z"/>`
        + `<path d="M-60 150Q0 130 60 150L52 166Q0 150 -52 166z"/>`
        + [0, 1, 2, 3, 4, 5].map(i => `<path d="M-6 ${172 + i * 18}Q-80 ${166 + i * 18} -86 ${200 + i * 20}Q-70 ${212 + i * 20} -56 ${204 + i * 19}Q-36 ${188 + i * 18} -6 ${186 + i * 18}z"/><path d="M6 ${172 + i * 18}Q80 ${166 + i * 18} 86 ${200 + i * 20}Q70 ${212 + i * 20} 56 ${204 + i * 19}Q36 ${188 + i * 18} 6 ${186 + i * 18}z"/>`).join('')
        + `<path d="M-60 330Q-74 300 -40 300Q0 316 40 300Q74 300 60 330Q40 370 0 372Q-40 370 -60 330z"/>`
        + `<path d="M-64 160L-92 300M64 160L92 300" stroke-width="16" stroke-linecap="round"/>`
        + `<path d="M-30 370L-38 590M30 370L38 590" stroke-width="18" stroke-linecap="round"/><path d="M-60 596h34v14h-38zM26 596h34l4 14h-38z"/>`
        + `<path d="M-94 306L-104 430M94 306L104 430" stroke-width="12" stroke-linecap="round"/></g>`
        + `<g fill="#efe5cf" stroke="#bcae8f" stroke-width="2">${Array.from({ length: 11 }, (_, i) => `<rect x="-10" y="${126 + i * 17}" width="20" height="13" rx="4"/>`).join('')}</g>`
        + `<g fill="#5d4f3a"><ellipse cx="-18" cy="64" rx="12" ry="14"/><ellipse cx="18" cy="64" rx="12" ry="14"/><path d="M0 74l-7 14h14z"/></g><path d="M-22 100h44" stroke="#bcae8f" stroke-width="3" stroke-dasharray="5 4"/>`
        + `<circle cx="-36" cy="480" r="9" fill="#efe5cf" stroke="#bcae8f" stroke-width="3"/><circle cx="36" cy="480" r="9" fill="#efe5cf" stroke="#bcae8f" stroke-width="3"/>`)),
    pts: { 'Dvojhlavý sval': [37, 22], 'Trojhlavý sval': [24, 30], 'Lakťový kĺb': [30, 61], 'Lebka': [72, 9], 'Hrudník': [82, 33], 'Chrbtica': [72, 46] },
  },

  /* ===== Moje telo ===== */
  'moje-telo': {
    svg: svg(sky('#fff8e6', '#fdf0c9', 'mt0') + `<rect y="560" width="1200" height="80" fill="#e8d5b0"/><path d="M0 560H1200" stroke="#d7bf93" stroke-width="4"/>`
      + K.sun({ x: 110, y: 100, s: 0.8 })
      + T(400, 590, `<ellipse cy="6" rx="110" ry="14" fill="#000" opacity=".12"/>`
        + `<path d="M-40 -230L-46 -16H-6L0 -170L6 -16H46L40 -230z" fill="#1e5aa8"/><path d="M-50 -16h46v16h-54q0 -12 8 -16zM4 -16h46q8 4 8 16h-54z" fill="#e53935"/>`
        + `<path d="M-62 -400Q-66 -430 -30 -436H30Q66 -430 62 -400L58 -224H-58z" fill="#43a5ef"/><path d="M-30 -436Q0 -410 30 -436" fill="#2f86cf"/><circle cx="0" cy="-340" r="22" fill="#ffd54f"/><path d="M-8 -340l6 6l12 -12" stroke="#fff" stroke-width="5" fill="none"/>`
        + `<path d="M-60 -420Q-110 -380 -120 -300" stroke="#43a5ef" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="-122" cy="-284" r="20" fill="${SKIN}"/>`
        + rot(`<path d="M60 -420Q110 -440 130 -520" stroke="#43a5ef" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="134" cy="-534" r="20" fill="${SKIN}"/>`, 60, -420, [-6, 8, -6], 1.4)
        + `<rect x="-18" y="-462" width="36" height="34" fill="${SKIN2}"/><ellipse cx="-74" cy="-530" rx="12" ry="18" fill="${SKIN2}"/><ellipse cx="74" cy="-530" rx="12" ry="18" fill="${SKIN2}"/><circle cy="-530" r="72" fill="${SKIN}"/>`
        + `<path d="M-74 -540Q-80 -620 0 -612Q80 -620 74 -540Q60 -586 0 -580Q-50 -584 -74 -540z" fill="#8d5a3b"/><path d="M-40 -600q30 -20 60 -6" stroke="#a86f4c" stroke-width="6" fill="none" stroke-linecap="round"/>`
        + blink(`<ellipse cx="-26" cy="-530" rx="8" ry="10" fill="#3b2a22"/><ellipse cx="26" cy="-530" rx="8" ry="10" fill="#3b2a22"/><circle cx="-23" cy="-534" r="3" fill="#fff"/><circle cx="29" cy="-534" r="3" fill="#fff"/>`, 4)
        + `<path d="M-24 -498q24 22 48 0" stroke="#b5533e" stroke-width="5" fill="#fff" stroke-linecap="round"/><circle cx="-44" cy="-508" r="10" fill="#f19c9c" opacity=".45"/><circle cx="44" cy="-508" r="10" fill="#f19c9c" opacity=".45"/>`, 0.92)
      + T(820, 380, panel(-130, -150, 260, 300, '#ffffff', '#d6e7f2', 24)
        + `<path d="M-90 40h180l-20 70h-140z" fill="#e3f2fd" stroke="#90caf9" stroke-width="4"/><rect x="-100" y="30" width="200" height="16" rx="8" fill="#bbdefb"/><path d="M-6 30v-90h50v14" stroke="#90a4ae" stroke-width="12" fill="none" stroke-linecap="round"/>`
        + `<g fill="#4fa8e0">${[0, 1, 2].map(i => `<ellipse cx="44" cy="-30" rx="4" ry="7"><animate attributeName="cy" values="-30;30" dur="0.8s" begin="${i * 0.27}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`
        + `<g transform="translate(10 10)">${rot(`<path d="M-40 0q-16 -40 10 -46l40 0q14 6 4 20l-30 10q10 10 -4 16z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M40 0q16 -40 -10 -46l-40 0q-14 6 -4 20l30 10q-10 10 4 16z" fill="${SKIN2}" stroke="${SKO}" stroke-width="3"/>`, 0, -20, [-6, 6, -6], 0.6)}</g>`
        + `<g fill="#fff" stroke="#b3e5fc" stroke-width="2">${[[-60, -30, 12], [-80, -60, 8], [70, -10, 10], [84, -50, 7]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}"><animate attributeName="cy" values="${y};${y - 40}" dur="2s" begin="${i * 0.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" begin="${i * 0.4}s" repeatCount="indefinite"/></circle>`).join('')}</g><rect x="-110" y="-120" width="60" height="30" rx="14" fill="#f8bbd0"/>`)
      + T(1050, 380, panel(-100, -150, 200, 300, '#ffffff', '#d6e7f2', 24)
        + `<path d="M-46 40h92l-10 90h-72z" fill="#b2dfdb" stroke="#4db6ac" stroke-width="4"/>`
        + rot(`<rect x="-10" y="-120" width="20" height="170" rx="8" fill="#26a69a"/><rect x="-14" y="-150" width="28" height="40" rx="6" fill="#eceff1"/><g stroke="#90caf9" stroke-width="4">${[0, 1, 2, 3, 4].map(i => `<path d="M${-10 + i * 5} -150v-16"/>`).join('')}</g><path d="M-14 -172q14 -14 28 0" fill="#fff" stroke="#e1f5fe" stroke-width="3"/>`, 0, 40, [-8, 8, -8], 0.9)
        + `<rect x="30" y="-120" width="40" height="90" rx="8" fill="#e1f5fe" stroke="#81d4fa" stroke-width="3"/><path d="M30 -100h40" stroke="#e53935" stroke-width="8"/>`)),
    pts: { 'Hlava': [33, 21], 'Trup': [33, 52], 'Ruky': [24, 50], 'Nohy': [34, 84], 'Umývanie rúk': [68, 30], 'Čistenie zubov': [87, 30] },
  },

  /* ===== Zmysly ===== */
  zmysly: {
    svg: svg(sky('#fff6ec', '#ffefdc', 'zm0') + `<defs>${lg('zm1', '#fbd8bf', '#f1bf9c')}</defs>`
      + T(520, 330, `<path d="M-180 -40Q-190 -250 0 -250Q190 -250 180 -40Q176 30 160 70" fill="#7b4a2e"/>`
        + `<ellipse cx="-176" cy="10" rx="34" ry="52" fill="#f1bf9c" stroke="${SKO}" stroke-width="3"/><path d="M-182 -16q-16 20 -2 46" stroke="${SKO}" stroke-width="5" fill="none"/>`
        + `<ellipse cx="176" cy="10" rx="34" ry="52" fill="#f1bf9c" stroke="${SKO}" stroke-width="3"/>`
        + `<ellipse cx="0" cy="20" rx="170" ry="200" fill="url(#zm1)" stroke="${SKO}" stroke-width="3"/>`
        + `<path d="M-170 -10Q-160 -190 0 -186Q150 -190 172 -20Q120 -120 20 -120Q-90 -110 -170 -10z" fill="#8d5a3b"/>`
        + `<g><ellipse cx="-66" cy="-22" rx="38" ry="30" fill="#fff"/><ellipse cx="66" cy="-22" rx="38" ry="30" fill="#fff"/><circle cx="-60" cy="-20" r="20" fill="#4a7fc1"/><circle cx="72" cy="-20" r="20" fill="#4a7fc1"/><circle cx="-60" cy="-20" r="10" fill="#1b1b1b"/><circle cx="72" cy="-20" r="10" fill="#1b1b1b"/><circle cx="-54" cy="-26" r="5" fill="#fff"/><circle cx="78" cy="-26" r="5" fill="#fff"/>`
        + `<rect x="-110" y="-56" width="88" height="0" fill="url(#zm1)"><animate attributeName="height" values="0;0;64;0" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></rect><rect x="22" y="-56" width="88" height="0" fill="url(#zm1)"><animate attributeName="height" values="0;0;64;0" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></rect></g>`
        + `<path d="M-104 -74q36 -22 74 -6M30 -80q38 -16 74 6" stroke="#6b3e26" stroke-width="9" fill="none" stroke-linecap="round"/>`
        + `<path d="M-4 0Q-26 70 -30 84Q-10 100 14 90" stroke="${SKO}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="92" rx="8" ry="5" fill="#c98b6c"/><ellipse cx="14" cy="92" rx="8" ry="5" fill="#c98b6c"/>`
        + `<path d="M-70 140Q0 210 70 140Q0 168 -70 140z" fill="#a33a3a"/><path d="M-30 168Q0 196 30 168Q0 160 -30 168z" fill="#ef7a8a"/><path d="M-60 142Q0 160 60 142v8Q0 170 -60 150z" fill="#fff"/>`
        + `<circle cx="-110" cy="80" r="22" fill="#f19c9c" opacity=".4"/><circle cx="110" cy="80" r="22" fill="#f19c9c" opacity=".4"/>`)
      + `<g fill="none" stroke="#7e57c2" stroke-width="6" stroke-linecap="round">${[0, 1, 2].map(i => `<path d="M${280 - i * 34} ${290 - i * 26}q${-24 - i * 6} ${50 + i * 26} 0 ${100 + i * 52}"><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="${i * 0.3}s" repeatCount="indefinite"/></path>`).join('')}</g>`
      + T(120, 330, bob(K.songbird({ s: 1.6, color: '#42a5f5' }), -6, 0.8))
      + T(170, 150, `<ellipse cy="30" rx="90" ry="18" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/><path d="M-70 20L-60 -30H60L70 20z" fill="#d7a35a"/><path d="M-60 -30H60L66 -10H-66z" fill="#8d5a3b"/><g fill="#5d4037">${[-40, -10, 20, 46].map(x => `<circle cx="${x}" cy="-20" r="5"/>`).join('')}</g><path d="M-66 0H66" stroke="#c48a45" stroke-width="3"/>` + `<g fill="none" stroke="#bcaaa4" stroke-width="5" stroke-linecap="round">${[-30, 0, 30].map((x, i) => `<path d="M${x} -40q-10 -16 0 -30t0 -30"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join('')}</g>`)
      + `<g fill="none" stroke="#ab47bc" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" opacity=".8"><path d="M200 140Q350 200 480 400"><animate attributeName="stroke-dashoffset" values="28;0" dur="1s" repeatCount="indefinite"/></path></g>`
      + T(820, 120, move(K.butterfly({ s: 1.2, color: '#ff7043', color2: '#ffb74d' }), '0 0;40 -20;0 0', 3))
      + T(820, 470, `<path d="M0 0l-20 120" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-20" r="46" fill="#ff80ab"/><path d="M0 -20m-34 0a34 34 0 1 1 34 34a22 22 0 1 1 -22 -22a12 12 0 1 1 12 12" stroke="#fff" stroke-width="7" fill="none"/>`)
      + T(1020, 520, `<path d="M-80 -60Q-80 -110 -40 -110H40Q80 -110 84 -60Q90 0 40 10H-40Q-86 0 -80 -60z" fill="#a1887f"/><g fill="#6d4c41">${Array.from({ length: 14 }, (_, i) => `<path d="M${-74 + i * 11} ${-80 - (i % 3) * 12}l6 -26l6 26z"/>`).join('')}</g><circle cx="74" cy="-40" r="5" fill="#1b1b1b"/><circle cx="90" cy="-28" r="6" fill="#3e2723"/>`
        + move(`<path d="M-40 -150q-10 -40 14 -46q14 0 16 30l4 -60q4 -14 16 -8q8 4 6 20l2 -26q8 -12 18 -2l0 30q8 -10 16 -2l-4 64q-6 30 -40 36q-30 0 -48 -36z" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/>`, '0 0;0 30;0 0', 2))),
    pts: { 'Zrak: oči': [43, 37], 'Sluch: uši': [28, 58], 'Čuch: nos': [43, 69], 'Chuť: jazyk': [43, 86], 'Hmat: koža': [84, 62] },
  },

  /* ===== Prvá pomoc ===== */
  'prva-pomoc': {
    svg: svg(sky('#eef6ea', '#e2efd9', 'pp0') + `<path d="M0 500q300 -20 600 0t600 0V640H0z" fill="#9ccc65"/><path d="M0 540q400 -14 1200 0V640H0z" fill="#8bc34a"/>`
      + K.tree({ x: 90, y: 510, s: 1.2, shadow: false }) + K.bush({ x: 1150, y: 520, s: 1.1 })
      // postihnutý leží na chrbte
      + `<ellipse cx="500" cy="534" rx="250" ry="16" fill="#000" opacity=".12"/>`
      + `<path d="M330 500Q330 470 360 468H600Q620 470 620 500V528H330z" fill="#5c6bc0"/><path d="M600 476H760Q780 478 780 496V516Q780 528 760 528H600z" fill="#3949ab"/><path d="M760 470q30 -6 34 30q0 26 -20 30h-14z" fill="#37474f"/>`
      + `<circle cx="290" cy="494" r="38" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M254 488Q256 450 296 456Q320 460 326 480Q300 470 280 476Q262 480 254 488z" fill="#5d4037"/><path d="M284 494q8 4 14 0" stroke="#3b2a22" stroke-width="3" fill="none"/><path d="M284 470q8 -3 14 0" stroke="#3b2a22" stroke-width="3" fill="none"/>`
      + `<path d="M380 500q20 26 60 24" stroke="#5c6bc0" stroke-width="22" fill="none" stroke-linecap="round"/>`
      // záchranca kľačí, ruky vystreté na hrudníku – stláčanie
      + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 14;0 0" dur=".55s" repeatCount="indefinite"/>`
      + `<path d="M512 330Q540 320 560 344L560 430Q540 440 512 432z" fill="#43a047"/><path d="M500 330Q480 330 476 360L470 440H560V350Q556 326 530 326z" fill="#43a047"/>`
      + `<path d="M520 360L470 468M540 360L486 468" stroke="#43a047" stroke-width="22" stroke-linecap="round"/><path d="M462 470h36" stroke="${SKIN}" stroke-width="16" stroke-linecap="round"/>`
      + `<circle cx="540" cy="292" r="36" fill="${SKIN}" stroke="${SKO}" stroke-width="3"/><path d="M506 286Q506 248 544 250Q576 254 576 284Q560 268 540 272Q520 276 506 286z" fill="#3e2723"/><circle cx="526" cy="294" r="4" fill="#3b2a22"/><path d="M520 310q8 4 14 0" stroke="#9a5b4a" stroke-width="3" fill="none"/></g>`
      + `<path d="M520 440L700 452Q720 456 720 476V528H660V480L540 476z" fill="#2e7d32"/><path d="M700 520h50v12h-56z" fill="#263238"/>`
      + `<g stroke="#ef5350" stroke-width="5" fill="none" stroke-linecap="round"><path d="M430 420l-20 -14M440 400l-6 -22M456 420l20 -16"><animate attributeName="opacity" values="1;0;1" dur=".55s" repeatCount="indefinite"/></path></g>`
      // telefón 112
      + T(950, 140, `<rect x="-70" y="-120" width="140" height="240" rx="22" fill="#263238"/><rect x="-60" y="-100" width="120" height="196" rx="10" fill="#e3f2fd"/><circle cx="0" cy="106" r="6" fill="#546e7a"/>` + num('112', -44, -64, 18, 40, '#c62828', 6, 12)
        + `<circle cx="0" cy="46" r="26" fill="#43a047"><animate attributeName="r" values="24;30;24" dur="1s" repeatCount="indefinite"/></circle><path d="M-12 36q0 24 24 24l6 -8l-8 -6l-4 4q-8 -4 -10 -10l4 -4l-6 -8z" fill="#fff"/>`)
      // rytmus 100–120 za minútu
      + T(950, 380, panel(-150, -70, 300, 140, '#ffffff', '#cfe3c6', 20) + `<path d="M-130 10H-60L-44 -40L-24 50L-6 -10H20L36 -46L56 46L72 10H130" stroke="#e53935" stroke-width="6" fill="none" stroke-linejoin="round" stroke-dasharray="520" stroke-dashoffset="520"><animate attributeName="stroke-dashoffset" values="520;0" dur="1.1s" repeatCount="indefinite"/></path>`
        + `<g transform="translate(110 -40) scale(.5)"><path d="M0 30C-50 -4 -40 -46 -12 -40C-4 -38 0 -30 0 -26C0 -30 4 -38 12 -40C40 -46 50 -4 0 30Z" fill="#ef5350"><animateTransform attributeName="transform" type="scale" values="1;1.2;1" dur=".55s" repeatCount="indefinite"/></path></g>`)),
    pts: { 'Postihnutý': [26, 86], 'Stláčanie hrudníka': [44, 40], 'Telefón': [79, 5], 'Rytmus': [79, 71] },
  },
};

export default telo;
