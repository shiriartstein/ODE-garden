// Herbarium, second batch: the remaining eleven seeds. Every flower is computed from its equation.
const H = require('./herb.js');
const { rng, f, P, closed, INK, mix, svg, rk4, rot, SHAPES, leaf, stem, bud, cubic, stamens, grad, petalGroup, FLOWERS, flowerAt, roots, wildflower, shrub, branch } = H;
const fs = require('fs');
fs.mkdirSync('herb', { recursive: true });

// ---------------- more leaf shapes ----------------
SHAPES.linear = (L, W, rand) => {
  const bs = (rand() - .5) * 2.4, bend = t => Math.sin(t * Math.PI * .9) * L * .07 * bs, half = t => W * Math.pow(Math.sin(Math.PI * Math.pow(t, .32)), .55), up = [], lo = [], mid = [];
  for (let i = 0; i <= 60; i++) { const t = i / 60; up.push([t * L, -half(t) + bend(t)]); lo.push([t * L, half(t) + bend(t)]); mid.push([t * L, bend(t)]); }
  const veins = [.4, .75].flatMap(q => [-1, 1].map(s => P(mid.map(([x, y], i) => [x, y + s * half(i / 60) * q]))));
  return { up, lo, mid, veins };
};
SHAPES.pinnatifid = (L, W, rand) => {
  const bs = (rand() - .5) * 2, bend = t => Math.sin(t * Math.PI) * L * .04 * bs, half = t => W * Math.pow(Math.sin(Math.PI * Math.pow(t, .7)), .9), up = [], lo = [], mid = [];
  const lobe = t => t < .08 ? 0 : .55 * W * Math.pow(Math.abs(Math.sin(Math.PI * t * 5.5)), .7) * (1 - t * .5);
  for (let i = 0; i <= 120; i++) { const t = i / 120, h = half(t) * .45 + lobe(t); up.push([t * L, -h + bend(t)]); lo.push([t * L, h + bend(t)]); mid.push([t * L, bend(t)]); }
  const veins = []; for (let k = 0; k < 5; k++) { const t = (k + .5) / 5.5; for (const s of [-1, 1]) veins.push(`M${f(t * L - 6)} ${f(bend(t))}L${f(t * L + 4)} ${f(bend(t) + s * (half(t) * .45 + lobe(t)) * .8)}`); }
  return { up, lo, mid, veins };
};

// Iris-like clump: a fan of sword leaves and a few flowering stalks.
function clump(sp, rand) {
  const C = sp.C, base = [320, 700]; let s = roots(base[0], base[1], rand), lv = '', st = '', tops = '';
  for (let k = 0; k < 9; k++) { const a = -90 + (k - 4) * 9 + (rand() - .5) * 6; lv += leaf(base[0] + (k - 4) * 3, base[1], a, 'linear', 230 + rand() * 90 - Math.abs(k - 4) * 18, 12, 'colour', rand, C); }
  [[-70, 520, 0], [10, 600, 1], [80, 470, 2]].forEach(([dx, h, j]) => {
    const end = [base[0] + dx, base[1] - h], pts = cubic(base, [base[0] + dx * .2, base[1] - h * .4], [end[0] - dx * .1, end[1] + h * .3], end);
    st += stem(pts, 5, 3, C);
    tops += j === 1 ? bud(end[0], end[1], dx * .2, 1.8, C) : flowerAt(sp.flower, end[0], end[1] - 8, sp.R || 70, (rand() - .5) * 30, .75, C, rand);
  });
  return s + st + lv + tops;
}

const pin = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
const clip = (curve, poly) => { const segs = []; let cur = []; curve.forEach(p => { if (pin(p, poly)) cur.push(p); else { if (cur.length > 1) segs.push(cur); cur = []; } }); if (cur.length > 1) segs.push(cur); return segs.map(P); };
const cap = (a, b, bulge, n = 10) => { const out = [], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; for (let i = 1; i < n; i++) { const u = i / n, k = Math.sin(Math.PI * u) * bulge; out.push([a[0] + dx * u + dy * k, a[1] + dy * u - dx * k]); } return out; };
const id = rand => 'g' + Math.floor(rand() * 1e9);
const ring = (N, k, off = 0) => k * 2 * Math.PI / N - Math.PI / 2 + off;

