// Dávka 16 (18. 12.): 10 tém ZŠ v predmetoch s najmenej témami, aj sviatočné. Scény v sceny-davka16.mjs.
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
 id: 'lyzovanie', title: 'Na snehu: lyžovanie a sánkovanie bezpečne', aka: ['Lyžovanie', 'Sánkovanie', 'Zimné športy', 'Pluh', 'Bezpečnosť na svahu', 'Snowboard'], subject: 'Telesná a športová výchova', grade: 3, kind: 'pojmy', rec: 'scene',
 why: 'Zasnežený svah: lyžiar ide v pluhu, ďalší oblúkom, dole sa sánkuje a vlek vyváža ľudí hore. Pri každom mieste je pravidlo bezpečnosti.',
 alts: [['mind', 'Keď triedite výstroj a pravidlá.'], ['cards', 'Na pravidlá.'], ['quiz', 'Na overenie.']],
 std: ['S2053', 'S2052'],
 method: M(['Žiak opíše postoj v pluhu a brzdenie.', 'Žiak vymenuje výstroj na lyžovanie a sánkovanie.', 'Žiak pozná pravidlá bezpečného správania na svahu.'],
  [['5 min', 'Kto už lyžoval alebo sa sánkoval?'], ['10 min', 'Svah v animácii.'], ['20 min', 'Nácvik postoja v telocvični: pluh, prenášanie váhy, pád a vstávanie.'], ['10 min', 'Pravidlá na svahu, kvíz.']],
  ['Prečo nosíme na svahu prilbu?', 'Kde sa nesmieme zastaviť?']),
 guide: G('Lyžovanie je zimný šport, pri ktorom sa kĺžeme po snehu na lyžiach. Začiatočník jazdí v pluhu: špičky lyží sú pri sebe, pätky od seba, kolená mierne pokrčené, váha vpredu. Pluhom spomaľujeme a zastavujeme. Oblúk urobíme prenesením váhy na vonkajšiu lyžu. Pri páde si ľahneme nabok, lyže dáme pod seba naprieč svahom a vstaneme. Výstroj: lyže a viazanie, lyžiarky, palice, prilba, okuliare, rukavice, teplé vrstvené oblečenie. Pravidlá na svahu: prispôsobíme rýchlosť svojim schopnostiam, lyžiar nad nami dáva pozor na lyžiara pod ním, nezastavujeme na úzkych miestach a pod terénnou hranou, pred jazdou sa pozrieme hore svahom, pri úraze pomôžeme a privoláme Horskú záchrannú službu (18 300) alebo 112. Sánkujeme len na bezpečnom kopci mimo cesty a zjazdovky, sedíme, nohami brzdíme a riadime. Snowboard je jazda na jednej doske bokom. Pred zimným športom sa rozcvičíme, chránime sa krémom proti slnku a pijeme teplý čaj.',
  [['5 min', 'Rozhovor o skúsenostiach.', 'Žiaci zdieľajú zážitky.'], ['10 min', 'Animácia svahu, ťuknutím na miesta.', 'Žiak opíše pluh.', 'Ako zastavíme?'], ['20 min', 'Telocvičňa: postoj, pluh na mieste, pád a vstávanie.', 'Žiak predvedie pluh.'], ['10 min', 'Pravidlá a kvíz.', 'Žiak vymenuje tri pravidlá.']],
  [['Prilba je len pre pretekárov.', 'Prilbu nosí každý, aj na sánkach.'], ['Keď spadnem, vstanem hocako.', 'Lyže dáme naprieč svahom, potom vstaneme.'], ['Sánkovať sa dá aj na ceste.', 'Len na bezpečnom kopci mimo cesty a zjazdovky.']],
  [['Prečo sú na svahu farebné značky?', 'Modrá je ľahká, červená stredne ťažká, čierna ťažká zjazdovka.'], ['Kto pomáha zraneným na horách?', 'Horská záchranná služba, číslo 18 300, alebo 112.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Pluh', 'Špičky lyží pri sebe, pätky od seba, kolená pokrčené.', 'Lyže do V.', 'map'),
   pt('Oblúk', 'Váhu prenesieme na vonkajšiu lyžu.', 'Zatáčame.', 'star'),
   pt('Sánkovanie', 'Len na bezpečnom kopci, brzdíme nohami.', 'Sánky.', 'snow'),
   pt('Vlek', 'Vyváža lyžiarov hore.', 'Ideme hore.', 'mountain'),
   pt('Prilba', 'Chráni hlavu, nosíme ju na lyžiach aj na sánkach.', 'Chráni hlavu.', 'cross'),
   pt('Záchranári', 'Horská záchranná služba 18 300 alebo 112.', 'Pomoc.', 'cross', 2)] },
  mind: { center: 'Na snehu', branches: [{ t: 'Výstroj', ic: 'star', kids: [K('lyže a palice'), K('prilba'), K('okuliare a rukavice')] }, { t: 'Technika', ic: 'map', kids: [K('pluh'), K('oblúk'), K('pád a vstávanie', 2)] }, { t: 'Pravidlá', ic: 'book', kids: [K('primeraná rýchlosť'), K('pozor na ľudí pod sebou'), K('nestáť v úzkych miestach', 2)] }, { t: 'Sánky', ic: 'snow', kids: [K('mimo cesty'), K('brzdíme nohami')] }] },
  cards: [C('Ako vyzerá pluh?', 'špičky lyží pri sebe, pätky od seba'), C('Prečo nosíme prilbu?', 'chráni hlavu pri páde'), C('Kde sa sánkujeme?', 'na bezpečnom kopci mimo cesty'), C('Kto dáva pozor pri stretnutí?', 'lyžiar, ktorý ide vyššie'), C('Aké číslo má Horská záchranná služba?', '18 300', 2)],
  quiz: [Q('Pluhom…', ['spomaľujeme a zastavujeme', 'zrýchľujeme', 'skáčeme'], 'Pluh brzdí.'), Q('Prilbu nosíme…', ['vždy na svahu aj na sánkach', 'len pri pretekoch', 'nikdy'], 'Chráni hlavu.'), Q('Kde nezastavujeme?', ['na úzkom mieste a pod hranou', 'pri kraji zjazdovky', 'pri vleku v rade'], 'Ohrozujeme iných.'), Q('Sánkujeme sa…', ['na kopci mimo cesty', 'na ceste', 'na zjazdovke medzi lyžiarmi'], 'Bezpečné miesto.')],
  vvn: { know: ['Čo vieš o lyžovaní?'], want: ['Čo sa chceš naučiť na snehu?'], learned: ['Napíš tri pravidlá bezpečnosti na svahu.'] } } },
