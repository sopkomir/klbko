// Dávka 13 (14. 12.): 10 tém v predmetoch s najmenej témami (výtvarná, Človek a svet práce, telesná, informatika). Scény v sceny-davka13.mjs.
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
 id: 'ludove-umenie', title: 'Ľudový ornament a modrotlač', aka: ['Ľudové umenie', 'Ornament', 'Modrotlač', 'Výšivka', 'Ľudová keramika', 'Čičmany'], subject: 'Výtvarná výchova', grade: 5, kind: 'pojmy', rec: 'scene',
 why: 'Dielňa ľudového umenia: drevená forma tlačí vzor na modrotlač, maľuje sa džbán a v Čičmanoch zdobia dom. Žiaci vidia, ako ornament vzniká opakovaním motívu.',
 alts: [['mind', 'Keď triedite druhy ľudového umenia.'], ['cards', 'Na opakovanie.'], ['quiz', 'Na overenie.']],
 std: ['S2407', 'S2391'],
 method: M(['Žiak opíše, čo je ornament a ako vzniká opakovaním motívu.', 'Žiak rozpozná modrotlač, výšivku, ľudovú keramiku a čičmiansky vzor.', 'Žiak navrhne vlastný ornament do pásu.'],
  [['5 min', 'Obrázok obrusu po starej mame: čo sa na ňom opakuje?'], ['10 min', 'Dielňa: modrotlač, keramika, Čičmany.'], ['25 min', 'Vlastný ornament: pečiatka zo zemiaka alebo gumy.'], ['5 min', 'Výstavka a rozbor.']],
  ['Prečo sa motívy opakujú?', 'Kde dnes vidíš ľudové vzory?']),
 guide: G('Ornament je ozdobný vzor, ktorý vzniká opakovaním jedného alebo viacerých motívov: kvetu, listu, srdca, vtáka, geometrického tvaru. Motív sa môže opakovať v páse (bordúra), v ploche (raport) alebo okolo stredu (kruhový ornament). Na Slovensku má ľudový ornament veľa podôb. Modrotlač je technika, pri ktorej sa na bielu látku drevenou formou natlačí zmes (rezerva), potom sa látka farbí v indigu a po vypraní ostane biely vzor na modrom podklade. Modrotlač je od roku 2018 v zozname nehmotného kultúrneho dedičstva UNESCO. Výšivky zdobili kroje, každý kraj mal vlastné farby a motívy. Ľudová keramika z Modry a habánska keramika majú maľované kvetinové vzory. V Čičmanoch sú drevenice zdobené bielymi geometrickými ornamentmi, pôvodne z vápna, ktoré chránilo drevo. Dnešní dizajnéri ľudové vzory používajú na oblečení, obaloch aj logách.',
  [['5 min', 'Obrázok obrusu alebo kroja, hľadanie opakovania.', 'Žiaci nájdu motív.'], ['10 min', 'Dielňa, ťuknutím na techniky.', 'Žiak pomenuje štyri techniky.', 'Ako vzniká biely vzor na modrej látke?'], ['25 min', 'Pečiatka zo zemiaka, pás ornamentu.', 'Žiak vytvorí pás s opakovaným motívom.'], ['5 min', 'Výstavka a rozbor.', 'Žiak opíše svoj motív.']],
  [['Ornament je jeden obrázok.', 'Ornament vzniká opakovaním motívu, jeden kvet je motív.'], ['Modrotlač sa maľuje štetcom.', 'Vzor sa tlačí drevenou formou a látka sa farbí v indigu.'], ['Ľudové umenie je všade rovnaké.', 'Každý kraj má vlastné motívy, farby a techniky.']],
  [['Prečo sú čičmianske vzory biele?', 'Pôvodne sa maľovali vápnom, ktoré chránilo drevo pred vlhkosťou.'], ['Ako urobiť pečiatku v triede?', 'Rozkrojený zemiak, vyrezaný jednoduchý tvar, temperová farba na podložke.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Modrotlač', 'Drevená forma natlačí vzor, látka sa farbí v indigu, vzor ostane biely.', 'Biely vzor na modrej látke.', 'drop'),
   pt('Drevená forma', 'Do dreva je vyrezaný motív, tlačí sa ním opakovane.', 'Pečiatka z dreva.', 'castle'),
   pt('Ľudová keramika', 'Maľované kvetinové vzory na džbánoch a tanieroch, napríklad z Modry.', 'Maľovaný džbán.', 'plant'),
   pt('Čičmany', 'Drevenice zdobené bielymi geometrickými vzormi.', 'Domy s bielymi vzormi.', 'castle'),
   pt('Výšivka', 'Zdobila kroje, každý kraj mal svoje farby.', 'Vyšívaný kvet.', 'star'),
   pt('Bordúra', 'Ornament v páse: motív sa opakuje za sebou.', 'Vzor v rade.', 'star', 2)] },
  mind: { center: 'Ľudový ornament', branches: [{ t: 'Modrotlač', ic: 'drop', kids: [K('drevená forma'), K('indigo'), K('UNESCO 2018', 2)] }, { t: 'Výšivka', ic: 'star', kids: [K('kroje'), K('farby podľa kraja')] }, { t: 'Keramika', ic: 'plant', kids: [K('džbány a taniere'), K('Modra, habáni', 2)] }, { t: 'Čičmany', ic: 'castle', kids: [K('biele vzory na dreve'), K('pôvodne vápno', 2)] }] },
  cards: [C('Čo je ornament?', 'vzor z opakovaného motívu'), C('Akej farby je podklad modrotlače?', 'modrý, vzor je biely'), C('Kde sú drevenice s bielymi vzormi?', 'v Čičmanoch'), C('Čím sa tlačí modrotlač?', 'drevenou formou'), C('Čo je bordúra?', 'ornament v páse', 2)],
  quiz: [Q('Ornament vzniká…', ['opakovaním motívu', 'jedným ťahom štetca', 'náhodne'], 'Opakovanie.'), Q('Modrotlač sa farbí v…', ['indigu', 'mlieku', 'káve'], 'Indigo dáva modrú.'), Q('Čičmianske vzory sú…', ['biele na tmavom dreve', 'zlaté', 'zelené'], 'Biele.'), Q('Výšivky zdobili najmä…', ['kroje', 'hrnce', 'strechy'], 'Kroje.')],
  vvn: { know: ['Kde si videl ľudové vzory?'], want: ['Aký motív by si chcel opakovať?'], learned: ['Nakresli pás ornamentu z jedného motívu.'] } } },
