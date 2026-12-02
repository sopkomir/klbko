// Hudba a zvuk: tóny a stupnica, takt, ľudové nástroje, orchester, ucho a sluch, digitálny zvuk. Dávka 6 (2. 12.).
// Témy majú zvuky (pole snd) a simulácie klavir, rytmus, sluch a vzorky (scripts/sim-src.js, scripts/zvuk-src.js).
import { svg, T, sky, lg, rg, shadow, bob, rot, move, blink, panel } from './sceny-pomocne.mjs';

const notes = (x, y, c, n = 3) => Array.from({ length: n }, (_, i) => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="${x + i * 26} ${y};${x + i * 26 + 16} ${y - 70}" dur="3s" begin="${i}s" repeatCount="indefinite"/><ellipse rx="10" ry="7.5" transform="rotate(-20)" fill="${c}"/><path d="M9 -2v-34l14 6" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join('');
const wood = (id, a = '#c98b4f', b = '#8a5427') => lg(id, a, b, false);

/* ---------- kresby ľudových nástrojov ---------- */
const fujara = `<g transform="rotate(6)"><rect x="-17" y="-520" width="34" height="510" rx="12" fill="url(#ln1)"/><rect x="-17" y="-520" width="10" height="510" fill="#e3b583" opacity=".55"/><g stroke="#6d3f1a" stroke-width="3" fill="none">${[-470, -390, -300, -210].map(y => `<path d="M-17 ${y}h34"/><path d="M-13 ${y + 12}q13 9 26 0"/><path d="M-13 ${y + 22}l26 -6"/>`).join('')}</g><rect x="24" y="-520" width="13" height="210" rx="5" fill="#a86d3a"/><path d="M17 -310h20M17 -505h20" stroke="#6d3f1a" stroke-width="7"/><g fill="#2d170a">${[-140, -104, -68].map(y => `<ellipse cx="0" cy="${y}" rx="7" ry="9"/>`).join('')}</g><rect x="-17" y="-26" width="34" height="16" fill="#6d3f1a"/></g>`;
const gajdy = `<path d="M-90 -40q-40 -90 40 -120q90 -20 110 60q10 60 -50 90q-60 20 -100 -30z" fill="#f5e6c8" stroke="#8d6e63" stroke-width="4"/><path d="M-70 -70q30 -30 70 -20M-60 -40q40 -20 90 -4" stroke="#d7c3a0" stroke-width="5" fill="none"/>`
  + `<path d="M50 -150L110 -230" stroke="#5d4037" stroke-width="12" stroke-linecap="round"/><circle cx="110" cy="-230" r="7" fill="#3e2723"/>`
  + `<g transform="translate(-40 -140) rotate(-14) scale(.8)"><rect x="-8" y="-340" width="16" height="340" rx="6" fill="url(#ln2)"/><rect x="-14" y="-200" width="28" height="22" rx="6" fill="#4e342e"/><rect x="-14" y="-90" width="28" height="18" rx="6" fill="#4e342e"/><path d="M-12 -342h24l-4 -40h-16z" fill="#8d6e63"/></g>`
  + `<g transform="translate(30 10) rotate(8)"><rect x="-10" y="0" width="20" height="150" rx="7" fill="url(#ln2)"/><g fill="#2d170a">${[30, 56, 82, 108].map(y => `<circle cx="0" cy="${y}" r="5"/>`).join('')}</g><path d="M-14 -6h28v14h-28z" fill="#4e342e"/><path d="M-22 150q22 30 44 0z" fill="#6d4c41"/><path d="M-6 -10q6 -14 12 0" fill="#b0bec5" stroke="#455a64" stroke-width="2"/></g>`
  + `<path d="M-6 -150q-4 -20 -16 -40" stroke="#8d6e63" stroke-width="7" stroke-linecap="round"/><path d="M-22 -196q-10 -16 -2 -24q12 2 12 18" fill="#795548"/>`;
const husle = `<g transform="rotate(-24)"><path d="M0 -180Q-58 -180 -62 -122Q-64 -92 -42 -80Q-64 -58 -64 -20Q-64 56 0 60Q64 56 64 -20Q64 -58 42 -80Q64 -92 62 -122Q58 -180 0 -180z" fill="url(#ln3)" stroke="#5d2e0f" stroke-width="4"/><path d="M-22 -92q-8 10 0 22M22 -92q8 10 0 22" stroke="#3e1f0a" stroke-width="5" fill="none"/><rect x="-11" y="-310" width="22" height="190" rx="6" fill="#2b1a10"/><path d="M-10 -330q10 -30 20 0q10 20 -10 24q-20 -4 -10 -24z" fill="#5d2e0f"/><path d="M-20 28h40" stroke="#2b1a10" stroke-width="8"/><g stroke="#f5f5f5" stroke-width="1.5">${[-6, -2, 2, 6].map(x => `<path d="M${x} -310V28"/>`).join('')}</g><path d="M-14 -24h28" stroke="#e0c08a" stroke-width="6"/></g>`;
const cimbal = `<path d="M-200 -10L-150 -120H150L200 -10z" fill="url(#ln4)" stroke="#4e2a12" stroke-width="5"/><path d="M-188 -18L-144 -110H144L188 -18z" fill="#3e2415"/><g stroke="#e0e0e0" stroke-width="1.6">${Array.from({ length: 15 }, (_, i) => `<path d="M${-180 + i * 2.6} ${-22 - i * 6}H${180 - i * 2.6}"/>`).join('')}</g><path d="M-60 -18L-46 -110M60 -18L46 -110" stroke="#c49a6c" stroke-width="6"/><circle cx="-90" cy="-66" r="12" fill="#4e2a12" stroke="#c49a6c" stroke-width="3"/><circle cx="90" cy="-66" r="12" fill="#4e2a12" stroke="#c49a6c" stroke-width="3"/><path d="M-170 -10v40M170 -10v40" stroke="#4e2a12" stroke-width="10" stroke-linecap="round"/>`;
const palickyC = rot(`<path d="M-40 -200L30 -128" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/><ellipse cx="34" cy="-124" rx="9" ry="5" fill="#ffe0b2" transform="rotate(45 34 -124)"/>`, -40, -200, [0, -10, 0], 0.4) + rot(`<path d="M60 -200L120 -132" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/><ellipse cx="124" cy="-128" rx="9" ry="5" fill="#ffe0b2" transform="rotate(45 124 -128)"/>`, 60, -200, [-10, 0, -10], 0.4);
const piscala = `<g transform="rotate(-70)"><rect x="-10" y="-200" width="20" height="200" rx="8" fill="url(#ln2)"/><path d="M-10 -186h20l-4 -18h-12z" fill="#6d4c41"/><rect x="-6" y="-170" width="12" height="8" fill="#2d170a"/><g fill="#2d170a">${[-120, -100, -80, -60, -40, -20].map(y => `<circle cx="0" cy="${y}" r="4"/>`).join('')}</g></g>`;
const heligonka = `<rect x="-150" y="-110" width="64" height="150" rx="10" fill="#b71c1c" stroke="#5d1010" stroke-width="4"/><rect x="86" y="-110" width="64" height="150" rx="10" fill="#b71c1c" stroke="#5d1010" stroke-width="4"/><g>${Array.from({ length: 9 }, (_, i) => `<path d="M${-86 + i * 19} -104l10 0v138h-10z" fill="${i % 2 ? '#212121' : '#424242'}"/>`).join('')}<animateTransform attributeName="transform" type="scale" values="1 1;1.08 1;1 1" dur="1.4s" repeatCount="indefinite"/></g><g fill="#fafafa">${Array.from({ length: 10 }, (_, i) => `<circle cx="${-132 + (i % 2) * 26}" cy="${-88 + Math.floor(i / 2) * 26}" r="7"/>`).join('')}</g><g fill="#ffd54f">${Array.from({ length: 8 }, (_, i) => `<circle cx="${106 + (i % 2) * 24}" cy="${-84 + Math.floor(i / 2) * 30}" r="8"/>`).join('')}</g><path d="M-140 -90h40M110 20h30" stroke="#ffca28" stroke-width="3"/>`;

/* ---------- orchester zhora ---------- */
const seat = (x, y, c) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="#fff" stroke-width="3"/>`;
const arc = (r, a0, a1, n, c) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * (n === 1 ? .5 : i / (n - 1))) * Math.PI / 180; return seat(Math.round(600 + Math.cos(a) * r), Math.round(560 - Math.sin(a) * r * 0.78), c); }).join('');
const orchestra = svg(sky('#fff7ec', '#f3e3cd', 'or0')
  + `<path d="M40 640Q40 120 600 90Q1160 120 1160 640z" fill="#c98b4f"/><path d="M80 640Q80 150 600 122Q1120 150 1120 640z" fill="#d9a46a"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${100 + i * 30} 640Q${120 + i * 30} ${170 + i * 10} 600 ${142 + i * 8}" stroke="#c48b55" stroke-width="2" fill="none" opacity=".5"/>`).join('')}`
  // sláčiky vpredu (husle vľavo, violy v strede, violončelá vpravo, kontrabasy za nimi), dychy v strede, plechy za nimi, bicie vzadu
  + arc(150, 178, 100, 6, '#e5376b') + arc(220, 178, 122, 7, '#e5376b') + arc(150, 92, 62, 3, '#f48fb1') + arc(220, 116, 64, 6, '#f48fb1')
  + arc(150, 56, 2, 5, '#ad1457') + arc(220, 58, 2, 6, '#ad1457') + arc(300, 34, 4, 4, '#6a1b9a')
  + arc(300, 118, 62, 6, '#43a047') + arc(360, 112, 68, 6, '#2e7d32') + arc(430, 126, 54, 9, '#f9a825')
  + `<g transform="translate(600 76)"><ellipse cx="-80" cy="0" rx="34" ry="22" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><ellipse cx="-10" cy="-6" rx="30" ry="20" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><ellipse cx="60" cy="0" rx="30" ry="20" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/>${rot(`<path d="M-100 -30l10 20" stroke="#4e342e" stroke-width="5" stroke-linecap="round"/>`, -90, -10, [0, -18, 0], 0.5)}</g>`
  + `<g transform="translate(150 260)"><path d="M0 0q30 -10 36 60l-6 46h-34z" fill="#ffca28" stroke="#c49000" stroke-width="4"/><path d="M6 10L30 100M12 8l18 92M18 8l12 92" stroke="#fff8e1" stroke-width="1.5"/></g>`
  + `<g transform="translate(600 590)"><rect x="-40" y="-14" width="80" height="34" rx="6" fill="#5d4037"/>${rot(`<circle cx="0" cy="-40" r="20" fill="#f2c49b"/><path d="M-20 -46q0 -22 20 -22q20 0 20 20q-8 -8 -20 -8q-12 0 -20 10z" fill="#5b3a26"/><path d="M-22 -10q22 -20 44 0v24h-44z" fill="#263238"/><path d="M18 -18L60 -70" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/>`, 0, -10, [-6, 6, -6], 1.2)}</g>`
  + notes(880, 230, '#ad1457') + notes(240, 250, '#1e88e5', 2));