/* 2 */
{
 id: 'vianoce-zvyky', title: 'Vianoce na Slovensku: zvyky a tradície', aka: ['Vianoce', 'Štedrý večer', 'Vianočné zvyky', 'Oblátky', 'Koledovanie', 'Betlehem'], subject: 'Človek a spoločnosť', grade: 4, kind: 'pojmy', rec: 'scene',
 why: 'Izba na Štedrý večer: stromček so svetielkami, stôl s oblátkami a kapustnicou, koledníci pod oknom a sneh za oknom. Každý zvyk má svoj príbeh.',
 alts: [['mind', 'Keď triedite zvyky.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S754'],
 method: M(['Žiak opíše zvyky Štedrého večera.', 'Žiak porovná zvyky vo svojej rodine a v regióne.', 'Žiak zdokumentuje jeden zvyk z regiónu (rozhovor so starým rodičom).'],
  [['5 min', 'Čo u vás doma na Vianoce nesmie chýbať?'], ['10 min', 'Izba na Štedrý večer.'], ['20 min', 'Rozhovor so starým rodičom: plán otázok, zápis zvyku.'], ['10 min', 'Výstavka zvykov, kvíz.']],
  ['Prečo sa na Vianoce dávajú darčeky?', 'Ktorý zvyk by si chcel zachovať?']),
 guide: G('Vianoce sú sviatky narodenia Ježiša Krista, kresťania ich slávia 25. decembra, Štedrý deň je 24. decembra. Mnohé zvyky sú staršie a spájajú sa so zimným slnovratom a so zimným obdobím. Advent sú štyri týždne pred Vianocami, symbolom je adventný veniec so štyrmi sviečkami. Na Štedrý večer sa rodina schádza pri štedrovečernom stole. Na Slovensku sa podáva oblátka s medom (aby bol rok sladký) a cesnakom (zdravie), kapustnica, ryba (kapor) so zemiakovým šalátom, v niektorých regiónoch opekance s makom alebo hríbová polievka. Pod obrus sa dávali peniaze pre bohatstvo, pod stôl reťaz pre súdržnosť rodiny. Koledníci chodili po domoch s piesňami a vinšami, betlehemci hrali hru o narodení Ježiša. Stromček sa na Slovensku zdobí od 19. storočia, predtým sa vešala podlažnička (vrchol jedličky zo stropu). Darčeky nosí Ježiško, v iných krajinách Santa Claus alebo Dedo Mráz. Zvyky sa líšia podľa regiónu a rodiny, ľudia iných vierovyznaní slávia iné sviatky, napríklad Chanuku.',
  [['5 min', 'Rozhovor o rodinných zvykoch.', 'Žiaci uvedú dva zvyky.'], ['10 min', 'Scéna, ťuknutím na zvyky.', 'Žiak vysvetlí oblátku s medom.', 'Čo sa dávalo pod obrus?'], ['20 min', 'Príprava rozhovoru so starým rodičom.', 'Žiak zapíše päť otázok.'], ['10 min', 'Výstavka a kvíz.', 'Žiak porovná dva regióny.']],
  [['Vianoce všade vyzerajú rovnako.', 'Zvyky sa líšia podľa regiónu, rodiny aj viery.'], ['Stromček na Slovensku bol vždy.', 'Zdobí sa od 19. storočia, predtým bola podlažnička.'], ['Darčeky sú najdôležitejšie.', 'Tradícia kladie dôraz na rodinu, pokoj a pomoc iným.']],
  [['Prečo med a cesnak na oblátke?', 'Med pre sladký a dobrý rok, cesnak pre zdravie a ochranu.'], ['Čo je vinš?', 'Krátke rýmované želanie, ktoré koledníci hovorili pri dverách.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Stromček', 'Zdobí sa na Slovensku od 19. storočia.', 'Vianočný stromček.', 'plant'),
   pt('Oblátka s medom', 'Med pre sladký rok, cesnak pre zdravie.', 'Oblátka.', 'star'),
   pt('Kapustnica', 'Tradičná polievka na štedrovečernom stole.', 'Polievka.', 'drop'),
   pt('Koledníci', 'Chodia s piesňami a vinšami po domoch.', 'Spievajú.', 'people'),
   pt('Adventný veniec', 'Štyri sviečky na štyri adventné nedele.', 'Sviečky.', 'sun'),
   pt('Darčeky', 'Nosí ich Ježiško, inde Santa Claus.', 'Darčeky.', 'crown', 2)] },
  mind: { center: 'Vianoce', branches: [{ t: 'Advent', ic: 'sun', kids: [K('adventný veniec'), K('štyri nedele')] }, { t: 'Štedrý večer', ic: 'star', kids: [K('oblátka s medom'), K('kapustnica'), K('kapor a šalát')] }, { t: 'Zvyky', ic: 'people', kids: [K('koledovanie'), K('betlehemci'), K('peniaze pod obrusom', 2)] }, { t: 'Symboly', ic: 'plant', kids: [K('stromček'), K('podlažnička', 2), K('darčeky')] }] },
  cards: [C('Kedy je Štedrý deň?', '24. decembra'), C('Prečo dávame med na oblátku?', 'aby bol rok sladký'), C('Čo je advent?', 'štyri týždne pred Vianocami'), C('Čo robia koledníci?', 'spievajú a vinšujú po domoch'), C('Čo je podlažnička?', 'vrchol jedličky zavesený zo stropu', 2)],
  quiz: [Q('Štedrý deň je…', ['24. decembra', '6. decembra', '1. januára'], 'Štedrý deň.'), Q('Adventný veniec má…', ['štyri sviečky', 'jednu sviečku', 'desať sviečok'], 'Štyri nedele.'), Q('Cesnak na oblátke znamená…', ['zdravie', 'bohatstvo', 'smútok'], 'Zdravie.'), Q('Koledníci…', ['spievajú a vinšujú', 'predávajú stromčeky', 'pečú oblátky'], 'Koledy.')],
  vvn: { know: ['Aké zvyky máte doma?'], want: ['Na čo sa chceš opýtať starých rodičov?'], learned: ['Zapíš jeden zvyk z vášho regiónu.'] } } },
