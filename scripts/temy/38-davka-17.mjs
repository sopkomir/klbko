// Dávka 17 (22. 12.): 10 tém ZŠ v predmetoch s najmenej témami, viaceré zimné. Scény v sceny-davka17.mjs.
const G = (primer, steps, traps, qa) => ({ primer, steps: steps.map(([time, d, check, say]) => (say ? { time, do: d, say, check } : { time, do: d, check })), traps, qa });
const M = (goals, plan, ask) => ({ goals, plan, ask });
const PLACE = '<svg viewBox="0 0 1200 640"><rect width="1200" height="640" fill="#fff"><animate attributeName="opacity" values="1;1" dur="1s" repeatCount="indefinite"/></rect></svg>';
const pt = (t, d, e, ic, l) => ({ t, d, e, ic, x: 50, y: 50, ...(l ? { l } : {}) });
const Q = (q, o, w) => ({ q, o, k: 0, w });
const C = (q, a, l) => (l ? { q, a, l } : { q, a });
const K = (t, l) => (l ? { t, l } : { t });
const TL = (note, ev) => ({ note, events: ev.map(([t, e, ic], i) => ({ y: String(i + 1), t, e, ic })) });

export default [
/* 1 */
{
 id: 'kolaz', title: 'Koláž: obraz z papiera a materiálov', aka: ['Koláž', 'Lepenie', 'Výstrižky', 'Textúra', 'Trhaný papier', 'Asambláž'], subject: 'Výtvarná výchova', grade: 6, kind: 'pojmy', rec: 'scene',
 why: 'Na pracovnom stole vzniká koláž: na podklad sa ukladajú výstrižky, natrhaný papier a látky s rôznou textúrou. Najprv skúšame kompozíciu, až potom lepíme.',
 alts: [['mind', 'Na prehľad materiálov a postupu.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2432', 'S2436'],
 method: M(['Žiak vysvetlí, čo je koláž.', 'Žiak cielene vyberie materiály podľa farby a textúry.', 'Žiak zostaví kompozíciu a až potom lepí.'],
  [['5 min', 'Ukážka koláží, čo na nich vidíme?'], ['10 min', 'Animácia stola: materiály a postup.'], ['25 min', 'Tvorba koláže na tému Zima.'], ['5 min', 'Výstava a rozhovor o kompozícii.']],
  ['Prečo je dobré najprv rozložiť výstrižky a až potom lepiť?', 'Ako pôsobí trhaný okraj oproti strihanému?']),
 guide: G('Koláž je výtvarná technika, pri ktorej obraz skladáme a lepíme z rôznych materiálov na podklad. Názov pochádza z francúzskeho slova coller, lepiť. Používame farebný papier, noviny, časopisy, látky, alobal, kartón, prírodniny. Výstrižky majú ostrý, presný okraj, natrhaný papier mäkký, nepravidelný okraj. Textúra je povrch materiálu, ktorý vidíme a cítime: hladký, drsný, vrúbkovaný, lesklý. Koláž sa robí v krokoch: zvolíme tému a podklad, pripravíme materiály, rozložíme ich nanečisto a hľadáme kompozíciu (čo je v popredí, čo v pozadí, kde je dominanta), až potom lepíme od najväčších plôch k najmenším. Koláž používali umelci 20. storočia, napríklad Pablo Picasso, Georges Braque či Henri Matisse, ktorý strihal farebný papier ako kresbu nožnicami. Ak do koláže pridáme aj trojrozmerné predmety, hovoríme o asambláži.',
  [['5 min', 'Ukážka koláží.', 'Žiak pomenuje materiály.', 'Z čoho je tento obraz?'], ['10 min', 'Animácia: podklad, výstrižky, textúra, lepidlo.', 'Žiak vysvetlí postup.'], ['25 min', 'Koláž Zima: podklad, rozloženie, lepenie.', 'Žiak lepí až po skúšaní kompozície.'], ['5 min', 'Galéria a hodnotenie.', 'Žiak opíše dominantu svojej koláže.']],
  [['Koláž je len lepenie papiera.', 'Môžeme použiť látky, noviny, alobal aj prírodniny.'], ['Najprv lepíme, potom rozmýšľame.', 'Najprv rozložíme nanečisto, potom lepíme.'], ['Textúra je farba.', 'Textúra je povrch: hladký, drsný, vrúbkovaný.']],
  [['Ako šetriť lepidlo a čas?', 'Tenká vrstva tyčinkového lepidla, veľké plochy najprv.'], ['Čo s malými žiakmi, ktorým nejde strihanie?', 'Natrhaný papier je rovnako hodnotný a pôsobí mäkšie.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Podklad', 'Výkres alebo kartón, na ktorý lepíme.', 'Podklad.', 'book'),
   pt('Výstrižky', 'Nožnicami: ostrý a presný okraj.', 'Strihané.', 'star'),
   pt('Natrhaný papier', 'Mäkký a nepravidelný okraj.', 'Trhané.', 'cloud'),
   pt('Textúra', 'Povrch materiálu: hladký, drsný, vrúbkovaný.', 'Povrch.', 'map'),
   pt('Lepidlo', 'Lepíme až po vyskúšaní kompozície.', 'Lepíme.', 'drop'),
   pt('Kompozícia', 'Rozloženie: popredie, pozadie, dominanta.', 'Rozloženie.', 'crown', 2)] },
  mind: { center: 'Koláž', branches: [{ t: 'Materiály', ic: 'book', kids: [K('farebný papier'), K('noviny a časopisy'), K('látky a alobal'), K('prírodniny', 2)] }, { t: 'Okraj', ic: 'star', kids: [K('strihaný: ostrý'), K('trhaný: mäkký')] }, { t: 'Postup', ic: 'map', kids: [K('téma a podklad'), K('rozloženie nanečisto'), K('lepenie od veľkých plôch')] }, { t: 'Umelci', ic: 'crown', kids: [K('Matisse', 2), K('Picasso a Braque', 2)] }] },
  cards: [C('Čo je koláž?', 'obraz zlepený z rôznych materiálov'), C('Odkiaľ je slovo koláž?', 'z francúzskeho coller, lepiť'), C('Čo je textúra?', 'povrch materiálu, ktorý vidíme a cítime'), C('Kedy lepíme?', 'až po vyskúšaní kompozície'), C('Čo je asambláž?', 'koláž s trojrozmernými predmetmi', 2)],
  quiz: [Q('Koláž je technika, pri ktorej…', ['obraz skladáme a lepíme z materiálov', 'maľujeme vodovkami', 'modelujeme z hliny'], 'Lepíme na podklad.'), Q('Trhaný papier má okraj…', ['mäkký a nepravidelný', 'presne rovný', 'vždy zúbkovaný'], 'Strihaný je ostrý.'), Q('Čo urobíme pred lepením?', ['rozložíme kúsky nanečisto', 'natrieme celý výkres lepidlom', 'nič'], 'Hľadáme kompozíciu.'), Q('Textúra je…', ['povrch materiálu', 'názov lepidla', 'veľkosť výkresu'], 'Hladký, drsný…')],
  vvn: { know: ['Kde si už videl koláž?'], want: ['Aký materiál by si chcel vyskúšať?'], learned: ['Opíš postup koláže v troch krokoch.'] } } },

/* 2 */
{
 id: 'krmidlo', title: 'Kŕmidlo pre vtáky: od náčrtu po výrobok', aka: ['Kŕmidlo', 'Vtáčia búdka', 'Náčrt výrobku', 'Pracovný postup', 'Výrobok z dreva'], subject: 'Človek a svet práce', grade: 4, kind: 'proces', rec: 'scene',
 why: 'Dielňa krok po kroku: náčrt s mierami, príprava materiálu, rezanie, spájanie a hotové kŕmidlo na strome, ku ktorému priletia vtáky.',
 alts: [['timeline', 'Postup výroby po krokoch.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1900', 'S1910', 'S1904'],
 method: M(['Žiak nakreslí jednoduchý náčrt výrobku s mierami.', 'Žiak opíše pracovný postup v správnom poradí.', 'Žiak dodržiava bezpečnosť pri práci s náradím.'],
  [['5 min', 'Prečo vtákom v zime pomáhame?'], ['10 min', 'Animácia dielne a postup.'], ['25 min', 'Náčrt a výroba kŕmidla z kartónu od mlieka alebo z dreva.'], ['5 min', 'Kam kŕmidlo zavesíme a čo doň dáme.']],
  ['Prečo kreslíme náčrt skôr, než začneme rezať?', 'Čo do kŕmidla nedávame?']),
 guide: G('Každý výrobok začína nápadom a náčrtom. Náčrt je jednoduchý výkres od ruky, na ktorom sú tvary a miery dielov. Podľa náčrtu pripravíme materiál: dosku alebo pevný kartón (napríklad obal od mlieka), lepidlo, klince alebo skrutky, špagát. Diely orysujeme ceruzkou a uholníkom, upneme a odrežeme pílkou, hrany obrúsime. Potom diely spojíme: dno, steny a strieška, ktorá chráni krmivo pred snehom a dažďom. Pri práci nosíme okuliare, materiál upíname, náradie odkladáme na miesto a pracujeme pod dozorom dospelého. Kŕmidlo zavesíme vysoko a ďalej od kríkov, kde by čakala mačka. Dávame doň slnečnicové semienka, ovos, loj; nikdy nie solené jedlo ani pečivo, ktoré vtákom škodí. Kŕmime pravidelne celú zimu, až kým nie je dosť prirodzenej potravy.',
  [['5 min', 'Rozhovor o vtákoch v zime.', 'Žiak vymenuje vtáky z kŕmidla.'], ['10 min', 'Animácia: od náčrtu po kŕmidlo.', 'Žiak zoradí kroky.', 'Čo príde po rezaní?'], ['25 min', 'Výroba podľa náčrtu.', 'Žiak dodržiava bezpečnosť.'], ['5 min', 'Kam a čo do kŕmidla.', 'Žiak povie, čo vtákom škodí.']],
  [['Náčrt je zbytočný.', 'Bez mier diely nepasujú.'], ['Vtákom môžeme dať chlieb a zvyšky jedla.', 'Pečivo a solené jedlo im škodí, dávame semienka.'], ['Kŕmidlo dáme nízko ku kríkom.', 'Vysoko a ďalej od kríkov, kvôli mačkám.']],
  [['Bez dielne v škole?', 'Kŕmidlo z obalu od mlieka a špajdlí, strihanie nožnicami.'], ['Ako to spojiť s prírodovedou?', 'Žiaci zapisujú, ktoré vtáky na kŕmidlo priletia.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Náčrt', 'Tvar a miery dielov od ruky.', 'Kreslíme.', 'book'),
   pt('Materiál', 'Doska alebo kartón, lepidlo, špagát.', 'Pripravíme.', 'factory'),
   pt('Pílka', 'Režeme upnutý materiál, nosíme okuliare.', 'Režeme.', 'sword'),
   pt('Spájanie', 'Dno, steny a strieška.', 'Spájame.', 'castle'),
   pt('Kŕmidlo', 'Zavesíme vysoko, ďalej od kríkov.', 'Hotovo.', 'star'),
   pt('Semienka', 'Slnečnica, ovos, loj; nie pečivo.', 'Krmivo.', 'plant', 2)] },
  timeline: TL('Vyrábame kŕmidlo', [['Nápad a náčrt s mierami.', 'Náčrt', 'book'], ['Orysovanie dielov ceruzkou.', 'Orysovanie', 'map'], ['Rezanie a brúsenie hrán.', 'Rezanie', 'sword'], ['Spojenie dna, stien a striešky.', 'Spájanie', 'castle'], ['Zavesenie a krmivo.', 'Zavesenie', 'star']]),
  cards: [C('Čo je náčrt?', 'jednoduchý výkres od ruky s mierami'), C('Prečo má kŕmidlo striešku?', 'chráni krmivo pred snehom a dažďom'), C('Čo dávame do kŕmidla?', 'semienka, ovos, loj'), C('Čo vtákom škodí?', 'pečivo a solené jedlo'), C('Kam kŕmidlo zavesíme?', 'vysoko a ďalej od kríkov')],
  quiz: [Q('Čo urobíme ako prvé?', ['náčrt s mierami', 'rezanie', 'zavesenie'], 'Najprv náčrt.'), Q('Pri rezaní…', ['upneme materiál a nosíme okuliare', 'držíme dosku v ruke', 'ponáhľame sa'], 'Bezpečnosť.'), Q('Do kŕmidla dáme…', ['slnečnicové semienka', 'slané tyčinky', 'chlieb'], 'Pečivo škodí.'), Q('Strieška kŕmidla…', ['chráni krmivo pred snehom', 'je len ozdoba', 'láka mačky'], 'Krmivo ostane suché.')],
  vvn: { know: ['Aké vtáky chodia v zime ku kŕmidlu?'], want: ['Čo potrebuješ, aby si kŕmidlo vyrobil?'], learned: ['Zoraď kroky výroby kŕmidla.'] } } },

/* 3 */
{
 id: 'upcyklacia', title: 'Upcyklácia: z odpadu nový výrobok', aka: ['Upcyklácia', 'Recyklácia', 'Zálohovanie', 'Menej odpadu', 'Zero waste', 'Opätovné použitie'], subject: 'Človek a svet práce', grade: 5, kind: 'pojmy', rec: 'scene',
 why: 'Dielňa nápadov: z plastovej fľaše vznikne kvetináč, z tetrapaku peňaženka, zálohomat vráti peniaze za fľašu a do koša ide čo najmenej.',
 alts: [['mind', 'Na rozdiel recyklácie a upcyklácie.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S1935', 'S1942'],
 method: M(['Žiak rozlíši recykláciu, upcykláciu a zálohovanie.', 'Žiak navrhne výrobok zo starého materiálu.', 'Žiak zdôvodní, prečo je lepšie odpad nevytvárať.'],
  [['5 min', 'Čo sme dnes vyhodili?'], ['10 min', 'Animácia dielne nápadov.'], ['25 min', 'Návrh a výroba upcyklovaného predmetu.'], ['5 min', 'Prezentácia a hodnota výrobku.']],
  ['Čím sa líši upcyklácia od recyklácie?', 'Ktorý odpad je najlepší?']),
 guide: G('Odpad môžeme riešiť viacerými spôsobmi a ich poradie je dôležité. Najlepšie je odpad nevytvárať: kupovať bez zbytočných obalov, opravovať, požičiavať si. Potom opätovne používať: fľašu na vodu plníme znova. Upcyklácia znamená vyrobiť zo starého predmetu nový s vyššou hodnotou alebo iným využitím, napríklad z plastovej fľaše kvetináč, z tetrapaku peňaženku, zo starého trička tašku. Materiál pritom nerozkladáme. Recyklácia materiál spracuje na surovinu, z ktorej sa vyrobí nový výrobok, napríklad z PET fliaš vlákno do bundy; potrebuje triedenie a energiu. Zálohovanie: za fľaše a plechovky so značkou zálohy zaplatíme v obchode 15 centov a pri vrátení do zálohomatu ich dostaneme späť, obal sa tak vráti do výroby. Až na konci je skládka alebo spaľovňa. Šetríme tým suroviny, energiu a prírodu.',
  [['5 min', 'Prieskum: čo je v triednom koši?', 'Žiak roztriedi odpad.'], ['10 min', 'Animácia: fľaša, tetrapak, zálohomat.', 'Žiak vysvetlí rozdiel pojmov.', 'Čo sa stane s fľašou v zálohomate?'], ['25 min', 'Výroba upcyklovaného predmetu.', 'Žiak dodrží bezpečnosť pri strihaní plastu.'], ['5 min', 'Prezentácia, aká je hodnota výrobku.', 'Žiak odhadne cenu materiálu a práce.']],
  [['Upcyklácia a recyklácia sú to isté.', 'Upcyklácia zachová predmet a dá mu novú úlohu, recyklácia ho spracuje na surovinu.'], ['Recyklácia je zadarmo.', 'Potrebuje triedenie, dopravu a energiu.'], ['Najlepšie je všetko recyklovať.', 'Najlepšie je odpad vôbec nevytvárať.']],
  [['Ako zapojiť rodičov?', 'Zbierka čistých obalov na týždeň dopredu.'], ['Bezpečnosť?', 'Plast strihá dospelý alebo žiak nožnicami s tupou špičkou, hrany prelepíme.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Plastová fľaša', 'Upcyklácia: kvetináč alebo kŕmidlo.', 'Fľaša.', 'drop'),
   pt('Kvetináč', 'Nový predmet so starým materiálom.', 'Nové využitie.', 'plant'),
   pt('Tetrapak', 'Z krabice od mlieka peňaženka.', 'Krabica.', 'book'),
   pt('Zálohomat', 'Vráti zálohu 15 centov za obal.', 'Záloha.', 'factory'),
   pt('Recyklácia', 'Materiál sa spracuje na surovinu.', 'Surovina.', 'cell'),
   pt('Kôš', 'Sem ide až to, čo sa nedá inak využiť.', 'Odpad.', 'cross', 2)] },
  mind: { center: 'Menej odpadu', branches: [{ t: 'Nevytvárať', ic: 'star', kids: [K('bez obalov'), K('opraviť, požičať')] }, { t: 'Znova použiť', ic: 'drop', kids: [K('fľaša na vodu'), K('taška z látky')] }, { t: 'Upcyklácia', ic: 'plant', kids: [K('fľaša → kvetináč'), K('tetrapak → peňaženka'), K('tričko → taška')] }, { t: 'Recyklácia', ic: 'factory', kids: [K('triedenie'), K('zálohovanie 15 centov'), K('surovina na nový výrobok', 2)] }] },
  cards: [C('Čo je upcyklácia?', 'nový predmet zo starého bez rozloženia materiálu'), C('Čo je recyklácia?', 'spracovanie materiálu na surovinu'), C('Koľko je záloha za fľašu?', '15 centov'), C('Čo je najlepšie s odpadom?', 'nevytvárať ho'), C('Čo potrebuje recyklácia?', 'triedenie a energiu', 2)],
  quiz: [Q('Z fľaše urobíme kvetináč. To je…', ['upcyklácia', 'skládka', 'spaľovanie'], 'Nové využitie predmetu.'), Q('Najlepšie riešenie odpadu je…', ['odpad nevytvárať', 'vyhodiť ho do lesa', 'spáliť ho doma'], 'Predchádzanie.'), Q('Zálohomat…', ['vráti zálohu za obal', 'vyrába fľaše', 'spaľuje odpad'], '15 centov späť.'), Q('Recyklácia…', ['spracuje materiál na surovinu', 'je vždy bez energie', 'nepotrebuje triedenie'], 'Potrebuje triedenie a energiu.')],
  vvn: { know: ['Čo robíte doma s plastovými fľašami?'], want: ['Čo by si chcel vyrobiť zo starého?'], learned: ['Vysvetli rozdiel medzi upcykláciou a recykláciou.'] } } },

/* 4 */
{
 id: 'korculovanie', title: 'Korčuľovanie na ľade', aka: ['Korčuľovanie', 'Korčule', 'Klzisko', 'Brzdenie', 'Zimné športy', 'Ľad'], subject: 'Telesná a športová výchova', grade: 3, kind: 'pojmy', rec: 'scene',
 why: 'Klzisko: korčuliar v správnom postoji sa odráža a kĺže, druhý brzdí pluhom. Prilba a rukavice chránia, mantinel pomáha začiatočníkom.',
 alts: [['mind', 'Na výstroj a techniku.'], ['cards', 'Na pravidlá.'], ['quiz', 'Na overenie.']],
 std: ['S2052'],
 method: M(['Žiak opíše základný postoj na korčuliach.', 'Žiak vysvetlí odraz, kĺzanie a brzdenie pluhom.', 'Žiak pozná výstroj a pravidlá na klzisku.'],
  [['5 min', 'Kto už korčuľoval?'], ['10 min', 'Klzisko v animácii.'], ['20 min', 'Nácvik postoja a padania v telocvični alebo na klzisku.'], ['10 min', 'Pravidlá, kvíz.']],
  ['Prečo máme pokrčené kolená?', 'Ako bezpečne spadneme?']),
 guide: G('Korčuľovanie je kĺzanie po ľade na korčuliach s kovovou nožou. Základný postoj: nohy na šírku bokov, kolená pokrčené, váha mierne vpredu, ruky pred telom. Pohyb vzniká odrazom: odrážame sa vnútornou hranou jednej korčule do boku a dozadu a kĺžeme sa na druhej, potom nohy striedame. Brzdíme pluhom: špičky korčúľ k sebe, pätky od seba, tlačíme do ľadu. Pri páde sa schúlime, padáme nabok, nie na ruky dozadu, a vstávame cez koleno: najprv na kolená, potom jednu nohu, druhú nohu. Výstroj: korčule pevne zaviazané, prilba, rukavice, teplé oblečenie, pre začiatočníkov chrániče kolien a lakťov. Na klzisku sa korčuľuje jedným smerom, nezastavujeme sa uprostred, pomáhame tým, čo spadli. Na zamrznutý rybník alebo rieku nevstupujeme, ak to dospelý nepovolí a ľad nie je dosť hrubý.',
  [['5 min', 'Rozhovor o skúsenostiach.', 'Žiaci zdieľajú zážitky.'], ['10 min', 'Animácia klziska.', 'Žiak opíše postoj.', 'Ako sa odrazíme?'], ['20 min', 'Nácvik: postoj, chôdza na mieste, pád a vstávanie.', 'Žiak predvedie vstávanie cez koleno.'], ['10 min', 'Pravidlá a kvíz.', 'Žiak vymenuje tri pravidlá.']],
  [['Kolená držíme natiahnuté.', 'Kolená pokrčené, váha mierne vpredu.'], ['Pri páde sa chytíme rukami dozadu.', 'Schúlime sa a padáme nabok.'], ['Na zamrznutom rybníku je vždy bezpečne.', 'Len so súhlasom dospelého a pri hrubom ľade.']],
  [['Bez klziska?', 'Nácvik postoja a odrazu v ponožkách na hladkej podlahe telocvične.'], ['Čo s bojazlivými deťmi?', 'Opora o mantinel alebo pomôcku, malé kroky.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Postoj', 'Kolená pokrčené, váha mierne vpredu.', 'Postoj.', 'people'),
   pt('Odraz', 'Vnútornou hranou do boku a dozadu.', 'Odrážame sa.', 'bolt'),
   pt('Kĺzanie', 'Kĺžeme sa na druhej korčuli.', 'Kĺžeme.', 'snow'),
   pt('Pluh', 'Špičky k sebe, pätky od seba.', 'Brzdíme.', 'cross'),
   pt('Prilba', 'Chráni hlavu pri páde.', 'Chráni.', 'crown'),
   pt('Mantinel', 'Opora pre začiatočníkov.', 'Opora.', 'castle', 2)] },
  mind: { center: 'Na klzisku', branches: [{ t: 'Výstroj', ic: 'star', kids: [K('korčule pevne zaviazané'), K('prilba a rukavice'), K('chrániče', 2)] }, { t: 'Technika', ic: 'bolt', kids: [K('postoj'), K('odraz a kĺzanie'), K('pluh')] }, { t: 'Pád', ic: 'cross', kids: [K('schúliť sa, nabok'), K('vstať cez koleno')] }, { t: 'Pravidlá', ic: 'book', kids: [K('jedným smerom'), K('nestáť uprostred'), K('rybník len s dospelým')] }] },
  cards: [C('Aký je postoj na korčuliach?', 'kolená pokrčené, váha vpredu'), C('Ako brzdíme?', 'pluhom: špičky k sebe, pätky od seba'), C('Ako padáme?', 'schúlime sa a padáme nabok'), C('Ako vstávame?', 'cez koleno'), C('Kedy smieme na rybník?', 'len so súhlasom dospelého pri hrubom ľade', 2)],
  quiz: [Q('Kolená pri korčuľovaní…', ['sú pokrčené', 'sú natiahnuté', 'sú za sebou'], 'Pokrčené kolená = rovnováha.'), Q('Pluhom…', ['brzdíme', 'zrýchľujeme', 'skáčeme'], 'Brzda.'), Q('Pri páde…', ['sa schúlime a padáme nabok', 'sa chytíme rukami dozadu', 'zostaneme stáť rovno'], 'Chránime zápästia.'), Q('Na klzisku…', ['korčuľujeme jedným smerom', 'stojíme uprostred', 'naháňame sa proti smeru'], 'Bezpečnosť.')],
  vvn: { know: ['Čo vieš o korčuľovaní?'], want: ['Čo sa chceš na ľade naučiť?'], learned: ['Opíš, ako bezpečne spadneš a vstaneš.'] } } },

