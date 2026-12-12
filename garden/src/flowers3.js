// ---------------- flowers of the newer seeds, computed from their equations ----------------
Object.assign(FLOWERS, {
  // ẋ = x². Each petal widens like the solution x(s) = x₀/(1 − x₀s), which explodes just beyond the rim.
  blowup(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C); const N = 6, x0 = .9;
    const half = sc => { const up = [], lo = []; for (let i = 0; i <= 40; i++) { const t = i / 40, u = R * sc * (.12 + .8 * t), w = R * sc * .045 * x0 / (1 - x0 * t * .96); up.push([u, -w]); lo.push([u, w]); } return { up, lo }; };
    for (const [sc, off] of [[1, 0], [.66, Math.PI / N]]) for (let k = 0; k < N; k++) {
      const { up, lo } = half(sc), outline = [...up, ...cap(up[40], lo[40], .22, 12), ...[...lo].reverse()], a = ring(N, k, off), r = p => rot(p, a);
      // cross-veins where the solution doubles: 1/(1 − x₀t) = 2, 4
      const veins = [.5, .75].map(q => { const t = q / x0 / .96, u = R * sc * (.12 + .8 * t), w = R * sc * .045 * x0 / (1 - x0 * t * .96); return P([[u, -w], [u, w]].map(r)); });
      veins.push(P(up.map(([u, w]) => r([u, w * .45]))), P(lo.map(([u, w]) => r([u, w * .45]))));
      s += petalGroup(closed(outline.map(r)), veins, `url(#${g})`);
    }
    return s + stamens(R * .75, C, rand, 10);
  },
  // ẋ = x^{1/3}. A petal edge waits at zero, then leaves like (2(s − s₀)/3)^{3/2}; the veins leave later: the same start, many futures.
  cuberoot(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C); const N = 7;
    const edge = (sc, s0, amp) => { const up = [], lo = []; for (let i = 0; i <= 48; i++) { const t = i / 48, u = R * sc * (.1 + .86 * t), q = Math.max(0, (t - s0) / (1 - s0)), w = R * sc * (.018 + amp * Math.pow(q, 1.5)); up.push([u, -w]); lo.push([u, w]); } return { up, lo }; };
    for (const [sc, off] of [[1, 0], [.7, Math.PI / N]]) for (let k = 0; k < N; k++) {
      const { up, lo } = edge(sc, .2, .2), outline = [...up, ...cap(up[48], lo[48], .45, 14), ...[...lo].reverse()], a = ring(N, k, off), r = p => rot(p, a);
      const veins = [[.45, .12], [.7, .06]].flatMap(([s0, amp]) => { const e = edge(sc, s0, amp); return [P(e.up.map(r)), P(e.lo.map(r))]; });
      s += petalGroup(closed(outline.map(r)), veins, `url(#${g})`, .8);
    }
    return s + stamens(R * .6, C, rand, 14);
  }
});