/* 3 */
{
 id: 'statne-sviatky', title: 'Štátne sviatky a pamätné dni', aka: ['Štátne sviatky', 'Pamätné dni', 'Dni pracovného pokoja', 'Kalendár sviatkov', '1. január', '29. august'], subject: 'Človek a spoločnosť', grade: 4, kind: 'chrono', rec: 'scene',
 why: 'Kalendár roka sa otáča po mesiacoch a pri každom štátnom sviatku sa rozsvieti udalosť, ktorú pripomína: vznik republiky, SNP, Ústava, Nežná revolúcia.',
 alts: [['timeline', 'Keď radíte sviatky v roku.'], ['cards', 'Na dátumy.'], ['quiz', 'Na overenie.']],
 std: ['S753', 'S833'],
 method: M(['Žiak vymenuje štátne sviatky Slovenska.', 'Žiak vysvetlí, akú udalosť sviatok pripomína.', 'Žiak rozlíši štátny sviatok a deň pracovného pokoja.'],
  [['5 min', 'Prečo nejdeme 1. septembra do školy?'], ['10 min', 'Kalendár v animácii.'], ['20 min', 'Tvorba triedneho kalendára sviatkov.'], ['10 min', 'Kvíz.']],
  ['Prečo si pripomíname udalosti spred mnohých rokov?', 'Ktorý sviatok je pre teba najdôležitejší?']),
 guide: G('Štátne sviatky pripomínajú udalosti dôležité pre celý štát. Na Slovensku sú to: 1. január (Deň vzniku Slovenskej republiky, 1993), 5. júl (Sviatok svätého Cyrila a Metoda, príchod vierozvestcov v roku 863), 29. august (Výročie Slovenského národného povstania, 1944), 1. september (Deň Ústavy Slovenskej republiky, 1992) a 17. november (Deň boja za slobodu a demokraciu, 1939 a 1989). Okrem nich sú dni pracovného pokoja, napríklad 6. január (Zjavenie Pána), Veľký piatok a Veľkonočný pondelok, 1. máj (Sviatok práce), 8. máj (Deň víťazstva nad fašizmom), 15. september (Sedembolestná Panna Mária), 1. november (Sviatok všetkých svätých), 24. až 26. december. Pamätné dni sa pripomínajú, ale nie sú voľné, napríklad 25. marec (Deň zápasu za ľudské práva). Počas sviatkov sa vyvesuje štátna vlajka, konajú sa pietne akty a kladú sa vence. Zoznam sviatkov určuje zákon a môže sa meniť.',
  [['5 min', 'Prečo je 1. september voľno?', 'Žiaci vyslovia odhad.'], ['10 min', 'Kalendár, ťuknutím na sviatky.', 'Žiak priradí dátum k udalosti.', 'Čo si pripomíname 29. augusta?'], ['20 min', 'Triedny kalendár sviatkov.', 'Skupina pripraví kartu sviatku.'], ['10 min', 'Kvíz.', 'Žiak odpovie bez chyby.']],
  [['Každý voľný deň je štátny sviatok.', 'Niektoré sú dni pracovného pokoja, nie štátne sviatky.'], ['1. január je len Nový rok.', 'Je to aj Deň vzniku Slovenskej republiky.'], ['17. november pripomína len rok 1989.', 'Aj rok 1939, keď boli zatvorené vysoké školy.']],
  [['Prečo je 5. júl sviatkom?', 'Pripomína príchod Cyrila a Metoda na Veľkú Moravu v roku 863.'], ['Kto určuje sviatky?', 'Národná rada SR zákonom.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('1. január', 'Deň vzniku Slovenskej republiky (1993).', 'Nový štát.', 'crown'),
   pt('5. júl', 'Sviatok svätého Cyrila a Metoda (863).', 'Vierozvestovia.', 'book'),
   pt('29. august', 'Výročie Slovenského národného povstania (1944).', 'Povstanie.', 'sword'),
   pt('1. september', 'Deň Ústavy Slovenskej republiky (1992).', 'Ústava.', 'book'),
   pt('17. november', 'Deň boja za slobodu a demokraciu (1939 a 1989).', 'Sloboda.', 'people'),
   pt('Vlajka', 'Počas sviatkov sa vyvesuje štátna vlajka.', 'Vlajka.', 'crown', 2)] },
  timeline: { note: 'Štátne sviatky v roku', events: [{ y: '1. 1.', t: 'Deň vzniku Slovenskej republiky.', e: 'Vznik SR', ic: 'crown' }, { y: '5. 7.', t: 'Sviatok sv. Cyrila a Metoda.', e: 'Cyril a Metod', ic: 'book' }, { y: '29. 8.', t: 'Výročie SNP.', e: 'SNP', ic: 'sword' }, { y: '1. 9.', t: 'Deň Ústavy SR.', e: 'Ústava', ic: 'book' }, { y: '17. 11.', t: 'Deň boja za slobodu a demokraciu.', e: 'Sloboda', ic: 'people' }] },
  cards: [C('Čo si pripomíname 1. januára?', 'vznik Slovenskej republiky v roku 1993'), C('Čo je 29. augusta?', 'výročie SNP'), C('Kedy je Deň Ústavy?', '1. septembra'), C('Čo pripomína 5. júl?', 'príchod Cyrila a Metoda'), C('Čo pripomína 17. november?', 'boj za slobodu a demokraciu (1939 a 1989)')],
  quiz: [Q('Deň vzniku SR je…', ['1. januára', '1. mája', '24. decembra'], '1993.'), Q('29. augusta si pripomíname…', ['SNP', 'Ústavu', 'Nový rok'], 'Povstanie 1944.'), Q('Počas sviatku sa vyvesuje…', ['štátna vlajka', 'adventný veniec', 'kalendár'], 'Vlajka.'), Q('1. september je…', ['Deň Ústavy SR', 'Deň detí', 'Deň matiek'], 'Ústava 1992.')],
  vvn: { know: ['Ktoré sviatky poznáš?'], want: ['O ktorom sviatku chceš vedieť viac?'], learned: ['Zapíš päť štátnych sviatkov s dátumom.'] } } },
/* 4 */
{
 id: 'christmas-en', title: 'Christmas – Vianoce po anglicky', aka: ['Christmas', 'Vianoce po anglicky', 'Christmas words', 'Merry Christmas', 'Santa Claus'], subject: 'Cudzí jazyk', grade: 4, kind: 'pojmy', rec: 'scene',
 why: 'Vianočná izba po anglicky: Christmas tree, presents, stocking, snowman za oknom a Santa so saňami na oblohe. Slová sa rozsvecujú a dajú sa vypočuť.',
 alts: [['mind', 'Keď triedite slovíčka.'], ['cards', 'Na slovíčka.'], ['quiz', 'Na overenie.']],
 std: ['S3192', 'S3194'],
 method: M(['Žiak pomenuje desať vianočných slov po anglicky.', 'Žiak zaželá: Merry Christmas and a Happy New Year!', 'Žiak opíše obrázok: There is a tree. There are three presents.'],
  [['5 min', 'Pieseň alebo pozdrav Merry Christmas.'], ['10 min', 'Izba s vianočnými slovami.'], ['20 min', 'Vianočná pohľadnica po anglicky.'], ['10 min', 'Pexeso a kvíz v herni.']],
  ['What do you want for Christmas?', 'How do people celebrate Christmas in Britain?']),
 guide: G('Slovná zásoba: Christmas tree (vianočný stromček), present alebo gift (darček), star (hviezda), bell (zvonček), candle (sviečka), snowman (snehuliak), snowflake (snehová vločka), stocking (vianočná pančucha), reindeer (sob), sleigh (sane), Santa Claus alebo Father Christmas, cookies (koláčiky), decorations (ozdoby). Pozdrav: Merry Christmas and a Happy New Year! V Británii a USA sa darčeky rozbaľujú ráno 25. decembra, Santa ich podľa tradície nosí v noci cez komín a deti mu nechávajú mlieko a koláčik, sobom mrkvu. Na Christmas Day sa podáva pečený moriak a vianočný puding, ťahajú sa crackers (papierové valčeky s prekvapením). Gramatika: There is a tree (jeden), There are three presents (viac). Množné číslo: present – presents, candle – candles, ale reindeer ostáva reindeer a mouse – mice.',
  [['5 min', 'Pozdrav a pieseň.', 'Trieda zaželá Merry Christmas.'], ['10 min', 'Izba, ťuknutím na slová.', 'Žiak zopakuje slová.', 'What is this?'], ['20 min', 'Pohľadnica: kresba a tri vety There is / There are.', 'Žiak napíše pozdrav.'], ['10 min', 'Pexeso a kvíz.', 'Žiak spojí slovo a obrázok.']],
  [['There is three presents.', 'Pri viacerých veciach: There are three presents.'], ['Reindeers.', 'Množné číslo je reindeer.'], ['Darčeky sa v Británii otvárajú večer 24.', 'Ráno 25. decembra, na Christmas Day.']],
  [['Čo je stocking?', 'Pančucha zavesená pri kozube, Santa do nej dáva drobnosti.'], ['Prečo crackers praskajú?', 'Pri ťahaní sa roztrhne papierik s malou výbušnou vrstvičkou, vnútri je papierová koruna a vtip.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Christmas tree', 'vianočný stromček', 'stromček', 'plant'),
   pt('Presents', 'darčeky (a present – presents)', 'darčeky', 'crown'),
   pt('Stocking', 'vianočná pančucha pri kozube', 'pančucha', 'star'),
   pt('Snowman', 'snehuliak', 'snehuliak', 'snow'),
   pt('Sleigh', 'sane, ťahajú ich soby (reindeer)', 'sane', 'star'),
   pt('Bell', 'zvonček', 'zvonček', 'star', 2)] },
  mind: { center: 'Christmas', branches: [{ t: 'At home', ic: 'castle', kids: [K('Christmas tree'), K('presents'), K('stocking'), K('candle', 2)] }, { t: 'Outside', ic: 'snow', kids: [K('snowman'), K('snowflake'), K('sleigh', 2)] }, { t: 'Food', ic: 'star', kids: [K('cookies'), K('Christmas pudding', 2)] }, { t: 'Wishes', ic: 'people', kids: [K('Merry Christmas'), K('Happy New Year')] }] },
  cards: [C('vianočný stromček', 'Christmas tree'), C('darček', 'present / gift'), C('snehuliak', 'snowman'), C('zvonček', 'bell'), C('sob', 'reindeer'), C('Merry Christmas!', 'Veselé Vianoce!')],
  quiz: [Q('Snehuliak je…', ['snowman', 'snowflake', 'stocking'], 'snowman.'), Q('Správne je:', ['There are three presents.', 'There is three presents.', 'There are three present.'], 'There are + množné číslo.'), Q('Sob po anglicky je…', ['reindeer', 'bear', 'deer tree'], 'reindeer.'), Q('V Británii sa darčeky otvárajú…', ['ráno 25. decembra', 'večer 24. decembra', 'na Silvestra'], 'Christmas Day.')],
  vvn: { know: ['Aké vianočné slová po anglicky poznáš?'], want: ['Čo chceš napísať na pohľadnicu?'], learned: ['Napíš pozdrav a tri vety There is / There are.'] } } },