/* 5 */
{
 id: 'zdravy-tanier', title: 'Zdravý tanier a pitný režim', aka: ['Zdravá výživa', 'Zdravý tanier', 'Pitný režim', 'Jedálniček', 'Desiata', 'Sladkosti'], subject: 'Telesná a športová výchova', grade: 4, kind: 'pojmy', rec: 'scene',
 why: 'Veľký tanier rozdelený na časti: polovica zelenina a ovocie, štvrtina celozrnné pečivo, štvrtina bielkoviny, k tomu mliečny výrobok a voda. Sladkosti len občas.',
 alts: [['mind', 'Na skupiny potravín.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2072', 'S2078'],
 method: M(['Žiak rozlíši zdravú a nezdravú výživu.', 'Žiak zostaví zdravý tanier a desiatu.', 'Žiak vysvetlí, prečo pijeme vodu a kedy potrebujeme viac energie.'],
  [['5 min', 'Čo si mal dnes na desiatu?'], ['10 min', 'Zdravý tanier v animácii.'], ['20 min', 'Skupiny skladajú tanier z obrázkov potravín.'], ['10 min', 'Pitný režim a pohyb, kvíz.']],
  ['Prečo by mala byť polovica taniera zelenina a ovocie?', 'Kedy potrebujeme piť viac?']),
 guide: G('Telo potrebuje pestrú stravu. Pomôckou je zdravý tanier: polovicu tvorí zelenina a ovocie (vitamíny, vláknina), štvrtinu obilniny, najlepšie celozrnné pečivo, ryža, cestoviny, zemiaky (energia), štvrtinu bielkoviny: ryby, strukoviny, vajcia, hydina (rast a svaly). K tomu mliečny výrobok pre vápnik do kostí a vodu. Pijeme hlavne vodu alebo nesladený čaj, deti približne 1,5 litra denne, pri pohybe a v teple viac. Sladené nápoje, sladkosti, čipsy a vyprážané jedlá jeme len občas, majú veľa cukru, soli a tuku. Jeme pravidelne, 4 až 5-krát denne, raňajky dodajú energiu na vyučovanie. Pri športe telo míňa viac energie, preto je dôležité jesť a piť aj po pohybe. O špeciálnych diétach, alergiách a chudnutí sa radíme s rodičmi a lekárom, nie s internetom alebo AI.',
  [['5 min', 'Kruh: moja desiata.', 'Žiak opíše desiatu.'], ['10 min', 'Animácia taniera.', 'Žiak vymenuje časti taniera.', 'Čo je na polovici taniera?'], ['20 min', 'Skupiny zostavia tanier a desiatu.', 'Skupina zdôvodní výber.'], ['10 min', 'Pitný režim, kvíz.', 'Žiak povie, koľko a čo pije.']],
  [['Ovocný džús je to isté ako ovocie.', 'Džús má veľa cukru a málo vlákniny.'], ['Raňajky nie sú dôležité.', 'Dodajú energiu na vyučovanie.'], ['Sladkosti sú zakázané.', 'Môžeme ich jesť občas, nie každý deň.']],
  [['Ako citlivo o jedle?', 'Nehodnotíme deti ani rodiny, rozprávame o potravinách, nie o tele.'], ['Prepojenie s pohybom?', 'Po rozcvičke porovnajte, ako sa cítime nasýtení a hladní.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Zelenina a ovocie', 'Polovica taniera: vitamíny a vláknina.', 'Polovica.', 'plant'),
   pt('Pečivo a obilniny', 'Štvrtina: energia, najlepšie celozrnné.', 'Energia.', 'sun'),
   pt('Bielkoviny', 'Štvrtina: ryby, vajcia, strukoviny.', 'Rast.', 'cell'),
   pt('Mlieko', 'Vápnik do kostí.', 'Kosti.', 'drop'),
   pt('Voda', 'Asi 1,5 litra denne, pri pohybe viac.', 'Pijeme.', 'river'),
   pt('Sladkosti', 'Len občas: veľa cukru a tuku.', 'Občas.', 'cross', 2)] },
  mind: { center: 'Zdravý tanier', branches: [{ t: 'Polovica', ic: 'plant', kids: [K('zelenina'), K('ovocie')] }, { t: 'Štvrtina', ic: 'sun', kids: [K('celozrnné pečivo'), K('ryža, zemiaky')] }, { t: 'Štvrtina', ic: 'cell', kids: [K('ryby a vajcia'), K('strukoviny')] }, { t: 'Navyše', ic: 'drop', kids: [K('voda'), K('mliečny výrobok'), K('sladkosti len občas', 2)] }] },
  cards: [C('Čo je na polovici taniera?', 'zelenina a ovocie'), C('Na čo sú bielkoviny?', 'na rast a svaly'), C('Čo pijeme najčastejšie?', 'vodu'), C('Koľko jedál denne?', '4 až 5 menších'), C('Prečo je džús horší ako jablko?', 'má viac cukru a menej vlákniny', 2)],
  quiz: [Q('Polovicu zdravého taniera tvorí…', ['zelenina a ovocie', 'sladkosti', 'mäso'], 'Vitamíny a vláknina.'), Q('Najlepší nápoj počas dňa je…', ['voda', 'sladená limonáda', 'energetický nápoj'], 'Bez cukru.'), Q('Mliečne výrobky dodajú…', ['vápnik do kostí', 'len cukor', 'nič'], 'Kosti a zuby.'), Q('Sladkosti jeme…', ['občas', 'na raňajky každý deň', 'namiesto obeda'], 'Veľa cukru.')],
  vvn: { know: ['Čo podľa teba je zdravá desiata?'], want: ['Čo chceš zistiť o jedle a športe?'], learned: ['Nakresli svoj zdravý tanier.'] } } },

