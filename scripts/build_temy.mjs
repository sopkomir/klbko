// Zloží knižnicu pripravených tém zo súborov scripts/temy/*.mjs do data/temy.json a skontroluje ich tvar.
// Spustenie: node scripts/build_temy.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = path.join(root, 'scripts/temy');
const svp = JSON.parse(fs.readFileSync(path.join(root, 'data/svp.json'), 'utf8')).rows;
const ICONS = new Set('sun cloud rain drop snow river mountain plant factory people crown book cross castle sword cell bolt star map'.split(' '));
const SIMS = new Set('ohm pohyb tlak hydro teplo zvuk hustota spotreba roztok reakcia dedicnost populacie obeh pasma linear pravd umernost bin tien klavir rytmus sluch vzorky'.split(' '));
// zvuky, ktoré pozná aplikácia (scripts/zvuk-src.js); ono:text prečíta citoslovce nahlas
const SNDS = new Set(('klavir husle violoncelo kontrabas flauta zobcova hoboj klarinet fagot lesnyroh trubka pozauna tuba harfa gitara xylofon zvonkohra metalofon gajdy cimbal heligonka piscala fujara marimba '
  + 'bubon maly triangel tlesk tamburina drievka tympany zvony vtak telefon more zvoncek '
  + 'dazd burka kvapky potok vietor kukucka sova datel vcela cvrcek hasici sanitka policia auto motor budik hodiny zvoncekdvere kefka voda kroky lopta hojdacka mlyn piecka '
  + 'vysoky nizky potichu nahlas pp ff cresc decresc pomaly rychlo kratky dlhy metronom cela polova stvrtova osminova pomlcka takt tlieskanie stupnica durakord molakord sopran bas').split(' '));
