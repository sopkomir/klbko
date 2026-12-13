// Mapy 2 (9. 12.): scény so skutočnou mapou Slovenska a reliéfom (podklad v mapy.mjs).
import { svg } from './sceny-pomocne.mjs';
import { GEO } from './mapy-geo.mjs';
const GEO_EU_R = GEO.eu.rieky;
import { mapaSK, mapaSE, mapaEU, EU_BODY, horyEU, atSK, atSE, pin, capital, curve, ROZVODIE, MESTA } from './mapy.mjs';

const scene = (body, pts) => ({ svg: svg(body), pts });
// popisky so spojnicou: [názov, lon, lat, x konca, y konca, strana] -> čiara z miesta k popiske, bod popisky mimo preplneného miesta
const half = t => Math.round(t.length * 4.1 + 24);
const leads = (atf, items) => ({ svg: items.map(([, lo, la, xe, ye]) => { const [x, y] = atf(lo, la); return `<path d="M${x} ${y}L${xe} ${ye}" stroke="#4e342e" stroke-width="2.500" stroke-dasharray="6 5" fill="none" opacity=".75"/><circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#4e342e" stroke-width="3"/>`; }).join(''),
  pts: Object.fromEntries(items.map(([n, , , xe, ye, sd = 1]) => [n, [Math.round((xe + sd * half(n)) / 12 * 10) / 10, Math.round(ye / 6.4 * 10) / 10]])) });
const P = (lon, lat) => pin(atSK, lon, lat);
const at = atSK;
// značky na mape
const castle = (lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y - 4})"><path d="M-11 8V-6h5v4h3v-4h6v4h3v-4h5V8z" fill="#8d6e63" stroke="#fff" stroke-width="2"/><path d="M-3 8v-6h6v6" fill="#4e342e"/></g>`; };
const cave = (lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y - 2})"><path d="M-13 8Q-12 -12 0 -12Q12 -12 13 8z" fill="#6d5a4a" stroke="#fff" stroke-width="2"/><path d="M-6 8Q-5 -4 0 -4Q5 -4 6 8z" fill="#2b211a"/></g>`; };
const park = (lon, lat, a, b) => { const [x, y] = at(lon, lat), [x2] = at(lon + a, lat), [, y2] = at(lon, lat - b); return `<ellipse cx="${x}" cy="${y}" rx="${x2 - x}" ry="${y2 - y}" fill="#43a047" opacity=".28" stroke="#2e7d32" stroke-width="2.500" stroke-dasharray="7 5"/><g transform="translate(${x} ${y})"><path d="M0 -16L10 2H-10z" fill="#2e7d32"/><path d="M0 -24L8 -8H-8z" fill="#43a047"/><rect x="-2" y="2" width="4" height="6" fill="#5d4037"/></g>`; };
const pulse = (lon, lat, c = '#c62828') => { const [x, y] = at(lon, lat); return `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${c}" stroke-width="3"><animate attributeName="r" values="10;26;10" dur="2.400s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="2.400s" repeatCount="indefinite"/></circle>`; };

const KRAJE = { BL: '#f6c6c0', TA: '#ffdca0', TC: '#fff0a8', NI: '#d5eda8', ZA: '#bde5da', BC: '#c3d9f6', PV: '#dccaf0', KI: '#f5c6dc' };

/* Kraje */
const kraje = scene(mapaSK('mk', { kraje: KRAJE, husto: 0.55 }) + pulse(...MESTA.Bratislava), {
  'Bratislavský kraj': P(17.2, 48.3), 'Trnavský kraj': P(17.55, 48.55), 'Trenčiansky kraj': P(18.2, 49.0), 'Nitriansky kraj': P(18.35, 48.05),
  'Žilinský kraj': P(19.1, 49.3), 'Banskobystrický kraj': P(19.45, 48.5), 'Prešovský kraj': P(21.3, 49.2), 'Košický kraj': P(21.3, 48.65), 'Vysoké Tatry': P(20.13, 49.18) });

/* Vodstvo */
const rozv = `<path d="${curve(at, ROZVODIE)}" fill="none" stroke="#8d4f2a" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="round"/>`;
const rieky = scene(mapaSK('mr', { tema: 'voda', husto: 0.4, mesta: ['Bratislava'] }) + rozv, {
  Dunaj: P(17.75, 47.83), Váh: P(17.85, 48.55), Hron: P(18.75, 48.2), Hornád: P(21.05, 48.88), Poprad: P(20.62, 49.27), Rozvodie: P(19.3, 49.45), 'Liptovská Mara': P(19.53, 49.11) });