/* 6 */
{
 id: 'hesla', title: 'Heslá a kyberbezpečnosť', aka: ['Heslo', 'Silné heslo', 'Dvojfaktorové overenie', 'Phishing', 'Podvodný e-mail', 'Kyberbezpečnosť', 'Účet'], subject: 'Informatika', grade: 7, kind: 'pojmy', rec: 'scene',
 why: 'Pracovný stôl s počítačom a mobilom: silné heslo sa skladá, mobil potvrdí prihlásenie kódom, podvodný e-mail sa označí a zámok obrazovky chráni účet.',
 alts: [['mind', 'Na zásady kyberbezpečnosti.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S974', 'S1136'],
 method: M(['Žiak vytvorí silné a zapamätateľné heslo.', 'Žiak vysvetlí dvojfaktorové overenie.', 'Žiak rozpozná znaky podvodnej správy.'],
  [['5 min', 'Koľko účtov máš a ako ich chrániš?'], ['10 min', 'Animácia stola: heslo, kód, podvod.'], ['20 min', 'Skupiny hľadajú znaky podvodu v ukážkových správach.'], ['10 min', 'Pravidlá, kvíz.']],
  ['Prečo nemáme rovnaké heslo všade?', 'Čo urobíš, keď ti príde správa, že si vyhral mobil?']),
 guide: G('Kyberbezpečnosť sú pravidlá, ktoré chránia naše účty, zariadenia a údaje. Silné heslo je dlhé (aspoň 12 znakov), nedá sa uhádnuť a neobsahuje meno, dátum narodenia ani 123456. Dobre sa pamätá veta alebo spojenie štyroch náhodných slov, napríklad Modrý-Slon-Pije-Kakao. Pre každý účet máme iné heslo, aby únik jedného neotvoril ostatné; pomôže správca hesiel. Heslo nikomu nehovoríme, ani kamarátovi, výnimkou sú rodičia. Dvojfaktorové overenie pridá druhý krok: po hesle zadáme kód z mobilu, takže samotné heslo útočníkovi nestačí. Phishing je podvodná správa alebo stránka, ktorá sa tvári ako banka, škola či hra a chce heslo alebo kód. Znaky: naliehavosť (do hodiny!), výhra, chyby v texte, zvláštna adresa odosielateľa, odkaz na inú stránku. Na odkaz neklikneme, kód nikomu neposielame a povieme to dospelému. Ďalej aktualizujeme systém a aplikácie, zamykáme obrazovku a pred zverejnením príspevku zvážime, čo prezrádza.',
  [['5 min', 'Anketa o účtoch.', 'Žiaci vymenujú účty.'], ['10 min', 'Animácia.', 'Žiak opíše dvojfaktorové overenie.', 'Čo útočníkovi chýba, keď má len heslo?'], ['20 min', 'Hľadanie znakov phishingu.', 'Skupina nájde aspoň tri znaky.'], ['10 min', 'Silné heslo zo štyroch slov, kvíz.', 'Žiak vymyslí vzor hesla (nie svoje skutočné).']],
  [['Krátke heslo so znakmi je najlepšie.', 'Dĺžka je dôležitejšia: dlhá veta je silnejšia.'], ['Kamarátovi heslo povedať môžem.', 'Heslo nehovoríme nikomu okrem rodičov.'], ['Správa od banky je vždy pravá.', 'Banka nikdy nežiada heslo ani kód e-mailom.']],
  [['Nebudú žiaci písať svoje heslá?', 'Nie: precvičujeme len na vymyslených príkladoch.'], ['Kde nahlásiť podvod?', 'Dospelému, správcovi školskej siete, pri vážnej veci aj polícii.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Silné heslo', 'Dlhé, nedá sa uhádnuť, iné pre každý účet.', 'Heslo.', 'crown'),
   pt('Dvojfaktorové overenie', 'Po hesle ešte kód z mobilu.', 'Druhý krok.', 'bolt'),
   pt('Podvodný e-mail', 'Naliehavosť, výhra, zvláštna adresa.', 'Phishing.', 'cross'),
   pt('Aktualizácia', 'Opraví bezpečnostné chyby.', 'Aktualizujeme.', 'star'),
   pt('Zámok obrazovky', 'Keď odchádzame od počítača.', 'Zamkneme.', 'castle'),
   pt('Súkromné údaje', 'Adresu, heslá a kódy nezverejňujeme.', 'Súkromie.', 'people', 2)] },
  mind: { center: 'Bezpečný účet', branches: [{ t: 'Heslo', ic: 'crown', kids: [K('aspoň 12 znakov'), K('štyri slová'), K('iné pre každý účet')] }, { t: 'Overenie', ic: 'bolt', kids: [K('kód z mobilu'), K('aplikácia na overenie', 2)] }, { t: 'Phishing', ic: 'cross', kids: [K('naliehavosť a výhra'), K('zvláštna adresa'), K('neklikať, povedať dospelému')] }, { t: 'Zariadenie', ic: 'star', kids: [K('aktualizácie'), K('zámok obrazovky')] }] },
  cards: [C('Aké je silné heslo?', 'dlhé, aspoň 12 znakov, nedá sa uhádnuť'), C('Čo je dvojfaktorové overenie?', 'heslo a ešte kód z mobilu'), C('Čo je phishing?', 'podvodná správa, ktorá chce heslo alebo kód'), C('Prečo iné heslo pre každý účet?', 'únik jedného neotvorí ostatné'), C('Komu povieme heslo?', 'nikomu okrem rodičov')],
  quiz: [Q('Ktoré heslo je najsilnejšie?', ['Modrý-Slon-Pije-Kakao', 'jana2013', '123456'], 'Dlhé a neuhádnuteľné.'), Q('Banka v e-maile žiada heslo. Čo urobíš?', ['neodpoviem a poviem dospelému', 'pošlem heslo', 'kliknem na odkaz'], 'Banka heslo nežiada.'), Q('Dvojfaktorové overenie…', ['pridá kód z mobilu', 'skráti heslo', 'zverejní účet'], 'Druhý krok.'), Q('Prečo aktualizujeme aplikácie?', ['opravujú bezpečnostné chyby', 'aby bol mobil pomalší', 'netreba'], 'Záplaty.')],
  vvn: { know: ['Ako chrániš svoj účet?'], want: ['Čo chceš vedieť o podvodoch na internete?'], learned: ['Vymenuj tri znaky podvodnej správy.'] } } },