/* 2 */
{
 id: 'architektura-slohy', title: 'Architektúra: slohy od románskeho po moderný', aka: ['Architektúra', 'Románsky sloh', 'Gotika', 'Renesancia', 'Barok', 'Moderná architektúra'], subject: 'Výtvarná výchova', grade: 8, kind: 'chrono', rec: 'scene',
 why: 'Ulica stavieb v slohoch za sebou: románska rotunda, gotický chrám, renesančný dom, baroková veža a moderná budova, ktorú práve dostavuje žeriav.',
 alts: [['timeline', 'Keď radíte slohy v čase.'], ['cards', 'Na poznávanie znakov.'], ['quiz', 'Na overenie.']],
 std: ['S2461'],
 method: M(['Žiak priradí stavbu k slohu podľa znakov.', 'Žiak zoradí slohy v čase.', 'Žiak nájde príklad slohu vo svojom okolí.'],
  [['5 min', 'Fotky troch kostolov: v čom sa líšia?'], ['15 min', 'Ulica slohov.'], ['15 min', 'Časová os a znaky.'], ['10 min', 'Hľadanie stavieb v obci, kvíz.']],
  ['Prečo mala gotika veľké okná?', 'Ako sa zmení architektúra o sto rokov?']),
 guide: G('Architektúra sa menila s technikou, materiálmi a potrebami ľudí. Románsky sloh (11. – 13. storočie) má hrubé kamenné múry, malé okná a polkruhové oblúky. Typickou stavbou je rotunda, okrúhly kostolík, napríklad v Skalici alebo v Bíni. Gotika (13. – 16. storočie) stavala do výšky: lomené oblúky, opierací systém, vysoké okná s farebnými vitrážami a vežami, ktoré mieria k nebu (Dóm sv. Alžbety v Košiciach, Kostol sv. Jakuba v Levoči). Renesancia (16. storočie) sa vracia k antike: symetria, arkády, atiky so zubami, sgrafitá (radnica v Levoči, zvonica v Kežmarku). Barok (17. – 18. storočie) je bohatý a pohyblivý: kupoly, zvlnené priečelia, zlato a štuky (Univerzitný kostol v Trnave). Klasicizmus opäť zjednodušuje tvary podľa antiky, secesia okolo roku 1900 miluje rastlinné ornamenty (Modrý kostolík v Bratislave). Moderná architektúra 20. a 21. storočia používa betón, oceľ a sklo, funkčnosť a úsporu energie.',
  [['5 min', 'Tri fotky kostolov, porovnanie.', 'Žiaci nájdu dva rozdiely.'], ['15 min', 'Ulica slohov, ťuknutím na stavby.', 'Žiak priradí znak k slohu.', 'Aký oblúk má gotika?'], ['15 min', 'Časová os slohov.', 'Žiak zoradí päť slohov.'], ['10 min', 'Stavby v obci, kvíz.', 'Žiak uvedie jednu stavbu z okolia.']],
  [['Gotika má polkruhové oblúky.', 'Polkruhové oblúky má románsky sloh, gotika má lomené.'], ['Barok je jednoduchý a strohý.', 'Barok je bohato zdobený, s kupolami a zvlnenými tvarmi.'], ['Moderná architektúra nemá pravidlá.', 'Riadi sa funkciou, statikou a úsporou energie.']],
  [['Prečo gotické kostoly nespadnú, keď majú tenké steny?', 'Váhu klenby prenášajú opierače a oporné oblúky na vonkajšej strane.'], ['Čo je sgrafito?', 'Technika, pri ktorej sa do vrchnej vrstvy omietky vyškriabe vzor a ukáže sa spodná farba.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Románska rotunda', 'Hrubé múry, malé okná, polkruhové oblúky. 11. – 13. storočie.', 'Okrúhly kostolík.', 'castle'),
   pt('Gotický chrám', 'Lomené oblúky, vysoké okná s vitrážami, veže do výšky.', 'Vysoký špicatý kostol.', 'castle'),
   pt('Renesančný dom', 'Symetria, arkády a atika so zubami.', 'Dom s oblúkmi.', 'castle'),
   pt('Baroková kupola', 'Bohaté zdobenie, kupoly, zvlnené tvary.', 'Okrúhla strecha.', 'crown'),
   pt('Moderná budova', 'Betón, oceľ, sklo, funkčnosť.', 'Sklenená budova.', 'bolt'),
   pt('Vitráž', 'Farebné sklo v gotických oknách.', 'Farebné okno.', 'sun', 2)] },
  timeline: { note: 'Slohy v architektúre', events: [{ y: '11. – 13. stor.', t: 'Románsky sloh: rotundy, polkruhové oblúky.', e: 'Románsky', ic: 'castle' }, { y: '13. – 16. stor.', t: 'Gotika: lomené oblúky, vitráže.', e: 'Gotika', ic: 'castle' }, { y: '16. stor.', t: 'Renesancia: symetria, arkády, atiky.', e: 'Renesancia', ic: 'castle' }, { y: '17. – 18. stor.', t: 'Barok: kupoly, zlato, štuky.', e: 'Barok', ic: 'crown' }, { y: 'okolo 1900', t: 'Secesia: rastlinné ornamenty.', e: 'Secesia', ic: 'plant' }, { y: '20. – 21. stor.', t: 'Moderná architektúra: betón, oceľ, sklo.', e: 'Moderná', ic: 'bolt' }] },
  cards: [C('Aký oblúk má gotika?', 'lomený'), C('Čo je rotunda?', 'okrúhly románsky kostolík'), C('Ktorý sloh má kupoly a zlato?', 'barok'), C('Uveď gotickú stavbu na Slovensku.', 'Dóm sv. Alžbety v Košiciach'), C('Čo je atika?', 'ozdobná nadstavba múru nad strechou, typická pre renesanciu', 2)],
  quiz: [Q('Polkruhové oblúky a malé okná má…', ['románsky sloh', 'gotika', 'barok'], 'Románsky.'), Q('Vitráže sú typické pre…', ['gotiku', 'moderný sloh', 'románsky sloh'], 'Gotika.'), Q('Modrý kostolík v Bratislave je…', ['secesný', 'gotický', 'románsky'], 'Secesia.'), Q('Moderná architektúra používa najmä…', ['betón, oceľ a sklo', 'slamu', 'len kameň'], 'Nové materiály.')],
  vvn: { know: ['Akú starú stavbu máte v obci?'], want: ['Ktorý sloh ťa zaujíma?'], learned: ['Nakresli oblúk románsky a gotický a podpíš ich.'] } } },
