import { NextRequest, NextResponse } from 'next/server';
import { diag, publicView, recordAndSave, summary } from '@/lib/stat';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|whatsapp|telegram/i;
const J = (v: unknown, status = 200) => NextResponse.json(v, { status, headers: { 'Cache-Control': 'no-store' } });

// Prehliadač posiela dávku udalostí (navigator.sendBeacon). Pripočíta sa hneď do Redisu (nie do Blobu).
export async function POST(req: NextRequest) {
  if (BOT.test(req.headers.get('user-agent') || '')) return J({ ok: false, err: 'bot' }, 202);
  const raw = await req.text();
  if (raw.length > 8000) return J({ ok: false, err: 'velka-davka' }, 413);
  let d: { e?: unknown };
  try { d = JSON.parse(raw); } catch { return J({ ok: false, err: 'json' }, 400); }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'x';
  return J(await recordAndSave(d.e, ip));
}

// Verejný súhrn (bez identifikátorov príprav). ?diag=1 ukáže stav úložiska (nič nezapisuje).
export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.has('diag')) return J(await diag());
  const v = publicView(await summary());
  return NextResponse.json(v, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
}
