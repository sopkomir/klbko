// Dávka 15 (14. 12.): 10 tém v predmetoch s najmenej témami. Scény v sceny-davka15.mjs (telesná s piktogramami).
const G = (primer, steps, traps, qa) => ({ primer, steps: steps.map(([time, d, check, say]) => (say ? { time, do: d, say, check } : { time, do: d, check })), traps, qa });
const M = (goals, plan, ask) => ({ goals, plan, ask });
const PLACE = '<svg viewBox="0 0 1200 640"><rect width="1200" height="640" fill="#fff"><animate attributeName="opacity" values="1;1" dur="1s" repeatCount="indefinite"/></rect></svg>';
const pt = (t, d, e, ic, l) => ({ t, d, e, ic, x: 50, y: 50, ...(l ? { l } : {}) });
const Q = (q, o, w) => ({ q, o, k: 0, w });
const C = (q, a, l) => (l ? { q, a, l } : { q, a });
const K = (t, l) => (l ? { t, l } : { t });

export default [
/* 1 */
{
 id: 'basketbal', title: 'Basketbal: dribling, prihrávka, streľba', aka: ['Basketbal', 'Dribling', 'Streľba na kôš', 'Kroky v basketbale', 'Loptové hry'], subject: 'Telesná a športová výchova', grade: 6, kind: 'pojmy', rec: 'scene',
 why: 'Hráč driblinguje, prihrá spoluhráčovi a ten strieľa na kôš. Lopta letí po oblúku do koša, aby žiaci videli správny pohyb aj pravidlá.',
 alts: [['mind', 'Keď triedite herné činnosti a pravidlá.'], ['cards', 'Na pravidlá.'], ['quiz', 'Na overenie.']],
 std: ['S2165', 'S2162'],
 method: M(['Žiak predvedie dribling pravou aj ľavou rukou.', 'Žiak prihrá obojručne trčením od pŕs.', 'Žiak vystrelí na kôš a opíše pravidlo krokov.'],
  [['5 min', 'Rozcvička s loptou.'], ['10 min', 'Animácia: dribling, prihrávka, streľba.'], ['25 min', 'Stanovištia a hra 3 na 3.'], ['5 min', 'Reflexia.']],
  ['Prečo sa pri driblingu nepozeráme na loptu?', 'Ako zabrániť krokom?']),
 guide: G('Basketbal hrajú dve päťčlenné družstvá, cieľom je hodiť loptu do koša súpera, ktorý visí vo výške 3,05 m. Kôš z poľa má hodnotu 2 body, spoza trojbodového oblúka 3 body, trestný hod 1 bod. Loptu nesmieme niesť: s loptou v rukách môže hráč urobiť najviac dva kroky, inak sú to kroky (priestupok). Dribling je odrážanie lopty jednou rukou od zeme, prstami, nie dlaňou, lopta skáče do výšky pása, pohľad je hore na ihrisko. Dvojitý dribling (driblovať, chytiť a znova driblovať) je priestupok. Prihrávka obojručná trčením od pŕs letí rovno k spoluhráčovi, pri prihrávke o zem sa lopta odrazí asi v dvoch tretinách vzdialenosti. Streľba: kolená pokrčené, lakeť pod loptou, vystretie paže a mávnutie zápästím, lopta letí po oblúku. Dvojtakt je streľba v pohybe po dvoch krokoch. Osobná chyba je nedovolený kontakt so súperom. Basketbal vymyslel James Naismith v roku 1891 v USA.',
  [['5 min', 'Rozcvička s loptou, dribling na mieste.', 'Žiaci zahrejú zápästia.'], ['10 min', 'Animácia, ťuknutím na prvky.', 'Žiak opíše streľbu.', 'Koľko krokov môžem urobiť s loptou v rukách?'], ['25 min', 'Stanovištia: dribling slalom, prihrávky v dvojici, streľba, potom 3 na 3.', 'Žiak dodrží pravidlo krokov.'], ['5 min', 'Reflexia fair play.', 'Žiak zhodnotí hru.']],
  [['Pri driblingu sa pozerám na loptu.', 'Pohľad je hore na ihrisko, loptu cítim prstami.'], ['S loptou v rukách môžem bežať.', 'Najviac dva kroky, potom musím prihrať alebo vystreliť.'], ['Každý kôš má 2 body.', 'Spoza oblúka 3 body, trestný hod 1 bod.']],
  [['Prečo je kôš vo výške 3,05 m?', 'Naismith pripevnil košíky na balkón telocvične, ktorý bol práve v tejto výške, a ostalo to tak.'], ['Prečo má lopta ryhy?', 'Pomáhajú lepšie úchopu a roztočeniu lopty pri streľbe.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Dribling', 'Odrážanie lopty prstami, lopta po pás, pohľad hore.', 'Lopta skáče.', 'star'),
   pt('Prihrávka', 'Obojručne trčením od pŕs, rovno k spoluhráčovi.', 'Posielam loptu.', 'map'),
   pt('Streľba', 'Lakeť pod loptou, vystretie, mávnutie zápästím.', 'Hádžem na kôš.', 'bolt'),
   pt('Kôš', 'Vo výške 3,05 m, 2 alebo 3 body.', 'Sem patrí lopta.', 'castle'),
   pt('Trojbodový oblúk', 'Kôš spoza oblúka má 3 body.', 'Ďaleká čiara.', 'map', 2)] },
  mind: { center: 'Basketbal', branches: [{ t: 'Herné činnosti', ic: 'star', kids: [K('dribling'), K('prihrávka'), K('streľba'), K('dvojtakt', 2)] }, { t: 'Pravidlá', ic: 'book', kids: [K('kroky'), K('dvojitý dribling'), K('osobná chyba', 2)] }, { t: 'Body', ic: 'crown', kids: [K('2 body z poľa'), K('3 body spoza oblúka'), K('1 bod trestný hod')] }] },
  cards: [C('Koľko hráčov má družstvo na ihrisku?', '5'), C('V akej výške je kôš?', '3,05 m'), C('Čo sú kroky?', 'viac ako dva kroky s loptou v rukách'), C('Koľko bodov má kôš spoza oblúka?', '3'), C('Kto vymyslel basketbal?', 'James Naismith v roku 1891', 2)],
  quiz: [Q('Pri driblingu sa pozeráme…', ['hore na ihrisko', 'stále na loptu', 'na zem'], 'Pohľad hore.'), Q('Trestný hod má…', ['1 bod', '3 body', '5 bodov'], '1 bod.'), Q('Dvojitý dribling je…', ['priestupok', 'povolený trik', 'druh streľby'], 'Priestupok.'), Q('Pri streľbe je lakeť…', ['pod loptou', 'za hlavou', 'pri tele vystretý'], 'Lakeť pod loptou.')],
  vvn: { know: ['Aké pravidlá basketbalu poznáš?'], want: ['Čo chceš zlepšiť?'], learned: ['Opíš streľbu na kôš v troch krokoch.'] } } },