/* 3 */
{
 id: 'portret', title: 'Portrét a proporcie tváre', aka: ['Portrét', 'Autoportrét', 'Proporcie tváre', 'Kreslenie tváre', 'Pomocné čiary'], subject: 'Výtvarná výchova', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Animácia nakreslí tvár krok za krokom podľa pomocných čiar: oči v polovici hlavy, nos a ústa v ďalších tretinách, uši medzi obočím a nosom.',
 alts: [['timeline', 'Keď kreslíte postup krok za krokom.'], ['cards', 'Na opakovanie.'], ['quiz', 'Na overenie.']],
 std: ['S2391'],
 method: M(['Žiak použije pomocné čiary pri kreslení tváre.', 'Žiak umiestni oči, nos, ústa a uši podľa proporcií.', 'Žiak nakreslí portrét spolužiaka alebo autoportrét.'],
  [['5 min', 'Kde má človek oči? Väčšina detí ich kreslí príliš vysoko.'], ['10 min', 'Animácia: pomocné čiary.'], ['25 min', 'Portrét spolužiaka alebo autoportrét v zrkadle.'], ['5 min', 'Galéria a spätná väzba.']],
  ['Prečo sú oči v polovici hlavy?', 'Čím sa portrét líši od fotografie?']),
 guide: G('Portrét je zobrazenie konkrétneho človeka, autoportrét zobrazuje autora samého. Pri kreslení tváre spredu pomáhajú pomocné čiary. Hlava má tvar vajíčka, užšieho dole. Zvislá stredová čiara rozdelí tvár na dve súmerné polovice. Oči sú približne v polovici výšky hlavy, nie hore pri čele. Medzi očami je miesto na jedno ďalšie oko. Časť od obočia po bradu rozdelíme na tretiny: spodný okraj nosa je asi na prvej deliacej čiare, ústa asi v tretine vzdialenosti od nosa k brade. Uši siahajú od úrovne obočia po spodok nosa. Kútiky úst bývajú pod stredmi očí. Vlasy začínajú nad čelom a pridávajú hlave objem. Pomocné čiary kreslíme jemne, aby sa dali vygumovať. Výraz tváre (úsmev, zamračenie) menia najmä obočie a kútiky úst. Známe slovenské portréty maľoval napríklad Peter Michal Bohúň alebo Dominik Skutecký.',
  [['5 min', 'Rýchla kresba tváre spamäti.', 'Žiaci si odložia prvú kresbu.'], ['10 min', 'Animácia pomocných čiar.', 'Žiak vysvetlí polohu očí.', 'Koľko očí sa zmestí medzi oči?'], ['25 min', 'Portrét podľa pomocných čiar.', 'Žiak dodrží proporcie.'], ['5 min', 'Porovnanie prvej a druhej kresby.', 'Žiak pomenuje zlepšenie.']],
  [['Oči sú hore pri čele.', 'Oči sú približne v polovici výšky hlavy.'], ['Uši sú pri očiach malé.', 'Uši siahajú od obočia po spodok nosa.'], ['Pomocné čiary sa kreslia silno.', 'Kreslíme ich jemne, aby sa dali vygumovať.']],
  [['Platia proporcie aj pre deti?', 'U detí sú oči trochu nižšie a čelo väčšie, preto vyzerajú mladšie.'], ['Ako nakresliť úsmev?', 'Kútiky úst hore, líca trochu vyššie a oči mierne privreté.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Stredová čiara', 'Rozdelí tvár na dve súmerné polovice.', 'Čiara cez stred.', 'cross'),
   pt('Oči v polovici', 'Oči sú približne v polovici výšky hlavy.', 'Oči v strede hlavy.', 'star'),
   pt('Nos', 'Spodok nosa je na prvej tretine od obočia k brade.', 'Nos v strede.', 'star'),
   pt('Ústa', 'Asi tretina vzdialenosti od nosa k brade.', 'Pod nosom.', 'people'),
   pt('Uši', 'Od úrovne obočia po spodok nosa.', 'Na boku hlavy.', 'people'),
   pt('Ceruzka', 'Pomocné čiary kreslíme jemne.', 'Kreslíme ceruzkou.', 'book', 2)] },
  timeline: { note: 'Kreslíme tvár', events: [{ y: '1', t: 'Nakresli tvar vajíčka.', e: 'Tvar hlavy', ic: 'cell' }, { y: '2', t: 'Zvislá stredová čiara a vodorovná v polovici.', e: 'Pomocné čiary', ic: 'cross' }, { y: '3', t: 'Oči na vodorovnej čiare, medzi nimi miesto na oko.', e: 'Oči', ic: 'star' }, { y: '4', t: 'Nos a ústa podľa tretín, uši od obočia po nos.', e: 'Nos, ústa, uši', ic: 'people' }, { y: '5', t: 'Vlasy, výraz, vygumuj pomocné čiary.', e: 'Dokončenie', ic: 'book' }] },
  cards: [C('Kde sú oči?', 'v polovici výšky hlavy'), C('Koľko miesta je medzi očami?', 'jedno oko'), C('Kam siahajú uši?', 'od obočia po spodok nosa'), C('Čo je autoportrét?', 'portrét autora samého'), C('Čo mení výraz tváre?', 'obočie a kútiky úst', 2)],
  quiz: [Q('Oči sú približne…', ['v polovici výšky hlavy', 'pri čele', 'pri brade'], 'V polovici.'), Q('Pomocné čiary kreslíme…', ['jemne', 'čo najsilnejšie', 'fixkou'], 'Dajú sa vygumovať.'), Q('Autoportrét zobrazuje…', ['autora', 'krajinu', 'zviera'], 'Autor sám.'), Q('Kútiky úst bývajú pod…', ['stredmi očí', 'ušami', 'nosom'], 'Pod zreničkami.')],
  vvn: { know: ['Ako kreslíš tvár doteraz?'], want: ['Čo ti pri kreslení tváre nejde?'], learned: ['Opíš polohu očí, nosa a úst.'] } } },
/* 4 */
{
 id: 'papier-recyklacia', title: 'Papier: výroba a recyklácia', aka: ['Papier', 'Výroba papiera', 'Recyklácia papiera', 'Kartón a lepenka', 'Celulóza'], subject: 'Človek a svet práce', grade: 5, kind: 'proces', rec: 'cycle',
 why: 'Kolobeh papiera: strom, drevná hmota, papiereň, zošit, modrý kontajner a recyklovaný papier. Ukáže, prečo sa oplatí papier triediť.',
 alts: [['scene', 'Keď ukazujete papiereň v pohybe.'], ['cards', 'Na opakovanie.'], ['quiz', 'Na overenie.']],
 std: ['S1905'],
 method: M(['Žiak opíše výrobu papiera z dreva.', 'Žiak rozlíši papier, kartón a lepenku.', 'Žiak vysvetlí, čo do modrého kontajnera patrí a čo nie.'],
  [['5 min', 'Koľko papiera spotrebuje trieda za týždeň?'], ['15 min', 'Kolobeh papiera.'], ['20 min', 'Ručná výroba recyklovaného papiera.'], ['5 min', 'Kvíz.']],
  ['Koľkokrát sa dá papier recyklovať?', 'Prečo mastný papier do modrého kontajnera nepatrí?']),
 guide: G('Papier sa vyrába z celulózových vlákien, najčastejšie z dreva ihličnatých a listnatých stromov. Drevo sa rozdrví a uvarí na drevnú hmotu (buničinu), rozmieša sa s vodou, pridajú sa plnivá a lepidlá, hmota sa rozleje na sito, voda odtečie a vlákna sa spoja do pásu. Ten sa lisuje, suší na horúcich valcoch a navíja. Kartón je hrubší a tuhší papier, lepenka sa skladá z viacerých vrstiev, vlnitá lepenka má zvlnenú vrstvu vo vnútri. Papier je savý, dá sa skladať, strihať, lepiť, horí a vo vode mäkne. Recyklácia: papier vhadzujeme do modrého kontajnera (noviny, zošity, krabice zložené na plocho). Nepatrí tam mastný a znečistený papier, papierové vreckovky ani kombinované obaly. Recyklovaný papier sa dá znova spracovať asi 5 až 7-krát, potom sú vlákna príliš krátke. Recyklácia šetrí stromy, vodu a energiu. Prvý papier vyrobili v Číne okolo roku 105 n. l.',
  [['5 min', 'Odhad spotreby papiera v triede.', 'Žiaci zapíšu odhad.'], ['15 min', 'Kolobeh papiera, ťuknutím na kroky.', 'Žiak opíše výrobu.', 'Čo sa stane s vodou na site?'], ['20 min', 'Ručný papier: natrhaný papier, voda, mixér, sito, lisovanie.', 'Skupina vyrobí list papiera.'], ['5 min', 'Kvíz.', 'Žiak odpovie bez chyby.']],
  [['Do modrého kontajnera patrí každý papier.', 'Mastný papier, vreckovky a obaly s fóliou tam nepatria.'], ['Papier sa dá recyklovať donekonečna.', 'Asi 5 až 7-krát, potom sú vlákna príliš krátke.'], ['Lepenka je jedna vrstva.', 'Lepenka má viac vrstiev, vlnitá má zvlnenú vrstvu.']],
  [['Prečo sa krabice skladajú na plocho?', 'Zaberú menej miesta a do kontajnera sa zmestí viac.'], ['Je recyklovaný papier horší?', 'Je trochu sivší a menej pevný, na zošity, obaly a toaletný papier úplne stačí.']]),
 forms: {
  cycle: { hub: 'Kolobeh papiera', steps: [
   { t: 'Drevo', d: 'Stromy z lesov sa zrežú a drevo sa rozdrví na štiepku.', e: 'Strom a drevo.', ic: 'plant' },
   { t: 'Drevná hmota', d: 'Štiepka sa uvarí na buničinu a rozmieša s vodou.', e: 'Kaša z dreva.', ic: 'drop' },
   { t: 'Papiereň', d: 'Hmota na site stratí vodu, lisuje sa a suší na valcoch.', e: 'Stroj robí papier.', ic: 'bolt' },
   { t: 'Výrobky', d: 'Zošity, knihy, krabice, obaly.', e: 'Zošity a krabice.', ic: 'book' },
   { t: 'Modrý kontajner', d: 'Čistý papier triedime, krabice skladáme na plocho.', e: 'Triedime papier.', ic: 'cross' },
   { t: 'Recyklácia', d: 'Zberový papier sa rozmočí a znova spracuje, asi 5 až 7-krát.', e: 'Starý papier na nový.', ic: 'sun' }] },
  scene: { svg: PLACE, points: [
   pt('Strom', 'Zdroj celulózových vlákien.', 'Z dreva je papier.', 'plant'),
   pt('Drevná hmota', 'Buničina s vodou v kade.', 'Kaša z dreva.', 'drop'),
   pt('Papierenský stroj', 'Sito, lisy a sušiace valce.', 'Stroj na papier.', 'bolt'),
   pt('Rolka papiera', 'Hotový papier sa navíja do rolí.', 'Rolka.', 'book'),
   pt('Modrý kontajner', 'Sem patrí čistý papier.', 'Kontajner na papier.', 'cross')] },
  cards: [C('Z čoho sa vyrába papier?', 'z dreva, z celulózových vlákien'), C('Do akého kontajnera patrí papier?', 'do modrého'), C('Koľkokrát sa dá papier recyklovať?', 'asi 5 až 7-krát'), C('Patria do papiera vreckovky?', 'nie'), C('Kde vynašli papier?', 'v Číne okolo roku 105', 2)],
  quiz: [Q('Papier triedime do…', ['modrého kontajnera', 'žltého', 'zeleného'], 'Modrý.'), Q('Čo do papiera nepatrí?', ['mastný obal od pizze', 'noviny', 'zošit'], 'Mastný papier.'), Q('Vlnitá lepenka má…', ['zvlnenú vrstvu vnútri', 'kovovú vrstvu', 'jednu vrstvu'], 'Zvlnená vrstva.'), Q('Recyklácia papiera šetrí…', ['stromy, vodu a energiu', 'len peniaze', 'nič'], 'Prírodu.')],
  vvn: { know: ['Čo vieš o triedení papiera?'], want: ['Čo by si chcel vyrobiť z papiera?'], learned: ['Opíš cestu zošita od stromu po recykláciu.'] } } },
