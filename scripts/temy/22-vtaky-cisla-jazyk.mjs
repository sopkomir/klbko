// Vtáky v okolí (so zvukmi), zaokrúhľovanie, spodobovanie, hláska – písmeno – slabika. Dávka 6 (2. 12.).
import K from './kresby.mjs';
import { svg, T, sky, lg, shadow, bob, rot, move, num, panel } from './sceny-pomocne.mjs';

/* ---------- vtáky ---------- */
const sykorka = (x, y, s) => T(x, y, K.songbird({ shadow: false, color: '#8aa34a', breast: '#ffd740' }) + `<circle cx="14" cy="-34" r="12" fill="#212121"/><ellipse cx="17" cy="-31" rx="6" ry="5" fill="#fff"/><circle cx="20" cy="-37" r="2.2" fill="#fff"/><circle cx="20.500" cy="-37" r="1.300" fill="#111"/><path d="M24 -36l8 2l-8 3z" fill="#37474f"/><path d="M0 -16v12" stroke="#212121" stroke-width="5" stroke-linecap="round"/>`, s);
const drozd = (x, y, s) => T(x, y, K.crow({ shadow: false }) + `<path d="M26 -52l22 4l-22 6z" fill="#ff9800"/><circle cx="20" cy="-51" r="5" fill="none" stroke="#ffb300" stroke-width="2"/>`, s);
const datel = (x, y, s) => T(x, y, `<path d="M-4 -60q-14 0 -16 30q-2 34 6 52l-6 18l14 -12q14 -10 14 -40q0 -32 -12 -48z" fill="#212121"/><path d="M-10 -40q-6 20 0 50q8 -8 10 -26q2 -16 -10 -24z" fill="#fafafa"/><path d="M-14 -20l-8 18M-12 0l-8 14" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/><circle cx="-2" cy="-66" r="13" fill="#fafafa"/><path d="M-12 -74q10 -10 22 -2q-2 8 -10 8q-8 0 -12 -6z" fill="#212121"/><path d="M-8 -80q6 -6 14 -2l-4 6z" fill="#e53935"/><path d="M-6 -60q8 6 16 2" stroke="#212121" stroke-width="3" fill="none"/><circle cx="4" cy="-68" r="2.6" fill="#111"/><path d="M10 -66l22 -2l-22 5z" fill="#455a64"/><path d="M-12 30q6 8 14 2" stroke="#e53935" stroke-width="7" fill="none" stroke-linecap="round"/>`, s);
const kukucka = (x, y, s) => T(x, y, `<path d="M-60 0q4 -34 40 -38q30 -2 40 14l26 2l-20 10q-6 26 -42 26q-24 0 -44 14l-22 8q6 -22 22 -36z" fill="#78909c"/><path d="M-36 4q28 14 54 -8" stroke="#eceff1" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-30 4l8 6M-16 10l8 4M0 8l8 4M12 2l6 4" stroke="#546e7a" stroke-width="3"/><circle cx="26" cy="-24" r="5" fill="#ffd54f"/><circle cx="26" cy="-24" r="2.5" fill="#111"/><path d="M-40 -6q-20 6 -40 -2" stroke="#607d8b" stroke-width="10" stroke-linecap="round"/>`, s);
const vtaky = svg(sky('#bfe6ff', '#effaf2', 'vt0') + `<defs>${lg('vt1', '#8d6e63', '#5d4037', false)}</defs>`
  + `<path d="M0 470Q300 430 600 460T1200 450V640H0z" fill="#8bc34a"/><path d="M0 540Q400 510 1200 540V640H0z" fill="#7cb342"/>`
  + K.conifer({ x: 1110, y: 470, s: 1.8 }) + K.conifer({ x: 1010, y: 480, s: 1.3 })
  // veľký strom s dutinou (sova) a kmeňom (ďateľ)
  + `<path d="M190 620V250q0 -20 20 -24h40q20 4 20 24v370z" fill="url(#vt1)"/><path d="M240 600V260" stroke="#4e342e" stroke-width="3" opacity=".4"/><ellipse cx="200" cy="140" rx="190" ry="130" fill="#43a047"/><ellipse cx="140" cy="110" rx="90" ry="70" fill="#66bb6a"/><ellipse cx="300" cy="170" rx="110" ry="80" fill="#388e3c"/><ellipse cx="230" cy="330" rx="24" ry="32" fill="#3e2723"/>`
  + T(230, 360, K.owl({ shadow: false }), .62)
  + rot(datel(178, 470, .8), 178, 470, [0, 5, 0], .18)
  // konár s kukučkou
  + `<path d="M420 250q120 -10 220 30" stroke="#6d4c41" stroke-width="14" stroke-linecap="round" fill="none"/>` + kukucka(560, 262, .8)
  // kŕmidlo so sýkorkou a vrabcom
  + `<path d="M820 640V380" stroke="#6d4c41" stroke-width="12"/><path d="M740 360l80 -60l80 60z" fill="#c0392b"/><rect x="752" y="360" width="136" height="60" fill="#fbe9e7" stroke="#8d6e63" stroke-width="4"/><rect x="740" y="418" width="160" height="12" rx="4" fill="#8d6e63"/><g fill="#5d4037">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${762 + i * 12}" cy="${412 - (i % 3) * 3}" rx="4" ry="3"/>`).join('')}</g>`
  + bob(sykorka(790, 418, 1), -3, .9) + vrabec(880, 418, .95)
  // drozd na zemi, lastovička v lete
  + bob(drozd(500, 560, .9), -2, 1.6)
  + move(K.flyingBird({ x: 0, y: 0, s: 1.3, color: '#1a237e' }) + `<path d="M-30 -1l-18 -8M-30 1l-18 8" stroke="#1a237e" stroke-width="4" stroke-linecap="round"/>`, '520 90;760 60;980 110;760 60;520 90', 9));
function vrabec(x, y, s) { return T(x, y, `<g transform="scale(-1 1)">${K.songbird({ shadow: false, color: '#8d6e63', breast: '#d7ccc8' })}<path d="M4 -42q12 -6 22 2" stroke="#5d4037" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 -26q6 4 10 2" stroke="#212121" stroke-width="4" stroke-linecap="round"/></g>`, s); }

