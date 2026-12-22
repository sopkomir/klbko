(function(){

'use strict';
/* ---------- pomocné ---------- */
/* ---------- Vianoce: čiapočka a jemná výzdoba od 1. 12. do 6. 1. (?xmas=0 vypne, ?xmas=1 zapne) ---------- */
const XMAS=(()=>{try{const q=new URLSearchParams(location.search).get('xmas');if(q)return q==='1';}catch(e){}const d=new Date(),m=d.getMonth(),n=d.getDate();return m===11||(m===0&&n<=6)})();
const HAT=(x,y,s)=>`<g class="xhat" transform="translate(${x} ${y}) scale(${s})"><g><animateTransform attributeName="transform" type="rotate" values="-6;4;-6" dur="4s" repeatCount="indefinite"/><path d="M-42 4Q-38 -46 0 -62Q34 -72 58 -36Q48 -46 30 -40Q42 -14 42 4z" fill="#e3283e"/><path d="M-28 -6Q-22 -40 2 -52" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M30 -40Q42 -14 42 4H24Q30 -18 30 -40z" fill="#a3122a" opacity=".35"/><rect x="-50" y="-4" width="100" height="22" rx="11" fill="#fff"/><path d="M-40 4h8M-24 11h8M-8 4h8M8 11h8M24 4h8" stroke="#dfe7f1" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="-32" r="13" fill="#fff"/><circle cx="56" cy="-36" r="4" fill="#eef3f9"/></g></g>`;
const FLAKE='<svg viewBox="-12 -12 24 24"><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M0-11V11M-9.5-5.5L9.5 5.5M-9.5 5.5L9.5-5.5"/><path d="M0-7l-3-3M0-7l3-3M0 7l-3 3M0 7l3 3M-6-3.5l-4 .5M-6-3.5l-1-4M6 3.5l4-.5M6 3.5l1 4M-6 3.5l-4-.5M-6 3.5l-1 4M6-3.5l4 .5M6-3.5l1-4"/></g></svg>';

const $=s=>document.querySelector(s);
function el(tag,attrs,...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs||{})){if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else e.setAttribute(k,v===true?'':v)}for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
const P={
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 cloud:'<path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.3 3.3 0 0 1 18 18z"/>',
 rain:'<path d="M7 14a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.3 3.3 0 0 1 18 14z"/><path d="M8 18l-1 3M13 18l-1 3M18 18l-1 3"/>',
 drop:'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.500 7-12 7-12z"/>',
 snow:'<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10"/>',
 river:'<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
 mountain:'<path d="M2 20 9 7l4 7 3-4 6 10z"/>',
 plant:'<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7zM12 15c0-4 3-6 8-6 0 4-3 6-8 6z"/>',
 factory:'<path d="M3 21V10l6 4v-4l6 4V4h6v17z"/>',
 people:'<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6"/>',
 crown:'<path d="M3 19 2 7l6 4 4-7 4 7 6-4-1 12z"/>',
 book:'<path d="M12 6c-2-2-5-2-8-2v15c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v15"/>',
 cross:'<path d="M12 2v20M6 8h12"/>',
 castle:'<path d="M4 21V6h3v3h3V6h4v3h3V6h3v15h-6v-5h-4v5z"/>',
 sword:'<path d="M20 3l-9 9M20 3h-4M20 3v4M8 11l5 5M6 18l3-3M4 20l2-2"/>',
 cell:'<ellipse cx="12" cy="12" rx="9.500" ry="7.500"/><circle cx="10" cy="11" r="3"/>',
 bolt:'<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
 star:'<path d="M12 3l2.700 6 6.300.6-4.800 4.200 1.400 6.200L12 16.800 6.400 20l1.400-6.200L3 9.600 9.300 9z"/>',
 map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
 mind:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="6" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="18" r="2"/><path d="M6 7l4 3M18 7l-4 3M6 17l4-3M18 17l-4-3"/>',
 line:'<path d="M2 12h20"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/>',
 venn:'<circle cx="9" cy="12" r="6.500"/><circle cx="15" cy="12" r="6.500"/>',
 ttab:'<path d="M3 5h18M12 5v15"/>',
 fish:'<path d="M2 12h17M6 5l4 7M6 19l4-7M12 5l4 7M12 19l4-7M19 8l3 4-3 4"/>',
 cycle:'<path d="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6"/>',
 tree:'<rect x="9" y="3" width="6" height="4"/><rect x="2" y="16" width="6" height="4"/><rect x="16" y="16" width="6" height="4"/><path d="M12 7v5M5 16v-4h14v4"/>',
 cards:'<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>',
 quiz:'<path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01"/><circle cx="12" cy="12" r="10"/>',
 vvn:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 4v16M15 4v16"/>',
 play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 screen:'<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M12 17v4M8 21h8"/>',
 print:'<path d="M6 9V3h12v6M6 18H3v-8h18v8h-3M6 14h12v7H6z"/>',
 sim:'<path d="M3 6h11M18 6h3M3 12h4M11 12h10M3 18h13M20 18h1"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'
};
const ICONS=Object.keys(P).slice(0,20);
const ic=(n,c='pic')=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class',c);s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.innerHTML=P[n]||P.star;return s};

/* ---------- číselníky ---------- */
const FORMS=[
 {id:'sim',n:'Simulácia',ic:'sim',a:'pokus s nastaviteľnými hodnotami'},
 {id:'scene',n:'Animácia',ic:'play',a:'živý obrázok'},
 {id:'pics',n:'Obrázky',ic:'image',a:'obrázky so slovom nahlas'},
 {id:'mind',n:'Myšlienková mapa',ic:'mind',a:'pojmy a vzťahy'},
 {id:'timeline',n:'Časová os',ic:'line',a:'chronológia'},
 {id:'venn',n:'Vennov diagram',ic:'venn',a:'porovnanie'},
 {id:'ttable',n:'T-tabuľka',ic:'ttab',a:'porovnanie dvoch strán'},
 {id:'fish',n:'Rybia kosť',ic:'fish',a:'príčiny a následky'},
 {id:'cycle',n:'Cyklus',ic:'cycle',a:'proces, cyklus'},
 {id:'tree',n:'Strom',ic:'tree',a:'hierarchia'},
 {id:'cards',n:'Kartičky',ic:'cards',a:'opakovanie'},
 {id:'quiz',n:'Kvíz',ic:'quiz',a:'overenie'},
 {id:'vvn',n:'Tabuľka VVN',ic:'vvn',a:'aktivácia na začiatku hodiny'}];
const F=Object.fromEntries(FORMS.map(f=>[f.id,f]));
const KIND={pojmy:{n:'pojmy a vzťahy',f:'mind'},chrono:{n:'chronológia',f:'timeline'},porovnanie:{n:'porovnanie',f:'venn'},pricina:{n:'príčiny a následky',f:'fish'},proces:{n:'proces, cyklus',f:'cycle'},hierarchia:{n:'hierarchia',f:'tree'}};
const GOALS=[['vyklad','Výklad nového učiva'],['aktivacia','Aktivácia na začiatku hodiny'],['fixacia','Fixácia'],['opakovanie','Opakovanie'],['projekt','Projektová práca']];
const SUBJ_C={'Materská škola':'#22b573','Človek a príroda':'#3cb44b','Človek a spoločnosť':'#f58231','Slovenský jazyk a literatúra':'#e6194b','Matematika':'#4363d8','Informatika':'#00a6c9','Biológia':'#2fa865','Fyzika':'#7b4fe0','Chémia':'#d6247f','Dejepis':'#c77d1e','Geografia':'#1e9bd6','Občianska náuka':'#ef6c3a','Cudzí jazyk':'#9b3fd1','Hudobná výchova':'#ff4f8b','Výtvarná výchova':'#ffa400','Človek a svet práce':'#8a6d3b','Telesná a športová výchova':'#0bb39c'};
const sc$=s=>SUBJ_C[s]||'#c81e63';
const SUBJECTS=['Materská škola','Človek a príroda','Človek a spoločnosť','Slovenský jazyk a literatúra','Matematika','Informatika','Biológia','Fyzika','Chémia','Dejepis','Geografia','Občianska náuka','Cudzí jazyk','Hudobná výchova','Výtvarná výchova','Človek a svet práce','Telesná a športová výchova'];
const LEVELS=[[1,'Základ'],[2,'Rozšírenie'],[3,'Výzva'],[4,'Zjednodušená']];
const gL=g=>+g===0?'materská škola':g+'. ročník';
const MS_SVP='https://www.minedu.sk/data/att/190/21698.2320f3.pdf';
const cycleOf=g=>g<=3?'1. cyklus':g<=5?'2. cyklus':'3. cyklus';

/* ---------- pripravené témy ---------- */
const TOPICS={
kolobeh:{title:'Kolobeh vody',subject:'Človek a príroda',grade:5,kind:'proces',
 why:{cycle:'Učivo nemá začiatok ani koniec, deje sa stále dokola. Kruh žiakom ukáže presne to, čo by zoznam krokov zakryl.'},
 alts:[['mind','Keď chcete skôr usporiadať pojmy okolo vody než sledovať dej.'],['fish','Keď sa hodina zameria na to, ako človek kolobeh narúša.'],['ttable','Keď žiaci zamieňajú vyparovanie a kondenzáciu.']],
 method:{goals:['Žiak opíše kolobeh vody vlastnými slovami.','Žiak priradí skupenské premeny k miestam v prírode.','Žiak uvedie príklad, ako človek kolobeh narúša.'],plan:[['5 min','Otázka na úvod: Kam zmizne mláka po daždi?'],['15 min','Spoločné odkrývanie cyklu na tabuli, žiaci tipujú ďalší krok.'],['15 min','Pracovný list vo dvojiciach.'],['10 min','Porovnanie riešení a reflexia.']],ask:['Prečo sa kolobeh nikdy nezastaví?','Čo by sa stalo, keby sme zabetónovali celé mesto?']},
 forms:{
  cycle:{hub:'Voda je stále v pohybe',steps:[
   {t:'Vyparovanie',d:'Slnko zohrieva vodu v moriach, riekach a jazerách. Voda sa mení na vodnú paru.',e:'Slnko hreje vodu. Voda ide hore.',ic:'sun'},
   {t:'Výpar z rastlín',d:'Rastliny prijímajú vodu koreňmi a cez listy ju uvoľňujú ako vodnú paru.',ic:'plant',l:3},
   {t:'Kondenzácia',d:'Vodná para stúpa a ochladzuje sa. Vznikajú drobné kvapôčky, z ktorých sa tvoria oblaky.',e:'Hore je zima. Vznikne oblak.',ic:'cloud'},
   {t:'Zrážky',d:'Kvapky sa spájajú a padajú na zem ako dážď, sneh alebo krúpy.',e:'Z oblaku padá dážď alebo sneh.',ic:'rain'},
   {t:'Vsakovanie',d:'Časť vody vsakuje do pôdy a stáva sa podzemnou vodou.',ic:'mountain',l:2},
   {t:'Odtok do mora',d:'Potoky a rieky odvádzajú vodu späť do mora. Kolobeh pokračuje.',e:'Rieka nesie vodu do mora.',ic:'river'}]},
  mind:{center:'Kolobeh vody',branches:[
   {t:'Skupenstvá vody',ic:'drop',kids:[{t:'kvapalné: dážď, rieka'},{t:'tuhé: sneh, ľad'},{t:'plynné: vodná para'}]},
   {t:'Premeny vody',ic:'cycle',e:'Ako sa voda mení',kids:[{t:'vyparovanie'},{t:'kondenzácia'},{t:'topenie',l:2},{t:'tuhnutie',l:2}]},
   {t:'Zdroje vody',ic:'river',kids:[{t:'zrážková'},{t:'povrchová'},{t:'podzemná'},{t:'ľadovce',l:2}]},
   {t:'Človek a voda',ic:'people',kids:[{t:'znečistenie'},{t:'ochrana zdrojov'},{t:'betón bráni vsakovaniu',l:3}]}]},
  timeline:{note:'Nie je to dej v dátumoch, preto sú tu kroky jednej kvapky.',events:[
   {y:'1',t:'Kvapka je v mori',e:'Kvapka je v mori.',ic:'river'},{y:'2',t:'Stúpa ako para',e:'Kvapka ide hore.',ic:'sun'},{y:'3',t:'Je súčasťou oblaku',e:'Kvapka je v oblaku.',ic:'cloud'},{y:'4',t:'Padá ako dážď',e:'Kvapka padá.',ic:'rain'},{y:'5',t:'Rieka ju nesie späť',e:'Kvapka ide do mora.',ic:'river'}]},
  venn:{a:'Dážď',b:'Sneh',left:[{t:'kvapalné skupenstvo'},{t:'rýchlo steká alebo vsakuje',l:2}],mid:[{t:'sú to zrážky'},{t:'padajú z oblakov'},{t:'dopĺňajú zásoby vody',l:2}],right:[{t:'tuhé skupenstvo'},{t:'môže ležať týždne a pomaly sa topiť',l:2}]},
  ttable:{a:'Vyparovanie',b:'Kondenzácia',rows:[[{t:'z kvapaliny vzniká plyn',e:'voda sa mení na paru'},{t:'z plynu vzniká kvapalina',e:'para sa mení na vodu'}],[{t:'príklad: mláka po daždi zmizne'},{t:'príklad: orosené okno v kúpeľni'}],[{t:'voda musí prijať teplo',l:2},{t:'para teplo odovzdáva',l:2}]]},
  fish:{problem:'Kolobeh vody je narušený',groups:[{t:'Znečistenie',items:[{t:'odpad v riekach'},{t:'chemikálie z polí',l:2}]},{t:'Krajina',items:[{t:'výrub lesov'},{t:'betón a asfalt'}]},{t:'Spotreba',items:[{t:'plytvanie vodou'},{t:'nadmerné čerpanie podzemnej vody',l:3}]},{t:'Podnebie',l:2,items:[{t:'dlhé suchá',l:2},{t:'prudké lejaky',l:2}]}]},
  tree:{root:{t:'Voda na Zemi',kids:[{t:'Slaná voda',kids:[{t:'moria',l:1},{t:'oceány'}]},{t:'Sladká voda',kids:[{t:'ľadovce'},{t:'podzemná voda',l:2},{t:'rieky a jazerá'}]}]}},
  cards:[{q:'Čo je vyparovanie?',a:'Premena kvapalnej vody na vodnú paru.',e:'Voda sa mení na paru.'},{q:'Ako vzniká oblak?',a:'Vodná para sa ochladí a vzniknú drobné kvapôčky.',e:'Para sa ochladí.'},{q:'Vymenuj tri druhy zrážok.',a:'Dážď, sneh, krúpy.'},{q:'Čo je podzemná voda?',a:'Voda, ktorá vsiakla do pôdy a hornín.',l:2},{q:'Ako môže človek narušiť kolobeh vody?',a:'Znečisťovaním, výrubom lesov, zastavaním pôdy.',l:2},{q:'Prečo kolobeh nikdy neskončí?',a:'Voda sa stále mení z jedného skupenstva na iné a premiestňuje sa.',l:3}],
  quiz:[{q:'Čo poháňa vyparovanie vody?',o:['Slnko','Mesiac','Vietor z mora'],k:0,w:'Slnečné teplo mení kvapalnú vodu na vodnú paru.'},{q:'Čo vzniká pri kondenzácii?',o:['Sneh na zemi','Drobné kvapôčky','Podzemná voda'],k:1,w:'Vodná para sa ochladí a vzniknú kvapôčky.'},{q:'Ktorá voda je v tuhom skupenstve?',o:['Hmla','Rieka','Ľadovec'],k:2,w:'Ľad a sneh sú tuhé skupenstvo vody.'},{q:'Čo najviac bráni vsakovaniu dažďa?',o:['Les','Lúka','Asfaltová plocha'],k:2,w:'Asfalt vodu neprepustí, tak rýchlo odteká.',l:2}],
  vvn:{know:['Čo sa stane s mlákou po daždi?','Odkiaľ sa berie dážď?'],want:['Na čo chcete dostať odpoveď?','Čo vám na tom nesedí?'],learned:['Dokresli kolobeh z pamäti.','Vysvetli ho spolužiakovi tromi vetami.']}
 }},
morava:{title:'Veľká Morava',subject:'Dejepis',grade:7,kind:'chrono',
 why:{timeline:'Žiaci si potrebujú uložiť poradie vládcov a udalostí. Časová os ukáže, čo predchádzalo čomu, a pripraví ich na otázku, prečo ríša zanikla.'},
 alts:[['fish','Keď hodinu zameriate na príčiny zániku.'],['ttable','Keď chcete rozlíšiť vonkajšie a vnútorné okolnosti.'],['mind','Keď zhŕňate celé obdobie.']],
 method:{goals:['Žiak zoradí kľúčové udalosti Veľkej Moravy.','Žiak vysvetlí význam misie Konštantína a Metoda.','Žiak rozlíši vonkajšie a vnútorné príčiny zániku.'],plan:[['5 min','Otázka na úvod: Prečo si 5. júla pripomíname Cyrila a Metoda?'],['15 min','Odkrývanie časovej osi na tabuli.'],['15 min','Pracovný list, doplnenie udalostí.'],['10 min','Diskusia: čo rozhodlo o zániku ríše?']],ask:['Prečo Rastislav hľadal učiteľov práve v Byzancii?','Čo po Veľkej Morave zostalo dodnes?']},
 forms:{
  timeline:{events:[
   {y:'okolo 833',t:'Vznik Veľkej Moravy',d:'Mojmír I. vyhnal Pribinu z Nitry a spojil dve kniežatstvá.',e:'Mojmír spojil dve kniežatstvá.',ic:'castle'},
   {y:'846',t:'Vláda Rastislava',d:'Rastislav sa usiluje o nezávislosť od Franskej ríše.',ic:'crown',l:2},
   {y:'863',t:'Príchod Konštantína a Metoda',d:'Bratia zo Solúna prinášajú písmo hlaholiku a bohoslužby v slovanskom jazyku.',e:'Prišli Konštantín a Metod. Priniesli písmo.',ic:'book'},
   {y:'871',t:'Vláda Svätopluka',d:'Svätopluk vládne po Rastislavovi a ríša dosahuje najväčší rozsah.',e:'Vládne Svätopluk. Ríša je najväčšia.',ic:'crown'},
   {y:'885',t:'Smrť Metoda',d:'Metodovi žiaci museli odísť z Veľkej Moravy.',ic:'cross',l:2},
   {y:'894',t:'Smrť Svätopluka',d:'Medzi jeho synmi vznikajú spory.',ic:'sword',l:3},
   {y:'okolo 907',t:'Zánik ríše',d:'Veľká Morava podľahla nájazdom starých Maďarov.',e:'Ríša zanikla.',ic:'sword'}]},
  mind:{center:'Veľká Morava',branches:[
   {t:'Vládcovia',ic:'crown',kids:[{t:'Mojmír I.'},{t:'Rastislav'},{t:'Svätopluk'},{t:'Mojmír II.',l:3}]},
   {t:'Kultúra a viera',ic:'book',kids:[{t:'Konštantín a Metod'},{t:'hlaholika'},{t:'Proglas',l:3}]},
   {t:'Významné miesta',ic:'castle',kids:[{t:'Nitra'},{t:'Devín'},{t:'Mikulčice',l:2}]},
   {t:'Susedia',ic:'map',kids:[{t:'Franská ríša'},{t:'Byzancia',l:2},{t:'starí Maďari'}]}]},
  fish:{problem:'Prečo Veľká Morava zanikla?',groups:[{t:'Vnútorné spory',items:[{t:'boje Svätoplukových synov'},{t:'slabšia vláda po roku 894',l:2}]},{t:'Tlak Frankov',items:[{t:'opakované vojny'},{t:'politický vplyv v okolí',l:3}]},{t:'Starí Maďari',items:[{t:'nájazdy jazdcov'},{t:'nová moc v Karpatskej kotline',l:2}]}]},
  ttable:{a:'Vonkajšie okolnosti',b:'Vnútorné okolnosti',rows:[[{t:'tlak Franskej ríše'},{t:'boje o moc v rode Mojmírovcov'}],[{t:'pomoc z Byzancie',l:2},{t:'upevnenie moci za Svätopluka',l:2}],[{t:'nájazdy starých Maďarov'},{t:'spory synov po Svätoplukovej smrti'}]]},
  cards:[{q:'Kto prišiel na Veľkú Moravu v roku 863?',a:'Konštantín a Metod.'},{q:'Ako sa volá písmo, ktoré zostavil Konštantín?',a:'Hlaholika.'},{q:'Za koho vlády mala ríša najväčší rozsah?',a:'Za Svätopluka.'},{q:'Kto bol prvým známym vládcom Veľkej Moravy?',a:'Mojmír I.',l:2},{q:'Kto ríšu ohrozoval zo západu?',a:'Franská ríša.',l:2}],
  quiz:[{q:'Odkiaľ prišli Konštantín a Metod?',o:['Z Byzancie','Z Franskej ríše','Z Ríma'],k:0,w:'Pozval ich Rastislav, poslal ich byzantský cisár.'},{q:'Čo sa stalo s Veľkou Moravou okolo roku 907?',o:['Spojila sa s Byzanciou','Zanikla','Stala sa kráľovstvom'],k:1,w:'Podľahla nájazdom starých Maďarov.'},{q:'Ktoré písmo súvisí s touto dobou?',o:['Latinka','Azbuka','Hlaholika'],k:2,w:'Hlaholiku zostavil Konštantín.'}]
 }},
bunka:{title:'Rastlinná a živočíšna bunka',subject:'Biológia',grade:6,kind:'porovnanie',
 why:{venn:'Podstata učiva je v tom, čo majú bunky spoločné a čím sa líšia. Vennov diagram ukáže oboje naraz.'},
 alts:[['ttable','Keď je pre vás dôležitý rozdiel a spoločné časti netreba.'],['mind','Keď prechádzate jednotlivé časti a ich funkcie.'],['cards','Keď si žiaci potrebujú zapamätať názvy.']],
 method:{goals:['Žiak pomenuje základné časti bunky.','Žiak porovná rastlinnú a živočíšnu bunku.','Žiak vysvetlí funkciu chloroplastov.'],plan:[['5 min','Otázka na úvod: Prečo rastlina stojí aj bez kostí?'],['15 min','Spoločné vypĺňanie diagramu.'],['15 min','Pozorovanie alebo obrázky a pracovný list.'],['10 min','Kartičky vo dvojiciach.']],ask:['Prečo živočíšna bunka nepotrebuje chloroplasty?','Čo dáva rastline pevnosť?']},
 forms:{
  venn:{a:'Rastlinná bunka',b:'Živočíšna bunka',left:[{t:'bunková stena',e:'pevný obal'},{t:'chloroplasty'},{t:'veľká vakuola',l:2}],mid:[{t:'jadro'},{t:'cytoplazmatická membrána',e:'tenký obal'},{t:'mitochondrie',l:2}],right:[{t:'nemá bunkovú stenu',e:'nemá pevný obal'},{t:'nemá chloroplasty'},{t:'potravu prijíma hotovú',l:2}]},
  ttable:{a:'Rastlinná bunka',b:'Živočíšna bunka',rows:[[{t:'má bunkovú stenu'},{t:'nemá bunkovú stenu'}],[{t:'má chloroplasty'},{t:'nemá chloroplasty'}],[{t:'živiny si vytvára fotosyntézou',l:2},{t:'živiny prijíma z potravy',l:2}]]},
  mind:{center:'Bunka',branches:[
   {t:'Obaly',ic:'cell',kids:[{t:'bunková stena'},{t:'cytoplazmatická membrána'}]},
   {t:'Riadenie',ic:'star',kids:[{t:'jadro'}]},
   {t:'Energia',ic:'bolt',kids:[{t:'mitochondrie'},{t:'chloroplasty'}]},
   {t:'Typy buniek',ic:'plant',kids:[{t:'rastlinná'},{t:'živočíšna'}]}]},
  cards:[{q:'Čo riadi činnosť bunky?',a:'Jadro.'},{q:'Čo dáva rastlinnej bunke pevný tvar?',a:'Bunková stena.'},{q:'Kde prebieha fotosyntéza?',a:'V chloroplastoch.'},{q:'Čo robia mitochondrie?',a:'Získavajú pre bunku energiu.',l:2}],
  quiz:[{q:'Čo živočíšna bunka nemá?',o:['Jadro','Bunkovú stenu','Membránu'],k:1,w:'Bunkovú stenu majú rastlinné bunky.'},{q:'Čo majú obe bunky spoločné?',o:['Jadro','Chloroplasty','Bunkovú stenu'],k:0,w:'Jadro majú rastlinné aj živočíšne bunky.'}]
 }}};


TOPICS.kolobeh.guide={primer:'Voda na Zemi sa nestráca, iba mení skupenstvo a miesto. Slnko ju odparí, para sa vo výške ochladí na kvapôčky, tie spadnú ako zrážky a voda sa vráti do riek a mora. Keď žiaci pochopia, že ide o stále tú istú vodu, majú jadro učiva.',
 steps:[{time:'5 min',do:'Nakreslite na tabuľu mláku a opýtajte sa.',say:'Včera tu bola mláka, dnes tu nie je. Kam sa podela voda?',check:'Nechajte zaznieť viac nápadov, zatiaľ žiadny neopravujte.'},
  {time:'15 min',do:'Na tabuli odkrývajte kolobeh krok za krokom.',say:'Čo si myslíte, že sa stane s parou vysoko nad zemou?',check:'Pred každým krokom nechajte žiakov tipovať.'},
  {time:'15 min',do:'Žiaci vo dvojiciach vyplnia pracovný list.',check:'Obíďte triedu a sledujte, či nezamieňajú vyparovanie a kondenzáciu.'},
  {time:'10 min',do:'Spoločná kontrola a vysvetlenie vlastnými slovami.',check:'Každá dvojica povie kolobeh tromi vetami.'}],
 traps:[['Oblaky sú z vodnej pary.','Vodná para je neviditeľná. Oblaky tvoria drobné kvapôčky a ľadové kryštáliky.'],['Biely „dym“ nad hrncom je para.','Vidíme už kvapôčky. Samotná para je priehľadná.'],['Voda sa vyparuje, až keď vrie.','Vyparuje sa aj pri nižšej teplote, preto zmizne aj mláka.']],
 qa:[['Prečo dážď nie je slaný, keď sa voda odparuje z mora?','Soľ sa neodparuje, zostáva v mori. Do vzduchu stúpa len voda.'],['Prečo oblaky nespadnú?','Kvapôčky sú veľmi malé a drží ich stúpajúci vzduch. Padajú, až keď sa spoja do väčších kvapiek.']]};
TOPICS.morava.guide={primer:'Veľká Morava bola slovanská ríša v 9. storočí, rozprestierala sa aj na časti dnešného Slovenska. Jej vládcovia lavírovali medzi Franskou ríšou a Byzanciou. Najtrvalejším odkazom je misia Konštantína a Metoda, ktorá priniesla písmo a bohoslužby v zrozumiteľnom jazyku.',
 steps:[{time:'5 min',do:'Spýtajte sa na sviatok 5. júla.',say:'Prečo máme 5. júla voľno a kto sú Cyril a Metod?',check:'Zapíšte nápady, vrátite sa k nim na konci.'},
  {time:'15 min',do:'Odkrývajte časovú os a pri každej udalosti sa pristavte.',say:'Čo sa mohlo stať potom a prečo?',check:'Žiaci hľadajú súvislosti medzi udalosťami.'},
  {time:'15 min',do:'Žiaci doplnia pracovný list.',check:'Sledujte, či správne radia udalosti.'},
  {time:'10 min',do:'Diskusia o príčinách zániku.',check:'Každý žiak uvedie jednu vonkajšiu a jednu vnútornú príčinu.'}],
 traps:[['Konštantín a Cyril sú dvaja ľudia.','Je to ten istý človek. Meno Cyril prijal ako mních krátko pred smrťou.'],['Bratia priniesli cyriliku.','Konštantín zostavil hlaholiku. Cyrilika vznikla až neskôr.'],['Veľká Morava bola dnešné Slovensko.','Zahŕňala najmä dnešnú Moravu a časť Slovenska a jej rozsah sa menil.']],
 qa:[['Prečo Rastislav hľadal učiteľov v Byzancii?','Chcel vzdelávanie v jazyku ľudu a menší vplyv franských kňazov.'],['Je príbeh o Svätoplukových prútoch pravdivý?','Je to povesť. Učí o jednote, ale nie je doloženou udalosťou.']]};
TOPICS.bunka.guide={primer:'Bunka je základná stavebná jednotka organizmov. Rastlinné aj živočíšne bunky majú jadro, membránu a mitochondrie. Rastlinná má navyše bunkovú stenu a chloroplasty, preto drží tvar a vie si tvoriť živiny fotosyntézou.',
 steps:[{time:'5 min',do:'Ukážte rastlinu a spýtajte sa.',say:'Rastlina nemá kosti. Čo ju teda drží?',check:'Hľadajte nápady, odpoveď príde v diagrame.'},
  {time:'15 min',do:'Prejdite obe bunky a pomenujte časti.',say:'Čo majú obe bunky rovnaké a čo má len jedna z nich?',check:'Žiaci ukazujú časti na obrázku.'},
  {time:'15 min',do:'Pozorovanie alebo obrázky a pracovný list.',check:'Sledujte, či nezamieňajú stenu a membránu.'},
  {time:'10 min',do:'Opakovanie kartičkami vo dvojiciach.',check:'Každý vysvetlí rozdiel medzi bunkami.'}],
 traps:[['Rastlinné bunky nemajú mitochondrie.','Majú ich. Chloroplasty ich nenahrádzajú.'],['Bunková stena a membrána sú to isté.','Rastlinná bunka má obe. Stena je pevná a je vonku, membrána je tenká a je pod ňou.'],['Bunka je plochá.','Bunka je trojrozmerná, plochá je len na obrázku.']],
 qa:[['Prečo sú listy zelené?','Pre chlorofyl, zelené farbivo v chloroplastoch.'],['Dá sa bunka vidieť voľným okom?','Väčšina buniek nie, treba mikroskop.']]};
TOPICS.kolobeh.snd={'Zrážky':'burka','Vsakovanie':'kvapky','Odtok do mora':'more','Výpar z rastlín':'vietor'};TOPICS.kolobeh.forms.cycle.scene='water';TOPICS.kolobeh.forms.scene=TOPICS.kolobeh.forms.cycle;
{const at={'Vyparovanie':[75,47],'Výpar z rastlín':[37,56],'Kondenzácia':[55,10],'Zrážky':[17,42],'Vsakovanie':[20,87],'Odtok do mora':[50,74]};TOPICS.kolobeh.forms.cycle.steps.forEach(x=>{x.at=at[x.t]})}
TOPICS.morava.forms.timeline.scene='morava';TOPICS.bunka.forms.venn.scene='cells';

/* ---------- stav ---------- */
const S={key:'kolobeh',topic:TOPICS.kolobeh,form:'cycle',level:2,hide:false,goal:'vyklad',prog:'v2023',busy:null};
const recOf=t=>S.goal==='opakovanie'||S.goal==='fixacia'?'cards':S.goal==='aktivacia'?'vvn':t.rec||KIND[t.kind]?.f||'mind';
const norm=i=>typeof i==='string'?{t:i}:i;
const vis=(i,lv)=>{const l=norm(i).l||1;return lv===4?l<=1:l<=lv};
const txt=(i,lv)=>{i=norm(i);return lv===4?(i.e||i.t):i.t};

/* ---------- niť ---------- */
function threads(host,links,o={}){
 let svg=host.querySelector(':scope>.threads');
 if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','threads');svg.setAttribute('aria-hidden','true');host.prepend(svg)}
 const H=host.getBoundingClientRect();if(!H.width)return;const k=host.offsetWidth/H.width||1,sc=r=>({left:r.left*k,top:r.top*k,width:r.width*k,height:r.height*k}),hr=sc(H);
 let out='';
 for(const[a,b,mode,color]of links){const hue=color?` style="stroke:${color}"`:'';
  if(!a||!b||a.classList.contains('veil')||b.classList.contains('veil'))continue;
  const A=sc(a.getBoundingClientRect()),B=sc(b.getBoundingClientRect());
  const ax=A.left-hr.left,ay=A.top-hr.top,bx=B.left-hr.left,by=B.top-hr.top;
  const ac=[ax+A.width/2,ay+A.height/2],bc=[bx+B.width/2,by+B.height/2];
  const dx=bc[0]-ac[0],dy=bc[1]-ac[1];let p,q,c1,c2;
  if(mode==='h'||(mode!=='v'&&Math.abs(dx)/Math.max(1,A.width+B.width)>Math.abs(dy)/Math.max(1,A.height+B.height))){
   const s=Math.sign(dx)||1;p=[ac[0]+s*A.width/2,ac[1]];q=[bc[0]-s*B.width/2,bc[1]];const k=(q[0]-p[0])*.5;c1=[p[0]+k,p[1]];c2=[q[0]-k,q[1]];
  }else{
   const s=Math.sign(dy)||1;p=[ac[0],ac[1]+s*A.height/2];q=[bc[0],bc[1]-s*B.height/2];const k=(q[1]-p[1])*.5;c1=[p[0],p[1]+k];c2=[q[0],q[1]-k];
  }
  if(mode==='arc'){const hit=(c,r,t)=>{const vx=t[0]-c[0],vy=t[1]-c[1],k=Math.min((r.width/2+6)/Math.abs(vx||1e-6),(r.height/2+6)/Math.abs(vy||1e-6));return[c[0]+vx*k,c[1]+vy*k]};p=hit(ac,A,bc);q=hit(bc,B,ac);const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],cx=hr.width/2,cy=hr.height/2,ox=m[0]-cx,oy=m[1]-cy,L=Math.hypot(ox,oy)||1,f=Math.min(46,Math.hypot(q[0]-p[0],q[1]-p[1])*.3);c1=c2=[m[0]+ox/L*f,m[1]+oy/L*f]}
  const d=`M${p[0].toFixed(1)} ${p[1].toFixed(1)}C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  out+=`<path class="t1"${hue} pathLength="1" d="${d}"/><path class="t2" d="${d}"/>`;
  if(o.arrow||mode==='arc'){const ang=Math.atan2(q[1]-c2[1],q[0]-c2[0]),s=9;const pt=(r,t)=>`${(q[0]+Math.cos(ang+t)*r).toFixed(1)},${(q[1]+Math.sin(ang+t)*r).toFixed(1)}`;out+=`<polygon class="ah"${color?` style="fill:${color}"`:''} points="${pt(0,0)} ${pt(-s*1.3,.5)} ${pt(-s*1.3,-.5)}"/>`}
 }
 svg.innerHTML=out;
}
function linked(host,get,o){const draw=()=>threads(host,get(),o);host._draw=draw;let f;const ro=new ResizeObserver(()=>{cancelAnimationFrame(f);f=requestAnimationFrame(draw)});ro.observe(host);host._ro=ro;document.fonts?.ready.then(draw);return host}

/* ---------- uzly ---------- */
const W=i=>`var(--w${i%6+1})`;
function node(item,ctx,cls='',hue){
 item=norm(item);const lv=ctx.level,detail=lv>=2&&lv<4&&item.d&&!(ctx.hide&&ctx.sheet);
 const n=el('div',{class:'n '+cls,'data-k':item.t});if(hue!=null)n.style.setProperty('--c',W(hue));
 if(item.ic&&(lv===4||ctx.icons!==false))n.append(ic(item.ic));
 n.append(el('div',{class:'tx'},detail?el('b',{},txt(item,lv)):txt(item,lv),detail?el('small',{},item.d):null));
 if(ctx.hide&&!cls.includes('keep')){n.classList.add('hid');n.dataset.word=txt(item,lv);if(!ctx.sheet){n.tabIndex=0;n.setAttribute('role','button');n.setAttribute('aria-label','Odkryť skrytý pojem');const open=()=>{n.classList.remove('hid');n.removeAttribute('role');n.tabIndex=-1};n.addEventListener('click',open);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})}}
 return n;
}
/* ---------- animovaná scéna od AI ---------- */
const SVG_TAGS=new Set(['style','svg','g','path','circle','ellipse','rect','line','polyline','polygon','defs','lineargradient','radialgradient','stop','animate','animatetransform','animatemotion','mpath','clippath','pattern','filter','fegaussianblur','feblend','feflood','fecolormatrix','fecomposite','feoffset','femerge','femergenode']);
const SVG_ATTR=/^(d|cx|cy|r|rx|ry|x|y|x1|x2|y1|y2|width|height|points|fill|fill-opacity|fill-rule|stroke|stroke-width|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-dasharray|stroke-dashoffset|opacity|transform|viewbox|id|offset|stop-color|stop-opacity|gradientunits|gradienttransform|patternunits|patterntransform|patterncontentunits|attributename|attributetype|values|from|to|by|dur|begin|end|repeatcount|keytimes|keysplines|calcmode|type|path|rotate|additive|accumulate|clip-path|href|xlink:href|xmlns|fx|fy|spreadmethod|pathlength|class|style|transform-origin|transform-box|filter|filterunits|color-interpolation-filters|stddeviation|in|in2|mode|result|flood-color|flood-opacity|operator|k1|k2|k3|k4|dx|dy|clip-rule|mask)$/i;
const CSS_PROP=/^(animation(-[a-z-]+)?|transform(-origin|-box)?|opacity|fill(-opacity)?|stroke(-[a-z-]+)?|offset-(path|distance|rotate)|visibility)$/;
const cleanDecl=t=>t.split(';').map(d=>d.trim()).filter(d=>{const k=d.split(':')[0].trim().toLowerCase();return CSS_PROP.test(k)&&!/url\(|expression|javascript|@import|behavior/i.test(d)}).join(';');
function cleanCss(css,scope){let out='';const re=/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}|([^{}@]+)\{([^{}]*)\}/g;let m;
 while((m=re.exec(css))){if(m[1]){const body=m[2].replace(/([^{}]+)\{([^{}]*)\}/g,(_,k,d)=>/^[\s\d%,fromto.]+$/i.test(k)?`${k}{${cleanDecl(d)}}`:'');out+=`@keyframes ${m[1]}{${body}}`}
  else{const sel=m[3].split(',').map(x=>x.trim()).filter(x=>/^[\w.#\s>:-]+$/.test(x)&&!/^(html|body|:root)/i.test(x)).map(x=>`#${scope} ${x}`).join(',');const d=cleanDecl(m[4]);if(sel&&d)out+=`${sel}{${d}}`}}
 return out}
/* jedinečné id v každej kópii SVG: rovnaké id v skrytej kópii (úvod) rozbije prechody farieb */
let UID=0;function uniqIds(str,keep){const n='u'+(++UID)+'_',ids=new Set();String(str).replace(/\sid="([^"]+)"/g,(m,i)=>{if(i!==keep)ids.add(i)});if(!ids.size)return str;
 return String(str).replace(/(\sid=")([^"]+)"/g,(m,a,i)=>ids.has(i)?a+n+i+'"':m).replace(/url\(#([^)]+)\)/g,(m,i)=>ids.has(i)?'url(#'+n+i+')':m).replace(/(href=")#([^"]+)"/g,(m,a,i)=>ids.has(i)?a+'#'+n+i+'"':m)}
function cleanSvg(str){
 try{const doc=new DOMParser().parseFromString(String(str),'image/svg+xml'),root=doc.documentElement;
  if(root.nodeName.toLowerCase()!=='svg'||doc.getElementsByTagName('parsererror').length)return null;
  const scope='sc'+Math.random().toString(36).slice(2,8);
  const walk=n=>{for(const k of [...n.childNodes]){if(k.nodeType!==1){k.remove();continue}
   if(k.nodeName.toLowerCase()==='style'){const css=cleanCss(k.textContent||'',scope);k.replaceChildren();if(css)k.textContent=css;else k.remove();continue}
   if(!SVG_TAGS.has(k.nodeName.toLowerCase())){k.remove();continue}
   for(const a of [...k.attributes]){const v=a.value;if(a.name==='style'){const d=cleanDecl(v);d?k.setAttribute('style',d):k.removeAttribute('style');continue}if(!SVG_ATTR.test(a.name)||/javascript|data:|url\((?!\s*#)/i.test(v)||(/href$/i.test(a.name)&&!v.startsWith('#')))k.removeAttribute(a.name)}
   walk(k)}};
  for(const a of [...root.attributes])if(!/^(viewbox|xmlns|preserveaspectratio)$/i.test(a.name))root.removeAttribute(a.name);
  walk(root);root.setAttribute('viewBox','0 0 1200 640');root.setAttribute('preserveAspectRatio','xMidYMid meet');root.setAttribute('aria-hidden','true');root.setAttribute('id',scope);
  return uniqIds(root.outerHTML,scope)}catch{return null}}
function motionBtn(sc){
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const b=el('button',{class:'motion noprint',type:'button'});
 const set=on=>{sc.classList.toggle('paused',!on);sc.querySelectorAll(':scope>svg').forEach(s=>{try{on?s.unpauseAnimations():s.pauseAnimations()}catch{}});b.textContent=on?'Pozastaviť animáciu':'Spustiť animáciu';b.setAttribute('aria-pressed',String(on))};
 b.onclick=()=>set(sc.classList.contains('paused'));sc.append(b);requestAnimationFrame(()=>set(!still))}
function pinLayout(sc){
 const lay=()=>{const W=sc.clientWidth,H=sc.clientHeight;if(!W)return;
  const pins=[...sc.querySelectorAll(':scope>.pin')].filter(p=>!p.classList.contains('veil'));
  const B=pins.map(p=>{const w=p.offsetWidth,h=p.offsetHeight,ax=+p.dataset.x/100*W,ay=+p.dataset.y/100*H;return{p,w,h,ax,ay,x:ax,y:ay}});
  const clamp=b=>{b.x=Math.min(W-b.w/2-4,Math.max(b.w/2+4,b.x));b.y=Math.min(H-b.h/2-4,Math.max(b.h/2+4,b.y))};
  B.forEach(clamp);
  for(let it=0;it<120;it++){let moved=false;
   for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],ox=(a.w+b.w)/2+8-Math.abs(a.x-b.x),oy=(a.h+b.h)/2+6-Math.abs(a.y-b.y);
    if(ox>0&&oy>0){moved=true;if(oy<=ox*1.6){const s=(a.y<=b.y?-1:1)*oy/2;a.y+=s;b.y-=s}else{const s=(a.x<=b.x?-1:1)*ox/2;a.x+=s;b.x-=s}clamp(a);clamp(b)}}
   if(!moved)break}
  let svg=sc.querySelector(':scope>svg.leaders');if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','leaders');svg.setAttribute('aria-hidden','true');sc.append(svg)}
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);let out='';
  B.forEach(b=>{b.p.style.left=b.x+'px';b.p.style.top=b.y+'px';if(Math.hypot(b.x-b.ax,b.y-b.ay)>b.h*.6){const c=getComputedStyle(b.p).getPropertyValue('--c');out+=`<line x1="${b.ax.toFixed(1)}" y1="${b.ay.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="${b.ax.toFixed(1)}" y1="${b.ay.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" style="stroke:${c}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${b.ax.toFixed(1)}" cy="${b.ay.toFixed(1)}" r="6" fill="#fff"/><circle cx="${b.ax.toFixed(1)}" cy="${b.ay.toFixed(1)}" r="4" style="fill:${c}"/>`}});
  svg.innerHTML=out};
 sc._lay=lay;let f;new ResizeObserver(()=>{cancelAnimationFrame(f);f=requestAnimationFrame(lay)}).observe(sc);document.fonts?.ready.then(lay);
}
function aiScene(d,c){const lv=c.level,pts=d.points.filter(x=>vis(x,lv)),svg=cleanSvg(d.svg);
 const sc=el('div',{class:'scene ai'});if(svg)sc.innerHTML=svg;else sc.append(el('p',{class:'warn'},'Obrázok sa nepodarilo zobraziť.'));
 const ns=pts.map((x,i)=>{const n=node(x,c,'',i);n.dataset.no=i+1;const lab=el('span',{},c.hide?(c.sheet?'':'?'):norm(x).t),pin=el('button',{class:'pin',type:'button','data-x':x.x,'data-y':x.y,style:`left:${x.x}%;top:${x.y}%;--c:${W(i)}`,'aria-label':'Časť '+(i+1),onclick:()=>{if(n.classList.contains('hid'))n.click()}},el('i',{},i+1),lab);n._pin=pin;if(c.hide)n.addEventListener('click',()=>{lab.textContent=norm(x).t;sc._lay?.()});sc.append(pin);return n});
 pinLayout(sc);motionBtn(sc);
 if(d.credit)sc.append(el('small',{class:'credit'},d.credit));
 return el('div',{class:'dg scenewrap side'},sc,el('div',{class:'strip'},ns))}

/* ---------- čítanie nahlas (materská škola) ---------- */
const SPEECH={on:true,v:null,loaded:false};
try{SPEECH.on=localStorage.getItem('klbko-hlas')!=='0'}catch(e){}
const canSpeak=()=>typeof window!=='undefined'&&('Audio' in window||'speechSynthesis' in window);
function pickVoice(){try{const vs=speechSynthesis.getVoices();if(!vs.length)return;SPEECH.loaded=true;SPEECH.v=vs.find(v=>/^sk/i.test(v.lang))||vs.find(v=>/^cs/i.test(v.lang))||null}catch(e){}}
if(canSpeak()){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}}
function sayLocal(t){if(!('speechSynthesis' in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t));u.lang=SPEECH.v?.lang||'sk-SK';if(SPEECH.v)u.voice=SPEECH.v;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
// Prednostne nahrávka zo servera (externý slovenský hlas), inak hlas prehliadača.
function say(t,force){if((!SPEECH.on&&!force)||!t)return;track('voice');t=String(t).replace(/\s+/g,' ').trim().slice(0,200);
 try{SPEECH.audio?.pause()}catch(e){}try{speechSynthesis?.cancel()}catch(e){}
 if(SPEECH.ext===false){sayLocal(t);return}
 const a=new Audio('/api/hlas?t='+encodeURIComponent(t));SPEECH.audio=a;let done=false;
 const fb=()=>{if(done)return;done=true;if(SPEECH.ext!==true)SPEECH.ext=false;if(SPEECH.audio===a)sayLocal(t)};
 a.addEventListener('error',fb);a.addEventListener('playing',()=>{done=true;SPEECH.ext=true});
 a.play().catch(fb)}
const isMS=()=>!!S.topic&&+S.topic.grade===0;
document.addEventListener('click',e=>{if(!isMS())return;const t=e.target.closest?.('[data-say],.pin,.n[data-k],.card');if(!t||t.closest('.sheet')||t.classList.contains('hid'))return;
 const txt=t.dataset.say||(t.classList.contains('card')?t.querySelector('span')?.textContent:t.classList.contains('pin')?t.querySelector('span')?.textContent:(t.querySelector('b')||t.querySelector('.tx'))?.textContent);if(!txt)return;
 // materská škola: najprv zvuk (ak ho téma má), potom slovo
 const id=SND.on&&(sndFor(txt)||sndFor(t.dataset.k));if(id){const d=sndPlay(id);t.classList.add('playing');setTimeout(()=>t.classList.remove('playing'),d*1000);if(SPEECH.on)setTimeout(()=>say(txt),d*1000+150)}else if(SPEECH.on)say(txt)});
function findGame(root,btn,msg){const all=[...root.querySelectorAll('.pic')];if(all.length<2)return;
 if(root._game){say('Nájdi: '+root._game.cur.dataset.say);return}
 const left=all.slice().sort(()=>Math.random()-.5);const g={cur:null};root._game=g;btn.lastChild.textContent='Zopakuj slovo';
 const stop=()=>{root.removeEventListener('click',onClick,true);root._game=null;btn.lastChild.textContent='Hra: nájdi obrázok'};
 const next=()=>{if(!left.length){msg.textContent='Výborne, našli ste všetky obrázky!';say('Výborne! Našli ste všetky obrázky.');stop();return}g.cur=left.pop();msg.textContent='Počúvajte a nájdite obrázok.';setTimeout(()=>say('Nájdi: '+g.cur.dataset.say),120)};
 const onClick=e=>{const b=e.target.closest('.pic');if(!b)return;e.stopPropagation();e.preventDefault();
  if(b===g.cur){b.classList.add('ok');msg.textContent='Áno, '+b.dataset.say+'!';say('Áno! '+b.dataset.say);setTimeout(()=>{b.classList.remove('ok');next()},1500)}
  else{b.classList.add('no');msg.textContent='Skúste ešte raz.';say('Skús ešte raz.');setTimeout(()=>b.classList.remove('no'),500)}};
 root.addEventListener('click',onClick,true);next()}
/* ==== ZVUK START ==== */
/* ---------- zvuky: hudobné nástroje, príroda a hudobné ukážky ---------- */
// Zdroj sa vkladá do public/studio.js medzi značky zvukov (scripts/vloz_sim.mjs).
// Nástroje sú krátke nahrávky tónov zo sady MusyngKite (Gleitz, midi-js-soundfonts, CC BY-SA 3.0) v public/zvuky,
// iné výšky sa dopočítajú zrýchlením alebo spomalením nahrávky. Bicie, prírodu a signály skladá prehliadač (Web Audio).
// Téma pridá zvuky poľom snd: { 'Popiska': 'id zvuku' }. Ťuknutím na popisku, uzol alebo obrázok sa zvuk prehrá.
const SND={on:true,ctx:null,out:null,buf:{},live:new Set(),seq:0};
try{SND.on=localStorage.getItem('klbko-zvuk')!=='0'}catch(e){}
const midiOf=n=>{if(typeof n==='number')return n;const m=/^([A-G])(b|#)?(-?\d)$/.exec(n);return 12*(+m[3]+1)+'C D EF G A B'.indexOf(m[1])+(m[2]==='b'?-1:m[2]==='#'?1:0)};
const hzOf=m=>440*2**((midiOf(m)-69)/12);
// nástroj: súbor sady a tóny, ktoré sú nahraté (ostatné sa dopočítajú z najbližšieho)
const INST={
 klavir:['acoustic_grand_piano','C3 C4 C5'],husle:['violin','A4 E5'],violoncelo:['cello','C3 G3'],kontrabas:['contrabass','E2 A2'],
 flauta:['flute','C5 G5'],zobcova:['recorder','C5 G5'],hoboj:['oboe','A4 E5'],klarinet:['clarinet','D4 A4'],fagot:['bassoon','C3 G3'],
 lesnyroh:['french_horn','C4 G4'],trubka:['trumpet','G4 C5'],pozauna:['trombone','C3 G3'],tuba:['tuba','C2 G2'],tympany:['timpani','F2 C3'],
 harfa:['orchestral_harp','C4 C5'],gitara:['acoustic_guitar_nylon','G3 C4'],xylofon:['xylophone','C5 G5'],zvonkohra:['glockenspiel','C6'],
 metalofon:['vibraphone','C5'],zvoncek:['tinkle_bell','C5'],zvony:['tubular_bells','C5'],gajdy:['bagpipe','D4 A4'],cimbal:['dulcimer','C4 C5'],
 heligonka:['accordion','C4 G4'],piscala:['whistle','C5 G5'],fujara:['shakuhachi','A3 E4'],drievka:['woodblock','C5'],vtak:['bird_tweet','C5 G5'],
 telefon:['telephone_ring','C5'],more:['seashore','C4'],tom:['melodic_tom','C3'],marimba:['marimba','C4']};
function sndCtx(){if(!SND.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;SND.ctx=new C();const comp=SND.ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;SND.out=SND.ctx.createGain();SND.out.gain.value=.9;SND.out.connect(comp).connect(SND.ctx.destination);sndBuf('woodblock-C5')}
 if(SND.ctx.state==='suspended')SND.ctx.resume();return SND.ctx}
function sndBuf(file){if(!SND.buf[file])SND.buf[file]=fetch('/zvuky/'+file+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>SND.ctx.decodeAudioData(a,ok,no))).catch(()=>{delete SND.buf[file];return null});return SND.buf[file]}
function sndKeep(n){SND.live.add(n);n.onended=()=>SND.live.delete(n);return n}
function sndStop(){SND.seq++;for(const n of SND.live){try{n.stop()}catch(e){}}SND.live.clear()}
// jeden tón nástroja v čase t (sekundy podľa hodín zvuku), dur = dĺžka, vol = hlasitosť 0–1
function rootOf(name,m){return INST[name][1].split(' ').reduce((a,b)=>Math.abs(midiOf(b)-m)<Math.abs(midiOf(a)-m)?b:a)}
async function sndNoteAt(name,note,t,dur=.6,vol=.8){const c=sndCtx();if(!c||!INST[name])return;const m=midiOf(note),root=rootOf(name,m),seq=SND.seq;
 const b=await sndBuf(INST[name][0]+'-'+root);if(!b||seq!==SND.seq)return;t=Math.max(t,c.currentTime);
 const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=2**((m-midiOf(root))/12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.setValueAtTime(vol,t+dur);g.gain.exponentialRampToValueAtTime(.001,t+dur+.35);
 s.connect(g).connect(SND.out);s.start(t);s.stop(t+dur+.4);sndKeep(s)}
const sndNote=(name,note,at=0,dur=.6,vol=.8)=>{const c=sndCtx();if(c)sndNoteAt(name,note,c.currentTime+at,dur,vol)};
// melódia: [[tón alebo null (pauza), dĺžka v dobách, hlasitosť?], …]; nahrávky sa najprv načítajú, potom zaznie celá naraz. Vráti dĺžku v s.
function sndMelody(name,notes,bpm=100,vol=.8){const c=sndCtx();if(!c||!INST[name])return 0;const b=60/bpm,total=notes.reduce((a,n)=>a+n[1]*b,0),seq=SND.seq;
 const roots=[...new Set(notes.filter(n=>n[0]!=null).map(n=>rootOf(name,midiOf(n[0]))))];
 Promise.all(roots.map(r=>sndBuf(INST[name][0]+'-'+r))).then(()=>{if(seq!==SND.seq)return;let t=c.currentTime+.04;for(const [n,d,v] of notes){if(n!=null)sndNoteAt(name,n,t,Math.max(.12,d*b*.92),v??vol);t+=d*b}});
 return total+.3}
// šum na syntézu (dážď, vietor, bicie)
function noiseBuf(c,sec=2){const k=c.sampleRate*sec,b=c.createBuffer(1,k,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<k;i++)d[i]=Math.random()*2-1;return b}
function sndNoise(c,t,dur,{type='bandpass',f=1000,q=1,vol=.5,a=.005,r=.1,f2}={}){const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=SND.nb||(SND.nb=noiseBuf(c));s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur);s.connect(fl).connect(g).connect(SND.out);s.start(t);s.stop(t+dur+.05);sndKeep(s);return g}
function sndTone(c,t,dur,{f=440,f2,type='sine',vol=.3,a=.01,r=.08,vib=0}={}){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+dur+.05);sndKeep(l)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g).connect(SND.out);o.start(t);o.stop(t+dur+.05);sndKeep(o)}
// bicie zložené z tónov a šumu
const DRUM={
 bubon:(c,t,v=1)=>{sndTone(c,t,.45,{f:120,f2:48,vol:.9*v,a:.003,r:.4});sndNoise(c,t,.06,{type:'lowpass',f:900,vol:.25*v,r:.05})},
 maly:(c,t,v=1)=>{sndTone(c,t,.15,{f:220,f2:160,vol:.35*v,a:.002,r:.12});sndNoise(c,t,.18,{type:'highpass',f:1500,vol:.45*v,r:.16})},
 triangel:(c,t,v=1)=>{[1,2.76,5.4,8.93].forEach((k,i)=>sndTone(c,t,2.2-i*.4,{f:1180*k,vol:.09*v/(i+1),a:.002,r:2-i*.4}))},
 tlesk:(c,t,v=1)=>{[0,.011,.024].forEach(d=>sndNoise(c,t+d,.03,{f:1300,q:1.2,vol:.7*v,a:.001,r:.025}));sndNoise(c,t+.03,.14,{f:1100,q:.9,vol:.25*v,r:.13})},
 tamburina:(c,t,v=1)=>{for(let i=0;i<5;i++)sndNoise(c,t+i*.018,.09,{type:'highpass',f:6500,vol:.32*v,a:.001,r:.08});sndTone(c,t,.08,{f:300,vol:.12*v,r:.07})},
 drievka:(c,t,v=1)=>sndNoteAt('drievka','C5',t,.12,.9*v),
 klik:(c,t,v=1)=>sndTone(c,t,.035,{f:1800,vol:.25*v,a:.001,r:.03}),
 klik1:(c,t,v=1)=>sndTone(c,t,.04,{f:2600,vol:.35*v,a:.001,r:.035})};
// zvuky prírody a okolia (zjednodušené napodobnenie)
const FX={
 dazd:(c,t)=>{sndNoise(c,t,4,{type:'highpass',f:2500,vol:.22,a:.6,r:.8});sndNoise(c,t,4,{type:'lowpass',f:700,vol:.12,a:.8,r:.8});for(let i=0;i<40;i++){const d=Math.random()*3.6;sndTone(c,t+d,.03,{f:1800+Math.random()*2400,f2:900,vol:.05,a:.001,r:.025})}return 4},
 burka:(c,t)=>{FX.dazd(c,t);sndNoise(c,t+.8,3.2,{type:'lowpass',f:140,vol:.9,a:.05,r:2.6,f2:60});sndNoise(c,t+.8,.25,{type:'lowpass',f:2000,vol:.4,a:.002,r:.2});return 4},
 kvapky:(c,t)=>{for(let i=0;i<8;i++){const d=i*.38+Math.random()*.1;sndTone(c,t+d,.09,{f:900+Math.random()*500,f2:2200,vol:.22,a:.002,r:.07})}return 3.2},
 potok:(c,t)=>{sndNoise(c,t,4,{f:900,q:.6,vol:.28,a:.6,r:.8});for(let i=0;i<30;i++)sndTone(c,t+Math.random()*3.6,.05,{f:500+Math.random()*700,f2:1400,vol:.05,a:.004,r:.04});return 4},
 vietor:(c,t)=>{const g=sndNoise(c,t,4,{f:420,q:3,vol:.4,a:1,r:1.2,f2:900});return 4},
 kukucka:(c,t)=>{for(const d of [0,.9]){sndTone(c,t+d,.24,{f:740,f2:700,vol:.32,a:.03,r:.1});sndTone(c,t+d+.3,.4,{f:600,f2:575,vol:.3,a:.03,r:.2})}return 1.8},
 sova:(c,t)=>{sndTone(c,t,.5,{f:390,f2:370,vol:.35,a:.08,r:.25,vib:[5,6]});sndTone(c,t+.85,.18,{f:380,vol:.25,a:.04,r:.1});sndTone(c,t+1.1,.75,{f:385,f2:350,vol:.32,a:.06,r:.4,vib:[5,6]});return 2},
 datel:(c,t)=>{for(let i=0;i<16;i++)DRUM.drievka(c,t+i*.055*(1+i*.02),.7-i*.025);return 1.4},
 vcela:(c,t)=>{const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(215,t);o.frequency.linearRampToValueAtTime(235,t+1.2);o.frequency.linearRampToValueAtTime(210,t+2.4);
  l.frequency.value=22;lg.gain.value=.05;l.connect(lg).connect(g.gain);f.type='bandpass';f.frequency.value=600;f.Q.value=1.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.4);g.gain.setValueAtTime(.16,t+2);g.gain.linearRampToValueAtTime(0,t+2.5);
  o.connect(f).connect(g).connect(SND.out);o.start(t);o.stop(t+2.6);l.start(t);l.stop(t+2.6);sndKeep(o);sndKeep(l);return 2.6},
 cvrcek:(c,t)=>{for(let k=0;k<5;k++)for(let i=0;i<3;i++)sndTone(c,t+k*.42+i*.045,.03,{f:4300,vol:.12,a:.003,r:.02});return 2.2},
 hasici:(c,t)=>{for(let i=0;i<4;i++){sndTone(c,t+i*.9,.45,{f:440,type:'triangle',vol:.22,a:.02,r:.03});sndTone(c,t+i*.9+.45,.45,{f:587,type:'triangle',vol:.22,a:.02,r:.03})}return 3.6},
 sanitka:(c,t)=>{for(let i=0;i<3;i++){sndTone(c,t+i*1.2,.6,{f:650,f2:1300,type:'triangle',vol:.2,a:.03,r:.02});sndTone(c,t+i*1.2+.6,.6,{f:1300,f2:650,type:'triangle',vol:.2,a:.02,r:.04})}return 3.6},
 policia:(c,t)=>{for(let i=0;i<9;i++)sndTone(c,t+i*.36,.36,{f:700,f2:1500,type:'triangle',vol:.18,a:.01,r:.03});return 3.3},
 auto:(c,t)=>{for(const d of [0,.42]){sndTone(c,t+d,.3,{f:415,type:'square',vol:.07,a:.01,r:.03});sndTone(c,t+d,.3,{f:523,type:'square',vol:.07,a:.01,r:.03})}return .8},
 motor:(c,t)=>{const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(45,t);o.frequency.linearRampToValueAtTime(90,t+1.6);o.frequency.linearRampToValueAtTime(70,t+2.4);f.type='lowpass';f.frequency.value=500;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.3);g.gain.setValueAtTime(.35,t+2.1);g.gain.linearRampToValueAtTime(0,t+2.5);o.connect(f).connect(g).connect(SND.out);o.start(t);o.stop(t+2.6);sndKeep(o);return 2.5},
 budik:(c,t)=>{for(let k=0;k<3;k++)for(let i=0;i<4;i++)sndTone(c,t+k*.8+i*.1,.06,{f:2100,type:'square',vol:.06,a:.002,r:.01});return 2.4},
 hodiny:(c,t)=>{for(let i=0;i<4;i++){sndTone(c,t+i,.03,{f:2400,vol:.25,a:.001,r:.02});sndTone(c,t+i+.5,.03,{f:1700,vol:.25,a:.001,r:.02})}return 4},
 zvoncekdvere:(c,t)=>sndMelody('metalofon',[['E5',1],['C5',2]],100),
 kefka:(c,t)=>{for(let i=0;i<8;i++)sndNoise(c,t+i*.22,.18,{type:'highpass',f:3000,f2:5000,vol:.18,a:.03,r:.08});return 1.8},
 voda:(c,t)=>{sndNoise(c,t,3,{f:1400,q:.5,vol:.3,a:.3,r:.5});for(let i=0;i<20;i++)sndTone(c,t+Math.random()*2.6,.04,{f:700+Math.random()*900,f2:1800,vol:.06,a:.003,r:.03});return 3},
 kroky:(c,t)=>{for(let i=0;i<6;i++)sndNoise(c,t+i*.45,.12,{type:'lowpass',f:500,vol:.6,a:.004,r:.1});return 2.7},
 lopta:(c,t)=>{let d=0;for(let i=0,h=.55;i<6;i++,h*=.68){sndTone(c,t+d,.08,{f:150,f2:70,vol:.6*h/.55,a:.002,r:.07});d+=h*.9}return d+.2},
 hojdacka:(c,t)=>{for(let i=0;i<3;i++){sndTone(c,t+i*1.1,.35,{f:900,f2:1100,type:'triangle',vol:.06,a:.05,r:.15});sndTone(c,t+i*1.1+.55,.35,{f:1050,f2:850,type:'triangle',vol:.06,a:.05,r:.15})}return 3.3},
 mlyn:(c,t)=>{for(let i=0;i<8;i++){sndNoise(c,t+i*.4,.3,{type:'lowpass',f:300,vol:.45,a:.05,r:.2});DRUM.drievka(c,t+i*.4+.2,.3)}return 3.3},
 piecka:(c,t)=>{sndNoise(c,t,2.5,{type:'lowpass',f:900,vol:.18,a:.3,r:.5});for(let i=0;i<14;i++)sndNoise(c,t+Math.random()*2.3,.02,{type:'highpass',f:2500,vol:.3,a:.001,r:.015});return 2.6}};
// krátke ukážky nástrojov: melódia v rozsahu nástroja
const MOTIF={vys:[[0,.5],[4,.5],[7,.5],[12,1],[7,.5],[4,.5],[0,1.5]],str:[[0,1],[2,.5],[4,.5],[5,1],[7,2]],bas:[[0,1],[7,1],[5,1],[0,2]]};
const DEMO={klavir:['C4','vys',110],husle:['D5','str',84],violoncelo:['C3','str',76],kontrabas:['E2','bas',72],flauta:['C5','vys',104],zobcova:['C5','str',96],hoboj:['A4','str',88],
 klarinet:['D4','vys',100],fagot:['C3','bas',80],lesnyroh:['C4','str',80],trubka:['C5','vys',112],pozauna:['C3','str',84],tuba:['C2','bas',72],harfa:['C4','vys',120],gitara:['C4','vys',104],
 xylofon:['C5','vys',132],zvonkohra:['C6','vys',120],metalofon:['C5','vys',104],gajdy:['D4','str',96],cimbal:['C5','vys',128],heligonka:['C4','str',100],piscala:['C5','vys',112],fujara:['A3','str',66],marimba:['C4','vys',120]};
// výška tónu: rovnaký tón vysoko a nízko; sila: potichu, nahlas, crescendo; tempo
function sndDemo(id){const c=sndCtx();if(!c)return 0;sndStop();const t=c.currentTime+.06;
 if(id.startsWith('ono:')){say(id.slice(4),true);return 1.6}
 if(DEMO[id]){const [r,m,bpm]=DEMO[id];return sndMelody(id,MOTIF[m].map(([s,d])=>[midiOf(r)+s,d]),bpm)}
 if(DRUM[id]){const pat=id==='triangel'?[0,1.2]:id==='bubon'?[0,.5,1,1.25,1.5]:[0,.25,.5,1,1.25,1.5];pat.forEach(d=>DRUM[id](c,t+d));return 2.4}
 if(FX[id])return FX[id](c,t);
 if(id==='tympany')return sndMelody('tympany',[['C3',1],['G2',1],['C3',.5],['C3',.5],['G2',.5],['G2',.5],['C3',2]],120,.9)
 if(id==='zvony'){sndMelody('zvony',[['G4',1],['E4',1],['C4',2]],70);return 3.4}
 if(id==='vtak'){sndMelody('vtak',[['C5',.5],['G5',.5],['E5',.5],['C6',1]],120,.6);return 1.8}
 if(id==='telefon'||id==='more'){sndMelody(id,[[id==='more'?'C4':'C5',4]],90);return 3}
 if(id==='zvoncek'){sndMelody('zvoncek',[['C5',.5],['C5',.5],['C5',1]],120);return 1.8}
 if(id==='drievka'){[0,.5,1,1.5,1.75,2].forEach(d=>DRUM.drievka(c,t+d));return 2.4}
 // hudobné vlastnosti tónu
 const P='klavir',up=[0,2,4,5,7];
 const H={vysoky:()=>sndMelody('zvonkohra',up.map(s=>[84+s,.5]),110),nizky:()=>sndMelody('kontrabas',up.map(s=>[40+s,.75]),90),
  potichu:()=>sndMelody(P,up.map(s=>[60+s,.5,.12]),100),nahlas:()=>sndMelody(P,up.map(s=>[60+s,.5,1]),100),
  pp:()=>sndMelody(P,MOTIF.vys.map(([s,d])=>[60+s,d,.08]),100),ff:()=>sndMelody(P,MOTIF.vys.map(([s,d])=>[60+s,d,1]),100),
  cresc:()=>sndMelody(P,Array.from({length:12},(_,i)=>[60+[0,4,7,12][i%4],.5,.06+i*.08]),110),decresc:()=>sndMelody(P,Array.from({length:12},(_,i)=>[60+[12,7,4,0][i%4],.5,.94-i*.08]),110),
  pomaly:()=>sndMelody(P,up.map(s=>[60+s,1]),50),rychlo:()=>sndMelody(P,[...up,...up.slice(0,-1).reverse()].map(s=>[60+s,.5]),180),
  kratky:()=>{[0,.5,1,1.5].forEach(d=>DRUM.drievka(c,t+d));return 2},dlhy:()=>{DRUM.triangel(c,t);return 2.4},
  metronom:()=>{for(let i=0;i<8;i++)(i%4?DRUM.klik:DRUM.klik1)(c,t+i*60/96);return 8*60/96},
  cela:()=>rytm([[60,4]]),polova:()=>rytm([[60,2],[60,2]]),stvrtova:()=>rytm([[60,1],[60,1],[60,1],[60,1]]),osminova:()=>rytm(Array(8).fill([60,.5])),
  pomlcka:()=>rytm([[60,1],[null,1],[60,1],[null,1]]),takt:()=>{for(let i=0;i<8;i++)DRUM[i%4?'drievka':'bubon'](c,t+i*.6,i%4?.6:1);return 4.8},
  tlieskanie:()=>{[[0],[1],[2],[2.5],[3]].forEach(([d])=>DRUM.tlesk(c,t+d*.6));return 2.4},
  stupnica:()=>sndMelody(P,[0,2,4,5,7,9,11,12].map(s=>[60+s,.5]).concat([[72,1]]),110),durakord:()=>{sndMelody(P,[[60,1],[64,1],[67,1],[72,2]],140);return 2.6},
  molakord:()=>{sndMelody(P,[[57,1],[60,1],[64,1],[69,2]],140);return 2.6},
  sopran:()=>sndMelody('flauta',MOTIF.str.map(([s,d])=>[72+s,d]),90),bas:()=>sndMelody('violoncelo',MOTIF.str.map(([s,d])=>[48+s,d]),80)};
 function rytm(n){for(let i=0;i<4;i++)DRUM.klik(c,t+i*.6,.6);return sndMelody(P,n,100)}
 return H[id]?H[id]():0}
// Zvuk podľa popisky v téme
function sndFor(label,topic=S.topic){const m=topic?.snd;if(!m||!label)return null;const k=String(label).trim().toLowerCase();for(const [a,b] of Object.entries(m))if(a.toLowerCase()===k)return b;return null}
function labelOf(t){return t.dataset.say||t.dataset.k||(t.classList.contains('pin')||t.classList.contains('med')?t.querySelector('span')?.textContent:t.classList.contains('card')?null:t.querySelector('b')?.textContent)||''}
function sndPlay(id){if(!id)return 0;const d=sndDemo(id);track('zvuk');return d||1}
document.addEventListener('click',e=>{if(!SND.on||!S.topic?.snd||isMS())return;const t=e.target.closest?.('.pin,.n[data-k],.pic,.med,[data-snd]');if(!t||t.closest('.sheet')||t.classList.contains('hid'))return;
 const id=t.dataset.snd||sndFor(labelOf(t));if(id){sndPlay(id);t.classList.add('playing');setTimeout(()=>t.classList.remove('playing'),900)}});
function sndToggle(){const b=el('button',{type:'button',class:'linkbtn speak-tg',id:'sndTg','aria-pressed':String(SND.on),onclick:()=>{SND.on=!SND.on;try{localStorage.setItem('klbko-zvuk',SND.on?'1':'0')}catch(e){}if(!SND.on)sndStop();paintSnd()}},ic('sound',''),el('span',{},''));paintSnd(b);return b}
function paintSnd(b=document.getElementById('sndTg')){if(!b)return;b.setAttribute('aria-pressed',String(SND.on));b.lastChild.textContent=SND.on?'Zvuky: zapnuté (ťuknite na popisku s reproduktorom)':'Zvuky: vypnuté'}
// označí popisky so zvukom a pridá tlačidlo na prehratie všetkých zvukov po rade
function sndMark(root){if(!S.topic?.snd)return;const items=[...root.querySelectorAll('.pin,.n[data-k],.pic,.med')].filter(t=>!t.closest('.sheet')&&sndFor(labelOf(t)));items.forEach(t=>t.classList.add('has-snd'));
 const uniq=[];const seen=new Set();for(const t of items){const k=labelOf(t);if(!seen.has(k)&&(t.classList.contains('pin')||t.classList.contains('pic')||t.classList.contains('med')||!items.some(x=>x!==t&&labelOf(x)===k&&x.classList.contains('pin')))){seen.add(k);uniq.push(t)}}
 if(uniq.length<2)return null;let run=0;
 const b=el('button',{type:'button',class:'btn',onclick:async()=>{if(!SND.on){SND.on=true;paintSnd()}const my=++run;b.setAttribute('aria-pressed','true');
  for(const t of uniq){if(my!==run||!t.isConnected)break;t.classList.add('playing');t.scrollIntoView?.({block:'nearest',behavior:'smooth'});const d=sndPlay(sndFor(labelOf(t)));if(isMS())setTimeout(()=>{if(my===run)say(labelOf(t))},d*1000);await new Promise(r=>setTimeout(r,(d+(isMS()?1.6:.6))*1000));t.classList.remove('playing')}
  if(my===run)b.setAttribute('aria-pressed','false')}},ic('sound',''),el('span',{},'Vypočuť všetky po rade'));
 const stop=el('button',{type:'button',class:'linkbtn',onclick:()=>{run++;sndStop();b.setAttribute('aria-pressed','false');root.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'))}},'Stop');
 return el('div',{class:'sndbar'},b,stop)}

/* ==== ZVUK END ==== */
/* ==== SIM START ==== */
/* ---------- simulácie (podoba Simulácia) ---------- */
// Zdroj sa vkladá do public/studio.js medzi značky simulácie (scripts/vloz_sim.mjs). Každá simulácia je
// opísaná dátami: parametre (posuvníky, prepínače), výpočty, kresba a voliteľne hodiny, akcie a klikanie.
const nf=(x,d=2)=>{if(x==null||!isFinite(x))return'–';const k=10**d,r=Math.round(x*k)/k;return r.toLocaleString('sk-SK',{maximumFractionDigits:d,minimumFractionDigits:0}).replace(/ /g,' ')};
const nfx=(x,d)=>{const k=10**d;return(Math.round(x*k)/k).toLocaleString('sk-SK',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/ /g,' ')};
const clampN=(x,a,b)=>Math.min(b,Math.max(a,x));
const niceMax=x=>{if(x<=0)return 1;const e=10**Math.floor(Math.log10(x)),m=x/e;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*e};
const SV='font-family="Bricolage Grotesque,Segoe UI,sans-serif"';
const tx=(x,y,s,o={})=>`<text x="${x}" y="${y}" ${SV} font-size="${o.fs||14}" font-weight="${o.fw||600}" fill="${o.c||'#16214d'}" text-anchor="${o.a||'start'}"${o.extra||''}>${s}</text>`;
const arrowHead=(x,y,ang,c,s=10)=>{const p=(r,t)=>`${(x+Math.cos(ang+t)*r).toFixed(1)},${(y+Math.sin(ang+t)*r).toFixed(1)}`;return`<polygon points="${p(0,0)} ${p(-s,.45)} ${p(-s,-.45)}" fill="${c}"/>`};
const arrow=(x1,y1,x2,y2,c,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return'';return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${(x2-Math.cos(a)*8).toFixed(1)} ${(y2-Math.sin(a)*8).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`+arrowHead(x2,y2,a,c,12)};
// graf: os x a y s mriežkou, čiary a body
function plot(o){const{x,y,w,h,xr,yr}=o,X=v=>x+(v-xr[0])/(xr[1]-xr[0])*w,Y=v=>y+h-(v-yr[0])/(yr[1]-yr[0])*h;let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#c4cfe3"/>`;
 const tk=(r,n)=>{const st=niceMax((r[1]-r[0])/n),a=[];for(let v=Math.ceil(r[0]/st)*st;v<=r[1]+1e-9;v+=st)a.push(+v.toFixed(6));return a};
 for(const v of tk(xr,o.nx||5)){s+=`<path d="M${X(v)} ${y}V${y+h}" stroke="#e3eaf5"/>`+tx(X(v),y+h+15,nf(v,2),{fs:11,fw:500,a:'middle',c:'#55608a'})}
 for(const v of tk(yr,o.ny||4)){s+=`<path d="M${x} ${Y(v)}H${x+w}" stroke="#e3eaf5"/>`+tx(x-5,Y(v)+4,nf(v,2),{fs:11,fw:500,a:'end',c:'#55608a'})}
 if(xr[0]<0&&xr[1]>0)s+=`<path d="M${X(0)} ${y}V${y+h}" stroke="#55608a" stroke-width="1.5"/>`;if(yr[0]<0&&yr[1]>0)s+=`<path d="M${x} ${Y(0)}H${x+w}" stroke="#55608a" stroke-width="1.5"/>`;
 s+=`<defs><clipPath id="pc${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#pc${x}${y})">`;
 for(const l of o.lines||[])s+=`<polyline points="${l.p.map(([a,b])=>X(a).toFixed(1)+','+Y(b).toFixed(1)).join(' ')}" fill="none" stroke="${l.c}" stroke-width="${l.w||3}"${l.dash?' stroke-dasharray="7 6"':''} stroke-linejoin="round"/>`;
 for(const p of o.pts||[])s+=`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${p[3]||6}" fill="${p[2]}" stroke="#fff" stroke-width="2"/>`;
 s+='</g>';if(o.xl)s+=tx(x+w,y+h+30,o.xl,{fs:12,a:'end',c:'#55608a'});if(o.yl)s+=tx(x,y-8,o.yl,{fs:12,c:'#55608a'});return s}

const SIM={};
/* --- Ohmov zákon --- */
SIM.ohm={live:true,
 p:[{k:'U',n:'Napätie zdroja',s:'U',u:'V',min:0,max:12,step:.5,v:6},{k:'R',n:'Odpor rezistora',s:'R',u:'Ω',min:2,max:60,step:1,v:12}],
 out:v=>{const I=v.U/v.R;return[['Prúd',nf(I,3)+' A',`I = U : R = ${nf(v.U,1)} V : ${nf(v.R,0)} Ω`],['Príkon rezistora',nf(v.U*I,2)+' W','P = U · I']]},
 draw(v,st,t){const I=v.U/v.R,P=v.U*I,heat=clampN(P/40,0,1);
  const pts=[[60,170],[60,60],[400,60],[400,300],[60,300],[60,190]],seg=[];let L=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);seg.push([a,b,L,d]);L+=d}
  const at=s=>{s=((s%L)+L)%L;for(const[a,b,l0,d]of seg)if(s<=l0+d){const k=(s-l0)/d;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}return pts[0]};
  st.s=(st.s||0)+(t-(st.t0??t))*I*60;st.t0=t;let dots='';if(I>0)for(let i=0;i<22;i++){const[x,y]=at(st.s+i*L/22);dots+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#ff8f00"/>`}
  const g=`rgb(${Math.round(255)},${Math.round(236-150*heat)},${Math.round(179-150*heat)})`;
  const Imax=niceMax(12/v.R);
  return`<rect width="640" height="360" fill="#fbfdff"/><path d="M60 170V60H190M270 60H400V158M400 202V300H60V190" fill="none" stroke="#37474f" stroke-width="5" stroke-linejoin="round"/>${dots}
  <path d="M190 60V130H205M255 130H270V60" fill="none" stroke="#78909c" stroke-width="3"/>
  <rect x="190" y="47" width="80" height="26" rx="4" fill="${g}" stroke="#37474f" stroke-width="3"/>${tx(230,40,'R = '+nf(v.R,0)+' Ω',{a:'middle',fs:15})}
  <circle cx="230" cy="130" r="25" fill="#fff" stroke="#1e88e5" stroke-width="3"/>${tx(230,136,'V',{a:'middle',fs:18,fw:800,c:'#1e88e5'})}${tx(230,176,nf(v.U,1)+' V',{a:'middle',fs:15,c:'#1e88e5'})}
  <circle cx="400" cy="180" r="25" fill="#fff" stroke="#e53935" stroke-width="3"/>${tx(400,186,'A',{a:'middle',fs:18,fw:800,c:'#e53935'})}${tx(350,186,nf(I,2)+' A',{a:'end',fs:15,c:'#e53935'})}
  <path d="M40 170H80" stroke="#16214d" stroke-width="5"/><path d="M50 190H70" stroke="#16214d" stroke-width="9"/>${tx(28,168,'+',{fs:18,a:'middle'})}${tx(28,196,'−',{fs:18,a:'middle'})}${tx(92,186,nf(v.U,1)+' V',{fs:15})}
  ${tx(230,330,'Bodky: dohodnutý smer prúdu od + k −',{a:'middle',fs:12,fw:500,c:'#55608a'})}
  ${plot({x:455,y:40,w:165,h:250,xr:[0,12],yr:[0,Imax],nx:4,ny:4,xl:'U (V)',yl:'I (A)',lines:[{p:[[0,0],[12,12/v.R]],c:'#e53935'}],pts:[[v.U,I,'#e53935']]})}`}};
/* --- Rovnomerný pohyb --- */
SIM.pohyb={clock:{max:20,u:'s',v:6},
 p:[{k:'v1',n:'Rýchlosť cyklistu',s:'v₁',u:'m/s',min:0,max:15,step:.5,v:5},{k:'v2',n:'Rýchlosť auta',s:'v₂',u:'m/s',min:0,max:25,step:.5,v:15}],
 out:(v,st,t)=>[['Čas',nf(t,1)+' s',''],['Dráha cyklistu',nf(v.v1*t,1)+' m',`s = v · t = ${nf(v.v1,1)} m/s · ${nf(t,1)} s`],['Dráha auta',nf(v.v2*t,1)+' m',`s = ${nf(v.v2,1)} m/s · ${nf(t,1)} s`],['Rýchlosti v km/h',nf(v.v1*3.6,1)+' a '+nf(v.v2*3.6,1)+' km/h','1 m/s = 3,6 km/h']],
 draw(v,st,t){const X=m=>40+Math.min(m,400)*1.4;let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="30" y="40" width="590" height="110" rx="8" fill="#cfd8dc"/><path d="M30 95H620" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/>`;
  for(let m=0;m<=400;m+=50)s+=`<path d="M${X(m)} 150v8" stroke="#55608a" stroke-width="2"/>`+tx(X(m),172,m+' m',{fs:11,fw:500,a:'middle',c:'#55608a'});
  const s1=v.v1*t,s2=v.v2*t;
  s+=`<g transform="translate(${X(s1)} 70)"><circle cx="-14" cy="10" r="11" fill="none" stroke="#2e7d32" stroke-width="4"/><circle cx="14" cy="10" r="11" fill="none" stroke="#2e7d32" stroke-width="4"/><path d="M-14 10L-2 -8H12L14 10M-2 -8L-6 -14M12 -8L8 -18" stroke="#2e7d32" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="2" cy="-26" r="7" fill="#2e7d32"/></g>`;
  s+=`<g transform="translate(${X(s2)} 128)"><path d="M-30 6v-14q2-8 12-10l8-8h22l12 10q10 2 10 12v10z" fill="#e53935"/><circle cx="-16" cy="8" r="7" fill="#263238"/><circle cx="18" cy="8" r="7" fill="#263238"/></g>`;
  if(s1>400)s+=tx(600,58,'cyklista je v cieli',{fs:12,a:'end'});if(s2>400)s+=tx(600,116,'auto je v cieli',{fs:12,a:'end',c:'#b71c1c'});
  s+=plot({x:70,y:200,w:540,h:120,xr:[0,20],yr:[0,400],nx:10,ny:4,xl:'t (s)',yl:'s (m)',lines:[{p:[[0,0],[20,v.v1*20]],c:'#2e7d32'},{p:[[0,0],[20,v.v2*20]],c:'#e53935'}],pts:[[t,Math.min(s1,400),'#2e7d32'],[t,Math.min(s2,400),'#e53935']]});
  return s}};
/* --- Tlak --- */
SIM.tlak={p:[{k:'m',n:'Hmotnosť telesa',s:'m',u:'kg',min:10,max:100,step:5,v:50},{k:'S',n:'Na čom stojí',opts:[['dve topánky',.05],['snežnice',.3],['lyže',.4],['tenké opätky',.002]],v:0}],
 out:v=>{const F=v.m*10,p=F/v.S;return[['Tlaková sila',nf(F,0)+' N','F = m · g = '+nf(v.m,0)+' kg · 10 N/kg'],['Plocha',nf(v.S,3)+' m²',v.S_n],['Tlak',nf(p,0)+' Pa = '+nf(p/1000,1)+' kPa','p = F : S']]},
 draw(v){const F=v.m*10,p=F/v.S,dep=clampN(12*Math.log2(p/500),2,115),w=v.S>=.4?320:v.S>=.3?190:v.S>=.05?110:14,thin=v.S>=.4?8:14;
  let s=`<rect width="640" height="360" fill="#e8f3fb"/><rect y="200" width="640" height="160" fill="#ffffff"/><path d="M0 200h640" stroke="#b3cde0" stroke-width="3"/>`;
  const by=200+dep;s+=`<path d="M${320-w/2-6} 200v${dep}h${w+12}v${-dep}" fill="#dde9f2"/>`;
  if(v.S<.01)s+=`<rect x="300" y="${by-thin-40}" width="40" height="40" fill="#8d6e63"/><path d="M306 ${by-thin}l8 ${thin} M334 ${by-thin}l-8 ${thin}" stroke="#4e342e" stroke-width="5"/>`;
  else s+=`<rect x="${320-w/2}" y="${by-thin}" width="${w}" height="${thin}" rx="4" fill="${v.S>=.3?'#1e88e5':'#5d4037'}"/>`;
  const H=40+v.m*1.1;s+=`<rect x="270" y="${by-thin-H}" width="100" height="${H}" rx="8" fill="#90a4ae" stroke="#455a64" stroke-width="3"/>`+tx(320,by-thin-H/2+6,nf(v.m,0)+' kg',{a:'middle',fs:18,c:'#fff',fw:800});
  s+=arrow(320,by-thin-H-60,320,by-thin-H-6,'#e53935',5)+tx(334,by-thin-H-40,'F = '+nf(F,0)+' N',{fs:15,c:'#c62828'});
  s+=tx(20,30,'Čím menšia plocha, tým väčší tlak',{fs:13,fw:500,c:'#55608a'})+tx(20,48,'a teleso sa viac zaborí.',{fs:13,fw:500,c:'#55608a'});
  const G=x=>470+Math.log10(x/1000)/3*130;s+=`<path d="M470 70H600" stroke="#c4cfe3" stroke-width="14" stroke-linecap="round"/><path d="M470 70H${clampN(G(p),470,600).toFixed(1)}" stroke="#e53935" stroke-width="14" stroke-linecap="round"/>`;
  for(const[k,l]of[[1000,'1'],[10000,'10'],[100000,'100'],[1000000,'1 000']])s+=`<path d="M${G(k)} 80v8" stroke="#55608a" stroke-width="2"/>`+tx(G(k),104,l,{fs:11,fw:500,a:'middle',c:'#55608a'});
  return s+tx(470,52,'tlak v kPa',{fs:12,c:'#55608a'})+tx(470,124,'každý dielik 10-krát viac',{fs:11,fw:500,c:'#55608a'})}};
/* --- Hydrostatický tlak --- */
SIM.hydro={p:[{k:'h',n:'Hĺbka',s:'h',u:'m',min:0,max:10,step:.5,v:3},{k:'r',n:'Kvapalina',opts:[['voda',1000],['morská voda',1025],['olej',920],['lieh',790]],v:0}],
 out:v=>{const p=v.r*10*v.h;return[['Hydrostatický tlak',nf(p,0)+' Pa = '+nf(p/1000,1)+' kPa',`p = ρ · g · h = ${nf(v.r,0)} kg/m³ · 10 N/kg · ${nf(v.h,1)} m`],['Spolu s tlakom vzduchu','asi '+nf(100+p/1000,0)+' kPa','vzduch nad hladinou pridáva asi 100 kPa']]},
 draw(v){const p=v.r*10*v.h,col={1000:'#4fa9e0',1025:'#2f84b8',920:'#e0b84a',790:'#b5dcf2'}[v.r];const y=40+v.h*28;
  let s=`<rect width="640" height="360" fill="#fbfdff"/><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}"/></linearGradient></defs><rect x="60" y="40" width="300" height="290" fill="url(#hg)"/><path d="M60 20V330H360V20" fill="none" stroke="#455a64" stroke-width="5"/>`;
  for(let m=0;m<=10;m+=2)s+=`<path d="M360 ${40+m*28}h10" stroke="#455a64" stroke-width="2"/>`+tx(376,44+m*28,m+' m',{fs:11,fw:500,c:'#55608a'});
  const L=8+p/100000*60;s+=`<circle cx="210" cy="${y}" r="9" fill="#fff" stroke="#16214d" stroke-width="3"/>`;for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2])s+=arrow(210+Math.cos(a)*(L+12),y+Math.sin(a)*(L+12),210+Math.cos(a)*11,y+Math.sin(a)*11,'#c62828',4);
  s+=tx(210,y-L-20,nf(p/1000,1)+' kPa',{a:'middle',fs:14,c:'#c62828'});
  s+=plot({x:445,y:40,w:170,h:270,xr:[0,10],yr:[0,110],nx:5,ny:5,xl:'h (m)',yl:'p (kPa)',lines:[{p:[[0,0],[10,100]],c:'#90a4ae',dash:1},{p:[[0,0],[10,v.r/10]],c:'#c62828'}],pts:[[v.h,p/1000,'#c62828']]});
  return s+tx(445,345,'sivá čiarkovaná: voda',{fs:11,fw:500,c:'#55608a'})}};
/* --- Teplo --- */
SIM.teplo={p:[{k:'c',n:'Látka',opts:[['voda',4200],['olej',2000],['hliník',900],['železo',450]],v:0},{k:'m',n:'Hmotnosť',s:'m',u:'kg',min:.2,max:3,step:.1,v:1},{k:'t1',n:'Počiatočná teplota',s:'t₁',u:'°C',min:0,max:100,step:1,v:20},{k:'t2',n:'Konečná teplota',s:'t₂',u:'°C',min:0,max:100,step:1,v:80},{k:'P',n:'Príkon variča',s:'P',u:'W',min:500,max:3000,step:100,v:2000}],
 out:v=>{const d=v.t2-v.t1,Q=v.m*v.c*d;return[['Zmena teploty',nf(d,0)+' °C','Δt = t₂ − t₁'],[Q>=0?'Prijaté teplo':'Odovzdané teplo',nf(Math.abs(Q),0)+' J = '+nf(Math.abs(Q)/1000,1)+' kJ',`Q = m · c · Δt = ${nf(v.m,1)} kg · ${nf(v.c,0)} J/(kg·°C) · ${nf(Math.abs(d),0)} °C`],['Čas ohrevu bez strát',Q>0?nf(Q/v.P/60,1)+' min':'–','t = Q : P']]},
 draw(v){const d=v.t2-v.t1,Q=v.m*v.c*d,liq=v.c>=2000,col=v.c===4200?'#4fa9e0':v.c===2000?'#e8c34a':v.c===900?'#cfd8dc':'#8d8d8d';
  let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="80" y="300" width="240" height="30" rx="6" fill="#455a64"/><rect x="110" y="294" width="180" height="8" fill="${v.t2>v.t1?'#ff7043':'#90a4ae'}"/>`;
  const hh=30+v.m*35;s+=`<path d="M100 170V292H300V170" fill="#eceff1" stroke="#455a64" stroke-width="5"/><path d="M80 170h20M300 170h20" stroke="#455a64" stroke-width="6"/>`;
  s+=liq?`<rect x="103" y="${292-hh}" width="194" height="${hh}" fill="${col}"/>`:`<rect x="${200-hh/2}" y="${292-hh}" width="${hh}" height="${hh}" rx="4" fill="${col}" stroke="#607d8b" stroke-width="3"/>`;
  const T=t=>290-t*2.2;s+=`<rect x="380" y="60" width="22" height="240" rx="11" fill="#fff" stroke="#455a64" stroke-width="3"/><circle cx="391" cy="300" r="20" fill="#e53935"/><rect x="386" y="${T(v.t2)}" width="10" height="${300-T(v.t2)}" fill="#e53935"/><path d="M372 ${T(v.t1)}h38" stroke="#1e88e5" stroke-width="3" stroke-dasharray="5 4"/>`;
  for(let t=0;t<=100;t+=20)s+=`<path d="M402 ${T(t)}h8" stroke="#455a64" stroke-width="2"/>`+tx(414,T(t)+4,t+' °C',{fs:11,fw:500,c:'#55608a'});
  const B=Math.min(260,Math.abs(Q)/1260000*260);s+=`<rect x="520" y="${300-B}" width="50" height="${B}" fill="${Q>=0?'#ff7043':'#42a5f5'}"/><path d="M500 300H590" stroke="#455a64" stroke-width="2"/>`+tx(545,322,'teplo Q',{a:'middle',fs:13})+tx(545,292-B,nf(Math.abs(Q)/1000,0)+' kJ',{a:'middle',fs:14});
  return s+tx(380,40,'modrá čiarka: t₁, červená: t₂',{fs:11,fw:500,c:'#55608a'})}};
/* --- Zvuk --- */
let AUD=null;
SIM.zvuk={live:true,p:[{k:'f',n:'Frekvencia',s:'f',u:'Hz',min:100,max:1000,step:10,v:440},{k:'A',n:'Hlasitosť (výchylka)',s:'A',u:'',min:.1,max:1,step:.1,v:.6},{k:'c',n:'Prostredie',opts:[['vzduch',340],['voda',1500],['oceľ',5000]],v:0}],
 act:[['Prehrať tón (1 s)',(st,v)=>{try{AUD=AUD||new(window.AudioContext||window.webkitAudioContext)();const o=AUD.createOscillator(),g=AUD.createGain();o.frequency.value=v.f;g.gain.setValueAtTime(0,AUD.currentTime);g.gain.linearRampToValueAtTime(.12*v.A,AUD.currentTime+.05);g.gain.setValueAtTime(.12*v.A,AUD.currentTime+.9);g.gain.linearRampToValueAtTime(0,AUD.currentTime+1);o.connect(g).connect(AUD.destination);o.start();o.stop(AUD.currentTime+1.05)}catch(e){}}]],
 out:v=>[['Perióda',nf(1000/v.f,2)+' ms','T = 1 : f'],['Vlnová dĺžka',nf(v.c/v.f,2)+' m',`λ = v : f, v = ${nf(v.c,0)} m/s (${v.c_n})`],['Tón',v.f<250?'nízky':v.f<600?'stredne vysoký':'vysoký','čím väčšia frekvencia, tým vyšší tón']],
 draw(v,st,t){let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="120" y="30" width="500" height="220" rx="10" fill="#10302b"/>`;
  for(let i=0;i<=10;i++)s+=`<path d="M${120+i*50} 30v220" stroke="#2c5c55"/>`;for(let j=0;j<=4;j++)s+=`<path d="M120 ${30+j*55}h500" stroke="#2c5c55"/>`;
  const ph=t*2.2;let d='';for(let i=0;i<=500;i+=2){const ms=i/50,y=140-v.A*95*Math.sin(2*Math.PI*v.f*ms/1000-ph);d+=(i?'L':'M')+(120+i)+' '+y.toFixed(1)}
  s+=`<path d="${d}" fill="none" stroke="#9fe3c4" stroke-width="3"/>`+tx(620,270,'čas: 0 až 10 ms (dieliky po 1 ms)',{a:'end',fs:12,fw:500,c:'#55608a'});
  const mv=Math.sin(t*14)*v.A*5;s+=`<g transform="translate(55 140)"><rect x="-35" y="-30" width="30" height="60" fill="#455a64"/><path d="M-5 -30L${30+mv} -60V60L-5 30z" fill="#78909c"/><path d="M${38+mv} -30q14 30 0 60M${50+mv} -45q22 45 0 90" stroke="#90a4ae" stroke-width="4" fill="none"/></g>`;
  const lam=v.c/v.f,px=Math.min(480,lam*120);s+=arrow(120,310,120+px,310,'#e53935',3)+arrow(120+px,310,120,310,'#e53935',3)+tx(120,300,'λ = '+nf(lam,2)+' m'+(lam*120>480?' (dlhšia, než sa zmestí)':''),{fs:14,c:'#c62828'})+tx(120,340,'mierka: 1 m = 120 px',{fs:11,fw:500,c:'#55608a'});
  return s}};
/* --- Hustota --- */
SIM.hustota={p:[{k:'m',n:'Hmotnosť telesa',s:'m',u:'g',min:10,max:600,step:10,v:300},{k:'V',n:'Objem telesa',s:'V',u:'cm³',min:50,max:600,step:10,v:400},{k:'r',n:'Kvapalina',opts:[['voda',1],['slaná voda',1.03],['olej',.92],['lieh',.79]],v:0}],
 out:v=>{const r=v.m/v.V,k=r/v.r;return[['Hustota telesa',nfx(r,2)+' g/cm³ = '+nf(r*1000,0)+' kg/m³',`ρ = m : V = ${nf(v.m,0)} g : ${nf(v.V,0)} cm³`],['Hustota kvapaliny',nfx(v.r,2)+' g/cm³',v.r_n],['Teleso',Math.abs(k-1)<.01?'sa vznáša':k<1?'pláva, ponorená je asi '+nf(k*100,0)+' %':'klesne ku dnu','porovnáme hustotu telesa a kvapaliny']]},
 draw(v){const r=v.m/v.V,k=r/v.r,a=Math.cbrt(v.V)*13,lvl=150,bot=320;let y;if(Math.abs(k-1)<.01)y=(lvl+bot)/2-a/2;else if(k<1)y=lvl-a*(1-k);else y=bot-a;
  const col={1:'#4fa9e0',1.03:'#2f84b8',.92:'#e8c34a',.79:'#bfe3f7'}[v.r];
  let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="83" y="${lvl}" width="294" height="${bot-lvl}" fill="${col}" opacity=".75"/><path d="M80 60V323H380V60" fill="none" stroke="#455a64" stroke-width="5"/>`;
  s+=`<rect x="${230-a/2}" y="${y.toFixed(1)}" width="${a.toFixed(1)}" height="${a.toFixed(1)}" rx="5" fill="${r<.95?'#c49a6c':r<1.5?'#a1887f':r<4?'#b0bec5':'#78909c'}" stroke="#37474f" stroke-width="3"/>`;
  s+=`<rect x="83" y="${lvl}" width="294" height="6" fill="#fff" opacity=".5"/>`;
  const Y=x=>320-Math.log10(clampN(x,.1,12)/.1)/Math.log10(120)*250;s+=`<path d="M440 70V320" stroke="#c4cfe3" stroke-width="3"/>`;s+=tx(440,44,'hustota (g/cm³)',{fs:12,c:'#55608a'})+tx(440,60,'mierka nie je rovnomerná',{fs:11,fw:500,c:'#55608a'});
  for(const[n,d]of[['korok',.24],['drevo smreku',.45],['voda',1],['hliník',2.7],['železo',7.8]]){const yy=Y(d);s+=`<path d="M440 ${yy.toFixed(1)}h14" stroke="#55608a" stroke-width="2"/>`+tx(460,yy+4,n+' '+nf(d,2),{fs:11,fw:500,c:'#55608a'})}
  const yy=Y(r);s+=`<path d="M425 ${yy.toFixed(1)}h30" stroke="#e53935" stroke-width="4"/>`+tx(420,yy+5,'teleso',{fs:12,a:'end',c:'#c62828'});
  return s}};
/* --- Elektrická energia v domácnosti --- */
SIM.spotreba={p:[{k:'P',n:'Spotrebič',opts:[['LED žiarovka 8 W',8],['klasická žiarovka 60 W',60],['notebook 50 W',50],['televízor 100 W',100],['rýchlovarná kanvica 2 000 W',2000],['elektrický ohrievač 2 000 W',2000]],v:3},{k:'h',n:'Zapnutý denne',s:'t',u:'h',min:0,max:24,step:.25,v:3},{k:'c',n:'Cena 1 kWh',s:'cena',u:'€',min:.1,max:.4,step:.01,v:.2}],
 out:v=>{const E=v.P*v.h/1000;return[['Energia za deň',nf(E,2)+' kWh',`W = P · t = ${nf(v.P/1000,3)} kW · ${nf(v.h,2)} h`],['Za mesiac (30 dní)',nf(E*30,1)+' kWh',''],['Cena za mesiac',nf(E*30*v.c,2)+' €',`${nf(E*30,1)} kWh · ${nf(v.c,2)} €`],['Cena za rok',nf(E*365*v.c,0)+' €','']]},
 draw(v){const E=v.P*v.h/1000*30,L=8*v.h/1000*30,max=niceMax(Math.max(E,1));let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=plot({x:90,y:40,w:300,h:260,xr:[0,2],yr:[0,max],nx:1,ny:4,yl:'kWh za mesiac'});
  const bx=(i,val,c,lab)=>{const h=val/max*260;return`<rect x="${110+i*150}" y="${300-h}" width="110" height="${h}" fill="${c}"/>`+tx(165+i*150,318,lab,{fs:12,a:'middle'})+tx(165+i*150,292-h,nf(val,1),{fs:14,a:'middle'})};
  s+=bx(0,E,'#ff7043','zvolený spotrebič')+bx(1,L,'#66bb6a','LED 8 W');
  s+=`<g transform="translate(520 150)"><rect x="-80" y="-90" width="160" height="180" rx="12" fill="#eceff1" stroke="#455a64" stroke-width="4"/><rect x="-62" y="-60" width="124" height="40" rx="4" fill="#263238"/>${tx(0,-32,nfx(E,1).padStart(6,' ')+' kWh',{fs:17,a:'middle',c:'#9fe3c4'})}<circle cy="30" r="28" fill="#fff" stroke="#455a64" stroke-width="3"/><path d="M0 30L${(18*Math.cos(v.P/300)).toFixed(1)} ${(30+18*Math.sin(v.P/300)).toFixed(1)}" stroke="#e53935" stroke-width="4"/>${tx(0,82,'elektromer',{fs:12,a:'middle',c:'#55608a'})}</g>`;
  return s}};
/* --- Roztoky --- */
SIM.roztok={p:[{k:'L',n:'Látka',opts:[['kuchynská soľ',36],['cukor',200]],v:0},{k:'ms',n:'Hmotnosť látky',s:'m(l)',u:'g',min:0,max:120,step:2,v:20},{k:'mv',n:'Hmotnosť vody',s:'m(v)',u:'g',min:50,max:300,step:10,v:100}],
 out:v=>{const max=v.L/100*v.mv,d=Math.min(v.ms,max),w=d/(d+v.mv);return[['Rozpustí sa',nf(d,1)+' g','pri 20 °C sa v 100 g vody rozpustí asi '+v.L+' g ('+v.L_n+')'],['Nerozpustené',nf(v.ms-d,1)+' g',''],['Hmotnostný zlomok',nf(w*100,1)+' %',`w = m(látky) : m(roztoku) = ${nf(d,1)} g : ${nf(d+v.mv,1)} g`],['Roztok',v.ms>=max-1e-9?'nasýtený':'nenasýtený','nasýtený: viac látky sa už nerozpustí']]},
 draw(v){const max=v.L/100*v.mv,d=Math.min(v.ms,max),w=d/(d+v.mv),ex=v.ms-d,hh=40+v.mv*.75;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  const sat=v.L===36?`rgba(30,136,229,${(.25+w*2).toFixed(2)})`:`rgba(255,179,0,${(.15+w*.9).toFixed(2)})`;
  s+=`<rect x="123" y="${320-hh}" width="254" height="${hh}" fill="${sat}"/><path d="M120 40V323H380V40" fill="none" stroke="#455a64" stroke-width="5"/>`;
  for(let ml=50;ml<=300;ml+=50)s+=`<path d="M380 ${320-40-ml*.75}h-14" stroke="#455a64" stroke-width="2"/>`;
  let cr='';const n=Math.round(ex/1.5);for(let i=0;i<n;i++){const x=140+(i*37)%220,y=314-Math.floor(i/6)*5-(i*13)%5;cr+=`<rect x="${x}" y="${y}" width="7" height="6" fill="#fff" stroke="#90a4ae" transform="rotate(${i*23%40} ${x} ${y})"/>`}s+=cr;
  s+=`<g transform="translate(500 120)"><path d="M-50 70h100l-14-60h-72z" fill="#eceff1" stroke="#455a64" stroke-width="3"/>${tx(0,52,nf(v.ms,0)+' g',{a:'middle',fs:16})}${tx(0,100,v.L_n,{a:'middle',fs:13,c:'#55608a'})}</g>`;
  s+=tx(250,30,v.ms>=max-1e-9&&v.ms>0?'nasýtený roztok':'nenasýtený roztok',{a:'middle',fs:16,c:v.ms>=max-1e-9&&v.ms>0?'#c62828':'#2e7d32'});return s}};
/* --- Rýchlosť chemickej reakcie (model) --- */
SIM.reakcia={live:true,p:[{k:'T',n:'Teplota',s:'t',u:'°C',min:10,max:60,step:5,v:20},{k:'c',n:'Ocot',opts:[['zriedený 1 : 2',1],['zriedený 1 : 1',1.5],['nezriedený',3]],v:1},{k:'a',n:'Škrupina',opts:[['jeden kúsok',1],['malé kúsky',2],['rozdrvená na prášok',4]],v:0}],
 act:[['Začať znova',st=>{st.p=0;st.bub=[]}]],
 k:v=>.012*v.c*v.a*2**((v.T-20)/10),
 out:(v,st)=>{const k=SIM.reakcia.k(v),k0=.012*1.5;return[['Rýchlosť',nf(k/k0,1)+' ×','oproti 20 °C, octu 1 : 1 a jednému kúsku; v modeli o 10 °C teplejšie ≈ 2-krát rýchlejšie'],['Zreagovaná škrupina',nf((st.p||0)*100,0)+' %',''],['Čas do zreagovania v modeli',nf(1/k,1)+' s','modelový čas, skutočný závisí od množstva škrupiny']]},
 tick(st,v,dt){const k=SIM.reakcia.k(v);st.p=Math.min(1,(st.p||0)+k*dt);st.bub=st.bub||[];st.acc=(st.acc||0)+(st.p<1?Math.min(k,.3)*dt*400:0);while(st.acc>1){st.acc--;st.bub.push({x:160+Math.random()*180,y:300,v:40+Math.random()*40})}st.bub.forEach(b=>{b.y-=b.v*dt});st.bub=st.bub.filter(b=>b.y>110)},
 draw(v,st,t){let s=`<rect width="640" height="360" fill="#fbfdff"/><rect x="123" y="110" width="254" height="210" fill="#e3f0d0" opacity=".8"/><path d="M120 60V323H380V60" fill="none" stroke="#455a64" stroke-width="5"/>`;
  const left=1-(st.p||0),n=v.a===1?1:v.a===2?6:30;for(let i=0;i<n;i++){const r=(v.a===1?38:v.a===2?15:5)*Math.sqrt(left);if(r<.5)continue;const x=250+(n===1?0:((i*53)%200)-100),y=318-r;s+=`<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="${(r*1.3).toFixed(1)}" ry="${r.toFixed(1)}" fill="#f5efe0" stroke="#bfae8a" stroke-width="2"/>`}
  const sp=Math.sqrt((v.T+273)/293);for(let i=0;i<Math.round(14*v.c);i++){const x=130+((i*97+t*60*sp*(1+i%3))%240),y=120+((i*61+t*45*sp*(1+(i+1)%2))%190);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#e53935" opacity=".7"/>`}
  for(const b of st.bub||[])s+=`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="5" fill="none" stroke="#546e7a" stroke-width="2"/>`;
  const T=v.T;s+=`<rect x="470" y="70" width="18" height="220" rx="9" fill="#fff" stroke="#455a64" stroke-width="3"/><circle cx="479" cy="292" r="16" fill="#e53935"/><rect x="475" y="${(280-T*3.6).toFixed(1)}" width="8" height="${(T*3.6+12).toFixed(1)}" fill="#e53935"/>`+tx(500,286-T*3.6,T+' °C',{fs:14});
  s+=tx(130,50,'červené bodky: častice kyseliny, krúžky: bublinky oxidu uhličitého',{fs:12,fw:500,c:'#55608a'});
  s+=`<rect x="570" y="70" width="30" height="220" fill="#eceff1" stroke="#455a64" stroke-width="2"/><rect x="570" y="${(290-(st.p||0)*220).toFixed(1)}" width="30" height="${((st.p||0)*220).toFixed(1)}" fill="#66bb6a"/>`+tx(585,310,'zreagované',{a:'middle',fs:11,fw:500});
  return s}};
/* --- Dedičnosť --- */
SIM.dedicnost={p:[{k:'z',n:'Znak hrachu',opts:[['farba semien',0],['farba kvetu',1]],v:0},{k:'a',n:'Rodič 1',opts:[['AA',2],['Aa',1],['aa',0]],v:1},{k:'b',n:'Rodič 2',opts:[['AA',2],['Aa',1],['aa',0]],v:1}],
 g:x=>x===2?['A','A']:x===1?['A','a']:['a','a'],
 out(v){const A=SIM.dedicnost.g(v.a),B=SIM.dedicnost.g(v.b),c={AA:0,Aa:0,aa:0};A.forEach(x=>B.forEach(y=>{const k=[x,y].sort().join('');c[k==='aA'?'Aa':k]++}));const dom=v.z?'fialový kvet':'žlté semená',rec=v.z?'biely kvet':'zelené semená';
  return[['Genotypy potomkov',`AA ${c.AA*25} %, Aa ${c.Aa*25} %, aa ${c.aa*25} %`,'každé políčko tabuľky je 25 %'],['Fenotypy potomkov',`${dom} ${(c.AA+c.Aa)*25} %, ${rec} ${c.aa*25} %`,'A je dominantná alela, a recesívna'],['Štiepny pomer',`${c.AA+c.Aa} : ${c.aa}`,'dominantný : recesívny znak']]},
 draw(v){const A=SIM.dedicnost.g(v.a),B=SIM.dedicnost.g(v.b),dc=v.z?'#8e44ad':'#f9c74f',rc=v.z?'#ffffff':'#7cb342';
  const icon=(x,y,g)=>{const d=g.includes('A'),c=d?dc:rc;return v.z?`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-14" rx="9" ry="14" fill="${c}" stroke="#7e57c2" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#ffd54f"/></g>`:`<circle cx="${x}" cy="${y}" r="18" fill="${c}" stroke="#558b2f" stroke-width="2"/><circle cx="${x-6}" cy="${y-6}" r="5" fill="#fff" opacity=".5"/>`};
  let s=`<rect width="640" height="360" fill="#fbfdff"/>`+tx(250,30,'Rodič 2: '+B.join(''),{a:'middle',fs:15})+`<g transform="translate(20 180) rotate(-90)">${tx(0,0,'Rodič 1: '+A.join(''),{a:'middle',fs:15})}</g>`;
  B.forEach((g,j)=>{s+=`<rect x="${150+j*100}" y="40" width="100" height="40" fill="#e3eaf5" stroke="#c4cfe3"/>`+tx(200+j*100,67,g,{a:'middle',fs:20,fw:800})});
  A.forEach((g,i)=>{s+=`<rect x="50" y="${80+i*120}" width="100" height="120" fill="#e3eaf5" stroke="#c4cfe3"/>`+tx(100,147+i*120,g,{a:'middle',fs:20,fw:800});
   B.forEach((h,j)=>{const k=[g,h].sort().join('').replace('aA','Aa');s+=`<rect x="${150+j*100}" y="${80+i*120}" width="100" height="120" fill="#fff" stroke="#c4cfe3"/>`+tx(200+j*100,108+i*120,k,{a:'middle',fs:18})+icon(200+j*100,155+i*120,k)})});
  const dom=[...A].flatMap(x=>B.map(y=>x==='A'||y==='A')).filter(Boolean).length;
  s+=`<rect x="420" y="80" width="60" height="240" fill="#eceff1"/><rect x="420" y="${320-dom*60}" width="60" height="${dom*60}" fill="${dc}" stroke="#90a4ae"/><rect x="420" y="80" width="60" height="${(4-dom)*60}" fill="${rc}" stroke="#90a4ae"/>`+tx(450,345,'potomstvo',{a:'middle',fs:12,fw:500});
  s+=icon(530,140,'A')+tx(560,145,'A_',{fs:15})+icon(530,230,'aa')+tx(560,235,'aa',{fs:15});return s}};
/* --- Populácie: dravec a korisť (zjednodušený model) --- */
SIM.populacie={clock:{max:50,u:'rokov',v:50,speed:4},p:[{k:'H',n:'Zajace na začiatku',s:'',u:'',min:10,max:150,step:5,v:40},{k:'L',n:'Rysy na začiatku',s:'',u:'',min:1,max:30,step:1,v:6},{k:'K',n:'Potrava pre zajace (najviac zajacov)',s:'',u:'',min:60,max:300,step:10,v:250},{k:'a',n:'Úspešnosť lovu',s:'',u:'×',min:.5,max:2,step:.1,v:1}],
 run(v){let H=v.H,L=v.L;const r=[[H,L]];for(let i=0;i<50;i++){const e=.02*v.a*H*L/(1+.01*H),H2=Math.max(.5,H+.7*H*(1-H/v.K)-e),L2=Math.max(.2,L+.3*e-.25*L);H=H2;L=L2;r.push([H,L])}return r},
 out:(v,st,t)=>{const r=SIM.populacie.run(v),i=Math.floor(t),p=r[i];return[['Rok',String(i),''],['Zajace',nf(p[0],0),''],['Rysy',nf(p[1],0),''],['Najviac zajacov za 50 rokov',nf(Math.max(...r.map(x=>x[0])),0),'']]},
 draw(v,st,t){const r=SIM.populacie.run(v),i=Math.floor(t),m=niceMax(Math.max(...r.map(x=>x[0]),...r.map(x=>x[1]*4)));
  return`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:60,y:30,w:560,h:280,xr:[0,50],yr:[0,m],nx:10,ny:5,xl:'roky',yl:'počet jedincov',lines:[{p:r.slice(0,i+1).map((x,j)=>[j,x[0]]),c:'#ef6c00'},{p:r.slice(0,i+1).map((x,j)=>[j,x[1]]),c:'#455a64'}],pts:[[i,r[i][0],'#ef6c00'],[i,r[i][1],'#455a64']]})+tx(70,352,'oranžová: zajace',{fs:13,c:'#ef6c00'})+tx(240,352,'sivá: rysy',{fs:13,c:'#455a64'})}};
/* --- Obeh Zeme okolo Slnka --- */
const MES=['januára','februára','marca','apríla','mája','júna','júla','augusta','septembra','októbra','novembra','decembra'],MD=[31,28,31,30,31,30,31,31,30,31,30,31];
const dateOf=n=>{let m=0;while(n>MD[m]){n-=MD[m];m++}return n+'. '+MES[m]};
SIM.obeh={p:[{k:'n',n:'Deň v roku',s:'',u:'',min:1,max:365,step:1,v:172,fmt:n=>dateOf(n)},{k:'f',n:'Miesto',opts:[['Slovensko (48,7° s. š.)',48.7],['rovník (0°)',0],['severný polárny kruh (66,6° s. š.)',66.6]],v:0}],
 dec:n=>-23.44*Math.cos(2*Math.PI*(n+10)/365),
 out(v){const d=SIM.obeh.dec(v.n),h=90-v.f+d,c=-Math.tan(v.f*Math.PI/180)*Math.tan(d*Math.PI/180),L=c>=1?0:c<=-1?24:2*Math.acos(c)*12/Math.PI;
  return[['Dátum',dateOf(v.n),''],['Výška Slnka na poludnie',nf(Math.min(h,180-h),1)+' °','h = 90° − φ + δ, δ = '+nf(d,1)+' °'],['Dĺžka dňa (približne)',Math.floor(L)+' h '+Math.round((L%1)*60)+' min','bez vplyvu atmosféry, skutočný deň je o pár minút dlhší']]},
 draw(v){const d=SIM.obeh.dec(v.n),th=2*Math.PI*(v.n-172)/365,ex=170+130*Math.cos(th),ey=180+55*Math.sin(th),h=Math.min(90-v.f+d,180-(90-v.f+d));
  let s=`<rect width="640" height="360" fill="#0f1a3a"/><ellipse cx="170" cy="180" rx="130" ry="55" fill="none" stroke="#5c6bc0" stroke-dasharray="6 6"/><circle cx="170" cy="180" r="26" fill="#ffd54f"/>${tx(170,232,'Slnko',{a:'middle',fs:12,c:'#ffe082'})}`;
  s+=`<g transform="translate(${ex.toFixed(1)} ${ey.toFixed(1)})"><circle r="16" fill="#1e3a8a"/><path d="M0 -16A16 16 0 0 1 0 16z" fill="#42a5f5" transform="rotate(${(Math.atan2(180-ey,170-ex)*180/Math.PI).toFixed(1)})"/><path d="M-10.4 -23.9L10.4 23.9" stroke="#fff" stroke-width="2"/>${tx(-14,-28,'S',{a:'middle',fs:11,c:'#fff'})}</g>`;
  s+=tx(20,30,'Zemská os je stále naklonená rovnako (asi 23,4°)',{fs:12,fw:500,c:'#c5cae9'});
  s+=`<rect x="340" y="0" width="300" height="360" fill="#bfe3f7"/><rect x="340" y="290" width="300" height="70" fill="#8cc65f"/>`;
  const ox=420,R=170;if(h>0){const sx=ox+R*Math.cos(h*Math.PI/180),sy=290-R*Math.sin(h*Math.PI/180);s+=`<path d="M${ox} 290L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="#ffb300" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="18" fill="#ffd54f"/>`;const sh=Math.min(80,50/Math.tan(h*Math.PI/180));s+=`<path d="M${ox} 291H${(ox-sh).toFixed(1)}" stroke="#33691e" stroke-width="8" stroke-linecap="round"/>`}
  s+=`<path d="M${ox} 290v-50" stroke="#5d4037" stroke-width="6"/><circle cx="${ox}" cy="236" r="12" fill="#43a047"/>`+tx(630,320,'juh',{a:'end',fs:12})+tx(350,320,'sever',{fs:12})+tx(490,24,'Slnko na poludnie: '+nf(Math.max(h,0),0)+' °',{a:'middle',fs:14});
  if(h<=0)s+=tx(490,150,'Slnko nevyjde (polárna noc)',{a:'middle',fs:14,c:'#c62828'});
  return s}};
/* --- Časové pásma --- */
const WORLD640='M105 291l4 0-3 1-4-1zM144 288l4 0-3 1-4 0-3-1 3 0zM198 286l-2 3-5 0-3 0-1-2 3-1 2 1 0-3 3-2 1 2 2 1zM200 256l2 1 2 1-3 0-2 1-3-1-4-1-2-1-3-2 4 1 3 1 1-2 2-1 2 1zM216 251l-2 2-3-1 2-1 2 1zM578 233l3 0 3 0-1 2-2 3-2-2-2-3zM628 233l2 1-2 2-2 2-2 2-1 2-2 1-3-1-1-2 2-2 3-1 2-1 1-2 2-2zM630 224l2 2 2 1 3 0-1 3-2 1-1 2-2 1 1-2-3-2 2-2-1-3-2-2-1-2 2 1zM617 199l-3 0-2-3 2 1 2 2zM409 184l1 3-2 1 0 4-1 2-1 2-1 4-1 4-2 1-4-1-1-4 1-2 1-2-1-3 1-3 2-2 2-1 2-1 2-3zM575 184l1 2 2 1 1 2 1 3 2 3 3 1 1 4 2 2 2 1 2 2 0 3 1 2-1 4-1 4-2 2-1 3-1 2-1 2-4 1-2 1-2-1-3 1-2-1-3 0-1-2-1-2-2-1-3 0 1-2 1-3-1 2-2 1-2-1-2-2-2-1-3-1-3 0-2 1-4 0-2 1-2 2-3 0-3 0-2 1-2 1-3 0-2-1 1-2 0-3-1-2-1-3-1-2-1-2 0-3 0-3 1-2 2-1 2-1 3-1 2-1 3 0 1-2 1-2 2-2 2-1 2-2 2-1 3 1 2 1 1-3 1-2 4 0-2-2 3 1 4 1 2-1-1 3-1 2 1 2 3 1 2 1 2 1 2-1 1-3 0-3 0-3 1-2 1 2 1 2zM538 174l-2 2-3 0 2-1zM513 172l4 0 3 0 1 2 3 0 2 1-2 1-2-1-4 0-3-1-3 0-3-1-2-1 2-2 2 1zM590 170l-2 1-3 0 2-2 3-1zM552 165l1 2-2-1-4 0 3-1zM558 162l1 3 2 1 1-2 2-1 3 1 4 1 3 1 3 1 2 2 3 2 1 3 1 2 3 1 1 2-2-1-3 0-2-2-1-2-3 0-2 1-1 2-3-1-2-1-2-1-2 1 2-2-1-2-4-3-4-2-2 1-1-2 2-1-3-1-2-1 2-1 4 0zM543 157l-2 2-3 0-3 0-2 2 2 2 4-2-1 2 0 3 1 2-1 2-2-1-1-3-1 4-1-2-1-2 0-4 1-2 2-2 4 0 3-1zM549 158l-2 2 1 2-1-2-1-2 1-2 2 1zM508 170l-3-1-3-1-2-3-2-4-2-1-1-3-2-3-2-1-1-2 3 0 2 1 1 2 3 2 3 2 3 2 1 2 2 2 0 4zM530 157l2 1-3 1-2 4-1 4-3-1-4 0-2-1-1-2-2-2 0-3 1-2 3 1 1-2 2-1 2-2 2-2 2-1 3 1 2 1-2 2 0 3zM545 145l-1 4-3 0-1-3-2 1 1-2 3 0 1-2 2 1zM464 149l-2-1 0-3 2-1 1 3zM536 127l2 3-2 2 0 3 4 0 1 2-2-1-2-1-2 1-1-2-1-3 1-2 1-2zM191 125l3 0 2 1 3 1-3 0-3 2-2-1-3-1 3 0-2-2zM178 120l3 0 2 1 2 1 2 1-1 2-4 0-1-2-2-1-2-1-3-1-2 1-3 0 2-2 3 0 3 0zM348 92l-1 2-5-1 2-1zM571 94l-1 2-1 2-5 0-3 3-1-3-3 1-2 1-2 4-2-2 1-2 2-2 2-1 3-1 2 1 2-3 4-1 2-3 0-3 2-1 1 3-1 3zM576 81l3 2-3 1-4 0-1 2-2-2 2-1 1-3 2 1zM210 73l-3-1-2-1 3 1zM100 74l-3-1-3-1-2-1 2-1 2 1 2 1 2 1zM220 70l1 2 4 0-1 2 2-1 0 4-2-2-2 2-2-2-5 0 1-2 2-3 3-2zM575 70l2 3-2-1-2 3 2 2-2 1-1-3 1-3 0-3-1-4 2-1 1 2zM308 67l-3 1-3 0 2-2-1-2 2-1 2-1 3 1-1 3zM315 56l-2 2 2-1 1 2-2 1 2 1 2 2 2 2 3 1-1 2-1 2-5 0-2 1-3 0 1-2 0-3 3-1-1-2-3 0 1-2-2 1-1-3 1-2 3-1zM15 47l3 0 2 1-3 0-2-1zM169 43l2 1 2 1 2 1 3 1-5 0-3 0-2 1-3-1 2-2zM294 42l2 2-3 2-5 1-4 0-4-1-3-1 4-1-4-1 4-1 2 1 3-1 2 1 3-1zM407 87l2 1-1 2-1 2 2 2 4 1 3-1 0-3-2-1 0-3 2 1 0-3-2 1-1-2-2-1-2-2 2-1 2-1 2-1-2-1-2-1-2 1-2 1-2 1-2 2 2 1-1 2 2 2zM640 44l-2 1-3 0 2 1 1 2-3 1-5 1-4 2-3 1-3-1-4 2-3 0-3 1-2 1 2 2-2 2-1 2-2 1-1 2-2 1-1 2-2 1-2-4-1-3 1-3 2-1 3-1 3-2 3-2 3-2 1-2-3 1-4 2-2-2-4 1-5 3 2 1-4 0-3 0-3-1-2 1-5 0-6 0-6 4-7 4 3 0 3 1 3 0 2 2-1 3-1 5-3 2-3 4-2 2-4 2-2-1-2 1-2 1-1 3-3 1 1 2 2 2 0 4-2 1-2 1-1-2-1-2 2-1-2-1-2-1 1-2-2-1-3 1-3 1 1-2-3 0-3 1 1 3 2 1 2-1 3 0-3 2-2 2 1 2 2 3 1 2-1 2 1 2-1 2-2 2-1 2-2 2-3 2-2 1-2 1-3 1-2 1-3 2-1-2-2-1-3 2-2 2 1 3 2 2 3 3 0 3 0 3-3 3-2 1-2 2 0-3-2-1-2-1-1-2-3 0 1-2-2 2-1 3-1 3 2 1 1 2 2 1 2 2 1 3 1 3-1 2-2-1-2-2-1-2-1-2-1-3-1-2-2-1 1-3 1-2-1-3-1-3 0-3-4 1-3-1 1-2-2-3-2-3-1-2-2-2-1 2-3 0-2 1-1 2-3 1-2 2-1 2-2 1-2 2-2 1 1 2-1 4 0 3-2 1-1 2-3-1-1-2-1-3-1-2-1-3-1-2-1-4-1-2 0-4-2 1-4-2-2-3-2-2-4-1-3 0-3 0-3 0-2-1-3-2-4 1-2-1-2-1-3-2-1-3-3 1 1 4 2 2 1 2 2-1-1 2 2 1 3 0 3-2 1-2 0 3 2 2 3 1 1 2-2 3-1 2-2 1-2 1-2 2-3 0-1 2-2 1-3 1-2 1-2 1-3 0-2 1-2 1 0-3-1-2 0-3-2-2-1-3-2-1-1-2-1-2-1-2-2-2-1-2-2-3-1-2-1 2-2-2-1-2 1 4 2 3 2 3 2 4 1 2 1 4 2 3 1 2 3 2 2 2 2 1-1 2 2 2 3 0 3-1 3 0 2-1 2 1-1 2-1 4-1 2-2 3-3 4-2 1-3 2-3 4-2 2-2 2-1 2-1 3 1 2 0 3 1 2 1 3 0 4-1 4-2 1-2 1-2 2-2 2 0 3 0 3-1 3-3 1-1 3-1 3-2 2-2 2-2 2-2 2-2 1-3 0-3 0-3 1-2 1-2-1-2-1 0-4-2-3-1-2-1-2-1-3-1-4-1-3-1-2-1-2-2-3 0-4 1-2 1-3 1-2 0-3-1-2 0-4-1-2-2-3-2-2-2-3 1-2 0-4 0-3-2-1-3 0-2-1-2-2-3 0-3 0-3 1-2 2-2-1-3 0-4 1-4-1-2-1-2-2-2-1-1-2-1-2-2-1-1-2-2-1-1-2 0-3 1-3 0-3 0-3-1-2 1-2 1-3 1-2 1-2 2-1 1-2 2-1 2-1 2-2 0-4 2-2 3-2 1-3 3 1 3 0 3 0 2-1 3-1 3 0 3-1 4 0 4 0 3 0-1 2-1 3 2 2 3 1 4 1 3 2 4 1 2-1 1-3 4 0 2 1 2 1 4 0 2 1 3-1 3 1 3 0 2-2 1-3 1-2 0-3-4 1-4-1-2 1-3-1-3-2-1-3 1-2 3 0 4-1 3-1 2-1 3 0 3 2 4 0 4-1-1-2-2-1-2-2-4-1 3-2 2-2-3 0-2 1-3 1 3 1-2 1-3 1-2-2 2-1-4 0-3 1-2 1-1 3 0 3 2 1-3 0-2 2-1-2-4 1-1 3 2 1-2 1-1 2-2-2-1-2-1-2-2-1 1-2-2-2-3-1-3-2-2-1-2-1-1 2 2 2 3 2 2 1 2 1 2 1-3 0 1 2-2 2-1-2-2-2-2-1-2-1-2-1-2-3-2-1-2 1-2 1-4 0-3 1-1 3-3 0-1 2-1 3-2 1-1 2-4 0-2 1-2-2-2 1-2-1-1-2 1-3 0-3-1-2 3-2 2 1 4 0 5 0 1-5-2-2-4-1 2-2 3 1 1-2 4-1 1-2 3 0 2-3 3-1 3-1 1-2-1-3 3-1 2-1-1 2-1 2 1 2 3 1 3 0 5-1 2-1 2 1 2-1 3 0-1-2 1-2 2-1 1 2 2-2-2-2 3-1 4 0 4-1-2-1-3 1-3 0-3 1-3-2-1-3 3-2 4-2 1-2-3 0-3 0-1 2-3 2-3 1-2 3 2 1 0 3-2 1-1 3-3 1-3 2-1-2-1-2-1-3-2-1-3 2-2 1-3-1-1-2 0-4 2-1 4-2 4-2 3-2 4-4 3-1 5-2 4-1 3 0 3-1 3 0 3-1 6 2-3 0 2 1 5 1 5 0 7 2 1 2-2 1-3 1-8-2 2 2 2 3 2-2 4 1 5-3 3 1 1-2-2-3 5 1-1 2 4 0 4-2 6-1 2 1 2-1 3 0 3 0 2 1 2-2-2-1 6 0 2 1 7 2-1-2-2-3 3-2 2-2 5 1-1 2 1 2 2 3-1 2-3 2 4-1 2-1 0-3-2-1 1-2-2-1 3-1 1-2 0 3 2 1-1-2 3 0 4-1 3 1-2-1 3-2 5 0 3 0 1-3 5 0 5-1 5 0 6-1 3 0 2-1 5-1 3 0-3 1 4 0 2 1 5 0 4 0 2 1-3 2-4 1 3 1 2-1 1 2 3-1 6 0 8 1 4-1 3 0 3 1-1 2 3 1 2 1 2-2 3 1 3 0 3 0 5 0-2-2 3-1 16 2 6 2 7 0 4 0 1 2 2 1 2-1 4 0 3 0 3 0 3 2 3-1-2-1 7 0 3 0 6 1 2 7zM0 37l4 2 5 2 5 0 4 2-5 1-2 2-4-1-2-1-3-1-2 1 0-7zM150 37l-4 0-3 0 2-2 2 1zM159 36l2 1 3 1 1 3 2-2 1-3 5 0 3 1-2 2 2 1-4 2-3 0-2 1-2 1-2 2-3 0-1 2-5 2-2 2 0 3 3 2 1 2 2-1 4 1 3 1 2 1 2 1 3 0 2 3 1 2 3 2 2-2-1-3 2-2 2-1 1-2-1-2-3-2 3-1-1-2-1-3 4 0 4 0 4 2 3 0 1 4 3 2 2-1 2-2 3 0 2 3 2 2 2 2 4 1 2 2 2 1-1 3-2 1-5 2-3 0-4 0-4 0-2 1-2 1-2 2-2 2 4-3 4-1 2-1 2 1-2 2 1 3 3 1 3-1 1-2 1 2-2 2-3 1-4 2-2-1 3-3-2 1-4 1-2 1-3 2 1 2-3 1-3 0 3 0-2 1-2 1-1 2-2 3-1-2 1 2 0 3-3 2-2 1-3 2-2 2 0 3 2 2 1 3-1 3-2-1-1-2-1-2-2-3-3 0-2-1-3 0-2 1-3 1-2-1-3 0-3 2-2 1-1 3 0 3-1 3 1 3 1 3 2 2 2 1 2-1 3-1 2-1 1-2 3-1 3 0-1 2-1 2-1 2 0 3 2 1 3 0 3 0 1 2-1 3 0 3 1 2 2 2 3 0 2-1 2 1 2 1 2-2 1-2 2-1 3-1 2-1-1 2 1 4 1-2 1-2 1-2 2 2 2 1 3 1 3 0 2-1 3 1 1 3 3 1 1 2 2 1 3 1 3 0 4 2 1 2 1 3 0 3 4 0 3 2 3 1 1 2 2-1 3 1 3 0 3 2 2 2 3 0 1 3 0 4-4 4-1 2-2 1 0 5-1 3-1 4-1 2-1 2-2 2-4 1-4 1-2 1-1 2-1 4-1 2-2 3-2 1-2 3-2 2-2 1-4-1-2-1 2 3 1 2-2 3-2 1-4 0-2 2-1 2-3 0-1 2 3 0-3 2-1 3-3 1 2 3 1 2-2 1-2 2-2 1 1 2-2 1-2 1-1 2-2-1-2-1-2-1-1-3 0-3 2-4-1-2 1-3 2 1 1-4-2 2-1-3 1-3 0-3 1-2 1-3 1-3 1-2 0-3 0-4 1-2 0-3 1-4 0-4 0-3-2-3-4-3-3-2-2-2-1-3-2-4-2-3-1-2-2-2-1-3 2-2 1-2-2-1 1-2 1-2 2-1 1-3 2-2-1-3 0-3-1-2-2-1-2 1 1 2-2-1-2-1-3 0-1-2-2-1-1-2-1-2-2-1-2-1-3-1-3-1-2-2-2-1-3 1-3-1-3-1-2-1-2-1-3-1-3-1-1-2 1-2-1-2-2-2-2-2-2-1-1-2-2-3-2-1-2-2-1-3-2-1 0 3 2 2 2 3 2 2 1 2 1 2 1 2-2-2-2-1-1-2-2-2-3-1 2-1-1-2-2-2-2-2-1-3-2-1-3-1-1-2-3-4-2-2-1-3 0-3 0-3 1-3-1-2-1-3 3 1 2 1-1-2-4-3-5-1-1-2-2-2-2-3-3-2-2-3-3-1-3 0-2-1-4-2-4-1-3 0-3 0-3-1-2 1-2 1-4 1 1-3 2-1-3 1-4 2 0 3-4 1-3 2-3 1-3 1-3 1-3 0 2-1 3-1 3-1 3-1 2-1 1-3-2 1-3-1-3 1-1-2-3 0-2-1-1-2 1-2 2-1 3-1 2-1-3-1-4 0-3 0-3-2 3 0 4-1 5 0-2-1-3-1-2-1-2-1 4-1 2-1 2-1 5-1 5-1 2 1 5 0 3 1 6 0 3 0 4 0 2 1 6 0 2 1 2 1 2-1 2-1 3 0 5-1 3 1 4 0 3-1 2 1 3 0 3 1 4 0 2 1 2-1 3 1-3 1 3 1 5-1 3 1 2-1 2-1 3 0 2 1 5 1 2-1 3 0 4 0 3 0-1-3-3-1 1-2 2-1 4 1 2 2zM117 30l3 0 3 1 2-1 3 3-1-3 4 0 2 1 1 2 3 2 3 1-3 0 2 1-4 0-3 0-6 1-5 0-3-1-3 0-4-1 2-1 5 0-5 0-3 0 4-2-3 0-3 0 1-2 6-1zM184 30l-3 0-2 1-3-1 5-1zM166 30l2 1 6-2 3 2 3 0 6 1 2 1 4 0 6 2 3 2-3 1 4 1 3 0 2 2 3 0-4 3-5-2-2 1 2 1 2 1 2 2-1 2-2-1-4-1 2 1 2 1-4 0-4-1-2-1-2-1-3-1-5 1-2-1 2-1 3 0 4 0 2-4-4-2-4 0-2-2-6 0-6 0-4-1-3 0 1-2-3 0 1-3 2-1 4 0zM142 29l5 0 1 2-3 2-3-1-4-1 3 0-2-1zM575 30l-6 0 4-1zM154 31l-2 1-3-2 3-2 4 0 3 1-3 1zM106 33l-5 1-5-2 2-2 2-1-2-1 6 0 7 0 2 1-5 2-2 1zM588 27l-5 0-3-1 4 0zM578 26l-8 1-3 0-3-1 3-1 5 0zM145 24l0 3-4 0-3-1 2-2 5 0zM128 25l4 0-1 2-6 0-5 1-2-1 3-1-8 1-2-1 2-1 2-1 5 1 3 1 3 0-2-2 3 0zM422 34l-7 0-3-1 1-2 4-2 2-2 4-1 6-2 6 0 3-1 3 0-6 2-6 1-5 2-3 2-2 1zM152 23l2 1 3 0 3 1 4 1 5-1 4 0 3 0 2 1-4 2-2-1-5 1-4 0-3 0-4-1-1-2-2-1-4 0zM113 22l-1 2-5 1-3 0 1-2 3-1 3 0zM124 22l-3 0-3 0 2-1 5 0zM364 22l-4 0-3 0 4-1zM125 20l-2 1-3 0 2-1zM150 21l-3 1-2-1 2-1 3 1zM142 21l-5 0-4 0 2-1-3-1 4 0 5 1zM507 21l-10 0 3-2 3 0 4 1zM352 18l6 2-4 0-1 2-3 1-2 1-4-2-4-2-1-2 4 0 4 0 3 0zM365 17l4 1-3 1-5 0-5 0-3-1-2-1 5 0 3 0zM411 17l-4 0-2 1-2-1-3 0 3-1 3 0 3 0 3 1zM498 20l-4 0-5-1-3 0-4-2 5-1 4 0 3 0 4 2zM165 18l2 1-5 2-3 0-4 0-2-1-2-1-2-1 2-2 5 0 5 1 3 0zM198 12l5 0 4 1 3 0-4 1-5 1 3 0-5 1-2 1-4 1-3 0-7 1 3 0-2 1-2 2-4 1 3 0-4 2-5-1-5 0-3 0-3 0 3-1 5-1-2-1-3 0 4-1-2-2 4-1 2 1 2-1-4 0-6 0-3-1-3-1 2-1 5 0 3-1 4 1 4-2 3 0 5 0 7 0 3 0zM272 12l11 1-3 1-7 0-10 0 7 0 6 1 3-1 2 1-2 1 4-1 9-1 5 1-6 2-7 0 4 1-2 1-1 3 2 1-3 0-3 1 4 1-2 1 3 2-4 0 2 1-3 1-3 0 2 1-3 0 4 2-3 2-3-2-2 2 5 0-2 2-5 1-6 1-3 1-3 1-4 2-3 0-3 1-1 2-4 3-1 4-3 0-2-1-4 0-2-1-1-2-3-2-1-3-2-2 1-4 3-1-4 0-2-1 2-2 4 1-3-2-4 0 1-2-3-2-2-2-2-1-5-1-4 0-4 0-5 0-2-1-3-1 5 0 3-1-7 0-4-1 7-1 6-1-4-1 2-1 6-1 2-1 4-1 5 0 6 0 6-1 5 1 6 1-4-1 6-2 6 0 2-1 7 0z';
const CITY=[['Los Angeles',-118,34,-8,7,14],['New York',-74,41,-5,7,-6],['Rio de Janeiro',-43,-23,-3,7,-6],['Londýn',0,51.5,0,-7,-8,1],['Bratislava',17,48,1,6,16],['Moskva',37.6,55.7,3,7,-8],['Dubaj',55,25,4,-7,14,1],['Dillí',77,28.6,5.5,7,14],['Peking',116,40,8,-7,-8,1],['Tokio',140,35.7,9,-4,20,1],['Sydney',151,-34,10,-7,-8,1]];
const hm=x=>{const d=Math.floor(x/24);x=((x%24)+24)%24;return String(Math.floor(x)).padStart(2,'0')+':'+String(Math.round((x%1)*60)).padStart(2,'0')+(d>0?' (+1 deň)':d<0?' (−1 deň)':'')};
SIM.pasma={p:[{k:'t',n:'Čas v Bratislave',s:'',u:'',min:0,max:23.5,step:.5,v:12,fmt:x=>hm(x)}],
 out:v=>CITY.map(([n,,,o])=>[n,hm(v.t-1+o),'UTC'+(o>=0?'+':'−')+Math.floor(Math.abs(o))+(o%1?':30':'')]),
 draw(v){const utc=v.t-1,sub=(12-utc)*15;let s=`<rect width="640" height="360" fill="#a9d4ef"/><g transform="translate(0 0)">`;
  if(typeof WORLD640==='string')s+=`<path d="${WORLD640}" fill="#8cc65f" stroke="#6a9e45" stroke-width=".6"/>`;
  for(let L=-180;L<=180;L+=15)s+=`<path d="M${((L+180)/360*640).toFixed(1)} 0V320" stroke="#ffffff" stroke-opacity=".45" stroke-dasharray="3 4"/>`;
  for(let x=0;x<640;x+=4){const L=x/640*360-180;let dl=((L-sub+540)%360)-180;if(Math.abs(dl)>90)s+=`<rect x="${x}" y="0" width="4" height="320" fill="#0d1b3e" opacity=".42"/>`}
  for(const[n,lo,la,o,dx,dy,end]of CITY){const x=(lo+180)/360*640,y=(90-la)/180*320;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${n==='Bratislava'?'#e53935':'#fff'}" stroke="#16214d" stroke-width="2"/>`+tx(x+dx,y+dy,n+' '+hm(utc+o).slice(0,5),{fs:11,fw:700,c:'#0d1b3e',a:end?'end':'start',extra:' paint-order="stroke" stroke="#fff" stroke-width="3"'})}
  return s+`</g><rect y="320" width="640" height="40" fill="#fbfdff"/>`+tx(8,345,'Tmavé: noc. Slnko práve stojí najvyššie nad poludníkom '+nf(Math.abs(((sub+540)%360)-180),0)+'° '+(((sub+540)%360)-180>=0?'v. d.':'z. d.'),{fs:12,fw:500,c:'#55608a'})}};
/* --- Lineárna funkcia --- */
SIM.linear={p:[{k:'k',n:'Smernica',s:'k',u:'',min:-3,max:3,step:.5,v:1},{k:'q',n:'Posun',s:'q',u:'',min:-5,max:5,step:1,v:2}],
 out(v){const f=x=>v.k*x+v.q;return[['Predpis',`y = ${nf(v.k,1)}x ${v.q<0?'−':'+'} ${nf(Math.abs(v.q),0)}`,''],['Priesečník s osou y','[0; '+nf(v.q,1)+']',''],['Priesečník s osou x',v.k===0?(v.q===0?'celá os x':'nemá'):'['+nf(-v.q/v.k,2)+'; 0]','y = 0 ⇒ x = −q : k'],['Funkcia je',v.k>0?'rastúca':v.k<0?'klesajúca':'konštantná',''],['Tabuľka',[-2,-1,0,1,2].map(x=>`${x} → ${nf(f(x),1)}`).join(', '),'x → y']]},
 draw(v){return`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:170,y:20,w:320,h:320,xr:[-6,6],yr:[-6,6],nx:12,ny:12,lines:[{p:[[-6,-6*v.k+v.q],[6,6*v.k+v.q]],c:'#1e88e5'}],pts:[[0,v.q,'#e53935'],...(v.k?[[-v.q/v.k,0,'#2e7d32']]:[]),...[-2,-1,1,2].map(x=>[x,v.k*x+v.q,'#1e88e5',4])]})+tx(500,40,'červený: [0; q]',{fs:12,c:'#c62828'})+tx(500,60,'zelený: priesečník s x',{fs:12,c:'#2e7d32'})}};
/* --- Pravdepodobnosť --- */
const DIE=(x,y,n,s=34)=>{const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];return`<rect x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" rx="6" fill="#fff" stroke="#16214d" stroke-width="2"/>`+P.map(([a,b])=>`<circle cx="${x+a*s*.27}" cy="${y+b*s*.27}" r="${s*.08}" fill="#16214d"/>`).join('')};
SIM.pravd={p:[{k:'m',n:'Pokus',opts:[['hod kockou',0],['súčet dvoch kociek',1],['hod mincou',2]],v:0,reset:true}],
 init:st=>{st.c={};st.n=0;st.last=null},
 roll(st,v,N){for(let i=0;i<N;i++){const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6),r=v.m===0?a:v.m===1?a+b:(Math.random()<.5?'hlava':'znak');st.c[r]=(st.c[r]||0)+1;st.n++;st.last=v.m===1?[a,b]:v.m===0?[a]:[r]}},
 act:[['Hoď 1-krát',(st,v)=>SIM.pravd.roll(st,v,1)],['10-krát',(st,v)=>SIM.pravd.roll(st,v,10)],['100-krát',(st,v)=>SIM.pravd.roll(st,v,100)],['1 000-krát',(st,v)=>SIM.pravd.roll(st,v,1000)],['Vynulovať',st=>SIM.pravd.init(st)]],
 keys:v=>v.m===0?[1,2,3,4,5,6]:v.m===1?[2,3,4,5,6,7,8,9,10,11,12]:['hlava','znak'],
 th:(v,k)=>v.m===0?1/6:v.m===1?(6-Math.abs(7-k))/36:.5,
 out(v,st){const ev=v.m===0?6:v.m===1?7:'hlava',c=st.c[ev]||0,lab=v.m===0?'šestka':v.m===1?'súčet 7':'hlava';return[['Počet pokusov',nf(st.n,0),''],[`Relatívna početnosť (${lab})`,st.n?nf(c/st.n*100,1)+' %':'–',`${c} z ${st.n}`],['Teoretická pravdepodobnosť',nf(SIM.pravd.th(v,ev)*100,1)+' %',v.m===0?'1 : 6':v.m===1?'6 : 36':'1 : 2']]},
 draw(v,st){const K=SIM.pravd.keys(v),w=440/K.length,mx=Math.max(.2,...K.map(k=>st.n?(st.c[k]||0)/st.n:0),...K.map(k=>SIM.pravd.th(v,k)))*1.15;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=plot({x:60,y:30,w:440,h:270,xr:[0,K.length],yr:[0,mx],nx:1,ny:5,yl:'relatívna početnosť'});
  K.forEach((k,i)=>{const f=st.n?(st.c[k]||0)/st.n:0,h=f/mx*270,th=SIM.pravd.th(v,k)/mx*270;s+=`<rect x="${60+i*w+w*.15}" y="${300-h}" width="${w*.7}" height="${h}" fill="#42a5f5"/><path d="M${60+i*w+w*.08} ${300-th}h${w*.84}" stroke="#e53935" stroke-width="3" stroke-dasharray="6 4"/>`+tx(60+i*w+w/2,318,String(k),{fs:13,a:'middle'})});
  s+=tx(60,345,'modré: výsledky pokusov, červená čiarka: teoretická pravdepodobnosť',{fs:12,fw:500,c:'#55608a'});
  if(st.last){if(v.m===2)s+=`<circle cx="570" cy="90" r="34" fill="#ffd54f" stroke="#c49000" stroke-width="3"/>`+tx(570,96,st.last[0],{a:'middle',fs:14});else st.last.forEach((n,i)=>{s+=DIE(550+i*46,90,n)})}
  return s+tx(570,150,'posledný hod',{a:'middle',fs:12,fw:500,c:'#55608a'})}};
/* --- Priama a nepriama úmernosť --- */
SIM.umernost={p:[{k:'d',n:'Úmernosť',opts:[['priama: cena rožkov',0],['nepriama: čas práce',1]],v:0},{k:'c',n:'Cena 1 rožka',s:'k',u:'€',min:.1,max:.5,step:.05,v:.15,show:v=>v.d===0},{k:'w',n:'Práca 1 robotníka',s:'k',u:'h',min:12,max:48,step:6,v:24,show:v=>v.d===1},{k:'x',n:'Počet (rožkov / robotníkov)',s:'x',u:'',min:1,max:12,step:1,v:4}],
 f:(v,x)=>v.d===0?v.c*x:v.w/x,
 out(v){const y=SIM.umernost.f(v,v.x);return v.d===0?[['Cena',nf(y,2)+' €',`y = k · x = ${nf(v.c,2)} € · ${v.x}`],['Podiel y : x',nf(y/v.x,2)+' €','pri priamej úmernosti je stále rovnaký'],['Keď x zdvojnásobíme','aj y sa zdvojnásobí','']]:[['Čas práce',nf(y,2)+' h',`y = k : x = ${nf(v.w,0)} h : ${v.x}`],['Súčin x · y',nf(y*v.x,0)+' h','pri nepriamej úmernosti je stále rovnaký'],['Keď x zdvojnásobíme','y klesne na polovicu','']]},
 draw(v){const ys=Array.from({length:12},(_,i)=>SIM.umernost.f(v,i+1)),m=niceMax(Math.max(...ys));const line=[];for(let x=v.d?1:0;x<=12;x+=.25)line.push([x,SIM.umernost.f(v,x)]);
  let s=`<rect width="640" height="360" fill="#fbfdff"/>`+plot({x:60,y:30,w:380,h:280,xr:[0,12],yr:[0,m],nx:12,ny:5,xl:v.d?'počet robotníkov':'počet rožkov',yl:v.d?'čas (h)':'cena (€)',lines:[{p:line,c:'#90caf9',w:2,dash:1}],pts:ys.map((y,i)=>[i+1,y,i+1===v.x?'#e53935':'#1e88e5',i+1===v.x?8:5])});
  s+=`<rect x="470" y="30" width="150" height="${24*7+8}" fill="#fff" stroke="#c4cfe3"/>`+tx(490,50,'x',{fs:13})+tx(560,50,'y',{fs:13});
  for(let i=0;i<6;i++){const x=[1,2,3,4,6,12][i];s+=tx(490,76+i*24,String(x),{fs:13,fw:500,c:x===v.x?'#c62828':'#16214d'})+tx(560,76+i*24,nf(SIM.umernost.f(v,x),2),{fs:13,fw:500,c:x===v.x?'#c62828':'#16214d'})}
  return s}};
/* --- Dvojková sústava --- */
SIM.bin={p:[{k:'n',n:'Číslo',s:'',u:'',min:0,max:255,step:1,v:13}],
 click(v,el){const b=el.closest('[data-bit]');if(!b)return false;v.n^=1<<+b.dataset.bit;return true},
 out(v){const bits=v.n.toString(2).padStart(8,'0'),parts=[...bits].map((b,i)=>b==='1'?2**(7-i):0).filter(Boolean);return[['Dvojkový zápis',bits,'8 bitov = 1 bajt'],['Desiatkový zápis',String(v.n),parts.length?parts.join(' + '):'0'],['Znak v tabuľke ASCII',v.n>=33&&v.n<=126?'„'+String.fromCharCode(v.n)+'“':v.n===32?'medzera':'netlačiteľný znak','napríklad 65 je A']]},
 draw(v){let s=`<rect width="640" height="360" fill="#fbfdff"/>`+tx(320,40,'Ťuknite na žiarovku a zapnite alebo vypnite bit.',{a:'middle',fs:14,fw:500,c:'#55608a'});
  for(let i=0;i<8;i++){const b=7-i,on=(v.n>>b)&1,x=60+i*72;s+=`<g data-bit="${b}" style="cursor:pointer"><rect x="${x-30}" y="70" width="60" height="190" rx="10" fill="${on?'#fff8e1':'#eceff1'}" stroke="#90a4ae" stroke-width="2"/><circle cx="${x}" cy="120" r="24" fill="${on?'#ffd54f':'#cfd8dc'}" stroke="${on?'#ffb300':'#90a4ae'}" stroke-width="3"/>${tx(x,200,String(on),{a:'middle',fs:34,fw:800,c:on?'#e65100':'#90a4ae'})}${tx(x,245,String(2**b),{a:'middle',fs:14,c:'#55608a'})}</g>`}
  return s+tx(320,300,'= '+v.n,{a:'middle',fs:30,fw:800})}};
/* --- Svetlo a tieň (1. stupeň) --- */
SIM.tien={p:[{k:'t',n:'Čas dňa',s:'',u:'',min:6,max:18,step:1,v:9,fmt:x=>x+':00'}],
 out(v){const h=60*Math.sin(Math.PI*(v.t-6)/12);const L=h<3?'veľmi dlhý':h<25?'dlhý':h<45?'stredný':'krátky';return[['Slnko je',v.t<11?'ráno nízko na východe':v.t<=13?'okolo poludnia najvyššie':'večer nízko na západe',''],['Tieň je',L,'čím nižšie je Slnko, tým dlhší je tieň'],['Tieň smeruje',v.t<12?'na západ (od Slnka)':v.t===12?'na sever':'na východ (od Slnka)','tieň je vždy na opačnej strane ako svetlo']]},
 draw(v){const a=Math.PI*(v.t-6)/12,h=60*Math.sin(a),sx=320-260*Math.cos(a),sy=280-230*Math.sin(Math.max(a,.05)),sun=h>0;
  let s=`<rect width="640" height="360" fill="${v.t<8||v.t>16?'#ffd9a8':'#bfe3f7'}"/><rect y="280" width="640" height="80" fill="#8cc65f"/><path d="M60 280A260 230 0 0 1 580 280" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8"/>`;
  s+=`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="26" fill="#ffd54f" stroke="#ffb300" stroke-width="3"/>`;
  const L=Math.min(300,90/Math.tan(Math.max(h,6)*Math.PI/180)),dir=v.t<12?1:v.t>12?-1:0;
  s+=dir?`<path d="M320 284L${(320+dir*L).toFixed(1)} 284" stroke="#3e5f2a" stroke-width="16" stroke-linecap="round" opacity=".75"/>`:`<ellipse cx="320" cy="288" rx="22" ry="7" fill="#3e5f2a" opacity=".75"/>`;
  s+=`<g transform="translate(320 280)"><rect x="-6" y="-90" width="12" height="90" fill="#8d6e63"/><circle cy="-110" r="34" fill="#43a047"/></g>`+tx(40,330,'východ',{fs:14})+tx(600,330,'západ',{a:'end',fs:14})+tx(320,350,'juh je pred nami',{a:'middle',fs:12,fw:500,c:'#33691e'});
  return s}};
/* --- Klavír a tóny (stupnica, notový zápis) --- */
const CLEF='M434 -2Q464 103 464 170Q464 223 427 257Q390 291 337 291Q287 291 250 262Q213 232 213 190Q213 160 234 134Q254 107 284 107Q313 107 332 128Q350 150 350 178Q350 240 280 240Q298 268 338 268Q353 268 368 264Q384 259 401 248Q418 237 428 214Q439 190 439 157Q439 136 411 6Q389 12 356 12Q259 12 190 -60Q120 -132 120 -232Q120 -267 132 -303Q143 -339 158 -366Q172 -394 200 -428Q229 -463 248 -484Q268 -504 303 -539Q280 -621 280 -689Q280 -779 313 -840Q346 -900 379 -900Q389 -900 402 -887Q414 -874 426 -851Q438 -828 446 -790Q455 -753 455 -710Q455 -551 342 -447L368 -329Q384 -332 397 -332Q458 -332 500 -282Q542 -233 542 -162Q542 -44 434 -2ZM426 -746Q426 -801 394 -801Q358 -801 333 -748Q308 -695 308 -630Q308 -588 321 -557Q359 -580 392 -640Q426 -699 426 -746ZM498 -128Q498 -183 466 -216Q434 -249 383 -249L428 -23Q498 -52 498 -128ZM407 -17 361 -247Q334 -241 312 -214Q289 -187 289 -158Q289 -143 295 -128Q301 -114 310 -104Q318 -94 327 -86Q336 -78 342 -74Q348 -71 348 -71L340 -66Q307 -75 278 -106Q248 -137 248 -184Q248 -231 278 -270Q307 -310 343 -323L325 -430Q168 -299 168 -177Q168 -104 223 -55Q278 -6 348 -6Q365 -6 407 -17Z';
const KEYS=[[60,'c1','do'],[62,'d1','re'],[64,'e1','mi'],[65,'f1','fa'],[67,'g1','sol'],[69,'a1','la'],[71,'h1','si'],[72,'c2','do']];
const BKEYS=[[61,'cis1',0],[63,'dis1',1],[66,'fis1',3],[68,'gis1',4],[70,'ais1',5]];
const keyName=m=>{const w=KEYS.find(k=>k[0]===m),b=BKEYS.find(k=>k[0]===m);return w?w[1]+' ('+w[2]+')':b?b[1]:''};
SIM.klavir={p:[{k:'i',n:'Nástroj',opts:[['klavír','klavir'],['xylofón','xylofon'],['zvonkohra','zvonkohra'],['zobcová flauta','zobcova'],['husle','husle'],['gitara','gitara']],v:0},{k:'l',n:'Popisky klávesov',opts:[['do, re, mi',0],['c, d, e',1],['bez popisiek',2]],v:0}],
 init:st=>{st.seq=[];st.hi=null},
 hit(st,v,m){sndNote(v.i,m,0,.7,.85);st.hi=m;st.seq.push(m);if(st.seq.length>16)st.seq.shift()},
 play(st,v,notes,bpm=110){sndStop();const b=60/bpm;sndMelody(v.i,notes.map(m=>[m,1]),bpm);notes.forEach((m,i)=>setTimeout(()=>{if(!st._alive?.())return;st.hi=m;st._p?.()},(i*b+.05)*1000));setTimeout(()=>{st.hi=null;st._p?.()},(notes.length*b+.2)*1000)},
 act:[['▶ Prehrať, čo som zahral',(st,v)=>{if(st.seq.length)SIM.klavir.play(st,v,st.seq.slice())}],['Stupnica C dur',(st,v)=>{st.seq=KEYS.map(k=>k[0]);SIM.klavir.play(st,v,st.seq)}],['Kukučka (sol – mi)',(st,v)=>{st.seq=[67,64,67,64];SIM.klavir.play(st,v,st.seq,80)}],['Vymazať',st=>{st.seq=[];st.hi=null}]],
 press(v,st,t){const k=t.closest?.('[data-m]');if(!k)return false;SIM.klavir.hit(st,v,+k.dataset.m);return true},
 out(v,st){const m=st.seq.at(-1);return[['Posledný tón',m?keyName(m):'–','ťuknite na kláves'],['Frekvencia',m?nf(hzOf(m),1)+' Hz':'–','vyšší tón = viac kmitov za sekundu'],['Zahrané tóny',nf(st.seq.length,0),'najviac 16, potom sa staré mažú']]},
 draw(v,st){let s=`<rect width="640" height="360" fill="#fbfdff"/>`;const Y=i=>100-i*6,X0=92;
  for(let j=0;j<5;j++)s+=`<path d="M20 ${88-j*12}H620" stroke="#55608a" stroke-width="1.4"/>`;
  s+=`<path d="${CLEF}" transform="translate(16 83) scale(.074)" fill="#16214d"/>`;
  st.seq.forEach((m,i)=>{const w=KEYS.findIndex(k=>k[0]===m),b=BKEYS.find(k=>k[0]===m),idx=w>=0?w:b[2],x=X0+i*32,y=Y(idx),on=i===st.seq.length-1;
   if(idx===0)s+=`<path d="M${x-13} ${Y(0)}h26" stroke="#55608a" stroke-width="1.4"/>`;
   s+=`<ellipse cx="${x}" cy="${y}" rx="7.500" ry="5.600" transform="rotate(-20 ${x} ${y})" fill="${on?'#e5376b':'#16214d'}"/>${idx>=6?`<path d="M${x-6.600} ${y+1}v36"`:`<path d="M${x+6.600} ${y-1}v-36"`} stroke="${on?'#e5376b':'#16214d'}" stroke-width="1.6"/>`;
   if(b)s+=tx(x-16,y+5,'♯',{fs:15,c:on?'#e5376b':'#16214d'})});
  if(!st.seq.length)s+=tx(330,60,'Tu sa zapíšu tóny, ktoré zahráte.',{a:'middle',fs:14,fw:500,c:'#55608a'});
  const kw=75,x0=20,y0=150,h=190;
  KEYS.forEach(([m,a,b],i)=>{const on=st.hi===m;s+=`<g data-m="${m}" style="cursor:pointer"><rect x="${x0+i*kw}" y="${y0}" width="${kw-3}" height="${h}" rx="6" fill="${on?'#ffe1ea':'#fff'}" stroke="#16214d" stroke-width="2"/>`+(v.l<2?tx(x0+i*kw+kw/2-1.5,y0+h-16,v.l===0?b:a,{a:'middle',fs:17,fw:700,c:on?'#b0124f':'#16214d'}):'')+'</g>'});
  BKEYS.forEach(([m,a,i])=>{const on=st.hi===m,x=x0+(i+1)*kw-24;s+=`<g data-m="${m}" style="cursor:pointer"><rect x="${x}" y="${y0}" width="45" height="115" rx="5" fill="${on?'#e5376b':'#16214d'}"/>`+(v.l===1?tx(x+22.5,y0+100,a,{a:'middle',fs:11,fw:600,c:'#fff'}):'')+'</g>'});
  return s}};
/* --- Rytmus a takt (bicie nástroje) --- */
const RROW=[['bubon','Bubon','#e5376b'],['drievka','Paličky','#f08a24'],['triangel','Triangel','#1f86e8'],['tlesk','Tlieskanie','#2f9a4e']];
const tempoName=b=>b<66?'largo (veľmi pomaly)':b<76?'adagio (pomaly)':b<108?'andante (krokom)':b<120?'moderato (mierne)':'allegro (rýchlo)';
SIM.rytmus={p:[{k:'m',n:'Takt',opts:[['2/4',2],['3/4',3],['4/4',4]],v:2,reset:true},{k:'b',n:'Tempo',s:'',u:'dôb za minútu',min:50,max:160,step:2,v:96},{k:'d',n:'Dynamika (sila)',opts:[['piano – potichu',.35],['mezzoforte – stredne',.7],['forte – nahlas',1]],v:1}],
 init:(st,v)=>{const bar=(v?.m||4)*2;st.g=RROW.map(()=>Array(16).fill(0));st.g[0][0]=st.g[0][bar]=1;for(let i=0;i<bar*2;i+=2)st.g[1][i]=1;st.on=false;st.pos=-1},
 cols:v=>v.m*4,
 start(st,v){const c=sndCtx();if(!c)return;st.on=true;st.pos=-1;let step=0,next=c.currentTime+.08;const id=++SIM.rytmus.run;
  const tick=()=>{if(id!==SIM.rytmus.run||!st.on||!st._alive?.()){st.on=false;return}const vv=st._v||v,N=SIM.rytmus.cols(vv),dt=60/vv.b/2;
   while(next<c.currentTime+.12){const k=step%N;RROW.forEach(([f],r)=>{if(st.g[r][k])DRUM[f](c,next,vv.d*(k%(vv.m*2)===0?1:.75))});const at=k;setTimeout(()=>{if(st.on){st.pos=at;st._p?.()}},Math.max(0,(next-c.currentTime)*1000));next+=dt;step++}
   setTimeout(tick,25)};tick()},
 run:0,
 act:[['▶ Hrať / ■ zastaviť',(st,v)=>{if(st.on){st.on=false;st.pos=-1}else SIM.rytmus.start(st,v)}],['Vzor: pochod',(st,v)=>{st.g=RROW.map(()=>Array(16).fill(0));for(let i=0;i<16;i++){if(i%(v.m*2)===0)st.g[0][i]=1;if(i%2===0)st.g[1][i]=1}}],
  ['Vzor: hra na telo',(st,v)=>{st.g=RROW.map(()=>Array(16).fill(0));for(let i=0;i<16;i+=2)st.g[3][i]=1;st.g[2][0]=1;st.g[2][v.m*4-2]=1;st.g[3][v.m*4-1]=1}],['Vymazať',st=>{st.g=RROW.map(()=>Array(16).fill(0))}]],
 press(v,st,t){const k=t.closest?.('[data-c]');if(!k)return false;const [r,c]=k.dataset.c.split(',').map(Number);st.g[r][c]=st.g[r][c]?0:1;if(st.g[r][c]){const a=sndCtx();if(a)DRUM[RROW[r][0]](a,a.currentTime+.01,v.d)}return true},
 out(v,st){st._v=v;return[['Takt',v.m_n,v.m===2?'1 ťažká a 1 ľahká doba (pochod, polka)':v.m===3?'1 ťažká a 2 ľahké doby (valčík)':'1 ťažká, 3 ľahšie doby'],['Tempo',nf(v.b,0)+' dôb za minútu',tempoName(v.b)],['Jedna doba trvá',nf(60/v.b,2)+' s','60 s : počet dôb za minútu']]},
 draw(v,st){const N=SIM.rytmus.cols(v),L=120,W=(620-L)/N,top=60,rh=62;let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=tx(20,32,`Takt ${v.m_n} · ${nf(v.b,0)} dôb za minútu · ${v.d_n.split(' – ')[0]}`,{fs:15});
  for(let k=0;k<N;k++){const x=L+k*W,beat=k%2===0,bar=k%(v.m*2)===0;s+=`<rect x="${x}" y="${top-6}" width="${W}" height="${rh*4+12}" fill="${st.pos===k?'#ffe9a8':bar?'#eef2fb':'transparent'}"/>`;
   if(beat)s+=tx(x+W/2,top+rh*4+26,String(k/2%v.m+1),{a:'middle',fs:13,fw:700,c:bar?'#b0124f':'#55608a'});else s+=tx(x+W/2,top+rh*4+26,'a',{a:'middle',fs:11,fw:500,c:'#9aa3c0'});
   if(bar&&k)s+=`<path d="M${x} ${top-10}V${top+rh*4+8}" stroke="#16214d" stroke-width="2.500"/>`}
  RROW.forEach(([f,n,col],r)=>{const y=top+r*rh;s+=tx(20,y+rh/2+5,n,{fs:15});for(let k=0;k<N;k++){const x=L+k*W,on=st.g[r][k];
   s+=`<g data-c="${r},${k}" style="cursor:pointer"><rect x="${x+3}" y="${y+6}" width="${W-6}" height="${rh-12}" rx="8" fill="${on?col:'#fff'}" stroke="${on?col:'#c4cfe3'}" stroke-width="2"/>${on?`<circle cx="${x+W/2}" cy="${y+rh/2}" r="${Math.min(9,W/4)}" fill="#fff" opacity=".85"/>`:''}</g>`}});
  return s+tx(L,350,'ťuknite na políčko: zapne alebo vypne úder · čísla sú doby, „a“ je druhá polovica doby',{fs:12,fw:500,c:'#55608a'})}};
/* --- Sluch: počuteľné tóny človeka a zvierat --- */
const fOf=k=>20*1000**(k/100);
const EARS=[['človek (dieťa)',20,20000],['človek (dospelý, 50 rokov)',20,12000],['pes',67,45000],['mačka',48,85000],['netopier',2000,110000],['slon',16,12000],['delfín',75,150000]];
SIM.sluch={p:[{k:'k',n:'Frekvencia tónu',s:'f',u:'Hz',min:0,max:100,step:1,v:50,fmt:k=>nf(Math.round(fOf(k)),0)+' Hz'},{k:'A',n:'Hlasitosť',s:'',u:'',min:.02,max:.2,step:.02,v:.08,fmt:a=>a<.09?'potichu':a<.15?'stredne':'nahlas'}],
 act:[['▶ Prehrať tón (2 s)',(st,v)=>{const c=sndCtx();if(!c)return;sndStop();sndTone(c,c.currentTime+.02,2,{f:fOf(v.k),vol:v.A,a:.15,r:.3})}],['■ Zastaviť',()=>sndStop()]],
 out(v){const f=fOf(v.k),who=EARS.filter(e=>f>=e[1]&&f<=e[2]).map(e=>e[0].replace(/ \(.*/,''));return[['Frekvencia',nf(Math.round(f),0)+' Hz',f<1000?'nízky alebo stredný tón':f<5000?'vysoký tón':'veľmi vysoký tón'],['Druh zvuku',f<20?'infrazvuk':f>20000?'ultrazvuk':'počuteľný zvuk','človek počuje asi 20 Hz až 20 000 Hz'],['Kto ho počuje',[...new Set(who)].join(', ')||'nikto z grafu','podľa grafu (približné hranice)']]},
 draw(v){const x0=200,x1=620,lx=f=>x0+(Math.log10(f)-1)/(Math.log10(200000)-1)*(x1-x0);let s=`<rect width="640" height="360" fill="#fbfdff"/>`;
  s+=`<rect x="${x0}" y="20" width="${lx(20)-x0}" height="290" fill="#eef2fb"/><rect x="${lx(20000)}" y="20" width="${x1-lx(20000)}" height="290" fill="#fdf0f4"/>`+tx((x0+lx(20))/2,38,'infra',{a:'middle',fs:11,c:'#55608a'})+tx((lx(20000)+x1)/2,38,'ultrazvuk',{a:'middle',fs:12,c:'#b0124f'})+tx((lx(20)+lx(20000))/2,38,'počuteľný zvuk (pre človeka)',{a:'middle',fs:12,c:'#2f9a4e'});
  [10,100,1000,10000,100000].forEach(f=>{s+=`<path d="M${lx(f)} 46V310" stroke="#dde4f2"/>`+tx(lx(f),328,f>=1000?nf(f/1000,0)+' kHz':f+' Hz',{a:'middle',fs:11,fw:500,c:'#55608a'})});
  EARS.forEach(([n,a,b],i)=>{const y=60+i*36;s+=tx(20,y+17,n,{fs:13})+`<rect x="${lx(a)}" y="${y+4}" width="${lx(b)-lx(a)}" height="18" rx="9" fill="${['#e5376b','#f08a24','#8e5bd6','#1f86e8','#16214d','#7a5233','#1fa39a'][i]}" opacity=".85"/>`});
  const X=lx(fOf(v.k));return s+`<path d="M${X} 46V312" stroke="#e53935" stroke-width="3"/><circle cx="${X}" cy="46" r="6" fill="#e53935"/>`+tx(320,350,'približné hranice sluchu; vysoké tóny nad 15 000 Hz niektoré reproduktory neprehrajú',{a:'middle',fs:11,fw:500,c:'#55608a'})}};
/* --- Digitálny zvuk: vzorkovanie a bity --- */
const VZ_NOTES=[60,64,67,72,76,72,67,64,60];
function vzRender(rate,bits){const R=44100,dur=VZ_NOTES.length*.28+.4,n=Math.floor(R*dur),x=new Float32Array(n);
 VZ_NOTES.forEach((m,j)=>{const f=hzOf(m),t0=Math.floor(j*.28*R);for(let i=0;i<R*.6&&t0+i<n;i++){const t=i/R,e=Math.exp(-t*5)*Math.min(1,i/80);x[t0+i]+=.32*e*(Math.sin(2*Math.PI*f*t)+.5*Math.sin(4*Math.PI*f*t)+.25*Math.sin(6*Math.PI*f*t))}});
 if(rate<R||bits<16){const hold=R/rate,L=2**(bits-1);let v=0;for(let i=0;i<n;i++){if(i%hold<1||Math.floor(i/hold)!==Math.floor((i-1)/hold))v=Math.max(-L,Math.min(L-1,Math.round(x[i]*L)))/L;x[i]=v}}return x}
SIM.vzorky={p:[{k:'r',n:'Vzorkovacia frekvencia (vzorky za sekundu)',opts:[['44 100 Hz (CD)',44100],['22 050 Hz',22050],['8 000 Hz (telefón)',8000],['4 000 Hz',4000],['2 000 Hz',2000]],v:0},{k:'b',n:'Bitová hĺbka',opts:[['16 bitov',16],['8 bitov',8],['4 bity',4],['2 bity',2]],v:0}],
 act:[['▶ Prehrať melódiu v tejto kvalite',(st,v)=>{const c=sndCtx();if(!c)return;sndStop();const x=vzRender(v.r,v.b),b=c.createBuffer(1,x.length,44100);b.copyToChannel(x,0);const s=c.createBufferSource(),g=c.createGain();g.gain.value=.8;s.buffer=b;s.connect(g).connect(SND.out);s.start();sndKeep(s)}],
  ['▶ Originál (44 100 Hz, 16 bitov)',()=>{const c=sndCtx();if(!c)return;sndStop();const x=vzRender(44100,16),b=c.createBuffer(1,x.length,44100);b.copyToChannel(x,0);const s=c.createBufferSource();s.buffer=b;s.connect(SND.out);s.start();sndKeep(s)}]],
 out(v){const B=v.r*v.b/8*60;return[['Vzoriek za sekundu',nf(v.r,0),'koľkokrát za sekundu počítač zmeria zvuk'],['Úrovní hlasitosti',nf(2**v.b,0),`2 na ${v.b}, toľko rôznych hodnôt má jedna vzorka`],['Najvyšší zachytený tón',nf(v.r/2,0)+' Hz','polovica vzorkovacej frekvencie'],['Veľkosť 1 minúty (mono)',B>=1e6?nf(B/1e6,1)+' MB':nf(B/1e3,0)+' kB',`${nf(v.r,0)} · ${v.b} b : 8 · 60 s`]]},
 draw(v){const x0=40,w=580,y0=170,A=110,T=.005,f=440,sig=t=>.62*Math.sin(2*Math.PI*f*t)+.28*Math.sin(2*Math.PI*3*f*t+.6),L=2**(v.b-1);let s=`<rect width="640" height="360" fill="#fbfdff"/><path d="M${x0} ${y0}H${x0+w}" stroke="#c4cfe3"/>`;
  if(v.b<=4)for(let q=-L;q<L;q++)s+=`<path d="M${x0} ${y0-q/L*A}H${x0+w}" stroke="#eef2fb"/>`;
  let d='';for(let i=0;i<=w;i+=2){const t=i/w*T;d+=(i?'L':'M')+(x0+i)+' '+(y0-sig(t)*A).toFixed(1)}s+=`<path d="${d}" fill="none" stroke="#9aa3c0" stroke-width="2" stroke-dasharray="5 4"/>`;
  const N=Math.round(v.r*T);let st='',pts='';for(let j=0;j<=N;j++){const t=j/v.r,X=x0+t/T*w,q=Math.max(-L,Math.min(L-1,Math.round(sig(t)*L)))/L,Y=y0-q*A,X2=Math.min(x0+w,x0+(t+1/v.r)/T*w);st+=(j?'L'+X.toFixed(1)+' '+Y.toFixed(1):'M'+X.toFixed(1)+' '+Y.toFixed(1))+'L'+X2.toFixed(1)+' '+Y.toFixed(1);if(N<=60)pts+=`<path d="M${X.toFixed(1)} ${y0}V${Y.toFixed(1)}" stroke="#1f86e8" stroke-width="1.200" opacity=".5"/><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.500" fill="#1f86e8"/>`}
  s+=pts+`<path d="${st}" fill="none" stroke="#e5376b" stroke-width="2.500"/>`;
  return s+tx(x0,34,'sivá čiarkovaná: skutočný zvuk · červená: čo si zapamätá počítač',{fs:13})+tx(x0,330,`výsek 5 milisekúnd tónu 440 Hz · ${N} vzoriek`+(v.b<=4?` · ${2**v.b} úrovní`:''),{fs:12,fw:500,c:'#55608a'})}};
/* --- vykreslenie podoby Simulácia --- */
function simForm(d,c){
 const E=SIM[d.type];if(!E)return el('p',{class:'warn'},'Táto simulácia v aplikácii zatiaľ nie je.');
 const lv=c.level,v={},st={},shown=new Set();let tc=0,playing=false,raf=0,prev=0;const t0=performance.now();
 const setOpt=(p,i)=>{v[p.k]=p.opts[i][1];v[p.k+'_i']=i;v[p.k+'_n']=p.opts[i][0]};
 const reset=()=>{for(const p of E.p){const s=d.set?.[p.k];if(p.opts)setOpt(p,s!=null?s:p.v);else v[p.k]=s!=null?s:p.v}for(const k of Object.keys(st))delete st[k];E.init?.(st,v);st._p=()=>paint();st._alive=()=>root.isConnected;tc=E.clock?(d.set?.t??E.clock.v??0):0;shown.clear()};reset();
 const fig=el('div',{class:'simfig'}),outs=el('dl',{class:'simout'});
 const tNow=()=>E.clock?tc:(performance.now()-t0)/1000;
 const draw=()=>{fig.innerHTML=`<svg viewBox="0 0 640 360" role="img" aria-label="${(d.title||'Simulácia').replace(/[<>&"]/g,'')}">${E.draw(v,st,tNow())}</svg>`};
 const outRows=()=>{const rows=E.out(v,st,tNow());outs.replaceChildren(...rows.flatMap(([a,b,f],i)=>{const hid=c.hide&&!shown.has(i)&&!c.sheet;
  const dd=el('dd',{},hid?el('button',{type:'button',class:'simq',onclick(){shown.add(i);outRows()}},'? Odkryť'):c.hide&&c.sheet?el('span',{class:'blank'}):el('b',{},b),f&&!(c.hide&&c.sheet)?el('small',{},f):null);return[el('dt',{},a),dd]}))};
 const ctrls=[];
 const paint=()=>{draw();outRows();ctrls.forEach(x=>x())};
 const root=el('div',{class:'dg sim'});
 const intro=lv===4?(d.e||d.intro):d.intro;if(intro)root.append(el('p',{class:'simintro'},intro));
 if(c.sheet){
  draw();outRows();
  root.append(el('div',{class:'simgrid'},fig,el('div',{class:'simctl'},el('h4',{},'Nastavené hodnoty'),el('ul',{},E.p.filter(p=>!p.show||p.show(v)).map(p=>el('li',{},p.n+': '+(p.opts?v[p.k+'_n']:(p.fmt?p.fmt(v[p.k]):nf(v[p.k],2)+(p.u?' '+p.u:'')))))),el('h4',{},'Výsledky'),outs)));
 }else{
  const ctl=el('div',{class:'simctl'});
  for(const p of E.p){let box;
   if(p.opts){const seg=el('div',{class:'simseg',role:'group','aria-label':p.n},p.opts.map((o,i)=>el('button',{type:'button',onclick(){setOpt(p,i);if(p.reset)E.init?.(st,v);paint()}},o[0])));
    box=el('div',{class:'simp'},el('span',{class:'simlab'},p.n),seg);ctrls.push(()=>{seg.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===v[p.k+'_i'])));box.hidden=p.show?!p.show(v):false})}
   else{const out=el('output',{}),inp=el('input',{type:'range',min:p.min,max:p.max,step:p.step,value:v[p.k],'aria-label':p.n,oninput(){v[p.k]=+inp.value;paint()}});
    box=el('div',{class:'simp'},el('label',{},el('span',{},p.n+(p.s?' '+p.s:'')),out),inp);
    ctrls.push(()=>{out.textContent=p.fmt?p.fmt(v[p.k]):nf(v[p.k],2)+(p.u?' '+p.u:'');if(+inp.value!==v[p.k])inp.value=v[p.k];box.hidden=p.show?!p.show(v):false})}
   ctl.append(box)}
  const loop=now=>{if(!root.isConnected){cancelAnimationFrame(raf);return}const dt=Math.min(.1,(now-(prev||now))/1000);prev=now;
   if(playing){tc=Math.min(E.clock.max,tc+dt*(E.clock.speed||1));if(tc>=E.clock.max){playing=false;playB.textContent='Spustiť'}}
   E.tick?.(st,v,dt);if(playing||E.live)paint();if(playing||E.live)raf=requestAnimationFrame(loop);else prev=0};
  const go=()=>{cancelAnimationFrame(raf);prev=0;raf=requestAnimationFrame(loop)};
  let playB=null;
  if(E.clock){const tin=el('input',{type:'range',min:0,max:E.clock.max,step:E.clock.max/200,value:tc,'aria-label':'Čas',oninput(){tc=+tin.value;playing=false;playB.textContent='Spustiť';paint()}}),tout=el('output',{});
   playB=el('button',{type:'button',class:'btn main',onclick(){if(playing){playing=false;playB.textContent='Spustiť'}else{if(tc>=E.clock.max)tc=0;playing=true;playB.textContent='Zastaviť';go()}}},'Spustiť');
   ctl.prepend(el('div',{class:'simp simclock'},el('label',{},el('span',{},'Čas'),tout),tin,el('div',{class:'simbtns'},playB,el('button',{type:'button',class:'btn',onclick(){tc=0;playing=false;playB.textContent='Spustiť';paint()}},'Na začiatok'))));
   ctrls.push(()=>{tout.textContent=nf(tc,1)+' '+E.clock.u;tin.value=tc})}
  if(E.act)ctl.append(el('div',{class:'simbtns'},E.act.map(([n,f])=>el('button',{type:'button',class:'btn',onclick(){f(st,v);paint();if(E.live||E.tick)go()}},n))));
  ctl.append(el('div',{class:'simbtns'},el('button',{type:'button',class:'linkbtn',onclick(){playing=false;if(playB)playB.textContent='Spustiť';reset();paint();go()}},'Pôvodné hodnoty')));
  if(E.click)fig.addEventListener('click',e=>{if(E.click(v,e.target))paint()});
  if(E.press)fig.addEventListener('pointerdown',e=>{if(E.press(v,st,e.target)){e.preventDefault();paint()}});
  paint();root.append(el('div',{class:'simgrid'},fig,el('div',{class:'simside'},ctl,el('div',{class:'simres'},el('h4',{},'Výsledky'),outs))));
  if(E.live||E.tick)requestAnimationFrame(()=>go());
 }
 const tasks=(d.tasks||[]).filter(x=>vis(x,lv));
 if(tasks.length)root.append(el('div',{class:'simtasks'},el('h4',{},'Úlohy na skúmanie'),el('ol',{},tasks.map(x=>{const q=lv===4?(x.e||x.q):x.q;
  if(c.sheet)return el('li',{},q,c.hide?el('div',{class:'lines'},el('i',{}),el('i',{})):el('div',{class:'ans'},x.a));
  const ans=el('div',{class:'ans',hidden:true},x.a);return el('li',{},el('span',{},q),' ',el('button',{type:'button',class:'linkbtn',onclick(ev){ans.hidden=!ans.hidden;ev.currentTarget.textContent=ans.hidden?'Riešenie':'Skryť riešenie'}},'Riešenie'),ans)}))));
 if(d.note)root.append(el('p',{class:'simnote'},d.note));
 return root}

/* ==== SIM END ==== */
const R={
 sim(d,c){return simForm(d,c)},
 pics(d,c){const gs=d.groups.filter(g=>vis(g,c.level));
  const grid=gs.map((g,gi)=>el('div',{class:'pgroup',style:'--c:'+W(gi*2)},gs.length>1?el('h4',{},g.t):null,el('div',{class:'pgrid'},g.items.filter(x=>vis(x,c.level)).map(x=>el('button',{type:'button',class:'pic','data-say':x.t,'aria-label':x.t},el('span',{class:'pimg',html:x.svg}),el('span',{class:'pcap'},x.t))))));
  const root=el('div',{class:'dg pics'+(c.hide?' nocap':'')});
  if(!c.sheet&&canSpeak()){const msg=el('span',{class:'pmsg',role:'status'},'Ťuknite na obrázok a počúvajte slovo.');
   const btn=el('button',{type:'button',class:'btn',onclick:()=>{if(!SPEECH.on){SPEECH.on=true;paintSpeak()}findGame(root,btn,msg)}},ic('sound',''),el('span',{},'Hra: nájdi obrázok'));root.append(el('div',{class:'pbar'},btn,msg))}
  root.append(...grid);return root},
 scene(d,c){if(d.scene==='water')return waterScene(d,c);return aiScene(d,c)},
 mind(d,c){const b=d.branches.filter(x=>vis(x,c.level)),mid=Math.ceil(b.length/2),hub=node({t:d.center},c,'strong keep'),links=[];let h0=0;
  const col=list=>el('div',{class:'col'},list.map(x=>{const hue=h0++,h=node(x,c,'mid',hue),k=(x.kids||[]).filter(y=>vis(y,c.level));if(c.width>=560)links.push([hub,h,'h',W(hue)]);return el('div',{class:'branch'},h,el('div',{class:'kids'},k.map(y=>node(y,c,'',hue))))}));
  return linked(el('div',{class:'dg mind'},col(b.slice(0,mid)),el('div',{class:'hubc'},hub),col(b.slice(mid))),()=>links)},
 cycle(d,c){if(d.scene==='water')return waterScene(d,c);const s=d.steps.filter(x=>vis(x,c.level)),wide=c.width>=620;
  if(!wide){const ns=s.map((x,i)=>node(x,c,'',i));return linked(el('div',{class:'dg list-cyc'},ns),()=>ns.map((n,i)=>[n,ns[(i+1)%ns.length]].slice(0)).slice(0,-1),{arrow:true})}
  const ns=s.map((x,i)=>{const a=-Math.PI/2+i*2*Math.PI/s.length,n=node(x,c,'',i);n.style.left=(50+35*Math.cos(a))+'%';n.style.top=(50+38*Math.sin(a))+'%';return n});
  return linked(el('div',{class:'dg cyc'},el('div',{class:'hub'},d.hub||''),ns),()=>ns.map((n,i)=>[n,ns[(i+1)%ns.length],'arc']),{arrow:true})},
 timeline(d,c){const e=d.events.filter(x=>vis(x,c.level)),dots=[];
  if(d.scene==='morava'&&c.width>=760)return moravaScene(e,c);
  if(c.width<560)return el('div',{},d.note?el('p',{class:'sub'},d.note):null,el('div',{class:'dg tl-list'},e.map((x,i)=>el('div',{class:'ev'},el('span',{class:'y'},x.y),node(x,c,'',i)))));
  const g=el('div',{class:'dg tl',style:'--c:'+e.length},e.map(x=>{const dot=el('span',{class:'dot'});dots.push(dot);return el('div',{class:'ev'},el('span',{class:'y'},x.y),dot,node(x,c,'',e.indexOf(x)))}));
  linked(g,()=>dots.slice(0,-1).map((p,i)=>[p,dots[i+1]]));
  return el('div',{},d.note?el('p',{class:'sub'},d.note):null,el('div',{class:'fig'},g))},
 venn(d,c){if(d.scene==='cells'&&c.width>=560)return cellsScene(d,c);const side=(h,l,i)=>el('div',{class:'side'},h?el('h4',{},h):null,l.filter(x=>vis(x,c.level)).map(x=>node(x,c,'',i)));return el('div',{class:'dg venn'},side(d.a,d.left,0),side('Spoločné',d.mid,4),side(d.b,d.right,2))},
 ttable(d,c){const r=d.rows.filter(x=>vis(x[0],c.level));return el('div',{class:'dg tt'},el('h4',{style:'--c:'+W(0)},d.a),el('h4',{style:'--c:'+W(3)},d.b),r.flatMap(p=>[node(p[0],c,'',0),node(p[1],c,'',3)]))},
 fish(d,c){const g=d.groups.filter(x=>vis(x,c.level)),head=node({t:d.problem},c,'strong keep');
  const grp=(x,top)=>{const hue=g.indexOf(x),h=node(x,c,'mid',hue),it=(x.items||[]).filter(y=>vis(y,c.level)).map(y=>node(y,c,'',hue));h._hue=hue;return{h,box:el('div',{class:'g'},top?[...it,h]:[h,...it])}};
  if(c.width<560)return el('div',{class:'dg fish-list'},head,g.map(x=>grp(x,false).box));
  const m=Math.ceil(g.length/2),top=g.slice(0,m).map(x=>grp(x,true)),low=g.slice(m).map(x=>grp(x,false)),anc=Array.from({length:m},()=>el('i',{}));
  const links=[...top.map((x,i)=>[x.h,anc[i],null,W(x.h._hue)]),...low.map((x,i)=>[x.h,anc[i],null,W(x.h._hue)]),...anc.map((a,i)=>[a,anc[i+1]||head])];
  const box=el('div',{class:'dg fish',style:'--m:'+m},el('div',{class:'bones'},el('div',{class:'row'},top.map(x=>x.box)),el('div',{class:'anc'},anc),el('div',{class:'row low'},low.map(x=>x.box))),head);
  return linked(box,()=>links,{arrow:false})},
 tree(d,c){const root=node(d.root,c,'strong keep'),k=d.root.kids.filter(x=>vis(x,c.level)),links=[],lv2=k.map((x,i)=>{const n=node(x,c,'mid',i);links.push([root,n,'v',W(i)]);return n}),lv3=k.flatMap((x,i)=>(x.kids||[]).filter(y=>vis(y,c.level)).map(y=>{const n=node(y,c,'',i);links.push([lv2[i],n,'v',W(i)]);return n}));
  const b=el('div',{class:'dg tree'+(c.width<560?' narrow':'')},el('div',{class:'lv'},root),el('div',{class:'lv'},lv2),el('div',{class:'lv'},lv3));linked(b,()=>links);return el('div',{class:'tree-wrap'},b)},
 cards(d,c){return el('div',{class:'dg cards'},d.filter(x=>vis(x,c.level)).map((x,i)=>{const b=el('button',{class:'card',type:'button',style:'--c:'+W(i)}),show=on=>{b.replaceChildren(el('small',{},on?'Odpoveď':'Otázka'),el('span',{},on?(c.level===4&&x.e)||x.a:x.q));b.classList.toggle('on',on);b.dataset.on=on?'1':''};show(false);b.addEventListener('click',()=>show(!b.dataset.on));return b}))},
 quiz(d,c){return el('div',{class:'dg quiz'},d.filter(x=>vis(x,c.level)).map(x=>{const why=el('div',{class:'why',hidden:true},x.w);const q=el('div',{class:'q'},el('p',{},x.q),x.o.map((o,i)=>el('button',{type:'button',onclick(ev){q.querySelectorAll('button').forEach(b=>b.classList.remove('good','badc'));ev.currentTarget.classList.add(i===x.k?'good':'badc');why.hidden=false;why.textContent=(i===x.k?'Správne. ':'Skúste ešte raz. ')+x.w}},o)),why);return q}))},
 vvn(d,c){const col=(h,l,i)=>el('div',{class:'c',style:'--c:'+W(i)},el('h4',{},h),l.map(x=>node(x,{...c,hide:false},'',i)));return el('div',{class:'dg vvn'},col('Viem',d.know,0),col('Chcem vedieť',d.want,3),col('Naučil/a som sa',d.learned,2))}
};
function renderForm(form,data,ctx){const out=R[form](data,ctx);if(ctx.sheet)out.querySelectorAll('[data-anim],animate,animateMotion,animateTransform').forEach(a=>a.remove());return ctx.level===4?el('div',{class:'easy'},out):out}

/* ---------- ilustrované scény ---------- */
function waterSVG(){return uniqIds(waterSVG0())}
function waterSVG0(){
 // Ukážková scéna kolobehu vody: krajina v reze (pôda, štrk, podzemná voda), more, hory so snehom, les, dedina.
 // Body pre popisky (v % plochy 1200 × 640): Vyparovanie 75/47, Výpar z rastlín 37/56, Kondenzácia 55/10, Zrážky 17/42, Vsakovanie 20/87, Odtok do mora 50/74.
 const R=(a,b,i)=>a+((Math.sin(i*12.9898+4.1)*43758.5453%1+1)%1)*(b-a),f=n=>n.toFixed(1),A='repeatCount="indefinite"';
 const cloud=(x,y,k,top,bot,id)=>`<g transform="translate(${x} ${y}) scale(${k})"><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><g fill="url(#${id})"><circle cx="-62" cy="14" r="40"/><circle cx="-14" cy="-16" r="56"/><circle cx="46" cy="0" r="46"/><circle cx="88" cy="22" r="30"/><rect x="-100" y="14" width="218" height="44" rx="22"/></g><path d="M-92 52h200" stroke="${bot}" stroke-width="10" stroke-linecap="round" opacity=".5"/></g>`;
 // dážď pod tmavým oblakom
 let rain='';for(let i=0;i<30;i++){const x=R(110,240,i),y=R(180,215,i+7),d=f(R(.7,1.05,i+3)),b=f(R(0,1,i+11));rain+=`<path d="M${f(x)} ${f(y)}l-5 22" stroke="#3d8fd9" stroke-width="3.500" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;-22 120" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="${d}s" begin="-${b}s" ${A}/></path>`}
 // sneh nad štítom
 let snow='';for(let i=0;i<8;i++){const x=R(232,330,i+40),d=f(R(3.2,4.4,i+5)),b=f(R(0,4,i+19));snow+=`<g transform="translate(${f(x)} 196)"><g><g stroke="#5d86c9" stroke-width="6" stroke-linecap="round"><path d="M0-8v16M-6.900-4l13.800 8M-6.900 4l13.800-8"/></g><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M0-8v16M-6.900-4l13.800 8M-6.900 4l13.800-8"/></g><animateTransform attributeName="transform" type="translate" values="0 0;8 26;-6 54;4 80" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.75;1" dur="${d}s" begin="-${b}s" ${A}/></g></g>`}
 // výpar z mora: vlniace sa pásy pary stúpajú a strácajú sa
 let vap='';for(let i=0;i<8;i++){const x=790+i*48,d=f(3.2+(i%3)*.6),b=f(i*.45);vap+=`<path d="M${x} 440c-14-22 14-38 0-60s14-38 0-60s14-38 0-60" fill="none" stroke="#fff" stroke-width="${i%2?5:7}" stroke-linecap="round" stroke-dasharray="22 26" opacity="0"><animate attributeName="stroke-dashoffset" values="0;-144" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;.85;0" dur="${d}s" begin="-${b}s" ${A}/></path>`}
 // výpar z korún stromov
 let tvap='';for(let i=0;i<5;i++){const x=400+i*34,d=f(3.4+(i%2)*.7),b=f(i*.7);tvap+=`<path d="M${x} 392c-8-14 8-24 0-38s8-24 0-38" fill="none" stroke="#f4fbff" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 18" opacity="0"><animate attributeName="stroke-dashoffset" values="0;-64" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;.9;0" dur="${d}s" begin="-${b}s" ${A}/></path>`}
 // listnaté a ihličnaté stromy
 const tree=(x,y,k,i)=>i%3===2?`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-4" width="6" height="12" fill="#6b4a2f"/><path d="M0-58l20 36h-9l15 26h-52l15-26h-9z" fill="#1f7a4c"/><path d="M0-58l20 36h-9l15 26h-26z" fill="#17603b"/></g>`
  :`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 8v-26h6v26z" fill="#7a5233"/><circle cx="0" cy="-34" r="22" fill="${i%2?'#3fae5c':'#47b865'}"/><circle cx="-13" cy="-24" r="14" fill="#2f9a4e"/><circle cx="13" cy="-22" r="15" fill="#2f9a4e"/><circle cx="-6" cy="-42" r="9" fill="#7fd48d" opacity=".7"/></g>`;
 let forest='';[[388,432,.95],[420,428,1.1],[452,434,.9],[484,429,1.05],[516,436,.85],[548,431,1],[404,446,.8],[468,447,.85],[532,448,.8],[30,438,.7],[64,444,.8],[98,440,.65]].forEach(([x,y,k],i)=>forest+=tree(x,y,k,i));
 // korene pod lesom a kvapky, ktoré vsakujú
 let roots='';[388,420,452,484,516,548].forEach((x,i)=>roots+=`<path d="M${x} 478c-4 14 6 22-2 36M${x} 486c8 8 18 10 22 22M${x} 486c-8 6-16 8-20 18" fill="none" stroke="#5d3d24" stroke-width="2.200" stroke-linecap="round" opacity=".75"/>`);
 let seep='';for(let i=0;i<9;i++){const x=R(110,360,i+60),d=f(R(3.4,4.8,i+2)),b=f(R(0,4.5,i+33));seep+=`<path d="M${f(x)} 486c3 5 5 8 5 11a5 5 0 0 1-10 0c0-3 2-6 5-11z" fill="#4aa8f0" stroke="#d6f0ff" stroke-width="1.500"><animateTransform attributeName="transform" type="translate" values="0 0;${i%2?6:-6} 46;0 96" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="${d}s" begin="-${b}s" ${A}/></path>`}
 // podzemná voda tečie k moru
 let gw='';for(let i=0;i<6;i++){const y=598+(i%3)*14,d=f(5+(i%3)),b=f(i*.9);gw+=`<path d="M${40+i*20} ${y}h120l-10-7m10 7l-10 7" fill="none" stroke="#bfe6ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;600 0" dur="${d}s" begin="-${b}s" ${A}/><animate attributeName="opacity" values="0;.9;.9;0" keyTimes="0;.1;.85;1" dur="${d}s" begin="-${b}s" ${A}/></path>`}
 let grav='';for(let i=0;i<70;i++)grav+=`<circle cx="${f(R(0,740,i+90))}" cy="${f(R(532,578,i+300))}" r="${f(R(2,5.500,i+7))}" fill="${i%3?'#c9a271':'#a98257'}"/>`;
 let sand='';for(let i=0;i<60;i++)sand+=`<circle cx="${f(R(0,760,i+500))}" cy="${f(R(588,636,i+800))}" r="${f(R(1.500,3.200,i+3))}" fill="#e8f5ff" opacity=".55"/>`;
 // slnečné lúče k moru a trblietanie hladiny
 let beams='';for(let i=0;i<3;i++)beams+=`<path d="M${1040-i*40} ${150+i*6}L${930-i*70} 425" stroke="#ffcf4a" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 16" opacity=".75"><animate attributeName="stroke-dashoffset" values="0;-52" dur="1.600s" ${A}/></path>`;
 let glit='';for(let i=0;i<10;i++){const x=R(780,1180,i+70),y=R(452,520,i+120),b=f(R(0,2,i+5));glit+=`<path d="M${f(x-9)} ${f(y)}h18" stroke="#fff6cc" stroke-width="3" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.95;0" dur="2s" begin="-${b}s" ${A}/></path>`}
 const birds=[[560,190,0],[600,176,.4],[628,198,.8]].map(([x,y,b])=>`<path d="M${x-12} ${y}q6-8 12 0q6-8 12 0" fill="none" stroke="#24345f" stroke-width="2.600" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;-60 -10;-120 0" dur="14s" begin="-${b}s" ${A}/><animate attributeName="d" values="M${x-12} ${y}q6-8 12 0q6-8 12 0;M${x-12} ${y}q6 4 12 0q6 4 12 0;M${x-12} ${y}q6-8 12 0q6-8 12 0" dur=".9s" begin="-${b}s" ${A}/></path>`).join('');
 const rays=Array.from({length:12},(_,i)=>`<rect x="-5" y="-96" width="10" height="24" rx="5" fill="#ffb627" transform="rotate(${i*30})"/>`).join('');
 const loop='M880 440C900 300 830 125 680 108C540 92 330 95 250 150C175 202 170 330 215 420C250 495 250 540 330 548C460 560 640 540 760 500C820 480 860 462 880 440Z';
 const river='M352 168C372 214 336 248 368 290S430 338 420 380S470 428 540 446S660 452 716 458';
 return `<svg viewBox="0 0 1200 640" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
 <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9be6"/><stop offset=".65" stop-color="#9fdcff"/><stop offset="1" stop-color="#eefaff"/></linearGradient>
 <radialGradient id="wsun"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffe066" stop-opacity=".55"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
 <linearGradient id="wsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb0ee"/><stop offset=".45" stop-color="#1d78c9"/><stop offset="1" stop-color="#0d3f84"/></linearGradient>
 <linearGradient id="wmtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a9cc4"/><stop offset="1" stop-color="#5d7299"/></linearGradient>
 <linearGradient id="wsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c5c37"/><stop offset="1" stop-color="#6e4527"/></linearGradient>
 <linearGradient id="waq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa6d8"/><stop offset="1" stop-color="#3f7fbf"/></linearGradient>
 <linearGradient id="wgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dcf6b"/><stop offset="1" stop-color="#4fae5a"/></linearGradient>
 <clipPath id="wsoilclip"><path d="M0 470Q360 462 700 476L742 470L760 640H0Z"/></clipPath></defs>
 <rect width="1200" height="470" fill="url(#wsky)"/>
 <g transform="translate(1080 96)"><circle r="150" fill="url(#wsun)"><animate attributeName="r" values="140;160;140" dur="5s" ${A}/></circle><g>${rays}<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="48s" ${A}/></g><circle r="58" fill="#ffd23f"/><circle r="46" fill="#ffe16b"/></g>
 ${beams}
 <path d="M0 400Q140 340 300 372T620 360Q800 352 920 400Q960 418 990 438H0Z" fill="#b9d7ee"/>
 <path d="M-30 452L168 178L232 250L348 102L470 300L566 452Z" fill="url(#wmtn)"/><path d="M348 102L470 300L566 452H412L380 300Z" fill="#4f6489" opacity=".55"/><path d="M168 178L232 250L200 452H120Z" fill="#4f6489" opacity=".35"/>
 <path d="M348 102L316 150L334 144L350 164L368 146L384 160L398 146L384 126Z" fill="#fff"/><path d="M168 178L144 212L160 206L174 222L188 208L200 214L190 194Z" fill="#fff"/>
 <path d="M0 446Q300 420 560 438T760 452L742 476Q380 462 0 474Z" fill="url(#wgrass)"/>
 <path d="${river}" fill="none" stroke="#2b8fd6" stroke-width="12" stroke-linecap="round"/><path d="${river}" fill="none" stroke="#c9eeff" stroke-width="3" stroke-dasharray="12 20" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="0;-64" dur="1.800s" ${A}/></path>
 ${forest}
 <g><path d="M606 420h30v22h-30zM642 426h24v18h-24z" fill="#fff8ec" stroke="#b5503c" stroke-width="2"/><path d="M602 420l19-16 19 16zM639 426l15-13 15 13z" fill="#d9583e"/><rect x="616" y="429" width="9" height="13" fill="#7a5233"/><rect x="647" y="431" width="8" height="7" fill="#9fd8ff"/></g>
 <g clip-path="url(#wsoilclip)"><rect y="460" width="770" height="70" fill="url(#wsoil)"/><rect y="528" width="770" height="54" fill="#d9b382"/>${grav}<rect y="582" width="770" height="60" fill="url(#waq)"/>${sand}${gw}<path d="M0 528h770M0 582h770" stroke="#5d3d24" stroke-width="2" opacity=".35"/></g>
 ${roots}${seep}
 <path d="M700 446Q900 430 1200 436V640H760Q736 540 700 446Z" fill="url(#wsea)"/><path d="M720 446Q900 432 1200 438" fill="none" stroke="#bfeaff" stroke-width="4"/>
 <g fill="none" stroke="#a8e0ff" stroke-width="3.500" stroke-linecap="round" opacity=".75"><path d="M790 492q20-12 40 0t40 0"><animateTransform attributeName="transform" type="translate" values="0 0;24 0;0 0" dur="5s" ${A}/></path><path d="M960 540q20-12 40 0t40 0"><animateTransform attributeName="transform" type="translate" values="0 0;-24 0;0 0" dur="6s" ${A}/></path><path d="M1080 600q20-12 40 0t40 0"><animateTransform attributeName="transform" type="translate" values="0 0;18 0;0 0" dur="5.500s" ${A}/></path></g>
 ${glit}
 <g data-anim="1"><g><path d="M1010 452h64l-10 14h-46z" fill="#c0563b"/><path d="M1040 452v-58l30 50z" fill="#fff"/><path d="M1036 452v-46l-22 40z" fill="#ffd9a8"/><animateTransform attributeName="transform" type="translate" values="0 0;0 4;0 0" dur="3s" ${A}/></g></g>
 ${vap}${tvap}${birds}
 ${cloud(215,135,1.15,'#8e9cba','#5c6a8c','wc1')}${rain}${snow}
 <g transform="translate(668 82)"><g>${cloud(0,0,1,'#ffffff','#d5e6f5','wc2')}<animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="6s" ${A}/></g>${[[-40,10],[10,-6],[50,16],[-10,26],[30,34]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3.500" fill="#7cc4f2" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="-${i*.6}s" ${A}/></circle>`).join('')}</g>
 <g><g>${cloud(960,210,.42,'#ffffff','#dcebf7','wc3')}</g><animateTransform attributeName="transform" type="translate" values="0 0;-60 6;0 0" dur="24s" ${A}/></g>
 <path d="${loop}" fill="none" stroke="#e5376b" stroke-width="6" stroke-linecap="round" opacity=".9"/><path d="${loop}" fill="none" stroke="#fff" stroke-width="2.200" stroke-dasharray="4 11" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="0;-60" dur="3s" ${A}/></path>
 <g data-anim="1"><g><path d="M0-24C9-10 16 0 16 10a16 16 0 0 1-32 0C-16 0-9-10 0-24z" fill="#1f86e8" stroke="#fff" stroke-width="3"/><ellipse cx="-5" cy="-2" rx="4" ry="6" fill="#9fd6ff" opacity=".8"/><circle cx="-5" cy="9" r="3.200" fill="#fff"/><circle cx="5" cy="9" r="3.200" fill="#fff"/><circle cx="-4.500" cy="9.500" r="1.600" fill="#16214d"/><circle cx="5.500" cy="9.500" r="1.600" fill="#16214d"/><path d="M-5 16q5 4 10 0" fill="none" stroke="#16214d" stroke-width="1.800" stroke-linecap="round"/><animateMotion dur="14s" ${A} path="${loop}"/></g></g></svg>`}
function waterScene(d,c){const lv=c.level,s=d.steps.filter(x=>vis(x,lv)),sc=el('div',{class:'scene',html:waterSVG()});
 const ns=s.map((x,i)=>{const n=node(x,c,'',i);n.dataset.no=i+1;const lab=el('span',{},c.hide?(c.sheet?'':'?'):norm(x).t),pin=el('button',{class:'pin',type:'button','data-x':x.at[0],'data-y':x.at[1],style:`left:${x.at[0]}%;top:${x.at[1]}%;--c:${W(i)}`,'aria-label':'Krok '+(i+1),onclick:()=>{if(n.classList.contains('hid'))n.click()}},el('i',{},i+1),lab);n._pin=pin;if(c.hide)n.addEventListener('click',()=>{lab.textContent=norm(x).t;sc._lay?.()});sc.append(pin);return n});
 pinLayout(sc);motionBtn(sc);
 return el('div',{class:'dg scenewrap side'},sc,el('div',{class:'strip'},ns))}
function moravaSVG(path){let st='';for(let i=0;i<40;i++)st+=`<circle cx="${i*97%1200}" cy="${i*61%230}" r="${1+i%3*.6}" fill="#fff" opacity="${.3+i%4*.18}"/>`;
 let pal='';for(let i=0;i<34;i++)pal+=`<path d="M${820+i*9} 452v-${26+i%3*5}l4-7 4 7v${26+i%3*5}z" fill="#3d2a4a"/>`;
 let pine='';for(let i=0;i<26;i++){const x=i*48+(i*31%20),y=500+(i*17%26),h=36+(i*13%22);pine+=`<path d="M${x} ${y-h}l${(h*.32).toFixed(1)} ${h}h${(-h*.64).toFixed(1)}z" fill="#183a3f"/>`}
 return `<svg viewBox="0 0 1200 600" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1b4b"/><stop offset=".55" stop-color="#7a3b82"/><stop offset=".85" stop-color="#f08a5d"/><stop offset="1" stop-color="#ffc56b"/></linearGradient></defs>
 <rect width="1200" height="600" fill="url(#dusk)"/>${st}<circle cx="170" cy="110" r="44" fill="#fff2c9"/><circle cx="188" cy="100" r="40" fill="#2b2558"/>
 <path d="M0 420Q200 330 420 400T840 380T1200 410V600H0Z" fill="#4a3468"/>
 <path d="M0 470Q260 400 560 462T1200 440V600H0Z" fill="#2e4a58"/>${pal}
 <path d="M880 424h44v-40l12-14 12 14v40h46v30H880z" fill="#3d2a4a"/><path d="M930 454v-16a8 8 0 0 1 14 0v16z" fill="#ffc56b"/>
 ${pine}<path d="M0 540Q400 505 1200 546V600H0Z" fill="#14292f"/>
 <path d="${path}" fill="none" stroke="#ff8fb6" stroke-width="8" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff" stroke-width="2.400" stroke-dasharray="5 12" stroke-linecap="round"/></svg>`}
function moravaScene(e,c){const lv=c.level,PATH='M30 300C150 170 250 420 400 310S640 170 780 300S1020 420 1175 270';
 const sc=el('div',{class:'scene mv',html:uniqIds(moravaSVG(PATH))}),pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',PATH);const L=pa.getTotalLength();
 const ns=e.map((x,i)=>{const pt=pa.getPointAtLength(L*(i+.5)/e.length),n=node({...x,ic:null},c,'',i);n.dataset.no=x.y;const lab=el('span',{},c.hide?'':txt({t:x.t},lv)),up=i%2===0;
  const m=el('div',{class:'med',style:`left:${pt.x/12}%;top:${pt.y/6+(up?-3:3)}%;--c:${W(i)}`},up?[lab,el('b',{},x.y),el('div',{class:'disc'},ic(x.ic,''))]:[el('div',{class:'disc'},ic(x.ic,'')),el('b',{},x.y),lab]);n._pin=m;if(c.hide)n.addEventListener('click',()=>{lab.textContent=x.t});sc.append(m);return n});
 const strip=el('div',{class:'strip tlstrip'},ns);ns.forEach(n=>{n.dataset.no=ns.indexOf(n)+1});return el('div',{class:'dg scenewrap'},sc,strip)}
const CELLAT={'bunková stena':[[4.8,70]],'chloroplasty':[[36,76]],'veľká vakuola':[[27,50]],'jadro':[[14,33],[71,42]],'cytoplazmatická membrána':[[23,87],[80,90]],'mitochondrie':[[14,70],[64,66]]};
function cellsSVG(){const ch=[[110,100],[90,270],[440,120],[452,280],[440,400],[120,395],[300,410]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*40})"><ellipse rx="30" ry="16" fill="#3fa34d"/><path d="M-20 0h40M-14-6h28M-14 6h28" stroke="#a7e39f" stroke-width="2"/></g>`).join('');
 const mt=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="42" ry="20" fill="#f08a24"/><path d="M-30 0l9-11 9 22 9-22 9 22 9-22 9 11" fill="none" stroke="#ffe0b8" stroke-width="3"/></g>`;
 const nuc=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#a678d8" stroke="#6d3fb0" stroke-width="5"/><circle cx="${x+10}" cy="${y-6}" r="${r*.33}" fill="#5b2d9e"/>`;
 return `<svg viewBox="0 0 1200 520" aria-hidden="true"><rect x="48" y="30" width="470" height="440" rx="44" fill="#d8efc4" stroke="#5a9e3c" stroke-width="20"/><rect x="66" y="48" width="434" height="404" rx="30" fill="none" stroke="#8cc763" stroke-width="5"/><ellipse cx="322" cy="250" rx="104" ry="150" fill="#bfe6f5" stroke="#68b8dc" stroke-width="5"/>${nuc(165,170,62)}${mt(170,360,-20)}${ch}
 <path d="M690 150C760 30 990 20 1080 125C1165 225 1125 395 1010 445C880 498 710 450 672 330C655 270 660 205 690 150Z" fill="#fcdcd2" stroke="#e0786a" stroke-width="9"/>${nuc(850,215,66)}${mt(770,345,30)}${mt(1000,150,-30)}${mt(990,340,15)}<g fill="#fff" stroke="#e0a79a" stroke-width="3"><circle cx="960" cy="240" r="17"/><circle cx="880" cy="385" r="13"/><circle cx="1060" cy="250" r="11"/></g>
 <g font-family="Bricolage Grotesque,sans-serif" font-weight="700" font-size="26" text-anchor="middle" fill="#16214d"></g></svg>`}
function cellsScene(d,c){const lv=c.level,sc=el('div',{class:'scene ce',html:uniqIds(cellsSVG())}),links=[];let hue=0;
 const side=(h,l)=>el('div',{class:'lc'},el('h4',{},h),l.filter(x=>vis(x,lv)).map(x=>{const t=norm(x).t,at=CELLAT[t],i=hue++,n=node(x,c,'',i);(at||[]).forEach(([a,b])=>{const dot=el('span',{class:'an',style:`left:${a}%;top:${b}%;--c:${W(i)}`});sc.append(dot);links.push([n,dot,null,W(i)])});return n}));
 const lab=el('div',{class:'labels'},side(d.a,d.left),side('Spoločné',d.mid),side(d.b,d.right));
 return linked(el('div',{class:'dg cells'},sc,lab),()=>links)}

/* ---------- kreslenie štúdia ---------- */
function paintBrief(){
 $('#fTopic').value=S.topic.title;$('#fSubject').value=S.topic.subject;$('#fGrade').value=S.topic.grade;$('#fGoal').value=S.goal;
 for(const b of document.querySelectorAll('#samples .chip'))b.setAttribute('aria-pressed',b.dataset.k===S.key);
}
function paintRail(){
 const r=$('#rail'),rec=recOf(S.topic);r.replaceChildren(...FORMS.filter(f=>(f.id!=='pics'&&f.id!=='sim')||S.topic.forms[f.id]).sort((a,b)=>(S.topic.forms[a.id]?0:1)-(S.topic.forms[b.id]?0:1)).map(f=>{const has=!!S.topic.forms[f.id];
  return el('button',{type:'button',class:(has?'':'none ')+(f.id===rec?'rec':''),'aria-pressed':String(S.form===f.id),title:has?f.n:f.n+': túto podobu pripraví AI, trvá to asi minútu',onclick(){S.form=f.id;paintAll()}},ic(f.ic,''),f.n)}));
}
function paintLevels(){
 $('#levels').replaceChildren(...LEVELS.map(([v,n])=>el('button',{type:'button','aria-pressed':String(S.level===v),title:v===4?'Zjednodušená úroveň pre žiakov so ŠVVP':null,onclick(){S.level=v;paintAll()}},n)));
 const h=$('#hideBtn');h.replaceChildren(ic('eye',''),S.hide?'Ukázať všetko':S.form==='sim'?'Skryť výsledky':'Zakryť pojmy');h.setAttribute('aria-pressed',String(S.hide));
 const can=['cards','quiz','vvn'].includes(S.form);h.disabled=can;h.title=can?'Táto podoba už pracuje s odkrývaním sama.':'';
}
function flipSnap(){const m=new Map();document.querySelectorAll('#canvas .n[data-k]').forEach(n=>{if(!m.has(n.dataset.k))m.set(n.dataset.k,n.getBoundingClientRect())});return m}
function flipPlay(m){settle();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let i=0;document.querySelectorAll('#canvas .n[data-k]').forEach(n=>{const a=m.get(n.dataset.k),b=n.getBoundingClientRect();if(a&&n.animate){n.animate([{translate:`${a.left-b.left}px ${a.top-b.top}px`},{translate:'0 0'}],{duration:620,easing:'cubic-bezier(.2,.85,.2,1)'})}else if(n.animate){n.animate([{opacity:0,scale:.7},{opacity:1,scale:1}],{duration:380,delay:Math.min(i++*35,420),easing:'ease-out',fill:'backwards'})}})}
let flipT;function settle(){clearTimeout(flipT);flipT=setTimeout(()=>document.querySelectorAll('#canvas .dg').forEach(d=>{d.querySelector(':scope>.threads')?.classList.add('still');d._draw?.()}),1000)}
function speakToggle(){const b=el('button',{type:'button',class:'linkbtn speak-tg',id:'speakTg','aria-pressed':String(SPEECH.on),onclick:()=>{SPEECH.on=!SPEECH.on;try{localStorage.setItem('klbko-hlas',SPEECH.on?'1':'0')}catch(e){}if(!SPEECH.on){try{speechSynthesis.cancel()}catch(e){}try{SPEECH.audio?.pause()}catch(e){}}paintSpeak()}},ic('sound',''),el('span',{},''));paintSpeak(b);return b}
function paintSpeak(b=document.getElementById('speakTg')){if(!b)return;b.setAttribute('aria-pressed',String(SPEECH.on));b.lastChild.textContent=SPEECH.on?'Čítanie nahlas: zapnuté (ťuknite na obrázok alebo popisku)':'Čítanie nahlas: vypnuté'}
function paintCanvas(){
 const c=$('#canvas'),f=F[S.form],data=S.topic.forms[S.form],snap=flipSnap();
 c.querySelectorAll('.dg').forEach(d=>d._ro?.disconnect());
 const head=[el('h2',{},S.topic.title),el('div',{class:'sub'},`${f.n} · ${+S.topic.grade===0?S.topic.subject:gL(S.topic.grade)+' · '+S.topic.subject}`)];
 if(!data){
  const s=sample;c.replaceChildren(...head,el('p',{},`Podobu ${f.n} pre túto tému ešte nemáme.`),
   s?el('button',{class:'btn main',type:'button',onclick:()=>genForm(S.form)},'Pripraviť túto podobu cez AI'):'');return}
 const w=Math.max(200,c.clientWidth-36);
 if(S.hide&&S.form==='pics')head.push(el('div',{class:'note-hide'},'Popisky sú skryté. Deti hádajú, čo je na obrázku.'));
 else if(S.hide&&S.form==='sim')head.push(el('div',{class:'note-hide'},'Výsledky sú skryté. Žiaci najprv odhadnú, potom ich odkryjete.'));
 else if(S.hide&&!['cards','quiz','vvn'].includes(S.form))head.push(el('div',{class:'note-hide'},'Ťuknite na pojem a odkryte ho.'));
 const tg=[];if(isMS()&&canSpeak())tg.push(speakToggle());if(S.topic.snd&&['scene','pics','cycle','timeline','mind','tree'].includes(S.form))tg.push(sndToggle());if(tg.length)head.push(tg.length>1?el('div',{class:'tgrow'},tg):tg[0]);
 const body=renderForm(S.form,data,{level:S.level,hide:S.hide,width:w});c.replaceChildren(...head,body);
 if(S.topic.snd){const bar=sndMark(body);if(bar)body.before(bar)}
 if(S.form==='scene'&&data.svg&&!document.body.classList.contains('student')){const ct=colorTools(data);if(ct)c.append(ct)}
 flipPlay(snap);
}
function paintWhy(){
 const t=S.topic,rec=recOf(t),byGoal=rec!==(t.rec||KIND[t.kind]?.f),p=$('#whyPanel');if(!p)return;
 const reason=byGoal?(S.goal==='aktivacia'?'Na začiatku hodiny žiaci najprv sami pomenujú, čo už vedia a čo chcú zistiť.':'Pri tomto cieli hodiny si žiaci učivo vybavujú z pamäti, a to najviac pomáha zapamätaniu.'):(t.why?.[rec]||`Táto podoba sa pre typ učiva ${KIND[t.kind]?.n||''} hodí najviac.`);
 const kids=[el('div',{class:'kind'},'Typ učiva: '+(KIND[t.kind]?.n||'iný')),el('h3',{},'Odporúčam: '+F[rec].n),el('p',{},reason)];
 const alts=(t.alts||[]).filter(a=>a[0]!==rec).slice(0,3);
 if(alts.length)kids.push(el('div',{class:'alts'},alts.map(([id,w])=>el('button',{type:'button',onclick(){S.form=id;paintAll()}},el('b',{},F[id].n),el('small',{},w)))));
 p.replaceChildren(...kids);
}
const stdCache={};
function paintSvpMs(){const t=S.topic,p=$('#svpPanel'),src=el('a',{href:MS_SVP,target:'_blank',rel:'noopener'},'ŠVP pre predprimárne vzdelávanie (PDF)');
 p.replaceChildren(el('h3',{},'Štandardy'),el('p',{class:'kind'},'ŠVP pre predprimárne vzdelávanie v materských školách (2016)'),
  (t.svpms||[]).length?el('ul',{class:'std'},t.svpms.map(x=>el('li',{},x.t,el('small',{},`${x.kind||'výkonový štandard'} · ${x.where}`)))):el('p',{class:'warn'},'Pri vlastnej téme pre MŠ Klbko štandardy zatiaľ nevyberá. Nájdete ich v dokumente nižšie.'),
  el('p',{class:'grnote'},'Výkonové štandardy ŠVP pre MŠ opisujú, čo dieťa zvládne na konci predprimárneho vzdelávania. Pri mladších deťoch sú cieľom, ku ktorému sa smeruje.'),el('p',{},src))}
function paintSvp(){
 if(+S.topic.grade===0){paintSvpMs();return}
 const t=S.topic,prog=S.prog==='v2015'?'2015':'2023',p=$('#svpPanel');
 const tabs=el('div',{class:'prog',role:'group','aria-label':'Štátny vzdelávací program'},[['v2023','ŠVP 2023'],['v2015','ŠVP 2015']].map(([id,n])=>el('button',{type:'button','aria-pressed':String(S.prog===id),onclick(){S.prog=id;paintSvp()}},n)));
 const box=el('div',{},el('p',{class:'warn'},'Hľadám štandardy…'));p.replaceChildren(el('h3',{},'Štandardy'),tabs,box);
 const draw=(items,exact)=>{if(S.topic!==t||(S.prog==='v2015'?'2015':'2023')!==prog)return;
  if(!items.length){box.replaceChildren(el('p',{class:'warn'},'V tomto programe sme k téme nenašli zodpovedajúci štandard. Vyberte ho prosím sami.'));return}
  box.replaceChildren(prog==='2023'&&t.svpnote?el('p',{class:'grnote svpnote'},t.svpnote):'',exact===false?el('p',{class:'warn'},'Pre tento ročník sme zhodu nenašli, zobrazujeme najbližšie štandardy z iných ročníkov.'):'',el('ul',{class:'std'},items.map(x=>{const g=/^(\d)\. ročník/.exec(x.where);return el('li',{},x.text,el('small',{},`${x.kind} · ${x.where} · `,el('a',{href:x.url+'#page='+x.page,target:'_blank',rel:'noopener'},'strana '+x.page)),g&&+g[1]!==S.topic.grade?el('small',{class:'grnote'},`Podľa ŠVP 2015 sa toto učivo preberá v ${g[1]}. ročníku.`):'')})))};
 const picked=(t.picked||[]).filter(x=>x.where&&(prog==='2023'?/cyklus/.test(x.where):/ročník/.test(x.where)));
 if(picked.length){draw(picked,true);return}
 if(prog==='2023'&&t.svpnote){box.replaceChildren(el('p',{class:'grnote svpnote'},t.svpnote));return}
 const k=[t.title,t.subject,t.grade,prog].join('|');
 if(stdCache[k]){draw(stdCache[k].items,stdCache[k].exact);return}
 const q=new URLSearchParams({title:t.title,subject:t.subject,grade:t.grade,program:prog});
 http('/api/standards?'+q).then(r=>{stdCache[k]=r;draw(r.items,r.exact)}).catch(()=>box.replaceChildren(el('p',{class:'warn'},'Štandardy sa nepodarilo načítať.')));
}
function guideBoxes(g){const it=(l,hue)=>el('div',{class:'g-list'},l.map(([a,b])=>el('div',{class:'g-item',style:'--c:'+W(hue)},el('b',{},a),b)));
 return{primer:el('div',{class:'g-box'},el('h3',{},'Téma za minútu'),el('p',{},g.primer)),
  steps:el('div',{class:'g-box'},el('h3',{},'Priebeh hodiny'),el('ol',{class:'g-steps'},g.steps.map(s=>el('li',{},el('span',{class:'tm'},s.time),el('div',{},el('b',{},s.do),s.say?el('q',{},s.say):null,el('small',{},s.check)))))),
  traps:el('div',{class:'g-box'},el('h3',{},'Na čo si dať pozor'),it(g.traps,0)),
  qa:el('div',{class:'g-box'},el('h3',{},'Keď sa žiaci opýtajú'),it(g.qa,3)),
  tips:g.tips?.length?el('div',{class:'g-box g-tips'},el('h3',{},'Pre vašu triedu'),el('ul',{},g.tips.map(x=>el('li',{},x)))):'',
  src:g.sources?.length?el('div',{class:'g-box g-src'},el('h3',{},'Z metodík portálu Učíme'),el('ul',{},g.sources.map(x=>el('li',{},el('a',{href:x.url,target:'_blank',rel:'noopener'},x.title),x.page?` (strana ${x.page})`:'')))):''}}
function paintGuide(){const p=$('#guide'),g=S.topic.guide;
 const head=[el('h2',{},'Sprievodca hodinou'),el('p',{},'Všetko, čo potrebujete vedieť a povedať, aj keď tento predmet neučíte každý deň.')];
 if(!g){p.replaceChildren(...head,sample?el('button',{class:'btn main',type:'button',style:'justify-self:start',onclick:()=>genGuide()},'Pripraviť sprievodcu cez AI'):el('p',{class:'warn'},'Sprievodcu pripraví AI.'));return}
 const b=guideBoxes(g);p.replaceChildren(...head,el('div',{class:'g-grid'},el('div',{class:'g-col'},b.tips,b.primer,b.steps),el('div',{class:'g-col'},b.traps,b.qa,b.src)))}
function paintAll(){toTopic();paintBrief();paintRail();paintLevels();paintCanvas();paintGuide();paintWhy();paintSvp();if(S.topic&&STAT.live){track('open','',true);if(S.topic.forms?.[S.form])track('form',S.form,true)}}

/* ---------- tabuľa ---------- */
/* ---------- anonymné štatistiky (len súčty, bez cookies a bez ukladania do prehliadača) ---------- */
const STAT={q:[],seen:new Set(),rated:new Set(),live:false,tm:0};
function statTid(){const t=S.topic;if(!t)return'';if(t.lib&&t.id)return t.id;return TOPICS[S.key]?'ukazka':'vlastna'}
function track(ev,extra='',once=false){try{const k=ev+'|'+statTid()+'|'+extra;if(once){if(STAT.seen.has(k))return;STAT.seen.add(k)}STAT.q.push([ev,statTid(),extra]);if(STAT.q.length>=60)statFlush();else if(!STAT.tm)STAT.tm=setTimeout(statFlush,8000)}catch(e){}}
function lessonUsed(how){track(how);track('lesson','',true)}
function statFlush(){clearTimeout(STAT.tm);STAT.tm=0;if(!STAT.q.length)return;const body=JSON.stringify({e:STAT.q.splice(0)});try{if(navigator.sendBeacon&&navigator.sendBeacon('/api/stat',new Blob([body],{type:'application/json'})))return}catch(e){}try{fetch('/api/stat',{method:'POST',body,keepalive:true,headers:{'content-type':'application/json'}})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')statFlush()});addEventListener('pagehide',statFlush);
// Po hodine sa jedným ťuknutím opýtame, či téma pomohla (raz za tému, dobrovoľne).
function askRate(){if(document.body.classList.contains('student')||!S.topic)return;const id=statTid()+'|'+S.topic.title;if(STAT.rated.has(id))return;STAT.rated.add(id);
 const box=el('div',{class:'rate',role:'dialog','aria-label':'Hodnotenie témy'});let tm;
 const done=v=>{clearTimeout(tm);if(v){track(v);statFlush();box.replaceChildren(el('b',{},'Ďakujeme, pomáha nám to zlepšovať Klbko.'));tm=setTimeout(()=>box.remove(),2500)}else box.remove()};
 box.append(el('b',{},`Pomohla vám téma „${S.topic.title}“ na hodine?`),el('button',{class:'btn',type:'button',onclick:()=>done('up')},'👍 Áno'),el('button',{class:'btn',type:'button',onclick:()=>done('down')},'👎 Nie veľmi'),el('button',{class:'btn',type:'button','aria-label':'Zavrieť',onclick:()=>done('')},'×'));
 document.querySelector('.rate')?.remove();document.body.append(box);tm=setTimeout(()=>box.remove(),20000)}
async function statLine(){const a=$('#statLine');if(!a)return;try{const v=await (await fetch('/api/stat')).json();const n=v?.t?.lesson||0;if(n>=10){a.textContent=`Už ${n.toLocaleString('sk-SK')} hodín s Klbkom`}else a.textContent='Klbko v číslach'}catch(e){a.textContent='Klbko v číslach'}a.hidden=false}

// Dlhé slovo (napríklad Československa) sa na tabuli nesmie lámať po písmenách: písmo sa radšej zmenší.
function fitWords(host){host.querySelectorAll('.n .tx').forEach(t=>{t.style.overflowWrap='normal';t.style.minWidth='0';let fs=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&fs>10){fs-=1;t.style.fontSize=fs+'px'}})}
function openBoard(auto){
 const data=S.topic.forms[S.form];if(!data)return;lessonUsed('board');
 const root=$('#ovRoot');let hide=false,step=0,nodes=[],dg,timer=null;
 const cap=el('div',{class:'caption',role:'status','aria-live':'polite'});
 const stage=el('div',{class:'stage'}),count=el('span',{class:'count'});
 const close=()=>{clearInterval(timer);document.removeEventListener('keydown',key);root.replaceChildren();if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});askRate()};
 function apply(){nodes.forEach((n,i)=>{n.classList.toggle('veil',i>=step);n.classList.toggle('now',i===step-1);n._pin?.classList.toggle('veil',i>=step)});stage.querySelectorAll('.scene').forEach(x=>x._lay?.());const cur=nodes[step-1];if(cur){const b=cur.querySelector('.tx b'),sm=cur.querySelector('.tx small');cap.replaceChildren(el('b',{},(b||cur.querySelector('.tx'))?.textContent||''),sm?el('span',{},sm.textContent):'');cap.hidden=false;cur.scrollIntoView?.({block:'nearest',behavior:'smooth'})}else cap.hidden=true;count.textContent=nodes.length?`${Math.min(step,nodes.length)} / ${nodes.length}`:'';stage.querySelectorAll('.dg').forEach(d=>d._draw?.());prevB.disabled=step<=0;nextB.disabled=step>=nodes.length}
 function build(reset){stage.querySelectorAll('.dg').forEach(d=>d._ro?.disconnect());
  const out=renderForm(S.form,data,{level:S.level,hide,width:Math.max(stage.clientWidth,window.innerWidth-40)});stage.replaceChildren(out);
  nodes=[...stage.querySelectorAll('.n:not(.keep)')];if(reset)step=0;apply();requestAnimationFrame(()=>fitWords(stage));if(!nodes.length)cap.hidden=true;[playB,prevB,nextB,count,showAll].forEach(x=>x.hidden=!nodes.length)}
 const prevB=el('button',{class:'btn',type:'button',onclick(){if(step>0){step--;apply()}}},'Späť');
 const nextB=el('button',{class:'btn main',type:'button',onclick(){if(step<nodes.length){step++;apply()}}},'Ďalší krok');
 const playB=el('button',{class:'btn',type:'button'},'Prehrať');
 const tick=()=>{if(step<nodes.length){step++;apply()}else stop()};
 function play(){if(step>=nodes.length){step=0;apply()}clearInterval(timer);timer=setInterval(tick,2600);tick();playB.textContent='Pozastaviť';playB.classList.add('main')}
 function stop(){clearInterval(timer);timer=null;playB.textContent='Prehrať';playB.classList.remove('main')}
 playB.onclick=()=>timer?stop():play();
 const showAll=el('button',{class:'btn',type:'button',onclick(){step=nodes.length;apply()}},'Ukázať všetko');
 const hideB=el('button',{class:'btn',type:'button','aria-pressed':'false',onclick(){hide=!hide;hideB.setAttribute('aria-pressed',String(hide));hideB.textContent=hide?'Režim hádania: zapnutý':'Režim hádania';build(false)}},'Režim hádania');
 const full=el('button',{class:'btn',type:'button',onclick(){const o=document.querySelector('.ov');if(o?.requestFullscreen)o.requestFullscreen().catch(()=>{full.hidden=true});else full.hidden=true}},'Celá obrazovka');
 const ov=el('div',{class:'ov board',role:'dialog','aria-modal':'true','aria-label':'Režim tabule'},
  el('div',{class:'bar'},el('b',{},S.topic.title),playB,prevB,count,nextB,showAll,hideB,full,el('button',{class:'btn',type:'button',onclick:close},'Zavrieť')),stage,cap);
 root.replaceChildren(ov);
 const key=e=>{if(e.key==='Escape')close();else if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();nextB.click()}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();prevB.click()}};
 document.addEventListener('keydown',key);build(true);if(auto)setTimeout(play,500);else nextB.focus();
}

/* ---------- tlač ---------- */
function wordBank(host){const w=[...host.querySelectorAll('.n.hid')].map(n=>n.dataset.word).filter(Boolean);for(let i=w.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[w[i],w[j]]=[w[j],w[i]]}return w}
function qList(form,data,lv,key){
 if(form==='cards')return el('div',{class:'lines'},data.filter(x=>vis(x,lv)).flatMap(x=>[el('p',{},x.q),key?el('p',{},el('b',{},(lv===4&&x.e)||x.a)):el('i',{})]));
 if(form==='quiz')return el('ol',{},data.filter(x=>vis(x,lv)).map(x=>el('li',{},x.q,el('ul',{style:'list-style:none;padding-left:4px'},x.o.map((o,i)=>el('li',{},(key&&i===x.k?'☑ ':'☐ ')+o))))));
 return null}
function openPrint(){
 const t=S.topic,data=t.forms[S.form];if(!data)return;lessonUsed('print');
 const lv=S.level,form=S.form,isQ=form==='cards'||form==='quiz',title=`${t.title}: ${F[form].n}`,foot=`Klbko · ${+t.grade===0?t.subject:gL(t.grade)+' · '+t.subject} · úroveň ${LEVELS[lv-1][1]}`;
 const sheet=(...k)=>el('section',{class:'sheet'+(lv===4?' easy':'')},...k,el('div',{class:'foot'},foot));
 const ctxS=(hide)=>({level:lv,hide,sheet:true,width:674,icons:lv===4});
 const body1=isQ?qList(form,data,lv,false):form==='vvn'?el('div',{class:'dg vvn'},['Viem','Chcem vedieť','Naučil/a som sa'].map(h=>el('div',{class:'c'},el('h4',{},h),el('div',{class:'lines'},Array.from({length:12},()=>el('i',{}))))))
  :renderForm(form,data,ctxS(true));
 const bank=el('div',{class:'bank',hidden:true});
 const s1=sheet(el('h2',{},t.title),el('div',{class:'who'},el('span',{},'Meno:'),el('i',{}),el('span',{},'Dátum:'),el('i',{style:'flex:.5'})),el('p',{},isQ?'Odpovedz na otázky.':form==='vvn'?'Doplň tabuľku.':form==='sim'?'Odhadni výsledky a vyrieš úlohy. Overiť ich môžeš v simulácii.':'Doplň prázdne políčka. Pomôž si slovami v rámčeku.'),bank,body1);
 const s2=sheet(el('h2',{},'Kľúč riešení: '+t.title),isQ?qList(form,data,lv,true):renderForm(form,data,ctxS(false)));
 const m=t.method;
 const gb=t.guide?guideBoxes(t.guide):null;
 const s3=m?sheet(el('h2',{},'Metodický list: '+t.title),el('h3',{},'Ciele'),el('ul',{},m.goals.map(g=>el('li',{},g))),gb?[gb.primer,gb.steps,gb.traps,gb.qa]:el('ol',{},m.plan.map(([a,b])=>el('li',{},el('b',{},a+': '),b))),el('p',{},t.lib?'Téma z knižnice Klbka. Pred použitím ju prispôsobte svojej triede.':'Materiál pripravila AI. Pred použitím ho, prosím, odborne skontrolujte a prispôsobte svojej triede.')):null;
 const pages=el('div',{class:'pages'},s1,s2,s3);
 const close=()=>{$('#ovRoot').replaceChildren();askRate()};
 const saveB=el('button',{class:'btn main',type:'button',onclick:()=>window.print()},'Vytlačiť alebo uložiť ako PDF');
 const msg=el('span',{role:'status',style:'font-size:14px'});
 const ov=el('div',{class:'ov print',role:'dialog','aria-modal':'true','aria-label':'Náhľad tlače'},el('div',{class:'bar noprint'},el('b',{},'Náhľad tlače A4'),msg,saveB,el('button',{class:'btn',type:'button',onclick:close},'Zavrieť')),pages);
 $('#ovRoot').replaceChildren(ov);
 const w=wordBank(s1);if(w.length){bank.hidden=false;bank.textContent=w.join('   ·   ')}
 const fit=Math.min(1,(innerWidth-24)/794);if(fit<1)pages.style.zoom=fit;
 pages.querySelectorAll('.dg').forEach(d=>d._draw?.());
}
/* ---------- živé generovanie ---------- */
const sample=true;
function setStatus(t,err,stop){const s=$('#status');s.hidden=!t;s.className='status'+(err?' err':'');s.replaceChildren(t||'');if(stop)s.append(stop)}
function errCopy(c){return({not_granted:'Bez povolenia sa vlastná téma nedá spracovať. Vyberte niektorú z pripravených tém.',sampling_disabled:'AI nie je pre tento účet dostupná.',rate_limited:'Dosiahli ste limit používania. Skúste to o chvíľu.',session_expired:'Prihláste sa znova a skúste to ešte raz.',refused:'Túto tému sa nepodarilo spracovať. Skúste ju sformulovať inak.',invalid_json:'Výsledok sa nepodaril. Stlačte Pripraviť pomôcku ešte raz.'})[c]||'Spojenie zlyhalo. Skúste to ešte raz.'}
const http=(u,o)=>fetch(u,o).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'Chyba'),{user:j.error});return j});
async function ask(body,onOk,quiet){const qmsg=typeof quiet==='string'?quiet:'Dopĺňam Sprievodcu hodinou. ';
 const ctl=new AbortController();const stop=el('button',{class:'btn',type:'button',onclick:()=>ctl.abort()},'Zastaviť');
 setStatus(quiet?qmsg:'AI pripravuje materiál, zvyčajne to trvá do minúty. ',false,stop);$('#goBtn').disabled=true;
 try{onOk(await http('/api/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:ctl.signal}));setStatus('')}
 catch(e){setStatus(e.name==='AbortError'?'':(quiet?(typeof quiet==='string'?'Animáciu sa teraz nepodarilo nakresliť. Skúste ju o chvíľu v ponuke Animácia.':'Sprievodcu sa teraz nepodarilo pripraviť. Pomôcka je hotová, skúste ho o chvíľu.'):(e.user||'Spojenie zlyhalo. Skúste to ešte raz.')),true)}
 finally{$('#goBtn').disabled=false}
}
const base=()=>({title:S.topic.title,subject:S.topic.subject,grade:S.topic.grade,notes:S.topic.notes||''});
const clone=o=>JSON.parse(JSON.stringify(o));
function openLibTopic(L,notes,adapted,note){
 const t={...clone(L),notes:notes||''};if(adapted){t.forms[adapted.form]=adapted.data;if(adapted.tips?.length)t.guide={...(t.guide||{}),tips:adapted.tips}}
 S.key='kniznica';S.topic=t;savedId=null;dirty=!!(adapted||notes);S.form=recOf(t);if(!t.forms[S.form])S.form=t.rec;S.hide=false;paintAll();
 const msg=note||(adapted?'Pripravenú tému som upravil podľa vašich poznámok. Rady pre vašu triedu sú v Sprievodcovi hodinou.':'');setTimeout(()=>setStatus(msg,!!note),0);if(dirty)markDirty();else $('#saveBtn')?.classList.remove('main')}
function genTopic(title,subject,grade,notes){
 ask({type:'topic',title,subject,grade,notes},v=>{if(v.library){openLibTopic(v.library,notes,v.adapted,v.note);return}const f=v.form;if(f==='timeline'&&subject==='Dejepis')v.data.scene='morava';
  const t={title,subject,grade,notes,kind:v.kind,why:{[f]:v.why},alts:v.alts,picked:v.standards,method:null,forms:{[f]:v.data}};
  S.key='vlastna';S.topic=t;savedId=null;markDirty();S.form=recOf(t);if(!t.forms[S.form])S.form=f;paintAll();setTimeout(()=>{if(!t.guide)genGuide(true)},0)});
}
function genGuide(q,then){const t=S.topic;ask({...base(),type:'guide'},v=>{t.guide=v.guide;markDirty();if(S.topic===t)paintGuide();then?.()},q===true)}
function genForm(form,quiet){const t=S.topic;ask({...base(),type:'form',form},v=>{if(form==='timeline'&&t.subject==='Dejepis')v.data.scene='morava';t.forms[form]=v.data;markDirty();if(S.form===form)paintAll();else paintRail()},quiet)}

/* ---------- zdieľanie so žiakmi ---------- */
/* ---------- ukladanie príprav ---------- */
const LIB='klbko-pripravy';
const libGet=()=>{try{return JSON.parse(localStorage.getItem(LIB)||'[]')}catch{return[]}};
const libPut=l=>{try{localStorage.setItem(LIB,JSON.stringify(l.slice(0,60)))}catch{}};
function prepPayload(){const t=S.topic,keep=['title','subject','grade','notes','kind','why','alts','picked','svpms','svpnote','guide','method','forms','snd'];
 const tt={};keep.forEach(k=>{if(t[k]!==undefined)tt[k]=t[k]});return{kind:'prep',v:1,t:tt,f:S.form,l:S.level,h:S.hide,at:new Date().toISOString()}}
let savedId=null,savedFor=null,dirty=true;
function markDirty(){dirty=true;const b=$('#saveBtn');if(b&&!document.body.classList.contains('student'))b.classList.add('main')}
async function savePrep(){
 if(!dirty&&savedId&&savedFor===S.topic)return savedId;
 const pay=prepPayload();let id,key;
 const same=x=>x.title===pay.t.title&&x.subject===pay.t.subject&&x.grade===pay.t.grade;
 const prev=libGet().find(x=>x.key&&(x.id===savedId||same(x)));
 const web={...pay,t:{...pay.t}};delete web.t.notes;
 const hd={'content-type':'application/json'};if(prev){hd['x-klbko-id']=prev.id;hd['x-klbko-key']=prev.key}
 try{const r=await http('/api/share',{method:'POST',headers:hd,body:JSON.stringify(web)});id=r.id;key=r.key;track('save')}
 catch{id='m-'+Date.now().toString(36);try{localStorage.setItem('klbko-p-'+id,JSON.stringify(pay))}catch{}}
 if(key&&pay.t.notes){try{localStorage.setItem('klbko-n-'+id,pay.t.notes)}catch{}}
 const l=libGet().filter(x=>!same(x)&&x.id!==id);
 l.unshift({id,key,title:pay.t.title,subject:pay.t.subject,grade:pay.t.grade,at:pay.at});libPut(l);
 savedId=id;savedFor=S.topic;dirty=false;$('#saveBtn')?.classList.remove('main');return id}
async function loadPrep(id){
 let p=null;if(id.startsWith('m-')){try{p=JSON.parse(localStorage.getItem('klbko-p-'+id))}catch{}}else{try{p=await http('/api/share/'+encodeURIComponent(id))}catch{}}
 if(!p?.t?.forms)return false;
 S.key='ulozena';S.topic={...p.t};if(!S.topic.notes){try{const n=localStorage.getItem('klbko-n-'+id);if(n)S.topic.notes=n}catch{}}S.form=p.f&&p.t.forms[p.f]?p.f:Object.keys(p.t.forms)[0];S.level=p.l||2;S.hide=false;savedId=id;savedFor=S.topic;dirty=false;paintAll();return true}
const fmt=d=>{try{return new Date(d).toLocaleDateString('sk-SK',{day:'numeric',month:'numeric',year:'numeric'})}catch{return''}};
function openReport(){
 const t=S.topic||{},lv=(LEVELS.find(x=>x[0]===S.level)||[])[1]||'',fm=(F[S.form]||{}).n||'';
 const ctx={topic:S.key||'',title:t.title||'',form:fm,level:lv,page:location.origin+location.pathname};
 const kind=el('select',{id:'rKind'},[['obsah','Chyba v obsahu (nesprávny fakt, štandard, odpoveď)'],['zobrazenie','Chyba v zobrazení (tabuľa, tlač, mobil)'],['navrh','Návrh na zlepšenie'],['ine','Iné']].map(([v,n])=>el('option',{value:v},n)));
 const text=el('textarea',{id:'rText',rows:6,maxlength:3000,placeholder:'Čo je zle a kde? Napríklad: v kvíze, 2. otázka, správna odpoveď má byť…',required:true});
 const mail=el('input',{id:'rMail',type:'email',autocomplete:'email',placeholder:'nepovinné, ak chcete odpoveď'});
 const hp=el('input',{name:'web',tabindex:'-1',autocomplete:'off','aria-hidden':'true',class:'hp'});
 const msg=el('p',{class:'r-msg',role:'status'});
 const send=el('button',{class:'btn main',type:'submit'},'Odoslať hlásenie');
 const form=el('form',{class:'report'},
  el('p',{class:'r-ctx'},'Téma: ',el('b',{},ctx.title||'žiadna'),ctx.title?` · ${fm} · ${lv}`:''),
  el('label',{for:'rKind'},'Čoho sa hlásenie týka'),kind,
  el('label',{for:'rText'},'Popis'),text,
  el('label',{for:'rMail'},'E-mail'),mail,hp,
  el('p',{class:'r-note'},'Spolu s hlásením sa odošle názov témy, podoba a úroveň. Poznámky o triede sa neodosielajú.'),
  send,msg);
 form.addEventListener('submit',async ev=>{ev.preventDefault();
  if(text.value.trim().length<5){msg.textContent='Napíšte prosím aspoň krátky popis.';text.focus();return}
  send.disabled=true;msg.textContent='Odosielam…';
  try{const r=await fetch('/api/hlasenie',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:kind.value,text:text.value,email:mail.value,web:hp.value,ctx})});
   if(!r.ok)throw new Error(String(r.status));
   form.replaceChildren(el('h3',{},'Ďakujeme, hlásenie prišlo.'),el('p',{},'Pozrieme sa naň a opravu zapracujeme do ďalšej verzie.'),el('button',{class:'btn',type:'button',onclick:close},'Zavrieť'))}
  catch(e){send.disabled=false;msg.textContent='Hlásenie sa nepodarilo odoslať. Skúste to prosím o chvíľu znova.'}});
 const close=overlay('Nahlásiť chybu',el('div',{class:'sharebox lib'},form));setTimeout(()=>text.focus(),30)}
function overlay(title,body){const close=()=>$('#ovRoot').replaceChildren();$('#ovRoot').replaceChildren(el('div',{class:'ov print',role:'dialog','aria-modal':'true','aria-label':title},el('div',{class:'bar noprint'},el('b',{},title),el('button',{class:'btn',type:'button',onclick:close},'Zavrieť')),body));return close}
function linkBox(u,label){const inp=el('input',{readonly:true,value:u,'aria-label':label});return el('div',{class:'linkrow'},inp,el('button',{class:'btn',type:'button',onclick(ev){navigator.clipboard?.writeText(u).then(()=>{ev.target.textContent='Skopírované'}).catch(()=>inp.select())}},'Kopírovať'))}
function openLibrary(){
 const list=libGet(),body=el('div',{class:'sharebox lib'});
 const close=overlay('Moje prípravy',body);
 if(!list.length){body.append(el('p',{},'Zatiaľ tu nič nie je. Prípravu uložíte tlačidlom Uložiť pod zadaním.'));return}
 body.append(el('p',{class:'warn'},'Zoznam je uložený v tomto prehliadači. Na inom zariadení otvorte prípravu cez jej odkaz pre učiteľa. Uložená príprava ostáva na webe, kým ju tu nezmažete. Vaše poznámky o triede sa na web neukladajú.'),
  el('ul',{class:'liblist'},list.map(x=>el('li',{},el('div',{},el('b',{},x.title),el('small',{},`${+x.grade===0?x.subject:x.subject+' · '+gL(x.grade)} · ${fmt(x.at)}`)),
   el('div',{class:'libbtns'},el('button',{class:'btn main',type:'button',onclick:async()=>{close();if(!await loadPrep(x.id))setStatus('Prípravu sa nepodarilo otvoriť.',true)}},'Otvoriť'),
    el('button',{class:'btn',type:'button',onclick:()=>forgetPrep(x)},x.key||x.id.startsWith('m-')?'Zmazať':'Odstrániť zo zoznamu'))))))}
async function forgetPrep(x){
 const web=!!x.key;
 const msg=web?'Zmazať prípravu „'+x.title+'“? Zmizne z webu a prestanú fungovať aj odkazy a QR kódy, ktoré ste k nej dali žiakom.':'Odstrániť „'+x.title+'“ zo zoznamu v tomto prehliadači?';
 const body=el('div',{class:'sharebox'});const close=overlay(web?'Zmazať prípravu':'Odstrániť zo zoznamu',body);
 body.append(el('p',{},msg),el('div',{class:'libbtns'},el('button',{class:'btn bad',type:'button',onclick:()=>go()},web?'Áno, zmazať':'Áno, odstrániť'),el('button',{class:'btn',type:'button',onclick:()=>openLibrary()},'Nie, späť')));
 const go=(async()=>{body.replaceChildren(el('p',{},'Mažem…'));
  if(web){try{await http('/api/share/'+encodeURIComponent(x.id),{method:'DELETE',headers:{'x-klbko-key':x.key}})}catch(e){setStatus(e.user||'Prípravu sa nepodarilo zmazať z webu. Skúste to neskôr.',true);openLibrary();return}}
  try{localStorage.removeItem('klbko-p-'+x.id);localStorage.removeItem('klbko-n-'+x.id)}catch{}
  libPut(libGet().filter(y=>y.id!==x.id));if(savedId===x.id){savedId=null;dirty=true}
  openLibrary();setTimeout(()=>setStatus(web?'Príprava je zmazaná aj z webu.':'Odstránené zo zoznamu.'),0)});void close}
async function openSave(){
 const body=el('div',{class:'sharebox'},el('p',{},'Ukladám prípravu…'));overlay('Príprava je uložená',body);
 const id=await savePrep();const local=id.startsWith('m-');
 body.replaceChildren(el('p',{},'Nájdete ju v časti Moje prípravy v tomto prehliadači.'),
  local?el('p',{class:'warn'},'Úložisko teraz nie je dostupné, príprava je len v tomto prehliadači.'):[el('p',{},'Odkaz pre vás, otvorí prípravu na úpravu aj na inom zariadení:'),linkBox(location.origin+'/?m='+id,'Odkaz pre učiteľa'),el('p',{class:'warn'},'Tento odkaz nedávajte žiakom. Pre nich je tlačidlo Pre žiakov.'),el('p',{class:'muted'},'Príprava ostane na webe, kým ju nezmažete v časti Moje prípravy. Poznámky o triede ostávajú len vo vašom prehliadači.')])}
async function openShare(){
 const t=S.topic;if(!t.forms[S.form])return;lessonUsed('qr');
 const body=el('div',{class:'sharebox'},el('p',{},'Pripravujem odkaz…'));overlay('Pre žiakov',body);
 const id=await savePrep();
 const u=id.startsWith('m-')?location.origin+'/z/m#'+btoa(unescape(encodeURIComponent(JSON.stringify({t:{title:t.title,subject:t.subject,grade:t.grade,forms:{[S.form]:t.forms[S.form]}},f:S.form,l:S.level,h:S.hide})))):location.origin+'/z/'+id+'?f='+S.form+'&l='+S.level+(S.hide?'&h=1':'');
 body.replaceChildren(el('img',{src:'/api/qr?u='+encodeURIComponent(u),alt:'QR kód odkazu',width:340,height:340}),el('p',{},'Žiaci naskenujú kód alebo otvoria odkaz. Nepotrebujú účet a odkaz funguje aj neskôr, napríklad pri opakovaní doma.'),linkBox(u,'Odkaz pre žiakov'))}
/* úprava farieb animácie */
function colorTools(d){
 const cnt={};(d.svg.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)||[]).forEach(c=>{c=c.toLowerCase();cnt[c]=(cnt[c]||0)+1});
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0]);if(!top.length)return null;
 const full=c=>c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
 return el('div',{class:'colortools noprint'},el('span',{},'Farby obrázka:'),top.map(c=>{const i=el('input',{type:'color',value:full(c),'aria-label':'Zmeniť farbu '+c,title:'Zmeniť farbu'});
  i.addEventListener('change',()=>{d.svg=d.svg.replace(new RegExp(c.replace('#','#')+'(?![0-9a-f])','gi'),i.value);markDirty();paintCanvas()});return i}),
  el('button',{class:'btn',type:'button',onclick(){const bg=top.find(c=>/<rect[^>]*fill="/i.test(d.svg)&&new RegExp('<rect[^>]*fill="'+c+'"','i').test(d.svg))||top[0];const l=parseInt(full(bg).slice(1),16),lum=((l>>16)*.3+((l>>8)&255)*.59+(l&255)*.11);d.svg=d.svg.replace(new RegExp(bg+'(?![0-9a-f])','gi'),lum<128?'#eef4fb':'#14213d');markDirty();paintCanvas()}},'Prepnúť svetlé a tmavé pozadie'))}

async function loadShare(){
 document.body.classList.add('student');let p=null;
 try{const h=location.hash.slice(1);if(h)p=JSON.parse(decodeURIComponent(escape(atob(h))));else p=await http('/api/share/'+encodeURIComponent(window.KLBKO_SHARE))}catch{}
 if(!p?.t?.forms){$('#canvas').replaceChildren(el('h2',{},'Materiál sa nenašiel'),el('p',{},'Požiadajte učiteľa o nový odkaz.'));return}
 const q=new URLSearchParams(location.search);S.topic={...p.t,kind:null,alts:[]};S.form=q.get('f')&&p.t.forms[q.get('f')]?q.get('f'):p.f;S.level=Number(q.get('l'))||p.l||2;S.hide=q.has('h')||!!p.h;paintCanvas();paintLevels();if(window.KLBKO_SHARE)track('view',String(window.KLBKO_SHARE),true);
}

/* ---------- hra: triedenie, poradie a spájanie (práca rukami) ---------- */
const gtx=(i,lv)=>{const n=norm(i);return lv===4&&n.e?n.e:n.t};
function gameTask(form,d,lv){
 const V=l=>(l||[]).filter(x=>vis(x,lv));
 const sort=(bins)=>({kind:'sort',bins:bins.filter(b=>b.items.length)});
 if(form==='mind')return sort(V(d.branches).map(b=>({name:gtx(b,lv),items:V(b.kids).map(x=>gtx(x,lv))})));
 if(form==='tree')return sort(V(d.root.kids).map(b=>({name:gtx(b,lv),items:V(b.kids).map(x=>gtx(x,lv))})));
 if(form==='fish')return sort(V(d.groups).map(b=>({name:gtx(b,lv),items:V(b.items).map(x=>gtx(x,lv))})));
 if(form==='venn')return sort([{name:'Len '+d.a,items:V(d.left).map(x=>gtx(x,lv))},{name:'Spoločné',items:V(d.mid).map(x=>gtx(x,lv))},{name:'Len '+d.b,items:V(d.right).map(x=>gtx(x,lv))}]);
 if(form==='ttable'){const r=d.rows.filter(r=>vis(r[0],lv)&&vis(r[1],lv));return sort([{name:d.a,items:r.map(x=>gtx(x[0],lv))},{name:d.b,items:r.map(x=>gtx(x[1],lv))}])}
 if(form==='timeline')return{kind:'order',items:V(d.events).map(x=>(x.y&&!/^\d$/.test(x.y)?x.y+': ':'')+gtx(x,lv))};
 if(form==='cycle')return{kind:'order',items:V(d.steps).map(x=>gtx(x,lv))};
 if(form==='scene')return{kind:'order',label:'Zoraď časti tak, ako idú na obrázku po sebe.',items:V(d.points).map(x=>gtx(x,lv)),hint:true};
 if(form==='cards')return{kind:'pair',pairs:V(d).slice(0,6).map(x=>[x.q,lv===4&&x.e?x.e:x.a])};
 if(form==='quiz')return{kind:'pair',pairs:V(d).slice(0,6).map(x=>[x.q,x.o[x.k]])};
 return null;
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------- Herňa: hry pre deti (kvíz, pexeso, triedenie, poradie, spájanie), hviezdičky, Vedel si? a Objavuj ďalej ---------- */
const KLB_SVG=(m='')=>`<svg class="klb ${m}" viewBox="0 0 120 120" aria-hidden="true"><path d="M92 98q16 8 24 -4" fill="none" stroke="#b0174f" stroke-width="4" stroke-linecap="round"/><g class="klb-b"><circle cx="58" cy="60" r="44" fill="#d81b60"/><g fill="none" stroke="#f8bbd0" stroke-width="3.500" stroke-linecap="round" opacity=".85"><path d="M20 46q38 -22 76 10"/><path d="M15 66q42 -20 86 6"/><path d="M26 88q32 -16 62 4"/><path d="M40 19q-10 40 8 83"/><path d="M68 16q-14 44 4 86"/></g><circle cx="44" cy="58" r="10" fill="#fff"/><circle cx="73" cy="58" r="10" fill="#fff"/><circle class="pup" cx="46" cy="60" r="5" fill="#1a1a2e"/><circle class="pup" cx="75" cy="60" r="5" fill="#1a1a2e"/><path class="mouth" d="M47 77q11 10 22 0" fill="none" stroke="#1a1a2e" stroke-width="3.500" stroke-linecap="round"/><circle cx="33" cy="73" r="5" fill="#ff80ab" opacity=".75"/><circle cx="84" cy="73" r="5" fill="#ff80ab" opacity=".75"/>${XMAS?HAT(58,25,.62):''}</g></svg>`;
const G_STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z"/></svg>';
const G_HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.500-4.600-9.500-9.300C1.100 8.300 3.200 4.500 6.900 4.500c2.200 0 3.700 1.300 5.100 3 1.400-1.700 2.900-3 5.100-3 3.700 0 5.800 3.800 4.400 7.200C19.500 16.400 12 21 12 21z"/></svg>';
const G_FIRE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c-4 0-7-2.800-7-6.600 0-3.600 2.600-5.600 3.600-8.400.3 1.900 1.300 3 2.400 3.600-.4-3.400 1.300-6.700 4-8.600-.2 2.800 1 4.600 2.500 6.400 1.300 1.600 2.500 3.300 2.500 6 0 4.300-3.400 7.600-8 7.600z"/></svg>';
const G_ICON={
 detektiv:'<svg viewBox="0 0 80 64"><rect x="12" y="10" width="40" height="46" rx="4" fill="#fff"/><path d="M18 22h28M18 30h20M18 38h24" stroke="#c9b8e6" stroke-width="4"/><circle cx="50" cy="38" r="13" fill="none" stroke="#ffe082" stroke-width="6"/><path d="M59 47l11 11" stroke="#ffe082" stroke-width="7" stroke-linecap="round"/></svg>',
 stromcek:'<svg viewBox="0 0 80 64"><path d="M40 6L58 30H50L66 54H14L30 30H22z" fill="#2fa865"/><rect x="36" y="54" width="8" height="8" fill="#8d5a3b"/><circle cx="34" cy="28" r="4" fill="#e53950"/><circle cx="46" cy="40" r="4" fill="#ffc83d"/><circle cx="30" cy="46" r="4" fill="#3d8bff"/><path d="M40 0l2 5h5l-4 3l2 5l-5 -3l-5 3l2 -5l-4 -3h5z" fill="#ffd54f"/></svg>',
 zahradka:'<svg viewBox="0 0 80 64"><rect x="6" y="50" width="68" height="10" rx="4" fill="#8d5a3b"/><path d="M24 50V30M56 50V24M40 50V36" stroke="#3c9b4a" stroke-width="3"/><circle cx="24" cy="26" r="7" fill="#ff5c9a"/><circle cx="56" cy="20" r="8" fill="#ffc83d"/><circle cx="40" cy="32" r="6" fill="#b05cff"/><circle cx="24" cy="26" r="2.5" fill="#ffd54f"/><circle cx="56" cy="20" r="3" fill="#ff8a3d"/></svg>',
 kocka:'<svg viewBox="0 0 80 64"><path d="M40 6L66 18V46L40 58L14 46V18z" fill="#fff"/><path d="M40 6L66 18L40 30L14 18z" fill="#a074f0"/><path d="M14 18L40 30V58L14 46z" fill="#f59a3b"/><path d="M66 18L40 30V58L66 46z" fill="#3ec486"/><circle cx="27" cy="38" r="3" fill="#fff"/><circle cx="53" cy="36" r="3" fill="#fff"/><circle cx="53" cy="46" r="3" fill="#fff"/></svg>',
 hviezdy:'<svg viewBox="0 0 80 64"><path d="M10 18L26 14L38 22L48 32L50 48L70 52L74 34z" fill="none" stroke="#ffe082" stroke-width="2" stroke-dasharray="3 3"/><g fill="#fff8c4"><circle cx="10" cy="18" r="3"/><circle cx="26" cy="14" r="3"/><circle cx="38" cy="22" r="3"/><circle cx="48" cy="32" r="3.5"/><circle cx="50" cy="48" r="3.5"/><circle cx="70" cy="52" r="3.5"/><circle cx="74" cy="34" r="3.5"/></g><circle cx="66" cy="12" r="7" fill="#fff3c4"/></svg>',
 lano:'<svg viewBox="0 0 80 64"><path d="M4 62L28 20L40 6L52 22L76 62z" fill="#fff" opacity=".9"/><path d="M40 6V0" stroke="#5d4037" stroke-width="2"/><path d="M40 1h12l-3 3l3 3H40z" fill="#ffe082"/><path d="M40 14V60" stroke="#8d6e63" stroke-width="3" stroke-dasharray="2 4"/><circle cx="40" cy="40" r="5" fill="#ffe082"/><circle cx="40" cy="52" r="5" fill="#4fc3f7"/></svg>',
 misia:'<svg viewBox="0 0 80 64"><circle cx="16" cy="48" r="9" fill="#ffe082"/><circle cx="64" cy="14" r="6" fill="#fff"/><circle cx="66" cy="46" r="4" fill="#fff"/><path d="M40 6c12 10 13 26 10 38H30C27 32 28 16 40 6z" fill="#fff"/><circle cx="40" cy="26" r="5" fill="#4fc3f7"/><path d="M30 36l-8 12 9-3zM50 36l8 12-9-3z" fill="#ffe082"/><path d="M34 44q6 16 12 0z" fill="#ffb300"/></svg>',
 kuchyna:'<svg viewBox="0 0 80 64"><path d="M14 30h52v8a20 20 0 0 1 -20 20H34a20 20 0 0 1 -20 -20z" fill="#fff"/><rect x="10" y="26" width="60" height="7" rx="3" fill="#ffe082"/><path d="M30 20q-4 -8 0 -14M40 20q-4 -8 0 -14M50 20q-4 -8 0 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
 kviz:'<svg viewBox="0 0 80 64"><rect x="8" y="6" width="54" height="40" rx="12" fill="#fff"/><path d="M22 46l-4 12 14-12z" fill="#fff"/><path d="M28 20a7 7 0 1 1 9 7c-2 1-2 2-2 5" fill="none" stroke="#e5376b" stroke-width="5" stroke-linecap="round"/><circle cx="35" cy="38" r="3" fill="#e5376b"/><circle cx="66" cy="14" r="6" fill="#ffd54f"/></svg>',
 pexeso:'<svg viewBox="0 0 80 64"><rect x="10" y="10" width="30" height="42" rx="6" fill="#fff" transform="rotate(-10 25 31)"/><rect x="38" y="8" width="30" height="42" rx="6" fill="#ffe082" transform="rotate(8 53 29)"/><circle cx="25" cy="31" r="7" fill="#12998a"/><circle cx="53" cy="29" r="7" fill="#12998a"/></svg>',
 sort:'<svg viewBox="0 0 80 64"><path d="M6 32h20l-3 24H9z" fill="#fff"/><path d="M30 32h20l-3 24H33z" fill="#ffe082"/><path d="M54 32h20l-3 24H57z" fill="#fff"/><rect x="12" y="8" width="14" height="14" rx="4" fill="#ffd54f" transform="rotate(-12 19 15)"/><circle cx="42" cy="16" r="7" fill="#fff"/><path d="M58 22l7 -12 7 12z" fill="#ffe082"/></svg>',
 order:'<svg viewBox="0 0 80 64"><rect x="8" y="40" width="18" height="16" rx="4" fill="#fff"/><rect x="31" y="28" width="18" height="28" rx="4" fill="#ffe082"/><rect x="54" y="14" width="18" height="42" rx="4" fill="#fff"/><path d="M14 30q20 -26 44 -24" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/></svg>',
 pair:'<svg viewBox="0 0 80 64"><rect x="6" y="12" width="28" height="18" rx="6" fill="#fff"/><rect x="46" y="34" width="28" height="18" rx="6" fill="#ffe082"/><path d="M34 21q14 0 12 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="43" r="4" fill="#fff"/></svg>'};
// odkazy Objavuj ďalej: overené detské a školské stránky, Wikipédia hľadá názov témy
const G_SRC={wiki:t=>['Wikipédia','https://sk.wikipedia.org/w/index.php?search='+encodeURIComponent(t.title.replace(/:.*$/,'')),'Encyklopédia o téme „'+t.title.replace(/:.*$/,'')+'“'],
 khan:['Khan Academy (česky)','https://cs.khanacademy.org','Videá a cvičenia krok za krokom'],
 phet:['PhET simulácie','https://phet.colorado.edu','Pokusy na počítači, vyskúšaj si to sám'],
 umenie:['Web umenia','https://www.webumenia.sk','Diela zo slovenských galérií'],
 slovakiana:['Slovakiana','https://www.slovakiana.sk','Múzeá, archívy a pamiatky Slovenska'],
 hudba:['Chrome Music Lab','https://musiclab.chromeexperiments.com','Hraj sa s rytmom, melódiou a zvukom'],
 scratch:['Scratch','https://scratch.mit.edu','Naprogramuj si vlastnú hru'],
 bobor:['iBobor','https://ibobor.sk','Informatické hádanky a súťaž'],
 ovce:['OVCE.sk','https://www.ovce.sk','Rozprávky o bezpečnom internete'],
 slovnik:['Slovníkový portál','https://slovnik.juls.savba.sk','Čo slovo znamená a ako sa píše'],
 english:['LearnEnglish Kids','https://learnenglishkids.britishcouncil.org','Hry, piesne a príbehy po anglicky'],
 earth:['Google Earth','https://earth.google.com/web/','Prelietni sa nad miestami z témy']};
const G_SUBJ={'Človek a príroda':['wiki','phet'],'Biológia':['wiki','khan'],'Fyzika':['wiki','phet','khan'],'Chémia':['wiki','phet','khan'],'Geografia':['wiki','earth'],'Dejepis':['wiki','slovakiana'],
 'Občianska náuka':['wiki','ovce'],'Slovenský jazyk a literatúra':['wiki','slovnik'],'Matematika':['wiki','khan','phet'],'Informatika':['wiki','scratch','bobor','ovce'],'Telesná a športová výchova':['wiki'],
 'Hudobná výchova':['wiki','hudba'],'Výtvarná výchova':['wiki','umenie'],'Cudzí jazyk':['english'],'Človek a svet práce':['wiki'],'Človek a spoločnosť':['wiki','slovakiana','earth']};
function gLinks(t){return (G_SUBJ[t.subject]||['wiki']).map(k=>typeof G_SRC[k]==='function'?G_SRC[k](t):G_SRC[k])}
const G_HV={all(){try{return JSON.parse(localStorage.getItem('klbko-hviezdy')||'{}')}catch(e){return{}}},
 of(t,g){return((G_HV.all()[t]||{})[g])||0},
 set(t,g,n){const a=G_HV.all();a[t]=a[t]||{};if((a[t][g]||0)<n)a[t][g]=n;try{localStorage.setItem('klbko-hviezdy',JSON.stringify(a))}catch(e){}}};
function gSnd(k){if(!SND.on)return;const c=sndCtx();if(!c)return;const t0=c.currentTime+.01;
 const tone=(f,at,d,type='sine',v=.16)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+at);g.gain.setValueAtTime(0,t0+at);g.gain.linearRampToValueAtTime(v,t0+at+.015);g.gain.exponentialRampToValueAtTime(.001,t0+at+d);o.connect(g).connect(SND.out);o.start(t0+at);o.stop(t0+at+d+.05);sndKeep(o)};
 if(k==='ok'){tone(660,0,.16,'triangle');tone(990,.09,.3,'triangle')}else if(k==='bad'){tone(233,0,.22,'square',.06);tone(185,.13,.3,'square',.06)}
 else if(k==='flip')tone(560,0,.07,'triangle',.08);else if(k==='tap')tone(440,0,.06,'sine',.07);
 else if(k==='win')sndMelody('zvonkohra',[[84,.5],[88,.5],[91,.5],[96,1.4]],210)}
function gDiscover(T){
 const box=el('section',{class:'g-disc'}),qa=(T.guide?.qa||[]).filter(x=>x&&x[0]&&x[1]);
 if(qa.length){let i=Math.floor(Math.random()*qa.length);const k=el('span',{class:'g-fact-k'},'Vedel si? Zvedavá otázka'),q=el('b',{}),a=el('span',{class:'g-fact-a'}),hint=el('small',{class:'g-fact-hint'},'Ťukni a dozvieš sa odpoveď');
  const card=el('button',{class:'g-fact',type:'button','aria-expanded':'false'},k,q,a,hint);const fill=()=>{q.textContent=qa[i][0];a.textContent=qa[i][1]};fill();
  card.addEventListener('click',()=>{const o=!card.classList.contains('open');card.classList.toggle('open',o);card.setAttribute('aria-expanded',String(o));hint.textContent=o?(qa.length>1?'Ťukni pre ďalšiu otázku':'Ťukni a zavri'):'Ťukni a dozvieš sa odpoveď';gSnd('flip');if(o){if(isMS())say(qa[i][1],true)}else if(qa.length>1){i=(i+1)%qa.length;fill()}});
  box.append(card)}
 if(!isMS()){const L=gLinks(T);box.append(el('div',{class:'g-links'},el('h3',{},'Objavuj ďalej'),el('p',{},'Chceš vedieť viac? Tu nájdeš ďalšie hry, videá a obrázky:'),
  el('ul',{},L.map(([n,u,d],j)=>el('li',{style:'--c:'+W(j+2)},el('a',{href:u,target:'_blank',rel:'noopener'},el('b',{},n),el('small',{},d)))))))}
 return box}
function gStars(n,big){return el('span',{class:'g-stars'+(big?' big':''),'aria-label':n+' z 3 hviezdičiek'},[0,1,2].map(k=>el('span',{class:'st'+(k<n?' on':''),style:big?`animation-delay:${.3+k*.3}s`:'',html:G_STAR})))}

function openGame(){
 const T=S.topic;if(!T)return;lessonUsed('game');
 const lv=S.level,ms=isMS(),tid=T.id||T.title,V=l=>(l||[]).filter(x=>vis(x,lv));
 const quiz=V(T.forms.quiz).filter(x=>x.o?.length>1),cards=V(T.forms.cards).filter(x=>x.q&&x.a);
 const pics=ms&&T.forms.pics?(T.forms.pics.groups||[]).flatMap(g=>g.items||[]).filter(x=>x.svg):[];
 let task=gameTask(S.form,T.forms[S.form],lv);
 const weak=t=>!t||(t.kind==='sort'&&t.bins.length<2)||(t.kind==='order'&&t.items.length<3)||(t.kind==='pair'&&t.pairs.length<2);
 if(S.form==='scene'||weak(task)){const alt=['mind','timeline','cycle','venn','tree','fish','ttable'].find(k=>T.forms[k]&&k!==S.form&&!weak(gameTask(k,T.forms[k],lv)));task=alt?gameTask(alt,T.forms[alt],lv):null}
 const NAME={sort:'Triedička',order:'Poradie',pair:'Spájačka'},DESC={sort:'Roztrieď kartičky do správnych skupín.',order:'Zoraď kroky správne za sebou.',pair:'Spoj, čo k sebe patrí.'};
 const games=[];
 if(pics.length>=3)games.push({k:'pexeso',name:'Obrázkové pexeso',desc:'Nájdi dva rovnaké obrázky.',c:3});
 if(quiz.length>=2)games.push({k:'kviz',name:'Kvízová výprava',desc:'Odpovedaj a nestrať všetky tri srdiečka.',c:1});
 if(cards.length>=2&&!pics.length)games.push({k:'pexeso',name:'Pexeso',desc:'Nájdi dvojice: otázku a jej odpoveď.',c:3});
 if(ms){const gr=(T.forms.pics?.groups||[]).map(g=>({name:g.t,items:(g.items||[]).filter(x=>x.svg).slice(0,4)})).filter(g=>g.items.length>=2).slice(0,3);task=gr.length>=2?{kind:'sort',pic:true,bins:gr}:null;if(task)games.push({k:'sort',name:'Obrázková triedička',desc:'Daj obrázky do správnych skupín.',c:2})}
 else if(task)games.push({k:task.kind,name:NAME[task.kind],desc:DESC[task.kind],c:task.kind==='sort'?2:task.kind==='order'?4:5});
 games.push({k:'detektiv',name:'Detektívna kancelária',desc:ms?'Počúvaj stopy a nájdi skrytý obrázok.':'Stopy očistia podozrivých. Kto ostane, je hľadaný pojem.',c:6,needs:'case'});
 if(quiz.length>=3)games.push({k:'stromcek',name:'Zdobíme stromček',desc:ms?'Ozdob stromček guľami.':'Správne odpovede vešajú ozdoby, na konci zasvieti hviezda.',c:1});if(gardenItems())games.push({k:'zahradka',name:'Záhradka',desc:ms?'Nájdi obrázok a vyrastie kvietok.':'Správne vrecúško semienok a vyrastie kvet.',c:4});if(!ms&&cubeData())games.push({k:'kocka',name:'Kocka myslenia',desc:'Šesť stien, šesť spôsobov myslenia: opíš, porovnaj, analyzuj…',c:5});if(quiz.length>=3)games.push({k:'hviezdy',name:'Nočná obloha',desc:ms?'Rozsvieť hviezdičky na oblohe.':'Správne odpovede rozsvecujú hviezdy, na konci sa ukáže súhvezdie.',c:3});if(quiz.length>=3)games.push({k:'lano',name:'Spoločný výstup',desc:ms?'Vylezme spolu na kopec.':'Celá trieda na jednom lane: správna odpoveď je krok hore.',c:1});if(quiz.length>=3)games.push({k:'misia',name:'Vesmírna misia',desc:ms?'Doveď raketku na správnu planétu.':'Trieda radí, pilot vedie raketu na správnu planétu.',c:2});
 games.push({k:'kuchyna',name:'Školská kuchyňa',desc:ms?'Daj na tanier, čo doň patrí, a pomôž kamarátovi.':'Dvaja kuchári plnia objednávky a podávajú si cez okienko.',c:4,needs:'kitchen'});
 for(let gi=games.length-1;gi>=0;gi--){const g=games[gi];if((g.needs==='case'&&!caseData())||(g.needs==='kitchen'&&!kitchenData()))games.splice(gi,1)}
 if(!games.length){setStatus('Pre túto tému zatiaľ nemáme hru.',true);return}
 const root=$('#ovRoot'),close=()=>{root.replaceChildren();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 const klb=el('span',{class:'g-mascot',html:KLB_SVG()}),cheer=m=>{klb.classList.remove('yes','no');void klb.offsetWidth;klb.classList.add(m);setTimeout(()=>klb.classList.remove(m),900)};
 const back=el('button',{class:'btn g-back',type:'button',hidden:true,'aria-label':'Všetky hry',onclick:()=>hub()},'←',el('span',{class:'g-back-t'},' Všetky hry'));
 const sndB=el('button',{class:'btn g-snd',type:'button','aria-pressed':String(SND.on),title:'Zvuky v hre',onclick(){SND.on=!SND.on;try{localStorage.setItem('klbko-zvuk',SND.on?'1':'0')}catch(e){}sndB.setAttribute('aria-pressed',String(SND.on));sndB.classList.toggle('off',!SND.on)}},ic('sound',''));sndB.classList.toggle('off',!SND.on);
 const body=el('div',{class:'g-body'});
 const ov=el('div',{class:'ov game kid',role:'dialog','aria-modal':'true','aria-label':'Herňa: '+T.title},
  el('div',{class:'g-top noprint'},klb,el('div',{class:'g-ttl'},el('small',{},'Herňa'),el('b',{},T.title)),el('span',{class:'spacer'}),back,sndB,el('button',{class:'btn',type:'button',onclick:close},'Zavrieť')),body);
 root.replaceChildren(ov);
 const stage=(n,inGame=true)=>{back.style.display=inGame?'':'none';body.replaceChildren(n);body.scrollTop=0;ov.scrollTop=0};
 const run=k=>{gSnd('tap');if(k==='detektiv')playDetective();else if(k==='misia')playMission();else if(k==='lano')playRope();else if(k==='hviezdy')playStars();else if(k==='stromcek')playTree();else if(k==='zahradka')playGarden();else if(k==='kocka')playCube();else if(k==='kuchyna')playKitchen();else if(k==='kviz')playQuiz();else if(k==='pexeso')(pics.length>=3?playPicPexeso:playPexeso)();else playBoard(task)};

 function hub(){
  const total=games.reduce((a,g)=>a+G_HV.of(tid,g.k),0);
  const tiles=games.map(g=>{const s=G_HV.of(tid,g.k);return el('button',{class:'g-tile',type:'button',style:'--c:'+W(g.c-1),onclick:()=>run(g.k)},
   el('span',{class:'g-tile-art',html:G_ICON[g.k]||G_ICON.pair}),el('span',{class:'g-tile-tx'},el('b',{},g.name),el('small',{},g.desc),gStars(s)),el('span',{class:'g-play'},s?'Hrať znova':'Hrať ▶'))});
  stage(el('div',{class:'g-hub'},
   el('div',{class:'g-hello'},el('span',{class:'g-big-klb',html:KLB_SVG('wave')}),el('div',{class:'g-bubble'},el('b',{},ms?'Ahoj! Zahráme sa?':'Ahoj, som Klbko!'),el('span',{},ms?'Vyber si hru. Za každú dostaneš hviezdičky.':'Vyber si hru. Za každú môžeš získať až 3 hviezdičky.'),
    el('span',{class:'g-total'},el('span',{html:G_STAR}),' '+total+' / '+games.length*3))),
   el('div',{class:'g-tiles'},tiles),gDiscover(T)),false)}

 function finish(g,stars,text){G_HV.set(tid,g,stars);gSnd(stars>=2?'win':'tap');if(stars>=2)confetti();cheer('yes');
  const titles=['Skús to ešte raz!','Dobrý začiatok!','Super, ide ti to!','Výborne, si hviezda!'];
  stage(el('div',{class:'g-res'},el('div',{class:'g-res-top'},el('span',{class:'g-big-klb yay',html:KLB_SVG('yay')}),el('div',{},el('h2',{},titles[stars]),gStars(stars,true),el('p',{class:'g-res-txt'},text))),
   el('div',{class:'g-res-btns'},el('button',{class:'btn main big',type:'button',onclick:()=>run(g)},'Hrať znova'),el('button',{class:'btn big',type:'button',onclick:hub},'Iné hry')),gDiscover(T)));
  if(ms)say(titles[stars],true)}

 function playQuiz(){
  const qs=shuffle(quiz).slice(0,ms?5:8);let i=0,hearts=3,ok=0,streak=0,best=0;const SH=['●','▲','■','◆'];
  const head=el('div',{class:'q-head'}),card=el('div',{class:'q-card'}),opts=el('div',{class:'q-opts'}),foot=el('div',{class:'q-foot',role:'status','aria-live':'polite'});
  const paintHead=()=>head.replaceChildren(el('div',{class:'q-dots','aria-label':'Otázka '+(i+1)+' z '+qs.length},qs.map((_,k)=>el('i',{class:k<i?'done':k===i?'now':''}))),
   el('div',{class:'q-hearts','aria-label':'Srdiečka: '+hearts},[0,1,2].map(k=>el('span',{class:'hrt'+(k<hearts?'':' lost'),html:G_HEART}))),el('div',{class:'q-streak'+(streak>=2?' hot':''),title:'Séria správnych odpovedí'},el('span',{html:G_FIRE}),String(streak)));
  function show(){const q=qs[i];paintHead();foot.replaceChildren();
   card.replaceChildren(el('span',{class:'q-n'},'Otázka '+(i+1)+' z '+qs.length),el('h2',{},q.q),ms?el('button',{class:'btn q-say',type:'button',onclick:()=>say(q.q+' '+q.o.join(', '),true)},ic('sound',''),'Prečítaj nahlas'):'');
   opts.replaceChildren(...q.o.map((t,j)=>{const b=el('button',{class:'q-opt',type:'button',style:'--c:'+W([0,3,2,1][j%4])},el('span',{class:'q-sh','aria-hidden':'true'},SH[j%4]),el('span',{},t));b.addEventListener('click',()=>answer(b,j));return b}));
   if(ms)say(q.q,true)}
  function answer(b,j){const q=qs[i],all=[...opts.children],right=j===q.k;all.forEach(x=>x.disabled=true);all[q.k]?.classList.add('right');
   if(right){ok++;streak++;best=Math.max(best,streak);b.classList.add('pop');gSnd('ok');cheer('yes')}else{hearts--;streak=0;b.classList.add('wrong');gSnd('bad');cheer('no')}
   paintHead();const last=i+1>=qs.length||hearts<=0;const praise=['Správne!','Presne tak!','Paráda!','Trefa!'][Math.floor(Math.random()*4)];
   const nb=el('button',{class:'btn main big',type:'button',onclick:next},last?'Pozri výsledok →':'Ďalšia otázka →');
   foot.replaceChildren(el('p',{class:'q-why '+(right?'ok':'no')},el('b',{},right?praise:(hearts>0?'Nevadí, ideme ďalej.':'Ojoj, srdiečka došli.')),' ',q.w||('Správne je: '+q.o[q.k])),nb);nb.focus({preventScroll:true});
   if(ms)say(right?praise:'Správne je '+q.o[q.k],true)}
  function next(){i++;if(i>=qs.length||hearts<=0){finish('kviz',ok===qs.length?3:ok>=qs.length*.6?2:ok>0?1:0,'Správne '+ok+' z '+qs.length+(best>=3?' · najdlhšia séria '+best:''));return}show()}
  stage(el('div',{class:'q-wrap'},head,card,opts,foot));show()}

 function pexeso(deck,n,intro,face){let open=[],found=0,moves=0,lock=false;
  const info=el('div',{class:'px-info'}),paint=()=>info.replaceChildren(el('span',{},'Ťahy ',el('b',{},String(moves))),el('span',{},'Dvojice ',el('b',{},found+' / '+n)));
  const grid=el('div',{class:'px-grid n'+deck.length},deck.map(d=>{const b=el('button',{class:'px-card',type:'button','aria-label':'Zakrytá kartička'},el('span',{class:'px-in'},el('span',{class:'px-back',html:KLB_SVG()}),el('span',{class:'px-face '+(d.s||''),style:'--c:'+W(d.k)},face(d))));b._d=d;b.addEventListener('click',()=>flip(b));return b}));
  function flip(b){if(lock||b.classList.contains('up'))return;b.classList.add('up');b.setAttribute('aria-label',b._d.t);gSnd('flip');if(ms)say(b._d.t);open.push(b);if(open.length<2)return;moves++;const[a,c]=open;open=[];
   if(a._d.k===c._d.k){found++;paint();setTimeout(()=>{a.classList.add('match');c.classList.add('match');gSnd('ok');cheer('yes')},300);
    if(found===n)setTimeout(()=>finish('pexeso',moves<=n+2?3:moves<=n*2?2:1,'Všetky dvojice za '+moves+' ťahov'),1200)}
   else{lock=true;paint();setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');a.setAttribute('aria-label','Zakrytá kartička');c.setAttribute('aria-label','Zakrytá kartička');lock=false},1300)}}
  paint();stage(el('div',{class:'px-wrap'},el('p',{class:'g-intro'},intro),info,grid))}
 function playPexeso(){const n=Math.min(6,cards.length),pairs=shuffle(cards).slice(0,n);
  pexeso(shuffle(pairs.flatMap((c,k)=>[{k,t:c.q,s:'q'},{k,t:lv===4&&c.e?c.e:c.a,s:'a'}])),n,'Otáčaj kartičky po dvoch. Nájdi otázku a jej správnu odpoveď.',
   d=>[el('small',{},d.s==='q'?'Otázka':'Odpoveď'),el('span',{class:'px-t'+(d.t.length>70?' long':'')},d.t)])}
 function playPicPexeso(){const n=Math.min(6,pics.length),pick=shuffle(pics).slice(0,n);
  pexeso(shuffle(pick.flatMap((p,k)=>[{k,t:p.t,svg:p.svg},{k,t:p.t,svg:p.svg}])),n,'Otoč dve kartičky. Nájdi dva rovnaké obrázky.',
   d=>[el('span',{class:'px-pic',html:uniqIds(d.svg)}),el('span',{class:'px-w'},d.t)])}

 function playBoard(task){let tries=0;
  const msg=el('div',{class:'g-msg',role:'status','aria-live':'polite'});
  let sel=null;const pool=el('div',{class:'g-pool','aria-label':'Kartičky na presúvanie'});
  const pick=c=>{if(sel)sel.classList.remove('sel');sel=sel===c?null:c;sel?.classList.add('sel');if(sel)gSnd('tap')};
  const chip=(t,key)=>{const c=typeof t==='object'?el('button',{class:'g-chip pic',type:'button','data-k':key,'aria-label':t.t},el('span',{class:'gp',html:uniqIds(t.svg)}),el('small',{},t.t)):el('button',{class:'g-chip',type:'button','data-k':key},t);if(typeof t==='object')c.addEventListener('click',()=>say(t.t));c.addEventListener('click',e=>{e.stopPropagation();if(c.dataset.moved){delete c.dataset.moved;return}const z=c.closest('.g-drop');if(sel&&sel!==c&&z){if(z.classList.contains('one'))pool.append(c);drop(z);return}if(sel&&sel!==c&&c.closest('.g-pool')&&sel.closest('.g-drop')){drop(pool);return}pick(c)});drag(c);return c};
  const drop=(target)=>{if(!sel)return;target.append(sel);sel.classList.remove('sel','ok','bad');sel=null;msg.textContent='';gSnd('flip')};
  function drag(c){let sx,sy,ghost=null,moved=false;
   c.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;moved=false;c.setPointerCapture(e.pointerId)});
   c.addEventListener('pointermove',e=>{if(sx==null)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)return;
    if(!moved){moved=true;ghost=c.cloneNode(true);ghost.classList.add('ghost');document.body.append(ghost);c.classList.add('lift')}
    ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
    document.querySelectorAll('.g-drop.hover,.g-pool.hover').forEach(x=>x.classList.remove('hover'));ghost.hidden=true;const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.g-drop,.g-pool');ghost.hidden=false;t?.classList.add('hover')});
   const end=e=>{if(sx==null)return;sx=null;if(!moved)return;ghost.hidden=true;const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.g-drop,.g-pool,.g-chip');ghost.remove();c.classList.remove('lift');document.querySelectorAll('.g-drop.hover,.g-pool.hover').forEach(x=>x.classList.remove('hover'));c.dataset.moved='1';setTimeout(()=>delete c.dataset.moved,60);
    if(!t)return;sel=c;if(t.classList.contains('g-chip')&&t.parentElement.classList.contains('g-order')){t.parentElement.insertBefore(c,t);c.classList.remove('ok','bad');sel=null;gSnd('flip')}else drop(t.classList.contains('g-chip')?t.parentElement:t)};
   c.addEventListener('pointerup',end);c.addEventListener('pointercancel',()=>{sx=null;ghost?.remove();c.classList.remove('lift')})}
  let board,check,intro;
  if(task.kind==='sort'){
   intro=task.pic?'Ťukni na obrázok a potom na skupinu, kam patrí.':'Roztrieď kartičky do správnych skupín. Ťukni na kartičku a potom na skupinu, alebo ju potiahni.';if(task.pic)say(intro,true);
   const all=task.bins.flatMap((b,i)=>b.items.map(t=>[t,i]));shuffle(all).forEach(([t,i])=>pool.append(chip(t,i)));
   board=el('div',{class:'g-bins'},task.bins.map((b,i)=>{const z=el('div',{class:'g-drop','data-k':i,tabindex:0,role:'button','aria-label':'Skupina '+b.name});z.addEventListener('click',()=>drop(z));z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();drop(z)}});const h=el('h3',{},b.name);if(task.pic)h.addEventListener('click',()=>say(b.name,true));return el('div',{class:'g-bin',style:'--c:'+W(i)},h,z)}));
   check=()=>{let ok=0,n=0;board.querySelectorAll('.g-drop').forEach(z=>z.querySelectorAll('.g-chip').forEach(c=>{n++;const good=c.dataset.k===z.dataset.k;c.classList.toggle('ok',good);c.classList.toggle('bad',!good);if(good)ok++;else setTimeout(()=>{pool.append(c);c.classList.remove('bad')},1400)}));return[ok,all.length,n]};
  }else if(task.kind==='order'){
   intro=task.label||'Zoraď kartičky v správnom poradí. Potiahni kartičku na iné miesto alebo ťukni na dve kartičky a vymenia sa.';
   const items=task.items.map((t,i)=>[t,i]);let mix=shuffle(items);if(mix.every((x,i)=>x[1]===i))mix=mix.reverse();
   const row=el('div',{class:'g-order'});mix.forEach(([t,i])=>row.append(chip(t,i)));
   row.addEventListener('click',e=>{const c=e.target.closest('.g-chip');if(!c||c===sel)return;if(sel&&sel!==c&&!c.dataset.moved){const a=sel,ph=document.createComment('');a.replaceWith(ph);c.replaceWith(a);ph.replaceWith(c);a.classList.remove('sel');c.classList.remove('sel');sel=null;gSnd('flip');row.querySelectorAll('.g-chip').forEach(x=>x.classList.remove('ok','bad'));e.stopPropagation()}},true);
   board=row;
   check=()=>{let ok=0;const cs=[...row.querySelectorAll('.g-chip')];cs.forEach((c,i)=>{const g=+c.dataset.k===i;c.classList.toggle('ok',g);c.classList.toggle('bad',!g);if(g)ok++});return[ok,cs.length,cs.length]};
  }else{
   intro='Spoj otázku so správnou odpoveďou. Ťukni na odpoveď a potom na otázku, alebo ju potiahni.';
   shuffle(task.pairs.map((p,i)=>[p[1],i])).forEach(([t,i])=>pool.append(chip(t,i)));
   board=el('div',{class:'g-pairs'},task.pairs.map((p,i)=>{const z=el('div',{class:'g-drop one','data-k':i,tabindex:0,role:'button','aria-label':'Odpoveď na: '+p[0]});z.addEventListener('click',()=>{if(sel&&z.firstChild)pool.append(z.firstChild);drop(z)});z.addEventListener('keydown',e=>{if(e.key==='Enter'){if(sel&&z.firstChild)pool.append(z.firstChild);drop(z)}});return el('div',{class:'g-pair',style:'--c:'+W(i)},el('b',{},p[0]),z)}));
   check=()=>{let ok=0,n=0;board.querySelectorAll('.g-drop').forEach(z=>{const c=z.querySelector('.g-chip');if(!c)return;n++;const g=c.dataset.k===z.dataset.k;c.classList.toggle('ok',g);c.classList.toggle('bad',!g);if(g)ok++;else setTimeout(()=>{pool.append(c);c.classList.remove('bad')},1400)});return[ok,task.pairs.length,n]};
  }
  pool.addEventListener('click',()=>drop(pool));
  const prog=el('div',{class:'g-prog'},el('i',{}));
  const checkB=el('button',{class:'btn main big',type:'button',onclick(){const[ok,all,n]=check();tries++;prog.firstChild.style.width=Math.round(ok/all*100)+'%';
   if(ok===all){msg.textContent='Výborne, všetko sedí!';msg.className='g-msg win';setTimeout(()=>finish(task.kind,tries===1?3:tries===2?2:1,tries===1?'Všetko správne na prvý pokus':'Všetko správne na '+tries+'. pokus'),900);return}
   gSnd(ok>0?'tap':'bad');cheer('no');msg.className='g-msg';msg.textContent=n<all?`Správne ${ok} z ${all}. Ešte nie je všetko na svojom mieste.`:`Správne ${ok} z ${all}. Červené kartičky skús inam.`}},'Skontrolovať');
  stage(el('div',{class:'g-wrap'},el('p',{class:'g-intro'},intro),prog,task.kind==='order'?'':pool,board,el('div',{class:'g-foot'},checkB,msg)))}

 function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const box=el('div',{class:'g-conf','aria-hidden':'true'});for(let i=0;i<60;i++){const s=el('i',{style:`left:${Math.random()*100}%;background:${W(i)};animation-delay:${Math.random()*.5}s;transform:rotate(${Math.random()*360}deg)`});box.append(s)}ov.append(box);setTimeout(()=>box.remove(),2600)}
 /* --- Detektívna kancelária: každá stopa očistí jedného podozrivého, kto ostane, je hľadaný pojem --- */

 function caseData(){let own=null;try{own=JSON.parse(localStorage.getItem(('klbko-pripad-'+tid))||'null')}catch(e){}
  if(own&&own.length>=4)return{items:shuffle(own).slice(0,7),kind:'own'};
  if(ms&&pics.length>=4)return{items:shuffle(pics).slice(0,5).map(p=>({t:p.t,svg:p.svg})),kind:'pic'};
  const pts=(T.forms.scene?.points||[]).filter(p=>vis(p,lv)&&p.t&&p.d&&p.t.length<=34);
  if(pts.length>=4)return{items:shuffle(pts).slice(0,6).map(p=>({t:p.t,d:p.d})),kind:'pt'};
  const cs=cards.filter(c=>c.a.length<=40);
  if(cs.length>=4)return{items:shuffle(cs).slice(0,6).map(c=>({t:c.a,d:c.q})),kind:'card'};
  return null}
 function clueText(c,kind){return kind==='pic'?'Nie je to '+c.t+'.':kind==='card'?'Nie je to odpoveď na otázku: „'+c.d+'“':'Nie je to ten, o kom platí: „'+c.d+'“'}
 function playDetective(intro=true){const D=caseData();if(!D)return hub();
  const sus=D.items,culprit=sus[Math.floor(Math.random()*sus.length)],clues=shuffle(sus.filter(s=>s!==culprit));let ci=0,miss=0;const groups=Math.min(4,clues.length);
  if(intro){const ed=!ms?el('button',{class:'btn big',type:'button',onclick:()=>caseEditor()},D.kind==='own'?'Upraviť vlastný prípad':'Napísať vlastný prípad'):'';
   stage(el('div',{class:'dt-intro'},el('div',{class:'dt-folder'},el('span',{class:'dt-stamp'},'PRÍSNE TAJNÉ'),el('h2',{},'Prípad: '+T.title),
    el('p',{},ms?'Jeden obrázok sa skrýva. Počúvaj stopy a prečiarkni obrázky, ktoré to nie sú. Ten posledný je náš hľadaný!':'Z témy zmizol jeden pojem. Podozrivých je '+sus.length+'. Každá stopa jedného z nich očistí, prečiarknite ho. Koho žiadna stopa neočistí, je hľadaný.'),
    !ms?el('p',{class:'dt-tip'},'Na tabuli: rozdeľte triedu do '+groups+' skupín. Každá skupina číta svoju stopu nahlas a rozhodne, koho prečiarkne.'):'',
    D.kind==='own'?el('p',{class:'dt-tip'},'Hráte vlastný prípad učiteľa.'):'',
    el('div',{class:'g-res-btns'},el('button',{class:'btn main big',type:'button',onclick:()=>playDetective(false)},'Začať vyšetrovanie'),ed))));if(ms)say('Jeden obrázok sa skrýva. Počúvaj stopy.',true);return}
  const board=el('div',{class:'dt-sus'}),file=el('ol',{class:'dt-file'}),clueBox=el('div',{class:'dt-clue',role:'status','aria-live':'polite'});
  const cardsEl=sus.map((s,i)=>{const b=el('button',{class:'dt-card',type:'button',style:'--c:'+W(i)},s.svg?el('span',{class:'dt-pic',html:uniqIds(s.svg)}):el('span',{class:'dt-av'},s.t.trim()[0].toUpperCase()),el('b',{},s.t),el('span',{class:'dt-x','aria-hidden':'true'}));b._s=s;b.addEventListener('click',()=>pick(b));return b});
  board.append(...cardsEl);
  function show(){const c=clues[ci];clueBox.replaceChildren(el('span',{class:'dt-k'},'Stopa '+(ci+1)+' z '+clues.length+(groups>1&&!ms?' · číta skupina '+(ci%groups+1):'')),el('p',{},clueText(c,D.kind)),ms?el('button',{class:'btn q-say',type:'button',onclick:()=>say(clueText(c,D.kind),true)},ic('sound',''),'Prečítaj'):'');if(ms)say(clueText(c,D.kind),true)}
  function pick(b){if(b.classList.contains('out')||ci>=clues.length)return;const c=clues[ci];
   if(b._s===c){b.classList.add('out');b.disabled=true;gSnd('ok');cheer('yes');file.append(el('li',{},el('b',{},c.t),' – '+(D.kind==='pic'?'očistený':clueText(c,D.kind).replace(/^Nie je to /,'nie je to '))));ci++;
    if(ci>=clues.length){const left=cardsEl.find(x=>x._s===culprit);left.classList.add('found');clueBox.replaceChildren(el('span',{class:'dt-k'},'Prípad vyriešený!'),el('p',{},'Hľadaný je: ',el('b',{},culprit.t)),culprit.d&&D.kind!=='card'?el('p',{class:'dt-conf'},'Priznanie: „'+culprit.d+'“'):culprit.d?el('p',{class:'dt-conf'},'Odpovedá na otázku: „'+culprit.d+'“'):'');gSnd('win');if(ms)say('Hľadaný je '+culprit.t,true);
     setTimeout(()=>finish('detektiv',miss===0?3:miss<=2?2:1,'Hľadaný pojem: '+culprit.t+(miss?' · omyly: '+miss:' · bez jediného omylu')),2600);return}
    show()}else{miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');gSnd('bad');cheer('no');if(ms)say('To nie je ono, skús iný obrázok.',true)}}
  stage(el('div',{class:'dt-wrap'},el('div',{class:'dt-left'},el('h3',{},'Podozriví'),board),el('div',{class:'dt-right'},clueBox,el('h3',{},'Spoločný spis'),file)));show()}
 function caseEditor(){const cur=(()=>{try{return JSON.parse(localStorage.getItem(('klbko-pripad-'+tid))||'null')}catch(e){return null}})();
  const D=cur?{items:cur}:caseData();const ta=el('textarea',{class:'dt-ta',rows:9,spellcheck:'true'});ta.value=(D?.items||[]).map(s=>s.t+' | '+(s.d||'')).join('\n');
  const msg=el('p',{class:'g-msg'});
  stage(el('div',{class:'dt-intro'},el('div',{class:'dt-folder'},el('h2',{},'Vlastný prípad'),el('p',{},'Na každý riadok napíšte podozrivého a stopu, ktorá ho opisuje, oddelené zvislou čiarou. Napríklad: Pľúca | Zásobáreň vzduchu pri speve. Aspoň 4 riadky. Prípad sa uloží len v tomto prehliadači.'),ta,msg,
   el('div',{class:'g-res-btns'},el('button',{class:'btn main big',type:'button',onclick(){const items=ta.value.split('\n').map(l=>l.split('|')).filter(p=>p[0]?.trim()&&p[1]?.trim()).map(p=>({t:p[0].trim().slice(0,40),d:p.slice(1).join('|').trim().slice(0,200)}));
     if(items.length<4){msg.textContent='Treba aspoň 4 riadky s podozrivým aj stopou.';return}try{localStorage.setItem(('klbko-pripad-'+tid),JSON.stringify(items))}catch(e){}playDetective(true)}},'Uložiť a hrať'),
    el('button',{class:'btn big',type:'button',onclick(){try{localStorage.removeItem(('klbko-pripad-'+tid))}catch(e){}playDetective(true)}},'Späť na prípad z témy')))))}

 /* --- Spoločné pre Stromček, Záhradku a Vláčik: otázka, odpovede, vysvetlenie --- */
 function roundUI(o){const hud=el('div',{class:'st-hud '+(o.hudCls||'')}),q=el('div',{class:'rp-q'}),opts=el('div',{class:'rp-opts '+(o.optCls||'')}),info=el('div',{class:'ms-info',role:'status','aria-live':'polite'});
  let i=0,ok=0,busy=false;const N=o.items.length;
  function show(){busy=false;hud.replaceChildren(el('span',{},o.hud(ok,N)));info.replaceChildren();const it=o.items[i],R=o.round(it);
   q.replaceChildren(el('small',{},o.label+' '+(i+1)+' z '+N),R.q,ms&&R.say?el('button',{class:'btn q-say',type:'button',onclick:()=>say(R.say,true)},ic('sound',''),'Prečítaj'):'');
   opts.replaceChildren(...R.o.map((t,j)=>{const b=el('button',{class:'rp-opt'+(R.pic?' pic':''),type:'button'},t);b.addEventListener('click',()=>pick(b,j,R));return b}));if(ms&&R.say)say(R.say,true)}
  function pick(b,j,R){if(busy)return;busy=true;const right=j===R.k;[...opts.children].forEach((x,k)=>{x.disabled=true;if(k===R.k)x.classList.add('right')});
   if(right){ok++;gSnd('ok');cheer('yes')}else{b.classList.add('wrong');gSnd('flip');cheer('no')}o.after(i,right);
   hud.replaceChildren(el('span',{},o.hud(ok,N)));const last=i+1>=N;const nb=el('button',{class:'btn main big',type:'button',onclick:next},last?o.endBtn:o.nextBtn);
   info.replaceChildren(el('p',{class:'q-why '+(right?'ok':'no')},el('b',{},right?o.yes:o.no),' ',R.why||''),nb);nb.focus({preventScroll:true});if(ms)say(right?'Výborne':(R.sayRight||''),true)}
  function next(){i++;if(i>=N){o.end(ok,N);return}show()}
  return{side:el('div',{class:'rp-side'},hud,q,opts,info),start:show}}
 const qOpts=Q=>({q:el('b',{},Q.q),o:Q.o,k:Q.k,why:Q.w||('Správne je: '+Q.o[Q.k]),say:Q.q+' '+Q.o.join(', '),sayRight:'Správne je '+Q.o[Q.k]});
 const stars3=(ok,N)=>ok===N?3:ok>=N*.6?2:ok>0?1:0;

 /* --- Zdobíme stromček: správna odpoveď zavesí ozdobu, na konci sa rozsvieti hviezda --- */
 function playTree(){const qs=shuffle(quiz).slice(0,ms?5:8),N=qs.length;
  const spots=[[100,92],[78,128],[124,124],[62,168],[100,160],[140,166],[48,206],[86,202],[118,208],[154,204]].slice(0,N),cols=['#e53950','#ffc83d','#3d8bff','#b05cff','#ff8a3d','#2ec4b6','#ff5c9a','#fff'];
  const tree=el('div',{class:'xt-tree',html:`<svg viewBox="0 0 200 280" aria-hidden="true"><defs><linearGradient id="xtG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fa865"/><stop offset="1" stop-color="#17703f"/></linearGradient></defs><ellipse cx="100" cy="262" rx="90" ry="12" fill="#fff" opacity=".8"/><rect x="88" y="232" width="24" height="28" rx="3" fill="#8d5a3b"/><path d="M100 40L150 120H128L170 182H140L186 236H14L60 182H30L72 120H50z" fill="url(#xtG)"/><path d="M60 118Q100 134 140 116M42 180Q100 200 158 178" fill="none" stroke="#ffe7a3" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round"/><g class="xt-star"><path d="M100 14L106 30L123 30L109 40L114 56L100 46L86 56L91 40L77 30L94 30z" fill="#8a8f9c"/></g>${spots.map(([x,y],k)=>`<g class="xt-orn" transform="translate(${x} ${y})"><path d="M0 -14V-6" stroke="#c9a54a" stroke-width="1.5"/><circle r="9" fill="${cols[k%cols.length]}"/><circle cx="-3" cy="-3" r="2.6" fill="#fff" opacity=".7"/></g>`).join('')}<g class="xt-gifts"></g></svg>`});
  const orns=[...tree.querySelectorAll('.xt-orn')],gifts=tree.querySelector('.xt-gifts');let gn=0;
  const ui=roundUI({items:qs,label:'Ozdoba',hud:(ok,N)=>'Ozdoby na stromčeku: '+ok+' z '+N,round:qOpts,yes:'Ozdoba visí!',no:'Ozdobu skúsime nabudúce.',nextBtn:'Ďalšia ozdoba →',endBtn:'Rozsvietiť hviezdu →',
   after:(i,right)=>{if(right)orns[i].classList.add('on');else{const x=40+gn*30;gn++;gifts.insertAdjacentHTML('beforeend',`<g class="xt-gift" transform="translate(${x} 240)"><rect width="22" height="18" rx="2" fill="${cols[(gn*3)%cols.length]}"/><path d="M11 0V18M0 7H22" stroke="#fff" stroke-width="2.5"/></g>`)}},
   end:(ok,N)=>{tree.classList.add('done');gSnd('ok');setTimeout(()=>finish('stromcek',stars3(ok,N),'Ozdoby: '+ok+' z '+N+'. Hviezda svieti!'),1500)}});
  stage(el('div',{class:'rp-wrap'},el('p',{class:'g-intro'},ms?'Ozdobme spolu stromček! Za každú správnu odpoveď zavesíme guľu.':'Celá trieda zdobí stromček. Každá správna odpoveď zavesí jednu ozdobu, na konci sa rozsvieti hviezda.'),el('div',{class:'st-grid xt-grid'},tree,ui.side)));ui.start()}

 /* --- Záhradka: k otázke vyber správne vrecúško semienok, z neho vyrastie kvet --- */
 function gardenItems(){if(ms&&pics.length>=3)return shuffle(pics).slice(0,5).map(p=>{const o=shuffle([p,...shuffle(pics.filter(x=>x.t!==p.t)).slice(0,2)]);return{pic:true,t:p.t,o,k:o.indexOf(p)}});
  if(cards.length>=3)return shuffle(cards).slice(0,6).map(c=>{const o=shuffle([c.a,...shuffle(cards.filter(x=>x.a!==c.a)).slice(0,2).map(x=>x.a)]);return{q:c.q,o,k:o.indexOf(c.a)}});return null}
 function playGarden(){const items=gardenItems(),N=items.length;const FC=['#ff5c9a','#ffc83d','#b05cff','#ff8a3d','#3d8bff','#e53950'];
  const bed=el('div',{class:'gd-bed',html:`<svg viewBox="0 0 360 240" aria-hidden="true"><defs><linearGradient id="gdS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient></defs><rect width="360" height="240" fill="url(#gdS)"/><circle cx="310" cy="44" r="22" fill="#ffd54f"/><path d="M0 170Q90 150 180 166T360 160V240H0z" fill="#9ed36a"/><rect x="20" y="186" width="320" height="34" rx="10" fill="#8d5a3b"/><path d="M30 196h300" stroke="#a8724f" stroke-width="3" stroke-dasharray="6 10"/>${items.map((_,k)=>{const x=50+k*(260/Math.max(1,N-1));return `<g class="gd-fl" transform="translate(${x} 190)"><path class="gd-stem" d="M0 0V-70" stroke="#3c9b4a" stroke-width="4" stroke-linecap="round"/><path class="gd-leaf" d="M0 -30q-18 -6 -22 -18q16 0 22 12z" fill="#4cb35c"/><g class="gd-head" transform="translate(0 -76)">${[0,1,2,3,4,5].map(a=>`<ellipse rx="7" ry="13" transform="rotate(${a*60}) translate(0 -11)" fill="${FC[k%FC.length]}"/>`).join('')}<circle r="7" fill="#ffd54f"/></g><circle class="gd-sprout" cy="-6" r="5" fill="#4cb35c"/></g>`}).join('')}<g class="gd-bee"><ellipse rx="7" ry="5" fill="#ffc83d"/><path d="M-2 -5v10M2 -5v10" stroke="#1d2440" stroke-width="2"/><ellipse cx="-2" cy="-7" rx="5" ry="3.5" fill="#fff" opacity=".85"/></g></svg>`});
  const fls=[...bed.querySelectorAll('.gd-fl')];
  const ui=roundUI({items,label:'Semienko',optCls:items[0].pic?'gd-opts':'',hud:(ok,N)=>'Rozkvitnuté kvety: '+ok+' z '+N,
   round:it=>it.pic?{q:el('b',{},'Kde je '+it.t.toLowerCase()+'?'),o:it.o.map(p=>el('span',{class:'gd-pic',html:uniqIds(p.svg)})),k:it.k,pic:true,why:'Správne je: '+it.t,say:'Kde je '+it.t+'?',sayRight:'Toto je '+it.t}:{q:el('b',{},it.q),o:it.o.map(t=>el('span',{class:'gd-pack'},t)),k:it.k,why:'Správne je: '+it.o[it.k]},
   yes:'Kvet rozkvitol!',no:'Vyrástol zatiaľ len klíček.',nextBtn:'Ďalšie semienko →',endBtn:'Pozrieť záhradku →',
   after:(i,right)=>fls[i].classList.add(right?'on':'sprout'),
   end:(ok,N)=>{bed.classList.add('done');setTimeout(()=>finish('zahradka',stars3(ok,N),'Rozkvitnuté kvety: '+ok+' z '+N),1300)}});
  stage(el('div',{class:'rp-wrap'},el('p',{class:'g-intro'},ms?'Zasaďme spolu záhradku! Ťukni na správny obrázok a vyrastie kvietok.':'Celá trieda sadí záhradku. Vyberte vrecúško so správnou odpoveďou a zo semienka vyrastie kvet.'),el('div',{class:'st-grid gd-grid'},bed,ui.side)));ui.start()}

 /* --- Kocka myslenia: šesť stien = šesť spôsobov myslenia (opíš, porovnaj, asociuj, analyzuj, použi, argumentuj) --- */
 function cubeData(){const sc=T.forms.scene?.points||[],mind=T.forms.mind?.branches||[],tl=T.forms.timeline?.events||[];
  let terms=sc.filter(p=>p.t&&p.d).map(p=>({t:p.t,d:p.d}));
  if(terms.length<2)terms=mind.map(b=>({t:b.t,d:(b.kids||[]).map(k=>k.t).join(', ')})).filter(x=>x.d);
  if(terms.length<2)terms=tl.map(e=>({t:e.e||e.t,d:e.t}));
  if(terms.length<2)terms=cards.map(c=>({t:c.q,d:c.a}));
  const traps=(T.guide?.traps||[]).filter(x=>x&&x[0]&&x[1]);
  if(terms.length<2)return null;return{terms,traps}}
 const CUBE=[{k:'opis',n:'Opíš',c:'#ef5b5b',ic:'eye',lvl:'Zapamätanie'},{k:'porovnaj',n:'Porovnaj',c:'#f59a3b',ic:'swap',lvl:'Podobnosti a rozdiely'},{k:'asociuj',n:'Asociuj',c:'#f2c94c',ic:'bulb',lvl:'Spojenia a nápady'},{k:'analyzuj',n:'Analyzuj',c:'#3ec486',ic:'micro',lvl:'Časti, príčiny, súvislosti'},{k:'pouzi',n:'Použi',c:'#4aa3f0',ic:'tool',lvl:'Využitie v živote'},{k:'argumentuj',n:'Argumentuj',c:'#a074f0',ic:'scale',lvl:'Názor a dôvody'}];
 const CIC={eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',swap:'<path d="M7 4v13M7 17l-3-3M7 17l3-3M17 20V7M17 7l-3 3M17 7l3 3"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',micro:'<path d="M6 21h12M9 21c-3-1-4-4-3-7M10 3l4 1-3 9-4-1zM12 13a4 4 0 0 1 4 4"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>'};
 const cic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CIC[k]}</svg>`;
 function cubePrompt(f,D){const pick=a=>a[Math.floor(Math.random()*a.length)];const [a,b]=shuffle(D.terms);const tt=T.title;
  if(f==='opis')return{q:'Opíš vlastnými slovami: '+a.t+'. Čo to je a ako to vyzerá alebo funguje?',start:a.t+' je…',vzor:a.t+': '+a.d};
  if(f==='porovnaj')return{q:'Porovnaj: '+a.t+' a '+b.t+'. V čom sa podobajú a v čom sa líšia?',start:'Obe… ale…',vzor:a.t+': '+a.d+' · '+b.t+': '+b.d};
  if(f==='asociuj')return{q:'Čo sa ti vybaví pri téme „'+tt+'“? Napíš tri slová alebo zážitky a vysvetli, prečo práve tie.',start:'Pripomína mi to…',vzor:'Napríklad: '+shuffle(D.terms).slice(0,3).map(x=>x.t).join(', ')+'.'};
  if(f==='analyzuj')return{q:'Rozober tému „'+tt+'“ na časti. Z čoho sa skladá a ako spolu časti súvisia?',start:'Skladá sa z…',vzor:D.terms.slice(0,4).map(x=>x.t+' – '+x.d).join(' · ')};
  if(f==='pouzi')return{q:'Kde v živote alebo v škole využiješ „'+a.t+'“? Vymysli konkrétnu situáciu.',start:'Keď…, tak…',vzor:'Pomôže: '+a.d};
  const tr=D.traps.length?pick(D.traps):null;
  return tr?{q:'Niekto tvrdí: „'+tr[0]+'“ Súhlasíš? Zdôvodni to.',start:'Nesúhlasím, pretože…',vzor:tr[1]}:{q:'Čo je na téme „'+tt+'“ najdôležitejšie? Presvedč spolužiaka dvoma dôvodmi.',start:'Najdôležitejšie je…, pretože…',vzor:'Napríklad: '+a.t+' – '+a.d}}
 function playCube(){const D=cubeData();const done=new Set();let mode='hod',cur=0,tm=null;
  const faceEl=(f,i)=>el('div',{class:'kc-face kc-f'+(i+1),style:'--c:'+f.c},el('span',{class:'kc-pips'},'•'.repeat(i+1)),el('span',{class:'kc-ic',html:cic(f.ic)}),el('b',{},f.n));
  const cube=el('div',{class:'kc-cube'},...CUBE.map(faceEl)),scene=el('div',{class:'kc-scene'},cube);
  const prog=el('div',{class:'kc-prog'}),list=el('div',{class:'kc-list'}),left=el('div',{class:'kc-side'},scene),main=el('div',{class:'kc-main'});
  const ROT=[[0,0],[0,-90],[-90,0],[0,90],[90,0],[0,180]];
  const show=i=>{const[x,y]=ROT[i];cube.style.transform=`rotateX(${x-18}deg) rotateY(${y+28}deg)`};
  const paint=()=>{prog.replaceChildren(...CUBE.map((f,i)=>el('i',{class:done.has(i)?'on':'',style:'--c:'+f.c})),el('b',{},done.size+'/6'));
   list.replaceChildren(...CUBE.map((f,i)=>{const b=el('button',{class:'kc-pick'+(done.has(i)?' done':''),type:'button',style:'--c:'+f.c},el('span',{class:'kc-pi',html:cic(f.ic)}),el('span',{},el('small',{},String(i+1)),f.n));b.addEventListener('click',()=>open(i));return b}))};
  function roll(){const rest=CUBE.map((_,i)=>i).filter(i=>!done.has(i));if(!rest.length)return end();const i=mode==='krok'?rest[0]:rest[Math.floor(Math.random()*rest.length)];
   cube.classList.add('spin');gSnd('flip');const[x,y]=ROT[i];cube.style.transform=`rotateX(${x-18+720}deg) rotateY(${y+28+540}deg)`;setTimeout(()=>{cube.classList.remove('spin');show(i);open(i)},1100)}
  function home(){clearInterval(tm);main.replaceChildren(el('div',{class:'kc-home'},el('button',{class:'btn main big kc-roll',type:'button',onclick:roll},ic('quiz',''),mode==='krok'?'Ďalšia stena':(done.size?'Hodiť znova':'Hodiť kockou')),el('p',{},(6-done.size)+' stien zostáva · alebo si stenu vyber'),list));paint()}
  function open(i){cur=i;const f=CUBE[i],P=cubePrompt(f.k,D);show(i);let s=120;clearInterval(tm);
   const clock=el('span',{class:'kc-clock'},'2:00'),ta=el('textarea',{class:'kc-ta',rows:4,placeholder:'Píšte, čo vás napadne. Nemusí to byť dokonalé.'}),cnt=el('span',{class:'kc-cnt'},'0 slov'),vz=el('div',{class:'kc-vzor',hidden:true},el('small',{},'Vzor, ako by mohla znieť odpoveď'),el('p',{},P.vzor));
   ta.addEventListener('input',()=>{cnt.textContent=(ta.value.trim().split(/\s+/).filter(Boolean).length)+' slov'});
   tm=setInterval(()=>{s--;clock.textContent=Math.floor(Math.max(s,0)/60)+':'+String(Math.max(s,0)%60).padStart(2,'0');clock.style.setProperty('--p',(s/120*100)+'%');if(s<=0){clearInterval(tm);clock.classList.add('end')}},1000);
   const okB=el('button',{class:'btn main',type:'button'},'Hotovo, ukázať vzor'),later=el('button',{class:'btn',type:'button',onclick:home},'↩ Nechať na potom');
   okB.addEventListener('click',()=>{if(!vz.hidden){done.add(i);gSnd('ok');cheer('yes');if(done.size>=6)return end();return home()}vz.hidden=false;clearInterval(tm);okB.textContent=done.size>=5?'Dokončiť kocku →':'Ďalšia stena →';gSnd('tap')});
   main.replaceChildren(el('div',{class:'kc-card',style:'--c:'+f.c},el('div',{class:'kc-head'},el('span',{class:'kc-hic',html:cic(f.ic)}),el('div',{},el('small',{},'Stena '+(i+1)+' · '+f.lvl),el('b',{},f.n)),el('span',{class:'kc-topic'},T.title),clock),
    el('div',{class:'kc-body'},el('p',{class:'kc-q'},P.q),el('p',{class:'kc-start'},'Začnite napríklad: ',el('b',{},P.start)),ta,vz,el('div',{class:'kc-foot'},cnt,el('span',{class:'spacer'}),later,okB))));paint()}
  function end(){clearInterval(tm);finish('kocka',done.size>=6?3:done.size>=4?2:1,'Preskúmané steny: '+done.size+' z 6')}
  const modes=el('div',{class:'kc-modes'},...[['hod','Hod kockou'],['krok','Krok za krokom']].map(([k,t])=>{const b=el('button',{class:'kc-mode'+(k===mode?' on':''),type:'button'},t);b.addEventListener('click',()=>{mode=k;[...modes.children].forEach(x=>x.classList.toggle('on',x===b));home()});return b}));
  stage(el('div',{class:'kc-wrap'},el('div',{class:'kc-bar'},el('b',{},'Kocka myslenia'),modes,prog),el('p',{class:'g-intro kc-intro'},'Šesť stien kocky, šesť spôsobov myslenia o téme. Hoďte kockou alebo choďte krok za krokom, odpovedajte nahlas, v skupine alebo písomne a potom porovnajte so vzorom.'),el('div',{class:'kc-grid'},left,main)));show(0);home()}
 /* --- Súhvezdie: každá správna odpoveď rozsvieti hviezdu Veľkého voza, na konci sa súhvezdie spojí --- */
 function playStars(){const qs=shuffle(quiz).slice(0,ms?4:7),N=qs.length;let i=0,ok=0,busy=false;const lit=[];
  const P=[[40,70],[105,58],[162,84],[210,120],[220,182],[318,196],[338,128]].slice(0,N);
  const bg=Array.from({length:40},(_,k)=>`<circle cx="${(k*83)%400}" cy="${(k*47)%250}" r="${k%3?0.9:1.5}" fill="#fff" opacity=".6"><animate attributeName="opacity" values=".2;.9;.2" dur="${2+k%4}s" begin="${(k%7)*.4}s" repeatCount="indefinite"/></circle>`).join('');
  const sky=el('div',{class:'st-sky',html:`<svg viewBox="0 0 400 260" aria-hidden="true"><defs><radialGradient id="stGlow"><stop offset="0" stop-color="#fff8c4"/><stop offset=".4" stop-color="#ffe082" stop-opacity=".6"/><stop offset="1" stop-color="#ffe082" stop-opacity="0"/></radialGradient></defs>${bg}<path d="M352 22A22 22 0 1 0 374 52A19 19 0 1 1 352 22z" fill="#fff3c4"/><path d="M0 260V232Q60 214 120 228T250 222T400 230V260z" fill="#121838"/><path class="st-lines" d="M${P.map(p=>p.join(' ')).join('L')}${N>=7?'L'+P[3].join(' '):''}" fill="none" stroke="#ffe082" stroke-width="1.6" stroke-dasharray="4 5" opacity="0"/>${P.map(([x,y],k)=>`<g class="st-star" data-k="${k}" transform="translate(${x} ${y})"><circle class="st-glow" r="22" fill="url(#stGlow)"/><path class="st-shape" d="M0 -9L2.6 -2.8L9 -2.6L4 1.6L5.6 8L0 4.4L-5.6 8L-4 1.6L-9 -2.6L-2.6 -2.8z"/></g>`).join('')}<path class="st-shoot" d="M60 30l60 22" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`});
  const stars=[...sky.querySelectorAll('.st-star')],lines=sky.querySelector('.st-lines');
  const hud=el('div',{class:'st-hud'}),q=el('div',{class:'rp-q'}),opts=el('div',{class:'rp-opts'}),info=el('div',{class:'ms-info',role:'status','aria-live':'polite'});
  const paint=()=>{hud.replaceChildren(el('span',{},'Rozsvietené hviezdy: '+ok+' z '+N));stars.forEach((s,k)=>s.classList.toggle('now',k===i&&i<N))};
  function show(){busy=false;paint();info.replaceChildren();const Q=qs[i];
   q.replaceChildren(el('small',{},'Hviezda '+(i+1)+' z '+N),el('b',{},Q.q),ms?el('button',{class:'btn q-say',type:'button',onclick:()=>say(Q.q+' '+Q.o.join(', '),true)},ic('sound',''),'Prečítaj'):'');
   opts.replaceChildren(...Q.o.map((t,j)=>{const b=el('button',{class:'rp-opt',type:'button'},t);b.addEventListener('click',()=>pick(b,j));return b}));if(ms)say(Q.q,true)}
  function pick(b,j){if(busy)return;busy=true;const Q=qs[i],right=j===Q.k;[...opts.children].forEach((x,k)=>{x.disabled=true;if(k===Q.k)x.classList.add('right')});
   if(right){ok++;stars[i].classList.add('on');sky.classList.remove('shoot');void sky.offsetWidth;sky.classList.add('shoot');gSnd('ok');cheer('yes')}else{b.classList.add('wrong');stars[i].classList.add('dim');gSnd('flip');cheer('no')}
   paint();const last=i+1>=N;const nb=el('button',{class:'btn main big',type:'button',onclick:next},last?'Pozrieť súhvezdie →':'Ďalšia hviezda →');
   info.replaceChildren(el('p',{class:'q-why '+(right?'ok':'no')},el('b',{},right?'Hviezda sa rozsvietila!':'Táto hviezda ešte spí.'),' ',Q.w||('Správne je: '+Q.o[Q.k])),nb);nb.focus({preventScroll:true});if(ms)say(right?'Výborne':'Správne je '+Q.o[Q.k],true)}
  function next(){i++;if(i>=N){stars.forEach(s=>s.classList.remove('now'));lines.style.opacity='1';sky.classList.add('done');gSnd('ok');
    setTimeout(()=>finish('hviezdy',ok===N?3:ok>=N*.6?2:ok>0?1:0,(N>=7?'Veľký voz: ':'Súhvezdie: ')+ok+' z '+N+' hviezd svieti'),1600);return}show()}
  stage(el('div',{class:'rp-wrap'},el('p',{class:'g-intro'},ms?'Rozsvieťme spolu hviezdičky na nočnej oblohe!':'Celá trieda rozsvecuje nočnú oblohu. Každá správna odpoveď zapáli jednu hviezdu a na konci sa hviezdy spoja do súhvezdia'+(N>=7?' Veľký voz.':'.')),el('div',{class:'st-grid'},sky,el('div',{class:'rp-side'},hud,q,opts,info))));show()}
 /* --- Spoločný výstup: celá trieda na jednom lane, správna odpoveď = krok hore, chyba = pošmyknutie --- */
 function playRope(){const qs=shuffle(quiz).slice(0,ms?4:7),N=qs.length;let i=0,h=0,lives=3,ok=0,busy=false;
  const H=300,top=40,y=s=>top+H-(H*s/N),cols=['#e5376b','#2f5bd3','#1f9d6b','#f59e0b'];
  const svgNS='http://www.w3.org/2000/svg';
  const wall=el('div',{class:'rp-wall',html:`<svg viewBox="0 0 200 380" aria-hidden="true"><path d="M0 380L30 120L70 60L100 18L130 70L170 130L200 380z" fill="#90a4ae"/><path d="M100 18L118 50L92 60L80 44z" fill="#fff"/><path d="M100 18V0" stroke="#5d4037" stroke-width="3"/><path d="M100 2h26l-6 7l6 7h-26z" fill="#e5376b"/><path d="M100 ${top}V${top+H}" stroke="#8d6e63" stroke-width="5" stroke-dasharray="2 6" stroke-linecap="round"/>${qs.map((_,k)=>`<circle cx="100" cy="${y(k+1)}" r="4" fill="#fff" stroke="#546e7a" stroke-width="2"/>`).join('')}<g class="rp-team">${cols.map((c,k)=>`<circle cx="${k%2?112:88}" cy="${14+k*16}" r="8" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('')}</g></svg>`});
  const team=wall.querySelector('.rp-team');
  const place=()=>{team.style.transform=`translateY(${y(h)-30-24}px)`};
  const hud=el('div',{class:'ms-hud rp-hud'}),q=el('div',{class:'rp-q'}),opts=el('div',{class:'rp-opts'}),info=el('div',{class:'ms-info',role:'status','aria-live':'polite'});
  const paint=()=>hud.replaceChildren(el('span',{class:'ms-sec'},'Výška '+h+' z '+N),el('span',{class:'ms-shield','aria-label':'Istenie: '+lives},[0,1,2].map(k=>el('i',{class:k<lives?'on':''}))));
  function show(){busy=false;paint();place();info.replaceChildren();const Q=qs[i];
   q.replaceChildren(el('small',{},'Otázka '+(i+1)+' z '+N),el('b',{},Q.q),ms?el('button',{class:'btn q-say',type:'button',onclick:()=>say(Q.q+' '+Q.o.join(', '),true)},ic('sound',''),'Prečítaj'):'');
   opts.replaceChildren(...Q.o.map((t,j)=>{const b=el('button',{class:'rp-opt',type:'button'},t);b.addEventListener('click',()=>pick(b,j));return b}));if(ms)say(Q.q,true)}
  function pick(b,j){if(busy)return;busy=true;const Q=qs[i],right=j===Q.k;[...opts.children].forEach((x,k)=>{x.disabled=true;if(k===Q.k)x.classList.add('right')});
   if(right){ok++;h++;gSnd('ok');cheer('yes')}else{b.classList.add('wrong');lives--;h=Math.max(0,h-1);wall.classList.remove('slip');void wall.offsetWidth;wall.classList.add('slip');gSnd('bad');cheer('no')}
   paint();place();const last=i+1>=N||lives<=0;const nb=el('button',{class:'btn main big',type:'button',onclick:next},last?(h===N?'Na vrchol →':'Zostúpiť do chaty →'):'Ďalší krok →');
   info.replaceChildren(el('p',{class:'q-why '+(right?'ok':'no')},el('b',{},right?'Krok hore!':(lives>0?'Pošmykli sme sa, istenie drží.':'Istenie je preč, zostupujeme.')),' ',Q.w||('Správne je: '+Q.o[Q.k])),nb);nb.focus({preventScroll:true});if(ms)say(right?'Výborne':'Správne je '+Q.o[Q.k],true)}
  function next(){i++;if(i>=N||lives<=0){finish('lano',h===N?3:h>=N*.6?2:h>0?1:0,'Výška '+h+' z '+N+(h===N?' · vrchol zdolaný!':''));return}show()}
  stage(el('div',{class:'rp-wrap'},el('p',{class:'g-intro'},ms?'Vylezme spolu na kopec! Každá správna odpoveď je krok hore.':'Celá trieda je na jednom lane. Dohodnite sa na odpovedi: správna znamená krok hore, chyba pošmyknutie o krok nižšie. Istenie vydrží tri chyby.'),el('div',{class:'rp-grid'},wall,el('div',{class:'rp-side'},hud,q,opts,info))));show()}
 /* --- Vesmírna misia: trieda radí, pilot pri tabuli vedie raketu na planétu so správnou odpoveďou --- */
 const ROCKET='<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 4C46 20 48 48 44 70H16C12 48 14 20 30 4z" fill="#eceff1"/><path d="M30 4C38 12 42 22 44 34H16C18 22 22 12 30 4z" fill="#e5376b"/><circle cx="30" cy="46" r="8" fill="#4fc3f7" stroke="#455a64" stroke-width="3"/><path d="M16 56L4 78l13 -4zM44 56l12 22l-13 -4z" fill="#e5376b"/><path class="flame" d="M20 70q10 30 20 0z" fill="#ffb300"/></svg>';
 function playMission(){const qs=shuffle(quiz).slice(0,ms?4:6);let i=0,shields=3,ok=0,busy=false;
  const hud=el('div',{class:'ms-hud'}),q=el('div',{class:'ms-q'}),planets=el('div',{class:'ms-planets'}),rocket=el('div',{class:'ms-rocket',html:ROCKET}),info=el('div',{class:'ms-info',role:'status','aria-live':'polite'});
  const sky=el('div',{class:'ms-sky'},hud,q,planets,rocket,info);
  const paintHud=()=>hud.replaceChildren(el('span',{class:'ms-sec'},'Sektor '+Math.min(i+1,qs.length)+' z '+qs.length),el('span',{class:'ms-track'},qs.map((_,k)=>el('i',{class:k<i?'done':k===i?'now':''}))),el('span',{class:'ms-shield','aria-label':'Štíty: '+shields},[0,1,2].map(k=>el('i',{class:k<shields?'on':''}))));
  function show(){busy=false;paintHud();info.replaceChildren();rocket.style.transform='';rocket.classList.remove('hit','boost');const Q=qs[i];
   q.replaceChildren(el('small',{},ms?'Riadiaca veža sa pýta':'Riadiaca veža hlási'),el('b',{},Q.q),ms?el('button',{class:'btn q-say',type:'button',onclick:()=>say(Q.q+' '+Q.o.join(', '),true)},ic('sound',''),'Prečítaj'):'');
   planets.replaceChildren(...Q.o.map((t,j)=>{const p=el('button',{class:'ms-planet',type:'button',style:'--c:'+W([1,3,4,0][j%4])},el('span',{class:'ms-ball'}),el('span',{class:'ms-lbl'},t));p.addEventListener('click',()=>land(p,j));return p}));if(ms)say(Q.q,true)}
  function land(p,j){if(busy)return;busy=true;const Q=qs[i],right=j===Q.k;const r=rocket.getBoundingClientRect(),b=p.querySelector('.ms-ball').getBoundingClientRect();
   rocket.style.transform=`translate(${b.left+b.width/2-(r.left+r.width/2)}px,${b.top+b.height/2-(r.top+r.height/2)+40}px) scale(.8)`;gSnd('flip');
   setTimeout(()=>{[...planets.children].forEach((x,k)=>{x.disabled=true;if(k===Q.k)x.classList.add('right')});
    if(right){ok++;p.classList.add('pop');rocket.classList.add('boost');gSnd('ok');cheer('yes')}else{shields--;p.classList.add('wrong');rocket.classList.add('hit');gSnd('bad');cheer('no')}
    paintHud();const last=i+1>=qs.length||shields<=0;const nb=el('button',{class:'btn main big',type:'button',onclick:next},last?'Pristáť na základni →':'Ďalší sektor →');
    info.replaceChildren(el('p',{class:'q-why '+(right?'ok':'no')},el('b',{},right?'Pristátie úspešné!':(shields>0?'Zásah asteroidom, štít drží.':'Štíty sú preč, vraciame sa.')),' ',Q.w||('Správne je: '+Q.o[Q.k])),nb);nb.focus({preventScroll:true});if(ms)say(right?'Výborne':'Správne je '+Q.o[Q.k],true)},750)}
  function next(){i++;if(i>=qs.length||shields<=0){finish('misia',ok===qs.length?3:ok>=qs.length*.6?2:ok>0?1:0,'Úspešné pristátia: '+ok+' z '+qs.length+' · štíty: '+Math.max(0,shields));return}show()}
  stage(el('div',{class:'ms-wrap'},el('p',{class:'g-intro'},ms?'Pomôž raketke! Ťukni na planétu so správnou odpoveďou.':'Celá trieda radí, jeden pilot pri tabuli ťuká na planétu so správnou odpoveďou. Tri štíty vydržia tri zásahy.'),sky));show()}

 /* --- Školská kuchyňa: dvaja kuchári plnia objednávky a cez okienko si podávajú, čo susedovi chýba --- */
 function kitchenData(){
  if(ms){const g=(T.forms.pics?.groups||[]).map(g=>({name:g.t,items:(g.items||[]).filter(x=>x.svg).slice(0,3)})).filter(g=>g.items.length>=2).slice(0,4);return g.length>=2?g:null}
  const V=l=>(l||[]).filter(x=>vis(x,lv)),uniq=bins=>{const seen=new Set;return bins.map(b=>({name:b.name,items:b.items.filter(t=>t&&!seen.has(t)&&seen.add(t)).slice(0,3)})).filter(b=>b.items.length>=2).slice(0,4)};
  const f=T.forms;let bins=null;
  if(f.mind)bins=uniq(V(f.mind.branches).map(b=>({name:gtx(b,lv),items:V(b.kids).map(x=>gtx(x,lv))})));
  if((!bins||bins.length<2)&&f.tree?.root)bins=uniq(V(f.tree.root.kids).map(b=>({name:gtx(b,lv),items:V(b.kids).map(x=>gtx(x,lv))})));
  if((!bins||bins.length<2)&&f.venn)bins=uniq([{name:f.venn.a,items:V(f.venn.left).map(x=>gtx(x,lv))},{name:f.venn.b,items:V(f.venn.right).map(x=>gtx(x,lv))}]);
  if((!bins||bins.length<2)&&task?.kind==='sort')bins=uniq(task.bins);
  return bins&&bins.length>=2?bins:null}
 function playKitchen(){const bins=kitchenData();if(!bins)return hub();let miss=0,sel=null,done=0;const total=bins.reduce((a,b)=>a+b.items.length,0);
  const side=[el('div',{class:'kt-counter'}),el('div',{class:'kt-counter'})],plates=[el('div',{class:'kt-orders'}),el('div',{class:'kt-orders'})],stock=[el('div',{class:'kt-stock'}),el('div',{class:'kt-stock'})];
  const msg=el('p',{class:'g-msg',role:'status','aria-live':'polite'});
  bins.forEach((b,i)=>{const s=i%2;const pl=el('button',{class:'kt-plate',type:'button',style:'--c:'+W(i),'data-k':i},el('span',{class:'kt-ticket'},el('small',{},'Objednávka'),el('b',{},b.name)),el('span',{class:'kt-dish'}),el('span',{class:'kt-need'},b.items.map(()=>el('i',{}))));pl._s=s;pl.addEventListener('click',()=>serve(pl));if(ms)pl.addEventListener('click',()=>{if(!sel)say(b.name,true)});plates[s].append(pl)});
  const ings=bins.flatMap((b,i)=>b.items.map(t=>({t,k:i})));
  shuffle(ings).forEach(g=>{const own=g.k%2,s=Math.random()<.7?1-own:own;const it=typeof g.t==='object'?g.t:{t:g.t};
   const b=el('button',{class:'kt-ing'+(it.svg?' pic':''),type:'button','aria-label':it.t},it.svg?el('span',{class:'kt-pic',html:uniqIds(it.svg)}):'',el('span',{},it.t));b._k=g.k;b._s=s;b._t=it.t;
   b.addEventListener('click',e=>{e.stopPropagation();if(sel)sel.classList.remove('sel');sel=sel===b?null:b;sel?.classList.add('sel');gSnd('tap');if(ms&&sel)say(it.t)});stock[s].append(b)});
  const win=el('button',{class:'kt-window',type:'button','aria-label':'Okienko: podať susedovi'},el('span',{class:'kt-shutter'}),el('b',{},'Okienko'),el('small',{},'podaj susedovi'));
  win.addEventListener('click',()=>{if(!sel){msg.textContent='Najprv ťukni na surovinu, ktorú chceš podať.';return}const s=sel._s,n=1-s;sel.classList.add('fly'+(s?'L':'R'));const it=sel;sel=null;gSnd('flip');
   setTimeout(()=>{it.classList.remove('sel','flyL','flyR');it._s=n;stock[n].append(it);it.classList.add('arrive');setTimeout(()=>it.classList.remove('arrive'),500)},380)});
  function serve(pl){if(!sel)return;if(sel._s!==pl._s){msg.textContent='Tento tanier je u suseda. Podaj mu surovinu cez okienko.';gSnd('tap');return}
   if(sel._k===+pl.dataset.k){const it=sel;sel=null;it.remove();pl.querySelector('.kt-dish').append(el('span',{class:'kt-on'},it._t));const need=pl.querySelector('.kt-need i:not(.ok)');need?.classList.add('ok');done++;gSnd('ok');cheer('yes');msg.textContent='';
    if(!pl.querySelector('.kt-need i:not(.ok)')){pl.classList.add('ready');gSnd('win')}
    if(done===total)setTimeout(()=>finish('kuchyna',miss===0?3:miss<=2?2:1,'Všetky objednávky vybavené'+(miss?' · vrátené jedlá: '+miss:' · bez jedinej chyby')),900)}
   else{miss++;pl.classList.remove('shake');void pl.offsetWidth;pl.classList.add('shake');gSnd('bad');cheer('no');msg.textContent='Toto do objednávky „'+bins[+pl.dataset.k].name+'“ nepatrí.';if(ms)say('Toto sem nepatrí',true);sel.classList.remove('sel');sel=null}}
  side[0].append(el('h3',{},'Kuchár 1'),plates[0],stock[0]);side[1].append(el('h3',{},'Kuchár 2'),plates[1],stock[1]);
  stage(el('div',{class:'kt-wrap'},el('p',{class:'g-intro'},ms?'Daj do každého taniera, čo doň patrí. Čo máš na zlej strane, podaj cez okienko kamarátovi.':'Hrajú dvaja kuchári pri tabuli alebo dve skupiny. Ťuknite na surovinu a potom na tanier. Čo patrí do objednávky suseda, podajte mu cez okienko.'),
   el('div',{class:'kt-kitchen'},side[0],win,side[1]),msg));if(ms)say('Daj do každého taniera, čo doň patrí.',true)}
 window.__klbkoGame={games:games.map(g=>g.k),run,hub,finish};
 hub();
}

/* ---------- knižnica pripravených tém ---------- */
let LIBX=[];
async function openLibId(id){setStatus('Otváram pripravenú tému…');try{openLibTopic(await http('/api/temy?id='+encodeURIComponent(id)))}catch{setStatus('Tému sa nepodarilo otvoriť.',true)}}
function paintSamples(){
 const subj=$('#fSubject').value,gr=Number($('#fGrade').value),mine=LIBX.filter(x=>x.subject===subj).sort((a,b)=>Math.abs(a.grade-gr)-Math.abs(b.grade-gr)||a.grade-b.grade);
 const dl=$('#libList');if(dl)dl.replaceChildren(...mine.map(x=>el('option',{value:x.title},gL(x.grade))));
 const box=$('#samples');
 if(!LIBX.length){box.replaceChildren(el('span',{},'Vyskúšajte:'),...Object.entries(TOPICS).map(([k,t])=>el('button',{class:'chip',type:'button','data-k':k,onclick:()=>loadTopic(k)},t.title)));return}
 const list=(mine.length?mine:LIBX).slice(0,7);
 box.replaceChildren(el('span',{},mine.length?'Hotové témy pre '+subj+':':'Hotové témy:'),...list.map(x=>el('button',{class:'chip'+(x.grade===gr?' on':''),type:'button',title:gL(x.grade),onclick:()=>{$('#fTopic').value=x.title;openLibId(x.id)}},x.title,+x.grade===0?'':el('small',{},' '+x.grade+'.'))),
  ...Object.entries(TOPICS).filter(([,t])=>t.subject===subj).map(([k,t])=>el('button',{class:'chip',type:'button',onclick:()=>loadTopic(k)},t.title,el('small',{},' '+t.grade+'.'))),
  el('button',{class:'chip more',type:'button',onclick:openCatalog},'Všetky hotové témy ('+LIBX.length+') →'))}
function openCatalog(){
 const fold=x=>String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const gr=Number($('#fGrade').value),st={q:'',sub:'',near:false};
 const subs=[...new Set(LIBX.map(x=>x.subject))];
 const cards=LIBX.slice().sort((a,b)=>a.grade-b.grade).map(x=>{const b=el('button',{class:'tcard',type:'button',onclick:()=>{close();$('#fSubject').value=x.subject;$('#fGrade').value=x.grade;$('#fTopic').value=x.title;paintSamples();openLibId(x.id)}},x.img?el('img',{src:'/nahlady/'+x.id+'.jpg',alt:'',loading:'lazy',width:360,height:192}):el('span',{class:'noimg'},x.title.slice(0,1)),el('b',{},x.title),el('small',{},+x.grade===0?x.subject:gL(x.grade)+' · '+x.subject));b._x=x;b._h=fold([x.title,...(x.aka||[]),x.subject].join(' '));return b});
 const grid=el('div',{class:'tcards'},cards),empty=el('p',{class:'muted cat-empty',hidden:true},'Takú tému zatiaľ nemáme. Napíšte ju do poľa Téma a Klbko ju pripraví s pomocou AI.');
 const count=el('span',{class:'cat-count'});
 const apply=()=>{const q=fold(st.q.trim());let n=0;cards.forEach(c=>{const ok=(!q||q.split(/\s+/).every(w=>c._h.includes(w)))&&(!st.sub||c._x.subject===st.sub)&&(!st.near||Math.abs(c._x.grade-gr)<=1);c.hidden=!ok;if(ok)n++});count.textContent=n+(n===1?' téma':n>=2&&n<=4?' témy':' tém');empty.hidden=n>0};
 const search=el('input',{type:'search',placeholder:'Hľadať tému, napríklad sopky, zlomky, Štúr…','aria-label':'Hľadať tému',oninput(){st.q=this.value;apply()}});
 const chip=(label,val)=>el('button',{class:'chip',type:'button','aria-pressed':String(st.sub===val),onclick(){st.sub=val;filt.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false'));this.setAttribute('aria-pressed','true');apply()}},label);
 const filt=el('div',{class:'chips cat-subs'},chip('Všetky predmety',''),subs.map(s=>chip(s,s)));
 const near=el('label',{class:'cat-near'},el('input',{type:'checkbox',onchange(){st.near=this.checked;apply()}}),(gr===0?' Len materská škola':' Len okolo '+gr+'. ročníka'));
 const body=el('div',{class:'sharebox lib catalog'},
  el('div',{class:'cat-head'},search,el('div',{class:'cat-row'},near,count),filt),
  el('p',{class:'muted'},'Témy sú pripravené vopred a otvoria sa hneď, bez čakania na AI. Ak pod zadaním pridáte poznámky o svojej triede, AI vybranú tému upraví na mieru.'),
  grid,empty);
 const close=overlay('Hotové témy',body);apply();setTimeout(()=>search.focus(),30)}

/* ---------- úvod: katalóg tém a prepínanie obrazoviek ---------- */
let HOME_READY=false,homeScroll=0;
const STAGES=[['all','Všetky',()=>true],['ms','Materská škola',g=>g===0],['1','1. – 4. ročník',g=>g>=1&&g<=4],['5','5. – 9. ročník',g=>g>=5]];
const HS={stage:'all',sub:'',q:'',all:false,gr:0};
try{HS.stage=localStorage.getItem('klbko-stupen')||'all'}catch(e){}
const foldT=x=>String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function go(mode){const b=document.body;if(mode==='topic'&&b.classList.contains('home'))homeScroll=scrollY;b.classList.toggle('home',mode==='home');b.classList.toggle('topic',mode==='topic');
 if(mode==='home'){const f=document.getElementById('fTopic');if(f)f.value='';paintHome();requestAnimationFrame(()=>scrollTo(0,homeScroll))}else scrollTo(0,0)}
function topicUrl(){const t=S.topic;if(!t)return location.pathname;if(S.key==='kniznica'&&t.id)return '?t='+encodeURIComponent(t.id);if(TOPICS[S.key])return '?u='+S.key;return location.pathname+location.search}
function toTopic(){if(!HOME_READY||document.body.classList.contains('student'))return;const was=document.body.classList.contains('home');go('topic');
 const u=topicUrl();if(was)history.pushState({k:1},'',u);else if(location.search!==u&&u.startsWith('?'))history.replaceState(history.state,'',u);
 const t=S.topic;$('#crumb').textContent=t?[t.title,t.grade===0?'Materská škola':t.grade+'. ročník · '+t.subject].join(' · '):''}
function libAll(){const own=Object.entries(TOPICS).map(([k,t])=>({key:k,id:k,title:t.title,subject:t.subject,grade:t.grade,aka:[],demo:true,img:k!=='kolobeh'}));return [...own,...LIBX.filter(x=>!own.some(o=>o.title===x.title))]}
function openCard(x){$('#fSubject').value=x.subject;$('#fGrade').value=x.grade;$('#fTopic').value=x.title;if(x.key)loadTopic(x.key);else openLibId(x.id)}
function card(x){const meta=x.grade===0?'Materská škola':x.grade+'. ročník · '+x.subject;
 const tags=[x.snd&&'so zvukmi',x.sim&&'simulácia',x.demo&&'ukážka'].filter(Boolean);
 return el('button',{class:'tcard',type:'button',style:'--sc:'+sc$(x.grade===0?'Materská škola':x.subject),onclick:()=>openCard(x)},
  x.img?el('img',{src:'/nahlady/'+x.id+'.jpg',alt:'',loading:'lazy',width:360,height:192}):x.key==='kolobeh'?el('span',{class:'noimg svgimg',html:waterSVG()}):el('span',{class:'noimg'},x.title.slice(0,1)),
  el('b',{},x.title),el('small',{},meta),tags.length?el('span',{class:'tags'},...tags.map(t=>el('i',{},t))):'')}
function paintHome(){if(!$('#home'))return;
 const all=libAll(),q=foldT(HS.q.trim()),st=STAGES.find(x=>x[0]===HS.stage)||STAGES[0];
 $('#stages').replaceChildren(...STAGES.map(([k,n,f])=>el('button',{type:'button',class:'stage','aria-pressed':String(k===HS.stage&&!q),onclick:()=>{HS.stage=k;HS.sub='';HS.gr=0;HS.q='';HS.all=false;$('#homeQ').value='';try{localStorage.setItem('klbko-stupen',k)}catch(e){}paintHome()}},n,el('small',{},String(all.filter(x=>f(x.grade)).length)))));
 const grs=[...new Set(all.filter(x=>st[2](x.grade)).map(x=>x.grade))].sort((a,b)=>a-b);if(!grs.includes(HS.gr))HS.gr=0;
 const gw=$('#homeGrades');if(gw){gw.hidden=!!q||HS.stage==='all'||HS.stage==='ms'||grs.length<2;gw.replaceChildren(el('button',{type:'button',class:'chip','aria-pressed':String(!HS.gr),onclick:()=>{HS.gr=0;HS.sub='';HS.all=false;paintHome()}},'Všetky ročníky'),...grs.map(g=>el('button',{type:'button',class:'chip','aria-pressed':String(HS.gr===g),onclick:()=>{HS.gr=g;HS.sub='';HS.all=false;paintHome()}},g+'. ročník')))}
 const inStage=all.filter(x=>st[2](x.grade)&&(!HS.gr||x.grade===HS.gr)),subs=[...new Set(inStage.map(x=>x.subject))].filter(s=>s!=='Materská škola');
 $('#homeSubs').hidden=!!q||subs.length<2;
 $('#homeSubs').replaceChildren(el('button',{type:'button',class:'chip','aria-pressed':String(!HS.sub),onclick:()=>{HS.sub='';HS.all=false;paintHome()}},'Všetky predmety'),...subs.map(s=>el('button',{type:'button',class:'chip',style:'--sc:'+sc$(s),'aria-pressed':String(HS.sub===s),onclick:()=>{HS.sub=s;HS.all=false;paintHome()}},s)));
 let list=q?all.filter(x=>{const h=foldT([x.title,...(x.aka||[]),x.subject].join(' '));return q.split(/\s+/).every(w=>h.includes(w))}):inStage.filter(x=>!HS.sub||x.subject===HS.sub);
 list=list.slice().sort((a,b)=>(b.demo?1:0)-(a.demo?1:0)||a.grade-b.grade||a.title.localeCompare(b.title,'sk'));
 if(!q&&HS.stage==='all'&&!HS.sub){const rk=new Map(),c={};for(const x of list){if(x.demo)continue;const k=(x.sc?'s':'n')+x.grade;c[k]=(c[k]||0)+1;rk.set(x,(x.sc?0:1000)+c[k])}
  list.sort((a,b)=>(b.demo?1:0)-(a.demo?1:0)||(rk.get(a)||0)-(rk.get(b)||0)||a.grade-b.grade)}
 const N=list.length,LIM=q||HS.all?N:24;
 $('#homeCount').textContent=q?(N?`Výsledky pre „${HS.q.trim()}“: ${N}`:''):'';
 const cards=list.slice(0,LIM).map(card);
 if(q&&!N)cards.push(el('div',{class:'home-empty'},el('p',{},`Tému „${HS.q.trim()}“ zatiaľ v knižnici nemáme.`),el('button',{class:'btn main',type:'button',onclick:()=>{$('#fTopic').value=HS.q.trim();$('#own').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>$('#fTopic').focus(),400)}},'Pripraviť ju s pomocou AI')));
 $('#homeCards').replaceChildren(...cards);
 const more=$('#homeMore');more.hidden=N<=LIM;more.textContent=`Zobraziť všetky témy (${N})`}
function initHome(){if(!$('#home'))return;
 const d=$('#heroDemo');d.querySelector('.hero-svg').innerHTML=waterSVG();d.addEventListener('click',()=>openCard({key:'kolobeh',...TOPICS.kolobeh}));
 let tq;$('#homeQ').addEventListener('input',e=>{HS.q=e.target.value;clearTimeout(tq);tq=setTimeout(paintHome,120)});
 $('#homeMore').addEventListener('click',()=>{HS.all=true;paintHome()});
 $('#backBtn').addEventListener('click',()=>{if(history.state?.k)history.back();else{history.replaceState(null,'',location.pathname);go('home')}});
 addEventListener('popstate',()=>{const u=new URLSearchParams(location.search);if(u.get('t'))openLibId(u.get('t'));else if(u.get('u')&&TOPICS[u.get('u')])loadTopic(u.get('u'));else if(!u.get('m'))go('home')});
 paintHome()}

/* ---------- štart ---------- */
function loadTopic(k){S.key=k;S.topic=TOPICS[k];S.form=recOf(S.topic);if(!S.topic.forms[S.form])S.form=KIND[S.topic.kind].f;S.hide=false;paintAll();setStatus('')}
(function init(){
 $('#fSubject').replaceChildren(...SUBJECTS.map(s=>el('option',{},s)));
 $('#fGrade').replaceChildren(el('option',{value:0},'MŠ (predprimárne)'),...Array.from({length:9},(_,i)=>el('option',{value:i+1},`${i+1}. (${cycleOf(i+1)})`)));
 $('#fSubject').addEventListener('change',()=>{const ms=$('#fSubject').value==='Materská škola';if(ms)$('#fGrade').value=0;else if($('#fGrade').value==='0')$('#fGrade').value=1});
 $('#fGrade').addEventListener('change',()=>{if($('#fGrade').value==='0')$('#fSubject').value='Materská škola';else if($('#fSubject').value==='Materská škola')$('#fSubject').value=SUBJECTS[1]});
 $('#fGoal').replaceChildren(...GOALS.map(([v,n])=>el('option',{value:v},n)));
 $('#fTopic').setAttribute('list','libList');document.body.append(el('datalist',{id:'libList'}));paintSamples();
 $('#fSubject').addEventListener('change',paintSamples);$('#fGrade').addEventListener('change',paintSamples);
 if(!window.KLBKO_SHARE)http('/api/temy').then(r=>{LIBX=r.items||[];paintSamples();paintHome()}).catch(()=>{});
 $('#boardBtn').append(ic('screen',''),'Na tabuľu');$('#boardBtn').classList.add('main');$('#printBtn').append(ic('print',''),'Tlač');
 $('#boardBtn').addEventListener('click',()=>openBoard());$('#playBtn').append(ic('cycle',''),'Prehrať');$('#gameBtn').append(ic('star',''),'Zahraj sa');$('#gameBtn').addEventListener('click',openGame);$('#playBtn').addEventListener('click',()=>openBoard(true));$('#shareBtn').append(ic('people',''),'Pre žiakov');$('#shareBtn').addEventListener('click',()=>openShare());$('#printBtn').addEventListener('click',openPrint);
 $('#hideBtn').addEventListener('click',()=>{S.hide=!S.hide;paintLevels();paintCanvas()});
 $('#fGoal').addEventListener('change',e=>{S.goal=e.target.value;const r=recOf(S.topic);if(S.topic.forms[r])S.form=r;paintAll()});
 $('#briefForm').addEventListener('submit',e=>{e.preventDefault();const title=$('#fTopic').value.trim();if(!title){setStatus('Napíšte tému.',true);return}
  const subj=$('#fSubject').value,gr=Number($('#fGrade').value),k=Object.keys(TOPICS).find(k=>TOPICS[k].title.toLowerCase()===title.toLowerCase()&&TOPICS[k].subject===subj&&TOPICS[k].grade===gr);if(k){loadTopic(k);return}
  genTopic(title,subj,gr,$('#fNotes').value)});
 let rw;window.addEventListener('resize',()=>{cancelAnimationFrame(rw);rw=requestAnimationFrame(()=>{if(!$('#ovRoot').firstChild&&S.form==='cycle')paintCanvas()})});
 if(!window.KLBKO_SHARE){paintAll();const P=new URLSearchParams(location.search),m=P.get('m');initHome();HOME_READY=true;
  if(m){go('topic');loadPrep(m).then(ok=>{if(!ok)setStatus('Uloženú prípravu sa nepodarilo nájsť.',true)})}
  else if(P.get('t')){go('topic');openLibId(P.get('t'))}else if(P.get('u')&&TOPICS[P.get('u')]){loadTopic(P.get('u'))}else go('home')}
 $('#libBtn').append(ic('book',''),el('span',{class:'lbl-long'},'Moje prípravy'),el('span',{class:'lbl-short'},'Prípravy'));
 {const h=$('#howto');let seen=false;try{seen=localStorage.getItem('klbko-howto')==='1'}catch{}if(h&&!seen&&!document.body.classList.contains('student'))h.hidden=false;$('#howtoClose')?.addEventListener('click',()=>{h.hidden=true;try{localStorage.setItem('klbko-howto','1')}catch{}})}
$('#libBtn').addEventListener('click',openLibrary);$('#reportBtn').append(ic('quiz',''),el('span',{class:'lbl-long'},'Nahlásiť chybu'),el('span',{class:'lbl-short'},'Chyba'));$('#reportBtn').addEventListener('click',openReport);$('#reportLine').addEventListener('click',openReport);$('#saveBtn').append(ic('star',''),'Uložiť');$('#saveBtn').addEventListener('click',openSave);

 if(XMAS){document.documentElement.classList.add('xmas');const b=document.querySelector('.brand svg');if(b)b.insertAdjacentHTML('beforeend',HAT(24,10,.3));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const sn=el('div',{class:'xsnow','aria-hidden':'true'});const N=innerWidth<700?22:44;for(let k=0;k<N;k++){const f=el('i',{html:FLAKE});const z=10+((k*7)%5)*5;f.style.cssText=`left:${(k*37.7)%100}%;width:${z}px;height:${z}px;animation-duration:${10+(k%7)*2.2}s,${4+(k%3)*2}s;animation-delay:${-(k*1.7)%18}s,0s;--dx:${(k%2?1:-1)*(20+k%5*14)}px;opacity:${.55+(k%4)*.12}`;sn.append(f)}document.body.append(sn)}}
 if(window.KLBKO_SHARE)loadShare();else statLine();
 STAT.live=true;
})();

})();