/* 5 */
{
 id: 'melodia', title: 'Melódia stúpa a klesá', aka: ['Melódia', 'Výška tónu', 'Vysoký a nízky tón', 'Melodický pohyb', 'Hudobná otázka a odpoveď'], subject: 'Hudobná výchova', grade: 2, kind: 'pojmy', rec: 'scene',
 why: 'Tóny ako vtáčiky na schodíkoch: melódia ide hore, dole alebo ostáva na mieste. Deti vidia a počujú, kam sa melódia hýbe, a skladajú vlastné odpovede.',
 alts: [['cards', 'Na pojmy.'], ['quiz', 'Na overenie.'], ['mind', 'Keď triedite pohyb melódie.']],
 std: ['S2243', 'S2225'],
 method: M(['Žiak rozlíši vysoký a nízky tón.', 'Žiak ukáže rukou, či melódia stúpa, klesá alebo stojí.', 'Žiak vytvorí krátku melodickú odpoveď na otázku.'],
  [['5 min', 'Hra: vysoký tón = ruky hore, nízky = drep.'], ['10 min', 'Animácia schodíkov melódie.'], ['15 min', 'Otázka a odpoveď na zvonkohre alebo hlasom.'], ['5 min', 'Kvíz.']],
  ['Ako znie melódia, keď ide po schodoch hore?', 'Ako odpovieš na spievanú otázku?']),
 guide: G('Melódia je rad tónov, ktoré idú za sebou. Tóny môžu byť vysoké (ako vtáčik) alebo nízke (ako medveď). Melódia stúpa, keď ide hore, klesá, keď ide dole, a môže sa aj opakovať na rovnakom tóne. Ide po krokoch (susedné tóny, ako po schodíkoch) alebo skokmi (preskočí tóny). Do-re-mi-fa-sol je stúpajúci rad, sol-fa-mi-re-do klesajúci. Pohyb melódie ukazujeme rukou (výška ruky), telom (od drepu po vystretie), čiarou na papieri alebo farebnými zvončekmi. Hudobná otázka často končí vyššie alebo „nedokončene“, odpoveď končí na základnom tóne a znie ukončene. Deti môžu spievať otázku na slabiku „Kto si ty?“ a odpovedať vlastnou melódiou. Pri počúvaní hľadáme, čo je v hudbe rovnaké, podobné a odlišné.',
  [['5 min', 'Pohybová hra na výšku tónu.', 'Deti reagujú pohybom.'], ['10 min', 'Animácia, ťuknutím na prvky.', 'Žiak ukáže stúpanie rukou.', 'Ide melódia hore alebo dole?'], ['15 min', 'Otázka a odpoveď vo dvojiciach.', 'Žiak zaspieva odpoveď.'], ['5 min', 'Kvíz.', 'Žiak odpovie.']],
  [['Vysoký tón je hlasný.', 'Vysoký znamená výšku, nie silu, hlasnosť je dynamika.'], ['Melódia ide vždy hore.', 'Stúpa, klesá aj ostáva na rovnakom tóne.'], ['Odpoveď musí byť rovnaká ako otázka.', 'Odpoveď je nová melódia, končí ukončene.']],
  [['Prečo má flauta vysoké a kontrabas nízke tóny?', 'Menší nástroj a kratšia struna kmitajú rýchlejšie, tón je vyšší.'], ['Ako zapíšeme melódiu bez nôt?', 'Čiarou hore a dole alebo bodkami vo výškach.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Stúpa', 'Melódia ide hore po krokoch: do, re, mi, fa, sol.', 'Ide hore.', 'mountain'),
   pt('Klesá', 'Melódia ide dole: sol, fa, mi, re, do.', 'Ide dole.', 'map'),
   pt('Opakuje sa', 'Rovnaký tón niekoľkokrát za sebou.', 'Stojí.', 'map'),
   pt('Vysoký tón', 'Tenký a jasný, ako vtáčik.', 'Vysoko.', 'star'),
   pt('Nízky tón', 'Hlboký, ako medveď.', 'Nízko.', 'star'),
   pt('Otázka a odpoveď', 'Otázka znie nedokončene, odpoveď končí na základnom tóne.', 'Pýtame sa a odpovedáme.', 'people', 2)] },
  mind: { center: 'Melódia', branches: [{ t: 'Výška', ic: 'star', kids: [K('vysoký tón'), K('nízky tón')] }, { t: 'Pohyb', ic: 'mountain', kids: [K('stúpa'), K('klesá'), K('opakuje sa')] }, { t: 'Spôsob', ic: 'map', kids: [K('krokom'), K('skokom', 2)] }, { t: 'Tvorba', ic: 'people', kids: [K('otázka'), K('odpoveď')] }] },
  cards: [C('Čo je melódia?', 'rad tónov za sebou'), C('Aký tón má vtáčik?', 'vysoký'), C('Ako ukážeme stúpanie?', 'ruka ide hore'), C('Ako končí odpoveď?', 'na základnom tóne, ukončene'), C('Čo je krok v melódii?', 'posun na susedný tón', 2)],
  quiz: [Q('Do, re, mi, fa, sol…', ['stúpa', 'klesá', 'stojí'], 'Ide hore.'), Q('Nízky tón má…', ['medveď', 'vtáčik', 'myška'], 'Hlboký.'), Q('Vysoký tón znamená…', ['výšku tónu', 'hlasný tón', 'rýchly tón'], 'Výška, nie sila.'), Q('Rovnaký tón za sebou…', ['sa opakuje', 'stúpa', 'klesá'], 'Opakovanie.')],
  vvn: { know: ['Ktorý nástroj má vysoké tóny?'], want: ['Akú melódiu chceš vymyslieť?'], learned: ['Nakresli čiarou melódiu, ktorá stúpa a potom klesá.'] } } },
