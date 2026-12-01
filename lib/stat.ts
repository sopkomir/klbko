// Anonymné štatistiky používania Klbka (od 1. 12. 2026).
// Neukladáme IP adresy, cookies ani nič, čo by identifikovalo učiteľa alebo žiaka. Len súčty.
//
// Úložisko je Vercel Blob. V bezplatnom pláne Hobby je len 2 000 zápisov (advanced operations) za mesiac
// a po prekročení sa celé úložisko na 30 dní zastaví (aj uložené prípravy a hlásenia). Preto:
//  - prehliadač pošle udalosti naraz, raz za návštevu,
//  - server ich v pamäti zbiera až 90 sekúnd a zapíše jedným súborom stat/ev/<deň>/<čas>.json,
//  - súhrn stat/sum.json sa prepočíta najviac raz za 6 hodín (stránka štatistík je v cache),
//  - za mesiac sa zapíše najviac STAT_BUDGET súborov (predvolene 900), potom sa udalosti len zahodia.
import { after } from 'next/server';
import { del, head, list, put } from '@vercel/blob';
import { hasStore, load, save } from './store';
import { libById } from './temy';

export const EVENTS = ['open', 'form', 'lesson', 'board', 'print', 'game', 'qr', 'sim', 'save', 'view', 'voice', 'up', 'down'] as const;
type Ev = typeof EVENTS[number];
export const FORM_IDS = ['scene', 'sim', 'pics', 'mind', 'timeline', 'venn', 'ttable', 'fish', 'cycle', 'tree', 'cards', 'quiz', 'vvn'];
const BUDGET = Number(process.env.STAT_BUDGET || 900);
const FLUSH_MS = 90_000;

type Counts = Record<string, number>;
export type Sum = {
  since: string; updated: string; files: number; month: Record<string, number>;
  t: Counts;                                  // celkové počty podľa udalosti
  days: Record<string, Counts>;               // deň → lesson, open, view
  topics: Record<string, Counts>;             // id témy → udalosti
  forms: Counts;                              // podoba → počet zobrazení
  preps: Record<string, { o: number; topic: string }>; // zdieľaná príprava → otvorenia žiakmi
};
const empty = (): Sum => ({ since: '2026-12-01', updated: '', files: 0, month: {}, t: {}, days: {}, topics: {}, forms: {}, preps: {} });
const add = (o: Counts, k: string, n = 1) => { o[k] = (o[k] || 0) + n; };
const day = () => new Date().toISOString().slice(0, 10);

/* ---------- príjem udalostí ---------- */
// pending: kľúč "udalosť|téma|extra" → počet, zapíše sa naraz
let pending: Counts = {};
let pendingN = 0, timer = false, lastBudget = { at: 0, month: '', used: 0 };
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

async function budgetLeft(): Promise<boolean> {
  const m = day().slice(0, 7);
  if (Date.now() - lastBudget.at > 3_600_000 || lastBudget.month !== m) {
    const s = (await load('stat/sum.json')) as Sum | null;
    lastBudget = { at: Date.now(), month: m, used: s?.month?.[m] || 0 };
  }
  return lastBudget.used < BUDGET;
}

async function flush() {
  timer = false;
  if (!pendingN) return;
  const body = pending; pending = {}; pendingN = 0;
  try {
    if (!(await budgetLeft())) return;
    lastBudget.used++;
    const d = day();
    await save(`stat/ev/${d}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`, JSON.stringify({ d, c: body }));
  } catch (e) { console.error('stat flush', e); }
}

/* ---------- súhrn ---------- */
// vytvorí zámok; ak už existuje, vyhodí chybu (úložisko môže byť verejné alebo súkromné)
async function lockPut() {
  const o = { addRandomSuffix: false, allowOverwrite: false, contentType: 'text/plain' };
  try { await put('stat/lock.json', String(Date.now()), { ...o, access: 'public' }); }
  catch (e) {
    if (/exist/i.test(String((e as Error)?.message))) throw e;
    await put('stat/lock.json', String(Date.now()), { ...o, access: 'private' });
  }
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

/** Prečíta súhrn a pripočíta doň nové súbory udalostí. Volá sa zriedka (stránka je v cache). */
export async function summary(): Promise<Sum> {
  if (!hasStore()) {
    // len na vývoj: ukážkový súhrn zo súboru (STAT_DEMO=cesta), v produkcii sa nepoužije
    if (process.env.NODE_ENV !== 'production' && process.env.STAT_DEMO) { try { return JSON.parse((await import('node:fs')).readFileSync(process.env.STAT_DEMO, 'utf8')); } catch { /* bez ukážky */ } }
    return empty();
  }
  const s = ((await load('stat/sum.json')) as Sum | null) || empty();
  try {
    // najprv zistíme, či pribudli udalosti (jedna operácia list); bez nich sa nič nezapisuje
    const first = await list({ prefix: 'stat/ev/', limit: 1000 });
    if (!first.blobs.length) return s;
    // zámok proti dvom súčasným prepočtom: súbor s rovnakým menom sa nedá vytvoriť dvakrát
    try { await lockPut(); }
    catch {
      const l = await head('stat/lock.json').catch(() => null);
      if (l && Date.now() - new Date(l.uploadedAt).getTime() < 300_000) return s;
      await del('stat/lock.json').catch(() => {});
      return s;
    }
    const done: string[] = [];
    let cursor: string | undefined, r = first;
    for (;;) {
      for (const b of r.blobs) {
        const x = (await load(b.pathname)) as { d: string; c: Counts } | null;
        if (x?.c) { merge(s, x.d || b.pathname.slice(8, 18), x.c); s.files++; add(s.month, (x.d || '').slice(0, 7)); }
        done.push(b.url);
      }
      cursor = r.hasMore ? r.cursor : undefined;
      if (!cursor || done.length >= 3000) break;
      r = await list({ prefix: 'stat/ev/', cursor, limit: 1000 });
    }
    if (done.length) {
      // staré dni držíme len 400 dní
      const keep = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
      for (const d of Object.keys(s.days)) if (d < keep) delete s.days[d];
      s.updated = new Date().toISOString();
      await save('stat/sum.json', JSON.stringify(s));
      for (let i = 0; i < done.length; i += 500) await del(done.slice(i, i + 500));
    }
    await del('stat/lock.json').catch(() => {});
  } catch (e) { console.error('stat summary', e); }
  return s;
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
