// Anonymné štatistiky používania Klbka (od 1. 12. 2026).
// Neukladáme IP adresy, cookies ani nič, čo by identifikovalo učiteľa alebo žiaka. Len súčty.
//
// Úložisko je Vercel Blob. V bezplatnom pláne Hobby je len 2 000 zápisov (advanced operations) za mesiac
// a po prekročení sa celé úložisko na 30 dní zastaví (aj uložené prípravy a hlásenia). Preto:
//  - prehliadač pošle udalosti naraz, raz za návštevu,
//  - server ich v pamäti zbiera 15 sekúnd a potom ich pripočíta priamo do súhrnu stat/sum.json
//    (prečítanie bez cache, zápis len ak sa súhrn medzitým nezmenil, inak znova),
//  - za mesiac sa súhrn zapíše najviac STAT_BUDGET-krát (predvolene 900), potom sa udalosti len zahodia.
// Čítanie súhrnu pre stránku je obyčajné čítanie (cez CDN), zápis nestojí.
import { after } from 'next/server';
import { unstable_cache } from 'next/cache';
import { BlobPreconditionFailedError, del, get, list, put } from '@vercel/blob';
import { hasStore } from './store';
import { libById } from './temy';

export const EVENTS = ['open', 'form', 'lesson', 'board', 'print', 'game', 'qr', 'sim', 'save', 'view', 'voice', 'up', 'down'] as const;
type Ev = typeof EVENTS[number];
export const FORM_IDS = ['scene', 'sim', 'pics', 'mind', 'timeline', 'venn', 'ttable', 'fish', 'cycle', 'tree', 'cards', 'quiz', 'vvn'];
const BUDGET = Number(process.env.STAT_BUDGET || 900);
const FLUSH_MS = 15_000;
const SUM = 'stat/sum.json';

type Counts = Record<string, number>;
export type Sum = {
  since: string; updated: string; files: number; month: Record<string, number>; migrated?: boolean;
  t: Counts;                                  // celkové počty podľa udalosti
  days: Record<string, Counts>;               // deň → lesson, open, view
  topics: Record<string, Counts>;             // id témy → udalosti
  forms: Counts;                              // podoba → počet zobrazení
  preps: Record<string, { o: number; topic: string }>; // zdieľaná príprava → otvorenia žiakmi
};
const empty = (): Sum => ({ since: '2026-12-01', updated: '', files: 0, month: {}, t: {}, days: {}, topics: {}, forms: {}, preps: {} });
const add = (o: Counts, k: string, n = 1) => { o[k] = (o[k] || 0) + n; };
const day = () => new Date().toISOString().slice(0, 10);

/* ---------- úložisko súhrnu ---------- */
type Access = 'public' | 'private';
let access: Access | null = null; // úložisko je buď verejné, alebo súkromné; zistí sa pri prvom čítaní
async function readSum(fresh: boolean): Promise<{ s: Sum | null; etag: string | null }> {
  for (const a of (access ? [access] : ['public', 'private']) as Access[]) {
    try {
      const r = await get(SUM, { access: a, useCache: !fresh });
      access = a;
      if (r && r.statusCode === 200 && r.stream) return { s: (await new Response(r.stream).json()) as Sum, etag: r.blob.etag };
      return { s: null, etag: null };
    } catch { /* druhý typ úložiska */ }
  }
  return { s: null, etag: null };
}
async function writeSum(s: Sum, etag: string | null) {
  const o = { addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60, ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }) };
  const body = JSON.stringify(s);
  const order: Access[] = access === 'private' ? ['private', 'public'] : ['public', 'private'];
  for (const [i, a] of order.entries()) {
    try { await put(SUM, body, { ...o, access: a }); access = a; return; }
    catch (e) { if (i === 1 || e instanceof BlobPreconditionFailedError || /exist/i.test(String((e as Error)?.message))) throw e; }
  }
}

/* ---------- príjem udalostí ---------- */
// pending: kľúč "udalosť|téma|extra" → počet, zapíše sa naraz
let pending: Counts = {};
let pendingN = 0, timer = false;
const ipHits = new Map<string, { at: number; n: number }>();

/** Overí a zapamätá dávku udalostí z prehliadača. Vráti počet prijatých udalostí. */
export function record(batch: unknown, ip: string): number {
  if (!hasStore() || !Array.isArray(batch)) return 0;
  // najviac 20 dávok za hodinu z jednej adresy (len v pamäti, adresa sa neukladá)
  const now = Date.now(), h = ipHits.get(ip);
  if (h && now - h.at < 3_600_000) { if (++h.n > 20) return 0; } else ipHits.set(ip, { at: now, n: 1 });
  if (ipHits.size > 5000) ipHits.clear();
  let n = 0; const per: Counts = {};
  for (const e of batch.slice(0, 80)) {
    if (!Array.isArray(e)) continue;
    const [ev, topic, extra] = e.map(x => String(x ?? '').slice(0, 40)) as [Ev, string, string];
    if (!EVENTS.includes(ev)) continue;
    const tp = topic === 'vlastna' || topic === 'ukazka' ? topic : libById(topic) ? topic : '';
    if (!tp) continue; // neznáma téma: dávka nepochádza z aplikácie
    let x = '';
    if (ev === 'form') { if (!FORM_IDS.includes(extra)) continue; x = extra; }
    if (ev === 'view') { if (!/^[\w-]{6,20}$/.test(extra)) continue; x = extra; }
    const k = `${ev}|${tp}|${x}`;
    // rozumné stropy na jednu návštevu, aby sa čísla nedali nafúknuť
    if ((per[k] = (per[k] || 0) + 1) > (ev === 'voice' ? 30 : ev === 'form' || ev === 'open' ? 3 : ev === 'lesson' || ev === 'up' || ev === 'down' || ev === 'view' ? 1 : 5)) continue;
    add(pending, k); n++; pendingN++;
  }
  if (n && !timer) { timer = true; after(async () => { await new Promise(r => setTimeout(r, FLUSH_MS)); await flush(); }); }
  return n;
}

