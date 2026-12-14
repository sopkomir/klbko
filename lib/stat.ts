// Anonymné štatistiky používania Klbka (od 1. 12. 2026).
// Neukladáme IP adresy, cookies ani nič, čo by identifikovalo učiteľa alebo žiaka. Len súčty.
//
// Úložisko je Upstash Redis (Vercel Marketplace), nie Vercel Blob. Blob má v pláne Hobby len 2 000
// zápisov (advanced operations) za mesiac a po prekročení sa celé úložisko na 30 dní zastaví, čo by
// zastavilo aj uložené prípravy a hlásenia. Redis počítadlá (HINCRBY) sú na takéto zápisy stavané.
//  - prehliadač pošle udalosti v dávkach, server ich pripočíta jednou požiadavkou (pipeline),
//  - za mesiac sa prijme najviac STAT_BUDGET dávok (predvolene 20 000), potom sa udalosti len zahodia.
// Pôvodný súhrn z Blobu (stat/sum.json) sa pri prvom zápise raz pripočíta do Redisu.
import { revalidateTag, unstable_cache } from 'next/cache';
import { get } from '@vercel/blob';
import { hasStore } from './store';
import { libById } from './temy';

export const EVENTS = ['open', 'form', 'lesson', 'board', 'print', 'game', 'qr', 'sim', 'save', 'view', 'voice', 'up', 'down'] as const;
type Ev = typeof EVENTS[number];
export const FORM_IDS = ['scene', 'sim', 'pics', 'mind', 'timeline', 'venn', 'ttable', 'fish', 'cycle', 'tree', 'cards', 'quiz', 'vvn'];
const BUDGET = Number(process.env.STAT_BUDGET || 20000);
const SUM = 'stat/sum.json';
const TAG = 'klbko-stat';
const K = { t: 'klbko:stat:t', days: 'klbko:stat:days', topics: 'klbko:stat:topics', forms: 'klbko:stat:forms', preps: 'klbko:stat:preps', prepTopic: 'klbko:stat:preptopic', meta: 'klbko:stat:meta', migrated: 'klbko:stat:migrated' };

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