/* 5 */
{
 id: 'mosty-konstrukcie', title: 'Konštrukcie: ako stoja mosty', aka: ['Konštrukcie', 'Mosty', 'Trámový most', 'Oblúkový most', 'Visutý most', 'Statika'], subject: 'Človek a svet práce', grade: 5, kind: 'porovnanie', rec: 'scene',
 why: 'Tri mosty nad riekou: trámový, oblúkový a visutý. Šípky ukážu, kam tlačí váha auta a ako ju konštrukcia prenáša do zeme.',
 alts: [['ttable', 'Keď porovnávate typy mostov.'], ['cards', 'Na opakovanie.'], ['quiz', 'Na overenie.']],
 std: ['S1912', 'S1913'],
 method: M(['Žiak rozlíši trámový, oblúkový a visutý most.', 'Žiak vysvetlí, ako konštrukcia prenáša zaťaženie.', 'Žiak postaví model mosta z papiera a otestuje ho.'],
  [['5 min', 'Prečo sa list papiera prehne a zložený do vlny nie?'], ['10 min', 'Tri mosty a sily.'], ['25 min', 'Stavba mosta z papiera a test mincami.'], ['5 min', 'Vyhodnotenie.']],
  ['Prečo sú trojuholníky v konštrukciách také časté?', 'Ktorý most by si postavil cez široký záliv?']),
 guide: G('Konštrukcia je sústava prvkov, ktorá nesie zaťaženie a prenáša ho do podložia. Na prvky pôsobí ťah (natiahnutie) a tlak (stlačenie). Trámový most je najjednoduchší: trám leží na pilieroch, hore je stláčaný, dole naťahovaný, preto má krátke rozpätia. Oblúkový most prenáša váhu oblúkom šikmo do pevných opôr na brehoch, oblúk je celý stlačený, preto sa staval z kameňa už v Ríme. Visutý most visí na lanách zavesených na pylónoch, laná sú ťahané a kotvia sa do zeme, umožňuje najväčšie rozpätia (Most SNP v Bratislave je zavesený na jednom pylóne, visutý je Golden Gate v San Franciscu). Trojuholník je najpevnejší tvar, nedá sa zdeformovať bez zmeny dĺžky strán, preto ho majú priehradové konštrukcie, žeriavy a strechy. Pri návrhu sa spája veda, technika, matematika aj umenie: most musí byť pevný, hospodárny a pekný.',
  [['5 min', 'Pokus s listom papiera a vlnou.', 'Žiaci vysvetlia rozdiel.'], ['10 min', 'Tri mosty, šípky síl.', 'Žiak opíše ťah a tlak.', 'Kde je ťah vo visutom moste?'], ['25 min', 'Skupiny stavajú most z dvoch listov papiera, test mincami.', 'Most unesie čo najviac mincí.'], ['5 min', 'Vyhodnotenie a zdôvodnenie.', 'Skupina vysvetlí, prečo most vydržal.']],
  [['Oblúk sa pod váhou ohne.', 'Oblúk je stlačený a tlačí do opôr, preto je veľmi pevný.'], ['Laná visutého mosta tlačia.', 'Laná sú ťahané, tlačia pylóny.'], ['Štvorec je pevnejší ako trojuholník.', 'Štvorec sa dá zdeformovať, trojuholník nie.']],
  [['Prečo sa most v lete predĺži?', 'Teplom sa materiál rozťahuje, preto majú mosty dilatačné spáry.'], ['Ktorý most na Slovensku je najdlhší?', 'Napríklad Lafranconi v Bratislave meria asi 760 m, diaľničné estakády sú ešte dlhšie.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Trámový most', 'Trám na pilieroch, krátke rozpätie.', 'Doska na stĺpoch.', 'map'),
   pt('Oblúkový most', 'Oblúk je stlačený a tlačí do opôr.', 'Most s oblúkom.', 'castle'),
   pt('Visutý most', 'Laná sú ťahané a visia na pylónoch.', 'Most na lanách.', 'bolt'),
   pt('Pylón', 'Vysoký stĺp, ktorý drží laná.', 'Vysoká veža mosta.', 'castle'),
   pt('Tlak', 'Šípka ukazuje, kam tlačí váha.', 'Váha tlačí dole.', 'cross'),
   pt('Trojuholník', 'Najpevnejší tvar v konštrukciách.', 'Pevný tvar.', 'star', 2)] },
  ttable: { a: 'Typ mosta', b: 'Ako nesie váhu', rows: [[K('trámový'), K('trám sa ohýba, krátke rozpätie')], [K('oblúkový'), K('oblúk je stlačený, tlačí do opôr')], [K('visutý'), K('laná sú ťahané, najväčšie rozpätie')], [K('priehradový', 2), K('trojuholníky z prútov', 2)]] },
  cards: [C('Ktorý most má najväčšie rozpätie?', 'visutý'), C('Je oblúk ťahaný alebo stlačený?', 'stlačený'), C('Prečo sú v konštrukciách trojuholníky?', 'nedajú sa zdeformovať'), C('Čo drží laná visutého mosta?', 'pylóny'), C('Čo je dilatačná spára?', 'medzera, ktorá umožní rozťahovanie teplom', 2)],
  quiz: [Q('Laná visutého mosta sú…', ['ťahané', 'stlačené', 'voľné'], 'Ťah.'), Q('Najpevnejší tvar v konštrukciách je…', ['trojuholník', 'štvorec', 'kruh'], 'Nedeformuje sa.'), Q('Rimania stavali najmä…', ['oblúkové mosty', 'visuté mosty', 'oceľové mosty'], 'Kameň a oblúk.'), Q('Trámový most je vhodný na…', ['krátke rozpätie', 'široký záliv', 'more'], 'Krátke rozpätie.')],
  vvn: { know: ['Aký most poznáš?'], want: ['Aký most by si chcel postaviť?'], learned: ['Nakresli tri typy mostov a šípky síl.'] } } },