/* 7 */
{
 id: 'dobrovolnictvo', title: 'Dobrovoľníctvo a solidarita', aka: ['Dobrovoľníctvo', 'Solidarita', 'Pomoc druhým', 'Zbierka', 'Dobrovoľnícky projekt', 'Charita'], subject: 'Občianska náuka', grade: 8, kind: 'pojmy', rec: 'scene',
 why: 'Námestie dobrých skutkov: potravinová zbierka, venčenie psov z útulku, návšteva seniorov, upratovanie parku a tabuľa s plánom triedneho projektu.',
 alts: [['mind', 'Na formy dobrovoľníctva.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S980', 'S981'],
 method: M(['Žiak vysvetlí pojmy dobrovoľníctvo a solidarita.', 'Žiak uvedie príklady pomoci znevýhodneným skupinám.', 'Žiak navrhne jednoduchý dobrovoľnícky projekt triedy.'],
  [['5 min', 'Komu by si chcel pomôcť?'], ['10 min', 'Animácia námestia.'], ['20 min', 'Skupiny plánujú projekt: cieľ, úlohy, čas, vyhodnotenie.'], ['10 min', 'Prezentácia plánov, kvíz.']],
  ['Prečo ľudia pomáhajú zadarmo?', 'Ako zistíme, čo ľudia naozaj potrebujú?']),
 guide: G('Dobrovoľníctvo je činnosť, ktorú robíme dobrovoľne, bez nároku na odmenu, v prospech iných ľudí, zvierat alebo prírody. Solidarita znamená spolupatričnosť: pomáhame tým, ktorí sú v ťažšej situácii, napríklad chorým, seniorom, ľuďom bez domova, rodinám v núdzi či ľuďom po katastrofe. Formy: potravinové a materiálne zbierky, pomoc v útulku, návštevy v domove seniorov, doučovanie, čistenie prírody, darovanie krvi (od 18 rokov). Dobrovoľník rešpektuje dôstojnosť človeka, nepomáha z ľútosti zhora, ale ako rovný s rovným, a najprv sa pýta, čo je potrebné. Dobrovoľnícky projekt má ciele, plán úloh a rolí, časový harmonogram, spoluprácu s organizáciou a na konci vyhodnotenie: čo sa podarilo a čo zlepšiť. Dobrovoľníctvo prináša aj dobrovoľníkovi: nové zručnosti, priateľov, skúsenosti do životopisu. Na Slovensku pôsobí veľa neziskových organizácií a dobrovoľníckych centier, 5. decembra je Medzinárodný deň dobrovoľníkov.',
  [['5 min', 'Brainstorming: komu pomôcť.', 'Žiaci vymenujú skupiny.'], ['10 min', 'Animácia námestia.', 'Žiak vysvetlí solidaritu.', 'Čo majú tieto aktivity spoločné?'], ['20 min', 'Plán projektu v skupinách.', 'Skupina má cieľ, úlohy a termín.'], ['10 min', 'Prezentácia a kvíz.', 'Žiak navrhne, ako projekt vyhodnotiť.']],
  [['Dobrovoľník musí mať veľa peňazí.', 'Najcennejší je čas a ochota.'], ['Pomáhame tak, ako si myslíme my.', 'Najprv sa pýtame, čo ľudia potrebujú.'], ['Dobrovoľníctvo nič neprinesie.', 'Prináša zručnosti, priateľov a dobrý pocit.']],
  [['Ako projekt naozaj zrealizovať?', 'Spojte sa s miestnym dobrovoľníckym centrom, útulkom alebo zariadením pre seniorov.'], ['Bezpečnosť?', 'Aktivity mimo školy vždy s dospelým a súhlasom rodičov.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Potravinová zbierka', 'Trvanlivé potraviny pre rodiny v núdzi.', 'Zbierka.', 'book'),
   pt('Útulok', 'Venčenie psov, ktoré čakajú na domov.', 'Zvieratá.', 'star'),
   pt('Seniori', 'Návšteva, rozhovor, spoločná hra.', 'Čas.', 'people'),
   pt('Čistenie parku', 'Pomoc prírode a obci.', 'Príroda.', 'plant'),
   pt('Plán projektu', 'Cieľ, úlohy, termíny a vyhodnotenie.', 'Plán.', 'map'),
   pt('Solidarita', 'Spolupatričnosť s tými, ktorí to majú ťažšie.', 'Spolu.', 'crown', 2)] },
  mind: { center: 'Dobrovoľníctvo', branches: [{ t: 'Komu', ic: 'people', kids: [K('seniori'), K('rodiny v núdzi'), K('zvieratá a príroda')] }, { t: 'Ako', ic: 'star', kids: [K('zbierky'), K('návštevy'), K('doučovanie', 2)] }, { t: 'Projekt', ic: 'map', kids: [K('cieľ'), K('úlohy a roly'), K('vyhodnotenie')] }, { t: 'Prínos', ic: 'crown', kids: [K('zručnosti'), K('priatelia'), K('dobrý pocit')] }] },
  cards: [C('Čo je dobrovoľníctvo?', 'pomoc iným bez nároku na odmenu'), C('Čo je solidarita?', 'spolupatričnosť s tými, ktorí to majú ťažšie'), C('Čo má projekt?', 'cieľ, plán, harmonogram a vyhodnotenie'), C('Kedy je Deň dobrovoľníkov?', '5. decembra'), C('Čo urobíme ako prvé pred pomocou?', 'opýtame sa, čo ľudia potrebujú', 2)],
  quiz: [Q('Dobrovoľník pracuje…', ['bez nároku na odmenu', 'za plat', 'len v lete'], 'Dobrovoľne.'), Q('Solidarita znamená…', ['spolupatričnosť a pomoc', 'súťaž', 'hádku'], 'Pomáhame si.'), Q('Projekt končí…', ['vyhodnotením', 'nákupom', 'ničím'], 'Čo sa podarilo.'), Q('Ako pomáhame dôstojne?', ['ako rovný s rovným, po opýtaní', 'z ľútosti a bez opýtania', 'tajne fotíme a zverejníme'], 'Rešpekt.')],
  vvn: { know: ['Pomohol si už niekomu dobrovoľne?'], want: ['Komu by chcela pomôcť naša trieda?'], learned: ['Napíš plán malého dobrovoľníckeho projektu.'] } } },