/* 2 */
{
 id: 'stafeta', title: 'Štafetový beh: odovzdávka kolíka', aka: ['Štafeta', 'Štafetový beh', 'Odovzdávka kolíka', 'Beh 4 × 60 m', 'Atletika'], subject: 'Telesná a športová výchova', grade: 6, kind: 'proces', rec: 'scene',
 why: 'Štyria bežci na dráhe: prvý dobieha, druhý sa rozbieha v odovzdávacom území a kolík prejde z ruky do ruky bez zastavenia.',
 alts: [['timeline', 'Keď ide o poradie úsekov.'], ['cards', 'Na pravidlá.'], ['quiz', 'Na overenie.']],
 std: ['S2162', 'S2179'],
 method: M(['Žiak odovzdá a prevezme kolík v behu.', 'Žiak opíše odovzdávacie územie.', 'Žiak spolupracuje v družstve.'],
  [['5 min', 'Rozcvička a bežecká abeceda.'], ['10 min', 'Animácia odovzdávky.'], ['25 min', 'Nácvik odovzdávky v chôdzi, v kluse a v behu, štafety.'], ['5 min', 'Vyhodnotenie.']],
  ['Prečo nesmie prijímajúci bežec stáť?', 'Čo rozhoduje o víťazstve štafety?']),
 guide: G('Štafetový beh je atletická disciplína družstiev. Najznámejšie sú štafety 4 × 100 m a 4 × 400 m, v škole 4 × 60 m. Každý bežec zabehne svoj úsek a odovzdá kolík ďalšiemu. Odovzdávka sa musí uskutočniť v odovzdávacom území (pri 4 × 100 m dlhom 30 m), inak je štafeta diskvalifikovaná. Prijímajúci bežec sa rozbieha včas, keď odovzdávajúci dobehne ku kontrolnej značke, aby obaja bežali pri odovzdávke takmer rovnakou rýchlosťou. Odovzdávajúci zvolá „hop“ a prijímajúci vystrčí ruku dozadu dlaňou hore alebo dole, pohľad má dopredu. Kolík sa podáva zdola alebo zhora jedným rýchlym pohybom. Prvý bežec štartuje z bloku a nesie kolík v pravej ruke po vnútornej strane dráhy, potom sa ruky striedajú. Ak kolík spadne, musí ho zdvihnúť ten, kto ho stratil. O víťazstve nerozhoduje len rýchlosť bežcov, ale aj plynulé odovzdávky.',
  [['5 min', 'Rozcvička a bežecká abeceda.', 'Žiaci sú zahriati.'], ['10 min', 'Animácia, ťuknutím na prvky.', 'Žiak opíše odovzdávku.', 'Kde musí kolík zmeniť majiteľa?'], ['25 min', 'Nácvik v chôdzi, v kluse a v behu, potom štafety.', 'Družstvo odovzdá kolík v území.'], ['5 min', 'Vyhodnotenie časov.', 'Žiak navrhne zlepšenie.']],
  [['Prijímajúci čaká na mieste.', 'Rozbieha sa včas, aby mal pri odovzdávke rýchlosť.'], ['Kolík sa môže hodiť.', 'Kolík sa podáva z ruky do ruky v odovzdávacom území.'], ['Vyhrá štafeta s najrýchlejším bežcom.', 'Rozhodujú aj plynulé odovzdávky celého družstva.']],
  [['Prečo sa prijímajúci nepozerá dozadu?', 'Pri pohľade dozadu by spomalil a vybočil z dráhy.'], ['Odkiaľ je slovo štafeta?', 'Z taliančiny, staffetta znamenala posla, ktorý odovzdával správy ďalšiemu.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Odovzdávajúci', 'Dobieha naplno a zvolá hop.', 'Nesie kolík.', 'people'),
   pt('Prijímajúci', 'Rozbieha sa včas, ruku má vzadu, pohľad dopredu.', 'Preberá kolík.', 'people'),
   pt('Kolík', 'Prechádza z ruky do ruky, nesmie sa hodiť.', 'Kolík.', 'star'),
   pt('Odovzdávacie územie', 'Tu musí kolík zmeniť majiteľa.', 'Žlté územie.', 'map'),
   pt('Kontrolná značka', 'Keď ju odovzdávajúci dobehne, prijímajúci štartuje.', 'Značka.', 'cross', 2)] },
  timeline: { note: 'Odovzdávka', events: [{ y: '1', t: 'Odovzdávajúci dobehne ku kontrolnej značke.', e: 'Značka', ic: 'cross' }, { y: '2', t: 'Prijímajúci vyštartuje, pohľad dopredu.', e: 'Štart', ic: 'people' }, { y: '3', t: 'Zvolanie hop, ruka dozadu.', e: 'Hop', ic: 'bolt' }, { y: '4', t: 'Kolík prejde z ruky do ruky v území.', e: 'Odovzdávka', ic: 'star' }, { y: '5', t: 'Nový bežec beží naplno svoj úsek.', e: 'Úsek', ic: 'people' }] },
  cards: [C('Kde sa odovzdáva kolík?', 'v odovzdávacom území'), C('Kedy štartuje prijímajúci?', 'keď odovzdávajúci dobehne kontrolnú značku'), C('Čo zvolá odovzdávajúci?', 'hop'), C('Kto zdvihne spadnutý kolík?', 'ten, kto ho stratil'), C('Aká dlhá je štafeta 4 × 100 m?', '400 m', 2)],
  quiz: [Q('Kolík sa odovzdáva…', ['v odovzdávacom území', 'kdekoľvek', 'až v cieli'], 'V území.'), Q('Prijímajúci sa pozerá…', ['dopredu', 'dozadu na kolík', 'na tribúnu'], 'Dopredu.'), Q('V štafete 4 × 60 m beží…', ['štyria bežci', 'jeden bežec štyrikrát', 'šesť bežcov'], 'Štyria.'), Q('Pri odovzdávke majú obaja…', ['podobnú rýchlosť', 'zastaviť', 'skočiť'], 'Plynulá odovzdávka.')],
  vvn: { know: ['Bežal si už štafetu?'], want: ['Čo je na odovzdávke ťažké?'], learned: ['Opíš odovzdávku kolíka.'] } } },