const FORMS = ['sim', 'scene', 'pics', 'mind', 'timeline', 'venn', 'ttable', 'fish', 'cycle', 'tree', 'cards', 'quiz', 'vvn'];
const KIND = { pojmy: 'mind', chrono: 'timeline', porovnanie: 'venn', pricina: 'fish', proces: 'cycle', hierarchia: 'tree' };
const SHAPE = {
  mind: v => Array.isArray(v?.branches) && v.branches.length >= 3, timeline: v => Array.isArray(v?.events) && v.events.length >= 3,
  cycle: v => Array.isArray(v?.steps) && v.steps.length >= 3, venn: v => ['left', 'mid', 'right'].every(k => Array.isArray(v?.[k])),
  ttable: v => Array.isArray(v?.rows) && v.rows.every(r => r.length === 2), fish: v => Array.isArray(v?.groups) && v.groups.length >= 3,
  tree: v => Array.isArray(v?.root?.kids) && v.root.kids.length >= 2, vvn: v => ['know', 'want', 'learned'].every(k => Array.isArray(v?.[k])),
  quiz: v => Array.isArray(v) && v.length >= 3 && v.every(q => Array.isArray(q.o) && q.o[q.k] !== undefined && q.w),
  cards: v => Array.isArray(v) && v.length >= 4 && v.every(c => c.q && c.a),
  pics: v => Array.isArray(v?.groups) && v.groups.length >= 1 && v.groups.every(g => g.t && Array.isArray(g.items) && g.items.length >= 2 && g.items.every(x => x.t && /^<svg[\s>]/.test(x.svg) && !/<text|<script|<image|style=/i.test(x.svg))),
  sim: v => SIMS.has(v?.type) && typeof v.intro === 'string' && Array.isArray(v.tasks) && v.tasks.length >= 3 && v.tasks.every(x => x.q && x.a),
  scene: v => /^<svg[\s>]/.test(v?.svg) && /<animate/.test(v.svg) && !/<text|<script|<image|style=/i.test(v.svg) && v.points?.length >= 3 && v.points.every(p => p.t && p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100),
};
const errs = [];
const topics = [];
// zvuky k už hotovým témam (id témy → { popiska: zvuk })
const ZVUKY = (await import(pathToFileURL(path.join(dir, 'zvuky-tem.mjs')).href)).default;
// prerobené scény z knižnice kresieb
const NOVE = { ...(await import(pathToFileURL(path.join(dir, 'sceny-nove.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-nove-2.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-telo.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-kniznica.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-mapy.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-zvierata.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-opravy.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-telo3.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka11.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-jedinecne.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka12.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka13.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka14.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-sport.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka15.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka16.mjs')).href)).default, ...(await import(pathToFileURL(path.join(dir, 'sceny-davka17.mjs')).href)).default };
const BODY = (await import(pathToFileURL(path.join(dir, 'body-opravy.mjs')).href)).default;
const ANIM = (await import(pathToFileURL(path.join(dir, 'animacie-dopln.mjs')).href)).default;
for (const f of fs.readdirSync(dir).filter(f => /^\d+-.*\.mjs$/.test(f)).sort()) {
  const list = (await import(pathToFileURL(path.join(dir, f)).href)).default;
  for (const t of list) {
    const nova = NOVE[t.id];
    if (nova && t.forms?.scene) {
      t.forms.scene = { ...t.forms.scene, svg: nova.svg, ...(nova.credit ? { credit: nova.credit } : {}) };
      for (const [name, [x, y]] of Object.entries(nova.pts || {})) { const p = t.forms.scene.points.find(q => q.t === name); if (!p) errs.push(`${f}:${t.id}: nová scéna posúva neznámy bod ${name}`); else Object.assign(p, { x, y }); }
    }
    if (BODY[t.id] && t.forms?.scene) for (const [name, [x, y]] of Object.entries(BODY[t.id])) { const p = t.forms.scene.points.find(q => q.t === name); if (!p) errs.push(`${f}:${t.id}: oprava bodu ${name} – bod neexistuje`); else Object.assign(p, { x, y }); }
    if (t.forms?.scene && (ANIM.TOUR.has(t.id) || ANIM.EXTRA[t.id])) { const sv = t.forms.scene.svg, k = sv.lastIndexOf('</svg>'); t.forms.scene.svg = sv.slice(0, k) + (ANIM.EXTRA[t.id] || '') + (ANIM.TOUR.has(t.id) ? ANIM.prehliadka(t.forms.scene.points) : '') + sv.slice(k); }
    const at = `${f}:${t.id}`;
    for (const k of ['id', 'title', 'subject', 'grade', 'kind', 'rec', 'why', 'alts', 'std', 'method', 'guide', 'forms']) if (t[k] === undefined) errs.push(`${at}: chýba ${k}`);
    if (!KIND[t.kind]) errs.push(`${at}: zlý kind ${t.kind}`);
    if (!t.forms?.[t.rec]) errs.push(`${at}: chýba odporúčaná podoba ${t.rec}`);
    for (const [k, v] of Object.entries(t.forms ?? {})) {
      if (!FORMS.includes(k)) errs.push(`${at}: neznáma podoba ${k}`);
      else if (!SHAPE[k](v)) errs.push(`${at}: zlý tvar ${k}`);
    }
    for (const [a] of t.alts ?? []) if (!FORMS.includes(a)) errs.push(`${at}: zlá alternatíva ${a}`);
    const cyc = g => (g <= 3 ? 1 : g <= 5 ? 2 : 3);
    for (const id of t.std ?? []) {
      const r = svp[+String(id).slice(1)];
      if (!r) { errs.push(`${at}: neexistuje ${id}`); continue; }
      // ŠVP 2023 musí sedieť na cyklus, ŠVP 2015 na ročník (±1, lebo programy učivo rozkladajú inak)
      if (r[2] != null && (r[0] === '2023' ? r[2] !== cyc(t.grade) : Math.abs(r[2] - t.grade) > 1)) errs.push(`${at}: ${id} nepatrí k ${t.grade}. ročníku`);
    }
    // každá téma má štandard ŠVP 2023, alebo vysvetlenie, prečo ho nemá
    if (t.grade === 0) {
      // materská škola: štandardy ŠVP pre predprimárne vzdelávanie (2016) sú priamo v téme
      if (t.subject !== 'Materská škola') errs.push(`${at}: téma MŠ musí mať predmet Materská škola`);
      if ((t.std ?? []).length) errs.push(`${at}: téma MŠ nemá mať štandardy ZŠ`);
      if (!(Array.isArray(t.svpms) && t.svpms.length && t.svpms.every(x => x.t && x.where))) errs.push(`${at}: chýbajú štandardy MŠ (svpms)`);
    } else if (!(t.std ?? []).some(id => svp[+String(id).slice(1)]?.[0] === '2023') && !t.svpnote) errs.push(`${at}: chýba štandard ŠVP 2023 aj vysvetlenie svpnote`);
    const g = t.guide;
    if (!(g?.primer && g.steps?.length >= 3 && g.traps?.length >= 2 && g.qa?.length >= 1)) errs.push(`${at}: neúplný sprievodca`);
    if (!(t.method?.goals?.length && t.method.plan?.length)) errs.push(`${at}: neúplná metodika`);
    JSON.stringify(t.forms, (k, v) => { if (k === 'ic' && !ICONS.has(v)) errs.push(`${at}: neznámy piktogram ${v}`); return v; });
    for (const m of (t.forms?.scene?.svg ?? '').matchAll(/<[a-zA-Z][^>]*>/g)) { const seen = new Set(); for (const [, n] of m[0].matchAll(/\s([\w:-]+)="/g)) { if (seen.has(n)) { errs.push(`${at}: v scéne je dvakrát atribút ${n} (prehliadač obrázok nezobrazí)`); break; } seen.add(n); } }
    for (const m of (t.forms?.scene?.svg ?? '').matchAll(/<animate\w*\b[^>]*>/g)) {
      const kt = /keyTimes="([^"]+)"/.exec(m[0]), vs = /(?:values|keyPoints)="([^"]+)"/.exec(m[0]);
      if (kt) { const k = kt[1].split(';').map(Number); if (!vs || vs[1].split(';').length !== k.length || k[0] !== 0 || k.at(-1) !== 1) errs.push(`${at}: chybné keyTimes v animácii`); }
    }
    if (ZVUKY[t.id]) t.snd = { ...ZVUKY[t.id], ...(t.snd || {}) };
    if (t.snd) {
      const labels = new Set();
      JSON.stringify(t.forms, (k, v) => { if (k === 't' && typeof v === 'string') labels.add(v.toLowerCase()); return v; });
      for (const [lab, id] of Object.entries(t.snd)) {
        if (!SNDS.has(id) && !/^ono:.{1,60}$/.test(id)) errs.push(`${at}: neznámy zvuk ${id}`);
        if (!labels.has(lab.toLowerCase())) errs.push(`${at}: zvuk pre neexistujúcu popisku ${lab}`);
      }
    }
    if (topics.some(x => x.id === t.id)) errs.push(`${at}: duplicitné id`);
    if (topics.some(x => x.title === t.title)) errs.push(`${at}: duplicitný názov ${t.title} (vyhľadávanie by ukázalo dve rovnaké karty)`);
    topics.push(t);
  }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
// Kvízy: správna odpoveď nesmie byť stále prvá. Možnosti sa premiešajú stabilne (podľa id témy a otázky),
// takže obrazovka, hra aj tlačený kľúč majú rovnaké poradie pri každom zostavení.
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const kPos = [0, 0, 0, 0];
for (const t of topics) for (const q of t.forms.quiz || []) {
  if (!Array.isArray(q.o) || q.o.length < 2 || q.k == null || q.k >= q.o.length) { errs.push(`${t.id}: zlý kvíz ${q.q}`); continue; }
  if (new Set(q.o).size !== q.o.length) errs.push(`${t.id}: rovnaké možnosti v kvíze ${q.q}`);
  if (q.o.some(o => /^(všetky|žiadna) (z )?(uvedených|možností)/i.test(o))) continue; // poradie má zmysel
  let h = hash(t.id + '|' + q.q); const idx = q.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const right = q.o[q.k]; q.o = idx.map(i => q.o[i]); q.k = q.o.indexOf(right); kPos[q.k]++;
}
for (const t of topics) t.img = fs.existsSync(path.join(root, 'public/nahlady', t.id + '.jpg'));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('Kvízy: správna odpoveď na pozícii A/B/C/D:', kPos.join(' / '));
fs.writeFileSync(path.join(root, 'data/temy.json'), JSON.stringify({ v: 1, topics }));
const by = {};
topics.forEach(t => { by[t.subject] = (by[t.subject] ?? 0) + 1; });
console.log(`Témy: ${topics.length}, ${(fs.statSync(path.join(root, 'data/temy.json')).size / 1024).toFixed(0)} kB`, by);