/* 8 */
{
 id: 'koledy', title: 'Koledy a vianočné piesne', aka: ['Koledy', 'Vianočné piesne', 'Koledovanie', 'Spoločný spev', 'Tichá noc', 'Spevácke návyky'], subject: 'Hudobná výchova', grade: 3, kind: 'pojmy', rec: 'scene',
 why: 'Koledníci s hviezdou spievajú pred domom. Pri speve dýchame do bruška, spievame spolu a rytmus podporí zvonček.',
 alts: [['mind', 'Na zvyky a spev.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S2206', 'S2207'],
 method: M(['Žiak vysvetlí, čo je koleda a koledovanie.', 'Žiak zaspieva koledu s dobrým dýchaním a spoločne s triedou.', 'Žiak doprevádza pieseň rytmickým nástrojom.'],
  [['5 min', 'Akú koledu poznáš?'], ['10 min', 'Animácia koledníkov.'], ['20 min', 'Nácvik koledy: dych, spoločný nástup, zvonček.'], ['10 min', 'Koledovanie v triede, kvíz.']],
  ['Prečo sa koledníci zastavujú pri domoch?', 'Ako dýchame pri speve?']),
 guide: G('Koleda je ľudová pieseň spievaná v čase Vianoc, od Štedrého dňa po Troch kráľov (6. januára). Koledovanie je starý zvyk: koledníci chodia od domu k domu, spievajú, vinšujú zdravie a šťastie a dostávajú za to drobné dary. Na Troch kráľov chodia koledníci v kostýmoch kráľov s hviezdou na palici, v mnohých obciach aj ako Dobrá novina, ktorá zbiera peniaze pre deti v núdzi. Medzi známe koledy patria Tichá noc (pôvodne rakúska), Búvaj, dieťa krásne, Narodil sa Kristus Pán, Do hory, do lesa valasi. Pri speve stojíme vzpriamene, nadýchneme sa nosom do bruška, spievame ľahko, bez kriku, a počúvame ostatných, aby sme začínali aj končili spolu. Rytmus môžeme podporiť zvončekom, triangelom alebo ozvenou tlieskania.',
  [['5 min', 'Rozhovor: koledy u nás doma.', 'Žiak pomenuje koledu.'], ['10 min', 'Animácia koledníkov.', 'Žiak opíše zvyk.', 'Kedy chodia koledníci?'], ['20 min', 'Nácvik: dych, nástup, zvonček.', 'Trieda začne spolu.'], ['10 min', 'Koledovanie a kvíz.', 'Žiak spieva bez kriku.']],
  [['Koleda je každá pieseň.', 'Koleda je vianočná ľudová pieseň.'], ['Čím hlasnejšie, tým lepšie.', 'Spievame ľahko a počúvame ostatných.'], ['Koleduje sa len na Štedrý deň.', 'Od Štedrého dňa až po Troch kráľov.']],
  [['Čo s deťmi, ktoré Vianoce neslávia?', 'Spev a rytmus spojíme so zimou, deti môžu predstaviť piesne svojej rodiny.'], ['Bez klavíra?', 'Spev a cappella, nahrávka alebo jednoduchý sprievod na zvončekoch.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Koledníci', 'Chodia od domu k domu a vinšujú.', 'Koledníci.', 'people'),
   pt('Hviezda', 'Trojkráľová hviezda na palici.', 'Hviezda.', 'star'),
   pt('Zvonček', 'Podporí rytmus piesne.', 'Rytmus.', 'bolt'),
   pt('Dych', 'Nadýchneme sa nosom do bruška.', 'Dýchame.', 'cloud'),
   pt('Spoločný spev', 'Začíname a končíme spolu.', 'Spolu.', 'crown'),
   pt('Dar', 'Koledníci dostávajú drobné dary.', 'Dar.', 'sun', 2)] },
  mind: { center: 'Koledy', branches: [{ t: 'Zvyk', ic: 'people', kids: [K('od domu k domu'), K('vinšovanie'), K('Traja králi 6. januára')] }, { t: 'Koledy', ic: 'star', kids: [K('Tichá noc'), K('Búvaj, dieťa krásne'), K('Do hory, do lesa valasi', 2)] }, { t: 'Spev', ic: 'cloud', kids: [K('vzpriamený postoj'), K('dych do bruška'), K('spievať ľahko')] }, { t: 'Rytmus', ic: 'bolt', kids: [K('zvonček'), K('triangel')] }] },
  cards: [C('Čo je koleda?', 'vianočná ľudová pieseň'), C('Kedy sa koleduje?', 'od Štedrého dňa po Troch kráľov'), C('Ako dýchame pri speve?', 'nosom do bruška'), C('Čo nesú trojkráľoví koledníci?', 'hviezdu'), C('Odkiaľ pochádza Tichá noc?', 'z Rakúska', 2)],
  quiz: [Q('Koleda je…', ['vianočná pieseň', 'letná rozprávka', 'hudobný nástroj'], 'Spievame ju na Vianoce.'), Q('Pri speve…', ['spievame ľahko a počúvame ostatných', 'kričíme čo najviac', 'spievame každý inak'], 'Spoločný spev.'), Q('Koledníci…', ['chodia od domu k domu', 'spievajú len v rádiu', 'sa nikdy nestretnú'], 'Starý zvyk.'), Q('Rytmus podporí…', ['zvonček', 'guma', 'pravítko'], 'Rytmický nástroj.')],
  vvn: { know: ['Akú koledu vieš zaspievať?'], want: ['Ktorú koledu sa chceš naučiť?'], learned: ['Opíš, ako správne dýchame pri speve.'] } } },