/* 3 */
{
 id: 'kompozicia', title: 'Kompozícia: rovnováha, rytmus a kontrast', aka: ['Kompozícia', 'Rovnováha v obraze', 'Rytmus', 'Kontrast', 'Dominanta', 'Zlatý rez'], subject: 'Výtvarná výchova', grade: 6, kind: 'pojmy', rec: 'scene',
 why: 'Tvary na plátne sa presúvajú: váhy ukážu rovnováhu, rad kruhov rytmus, čierna a biela kontrast a jeden červený tvar dominantu.',
 alts: [['mind', 'Keď triedite kompozičné princípy.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2437'],
 method: M(['Žiak pomenuje kompozičné princípy: rovnováha, rytmus, kontrast, dominanta.', 'Žiak ich nájde v umeleckom diele alebo fotografii.', 'Žiak vytvorí kompozíciu z vystrihnutých tvarov.'],
  [['5 min', 'Dve fotografie: ktorá je pokojnejšia?'], ['10 min', 'Animácia princípov.'], ['25 min', 'Koláž z tvarov na tému.'], ['5 min', 'Rozbor.']],
  ['Prečo nás priťahuje jediný červený tvar?', 'Kde v obraze umiestniš hlavnú postavu?']),
 guide: G('Kompozícia je usporiadanie prvkov v obraze. Rovnováha: obraz pôsobí vyvážene, keď sú tvary a farby rozložené tak, že žiadna strana „neprevažuje“. Súmerná (symetrická) rovnováha je pokojná a slávnostná, nesúmerná (asymetrická) je živšia: veľký svetlý tvar vyváži malý tmavý. Rytmus vzniká opakovaním tvarov, farieb alebo línií, môže byť pravidelný alebo stupňovaný. Kontrast je výrazný rozdiel: svetlé a tmavé, veľké a malé, teplé a studené, hladké a drsné. Dominanta je najvýraznejší prvok, na ktorý sa pozrieme ako prvý. Pohyb navodzujú šikmé línie a smer pohľadu postáv. Pomocou zlatého rezu alebo pravidla tretín dávame dôležité prvky mimo stredu, približne do tretín obrazu, čo pôsobí prirodzene. Kompozíciu používajú maliari, fotografi, grafici aj tvorcovia plagátov.',
  [['5 min', 'Porovnanie dvoch fotografií.', 'Žiaci opíšu dojem.'], ['10 min', 'Animácia, ťuknutím na princípy.', 'Žiak vysvetlí rovnováhu.', 'Čo je v obraze dominanta?'], ['25 min', 'Koláž z vystrihnutých tvarov s jednou dominantou.', 'Žiak použije rytmus a kontrast.'], ['5 min', 'Rozbor prác.', 'Žiak nájde dominantu u spolužiaka.']],
  [['Vyvážený obraz musí byť súmerný.', 'Aj nesúmerný obraz môže byť vyvážený.'], ['Dominanta je vždy v strede.', 'Často je mimo stredu, v tretinách obrazu.'], ['Kontrast je len čierna a biela.', 'Kontrast môže byť vo veľkosti, farbe, tvare aj materiáli.']],
  [['Čo je pravidlo tretín?', 'Obraz rozdelíme dvoma vodorovnými a dvoma zvislými čiarami na deväť polí, dôležité veci dáme na čiary alebo ich priesečníky.'], ['Prečo pôsobí šikmá čiara dynamicky?', 'Pripomína padanie alebo pohyb, vodorovná je pokojná.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Rovnováha', 'Veľký svetlý tvar vyváži malý tmavý.', 'Obraz je vyvážený.', 'map'),
   pt('Rytmus', 'Opakovanie tvarov, farieb alebo línií.', 'Opakuje sa.', 'star'),
   pt('Kontrast', 'Svetlé a tmavé, veľké a malé.', 'Veľký rozdiel.', 'sun'),
   pt('Dominanta', 'Najvýraznejší prvok, vidíme ho prvý.', 'Hlavná vec.', 'crown'),
   pt('Pravidlo tretín', 'Dôležité prvky dávame do tretín obrazu.', 'Mriežka.', 'map', 2)] },
  mind: { center: 'Kompozícia', branches: [{ t: 'Rovnováha', ic: 'map', kids: [K('súmerná'), K('nesúmerná')] }, { t: 'Rytmus', ic: 'star', kids: [K('pravidelný'), K('stupňovaný', 2)] }, { t: 'Kontrast', ic: 'sun', kids: [K('svetlo a tma'), K('veľké a malé'), K('teplé a studené', 2)] }, { t: 'Dominanta', ic: 'crown', kids: [K('najvýraznejší prvok'), K('pravidlo tretín', 2)] }] },
  cards: [C('Čo je kompozícia?', 'usporiadanie prvkov v obraze'), C('Čo je dominanta?', 'najvýraznejší prvok obrazu'), C('Ako vzniká rytmus?', 'opakovaním tvarov, farieb alebo línií'), C('Čo je kontrast?', 'výrazný rozdiel, napríklad svetlé a tmavé'), C('Čo je pravidlo tretín?', 'dôležité prvky v tretinách obrazu', 2)],
  quiz: [Q('Opakovanie tvarov vytvára…', ['rytmus', 'kontrast', 'perspektívu'], 'Rytmus.'), Q('Najvýraznejší prvok obrazu je…', ['dominanta', 'pozadie', 'rám'], 'Dominanta.'), Q('Nesúmerný obraz…', ['môže byť vyvážený', 'je vždy nevyvážený', 'nemá kompozíciu'], 'Asymetrická rovnováha.'), Q('Pokojne pôsobí línia…', ['vodorovná', 'šikmá', 'kľukatá'], 'Vodorovná.')],
  vvn: { know: ['Čo robí obrázok pekným?'], want: ['Ktorý princíp chceš vyskúšať?'], learned: ['Nakresli kompozíciu s jednou dominantou.'] } } },
/* 4 */
{
 id: 'perspektiva', title: 'Perspektíva: horizont a úbežník', aka: ['Perspektíva', 'Lineárna perspektíva', 'Úbežník', 'Horizont', 'Vzdušná perspektíva', 'Kreslenie priestoru'], subject: 'Výtvarná výchova', grade: 8, kind: 'proces', rec: 'scene',
 why: 'Na plátne sa kreslí cesta: najprv horizont, potom úbežník a čiary, ktoré sa v ňom zbiehajú. Stromy a stĺpy sa smerom do diaľky zmenšujú.',
 alts: [['timeline', 'Keď kreslíte postup krok za krokom.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2440', 'S2437'],
 method: M(['Žiak určí horizont a úbežník.', 'Žiak nakreslí ulicu alebo cestu v jednobodovej perspektíve.', 'Žiak opíše vzdušnú perspektívu.'],
  [['5 min', 'Fotografia koľajníc: stretnú sa naozaj?'], ['10 min', 'Animácia: kreslíme cestu.'], ['25 min', 'Kresba ulice v jednobodovej perspektíve.'], ['5 min', 'Galéria.']],
  ['Prečo sa koľajnice v diaľke zbiehajú?', 'Kde je horizont, keď si ľahneš na zem?']),
 guide: G('Perspektíva je spôsob, ako na plochom papieri zobraziť priestor. V lineárnej perspektíve sa rovnobežné čiary, ktoré smerujú od nás, zbiehajú do jedného bodu, úbežníka. Úbežník leží na horizonte, vodorovnej čiare vo výške očí pozorovateľa. Keď sedíme, horizont je nízko, keď stojíme na kopci, je vysoko. Predmety rovnakej veľkosti sa smerom k horizontu zmenšujú a ich rozostupy sa skracujú. Jednobodová perspektíva má jeden úbežník (pohľad do ulice, chodby, na koľajnice), dvojbodová dva úbežníky na horizonte (pohľad na roh domu). Vzdušná perspektíva: vzdialené predmety sú bledšie, modrastejšie a menej ostré, lebo medzi nami a nimi je viac vzduchu. Perspektívu skúmali renesanční umelci, napríklad Filippo Brunelleschi a Leonardo da Vinci. Postup: horizont, úbežník, zbiehajúce sa čiary, zvislé a vodorovné hrany, nakoniec detaily.',
  [['5 min', 'Fotografia koľajníc.', 'Žiaci opíšu, čo vidia.'], ['10 min', 'Animácia, ťuknutím na prvky.', 'Žiak ukáže úbežník.', 'Kde leží úbežník?'], ['25 min', 'Kresba ulice v jednobodovej perspektíve.', 'Čiary sa zbiehajú do úbežníka.'], ['5 min', 'Galéria.', 'Žiak nájde chybu v perspektíve.']],
  [['Vzdialené predmety kreslíme rovnako veľké.', 'Smerom k horizontu sa zmenšujú.'], ['Úbežník je kdekoľvek na papieri.', 'Úbežník leží na horizonte.'], ['Horizont je vždy v strede.', 'Horizont je vo výške očí, môže byť nízko aj vysoko.']],
  [['Prečo sú vzdialené hory modré?', 'Vzduch rozptyľuje modré svetlo, preto sú vzdialené veci modrastejšie a bledšie.'], ['Kto objavil lineárnu perspektívu?', 'Okolo roku 1420 ju predviedol architekt Filippo Brunelleschi vo Florencii.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Horizont', 'Vodorovná čiara vo výške očí.', 'Čiara v diaľke.', 'map'),
   pt('Úbežník', 'Bod na horizonte, kde sa zbiehajú čiary.', 'Tu sa čiary stretnú.', 'star'),
   pt('Zbiehajúce sa čiary', 'Rovnobežky smerujúce od nás sa zbiehajú.', 'Čiary k bodu.', 'map'),
   pt('Zmenšovanie', 'Rovnaké stromy sú v diaľke menšie.', 'Malé v diaľke.', 'plant'),
   pt('Vzdušná perspektíva', 'Vzdialené hory sú bledšie a modrastejšie.', 'Bledé hory.', 'mountain', 2)] },
  timeline: { note: 'Kreslíme cestu v perspektíve', events: [{ y: '1', t: 'Horizont vo výške očí.', e: 'Horizont', ic: 'map' }, { y: '2', t: 'Úbežník na horizonte.', e: 'Úbežník', ic: 'star' }, { y: '3', t: 'Okraje cesty k úbežníku.', e: 'Čiary', ic: 'map' }, { y: '4', t: 'Stromy a stĺpy, menšie k horizontu.', e: 'Zmenšovanie', ic: 'plant' }, { y: '5', t: 'Detaily a farby, v diaľke bledšie.', e: 'Detaily', ic: 'sun' }] },
  cards: [C('Čo je úbežník?', 'bod na horizonte, kde sa zbiehajú rovnobežky'), C('Kde je horizont?', 'vo výške očí pozorovateľa'), C('Čo je vzdušná perspektíva?', 'vzdialené veci sú bledšie a modrastejšie'), C('Koľko úbežníkov má jednobodová perspektíva?', 'jeden'), C('Kto predviedol perspektívu okolo roku 1420?', 'Filippo Brunelleschi', 2)],
  quiz: [Q('Úbežník leží na…', ['horizonte', 'okraji papiera', 'strede stromu'], 'Na horizonte.'), Q('Vzdialené predmety kreslíme…', ['menšie', 'väčšie', 'rovnako veľké'], 'Zmenšovanie.'), Q('Horizont je vo výške…', ['očí', 'kolien', 'neba'], 'Výška očí.'), Q('Vzdialené hory sú…', ['bledšie', 'tmavšie', 'ostrejšie'], 'Vzdušná perspektíva.')],
  vvn: { know: ['Kde si videl čiary, ktoré sa zbiehajú?'], want: ['Čo chceš nakresliť v perspektíve?'], learned: ['Nakresli cestu s úbežníkom a tromi stromami.'] } } },