/* 6 */
{
 id: 'predsudky', title: 'Stereotypy a predsudky', aka: ['Stereotyp', 'Predsudok', 'Diskriminácia', 'Tolerancia', 'Rešpekt', 'Nálepkovanie'], subject: 'Občianska náuka', grade: 8, kind: 'pojmy', rec: 'scene',
 why: 'Postavy v rade majú na sebe nálepky. Keď nálepky odpadnú, ukáže sa, čo v skutočnosti robia a čo vedia. Žiaci vidia, ako nálepka zakryje človeka.',
 alts: [['mind', 'Keď triedite pojmy.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1127'],
 method: M(['Žiak vysvetlí rozdiel medzi stereotypom, predsudkom a diskrimináciou.', 'Žiak rozpozná stereotyp vo vete alebo reklame.', 'Žiak navrhne, ako reagovať na nálepkovanie s rešpektom.'],
  [['5 min', 'Doplň vetu: Dievčatá sú… Chlapci sú… Čo sa stalo?'], ['10 min', 'Animácia nálepiek.'], ['20 min', 'Situačné karty: stereotyp, predsudok, diskriminácia?'], ['10 min', 'Ako reagovať, kvíz.']],
  ['Kde vznikajú stereotypy?', 'Čo môžeš urobiť, keď niekoho nálepkujú?']),
 guide: G('Stereotyp je zjednodušená, zovšeobecnená predstava o skupine ľudí (napríklad „všetci futbalisti sú…“). Mozog si nimi šetrí prácu, no často sú nepravdivé a nespravodlivé k jednotlivcom. Predsudok je postoj, väčšinou negatívny, vytvorený vopred, bez skutočného poznania človeka. Diskriminácia je konanie: s človekom sa zaobchádza horšie pre jeho pôvod, farbu pleti, pohlavie, vek, vieru, zdravotné znevýhodnenie alebo iný znak. Diskriminácia je zakázaná zákonom. Stereotypy sa šíria v rodine, medzi kamarátmi, v médiách, vtipoch a na sociálnych sieťach. Proti nim pomáha poznať ľudí osobne, overovať informácie, všímať si jednotlivca, používať rešpektujúci jazyk a nebáť sa ozvať, keď je niekomu krivdené. Tolerancia znamená rešpektovať iných, aj keď sú odlišní, rešpekt však neznamená súhlasiť s ubližovaním.',
  [['5 min', 'Dokončovanie viet.', 'Žiaci si všimnú zovšeobecnenie.'], ['10 min', 'Animácia, ťuknutím na pojmy.', 'Žiak vysvetlí rozdiel.', 'Je predsudok myšlienka alebo čin?'], ['20 min', 'Situačné karty v skupinách.', 'Skupina správne zaradí situácie.'], ['10 min', 'Rešpektujúce reakcie, kvíz.', 'Žiak navrhne reakciu.']],
  [['Pozitívny stereotyp neškodí.', 'Aj „pozitívny“ stereotyp človeka škatuľkuje a tlačí do role.'], ['Predsudok a diskriminácia sú to isté.', 'Predsudok je postoj, diskriminácia je konanie.'], ['Tolerancia znamená tolerovať všetko.', 'Rešpekt nezahŕňa tolerovanie ubližovania.']],
  [['Prečo mozog vytvára stereotypy?', 'Rýchlo triedi informácie, ale pritom zjednodušuje a robí chyby.'], ['Kam sa obrátiť pri diskriminácii?', 'Na učiteľa, rodiča, školského psychológa alebo Slovenské národné stredisko pre ľudské práva.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Nálepka', 'Stereotyp: zjednodušená predstava o skupine.', 'Nálepka zakryje človeka.', 'book'),
   pt('Predsudok', 'Postoj vytvorený vopred, bez poznania človeka.', 'Súdime vopred.', 'cloud'),
   pt('Diskriminácia', 'Horšie zaobchádzanie pre nejaký znak, zakázané zákonom.', 'Nespravodlivé konanie.', 'cross'),
   pt('Skutočný človek', 'Keď ho poznáme, vidíme jeho záľuby a schopnosti.', 'Kto naozaj je.', 'people'),
   pt('Rešpekt', 'Všímame si jednotlivca a ozveme sa proti krivde.', 'Rešpektujeme.', 'star')] },
  mind: { center: 'Predsudky', branches: [{ t: 'Stereotyp', ic: 'book', kids: [K('zjednodušenie'), K('zovšeobecnenie')] }, { t: 'Predsudok', ic: 'cloud', kids: [K('postoj vopred'), K('bez poznania')] }, { t: 'Diskriminácia', ic: 'cross', kids: [K('horšie zaobchádzanie'), K('zakázaná zákonom', 2)] }, { t: 'Čo pomáha', ic: 'star', kids: [K('poznať ľudí'), K('overovať'), K('ozvať sa', 2)] }] },
  cards: [C('Čo je stereotyp?', 'zjednodušená predstava o skupine ľudí'), C('Čo je predsudok?', 'postoj vytvorený vopred bez poznania človeka'), C('Čo je diskriminácia?', 'horšie zaobchádzanie pre nejaký znak'), C('Čo pomáha proti predsudkom?', 'osobné poznanie, overovanie, rešpekt'), C('Je diskriminácia zakázaná?', 'áno, zákonom', 2)],
  quiz: [Q('Predsudok je…', ['postoj vytvorený vopred', 'overený fakt', 'zákon'], 'Postoj.'), Q('Diskriminácia je…', ['konanie', 'len myšlienka', 'vtip'], 'Konanie.'), Q('„Všetci tínedžeri sú leniví“ je…', ['stereotyp', 'fakt', 'zákon'], 'Zovšeobecnenie.'), Q('Proti predsudkom pomáha…', ['spoznať človeka osobne', 'ignorovať ho', 'šíriť vtipy'], 'Osobné poznanie.')],
  vvn: { know: ['Stretol si sa s nálepkou?'], want: ['Čo ťa zaujíma o predsudkoch?'], learned: ['Napíš, ako zareaguješ, keď niekoho nálepkujú.'] } } },