/** Pripočíta nazbierané udalosti do súhrnu. Pri súbežnom zápise z inej inštancie to skúsi znova. */
export async function flush() {
  timer = false;
  if (!pendingN) return;
  const body = pending; pending = {}; pendingN = 0;
  const d = day(), m = d.slice(0, 7);
  for (let i = 0; i < 4; i++) {
    try {
      const { s: cur, etag } = await readSum(true);
      const s = cur || empty();
      if ((s.month[m] || 0) >= BUDGET) return; // mesačný strop zápisov
      if (!s.migrated) await migrate(s);
      merge(s, d, body); s.files++; add(s.month, m); s.updated = new Date().toISOString();
      const keep = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
      for (const k of Object.keys(s.days)) if (k < keep) delete s.days[k];
      await writeSum(s, etag);
      return;
    } catch (e) {
      if (!(e instanceof BlobPreconditionFailedError) && !/exist/i.test(String((e as Error)?.message))) { console.error('stat flush', e); return; }
      await new Promise(r => setTimeout(r, 300 + Math.random() * 700));
    }
  }
}

// Prvá verzia (1. 12. ráno) zapisovala udalosti do samostatných súborov stat/ev/…; pripočítame ich raz.
async function migrate(s: Sum) {
  s.migrated = true;
  try {
    const r = await list({ prefix: 'stat/ev/', limit: 1000 });
    for (const b of r.blobs) {
      try { const g = await get(b.pathname, { access: access || 'public', useCache: false }); const x = g?.stream ? (await new Response(g.stream).json()) as { d: string; c: Counts } : null; if (x?.c) { merge(s, x.d || day(), x.c); s.files++; } } catch { /* poškodený súbor */ }
    }
    if (r.blobs.length) await del(r.blobs.map(b => b.url));
  } catch (e) { console.error('stat migrate', e); }
}

function merge(s: Sum, d: string, c: Counts) {
  for (const [k, n] of Object.entries(c)) {
    const [ev, tp, x] = k.split('|');
    if (!EVENTS.includes(ev as Ev) || !(n > 0)) continue;
    add(s.t, ev, n);
    if (ev === 'lesson' || ev === 'open' || ev === 'view') add(s.days[d] ||= {}, ev, n);
    if (tp) add(s.topics[tp] ||= {}, ev, n);
    if (ev === 'form' && x) add(s.forms, x, n);
    if (ev === 'view' && x) { const p = s.preps[x] ||= { o: 0, topic: tp }; p.o += n; if (tp) p.topic = tp; }
  }
}

/** Súhrn pre stránku a API: len čítanie, nič nezapisuje. Spoločná cache na 15 minút šetrí čítania. */
export const summary = unstable_cache(readSummary, ['klbko-stat-sum'], { revalidate: 900 });
async function readSummary(): Promise<Sum> {
  if (!hasStore()) {
    // len na vývoj: ukážkový súhrn zo súboru (STAT_DEMO=cesta), v produkcii sa nepoužije
    if (process.env.NODE_ENV !== 'production' && process.env.STAT_DEMO) { try { return JSON.parse((await import('node:fs')).readFileSync(process.env.STAT_DEMO, 'utf8')); } catch { /* bez ukážky */ } }
    return empty();
  }
  try { return (await readSum(false)).s || empty(); } catch { return empty(); }
}

/** Verejná podoba štatistík: bez identifikátorov zdieľaných príprav. */
export function publicView(s: Sum) {
  const T = (id: string) => { const t = libById(id); return t ? { id, title: t.title, subject: t.subject, grade: t.grade } : { id, title: id === 'vlastna' ? 'Vlastné témy pripravené AI' : 'Ukážkové témy', subject: '', grade: -1 }; };
  const topicRows = Object.entries(s.topics).map(([id, c]) => ({ ...T(id), lessons: c.lesson || 0, opens: c.open || 0, views: c.view || 0, up: c.up || 0, down: c.down || 0 }));
  const subj: Counts = {};
  for (const r of topicRows) if (r.subject && r.lessons + r.opens) add(subj, r.subject, r.lessons + r.opens);
  const prepTopics: Counts = {};
  for (const p of Object.values(s.preps)) add(prepTopics, p.topic || 'vlastna', p.o);
  return {
    since: s.since, updated: s.updated, t: s.t, days: s.days, forms: s.forms, subjects: subj,
    topLessons: topicRows.filter(r => r.lessons).sort((a, b) => b.lessons - a.lessons).slice(0, 10),
    topOpens: topicRows.filter(r => r.opens).sort((a, b) => b.opens - a.opens).slice(0, 10),
    topShared: Object.entries(prepTopics).map(([id, n]) => ({ ...T(id), views: n })).sort((a, b) => b.views - a.views).slice(0, 10),
    rated: topicRows.filter(r => r.up + r.down >= 3).map(r => ({ ...r, pct: Math.round(100 * r.up / (r.up + r.down)) })).sort((a, b) => b.up - a.up).slice(0, 10),
  };
}