/* 5 */
{
 id: 'elektrina-doma', title: 'Elektrina doma: obvod a bezpečnosť', aka: ['Elektrický obvod', 'Spínač', 'Žiarovka', 'Bezpečnosť pri elektrine', 'Úspora energie', 'Stavebnica'], subject: 'Človek a svet práce', grade: 7, kind: 'proces', rec: 'scene',
 why: 'Stôl so stavebnicou: batéria, vodiče, spínač a žiarovka. Keď sa spínač zopne, prúd tečie a žiarovka svieti. Vedľa izba s pravidlami bezpečnosti.',
 alts: [['mind', 'Keď triedite časti obvodu a pravidlá.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1954', 'S1969', 'S1970'],
 method: M(['Žiak zostaví jednoduchý elektrický obvod podľa schémy.', 'Žiak pomenuje zdroj, vodič, spínač a spotrebič.', 'Žiak dodržiava pravidlá bezpečnosti a šetrí energiou.'],
  [['5 min', 'Čo všetko doma beží na elektrinu?'], ['10 min', 'Animácia obvodu.'], ['25 min', 'Stavebnica alebo virtuálny obvod.'], ['5 min', 'Pravidlá bezpečnosti, kvíz.']],
  ['Prečo žiarovka nesvieti, keď je spínač vypnutý?', 'Ako ušetríš elektrinu doma?']),
 guide: G('Jednoduchý elektrický obvod tvorí zdroj napätia (batéria, akumulátor), vodiče, spínač a spotrebič (žiarovka, motorček, bzučiak). Prúd tečie len uzavretým obvodom: keď spínač zopneme, obvod sa uzavrie a žiarovka svieti, keď ho rozopneme, prúd nepreteká. Obvod zakresľujeme schémou so značkami. V škole pracujeme len s bezpečným napätím do 24 V (batérie, stavebnice). Napätie v zásuvke je 230 V a je životu nebezpečné. Pravidlá: do zásuvky nič nestrkáme, elektrické spotrebiče nepoužívame mokrými rukami ani pri vode, poškodený kábel nepoužívame, zástrčku vyťahujeme za zástrčku, nie za kábel, na stĺpy a transformátory nelezieme, neopravujeme spotrebiče sami. Úspora energie: zhasínať, používať LED žiarovky, nenechávať spotrebiče v pohotovostnom režime, šetriť teplou vodou. Výroba elektriny zaťažuje prírodu, preto sa oplatí šetriť a využívať obnoviteľné zdroje (slnko, voda, vietor).',
  [['5 min', 'Zoznam spotrebičov doma.', 'Trieda spíše desať spotrebičov.'], ['10 min', 'Animácia obvodu, ťuknutím na časti.', 'Žiak pomenuje časti.', 'Čo sa stane, keď spínač rozopneme?'], ['25 min', 'Stavebnica podľa schémy.', 'Žiarovka svieti a spínač ju zhasína.'], ['5 min', 'Pravidlá bezpečnosti, kvíz.', 'Žiak vymenuje tri pravidlá.']],
  [['Prúd tečie aj otvoreným obvodom.', 'Prúd tečie len uzavretým obvodom.'], ['Batéria a zásuvka sú rovnako bezpečné.', 'Zásuvka má 230 V a je životu nebezpečná.'], ['Zástrčku vyťahujem za kábel.', 'Vždy držím zástrčku, kábel sa môže poškodiť.']],
  [['Prečo LED žiarovka šetrí?', 'Väčšinu energie mení na svetlo, nie na teplo, spotrebuje asi päťkrát menej.'], ['Prečo vtáky na drôte nedostanú ranu?', 'Sedia na jednom vodiči a prúd cez ne netečie do zeme, človek pri zemi by ranu dostal.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Batéria', 'Zdroj napätia, bezpečné nízke napätie.', 'Zdroj energie.', 'bolt'),
   pt('Vodič', 'Kábel, ktorým tečie prúd.', 'Drôt.', 'map'),
   pt('Spínač', 'Uzavrie alebo otvorí obvod.', 'Zapne a vypne.', 'cross'),
   pt('Žiarovka', 'Spotrebič, svieti pri uzavretom obvode.', 'Svieti.', 'sun'),
   pt('Zásuvka 230 V', 'Životu nebezpečné napätie, nič do nej nestrkáme.', 'Pozor!', 'cross'),
   pt('Úspora', 'LED žiarovky, zhasínanie, vypínanie spotrebičov.', 'Šetríme.', 'plant', 2)] },
  mind: { center: 'Elektrina doma', branches: [{ t: 'Obvod', ic: 'bolt', kids: [K('zdroj'), K('vodiče'), K('spínač'), K('spotrebič')] }, { t: 'Bezpečnosť', ic: 'cross', kids: [K('nič do zásuvky'), K('nie mokrými rukami'), K('poškodený kábel nepoužívať', 2)] }, { t: 'Úspora', ic: 'plant', kids: [K('LED'), K('zhasínať'), K('vypnúť pohotovostný režim', 2)] }] },
  cards: [C('Uveď štyri časti obvodu.', 'zdroj, vodiče, spínač, spotrebič'), C('Kedy tečie prúd?', 'keď je obvod uzavretý'), C('Aké napätie je v zásuvke?', '230 V, životu nebezpečné'), C('Ako vyťahujeme zástrčku?', 'za zástrčku, nie za kábel'), C('Prečo šetrí LED?', 'mení viac energie na svetlo ako na teplo', 2)],
  quiz: [Q('Žiarovka svieti, keď je obvod…', ['uzavretý', 'otvorený', 'bez batérie'], 'Uzavretý.'), Q('V zásuvke je napätie…', ['230 V', '4,5 V', '1,5 V'], '230 V.'), Q('Spotrebič je…', ['žiarovka', 'spínač', 'vodič'], 'Spotrebič mení energiu.'), Q('Elektrinu ušetríme, keď…', ['zhasíname', 'necháme svietiť', 'nabíjame celú noc'], 'Zhasínať.')],
  vvn: { know: ['Čo doma beží na elektrinu?'], want: ['Čo chceš zostrojiť?'], learned: ['Nakresli schému obvodu so spínačom.'] } } },