/* UNESCO */
const unesco = scene(mapaSK('mu', { tema: 'zlato', husto: 0.45, mesta: ['Bratislava'] })
  + [[18.9, 48.46], [19.28, 49.04], [20.77, 49.0], [21.28, 49.29], [20.5, 48.53], [17.15, 48.05], [22.5, 49.05], [22.3, 48.85]].map(([lo, la], i) => (i === 2 ? castle(lo, la) : i === 4 ? cave(lo, la) : i === 6 ? park(lo, la, 0.15, 0.06) : pulse(lo, la, '#8e24aa'))).join(''), {
  'Banská Štiavnica': P(18.9, 48.46), Vlkolínec: P(19.28, 49.04), 'Spišský hrad': P(20.77, 49.0), Bardejov: P(21.28, 49.29), Jaskyne: P(20.5, 48.53),
  Gerulata: P(17.15, 48.05), Pralesy: P(22.5, 49.05), 'Drevené chrámy': P(22.3, 48.85) });

/* Pohoria a nížiny */
const pohoria = scene(mapaSK('mp', { tema: 'hory', husto: 1.15, mesta: ['Bratislava'] }), {
  'Vysoké Tatry': P(20.13, 49.18), 'Nízke Tatry': P(20.0, 48.93), 'Malá Fatra': P(19.0, 49.18), 'Veľká Fatra': P(19.12, 48.85), 'Slovenské rudohorie': P(20.3, 48.72),
  'Malé Karpaty': P(17.35, 48.42), Vihorlat: P(22.1, 48.88), 'Podunajská nížina': P(17.95, 48.0), 'Záhorská nížina': P(17.05, 48.55), 'Východoslovenská nížina': P(21.95, 48.55) });

/* Národné parky */
const NP = [['TANAP', 20.1, 49.18, 0.25, 0.07], ['NAPANT', 19.6, 48.92, 0.45, 0.07], ['Pieniny', 20.4, 49.41, 0.08, 0.03], ['Malá Fatra', 19.05, 49.2, 0.14, 0.06], ['Veľká Fatra', 19.1, 48.95, 0.09, 0.1],
  ['Slovenský raj', 20.4, 48.92, 0.1, 0.04], ['Muránska planina', 19.95, 48.75, 0.09, 0.05], ['Slovenský kras', 20.55, 48.58, 0.2, 0.05], ['Poloniny', 22.4, 49.05, 0.12, 0.07]];
const NPL = { TANAP: [640, 40, -1], NAPANT: [450, 430, -1], Pieniny: [800, 48], 'Malá Fatra': [400, 92, -1], 'Veľká Fatra': [330, 310, -1], 'Slovenský raj': [900, 160], 'Muránska planina': [560, 560, -1], 'Slovenský kras': [820, 590], Poloniny: [1060, 60] };
const npL = leads(at, NP.map(([n, lo, la]) => [n, lo, la, ...NPL[n]]));
const parky = scene(mapaSK('mn', { tema: 'les', husto: 0.5, mesta: ['Bratislava'], rieky: true }) + NP.map(([, lo, la, a, b]) => park(lo, la, a, b)).join('') + npL.svg, npL.pts);

/* Hrady a zámky */
const HR = [['Bratislavský hrad', 17.1, 48.14], ['Červený Kameň', 17.34, 48.39], ['Trenčiansky hrad', 18.04, 48.89], ['Bojnický zámok', 18.58, 48.78], ['Strečno', 18.86, 49.18],
  ['Oravský hrad', 19.36, 49.26], ['Zvolenský zámok', 19.13, 48.58], ['Spišský hrad', 20.77, 49.0], ['Krásna Hôrka', 20.6, 48.66]];
const hrady = scene(mapaSK('mh', { tema: 'pergamen', husto: 0.55, mesta: false }) + HR.map(([, lo, la]) => castle(lo, la)).join('') + pulse(20.77, 49.0, '#8d6e63'), Object.fromEntries(HR.map(([n, lo, la]) => [n, P(lo, la)])));

/* Jaskyne */
const JA = [['Belianska jaskyňa', 20.32, 49.23, 800, 60], ['Demänovská jaskyňa slobody', 19.58, 48.99, 440, 92, -1], ['Bystrianska jaskyňa', 19.6, 48.84, 430, 420, -1], ['Harmanecká jaskyňa', 19.03, 48.81, 300, 330, -1],
  ['Dobšinská ľadová jaskyňa', 20.3, 48.87, 900, 180], ['Ochtinská aragonitová jaskyňa', 20.31, 48.66, 640, 560, -1], ['Domica', 20.47, 48.48, 800, 592], ['Jasovská jaskyňa', 20.97, 48.68, 960, 420]];