// Exam seeds: one petal is a trajectory of the seed's own equation, closed up and repeated round the flower.
function orbitFlower(R, C, rand, spec) {
  const g = id(rand), dt = spec.h || .01, n = Math.round(spec.T / dt);
  const p0 = spec.p0, d0 = p0.length;
  const fwd = rk4(spec.F, p0, dt, n, (q, i) => spec.closed && i > 40 && Math.hypot(q[0] - p0[0], q[1] - p0[1]) < spec.closed);
  const back = spec.both ? rk4(p => spec.F(p).map(v => -v), p0, dt, Math.round((spec.Tb || spec.T) / dt)).reverse() : [];
  const proj = spec.proj || (p => [p[0], p[1]]);
  let pts = [...back, ...fwd].map(proj).filter(p => isFinite(p[0]) && isFinite(p[1]) && Math.abs(p[0]) < 1e4 && Math.abs(p[1]) < 1e4);
  // a solution that does not move, or moves along a straight line, still gets a petal: a plain lens
  if (pts.length < 3 || Math.max(...pts.map(p => Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]))) < 1e-9) pts = [...Array(41)].map((_, i) => [i / 40, 0]);
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  let sxx = 0, syy = 0, sxy = 0; for (const [x, y] of pts) { sxx += (x - cx) ** 2; syy += (y - cy) ** 2; sxy += (x - cx) * (y - cy); }
  const th = .5 * Math.atan2(2 * sxy, sxx - syy);
  let loc = pts.map(([x, y]) => rot([x - cx, y - cy], -th));
  const ex = Math.max(...loc.map(p => Math.abs(p[0]))) || 1, ey = Math.max(...loc.map(p => Math.abs(p[1]))) || 1;
  loc = loc.map(([x, y]) => [x / ex * R * .46, y / ey * R * Math.min(.3, Math.max(.13, .46 * ey / ex))]);
  if (ey / ex < .03) loc = loc.map(([x, y], i) => [x, y + R * .13 * Math.sin(Math.PI * i / (loc.length - 1))]);
  const mn = Math.min(...loc.map(p => p[0])), mid = R * .5; loc = loc.map(([x, y]) => [x - mn + R * .05, y]);
  let s = grad(g, R, C); const N = spec.N || 5;
  for (const k of [0, 2, 4, 1, 3].slice(0, N).concat([...Array(Math.max(0, N - 5)).keys()].map(i => i + 5))) {
    const a = k * 2 * Math.PI / N + (spec.off || 0), r = p => rot(p, a);
    const vein = q => P(loc.map(([x, y]) => r([mid + (x - mid) * q, y * q])));
    s += petalGroup(closed(loc.map(r)), [vein(.62), vein(.3)], `url(#${g})`, .8);
  }
  return s + stamens(R * .7, C, rand, 12);
}
const EXAM_ORBITS = {
  'exam-saddle-ivp': { F: ([x, y]) => [3 * x - 4 * y, x - 2 * y], p0: [1, 1.04], T: 2.2 },
  'exam-lyap-sink': { F: ([x, y]) => [-x - 2 * y + x * x, x - 4 * y + x * y], p0: [.7, -.6], T: 4 },
  'exam-cubic-repel': { F: ([x, y]) => [y, 2 * x ** 3], p0: [.8, 0], T: .9, both: true },
  'exam-cubic-osc': { F: ([x, y]) => [y, -2 * x ** 3], p0: [1, 0], T: 6, closed: .02 },
  'exam-escape-3d': { F: ([a, b, c]) => [-2 * a + b - 2 * c, a - 2 * b + 2 * c, 3 * a - 3 * b + 5 * c], p0: [1, .4, -.25], T: .9, proj: p => [p[0] - p[1], p[2]] },
  'exam-center-lyap': { F: ([x, y]) => [x - y - x * y * y, 2 * x - y - y ** 3], p0: [.9, .6], T: 9 },
  'exam-variation': { F: ([x, y]) => [y, 3 * x + 1], p0: [.5, -1], T: .7, both: true },
  'exam-global-zero': { F: ([t, x]) => [1, 2 * x * x + x * Math.sin(x) ** 2], p0: [0, -.9], T: 3.2 },
  'exam-picard-damped': { F: ([x, y]) => [y, -x - 1.6 * y], p0: [1, 5], T: 7 },
  'exam-forced-osc': { F: ([x, y, t]) => [y, -2.25 * x + Math.sin(t), 1], p0: [.3, 0, 0], T: 4 * Math.PI, N: 6 },
  'exam-picard-osc': { F: ([x, y]) => [y, 2 * x - x * x], p0: [1, 0], T: 12, closed: .02 },
  'exam-forced-center': { F: ([x, y]) => [2 * x - 5 * y, x - 2 * y], p0: [1, 0], T: 2 * Math.PI, N: 6, off: .3 }
,
  'exam-degenerate-node': { F: ([x, y]) => [-3 * x - 2 * y, 2 * x + y], p0: [1, .3], T: 5 },
  'exam-wronskian': { F: ([t, s]) => [1, 1 - Math.cos(t)], p0: [0, 0], T: 2 * Math.PI },
  'exam-jordan': { F: ([x, y]) => [-x + y, -y], p0: [0, 1], T: 6 },
  'exam-gradient': { F: ([x, y]) => [-2 * x - 2 * x * y, -4 * y - x * x], p0: [1, .8], T: 3 },
  'exam-integral-eq': { F: ([x, y]) => [1, y + 1], p0: [0, 1], T: 1.3 },
  'exam-exp-potential': { F: ([x, y]) => [y, -Math.exp(x)], p0: [0, 1.5], T: 1.6, both: true },
  'exam-saddle-sink-lyap': { F: ([x, y]) => [y - x * x - x, 3 * x - x * x - y], p0: [1.7, 2.9], T: 4 },
  'exam-nullclines': { F: ([x, y]) => [x * x - y - 1, (x - 2) * y], p0: [.6, .5], T: 5 },
  'exam-hyperbola': { F: ([x, y]) => [y - x * y * y, -x + y * x * x], p0: [1, 0], T: 12, closed: .02, N: 6 },
  'exam-3d-saddles': { F: ([x, y]) => [x * x / 8 - y, y * y - x], p0: [.3, -.25], T: 1.2, both: true },
  'exam-lv-lyap': { F: ([x, y]) => [x * (2 - y), y * (4 * x - 2)], p0: [.5, 1], T: 12, closed: .02 },
  'exam-straight-lines': { F: ([x, y, z]) => [1, z, .5], p0: [0, 0, -1], T: 4, proj: p => [p[0], p[1]] },
  'exam-gronwall-lower': { F: ([u, w]) => [1, -2 * u * w], p0: [-1.6, .25], T: 3.2 },
  'exam-sin-system': { F: ([x, y]) => [Math.sin(y), -Math.sin(y) - Math.sin(x)], p0: [2.5, 0], T: 9 },
  'exam-sin-sum': { F: ([x, y, t]) => [y, -Math.sin(t) - 4 * Math.sin(2 * t), 1], p0: [0, 3, 0], T: 2 * Math.PI, proj: p => [p[0], p[1]], N: 6 },
  'exam-jacobi': { F: ([x, y, z]) => [y * z, -z * x, -.49 * x * y], p0: [0, 1, 1], T: 4, proj: p => [p[0] * p[2], p[1]] },
  'exam-tan-sq': { F: ([t, x]) => [1, t * (1 + x * x)], p0: [0, 0], T: 1.6, both: true }
};
for (const [k, spec] of Object.entries(EXAM_ORBITS)) FLOWERS[k] = (R, C, rand) => orbitFlower(R, C, rand, spec);