/* 6 */
{
 id: 'roboty-stroje', title: 'Roboty a stroje okolo nás', aka: ['Robot', 'Robotika', 'Senzor', 'Motor', 'Automatizácia', 'Stroj a mechanizmus'], subject: 'Človek a svet práce', grade: 8, kind: 'pojmy', rec: 'scene',
 why: 'Robotická ruka na linke: senzor zbadá krabicu, riadiaca jednotka rozhodne a motory pohnú ramenom. Žiaci vidia, ako sa mechanika a elektronika spájajú.',
 alts: [['mind', 'Keď triedite časti robota.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1972'],
 method: M(['Žiak opíše časti robota: senzor, riadiaca jednotka, motor, mechanizmus.', 'Žiak rozlíši stroj, prístroj a mechanizmus.', 'Žiak navrhne jednoduchú úlohu pre robota.'],
  [['5 min', 'Kde ste videli robota?'], ['10 min', 'Animácia linky.'], ['20 min', 'Programovanie robotickej stavebnice alebo hra na robota.'], ['10 min', 'Diskusia o robotoch v práci.']],
  ['Aké práce by si dal robotovi?', 'Čo robot nevie?']),
 guide: G('Stroj je zariadenie, ktoré mení energiu alebo pomáha pri práci (vŕtačka, práčka, traktor). Mechanizmus je časť stroja, ktorá prenáša pohyb (ozubené kolesá, páky, remene, kľukový mechanizmus). Prístroj meria alebo spracúva informácie (teplomer, počítač). Robot spája mechaniku, elektroniku a informatiku: senzory (svetelný, dotykový, ultrazvukový, kamera) zisťujú, čo sa deje okolo, riadiaca jednotka (mikropočítač) podľa programu rozhoduje a akčné členy (motory, servomotory, chápadlá) vykonajú pohyb. Priemyselné roboty zvárajú a lakujú autá, balia výrobky, skladové roboty prenášajú tovar, robotické vysávače upratujú, chirurgické roboty pomáhajú lekárom. Slovo robot vymyslel český spisovateľ Josef Čapek pre hru Karla Čapka R.U.R. (1920), od slova robota, teda drina. Roboty šetria ľudí pri nebezpečnej a únavnej práci, ľudia ich však navrhujú, programujú, opravujú a kontrolujú.',
  [['5 min', 'Rozhovor o robotoch.', 'Žiaci uvedú príklady.'], ['10 min', 'Animácia, ťuknutím na časti.', 'Žiak opíše cestu informácie.', 'Čo robí senzor?'], ['20 min', 'Programovanie stavebnice alebo hra: jeden je robot, druhý programátor.', 'Robot splní úlohu podľa príkazov.'], ['10 min', 'Diskusia: roboty a povolania.', 'Žiak uvedie výhodu a riziko.']],
  [['Robot rozmýšľa ako človek.', 'Robot vykonáva program, rozhoduje podľa údajov zo senzorov.'], ['Každý stroj je robot.', 'Robot má senzory, riadenie a vlastný pohyb podľa programu.'], ['Roboty nepotrebujú ľudí.', 'Ľudia ich navrhujú, programujú, opravujú a kontrolujú.']],
  [['Odkiaľ je slovo robot?', 'Vymyslel ho Josef Čapek pre hru R.U.R. jeho brata Karla, od slova robota.'], ['Koľko robotov pracuje v továrňach?', 'Vo svete viac ako tri a pol milióna priemyselných robotov.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Senzor', 'Zisťuje okolie: svetlo, dotyk, vzdialenosť, obraz.', 'Robot vidí.', 'sun'),
   pt('Riadiaca jednotka', 'Mikropočítač s programom, rozhoduje.', 'Mozog robota.', 'cell'),
   pt('Motor', 'Akčný člen, hýbe ramenom.', 'Pohon.', 'bolt'),
   pt('Robotické rameno', 'Kĺby s motormi, na konci chápadlo, ktoré uchopí a prenesie predmet.', 'Ruka robota.', 'people'),
   pt('Dopravník', 'Mechanizmus s pásom a valcami.', 'Pás.', 'map'),
   pt('Ozubené kolesá', 'Mechanizmus, ktorý prenáša pohyb.', 'Kolieska.', 'star', 2)] },
  mind: { center: 'Robot', branches: [{ t: 'Vníma', ic: 'sun', kids: [K('senzor svetla'), K('kamera'), K('dotykový senzor', 2)] }, { t: 'Rozhoduje', ic: 'cell', kids: [K('riadiaca jednotka'), K('program')] }, { t: 'Koná', ic: 'bolt', kids: [K('motor'), K('chápadlo'), K('kolesá', 2)] }, { t: 'Kde pracuje', ic: 'factory', kids: [K('továreň'), K('sklad'), K('nemocnica', 2)] }] },
  cards: [C('Čo robí senzor?', 'zisťuje, čo sa deje okolo'), C('Čo je riadiaca jednotka?', 'mikropočítač, ktorý podľa programu rozhoduje'), C('Čo je mechanizmus?', 'časť stroja, ktorá prenáša pohyb'), C('Kto vymyslel slovo robot?', 'Josef Čapek'), C('Uveď akčný člen robota.', 'motor, servomotor, chápadlo', 2)],
  quiz: [Q('Robot rozhoduje podľa…', ['programu a senzorov', 'nálady', 'počasia'], 'Program.'), Q('Pohyb prenášajú…', ['ozubené kolesá', 'senzory', 'baterky'], 'Mechanizmus.'), Q('Slovo robot pochádza od…', ['robota, drina', 'robustný', 'rotor'], 'Čapek.'), Q('Kamera je pre robota…', ['senzor', 'motor', 'chápadlo'], 'Vníma obraz.')],
  vvn: { know: ['Kde si videl robota?'], want: ['Akého robota by si postavil?'], learned: ['Opíš cestu: senzor, riadenie, motor.'] } } },
