// Športové piktogramy (14. 12.): postava z hrubých čiar ako na olympijských tabuliach. Uhly v stupňoch:
// trup t od zvislice (+ dopredu), končatiny 0 = dole, 90 = dopredu, 180 = hore, -90 = dozadu. [horná časť, dolná časť].
const R = Math.PI / 180, f = n => +n.toFixed(1);
const at = (x, y, a, l) => [x + Math.sin(a * R) * l, y + Math.cos(a * R) * l];
const DEF = { t: 0, A: [10, 15], B: [-10, -5], L: [4, 0], P: [-4, 0], y: 0, x: 0 };
function bones(p0) {
  const p = { ...DEF, ...p0 }, hx = p.x, hy = p.y;
  const up = (l) => [hx + Math.sin(p.t * R) * l, hy - Math.cos(p.t * R) * l];
  const [sx, sy] = up(31), [nx, ny] = up(34), hn = (p.t + (p.n || 0)) * R, cx = nx + Math.sin(hn) * 12, cy = ny - Math.cos(hn) * 12;
  const limb = (x, y, [u, d], l1, l2) => { const [kx, ky] = at(x, y, u, l1), [ex, ey] = at(kx, ky, d, l2); return `M${f(x)} ${f(y)}L${f(kx)} ${f(ky)}L${f(ex)} ${f(ey)}`; };
  return { torso: `M${f(hx)} ${f(hy)}L${f(nx)} ${f(ny)}`, head: [f(cx), f(cy)], A: limb(sx, sy, p.A, 17, 17), B: limb(sx, sy, p.B, 17, 17), L: limb(hx, hy, p.L, 22, 22), P: limb(hx, hy, p.P, 22, 22) };
}
// pic(x, y, mierka, pózy, {dur, kt, col, far, flip, begin}) – x, y = bok; viac póz = plynulá animácia
export function pic(x, y, s, poses, o = {}) {
  poses = Array.isArray(poses) ? poses : [poses];
  const col = o.col || '#1d2440', far = o.far || col, B = poses.map(bones), n = B.length, dur = o.dur || 2;
  const kt = o.kt || (n > 1 ? B.map((_, i) => f(i / (n - 1))).join(';') : '');
  const an = (attr, vals) => (n > 1 ? `<animate attributeName="${attr}" values="${vals.join(';')}" keyTimes="${kt}" dur="${dur}s" begin="${o.begin || 0}s" repeatCount="indefinite"${o.spline ? ' calcMode="spline" keySplines="' + Array(n - 1).fill('.4 0 .6 1').join(';') + '"' : ''}/>` : '');
  const path = (k, c, w, op = 1) => `<path d="${B[0][k]}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ''}>${an('d', B.map(b => b[k]))}</path>`;
  const head = `<circle cx="${B[0].head[0]}" cy="${B[0].head[1]}" r="10" fill="${col}">${an('cx', B.map(b => b.head[0]))}${an('cy', B.map(b => b.head[1]))}</circle>`;
  const body = path('B', far, 8.500, o.far ? 1 : .45) + path('P', far, 9.500, o.far ? 1 : .45) + path('torso', col, 14) + head + path('L', col, 9.500) + path('A', col, 8.500);
  return `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${body}</g>`;
}
// pózy
export const P = {
  stand: { t: 0, A: [6, 4], B: [-6, -4], L: [3, 0], P: [-3, 0] },
  run1: { t: 15, A: [-55, 35], B: [50, 150], L: [70, 10], P: [-35, -70], y: -3 },
  run2: { t: 15, A: [50, 150], B: [-55, 35], L: [-35, -70], P: [70, 10], y: -3 },
  runMid1: { t: 12, A: [5, 90], B: [10, 100], L: [20, -40], P: [5, -10], y: 2 },
  armsUp: { t: 0, A: [165, 175], B: [195, 185], L: [5, 0], P: [-5, 0] },
  armsSide: { t: 0, A: [90, 90], B: [-90, -90], L: [3, 0], P: [-3, 0] },
  squat: { t: 22, A: [88, 88], B: [84, 84], L: [82, -6], P: [78, -10], y: 20 },
  bump: { t: 25, A: [48, 48], B: [44, 44], L: [55, -15], P: [20, -25], y: 9 },
  set: { t: -3, A: [160, 140], B: [155, 135], L: [14, -6], P: [-10, 0], y: 2 },
  block: { t: -4, A: [178, 182], B: [172, 178], L: [4, 0], P: [-4, 0], y: -18 },
  spike: { t: -12, A: [172, 178], B: [95, 70], L: [-5, -60], P: [-20, -85], y: -40 },
  kneelCPR: { t: 40, A: [21, 21], B: [19, 19], L: [0, -90], P: [8, -88], y: 0 },
  kneelCPR2: { t: 45, A: [24, 24], B: [22, 22], L: [0, -90], P: [8, -88], y: 2 },
  lie: { t: 90, A: [-88, -88], B: [-92, -92], L: [-90, -90], P: [-92, -92] },
  tuck: { t: 62, A: [125, 20], B: [120, 15], L: [135, 0], P: [130, -5], y: 26 },
  crouch: { t: 50, A: [60, 30], B: [55, 25], L: [95, -10], P: [90, -15], y: 22 },
  takeoff: { t: 10, A: [140, 120], B: [-60, -20], L: [100, 0], P: [-25, -10], y: -6 },
  hang: { t: 0, A: [150, 160], B: [145, 155], L: [70, 20], P: [62, 15] },
  land: { t: 40, A: [100, 100], B: [96, 96], L: [86, 90], P: [84, 88], y: 40 },
  walkA: { t: 0, A: [90, 92], B: [-90, -92], L: [18, 0], P: [-16, -10] },
  walkB: { t: 0, A: [92, 90], B: [-92, -90], L: [-16, -10], P: [18, 0] },
  lunge: { t: 0, A: [178, 180], B: [182, 180], L: [70, 0], P: [-40, -40], y: 14 },
  sideL: { t: -22, A: [200, 225], B: [-10, -10], L: [14, 0], P: [-14, 0] },
  sideR: { t: 22, A: [10, 10], B: [160, 135], L: [14, 0], P: [-14, 0] },
};
// kruhy paží: rozhýbanie ramien
export const armCircle = (a) => ({ t: 0, A: [a, a], B: [a + 180, a + 180], L: [3, 0], P: [-3, 0] });
// poloha dlane prednej ruky (na lopty, kolíky): v súradniciach scény
export function hand(pose, x, y, s, flip) {
  const p = { ...DEF, ...pose }, [sx, sy] = [p.x + Math.sin(p.t * R) * 31, p.y - Math.cos(p.t * R) * 31];
  const [kx, ky] = at(sx, sy, p.A[0], 17), [ex, ey] = at(kx, ky, p.A[1], 17);
  return [x + (flip ? -ex : ex) * s, y + ey * s];
}
// najnižší bod postavy pod bokom (lokálne jednotky, s hrúbkou čiar) – na položenie postavy na zem
export function bottom(pose) {
  const b = bones(pose); let m = b.head[1] + 10;
  for (const k of ['torso', 'A', 'B', 'L', 'P']) for (const [, y] of b[k].matchAll(/[ML][-\d.]+ ([-\d.]+)/g)) m = Math.max(m, +y + 5);
  return m;
}
// kotúľ vpred: trup sa otočí o celých 360°, postava sa vždy dotýka podložky
export function roll() {
  const tuck = (t, x) => { const a = 180 - t; return { t, x, n: 75, A: [a - 125, a - 75], B: [a - 130, a - 80], L: [a - 40, a - 175], P: [a - 45, a - 178] }; };
  const st = { A: [6, 4], B: [-6, -4], L: [3, 0], P: [-3, 0] };
  const ps = [
    { t: 0, x: 0, ...st },
    { t: 0, x: 0, ...st },
    { t: 35, x: 10, A: [20, 10], B: [16, 6], L: [85, -5], P: [80, -8] },
    { t: 100, x: 26, n: 70, A: [25, 5], B: [20, 0], L: [70, -25], P: [65, -30] },
    tuck(160, 44), tuck(215, 62), tuck(270, 84), tuck(325, 106),
    { t: 385, x: 124, n: 20, A: [90, 90], B: [86, 86], L: [85, -5], P: [80, -8] },
    { t: 360, x: 134, ...st },
    { t: 360, x: 134, ...st },
  ];
  return ps.map(p => ({ ...p, y: 0 })).map(p => ({ ...p, y: -bottom(p) }));
}