/* 6 */
{
 id: 'povolania', title: 'Povolania a moje silné stránky', aka: ['Povolania', 'Kariérne portfólio', 'Silné stránky', 'Budúce zamestnanie', 'Prínos povolaní'], subject: 'Človek a svet práce', grade: 5, kind: 'pojmy', rec: 'mind',
 why: 'Myšlienková mapa spojí oblasti povolaní so záujmami a schopnosťami žiaka. Mesto plné práce ukáže, čo ktoré povolanie prináša ľuďom.',
 alts: [['scene', 'Keď ukazujete povolania v meste.'], ['cards', 'Na hru na povolania.'], ['quiz', 'Na overenie.']],
 std: ['S1918', 'S1926', 'S1917'],
 method: M(['Žiak uvedie prínos vybraných povolaní.', 'Žiak zostaví prehľad svojich záujmov a silných stránok.', 'Žiak priradí záujmy k oblastiam povolaní.'],
  [['5 min', 'Kto všetko pracoval na tom, že máš ráno raňajky?'], ['15 min', 'Mapa oblastí povolaní.'], ['15 min', 'Moje záujmy a silné stránky.'], ['10 min', 'Rozhovor dvojíc a kvíz.']],
  ['Ktoré povolania AI nenahradí?', 'Čo ťa baví natoľko, že by si to robil každý deň?']),
 guide: G('Povolanie je činnosť, ktorú človek vykonáva za odmenu a ktorou prispieva ostatným. Povolania môžeme deliť podľa oblastí: zdravie a starostlivosť (lekárka, zdravotná sestra, opatrovateľ), technika a výroba (mechatronik, elektrikár, inžinierka), príroda (lesník, agronómka, veterinár), umenie a médiá (grafik, hudobníčka, novinár), služby a obchod (kuchár, predavačka, kaderník), veda a IT (programátorka, výskumník, analytik dát), bezpečnosť (hasič, policajtka, záchranár) a vzdelávanie (učiteľka, vychovávateľ). Pri výbere pomáha poznať vlastné záujmy (čo ma baví), schopnosti (čo mi ide) a hodnoty (čo je pre mňa dôležité). Kariérne portfólio je súbor dôkazov o tom, čo viem a čo som urobil: diplomy, výrobky, fotky z krúžkov, hodnotenia. Digitalizácia a umelá inteligencia menia mnohé povolania, nahrádzajú rutinné úlohy, ale ľudské vlastnosti ako empatia, tvorivosť, zručnosť rúk a spolupráca zostávajú cenné. Pomôcť môže výchovný poradca a webové testy záujmov.',
  [['5 min', 'Reťaz ľudí za raňajkami: pekár, mliekar, vodič, predavačka.', 'Žiaci vymenujú päť povolaní.'], ['15 min', 'Mapa oblastí povolaní.', 'Žiak priradí povolanie k oblasti.', 'Ktorá oblasť ťa láka?'], ['15 min', 'Pracovný list: záujmy, schopnosti, hodnoty.', 'Žiak zapíše tri silné stránky.'], ['10 min', 'Dvojice si navzájom dajú spätnú väzbu, kvíz.', 'Žiak dá rešpektujúcu spätnú väzbu.']],
  [['Povolanie si vyberám raz navždy.', 'Ľudia počas života menia práce a učia sa nové veci.'], ['Dôležité je len, koľko zarobím.', 'Dôležitý je aj záujem, zmysel, kolektív a zdravie.'], ['AI nahradí všetky povolania.', 'AI preberá rutinné úlohy, empatia, tvorivosť a zručnosť zostávajú.']],
  [['Čo ak neviem, čo chcem robiť?', 'To je normálne. Skúšaj krúžky, brigády, exkurzie a pýtaj sa ľudí na ich prácu.'], ['Čo je duálne vzdelávanie?', 'Štúdium na strednej škole, pri ktorom sa žiak učí aj priamo vo firme.']]),
 forms: {
  mind: { center: 'Povolania', branches: [{ t: 'Zdravie a starostlivosť', ic: 'people', kids: [K('lekárka'), K('zdravotná sestra'), K('opatrovateľ', 2)] }, { t: 'Technika a výroba', ic: 'bolt', kids: [K('elektrikár'), K('mechatronik'), K('inžinierka', 2)] }, { t: 'Príroda', ic: 'plant', kids: [K('lesník'), K('veterinárka', 2)] }, { t: 'Umenie a médiá', ic: 'star', kids: [K('grafik'), K('hudobníčka', 2)] }, { t: 'Veda a IT', ic: 'cell', kids: [K('programátorka'), K('výskumník', 2)] }, { t: 'Bezpečnosť', ic: 'castle', kids: [K('hasič'), K('záchranárka', 2)] }] },
  scene: { svg: PLACE, points: [
   pt('Lekárka', 'Stará sa o zdravie ľudí.', 'Lieči ľudí.', 'people'),
   pt('Hasič', 'Chráni životy a majetok.', 'Hasí požiare.', 'castle'),
   pt('Kuchár', 'Pripravuje jedlo.', 'Varí.', 'sun'),
   pt('Programátorka', 'Vytvára aplikácie a programy.', 'Píše programy.', 'cell'),
   pt('Stavbár', 'Stavia domy a cesty.', 'Stavia.', 'bolt'),
   pt('Učiteľka', 'Učí a vychováva deti.', 'Učí.', 'book', 2)] },
  cards: [C('Čo je kariérne portfólio?', 'súbor dôkazov o tom, čo viem a čo som urobil'), C('Čo prináša hasič?', 'chráni životy a majetok'), C('Uveď tri otázky pri výbere povolania.', 'čo ma baví, čo mi ide, čo je pre mňa dôležité'), C('Čo AI nenahradí ľahko?', 'empatiu, tvorivosť, zručnosť rúk'), C('Kto pomôže s výberom školy?', 'výchovný poradca', 2)],
  quiz: [Q('Programátorka patrí do oblasti…', ['veda a IT', 'zdravie', 'príroda'], 'IT.'), Q('Pri výbere povolania pomáha poznať…', ['záujmy, schopnosti a hodnoty', 'len plat', 'len názor kamarátov'], 'Tri otázky.'), Q('Rutinné úlohy najľahšie preberá…', ['umelá inteligencia', 'záchranár', 'učiteľ'], 'Automatizácia.'), Q('Spätnú väzbu dávame…', ['s rešpektom a konkrétne', 'posmešne', 'všeobecne'], 'Rešpekt.')],
  vvn: { know: ['Aké povolania majú ľudia okolo teba?'], want: ['Ktoré povolanie by si chcel vyskúšať na deň?'], learned: ['Zapíš tri silné stránky a dve povolania, ktoré k nim sedia.'] } } },