const jaL = leads(at, JA);
const jaskyne = scene(mapaSK('mj', { tema: 'podzemie', husto: 0.8, mesta: false }) + [...Array(26)].map((_, i) => { const x = 150 + i * 36 + (i % 3) * 7, h = 14 + (i * 37) % 34; return `<path d="M${x - 9} 0L${x} ${h}L${x + 9} 0z" fill="#8a7560"/>` + (i % 5 === 2 ? `<circle cx="${x}" cy="${h + 4}" r="3.500" fill="#9ecbe8"><animate attributeName="cy" values="${h + 4};${h + 60}" dur="2.400s" begin="${(i % 4) * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2.400s" begin="${(i % 4) * 0.5}s" repeatCount="indefinite"/></circle>` : ''); }).join('') + JA.map(([, lo, la]) => cave(lo, la)).join('') + jaL.svg + pulse(20.47, 48.48, '#6d5a4a'), jaL.pts);

/* Susedia */
const SE = { SVK: '#fbe3a6', CZE: '#c9e4f6', POL: '#f3cfd6', UKR: '#d7ecc3', HUN: '#e3d5f3', AUT: '#f8dcc3' };
const seL = leads(atSE, [['Bratislava', 17.11, 48.15, 300, 470, -1], ['Viedeň', 16.37, 48.21, 300, 590, -1], ['Budapešť', 19.04, 47.5, 430, 625, -1]]);
const susedia = scene(mapaSE('ms', { farby: SE, extra: seL.svg + [[14.42, 50.08], [21.01, 52.23], [19.04, 47.5], [16.37, 48.21], [17.11, 48.15]].map(p => capital(atSE, ...p)).join('') }), {
  Slovensko: pin(atSE, 19.5, 48.75), Česko: pin(atSE, 15.4, 49.6), Poľsko: pin(atSE, 19.5, 51.3), Ukrajina: pin(atSE, 25.5, 49.4), Maďarsko: pin(atSE, 21.3, 47.4), Rakúsko: pin(atSE, 15.2, 47.6),
  Praha: pin(atSE, 14.42, 50.08), Varšava: pin(atSE, 21.01, 52.23), ...seL.pts });


/* Európa */
const EB = n => { const [x, y] = EU_BODY[n]; return [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10]; };
const ST = ['Slovensko', 'Nemecko', 'Francúzsko', 'Taliansko', 'Španielsko', 'Veľká Británia', 'Poľsko', 'Ukrajina', 'Švédsko', 'Nórsko', 'Grécko', 'Fínsko'];
const europaStaty = scene(mapaEU('me', { zvyrazni: { SVK: '#f9a825' }, znak: 'world_map', ram: '#3f8fd8' }) + (() => { const [x, y] = EU_BODY.Slovensko; return `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#c62828" stroke-width="3"><animate attributeName="r" values="12;30;12" dur="2.400s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2.400s" repeatCount="indefinite"/></circle>`; })(), Object.fromEntries(ST.map(n => [n, EB(n)])));
const PV = ['Atlantický oceán', 'Stredozemné more', 'Baltské more', 'Severné more', 'Čierne more', 'Alpy', 'Pyreneje', 'Karpaty', 'Škandinávsky polostrov', 'Apeninský polostrov', 'Dunaj', 'Rýn'];
const hory = [['Alpy', 0.6], ['Pyreneje', 0.4], ['Karpaty', 0.5]].map(([n, k]) => { const [x, y] = EU_BODY[n]; return Array.from({ length: 7 }, (_, i) => { const dx = (i - 3) * 14 * (1 + k), dy = (i % 2) * 8 - 4; const h = 14 + (i % 3) * 4; return `<path d="M${x + dx - h * 0.8} ${y + dy}L${x + dx} ${y + dy - h}L${x + dx + h * 0.8} ${y + dy}z" fill="#a1764a"/><path d="M${x + dx - h * 0.8} ${y + dy}L${x + dx} ${y + dy - h}L${x + dx - h * 0.1} ${y + dy}z" fill="#d8bb8e"/>`; }).join(''); }).join('');
const europaPovrch = scene(mapaEU('mv', { jednotna: '#e3edcc', mesta: false, znak: 'mountain', ram: '#6d8f3a' }) + horyEU()
  + `<g fill="none" stroke="#2f7fc9" stroke-width="5" stroke-linecap="round">${['dunaj', 'ryn'].map(k => `<path d="${(GEO_EU_R[k] || '')}"/>`).join('')}</g>`, { ...Object.fromEntries(PV.map(n => [n, EB(n)])), Alpy: [41.5, 73.5], Pyreneje: [34.2, 76.5], Karpaty: [64.5, 64] });