/* 7 */
{
 id: 'plasty', title: 'Plasty a ich recyklácia', aka: ['Plasty', 'Polyméry', 'PET', 'Recyklácia plastov', 'Mikroplasty', 'Polyetylén'], subject: 'Chémia', grade: 9, kind: 'proces', rec: 'scene',
 why: 'Cesta PET fľaše: z ropy cez polymér na fľašu, do žltého kontajnera, na triediacu linku a späť ako vlákno alebo nová fľaša. Druhá cesta vedie do mora.',
 alts: [['cycle', 'Keď ide o kolobeh plastu.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S353', 'S450'],
 method: M(['Žiak vysvetlí, že plasty sú polyméry z mnohých opakujúcich sa jednotiek.', 'Žiak rozlíši druhy plastov podľa značky recyklácie.', 'Žiak navrhne, ako znížiť plastový odpad.'],
  [['5 min', 'Koľko plastov máš dnes pri sebe?'], ['10 min', 'Cesta fľaše v animácii.'], ['20 min', 'Triedenie obalov podľa značiek, pokus s rozpúšťaním.'], ['10 min', 'Návrhy, kvíz.']],
  ['Prečo plast v prírode vydrží stovky rokov?', 'Čo je lepšie ako recyklácia?']),
 guide: G('Plasty sú syntetické polyméry, makromolekuly z tisícov opakujúcich sa malých jednotiek (monomérov). Vyrábajú sa najmä z ropy a zemného plynu polymerizáciou: napríklad z etylénu vzniká polyetylén (PE, tašky, fólie), z propylénu polypropylén (PP, viečka, nádoby), ďalej PET (fľaše), PVC (rúry, podlahy), polystyrén (PS, kelímky, izolácia). Plasty sú ľahké, pevné, odolné voči vode a lacné, preto sú všade. Ich nevýhoda: v prírode sa rozkladajú stovky rokov a rozpadajú sa na mikroplasty, ktoré sa dostávajú do vody, živočíchov aj do potravy. Recyklácia: obaly hádžeme stlačené do žltého kontajnera, na triediacej linke sa delia podľa druhu (číslo v trojuholníku 1 PET, 2 HDPE, 4 LDPE, 5 PP, 6 PS), drvia, umývajú a tavia na granulát. Z PET fliaš vznikajú nové fľaše alebo vlákna na mikiny. Na Slovensku platí zálohovanie fliaš a plechoviek (od roku 2022). Najlepšie je plast nepoužiť: znížiť spotrebu, opakovane používať (fľaša, taška), opravovať. Bioplasty sa rozkladajú len v priemyselnom kompostovaní.',
  [['5 min', 'Spočítajte plasty pri sebe.', 'Žiaci zistia počet.'], ['10 min', 'Animácia, ťuknutím na zastávky.', 'Žiak opíše cestu fľaše.', 'Čo sú mikroplasty?'], ['20 min', 'Triedenie obalov podľa čísel v trojuholníku.', 'Skupina zaradí obaly.'], ['10 min', 'Plán triedy bez zbytočného plastu, kvíz.', 'Žiak navrhne dve opatrenia.']],
  [['Všetky plasty sú rovnaké.', 'Líšia sa zložením a vlastnosťami, preto majú čísla.'], ['Plast sa v prírode rozloží za pár rokov.', 'Trvá to stovky rokov a vznikajú mikroplasty.'], ['Bioplast môžem hodiť do prírody.', 'Rozkladá sa len v priemyselnom kompostovaní.']],
  [['Čo je polymér?', 'Veľká molekula z mnohých opakujúcich sa jednotiek, ako reťaz z korálikov.'], ['Koľko fliaš treba na mikinu?', 'Približne 20 až 30 PET fliaš na jednu fleecovú mikinu.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Ropa', 'Surovina, z ktorej sa vyrábajú monoméry.', 'Z ropy.', 'drop'),
   pt('Polymér', 'Reťaz z tisícov rovnakých jednotiek.', 'Reťaz.', 'cell'),
   pt('PET fľaša', 'Plast číslo 1, zálohovaná.', 'Fľaša.', 'drop'),
   pt('Žltý kontajner', 'Sem patria stlačené plastové obaly.', 'Triedime.', 'cross'),
   pt('Triediaca linka', 'Plasty sa delia podľa druhu, drvia a tavia.', 'Recyklácia.', 'factory'),
   pt('Mikroplasty', 'Drobné kúsky plastu v mori a v potrave.', 'Znečistenie.', 'rain')] },
  cycle: { hub: 'Kolobeh plastu', steps: [{ t: 'Ropa', d: 'Z ropy a plynu vznikajú monoméry.', e: 'Surovina.', ic: 'drop' }, { t: 'Polymér', d: 'Polymerizáciou vznikne plast.', e: 'Plast.', ic: 'cell' }, { t: 'Výrobok', d: 'Fľaša, viečko, taška.', e: 'Fľaša.', ic: 'drop' }, { t: 'Triedenie', d: 'Žltý kontajner alebo záloha.', e: 'Triedime.', ic: 'cross' }, { t: 'Recyklácia', d: 'Drvenie, umývanie, tavenie na granulát.', e: 'Spracovanie.', ic: 'factory' }, { t: 'Nový výrobok', d: 'Nová fľaša alebo vlákno.', e: 'Znova.', ic: 'sun' }] },
  cards: [C('Čo je polymér?', 'veľká molekula z opakujúcich sa jednotiek'), C('Z čoho sa vyrábajú plasty?', 'najmä z ropy a zemného plynu'), C('Aké číslo má PET?', '1'), C('Kam hádžeme plastové obaly?', 'do žltého kontajnera'), C('Čo sú mikroplasty?', 'drobné kúsky plastu v prostredí'), C('Čo vzniká z PET fliaš?', 'nové fľaše alebo vlákna', 2)],
  quiz: [Q('Plasty sú…', ['polyméry', 'kovy', 'soli'], 'Makromolekuly.'), Q('Plastové obaly patria do…', ['žltého kontajnera', 'modrého', 'zeleného'], 'Žltý.'), Q('Plast sa v prírode rozkladá…', ['stovky rokov', 'týždeň', 'deň'], 'Veľmi dlho.'), Q('Najlepšie pre prírodu je…', ['plast vôbec nepoužiť', 'spáliť ho', 'zakopať ho'], 'Znížiť spotrebu.')],
  vvn: { know: ['Ktoré plasty používaš denne?'], want: ['Čo chceš zistiť o recyklácii?'], learned: ['Navrhni dve opatrenia, ako znížiť plasty v škole.'] } } },
