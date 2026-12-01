import { NextRequest, NextResponse } from 'next/server';
import { publicView, record, summary } from '@/lib/stat';

// Udalosti sa v pamäti zbierajú do 90 s, preto môže funkcia bežať dlhšie (čaká len na zápis).
export const maxDuration = 120;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|whatsapp|telegram/i;

// Prehliadač posiela dávku udalostí raz za návštevu (navigator.sendBeacon).
export async function POST(req: NextRequest) {
  if (BOT.test(req.headers.get('user-agent') || '')) return new NextResponse(null, { status: 204 });
  const raw = await req.text();
  if (raw.length > 8000) return new NextResponse(null, { status: 413 });
  let d: { e?: unknown };
  try { d = JSON.parse(raw); } catch { return new NextResponse(null, { status: 400 }); }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'x';
  record(d.e, ip);
  return new NextResponse(null, { status: 204 });
}

// Verejný súhrn (bez identifikátorov príprav). CDN ho drží 6 hodín, prepočet je teda zriedkavý.
export async function GET() {
  const v = publicView(await summary());
  return NextResponse.json(v, { headers: { 'Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400' } });
}