/* 7 */
{
 id: 'pixely', title: 'Obrázok z pixelov', aka: ['Pixel', 'Rastrový obrázok', 'Rozlíšenie', 'Farby v počítači', 'Pixel art', 'Kódovanie obrázka'], subject: 'Informatika', grade: 5, kind: 'pojmy', rec: 'scene',
 why: 'Lupa prejde po obrázku a odhalí štvorčeky. Vedľa sa mriežka vypĺňa podľa kódu riadok po riadku a vznikne obrázok srdca.',
 alts: [['cards', 'Na pojmy.'], ['quiz', 'Na overenie.'], ['mind', 'Keď triedite pojmy.']],
 std: ['S1494', 'S1496'],
 method: M(['Žiak vysvetlí, že digitálny obrázok sa skladá z pixelov.', 'Žiak zakóduje a dekóduje jednoduchý obrázok v štvorcovej sieti.', 'Žiak porovná nízke a vysoké rozlíšenie.'],
  [['5 min', 'Priblíž fotku v mobile čo najviac.'], ['10 min', 'Animácia: lupa a mriežka.'], ['20 min', 'Kódovanie obrázkov vo dvojiciach.'], ['10 min', 'Pixel art a kvíz.']],
  ['Prečo sa fotka po priblížení „rozpadne“?', 'Ako by si poslal obrázok bez kreslenia, len číslami?']),
 guide: G('Digitálny (rastrový) obrázok sa skladá z drobných štvorčekov, pixelov. Každý pixel má jednu farbu. Rozlíšenie udáva, koľko pixelov má obrázok na šírku a na výšku, napríklad 1920 × 1080. Čím viac pixelov, tým jemnejšie detaily, ale aj väčší súbor. Čiernobiely obrázok môžeme zakódovať tak, že 1 znamená čierny a 0 biely pixel, riadok po riadku. Iný spôsob: zapíšeme počty rovnakých pixelov za sebou (napríklad 3 biele, 2 čierne), čo šetrí miesto. Farby počítač skladá z troch svetiel: červeného, zeleného a modrého (RGB), každé má intenzitu od 0 do 255. Napríklad (255, 0, 0) je červená, (255, 255, 255) biela. Pri zväčšení obrázka s malým rozlíšením vidíme schodíky (pixelizácia). Vektorový obrázok sa naopak ukladá ako tvary a čiary, preto sa dá zväčšovať bez straty kvality. Pixel art je umelecký štýl z viditeľných pixelov, známy zo starých počítačových hier.',
  [['5 min', 'Priblíženie fotky v mobile.', 'Žiaci uvidia štvorčeky.'], ['10 min', 'Animácia, ťuknutím na pojmy.', 'Žiak vysvetlí pixel.', 'Čo znamená 1 a 0 v kóde?'], ['20 min', 'Dvojice: jeden kóduje obrázok v sieti, druhý ho podľa kódu nakreslí.', 'Obrázky sa zhodujú.'], ['10 min', 'Pixel art a kvíz.', 'Žiak nakreslí znak v sieti 8 × 8.']],
  [['Pixel môže mať viac farieb.', 'Každý pixel má jednu farbu.'], ['Väčšie rozlíšenie je menej pixelov.', 'Väčšie rozlíšenie znamená viac pixelov.'], ['Každý obrázok sa dá zväčšiť bez straty.', 'Rastrový obrázok sa pri zväčšení „rozpadne“ na štvorčeky, vektorový nie.']],
  [['Koľko farieb dokáže zobraziť monitor?', 'Pri 256 úrovniach každého z troch svetiel asi 16,7 milióna farieb.'], ['Prečo sa volá pixel?', 'Z anglického picture element, prvok obrázka.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Pixel', 'Najmenší štvorček obrázka, má jednu farbu.', 'Štvorček.', 'map'),
   pt('Lupa', 'Pri priblížení vidíme jednotlivé pixely.', 'Zväčšenie.', 'star'),
   pt('Kód riadku', '1 = čierny pixel, 0 = biely pixel.', 'Čísla.', 'book'),
   pt('Mriežka', 'Obrázok sa skladá riadok po riadku.', 'Štvorcová sieť.', 'map'),
   pt('RGB', 'Farbu skladá červené, zelené a modré svetlo.', 'Tri svetlá.', 'sun', 2)] },
  mind: { center: 'Pixely', branches: [{ t: 'Pixel', ic: 'map', kids: [K('jedna farba'), K('štvorček')] }, { t: 'Rozlíšenie', ic: 'star', kids: [K('šírka × výška'), K('viac pixelov = viac detailov', 2)] }, { t: 'Kódovanie', ic: 'book', kids: [K('1 a 0'), K('počty za sebou', 2)] }, { t: 'Farby', ic: 'sun', kids: [K('RGB'), K('0 až 255', 2)] }] },
  cards: [C('Čo je pixel?', 'najmenší štvorček obrázka s jednou farbou'), C('Čo udáva rozlíšenie?', 'počet pixelov na šírku a na výšku'), C('Čo znamená 1 v čiernobielom kóde?', 'čierny pixel'), C('Z akých svetiel sa skladá farba na monitore?', 'červené, zelené, modré (RGB)'), C('Čím sa líši vektorový obrázok?', 'ukladá tvary, dá sa zväčšiť bez straty', 2)],
  quiz: [Q('Pixel má…', ['jednu farbu', 'tri farby', 'žiadnu farbu'], 'Jedna farba.'), Q('Viac pixelov znamená…', ['viac detailov', 'menej detailov', 'čiernobiely obrázok'], 'Rozlíšenie.'), Q('Kód 0 1 1 0 má…', ['dva čierne pixely v strede', 'samé čierne', 'samé biele'], '1 = čierny.'), Q('RGB znamená…', ['červená, zelená, modrá', 'ružová, sivá, biela', 'rýchly grafický bod'], 'Red, Green, Blue.')],
  vvn: { know: ['Čo vidíš, keď priblížiš fotku?'], want: ['Aký obrázok chceš zakódovať?'], learned: ['Zakóduj v sieti 5 × 5 písmeno T.'] } } },