/* ---------- ucho v reze ---------- */
const ear = svg(sky('#fdf3ec', '#f6e2d6', 'ux0') + `<defs>${lg('ux1', '#f6d3bb', '#e8b394')}${rg('ux2', '#ffd9c2', '#f0a98a')}</defs>`
  + `<rect width="1200" height="640" fill="#f1cfb8"/><path d="M480 150Q520 90 640 100Q820 90 960 150Q1060 210 1040 330Q1030 450 900 500Q760 560 640 520Q520 480 490 400Q470 300 480 150z" fill="#f7e9dc" stroke="#e2c3a8" stroke-width="6"/><g fill="#ecd6c2">${[[560,180],[700,140],[860,170],[980,260],[940,430],[560,450],[780,470]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`
  // ušnica a zvukovod
  + `<path d="M210 80Q80 90 70 230Q60 340 150 390Q200 420 200 470Q200 540 260 540Q300 536 300 490Q300 430 330 380L340 300Q330 120 210 80z" fill="url(#ux1)" stroke="#c98a6a" stroke-width="5"/><path d="M200 130Q130 150 130 240Q130 300 180 330" stroke="#d29a7a" stroke-width="12" fill="none" stroke-linecap="round"/>`
  + `<path d="M300 290Q420 280 520 300L520 340Q420 330 300 345z" fill="#b9746a"/><path d="M300 300Q420 292 516 310" stroke="#a35d55" stroke-width="3" fill="none"/>`
  // zvukové vlny vstupujú do ucha
  + `<g fill="none" stroke="#1e88e5" stroke-width="5" stroke-linecap="round">${[0, 1, 2].map(i => `<path d="M40 250q30 70 0 140"><animateTransform attributeName="transform" type="translate" values="-60 0;300 0" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/></path>`).join('')}</g>`
  // bubienok
  + `<g><ellipse cx="528" cy="320" rx="10" ry="40" fill="#ffccbc" stroke="#d84315" stroke-width="4"/><animateTransform attributeName="transform" type="translate" values="0 0;5 0;0 0" dur=".25s" repeatCount="indefinite"/></g>`
  // stredné ucho: kladivko, nákovka, strmienok
  + `<path d="M520 260Q620 200 720 260Q760 300 740 380Q700 420 620 400Q560 380 530 360z" fill="#fde7dc" stroke="#e0a08a" stroke-width="3"/>`
  + bob(`<path d="M540 300Q566 266 600 270Q612 280 600 296Q580 300 560 330z" fill="#fff8e1" stroke="#8d6e63" stroke-width="3"/><path d="M600 270Q640 256 660 280Q660 300 640 300Q620 296 610 316Q600 330 596 300z" fill="#fff8e1" stroke="#8d6e63" stroke-width="3"/><path d="M650 290L700 300L704 316L676 330L666 316z" fill="#fff8e1" stroke="#8d6e63" stroke-width="3"/>`, -2, .25)
  // Eustachova trubica
  + `<path d="M640 400Q660 470 720 520Q760 560 800 640" stroke="#f3b6a6" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M640 400Q660 470 720 520Q760 560 800 640" stroke="#e08c7c" stroke-width="3" fill="none"/>`
  // vnútorné ucho: polkruhovité kanáliky a slimák
  + `<g fill="none" stroke="#7e57c2" stroke-width="13" stroke-linecap="round"><path d="M750 260Q740 170 800 160Q860 160 850 240"/><path d="M790 250Q840 200 900 230Q920 270 870 290"/><path d="M760 280Q780 340 840 330"/></g>`
  + `<g transform="translate(880 340)"><path d="M0 0m-70 0a70 62 0 1 1 140 0a54 48 0 1 1 -108 0a38 34 0 1 1 76 0a22 20 0 1 1 -44 0" fill="none" stroke="#ec407a" stroke-width="20" stroke-linecap="round"/><path d="M0 0m-70 0a70 62 0 1 1 140 0a54 48 0 1 1 -108 0a38 34 0 1 1 76 0a22 20 0 1 1 -44 0" fill="none" stroke="#f8bbd0" stroke-width="5" stroke-dasharray="6 10"><animate attributeName="stroke-dashoffset" values="0;-64" dur="1.2s" repeatCount="indefinite"/></path></g>`
  // sluchový nerv do mozgu
  + `<path d="M950 330Q1040 300 1080 220Q1110 160 1180 130" stroke="#ffb300" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M950 330Q1040 300 1080 220Q1110 160 1180 130" stroke="#fff3c4" stroke-width="4" fill="none" stroke-dasharray="10 18"><animate attributeName="stroke-dashoffset" values="0;-56" dur="1s" repeatCount="indefinite"/></path>`);

