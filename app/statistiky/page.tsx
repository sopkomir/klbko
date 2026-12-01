import { publicView, summary } from '@/lib/stat';

// Verejné štatistiky používania. Súhrn je v cache najviac 2 minúty a po každom zápise sa obnoví.
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Klbko v číslach',
  description: 'Koľko hodín sa už učilo s Klbkom, ktoré témy učitelia používajú najviac a ako ich hodnotia. Anonymné súčty, bez cookies.',
};

const FORM_N: Record<string, string> = { scene: 'Animácia', sim: 'Simulácia', pics: 'Obrázky (MŠ)', mind: 'Myšlienková mapa', timeline: 'Časová os', venn: 'Vennov diagram', ttable: 'T-tabuľka', fish: 'Rybia kosť', cycle: 'Cyklus', tree: 'Strom', cards: 'Kartičky', quiz: 'Kvíz', vvn: 'Tabuľka VVN' };
const nf = (n: number) => (n || 0).toLocaleString('sk-SK');
const gl = (g: number) => (g === 0 ? 'MŠ' : g > 0 ? `${g}. ročník` : '');
const dfmt = (s: string) => { try { return new Date(s).toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Bratislava' }); } catch { return ''; } };

function Bars({ rows, unit, pct }: { rows: { label: string; sub?: string; n: number }[]; unit: string; pct?: boolean }) {
  const max = pct ? 100 : Math.max(1, ...rows.map(r => r.n));
  if (!rows.length) return <p className="st-empty">Zatiaľ bez údajov.</p>;
  return (
    <ol className="st-bars">
      {rows.map((r, i) => (
        <li key={i} title={`${r.label}: ${nf(r.n)} ${unit}`}>
          <span className="st-bl"><b>{r.label}</b>{r.sub && <small>{r.sub}</small>}</span>
          <span className="st-bt"><i style={{ width: `${Math.max(2, (100 * r.n) / max)}%` }} /></span>
          <span className="st-bn">{nf(r.n)}{pct ? ' %' : ''}</span>
        </li>
      ))}
    </ol>
  );
}

function Days({ days }: { days: Record<string, Record<string, number>> }) {
  const out: { d: string; n: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    out.push({ d, n: days[d]?.lesson || 0 });
  }
  const max = Math.max(4, ...out.map(x => x.n)), W = 900, H = 220, bw = W / 30, P = 12;
  const ticks = [0, Math.round(max / 2), max];
  return (
    <figure className="st-chart">
      <svg viewBox={`0 ${-P} ${W + 40} ${H + 34 + P}`} role="img" aria-label="Hodiny s Klbkom za posledných 30 dní">
        {ticks.map(t => { const y = H - (t / max) * H; return <g key={t}><line x1={40} x2={W + 40} y1={y} y2={y} className="st-grid" /><text x={32} y={y + 4} textAnchor="end" className="st-ax">{t}</text></g>; })}
        {out.map((x, i) => {
          const h = (x.n / max) * H, X = 40 + i * bw + 3;
          return (
            <g key={x.d}>
              <title>{`${new Date(x.d).toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' })}: ${x.n} hodín`}</title>
              <rect x={40 + i * bw} y={0} width={bw} height={H} fill="transparent" />
              {x.n > 0 && <path className="st-bar" d={`M${X} ${H}V${H - h + 4}q0 -4 4 -4h${bw - 14}q4 0 4 4V${H}z`} />}
              {i % 7 === 2 && <text x={X + (bw - 6) / 2} y={H + 24} textAnchor="middle" className="st-ax">{new Date(x.d).toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' })}</text>}
            </g>
          );
        })}
      </svg>
      <details className="st-table"><summary>Zobraziť ako tabuľku</summary>
        <table><thead><tr><th>Deň</th><th>Hodiny s Klbkom</th></tr></thead><tbody>{out.filter(x => x.n).map(x => <tr key={x.d}><td>{new Date(x.d).toLocaleDateString('sk-SK')}</td><td>{x.n}</td></tr>)}</tbody></table>
      </details>
    </figure>
  );
}

export default async function Statistiky() {
  const v = publicView(await summary());
  const t = v.t || {};
  const rated = (t.up || 0) + (t.down || 0);
  const tiles: [string, string, string][] = [
    [nf(t.lesson), 'hodín s Klbkom', 'téma použitá na tabuli, v tlači, v hre alebo cez QR kód pre žiakov'],
    [nf(t.open), 'otvorených tém', 'učitelia si otvorili hotovú alebo vlastnú tému'],
    [nf(t.view), 'žiackych zobrazení', 'žiaci otvorili prípravu od učiteľa na tablete alebo mobile'],
    [nf(t.sim), 'spustených simulácií', 'žiak alebo učiteľ posunul hodnotu v simulácii'],
    [nf(t.print), 'pracovných listov', 'otvorený náhľad tlače s kľúčom riešení'],
    [rated ? `${Math.round((100 * (t.up || 0)) / rated)} %` : '–', 'spokojných učiteľov', rated ? `z ${nf(rated)} hodnotení po hodine` : 'zatiaľ bez hodnotení'],
  ];
  return (
    <main className="nv st">
      <header className="nv-top"><a href="/" className="btn">← Späť do Klbka</a></header>
      <h1>Klbko v číslach</h1>
      <p className="nv-lead">Koľko sa Klbko naozaj používa na hodinách. Merané od {new Date(v.since).toLocaleDateString('sk-SK')}{v.updated ? `, naposledy prepočítané ${dfmt(v.updated)}` : ''}. Čísla sa obnovujú priebežne, s oneskorením najviac pár minút.</p>

      <section className="st-tiles">
        {tiles.map(([n, l, d]) => <div key={l}><b>{n}</b><span>{l}</span><small>{d}</small></div>)}
      </section>

      <section><h2>Hodiny s Klbkom za posledných 30 dní</h2><Days days={v.days || {}} /></section>

      <div className="st-cols">
        <section><h2>Najčastejšie učené témy</h2>
          <Bars unit="hodín" rows={v.topLessons.map(r => ({ label: r.title, sub: [r.subject, gl(r.grade)].filter(Boolean).join(' · '), n: r.lessons }))} /></section>
        <section><h2>Najotváranejšie témy</h2>
          <Bars unit="otvorení" rows={v.topOpens.map(r => ({ label: r.title, sub: [r.subject, gl(r.grade)].filter(Boolean).join(' · '), n: r.opens }))} /></section>
        <section><h2>Prípravy, ktoré otvárali žiaci</h2>
          <Bars unit="zobrazení" rows={v.topShared.map(r => ({ label: r.title, sub: [r.subject, gl(r.grade)].filter(Boolean).join(' · '), n: r.views }))} /></section>
        <section><h2>Najlepšie hodnotené témy</h2>
          {v.rated.length ? <Bars unit="% spokojných" pct rows={v.rated.map(r => ({ label: r.title, sub: `${r.up} z ${r.up + r.down} hodnotení`, n: r.pct }))} /> : <p className="st-empty">Téma sa tu objaví, keď má aspoň tri hodnotenia.</p>}</section>
        <section><h2>Predmety</h2>
          <Bars unit="použití" rows={Object.entries(v.subjects).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, n]) => ({ label: k, n }))} /></section>
        <section><h2>Podoby pomôcok</h2>
          <Bars unit="zobrazení" rows={Object.entries(v.forms).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ label: FORM_N[k] || k, n }))} /></section>
      </div>

      <section className="nv-note"><h2>Ako meriame</h2>
        <ul>
          <li><b>Hodina s Klbkom</b> je téma, ktorú učiteľ použil na tabuli, vytlačil, spustil v hre alebo poslal žiakom cez QR kód. Jedna téma sa počas jednej návštevy započíta najviac raz.</li>
          <li>Po použití na tabuli alebo v tlači sa Klbko jedným ťuknutím opýta, či téma na hodine pomohla. Odpoveď je dobrovoľná.</li>
          <li>Počítame len anonymné súčty. Nepoužívame cookies ani nič neukladáme do prehliadača, neukladáme IP adresy ani údaje o učiteľoch a žiakoch. Zdieľané prípravy tu nikdy nezverejňujeme, ukazujeme len tému, z ktorej vznikli.</li>
          <li>Známe roboty a automatické testy sa nepočítajú.</li>
        </ul>
      </section>
    </main>
  );
}