/* 8 */
{
 id: 'triedenie-udajov', title: 'Triedenie údajov: od najmenšieho po najväčší', aka: ['Triedenie', 'Usporiadanie údajov', 'Bublinkové triedenie', 'Porovnávanie', 'Zber údajov'], subject: 'Informatika', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Stĺpce s výškami spolužiakov sa porovnávajú po dvoch a vymieňajú, až kým nie sú zoradené. Žiaci vidia, ako postupuje počítač pri triedení.',
 alts: [['timeline', 'Keď zapisujete postup triedenia.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1529', 'S1536'],
 method: M(['Žiak zoradí údaje podľa veľkosti a abecedy.', 'Žiak opíše postup porovnávania a výmeny dvoch susedov.', 'Žiak zdôvodní, prečo sa údaje triedia.'],
  [['5 min', 'Zoraďte sa podľa výšky bez slov.'], ['10 min', 'Animácia triedenia.'], ['20 min', 'Triedenie kartičiek s číslami podľa pravidla.'], ['10 min', 'Triedenie v tabuľkovom procesore, kvíz.']],
  ['Koľko porovnaní treba pri piatich kartičkách?', 'Kde v živote potrebujeme zoradené údaje?']),
 guide: G('Triedenie (usporiadanie) je zoradenie údajov podľa pravidla: od najmenšieho po najväčší (vzostupne), od najväčšieho po najmenší (zostupne), podľa abecedy alebo dátumu. Zoradené údaje ľahšie čítame, hľadáme v nich a porovnávame (telefónny zoznam, výsledková listina, slovník). Počítač triedi podľa algoritmu. Bublinkové triedenie porovnáva vždy dvoch susedov: ak sú v zlom poradí, vymení ich. Takto prechádza zoznam znova a znova, kým nie je potrebná žiadna výmena. Najväčšie číslo „vybuble“ po prvom prechode na koniec. Triedenie výberom hľadá najmenší prvok a dá ho na začiatok, potom opakuje so zvyškom. Pri veľkom množstve údajov sú rýchlejšie iné algoritmy. V tabuľkovom procesore triedime tlačidlom Zoradiť. Pred triedením musíme údaje zozbierať (prieskum, meranie) a skontrolovať, či sú úplné a správne.',
  [['5 min', 'Tiché zoradenie podľa výšky.', 'Trieda stojí v rade.'], ['10 min', 'Animácia, ťuknutím na pojmy.', 'Žiak opíše výmenu.', 'Kedy sa dvaja susedia vymenia?'], ['20 min', 'Kartičky s číslami: bublinkové triedenie vo dvojiciach.', 'Kartičky sú zoradené.'], ['10 min', 'Zoradenie v tabuľkovom procesore, kvíz.', 'Žiak zoradí stĺpec vzostupne.']],
  [['Triedenie mení hodnoty údajov.', 'Triedenie mení len poradie, hodnoty ostávajú.'], ['Vzostupne znamená od najväčšieho.', 'Vzostupne je od najmenšieho po najväčší.'], ['Stačí prejsť zoznam raz.', 'Pri bublinkovom triedení prechádzame zoznam viackrát.']],
  [['Prečo sa volá bublinkové?', 'Veľké hodnoty postupne „vyplávajú“ na koniec ako bublinky na hladinu.'], ['Ako triedi internetový vyhľadávač?', 'Výsledky zoraďuje podľa toho, ako dobre zodpovedajú otázke, používa zložité algoritmy.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Porovnanie', 'Porovnáme dvoch susedov.', 'Ktorý je väčší?', 'star'),
   pt('Výmena', 'Ak sú v zlom poradí, vymeníme ich.', 'Vymeníme.', 'bolt'),
   pt('Zoradená časť', 'Najväčšie hodnoty sú už na konci.', 'Hotovo.', 'crown'),
   pt('Údaje', 'Výšky spolužiakov z merania.', 'Čísla.', 'book'),
   pt('Vzostupne', 'Od najmenšieho po najväčší.', 'Od malého k veľkému.', 'map', 2)] },
  timeline: { note: 'Bublinkové triedenie', events: [{ y: '1', t: 'Porovnaj prvých dvoch susedov.', e: 'Porovnaj', ic: 'star' }, { y: '2', t: 'Ak sú v zlom poradí, vymeň ich.', e: 'Vymeň', ic: 'bolt' }, { y: '3', t: 'Posuň sa o jedno ďalej a opakuj do konca.', e: 'Ďalej', ic: 'map' }, { y: '4', t: 'Najväčší je na konci, prejdi zoznam znova.', e: 'Znova', ic: 'crown' }, { y: '5', t: 'Keď nie je žiadna výmena, je hotovo.', e: 'Hotovo', ic: 'book' }] },
  cards: [C('Čo znamená vzostupne?', 'od najmenšieho po najväčší'), C('Čo robí bublinkové triedenie?', 'porovnáva susedov a vymieňa ich'), C('Mení triedenie hodnoty?', 'nie, len poradie'), C('Kde sú zoradené údaje?', 'slovník, výsledková listina, zoznam'), C('Kedy sa triedenie končí?', 'keď nie je potrebná žiadna výmena', 2)],
  quiz: [Q('Vzostupné poradie čísel 7, 2, 5 je…', ['2, 5, 7', '7, 5, 2', '5, 2, 7'], 'Od najmenšieho.'), Q('Pri bublinkovom triedení porovnávame…', ['dvoch susedov', 'prvý a posledný', 'náhodné čísla'], 'Susedia.'), Q('Po prvom prechode je na konci…', ['najväčšie číslo', 'najmenšie číslo', 'prvé číslo'], 'Vybuble.'), Q('Triedenie mení…', ['poradie', 'hodnoty', 'počet údajov'], 'Len poradie.')],
  vvn: { know: ['Kde si videl zoradený zoznam?'], want: ['Čo by si chcel zoradiť?'], learned: ['Zoraď bublinkovým triedením 4, 1, 3, 2 a zapíš výmeny.'] } } },
/* 9 */
{
 id: 'kovy-korozia', title: 'Kovy a korózia', aka: ['Kovy', 'Korózia', 'Hrdzavenie', 'Zliatiny', 'Ochrana pred koróziou', 'Vlastnosti kovov'], subject: 'Chémia', grade: 8, kind: 'pojmy', rec: 'scene',
 why: 'Pokus v troch skúmavkách: klinec vo vode so vzduchom hrdzavie, v suchu a pod olejom nie. Vedľa kovová tyč vedie teplo aj prúd.',
 alts: [['mind', 'Keď triedite vlastnosti a ochranu kovov.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S330', 'S340'],
 method: M(['Žiak opíše vlastnosti kovov.', 'Žiak vysvetlí podmienky hrdzavenia železa.', 'Žiak navrhne spôsoby ochrany pred koróziou.'],
  [['5 min', 'Hrdzavý bicykel: prečo?'], ['10 min', 'Animácia pokusu.'], ['20 min', 'Založenie pokusu s klincami a pozorovanie vlastností kovov.'], ['10 min', 'Ochrana pred koróziou, kvíz.']],
  ['Prečo hrdzavie bicykel v zime viac?', 'Prečo nehrdzavie zlatý prsteň?']),
 guide: G('Kovy tvoria väčšinu chemických prvkov. Majú kovový lesk, dobre vedú teplo a elektrický prúd, sú kujné a ťažné (dajú sa tvarovať), väčšinou majú vysokú teplotu topenia. Výnimkou je ortuť, ktorá je pri izbovej teplote kvapalná. Častými kovmi sú železo, hliník, meď, zinok, cín, olovo, striebro a zlato. Zliatiny vznikajú zmiešaním kovov: oceľ (železo s uhlíkom), bronz (meď a cín), mosadz (meď a zinok). Korózia je postupné rozrušovanie kovu chemickou reakciou s okolím. Železo hrdzavie, keď má súčasne vodu aj kyslík, soľ (posypová soľ v zime) hrdzavenie urýchľuje. Hrdza je porézna, odpadáva a korózia pokračuje hlbšie. Hliník a meď sa pokryjú tenkou vrstvou oxidu (meď zelenou patinou), ktorá ich chráni. Zlato takmer nekoroduje. Ochrana: náter a lak, olej a mazivo, pozinkovanie a pocínovanie (vrstva iného kovu), smaltovanie, nerezová oceľ (zliatina s chrómom a niklom). Korózia spôsobuje veľké škody na mostoch, autách a potrubiach.',
  [['5 min', 'Hrdzavý predmet v triede.', 'Žiaci vyslovia hypotézu.'], ['10 min', 'Animácia pokusu, ťuknutím na skúmavky.', 'Žiak určí podmienky hrdzavenia.', 'V ktorej skúmavke klinec nehrdzavie?'], ['20 min', 'Založenie pokusu a pozorovanie vlastností kovov.', 'Skupina zapíše hypotézu.'], ['10 min', 'Ochrana pred koróziou, kvíz.', 'Žiak uvedie tri spôsoby ochrany.']],
  [['Železo hrdzavie aj v suchom vzduchu.', 'Potrebuje súčasne vodu aj kyslík.'], ['Všetky kovy hrdzavejú rovnako.', 'Hliník a meď sa chránia vrstvou oxidu, zlato takmer nekoroduje.'], ['Hrdza chráni železo.', 'Hrdza je porézna, odpadáva a korózia pokračuje.']],
  [['Prečo je Socha slobody zelená?', 'Je z medi, ktorá sa pokryla zelenou patinou, tá ju chráni pred ďalšou koróziou.'], ['Prečo sa pozinkované plechy nehrdzavia?', 'Zinok reaguje skôr ako železo a chráni ho.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Voda a vzduch', 'Klinec má vodu aj kyslík, hrdzavie.', 'Hrdzavie.', 'drop'),
   pt('Suchý vzduch', 'Bez vody klinec nehrdzavie.', 'Suché.', 'cloud'),
   pt('Pod olejom', 'Olej zabráni prístupu vzduchu.', 'Chránené.', 'drop'),
   pt('Vedenie tepla', 'Kovy dobre vedú teplo.', 'Teplo putuje.', 'sun'),
   pt('Vedenie prúdu', 'Kovy vedú elektrický prúd.', 'Prúd tečie.', 'bolt'),
   pt('Náter', 'Farba a lak chránia kov.', 'Ochrana.', 'star', 2)] },
  mind: { center: 'Kovy', branches: [{ t: 'Vlastnosti', ic: 'star', kids: [K('lesk'), K('vedú teplo a prúd'), K('kujné', 2)] }, { t: 'Zliatiny', ic: 'factory', kids: [K('oceľ'), K('bronz'), K('mosadz', 2)] }, { t: 'Korózia', ic: 'drop', kids: [K('voda + kyslík'), K('soľ urýchľuje'), K('patina medi', 2)] }, { t: 'Ochrana', ic: 'crown', kids: [K('náter'), K('olej'), K('zinkovanie'), K('nerez', 2)] }] },
  cards: [C('Čo potrebuje železo na hrdzavenie?', 'vodu a kyslík'), C('Ktorý kov je pri izbovej teplote kvapalný?', 'ortuť'), C('Čo je bronz?', 'zliatina medi a cínu'), C('Uveď tri spôsoby ochrany pred koróziou.', 'náter, olej, pozinkovanie'), C('Prečo zelenie meď?', 'tvorí sa patina, ktorá ju chráni', 2)],
  quiz: [Q('Železo hrdzavie, keď má…', ['vodu aj kyslík', 'len suchý vzduch', 'len olej'], 'Voda a kyslík.'), Q('Kovy dobre vedú…', ['teplo a prúd', 'len zvuk', 'nič'], 'Vodiče.'), Q('Oceľ je zliatina železa s…', ['uhlíkom', 'zlatom', 'kyslíkom'], 'Uhlík.'), Q('Hrdzavenie urýchľuje…', ['soľ', 'olej', 'lak'], 'Posypová soľ.')],
  vvn: { know: ['Ktoré predmety doma sú z kovu?'], want: ['Čo chceš zistiť o hrdzavení?'], learned: ['Navrhni pokus, ktorý ukáže, čo potrebuje železo na hrdzavenie.'] } } },
