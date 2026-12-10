// Materská škola – druhá dávka (10 tém, 29. 11.). Štandardy: ŠVP pre predprimárne vzdelávanie v MŠ (2016), doslovné znenie.
import { OBR } from './obrazky-ms.mjs';
import { OBR2 } from './obrazky-ms-2.mjs';
import K from './kresby.mjs';
import { fall, snowfall, snowman } from './sceny-nove.mjs';
const ALL = { ...OBR, ...OBR2 };
const P = (t, k, l) => { if (!ALL[k]) throw new Error('chýba obrázok ' + k); return l ? { t, svg: ALL[k], l } : { t, svg: ALL[k] }; };
const G = (t, items, l) => (l ? { t, items, l } : { t, items });
const CaP = 'Človek a príroda', CaS = 'Človek a spoločnosť', CSP = 'Človek a svet práce', MAT = 'Matematika a práca s informáciami', ZaP = 'Zdravie a pohyb', UaK = 'Umenie a kultúra', JaK = 'Jazyk a komunikácia';
const S = (t, where) => ({ t, where, kind: 'výkonový štandard' });
const svg = inner => `<svg viewBox="0 0 1200 640" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
// obrázok 100×100 vložený do scény so stredom x, y a veľkosťou px
const pic = (k, x, y, px) => { const s = px / 100; return `<g transform="translate(${x - px / 2} ${y - px / 2}) scale(${s})">${ALL[k].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`; };
const note = (x, y, d, c = '#8e24aa') => `<g><animateTransform attributeName="transform" type="translate" values="0 0;10 -60;20 -120" dur="3s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${d}s" repeatCount="indefinite"/><ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="${c}"/><path d="M${x + 10} ${y}v-40l16 6" stroke="${c}" stroke-width="4" fill="none"/></g>`;
const house = (x, y, w, h, wall, roof, sign) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${wall}"/><path d="M${-w / 2 - 14} ${-h + 4}L0 ${-h - 60}L${w / 2 + 14} ${-h + 4}z" fill="${roof}"/><rect x="-22" y="-60" width="44" height="60" rx="3" fill="#6d4c41"/><rect x="${-w / 2 + 14}" y="${-h + 24}" width="34" height="30" fill="#bbdefb" stroke="#fff" stroke-width="4"/><rect x="${w / 2 - 48}" y="${-h + 24}" width="34" height="30" fill="#bbdefb" stroke="#fff" stroke-width="4"/>${sign}</g>`;

export default [
/* =============================== 1. ROČNÉ OBDOBIA =============================== */
{
 id: 'ms-rocne-obdobia', title: 'Štyri ročné obdobia', aka: ['Ročné obdobia', 'Jar, leto, jeseň, zima', 'Kolobeh roka', 'Zmeny v prírode'], subject: 'Materská škola', grade: 0, kind: 'proces', rec: 'scene',
 why: 'Jeden strom v štyroch obdobiach deťom ukáže, ako sa príroda počas roka mení a že sa obdobia stále opakujú.',
 alts: [['pics', 'Obrázky so slovom, ktoré aplikácia prečíta nahlas, a hra Nájdi obrázok.'], ['cycle', 'Keď s deťmi skladáte kruh roka.'], ['cards', 'Na hádanky o obdobiach.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Vymenuje ročné obdobia.', `${CaP} · Vnímanie prírody`), S('Uvedomuje si zmeny v prírode počas roka.', `${CaP} · Vnímanie prírody`), S('Vie, koľko má rokov, pozná ročné obdobie, príp. aj mesiac svojho narodenia.', `${CaS} · Orientácia v čase`)],
 method: { goals: ['Dieťa vymenuje štyri ročné obdobia v správnom poradí.', 'Dieťa priradí k obdobiu jeden typický znak v prírode.', 'Dieťa povie, v ktorom období má narodeniny.'],
  plan: [['5 min', 'Aké je dnes vonku obdobie? Čo vidíme z okna?'], ['10 min', 'Obrázok stromu v štyroch obdobiach.'], ['10 min', 'Triedenie obrázkov a hra Nájdi obrázok.'], ['5 min', 'Kruh roka: deti sa postavia podľa obdobia narodenín.']],
  ask: ['Čo robí strom v zime?', 'Na čo sa tešíš v lete?'] },
 guide: { primer: 'Rok má štyri ročné obdobia: jar, leto, jeseň a zimu. Opakujú sa stále v rovnakom poradí. Na jar sa príroda prebúdza, rastliny pučia a kvitnú, vracajú sa sťahovavé vtáky. V lete je teplo, dni sú dlhé a dozrieva ovocie. Na jeseň listy na stromoch menia farbu a opadávajú, zbiera sa úroda. V zime je chladno, dni sú krátke a často sneží. Deti ešte nemusia poznať mesiace, stačí, keď spájajú obdobie s tým, čo vidia, a s udalosťami ako narodeniny či Vianoce.',
  steps: [
   { time: '5 min', do: 'Pozrite sa z okna a pomenujte, čo je vonku.', say: 'Aké je teraz obdobie? Podľa čoho to vieš?', check: 'Dieťa pomenuje aspoň jeden znak.' },
   { time: '10 min', do: 'Na obrázku ukazujte strom v jednotlivých obdobiach.', say: 'Čo sa stalo so stromom na jeseň?', check: 'Deti opíšu listy, kvety, sneh.' },
   { time: '10 min', do: 'Deti priraďujú obrázky (kvet, plavky, list, snehuliak) k obdobiam.', check: 'Dieťa správne priradí aspoň dva obrázky.' },
   { time: '5 min', do: 'Kruh roka: deti sa zoradia podľa obdobia, keď majú narodeniny.', check: 'Dieťa povie svoje obdobie narodenín.' }],
  traps: [['Po zime príde jeseň.', 'Po zime príde jar. Ukážte kruh, kde sa obdobia opakujú.'], ['V zime všetky stromy stratia listy.', 'Ihličnaté stromy, napríklad smrek, ostávajú zelené.'], ['Sneh padá len v zime.', 'Najčastejšie v zime, niekedy aj na jar alebo na jeseň.']],
  qa: [['Prečo opadávajú listy?', 'Strom sa pripravuje na zimu. Bez listov stratí menej vody a sneh ho tak nepoláme.'], ['Kam odlietajú vtáky?', 'Niektoré odlietajú na zimu do teplých krajín a na jar sa vracajú.']] },
 forms: {
  pics: { groups: [G('Ročné obdobia', [P('jar', 'jar'), P('leto', 'leto'), P('jeseň', 'jesen'), P('zima', 'zima')]), G('Čo k nim patrí', [P('kvet', 'kvet'), P('plavky', 'plavky'), P('list', 'list'), P('snehuliak', 'snehuliak')])] },
  scene: { svg: svg(`<rect width="300" height="640" fill="#e8f5e9"/><rect x="300" width="300" height="640" fill="#e3f2fd"/><rect x="600" width="300" height="640" fill="#fff3e0"/><rect x="900" width="300" height="640" fill="#eceff1"/>
<rect y="520" width="300" height="120" fill="#9ccc65"/><rect x="300" y="520" width="300" height="120" fill="#7cb342"/><rect x="600" y="520" width="300" height="120" fill="#a1887f"/><rect x="900" y="520" width="300" height="120" fill="#ffffff"/>`
   + K.tree({ x: 150, y: 520, s: 1, season: 'jar' }) + K.flower({ x: 60, y: 560, type: 'tulip', color: '#e53935', h: 60 }) + K.flower({ x: 240, y: 570, h: 50, color: '#fdd835', delay: .5 }) + K.bob(K.flyingBird({ x: 200, y: 120 }), -10, 1.5)
   + K.sun({ x: 520, y: 100, s: .9 }) + K.tree({ x: 450, y: 520, s: 1, season: 'leto', fruit: '#e53935' }) + K.flower({ x: 340, y: 570, type: 'sunflower', h: 90 })
   + K.tree({ x: 750, y: 520, s: 1, season: 'jesen' }) + fall(720, 280, '#ef6c00', 0) + fall(790, 300, '#fbc02d', 1.3) + fall(760, 260, '#d84315', 2.4) + K.mushroom({ x: 850, y: 570, s: .6 })
   + snowfall(900, 1200, 0, 520, 24) + K.tree({ x: 1050, y: 520, s: 1, season: 'zima' }) + snowman(1140, 600, .7)
   + `<path d="M300 0V640M600 0V640M900 0V640" stroke="#fff" stroke-width="8"/>`),
   points: [
    { t: 'Jar', d: 'Príroda sa prebúdza, rastliny kvitnú, vracajú sa vtáky.', e: 'Jar. Všetko kvitne.', ic: 'plant', x: 12, y: 12 },
    { t: 'Leto', d: 'Je teplo, svieti slnko, dozrieva ovocie.', e: 'Leto. Je teplo.', ic: 'sun', x: 37, y: 12 },
    { t: 'Jeseň', d: 'Listy menia farbu a padajú, rastú huby, zbiera sa úroda.', e: 'Jeseň. Padá lístie.', ic: 'cloud', x: 62, y: 12 },
    { t: 'Zima', d: 'Je chladno a často sneží. Stromy bez listov odpočívajú.', e: 'Zima. Sneží.', ic: 'snow', x: 87, y: 12 }] },
  cycle: { hub: 'Rok', steps: [{ t: 'Jar', e: 'Kvitne.', ic: 'plant' }, { t: 'Leto', e: 'Je teplo.', ic: 'sun' }, { t: 'Jeseň', e: 'Padá lístie.', ic: 'cloud' }, { t: 'Zima', e: 'Sneží.', ic: 'snow' }] },
  cards: [{ q: 'Ktoré sú štyri ročné obdobia?', a: 'Jar, leto, jeseň a zima.' }, { q: 'Kedy padá lístie?', a: 'Na jeseň.' }, { q: 'Kedy sa staviame snehuliaka?', a: 'V zime.' }, { q: 'Kedy kvitnú stromy?', a: 'Na jar.' }, { q: 'Čo príde po zime?', a: 'Jar.', l: 2 }, { q: 'V ktorom období máš narodeniny?', a: 'Každé dieťa povie svoje.', l: 2 }],
  quiz: [{ q: 'Kedy je najteplejšie?', o: ['V lete', 'V zime', 'Na jeseň'], k: 0, w: 'Leto je najteplejšie obdobie.' }, { q: 'Čo patrí k jeseni?', o: ['Padajúce listy', 'Snehuliak', 'Plavky'], k: 0, w: 'Na jeseň listy opadávajú.' }, { q: 'Ktoré obdobie príde po lete?', o: ['Jeseň', 'Jar', 'Zima'], k: 0, w: 'Leto, jeseň, zima, jar.' }, { q: 'Ktorý strom má aj v zime zelené ihličie?', o: ['Smrek', 'Jabloň', 'Dub'], k: 0, w: 'Ihličnaté stromy sú zelené celý rok.', l: 2 }] } },

/* =============================== 2. MOJE TELO =============================== */
{
 id: 'ms-telo', title: 'Moje telo', aka: ['Telo', 'Časti tela', 'Hlava, ruky, nohy', 'Tvár', 'Ľudské telo'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Deti si časti tela najlepšie zapamätajú, keď ich ukazujú na obrázku aj na sebe. Aplikácia slovo prečíta nahlas.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na pohybové hry: ukáž si…'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Opíše ľudské telo v základných anatomických kategóriách.', `${CaP} · Človek`), S('Uvádza, prečo je pohyb dôležitý pre zdravie človeka.', `${ZaP} · Zdravie a zdravý životný štýl`)],
 method: { goals: ['Dieťa ukáže a pomenuje hlavu, krk, ruky, nohy, brucho a chrbát.', 'Dieťa pomenuje oči, uši, nos a ústa a povie, na čo slúžia.', 'Dieťa povie, prečo je pohyb dôležitý.'],
  plan: [['5 min', 'Pieseň Hlava, ramená, kolená, palce.'], ['10 min', 'Obrázok tela a pomenovanie častí.'], ['10 min', 'Hra Nájdi obrázok a zmysly na tvári.'], ['5 min', 'Rozcvička: čo všetko vie naše telo.']],
  ask: ['Čím počúvame?', 'Prečo je dobré behať a skákať?'] },
 guide: { primer: 'Telo človeka má hlavu, krk, trup (hruď, brucho a chrbát), dve ruky a dve nohy. Na hlave je tvár s očami, ušami, nosom a ústami. Očami vidíme, ušami počujeme, nosom voniame a dýchame, ústami jeme, hovoríme a cítime chuť. Rukami chytáme a kreslíme, nohami chodíme a skáčeme. Pohyb je pre telo dôležitý: posilňuje svaly a kosti, srdce aj pľúca a pomáha nám byť zdraví. Deťom ukazujte časti tela na sebe a nechajte ich, nech ich ukazujú na sebe aj na bábike. Rešpektujte, keď sa dieťa niektorého miesta nechce dotýkať.',
  steps: [
   { time: '5 min', do: 'Zaspievajte s pohybom pieseň o hlave, ramenách, kolenách a palcoch.', check: 'Deti ukazujú správne časti tela.' },
   { time: '10 min', do: 'Na obrázku ukazujte časti tela a deti ich ukazujú na sebe.', say: 'Kde máš lakeť? A koleno?', check: 'Dieťa ukáže aspoň päť častí tela.' },
   { time: '10 min', do: 'Zmysly: deti zatvoria oči a hádajú zvuk, vôňu, chuť.', say: 'Čím si to zistil?', check: 'Dieťa spojí zmysel s časťou tela.' },
   { time: '5 min', do: 'Krátka rozcvička: skákanie, drep, natiahnutie.', say: 'Čo nám pohyb robí dobré?', check: 'Dieťa povie jeden dôvod.' }],
  traps: [['Nosom len voniame.', 'Nosom aj dýchame.'], ['Ruka a dlaň sú to isté.', 'Dlaň je časť ruky. Ruka má aj prsty, zápästie, lakeť a rameno.'], ['Všetci máme telo rovnaké.', 'Telá sa líšia veľkosťou, farbou vlasov, pokožky aj schopnosťami a všetky sú v poriadku.']],
  qa: [['Koľko máme prstov?', 'Na rukách desať a na nohách tiež desať.'], ['Prečo máme dve oči a dve uši?', 'Lepšie odhadneme vzdialenosť a zistíme, odkiaľ ide zvuk.']] },
 forms: {
  pics: { groups: [G('Časti tela', [P('hlava', 'hlava'), P('ruka', 'ruka'), P('noha', 'noha'), P('brucho', 'brucho')]), G('Na tvári', [P('oko', 'oko'), P('ucho', 'ucho'), P('nos', 'nos'), P('ústa', 'usta')])] },
  scene: { svg: svg(K.sky('#e3f2fd', '#fff8e1', 'skte') + `<rect y="560" width="1200" height="80" fill="#c5e1a5"/>` + K.sun({ x: 1100, y: 80, s: .6 }) + K.cloud({ x: 160, y: 90, s: .8 })
   + K.bob(K.person({ x: 600, y: 600, h: 520, top: '#ffb300', bottom: '#1e88e5', hair: '#6d4c41', arm: 'wave' }), -6, 2)
   + K.bob(K.person({ x: 250, y: 600, h: 230, top: '#ec407a', bottom: '#7e57c2', hair: '#3e2723', style: 'long', skirt: true }), -14, .7)
   + K.bob(K.person({ x: 950, y: 600, h: 240, top: '#43a047', bottom: '#37474f', hair: '#f9a825', arm: 'wave' }), -14, .7, .35) + K.flower({ x: 120, y: 600, h: 40, color: '#f48fb1' }) + K.grass({ x: 1050, y: 604 })),
   points: [
    { t: 'Hlava', d: 'Na hlave máme vlasy a tvár. Vo vnútri je mozog, ktorým myslíme.', e: 'Hlava.', ic: 'people', x: 50, y: 10 },
    { t: 'Oči', d: 'Očami vidíme.', e: 'Oči vidia.', ic: 'star', x: 40, y: 22, l: 2 },
    { t: 'Ruky', d: 'Rukami chytáme, kreslíme, mávame.', e: 'Ruky.', ic: 'people', x: 66, y: 30 },
    { t: 'Brucho', d: 'V bruchu sa trávi jedlo.', e: 'Brucho.', ic: 'cell', x: 50, y: 52 },
    { t: 'Nohy', d: 'Nohami chodíme, behávame a skáčeme.', e: 'Nohy.', ic: 'people', x: 50, y: 80 },
    { t: 'Pohyb', d: 'Skákanie a beh posilňujú svaly, srdce a pľúca.', e: 'Pohyb je zdravý.', ic: 'sun', x: 21, y: 50 }] },
  cards: [{ q: 'Ukáž hlavu, ruky a nohy.', a: 'Deti ukazujú na sebe.' }, { q: 'Čím vidíme?', a: 'Očami.' }, { q: 'Čím počujeme?', a: 'Ušami.' }, { q: 'Čím voniame?', a: 'Nosom.' }, { q: 'Prečo je pohyb zdravý?', a: 'Posilňuje svaly, srdce a pľúca.', l: 2 }, { q: 'Koľko prstov máš na jednej ruke?', a: 'Päť.', l: 2 }],
  quiz: [{ q: 'Čím počujeme?', o: ['Ušami', 'Očami', 'Nosom'], k: 0, w: 'Uši počujú.' }, { q: 'Čím chodíme?', o: ['Nohami', 'Rukami', 'Ušami'], k: 0, w: 'Chodíme nohami.' }, { q: 'Čo je na tvári?', o: ['Nos', 'Koleno', 'Lakeť'], k: 0, w: 'Na tvári sú oči, nos, ústa.' }, { q: 'Čo robí pohyb s telom?', o: ['Posilňuje ho', 'Unavuje ho navždy', 'Nič'], k: 0, w: 'Pohyb je zdravý.', l: 2 }] } },

/* =============================== 3. DOPRAVNÉ PROSTRIEDKY =============================== */
{
 id: 'ms-doprava', title: 'Dopravné prostriedky', aka: ['Doprava', 'Dopravné prostriedky', 'Čím cestujeme', 'Auto, vlak, lietadlo', 'Dopravné značky'], subject: 'Materská škola', grade: 0, kind: 'hierarchia', rec: 'scene',
 why: 'Na obrázku je cesta, koľajnice, rieka aj obloha naraz. Deti triedia, čo jazdí po ceste, čo po koľajniciach, čo pláva a čo lieta.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['tree', 'Keď triedite dopravné prostriedky podľa toho, kde jazdia.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Pozná rôzne druhy dopravných prostriedkov.', `${CaS} · Dopravná výchova`), S('Pozná význam vybraných dopravných značiek.', `${CaS} · Dopravná výchova`), S('Pozná a dodržiava základné pravidlá správania v úlohe cestujúceho v hromadnej doprave a v úlohe spolujazdca.', `${CaS} · Dopravná výchova`)],
 method: { goals: ['Dieťa pomenuje aspoň šesť dopravných prostriedkov.', 'Dieťa roztriedi dopravné prostriedky na cestné, koľajové, vodné a vzdušné.', 'Dieťa povie dve pravidlá cestujúceho v aute alebo autobuse.'],
  plan: [['5 min', 'Čím ste dnes prišli do škôlky?'], ['10 min', 'Obrázok: kde jazdí auto, vlak, loď, lietadlo.'], ['10 min', 'Hra Nájdi obrázok a triedenie.'], ['5 min', 'Pravidlá: pás, sedačka, sedíme v autobuse.']],
  ask: ['Prečo sa v aute pripútame?', 'Čo znamená červený kruh s bielym pruhom?'] },
 guide: { primer: 'Dopravné prostriedky nás prevážajú z miesta na miesto. Po ceste jazdia autá, autobusy, nákladné autá a bicykle. Po koľajniciach jazdí vlak a električka. Po vode sa plaví loď, vzduchom letí lietadlo. Hromadná doprava (autobus, električka, vlak) prevezie naraz veľa ľudí. V aute sedí dieťa v detskej sedačke a je pripútané pásom. V autobuse sa držíme a nevystrkujeme ruky z okna. Na bicykli nosíme prilbu. Dopravné značky hovoria vodičom aj chodcom, čo smú a nesmú. Červený kruh s bielym vodorovným pruhom je zákaz vjazdu: tadiaľ autá nesmú vojsť.',
  steps: [
   { time: '5 min', do: 'Rozhovor o ceste do škôlky.', say: 'Kto prišiel autom? Kto pešo?', check: 'Deti pomenujú dopravný prostriedok.' },
   { time: '10 min', do: 'Na obrázku hľadajte, kde čo jazdí.', say: 'Môže loď ísť po ceste?', check: 'Deti priradia prostriedok k ceste, koľajniciam, vode, vzduchu.' },
   { time: '10 min', do: 'Hra Nájdi obrázok, potom triedenie kartičiek do štyroch skupín.', check: 'Dieťa správne zaradí aspoň štyri obrázky.' },
   { time: '5 min', do: 'Pravidlá cestujúceho: pás, sedačka, prilba.', check: 'Dieťa povie dve pravidlá.' }],
  traps: [['Električka je autobus.', 'Električka jazdí po koľajniciach a berie prúd z drôtov nad ňou.'], ['Bicykel nie je dopravný prostriedok.', 'Je, a cyklista musí dodržiavať pravidlá a nosiť prilbu.'], ['Na krátku cestu sa netreba pripútať.', 'Pripútame sa vždy, aj na krátku cestu.']],
  qa: [['Prečo má lietadlo krídla?', 'Krídla ho pri rýchlom pohybe nadnášajú vo vzduchu.'], ['Prečo vlak nepotrebuje volant?', 'Vedú ho koľajnice.']] },
 forms: {
  pics: { groups: [G('Po ceste', [P('auto', 'auto'), P('autobus', 'autobus'), P('bicykel', 'bicykel')]), G('Po koľajniciach', [P('vlak', 'vlak'), P('električka', 'elektricka')]), G('Po vode a vzduchom', [P('loď', 'lod'), P('lietadlo', 'lietadlo')]), G('Bezpečne', [P('prilba', 'prilba'), P('zákaz vjazdu', 'zakaz')], 2)] },
  scene: { svg: svg(K.sky('#bfe6ff', '#eef8ff', 'skdo') + K.cloud({ x: 260, y: 80, s: .8 }) + K.cloud({ x: 900, y: 60, s: .6 })
   + `<g><animateTransform attributeName="transform" type="translate" values="0 0;30 -6;0 0" dur="6s" repeatCount="indefinite"/>${pic('lietadlo', 640, 110, 160)}</g>`
   + `<path d="M0 300q300 -30 600 0t600 -10V640H0z" fill="#a5d67a"/><rect y="300" width="1200" height="40" fill="#8d6e63"/><g stroke="#5d4037" stroke-width="6">${Array.from({ length: 30 }, (_, i) => `<path d="M${i * 42} 302v36"/>`).join('')}</g><path d="M0 306h1200M0 332h1200" stroke="#90a4ae" stroke-width="5"/>`
   + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-20 0;0 0" dur="4s" repeatCount="indefinite"/>${pic('vlak', 300, 280, 150)}</g>` + pic('elektricka', 860, 282, 120)
   + `<rect y="400" width="1200" height="110" fill="#546e7a"/><path d="M0 455h1200" stroke="#fff" stroke-width="6" stroke-dasharray="50 40"/>`
   + K.bob(pic('auto', 220, 430, 130), -3, .4) + K.bob(pic('autobus', 640, 430, 150), -3, .5) + K.bob(pic('bicykel', 1000, 470, 100), -3, .3)
   + `<rect x="1100" y="380" width="8" height="120" fill="#78909c"/>` + pic('zakaz', 1104, 360, 70)
   + `<rect y="540" width="1200" height="100" fill="#42a5f5"/><path d="M0 570q50 -10 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0" stroke="#bbdefb" stroke-width="4" fill="none"/>`
   + `<g><animateTransform attributeName="transform" type="rotate" values="-3 500 580;3 500 580;-3 500 580" dur="3s" repeatCount="indefinite"/>${pic('lod', 500, 560, 130)}</g>`),
   points: [
    { t: 'Lietadlo', d: 'Letí vzduchom a prevezie ľudí ďaleko.', e: 'Lietadlo letí.', ic: 'cloud', x: 53, y: 4 },
    { t: 'Vlak', d: 'Jazdí po koľajniciach a vezie veľa ľudí.', e: 'Vlak ide po koľajniciach.', ic: 'map', x: 25, y: 33 },
    { t: 'Električka', d: 'Jazdí po koľajniciach v meste.', e: 'Električka.', ic: 'bolt', x: 72, y: 32, l: 2 },
    { t: 'Auto', d: 'V aute sedím v sedačke a som pripútaný.', e: 'V aute sa pripútam.', ic: 'people', x: 18, y: 60 },
    { t: 'Autobus', d: 'Hromadná doprava. Sedíme alebo sa pevne držíme.', e: 'V autobuse sa držím.', ic: 'people', x: 53, y: 59 },
    { t: 'Bicykel', d: 'Na bicykli nosím prilbu.', e: 'Na bicykli mám prilbu.', ic: 'star', x: 83, y: 64 },
    { t: 'Loď', d: 'Pláva po vode.', e: 'Loď pláva.', ic: 'river', x: 42, y: 90 },
    { t: 'Zákaz vjazdu', d: 'Červený kruh s bielym pruhom: autá tadiaľ nesmú vojsť.', e: 'Sem autá nesmú.', ic: 'cross', x: 92, y: 47, l: 2 }] },
  tree: { root: { t: 'Dopravné prostriedky', kids: [{ t: 'Po ceste', kids: [{ t: 'auto' }, { t: 'autobus' }, { t: 'bicykel' }] }, { t: 'Po koľajniciach', kids: [{ t: 'vlak' }, { t: 'električka' }] }, { t: 'Po vode a vzduchom', kids: [{ t: 'loď' }, { t: 'lietadlo' }] }] } },
  cards: [{ q: 'Čo jazdí po koľajniciach?', a: 'Vlak a električka.' }, { q: 'Čo letí vzduchom?', a: 'Lietadlo.' }, { q: 'Čo pláva po vode?', a: 'Loď.' }, { q: 'Čo si dám na hlavu, keď idem na bicykli?', a: 'Prilbu.' }, { q: 'Čo urobím v aute hneď, ako si sadnem?', a: 'Pripútam sa.', l: 2 }, { q: 'Čo znamená červený kruh s bielym pruhom?', a: 'Zákaz vjazdu.', l: 2 }],
  quiz: [{ q: 'Čo pláva po vode?', o: ['Loď', 'Vlak', 'Auto'], k: 0, w: 'Loď pláva.' }, { q: 'Čo nosíme na bicykli?', o: ['Prilbu', 'Čiapku', 'Okuliare na slnko'], k: 0, w: 'Prilba chráni hlavu.' }, { q: 'Čo letí vzduchom?', o: ['Lietadlo', 'Autobus', 'Električka'], k: 0, w: 'Lietadlo má krídla.' }, { q: 'Ako sedí malé dieťa v aute?', o: ['V sedačke a pripútané', 'Vpredu na kolenách', 'Hocako'], k: 0, w: 'Sedačka a pás chránia.', l: 2 }] } },

/* =============================== 4. POVOLANIA =============================== */
{
 id: 'ms-povolania', title: 'Kto čo robí', aka: ['Povolania', 'Remeslá', 'Profesie', 'Čím budem', 'Lekár, hasič, policajt'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'V meste na obrázku má každý dom svoje povolanie. Deti spájajú, kto tam pracuje a čo robí.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na hádanky a hru na povolania.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Pozná základnú pracovnú náplň vybraných profesií (napr. lekár, šofér, učiteľ, policajt).', `${CSP} · Remeslá a profesie`), S('Pozná niektoré tradičné remeslá.', `${CSP} · Remeslá a profesie`)],
 method: { goals: ['Dieťa pomenuje šesť povolaní a povie, čo pri nich ľudia robia.', 'Dieťa priradí k povolaniu pracovný nástroj alebo oblečenie.', 'Dieťa pomenuje jedno tradičné remeslo.'],
  plan: [['5 min', 'Čo robia vaši rodičia?'], ['10 min', 'Mesto na obrázku: kto kde pracuje.'], ['10 min', 'Hra Nájdi obrázok a hra na povolania.'], ['5 min', 'Hrnčiar: tradičné remeslo, modelovanie z hliny.']],
  ask: ['Komu zavoláš, keď horí?', 'Kto ti pomôže, keď si chorý?'] },
 guide: { primer: 'Povolanie je práca, ktorou ľudia pomáhajú iným a zarábajú si. Lekár lieči chorých, hasič hasí požiare a zachraňuje ľudí, policajt dbá na poriadok a bezpečnosť, kuchár varí jedlo, učiteľka učí deti, šofér vozí ľudí alebo tovar, pekár pečie chlieb. Tradičné remeslá sa robia rukami podľa starých postupov, napríklad hrnčiar robí z hliny hrnce, kováč kuje železo a tkáč tká látky. Povolanie nezávisí od toho, či je človek muž alebo žena: lekárkou, hasičkou aj šoférom môže byť ktokoľvek. Čísla tiesňového volania 112, 150 (hasiči), 155 (záchranka) a 158 (polícia) deťom spomeňte s vysvetlením, že sa volajú len v núdzi.',
  steps: [
   { time: '5 min', do: 'Deti rozprávajú, čo robia rodičia alebo starí rodičia.', check: 'Dieťa povie jedno povolanie.' },
   { time: '10 min', do: 'Na obrázku ukazujte domy: nemocnica, hasiči, polícia, škola, pekáreň.', say: 'Kto pracuje v tomto dome? Čo tam robí?', check: 'Deti priradia povolanie k miestu.' },
   { time: '10 min', do: 'Hra Nájdi obrázok, potom pantomíma: dieťa predvádza povolanie, ostatní hádajú.', check: 'Deti uhádnu aspoň štyri povolania.' },
   { time: '5 min', do: 'Ukážte hrnčiara a nechajte deti modelovať misku.', check: 'Dieťa pomenuje remeslo hrnčiar.' }],
  traps: [['Hasičom môže byť len muž.', 'Povolanie môže robiť muž aj žena.'], ['Lekár chodí len do nemocnice.', 'Lekári pracujú aj v ambulanciách, sanitkách a vo vrtuľníkoch.'], ['Na tiesňové číslo sa dá volať zo zábavy.', 'Volá sa len v núdzi, inak by pomoc nestihla prísť k niekomu, kto ju potrebuje.']],
  qa: [['Čo je remeslo?', 'Práca, pri ktorej človek vyrába veci vlastnými rukami a náradím.'], ['Kde pracuje šofér?', 'V aute, autobuse alebo nákladnom aute, vozí ľudí alebo tovar.']] },
 forms: {
  pics: { groups: [G('Kto nám pomáha', [P('lekár', 'lekar'), P('hasič', 'hasic'), P('policajt', 'policajt')]), G('Kto pre nás pracuje', [P('kuchár', 'kuchar'), P('učiteľka', 'ucitelka'), P('šofér', 'sofer'), P('pekár', 'pekar')]), G('Tradičné remeslo', [P('hrnčiar', 'hrnciar'), P('hrniec z hliny', 'hrnciar', 2)], 2)] },
  scene: { svg: svg(K.sky('#cfe9f7', '#f4f9ff', 'skpo') + K.sun({ x: 1110, y: 70, s: .6 }) + `<rect y="470" width="1200" height="170" fill="#b0bec5"/><path d="M0 470h1200" stroke="#90a4ae" stroke-width="6"/><rect y="560" width="1200" height="80" fill="#9ccc65"/>`
   + house(130, 470, 200, 230, '#ffffff', '#90a4ae', `<rect x="-24" y="-200" width="48" height="48" rx="6" fill="#fff" stroke="#e53935" stroke-width="3"/><path d="M0 -194v36M-18 -176h36" stroke="#e53935" stroke-width="10"/>`)
   + house(370, 470, 200, 200, '#ef9a9a', '#b71c1c', `<rect x="-60" y="-150" width="120" height="90" fill="#424242"/><rect x="-54" y="-140" width="108" height="76" fill="#e53935"/><path d="M-54 -102h108" stroke="#fff" stroke-width="4"/>`)
   + house(610, 470, 200, 210, '#bbdefb', '#1565c0', `<path d="M0 -190l10 20h22l-18 14l7 22l-21 -13l-21 13l7 -22l-18 -14h22z" fill="#ffd54f"/>`)
   + house(850, 470, 220, 220, '#fff59d', '#ef6c00', `<rect x="-40" y="-195" width="80" height="50" fill="#fff" stroke="#8e24aa" stroke-width="3"/><path d="M0 -190v40M-34 -186q17 -6 34 4q17 -10 34 -4v36q-17 -6 -34 4q-17 -10 -34 -4z" fill="#ce93d8" stroke="#8e24aa" stroke-width="2"/>`)
   + house(1080, 470, 200, 190, '#ffe0b2', '#8d6e63', `<path d="M-40 -150q40 -30 80 0q-40 26 -80 0z" fill="#d7a06a" stroke="#8d6e63" stroke-width="3"/>`)
   + K.bob(pic('lekar', 130, 540, 90), -4, 1) + K.bob(pic('hasic', 370, 540, 90), -4, 1, .2) + K.bob(pic('policajt', 610, 540, 90), -4, 1, .4) + K.bob(pic('ucitelka', 850, 540, 90), -4, 1, .6) + K.bob(pic('pekar', 1080, 540, 90), -4, 1, .8)),
   points: [
    { t: 'Lekár', d: 'V nemocnici lieči chorých ľudí.', e: 'Lekár lieči.', ic: 'cross', x: 11, y: 96 },
    { t: 'Hasič', d: 'Hasí požiare a zachraňuje ľudí aj zvieratá.', e: 'Hasič hasí oheň.', ic: 'drop', x: 31, y: 96 },
    { t: 'Policajt', d: 'Dbá na poriadok a pomáha, keď sa niekto stratí.', e: 'Policajt pomáha.', ic: 'star', x: 51, y: 96 },
    { t: 'Učiteľka', d: 'V škole a v škôlke učí deti.', e: 'Učiteľka učí.', ic: 'book', x: 71, y: 96 },
    { t: 'Pekár', d: 'V pekárni pečie chlieb a rožky.', e: 'Pekár pečie chlieb.', ic: 'sun', x: 90, y: 96 }] },
  cards: [{ q: 'Kto hasí požiare?', a: 'Hasič.' }, { q: 'Kto lieči chorých?', a: 'Lekár.' }, { q: 'Kto pečie chlieb?', a: 'Pekár.' }, { q: 'Kto varí jedlo v reštaurácii?', a: 'Kuchár.' }, { q: 'Čo robí hrnčiar?', a: 'Z hliny robí hrnce a misky.', l: 2 }, { q: 'Kam zavoláme, keď niekomu nie je dobre?', a: 'Na číslo 155 alebo 112, len v núdzi.', l: 2 }],
  quiz: [{ q: 'Kto vozí ľudí autobusom?', o: ['Šofér', 'Pekár', 'Kuchár'], k: 0, w: 'Šofér riadi autobus.' }, { q: 'Čo patrí hasičovi?', o: ['Prilba a hadica', 'Kniha', 'Varecha'], k: 0, w: 'Hasič má prilbu a hadicu.' }, { q: 'Kto učí deti?', o: ['Učiteľka', 'Policajt', 'Hasič'], k: 0, w: 'Učiteľka učí.' }, { q: 'Ktoré je tradičné remeslo?', o: ['Hrnčiar', 'Pilot', 'Programátor'], k: 0, w: 'Hrnčiar robí z hliny rukami.', l: 2 }] } },