// ---------------- the eleven flowers ----------------
Object.assign(FLOWERS, {
  // ẋ = −x. Tepals narrow like e^(−t) from tip to base; cross-veins mark every half-life.
  decay(R, C, rand) {
    const g = id(rand), T = 3; let s = grad(g, R, C);
    const tepal = sc => { const up = [], lo = []; for (let i = 0; i <= 40; i++) { const t = T * i / 40, u = R * sc * (.1 + .72 * (1 - t / T)), w = Math.exp(-t) * R * sc * .27; up.push([u, -w]); lo.push([u, w]); } return { up, lo }; };
    for (const [sc, off, n] of [[1, 0, 3], [.62, Math.PI / 3, 3]]) for (let k = 0; k < n; k++) {
      const { up, lo } = tepal(sc), outline = [...[...up].reverse(), ...cap(up[0], lo[0], .35), ...lo];
      const veins = [1, 2, 3].map(m => { const t = m * Math.LN2, u = R * sc * (.1 + .72 * (1 - t / T)), w = Math.exp(-t) * R * sc * .27; return `M${f(u)} ${f(-w)}L${f(u)} ${f(w)}`; });
      veins.push(P(up.map(([u, w]) => [u, w * .5])), P(lo.map(([u, w]) => [u, w * .5])));
      const a = ring(n, k, off), r = p => rot(p, a);
      s += petalGroup(closed(outline.map(r)), veins.map(v => v.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m0, x, y) => r([+x, +y]).map(f).join(' '))), `url(#${g})`);
      if (sc === .62) s += `<path d="${P(cap(lo[0], up[0], .35).map(([u, w]) => r([u - R * sc * .05, w * .6])))}" stroke="${C.leafDark}" stroke-width="3" fill="none" opacity=".75"/>`;
    }
    return s + stamens(R * .7, C, rand, 6);
  },
  // ẋ = x. Petals widen like e^t towards the rim; cross-veins at every doubling time.
  growth(R, C, rand) {
    const g = id(rand), T = Math.log(.46 / .06); let s = grad(g, R, C);
    for (const k of [0, 2, 1, 3]) {
      const up = [], lo = []; for (let i = 0; i <= 40; i++) { const t = T * i / 40, u = R * (.1 + .66 * t / T), w = .05 * R * Math.exp(t); up.push([u, -w]); lo.push([u, w]); }
      const outline = [...up, ...cap(up[40], lo[40], .28, 14), ...[...lo].reverse()], a = ring(4, k, Math.PI / 4), r = p => rot(p, a);
      const veins = [1, 2].map(m => { const t = m * Math.LN2 + .2, u = R * (.1 + .66 * t / T), w = .05 * R * Math.exp(t); return P([[u, -w], [u, w]].map(r)); });
      for (const q of [.3, .6]) { veins.push(P(up.map(([u, w]) => r([u, w * q]))), P(lo.map(([u, w]) => r([u, w * q])))); }
      s += petalGroup(closed(outline.map(r)), veins, `url(#${g})`);
    }
    s += `<circle r="${f(R * .2)}" fill="#2b211c" opacity=".85" filter="url(#wash)"/>`;
    for (let k = 0; k < 40; k++) { const a = k * 2.39996, rr = R * (.17 + .05 * (k % 3) / 2); s += `<path d="M0 0L${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)}" stroke="#1d1712" stroke-width=".8"/><circle cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" r="1.6" fill="#1d1712"/>`; }
    s += `<circle r="${f(R * .085)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".7"/>`;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += `<path d="M0 0L${f(Math.cos(a) * R * .08)} ${f(Math.sin(a) * R * .08)}" stroke="${INK}" stroke-width=".7"/>`; }
    return s;
  },
  // ẋ = t + cos t. Every solution is a vertical translate of every other: the veins are that family.
  prescribed(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C);
    for (let k = 0; k < 5; k++) {
      const pts = []; for (let i = 0; i <= 50; i++) { const t = i / 50, a = .55 * Math.pow(Math.sin(Math.PI * Math.pow(t, .6)), .6); pts.push([R * (.12 + .88 * t) * Math.cos(a), R * (.12 + .88 * t) * Math.sin(a)]); }
      const outline = [...pts, ...[...pts].reverse().map(([x, y]) => [x, -y])], ang = ring(5, k), r = p => rot(p, ang);
      const veins = []; for (let c = -3; c <= 1; c += .45) { const cur = []; for (let i = 0; i <= 60; i++) { const t = -2.2 + 4.4 * i / 60, x = t * t / 2 + Math.sin(t) + c; cur.push([R * (.15 + x * .26), t * R * .1]); } veins.push(...clip(cur, outline)); }
      s += petalGroup(closed(outline.map(r)), veins.map(v => v.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m0, x, y) => r([+x, +y]).map(f).join(' '))), `url(#${g})`);
    }
    return s + stamens(R * .9, C, rand, 22);
  },
  // ẋ = x(1 − x) − k. Each petal is the bifurcation diagram: equilibria (1 ± √(1 − 4k))/2 for
  // 0 ≤ k ≤ 1/4, meeting at the fold. Stable branch inked solid, unstable branch dashed.
  harvest(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C);
    const at = (k, x) => [R * (.08 + .66 * (1 - k / .25)), (x - .5) * R * .66];
    for (let j = 0; j < 5; j++) {
      const stable = [], unstable = []; for (let i = 0; i <= 40; i++) { const k = .25 * (1 - Math.pow(1 - i / 40, 2)), d = Math.sqrt(Math.max(0, 1 - 4 * k)) / 2; stable.push(at(k, .5 + d)); unstable.push(at(k, .5 - d)); }
      const rim = cap(stable[0], unstable[0], -.3, 12), outline = [...[...stable].reverse(), ...rim, ...unstable], a = ring(5, j), r = p => rot(p, a);
      const phase = [.05, .1, .15, .2].map(k => { const d = Math.sqrt(1 - 4 * k) / 2; return P([at(k, .5 - d * .9), at(k, .5 + d * .9)].map(r)); });
      s += `<path d="${closed(outline.map(r))}" fill="url(#${g})" filter="url(#wash)"/>`;
      s += `<g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round"><path d="${P(stable.map(r))}" stroke-width="1.1"/><path d="${P(unstable.map(r))}" stroke-width="1" stroke-dasharray="4 3"/><path d="${P(rim.map(r))}" stroke-width=".9"/>${phase.map(v => `<path d="${v}" stroke-width=".45" opacity=".55"/>`).join('')}</g>`;
    }
    return s + stamens(R * .6, C, rand, 10);
  },
  // ẋ = x, ẏ = −y. Four bracts whose inner edges are the hyperbolas xy = c; the separatrices
  // (the axes) are the gaps between them. Veins are larger values of c.
  saddle(R, C, rand) {
    const g = id(rand), c1 = .05; let s = grad(g, R, C);
    for (let k = 0; k < 4; k++) {
      const hyp = []; for (let i = 0; i <= 30; i++) { const x = c1 + (1 - c1) * i / 30; hyp.push([x, c1 / x]); }
      const outer = cap([1, c1], [c1, 1], .42, 16).map(([x, y]) => { const m = Math.hypot(x, y); return [x, y]; });
      // a dogwood notch at the tip
      const tip = [.86, .86], outline = [...hyp, ...outer.slice(0, 7), [tip[0] - .02, tip[1] - .02], ...outer.slice(8)].map(([x, y]) => [x * R * .82, y * R * .82]);
      const veins = [.14, .28, .45].map(c => { const v = []; for (let i = 0; i <= 30; i++) { const x = c + (1 - c) * i / 30; v.push([x, c / x]); } return v.map(([x, y]) => [x * R * .82, y * R * .82]); });
      const r = p => rot(p, k * Math.PI / 2);
      s += petalGroup(closed(outline.map(r)), veins.flatMap(v => clip(v, outline)).map(d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m0, x, y) => r([+x, +y]).map(f).join(' '))), `url(#${g})`);
    }
    for (let i = 0; i < 22; i++) { const rr = R * .13 * Math.sqrt(i / 22), a = i * 2.39996; s += `<circle cx="${f(rr * Math.cos(a))}" cy="${f(rr * Math.sin(a))}" r="${f(R * .03)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".4"/>`; }
    return s;
  },
  // ẋ = v, v̇ = −g. Phase curves are parabolas x = E − v²/(2g): each tepal is one, the veins are lower energies.
  freefall(R, C, rand) {
    const g0 = id(rand); let s = grad(g0, R, C);
    const para = (E, sc = 1) => { const pts = [], vm = Math.sqrt(2 * E); for (let i = 0; i <= 40; i++) { const v = -vm + 2 * vm * i / 40; pts.push([R * (.1 + .9 * (E - v * v / 2)) * sc, v * R * .17 * sc]); } return pts; };
    for (let k = 0; k < 6; k++) {
      const a = ring(6, k, k % 2 ? 0 : .08), r = p => rot(p, a), sc = k % 2 ? .9 : 1;
      s += petalGroup(closed(para(1, sc).map(r)), [.7, .45, .22].map(E => P(para(E, sc).map(r))), `url(#${g0})`);
      for (let m = 0; m < 6; m++) { const u = R * sc * (.25 + rand() * .4), w = (rand() - .5) * R * .12 * sc; const p = r([u, w]); s += `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="1.8" ry="1.2" fill="#5a2414" opacity=".8"/>`; }
    }
    for (let k = 0; k < 6; k++) { const a = ring(6, k, .5), e = rot([R * .62, 0], a); s += `<path d="M0 0Q${f(e[0] * .5 + 6)} ${f(e[1] * .5 - 6)} ${f(e[0])} ${f(e[1])}" stroke="${C.pistil}" stroke-width="1.6" fill="none"/><ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="${f(R * .07)}" ry="${f(R * .025)}" transform="rotate(${f(a * 57.3 + 90)} ${f(e[0])} ${f(e[1])})" fill="#8a3b1c" stroke="${INK}" stroke-width=".5"/>`; }
    return s + `<circle r="${f(R * .05)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".6"/>`;
  },
  // v̇ = −g − cv. A seed head: each parachute's filaments are solutions v(t) = −g/c + (v₀ + g/c)e^(−ct)
  // with different v₀; read from the rim inwards they all converge to the terminal velocity.
  terminal(R, C, rand) {
    let s = `<circle r="${f(R * .1)}" fill="${C.bark}" stroke="${INK}" stroke-width=".7" filter="url(#wash)"/>`; const N = 34, T = 3.2;
    for (let k = 0; k < N; k++) {
      const a = k * 2.39996, dir = [Math.cos(a), Math.sin(a)], beak = [dir[0] * R * .55, dir[1] * R * .55], depth = .6 + .4 * Math.abs(Math.sin(a * 1.7));
      s += `<path d="M${f(dir[0] * R * .1)} ${f(dir[1] * R * .1)}L${f(beak[0])} ${f(beak[1])}" stroke="${INK}" stroke-width=".5" opacity="${f(.4 + .5 * depth)}"/>`;
      let fil = '';
      for (const v0 of [-3, -2.2, -1.6, -1.2, -.8, -.4, 0, .5, 1]) {
        const pts = []; for (let i = 0; i <= 14; i++) { const sfr = i / 14, t = T * (1 - sfr), v = -1 + (v0 + 1) * Math.exp(-t); pts.push([beak[0] + dir[0] * sfr * R * .42 - dir[1] * (v + 1) * R * .07, beak[1] + dir[1] * sfr * R * .42 + dir[0] * (v + 1) * R * .07]); }
        fil += `<path d="${P(pts)}"/>`;
      }
      s += `<g fill="none" stroke="#8d8676" stroke-width=".45" opacity="${f(.35 + .55 * depth)}">${fil}</g>`;
    }
    return s;
  },
  // ẍ + ẋ + x = 0. Iris falls whose edges ripple with the solution x(t) = e^(−t/2)(cos ωt + sin ωt / (2ω)),
  // ω = √3/2, read from the rim (t = 0) to the throat; the midrib is the solution itself.
  dampedSpring(R, C, rand) {
    const g = id(rand), om = Math.sqrt(3) / 2, x = t => Math.exp(-t / 2) * (Math.cos(om * t) + Math.sin(om * t) / (2 * om)), T = 7;
    let s = grad(g, R, C);
    const fall = (sc, stand) => { const up = [], lo = [], mid = []; for (let i = 0; i <= 60; i++) { const sfr = i / 60, t = T * (1 - sfr), env = Math.exp(-t / 2), u = R * sc * (.1 + .72 * sfr), w = R * sc * (.05 + .26 * env); up.push([u, -(w + R * sc * .05 * x(t) * 2)]); lo.push([u, w - R * sc * .05 * x(t) * 2]); mid.push([u, R * sc * .12 * x(t)]); } return { up, lo, mid }; };
    for (const [sc, off] of [[1, 0], [.72, Math.PI / 3]]) for (let k = 0; k < 3; k++) {
      const { up, lo, mid } = fall(sc), outline = [...up, ...cap(up[60], lo[60], .25, 10), ...[...lo].reverse()], a = ring(3, k, off), r = p => rot(p, a);
      s += petalGroup(closed(outline.map(r)), [P(mid.map(r)), P(up.map(([u, w]) => r([u, w * .55]))), P(lo.map(([u, w]) => r([u, w * .55])))], `url(#${g})`);
      if (sc === 1) s += `<path d="${P(mid.slice(8, 34).map(r))}" stroke="#e9b53c" stroke-width="4" stroke-dasharray="1.5 2" fill="none" opacity=".9"/>`;
    }
    return s + `<circle r="${f(R * .06)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".6"/>`;
  },
  // θ̈ = −sin θ − kθ̇ (k = 0.2). Plate I's petals with friction: each starts near the upright point,
  // swings across and back but cannot close, so the trajectory curls inside the petal.
  dampedPendulum(R, C, rand) {
    const g = id(rand), F = ([th, w]) => [w, -Math.sin(th) - .2 * w];
    const tr = rk4(F, [-Math.PI + .08, 0], .02, 3000, (q, i) => i > 900);
    const half = tr.findIndex((p, i) => i > 20 && p[1] < 0 && tr[i - 1][1] >= 0) , back = tr.findIndex((p, i) => i > half + 20 && p[1] > 0 && tr[i - 1][1] <= 0);
    const map = ([th, w]) => [(th + Math.PI) / (2 * Math.PI) * R * 1.12, -w / 2 * R * .5];
    const outline = tr.slice(0, back + 1).map(map), curl = tr.slice(back).map(map);
    let s = grad(g, R, C);
    for (const k of [0, 3, 1, 4, 2, 5]) { const a = k * Math.PI / 3 - Math.PI / 2, r = p => rot(p, a); s += petalGroup(closed(outline.map(r)), [P(curl.map(r))], `url(#${g})`); }
    return s + stamens(R, C, rand);
  },
  // ẋ = y, ẏ = −x³, ż = −z. In the plane z = 0, where every trajectory ends up, the orbits are
  // y²/2 + x⁴/4 = E: flatter-topped than circles. Petals are such orbits; inner orbits are veins.
  powerOsc(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C);
    const orb = E => { const xm = Math.pow(4 * E, .25), pts = []; for (let i = 0; i <= 80; i++) { const th = 2 * Math.PI * i / 80, x = xm * Math.sign(Math.cos(th)) * Math.pow(Math.abs(Math.cos(th)), .5), y = Math.sqrt(Math.max(0, 2 * (E - x ** 4 / 4))) * Math.sign(Math.sin(th)); pts.push([x, y]); } return { pts, xm }; };
    const outer = orb(1), sc = R / (2 * outer.xm);
    const place = (p, a) => rot([(p[0] + outer.xm) * sc, p[1] * sc * .55], a);
    for (const k of [0, 2, 4, 1, 3]) { const a = ring(5, k); s += petalGroup(closed(outer.pts.map(p => place(p, a))), [.5, .2].map(E => closed(orb(E).pts.map(p => place([p[0], p[1]], a))))); }
    return s.replace(/fill="undefined"/g, `fill="url(#${g})"`) + stamens(R * .85, C, rand, 20);
  },
  // ẋ = y³, ẏ = −x⁵. The conserved quantity x⁶/6 + y⁴/4 gives squarish closed orbits; six tepals.
  powerCenter(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C);
    const orb = E => { const xm = Math.pow(6 * E, 1 / 6), pts = []; for (let i = 0; i <= 120; i++) { const x = xm * Math.cos(Math.PI * i / 60); const yy = Math.pow(Math.max(0, 4 * (E - x ** 6 / 6)), .25); pts.push([x, i <= 60 ? yy : -yy]); } return { pts, xm }; };
    const outer = orb(1), sc = R / (2 * outer.xm);
    const place = (p, a) => rot([(p[0] + outer.xm) * sc, p[1] * sc * .5], a);
    for (const k of [0, 2, 4, 1, 3, 5]) { const a = ring(6, k); s += petalGroup(closed(outer.pts.map(p => place(p, a))), [.45, .15].map(E => closed(orb(E).pts.map(p => place(p, a)))), `url(#${g})`); }
    return s + stamens(R * .8, C, rand, 26);
  }
});