/* 8 */
{
 id: 'modelovanie', title: 'Modelujeme z hliny: tvar a priestor', aka: ['Modelovanie', 'Plastika', 'Socha', 'Hlina a plastelína', 'Priestorová tvorba', 'Reliéf'], subject: 'Výtvarná výchova', grade: 2, kind: 'proces', rec: 'scene',
 why: 'Ruky modelujú zvieratko z hliny: guľa, valček, ťahanie a spájanie. Vedľa stojí socha, okolo ktorej sa dá obísť, a reliéf, ktorý vystupuje z dosky.',
 alts: [['timeline', 'Keď ide o postup modelovania.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2362'],
 method: M(['Žiak vymodeluje jednoduchú postavičku alebo zviera.', 'Žiak použije techniky: guľa, valček, plát, ťahanie, spájanie.', 'Žiak rozlíši sochu a reliéf.'],
  [['5 min', 'Hmatová hra: poznaj tvar so zavretými očami.'], ['10 min', 'Animácia modelovania.'], ['25 min', 'Modelovanie zvieratka.'], ['5 min', 'Výstava, obchádzanie okolo sôch.']],
  ['Prečo sa socha obchádza dookola?', 'Ako spojíš dva kúsky hliny, aby neodpadli?']),
 guide: G('Modelovanie je tvorenie priestorových tvarov z mäkkého materiálu: hliny, plastelíny, modelovacej hmoty alebo cesta. Výsledkom je plastika alebo socha, ktorú si môžeme prezrieť zo všetkých strán. Reliéf vystupuje z plochy (ako minca alebo erb na stene). Základné tvary: guľa (váľame v dlaniach), valček (váľame na podložke), plát (roztlačíme), kocka (poklepeme o stôl). Techniky: ťahanie (z jedného kúska vytiahneme hlavu, nohy), pridávanie (prilepíme časti), vyberanie (vytlačíme jamku), spájanie (hlinu na spoji poškriabeme a navlhčíme, aby držala). Povrch zdobíme odtlačkami (vidlička, ihlica, list) a rytím. Hlinu po vyschnutí môžeme vypáliť v peci, vtedy stvrdne a dá sa glazovať. Sochári pracujú aj s kameňom, drevom a kovom. Pri modelovaní dbáme na stabilitu: hrubé nohy, široký podstavec.',
  [['5 min', 'Hmatová hra.', 'Deti pomenujú tvar.'], ['10 min', 'Animácia, ťuknutím na techniky.', 'Žiak opíše spájanie.', 'Čo je reliéf?'], ['25 min', 'Modelovanie zvieratka.', 'Zvieratko stojí samo.'], ['5 min', 'Výstava.', 'Žiak opíše techniku, ktorú použil.']],
  [['Kúsky stačí len pritlačiť.', 'Spoj poškriabeme a navlhčíme, inak po vyschnutí odpadne.'], ['Socha sa pozerá len spredu.', 'Socha je priestorová, obchádzame ju dookola.'], ['Tenké nohy sú lepšie.', 'Hrubé nohy a podstavec zvieratko udržia.']],
  [['Čím sa líši hlina od plastelíny?', 'Hlina vyschne a dá sa vypáliť, plastelína ostáva mäkká.'], ['Prečo sa hlina vypaľuje?', 'Teplom v peci stvrdne a nerozmočí sa vo vode.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Guľa', 'Váľame v dlaniach, základ hlavy alebo tela.', 'Guľka.', 'cell'),
   pt('Valček', 'Váľame na podložke, z neho sú nohy a chvost.', 'Hadík.', 'map'),
   pt('Spájanie', 'Spoj poškriabeme a navlhčíme.', 'Lepíme.', 'cross'),
   pt('Socha', 'Priestorové dielo, obchádzame ju dookola.', 'Socha.', 'people'),
   pt('Reliéf', 'Tvar vystupuje z dosky.', 'Obrázok z hliny.', 'map'),
   pt('Pec', 'Vypálená hlina stvrdne.', 'Vypaľujeme.', 'sun', 2)] },
  timeline: { note: 'Modelujeme ježka', events: [{ y: '1', t: 'Uválaj guľu na telo.', e: 'Guľa', ic: 'cell' }, { y: '2', t: 'Vytiahni ňufák.', e: 'Ťahanie', ic: 'map' }, { y: '3', t: 'Prilep štyri valčeky na nohy.', e: 'Spájanie', ic: 'cross' }, { y: '4', t: 'Pichľavý chrbát: odtlačky vidličkou.', e: 'Zdobenie', ic: 'star' }, { y: '5', t: 'Nechaj vyschnúť alebo vypáliť.', e: 'Sušenie', ic: 'sun' }] },
  cards: [C('Čo je socha?', 'priestorové dielo, obchádzame ju dookola'), C('Čo je reliéf?', 'tvar vystupujúci z dosky'), C('Ako spojíme dva kúsky hliny?', 'poškriabeme a navlhčíme spoj'), C('Ako uválame valček?', 'na podložke dlaňou'), C('Prečo hlinu vypaľujeme?', 'stvrdne a vydrží', 2)],
  quiz: [Q('Valček váľame…', ['na podložke', 'v hrnci', 'vo vode'], 'Na podložke.'), Q('Reliéf…', ['vystupuje z dosky', 'stojí samostatne', 'je kresba ceruzou'], 'Z plochy.'), Q('Spoj hliny…', ['poškriabeme a navlhčíme', 'zalepíme páskou', 'necháme suchý'], 'Aby držal.'), Q('Sochu si prezeráme…', ['zo všetkých strán', 'len spredu', 'len zhora'], 'Priestor.')],
  vvn: { know: ['Čo si už modeloval?'], want: ['Aké zvieratko chceš vymodelovať?'], learned: ['Opíš, ako si spojil časti zvieratka.'] } } },
/* 9 */
{
 id: 'drevo', title: 'Práca s drevom: náradie a bezpečnosť', aka: ['Drevo', 'Náradie', 'Pílka', 'Brúsny papier', 'BOZP', 'Drevené výrobky'], subject: 'Človek a svet práce', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Dielňa: od kmeňa k doske, meranie, rezanie pílkou, brúsenie a vŕtanie. Okuliare a zverák pripomenú, ako pracovať bezpečne.',
 alts: [['timeline', 'Keď ide o postup výroby.'], ['cards', 'Na náradie.'], ['quiz', 'Na overenie.']],
 std: ['S1908', 'S1904', 'S1910'],
 method: M(['Žiak rozlíši mäkké a tvrdé drevo a uvedie ich využitie.', 'Žiak pomenuje náradie a správne ho použije.', 'Žiak dodržiava zásady bezpečnosti pri práci.'],
  [['5 min', 'Vzorky dreva: čo cítiš, čím sa líšia?'], ['10 min', 'Dielňa v animácii.'], ['25 min', 'Výroba jednoduchého výrobku: podložka alebo kŕmidlo.'], ['5 min', 'Upratanie a reflexia.']],
  ['Prečo pílime pri zveráku a nie v ruke?', 'Prečo sa drevo brúsi po vláknach?']),
 guide: G('Drevo je obnoviteľný prírodný materiál z kmeňov stromov. Mäkké drevo majú ihličnany (smrek, borovica, jedľa), používa sa na stavby, nábytok a papier. Tvrdé drevo majú listnáče ako buk, dub, jaseň, je pevné a odolné (podlahy, nástroje). Drevo má letokruhy a vlákna, pozdĺž vlákien sa ľahšie štiepi. Je ľahké, dobre sa opracúva, izoluje teplo, no horí a vlhkosťou napučiava. Pracovný postup: náčrt, meranie a orysovanie (meter, uholník, ceruzka), upnutie do zveráku alebo svorky, rezanie pílkou (rovnomerné ťahy, celou dĺžkou listu), brúsenie brúsnym papierom po vláknach, vŕtanie, spájanie klincami, skrutkami alebo lepidlom, povrchová úprava (olej, lak, farba). Bezpečnosť: pracujeme pod dozorom, používame ochranné okuliare, materiál upneme, náradie odkladáme na miesto, ruky držíme mimo smeru rezu, piliny nefúkame, po práci upraceme. Drevený odpad sa dá recyklovať (drevotrieska, štiepka na kúrenie).',
  [['5 min', 'Vzorky dreva.', 'Žiaci porovnajú tvrdosť.'], ['10 min', 'Animácia dielne, ťuknutím na náradie.', 'Žiak opíše postup.', 'Prečo upíname drevo?'], ['25 min', 'Výroba podložky: meranie, rezanie, brúsenie.', 'Výrobok má hladké hrany.'], ['5 min', 'Upratanie, reflexia.', 'Žiak zhodnotí bezpečnosť.']],
  [['Pílka reže lepšie, keď na ňu tlačím.', 'Režeme rovnomernými ťahmi bez veľkého tlaku.'], ['Brúsime krížom cez vlákna.', 'Brúsime po vláknach, inak vznikajú škrabance.'], ['Okuliare stačia na brúsku.', 'Ochranné okuliare nosíme pri každom rezaní a vŕtaní.']],
  [['Koľko rokov má strom?', 'Spočítame letokruhy, jeden letokruh je jeden rok.'], ['Prečo je drevo obnoviteľné?', 'Za vyťažené stromy sa vysádzajú nové a les dorastá.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Kmeň', 'Letokruhy prezradia vek stromu.', 'Strom.', 'plant'),
   pt('Meranie', 'Meter, uholník a ceruzka: orysujeme.', 'Meriame.', 'map'),
   pt('Pílka', 'Rovnomerné ťahy celou dĺžkou listu.', 'Režeme.', 'sword'),
   pt('Zverák', 'Upnutý materiál sa nehýbe.', 'Drží drevo.', 'castle'),
   pt('Brúsny papier', 'Brúsime po vláknach.', 'Hladíme.', 'star'),
   pt('Okuliare', 'Chránia oči pred pilinami.', 'Chránime oči.', 'cross')] },
  timeline: { note: 'Vyrábame podložku', events: [{ y: '1', t: 'Náčrt a meranie.', e: 'Náčrt', ic: 'book' }, { y: '2', t: 'Orysovanie ceruzkou a uholníkom.', e: 'Orysovanie', ic: 'map' }, { y: '3', t: 'Upnutie do zveráku a rezanie.', e: 'Rezanie', ic: 'sword' }, { y: '4', t: 'Brúsenie po vláknach.', e: 'Brúsenie', ic: 'star' }, { y: '5', t: 'Olej alebo lak.', e: 'Úprava', ic: 'drop' }] },
  cards: [C('Uveď dve mäkké dreviny.', 'smrek, borovica'), C('Uveď dve tvrdé dreviny.', 'buk, dub'), C('Ako brúsime?', 'po vláknach'), C('Na čo je zverák?', 'aby sa drevo pri práci nehýbalo'), C('Ako zistíme vek stromu?', 'podľa letokruhov', 2)],
  quiz: [Q('Tvrdé drevo má…', ['buk', 'smrek', 'jedľa'], 'Listnáč.'), Q('Pri rezaní nosíme…', ['ochranné okuliare', 'slúchadlá na hudbu', 'rukavice z vlny'], 'Ochrana očí.'), Q('Brúsime…', ['po vláknach', 'krížom', 'náhodne'], 'Po vláknach.'), Q('Drevo pri práci…', ['upneme do zveráku', 'držíme v lone', 'pridržíme nohou'], 'Bezpečne.')],
  vvn: { know: ['Čo doma je z dreva?'], want: ['Čo by si chcel vyrobiť?'], learned: ['Zapíš postup výroby v piatich krokoch.'] } } },
