// Anonymné štatistiky používania Klbka (od 1. 12. 2026).
// Neukladáme IP adresy, cookies ani nič, čo by identifikovalo učiteľa alebo žiaka. Len súčty.
//
// Úložisko je Vercel Blob. V bezplatnom pláne Hobby je len 2 000 zápisov (advanced operations) za mesiac
// a po prekročení sa celé úložisko na 30 dní zastaví (aj uložené prípravy a hlásenia). Preto:
//  - prehliadač pošle udalosti naraz, raz za návštevu,
//  - server ich hneď pripočíta do súhrnu stat/sum.json (prečítanie bez cache, zápis len ak sa súhrn
//    medzitým nezmenil, inak znova); dávky z tej istej chvíle sa spoja do jedného zápisu,
//  - za mesiac sa súhrn zapíše najviac STAT_BUDGET-krát (predvolene 900), potom sa udalosti len zahodia.
// Čítanie súhrnu pre stránku je obyčajné čítanie (cez CDN), zápis nestojí.
import { after } from 'next/server';
import { revalidateTag, unstable_cache } from 'next/cache';
import { BlobPreconditionFailedError, del, get, list, put } from '@vercel/blob';
import { hasStore } from './store';
import { libById } from './temy';

export const EVENTS = ['open', 'form', 'lesson', 'board', 'print', 'game', 'qr', 'sim', 'save', 'view', 'voice', 'up', 'down'] as const;
type Ev = typeof EVENTS[number];
export const FORM_IDS = ['scene', 'sim', 'pics', 'mind', 'timeline', 'venn', 'ttable', 'fish', 'cycle', 'tree', 'cards', 'quiz', 'vvn'];
const BUDGET = Number(process.env.STAT_BUDGET || 900);
const FLUSH_MS = 8_000;
const SUM = 'stat/sum.json';
const TAG = 'klbko-stat';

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
// Pozor: get() vráti pri neexistujúcom súbore null aj vtedy, keď sa pýtame na nesprávny typ úložiska
// (verejná adresa súkromného úložiska). Typ úložiska si preto zapamätáme až po úspešnom čítaní alebo zápise.
// Verejné úložisko ide cez CDN aj pri useCache:false, preto čerstvé čítanie obchádza cache parametrom v adrese.
type Access = 'public' | 'private';
let access: Access | null = null;
let sumUrl: Record<string, string> = {};
export let lastErr = '';
const errText = (e: unknown) => String((e as Error)?.message || e).slice(0, 300);
async function readSum(fresh: boolean): Promise<{ s: Sum | null; etag: string | null }> {
  const order: Access[] = access ? [access, access === 'public' ? 'private' : 'public'] : ['private', 'public'];
  for (const a of order) {
    try {
      const src = fresh && a === 'public' && sumUrl[a] ? `${sumUrl[a]}?t=${Date.now()}` : SUM;
      const r = await get(src, { access: a, useCache: !fresh });
      if (r && r.statusCode === 200 && r.stream) {
        access = a; sumUrl[a] = r.blob.url.split('?')[0];
        return { s: (await new Response(r.stream).json()) as Sum, etag: r.blob.etag || null };
      }
    } catch { /* druhý typ úložiska */ }
  }
  return { s: null, etag: null };
}
async function writeSum(s: Sum, etag: string | null, force = false) {
  const o = { addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60, ...(force ? { allowOverwrite: true } : etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }) };
  const body = JSON.stringify(s);
  const order: Access[] = access ? [access, access === 'public' ? 'private' : 'public'] : ['private', 'public'];
  let first: unknown = null;
  for (const a of order) {
    try { const r = await put(SUM, body, { ...o, access: a }); access = a; sumUrl[a] = r.url.split('?')[0]; return; }
    catch (e) { if (e instanceof BlobPreconditionFailedError) throw e; first ||= e; }
  }
  throw first;
}

/* ---------- príjem udalostí ---------- */
// pending: kľúč "udalosť|téma|extra" → počet, zapíše sa naraz
let pending: Counts = {};
let pendingN = 0, lastFlush = 0, scheduled = false, busy: Promise<FlushResult> | null = null;
const ipHits = new Map<string, { at: number; n: number }>();
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
type FlushResult = { ok: boolean; err?: string; skipped?: string };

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
  return n;
}

/**
 * Prijme dávku z prehliadača a hneď ju zapíše do súhrnu. Ak tá istá inštancia zapisovala pred chvíľou,
 * dávky z nasledujúcich sekúnd sa spoja do jedného zápisu (šetrí mesačný limit zápisov).
 */