const pal = (petal, petalLight, petalDeep, leafLight = '#a3ae6e', leafDark = '#617245') => ({ leafLight, leafDark, stem: '#8b9758', ochre: '#d1a33f', pistil: '#a3ad5c', petal, petalLight, petalDeep, bark: '#8b7258' });
const SPECIES2 = [
  { id: 'decay', plate: 'VI', latin: 'Decrescens dimidia', eq: 'ẋ = −x', form: wildflower, flower: 'decay', leaf: 'linear', R: 70, rosetteL: 150, rosetteW: 8, leafL: 90, leafW: 7, C: pal('#e9e8dc', '#fbfaf2', '#a8b49a', '#a1b08a', '#5f7258'),
    key: ['A snowdrop-like wildflower with narrow, grass-like leaves.', 'The flower, enlarged. Each tepal narrows like e^(−t) from tip to base, and the cross-veins sit one half-life apart: between any two of them the width halves. The green marks are at the tips of the inner tepals.'], form2: 'Wildflower · Simple examples' },
  { id: 'exponential-growth', plate: 'VII', latin: 'Papaver exponentiale', eq: 'ẋ = x', form: wildflower, flower: 'growth', leaf: 'pinnatifid', R: 84, C: pal('#cc4a33', '#f2a07c', '#8e2618'),
    key: ['A poppy-like wildflower with deeply lobed leaves.', 'The flower, enlarged. Each petal widens like e^t towards the rim; the cross-veins are one doubling time apart, so each band is twice as wide as the one before it.'], form2: 'Wildflower · Simple examples' },
  { id: 'prescribed-velocity', plate: 'VIII', latin: 'Ranunculus translatus', eq: 'ẋ = t + cos t', form: wildflower, flower: 'prescribed', leaf: 'trifoliate', R: 74, leafL: 74, C: pal('#e6b62b', '#fbe7a0', '#b07f10'),
    key: ['A buttercup-like wildflower with three-part leaves.', 'The flower, enlarged. The veins in each petal are the solutions x(t) = t²/2 + sin t + C. There is no equilibrium, and every solution is a vertical translate of every other one.'], form2: 'Wildflower · Simple examples' },
  { id: 'harvest', plate: 'IX', latin: 'Messis bifurcans', eq: 'ẋ = x(1 − x) − k', form: shrub, flower: 'harvest', leaf: 'elliptic', R: 40, C: pal('#e2a25e', '#f8dcb4', '#ad6a2a'),
    key: ['The shrub in bloom.', 'The flower, enlarged. Each petal is the bifurcation diagram: the equilibria (1 ± √(1 − 4k))/2 for harvest rates 0 ≤ k ≤ 1/4. The stable branch is inked solid and the unstable one dashed; they meet at the fold k = 1/4 in the centre of the flower. Cross-veins are phase lines at fixed k.'], form2: 'Shrub · Variations' },
  { id: 'linear-saddle', plate: 'X', latin: 'Cornus hyperbolica', eq: 'ẋ = x,  ẏ = −y', form: shrub, flower: 'saddle', leaf: 'elliptic', R: 40, C: pal('#efd6dc', '#fbf1f2', '#c48d9b'),
    key: ['A dogwood-like shrub.', 'The flower, enlarged. Four bracts, whose inner edges are the hyperbolas xy = c. The stable and unstable lines of the saddle, the two axes, are the gaps between the bracts. The veins are larger values of c.'], form2: 'Shrub · Other examples' },
  { id: 'free-fall', plate: 'XI', latin: 'Lilium gravitatis', eq: 'ẋ = v,  v̇ = −g', form: shrub, flower: 'freefall', leaf: 'linear', leafL: 90, leafW: 10, R: 44, C: pal('#e58a43', '#f9cfa0', '#b2531d'),
    key: ['A lily-like shrub with narrow leaves.', 'The flower, enlarged. In the (x, v) plane the motion follows parabolas x = E − v²/(2g). Each tepal is one such parabola and the veins are lower energies. There is no equilibrium, so there is no closed orbit to draw.'], form2: 'Shrub · Other examples' },
  { id: 'terminal-velocity', plate: 'XII', latin: 'Taraxacum terminale', eq: 'v̇ = −g − cv', form: shrub, flower: 'terminal', leaf: 'runcinate', leafL: 90, leafW: 16, R: 44, C: pal('#d8d3c4', '#f6f3ea', '#9a937f'),
    key: ['A shrub gone to seed: every stem carries a seed head.', 'The seed head, enlarged. Each parachute’s filaments are solutions v(t) = −g/c + (v₀ + g/c)e^(−ct) for different starting velocities; followed in time they all converge to the terminal velocity −g/c, where they meet at the seed.'], form2: 'Shrub · Variations' },
  { id: 'damped-spring', plate: 'XIII', latin: 'Iris amortizata', eq: 'ẍ + ẋ + x = 0', form: clump, flower: 'dampedSpring', R: 72, C: pal('#6f63b4', '#d6d0f0', '#3e3480', '#9fae7a', '#5b6e4a'),
    key: ['An iris-like clump of sword leaves.', 'The flower, enlarged. The falls ripple with the solution x(t) = e^(−t/2)(cos ωt + sin ωt/(2ω)), ω = √3/2, from the rim (t = 0) to the throat; the midrib is the solution itself, its oscillation dying away. The beard is in yellow.'], form2: 'Shrub · Variations' },
  { id: 'damped-pendulum', plate: 'XIV', latin: 'Pendulum frictum', eq: 'θ̈ = −sin θ − kθ̇', form: shrub, flower: 'dampedPendulum', leaf: 'ovate', R: 42, C: pal('#b8573a', '#efbb9e', '#7c321e'),
    key: ['The shrub in bloom: a sister of Plate I.', 'The flower, enlarged. Each petal is a trajectory with friction k = 0.2, starting just short of the upright position. It swings across and back but loses energy, so it cannot close, and it curls inside the petal towards the resting state.'], form2: 'Shrub · Variations' },
  { id: 'exam-power-oscillator', plate: 'XV', latin: 'Malus potentialis', eq: 'ẋ = y,  ẏ = −x³,  ż = −z', form: branch, flower: 'powerOsc', leaf: 'ovate', C: pal('#efc9cf', '#fcf0f0', '#c98a95'),
    key: ['A flowering branch of the tree (n = 3).', 'The blossom, enlarged. Since ż = −z, every trajectory settles into the plane z = 0. There the orbits are y²/2 + x⁴/4 = E, flatter than circles. The petals are such orbits and the veins are smaller ones; for odd n the origin is a stable centre.'], form2: 'Tree · From exam' },
  { id: 'exam-power-center', plate: 'XVI', latin: 'Clematis paritatis', eq: 'ẋ = yⁿ,  ẏ = −xᵐ', form: branch, flower: 'powerCenter', leaf: 'trifoliate', leafL: 80, C: pal('#7d74c2', '#dcd8f2', '#4b4290'),
    key: ['A flowering branch of the tree (m = 5, n = 3).', 'The blossom, enlarged. The quantity x⁶/6 + y⁴/4 is conserved, so trajectories are its squarish level curves. Both exponents are odd, so the origin is stable but never asymptotically stable. The tepals are orbits and the veins are smaller ones.'], form2: 'Tree · From exam' }
];
SPECIES2.forEach(sp => {
  const rand = rng(sp.id);
  fs.writeFileSync(`herb/${sp.id}-plant.svg`, svg(640, 840, sp.form(sp, rand)));
  fs.writeFileSync(`herb/${sp.id}-flower.svg`, svg(420, 420, `<g transform="translate(210 210)">${FLOWERS[sp.flower](185, sp.C, rng(sp.id + 'f'))}</g>`));
});
fs.writeFileSync('herb/species2.json', JSON.stringify(SPECIES2.map(({ id, plate, latin, eq, key, form2 }) => ({ id, plate, latin, eq, key, form: form2 })), null, 1));
console.log('drew', SPECIES2.length);