/* ---------- Redis (Upstash REST API, bez ďalšej knižnice) ---------- */
// Integrácia z Vercel Marketplace nastaví KV_REST_API_URL a KV_REST_API_TOKEN, priame Upstash konto UPSTASH_REDIS_REST_*.
const rUrl = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const rToken = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
export const hasRedis = () => !!(rUrl() && rToken());
type Cmd = (string | number)[];
async function redis(cmds: Cmd[]): Promise<unknown[]> {
  const r = await fetch(`${rUrl().replace(/\/$/, '')}/pipeline`, {
    method: 'POST', cache: 'no-store',
    headers: { Authorization: `Bearer ${rToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error(`redis ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const out = await r.json() as { result?: unknown; error?: string }[];
  const bad = out.find(x => x.error);
  if (bad) throw new Error(`redis: ${bad.error}`);
  return out.map(x => x.result);
}
const hash = (v: unknown): Record<string, string> => {
  // HGETALL cez REST vráti pole [pole, hodnota, pole, hodnota, …]
  const o: Record<string, string> = {};
  if (Array.isArray(v)) for (let i = 0; i + 1 < v.length; i += 2) o[String(v[i])] = String(v[i + 1]);
  return o;
};

export let lastErr = '';
const errText = (e: unknown) => String((e as Error)?.message || e).slice(0, 300);

/** Príkazy, ktoré pripočítajú počty (kľúč "udalosť|téma|extra" → počet) k súhrnu v Redise. */
function incrCmds(d: string, c: Counts): Cmd[] {
  const t: Counts = {}, days: Counts = {}, topics: Counts = {}, forms: Counts = {}, preps: Counts = {};
  const prepTopic: Record<string, string> = {};
  for (const [k, n] of Object.entries(c)) {
    const [ev, tp, x] = k.split('|');
    if (!EVENTS.includes(ev as Ev) || !(n > 0)) continue;
    add(t, ev, n);
    if (ev === 'lesson' || ev === 'open' || ev === 'view') add(days, `${d}|${ev}`, n);
    if (tp) add(topics, `${tp}|${ev}`, n);
    if (ev === 'form' && x) add(forms, x, n);
    if (ev === 'view' && x) { add(preps, x, n); if (tp) prepTopic[x] = tp; }
  }
  const out: Cmd[] = [];
  for (const [key, o] of [[K.t, t], [K.days, days], [K.topics, topics], [K.forms, forms], [K.preps, preps]] as const)
    for (const [f, n] of Object.entries(o)) out.push(['HINCRBY', key, f, Math.round(n)]);
  const pt = Object.entries(prepTopic).flat();
  if (pt.length) out.push(['HSET', K.prepTopic, ...pt]);
  return out;
}

/* ---------- príjem udalostí ---------- */
const ipHits = new Map<string, { at: number; n: number }>();
type FlushResult = { ok: boolean; err?: string; skipped?: string };

/** Overí dávku udalostí z prehliadača. Vráti počty podľa kľúča "udalosť|téma|extra". */
export function record(batch: unknown, ip: string): Counts | null {
  if (!hasRedis() || !Array.isArray(batch)) return null;
  // najviac 20 dávok za hodinu z jednej adresy (len v pamäti, adresa sa neukladá)
  const now = Date.now(), h = ipHits.get(ip);
  if (h && now - h.at < 3_600_000) { if (++h.n > 20) return null; } else ipHits.set(ip, { at: now, n: 1 });
  if (ipHits.size > 5000) ipHits.clear();
  const per: Counts = {};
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
    if ((per[k] || 0) >= (ev === 'voice' ? 30 : ev === 'form' || ev === 'open' ? 3 : ev === 'lesson' || ev === 'up' || ev === 'down' || ev === 'view' ? 1 : 5)) continue;
    add(per, k);
  }
  return Object.keys(per).length ? per : null;
}

/** Prijme dávku z prehliadača a hneď ju pripočíta do Redisu (jedna požiadavka, žiadny zápis do Blobu). */
export async function recordAndSave(batch: unknown, ip: string): Promise<FlushResult & { n: number }> {
  if (!hasRedis()) return { ok: false, n: 0, err: 'no-redis' };
  const c = record(batch, ip);
  if (!c) return { ok: true, n: 0 };
  const n = Object.values(c).reduce((a, b) => a + b, 0);
  const d = day(), m = d.slice(0, 7);
  try {
    const [used] = await redis([['HINCRBY', K.meta, `month:${m}`, 1]]);
    if (Number(used) > BUDGET) return { ok: false, n, skipped: 'budget' };
    await migrate();
    await redis([...incrCmds(d, c), ['HINCRBY', K.meta, 'files', 1], ['HSET', K.meta, 'updated', new Date().toISOString()]]);
    lastErr = '';
    try { revalidateTag(TAG); } catch { /* mimo požiadavky */ }
    return { ok: true, n };
  } catch (e) {
    lastErr = `${new Date().toISOString()} ${errText(e)}`;
    console.error('stat redis', e);
    return { ok: false, n, err: lastErr };
  }
}

// Do 14. 12. 2026 sa súhrn ukladal do Blobu (stat/sum.json). Raz ho pripočítame do Redisu.
// Čítanie z Blobu je jednoduchá operácia, nemíňa limit zápisov.
let migratedHere = false;
async function migrate() {
  if (migratedHere) return;
  const [ok] = await redis([['SET', K.migrated, new Date().toISOString(), 'NX']]);
  migratedHere = true;
  if (ok !== 'OK' || !hasStore()) return;
  let s: Sum | null = null;
  for (const a of ['private', 'public'] as const) {
    try { const r = await get(SUM, { access: a, useCache: false }); if (r?.statusCode === 200 && r.stream) { s = await new Response(r.stream).json() as Sum; break; } } catch { /* druhý typ úložiska */ }
  }
  if (!s) return;
  const cmds: Cmd[] = [];
  const push = (key: string, o: Counts | undefined) => { for (const [f, n] of Object.entries(o || {})) if (n > 0) cmds.push(['HINCRBY', key, f, Math.round(n)]); };
  push(K.t, s.t); push(K.forms, s.forms);
  for (const [d, c] of Object.entries(s.days || {})) for (const [ev, n] of Object.entries(c)) if (n > 0) cmds.push(['HINCRBY', K.days, `${d}|${ev}`, n]);
  for (const [tp, c] of Object.entries(s.topics || {})) for (const [ev, n] of Object.entries(c)) if (n > 0) cmds.push(['HINCRBY', K.topics, `${tp}|${ev}`, n]);
  for (const [x, p] of Object.entries(s.preps || {})) { if (p.o > 0) cmds.push(['HINCRBY', K.preps, x, p.o]); if (p.topic) cmds.push(['HSET', K.prepTopic, x, p.topic]); }
  if (s.files) cmds.push(['HINCRBY', K.meta, 'files', s.files]);
  for (let i = 0; i < cmds.length; i += 500) await redis(cmds.slice(i, i + 500));
}

/** Súhrn pre stránku a API: len čítanie. Cache na 2 minúty, po zápise sa zneplatní. */
export const summary = unstable_cache(readSummary, ['klbko-stat-sum-v4'], { revalidate: 120, tags: [TAG] });
async function readSummary(): Promise<Sum> {
  if (!hasRedis()) {
    // len na vývoj: ukážkový súhrn zo súboru (STAT_DEMO=cesta), v produkcii sa nepoužije
    if (process.env.NODE_ENV !== 'production' && process.env.STAT_DEMO) { try { return JSON.parse((await import('node:fs')).readFileSync(process.env.STAT_DEMO, 'utf8')); } catch { /* bez ukážky */ } }
    return empty();
  }
  try {
    const [t, days, topics, forms, preps, prepTopic, meta] = (await redis([K.t, K.days, K.topics, K.forms, K.preps, K.prepTopic, K.meta].map(k => ['HGETALL', k]))).map(hash);
    const s = empty();
    const num = (v: string) => Number(v) || 0;
    for (const [k, v] of Object.entries(t)) s.t[k] = num(v);
    for (const [k, v] of Object.entries(forms)) s.forms[k] = num(v);
    for (const [k, v] of Object.entries(days)) { const [d, ev] = k.split('|'); (s.days[d] ||= {})[ev] = num(v); }
    for (const [k, v] of Object.entries(topics)) { const [tp, ev] = k.split('|'); (s.topics[tp] ||= {})[ev] = num(v); }
    for (const [x, v] of Object.entries(preps)) s.preps[x] = { o: num(v), topic: prepTopic[x] || '' };
    s.updated = meta.updated || ''; s.files = num(meta.files);
    for (const [k, v] of Object.entries(meta)) if (k.startsWith('month:')) s.month[k.slice(6)] = num(v);
    return s;
  } catch (e) { console.error('stat read', e); return empty(); }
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

/** Diagnostika pre /api/stat?diag=1: či je Redis pripojený, či sa dá súhrn prečítať a posledná chyba. */
export async function diag() {
  const out: Record<string, unknown> = { verzia: 4, uloziste: 'redis', redisPripojeny: hasRedis(), limitDavokMesacne: BUDGET };
  if (!hasRedis()) return { ...out, rada: 'Vo Verceli chýba Upstash Redis (KV_REST_API_URL a KV_REST_API_TOKEN). Pridajte ho v Storage alebo Marketplace a spustite Redeploy.' };
  try {
    const [meta, mig] = await redis([['HGETALL', K.meta], ['GET', K.migrated]]);
    const m = hash(meta);
    Object.assign(out, { naposledyZapisane: m.updated || null, davok: Number(m.files) || 0, prenesenezBlobu: mig || null, mesiac: Object.fromEntries(Object.entries(m).filter(([k]) => k.startsWith('month:'))) });
  } catch (e) { out.chyba = errText(e); }
  out.poslednaChybaTejtoInstancie = lastErr || null;
  return out;
}