/* 10 */
{
 id: 'piesnova-forma', title: 'Piesňová forma: sloha a refrén', aka: ['Hudobná forma', 'Sloha', 'Refrén', 'Predohra', 'Dohra', 'Dvojdielna forma'], subject: 'Hudobná výchova', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Pieseň ako vláčik: predohra, sloha, refrén, sloha, refrén a dohra. Ako hrá hudba, rozsvecuje sa vozeň a žiaci vidia stavbu piesne.',
 alts: [['timeline', 'Keď zapisujete poradie častí.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2283'],
 method: M(['Žiak rozpozná slohu a refrén v známej piesni.', 'Žiak pomenuje predohru, medzihru a dohru.', 'Žiak zapíše formu piesne písmenami A, B.'],
  [['5 min', 'Zaspievajte známu pieseň: ktorá časť sa opakuje rovnako?'], ['10 min', 'Animácia: vláčik piesne.'], ['20 min', 'Počúvanie a zápis formy.'], ['10 min', 'Vlastný refrén, kvíz.']],
  ['Prečo si refrén zapamätáme ako prvý?', 'Ako by si pieseň zakončil?']),
 guide: G('Hudobná forma je stavba skladby z častí. Pieseň sa často skladá z predohry (úvod hraný nástrojmi), slohy, refrénu, medzihry a dohry (záver). Sloha (verš) má rovnakú melódiu, ale zakaždým iný text. Refrén sa opakuje s rovnakou melódiou aj textom, preto si ho zapamätáme ako prvý. Časti označujeme písmenami: rovnaká časť má rovnaké písmeno, odlišná iné. Jednodielna forma A (krátka ľudová pieseň), dvojdielna forma AB (sloha a refrén), trojdielna forma ABA (návrat prvej časti). Časť sa skladá z hudobných viet a fráz, ako veta v reči. Medzihra je inštrumentálna časť medzi slohami. Formu rozpoznáme počúvaním: čo sa opakuje, čo je nové, kde sa mení nálada, tempo alebo nástroje. Na rovnakom princípe stoja aj populárne piesne, kde sa niekedy pridáva most (bridge), nová časť pred posledným refrénom.',
  [['5 min', 'Spev známej piesne.', 'Žiaci nájdu opakujúcu sa časť.'], ['10 min', 'Animácia, ťuknutím na vozne.', 'Žiak pomenuje časti.', 'Čím sa líši sloha od refrénu?'], ['20 min', 'Počúvanie dvoch piesní a zápis formy písmenami.', 'Žiak zapíše formu AB alebo ABA.'], ['10 min', 'Vymyslenie refrénu, kvíz.', 'Skupina zaspieva vlastný refrén.']],
  [['Sloha sa opakuje s rovnakým textom.', 'Sloha má rovnakú melódiu, ale nový text, rovnaký text má refrén.'], ['Predohra sa spieva.', 'Predohru hrajú nástroje.'], ['Forma ABA má tri rôzne časti.', 'Má dve rôzne časti, prvá sa na konci vráti.']],
  [['Prečo sa v reklamách opakuje refrén?', 'Opakovanie si pamäť ľahko zapamätá, preto sa refrén „nalepí“.'], ['Čo je rondo?', 'Forma ABACA, hlavná časť A sa vracia medzi novými časťami.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Predohra', 'Úvod hraný nástrojmi.', 'Začiatok.', 'star'),
   pt('Sloha', 'Rovnaká melódia, nový text.', 'Nový text.', 'book'),
   pt('Refrén', 'Rovnaká melódia aj text, opakuje sa.', 'Opakuje sa.', 'crown'),
   pt('Dohra', 'Záver piesne.', 'Koniec.', 'star'),
   pt('Forma AB', 'Sloha je A, refrén je B.', 'Písmená.', 'map', 2)] },
  timeline: { note: 'Stavba piesne', events: [{ y: '1', t: 'Predohra: nástroje uvedú pieseň.', e: 'Predohra', ic: 'star' }, { y: '2', t: '1. sloha: melódia A, prvý text.', e: 'Sloha A', ic: 'book' }, { y: '3', t: 'Refrén: melódia B, opakovaný text.', e: 'Refrén B', ic: 'crown' }, { y: '4', t: '2. sloha: melódia A, nový text.', e: 'Sloha A', ic: 'book' }, { y: '5', t: 'Refrén a dohra.', e: 'Refrén a dohra', ic: 'star' }] },
  cards: [C('Čo je refrén?', 'časť s rovnakou melódiou aj textom, ktorá sa opakuje'), C('Čo je sloha?', 'časť s rovnakou melódiou a novým textom'), C('Kto hrá predohru?', 'nástroje'), C('Čo znamená forma ABA?', 'prvá časť sa na konci vráti'), C('Čo je medzihra?', 'inštrumentálna časť medzi slohami', 2)],
  quiz: [Q('Rovnaký text aj melódiu má…', ['refrén', 'sloha', 'predohra'], 'Refrén.'), Q('Úvod piesne hraný nástrojmi je…', ['predohra', 'dohra', 'refrén'], 'Predohra.'), Q('Sloha a refrén tvoria formu…', ['AB', 'AAA', 'C'], 'Dvojdielna.'), Q('Záver piesne je…', ['dohra', 'predohra', 'medzihra'], 'Dohra.')],
  vvn: { know: ['Ktorú pieseň s refrénom poznáš?'], want: ['Akú pieseň chceš rozobrať?'], learned: ['Zapíš formu obľúbenej piesne písmenami.'] } } },
];