/* 7 */
{
 id: 'plavanie', title: 'Plávanie a bezpečnosť pri vode', aka: ['Plávanie', 'Plavecké spôsoby', 'Kraul', 'Prsia', 'Bezpečnosť pri vode', 'Plavecký výcvik'], subject: 'Telesná a športová výchova', grade: 4, kind: 'pojmy', rec: 'scene',
 why: 'Bazén s plavcami v dráhach, plavčíkom a hĺbkou. Žiaci vidia plavecké spôsoby a pravidlá, ako sa správať pri vode.',
 alts: [['ttable', 'Keď porovnávate plavecké spôsoby.'], ['cards', 'Na pravidlá.'], ['quiz', 'Na overenie.']],
 std: ['S2116'],
 method: M(['Žiak pomenuje štyri plavecké spôsoby.', 'Žiak vymenuje pravidlá bezpečného správania pri vode.', 'Žiak preplávajúci 25 m opíše dýchanie pri kraule alebo prsiach.'],
  [['5 min', 'Kto už vie plávať? Kde sa učil?'], ['15 min', 'Bazén: spôsoby a pravidlá.'], ['15 min', 'Nácvik dýchania a pohybov na suchu.'], ['10 min', 'Kvíz a pravidlá pri vode.']],
  ['Prečo sa nesmie skákať do neznámej vody?', 'Komu povieš, keď ideš k vode?']),
 guide: G('Plávanie je zdravý pohyb, ktorý posilňuje celé telo a pomáha srdcu a pľúcam. Plavecké spôsoby: prsia (súmerné záb pohyby nôh a rúk, nádych vpredu), kraul (striedavé záby rúk, kmity nôh, nádych do strany, najrýchlejší), znak (na chrbte, dýcha sa voľne) a motýlik (oba ruky súčasne, vlnenie tela, najnáročnejší). Pri plávaní vydychujeme do vody a nadychujeme sa nad hladinou. ŠVP očakáva, že žiak preplávajú jedným spôsobom 25 m. Pravidlá bezpečnosti: do vody len s dospelým a na stráženom mieste, nekúpať sa hneď po jedle ani rozhorúčený, neskákať do neznámej a plytkej vody, nevstupovať na zamrznutú hladinu, neplávať v búrke, nekričať zo žartu o pomoc, rešpektovať plavčíka a značky hĺbky. Keď niekto tone, voláme pomoc a číslo 112, podáme mu palicu, kruh alebo uterák, sami do vody bez výcviku neskáčeme.',
  [['5 min', 'Rozhovor o skúsenostiach s plávaním.', 'Žiaci zdieľajú skúsenosť.'], ['15 min', 'Bazén, ťuknutím na spôsoby a pravidlá.', 'Žiak pomenuje spôsoby.', 'Ktorý spôsob je najrýchlejší?'], ['15 min', 'Nácvik pohybov rúk a dýchania na suchu.', 'Žiak predvedie pohyb rúk pri prsiach.'], ['10 min', 'Kvíz, pravidlá na plagát.', 'Trieda spíše päť pravidiel.']],
  [['Kto vie plávať, nemusí poslúchať plavčíka.', 'Pravidlá platia pre všetkých, aj pre dobrých plavcov.'], ['Tonúci kričí a máva.', 'Tonúci často nevolá, je potichu a bojuje o nádych.'], ['Topiacemu sa skočím pomôcť.', 'Podám predmet a volám pomoc, bez výcviku do vody neskáčem.']],
  [['Prečo mi štípu oči?', 'Chlór vo vode dráždi oči, pomôžu plavecké okuliare.'], ['Ako dlho po jedle počkať?', 'Po ťažkom jedle aspoň pol hodiny, rozhorúčený sa do studenej vody pomaly ochladzuj.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Plavecké dráhy', 'Laná oddeľujú dráhy, pláva sa vpravo.', 'Pruhy v bazéne.', 'map'),
   pt('Štartovací blok', 'Odtiaľ štartujú pretekári, skok len do hlbokej vody.', 'Skokanský blok.', 'star'),
   pt('Plavčík', 'Stráži bezpečnosť, jeho pokyny platia pre všetkých.', 'Stráži plavcov.', 'people'),
   pt('Záchranný kruh', 'Podáme ho tonúcemu, sami neskáčeme.', 'Kruh na záchranu.', 'cross'),
   pt('Hĺbka vody', 'Značky hĺbky: neskáčeme do plytkej vody.', 'Ako hlboko je voda.', 'drop')] },
  ttable: { a: 'Plavecký spôsob', b: 'Typické znaky', rows: [[K('prsia'), K('súmerné pohyby, nádych vpredu')], [K('kraul'), K('striedavé ruky, nádych do strany, najrýchlejší')], [K('znak'), K('na chrbte, dýcha sa voľne')], [K('motýlik', 2), K('obe ruky naraz, vlnenie tela', 2)]] },
  cards: [C('Ktorý spôsob je najrýchlejší?', 'kraul'), C('Ako dýchame pri plávaní?', 'vydych do vody, nádych nad hladinou'), C('Čo urobím, keď niekto tone?', 'volám pomoc a 112, podám kruh alebo palicu'), C('Kam neskáčeme?', 'do neznámej a plytkej vody'), C('Ktorý spôsob pláveme na chrbte?', 'znak')],
  quiz: [Q('Pri kraule sa nadychujeme…', ['do strany', 'pod vodou', 'vôbec'], 'Do strany.'), Q('Do vody ideme…', ['s dospelým na strážené miesto', 'sami kdekoľvek', 'v búrke'], 'Bezpečne.'), Q('Kto stráži bazén?', ['plavčík', 'pokladník', 'tréner futbalu'], 'Plavčík.'), Q('Tonúcemu najprv…', ['podáme predmet a voláme pomoc', 'skočíme za ním', 'odídeme'], 'Bezpečná pomoc.')],
  vvn: { know: ['Vieš plávať? Ktorým spôsobom?'], want: ['Ktorý spôsob sa chceš naučiť?'], learned: ['Napíš päť pravidiel bezpečnosti pri vode.'] } } },