/* 9 */
{
 id: 'toys-en', title: 'Toys – hračky po anglicky', aka: ['Toys', 'Hračky', 'ball', 'doll', 'teddy bear', 'kite', 'What is it?'], subject: 'Cudzí jazyk', grade: 3, kind: 'pojmy', rec: 'scene',
 why: 'Detská izba s policou hračiek: ball, doll, teddy bear, kite, car, puzzle. Hračky sa pohnú, keď ich pomenujeme, a deti sa pýtajú What is it?',
 alts: [['mind', 'Na slovnú zásobu.'], ['cards', 'Na slovíčka.'], ['quiz', 'Na overenie.']],
 std: ['S3098', 'S3101'],
 method: M(['Žiak pomenuje 6 až 8 hračiek po anglicky.', 'Žiak odpovie na otázku What is it? It is a…', 'Žiak odhadne význam slova z obrázka.'],
  [['5 min', 'Pieseň alebo hra: Show me a ball!'], ['10 min', 'Izba v animácii, opakovanie slov.'], ['20 min', 'Hra Kim: čo zmizlo? What is missing?'], ['10 min', 'Moja obľúbená hračka: My favourite toy is…']],
  ['What is it?', 'What is your favourite toy?']),
 guide: G('Slovná zásoba: ball (lopta), doll (bábika), teddy bear (macko), kite (šarkan), car (autíčko), train (vláčik), puzzle (skladačka), robot (robot), blocks (kocky), yo-yo (jojo). Otázka What is it? (Čo je to?) a odpoveď It is a ball. alebo It’s a kite. Pred slovom začínajúcim samohláskou hovoríme an: an elephant, ale a car. Množné číslo pridáme -s: two balls, three cars. Obľúbená hračka: My favourite toy is my teddy bear. Farbu pridáme pred slovo: a red ball, a big teddy bear. Výslovnosť: ball [bɔːl], doll [dɒl], kite [kaɪt], bear [beə]. Deti slová počúvajú, ukazujú, opakujú a hádajú podľa obrázka, nepíšeme ešte celé vety.',
  [['5 min', 'Show me a ball! Deti ukazujú.', 'Žiak ukáže hračku.'], ['10 min', 'Animácia izby.', 'Žiak pomenuje hračky.', 'What is it?'], ['20 min', 'Hra Kim: What is missing?', 'Žiak povie, čo chýba.'], ['10 min', 'My favourite toy is…', 'Žiak povie vetu.']],
  [['It is ball.', 'It is a ball. Pred slovom dáme a.'], ['Two ball.', 'Two balls: množné číslo s -s.'], ['Teddy bear vyslovíme [tedi bear].', 'Bear [beə], ako slovo air.']],
  [['Ako s hračkami v triede?', 'Nech deti donesú jednu hračku, hra Kim je potom živá.'], ['Ako rozlíšiť a a an?', 'Zatiaľ len počúvanie, an pri samohláske ukážeme na príklade an elephant.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('ball', 'lopta – It is a ball.', 'lopta', 'sun'),
   pt('doll', 'bábika – It is a doll.', 'bábika', 'people'),
   pt('teddy bear', 'macko – It is a teddy bear.', 'macko', 'star'),
   pt('kite', 'šarkan – It is a kite.', 'šarkan', 'cloud'),
   pt('car', 'autíčko – It is a car.', 'autíčko', 'map'),
   pt('puzzle', 'skladačka – It is a puzzle.', 'skladačka', 'castle', 2)] },
  mind: { center: 'Toys', branches: [{ t: 'Toys', ic: 'star', kids: [K('ball'), K('doll'), K('teddy bear'), K('kite')] }, { t: 'More toys', ic: 'map', kids: [K('car'), K('train'), K('puzzle', 2)] }, { t: 'Question', ic: 'book', kids: [K('What is it?'), K('It is a ball.')] }, { t: 'My toy', ic: 'crown', kids: [K('My favourite toy is…'), K('a red ball', 2)] }] },
  cards: [C('ball', 'lopta'), C('doll', 'bábika'), C('teddy bear', 'macko'), C('kite', 'šarkan'), C('car', 'autíčko'), C('puzzle', 'skladačka', 2)],
  quiz: [Q('Kite je…', ['šarkan', 'bábika', 'lopta'], 'kite = šarkan'), Q('Ako sa opýtame Čo je to?', ['What is it?', 'Where is it?', 'How old are you?'], 'What is it?'), Q('Správne je:', ['It is a ball.', 'It is ball.', 'It ball is.'], 'Pred slovo dáme a.'), Q('Teddy bear je…', ['macko', 'vláčik', 'autíčko'], 'teddy bear = macko')],
  vvn: { know: ['Ktoré hračky vieš povedať po anglicky?'], want: ['Ktorú hračku chceš vedieť pomenovať?'], learned: ['Povedz: My favourite toy is…'] } } },