export async function recordAndSave(batch: unknown, ip: string): Promise<FlushResult & { n: number; queued?: boolean }> {
  if (!hasStore()) return { ok: false, n: 0, err: 'no-store' };
  const n = record(batch, ip);
  if (!n) return { ok: true, n };
  if (Date.now() - lastFlush < FLUSH_MS || busy) {
    if (!scheduled) { scheduled = true; after(async () => { await sleep(FLUSH_MS); scheduled = false; await flush(); if (pendingN) await flush(); }); }
    return { ok: true, n, queued: true };
  }
  return { ...(await flush()), n };
}

/** Pripočíta nazbierané udalosti do súhrnu. Pri súbežnom zápise z inej inštancie to skúsi znova. */
export function flush(): Promise<FlushResult> {
  if (busy) return busy;
  busy = doFlush().finally(() => { busy = null; });
  return busy;
}
async function doFlush(): Promise<FlushResult> {
  lastFlush = Date.now();
  if (!pendingN) return { ok: true };
  const body = pending; pending = {}; pendingN = 0;
  const d = day(), m = d.slice(0, 7);
  for (let i = 0; i < 5; i++) {
    try {
      const { s: cur, etag } = await readSum(true);
      const s = cur || empty();
      if ((s.month[m] || 0) >= BUDGET) return { ok: false, skipped: 'budget' };
      if (!s.migrated) await migrate(s);
      merge(s, d, body); s.files++; add(s.month, m); s.updated = new Date().toISOString();
      const keep = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
      for (const k of Object.keys(s.days)) if (k < keep) delete s.days[k];
      // posledný pokus zapíše bez podmienky (radšej stratiť súbežnú dávku, než všetko)
      await writeSum(s, etag, i === 4);
      lastErr = '';
      try { revalidateTag(TAG); } catch { /* mimo požiadavky */ }
      return { ok: true };
    } catch (e) {
      lastErr = `${new Date().toISOString()} ${errText(e)}`;
      console.error('stat flush', i, e);
      await sleep(250 + Math.random() * 600);
    }
  }
  return { ok: false, err: lastErr };
}

// Prvá verzia (1. 12. ráno) zapisovala udalosti do samostatných súborov stat/ev/…; pripočítame ich raz.
async function migrate(s: Sum) {
  s.migrated = true;
  try {
    const r = await list({ prefix: 'stat/ev/', limit: 1000 });
    for (const b of r.blobs) {
      try { const g = await get(b.pathname, { access: access || 'private', useCache: false }); const x = g?.stream ? (await new Response(g.stream).json()) as { d: string; c: Counts } : null; if (x?.c) { merge(s, x.d || day(), x.c); s.files++; } } catch { /* poškodený súbor */ }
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

/** Súhrn pre stránku a API: len čítanie. Cache na 2 minúty, po každom zápise sa hneď zneplatní. */
export const summary = unstable_cache(readSummary, ['klbko-stat-sum-v3'], { revalidate: 120, tags: [TAG] });
async function readSummary(): Promise<Sum> {
  if (!hasStore()) {
    // len na vývoj: ukážkový súhrn zo súboru (STAT_DEMO=cesta), v produkcii sa nepoužije
    if (process.env.NODE_ENV !== 'production' && process.env.STAT_DEMO) { try { return JSON.parse((await import('node:fs')).readFileSync(process.env.STAT_DEMO, 'utf8')); } catch { /* bez ukážky */ } }
    return empty();
  }
  try { return (await readSum(true)).s || empty(); } catch { return empty(); }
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

/** Diagnostika pre /api/stat?diag=1: či je úložisko pripojené, či sa dá súhrn prečítať a posledná chyba. */
export async function diag() {
  const out: Record<string, unknown> = { verzia: 3, uloziskoPripojene: hasStore(), limitZapisovMesacne: BUDGET };
  if (!hasStore()) return { ...out, rada: 'Vo Verceli chýba prepojenie s Blob úložiskom (BLOB_READ_WRITE_TOKEN).' };
  for (const a of ['private', 'public'] as Access[]) {
    try { const r = await get(SUM, { access: a, useCache: false }); out[a] = r ? `nájdený (${r.statusCode})` : 'nenájdený (404)'; }
    catch (e) { out[a] = `chyba: ${errText(e)}`; }
  }
  const { s } = await readSum(true).catch(() => ({ s: null }));
  out.typUloziska = access; out.suhrnExistuje = !!s;
  if (s) Object.assign(out, { naposledyZapisane: s.updated, zapisov: s.files, mesiac: s.month, hodin: s.t.lesson || 0, otvoreni: s.t.open || 0 });
  out.poslednaChybaTejtoInstancie = lastErr || null;
  return out;
}