/* 10 */
{
 id: 'stavba-z-kociek', title: 'Stavba z kociek podľa návodu', aka: ['Návod', 'Algoritmus stavby', 'Kocky', 'Slovný opis', 'Presnosť návodu'], subject: 'Informatika', grade: 5, kind: 'proces', rec: 'scene',
 why: 'Návod sa číta riadok po riadku a vedľa rastie stavba z farebných kociek. Jeden riadok je zámerne nejasný a stavba sa pokazí, kým ho neopravíme.',
 alts: [['timeline', 'Keď zapisujete kroky návodu.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1581'],
 method: M(['Žiak zapíše presný slovný návod na stavbu z kociek.', 'Žiak postaví stavbu podľa cudzieho návodu.', 'Žiak nájde a opraví nejasný krok.'],
  [['5 min', 'Hra: jeden opisuje, druhý stavia bez pozerania.'], ['10 min', 'Animácia návodu a stavby.'], ['20 min', 'Dvojice: návod a stavba, výmena.'], ['10 min', 'Oprava nejasných krokov, kvíz.']],
  ['Prečo stavba nevyšla, hoci sme postupovali podľa návodu?', 'Aké slová robia návod presným?']),
 guide: G('Algoritmus je presný postup krokov. Pri stavbe z kociek ho zapíšeme slovne: Polož červenú kocku. Na ňu polož modrú. Vedľa červenej vpravo polož žltú. Každý krok má jasne povedať čo (farba, tvar), kam (na, pod, vľavo, vpravo, pred, za) a v akom poradí. Nejasné slová ako „tam“, „nejakú“, „vedľa“ (bez strany) spôsobia, že rôzni ľudia postavia rôzne stavby. Pri opakujúcich sa krokoch môžeme skrátiť zápis: „3-krát polož zelenú kocku na seba“. Kontrola: návod dáme spolužiakovi, ktorý nevidí predlohu, a porovnáme stavbu s predlohou. Keď sa líši, hľadáme chybný krok (ladenie). Rovnako fungujú návody na skladanie nábytku, recepty aj programy pre počítač, ktorý tiež robí len presne to, čo je zapísané.',
  [['5 min', 'Hra na opis stavby.', 'Žiaci zistia, že opis musí byť presný.'], ['10 min', 'Animácia, ťuknutím na prvky.', 'Žiak nájde nejasný krok.', 'Ktoré slovo je nejasné?'], ['20 min', 'Dvojice: návod a stavba.', 'Stavba sa zhoduje s predlohou.'], ['10 min', 'Oprava návodov, kvíz.', 'Žiak prepíše nejasný krok.']],
  [['Stačí napísať „polož kocku“.', 'Treba povedať akú (farba) a kam (na, vedľa vpravo…).'], ['Na poradí krokov nezáleží.', 'Zmenou poradia vznikne iná stavba.'], ['Keď stavba nevyjde, chyba je u staviteľa.', 'Často je chyba v nejasnom návode.']],
  [['Prečo počítač potrebuje presné príkazy?', 'Nič si nedomýšľa, robí presne to, čo je zapísané.'], ['Čo je ladenie?', 'Hľadanie a oprava chyby v postupe.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Návod', 'Kroky v poradí: čo a kam.', 'Postup.', 'book'),
   pt('Aktuálny krok', 'Staviteľ robí presne tento krok.', 'Teraz.', 'star'),
   pt('Stavba', 'Rastie podľa návodu.', 'Kocky.', 'castle'),
   pt('Predloha', 'S ňou porovnáme hotovú stavbu.', 'Ako má vyzerať.', 'map'),
   pt('Nejasný krok', '„Polož ju vedľa“: na ktorú stranu?', 'Chyba.', 'cross')] },
  timeline: { note: 'Návod na vežu', events: [{ y: '1', t: 'Polož červenú kocku.', e: 'Červená', ic: 'castle' }, { y: '2', t: 'Vpravo vedľa nej polož žltú.', e: 'Žltá', ic: 'castle' }, { y: '3', t: 'Na červenú polož modrú.', e: 'Modrá', ic: 'castle' }, { y: '4', t: 'Na modrú polož zelenú.', e: 'Zelená', ic: 'castle' }, { y: '5', t: 'Porovnaj s predlohou.', e: 'Kontrola', ic: 'map' }] },
  cards: [C('Čo musí obsahovať krok návodu?', 'čo a kam'), C('Prečo je „vedľa“ nejasné?', 'nevieme, či vľavo alebo vpravo'), C('Čo je ladenie?', 'hľadanie a oprava chyby'), C('Ako skrátime opakovanie?', '3-krát polož…'), C('Kde ešte používame návody?', 'recept, skladanie nábytku, program', 2)],
  quiz: [Q('Presný krok je…', ['Na červenú polož modrú kocku.', 'Polož tam nejakú kocku.', 'Daj to vedľa.'], 'Čo a kam.'), Q('Keď stavba nesedí, hľadáme…', ['chybný krok', 'nové kocky', 'iného staviteľa'], 'Ladenie.'), Q('Poradie krokov…', ['je dôležité', 'je jedno', 'sa náhodne mení'], 'Iné poradie, iná stavba.'), Q('„3-krát polož zelenú na seba“ je…', ['skrátené opakovanie', 'chyba', 'otázka'], 'Opakovanie.')],
  vvn: { know: ['Kde si stretol návod?'], want: ['Čo chceš postaviť?'], learned: ['Napíš návod na stavbu zo štyroch kociek.'] } } },
];