/* =============================== 5. HUDOBNÉ NÁSTROJE =============================== */
{
 id: 'ms-hudba', title: 'Hráme na nástroje', aka: ['Hudobné nástroje', 'Orffov inštrumentár', 'Rytmus', 'Bubon a triangel', 'Hudba v škôlke'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Nástroje z Orffovho inštrumentára deti poznajú z triedy. Obrázok ich ukáže spolu a deti môžu hádať, ako ktorý znie.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na rytmické hry.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Využíva hudobné nástroje Orffovho inštrumentára na vyjadrenie charakteru, nálady piesne či skladby.', `${UaK} · Hudobná výchova`), S('Realizuje rytmický sprievod k riekankám a piesňam.', `${UaK} · Hudobná výchova`), S('Aktívne počúva hudobné skladby pre deti, piesne a spev učiteľky.', `${UaK} · Hudobná výchova`)],
 method: { goals: ['Dieťa pomenuje päť nástrojov Orffovho inštrumentára.', 'Dieťa zahrá rytmický sprievod k riekanke.', 'Dieťa rozlíši nástroj, ktorý znie potichu a nahlas, krátko a dlho.'],
  plan: [['5 min', 'Hádanka: aký zvuk počuješ za paravánom?'], ['10 min', 'Obrázok nástrojov a ich pomenovanie.'], ['10 min', 'Rytmický sprievod k riekanke.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Ktorý nástroj znie ako dážď?', 'Na ktorý nástroj zahráš veselú pieseň?'] },
 guide: { primer: 'Orffov inštrumentár je súbor jednoduchých nástrojov pre deti, ktorý zostavil skladateľ Carl Orff. Patria doň bubon a bubienok, triangel, paličky (drievka), zvončeky, tamburína, metalofón a xylofón. Rytmické nástroje (bubon, paličky, tamburína) deti používajú na sprievod riekaniek: udierajú pravidelne do rytmu. Melodické nástroje (metalofón, xylofón) majú platničky rôznej dĺžky: dlhšia platnička znie nižšie, kratšia vyššie. Triangel a zvonček znejú dlho a jasne, paličky krátko. Najjednoduchší nástroj je naše telo: tlieskanie, dupanie a lúskanie prstami. Pred hrou sa dohodnite na znamení pre ticho.',
  steps: [
   { time: '5 min', do: 'Za paravánom zahrajte na nástroj, deti hádajú.', say: 'Znelo to krátko alebo dlho?', check: 'Dieťa uhádne aspoň dva nástroje.' },
   { time: '10 min', do: 'Ukazujte nástroje na obrázku a v triede.', say: 'Ako sa na ňom hrá?', check: 'Dieťa pomenuje nástroj a predvedie hru.' },
   { time: '10 min', do: 'Riekanka s rytmickým sprievodom: tlieskanie, potom paličky a bubon.', check: 'Deti hrajú spolu do rytmu.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde nástroj podľa mena.' }],
  traps: [['Čím silnejšie udriem, tým je hudba krajšia.', 'Pekná hudba je aj potichu. Skúšajte hrať potichu a nahlas.'], ['Metalofón a xylofón sú to isté.', 'Metalofón má kovové platničky, xylofón drevené.'], ['Hrať môže len ten, kto má nástroj.', 'Telo je tiež nástroj: tlieskame, dupeme, lúskame.']],
  qa: [['Prečo krátka platnička znie vyššie?', 'Kmitá rýchlejšie, a rýchle kmitanie počujeme ako vyšší tón.'], ['Kto bol Carl Orff?', 'Nemecký skladateľ, ktorý vymyslel hudobnú výchovu s jednoduchými nástrojmi pre deti.']] },
 forms: {
  pics: { groups: [G('Rytmické nástroje', [P('bubon', 'bubon'), P('paličky', 'palicky'), P('tamburína', 'tamburina'), P('tlieskanie', 'tlieskanie')]), G('Nástroje, ktoré zvonia', [P('triangel', 'triangel'), P('zvonček', 'zvoncek'), P('metalofón', 'metalofon')])] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#fff8e1"/><rect y="440" width="1200" height="200" fill="#d7ccc8"/><ellipse cx="600" cy="530" rx="520" ry="90" fill="#ef9a9a"/><ellipse cx="600" cy="530" rx="480" ry="74" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 14"/>`
   + note(150, 220, 0) + note(420, 160, 1, '#1e88e5') + note(760, 190, 2, '#43a047') + note(1050, 230, .5, '#e53935')
   + K.bob(pic('bubon', 200, 470, 190), -4, .5) + `<g><animateTransform attributeName="transform" type="rotate" values="-4 380 470;4 380 470;-4 380 470" dur="1.6s" repeatCount="indefinite"/>${pic('triangel', 380, 440, 150)}</g>` + pic('metalofon', 600, 500, 200)
   + `<g><animateTransform attributeName="transform" type="rotate" values="-6 820 440;6 820 440;-6 820 440" dur="1.2s" repeatCount="indefinite"/>${pic('tamburina', 820, 470, 160)}</g>` + `<g><animateTransform attributeName="transform" type="rotate" values="-10 1000 380;10 1000 380;-10 1000 380" dur="1s" repeatCount="indefinite"/>${pic('zvoncek', 1000, 450, 150)}</g>` + pic('palicky', 520, 330, 130)),
   points: [
    { t: 'Bubon', d: 'Udierame paličkou alebo dlaňou. Znie hlboko a dá sa ním udávať rytmus.', e: 'Bubon: bum, bum.', ic: 'star', x: 17, y: 93 },
    { t: 'Triangel', d: 'Kovový trojuholník. Udrieme tyčinkou a znie dlho a jasne.', e: 'Triangel cinká.', ic: 'star', x: 32, y: 50 },
    { t: 'Paličky', d: 'Dve drievka, ktorými udierame o seba. Znejú krátko.', e: 'Paličky ťukajú.', ic: 'plant', x: 43, y: 40 },
    { t: 'Metalofón', d: 'Kovové platničky. Dlhšia znie nižšie, kratšia vyššie.', e: 'Metalofón hrá tóny.', ic: 'star', x: 50, y: 95 },
    { t: 'Tamburína', d: 'Trasieme ňou alebo udierame dlaňou, plieškové činely cinkajú.', e: 'Tamburína štrngá.', ic: 'sun', x: 68, y: 92 },
    { t: 'Zvonček', d: 'Zvoní, keď ním zatrasieme.', e: 'Zvonček zvoní.', ic: 'bolt', x: 84, y: 50 }] },
  cards: [{ q: 'Na čo udierame paličkou a znie bum?', a: 'Na bubon.' }, { q: 'Ktorý nástroj je kovový trojuholník?', a: 'Triangel.' }, { q: 'Zatlieskaj rytmus svojho mena.', a: 'Napríklad Ja-nka: tlesk, tlesk.' }, { q: 'Čím zvoníme?', a: 'Zvončekom.' }, { q: 'Ktorá platnička metalofónu znie vyššie?', a: 'Kratšia.', l: 2 }, { q: 'Ako zahráme potichu?', a: 'Jemne, slabo udrieme.', l: 2 }],
  quiz: [{ q: 'Ktorý nástroj má tvar trojuholníka?', o: ['Triangel', 'Bubon', 'Tamburína'], k: 0, w: 'Triangel je trojuholník.' }, { q: 'Na ktorom nástroji hráme tóny na platničkách?', o: ['Metalofón', 'Bubon', 'Paličky'], k: 0, w: 'Metalofón má platničky.' }, { q: 'Čím môžeme hrať bez nástroja?', o: ['Tlieskaním', 'Spaním', 'Mlčaním'], k: 0, w: 'Telo je tiež nástroj.' }, { q: 'Ktorý nástroj znie dlho a jasne?', o: ['Triangel', 'Paličky', 'Bubon'], k: 0, w: 'Kovový triangel doznieva dlho.', l: 2 }] } },

/* =============================== 6. ZVIERATÁ V LESE =============================== */
{
 id: 'ms-les', title: 'Zvieratá v lese', aka: ['Lesné zvieratá', 'Les', 'Kto býva v lese', 'Zvieratá a ich potrava'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Les na obrázku je plný zvierat. Deti ich hľadajú, pomenúvajú a zisťujú, kde bývajú a čo jedia.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['ttable', 'Keď spájate zviera a jeho potravu.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Identifikuje rôznorodosť spôsobu života živočíchov.', `${CaP} · Živočíchy`), S('Vie, že rôzne druhy živočíchov vyžadujú pre svoj život rôzne druhy potravy.', `${CaP} · Živočíchy`), S('Na základe pozorovania identifikuje rozdiely medzi živočíchmi v spôsobe ich pohybu.', `${CaP} · Živočíchy`)],
 method: { goals: ['Dieťa pomenuje šesť lesných zvierat.', 'Dieťa priradí zviera k potrave.', 'Dieťa opíše, ako sa zviera pohybuje (skáče, behá, letí, lezie).'],
  plan: [['5 min', 'Kto býva v lese? Hádanky.'], ['10 min', 'Les na obrázku a hľadanie zvierat.'], ['10 min', 'Čo kto je a ako sa pohybuje: pohybová hra.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Prečo sova loví v noci?', 'Kam sa schová jež na zimu?'] },
 guide: { primer: 'V lese žije veľa zvierat a každé žije inak. Srnka sa pasie na tráve a listoch, je plachá a rýchlo uteká. Líška loví myši, ale zje aj plody. Jež hľadá v noci dážďovky, slimáky a chrobáky a v zime spí zimným spánkom. Veverička skáče po stromoch a robí si zásoby orieškov a semien. Sova loví v noci myši, má veľké oči a letí takmer potichu. Zajac skáče a živí sa trávou a bylinami. Myš je malá a rýchla a je potravou pre sovu aj líšku. V lese sa správame potichu, zvieratá nekŕmime a mláďatá nechávame na pokoji, matka je často nablízku.',
  steps: [
   { time: '5 min', do: 'Hádanky o lesných zvieratách.', say: 'Kto má pichliače a v zime spí?', check: 'Deti uhádnu aspoň tri zvieratá.' },
   { time: '10 min', do: 'Hľadajte zvieratá na obrázku.', say: 'Kde býva veverička? Kde sova?', check: 'Dieťa ukáže zviera a jeho domov.' },
   { time: '10 min', do: 'Pohybová hra: deti napodobňujú pohyb zvieraťa, ktoré pomenujete.', check: 'Dieťa skáče ako zajac, plazí sa, letí ako sova.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde zviera podľa mena.' }],
  traps: [['Ježkovi dáme mlieko.', 'Mlieko ježkom škodí. Lesné zvieratá nekŕmime.'], ['Srnka je mama jeleňa.', 'Srnka a jeleň sú rôzne druhy. Samica jeleňa je jelenica.'], ['Sova cez deň spí, lebo je lenivá.', 'Sova loví v noci, cez deň odpočíva.']],
  qa: [['Čo robí veverička v zime?', 'Nespí celú zimu, zalieza do hniezda a chodí k zásobám, ktoré si na jeseň schovala.'], ['Čo urobím, keď nájdem v tráve srnča?', 'Nechám ho tak a odídem. Mama je nablízku a vráti sa.']] },
 forms: {
  pics: { groups: [G('Kto býva v lese', [P('srnka', 'srnka'), P('líška', 'liska'), P('jež', 'jez'), P('veverička', 'vevericka'), P('sova', 'sova'), P('zajac', 'zajac'), P('myš', 'mys', 2)]), G('Čo nájdeme v lese', [P('huba', 'huba'), P('žaluď', 'zalud'), P('orech', 'orech')], 2)] },
  scene: { svg: svg(K.sky('#cfeaf8', '#eef7e4', 'skle') + K.sun({ x: 1110, y: 70, s: .6 }) + `<path d="M0 420q300 -30 600 0t600 -10V640H0z" fill="#7cb342"/><path d="M0 500q400 -20 1200 0V640H0z" fill="#689f38"/>`
   + K.conifer({ x: 70, y: 430, s: 1.6 }) + K.conifer({ x: 1150, y: 430, s: 1.5 }) + K.tree({ x: 300, y: 440, s: 1.4 }) + `<ellipse cx="300" cy="240" rx="18" ry="24" fill="#3e2723"/>` + K.tree({ x: 900, y: 440, s: 1.5 }) + K.conifer({ x: 600, y: 420, s: 1.3 })
   + K.owl({ x: 300, y: 262, s: .9, shadow: false }) + K.squirrel({ x: 960, y: 300, s: 1, shadow: false })
   + K.deer({ x: 620, y: 520, s: 1.1 }) + K.fox({ x: 180, y: 560, s: 1.1 }) + K.hedgehog({ x: 430, y: 590, s: 1.1 }) + K.rabbit({ x: 820, y: 580, s: 1.1 }) + K.mouse({ x: 960, y: 604, s: 1.1 })
   + K.mushroom({ x: 520, y: 600, s: .7 }) + K.mushroom({ x: 1110, y: 590, s: .6, type: 'muchotravka' }) + K.grass({ x: 300, y: 610 }) + K.grass({ x: 720, y: 612 })),
   points: [
    { t: 'Sova', d: 'Loví v noci myši. Cez deň odpočíva v dutine stromu.', e: 'Sova loví v noci.', ic: 'star', x: 25, y: 28 },
    { t: 'Veverička', d: 'Skáče po stromoch, zbiera oriešky a semená.', e: 'Veverička skáče po strome.', ic: 'plant', x: 80, y: 33 },
    { t: 'Srnka', d: 'Pasie sa na tráve a listoch. Je plachá a rýchlo beží.', e: 'Srnka sa pasie.', ic: 'plant', x: 52, y: 60 },
    { t: 'Líška', d: 'Loví myši, zje aj plody. Má huňatý chvost.', e: 'Líška loví myši.', ic: 'star', x: 15, y: 75 },
    { t: 'Jež', d: 'V noci hľadá dážďovky a chrobáky. V zime spí.', e: 'Jež má pichliače.', ic: 'snow', x: 36, y: 83 },
    { t: 'Zajac', d: 'Skáče a žerie trávu a byliny.', e: 'Zajac skáče.', ic: 'plant', x: 68, y: 79 },
    { t: 'Myš', d: 'Malá a rýchla. Je potravou sovy aj líšky.', e: 'Myška.', ic: 'star', x: 88, y: 87, l: 2 }] },
  ttable: { a: 'Zviera', b: 'Čo je', rows: [[{ t: 'srnka' }, { t: 'tráva, listy' }], [{ t: 'veverička' }, { t: 'oriešky, semená' }], [{ t: 'jež' }, { t: 'dážďovky, chrobáky' }], [{ t: 'sova' }, { t: 'myši' }], [{ t: 'zajac', l: 2 }, { t: 'tráva, byliny', l: 2 }]] },
  cards: [{ q: 'Kto má pichliače?', a: 'Jež.' }, { q: 'Kto loví v noci a má veľké oči?', a: 'Sova.' }, { q: 'Kto zbiera oriešky na zimu?', a: 'Veverička.' }, { q: 'Kto má dlhé uši a skáče?', a: 'Zajac.' }, { q: 'Čo je líška?', a: 'Najmä myši, ale aj plody.', l: 2 }, { q: 'Prečo nekŕmime ježka mliekom?', a: 'Škodí mu.', l: 2 }],
  quiz: [{ q: 'Kto spí v zime zimným spánkom?', o: ['Jež', 'Srnka', 'Sova'], k: 0, w: 'Jež prespí zimu.' }, { q: 'Čo je veverička?', o: ['Oriešky', 'Myši', 'Trávu'], k: 0, w: 'Veverička má rada oriešky a semená.' }, { q: 'Kto letí?', o: ['Sova', 'Zajac', 'Líška'], k: 0, w: 'Sova je vták.' }, { q: 'Čo urobíš, keď nájdeš srnča v tráve?', o: ['Nechám ho tak', 'Zoberiem ho domov', 'Pohladkám ho'], k: 0, w: 'Mama je nablízku.', l: 2 }] } },

/* =============================== 7. AKO RASTIE RASTLINA =============================== */
{
 id: 'ms-rastlina', title: 'Ako rastie rastlina', aka: ['Klíčenie', 'Rast rastliny', 'Semienko', 'Sadíme fazuľu', 'Čo potrebuje rastlina'], subject: 'Materská škola', grade: 0, kind: 'proces', rec: 'scene',
 why: 'Obrázok ukáže cestu od semienka po kvet a to, čo rastlina potrebuje. Deti si ju potom samy vyskúšajú pri sadení.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['timeline', 'Keď s deťmi zoraďujete kroky rastu.'], ['cards', 'Na pozorovací denník.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Opíše podmienky zabezpečujúce klíčenie a rast rastliny.', `${CaP} · Rastliny`), S('Uvedie niektoré životné prejavy rastlín.', `${CaP} · Rastliny`)],
 method: { goals: ['Dieťa zoradí obrázky semienko, klíčok, rastlinka, kvet.', 'Dieťa povie, čo rastlina potrebuje: vodu, svetlo, teplo, zem.', 'Dieťa zasadí semienko a stará sa oň.'],
  plan: [['5 min', 'Čo je v semienku? Rozkrojte namočenú fazuľu.'], ['10 min', 'Obrázok rastu rastliny.'], ['10 min', 'Sadenie fazule do pohárov.'], ['5 min', 'Hra Nájdi obrázok, plán polievania.']],
  ask: ['Čo sa stane, keď rastlinu nepolejeme?', 'Prečo dávame kvetináč k oknu?'] },
 guide: { primer: 'Zo semienka vyrastie nová rastlina. Semienko potrebuje na klíčenie vodu, vzduch a teplo. Najprv z neho vyrastie korienok, ktorý ide dole, a potom klíček so stonkou a prvými lístkami, ktorý rastie hore. Na ďalší rast potrebuje rastlina okrem vody a vzduchu aj svetlo a živiny zo zeme. Rastlina rastie, prijíma vodu koreňmi, otáča sa za svetlom, kvitne a vytvára nové semená. Na pozorovanie sú vhodné fazuľa alebo hrach: namočené semienko položené na vlhkú vatu vyklíči za niekoľko dní a deti vidia korienok aj klíček.',
  steps: [
   { time: '5 min', do: 'Rozkrojte namočenú fazuľu a pozrite sa dovnútra.', say: 'Čo si myslíš, že je vo vnútri?', check: 'Deti vyslovia nápady.' },
   { time: '10 min', do: 'Na obrázku sledujte rast od semienka po kvet.', say: 'Čo rastline pomáha rásť?', check: 'Deti pomenujú vodu a slnko.' },
   { time: '10 min', do: 'Každé dieťa zasadí fazuľu do pohára s vlhkou vatou alebo zeminou.', check: 'Dieťa povie, kam pohár postaví a prečo.' },
   { time: '5 min', do: 'Hra Nájdi obrázok, dohodnite, kto bude polievať.', check: 'Dieťa zoradí štyri obrázky rastu.' }],
  traps: [['Rastline treba čo najviac vody.', 'Príliš veľa vody škodí, korene potrebujú aj vzduch.'], ['Semienko potrebuje na klíčenie slnko.', 'Na klíčenie stačí voda, vzduch a teplo. Svetlo potrebuje rastlinka potom.'], ['Rastliny nežijú, lebo sa nehýbu.', 'Rastliny žijú: rastú, pijú vodu, otáčajú sa za svetlom a kvitnú.']],
  qa: [['Prečo rastlina rastie hore?', 'Stonka rastie za svetlom, korienok smerom dole za vodou.'], ['Odkiaľ má rastlina potravu?', 'Pomocou svetla si v listoch vyrába cukor, zo zeme berie vodu a živiny.']] },
 forms: {
  pics: { groups: [G('Ako rastie', [P('semienko', 'semienko'), P('klíčok', 'klicok'), P('rastlinka', 'rastlinka'), P('kvet', 'kvet')]), G('Čo potrebuje', [P('voda', 'kanva'), P('slnko', 'slnko'), P('zem', 'zem')])] },
  scene: { svg: svg(K.sky('#d6eefb', '#fbf6e4', 'skra') + K.sun({ x: 1140, y: 70, s: .7 }) + `<rect y="420" width="1200" height="220" fill="#8d6e63"/><path d="M0 420q300 -12 600 0t600 -4V430H0z" fill="#7cb342"/>`
   + `<g fill="#a1887f">${[[120, 520], [400, 560], [700, 600], [1000, 520]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="6"/>`).join('')}</g>`
   + `<g transform="translate(170 490)"><ellipse rx="40" ry="26" fill="#c49a6c" stroke="#8d6748" stroke-width="3"/><ellipse cx="-10" cy="-8" rx="18" ry="8" fill="#e3c08c"/></g>`
   + `<g transform="translate(450 470)"><ellipse rx="34" ry="22" fill="#c49a6c" stroke="#8d6748" stroke-width="3"/><path d="M8 20q14 40 0 70" stroke="#f3e3c3" stroke-width="7" fill="none" stroke-linecap="round"/>${K.swing('<path d="M0 -20q-4 -40 4 -70" stroke="#7cb342" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M4 -90q-36 -20 -44 0q20 14 44 0zM4 -90q36 -24 44 -4q-20 14 -44 4z" fill="#8bc34a"/>', 0, 0, 3, 3)}</g>`
   + `<g transform="translate(730 420)"><path d="M0 0q-10 60 -30 90M0 0v110M0 0q14 60 34 84" stroke="#f3e3c3" stroke-width="7" fill="none" stroke-linecap="round"/>${K.swing('<path d="M0 0q-6 -110 0 -200" stroke="#689f38" stroke-width="12" fill="none"/><path d="M0 -80q-60 -40 -80 0q40 26 80 0zM0 -130q60 -40 80 0q-40 26 -80 0zM0 -180q-40 -30 -56 0q28 20 56 0z" fill="#7cb342"/>', 0, 0, 3, 3)}</g>`
   + `<g transform="translate(1010 420)"><path d="M0 0q-14 70 -46 110M0 0v130M0 0q20 70 50 100" stroke="#f3e3c3" stroke-width="7" fill="none" stroke-linecap="round"/>${K.swing('<path d="M0 0q-8 -150 0 -260" stroke="#558b2f" stroke-width="13" fill="none"/><path d="M0 -90q-70 -40 -96 0q50 30 96 0zM0 -150q70 -44 100 -4q-50 32 -100 4z" fill="#7cb342"/><g transform="translate(0 -280)">' + [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-26" rx="16" ry="26" fill="#e53935" transform="rotate(${a})"/>`).join('') + '<circle r="16" fill="#ffd54f"/></g>', 0, 0, 3, 3)}</g>`
   + `<g transform="translate(560 120) rotate(-20)">${pic('kanva', 0, 0, 160)}</g><g fill="#29b6f6">${[[640, 190], [660, 230], [630, 260], [650, 300]].map(([x, y], i) => `<path d="M${x} ${y}q8 14 0 18q-8 -4 0 -18z"><animateTransform attributeName="transform" type="translate" values="0 0;0 160" dur="1.6s" begin="${i * .4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" begin="${i * .4}s" repeatCount="indefinite"/></path>`).join('')}</g>`),
   points: [
    { t: 'Semienko', d: 'V zemi čaká semienko. Potrebuje vodu, vzduch a teplo.', e: 'Semienko v zemi.', ic: 'cell', x: 14, y: 88 },
    { t: 'Klíčok', d: 'Zo semienka vyrastie korienok dole a klíček hore.', e: 'Rastie klíček.', ic: 'plant', x: 38, y: 58 },
    { t: 'Rastlinka', d: 'Rastlinka má stonku a listy. Rastie za svetlom.', e: 'Rastlinka rastie.', ic: 'plant', x: 61, y: 33 },
    { t: 'Kvet', d: 'Rastlina rozkvitne a vytvorí nové semienka.', e: 'Rastlina kvitne.', ic: 'star', x: 84, y: 8 },
    { t: 'Voda', d: 'Rastlinu polievame, ale nie príliš.', e: 'Polievame.', ic: 'drop', x: 47, y: 8 },
    { t: 'Slnko', d: 'Svetlo a teplo rastline pomáhajú rásť.', e: 'Slnko svieti.', ic: 'sun', x: 95, y: 22, l: 2 }] },
  timeline: { note: 'Kroky rastu jednej rastliny.', events: [{ y: '1', t: 'Semienko', e: 'Semienko.', ic: 'cell' }, { y: '2', t: 'Klíčok', e: 'Klíček.', ic: 'plant' }, { y: '3', t: 'Rastlinka', e: 'Rastlinka.', ic: 'plant' }, { y: '4', t: 'Kvet', e: 'Kvet.', ic: 'star' }] },
  cards: [{ q: 'Čo potrebuje semienko, aby vyklíčilo?', a: 'Vodu, vzduch a teplo.' }, { q: 'Čo vyrastie zo semienka najskôr?', a: 'Korienok.' }, { q: 'Kam rastie stonka?', a: 'Hore, za svetlom.' }, { q: 'Čo potrebuje rastlinka, aby rástla?', a: 'Vodu, svetlo, teplo a zem.' }, { q: 'Čo sa stane, keď rastlinu nepolejeme?', a: 'Zvädne.', l: 2 }, { q: 'Čo vznikne z kvetu?', a: 'Plod so semienkami.', l: 2 }],
  quiz: [{ q: 'Čo vyrastie zo semienka?', o: ['Rastlina', 'Kameň', 'Vtáčik'], k: 0, w: 'Zo semienka rastie rastlina.' }, { q: 'Čím polievame?', o: ['Kanvou', 'Lopatou', 'Hrebeňom'], k: 0, w: 'Kanva je na vodu.' }, { q: 'Čo rastlina potrebuje?', o: ['Vodu a svetlo', 'Tmu a sucho', 'Sneh'], k: 0, w: 'Bez vody a svetla neprežije.' }, { q: 'Čo je správne poradie?', o: ['semienko, klíček, rastlinka, kvet', 'kvet, semienko, klíček', 'rastlinka, semienko, kvet'], k: 0, w: 'Najprv semienko, nakoniec kvet.', l: 2 }] } },

/* =============================== 8. VEĽKÝ A MALÝ =============================== */
{
 id: 'ms-velkost', title: 'Veľký a malý, dlhý a krátky', aka: ['Porovnávanie', 'Veľkosť', 'Dlhý a krátky', 'Vysoký a nízky', 'Zoradenie podľa veľkosti'], subject: 'Materská škola', grade: 0, kind: 'porovnanie', rec: 'scene',
 why: 'Žirafa a zajac, slon a myš: na obrázku deti porovnávajú veľkosti, ktoré im utkvejú, a potom ich hľadajú v triede.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['ttable', 'Keď dávate do dvojíc opačné slová.'], ['cards', 'Na úlohy s predmetmi v triede.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Odhadom aj meraním porovná dva predmety podľa veľkosti určeného rozmeru (dĺžka, výška, šírka, hrúbka).', `${MAT} · Geometria a meranie`), S('Pri usporiadaní 3 predmetov určí predmet s najväčším zvoleným rozmerom.', `${MAT} · Geometria a meranie`), S('Usporiada podľa veľkosti určeného rozmeru 3 až 4 predmety.', `${MAT} · Geometria a meranie`)],
 method: { goals: ['Dieťa porovná dva predmety a povie, ktorý je väčší, dlhší alebo vyšší.', 'Dieťa zo troch predmetov vyberie najväčší.', 'Dieťa zoradí tri až štyri predmety od najmenšieho po najväčší.'],
  plan: [['5 min', 'Kto je v triede vyšší? Postavte sa chrbtom k sebe.'], ['10 min', 'Obrázok zvierat a predmetov.'], ['10 min', 'Zoraďovanie ceruziek, kociek a stuh.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Ako zistíme, ktorá stuha je dlhšia?', 'Kto je najvyšší z troch veží?'] },
 guide: { primer: 'Pri porovnávaní vždy povieme, čo porovnávame: dĺžku (dlhý, krátky), výšku (vysoký, nízky), šírku (široký, úzky), hrúbku (hrubý, tenký) alebo celkovú veľkosť (veľký, malý). Dve ceruzky porovnáme tak, že ich priložíme vedľa seba a začiatky zarovnáme. Pri troch predmetoch už používame slová najmenší, stredný, najväčší. Zoraďovanie od najmenšieho po najväčší je základ merania. Deti môžu merať aj krokmi, dlaňami alebo kockami a výsledok spočítať. To isté zviera môže byť raz veľké a raz malé, podľa toho, s kým ho porovnávame: pes je veľký oproti myši, ale malý oproti slonovi.',
  steps: [
   { time: '5 min', do: 'Dve deti sa postavia chrbtom k sebe.', say: 'Kto je vyšší? Ako to vieme?', check: 'Deti použijú slová vyšší a nižší.' },
   { time: '10 min', do: 'Na obrázku porovnávajte slona a myš, žirafu a zajaca, dlhú a krátku ceruzku.', check: 'Dieťa povie správne opačné slovo.' },
   { time: '10 min', do: 'Deti zoraďujú ceruzky, kocky a stuhy. Ceruzky zarovnajte na jednom konci.', say: 'Ktorá je najdlhšia?', check: 'Dieťa zoradí tri predmety.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde veľkú a malú loptu.' }],
  traps: [['Dlhšia ceruzka je tá, ktorá viac trčí.', 'Ceruzky musíme pri porovnávaní zarovnať na začiatku.'], ['Veľký znamená vždy vysoký.', 'Had môže byť dlhý, ale nízky. Povedzme, čo porovnávame.'], ['Pes je veľký.', 'Záleží, s čím ho porovnávame.']],
  qa: [['Čo je najvyššie zviera?', 'Žirafa.'], ['Čo je najväčšie zviera na súši?', 'Slon.']] },
 forms: {
  pics: { groups: [G('Veľký a malý', [P('veľká lopta', 'velka_lopta'), P('malá lopta', 'mala_lopta')]), G('Dlhý a krátky', [P('dlhá ceruzka', 'dlha_ceruzka'), P('krátka ceruzka', 'kratka_ceruzka')]), G('Vysoký a nízky', [P('vysoký strom', 'vysoky_strom'), P('nízky ker', 'nizky_ker'), P('tri veže', 'veze', 2)])] },
  scene: { svg: svg(K.sky('#c9e8fa', '#f2faea', 'skve') + K.cloud({ x: 600, y: 80, s: .7 }) + `<path d="M0 470q300 -30 600 0t600 -10V640H0z" fill="#a5d67a"/>`
   + K.giraffe({ x: 170, y: 580, s: 1.8 }) + K.bob(K.rabbit({ x: 340, y: 580, s: .9 }), -10, .8)
   + K.elephant({ x: 560, y: 560, s: 1.1 }) + K.mouse({ x: 720, y: 580, s: .8 })
   + (((y, len) => `<rect x="820" y="${y}" width="14" height="30" fill="#f48fb1" stroke="#37474f" stroke-width="3"/><rect x="834" y="${y}" width="${len - 40}" height="30" fill="#fdd835" stroke="#37474f" stroke-width="3"/><path d="M${794 + len} ${y}l40 15l-40 15z" fill="#ffe0b2" stroke="#37474f" stroke-width="3"/><path d="M${822 + len} ${y + 10}l12 5l-12 5z" fill="#37474f"/>`)(470, 300) + ((y, len) => `<rect x="820" y="${y}" width="14" height="30" fill="#f48fb1" stroke="#37474f" stroke-width="3"/><rect x="834" y="${y}" width="${len - 40}" height="30" fill="#fdd835" stroke="#37474f" stroke-width="3"/><path d="M${794 + len} ${y}l40 15l-40 15z" fill="#ffe0b2" stroke="#37474f" stroke-width="3"/><path d="M${822 + len} ${y + 10}l12 5l-12 5z" fill="#37474f"/>`)(540, 140)) + `<path d="M818 450V590" stroke="#e53935" stroke-width="3" stroke-dasharray="8 6"/>`
   + `<g transform="translate(860 330)">${['#e53935', '#1e88e5', '#43a047'].map((c, i) => `<rect x="${i * 70}" y="${-40 - i * 50}" width="56" height="${40 + i * 50}" fill="${c}" stroke="#37474f" stroke-width="3"/>`).join('')}</g>`),
   points: [
    { t: 'Vysoká žirafa', d: 'Žirafa je veľmi vysoká, dosiahne na listy stromov.', e: 'Žirafa je vysoká.', ic: 'star', x: 14, y: 30 },
    { t: 'Nízky zajac', d: 'Zajac je oproti žirafe nízky.', e: 'Zajac je nízky.', ic: 'plant', x: 28, y: 78 },
    { t: 'Veľký slon', d: 'Slon je veľký a ťažký.', e: 'Slon je veľký.', ic: 'star', x: 47, y: 57 },
    { t: 'Malá myš', d: 'Myš je malá. Oproti slonovi veľmi malá.', e: 'Myš je malá.', ic: 'cell', x: 61, y: 83 },
    { t: 'Dlhá a krátka ceruzka', d: 'Ceruzky porovnáme, keď ich zarovnáme na jednom konci.', e: 'Dlhá a krátka.', ic: 'book', x: 80, y: 95 },
    { t: 'Tri veže', d: 'Zoradíme ich od najnižšej po najvyššiu.', e: 'Nízka, stredná, vysoká.', ic: 'castle', x: 80, y: 18, l: 2 }] },
  ttable: { a: 'Veľa', b: 'Málo', rows: [[{ t: 'veľký' }, { t: 'malý' }], [{ t: 'dlhý' }, { t: 'krátky' }], [{ t: 'vysoký' }, { t: 'nízky' }], [{ t: 'široký', l: 2 }, { t: 'úzky', l: 2 }], [{ t: 'hrubý', l: 2 }, { t: 'tenký', l: 2 }]] },
  cards: [{ q: 'Kto je vyšší, žirafa alebo zajac?', a: 'Žirafa.' }, { q: 'Čo je opak slova dlhý?', a: 'Krátky.' }, { q: 'Nájdi v triede niečo veľké a niečo malé.', a: 'Napríklad skriňa a gombík.' }, { q: 'Ako porovnáme dve ceruzky?', a: 'Priložíme ich vedľa seba a zarovnáme začiatky.' }, { q: 'Zoraď tri kocky od najmenšej.', a: 'Najmenšia, stredná, najväčšia.', l: 2 }, { q: 'Koľko krokov meria trieda?', a: 'Deti odkrokujú a spočítajú.', l: 2 }],
  quiz: [{ q: 'Kto je menší?', o: ['Myš', 'Slon', 'Žirafa'], k: 0, w: 'Myš je malá.' }, { q: 'Čo je opak slova vysoký?', o: ['Nízky', 'Dlhý', 'Široký'], k: 0, w: 'Vysoký a nízky.' }, { q: 'Ktorá ceruzka je dlhšia, keď sú zarovnané?', o: ['Tá, ktorá končí ďalej', 'Tá, ktorá je hore', 'Tá, ktorá je červená'], k: 0, w: 'Porovnávame konce pri zarovnaných začiatkoch.' }, { q: 'Ktorá veža je najvyššia?', o: ['Zelená', 'Červená', 'Modrá'], k: 0, w: 'Pozri na obrázok s vežami.', l: 2 }] } },

/* =============================== 9. HLÁSKY A RÝMY =============================== */
{
 id: 'ms-hlasky', title: 'Prvá hláska a rýmy', aka: ['Hlásky', 'Prvá hláska', 'Rýmy', 'Slabiky', 'Hry so slovami'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'pics',
 why: 'Pri hrách so zvukmi slov je najdôležitejšie počúvať. Aplikácia slovo prečíta, dieťa povie prvú hlásku a vytlieska slabiky.',
 alts: [['scene', 'Obrázková tabuľa so slovami na tlieskanie.'], ['cards', 'Na hry so slovami.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Vyčlení začiatočnú hlásku slova.', `${JaK} · Fonologické uvedomovanie`), S('Rozčlení zvolené slová na slabiky.', `${JaK} · Fonologické uvedomovanie`), S('Rozhodne, či sa dve slová rýmujú.', `${JaK} · Fonologické uvedomovanie`)],
 method: { goals: ['Dieťa povie prvú hlásku slova.', 'Dieťa vytlieska slabiky slova.', 'Dieťa rozhodne, či sa dve slová rýmujú.'],
  plan: [['5 min', 'Riekanka a tlieskanie slabík.'], ['10 min', 'Obrázky: prvá hláska.'], ['10 min', 'Rýmy: rak, mak, vlak.'], ['5 min', 'Hra Nájdi obrázok: nájdi slovo na A.']],
  ask: ['Na akú hlásku sa začína tvoje meno?', 'Čo sa rýmuje s mak?'] },
 guide: { primer: 'Hláska je zvuk, z ktorého sa skladá slovo. Pri prvej hláske počúvame začiatok slova: auto sa začína na a, mama na m, lopta na l. Hlásku vyslovujeme krátko, nie názvom písmena (m, nie em). Slabiky sú časti slova, ktoré vytlieskame: lop-ta má dve slabiky, auto au-to tiež dve, rak jednu. Rým znamená, že slová znejú na konci rovnako: rak, mak, vlak. Deti v materskej škole písmená ešte nemusia poznať, ide o počúvanie. Pri hrách hovorte pomaly a zreteľne a hlásku na začiatku slova mierne predĺžte (mmmama). Pozor na slová, ktoré sa začínajú dvojhláskou alebo dz, dž, ch: tie radšej vynechajte.',
  steps: [
   { time: '5 min', do: 'Riekanka s tlieskaním po slabikách.', check: 'Deti tlieskajú do rytmu.' },
   { time: '10 min', do: 'Aplikácia prečíta slovo pri obrázku, deti povedia prvú hlásku.', say: 'Aaauto. Na čo sa začína?', check: 'Dieťa povie správnu hlásku pri troch slovách.' },
   { time: '10 min', do: 'Rýmy: rak, mak, vlak. Potom pridajte slovo, ktoré sa nerýmuje.', say: 'Rýmuje sa rak a lopta?', check: 'Dieťa rozhodne pri dvoch dvojiciach.' },
   { time: '5 min', do: 'Hra Nájdi obrázok: aplikácia povie slovo, dieťa nájde obrázok a povie prvú hlásku.', check: 'Dieťa nájde a povie hlásku.' }],
  traps: [['Prvá hláska slova mama je „em“.', 'Hláska je zvuk m, nie názov písmena.'], ['Rým je, keď sa slová začínajú rovnako.', 'Rým je, keď znejú rovnako na konci: rak, mak.'], ['Dlhé slovo má veľa písmen, preto veľa slabík.', 'Slabiky tlieskame podľa toho, ako slovo znie.']],
  qa: [['Čo ak dieťa hlásku nepočuje?', 'Predĺžte ju (sssslnko) a nechajte dieťa pozerať na vaše ústa. Ak ťažkosti pretrvávajú, poraďte sa s logopédom.'], ['Treba deti učiť písmená?', 'V materskej škole ide najmä o počúvanie zvukov slov. Písmená prídu v škole.']] },
 forms: {
  pics: { groups: [G('Na akú hlásku sa začína?', [P('auto', 'auto'), P('mama', 'mama'), P('lopta', 'lopta'), P('slnko', 'slnko'), P('ryba', 'ryba'), P('jablko', 'jablko')]), G('Rýmuje sa', [P('rak', 'rak'), P('mak', 'mak'), P('vlak', 'vlak')]), G('Nerýmuje sa', [P('mačka', 'macka'), P('oblak', 'oblak', 2)], 2)] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#2e6b4a"/><rect x="20" y="20" width="1160" height="600" rx="16" fill="none" stroke="#8d6e63" stroke-width="24"/>`
   + [['auto', 170, 220], ['mama', 420, 220], ['lopta', 670, 220], ['slnko', 920, 220], ['rak', 300, 470], ['mak', 600, 470], ['vlak', 900, 470]].map(([k, x, y], i) => `<rect x="${x - 95}" y="${y - 95}" width="190" height="190" rx="18" fill="#fff"/>${K.bob(pic(k, x, y, 160), -6, 2, i * .3)}`).join('')
   + `<path d="M380 470h70M680 470h70" stroke="#fff59d" stroke-width="6" stroke-dasharray="10 10"><animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite"/></path>`),
   points: [
    { t: 'auto: A', d: 'Aaauto sa začína na a. Au-to: dve slabiky.', e: 'Auto. A.', ic: 'star', x: 14, y: 5 },
    { t: 'mama: M', d: 'Mmmama sa začína na m. Ma-ma: dve slabiky.', e: 'Mama. M.', ic: 'people', x: 35, y: 5 },
    { t: 'lopta: L', d: 'Llllopta sa začína na l. Lop-ta: dve slabiky.', e: 'Lopta. L.', ic: 'sun', x: 56, y: 5 },
    { t: 'slnko: S', d: 'Sssslnko sa začína na s. Sln-ko: dve slabiky.', e: 'Slnko. S.', ic: 'sun', x: 77, y: 5 },
    { t: 'rak, mak, vlak', d: 'Tieto slová sa rýmujú, na konci znejú rovnako: -ak.', e: 'Rak, mak, vlak sa rýmujú.', ic: 'star', x: 50, y: 95 }] },
  cards: [{ q: 'Na akú hlásku sa začína auto?', a: 'Na a.' }, { q: 'Na akú hlásku sa začína mama?', a: 'Na m.' }, { q: 'Vytlieskaj slovo lopta.', a: 'Lop-ta, dve tlesknutia.' }, { q: 'Rýmuje sa rak a mak?', a: 'Áno.' }, { q: 'Rýmuje sa vlak a mačka?', a: 'Nie.', l: 2 }, { q: 'Vymysli slovo, ktoré sa rýmuje s myš.', a: 'Napríklad kryš, výš (aj vymyslené slovo je v poriadku).', l: 2 }],
  quiz: [{ q: 'Na akú hlásku sa začína slnko?', o: ['S', 'L', 'K'], k: 0, w: 'Sssslnko.' }, { q: 'Čo sa rýmuje s rak?', o: ['Mak', 'Auto', 'Mama'], k: 0, w: 'Rak a mak znejú na konci rovnako.' }, { q: 'Koľko slabík má mama?', o: ['Dve', 'Jednu', 'Štyri'], k: 0, w: 'Ma-ma.' }, { q: 'Ktoré slovo sa začína na r?', o: ['Ryba', 'Lopta', 'Jablko'], k: 0, w: 'Rrryba.', l: 2 }] } },

/* =============================== 10. VODA OKOLO NÁS =============================== */
{
 id: 'ms-voda', title: 'Voda okolo nás', aka: ['Voda', 'Kde je voda', 'Dážď, rieka, more', 'Ľad a para', 'Voda pre život'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'V krajine na obrázku je voda v oblaku, v rieke, v rybníku aj v snehu na horách. Deti ju hľadajú a skúšajú, ako sa mení.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na pokusy s ľadom a vodou.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Uvedie príklady, kde sa v prírode nachádza voda.', `${CaP} · Neživá príroda`), S('Pozná význam vody pre rastliny, živočíchy a človeka.', `${CaP} · Neživá príroda`), S('Opíše vybrané prírodné javy a podmienky zmeny ich fungovania na základe vlastného pozorovania a skúmania (svetlo a tiene, teplo a horenie, topenie a tuhnutie, vyparovanie, rozpúšťanie, zvuk, sila a pohyb).', `${CaP} · Prírodné javy`)],
 method: { goals: ['Dieťa vymenuje tri miesta, kde je v prírode voda.', 'Dieťa povie, prečo vodu potrebujú rastliny, zvieratá a ľudia.', 'Dieťa opíše, čo sa stane s ľadom v teple.'],
  plan: [['5 min', 'Kde všade si dnes videl vodu?'], ['10 min', 'Krajina na obrázku: kde je voda.'], ['10 min', 'Pokus: ľad v teplej miske, para nad čajom (učiteľka).'], ['5 min', 'Hra Nájdi obrázok, šetríme vodou.']],
  ask: ['Kam zmizne mláka po daždi?', 'Čo by sa stalo, keby nepršalo?'] },
 guide: { primer: 'Voda je v prírode všade: v oblakoch, v daždi a snehu, v potokoch, riekach, rybníkoch, jazerách aj v mori. Je aj pod zemou, odkiaľ ju čerpáme do vodovodu. Voda môže byť kvapalná (dážď, rieka), tuhá (ľad, sneh) a ako para, ktorú nevidíme. Ľad sa v teple topí na vodu a voda v mraze zamrzne. Z mláky sa voda pomaly vyparí, z hrnca s horúcou vodou stúpa para. Vodu potrebujú rastliny, zvieratá aj ľudia, bez nej by nemohli žiť. Pijeme čistú vodu, s vodou šetríme a do riek nehádžeme odpadky. Pokusy s horúcou vodou robí vždy učiteľka.',
  steps: [
   { time: '5 min', do: 'Rozhovor: kde sme dnes videli vodu?', check: 'Deti uvedú aspoň dva príklady.' },
   { time: '10 min', do: 'Hľadajte vodu na obrázku: oblak, rieka, rybník, sneh na horách.', say: 'Kto tu pije vodu?', check: 'Dieťa ukáže vodu a zviera, ktoré pije.' },
   { time: '10 min', do: 'Pokus: kocky ľadu v miske, sledujte, ako sa topia. Učiteľka ukáže paru nad teplým čajom.', say: 'Kam zmizol ľad?', check: 'Dieťa povie, že sa roztopil na vodu.' },
   { time: '5 min', do: 'Hra Nájdi obrázok a rozhovor o šetrení vodou.', check: 'Dieťa povie jeden spôsob šetrenia vodou.' }],
  traps: [['Sneh a ľad nie sú voda.', 'Sú to zamrznutá voda, v teple sa roztopia.'], ['Voda z mláky sa vsiakla celá do zeme.', 'Časť vsiakne a časť sa vyparí do vzduchu.'], ['Vody je dosť, netreba šetriť.', 'Čistej vody na pitie nie je nekonečne veľa, šetríme ňou.']],
  qa: [['Prečo je more slané?', 'Rieky do neho po veľmi dlhý čas prinášajú rozpustené soli z hornín a voda sa vyparuje, soľ ostáva.'], ['Prečo ľad pláva?', 'Ľad je ľahší ako rovnako veľa vody.']] },
 forms: {
  pics: { groups: [G('Kde je voda', [P('dážď', 'dazd'), P('rieka', 'rieka'), P('more', 'more'), P('sneh', 'sneh')]), G('Voda sa mení', [P('ľad', 'lad'), P('kvapka', 'kvapka'), P('para', 'para')]), G('Voda pre život', [P('pohár vody', 'pohar'), P('polievanie', 'kanva')], 2)] },
  scene: { svg: svg(K.sky('#bfe3f7', '#eef8ff', 'skvo') + `<path d="M760 330L960 90L1160 330z" fill="#90a4ae"/><path d="M890 175L960 90L1030 175l-25 -10l-20 18l-25 -20l-25 22z" fill="#fff"/>`
   + K.cloud({ x: 280, y: 110, s: 1.1, color: '#90a4ae' }) + `<g stroke="#1e88e5" stroke-width="4" stroke-linecap="round">${[200, 240, 280, 320, 360].map((x, i) => `<path d="M${x} 150l-6 18"><animateTransform attributeName="transform" type="translate" values="0 0;-14 150" dur="1s" begin="${i * .2}s" repeatCount="indefinite"/></path>`).join('')}</g>`
   + `<path d="M0 340q300 -30 600 0t600 -10V640H0z" fill="#9ccc65"/><path d="M980 330q-40 80 -160 120t-260 80t-340 110h140q200 -60 330 -100t240 -110t110 -100z" fill="#42a5f5"/><path d="M900 380q-60 60 -200 100" stroke="#bbdefb" stroke-width="4" fill="none" stroke-dasharray="30 20"><animate attributeName="stroke-dashoffset" values="50;0" dur="1.5s" repeatCount="indefinite"/></path>`
   + `<ellipse cx="200" cy="470" rx="160" ry="50" fill="#29b6f6"/>` + K.waterLily({ x: 170, y: 470, s: .7, flower: true }) + K.cattail({ x: 340, y: 470, h: 120 })
   + K.deer({ x: 1000, y: 470, s: .9, flip: true }) + K.tree({ x: 520, y: 420, s: .9 }) + K.flower({ x: 620, y: 560, h: 50, color: '#ec407a' }) + K.bob(K.fish({ x: 210, y: 480, s: .6 }), -4, 1.2)),
   points: [
    { t: 'Dážď', d: 'Z oblaku padá voda ako dážď.', e: 'Prší.', ic: 'rain', x: 23, y: 8 },
    { t: 'Sneh na horách', d: 'Na vysokých horách je voda zamrznutá ako sneh a ľad.', e: 'Sneh je zamrznutá voda.', ic: 'snow', x: 80, y: 10 },
    { t: 'Rieka', d: 'Rieka tečie z hôr dole a nesie vodu.', e: 'Rieka tečie.', ic: 'river', x: 60, y: 74 },
    { t: 'Rybník', d: 'V rybníku žijú ryby a rastú rastliny.', e: 'V rybníku sú ryby.', ic: 'drop', x: 17, y: 88 },
    { t: 'Srnka pije', d: 'Zvieratá potrebujú piť vodu.', e: 'Srnka pije vodu.', ic: 'plant', x: 84, y: 62 },
    { t: 'Strom', d: 'Rastliny pijú vodu koreňmi.', e: 'Strom pije koreňmi.', ic: 'plant', x: 43, y: 38, l: 2 }] },
  cards: [{ q: 'Kde je voda v prírode?', a: 'V daždi, rieke, rybníku, mori, v snehu.' }, { q: 'Čo sa stane s ľadom v teple?', a: 'Roztopí sa na vodu.' }, { q: 'Kto potrebuje vodu?', a: 'Rastliny, zvieratá aj ľudia.' }, { q: 'Čo stúpa z horúceho čaju?', a: 'Para.' }, { q: 'Kam zmizne mláka?', a: 'Časť vsiakne a časť sa vyparí.', l: 2 }, { q: 'Ako môžeme šetriť vodou?', a: 'Zatvoríme kohútik pri umývaní zubov.', l: 2 }],
  quiz: [{ q: 'Čo je zamrznutá voda?', o: ['Ľad', 'Piesok', 'Vietor'], k: 0, w: 'Ľad je zamrznutá voda.' }, { q: 'Čo padá z oblakov?', o: ['Dážď', 'Listy', 'Kamene'], k: 0, w: 'Z oblakov prší.' }, { q: 'Kto potrebuje vodu?', o: ['Všetci živí tvorovia', 'Len ryby', 'Nikto'], k: 0, w: 'Bez vody nemožno žiť.' }, { q: 'Čo sa stane s vodou v mraze?', o: ['Zamrzne', 'Zohreje sa', 'Zmení sa na piesok'], k: 0, w: 'Z vody bude ľad.', l: 2 }] } },
];
