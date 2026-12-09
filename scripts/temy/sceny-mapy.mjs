// Mapy 2 (9. 12.): scény so skutočnou mapou Slovenska a reliéfom (podklad v mapy.mjs).
import { svg } from './sceny-pomocne.mjs';
import { mapaSK, mapaSE, atSK, atSE, pin, capital, curve, ROZVODIE, MESTA } from './mapy.mjs';

const scene = (body, pts) => ({ svg: svg(body), pts });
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
  'Bratislavský kraj': P(17.2, 48.3), 'Trnavský kraj': P(17.6, 48.05), 'Trenčiansky kraj': P(18.2, 49.0), 'Nitriansky kraj': P(18.35, 48.05),
  'Žilinský kraj': P(19.1, 49.3), 'Banskobystrický kraj': P(19.45, 48.5), 'Prešovský kraj': P(21.3, 49.2), 'Košický kraj': P(21.3, 48.65), 'Vysoké Tatry': P(20.13, 49.18) });

/* Vodstvo */
const rozv = `<path d="${curve(at, ROZVODIE)}" fill="none" stroke="#8d4f2a" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="round"/>`;
const rieky = scene(mapaSK('mr', { husto: 0.6, mesta: ['Bratislava'] }) + rozv, {
  Dunaj: P(17.75, 47.83), Váh: P(17.85, 48.55), Hron: P(18.75, 48.2), Hornád: P(21.05, 48.88), Poprad: P(20.62, 49.27), Rozvodie: P(20.45, 49.08), 'Liptovská Mara': P(19.53, 49.11) });

/* UNESCO */
const unesco = scene(mapaSK('mu', { husto: 0.55, mesta: ['Bratislava'] })
  + [[18.9, 48.46], [19.28, 49.04], [20.77, 49.0], [21.28, 49.29], [20.5, 48.53], [17.15, 48.05], [22.5, 49.05], [21.62, 49.32]].map(([lo, la], i) => (i === 2 ? castle(lo, la) : i === 4 ? cave(lo, la) : i === 6 ? park(lo, la, 0.15, 0.06) : pulse(lo, la, '#8e24aa'))).join(''), {
  'Banská Štiavnica': P(18.9, 48.46), Vlkolínec: P(19.28, 49.04), 'Spišský hrad': P(20.77, 49.0), Bardejov: P(21.28, 49.29), Jaskyne: P(20.5, 48.53),
  Gerulata: P(17.15, 48.05), Pralesy: P(22.5, 49.05), 'Drevené chrámy': P(21.62, 49.32) });

/* Pohoria a nížiny */
const pohoria = scene(mapaSK('mp', { husto: 1.15, mesta: ['Bratislava'] }), {
  'Vysoké Tatry': P(20.13, 49.18), 'Nízke Tatry': P(19.65, 48.93), 'Malá Fatra': P(19.0, 49.18), 'Veľká Fatra': P(19.12, 48.95), 'Slovenské rudohorie': P(20.3, 48.72),
  'Malé Karpaty': P(17.35, 48.42), Vihorlat: P(22.1, 48.88), 'Podunajská nížina': P(17.95, 48.0), 'Záhorská nížina': P(17.05, 48.55), 'Východoslovenská nížina': P(21.95, 48.55) });

/* Národné parky */
const NP = [['TANAP', 20.1, 49.18, 0.25, 0.07], ['NAPANT', 19.6, 48.92, 0.45, 0.07], ['Pieniny', 20.4, 49.41, 0.08, 0.03], ['Malá Fatra', 19.05, 49.2, 0.14, 0.06], ['Veľká Fatra', 19.1, 48.95, 0.09, 0.1],
  ['Slovenský raj', 20.4, 48.92, 0.1, 0.04], ['Muránska planina', 19.95, 48.75, 0.09, 0.05], ['Slovenský kras', 20.55, 48.58, 0.2, 0.05], ['Poloniny', 22.4, 49.05, 0.12, 0.07]];
const parky = scene(mapaSK('mn', { husto: 0.5, mesta: ['Bratislava'], rieky: true }) + NP.map(([, lo, la, a, b]) => park(lo, la, a, b)).join(''),
  Object.fromEntries(NP.map(([n, lo, la]) => [n, P(lo, la)])));

/* Hrady a zámky */
const HR = [['Bratislavský hrad', 17.1, 48.14], ['Červený Kameň', 17.34, 48.39], ['Trenčiansky hrad', 18.04, 48.89], ['Bojnický zámok', 18.58, 48.78], ['Strečno', 18.86, 49.18],
  ['Oravský hrad', 19.36, 49.26], ['Zvolenský zámok', 19.13, 48.58], ['Spišský hrad', 20.77, 49.0], ['Krásna Hôrka', 20.6, 48.66]];
const hrady = scene(mapaSK('mh', { husto: 0.55, mesta: false }) + HR.map(([, lo, la]) => castle(lo, la)).join('') + pulse(20.77, 49.0, '#8d6e63'), Object.fromEntries(HR.map(([n, lo, la]) => [n, P(lo, la)])));

/* Jaskyne */
const JA = [['Domica', 20.47, 48.48], ['Ochtinská aragonitová jaskyňa', 20.31, 48.66], ['Dobšinská ľadová jaskyňa', 20.3, 48.87], ['Demänovská jaskyňa slobody', 19.58, 48.99],
  ['Belianska jaskyňa', 20.32, 49.23], ['Jasovská jaskyňa', 20.97, 48.68], ['Bystrianska jaskyňa', 19.6, 48.84], ['Harmanecká jaskyňa', 19.03, 48.81]];
const jaskyne = scene(mapaSK('mj', { husto: 0.8, mesta: false }) + JA.map(([, lo, la]) => cave(lo, la)).join('') + pulse(20.47, 48.48, '#6d5a4a'), Object.fromEntries(JA.map(([n, lo, la]) => [n, P(lo, la)])));

/* Susedia */
const SE = { SVK: '#fbe3a6', CZE: '#c9e4f6', POL: '#f3cfd6', UKR: '#d7ecc3', HUN: '#e3d5f3', AUT: '#f8dcc3' };
const susedia = scene(mapaSE('ms', { farby: SE, extra: [[14.42, 50.08], [21.01, 52.23], [19.04, 47.5], [16.37, 48.21], [17.11, 48.15]].map(p => capital(atSE, ...p)).join('') }), {
  Slovensko: pin(atSE, 19.5, 48.75), Česko: pin(atSE, 15.4, 49.6), Poľsko: pin(atSE, 19.5, 51.3), Ukrajina: pin(atSE, 25.5, 49.4), Maďarsko: pin(atSE, 19.6, 47.2), Rakúsko: pin(atSE, 15.2, 47.6),
  Bratislava: pin(atSE, 17.11, 48.15), Praha: pin(atSE, 14.42, 50.08), Varšava: pin(atSE, 21.01, 52.23), Budapešť: pin(atSE, 19.04, 47.5), Viedeň: pin(atSE, 16.37, 48.21) });

export default { 'kraje-slovenska': kraje, 'rieky-slovenska': rieky, 'unesco-slovensko': unesco, 'pohoria-slovenska': pohoria, 'narodne-parky': parky, 'hrady-slovenska': hrady, 'jaskyne-slovenska': jaskyne, 'susedne-staty': susedia };