/* ---------- zaokrúhľovanie: kopec medzi desiatkami ---------- */
const X = n => 120 + (n - 40) * 96, H = n => 430 - Math.sin(Math.PI * (n - 40) / 10) * 220;
const hill = `M${X(40)} ${H(40)}` + Array.from({ length: 41 }, (_, i) => { const n = 40 + i / 4; return `L${X(n).toFixed(1)} ${H(n).toFixed(1)}`; }).join('') + `L${X(50)} 470L${X(40)} 470z`;
const rollPath = (a, b) => Array.from({ length: 9 }, (_, i) => { const n = a + (b - a) * i / 8; return `${(X(n) - X(a)).toFixed(1)} ${(H(n) - H(a)).toFixed(1)}`; }).join(';');
const ball = (n, b, c, d) => `<g transform="translate(${X(n)} ${H(n) - 26})"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${rollPath(n, b)};${(X(b) - X(n)).toFixed(1)} ${(H(b) - H(n)).toFixed(1)}" keyTimes="0;.15;${Array.from({ length: 9 }, (_, i) => (0.2 + 0.6 * i / 8).toFixed(3)).join(';')};1" dur="${d}s" repeatCount="indefinite"/><circle r="24" fill="${c}" stroke="#fff" stroke-width="4"/>${num(String(n), -15, -12, 11, 24, '#fff', 4, 6)}</g></g>`;
const kopec = svg(sky('#f4f8ff', '#e8f0fd', 'zk0') + `<path d="${hill}" fill="#c8e6c9" stroke="#43a047" stroke-width="5"/>`
  + `<path d="M${X(40) - 40} 470H${X(50) + 40}" stroke="#16214d" stroke-width="5"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${X(40 + i)} ${i % 5 ? 460 : 450}V${i % 5 ? 480 : 492}" stroke="#16214d" stroke-width="${i % 5 ? 3 : 5}"/>`).join('')
  + Array.from({ length: 11 }, (_, i) => num(String(40 + i), X(40 + i) - 15, 505, 11, 24, i % 5 === 0 ? '#b0124f' : '#55608a', 3.500, 6)).join('')
  + `<path d="M${X(45)} 200V470" stroke="#e5376b" stroke-width="3" stroke-dasharray="8 8"/>`
  + `<g fill="#e3f2fd" stroke="#1e88e5" stroke-width="4">${[40, 50].map(n => `<path d="M${X(n) - 50} 470q50 50 100 0" />`).join('')}</g>`
  + ball(47, 50, '#1e88e5', 4) + ball(43, 40, '#43a047', 4.5) + ball(45, 50, '#e5376b', 5)
  + panel(880, 60, 270, 150) + num('47', 910, 105, 22, 44, '#1e88e5', 6, 12) + `<path d="M990 128h40M1022 118l10 10l-10 10" stroke="#16214d" stroke-width="5" fill="none" stroke-linecap="round"/>` + num('50', 1050, 105, 22, 44, '#b0124f', 6, 12));