/* 8 */
{
 id: 'gymnastika', title: 'Gymnastika: kotúľ, kladina a preskok', aka: ['Gymnastika', 'Kotúľ vpred', 'Kladina', 'Preskok', 'Akrobacia', 'Záchrana a dopomoc'], subject: 'Telesná a športová výchova', grade: 4, kind: 'proces', rec: 'scene',
 why: 'Telocvičňa s žinenkou, kladinou, švédskou debnou a kruhmi. Postavička predvedie kotúľ vpred, aby žiaci videli správne držanie tela.',
 alts: [['timeline', 'Keď ide o postup kotúľa.'], ['cards', 'Na opakovanie.'], ['quiz', 'Na overenie.']],
 std: ['S2110', 'S2121'],
 method: M(['Žiak opíše a predvedie kotúľ vpred.', 'Žiak pomenuje gymnastické náradie.', 'Žiak dodržiava zásady bezpečnosti a dopomoci.'],
  [['5 min', 'Rozcvička: krk, zápästia, chrbát.'], ['10 min', 'Telocvičňa a kotúľ v animácii.'], ['25 min', 'Stanovištia: žinenka, kladina, debna.'], ['5 min', 'Vyhodnotenie.']],
  ['Prečo sa pri kotúli bradou dotýkame hrudníka?', 'Ako pomôže spolužiak pri cvičení na kladine?']),
 guide: G('Gymnastika rozvíja silu, ohybnosť, rovnováhu a koordináciu. Zahŕňa akrobaciu na žinenke (kotúle, stoj na lopatkách, premet bokom), cvičenie na kladine, preskoky cez švédsku debnu alebo koňa, kruhy, hrazdu a gymnastické tance. Kotúľ vpred: drep, ruky na žinenke na šírku ramien pred chodidlami, brada na hrudník, odraz nôh, oblé guľatenie chrbta, prevalenie cez zátylok (nie cez temeno hlavy), zbalenie a postavenie bez opory rúk. Na kladine chodíme s rukami vo vzpažení, pohľad smeruje na koniec kladiny. Pri preskoku je dôležitý rozbeh, odraz z mostíka znožmo, opora rúk a doskok na celé chodidlá s pokrčenými kolenami. Bezpečnosť: rozcvička, žinenky pod náradím, bez šperkov a žuvačky, cvičí sa len s dovolením učiteľa a s dopomocou spolužiaka alebo učiteľa.',
  [['5 min', 'Rozcvička zameraná na krk a zápästia.', 'Žiaci zahrejú telo.'], ['10 min', 'Animácia kotúľa, ťuknutím na náradie.', 'Žiak opíše kroky kotúľa.', 'Cez ktorú časť hlavy sa prevalíme?'], ['25 min', 'Stanovištia s dopomocou.', 'Žiak predvedie kotúľ.'], ['5 min', 'Vyhodnotenie a strečing.', 'Žiak zhodnotí svoje cvičenie.']],
  [['Pri kotúli sa opieram o temeno hlavy.', 'Prevaľujeme sa cez zátylok, brada je na hrudníku.'], ['Na kladine sa pozerám pod nohy.', 'Pohľad smeruje vpred na koniec kladiny.'], ['Pri doskoku mám vystreté kolená.', 'Kolená sú pri doskoku pokrčené, tlmia náraz.']],
  [['Čo ak sa bojím kotúľa?', 'Začni na šikmej plochu zo žineniek s dopomocou, strach zmizne s istotou.'], ['Prečo dať dole retiazku?', 'Šperky sa môžu zachytiť a poraniť.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Žinenka', 'Mäkká podložka na akrobaciu: kotúle, stoj na lopatkách.', 'Mäkká podložka.', 'map'),
   pt('Kotúľ vpred', 'Brada na hrudník, guľatý chrbát, prevalenie cez zátylok.', 'Prevalíme sa ako guľa.', 'cell'),
   pt('Kladina', 'Rovnováha: ruky vo vzpažení, pohľad vpred.', 'Úzka lavička.', 'star'),
   pt('Švédska debna', 'Preskok: rozbeh, odraz z mostíka, opora rúk, doskok.', 'Preskakujeme.', 'castle'),
   pt('Kruhy', 'Visy a zhupy, posilňujú ruky a trup.', 'Kruhy na lanách.', 'cell', 2)] },
  timeline: { note: 'Kotúľ vpred', events: [{ y: '1', t: 'Drep, ruky na žinenke na šírku ramien.', e: 'Drep', ic: 'people' }, { y: '2', t: 'Brada na hrudník.', e: 'Brada dole', ic: 'star' }, { y: '3', t: 'Odraz nôh a guľatý chrbát, prevalenie cez zátylok.', e: 'Prevalenie', ic: 'cell' }, { y: '4', t: 'Zbaliť sa a postaviť bez opory rúk.', e: 'Postavenie', ic: 'people' }] },
  cards: [C('Kam dáme pri kotúli bradu?', 'na hrudník'), C('Cez čo sa prevalíme?', 'cez zátylok'), C('Kam sa pozeráme na kladine?', 'vpred na koniec kladiny'), C('Aké sú kolená pri doskoku?', 'pokrčené'), C('Čo dáme dole pred cvičením?', 'šperky, hodinky, žuvačku')],
  quiz: [Q('Pri kotúli vpred je chrbát…', ['guľatý', 'rovný', 'prehnutý'], 'Guľatý.'), Q('Na kladine trénujeme najmä…', ['rovnováhu', 'rýchlosť behu', 'hádzanie'], 'Rovnováha.'), Q('Pri preskoku sa odrážame z…', ['mostíka', 'žinenky', 'kruhov'], 'Mostík.'), Q('Pred gymnastikou je dôležitá…', ['rozcvička', 'desiata', 'súťaž'], 'Zahriatie.')],
  vvn: { know: ['Aké gymnastické cviky už vieš?'], want: ['Čo sa chceš naučiť?'], learned: ['Opíš kotúľ vpred v štyroch krokoch.'] } } },
/* 9 */
{
 id: 'tabulka-graf', title: 'Tabuľka a graf v tabuľkovom procesore', aka: ['Tabuľkový procesor', 'Excel', 'Tabuľka', 'Bunka', 'Graf', 'Legenda grafu'], subject: 'Informatika', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Tabuľka sa plní údajmi z prieskumu v triede a z nich rastie stĺpcový graf s legendou. Žiaci vidia cestu od bunky ku grafu.',
 alts: [['timeline', 'Keď ide o postup krok za krokom.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1531', 'S1535', 'S1527'],
 method: M(['Žiak opíše riadok, stĺpec a bunku a jej adresu.', 'Žiak vytvorí tabuľku a stĺpcový graf.', 'Žiak vysvetlí význam legendy a názvu grafu.'],
  [['5 min', 'Prieskum: obľúbené ovocie v triede.'], ['10 min', 'Tabuľka a graf v animácii.'], ['25 min', 'Práca v tabuľkovom procesore.'], ['5 min', 'Porovnanie grafov.']],
  ['Kedy je lepší stĺpcový a kedy kruhový graf?', 'Čo by sa stalo s grafom, keby sme zabudli legendu?']),
 guide: G('Tabuľkový procesor (napríklad Excel, Tabuľky Google alebo LibreOffice Calc) je program na prácu s tabuľkami. Tabuľka sa skladá z riadkov označených číslami a stĺpcov označených písmenami. Ich prienik je bunka s adresou, napríklad B3 je stĺpec B a riadok 3. Do buniek píšeme text, čísla alebo vzorce, ktoré začínajú znamienkom = (=B2+B3, =SUM(B2:B6), =AVERAGE(B2:B6)). Keď zmeníme číslo, výsledok vzorca sa prepočíta sám. Z vyznačených údajov vytvoríme graf: stĺpcový porovnáva veľkosti, kruhový ukazuje časti celku, čiarový zmenu v čase. Dobrý graf má názov, popisy osí a legendu, ktorá vysvetľuje farby. Údaje najprv zbierame (prieskum, meranie), potom ich usporiadame do tabuľky a až potom kreslíme graf. Vždy si overíme, či graf neskresľuje, napríklad os, ktorá nezačína nulou.',
  [['5 min', 'Rýchly prieskum hlasovaním.', 'Trieda zapíše čiarky.'], ['10 min', 'Animácia tabuľky a grafu.', 'Žiak určí adresu bunky.', 'Čo je v bunke C4?'], ['25 min', 'Práca v tabuľkovom procesore: tabuľka, súčet, graf.', 'Žiak vytvorí graf s názvom a legendou.'], ['5 min', 'Porovnanie grafov.', 'Žiak nájde chybu v cudzom grafe.']],
  [['Adresa bunky je najprv číslo.', 'Najprv stĺpec (písmeno), potom riadok: B3.'], ['Vzorec píšem bez znamienka =.', 'Vzorec začína znamienkom =.'], ['Graf netreba popisovať.', 'Bez názvu a legendy graf nikto nepochopí.']],
  [['Prečo sa výsledok zmení sám?', 'Vzorec odkazuje na bunky a pri ich zmene sa prepočíta.'], ['Ako spočítam stĺpec?', 'Funkciou =SUM a rozsahom buniek, napríklad =SUM(B2:B6).']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Stĺpec', 'Stĺpce sú označené písmenami A, B, C.', 'Zvislý rad.', 'map'),
   pt('Riadok', 'Riadky sú označené číslami 1, 2, 3.', 'Vodorovný rad.', 'map'),
   pt('Bunka B3', 'Prienik stĺpca B a riadku 3.', 'Jedno políčko.', 'star'),
   pt('Vzorec', 'Začína znamienkom =, napríklad =SUM(B2:B6).', 'Výpočet.', 'bolt'),
   pt('Stĺpcový graf', 'Porovnáva veľkosti údajov.', 'Stĺpce podľa čísel.', 'sun'),
   pt('Legenda', 'Vysvetľuje farby v grafe.', 'Čo znamenajú farby.', 'book', 2)] },
  timeline: { note: 'Od prieskumu ku grafu', events: [{ y: '1', t: 'Zber údajov: prieskum alebo meranie.', e: 'Zbierame', ic: 'people' }, { y: '2', t: 'Zápis do tabuľky: hlavička, údaje.', e: 'Tabuľka', ic: 'map' }, { y: '3', t: 'Výpočty vzorcom: súčet, priemer.', e: 'Vzorec', ic: 'bolt' }, { y: '4', t: 'Graf: vyznač údaje, vlož graf.', e: 'Graf', ic: 'sun' }, { y: '5', t: 'Názov, popisy osí a legenda.', e: 'Popis', ic: 'book' }] },
  cards: [C('Čo je bunka C4?', 'prienik stĺpca C a riadku 4'), C('Akým znakom začína vzorec?', '='), C('Na čo je kruhový graf?', 'na časti celku'), C('Čo vysvetľuje legenda?', 'farby a značky v grafe'), C('Ako vypočítam priemer?', '=AVERAGE(rozsah)', 2)],
  quiz: [Q('Adresa bunky v stĺpci D a riadku 7 je…', ['D7', '7D', 'D-7'], 'Najprv písmeno.'), Q('Zmenu teploty v čase ukáže najlepšie…', ['čiarový graf', 'kruhový graf', 'tabuľka bez grafu'], 'Zmena v čase.'), Q('Vzorec =SUM(B2:B5) vypočíta…', ['súčet buniek B2 až B5', 'priemer', 'najväčšie číslo'], 'Súčet.'), Q('Každý graf má mať…', ['názov a legendu', 'čo najviac farieb', '3D efekt'], 'Čitateľnosť.')],
  vvn: { know: ['Kde si videl tabuľku alebo graf?'], want: ['Čo by si chcel v triede zmerať?'], learned: ['Opíš cestu od prieskumu ku grafu.'] } } },