const CAPK = { Londýn: 'GBR', Paríž: 'FRA', Madrid: 'ESP', Lisabon: 'PRT', Rím: 'ITA', Berlín: 'DEU', Varšava: 'POL', Atény: 'GRC', Štokholm: 'SWE', Oslo: 'NOR', Helsinki: 'FIN', Kyjev: 'UKR', Bratislava: 'SVK' };
const CAP = { Londýn: 'GBR', Paríž: 'FRA', Madrid: 'ESP', Lisabon: 'PRT', Rím: 'ITA', Berlín: 'DEU', Varšava: 'POL', Atény: 'GRC', Štokholm: 'SWE', Oslo: 'NOR', Helsinki: 'FIN', Kyjev: 'UKR', Bratislava: 'SVK' };
const europaMesta = scene(mapaEU('mc', { noc: true, zvyrazni: { SVK: '#f9a825' }, mesta: false, znak: 'cityscape', ram: '#f9a825', extra: Object.values(CAPK).map(k => { const [x, y] = GEO.eu.mesta[k]; return `<circle cx="${x}" cy="${y}" r="14" fill="#ffd54f" opacity=".25"><animate attributeName="r" values="10;20;10" dur="2.400s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="6" fill="#ffe082" stroke="#fff8e1" stroke-width="2"/>`; }).join('') + [...Array(40)].map((_, i) => `<circle cx="${(i * 293) % 1200}" cy="${(i * 47) % 140}" r="1.400" fill="#fff" opacity=".5"/>`).join('') }), Object.fromEntries(Object.entries(CAP).map(([n, k]) => { const [x, y] = GEO.eu.mesta[k]; return [n, [Math.round(x / 12 * 10) / 10, Math.round(y / 6.4 * 10) / 10]]; })));

/* Kelti a Rimania (12. 12.) */
const fort = (lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y})"><rect x="-13" y="-13" width="26" height="26" rx="3" fill="#c62828" stroke="#fff" stroke-width="3"/><path d="M-13 -13v-5h6v5M-3 -13v-5h6v5M7 -13v-5h6v5" fill="#c62828" stroke="#fff" stroke-width="2"/></g>`; };
const oppid = (lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y})"><circle r="15" fill="#2e7d32" stroke="#fff" stroke-width="3"/><circle r="7" fill="none" stroke="#c8e6c9" stroke-width="3"/></g>`; };
const tablet = (lon, lat) => { const [x, y] = at(lon, lat); return `<g transform="translate(${x} ${y})"><rect x="-14" y="-17" width="28" height="34" rx="4" fill="#9e9e9e" stroke="#fff" stroke-width="3"/><path d="M-8 -8h16M-8 0h16M-8 8h10" stroke="#fff" stroke-width="2.500"/></g>`; };
const KR = [['Bratislavské oppidum', 17.11, 48.14, 200, 395], ['Devín', 16.98, 48.17, 60, 300], ['Gerulata', 17.17, 48.06, 150, 530], ['Carnuntum', 16.86, 48.11, 40, 605], ['Limes Romanus', 18.6, 47.78, 480, 612]];
const krL = leads(at, KR);
const kelti = scene(mapaSK('mkr', { tema: 'antika', husto: 0.55, mesta: false, extra:
  `<path d="${GEO.sk.rieky.dunaj}" stroke="#c62828" stroke-width="8" fill="none" stroke-dasharray="16 12" transform="translate(0 9)" opacity=".85"><animate attributeName="stroke-dashoffset" values="0;-56" dur="2s" repeatCount="indefinite"/></path>` }) +
  oppid(17.11, 48.14) + oppid(16.98, 48.17) + oppid(19.43, 49.14) + fort(17.17, 48.06) + fort(18.23, 47.76) + fort(16.86, 48.11) + tablet(18.04, 48.89) + pulse(18.04, 48.89, '#616161') + krL.svg,
  { ...krL.pts, Havránok: P(19.43, 49.14), Kelemantia: P(18.23, 47.76), Laugaricio: P(18.04, 48.89) });

export default { 'kelti-rimania': kelti, 'kraje-slovenska': kraje, 'rieky-slovenska': rieky, 'unesco-slovensko': unesco, 'pohoria-slovenska': pohoria, 'narodne-parky': parky, 'hrady-slovenska': hrady, 'jaskyne-slovenska': jaskyne, 'susedne-staty': susedia, 'europa-staty': europaStaty, 'europa-povrch': europaPovrch, 'europa-mesta': europaMesta };