export default [
/* =============================== 7. VTÁKY V OKOLÍ =============================== */
{
 id: 'vtaky-v-okoli', title: 'Vtáky v našom okolí', aka: ['Vtáky', 'Spevavce', 'Sťahovavé vtáky', 'Stále vtáky', 'Kŕmidlo', 'Prikrmovanie vtákov'], subject: 'Človek a príroda', grade: 3, kind: 'pojmy', rec: 'scene',
 why: 'Na obrázku sú vtáky z okolia školy aj z lesa. Ďateľ, kukučka a sova sa ozvú, keď na ne žiaci ťuknú.',
 alts: [['venn', 'Keď porovnávate stále a sťahovavé vtáky.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: ['S114', 'S4666', 'S4668'],
 snd: { 'Ďateľ': 'datel', Kukučka: 'kukucka', Sova: 'sova' },
 method: { goals: ['Žiak pomenuje šesť vtákov z okolia a opíše, ako sa živia.', 'Žiak rozlíši stále a sťahovavé vtáky a uvedie príklady.', 'Žiak vysvetlí, ako správne prikrmovať vtáky v zime.'],
  plan: [['5 min', 'Kto počul ráno vtáky? Zvuky ďatľa, kukučky a sovy.'], ['15 min', 'Obrázok: vtáky, ich potrava a domov.'], ['15 min', 'Stále a sťahovavé vtáky: Vennov diagram.'], ['10 min', 'Kŕmidlo: čo áno a čo nie. Kvíz.']],
  ask: ['Prečo lastovička na zimu odlieta a sýkorka nie?', 'Prečo vtáky nekŕmime chlebom?'] },
 guide: { primer: 'Vtáky majú perie, zobák a krídla, kladú vajcia a sú teplokrvné. Väčšina z nich lieta. Stále vtáky zostávajú u nás celý rok, napríklad sýkorka veľká, vrabec domový, ďateľ a sova. Sťahovavé vtáky na zimu odlietajú do teplých krajín, lebo u nás by nenašli potravu (hmyz): lastovička, bocian, kukučka. Drozd čierny je u nás väčšinou celý rok, niektoré drozdy však odlietajú. Ďateľ bubnuje zobákom do kmeňa: hľadá hmyz pod kôrou a bubnovaním si aj označuje územie. Kukučka si nestavia hniezdo, vajcia kladie do hniezd iných vtákov. Sova loví v noci, má veľké oči a letí takmer potichu. V zime môžeme vtáky prikrmovať, ak v tom vydržíme do jari: slnečnicovými semenami, nesoleným lojom, ovsenými vločkami. Chlieb, pečivo a slané jedlo vtákom škodia. Zvuky v aplikácii sú zjednodušené napodobneniny, skutočné hlasy vtákov si vypočujte z nahrávky alebo vonku.',
  steps: [
   { time: '5 min', do: 'Pustite po rade zvuky ďatľa, kukučky a sovy. Žiaci hádajú, čí je zvuk.', say: 'Prečo asi ďateľ bubnuje do stromu?', check: 'Žiaci uhádnu kukučku a sovu.' },
   { time: '15 min', do: 'Na obrázku hľadajte vtáky. Pri každom povedzte, čím sa živí a kde býva.', say: 'Ktorý vták hľadá potravu v noci?', check: 'Žiak priradí ďatľovi hmyz pod kôrou.' },
   { time: '15 min', do: 'Vennov diagram: stále a sťahovavé vtáky, v strede to, čo majú spoločné.', check: 'Žiak zaradí lastovičku a kukučku medzi sťahovavé.' },
   { time: '10 min', do: 'Kŕmidlo: zoznam vhodnej a nevhodnej potravy, kvíz.', check: 'Žiak vysvetlí, prečo nekŕmime chlebom.' }],
  traps: [['Všetky vtáky na zimu odlietajú.', 'Stále vtáky (sýkorka, vrabec, ďateľ) zostávajú celý rok.'], ['Vtákom dáme v zime starý chlieb.', 'Chlieb a pečivo im škodia. Vhodné sú semená a nesolený loj.'], ['Kukučka sa stará o svoje mláďatá v hniezde.', 'Kukučka kladie vajcia do cudzích hniezd a mláďa vychovajú iné vtáky.']],
  qa: [['Prečo ďatľa nebolí hlava?', 'Má pevnú lebku, pružné spojenie zobáka a lebky a mozog dobre chránený. Úder tlmí aj silný krk.'], ['Kedy začať s prikrmovaním?', 'Keď príde mráz alebo sneh, a potom pravidelne až do jari. Vtáky si na kŕmidlo zvyknú.']] },
 forms: {
  scene: { svg: vtaky,
   points: [
    { t: 'Sova', d: 'Loví v noci myši. Cez deň odpočíva v dutine stromu. Stály vták.', e: 'Sova loví v noci.', ic: 'star', x: 19, y: 41 },
    { t: 'Ďateľ', d: 'Bubnuje zobákom do kmeňa, hľadá hmyz pod kôrou. Stály vták.', e: 'Ďateľ bubnuje.', ic: 'plant', x: 11, y: 63 },
    { t: 'Kukučka', d: 'Kladie vajcia do cudzích hniezd. Na zimu odlieta.', e: 'Kukučka volá ku-kuk.', ic: 'cloud', x: 47, y: 30 },
    { t: 'Lastovička', d: 'Loví hmyz v lete. Na zimu odlieta do Afriky.', e: 'Lastovička odlieta.', ic: 'sun', x: 64, y: 7 },
    { t: 'Sýkorka', d: 'Žltá hruď, čierna hlava, biele líca. Celý rok u nás, rada chodí na kŕmidlo.', e: 'Sýkorka je žltá.', ic: 'star', x: 65, y: 74 },
    { t: 'Vrabec', d: 'Hnedý vták, ktorý žije blízko ľudí. Stály vták.', e: 'Vrabec žije pri ľuďoch.', ic: 'people', x: 79, y: 73 },
    { t: 'Drozd čierny', d: 'Čierny vták so žltým zobákom, hľadá dážďovky v tráve.', e: 'Drozd je čierny.', ic: 'plant', x: 37, y: 92 },
    { t: 'Kŕmidlo', d: 'V zime prikrmujeme semenami, nesoleným lojom a vločkami, pravidelne až do jari.', e: 'V zime kŕmime vtáky.', ic: 'snow', x: 70, y: 51, l: 2 }] },
  venn: { a: 'Stále vtáky', b: 'Sťahovavé vtáky', left: [{ t: 'sýkorka' }, { t: 'vrabec' }, { t: 'ďateľ' }, { t: 'sova' }], mid: [{ t: 'perie a zobák' }, { t: 'kladú vajcia' }, { t: 'teplokrvné' }], right: [{ t: 'lastovička' }, { t: 'kukučka' }, { t: 'bocian' }, { t: 'v zime nenájdu hmyz', l: 2 }] },
  cards: [{ q: 'Vymenuj tri stále vtáky.', a: 'Napríklad sýkorka, vrabec, ďateľ.' }, { q: 'Prečo lastovička odlieta?', a: 'Živí sa hmyzom, ktorý v zime nenájde.' }, { q: 'Čo robí ďateľ na strome?', a: 'Hľadá hmyz pod kôrou a bubnuje.' }, { q: 'Čím kŕmime vtáky v zime?', a: 'Slnečnicovými semenami, nesoleným lojom, ovsenými vločkami.' }, { q: 'Ktorý vták kladie vajcia do cudzích hniezd?', a: 'Kukučka.', l: 2 }, { q: 'Čo majú všetky vtáky spoločné?', a: 'Perie, zobák, krídla, kladú vajcia, sú teplokrvné.', l: 2 }],
  quiz: [{ q: 'Ktorý vták je sťahovavý?', o: ['Lastovička', 'Sýkorka', 'Vrabec'], k: 0, w: 'Lastovička na zimu odlieta do Afriky.' }, { q: 'Čo do kŕmidla nedávame?', o: ['Chlieb', 'Slnečnicové semená', 'Nesolený loj'], k: 0, w: 'Chlieb vtákom škodí.' }, { q: 'Ktorý vták loví v noci?', o: ['Sova', 'Drozd', 'Kukučka'], k: 0, w: 'Sova má veľké oči a loví v tme.' }, { q: 'Prečo ďateľ bubnuje do stromu?', o: ['Hľadá hmyz a označuje si územie', 'Stavia si hniezdo z kôry', 'Brúsi si zobák'], k: 0, w: 'Bubnovanie slúži na hľadanie potravy aj na dorozumievanie.', l: 2 }],
  vvn: { know: ['Ktoré vtáky vidíš pri škole?', 'Videl si niekedy hniezdo?'], want: ['Kam odlietajú lastovičky?', 'Ako spoznám vtáka podľa hlasu?'], learned: ['Nakresli vtáka a pomenuj jeho časti.', 'Navrhni jedálny lístok pre kŕmidlo.'] } } },

/* =============================== 8. ZAOKRÚHĽOVANIE =============================== */
{
 id: 'zaokruhlovanie', title: 'Zaokrúhľovanie čísel', aka: ['Zaokrúhľovanie', 'Zaokrúhliť na desiatky', 'Zaokrúhliť na stovky', 'Odhad', 'Približne'], subject: 'Matematika', grade: 4, kind: 'proces', rec: 'scene',
 why: 'Číslo na kopci sa skotúľa k bližšej desiatke. Žiaci vidia, prečo 47 patrí k 50, a zapamätajú si, čo urobí číslo 45 presne na vrchole.',
 alts: [['timeline', 'Keď nacvičujete postup zaokrúhľovania krok za krokom.'], ['cards', 'Na rýchle cvičenie.'], ['quiz', 'Na overenie.']],
 std: ['S1451', 'S3743'],
 method: { goals: ['Žiak zaokrúhli číslo na desiatky, stovky a tisícky.', 'Žiak vysvetlí pravidlo pre číslice 0 až 4 a 5 až 9.', 'Žiak použije zaokrúhlenie na odhad výsledku.'],
  plan: [['5 min', 'Otázka: koľko približne stojí nákup za 47 eur?'], ['15 min', 'Kopec na číselnej osi: bližšia desiatka a pravidlo pre 5.'], ['15 min', 'Postup zaokrúhľovania na stovky a tisícky.'], ['10 min', 'Odhad výsledku a kvíz.']],
  ask: ['Prečo sa 45 zaokrúhľuje nahor, keď je presne v strede?', 'Kedy v živote stačí približné číslo?'] },
 guide: { primer: 'Zaokrúhliť číslo znamená nahradiť ho blízkym „okrúhlym“ číslom. Pri zaokrúhľovaní na desiatky sa pozrieme na číslicu na mieste jednotiek. Ak je 0, 1, 2, 3 alebo 4, zaokrúhlime nadol (43 ≐ 40). Ak je 5, 6, 7, 8 alebo 9, zaokrúhlime nahor (47 ≐ 50). Číslo 45 je presne v strede, podľa dohody ho zaokrúhľujeme nahor na 50. Pri zaokrúhľovaní na stovky rozhoduje číslica na mieste desiatok (1 349 ≐ 1 300), na tisícky číslica na mieste stoviek (6 512 ≐ 7 000). Číslice za rozhodujúcim miestom sa nahradia nulami. Znak ≐ čítame „približne sa rovná“. Zaokrúhľovanie pomáha pri odhade výsledku a pri kontrole, či výsledok dáva zmysel.',
  steps: [
   { time: '5 min', do: 'Ukážte cenu 47 € a spýtajte sa, či je bližšie k 40, alebo k 50.', say: 'Koľko krokov je od 47 k 50 a koľko k 40?', check: 'Žiaci určia bližšiu desiatku.' },
   { time: '15 min', do: 'Na obrázku sledujte loptičky: 43 sa kotúľa k 40, 47 k 50. Čo urobí 45?', say: 'Prečo sme sa dohodli, že 45 ide nahor?', check: 'Žiak zaokrúhli 41 až 49 na desiatky.' },
   { time: '15 min', do: 'Postup: podčiarkni rozhodujúcu číslicu, rozhodni, nahraď nulami. Cvičte na stovky a tisícky.', check: 'Žiak zaokrúhli 3 650 na stovky (3 700) a na tisícky (4 000).' },
   { time: '10 min', do: 'Odhad výsledku: 398 + 512 ≐ 400 + 500 = 900. Kvíz.', check: 'Žiak odhadne výsledok sčítania.' }],
  traps: [['Pri zaokrúhľovaní na stovky sa pozerám na jednotky.', 'Rozhoduje číslica hneď za miestom, na ktoré zaokrúhľujem: pri stovkách desiatky.'], ['45 sa zaokrúhli na 40, lebo je to bližšie.', '45 je rovnako ďaleko od 40 aj od 50. Podľa dohody ide nahor na 50.'], ['Pri 196 na desiatky vyjde 1 100.', '196 ≐ 200. Desiatky prejdú na ďalšiu stovku.']],
  qa: [['Prečo sa 5 zaokrúhľuje nahor?', 'Je to dohoda, aby každý zaokrúhľoval rovnako.'], ['Ako zaokrúhliť 9 960 na stovky?', '10 000. Desiatky (6) pridajú stovku a tá prejde do ďalšej tisícky.']] },
 forms: {
  scene: { svg: kopec,
   points: [
    { t: '47 → 50', d: 'Jednotky 7: zaokrúhlime nahor. 47 ≐ 50.', e: '47 je bližšie k 50.', ic: 'star', x: 74, y: 30 },
    { t: '43 → 40', d: 'Jednotky 3: zaokrúhlime nadol. 43 ≐ 40.', e: '43 je bližšie k 40.', ic: 'star', x: 34, y: 33 },
    { t: '45 → 50', d: 'Presne v strede. Podľa dohody zaokrúhľujeme nahor.', e: '45 ide nahor.', ic: 'bolt', x: 50, y: 22 },
    { t: 'Desiatky', d: 'Okrúhle čísla 40 a 50 sú „údolia“, do ktorých sa čísla kotúľajú.', e: '40 a 50 sú desiatky.', ic: 'map', x: 15, y: 87 },
    { t: 'Približne sa rovná', d: 'Znak ≐ píšeme medzi číslo a jeho zaokrúhlenie: 47 ≐ 50.', e: 'Znak ≐.', ic: 'book', x: 85, y: 38, l: 2 }] },
  timeline: { note: 'Postup zaokrúhľovania.', events: [
   { y: '1', t: 'Zisti, na čo zaokrúhľuješ (desiatky, stovky, tisícky).', e: 'Na čo?', ic: 'map' },
   { y: '2', t: 'Pozri sa na číslicu hneď za týmto miestom.', e: 'Pozri na ďalšiu číslicu.', ic: 'star' },
   { y: '3', t: 'Ak je 0 až 4, miesto nechaj. Ak je 5 až 9, zväčši ho o 1.', e: '0 až 4 nadol, 5 až 9 nahor.', ic: 'bolt' },
   { y: '4', t: 'Všetky číslice za ním nahraď nulami a napíš znak ≐.', e: 'Doplň nuly.', ic: 'book' }] },
  cards: [{ q: 'Zaokrúhli 38 na desiatky.', a: '40.' }, { q: 'Zaokrúhli 74 na desiatky.', a: '70.' }, { q: 'Zaokrúhli 65 na desiatky.', a: '70.' }, { q: 'Zaokrúhli 1 349 na stovky.', a: '1 300.' }, { q: 'Zaokrúhli 6 512 na tisícky.', a: '7 000.', l: 2 }, { q: 'Zaokrúhli 9 960 na stovky.', a: '10 000.', l: 3 }],
  quiz: [{ q: '57 zaokrúhlené na desiatky je:', o: ['60', '50', '57'], k: 0, w: 'Jednotky 7: nahor.' }, { q: '245 zaokrúhlené na desiatky je:', o: ['250', '240', '200'], k: 0, w: 'Jednotky 5: nahor.' }, { q: 'Pri zaokrúhľovaní na stovky rozhoduje číslica na mieste:', o: ['desiatok', 'jednotiek', 'tisícok'], k: 0, w: 'Rozhoduje číslica hneď za stovkami.' }, { q: 'Odhadni 298 + 403:', o: ['asi 700', 'asi 600', 'asi 800'], k: 0, w: '300 + 400 = 700.', l: 2 }],
  vvn: { know: ['Kde vidíš približné čísla (ceny, vzdialenosti)?', 'Čo znamená „asi“?'], want: ['Prečo sa 5 zaokrúhľuje nahor?', 'Ako odhadnúť nákup?'], learned: ['Zaokrúhli ceny v letáku na desiatky.', 'Odhadni výsledok troch príkladov a over ho.'] } } },

/* =============================== 9. SPODOBOVANIE =============================== */
{
 id: 'spodobovanie', title: 'Znelé a neznelé spoluhlásky, spodobovanie', aka: ['Spodobovanie', 'Znelé spoluhlásky', 'Neznelé spoluhlásky', 'Párové spoluhlásky', 'Výslovnosť a pravopis'], subject: 'Slovenský jazyk a literatúra', grade: 4, kind: 'porovnanie', rec: 'ttable',
 why: 'Tabuľka postaví vedľa seba, ako slovo počujeme a ako ho píšeme. Žiaci objavia, že pravopis overia iným tvarom slova.',
 alts: [['mind', 'Keď triedite spoluhlásky na znelé, neznelé a nepárové.'], ['cards', 'Na precvičenie slov.'], ['quiz', 'Na overenie.']],
 std: ['S2767', 'S7032', 'S7033', 'S7034'],
 method: { goals: ['Žiak rozdelí spoluhlásky na párové znelé, párové neznelé a nepárové znelé.', 'Žiak vysvetlí, prečo vyslovujeme dub [dup], a správne slovo napíše.', 'Žiak overí pravopis tvarom slova, v ktorom je za spoluhláskou samohláska.'],
  plan: [['5 min', 'Hmatový pokus: ruka na hrdle pri z a s.'], ['15 min', 'Dvojice spoluhlások a nepárové znelé.'], ['15 min', 'Tabuľka: počujeme – píšeme – overíme.'], ['10 min', 'Diktát slov a kvíz.']],
  ask: ['Prečo píšeme hrad, keď hovoríme [hrat]?', 'Ako zistím, či písať d, alebo t?'] },
 guide: { primer: 'Pri znelých spoluhláskach sa chvejú hlasivky, pri neznelých nie. Párové spoluhlásky tvoria dvojice: b – p, d – t, ď – ť, dz – c, dž – č, g – k, h – ch, z – s, ž – š, v – f. Nepárové znelé sú m, n, ň, l, ľ, r, j. Spodobovanie znamená, že sa jedna spoluhláska pri vyslovovaní prispôsobí susednej. Na konci slova pred prestávkou vyslovujeme znelú párovú spoluhlásku ako neznelú: dub [dup], hrad [hrat], nôž [nôš]. Vo vnútri slova sa spoluhláska prispôsobí nasledujúcej: loďka [loťka], kniha – knižka [kňiška], prosba [prozba]. Spodobuje sa aj na hranici slov: pod stolom [pot stolom], s bratom [z bratom]. Píšeme podľa tvaru, v ktorom za spoluhláskou nasleduje samohláska alebo nepárová znelá: dub – duby, hrad – hrady, loďka – loď. Výnimkou vo výslovnosti je v: na konci slova sa vyslovuje ako [u̯] (lev [leu̯]), nie ako f.',
  steps: [
   { time: '5 min', do: 'Žiaci si položia prsty na hrdlo a vyslovujú zzzz a ssss.', say: 'Pri ktorej hláske cítite chvenie?', check: 'Žiaci rozlíšia znelú a neznelú spoluhlásku.' },
   { time: '15 min', do: 'Myšlienková mapa: dvojice párových spoluhlások a nepárové znelé.', check: 'Žiak vymenuje päť dvojíc.' },
   { time: '15 min', do: 'Tabuľka: slovo, ako ho počujeme, ako ho overíme.', say: 'Ktorým slovom overíme dub?', check: 'Žiak overí pravopis piatich slov.' },
   { time: '10 min', do: 'Krátky diktát (hrad, mráz, breh, loďka, holub) a kvíz.', check: 'Žiak napíše slová správne a uvedie overovacie slovo.' }],
  traps: [['Píšem tak, ako počujem: dup.', 'Počujeme [dup], ale píšeme dub, lebo overíme: duby.'], ['Nepárové spoluhlásky sa tiež spodobujú.', 'Nepárové znelé (m, n, ň, l, ľ, r, j) nemajú neznelú dvojicu, nemenia sa.'], ['V na konci slova vyslovujeme ako f: [lef].', 'Na konci slova vyslovujeme v ako [u̯]: [leu̯].']],
  qa: [['Čo je spodobovanie?', 'Prispôsobenie výslovnosti spoluhlásky susednej hláske alebo koncu slova.'], ['Ako overím slovo sladký?', 'Slovom sladiť: za d nasleduje samohláska, preto píšeme d.']] },
 forms: {
  ttable: { a: 'Napíšeme (počujeme)', b: 'Overíme slovom', rows: [[{ t: 'dub [dup]' }, { t: 'duby' }], [{ t: 'hrad [hrat]' }, { t: 'hrady' }], [{ t: 'nôž [nôš]' }, { t: 'nože' }], [{ t: 'breh [brech]' }, { t: 'brehy' }], [{ t: 'loďka [loťka]' }, { t: 'loď' }], [{ t: 'mráz [mrás]' }, { t: 'mrazy' }], [{ t: 'holub [holup]' }, { t: 'holuby' }], [{ t: 'prosba [prozba]' }, { t: 'prosiť' }]] },
  mind: { center: 'Spoluhlásky', branches: [
   { t: 'Párové znelé', ic: 'bolt', kids: [{ t: 'b, d, ď, dz, dž' }, { t: 'g, h, z, ž, v' }] },
   { t: 'Párové neznelé', ic: 'cloud', kids: [{ t: 'p, t, ť, c, č' }, { t: 'k, ch, s, š, f' }] },
   { t: 'Nepárové znelé', ic: 'star', kids: [{ t: 'm, n, ň, l, ľ, r, j' }, { t: 'nespodobujú sa', l: 2 }] },
   { t: 'Spodobovanie', ic: 'river', kids: [{ t: 'na konci slova: dub [dup]' }, { t: 'vo vnútri: loďka [loťka]' }, { t: 'na hranici slov: pod stolom [pot stolom]', l: 3 }] }] },
  cards: [{ q: 'Ktorá je neznelá dvojica k z?', a: 's.' }, { q: 'Vymenuj nepárové znelé spoluhlásky.', a: 'm, n, ň, l, ľ, r, j.' }, { q: 'Ako overíš slovo hrad?', a: 'hrady.' }, { q: 'Ako vyslovujeme slovo nôž?', a: '[nôš].' }, { q: 'Ako vyslovujeme kniha a knižka?', a: '[kňiha], [kňiška]: ž sa pred k vyslovuje ako š.', l: 2 }, { q: 'Ako vyslovíme s bratom?', a: '[z bratom]. Spodobuje sa aj na hranici slov.', l: 3 }],
  quiz: [{ q: 'Ktoré slovo píšeme s d na konci?', o: ['hrad', 'kvet', 'plot'], k: 0, w: 'hrad – hrady, kvet – kvety, plot – ploty.' }, { q: 'Ktorá dvojica je párová?', o: ['g – k', 'm – n', 'r – l'], k: 0, w: 'g je znelá, k neznelá.' }, { q: 'Ako overíme slovo holub?', o: ['holuby', 'holubník', 'holúbok'], k: 0, w: 'V tvare holuby je za b samohláska.' }, { q: 'Ako vyslovíme slovo lev?', o: ['[leu̯]', '[lef]', '[lev]'], k: 0, w: 'v na konci slova vyslovujeme ako [u̯].', l: 2 }],
  vvn: { know: ['Kedy si sa pomýlil pri d a t?', 'Ktoré hlásky sú spoluhlásky?'], want: ['Prečo nepíšeme tak, ako počujeme?', 'Ako si overím pravopis rýchlo?'], learned: ['Napíš päť slov so spodobovaním a overovacie slová.', 'Vysvetli spolužiakovi pravidlo na slove dub.'] } } },

/* =============================== 10. HLÁSKA, PÍSMENO, SLABIKA =============================== */
{
 id: 'hlaska-pismeno-slabika', title: 'Hláska, písmeno, slabika', aka: ['Hláska a písmeno', 'Slabika', 'Samohlásky', 'Spoluhlásky', 'Dvojhlásky', 'Abeceda'], subject: 'Slovenský jazyk a literatúra', grade: 2, kind: 'hierarchia', rec: 'tree',
 why: 'Strom ukáže, ako sa hlásky delia, a karty s tlieskaním slabík z toho urobia hru.',
 alts: [['cards', 'Na tlieskanie slabík a hádanky.'], ['ttable', 'Keď porovnávate hlásku a písmeno.'], ['quiz', 'Na overenie.']],
 std: ['S2555', 'S2577', 'S6816', 'S6818', 'S6830'],
 method: { goals: ['Žiak rozlíši hlásku (počujeme) a písmeno (vidíme, píšeme).', 'Žiak rozdelí hlásky na samohlásky, spoluhlásky a dvojhlásky.', 'Žiak rozdelí slovo na slabiky a určí ich počet.'],
  plan: [['5 min', 'Hádanka: čo počujeme a čo vidíme?'], ['15 min', 'Strom hlások: samohlásky, spoluhlásky, dvojhlásky.'], ['15 min', 'Tlieskanie slabík, ch a dz, dž ako jedna hláska.'], ['10 min', 'Hra a kvíz.']],
  ask: ['Prečo má slovo chata päť písmen, ale štyri hlásky?', 'Môže byť slabika bez samohlásky?'] },
 guide: { primer: 'Hlásku počujeme a vyslovujeme, písmeno vidíme a píšeme. Väčšinou jednu hlásku zapíšeme jedným písmenom, ale ch, dz a dž sú jedna hláska, ktorú píšeme dvoma písmenami. Slovo chata má preto štyri hlásky (ch, a, t, a), ale päť písmen. V abecede majú ch, dz a dž svoje vlastné miesto (ch je za h), slovenská abeceda má 46 písmen. Hlásky delíme na samohlásky, spoluhlásky a dvojhlásky. Samohlásky sú krátke (a, ä, e, i, y, o, u) a dlhé (á, é, í, ý, ó, ú). Dvojhlásky sú ia, ie, iu a ô. Slabika je časť slova, ktorú vyslovíme naraz, napríklad ma-ma, ško-la, ko-la-če. V každej slabike je samohláska, dvojhláska alebo slabikotvorné r, ŕ, l, ĺ (vlk, krk, vĺča). Slabiky pomáha počítať tlieskanie: koľko tlesknutí, toľko slabík.',
  steps: [
   { time: '5 min', do: 'Napíšte na tabuľu slovo mama a vyslovte ho.', say: 'Čo sme počuli a čo vidíme na tabuli?', check: 'Žiaci rozlíšia hlásku a písmeno.' },
   { time: '15 min', do: 'Strom: samohlásky krátke a dlhé, spoluhlásky, dvojhlásky.', say: 'Je ô jedna hláska, alebo dve?', check: 'Žiak vymenuje dvojhlásky.' },
   { time: '15 min', do: 'Tlieskanie slabík (škola, kolotoč, vlk) a slová s ch, dz, dž.', check: 'Žiak určí počet slabík a nájde ch v slove.' },
   { time: '10 min', do: 'Hra: žiak povie slovo, trieda vytlieska slabiky. Kvíz.', check: 'Žiak rozdelí trojslabičné slovo.' }],
  traps: [['ch sú dve hlásky.', 'ch je jedna hláska zapísaná dvoma písmenami (c a h).'], ['Každá slabika musí mať samohlásku.', 'Slabiku tvorí aj r, ŕ, l, ĺ: vlk, krk, vĺča.'], ['ô je samohláska o s čiapočkou.', 'ô je dvojhláska, vyslovujeme ju [uo].']],
  qa: [['Koľko písmen má slovenská abeceda?', '46 písmen, ch, dz a dž v nej majú vlastné miesto.'], ['Koľko slabík má slovo zmrzlina?', 'Tri: zmrz-li-na. V prvej slabike tvorí slabiku r.']] },
 forms: {
  tree: { root: { t: 'Hlásky', kids: [
   { t: 'Samohlásky', ic: 'sun', kids: [{ t: 'krátke: a, ä, e, i, y, o, u' }, { t: 'dlhé: á, é, í, ý, ó, ú' }] },
   { t: 'Dvojhlásky', ic: 'cloud', kids: [{ t: 'ia, ie, iu' }, { t: 'ô' }] },
   { t: 'Spoluhlásky', ic: 'star', kids: [{ t: 'napríklad b, d, k, m, s' }, { t: 'ch, dz, dž: jedna hláska, dve písmená' }, { t: 'r, l môžu tvoriť slabiku', l: 2 }] }] } },
  cards: [{ q: 'Zatlieskaj slabiky: škola.', a: 'ško-la, 2 slabiky.' }, { q: 'Zatlieskaj slabiky: kolotoč.', a: 'ko-lo-toč, 3 slabiky.' }, { q: 'Vymenuj dvojhlásky.', a: 'ia, ie, iu, ô.' }, { q: 'Ktorá hláska sa píše dvoma písmenami?', a: 'ch (aj dz a dž).' }, { q: 'Koľko slabík má vlk?', a: 'Jednu. Slabiku tvorí l.', l: 2 }, { q: 'Koľko písmen má slovenská abeceda?', a: '46.', l: 3 }],
  ttable: { a: 'Hláska', b: 'Písmeno', rows: [[{ t: 'počujeme ju' }, { t: 'vidíme ho' }], [{ t: 'vyslovujeme' }, { t: 'píšeme' }], [{ t: 'ch je jedna hláska' }, { t: 'ch sú dve písmená: c, h' }], [{ t: 'ô [uo]' }, { t: 'ô je jedno písmeno' }]] },
  quiz: [{ q: 'Koľko slabík má slovo mačka?', o: ['2', '3', '1'], k: 0, w: 'mač-ka.' }, { q: 'Ktorá je dvojhláska?', o: ['ie', 'ei', 'au'], k: 0, w: 'Dvojhlásky sú ia, ie, iu, ô.' }, { q: 'Čo píšeme?', o: ['Písmená', 'Hlásky', 'Slabiky bez písmen'], k: 0, w: 'Hlásky počujeme, písmená píšeme.' }, { q: 'Ktoré slovo má slabiku bez samohlásky?', o: ['krk', 'kôň', 'mak'], k: 0, w: 'V slove krk tvorí slabiku r.', l: 2 }],
  vvn: { know: ['Ktoré písmená už vieš písať?', 'Ako sa volá tvoje meno po slabikách?'], want: ['Prečo má ch dve písmená?', 'Ako spočítam slabiky?'], learned: ['Vytlieskaj svoje meno a priezvisko.', 'Nájdi v knihe tri slová s dvojhláskou.'] } } },
];