/* ---------- digitálny zvuk: mikrofón, vzorky, súbor ---------- */
const digi = svg(sky('#eef3ff', '#dde7fb', 'dz0')
  + panel(70, 140, 220, 330) + `<g transform="translate(180 300)"><rect x="-34" y="-110" width="68" height="130" rx="34" fill="#455a64"/><g stroke="#90a4ae" stroke-width="3">${[-90, -74, -58, -42, -26].map(y => `<path d="M-28 ${y}h56"/>`).join('')}</g><path d="M-56 -10q0 64 56 64t56 -64" stroke="#37474f" stroke-width="7" fill="none"/><path d="M0 54v60M-40 114h80" stroke="#37474f" stroke-width="8" stroke-linecap="round"/></g>`
  + `<g fill="none" stroke="#e5376b" stroke-width="5" stroke-linecap="round">${[0, 1].map(i => `<path d="M40 240q-24 50 0 100"><animateTransform attributeName="transform" type="translate" values="0 0;60 0" dur="1.6s" begin="${i * 0.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" begin="${i * 0.8}s" repeatCount="indefinite"/></path>`).join('')}</g>`
  + panel(330, 120, 520, 380) + `<path d="M360 310H820" stroke="#c4cfe3" stroke-width="2"/><path d="M360 310C400 200 440 200 480 310S560 420 600 310S680 200 720 310S800 420 820 310" fill="none" stroke="#9aa3c0" stroke-width="4" stroke-dasharray="10 8"/>`
  + Array.from({ length: 16 }, (_, i) => { const x = 360 + i * 30, y = Math.round((310 - Math.sin((x - 360) / 120 * Math.PI) * 88) / 10) * 10; return `<path d="M${x} 310V${y}" stroke="#1e88e5" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="#1e88e5"><animate attributeName="r" values="7;10;7" dur="2.400s" begin="${(i * 0.15).toFixed(2)}s" repeatCount="indefinite"/></circle>`; }).join('')
  + panel(890, 160, 240, 300) + `<g transform="translate(1010 300)"><path d="M-70 -110h100l40 40v170h-140z" fill="#fff" stroke="#1e88e5" stroke-width="5"/><path d="M30 -110v40h40" fill="#e3f2fd" stroke="#1e88e5" stroke-width="5"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${-52 + c * 18}" y="${-56 + r * 22}" width="12" height="14" rx="2" fill="${(r * 7 + c * 3) % 4 ? '#1e88e5' : '#90caf9'}"/>`).join('')).join('')}</g>`
  + move(`<path d="M300 300h20l-8 -8M320 300l-8 8" stroke="#16214d" stroke-width="5" fill="none" stroke-linecap="round"/>`, '0 0;6 0;0 0', 1) + move(`<path d="M856 300h20l-8 -8M876 300l-8 8" stroke="#16214d" stroke-width="5" fill="none" stroke-linecap="round"/>`, '0 0;6 0;0 0', 1));

const ludove = svg(sky('#fff6e8', '#f3e1c4', 'ln0') + `<defs>${wood('ln1', '#d7a46c', '#a86d3a')}${wood('ln2', '#a1887f', '#5d4037')}${wood('ln3', '#c66a2c', '#8a3f12')}${wood('ln4', '#a0522d', '#6d3f1a')}</defs>`
  + `<rect y="520" width="1200" height="120" fill="#b98b5b"/><rect y="520" width="1200" height="12" fill="#cfa274"/>`
  + `<g fill="#c0392b" opacity=".12">${Array.from({ length: 12 }, (_, i) => `<path d="M${60 + i * 100} 40l20 20l-20 20l-20 -20z"/>`).join('')}</g>`
  + T(120, 560, fujara + notes(60, -470, '#2e7d32', 2))
  + T(350, 370, gajdy, .95)
  + T(560, 330, husle, .85) + T(610, 220, move(`<path d="M-140 40L170 -60" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/><path d="M-136 44L166 -52" stroke="#eceff1" stroke-width="2"/>`, '0 0;-50 16;0 0', 1.1))
  + T(860, 520, cimbal + palickyC)
  + T(820, 160, piscala + notes(-20, -40, '#1565c0', 2))
  + T(1060, 300, heligonka, .8));

export default [
/* =============================== 1. TÓNY A STUPNICA C DUR =============================== */
{
 id: 'stupnica-c-dur', title: 'Tóny a stupnica C dur', aka: ['Stupnica', 'Do re mi', 'Solmizácia', 'Notová osnova', 'Husľový kľúč', 'Tóny c1 až c2', 'Klavír'], subject: 'Hudobná výchova', grade: 4, kind: 'hierarchia', rec: 'sim',
 why: 'Žiaci si tóny zahrajú na klaviatúre priamo na tabuli, počujú ich a zároveň vidia, kam sa zapíšu do notovej osnovy.',
 alts: [['tree', 'Keď zhŕňate, ako sa tóny volajú a kde sú v osnove.'], ['cards', 'Na rýchle opakovanie názvov tónov.'], ['quiz', 'Na overenie.']],
 std: ['S2252', 'S2262', 'S2269', 'S5884', 'S5891'],
 snd: { 'Stupnica C dur': 'stupnica', 'Durový akord': 'durakord' },
 method: { goals: ['Žiak vymenuje tóny stupnice C dur abecedou (c1 až c2) aj solmizačnými slabikami.', 'Žiak nájde tón na klaviatúre a v notovej osnove.', 'Žiak zahrá jednoduchý melodický motív podľa zápisu.'],
  plan: [['5 min', 'Hádanka: spievame do, re, mi. Ako sa tieto tóny volajú v notách?'], ['15 min', 'Simulácia klavíra: tóny, zápis do osnovy, stupnica.'], ['15 min', 'Žiaci hrajú krátke motívy (kukučka sol – mi), spolužiaci hádajú.'], ['10 min', 'Zápis tónov do osnovy a kvíz.']],
  ask: ['Prečo majú tóny dve mená: c a do?', 'Ktoré tóny v stupnici sú k sebe najbližšie?'] },
 guide: { primer: 'Stupnica C dur má osem tónov: c1, d1, e1, f1, g1, a1, h1, c2. V slovenčine sa tón medzi a a c volá h, nie b. Solmizačné slabiky do, re, mi, fa, sol, la, si, do pomáhajú spievať, lebo opisujú polohu tónu v stupnici. Tóny zapisujeme do notovej osnovy, ktorá má päť liniek. Husľový kľúč (G kľúč) na začiatku osnovy obtáča druhú linku zdola, na ktorej leží tón g1. Tón c1 sa píše pod osnovu na pomocnú linku. Medzi väčšinou susedných tónov stupnice je celý tón, medzi e – f a h – c je len poltón. Na klaviatúre to vidno: medzi týmito bielymi klávesmi nie je čierny kláves. Tón c2 je o oktávu vyšší ako c1 a má dvojnásobnú frekvenciu.',
  steps: [
   { time: '5 min', do: 'Zaspievajte s triedou do, re, mi, fa, sol a pomaly nahor celú stupnicu.', say: 'Ktorý tón bol najnižší a ktorý najvyšší?', check: 'Žiaci zaspievajú stupnicu nahor aj nadol.' },
   { time: '15 min', do: 'V simulácii ťukajte na klávesy. Prepnite popisky z do, re, mi na c, d, e.', say: 'Kam sa tón zapísal do osnovy? Na linku, alebo medzi linky?', check: 'Žiak ukáže tón e1 na prvej linke a g1 na druhej linke.' },
   { time: '15 min', do: 'Dvojice si zahrajú krátky motív (3 až 5 tónov), druhý ho zaspieva.', say: 'Ide melódia nahor alebo nadol?', check: 'Žiaci zahrajú motív sol – mi (kukučka) a stupnicu.' },
   { time: '10 min', do: 'Zapíšte päť tónov do osnovy, potom kvíz.', check: 'Žiak správne zapíše c1, e1, g1, a1, c2.' }],
  traps: [['Tón medzi a a c sa volá b.', 'V slovenskom názvosloví je to h. Názov b má tón o poltón nižší (h znížené).'], ['Všetky susedné tóny stupnice sú od seba rovnako ďaleko.', 'Medzi e – f a h – c je poltón, inde celý tón.'], ['c1 je na prvej linke osnovy.', 'Na prvej linke je e1. Tón c1 je pod osnovou na pomocnej linke.']],
  qa: [['Prečo sa stupnica volá C dur?', 'Začína a končí tónom c a má durový charakter. Polohy poltónov (3. – 4. a 7. – 8. tón) sú pre durovú stupnicu typické.'], ['Čo znamená c1 a c2?', 'Číslo označuje oktávu. c1 je tón uprostred klavíra, c2 je o oktávu vyššie.']] },
 forms: {
  sim: { type: 'klavir', intro: 'Ťuknite na kláves. Tón zaznie a zapíše sa do notovej osnovy. Tlačidlom ho prehráte celý znova.', e: 'Ťukni na kláves. Počúvaj tón.', set: { i: 0, l: 0 },
   tasks: [
    { q: 'Zahrajte stupnicu C dur od c1 po c2. Koľko tónov ste zahrali?', a: 'Osem tónov: c1, d1, e1, f1, g1, a1, h1, c2.', e: 'Zahraj biele klávesy zľava doprava.' },
    { q: 'Medzi ktorými bielymi klávesmi nie je čierny kláves? Čo to znamená?', a: 'Medzi e – f a h – c. Tieto tóny sú od seba len poltón.' },
    { q: 'Zahrajte motív sol – mi – sol – mi. Ktoré zvieratko ho „spieva“?', a: 'Kukučka. Tóny g1 a e1.', e: 'Zahraj sol a mi.' },
    { q: 'Prepnite popisky na c, d, e. Ako sa volá tón si?', a: 'h1.', l: 2 },
    { q: 'Tón a1 má frekvenciu 440 Hz. Akú frekvenciu má tón o oktávu vyššie?', a: '880 Hz. O oktávu vyšší tón má dvojnásobnú frekvenciu.', l: 3 }] },
  tree: { root: { t: 'Tóny stupnice C dur', kids: [
   { t: 'Názvy', ic: 'book', kids: [{ t: 'c, d, e, f, g, a, h, c' }, { t: 'do, re, mi, fa, sol, la, si, do' }] },
   { t: 'Zápis', ic: 'map', kids: [{ t: 'notová osnova: 5 liniek' }, { t: 'husľový kľúč: g1 na 2. linke' }, { t: 'c1 na pomocnej linke', l: 2 }] },
   { t: 'Vzdialenosti', ic: 'star', kids: [{ t: 'celý tón' }, { t: 'poltón: e – f, h – c' }] },
   { t: 'Zvuk', ic: 'bolt', kids: [{ t: 'Stupnica C dur' }, { t: 'Durový akord' }, { t: 'oktáva: dvojnásobná frekvencia', l: 3 }] }] } },
  cards: [{ q: 'Vymenuj tóny stupnice C dur.', a: 'c1, d1, e1, f1, g1, a1, h1, c2.' }, { q: 'Ako sa volá solmizačná slabika pre tón g?', a: 'sol.' }, { q: 'Koľko liniek má notová osnova?', a: 'Päť.' }, { q: 'Na ktorej linke je tón g1?', a: 'Na druhej linke zdola, obtáča ju husľový kľúč.' }, { q: 'Medzi ktorými tónmi stupnice je poltón?', a: 'Medzi e – f a h – c.', l: 2 }, { q: 'Kde sa píše tón c1?', a: 'Pod osnovu na pomocnú linku.', l: 2 }],
  quiz: [{ q: 'Ako sa po slovensky volá tón medzi a a c?', o: ['h', 'b', 'p'], k: 0, w: 'V slovenskom názvosloví je to h.' }, { q: 'Ktorá slabika patrí tónu e?', o: ['mi', 're', 'fa'], k: 0, w: 'c = do, d = re, e = mi.' }, { q: 'Koľko liniek má notová osnova?', o: ['5', '4', '6'], k: 0, w: 'Notová osnova má päť liniek.' }, { q: 'Medzi ktorými tónmi je v stupnici C dur poltón?', o: ['e – f a h – c', 'c – d a g – a', 'd – e a a – h'], k: 0, w: 'Na klaviatúre medzi nimi nie je čierny kláves.', l: 2 }],
  vvn: { know: ['Ktoré piesne vieš zaspievať?', 'Videl si niekedy noty?'], want: ['Ako sa zapisuje melódia?', 'Prečo má klavír čierne klávesy?'], learned: ['Zapíš do osnovy tóny do, mi, sol.', 'Zahraj na klaviatúre krátku melódiu a zapíš ju.'] } } },

/* =============================== 2. TAKT A METRUM =============================== */
{
 id: 'takt-metrum', title: 'Takt a metrum: 2/4, 3/4, 4/4', aka: ['Takt', 'Metrum', 'Ťažká a ľahká doba', 'Valčík a polka', 'Taktovanie', 'Bicie nástroje'], subject: 'Hudobná výchova', grade: 5, kind: 'porovnanie', rec: 'sim',
 why: 'V rytmickom stroji žiaci sami poskladajú takt z bubna, paličiek a tlieskania a hneď počujú rozdiel medzi pochodom a valčíkom.',
 alts: [['ttable', 'Keď porovnávate takty a tance.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2257', 'S2260', 'S2290', 'S5917', 'S5927'],
 snd: { 'Takt 4/4': 'takt', 'Metronóm': 'metronom', 'Tlieskanie': 'tlieskanie' },
 method: { goals: ['Žiak rozlíši takt 2/4, 3/4 a 4/4 podľa počutia aj zápisu.', 'Žiak vyznačí ťažkú dobu a zahrá ju hlasnejšie.', 'Žiak zmení tempo a dynamiku a pomenuje ich.'],
  plan: [['5 min', 'Pochod a valčík: deti chodia a kolíšu sa do rytmu.'], ['15 min', 'Rytmický stroj: takty, ťažká doba, vzory.'], ['15 min', 'Skupiny vytvoria vlastný sprievod a zahrajú ho na tele.'], ['10 min', 'Taktovanie a kvíz.']],
  ask: ['Prečo sa na valčík nedá pochodovať?', 'Čo by sa stalo, keby všetci hrali v inom tempe?'] },
 guide: { primer: 'Metrum je pravidelné striedanie ťažkých (prízvučných) a ľahkých dôb. Takt je úsek hudby od jednej ťažkej doby po ďalšiu, v notách ho ohraničuje taktová čiara. Označenie 2/4 znamená, že v takte sú dve doby a dobu má štvrťová nota. V takte 2/4 sa strieda ťažká a ľahká doba (pochod, polka). V takte 3/4 je jedna ťažká a dve ľahké doby (valčík). V takte 4/4 je prvá doba ťažká, tretia poloťažká, druhá a štvrtá ľahké. Tempo hovorí, ako rýchlo doby idú, meria sa v dobách za minútu a udáva ho metronóm. Talianske označenia: largo (veľmi pomaly), andante (krokom), moderato (mierne), allegro (rýchlo). Dynamika je sila zvuku: piano (potichu), forte (nahlas). Rytmický stroj v simulácii delí dobu na dve osminy, druhá polovica doby sa číta „a“.',
  steps: [
   { time: '5 min', do: 'Pustite pochod (2/4) a valčík (3/4) zo simulácie. Žiaci pochodujú a pri valčíku sa kolíšu.', say: 'Kedy sa vám lepšie pochodovalo? Prečo?', check: 'Žiaci rozlíšia dve a tri doby.' },
   { time: '15 min', do: 'V simulácii zapnite takt, zmeňte tempo a dynamiku. Žiaci tlieskajú ťažkú dobu.', say: 'Ktorá doba je v takte najsilnejšia?', check: 'Žiaci tlesknú vždy na prvej dobe.' },
   { time: '15 min', do: 'Skupiny vytvoria v rytmickom stroji vlastný sprievod k známej ľudovej piesni a zahrajú ho na tele.', check: 'Sprievod drží takt piesne.' },
   { time: '10 min', do: 'Naučte taktovanie 2/4 (dolu, hore) a 3/4 (dolu, von, hore), potom kvíz.', check: 'Žiak taktuje 3/4 pri valčíku.' }],
  traps: [['Takt 4/4 sú štyri takty.', 'Je to jeden takt so štyrmi štvrťovými dobami.'], ['Rýchla pieseň je vždy hlasná.', 'Tempo (rýchlosť) a dynamika (sila) sú dva rôzne výrazové prostriedky.'], ['Ťažká doba je dlhšia.', 'Všetky doby sú rovnako dlhé, ťažká je len zdôraznená.']],
  qa: [['Čo je metronóm?', 'Prístroj alebo aplikácia, ktorá pravidelne ťuká doby v zvolenom tempe. Pomáha hrať rovnomerne.'], ['Prečo je pri tempe 60 jedna doba dlhá presne sekundu?', 'Za minútu je 60 dôb a minúta má 60 sekúnd.']] },
 forms: {
  sim: { type: 'rytmus', intro: 'Ťuknite na políčka a poskladajte sprievod. Prvá doba v takte je ťažká, znie silnejšie. Skúste pochod aj valčík.', e: 'Ťukni na políčko. Potom stlač Hrať.', set: { m: 2, b: 96, d: 1 },
   tasks: [
    { q: 'Nastavte takt 3/4 a zvoľte vzor pochod. Koľko úderov bubna zaznie v jednom takte?', a: 'Jeden, na prvej (ťažkej) dobe.', e: 'Nastav 3/4. Počítaj údery bubna.' },
    { q: 'Zmeňte tempo zo 60 na 120 dôb za minútu. Ako dlho trvá jedna doba?', a: 'Pri 60 jedna sekunda, pri 120 pol sekundy.' },
    { q: 'Prepnite dynamiku na piano. Zmenilo sa tempo?', a: 'Nie. Zmenila sa len sila zvuku.' },
    { q: 'Vytvorte sprievod k polke (2/4): bubon na ťažkej dobe, tlieskanie na ľahkej.', a: 'Bubon na 1, tlieskanie na 2, v každom takte.', l: 2 },
    { q: 'Ako sa volá tempo 70 dôb za minútu a ako 140?', a: '70: adagio (pomaly), 140: allegro (rýchlo).', l: 3 }] },
  ttable: { a: 'Takt', b: 'Ako ho spoznám', rows: [[{ t: '2/4' }, { t: 'ťažká, ľahká: pochod, polka' }], [{ t: '3/4' }, { t: 'ťažká, ľahká, ľahká: valčík' }], [{ t: '4/4' }, { t: 'ťažká, ľahká, poloťažká, ľahká' }], [{ t: 'tempo' }, { t: 'rýchlosť dôb, metronóm' }], [{ t: 'dynamika' }, { t: 'sila zvuku: piano, forte' }]] },
  scene: { svg: svg(sky('#f3f6ff', '#e5ecfb', 'tk0') + panel(60, 80, 1080, 300) + `<g stroke="#16214d" stroke-width="3">${[0, 1, 2, 3, 4].map(i => `<path d="M100 ${150 + i * 26}H1100"/>`).join('')}</g><path d="M100 150v104M380 150v104M660 150v104M940 150v104M1092 150v104M1100 150v104" stroke="#16214d" stroke-width="4"/><path d="M1100 150v104" stroke="#16214d" stroke-width="10"/>`
    + [140, 210, 280, 330, 420, 490, 560, 610, 700, 770, 840, 890, 980, 1040].map((x, i) => `<g><ellipse cx="${x}" cy="${228 - (i % 4) * 13}" rx="13" ry="10" transform="rotate(-20 ${x} ${228 - (i % 4) * 13})" fill="#16214d"/><path d="M${x + 12} ${226 - (i % 4) * 13}v-56" stroke="#16214d" stroke-width="3.500"/></g>`).join('')
    + [0, 1, 2, 3].map(i => `<circle cx="${180 + i * 280}" cy="122" r="16" fill="#e5376b"><animate attributeName="opacity" values="1;.15;.15;.15;1" keyTimes="0;.24;.5;.99;1" dur="2.400s" begin="${i * 0.6}s" repeatCount="indefinite"/></circle>`).join('')
    + T(220, 560, `<path d="M-60 0l30 -150h60l30 150z" fill="#8d6e63" stroke="#4e342e" stroke-width="4"/><path d="M-20 -150h40v-20h-40z" fill="#5d4037"/>${rot(`<path d="M0 -10V-150" stroke="#cfd8dc" stroke-width="5"/><circle cx="0" cy="-110" r="9" fill="#ffca28"/>`, 0, -10, [-22, 22, -22], 1.25)}`)
    + T(560, 560, `<ellipse rx="70" ry="20" cy="-110" fill="#fff8e1" stroke="#5d4037" stroke-width="4"/><path d="M-70 -110v90q70 30 140 0v-90q-70 30 -140 0z" fill="#e53935" stroke="#5d4037" stroke-width="4"/>${rot('<path d="M20 -120L90 -200" stroke="#8d6e63" stroke-width="8" stroke-linecap="round"/>', 20, -120, [0, -16, 0], .62)}`)
    + T(900, 560, `<path d="M-30 -20q-20 -50 -6 -90q10 -10 16 4l4 30l6 -50q6 -12 14 0l2 50l10 -40q8 -10 14 2l-6 52q14 -20 24 -10q4 10 -10 30q-20 40 -40 30z" fill="#f2c49b" stroke="#c98a6a" stroke-width="3"/>${blink('<g stroke="#ffb300" stroke-width="5" stroke-linecap="round"><path d="M-60 -120l-18 -18M60 -130l18 -20M0 -160v-24"/></g>', 1.2)}`)),
   points: [
    { t: 'Takt 4/4', d: 'Štyri štvrťové doby v takte, takty oddeľujú taktové čiary. Prvá doba je ťažká.', e: 'V takte sú štyri doby.', ic: 'map', x: 50, y: 14 },
    { t: 'Taktová čiara', d: 'Zvislá čiara cez osnovu oddeľuje takty. Dvojitá čiara na konci ukončí skladbu.', e: 'Čiara oddeľuje takty.', ic: 'map', x: 31, y: 43 },
    { t: 'Metronóm', d: 'Ťuká doby v zvolenom tempe. Tempo 60 znamená 60 dôb za minútu.', e: 'Metronóm ťuká doby.', ic: 'bolt', x: 18, y: 66 },
    { t: 'Bubon', d: 'Hrá ťažké doby a drží takt pre ostatných.', e: 'Bubon hrá prvú dobu.', ic: 'star', x: 47, y: 68 },
    { t: 'Tlieskanie', d: 'Hra na tele: tlieskanie, plieskanie, dupot. Nástroj, ktorý máme vždy pri sebe.', e: 'Tlieskame do rytmu.', ic: 'people', x: 75, y: 66 }] },
  cards: [{ q: 'Koľko dôb má takt 3/4?', a: 'Tri štvrťové doby.' }, { q: 'Ktorý tanec má takt 3/4?', a: 'Valčík.' }, { q: 'Čo je ťažká doba?', a: 'Zdôraznená (prízvučná) doba, v takte je prvá.' }, { q: 'Čo udáva metronóm?', a: 'Tempo, teda počet dôb za minútu.' }, { q: 'Čo je dynamika?', a: 'Sila zvuku: piano (potichu), forte (nahlas).', l: 2 }, { q: 'Ako taktujeme 3/4?', a: 'Dolu, von, hore.', l: 3 }],
  quiz: [{ q: 'Pochod má najčastejšie takt:', o: ['2/4', '3/4', '5/4'], k: 0, w: 'Pri pochode sa strieda ťažká a ľahká doba, ľavá a pravá noha.' }, { q: 'Čo znamená spodné číslo v označení 3/4?', o: ['Dobu má štvrťová nota', 'Takt má štyri doby', 'Hrá sa štyrikrát'], k: 0, w: 'Horné číslo je počet dôb, spodné hovorí, aká nota má dobu.' }, { q: 'Tempo 120 dôb za minútu: ako dlho trvá doba?', o: ['0,5 s', '1 s', '2 s'], k: 0, w: '60 s : 120 = 0,5 s.' }, { q: 'Ktoré slovo označuje rýchle tempo?', o: ['allegro', 'largo', 'piano'], k: 0, w: 'Allegro je rýchlo, largo veľmi pomaly, piano je dynamika (potichu).', l: 2 }],
  vvn: { know: ['Aké tance poznáš?', 'Kedy tlieskaš do rytmu?'], want: ['Prečo sa valčík tancuje inak ako polka?', 'Čo robí dirigent rukou?'], learned: ['Vytvor v rytmickom stroji sprievod 3/4.', 'Zataktuj pieseň v takte 2/4.'] } } },

/* =============================== 3. SLOVENSKÉ ĽUDOVÉ NÁSTROJE =============================== */
{
 id: 'ludove-nastroje', title: 'Slovenské ľudové hudobné nástroje', aka: ['Ľudové nástroje', 'Fujara', 'Gajdy', 'Cimbal', 'Heligónka', 'Ľudová hudba', 'Terchovská muzika'], subject: 'Hudobná výchova', grade: 6, kind: 'pojmy', rec: 'scene',
 why: 'Žiaci nástroje na obrázku nielen vidia, ale aj počujú. Ťuknutím na popisku zaznie krátka ukážka.',
 alts: [['mind', 'Keď triedite nástroje podľa toho, čo v nich kmitá.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: ['S2334', 'S2331', 'S2322', 'S5918'],
 snd: { Fujara: 'fujara', Gajdy: 'gajdy', Husle: 'husle', Cimbal: 'cimbal', Píšťalka: 'piscala', Heligónka: 'heligonka' },
 method: { goals: ['Žiak pomenuje šesť slovenských ľudových nástrojov a rozozná ich zvuk.', 'Žiak zaradí nástroj do skupiny podľa toho, čo v ňom kmitá.', 'Žiak uvedie ľudové hudobné tradície zapísané v zozname UNESCO.'],
  plan: [['5 min', 'Hádanka: ktorý nástroj počujete? (ukážky zo scény)'], ['15 min', 'Obrázok nástrojov: vzhľad, hra, zvuk, región.'], ['15 min', 'Triedenie nástrojov: dychové, strunové, iné. Myšlienková mapa.'], ['10 min', 'Ľudové tradície v UNESCO a kvíz.']],
  ask: ['Prečo pastieri hrali na fujaru a píšťalky?', 'Ktorý nástroj by ste vzali na svadbu a prečo?'] },
 guide: { primer: 'Fujara je veľká pastierska píšťala dlhá asi 160 až 180 cm s tromi dierkami. Fujarista mení tóny najmä silou fúkania (prefukovaním), preto má fujara typický mäkký, šumivý zvuk. Fujara a jej hudba sú v zozname nehmotného kultúrneho dedičstva UNESCO, rovnako ako terchovská muzika a gajdošská kultúra. Gajdy majú mech z kozej kože, do ktorého hráč fúka dúchačom. Melódiu hrá na píšťale s dierkami a ďalšia píšťala (bordún) znie stále rovnakým hlbokým tónom. Husle sú základom sláčikovej ľudovej muziky: prím hrá melódiu, kontry a basa sprevádzajú. Cimbal je skriňa s mnohými strunami, na ktoré cimbalista udiera paličkami. Píšťalka (koncovka alebo šesťdierková píšťala) je najrozšírenejší pastiersky nástroj. Heligónka je diatonická gombíková harmonika, obľúbená najmä na severe Slovenska. Zvuk fujary v aplikácii napodobňuje podobná dlhá flauta, presnú farbu tónu poznáte z nahrávky skutočného fujaristu.',
  steps: [
   { time: '5 min', do: 'Kliknite na „Vypočuť všetky po rade“. Žiaci hádajú, ktorý nástroj práve hrá.', say: 'Je to dychový, alebo strunový nástroj?', check: 'Žiaci uhádnu aspoň tri nástroje.' },
   { time: '15 min', do: 'Prechádzajte nástroje na obrázku, ku každému povedzte, ako sa naň hrá a odkiaľ pochádza.', say: 'Prečo má fujara len tri dierky, a predsa hrá veľa tónov?', check: 'Žiak opíše hru na gajdy a na cimbal.' },
   { time: '15 min', do: 'Myšlienková mapa: zoraďte nástroje podľa toho, čo v nich kmitá.', check: 'Žiaci správne zaradia cimbal medzi strunové nástroje.' },
   { time: '10 min', do: 'UNESCO: fujara, terchovská muzika, gajdošská kultúra. Kvíz.', check: 'Žiak vymenuje dve ľudové tradície v zozname UNESCO.' }],
  traps: [['Fujara je obyčajná dlhá flauta s mnohými dierkami.', 'Má len tri dierky, tóny sa menia najmä prefukovaním.'], ['Cimbal je bicí nástroj, lebo sa naň udiera.', 'Kmitajú struny, preto patrí medzi strunové nástroje (udieracie).'], ['Gajdy znejú, len keď hráč práve fúka.', 'Vzduch je v mechu, gajdoš ho tlačí lakťom, preto gajdy znejú bez prestávky.']],
  qa: [['Kde sa vyrábajú fujary?', 'Tradične na Podpoľaní, napríklad v okolí Detvy. Výrobcovia sa volajú fujarári.'], ['Čo je terchovská muzika?', 'Ľudová sláčiková hudba z Terchovej s typickým spevom. Od roku 2013 je v zozname UNESCO.']] },
 forms: {
  scene: { svg: ludove,
   points: [
    { t: 'Fujara', d: 'Pastierska píšťala dlhá asi 170 cm s tromi dierkami. Tóny sa menia prefukovaním. UNESCO.', e: 'Fujara je dlhá píšťala.', ic: 'mountain', x: 12, y: 36 },
    { t: 'Gajdy', d: 'Mech z kozej kože, dúchač, píšťala s dierkami a bordún, ktorý znie stále.', e: 'Gajdy majú mech.', ic: 'cloud', x: 26, y: 72 },
    { t: 'Husle', d: 'Základ sláčikovej ľudovej muziky. Prímáš hrá melódiu.', e: 'Husle hrajú melódiu.', ic: 'star', x: 47, y: 31 },
    { t: 'Cimbal', d: 'Skriňa so strunami, cimbalista na ne udiera paličkami.', e: 'Cimbal má struny a paličky.', ic: 'bolt', x: 72, y: 80 },
    { t: 'Píšťalka', d: 'Pastierska píšťala, najčastejšie so šiestimi dierkami.', e: 'Píšťalka je malá.', ic: 'plant', x: 67, y: 15 },
    { t: 'Heligónka', d: 'Gombíková harmonika, hrá melódiu aj sprievod.', e: 'Heligónka je harmonika.', ic: 'people', x: 88, y: 57 }] },
  mind: { center: 'Ľudové nástroje', branches: [
   { t: 'Dychové', ic: 'cloud', kids: [{ t: 'Fujara' }, { t: 'Píšťalka' }, { t: 'Gajdy' }] },
   { t: 'Strunové', ic: 'bolt', kids: [{ t: 'Husle' }, { t: 'Cimbal' }, { t: 'basa', l: 2 }] },
   { t: 'Harmoniky', ic: 'people', kids: [{ t: 'Heligónka' }, { t: 'kmitajú jazýčky', l: 3 }] },
   { t: 'UNESCO', ic: 'crown', kids: [{ t: 'fujara a jej hudba' }, { t: 'terchovská muzika' }, { t: 'gajdošská kultúra' }] }] },
  cards: [{ q: 'Koľko dierok má fujara?', a: 'Tri.' }, { q: 'Z čoho je mech gajdí?', a: 'Tradične z kozej kože.' }, { q: 'Čím sa hrá na cimbal?', a: 'Paličkami, ktorými sa udiera na struny.' }, { q: 'Kto v sláčikovej muzike hrá melódiu?', a: 'Prímáš (prvé husle).' }, { q: 'Čo je bordún?', a: 'Píšťala gajdí, ktorá znie stále rovnakým hlbokým tónom.', l: 2 }, { q: 'Ktoré ľudové hudobné tradície Slovenska sú v UNESCO?', a: 'Fujara a jej hudba, terchovská muzika, gajdošská kultúra (a ďalšie, napríklad viachlasný spev Horehronia).', l: 3 }],
  quiz: [{ q: 'Ktorý nástroj je pastierska píšťala dlhá asi 170 cm?', o: ['Fujara', 'Heligónka', 'Cimbal'], k: 0, w: 'Fujara je dlhá píšťala s tromi dierkami.' }, { q: 'Na čo hráč gajdí tlačí lakťom?', o: ['Na mech', 'Na struny', 'Na klávesy'], k: 0, w: 'Mech je zásobník vzduchu.' }, { q: 'Do ktorej skupiny patrí cimbal?', o: ['Strunové nástroje', 'Dychové nástroje', 'Klávesové nástroje'], k: 0, w: 'Kmitajú struny, hoci sa na ne udiera.' }, { q: 'Ktorá ľudová hudba je od roku 2013 v zozname UNESCO?', o: ['Terchovská muzika', 'Dychovka', 'Heligónkari'], k: 0, w: 'Terchovská muzika bola zapísaná v roku 2013.', l: 2 }],
  vvn: { know: ['Počul si niekedy fujaru alebo gajdy?', 'Aké ľudové piesne poznáš?'], want: ['Ako sa dá na fujaru zahrať veľa tónov s tromi dierkami?', 'Kde sa nástroje vyrábajú?'], learned: ['Rozpoznaj tri nástroje podľa zvuku.', 'Nakresli gajdy a pomenuj ich časti.'] } } },

/* =============================== 4. SYMFONICKÝ ORCHESTER =============================== */
{
 id: 'symfonicky-orchester', title: 'Symfonický orchester', aka: ['Orchester', 'Nástrojové skupiny', 'Sláčikové nástroje', 'Dychové nástroje', 'Dirigent', 'Hudobné nástroje orchestra'], subject: 'Hudobná výchova', grade: 7, kind: 'hierarchia', rec: 'scene',
 why: 'Orchester zhora ukáže, kde sedia jednotlivé skupiny. Ťuknutím na nástroj žiaci počujú jeho farbu zvuku.',
 alts: [['tree', 'Keď triedite nástroje do skupín.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2331', 'S2321', 'S2330', 'S5970'],
 snd: { Husle: 'husle', Violončelo: 'violoncelo', Kontrabas: 'kontrabas', Flauta: 'flauta', Klarinet: 'klarinet', 'Lesný roh': 'lesnyroh', Trúbka: 'trubka', Tympany: 'tympany', Harfa: 'harfa', hoboj: 'hoboj', fagot: 'fagot', pozauna: 'pozauna', tuba: 'tuba' },
 method: { goals: ['Žiak vymenuje štyri nástrojové skupiny orchestra a priradí k nim nástroje.', 'Žiak rozozná sluchom husle, flautu, trúbku a tympany.', 'Žiak opíše úlohu dirigenta.'],
  plan: [['5 min', 'Ukážka: hrá to jeden nástroj, alebo celý orchester?'], ['15 min', 'Orchester na obrázku: skupiny a ich miesto.'], ['15 min', 'Počúvanie: hádame nástroje podľa farby zvuku.'], ['10 min', 'Strom nástrojov a kvíz.']],
  ask: ['Prečo sedia sláčiky vpredu a bicie vzadu?', 'Ako sa orchester pred koncertom naladí?'] },
 guide: { primer: 'Symfonický orchester má zvyčajne 60 až 100 hudobníkov v štyroch skupinách. Sláčikové nástroje (husle, violy, violončelá, kontrabasy) tvoria najväčšiu skupinu a sedia vpredu v polkruhu. Drevené dychové nástroje (flauty, hoboje, klarinety, fagoty) sedia v strede, plechové (lesné rohy, trúbky, pozauny, tuba) za nimi, bicie (tympany, veľký bubon, činely, triangel) vzadu. Často hrá aj harfa. Hlasnejšie skupiny sedia ďalej, aby neprekryli sláčiky. Flauta patrí medzi drevené dychové nástroje, aj keď je dnes kovová: rozhoduje spôsob tvorenia tónu, nie materiál. Dirigent udáva tempo, nástupy a dynamiku a spája hru celého orchestra. Prvý huslista je koncertný majster. Pred koncertom hoboj zahrá tón a1 a podľa neho sa nástroje ladia.',
  steps: [
   { time: '5 min', do: 'Pustite po rade zvuky nástrojov zo scény. Žiaci píšu, či počuli sláčik, dych, alebo bicie.', say: 'Čím sa líši zvuk trúbky od flauty?', check: 'Žiaci rozlíšia sláčikový a dychový nástroj.' },
   { time: '15 min', do: 'Prejdite orchester zhora: farby sú nástrojové skupiny.', say: 'Prečo sedí najviac hudobníkov pri husliach?', check: 'Žiak ukáže, kde sedia plechové dychy.' },
   { time: '15 min', do: 'Hádanie nástroja podľa zvuku, potom porovnanie husle – violončelo – kontrabas.', say: 'Čím je nástroj väčší, tým je tón…?', check: 'Žiaci spoja väčší nástroj s nižším tónom.' },
   { time: '10 min', do: 'Strom nástrojov a kvíz.', check: 'Žiak správne zaradí flautu a lesný roh.' }],
  traps: [['Flauta je plechový nástroj, lebo je z kovu.', 'Patrí k dreveným dychovým nástrojom. O skupine rozhoduje spôsob tvorby tónu, nie materiál.'], ['Dirigent len mávaním ukazuje rytmus.', 'Udáva tempo, nástupy, dynamiku a výraz a skladbu so súborom pripravuje na skúškach.'], ['Kontrabas je veľké husle a hrá melódiu.', 'Je najnižší sláčikový nástroj a väčšinou hrá basovú linku.']],
  qa: [['Prečo sa orchester ladí podľa hoboja?', 'Hoboj má jasný, stály tón, ktorý sa dobre počuje.'], ['Aký je rozdiel medzi symfonickým a komorným orchestrom?', 'Komorný orchester je menší, má najmä sláčiky a niekoľko dychových nástrojov.']] },
 forms: {
  scene: { svg: orchestra,
   points: [
    { t: 'Husle', d: 'Prvé a druhé husle sedia vpredu vľavo. Hrajú najčastejšie melódiu.', e: 'Husle hrajú melódiu.', ic: 'star', x: 29, y: 76 },
    { t: 'Violončelo', d: 'Väčší sláčikový nástroj, hrá v nižšej polohe. Violončelista sedí a nástroj opiera o zem.', e: 'Violončelo je väčšie.', ic: 'star', x: 68, y: 76 },
    { t: 'Kontrabas', d: 'Najväčší a najnižší sláčikový nástroj, hrá basovú linku.', e: 'Kontrabas hrá najnižšie.', ic: 'star', x: 82, y: 70 },
    { t: 'Flauta', d: 'Drevený dychový nástroj, hráč fúka cez hranu otvoru.', e: 'Flauta znie jasne.', ic: 'cloud', x: 41, y: 50 },
    { t: 'Klarinet', d: 'Drevený dychový nástroj s jedným plátkom.', e: 'Klarinet má plátok.', ic: 'cloud', x: 60, y: 40 },
    { t: 'Lesný roh', d: 'Plechový dychový nástroj so stočenou trubicou a mäkkým tónom.', e: 'Lesný roh je stočený.', ic: 'sun', x: 30, y: 33 },
    { t: 'Trúbka', d: 'Plechový dychový nástroj s jasným, prenikavým tónom.', e: 'Trúbka hrá nahlas.', ic: 'sun', x: 58, y: 28 },
    { t: 'Tympany', d: 'Kotlové bubny, ktoré sa dajú naladiť na určitý tón.', e: 'Tympany sú bubny.', ic: 'bolt', x: 50, y: 6 },
    { t: 'Harfa', d: 'Strunový nástroj s 47 strunami, na ktoré harfistka brnká prstami.', e: 'Harfa má veľa strún.', ic: 'plant', x: 13, y: 44 }] },
  tree: { root: { t: 'Symfonický orchester', kids: [
   { t: 'Sláčikové', ic: 'star', kids: [{ t: 'Husle' }, { t: 'viola', l: 2 }, { t: 'Violončelo' }, { t: 'Kontrabas' }] },
   { t: 'Drevené dychové', ic: 'cloud', kids: [{ t: 'Flauta' }, { t: 'hoboj', l: 2 }, { t: 'Klarinet' }, { t: 'fagot', l: 2 }] },
   { t: 'Plechové dychové', ic: 'sun', kids: [{ t: 'Lesný roh' }, { t: 'Trúbka' }, { t: 'pozauna', l: 2 }, { t: 'tuba', l: 2 }] },
   { t: 'Bicie a iné', ic: 'bolt', kids: [{ t: 'Tympany' }, { t: 'činely, triangel' }, { t: 'Harfa' }] }] } },
  cards: [{ q: 'Ktoré sú štyri nástrojové skupiny orchestra?', a: 'Sláčikové, drevené dychové, plechové dychové, bicie.' }, { q: 'Ktorý sláčikový nástroj hrá najnižšie?', a: 'Kontrabas.' }, { q: 'Kto vedie orchester?', a: 'Dirigent.' }, { q: 'Kde sedia bicie nástroje?', a: 'Vzadu.' }, { q: 'Prečo je flauta drevený dychový nástroj?', a: 'Rozhoduje spôsob tvorby tónu, nie materiál.', l: 2 }, { q: 'Podľa ktorého nástroja sa orchester ladí?', a: 'Podľa hoboja, ktorý zahrá tón a1.', l: 3 }],
  quiz: [{ q: 'Ktorý nástroj je plechový dychový?', o: ['Lesný roh', 'Klarinet', 'Violončelo'], k: 0, w: 'Lesný roh je plechový dychový nástroj.' }, { q: 'Kde v orchestri sedia sláčiky?', o: ['Vpredu', 'Vzadu', 'Za dirigentom'], k: 0, w: 'Sláčiky sedia v polkruhu pred dirigentom.' }, { q: 'Ktorý nástroj patrí k bicím?', o: ['Tympany', 'Harfa', 'Fagot'], k: 0, w: 'Tympany sú kotlové bubny.' }, { q: 'Čím väčší sláčikový nástroj, tým…', o: ['nižší tón', 'vyšší tón', 'hlasnejší tón'], k: 0, w: 'Dlhšie struny a väčšie telo znejú nižšie.', l: 2 }],
  vvn: { know: ['Videl si orchester v televízii alebo na koncerte?', 'Ktoré nástroje poznáš?'], want: ['Prečo dirigent nehrá na žiadnom nástroji?', 'Koľko hudobníkov má orchester?'], learned: ['Nakresli orchester zhora a vyznač skupiny.', 'Rozpoznaj sluchom štyri nástroje.'] } } },

/* =============================== 5. UCHO A SLUCH =============================== */
{
 id: 'ucho-sluch', title: 'Ucho a sluch', aka: ['Ucho', 'Sluch', 'Sluchové ústrojenstvo', 'Zmyslové orgány', 'Hluk a ochrana sluchu', 'Ultrazvuk'], subject: 'Biológia', grade: 8, kind: 'proces', rec: 'scene',
 why: 'Rez uchom ukáže cestu zvuku od ušnice po mozog. Simulácia sluchu prehrá tóny a ukáže, ktoré počuje človek a ktoré už len pes alebo netopier.',
 alts: [['sim', 'Keď chcete tóny vypočuť a porovnať sluch človeka a zvierat.'], ['cycle', 'Keď opakujete cestu zvuku po krokoch.'], ['quiz', 'Na overenie.']],
 std: ['S486', 'S491', 'S492', 'S369', 'S4875'],
 method: { goals: ['Žiak opíše cestu zvuku uchom: ušnica, zvukovod, bubienok, kostičky, slimák, sluchový nerv.', 'Žiak vysvetlí úlohu stredného a vnútorného ucha.', 'Žiak uvedie zásady ochrany sluchu.'],
  plan: [['5 min', 'Pokus: zakryte si uši dlaňami a otvorte. Čo sa zmenilo?'], ['15 min', 'Rez uchom: časti a cesta zvuku.'], ['15 min', 'Simulácia sluchu: vysoké tóny, hranice sluchu, ultrazvuk.'], ['10 min', 'Hluk a ochrana sluchu, kvíz.']],
  ask: ['Prečo nás pri lietadle bolia uši?', 'Prečo pes počuje píšťalku, ktorú my nie?'] },
 guide: { primer: 'Ucho má tri časti. Vonkajšie ucho tvorí ušnica a zvukovod, ktorý končí bubienkom. Zvuk rozkmitá bubienok a ten rozkmitá tri sluchové kostičky stredného ucha: kladivko, nákovku a strmienok. Kostičky kmity zosilnia a prenesú do vnútorného ucha. Stredné ucho je s nosohltanom spojené Eustachovou trubicou, ktorá vyrovnáva tlak, preto nám pri zmene výšky „zaľahne“ v ušiach. Vo vnútornom uchu je slimák naplnený tekutinou. Vláskové bunky v ňom menia kmity na nervové vzruchy a sluchový nerv ich vedie do mozgu, kde zvuk vnímame. V uchu sú aj polkruhovité kanáliky, ktoré slúžia na udržiavanie rovnováhy, nie na sluch. Človek počuje približne 20 Hz až 20 000 Hz, s vekom horná hranica klesá. Dlhodobý hluk nad 85 dB poškodzuje vláskové bunky a tie sa neobnovia.',
  steps: [
   { time: '5 min', do: 'Pokus so zakrytými ušami a s ušnicou zväčšenou dlaňou.', say: 'Na čo nám je ušnica?', check: 'Žiaci zistia, že ušnica zachytáva a smeruje zvuk.' },
   { time: '15 min', do: 'Na obrázku sledujte vlny od ušnice po sluchový nerv.', say: 'Čo sa deje s kmitmi v strednom uchu?', check: 'Žiak vymenuje časti ucha v správnom poradí.' },
   { time: '15 min', do: 'Prepnite na podobu Simulácia. Pomaly zvyšujte frekvenciu tónu, hlasitosť nechajte nízku.', say: 'Kto ešte počuje tón 16 000 Hz?', check: 'Žiaci zistia, že horná hranica sa líši a s vekom klesá.' },
   { time: '10 min', do: 'Hluk: decibely, slúchadlá, ochrana. Kvíz.', check: 'Žiak uvedie tri spôsoby ochrany sluchu.' }],
  traps: [['Polkruhovité kanáliky slúžia na sluch.', 'Slúžia na rovnováhu. Na sluch slúži slimák.'], ['Ušný maz treba vyberať vatovou tyčinkou hlboko zo zvukovodu.', 'Maz chráni ucho a von sa dostáva sám. Tyčinka ho tlačí dovnútra a môže poraniť bubienok.'], ['Poškodený sluch sa sám zahojí.', 'Zničené vláskové bunky sa neobnovia. Strata sluchu z hluku je trvalá.']],
  qa: [['Prečo pri štarte lietadla pomáha žuvačka?', 'Prehĺtanie otvára Eustachovu trubicu a tlak v strednom uchu sa vyrovná s okolím.'], ['Koľko decibelov je bežný rozhovor?', 'Asi 60 dB. Rušná ulica asi 80 dB, rockový koncert aj 110 dB.']] },
 forms: {
  scene: { svg: ear,
   points: [
    { t: 'Ušnica', d: 'Zachytáva zvuk a smeruje ho do zvukovodu.', e: 'Ušnica chytá zvuk.', ic: 'people', x: 16, y: 40 },
    { t: 'Zvukovod', d: 'Vedie zvuk k bubienku. Maz ho chráni pred prachom a baktériami.', e: 'Zvukovod vedie zvuk.', ic: 'river', x: 35, y: 56 },
    { t: 'Bubienok', d: 'Tenká blana, ktorú zvuk rozkmitá.', e: 'Bubienok sa chveje.', ic: 'bolt', x: 43, y: 64 },
    { t: 'Sluchové kostičky', d: 'Kladivko, nákovka a strmienok zosilnia kmity a prenesú ich do vnútorného ucha.', e: 'Kostičky prenášajú chvenie.', ic: 'star', x: 52, y: 38 },
    { t: 'Eustachova trubica', d: 'Spája stredné ucho s nosohltanom a vyrovnáva tlak.', e: 'Trubica vyrovná tlak.', ic: 'drop', x: 62, y: 84, l: 2 },
    { t: 'Polkruhovité kanáliky', d: 'Orgán rovnováhy, nie sluchu.', e: 'Kanáliky pre rovnováhu.', ic: 'river', x: 67, y: 26, l: 2 },
    { t: 'Slimák', d: 'Vláskové bunky v tekutine menia kmity na nervové vzruchy.', e: 'Slimák mení zvuk na signál.', ic: 'cell', x: 73, y: 64 },
    { t: 'Sluchový nerv', d: 'Vedie vzruchy do mozgu, kde zvuk vnímame.', e: 'Nerv vedie signál do mozgu.', ic: 'bolt', x: 89, y: 32 }] },
  sim: { type: 'sluch', intro: 'Pomaly posúvajte frekvenciu a prehrávajte tón. Hlasitosť nechajte nízku. Graf ukazuje, kto daný tón počuje.', e: 'Posuň tón vyššie. Ešte ho počuješ?', set: { k: 50, A: .08 },
   tasks: [
    { q: 'Nastavte približne 440 Hz. Kto zo zvierat v grafe tento tón počuje?', a: 'Všetci okrem netopiera, ktorý počuje až od asi 2 000 Hz.', e: 'Nastav stredný tón. Kto ho počuje?' },
    { q: 'Zvyšujte frekvenciu, kým tón prestanete počuť. Pri koľkých Hz to bolo?', a: 'Deti často počujú do 16 000 až 18 000 Hz, dospelí menej. (Závisí aj od reproduktora.)' },
    { q: 'Čo je ultrazvuk a kto ho počuje?', a: 'Zvuk nad 20 000 Hz. Počuje ho napríklad pes, mačka, netopier a delfín.' },
    { q: 'Prečo netopier v noci nenarazí do stromu?', a: 'Vydáva ultrazvuk a počúva ozvenu, z ktorej zistí, kde sú prekážky.', l: 2 },
    { q: 'Prečo je horná hranica sluchu 50-ročného človeka nižšia?', a: 'S vekom a hlukom ubúdajú vláskové bunky pre vysoké tóny.', l: 3 }] },
  cycle: { hub: 'Cesta zvuku uchom', steps: [
   { t: 'Ušnica', d: 'Zachytí zvuk.', ic: 'people' }, { t: 'Zvukovod', d: 'Vedie zvuk k bubienku.', ic: 'river' }, { t: 'Bubienok', d: 'Rozkmitá sa.', ic: 'bolt' },
   { t: 'Sluchové kostičky', d: 'Zosilnia a prenesú kmity.', ic: 'star' }, { t: 'Slimák', d: 'Vláskové bunky menia kmity na vzruchy.', ic: 'cell' }, { t: 'Sluchový nerv', d: 'Vedie vzruchy do mozgu.', ic: 'bolt' }] },
  cards: [{ q: 'Vymenuj sluchové kostičky.', a: 'Kladivko, nákovka, strmienok.' }, { q: 'Ktorá časť ucha mení kmity na nervové vzruchy?', a: 'Slimák (vláskové bunky).' }, { q: 'Čo spája stredné ucho s nosohltanom?', a: 'Eustachova trubica.' }, { q: 'Na čo slúžia polkruhovité kanáliky?', a: 'Na rovnováhu.' }, { q: 'Aký rozsah frekvencií počuje človek?', a: 'Približne 20 Hz až 20 000 Hz.', l: 2 }, { q: 'Od akej hlasitosti dlhodobý hluk škodí sluchu?', a: 'Asi od 85 dB.', l: 3 }],
  quiz: [{ q: 'Ktorá časť patrí do stredného ucha?', o: ['Strmienok', 'Ušnica', 'Slimák'], k: 0, w: 'Kladivko, nákovka a strmienok sú v strednom uchu.' }, { q: 'Kde vzniká nervový vzruch?', o: ['V slimáku', 'V bubienku', 'V ušnici'], k: 0, w: 'Vláskové bunky slimáka menia kmity na vzruchy.' }, { q: 'Čo je ultrazvuk?', o: ['Zvuk nad 20 000 Hz', 'Veľmi hlasný zvuk', 'Zvuk pod 20 Hz'], k: 0, w: 'Ultrazvuk má frekvenciu vyššiu, než človek počuje.' }, { q: 'Prečo pri lietadle pomáha prehĺtať?', o: ['Otvorí sa Eustachova trubica', 'Zväčší sa ušnica', 'Zatvorí sa zvukovod'], k: 0, w: 'Trubica vyrovná tlak v strednom uchu.', l: 2 }],
  vvn: { know: ['Kedy ti zaľahne v ušiach?', 'Aké zvuky sú ti nepríjemné?'], want: ['Ako sa zvuk dostane do mozgu?', 'Prečo zvieratá počujú inak?'], learned: ['Nakresli cestu zvuku uchom.', 'Navrhni pravidlá pre slúchadlá pre svoju triedu.'] } } },

/* =============================== 6. DIGITÁLNY ZVUK =============================== */
{
 id: 'digitalny-zvuk', title: 'Digitálny zvuk: vzorkovanie a bity', aka: ['Digitálny zvuk', 'Vzorkovanie', 'Vzorkovacia frekvencia', 'Bitová hĺbka', 'Zvukový súbor', 'MP3'], subject: 'Informatika', grade: 8, kind: 'proces', rec: 'sim',
 why: 'Žiaci počujú, ako znie melódia uložená s menej vzorkami a bitmi, a na grafe vidia, prečo. Pochopia, prečo majú zvukové súbory rôznu veľkosť.',
 alts: [['scene', 'Keď vysvetľujete cestu zvuku z mikrofónu do súboru.'], ['cards', 'Na pojmy a výpočty.'], ['quiz', 'Na overenie.']],
 std: ['S2339', 'S4401', 'S4387'],
 method: { goals: ['Žiak vysvetlí, že počítač zvuk ukladá ako postupnosť čísel (vzoriek).', 'Žiak opíše vplyv vzorkovacej frekvencie a bitovej hĺbky na kvalitu a veľkosť súboru.', 'Žiak vypočíta veľkosť nekomprimovaného zvukového záznamu.'],
  plan: [['5 min', 'Otázka: ako sa zmestí pieseň do počítača, keď ten pozná len čísla?'], ['15 min', 'Simulácia: vzorky, úrovne, počúvanie rôznej kvality.'], ['15 min', 'Výpočet veľkosti súboru, porovnanie s MP3.'], ['10 min', 'Kvíz a diskusia o kvalite nahrávok.']],
  ask: ['Prečo hovor po telefóne znie inak ako hudba z CD?', 'Prečo je súbor MP3 menší?'] },
 guide: { primer: 'Mikrofón premení zvuk na elektrický signál. Počítač ho veľakrát za sekundu zmeria a každé meranie (vzorku) uloží ako číslo. Vzorkovacia frekvencia hovorí, koľko vzoriek urobí za sekundu. CD používa 44 100 vzoriek za sekundu, telefón asi 8 000. Zachytiť sa dajú len tóny s frekvenciou nižšou ako polovica vzorkovacej frekvencie, preto telefón vysoké tóny „oreže“. Bitová hĺbka hovorí, koľko rôznych hodnôt môže mať jedna vzorka: 8 bitov dáva 256 úrovní, 16 bitov 65 536 úrovní. Menej úrovní znamená zaokrúhľovanie a šum. Veľkosť nekomprimovaného záznamu vypočítame: vzorky za sekundu · bity · počet kanálov · sekundy : 8 = bajty. Minúta CD stereo má asi 10,6 MB. Formát MP3 súbor zmenší, lebo vynechá časti zvuku, ktoré ucho zle rozlišuje.',
  steps: [
   { time: '5 min', do: 'Prehrajte melódiu v originálnej kvalite a potom pri 2 000 Hz a 2 bitoch.', say: 'Čo sa so zvukom stalo?', check: 'Žiaci opíšu skreslenie a šum.' },
   { time: '15 min', do: 'Meňte vzorkovaciu frekvenciu a sledujte body na grafe, potom bitovú hĺbku a úrovne.', say: 'Prečo sa pri menej bodoch krivka „schodovatie“?', check: 'Žiak vysvetlí vzorku a úroveň.' },
   { time: '15 min', do: 'Výpočet: veľkosť 1 minúty pri rôznych nastaveniach.', check: 'Žiak vypočíta 44 100 · 16 · 60 : 8 = 5 292 000 B ≈ 5,3 MB (mono).' },
   { time: '10 min', do: 'Porovnanie s MP3, kvíz.', check: 'Žiak vysvetlí, prečo je MP3 menšie.' }],
  traps: [['Viac bitov znamená vyšší tón.', 'Bity určujú počet úrovní hlasitosti vzorky, výška tónu sa nemení.'], ['Pri vyššej vzorkovacej frekvencii je zvuk hlasnejší.', 'Zvuk je presnejší, najmä vo vysokých tónoch, hlasitosť sa nemení.'], ['MP3 je vždy rovnako kvalitné ako originál.', 'MP3 časť informácie zahodí. Pri nízkom dátovom toku je strata počuteľná.']],
  qa: [['Prečo CD používa práve 44 100 Hz?', 'Človek počuje asi do 20 000 Hz. Vzorkovacia frekvencia musí byť viac ako dvojnásobná, aby sa také tóny zachytili.'], ['Čo je kanál?', 'Samostatná stopa zvuku. Mono má jeden kanál, stereo dva (ľavý a pravý).']] },
 forms: {
  sim: { type: 'vzorky', intro: 'Zvoľte vzorkovaciu frekvenciu a bitovú hĺbku. Graf ukáže, čo si počítač zapamätá, a tlačidlom si vypočujete, ako to znie.', e: 'Zmeň nastavenie a prehraj melódiu.', set: { r: 0, b: 0 },
   tasks: [
    { q: 'Prehrajte melódiu pri 44 100 Hz a pri 2 000 Hz. Čo počujete?', a: 'Pri 2 000 Hz je zvuk skreslený a ozývajú sa v ňom cudzie tóny, lebo vzoriek je málo.', e: 'Prehraj dve nastavenia. Ktoré znie lepšie?' },
    { q: 'Nastavte 2 bity. Koľko úrovní má vzorka a ako to vidno na grafe?', a: '4 úrovne. Krivka sa skladá z niekoľkých schodov.' },
    { q: 'Koľko bajtov má minúta záznamu 8 000 Hz, 8 bitov, mono?', a: '8 000 · 8 · 60 : 8 = 480 000 B, teda 480 kB.' },
    { q: 'Aký najvyšší tón zachytí telefón s 8 000 vzorkami za sekundu?', a: 'Asi 4 000 Hz, polovicu vzorkovacej frekvencie.', l: 2 },
    { q: 'Vypočítajte veľkosť 3-minútovej piesne v kvalite CD stereo.', a: '44 100 · 16 · 2 · 180 : 8 = 31 752 000 B, asi 31,8 MB.', l: 3 }] },
  scene: { svg: digi,
   points: [
    { t: 'Mikrofón', d: 'Premení chvenie vzduchu na elektrický signál.', e: 'Mikrofón počúva.', ic: 'people', x: 15, y: 32 },
    { t: 'Vzorky', d: 'Počítač signál pravidelne meria a každé meranie uloží ako číslo.', e: 'Počítač meria zvuk.', ic: 'star', x: 49, y: 20 },
    { t: 'Súbor', d: 'Čísla sa uložia do súboru. Veľkosť závisí od počtu vzoriek a bitov.', e: 'Čísla sú v súbore.', ic: 'book', x: 84, y: 26 }] },
  cards: [{ q: 'Čo je vzorka?', a: 'Jedno meranie zvuku uložené ako číslo.' }, { q: 'Čo udáva vzorkovacia frekvencia?', a: 'Počet vzoriek za sekundu.' }, { q: 'Koľko úrovní má 8-bitová vzorka?', a: '256.' }, { q: 'Akú vzorkovaciu frekvenciu má CD?', a: '44 100 Hz.' }, { q: 'Prečo je MP3 menšie ako WAV?', a: 'Vynechá časti zvuku, ktoré ucho zle rozlišuje (stratová kompresia).', l: 2 }, { q: 'Vzorec pre veľkosť nekomprimovaného záznamu?', a: 'vzorky za s · bity · kanály · sekundy : 8 = bajty.', l: 3 }],
  quiz: [{ q: 'Čo sa stane, keď znížime počet vzoriek za sekundu?', o: ['Stratia sa vysoké tóny a zvuk sa skreslí', 'Zvuk bude hlasnejší', 'Súbor bude väčší'], k: 0, w: 'Zachytia sa len tóny do polovice vzorkovacej frekvencie.' }, { q: 'Koľko rôznych hodnôt má 16-bitová vzorka?', o: ['65 536', '16', '256'], k: 0, w: '2 na 16 = 65 536.' }, { q: 'Ktoré nastavenie dá menší súbor?', o: ['8 000 Hz, 8 bitov', '44 100 Hz, 16 bitov', '22 050 Hz, 16 bitov'], k: 0, w: 'Menej vzoriek a menej bitov = menej bajtov.' }, { q: 'Minúta mono 44 100 Hz, 16 bitov má asi:', o: ['5,3 MB', '53 MB', '0,5 MB'], k: 0, w: '44 100 · 16 · 60 : 8 = 5 292 000 B.', l: 2 }],
  vvn: { know: ['V akých formátoch máš uloženú hudbu?', 'Nahrával si niekedy zvuk mobilom?'], want: ['Ako vyzerá zvuk v počítači?', 'Prečo niektoré nahrávky znejú horšie?'], learned: ['Vypočítaj veľkosť nahrávky svojej obľúbenej piesne.', 'Vysvetli spolužiakovi vzorkovanie na kreslenom grafe.'] } } },
];
