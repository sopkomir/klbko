// Materská škola – tretia dávka (10 tém, 2. 12.), väčšina so zvukmi. Štandardy: ŠVP pre predprimárne vzdelávanie v MŠ (2016),
// doslovné znenie prevzaté z tém prvej a druhej dávky, ktoré boli overené voči PDF.
import { OBR } from './obrazky-ms.mjs';
import { OBR2 } from './obrazky-ms-2.mjs';
import { OBR3 } from './obrazky-ms-3.mjs';
import K from './kresby.mjs';
const ALL = { ...OBR, ...OBR2, ...OBR3 };
const P = (t, k, l) => { if (!ALL[k]) throw new Error('chýba obrázok ' + k); return l ? { t, svg: ALL[k], l } : { t, svg: ALL[k] }; };
const G = (t, items, l) => (l ? { t, items, l } : { t, items });
const CaP = 'Človek a príroda', CaS = 'Človek a spoločnosť', CSP = 'Človek a svet práce', ZaP = 'Zdravie a pohyb', UaK = 'Umenie a kultúra', JaK = 'Jazyk a komunikácia';
const S = (t, where) => ({ t, where, kind: 'výkonový štandard' });
const ono = t => 'ono:' + t;
const svg = inner => `<svg viewBox="0 0 1200 640" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
// obrázok 100×100 vložený do scény so stredom x, y a veľkosťou px
const pic = (k, x, y, px) => { const s = px / 100; return `<g transform="translate(${x - px / 2} ${y - px / 2}) scale(${s})">${ALL[k].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`; };
const bob = (inner, dy = -6, dur = 2, begin = 0) => `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${inner}</g>`;
const swing = (inner, cx, cy, a = 8, dur = 1.4) => `<g><animateTransform attributeName="transform" type="rotate" values="${-a} ${cx} ${cy};${a} ${cx} ${cy};${-a} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>${inner}</g>`;
const flash = (x, y, c, d = 0) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur=".7s" begin="${d}s" repeatCount="indefinite"/></circle>`;
const waves = (x, y, c, d = 0) => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round">${[0, 1, 2].map(i => `<path d="M${x + i * 14} ${y - 14 - i * 6}q${10 + i * 4} ${14 + i * 6} 0 ${28 + i * 12}"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="${d + i * 0.2}s" repeatCount="indefinite"/></path>`).join('')}</g>`;
const floor = (y, c) => `<rect y="${y}" width="1200" height="${640 - y}" fill="${c}"/>`;
const rain = (x0, x1, y0, y1) => Array.from({ length: 18 }, (_, i) => { const x = x0 + (i * 53) % (x1 - x0), d = (0.7 + (i % 4) * 0.12).toFixed(2); return `<path d="M${x} ${y0}l-6 20" stroke="#42a5f5" stroke-width="4" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;-12 ${y1 - y0}" dur="${d}s" begin="${(i * 0.07).toFixed(2)}s" repeatCount="indefinite"/></path>`; }).join('');

export default [
/* =============================== 1. ZVUKY OKOLO NÁS =============================== */
{
 id: 'ms-zvuky', title: 'Zvuky okolo nás', aka: ['Zvuky', 'Čo počujem', 'Počúvanie', 'Zvuky doma a vonku', 'Sluch'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'pics',
 why: 'Deti ťuknú na obrázok a počujú, ako znie budík, telefón, dážď alebo auto. Potom hádajú zvuky so zatvorenými očami.',
 alts: [['scene', 'Izba a ulica so zvukmi na jednom obrázku.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Opíše vybrané prírodné javy a podmienky zmeny ich fungovania na základe vlastného pozorovania a skúmania (svetlo a tiene, teplo a horenie, topenie a tuhnutie, vyparovanie, rozpúšťanie, zvuk, sila a pohyb).', `${CaP} · Prírodné javy`), S('Pozná nebezpečenstvá súvisiace s cestnou premávkou.', `${CaS} · Dopravná výchova`)],
 snd: { budík: 'budik', hodiny: 'hodiny', telefón: 'telefon', zvonček: 'zvoncekdvere', 'tečie voda': 'voda', auto: 'auto', dážď: 'dazd', vtáčik: 'vtak', pes: ono('Haf, haf!'), vietor: 'vietor', Budík: 'budik', Hodiny: 'hodiny', Telefón: 'telefon', 'Tečie voda': 'voda', Auto: 'auto', Vtáčik: 'vtak', Dážď: 'dazd' },
 method: { goals: ['Dieťa rozpozná podľa zvuku päť vecí z domu a z ulice.', 'Dieťa opíše zvuk slovami: hlasný, tichý, krátky, dlhý.', 'Dieťa vie, že auto počujeme skôr, než ho uvidíme, a na ulici počúva.'],
  plan: [['5 min', 'Chvíľa ticha: čo počujeme v triede?'], ['10 min', 'Obrázky so zvukmi: ťuknem a počúvam.'], ['10 min', 'Hra: zatvorené oči, hádame zvuk.'], ['5 min', 'Na ulici počúvame: auto, zvonček bicykla.']],
  ask: ['Ktorý zvuk ťa ráno budí?', 'Prečo je dobré na ulici počúvať?'] },
 guide: { primer: 'Okolo nás je stále veľa zvukov. Niektoré nás na niečo upozorňujú: budík, že treba vstávať, zvonček pri dverách, že prišla návšteva, auto, že ide po ceste. Iné len počujeme, napríklad dážď, vietor alebo spev vtákov. Zvuky môžu byť hlasné a tiché, krátke a dlhé, vysoké a nízke. Deti sa učia zvuk najprv sústredene počúvať a potom ho opísať slovami. Na ulici je sluch dôležitý pre bezpečnosť: auto často počujeme skôr, ako ho uvidíme, preto pri prechádzaní cez cestu nemáme slúchadlá a nekričíme. Zvuky v aplikácii sú zjednodušené, porovnajte ich so skutočnými zvukmi v triede a vonku.',
  steps: [
   { time: '5 min', do: 'Minúta ticha so zatvorenými očami. Potom deti povedia, čo počuli.', say: 'Čo bolo najtichšie? Čo najhlasnejšie?', check: 'Dieťa pomenuje aspoň dva zvuky z triedy.' },
   { time: '10 min', do: 'Ťukajte na obrázky a počúvajte zvuky. Deti ich napodobnia hlasom.', say: 'Je to hlasný, alebo tichý zvuk?', check: 'Dieťa priradí zvuk k obrázku.' },
   { time: '10 min', do: 'Hra Nájdi obrázok so zvukom: pustite zvuk, deti ukážu obrázok.', check: 'Dieťa uhádne tri zvuky.' },
   { time: '5 min', do: 'Rozhovor o ulici: prečo počúvame, keď prechádzame cez cestu.', check: 'Dieťa povie, že sa pozrie a počúva.' }],
  traps: [['Keď auto nevidím, nič nejde.', 'Auto môže byť za zákrutou alebo za stromom. Najprv počúvam aj sa pozerám.'], ['Hlasný zvuk je vždy zlý.', 'Hlasné zvuky nás často upozorňujú, napríklad budík alebo zvonček. Veľmi hlasné zvuky ale ušiam škodia.'], ['Ticho znamená, že nič nepočujem.', 'Aj v tichu počujeme drobné zvuky: dych, tikanie hodín.']],
  qa: [['Prečo si deti zakrývajú uši?', 'Hlasný zvuk je nepríjemný a môže ušiam škodiť. Zakryť si uši je správne.'], ['Ako hrať hru na zvuky?', 'Za paravánom urobte zvuk (zvonček, tečúca voda, krčenie papiera), deti hádajú.']] },
 forms: {
  pics: { groups: [G('Doma', [P('budík', 'budik'), P('hodiny', 'hodiny'), P('telefón', 'telefon'), P('zvonček', 'zvoncek_dvere'), P('tečie voda', 'kohutik')]), G('Vonku', [P('auto', 'auto'), P('dážď', 'dazd'), P('vtáčik', 'vtacik'), P('pes', 'pes'), P('vietor', 'vietor', 2)])] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#fff3e0"/>${floor(500, '#d7ccc8')}<rect x="640" y="60" width="500" height="360" rx="10" fill="#bbdefb" stroke="#8d6e63" stroke-width="16"/><rect x="648" y="290" width="484" height="122" fill="#a5d6a7"/><rect x="648" y="350" width="484" height="62" fill="#90a4ae"/><path d="M648 380h484" stroke="#fff" stroke-width="5" stroke-dasharray="30 24"/><path d="M890 68v344" stroke="#8d6e63" stroke-width="10"/>`
    + `<defs><clipPath id="zvOkno"><rect x="648" y="68" width="484" height="344"/></clipPath></defs><g clip-path="url(#zvOkno)"><g><animateTransform attributeName="transform" type="translate" values="-160 0;560 0" dur="7s" repeatCount="indefinite"/>${pic('auto', 700, 352, 110)}</g></g><path d="M890 68v344" stroke="#8d6e63" stroke-width="10"/>` + `<path d="M760 290v-80" stroke="#6d4c41" stroke-width="12"/><circle cx="760" cy="190" r="50" fill="#66bb6a"/>` + bob(pic('vtacik', 790, 168, 60), -4, .8) + waves(820, 160, '#ef6c00')
    + K.cloud({ x: 1030, y: 120, s: 1, color: '#90a4ae' }) + rain(960, 1110, 140, 280)
    + `<rect x="40" y="380" width="520" height="24" rx="4" fill="#8d6e63"/><rect x="60" y="404" width="20" height="96" fill="#6d4c41"/><rect x="520" y="404" width="20" height="96" fill="#6d4c41"/>`
    + pic('hodiny', 200, 160, 150) + `<g><animateTransform attributeName="transform" type="rotate" values="0 200 160;360 200 160" dur="12s" repeatCount="indefinite"/><path d="M200 160v-48" stroke="#e53935" stroke-width="3" stroke-linecap="round"/></g>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-6 140 330;6 140 330;-6 140 330" dur=".2s" repeatCount="indefinite"/>${pic('budik', 140, 330, 100)}</g>` + waves(195, 320, '#e53935')
    + bob(pic('telefon', 330, 330, 100), -3, .25) + waves(380, 320, '#ef6c00', .3)
    + `<rect x="420" y="250" width="200" height="130" rx="8" fill="#eceff1" stroke="#90a4ae" stroke-width="4"/>` + pic('kohutik', 520, 300, 110)),
   points: [
    { t: 'Hodiny', d: 'Tikajú: tik, tak. Ukazujú, koľko je hodín.', e: 'Hodiny tikajú.', ic: 'star', x: 24, y: 14 },
    { t: 'Budík', d: 'Zvoní ráno, keď treba vstávať.', e: 'Budík zvoní.', ic: 'bolt', x: 11, y: 65 },
    { t: 'Telefón', d: 'Zazvoní, keď nám niekto volá.', e: 'Telefón zvoní.', ic: 'bolt', x: 28, y: 67 },
    { t: 'Tečie voda', d: 'Šumí, keď otvoríme kohútik. Vodou šetríme, kohútik zatvoríme.', e: 'Voda šumí.', ic: 'drop', x: 43, y: 35 },
    { t: 'Auto', d: 'Auto počujeme skôr, ako ho vidíme. Na ulici počúvame.', e: 'Auto ide.', ic: 'map', x: 70, y: 66 },
    { t: 'Vtáčik', d: 'Spieva na strome, najviac ráno.', e: 'Vtáčik spieva.', ic: 'plant', x: 66, y: 22 },
    { t: 'Dážď', d: 'Kvapky bubnujú na okno a na strechu.', e: 'Dážď bubnuje.', ic: 'rain', x: 86, y: 31 }] },
  cards: [{ q: 'Čo nás ráno budí?', a: 'Budík.' }, { q: 'Čo robí tik, tak?', a: 'Hodiny.' }, { q: 'Zatvor oči. Čo počuješ?', a: 'Deti pomenujú zvuky v triede.' }, { q: 'Napodobni dážď prstami na stole.', a: 'Ťukanie prstami: najprv potichu, potom silnejšie.' }, { q: 'Prečo na ulici počúvame?', a: 'Aby sme počuli auto skôr, ako ho uvidíme.', l: 2 }, { q: 'Ktorý zvuk je najhlasnejší?', a: 'Deti porovnajú zvuky a zoradia ich.', l: 2 }],
  quiz: [{ q: 'Čo zvoní, keď prišla návšteva?', o: ['Zvonček pri dverách', 'Hodiny', 'Dážď'], k: 0, w: 'Návšteva zazvoní na zvonček.' }, { q: 'Čo robí tik, tak?', o: ['Hodiny', 'Pes', 'Auto'], k: 0, w: 'Hodiny tikajú.' }, { q: 'Čo urobíme pri ceste?', o: ['Pozrieme sa a počúvame', 'Bežíme', 'Zakryjeme si uši'], k: 0, w: 'Na ceste sa pozeráme aj počúvame.' }, { q: 'Ktorý zvuk je v prírode?', o: ['Spev vtáka', 'Budík', 'Telefón'], k: 0, w: 'Vtáky spievajú v prírode.', l: 2 }] } },

/* =============================== 2. KTO AKO ROBÍ =============================== */
{
 id: 'ms-kto-ako-robi', title: 'Kto ako robí', aka: ['Hlasy zvierat', 'Zvieratá a ich zvuky', 'Mňau a haf', 'Citoslovcia', 'Zvieratá na dvore'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'pics',
 why: 'Deti ťuknú na zviera a aplikácia povie, ako robí: mňau, haf, kikirikí. Potom deti hlas napodobnia a delia ho na slabiky.',
 alts: [['scene', 'Dvor so zvieratami na jednom obrázku.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Identifikuje rôznorodosť živočíšnej ríše.', `${CaP} · Živočíchy`), S('Rozčlení zvolené slová na slabiky.', `${JaK} · Fonologické uvedomovanie`)],
 snd: { mačka: ono('Mňau, mňau!'), pes: ono('Haf, haf!'), krava: ono('Bú, bú!'), ovca: ono('Bé, bé!'), sliepka: ono('Kot, kot, kotkodák!'), kohút: ono('Kikirikí!'), kačka: ono('Kač, kač, kač!'), koza: ono('Mé, mé!'), kôň: ono('Íhahá!'), žaba: ono('Kvák, kvák!'), sova: 'sova', kukučka: 'kukucka' },
 method: { goals: ['Dieťa priradí hlas k desiatim zvieratám.', 'Dieťa hlas napodobní a vytlieska ho po slabikách (kot-ko-dák).', 'Dieťa povie, kde zviera žije: na dvore, doma, v prírode.'],
  plan: [['5 min', 'Hádanka: kto robí mňau?'], ['10 min', 'Obrázky so zvukmi: ťuknem a počúvam.'], ['10 min', 'Napodobňovanie a tlieskanie slabík.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Prečo kohút kikiríka ráno?', 'Ako robí zviera, ktoré máš doma?'] },
 guide: { primer: 'Zvieratá sa dorozumievajú hlasom. Deti hlasy zvierat poznajú z riekaniek a rozprávok, kde ich zapisujeme citoslovcami: mačka mňau, pes haf, krava bú, ovca bé, koza mé, sliepka kotkodák, kohút kikirikí, kačka kač, kôň íhahá, žaba kvák. Citoslovcia sú zjednodušené, skutočný hlas zvieraťa znie inak, a v iných jazykoch ich zapisujú inak. Pri napodobňovaní deti cvičia výslovnosť a sluch, pri tlieskaní citosloviec slabiky (kot-ko-dák, ki-ki-ri-kí). Aplikácia citoslovce prečíta nahlas, sova a kukučka majú zjednodušený zvuk. Pripomeňte, že cudzie zvieratá nehladkáme bez dovolenia.',
  steps: [
   { time: '5 min', do: 'Hádanky so zvukom: pustite hlas, deti hádajú zviera.', say: 'Kto robí kikirikí?', check: 'Dieťa uhádne tri zvieratá.' },
   { time: '10 min', do: 'Ťukajte na obrázky. Deti hlas zopakujú celé spolu.', check: 'Dieťa napodobní hlas zvieraťa.' },
   { time: '10 min', do: 'Tlieskanie slabík: kot-ko-dák, ki-ki-ri-kí, í-ha-há.', say: 'Koľkokrát sme tlesli?', check: 'Dieťa vytlieska citoslovce po slabikách.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde zviera podľa mena.' }],
  traps: [['Všetky vtáky robia kikirikí.', 'Kikirikí robí kohút. Sliepka kotkodáka, kačka kačká, sova húka.'], ['Zvieratá na celom svete robia rovnako ako u nás.', 'Zvieratá robia rovnako, ale ľudia ich hlas zapisujú v každom jazyku inak.'], ['Psa môžem pohladkať, keď vrtí chvostom.', 'Cudzieho psa hladkáme len s dovolením majiteľa.']],
  qa: [['Prečo kohút kikiríka?', 'Ohlasuje svoje územie a ráno svetlo. Kikiríka aj počas dňa.'], ['Ako robí koza a ovca?', 'Koza mé, ovca bé. Deti ich často zamieňajú.']] },
 forms: {
  pics: { groups: [G('Na dvore', [P('krava', 'krava'), P('kohút', 'kohut'), P('sliepka', 'sliepka'), P('kačka', 'kacka'), P('koza', 'koza'), P('ovca', 'ovca'), P('kôň', 'kon', 2)]), G('Doma', [P('mačka', 'macka'), P('pes', 'pes')]), G('V prírode', [P('žaba', 'zaba'), P('sova', 'sova'), P('kukučka', 'kukucka')], 2)] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#d6efff"/><path d="M0 400q300 -40 600 0t600 -10V640H0z" fill="#9ccc65"/><path d="M0 470q400 -20 1200 0V640H0z" fill="#8bc34a"/>`
    + K.sun({ x: 1110, y: 80, s: .7 }) + K.barn({ x: 230, y: 430, s: 1.1 }) + K.fence({ x: 560, y: 470, s: 1 })
    + `<ellipse cx="1010" cy="560" rx="150" ry="44" fill="#4fc3f7"/><ellipse cx="1010" cy="556" rx="130" ry="34" fill="#81d4fa"/>`
    + K.cow({ x: 520, y: 470, s: .9 }) + K.horse({ x: 850, y: 470, s: .8 }) + K.sheep({ x: 690, y: 560, s: .8 })
    + bob(pic('kohut', 360, 330, 120), -4, 1) + pic('kacka', 950, 520, 100) + bob(K.frog({ x: 1100, y: 580, s: .8 }), -10, .9) + K.cat({ x: 120, y: 600, s: .8 }) + K.dog({ x: 330, y: 610, s: .8 })),
   points: [
    { t: 'kohút', d: 'Kikirikí! Kohút ráno budí celý dvor.', e: 'Kohút robí kikirikí.', ic: 'sun', x: 30, y: 39 },
    { t: 'krava', d: 'Bú! Krava dáva mlieko.', e: 'Krava robí bú.', ic: 'plant', x: 44, y: 53 },
    { t: 'kôň', d: 'Íhahá! Kôň je silný a rýchlo beží.', e: 'Kôň robí íhahá.', ic: 'star', x: 71, y: 39 },
    { t: 'ovca', d: 'Bé! Z vlny ovce sa robí priadza.', e: 'Ovca robí bé.', ic: 'cloud', x: 58, y: 73 },
    { t: 'kačka', d: 'Kač, kač! Kačka pláva na rybníku.', e: 'Kačka robí kač.', ic: 'drop', x: 79, y: 72 },
    { t: 'žaba', d: 'Kvák! Žaba žije pri vode.', e: 'Žaba robí kvák.', ic: 'drop', x: 92, y: 82 },
    { t: 'mačka', d: 'Mňau! Mačka žije s nami doma.', e: 'Mačka robí mňau.', ic: 'people', x: 10, y: 83 },
    { t: 'pes', d: 'Haf! Pes stráži dom.', e: 'Pes robí haf.', ic: 'people', x: 27, y: 86 }] },
  cards: [{ q: 'Kto robí mňau?', a: 'Mačka.' }, { q: 'Kto robí haf?', a: 'Pes.' }, { q: 'Ako robí krava?', a: 'Bú.' }, { q: 'Ako robí kohút?', a: 'Kikirikí.' }, { q: 'Vytlieskaj kot-ko-dák.', a: 'Tri tlesknutia.', l: 2 }, { q: 'Ako robí koza a ako ovca?', a: 'Koza mé, ovca bé.', l: 2 }],
  quiz: [{ q: 'Kto robí kvák?', o: ['Žaba', 'Pes', 'Sliepka'], k: 0, w: 'Žaba robí kvák.' }, { q: 'Ako robí kačka?', o: ['Kač, kač', 'Bú', 'Haf'], k: 0, w: 'Kačka robí kač, kač.' }, { q: 'Kto ráno kikiríka?', o: ['Kohút', 'Krava', 'Mačka'], k: 0, w: 'Kohút robí kikirikí.' }, { q: 'Koľko slabík má ki-ki-ri-kí?', o: ['4', '2', '6'], k: 0, w: 'ki-ki-ri-kí: štyri tlesknutia.', l: 2 }] } },

/* =============================== 3. RYTMUS A RIEKANKY =============================== */
{
 id: 'ms-rytmus', title: 'Rytmus a riekanky', aka: ['Rytmus', 'Riekanky', 'Hra na tele', 'Tlieskanie', 'Rytmický sprievod', 'Bubon'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'sim',
 why: 'Rytmický stroj na tabuli hrá bubon, paličky a tlieskanie. Deti k nemu riekajú riekanku a hrajú na tele.',
 alts: [['scene', 'Deti hrajú na tele a na nástrojoch.'], ['pics', 'Obrázky so zvukom: tlieskanie, dupanie, bubon.'], ['cards', 'Na rytmické hry.']],
 std: [], svpms: [S('Realizuje rytmický sprievod k riekankám a piesňam.', `${UaK} · Hudobná výchova`), S('Rozčlení zvolené slová na slabiky.', `${JaK} · Fonologické uvedomovanie`), S('Využíva hudobné nástroje Orffovho inštrumentára na vyjadrenie charakteru, nálady piesne či skladby.', `${UaK} · Hudobná výchova`)],
 snd: { tlieskanie: 'tlesk', dupanie: 'kroky', bubon: 'bubon', paličky: 'drievka', Tlieskanie: 'tlesk', Dupanie: 'kroky', Bubon: 'bubon', Paličky: 'drievka' },
 method: { goals: ['Dieťa tlieska rovnomerne do rytmu riekanky.', 'Dieťa vytlieska slabiky slova a mena.', 'Dieťa zahrá jednoduchý sprievod na bubne alebo paličkách.'],
  plan: [['5 min', 'Riekanka a tlieskanie do rytmu.'], ['10 min', 'Rytmický stroj: počúvame a hráme s ním.'], ['10 min', 'Hra na tele: tlieskanie, dupanie, plieskanie po kolenách.'], ['5 min', 'Tlieskanie mien po slabikách.']],
  ask: ['Vieš tlieskať pomaly aj rýchlo?', 'Koľko tlesknutí má tvoje meno?'] },
 guide: { primer: 'Rytmus je pravidelné striedanie zvukov. Deti ho najlepšie zažijú pohybom: tlieskaním, dupaním, plieskaním po kolenách. Telo je nástroj, ktorý majú stále pri sebe. Pri riekankách deti najprv tlieskajú rovnomerne (do taktu), neskôr tlieskajú každú slabiku. Vhodné sú ľudové riekanky, napríklad Paci, paci, pacičky alebo Varila myšička kašičku. Rytmický stroj v aplikácii hrá bubon, paličky, triangel a tlieskanie. Nastavte pomalé tempo a nechajte deti hrať s ním. Potom ťuknite na políčka a vytvorte s deťmi vlastný sprievod. Pred hrou sa dohodnite na znamení na ticho, napríklad zdvihnutá ruka.',
  steps: [
   { time: '5 min', do: 'Riekajte riekanku a tlieskajte do rytmu. Potom tlieskajte každú slabiku.', say: 'Tlieskame spolu, nikto neuteká dopredu.', check: 'Deti tlieskajú spolu.' },
   { time: '10 min', do: 'Spustite rytmický stroj (vzor hra na telo). Deti tlieskajú a dupú s ním.', say: 'Kedy znie bubon?', check: 'Dieťa udrží rytmus aspoň štyri doby.' },
   { time: '10 min', do: 'Deti striedajú tlieskanie, dupanie a plieskanie podľa obrázka, ktorý ukážete.', check: 'Dieťa zmení pohyb podľa znamenia.' },
   { time: '5 min', do: 'Každé dieťa vytlieska svoje meno: Ja-nko, Ka-ta-rí-na.', check: 'Dieťa vytlieska slabiky mena.' }],
  traps: [['Rýchlejšie je lepšie.', 'Dôležité je hrať spolu. Pomalé tempo je pre deti ľahšie.'], ['Na hru treba nástroj.', 'Telo je nástroj: tlieskanie, dupanie, lúskanie prstami.'], ['Tlieskame každé písmeno.', 'Tlieskame slabiky, nie písmená: ma-ma sú dve tlesknutia.']],
  qa: [['Čo ak dieťa rytmus nedrží?', 'Hrajte pomalšie, nechajte ho hrať spolu s vami ruka v ruke alebo dupať namiesto tlieskania.'], ['Ako zapojiť nástroje?', 'Bubon hrá prvú dobu, paličky každú dobu, triangel na konci riekanky.']] },
 forms: {
  sim: { type: 'rytmus', intro: 'Spustite stroj a tlieskajte s ním. Ťuknutím na políčko pridáte alebo uberiete úder.', e: 'Tlieskaj s bubnom.', set: { m: 0, b: 80, d: 1 },
   tasks: [
    { q: 'Spustite stroj. Tlieskajte vždy, keď zaznie bubon.', a: 'Deti tlesknú na každý úder bubna.', e: 'Tlieskaj s bubnom.' },
    { q: 'Zvoľte vzor hra na telo. Čo hrá stroj?', a: 'Tlieskanie, na začiatku triangel.' },
    { q: 'Pridajte bubon na každú dobu. Dupnite pri každom údere.', a: 'Deti dupú rovnomerne do rytmu.' },
    { q: 'Spomaľte tempo. Je ľahšie hrať spolu?', a: 'Áno, pri pomalom tempe sa hrá spolu ľahšie.', l: 2 }] },
  pics: { groups: [G('Hra na tele', [P('tlieskanie', 'tlieskanie'), P('dupanie', 'noha')]), G('Nástroje', [P('bubon', 'bubon'), P('paličky', 'palicky')])] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#fff8e1"/>${floor(470, '#ffe0b2')}<ellipse cx="600" cy="560" rx="520" ry="60" fill="#ffcc80"/>`
    + [[170, 520, '#e53935', 'long'], [420, 520, '#1e88e5', 'short'], [780, 520, '#43a047', 'bun'], [1030, 520, '#8e24aa', 'short']].map(([x, y, c, st], i) => bob(K.person({ x, y, s: 1.3, top: c, style: st, arm: i % 2 ? 'wave' : 'hold' }), -8, .9, i * .2)).join('')
    + pic('tlieskanie', 300, 260, 130) + `<g fill="none" stroke="#ffb300" stroke-width="5" stroke-linecap="round">${[0, 1].map(i => `<path d="M${240 + i * 120} 210l-20 -20M${245 + i * 120} 250h-24"><animate attributeName="opacity" values="0;1;0" dur=".75s" begin="${i * .37}s" repeatCount="indefinite"/></path>`).join('')}</g>`
    + pic('noha', 560, 400, 110) + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur=".75s" repeatCount="indefinite"/>${pic('noha', 640, 400, 110)}</g>`
    + `<g><animateTransform attributeName="transform" type="rotate" values="-4 900 300;4 900 300;-4 900 300" dur=".75s" repeatCount="indefinite"/>${pic('bubon', 900, 300, 170)}</g>` + pic('palicky', 1080, 240, 130)),
   points: [
    { t: 'Tlieskanie', d: 'Tlieskame do rytmu riekanky alebo každú slabiku.', e: 'Tlieskam.', ic: 'people', x: 25, y: 26 },
    { t: 'Dupanie', d: 'Dupeme nohami pomaly a rovnomerne.', e: 'Dupem.', ic: 'people', x: 50, y: 50 },
    { t: 'Bubon', d: 'Bubon hrá prvú dobu, ostatní sa podľa neho riadia.', e: 'Bubon bum.', ic: 'star', x: 75, y: 30 },
    { t: 'Paličky', d: 'Dve drievka ťukajú krátko a jasne.', e: 'Paličky ťuk.', ic: 'plant', x: 90, y: 22 }] },
  cards: [{ q: 'Zatlieskaj svoje meno.', a: 'Napríklad Ja-nko: dve tlesknutia.' }, { q: 'Zadupaj štyrikrát pomaly.', a: 'Dup, dup, dup, dup.' }, { q: 'Tlieskaj riekanku Paci, paci, pacičky.', a: 'Pa-ci, pa-ci, pa-cič-ky: tlieskame slabiky.' }, { q: 'Čím môžeme hrať bez nástroja?', a: 'Telom: tlieskaním, dupaním, plieskaním.' }, { q: 'Hraj potichu a potom nahlas.', a: 'Deti striedajú slabé a silné tlieskanie.', l: 2 }, { q: 'Koľko tlesknutí má slovo kolotoč?', a: 'Tri: ko-lo-toč.', l: 2 }],
  quiz: [{ q: 'Čím hráme na tele?', o: ['Tlieskaním', 'Spaním', 'Pozeraním'], k: 0, w: 'Telo je nástroj.' }, { q: 'Koľko tlesknutí má ma-ma?', o: ['2', '4', '1'], k: 0, w: 'ma-ma: dve slabiky.' }, { q: 'Ktorý nástroj robí bum?', o: ['Bubon', 'Triangel', 'Zvonček'], k: 0, w: 'Bubon robí bum.' }, { q: 'Ako hráme spolu?', o: ['Rovnako rýchlo', 'Každý inak', 'Čo najrýchlejšie'], k: 0, w: 'Spolu hráme v jednom tempe.', l: 2 }] } },

/* =============================== 4. VYSOKO A NÍZKO, POTICHU A NAHLAS =============================== */
{
 id: 'ms-vlastnosti-zvuku', title: 'Vysoko a nízko, potichu a nahlas', aka: ['Vysoký a nízky tón', 'Potichu a nahlas', 'Pomaly a rýchlo', 'Vlastnosti zvuku', 'Hudobné protiklady'], subject: 'Materská škola', grade: 0, kind: 'porovnanie', rec: 'scene',
 why: 'Dvojice zvierat a vecí ukážu protiklady v hudbe. Deti ich počujú a hneď napodobnia hlasom a pohybom.',
 alts: [['pics', 'Obrázky so zvukmi a hra Nájdi obrázok.'], ['cards', 'Na pohybové hry.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Využíva hudobné nástroje Orffovho inštrumentára na vyjadrenie charakteru, nálady piesne či skladby.', `${UaK} · Hudobná výchova`), S('Aktívne počúva hudobné skladby pre deti, piesne a spev učiteľky.', `${UaK} · Hudobná výchova`)],
 snd: { 'Vtáčik spieva vysoko': 'vysoky', 'Medveď mrmle nízko': 'nizky', 'Myška chodí potichu': 'potichu', 'Bubon hrá nahlas': 'nahlas', 'Slimák lezie pomaly': 'pomaly', 'Zajko beží rýchlo': 'rychlo', vysoko: 'vysoky', nízko: 'nizky', potichu: 'potichu', nahlas: 'nahlas', pomaly: 'pomaly', rýchlo: 'rychlo' },
 method: { goals: ['Dieťa rozlíši vysoký a nízky tón.', 'Dieťa rozlíši potichu a nahlas, pomaly a rýchlo.', 'Dieťa vyjadrí protiklad hlasom, pohybom a hrou na nástroji.'],
  plan: [['5 min', 'Vtáčik a medveď: kto spieva vysoko?'], ['10 min', 'Obrázok s dvojicami a zvukmi.'], ['10 min', 'Pohybová hra: vysoko – na špičky, nízko – do drepu.'], ['5 min', 'Hra na nástrojoch potichu a nahlas.']],
  ask: ['Ako by spieval malý vtáčik a ako veľký medveď?', 'Ako sa hrá, keď bábätko spí?'] },
 guide: { primer: 'Zvuk má rôzne vlastnosti. Výška: tón môže byť vysoký (ako spev vtáčika alebo zvonček) alebo nízky (ako medveď alebo veľký bubon). Sila: hudba môže znieť potichu alebo nahlas. Tempo: môže ísť pomaly alebo rýchlo. Deti si vlastnosti najľahšie zapamätajú cez protiklady a pohyb: pri vysokom tóne sa natiahnu na špičky, pri nízkom idú do drepu, pri tichom kráčajú po špičkách, pri hlasnom dupú. Pozor, deti často zamieňajú vysoko s nahlas. Vysoký tón môže byť tichý a nízky tón hlasný. Zvuky v aplikácii hrajú rovnakú melódiu vysoko a nízko, potichu a nahlas, pomaly a rýchlo.',
  steps: [
   { time: '5 min', do: 'Pustite zvuk vtáčika a medveďa.', say: 'Ktorý tón bol vysoko a ktorý nízko?', check: 'Dieťa ukáže rukou hore a dolu.' },
   { time: '10 min', do: 'Ťukajte na dvojice na obrázku. Deti zvuk napodobnia hlasom.', check: 'Dieťa zaspieva vysoko a nízko.' },
   { time: '10 min', do: 'Pohybová hra: hráte zvuky, deti reagujú pohybom.', say: 'Teraz potichu ako myška!', check: 'Dieťa zmení pohyb podľa zvuku.' },
   { time: '5 min', do: 'Deti hrajú na bubne a zvončeku potichu a nahlas.', check: 'Dieťa zahrá potichu aj nahlas.' }],
  traps: [['Vysoko znamená nahlas.', 'Vysoký tón môže byť tichý, nízky tón hlasný. Výška a sila sú dve rôzne veci.'], ['Pomaly znamená potichu.', 'Pomalá hudba môže byť hlasná a rýchla tichá.'], ['Veľký nástroj hrá vysoko.', 'Veľké nástroje (veľký bubon, kontrabas) hrajú skôr nízko, malé (zvonček, píšťalka) vysoko.']],
  qa: [['Ako vysvetliť výšku tónu malým deťom?', 'Ukazujte rukou: vysoký tón hore, nízky dolu. Spievajte schody nahor a nadol.'], ['Ktoré nástroje použiť?', 'Zvonček a triangel na vysoko, veľký bubon na nízko, metalofón na oboje (krátke a dlhé platničky).']] },
 forms: {
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e8f5e9"/>${floor(470, '#aed581')}<path d="M400 0v640M800 0v640" stroke="#fff" stroke-width="10" stroke-dasharray="20 18"/>`
    + `<path d="M130 470V220" stroke="#6d4c41" stroke-width="18"/><circle cx="130" cy="180" r="90" fill="#66bb6a"/>` + bob(pic('vtacik', 200, 150, 90), -6, .6) + waves(250, 140, '#ef6c00') + bob(pic('medved', 260, 440, 170), -2, 1.6)
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;40 0;0 0" dur="3s" repeatCount="indefinite"/>${pic('mys', 500, 230, 110)}</g>` + `<g><animateTransform attributeName="transform" type="rotate" values="-4 640 420;4 640 420;-4 640 420" dur=".4s" repeatCount="indefinite"/>${pic('bubon', 640, 420, 170)}</g>` + waves(730, 400, '#e53935')
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;60 0" dur="8s" repeatCount="indefinite"/>${pic('slimak', 900, 250, 110)}</g>` + `<g><animateTransform attributeName="transform" type="translate" values="0 0;120 -30;200 0" dur="1.200s" repeatCount="indefinite"/>${pic('zajac', 900, 430, 130)}</g>`),
   points: [
    { t: 'Vtáčik spieva vysoko', d: 'Malý vtáčik spieva tenkým, vysokým hlasom.', e: 'Vtáčik spieva vysoko.', ic: 'sun', x: 17, y: 10 },
    { t: 'Medveď mrmle nízko', d: 'Veľký medveď má hlboký, nízky hlas.', e: 'Medveď mrmle nízko.', ic: 'mountain', x: 21, y: 87 },
    { t: 'Myška chodí potichu', d: 'Myška cupitá potichulinky, aby ju mačka nepočula.', e: 'Myška je potichu.', ic: 'star', x: 46, y: 22 },
    { t: 'Bubon hrá nahlas', d: 'Bubon znie silno: bum, bum!', e: 'Bubon je nahlas.', ic: 'bolt', x: 54, y: 87 },
    { t: 'Slimák lezie pomaly', d: 'Slimák sa ponáhľať nevie.', e: 'Slimák je pomalý.', ic: 'plant', x: 77, y: 24 },
    { t: 'Zajko beží rýchlo', d: 'Zajko skáče a beží rýchlo.', e: 'Zajko je rýchly.', ic: 'plant', x: 82, y: 86 }] },
  pics: { groups: [G('Výška', [P('vysoko', 'vtacik'), P('nízko', 'medved')]), G('Sila', [P('potichu', 'mys'), P('nahlas', 'bubon')]), G('Tempo', [P('pomaly', 'slimak'), P('rýchlo', 'zajac')])] },
  cards: [{ q: 'Zaspievaj vysoko ako vtáčik.', a: 'Deti spievajú tenkým hlasom.' }, { q: 'Zamrmli nízko ako medveď.', a: 'Deti mrmlú hlbokým hlasom.' }, { q: 'Prejdi triedou potichu ako myška.', a: 'Deti kráčajú po špičkách.' }, { q: 'Zatlieskaj nahlas a potom potichu.', a: 'Deti striedajú silné a slabé tlieskanie.' }, { q: 'Môže byť vysoký tón tichý?', a: 'Áno. Výška a sila sú rôzne veci.', l: 2 }, { q: 'Ktorý nástroj hrá nízko: zvonček, alebo veľký bubon?', a: 'Veľký bubon.', l: 2 }],
  quiz: [{ q: 'Kto spieva vysoko?', o: ['Vtáčik', 'Medveď', 'Krava'], k: 0, w: 'Vtáčik má tenký, vysoký hlas.' }, { q: 'Kto chodí potichu?', o: ['Myška', 'Bubon', 'Slon'], k: 0, w: 'Myška cupitá potichu.' }, { q: 'Kto lezie pomaly?', o: ['Slimák', 'Zajko', 'Vtáčik'], k: 0, w: 'Slimák je pomalý.' }, { q: 'Ktorý nástroj hrá vysoko?', o: ['Zvonček', 'Veľký bubon', 'Kontrabas'], k: 0, w: 'Malý zvonček znie vysoko.', l: 2 }] } },

/* =============================== 5. HASIČI, ZÁCHRANÁRI A POLÍCIA =============================== */
{
 id: 'ms-zachranari', title: 'Hasiči, záchranári a polícia', aka: ['Záchranné zložky', 'Tiesňové volanie', '112', 'Hasiči', 'Sanitka', 'Polícia', 'Kto nám pomôže'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Hasičské auto, sanitka a polícia sa na obrázku rozblikajú a zaznie siréna. Deti sa naučia, kto komu pomáha a ako zavolať pomoc.',
 alts: [['pics', 'Obrázky so zvukmi a hra Nájdi obrázok.'], ['cards', 'Na hranie situácií.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Pozná základnú pracovnú náplň vybraných profesií (napr. lekár, šofér, učiteľ, policajt).', `${CSP} · Remeslá a profesie`), S('Pozná rôzne druhy dopravných prostriedkov.', `${CaS} · Dopravná výchova`)],
 snd: { Hasiči: 'hasici', Záchranka: 'sanitka', Polícia: 'policia', 'hasičské auto': 'hasici', sanitka: 'sanitka', 'policajné auto': 'policia' },
 method: { goals: ['Dieťa vie, kto pomáha pri požiari, úraze a keď je niekto v nebezpečenstve.', 'Dieťa pozná číslo 112 a vie, čo povie, keď volá.', 'Dieťa vie, že tiesňové číslo nevoláme zo žartu.'],
  plan: [['5 min', 'Zvuk sirény: kto ide?'], ['10 min', 'Obrázok: hasiči, záchranka, polícia.'], ['10 min', 'Hranie situácie: volám 112.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Čo povieš, keď zavoláš o pomoc?', 'Prečo sa nesmie na 112 volať zo žartu?'] },
 guide: { primer: 'Keď je niekto v nebezpečenstve, pomôžu záchranné zložky. Hasiči hasia požiare a pomáhajú aj pri povodniach a nehodách, majú červené hasičské auto s rebríkom. Záchranná zdravotná služba (záchranka, sanitka) vezie zraneného alebo chorého do nemocnice. Polícia dbá na bezpečnosť a pomáha, keď sa niekto stratí. Jednotné číslo tiesňového volania je 112, dá sa vytočiť z každého telefónu aj bez kreditu. Na Slovensku platia aj čísla 150 (hasiči), 155 (záchranka) a 158 (polícia), deťom stačí zapamätať si 112. Dieťa povie svoje meno, kde je a čo sa stalo, a nezloží, kým mu to operátor nepovie. Ak je nablízku dospelý, najprv zavolá jeho. Sirény a modré svetlá znamenajú, že auto ide pomáhať a ostatní mu uvoľnia cestu. Zvuky sirén v aplikácii sú zjednodušené.',
  steps: [
   { time: '5 min', do: 'Pustite sirény po rade. Deti hádajú, kto ide.', say: 'Prečo má auto zapnutú sirénu?', check: 'Dieťa povie, že auto ide niekomu pomôcť.' },
   { time: '10 min', do: 'Prejdite obrázok: hasiči, záchranka, polícia, telefón 112.', say: 'Kto príde, keď horí?', check: 'Dieťa priradí hasičov k požiaru.' },
   { time: '10 min', do: 'Hranie situácie: jedno dieťa volá 112, učiteľka je operátorka.', say: 'Ako sa voláš? Kde si? Čo sa stalo?', check: 'Dieťa povie meno, miesto a čo sa stalo.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde sanitku podľa slova.' }],
  traps: [['Na 112 zavolám, keď sa nudím.', 'Tiesňové číslo je len pre naozajstné nebezpečenstvo. Zbytočný hovor zdrží pomoc niekomu inému.'], ['Keď volám, rýchlo zložím.', 'Hovorím pokojne a nezložím, kým mi to operátor nepovie.'], ['Hasiči len hasia oheň.', 'Pomáhajú aj pri povodniach, nehodách a vyslobodia aj zvieratá.']],
  qa: [['Musí dieťa vedieť aj 150, 155, 158?', 'Stačí 112, odtiaľ operátor pošle hasičov, záchranku aj políciu.'], ['Ako deťom vysvetliť, kedy volať?', 'Keď je niekto zranený, horí, alebo je niekto v nebezpečenstve a nie je pri ňom dospelý, ktorý pomôže.']] },
 forms: {
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e3f2fd"/><rect y="420" width="1200" height="220" fill="#78909c"/><path d="M0 530h1200" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/><rect y="400" width="1200" height="24" fill="#b0bec5"/>`
    + `<rect x="60" y="150" width="240" height="250" fill="#ef9a9a"/><path d="M40 160L180 60l140 100z" fill="#c62828"/>${[0, 1].map(i => `<rect x="${90 + i * 120}" y="200" width="70" height="70" fill="#fff59d"/>`).join('')}<rect x="150" y="300" width="60" height="100" fill="#6d4c41"/>`
    + bob(pic('hasicske_auto', 200, 480, 230), -2, .5) + flash(200, 400, '#42a5f5') + flash(220, 400, '#42a5f5', .35)
    + bob(pic('sanitka', 560, 490, 210), -2, .5, .2) + flash(560, 410, '#42a5f5', .1) + flash(578, 410, '#42a5f5', .45)
    + bob(pic('policajne_auto', 900, 490, 210), -2, .5, .4) + flash(900, 410, '#42a5f5', .2) + flash(918, 410, '#e53935', .55)
    + pic('tiesnove_cislo', 1070, 220, 220) + `<g fill="none" stroke="#ef6c00" stroke-width="5" stroke-linecap="round">${[0, 1].map(i => `<path d="M${1170 + i * 14} ${180 - i * 10}q${12 + i * 6} ${40 + i * 10} 0 ${80 + i * 20}"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="${i * .3}s" repeatCount="indefinite"/></path>`).join('')}</g>`
    + pic('hasic', 380, 290, 110) + pic('lekar', 700, 290, 110)),
   points: [
    { t: 'Hasiči', d: 'Hasia požiare, pomáhajú pri povodniach a nehodách.', e: 'Hasiči hasia oheň.', ic: 'sun', x: 17, y: 88 },
    { t: 'Záchranka', d: 'Lekár a záchranári pomôžu zranenému a odvezú ho do nemocnice.', e: 'Záchranka pomáha chorým.', ic: 'cross', x: 47, y: 90 },
    { t: 'Polícia', d: 'Policajti dbajú na bezpečnosť a pomáhajú, keď sa niekto stratí.', e: 'Polícia nás chráni.', ic: 'people', x: 75, y: 90 },
    { t: 'Tiesňová linka 112', d: 'Pomoc zavoláme na číslo 112. Povieme meno, kde sme a čo sa stalo.', e: 'Pomoc: 112.', ic: 'bolt', x: 89, y: 55 },
    { t: 'Hasič', d: 'Hasič má prilbu a ochranný oblek.', e: 'Hasič má prilbu.', ic: 'people', x: 32, y: 32, l: 2 },
    { t: 'Lekár', d: 'Lekár záchranky ošetrí zraneného.', e: 'Lekár lieči.', ic: 'cross', x: 58, y: 32, l: 2 }] },
  pics: { groups: [G('Kto pomáha', [P('hasič', 'hasic'), P('lekár', 'lekar'), P('policajt', 'policajt')]), G('Autá so sirénou', [P('hasičské auto', 'hasicske_auto'), P('sanitka', 'sanitka'), P('policajné auto', 'policajne_auto')]), G('Volám o pomoc', [P('112', 'tiesnove_cislo'), P('telefón', 'telefon')], 2)] },
  cards: [{ q: 'Kto príde, keď horí?', a: 'Hasiči.' }, { q: 'Kto odvezie zraneného do nemocnice?', a: 'Záchranka.' }, { q: 'Kto pomôže, keď sa stratím?', a: 'Policajt.' }, { q: 'Aké číslo volám, keď potrebujem pomoc?', a: '112.' }, { q: 'Čo poviem, keď volám 112?', a: 'Ako sa volám, kde som a čo sa stalo.', l: 2 }, { q: 'Čo urobí auto, keď za ním ide sanitka so sirénou?', a: 'Uhne a uvoľní cestu.', l: 2 }],
  quiz: [{ q: 'Kto hasí oheň?', o: ['Hasič', 'Pekár', 'Učiteľka'], k: 0, w: 'Oheň hasia hasiči.' }, { q: 'Ktoré číslo voláme o pomoc?', o: ['112', '123', '100'], k: 0, w: 'Tiesňové číslo je 112.' }, { q: 'Môžem volať 112 zo žartu?', o: ['Nie', 'Áno', 'Len cez víkend'], k: 0, w: 'Zbytočný hovor zdrží pomoc.' }, { q: 'Čo znamená siréna?', o: ['Auto ide pomáhať', 'Auto sa ponáhľa na obed', 'Niekto má narodeniny'], k: 0, w: 'Siréna upozorňuje, že auto ide pomáhať.', l: 2 }] } },

/* =============================== 6. HMYZ NA LÚKE =============================== */
{
 id: 'ms-hmyz', title: 'Hmyz na lúke', aka: ['Hmyz', 'Včela', 'Lienka', 'Mravec', 'Motýľ', 'Cvrček', 'Lúka'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Na lúke bzučí včela a cvrliká cvrček. Deti hmyz hľadajú, počúvajú a počítajú mu nožičky.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Identifikuje rôznorodosť spôsobu života živočíchov.', `${CaP} · Živočíchy`), S('Na základe pozorovania identifikuje rozdiely medzi živočíchmi v spôsobe ich pohybu.', `${CaP} · Živočíchy`), S('Vie, že rôzne druhy živočíchov vyžadujú pre svoj život rôzne druhy potravy.', `${CaP} · Živočíchy`)],
 snd: { 'Včela': 'vcela', 'Cvrček': 'cvrcek', včela: 'vcela', cvrček: 'cvrcek' },
 method: { goals: ['Dieťa pomenuje päť druhov hmyzu z lúky.', 'Dieťa vie, že hmyz má šesť nôh, a pavúk nie je hmyz.', 'Dieťa opíše, ako sa hmyz pohybuje: lieta, lezie, skáče.'],
  plan: [['5 min', 'Počúvame lúku: kto bzučí a kto cvrliká?'], ['10 min', 'Hmyz na obrázku: hľadáme a počítame nohy.'], ['10 min', 'Pohybová hra: letím ako včela, lezem ako mravec.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Prečo včela lieta od kvetu ku kvetu?', 'Je pavúk hmyz?'] },
 guide: { primer: 'Hmyz je najpočetnejšia skupina živočíchov. Každý hmyz má šesť nôh a telo rozdelené na tri časti, mnohý hmyz má krídla. Včela zbiera z kvetov nektár a peľ, robí med a pritom kvety opeľuje. Keď sa cíti v ohrození, môže bodnúť, preto pri nej nemávame rukami. Motýľ sa vyliahne z kukly, predtým bol húsenicou. Lienka žerie vošky, ktoré škodia rastlinám. Mravce žijú spolu v mravenisku a unesú veľa krát ťažšie veci, ako sú samy. Cvrček cvrliká: samček trie krídla o seba. Pavúk nie je hmyz, má osem nôh. Slimák a dážďovka tiež nie sú hmyz. Hmyz pozorujeme, ale nechytáme ho a neubližujeme mu. Zvuky v aplikácii sú zjednodušené.',
  steps: [
   { time: '5 min', do: 'Pustite bzučanie včely a cvrlikanie cvrčka.', say: 'Kto takto bzučí?', check: 'Dieťa uhádne včelu.' },
   { time: '10 min', do: 'Hľadajte hmyz na obrázku, počítajte nožičky lienky.', say: 'Koľko nôh má hmyz?', check: 'Dieťa napočíta šesť nôh.' },
   { time: '10 min', do: 'Pohybová hra: včela lieta, mravec lezie, cvrček skáče.', check: 'Dieťa napodobní pohyb podľa mena.' },
   { time: '5 min', do: 'Hra Nájdi obrázok. Na úrovni Rozšírenie aj „Kto nie je hmyz“.', check: 'Dieťa povie, že pavúk nie je hmyz.' }],
  traps: [['Pavúk je hmyz.', 'Pavúk má osem nôh, hmyz šesť.'], ['Včela je zlá, lebo bodá.', 'Včela bodne, len keď sa bráni. Pri nej stojíme pokojne.'], ['Lienka škodí rastlinám.', 'Lienka rastliny chráni, žerie vošky.']],
  qa: [['Čo robiť, keď dieťa bodne včela?', 'Vytiahnuť žihadlo nechtom, nie stláčaním, schladiť a sledovať dieťa. Pri opuchu tváre alebo ťažkom dýchaní volať 155 alebo 112.'], ['Smieme hmyz chytať?', 'Pozorujeme ho, môžeme ho opatrne preniesť v pohári von, ale nechytáme ho do ruky a neubližujeme mu.']] },
 forms: {
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e1f5fe"/>` + K.sun({ x: 1100, y: 80, s: .7 }) + `<path d="M0 330q300 -40 600 0t600 -10V640H0z" fill="#aed581"/><path d="M0 420q400 -30 1200 0V640H0z" fill="#9ccc65"/>`
    + [[90, 430, 'tulip', '#e53935'], [260, 400, 'daisy', '#fff'], [420, 440, 'tulip', '#ffca28'], [760, 420, 'daisy', '#fff'], [980, 440, 'tulip', '#8e24aa'], [1130, 410, 'daisy', '#fff']].map(([x, y, type, color]) => K.flower({ x, y, s: 1.3, type, color })).join('')
    + `<g><animateMotion path="M0 0C80 -60 160 40 240 -20S400 -60 480 0S320 60 0 0" dur="7s" repeatCount="indefinite"/>${pic('vcela', 300, 220, 110)}</g>`
    + `<g><animateMotion path="M0 0C-60 -40 -120 20 -200 -10S-300 -60 -380 -20S-180 40 0 0" dur="9s" repeatCount="indefinite"/>${pic('motyl', 900, 180, 110)}</g>`
    + pic('lienka', 600, 380, 130) + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-140 0" dur="6s" repeatCount="indefinite"/>${pic('mravec', 420, 560, 120)}</g>` + bob(pic('cvrcek', 880, 560, 130), -24, .7) + `<g fill="none" stroke="#5d4037" stroke-width="4" stroke-linecap="round">${[0, 1].map(i => `<path d="M${950 + i * 12} ${520 - i * 6}q${10 + i * 4} ${14 + i * 5} 0 ${28 + i * 10}"><animate attributeName="opacity" values="0;1;0" dur=".42s" begin="${i * .1}s" repeatCount="indefinite"/></path>`).join('')}</g>`),
   points: [
    { t: 'Včela', d: 'Zbiera nektár a peľ, robí med a opeľuje kvety.', e: 'Včela robí med.', ic: 'sun', x: 25, y: 25 },
    { t: 'Motýľ', d: 'Lieta z kvetu na kvet. Predtým bol húsenicou.', e: 'Motýľ lieta.', ic: 'plant', x: 75, y: 20 },
    { t: 'Lienka', d: 'Červená s čiernymi bodkami. Žerie vošky.', e: 'Lienka má bodky.', ic: 'star', x: 50, y: 48 },
    { t: 'Mravec', d: 'Žije v mravenisku a nosí ťažké veci.', e: 'Mravec nosí.', ic: 'people', x: 31, y: 82 },
    { t: 'Cvrček', d: 'Cvrliká v tráve a skáče.', e: 'Cvrček cvrliká.', ic: 'plant', x: 73, y: 80 }] },
  pics: { groups: [G('Hmyz', [P('včela', 'vcela'), P('motýľ', 'motyl'), P('lienka', 'lienka'), P('mravec', 'mravec'), P('cvrček', 'cvrcek')]), G('Nie je hmyz', [P('pavúk', 'pavuk'), P('slimák', 'slimak'), P('dážďovka', 'dazdovka')], 2)] },
  cards: [{ q: 'Koľko nôh má hmyz?', a: 'Šesť.' }, { q: 'Kto robí med?', a: 'Včela.' }, { q: 'Kto je červený s bodkami?', a: 'Lienka.' }, { q: 'Kto cvrliká v tráve?', a: 'Cvrček.' }, { q: 'Je pavúk hmyz?', a: 'Nie, má osem nôh.', l: 2 }, { q: 'Čo robíme, keď okolo nás lieta včela?', a: 'Stojíme pokojne a nemáchame rukami.', l: 2 }],
  quiz: [{ q: 'Kto robí med?', o: ['Včela', 'Mravec', 'Lienka'], k: 0, w: 'Med robia včely.' }, { q: 'Koľko nôh má hmyz?', o: ['6', '8', '4'], k: 0, w: 'Hmyz má šesť nôh.' }, { q: 'Kto lieta z kvetu na kvet a má farebné krídla?', o: ['Motýľ', 'Mravec', 'Slimák'], k: 0, w: 'Motýľ má farebné krídla.' }, { q: 'Kto nie je hmyz?', o: ['Pavúk', 'Lienka', 'Včela'], k: 0, w: 'Pavúk má osem nôh.', l: 2 }] } },

/* =============================== 7. ZDRAVÉ ZUBY =============================== */
{
 id: 'ms-zuby', title: 'Zdravé zuby', aka: ['Zuby', 'Čistenie zubov', 'Zubná kefka', 'U zubára', 'Sladkosti a zuby'], subject: 'Materská škola', grade: 0, kind: 'proces', rec: 'timeline',
 why: 'Postup čistenia zubov krok za krokom. Kefka na obrázku šuchoce, presýpacie hodiny ukážu, ako dlho čistíme.',
 alts: [['scene', 'Kúpeľňa s dieťaťom pri umývadle.'], ['pics', 'Čo zubom chutí a čo škodí.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Má osvojené základné hygienické návyky (použitie toalety a toaletného papiera, umývanie rúk po použití toalety, umývanie rúk pred jedlom a po zašpinení sa atď.).', `${ZaP} · Hygiena a sebaobslužné činnosti`), S('Ovláda základné sebaobslužné činnosti.', `${ZaP} · Hygiena a sebaobslužné činnosti`), S('Uvádza príklady zdravej a nezdravej výživy.', `${ZaP} · Zdravie a zdravý životný štýl`)],
 snd: { kefka: 'kefka', Kefka: 'kefka', 'Čistím zúbky dookola, hore aj dole.': 'kefka' },
 method: { goals: ['Dieťa pozná postup čistenia zubov a vie, že čistíme ráno a večer.', 'Dieťa vie, ktoré jedlá zubom chutia a ktoré im škodia.', 'Dieťa vie, prečo chodíme k zubárovi.'],
  plan: [['5 min', 'Hádanka: čo máme v ústach a kúšeme nimi?'], ['10 min', 'Postup čistenia zubov na časovej osi.'], ['10 min', 'Nácvik na modeli alebo vo vzduchu, 2 minúty s presýpacími hodinami.'], ['5 min', 'Triedenie: zubom chutí, zubom škodí.']],
  ask: ['Prečo si čistíme zuby aj večer?', 'Čo zubom škodí najviac?'] },
 guide: { primer: 'Zuby si čistíme dvakrát denne, ráno a večer pred spaním, asi dve minúty. Deťom v materskej škole stačí detská zubná pasta s fluoridom v množstve ako hrášok. Čistíme všetky zúbky zvonka, zvnútra aj na žuvacích plôškach, jemnými krúživými pohybmi. Pastu po čistení vypľujeme. Malým deťom zuby dočisťuje dospelý, kým to nezvládnu samy, zvyčajne až do školského veku. Zubom škodia sladkosti a sladké nápoje, najmä keď ich jeme často počas dňa. Zubom prospieva ovocie a zelenina, syr a voda na pitie. Ku zubárovi chodíme pravidelne na prehliadku, aj keď nič nebolí, deti zvyčajne dvakrát do roka. Zubnú kefku meníme asi každé tri mesiace.',
  steps: [
   { time: '5 min', do: 'Hádanka o zuboch. Deti si v zrkadielku pozrú svoje zúbky.', say: 'Koľko zúbkov vidíš?', check: 'Dieťa ukáže predné a zadné zúbky.' },
   { time: '10 min', do: 'Časová os: kroky čistenia. Ťuknite na kefku a počúvajte.', check: 'Dieťa zoradí kroky.' },
   { time: '10 min', do: 'Čistenie vo vzduchu alebo na modeli s presýpacími hodinami (2 minúty).', say: 'Teraz zadné zúbky, hore aj dole.', check: 'Dieťa vydrží čistiť do konca hodín.' },
   { time: '5 min', do: 'Triedenie obrázkov: zubom chutí, zubom škodí.', check: 'Dieťa zaradí jablko a cukrík správne.' }],
  traps: [['Čím viac pasty, tým lepšie.', 'Deťom stačí pasta veľká ako hrášok.'], ['Mliečne zuby netreba čistiť, aj tak vypadnú.', 'Pokazený mliečny zub bolí a môže poškodiť aj zub, ktorý pod ním rastie.'], ['K zubárovi ideme, len keď bolí zub.', 'Na prehliadku chodíme pravidelne, aby zub nezačal bolieť.']],
  qa: [['Ako dlho čistiť zuby?', 'Asi dve minúty. Pomôžu presýpacie hodiny alebo pieseň.'], ['Čo ak dieťa nechce čistiť?', 'Pomôže hra, pieseň, vlastná kefka v obľúbenej farbe a vzor rodiča, ktorý čistí spolu s ním.']] },
 forms: {
  timeline: { note: 'Postup čistenia zubov ráno a večer.', events: [
   { y: '1', t: 'Namočím kefku vodou.', e: 'Kefka a voda.', ic: 'drop' },
   { y: '2', t: 'Dám na kefku pastu veľkú ako hrášok.', e: 'Trochu pasty.', ic: 'star' },
   { y: '3', t: 'Čistím zúbky dookola, hore aj dole.', e: 'Čistím.', ic: 'people' },
   { y: '4', t: 'Nezabudnem na zadné zúbky a zvnútra.', e: 'Aj zadné zúbky.', ic: 'star', l: 2 },
   { y: '5', t: 'Pastu vypľujem.', e: 'Vypľujem.', ic: 'drop' },
   { y: '6', t: 'Kefku umyjem a odložím. Mamka alebo ocko mi zúbky dočistí.', e: 'Kefku umyjem.', ic: 'sun' }] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e0f7fa"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100} 0v640" stroke="#b2ebf2" stroke-width="3"/>`).join('')}${floor(520, '#b0bec5')}`
    + `<rect x="420" y="40" width="360" height="250" rx="20" fill="#e3f2fd" stroke="#90a4ae" stroke-width="10"/><path d="M460 80l80 -20M470 120l120 -40" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`
    + `<path d="M380 360h440q0 90 -110 100H490q-110 -10 -110 -100z" fill="#fff" stroke="#90a4ae" stroke-width="6"/><rect x="580" y="460" width="40" height="60" fill="#cfd8dc"/>`
    + K.person({ x: 600, y: 520, s: 1.5, top: '#ff7043', style: 'bun', mood: 'happy' })
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;10 -4;0 0;-10 4;0 0" dur=".5s" repeatCount="indefinite"/>${pic('kefka', 650, 290, 100)}</g>`
    + pic('pasta', 290, 330, 120) + pic('pohar', 900, 320, 110)
    + `<g transform="translate(1070 300)"><path d="M-40 -90h80M-40 90h80" stroke="#8d6e63" stroke-width="12" stroke-linecap="round"/><path d="M-32 -84q0 60 32 84q-32 24 -32 78h64q0 -54 -32 -78q32 -24 32 -84z" fill="#e3f2fd" stroke="#90a4ae" stroke-width="4"/><path d="M-26 -78h52l-26 70z" fill="#ffca28"><animate attributeName="d" values="M-26 -78h52l-26 70z;M-6 -20h12l-6 12z;M-26 -78h52l-26 70z" dur="12s" repeatCount="indefinite"/></path><path d="M-28 84h56q0 -10 -28 -50q-28 40 -28 50z" fill="#ffca28"><animate attributeName="d" values="M-4 84h8q0 -2 -4 -6q-4 4 -4 6z;M-28 84h56q0 -10 -28 -50q-28 40 -28 50z;M-4 84h8q0 -2 -4 -6q-4 4 -4 6z" dur="12s" repeatCount="indefinite"/></path></g>`
    + bob(pic('zub', 150, 160, 140), -8, 1.6)),
   points: [
    { t: 'Kefka', d: 'Detská kefka s mäkkými štetinkami. Meníme ju asi každé tri mesiace.', e: 'Kefka čistí zúbky.', ic: 'star', x: 59, y: 37 },
    { t: 'Pasta', d: 'Detská pasta, veľká ako hrášok.', e: 'Trochu pasty.', ic: 'drop', x: 24, y: 63 },
    { t: 'Pohárik', d: 'Na vodu, ktorou namočíme kefku.', e: 'Pohárik s vodou.', ic: 'drop', x: 75, y: 62 },
    { t: 'Presýpacie hodiny', d: 'Čistíme asi dve minúty, kým sa piesok presype.', e: 'Čistím dve minúty.', ic: 'sun', x: 89, y: 26 },
    { t: 'Zdravý zúbok', d: 'Zúbok sa teší, keď ho čistíme ráno a večer.', e: 'Zúbok sa teší.', ic: 'star', x: 13, y: 47 }] },
  pics: { groups: [G('Čistíme zuby', [P('kefka', 'kefka'), P('pasta', 'pasta'), P('pohárik', 'pohar')]), G('Zubom chutí', [P('jablko', 'jablko'), P('mrkva', 'mrkva'), P('syr', 'syr')]), G('Zubom škodí', [P('cukrík', 'cukrik'), P('lízanka', 'lizanka')]), G('Zúbky', [P('zdravý zub', 'zub'), P('pokazený zub', 'pokazeny_zub')], 2)] },
  cards: [{ q: 'Kedy si čistíme zuby?', a: 'Ráno a večer.' }, { q: 'Koľko pasty dáme na kefku?', a: 'Ako hrášok.' }, { q: 'Ako dlho čistíme zuby?', a: 'Asi dve minúty.' }, { q: 'Čo zubom škodí?', a: 'Sladkosti a sladké nápoje.' }, { q: 'Prečo chodíme k zubárovi, aj keď nič nebolí?', a: 'Aby zúbky skontroloval a nezačali bolieť.', l: 2 }, { q: 'Čo robíme s pastou po čistení?', a: 'Vypľujeme ju.', l: 2 }],
  quiz: [{ q: 'Čím si čistíme zuby?', o: ['Kefkou', 'Hrebeňom', 'Lyžicou'], k: 0, w: 'Zuby čistíme zubnou kefkou.' }, { q: 'Čo zubom chutí?', o: ['Jablko', 'Lízanka', 'Cukrík'], k: 0, w: 'Jablko je pre zuby dobré.' }, { q: 'Kedy si čistíme zuby?', o: ['Ráno a večer', 'Len v nedeľu', 'Nikdy'], k: 0, w: 'Dvakrát denne.' }, { q: 'Koľko pasty stačí?', o: ['Ako hrášok', 'Plná kefka', 'Celá tuba'], k: 0, w: 'Deťom stačí pasta veľká ako hrášok.', l: 2 }] } },

/* =============================== 8. OBLIEKAME SA PODĽA POČASIA =============================== */
{
 id: 'ms-oblecenie', title: 'Obliekame sa podľa počasia', aka: ['Oblečenie', 'Čo si oblečiem', 'Počasie a oblečenie', 'Obliekanie', 'Zima, dážď, leto'], subject: 'Materská škola', grade: 0, kind: 'porovnanie', rec: 'scene',
 why: 'Tri deti v troch počasiach: v zime, v daždi a v lete. Deti hľadajú, čo si kto obliekol, a prečo.',
 alts: [['pics', 'Triedenie oblečenia podľa počasia a hra Nájdi obrázok.'], ['cards', 'Na hádanky.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Identifikuje prvky počasia a realizuje krátkodobé pozorovania zmien v počasí.', `${CaP} · Vnímanie prírody`), S('Ovláda základné sebaobslužné činnosti.', `${ZaP} · Hygiena a sebaobslužné činnosti`), S('Uvedomuje si zmeny v prírode počas roka.', `${CaP} · Vnímanie prírody`)],
 snd: { 'Keď prší': 'dazd', 'Keď je zima': 'vietor' },
 method: { goals: ['Dieťa vyberie oblečenie podľa počasia.', 'Dieťa pomenuje časti oblečenia.', 'Dieťa sa samo oblečie v správnom poradí.'],
  plan: [['5 min', 'Pozrime sa z okna: aké je dnes počasie?'], ['10 min', 'Obrázok: tri deti v troch počasiach.'], ['10 min', 'Triedenie oblečenia a obliekanie bábiky.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Čo si oblečieš, keď prší?', 'Prečo si v lete dávame šiltovku?'] },
 guide: { primer: 'Oblečenie nás chráni pred zimou, dažďom aj slnkom. V zime si obliekame teplú bundu, čiapku, šál a rukavice, aby nám nebolo zima a neochoreli sme. Keď prší, pomôže pršiplášť, gumáky a dáždnik. V lete nosíme ľahké oblečenie, tričko a sandále, a na hlavu šiltovku alebo klobúk proti slnku. Deti sa učia obliekať samy a v správnom poradí: najprv nohavice a ponožky, potom topánky, bunda, čiapka a nakoniec rukavice. Užitočná je aj vrstva navyše: keď je ráno chladno a cez deň teplo, vyzlečieme sa. Pozorovanie počasia z okna každé ráno spája tému s kalendárom počasia.',
  steps: [
   { time: '5 min', do: 'Pozrite sa z okna a dohodnite sa, aké je počasie.', say: 'Je teplo, alebo zima? Prší?', check: 'Dieťa opíše počasie jedným slovom.' },
   { time: '10 min', do: 'Prejdite obrázok: kto má čo oblečené a prečo.', say: 'Prečo má chlapec v daždi gumáky?', check: 'Dieťa spojí oblečenie s počasím.' },
   { time: '10 min', do: 'Triedenie obrázkov a obliekanie bábiky alebo seba.', check: 'Dieťa zoradí, čo si oblečie skôr.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde rukavice podľa slova.' }],
  traps: [['V lete netreba nič na hlavu.', 'Na slnku nosíme šiltovku alebo klobúk, chráni pred úpalom.'], ['Rukavice si oblečiem ako prvé.', 'Rukavice až nakoniec, inak sa ťažko zapína bunda.'], ['Keď svieti slnko, nemôže byť zima.', 'Aj v zime svieti slnko a je mráz. Pozrieme sa na teplomer alebo von.']],
  qa: [['Ako učiť deti obliekať sa samé?', 'Obrázkový postup pri vešiakoch, dostatok času a pochvala za každý krok.'], ['Ako spojiť tému s pozorovaním počasia?', 'Každé ráno nalepte na kalendár počasia obrázok a dieťa vyberie oblečenie pre bábiku.']] },
 forms: {
  scene: { svg: svg(`<rect width="400" height="640" fill="#e3f2fd"/><rect x="400" width="400" height="640" fill="#cfd8dc"/><rect x="800" width="400" height="640" fill="#fff8e1"/>`
    + `<rect y="500" width="400" height="140" fill="#fff"/><rect x="400" y="500" width="400" height="140" fill="#90a4ae"/><rect x="800" y="500" width="400" height="140" fill="#aed581"/>`
    + Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 47) % 380 + 10}" cy="20" r="${4 + i % 3}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 10 : -10} 480" dur="${5 + i % 3}s" begin="${(i * 0.3).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join('')
    + K.cloud({ x: 600, y: 90, s: 1.4, color: '#78909c' }) + rain(480, 740, 120, 500) + K.sun({ x: 1000, y: 100, s: .9 })
    + `<g transform="translate(200 330)">${pic('bunda', 0, 40, 200)}${pic('ciapka', 0, -110, 120)}${pic('sal', 0, -40, 90)}${pic('rukavice', -100, 90, 80)}</g>`
    + `<g transform="translate(600 330)">${pic('plastenka', 0, 40, 210)}${pic('gumaky', 0, 170, 100)}${bob(pic('dazdnik', 70, -130, 150), -4, 1.5)}</g>`
    + `<g transform="translate(1000 330)">${pic('tricko', 0, 40, 190)}${pic('siltovka', 0, -110, 110)}${pic('sandale', 0, 170, 110)}</g>`),
   points: [
    { t: 'Keď je zima', d: 'Bunda, čiapka, šál a rukavice nás zahrejú.', e: 'V zime bunda a čiapka.', ic: 'snow', x: 17, y: 8 },
    { t: 'Keď prší', d: 'Pršiplášť, gumáky a dáždnik nás chránia pred dažďom.', e: 'V daždi gumáky.', ic: 'rain', x: 50, y: 32 },
    { t: 'Keď je teplo', d: 'Tričko, sandále a šiltovka proti slnku.', e: 'V lete tričko.', ic: 'sun', x: 83, y: 8 },
    { t: 'Rukavice', d: 'Oblečieme si ich ako posledné.', e: 'Rukavice nakoniec.', ic: 'star', x: 8, y: 77, l: 2 },
    { t: 'Šiltovka', d: 'Chráni hlavu a oči pred slnkom.', e: 'Šiltovka na slnko.', ic: 'sun', x: 93, y: 32, l: 2 }] },
  pics: { groups: [G('Keď je zima', [P('bunda', 'bunda'), P('čiapka', 'ciapka'), P('šál', 'sal'), P('rukavice', 'rukavice')]), G('Keď prší', [P('pršiplášť', 'plastenka'), P('gumáky', 'gumaky'), P('dáždnik', 'dazdnik')]), G('Keď je teplo', [P('tričko', 'tricko'), P('šiltovka', 'siltovka'), P('sandále', 'sandale'), P('plavky', 'plavky', 2)])] },
  cards: [{ q: 'Čo si oblečieš, keď sneží?', a: 'Bundu, čiapku, šál a rukavice.' }, { q: 'Čo si obuješ, keď prší?', a: 'Gumáky.' }, { q: 'Čo si dáš na hlavu v lete?', a: 'Šiltovku alebo klobúk.' }, { q: 'Čo si oblečieš ako posledné?', a: 'Rukavice.' }, { q: 'Ráno je chladno a poobede teplo. Čo urobíš?', a: 'Oblečiem si vrstvu navyše a potom ju vyzlečiem.', l: 2 }, { q: 'Prečo nosíme v zime čiapku?', a: 'Aby nám nebolo zima a neochoreli sme.', l: 2 }],
  quiz: [{ q: 'Čo si vezmeš, keď prší?', o: ['Dáždnik', 'Plavky', 'Sandále'], k: 0, w: 'Dáždnik nás chráni pred dažďom.' }, { q: 'Čo patrí k zime?', o: ['Rukavice', 'Šiltovka', 'Tričko'], k: 0, w: 'Rukavice hrejú ruky.' }, { q: 'Čo si dáš na hlavu, keď svieti slnko?', o: ['Šiltovku', 'Gumáky', 'Šál'], k: 0, w: 'Šiltovka chráni pred slnkom.' }, { q: 'Čo si oblečieš skôr?', o: ['Bundu', 'Rukavice'], k: 0, w: 'Rukavice až nakoniec.', l: 2 }] } },

/* =============================== 9. NA IHRISKU =============================== */
{
 id: 'ms-ihrisko', title: 'Na ihrisku', aka: ['Ihrisko', 'Bezpečne na ihrisku', 'Hojdačka a šmýkačka', 'Pohyb vonku', 'Pravidlá hry'], subject: 'Materská škola', grade: 0, kind: 'pojmy', rec: 'scene',
 why: 'Ihrisko na obrázku sa hýbe: hojdačka sa hojdá, lopta skáče. Deti hovoria, ako sa na čom hrať bezpečne.',
 alts: [['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['cards', 'Na pravidlá a situácie.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Uvádza, prečo je pohyb dôležitý pre zdravie človeka.', `${ZaP} · Zdravie a zdravý životný štýl`), S('Rešpektuje dohodnuté pravidlá spoločensky prijateľného správania.', `${CaS} · Základy etikety`)],
 snd: { 'Hojdačka': 'hojdacka', Lopta: 'lopta', hojdačka: 'hojdacka', lopta: 'lopta' },
 method: { goals: ['Dieťa pomenuje päť vecí na ihrisku.', 'Dieťa povie pravidlo bezpečnej hry pri hojdačke a šmýkačke.', 'Dieťa vie, prečo je pohyb vonku dobrý pre zdravie.'],
  plan: [['5 min', 'Čo máš na ihrisku najradšej?'], ['10 min', 'Obrázok ihriska a pravidlá.'], ['10 min', 'Pohybová hra vonku alebo v herni.'], ['5 min', 'Hra Nájdi obrázok.']],
  ask: ['Prečo čakáme, kým sa hojdačka zastaví?', 'Prečo je dobré behať vonku?'] },
 guide: { primer: 'Ihrisko je miesto na pohyb a hru s kamarátmi. Pohyb posilňuje svaly, srdce a pľúca, pomáha dobre spať a mať chuť do jedla. Na ihrisku platia pravidlá, ktoré chránia deti pred úrazom. K hojdačke, na ktorej sa niekto hojdá, nechodíme blízko, počkáme, kým zastaví. Na šmýkačku lezieme po rebríku, šmýkame sa nohami dopredu, jeden po druhom, a dolu odídeme, aby sme uvoľnili miesto. V pieskovisku piesok nehádžeme, lebo môže padnúť do očí. Striedame sa a počkáme, keď je niekto pred nami. Pijeme vodu a v lete nosíme šiltovku. Keď niekto spadne, zavoláme dospelého.',
  steps: [
   { time: '5 min', do: 'Rozhovor: čo deti na ihrisku najradšej robia.', say: 'Čo ti robí najväčšiu radosť?', check: 'Dieťa pomenuje dve veci na ihrisku.' },
   { time: '10 min', do: 'Prejdite obrázok a pri každej veci povedzte pravidlo.', say: 'Ako sa šmýkame bezpečne?', check: 'Dieťa povie pravidlo pre hojdačku a šmýkačku.' },
   { time: '10 min', do: 'Pohybová hra: na znamenie sa deti striedajú pri stanovištiach.', check: 'Dieťa počká, kým príde na rad.' },
   { time: '5 min', do: 'Hra Nájdi obrázok.', check: 'Dieťa nájde šmýkačku podľa slova.' }],
  traps: [['Na šmýkačke sa šmýkame hlavou dopredu.', 'Šmýkame sa nohami dopredu a sedíme.'], ['K hojdačke idem hneď, keď ju chcem.', 'Počkám, kým sa zastaví, a obídem ju zboku.'], ['Piesok môžem hádzať, je mäkký.', 'Piesok v očiach bolí. Piesok nehádžeme.']],
  qa: [['Prečo sú na ihriskách mäkké povrchy?', 'Tlmia pád a chránia deti pred zranením.'], ['Koľko pohybu deti potrebujú?', 'Svetová zdravotnícka organizácia odporúča deťom vo veku 3 až 4 roky aspoň tri hodiny rôzneho pohybu denne, z toho aspoň hodinu svižného. Najlepšie vonku.']] },
 forms: {
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e1f5fe"/>` + K.sun({ x: 1100, y: 80, s: .7 }) + `<path d="M0 360q300 -30 600 0t600 0V640H0z" fill="#aed581"/><rect y="470" width="1200" height="170" fill="#ffcc80" opacity=".5"/>`
    + K.tree({ x: 80, y: 420, s: 1.3 }) + `<g transform="translate(300 400)">${pic('hojdacka', 0, 0, 260).replace(/<path d="M40 14l-6 54M60 14l6 54"[^>]*\/><rect x="28" y="66"[^>]*\/>/, '')}<g><animateTransform attributeName="transform" type="rotate" values="-24 0 -96;24 0 -96;-24 0 -96" dur="2.400s" repeatCount="indefinite"/><path d="M-26 -94l-8 140M26 -94l8 140" stroke="#37474f" stroke-width="5"/><rect x="-60" y="44" width="120" height="20" rx="6" fill="#e53935"/>${K.person({ x: 0, y: 44, s: .7, top: '#1e88e5', style: 'short' })}</g></g>`
    + pic('smykacka', 640, 380, 280) + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;70 70;120 120" keyTimes="0;.3;.7;1" dur="3s" repeatCount="indefinite"/>${K.person({ x: 590, y: 300, s: .7, top: '#43a047', style: 'long' })}</g>`
    + pic('pieskovisko', 900, 530, 220) + pic('kolotoc', 1080, 380, 200)
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -120;0 0;0 -70;0 0" keyTimes="0;.3;.55;.8;1" dur="2s" repeatCount="indefinite"/>${pic('lopta', 470, 560, 80)}</g>`),
   points: [
    { t: 'Hojdačka', d: 'Hojdáme sa sediac. K hojdačke chodíme, až keď zastaví.', e: 'Hojdačka sa hojdá.', ic: 'sun', x: 25, y: 26 },
    { t: 'Šmýkačka', d: 'Lezieme po rebríku a šmýkame sa nohami dopredu, jeden po druhom.', e: 'Šmýkam sa nohami dopredu.', ic: 'mountain', x: 56, y: 33 },
    { t: 'Pieskovisko', d: 'Staviame z piesku, piesok nehádžeme.', e: 'Staviam z piesku.', ic: 'map', x: 75, y: 92 },
    { t: 'Kolotoč', d: 'Točíme sa pomaly a držíme sa.', e: 'Držím sa.', ic: 'star', x: 90, y: 46 },
    { t: 'Lopta', d: 'Hráme sa ďalej od hojdačky, aby sme nikoho netrafili.', e: 'Lopta skáče.', ic: 'people', x: 39, y: 90 }] },
  pics: { groups: [G('Na ihrisku', [P('hojdačka', 'hojdacka'), P('šmýkačka', 'smykacka'), P('pieskovisko', 'pieskovisko'), P('kolotoč', 'kolotoc'), P('lopta', 'lopta')])] },
  cards: [{ q: 'Ako sa šmýkame?', a: 'Nohami dopredu, jeden po druhom.' }, { q: 'Kedy ideme k hojdačke?', a: 'Keď zastaví.' }, { q: 'Čo nerobíme v pieskovisku?', a: 'Nehádžeme piesok.' }, { q: 'Prečo je dobré hýbať sa vonku?', a: 'Posilňuje to svaly, srdce aj pľúca.' }, { q: 'Čo urobíš, keď kamarát spadne?', a: 'Zavolám dospelého.', l: 2 }, { q: 'Ako sa striedame?', a: 'Počkám, kým príde na rad, a potom pustím ďalšieho.', l: 2 }],
  quiz: [{ q: 'Ako sa šmýkame bezpečne?', o: ['Nohami dopredu', 'Hlavou dopredu', 'Postojačky'], k: 0, w: 'Šmýkame sa nohami dopredu.' }, { q: 'Čo robíme s pieskom?', o: ['Staviame z neho', 'Hádžeme ho', 'Jeme ho'], k: 0, w: 'Z piesku staviame.' }, { q: 'Kedy ideme k hojdačke?', o: ['Keď zastaví', 'Keď sa hojdá najrýchlejšie', 'Hneď'], k: 0, w: 'Počkáme, kým zastaví.' }, { q: 'Prečo sa hýbeme?', o: ['Sme zdraví a silní', 'Aby sme boli unavení', 'Aby sme nemuseli jesť'], k: 0, w: 'Pohyb posilňuje telo.', l: 2 }] } },

/* =============================== 10. OD ZRNKA K CHLEBU =============================== */
{
 id: 'ms-chlieb', title: 'Od zrnka k chlebu', aka: ['Chlieb', 'Obilie', 'Roľník, mlynár, pekár', 'Ako sa robí chlieb', 'Múka'], subject: 'Materská škola', grade: 0, kind: 'proces', rec: 'timeline',
 why: 'Časová os ukáže cestu od zrnka na poli cez mlyn až po chlieb na stole. Mlyn klepoce a pec praská.',
 alts: [['scene', 'Krajina s poľom, mlynom a pekárňou.'], ['pics', 'Obrázky so slovom a hra Nájdi obrázok.'], ['quiz', 'Na overenie.']],
 std: [], svpms: [S('Pozná niektoré tradičné remeslá.', `${CSP} · Remeslá a profesie`), S('Pozná základnú pracovnú náplň vybraných profesií (napr. lekár, šofér, učiteľ, policajt).', `${CSP} · Remeslá a profesie`), S('Opíše podmienky zabezpečujúce klíčenie a rast rastliny.', `${CaP} · Rastliny`)],
 snd: { Mlyn: 'mlyn', Pekáreň: 'piecka', Kombajn: 'motor', mlyn: 'mlyn', kombajn: 'motor' },
 method: { goals: ['Dieťa zoradí kroky od zrnka k chlebu.', 'Dieťa pomenuje roľníka, mlynára a pekára a povie, čo robia.', 'Dieťa vie, že obilie potrebuje na rast vodu, slnko a pôdu.'],
  plan: [['5 min', 'Ochutnávka chleba: z čoho je?'], ['10 min', 'Časová os: od zrnka k chlebu.'], ['10 min', 'Obrázok krajiny: kto čo robí.'], ['5 min', 'Hra: zoraď obrázky, potom Nájdi obrázok.']],
  ask: ['Čo potrebuje zrnko, aby vyrástlo?', 'Prečo si chlieb vážime?'] },
 guide: { primer: 'Chlieb sa robí z múky a múka z obilia, najčastejšie z pšenice a raže. Na jeseň alebo na jar roľník zaseje zrná do pôdy. Zrnko potrebuje vodu, teplo a svetlo, vyklíči a vyrastie z neho steblo s klasom, v ktorom dozrejú nové zrná. V lete obilie zožne kombajn, ktorý zrno oddelí od slamy. V mlyne sa zrno zomelie na múku. Kedysi mlyny poháňala voda alebo vietor, dnes elektrina. Pekár zmieša múku s vodou, soľou a kváskom alebo droždím, vymiesi cesto, nechá ho kysnúť a upečie v peci. Chlieb potom kúpime v obchode. Na chlebe pracuje veľa ľudí, preto ním neplytváme.',
  steps: [
   { time: '5 min', do: 'Deti ochutnajú kúsok chleba a pozrú si zrnká a múku.', say: 'Z čoho je chlieb?', check: 'Dieťa povie, že z múky.' },
   { time: '10 min', do: 'Časová os krok za krokom. Ťuknite na mlyn a pec.', check: 'Dieťa zoradí štyri kroky.' },
   { time: '10 min', do: 'Obrázok krajiny: kto pracuje na poli, v mlyne a v pekárni.', say: 'Čo robí mlynár?', check: 'Dieťa priradí pekára k peci.' },
   { time: '5 min', do: 'Zoraďovanie obrázkov a hra Nájdi obrázok.', check: 'Dieťa nájde mlyn podľa slova.' }],
  traps: [['Chlieb rastie na strome.', 'Chlieb pečie pekár z múky, múka je zo zrna obilia.'], ['Múka je zo zemiakov.', 'Bežná múka je z obilia, najmä z pšenice a raže.'], ['Zrnko vyrastie aj bez vody.', 'Zrnko potrebuje vodu, teplo, svetlo a pôdu.']],
  qa: [['Ako to deťom ukázať naživo?', 'Zasejte pšenicu do misky s hlinou a sledujte klíčenie. Upečte s deťmi jednoduchý chlebík alebo pagáčiky.'], ['Aké obilie poznáme?', 'Pšenicu, raž, jačmeň, ovos a kukuricu.']] },
 forms: {
  timeline: { note: 'Cesta od zrnka k chlebu.', events: [
   { y: '1', t: 'Roľník zaseje zrnká do pôdy.', e: 'Siatie.', ic: 'plant' },
   { y: '2', t: 'Zo zrnka vyrastie obilie s klasom.', e: 'Obilie rastie.', ic: 'sun' },
   { y: '3', t: 'Kombajn obilie zožne.', e: 'Žatva.', ic: 'factory' },
   { y: '4', t: 'V mlyne zomelú zrno na múku.', e: 'Mlyn melie.', ic: 'cloud' },
   { y: '5', t: 'Pekár zamiesi cesto a upečie chlieb.', e: 'Pekár pečie.', ic: 'sun' },
   { y: '6', t: 'Chlieb kúpime v obchode a jeme ho.', e: 'Jeme chlieb.', ic: 'people', l: 2 }] },
  scene: { svg: svg(`<rect width="1200" height="640" fill="#e3f2fd"/>` + K.sun({ x: 120, y: 90, s: .7 }) + `<path d="M0 330q300 -40 600 0t600 -10V640H0z" fill="#c5e1a5"/><path d="M0 380h560v260H0z" fill="#ffe082"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${14 + (i % 20) * 27} ${430 + Math.floor(i / 20) * 110}v-40" stroke="#c49000" stroke-width="3"/><ellipse cx="${14 + (i % 20) * 27}" cy="${384 + Math.floor(i / 20) * 110}" rx="5" ry="12" fill="#ffca28"/>`).join('')}`
    + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-240 0;0 0" dur="10s" repeatCount="indefinite"/>${pic('kombajn', 440, 470, 200)}</g>`
    + `<g transform="translate(760 330)"><path d="M-60 120L-40 -40h80l20 160z" fill="#efebe9" stroke="#5d4037" stroke-width="5"/><path d="M-50 -40l50 -50l50 50z" fill="#8d6e63"/><rect x="-14" y="60" width="28" height="60" fill="#6d4c41"/><g transform="translate(0 -40)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite"/>${[0, 90, 180, 270].map(a => `<path d="M0 0L-16 -120h32z" transform="rotate(${a})" fill="#fff8e1" stroke="#5d4037" stroke-width="4"/>`).join('')}</g><circle r="10" fill="#5d4037"/></g></g>`
    + `<g transform="translate(1040 420)"><rect x="-110" y="-120" width="220" height="140" fill="#ffccbc" stroke="#8d6e63" stroke-width="5"/><path d="M-130 -110l130 -80l130 80z" fill="#bf360c"/><rect x="-70" y="-70" width="70" height="60" rx="30" fill="#4e342e"/><path d="M-64 -24q30 -40 58 0" fill="#ff7043"><animate attributeName="opacity" values=".6;1;.6" dur=".8s" repeatCount="indefinite"/></path><rect x="40" y="-200" width="30" height="80" fill="#8d6e63"/>${[0, 1, 2].map(i => `<circle cx="55" cy="-210" r="${14 + i * 6}" fill="#cfd8dc" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;${20 + i * 10} -80" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;0" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle>`).join('')}</g>`
    + pic('chlieb', 1040, 560, 130)),
   points: [
    { t: 'Pole', d: 'Roľník zaseje zrnká, z nich vyrastie obilie s klasmi.', e: 'Na poli rastie obilie.', ic: 'plant', x: 15, y: 56 },
    { t: 'Kombajn', d: 'V lete obilie zožne a oddelí zrno od slamy.', e: 'Kombajn žne.', ic: 'factory', x: 37, y: 88 },
    { t: 'Mlyn', d: 'Zrno sa v mlyne zomelie na múku.', e: 'Mlyn melie múku.', ic: 'cloud', x: 63, y: 26 },
    { t: 'Pekáreň', d: 'Pekár z múky, vody, soli a kvásku upečie chlieb.', e: 'Pekár pečie.', ic: 'sun', x: 87, y: 38 },
    { t: 'Chlieb', d: 'Voňavý chlieb kúpime v obchode. Neplytváme ním.', e: 'Chlieb na stôl.', ic: 'star', x: 80, y: 88 }] },
  pics: { groups: [G('Od zrnka k chlebu', [P('zrnko', 'semienko'), P('klas', 'klas'), P('kombajn', 'kombajn'), P('mlyn', 'mlyn'), P('múka', 'muka'), P('pekár', 'pekar'), P('chlieb', 'chlieb')])] },
  cards: [{ q: 'Z čoho je chlieb?', a: 'Z múky.' }, { q: 'Z čoho je múka?', a: 'Zo zrna obilia.' }, { q: 'Kto pečie chlieb?', a: 'Pekár.' }, { q: 'Kde sa melie múka?', a: 'V mlyne.' }, { q: 'Čo potrebuje zrnko, aby vyrástlo?', a: 'Vodu, teplo, svetlo a pôdu.', l: 2 }, { q: 'Prečo chlebom neplytváme?', a: 'Pracovalo na ňom veľa ľudí a je to jedlo.', l: 2 }],
  quiz: [{ q: 'Kto pečie chlieb?', o: ['Pekár', 'Hasič', 'Lekár'], k: 0, w: 'Chlieb pečie pekár.' }, { q: 'Kde sa melie múka?', o: ['V mlyne', 'V obchode', 'V škôlke'], k: 0, w: 'Múka sa melie v mlyne.' }, { q: 'Čo zožne obilie?', o: ['Kombajn', 'Bicykel', 'Lietadlo'], k: 0, w: 'Kombajn žne obilie.' }, { q: 'Čo je prvé?', o: ['Zrnko', 'Múka', 'Chlieb'], k: 0, w: 'Najprv zasejeme zrnko.', l: 2 }] } },
];