/* 10 */
{
 id: 'internet-cesta', title: 'Ako putuje správa internetom', aka: ['Internet', 'Počítačová sieť', 'Router', 'Server', 'Dátové pakety', 'IP adresa', 'Wi-Fi'], subject: 'Informatika', grade: 7, kind: 'proces', rec: 'scene',
 why: 'Správa sa rozdelí na balíčky, ktoré letia cez Wi-Fi, router, optické káble a servery k priateľovi a tam sa znova poskladajú.',
 alts: [['timeline', 'Keď ide o postup krok za krokom.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1951', 'S364'],
 method: M(['Žiak opíše cestu správy od odosielateľa k príjemcovi.', 'Žiak vysvetlí pojmy router, server, paket a IP adresa.', 'Žiak porovná výhody a nevýhody komunikačných prostriedkov.'],
  [['5 min', 'Ako sa tvoja správa dostane ku kamarátovi do Košíc za sekundu?'], ['15 min', 'Cesta správy v animácii.'], ['15 min', 'Hra na pakety: trieda ako sieť.'], ['10 min', 'Porovnanie spôsobov komunikácie, kvíz.']],
  ['Prečo správa príde, aj keď sa jedna cesta pokazí?', 'Kde sú servery, na ktorých máš fotky?']),
 guide: G('Internet je celosvetová sieť prepojených počítačových sietí. Správa, fotka alebo video sa pri odoslaní rozdelí na malé balíčky dát, pakety. Každý paket nesie adresu odosielateľa a príjemcu (IP adresu) a poradové číslo. Z mobilu letia pakety rádiovými vlnami cez Wi-Fi do routera alebo cez mobilnú sieť k vysielaču. Router je zariadenie, ktoré posiela pakety správnym smerom. Ďalej idú káblami poskytovateľa internetu, na veľké vzdialenosti optickými vláknami, v ktorých dáta nesie svetlo, a pod morom podmorskými káblami. Rôzne pakety môžu ísť rôznymi cestami. Ak sa nejaká cesta pokazí, router zvolí inú. Správa sa uloží na server, výkonný počítač v dátovom centre, a doručí sa do zariadenia priateľa, kde sa pakety poskladajú podľa čísel. Šifrovanie (HTTPS, zámok v prehliadači) chráni obsah pred cudzími očami. Výhoda: rýchlosť a dosah. Nevýhoda: závislosť od elektriny a siete, spotreba energie dátových centier, riziko zneužitia údajov.',
  [['5 min', 'Otázka o rýchlosti správy.', 'Žiaci vyslovia tipy.'], ['15 min', 'Animácia cesty, ťuknutím na zariadenia.', 'Žiak opíše cestu.', 'Čo robí router?'], ['15 min', 'Hra: správa rozstrihaná na kúsky s číslami putuje triedou.', 'Príjemca poskladá správu.'], ['10 min', 'Porovnanie listu, telefonátu a správy, kvíz.', 'Žiak uvedie výhodu a nevýhodu.']],
  [['Správa letí v celku.', 'Správa sa delí na pakety, ktoré sa na konci poskladajú.'], ['Internet je vo vzduchu.', 'Väčšina internetu ide káblami, aj pod morom.'], ['Wi-Fi a internet sú to isté.', 'Wi-Fi je bezdrôtové pripojenie k routeru, internet je celosvetová sieť.']],
  [['Čo je IP adresa?', 'Číselná adresa zariadenia v sieti, podľa nej router vie, kam pakety poslať.'], ['Prečo je dôležitý zámok v prehliadači?', 'Znamená šifrované spojenie, cudzí ľudia nemôžu čítať prenášané údaje.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Odosielateľ', 'Mobil rozdelí správu na pakety.', 'Píšem správu.', 'people'),
   pt('Router', 'Posiela pakety správnym smerom.', 'Rozdeľuje cestu.', 'bolt'),
   pt('Optický kábel', 'Dáta nesie svetlo v sklenenom vlákne.', 'Kábel so svetlom.', 'sun'),
   pt('Server', 'Výkonný počítač v dátovom centre, uchováva a doručuje správy.', 'Veľký počítač.', 'cell'),
   pt('Paket', 'Balíček dát s adresou a poradovým číslom.', 'Kúsok správy.', 'map'),
   pt('Príjemca', 'Pakety sa poskladajú podľa čísel.', 'Kamarát dostane správu.', 'people')] },
  timeline: { note: 'Cesta správy', events: [{ y: '1', t: 'Mobil rozdelí správu na pakety s adresou.', e: 'Pakety', ic: 'map' }, { y: '2', t: 'Wi-Fi do routera.', e: 'Wi-Fi', ic: 'bolt' }, { y: '3', t: 'Káble a optické vlákna poskytovateľa.', e: 'Káble', ic: 'sun' }, { y: '4', t: 'Server v dátovom centre.', e: 'Server', ic: 'cell' }, { y: '5', t: 'Zariadenie príjemcu poskladá pakety.', e: 'Doručené', ic: 'people' }] },
  cards: [C('Čo je paket?', 'malý balíček dát s adresou'), C('Čo robí router?', 'posiela pakety správnym smerom'), C('Čo nesie dáta v optickom kábli?', 'svetlo'), C('Čo znamená zámok v prehliadači?', 'šifrované spojenie'), C('Čo je server?', 'výkonný počítač, ktorý poskytuje služby', 2)],
  quiz: [Q('Správa sa pri odoslaní…', ['rozdelí na pakety', 'pošle v celku', 'vytlačí'], 'Pakety.'), Q('Na veľké vzdialenosti idú dáta najmä…', ['optickými káblami', 'poštou', 'satelitným signálom vždy'], 'Optika.'), Q('Wi-Fi spája mobil s…', ['routerom', 'serverom v Amerike priamo', 'tlačiarňou'], 'Router.'), Q('Ak sa jedna cesta pokazí…', ['pakety pôjdu inou cestou', 'správa sa stratí vždy', 'internet sa vypne'], 'Viac ciest.')],
  vvn: { know: ['Čo vieš o internete?'], want: ['Čo ťa zaujíma o sieťach?'], learned: ['Opíš cestu správy v piatich krokoch.'] } } },
];