/* 10 */
{
 id: 'ladovce', title: 'Ľadovce a polárne oblasti', aka: ['Ľadovec', 'Antarktída', 'Arktída', 'Pevninský ľadovec', 'Horský ľadovec', 'Morény', 'Plesá', 'Topenie ľadovcov'], subject: 'Geografia', grade: 6, kind: 'pojmy', rec: 'scene',
 why: 'Rez krajinou: horský ľadovec steká dolinou a tlačí pred sebou morénu, pod ním je ľadovcové jazero. V mori plávajú ľadové kryhy z pevninského ľadovca a ľadovec sa pomaly topí.',
 alts: [['mind', 'Na typy a význam ľadovcov.'], ['cards', 'Na pojmy.'], ['quiz', 'Na overenie.']],
 std: ['S995', 'S994'],
 method: M(['Žiak opíše vznik ľadovca.', 'Žiak rozlíši horský a pevninský ľadovec a uvedie oblasti výskytu.', 'Žiak vysvetlí príčiny a dôsledky topenia ľadovcov.'],
  [['5 min', 'Kde na Zemi je stále ľad?'], ['10 min', 'Animácia: ľadovec, moréna, pleso.'], ['20 min', 'Práca s mapou: Antarktída, Grónsko, Alpy, Himaláje.'], ['10 min', 'Topenie ľadovcov a hladina mora, kvíz.']],
  ['Ako ľadovec vytvoril tatranské plesá?', 'Prečo stúpa hladina oceánov?']),
 guide: G('Ľadovec vzniká tam, kde v zime napadne viac snehu, než sa v lete roztopí. Sneh sa stláča, mení sa na firn a potom na ľad, ktorý sa vlastnou váhou pomaly pohybuje. Horské (údolné) ľadovce stekajú dolinami vysokých hôr, napríklad v Alpách, Himalájach a Andách. Pevninské ľadovce pokrývajú veľké územia: Antarktídu a Grónsko; v nich je asi 70 % sladkej vody na Zemi. Arktída je oblasť okolo severného pólu, väčšinou zamrznutý oceán; Antarktída je kontinent okolo južného pólu pod ľadom hrubým aj vyše 4 km. Ľadovec formuje krajinu: vyhĺbi dolinu do tvaru U, nahromadí horniny do valov, ktoré voláme morény, a po roztopení ostanú ľadovcové jazerá. Tatranské plesá, napríklad Štrbské pleso a Veľké Hincovo pleso, vznikli činnosťou ľadovcov v dobe ľadovej. Z pevninského ľadovca sa do mora odlamujú ľadové kryhy, nad hladinou je len asi desatina. Dnes sa ľadovce rýchlo topia, hlavne pre otepľovanie spôsobené človekom: stúpa hladina oceánov, ubúda sladkej vody pre ľudí v horách a zvieratá ako ľadový medveď strácajú prostredie.',
  [['5 min', 'Kde je stále ľad?', 'Žiak ukáže na glóbuse.'], ['10 min', 'Animácia.', 'Žiak opíše vznik ľadovca.', 'Čo zostane po ľadovci?'], ['20 min', 'Mapa: oblasti ľadovcov.', 'Žiak nájde 4 oblasti.'], ['10 min', 'Topenie, kvíz.', 'Žiak uvedie dva dôsledky.']],
  [['Ľadovec je zamrznutá morská voda.', 'Vzniká zo snehu na pevnine, je zo sladkej vody.'], ['Ľadovec stojí na mieste.', 'Pomaly tečie vlastnou váhou.'], ['Na Slovensku ľadovce nikdy neboli.', 'V dobe ľadovej boli v Tatrách, vytvorili plesá a doliny.']],
  [['Pokus v triede?', 'Kocky ľadu na piesku v miske: ako ľad pri topení nechá kamienky (moréna).'], ['Arktída vs. Antarktída?', 'Arktída je zamrznutý oceán, Antarktída kontinent pod ľadom.']]),
 forms: {
  scene: { svg: PLACE, points: [
   pt('Horský ľadovec', 'Steká dolinou, vyhĺbi ju do tvaru U.', 'V horách.', 'mountain'),
   pt('Moréna', 'Val hornín, ktoré ľadovec nahrnul.', 'Horniny.', 'map'),
   pt('Pleso', 'Ľadovcové jazero, ako v Tatrách.', 'Jazero.', 'drop'),
   pt('Pevninský ľadovec', 'Antarktída a Grónsko.', 'Pevnina.', 'snow'),
   pt('Ľadová kryha', 'Nad hladinou je len asi desatina.', 'Kryha.', 'cloud'),
   pt('Topenie', 'Stúpa hladina oceánov.', 'Topí sa.', 'sun', 2)] },
  mind: { center: 'Ľadovce', branches: [{ t: 'Vznik', ic: 'snow', kids: [K('sneh'), K('firn'), K('ľad sa pohybuje')] }, { t: 'Typy', ic: 'mountain', kids: [K('horský: Alpy, Himaláje'), K('pevninský: Antarktída, Grónsko')] }, { t: 'Stopy', ic: 'map', kids: [K('dolina tvaru U'), K('morény'), K('plesá v Tatrách')] }, { t: 'Topenie', ic: 'sun', kids: [K('stúpa hladina mora'), K('ubúda sladkej vody'), K('zvieratá strácajú domov', 2)] }] },
  cards: [C('Ako vzniká ľadovec?', 'zo snehu, ktorý sa neroztopí a stlačí na ľad'), C('Kde sú pevninské ľadovce?', 'v Antarktíde a Grónsku'), C('Čo je moréna?', 'val hornín nahrnutý ľadovcom'), C('Ako vznikli tatranské plesá?', 'činnosťou ľadovcov v dobe ľadovej'), C('Koľko z ľadovej kryhy je nad vodou?', 'asi desatina', 2)],
  quiz: [Q('Ľadovec vzniká zo…', ['snehu', 'morskej vody', 'dažďa v lete'], 'Sneh sa stlačí na ľad.'), Q('Pevninský ľadovec pokrýva…', ['Antarktídu', 'Saharu', 'Podunajskú nížinu'], 'A Grónsko.'), Q('Tatranské plesá vytvorili…', ['ľadovce', 'sopky', 'ľudia'], 'Doba ľadová.'), Q('Topenie ľadovcov spôsobuje…', ['stúpanie hladiny oceánov', 'viac snehu v lete', 'nič'], 'Voda steká do mora.')],
  vvn: { know: ['Čo vieš o Antarktíde?'], want: ['Čo chceš zistiť o ľadovcoch?'], learned: ['Vysvetli, ako vzniklo Štrbské pleso.'] } } },
];
