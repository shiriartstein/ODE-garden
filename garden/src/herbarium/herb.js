// ODE Garden herbarium: one botanical plate per seed. Each flower is drawn from its own
// equation (orbits, trajectories or solution curves computed with RK4); leaves vary by seed.
// Progress language (as in Plate I): pencil = not taught, ink = open, colour = answered.
const fs = require('fs');
fs.mkdirSync('herb', { recursive: true });

function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const f = n => Math.round(n * 10) / 10;
const P = a => a.map(([x, y], i) => (i ? 'L' : 'M') + f(x) + ' ' + f(y)).join('');
const closed = a => P(a) + 'Z';
const INK = '#2d291c';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k).toString(16).padStart(2, '0')).join('');

const DEFS = `<defs>
<filter id="wash" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="5" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="m"><feFuncR type="linear" slope=".55" intercept=".68"/><feFuncG type="linear" slope=".55" intercept=".68"/><feFuncB type="linear" slope=".55" intercept=".68"/></feComponentTransfer><feBlend in="d" in2="m" mode="multiply" result="b"/><feComposite in="b" in2="d" operator="in"/></filter>
<filter id="ink" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.3" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${DEFS}${body}</svg>`;

// ---------------- numerics ----------------
function rk4(F, p, h, n, stop) {
  const out = [p.slice()]; let q = p.slice();
  for (let i = 0; i < n; i++) {
    const k1 = F(q), k2 = F(q.map((v, j) => v + h / 2 * k1[j])), k3 = F(q.map((v, j) => v + h / 2 * k2[j])), k4 = F(q.map((v, j) => v + h * k3[j]));
    q = q.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); out.push(q.slice());
    if (stop && stop(q, i)) break;
  }
  return out;
}
const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// ---------------- leaves ----------------
// Each shape returns local geometry pointing along +x from the petiole at the origin.
const SHAPES = {
  ovate: (L, W, rand) => serrate(L, W, rand, t => W * Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .85) * (1 - .12 * t), 13, .07),
  elliptic: (L, W, rand) => serrate(L, W, rand, t => W * Math.pow(Math.sin(Math.PI * t), .8), 0, 0),
  runcinate: (L, W, rand) => serrate(L, W, rand, t => W * Math.pow(Math.sin(Math.PI * Math.pow(t, .55)), 1.1) * (1 - .25 * t), 6, .42, true),
  heart: (L, W, rand) => {
    // cardioid with an acuminate tip; the notch at the petiole is the cardioid's cusp
    const up = [], lo = [];
    for (let i = 0; i <= 60; i++) {
      const ph = Math.PI * i / 60, r = L * .5 * Math.pow(1 + Math.cos(ph), .95) * (1 + .38 * Math.exp(-ph * ph / .05)) * (1 + .04 * Math.sin(ph * 9));
      up.push([r * Math.cos(ph), -r * Math.sin(ph) * (W / L) * 1.9]); lo.push([r * Math.cos(ph), r * Math.sin(ph) * (W / L) * 1.9]);
    }
    const tip = up[0][0], mid = [[0, 0], [tip * .97, 0]];
    const veins = [];
    for (const a of [.55, 1.05, 1.6]) for (const s of [-1, 1]) {
      const ph = a, r = L * .5 * Math.pow(1 + Math.cos(ph), .95) * .78, ex = r * Math.cos(ph), ey = s * r * Math.sin(ph) * (W / L) * 1.9;
      veins.push(`M0 0Q${f(ex * .45 + 4)} ${f(ey * .3)} ${f(ex)} ${f(ey)}`);
    }
    return { up, lo: lo, mid, veins };
  }
};
function serrate(L, W, rand, half, teeth, depth, backward = false) {
  const bs = (rand() - .5) * 2, bend = t => Math.sin(t * Math.PI) * L * .05 * bs, up = [], lo = [], mid = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80; let tooth = 0;
    if (teeth && t > .1 && t < .95) { let ph = (t * teeth) % 1; if (backward) ph = 1 - ph; tooth = W * depth * (ph < .72 ? ph / .72 : (1 - ph) / .28) * (1 - t * .3); }
    up.push([t * L, -(half(t) + tooth) + bend(t)]); lo.push([t * L, half(t) + tooth * .9 + bend(t)]); mid.push([t * L, bend(t)]);
  }
  const veins = [];
  for (let k = 1; k <= 7; k++) {
    const t0 = .08 + k * .11, t1 = Math.min(.97, t0 + .17);
    for (const s of [-1, 1]) veins.push(`M${f(t0 * L)} ${f(bend(t0))}Q${f((t0 + .06) * L)} ${f(bend(t0) + s * half(t0) * .35)} ${f(t1 * L)} ${f(bend(t1) + s * half(t1) * .82)}`);
  }
  return { up, lo, mid, veins };
}
function leaf(x, y, ang, shape, L, W, state, rand, C) {
  const g = SHAPES[shape](L, W, rand), tr = `translate(${f(x)} ${f(y)}) rotate(${f(ang)})`;
  const outline = P(g.up) + P([...g.lo].reverse()).replace(/^M/, 'L') + 'Z';
  let s = `<g transform="${tr}">`;
  if (state === 'colour') {
    const upper = P(g.up) + P([...g.mid].reverse()).replace(/^M/, 'L') + 'Z', lower = P(g.lo) + P([...g.mid].reverse()).replace(/^M/, 'L') + 'Z';
    s += `<g filter="url(#wash)"><path d="${upper}" fill="${C.leafLight}"/><path d="${lower}" fill="${C.leafDark}"/><ellipse cx="${f(L * .38)}" cy="${f(-W * .35)}" rx="${f(L * .2)}" ry="${f(W * .2)}" fill="${mix(C.leafLight, '#fff6d8', .3)}" opacity=".5"/></g>`;
    s += `<g stroke="${mix(C.leafLight, '#fff6d8', .45)}" stroke-width="1.1" fill="none" opacity=".65" transform="translate(-.8 -.8)">${g.veins.map(d => `<path d="${d}"/>`).join('')}<path d="${P(g.mid)}" stroke-width="1.5"/></g>`;
  }
  s += `<g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><path d="${outline}" stroke-width=".95"/><path d="${P(g.mid)}" stroke-width=".8"/>${g.veins.map(d => `<path d="${d}" stroke-width=".45" opacity=".8"/>`).join('')}</g>`;
  return s + '</g>';
}
// Pinnately compound leaf: a rachis carrying pairs of small serrate leaflets.
function compound(x, y, ang, L, state, rand, C) {
  let s = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">`;
  s += `<path d="M0 0Q${f(L * .5)} ${f(-L * .04)} ${f(L)} 0" stroke="${INK}" stroke-width="1" fill="none" filter="url(#ink)"/>`;
  for (let k = 0; k < 3; k++) { const t = .3 + k * .25; for (const sd of [-1, 1]) s += leaf(L * t, 0, sd * (52 - k * 6), 'ovate', L * .34, L * .1, state, rand, C); }
  s += leaf(L, 0, 0, 'ovate', L * .38, L * .11, state, rand, C);
  return s + '</g>';
}

// ---------------- stems, buds ----------------
function stem(pts, w0, w1, C, woody) {
  const Lp = [], Rp = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (pts.length - 1)) / 2; Lp.push([p[0] - dy / len * w, p[1] + dx / len * w]); Rp.push([p[0] + dy / len * w, p[1] - dx / len * w]); });
  const body = P(Lp) + P([...Rp].reverse()).replace(/^M/, 'L') + 'Z';
  let s = `<path d="${body}" fill="${woody ? C.bark : C.stem}" filter="url(#wash)"/><path d="${P(Rp)}" stroke="${woody ? mix(C.bark, '#000', .3) : C.leafDark}" stroke-width="${f(w0 * .35)}" fill="none" opacity=".5" filter="url(#wash)"/>`;
  let marks = '';
  for (let i = 2; i < pts.length - 2; i += woody ? 3 : 2) { const p = Rp[i], q = pts[i]; marks += woody ? `<path d="M${f(q[0] - 1.5)} ${f(q[1])}l3 .5" stroke-width=".6"/>` : `<path d="M${f(p[0])} ${f(p[1])}L${f(p[0] + (q[0] - p[0]) * .6 + 1.5)} ${f(p[1] + (q[1] - p[1]) * .6 + 1.5)}" stroke-width=".4"/>`; }
  return s + `<g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round"><path d="${P(Lp)}" stroke-width=".9"/><path d="${P(Rp)}" stroke-width="1.05"/>${marks}</g>`;
}
function bud(x, y, ang, sc, C) {
  const petals = 'M0 0C-7 -6 -8 -20 0 -30C8 -20 7 -6 0 0Z', sep = 'M0 2C-6 -2 -10 -10 -9 -17C-5 -12 -2 -8 0 -5C2 -8 5 -12 9 -17C10 -10 6 -2 0 2Z';
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)}) scale(${f(sc)})"><g filter="url(#wash)"><path d="${petals}" fill="${C.petal}"/><path d="${sep}" fill="${C.leafDark}"/></g><g filter="url(#ink)" fill="none" stroke="${INK}" stroke-width=".8"><path d="${petals}"/><path d="${sep}"/></g></g>`;
}
function cubic(p0, p1, p2, p3, n = 30) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
function stamens(r, C, rand, n = 16) {
  let s = '';
  for (let k = 0; k < n; k++) { const a = k * 360 / n + rand() * 8, L = r * (.17 + rand() * .07), ex = Math.cos(a * Math.PI / 180) * L, ey = Math.sin(a * Math.PI / 180) * L; s += `<path d="M0 0Q${f(ex * .5 + ey * .1)} ${f(ey * .5 - ex * .1)} ${f(ex)} ${f(ey)}" stroke="${INK}" stroke-width=".55" fill="none"/><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(r * .028)}" ry="${f(r * .018)}" transform="rotate(${f(a)} ${f(ex)} ${f(ey)})" fill="${C.ochre}" stroke="${INK}" stroke-width=".4"/>`; }
  return s + `<circle r="${f(r * .07)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".6"/>`;
}
const grad = (id, r, C) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${f(r)}"><stop offset="0" stop-color="${C.petalLight}"/><stop offset=".35" stop-color="${C.petalLight}"/><stop offset=".78" stop-color="${C.petal}"/><stop offset="1" stop-color="${C.petalDeep}"/></radialGradient>`;
const petalGroup = (outline, veins, fill, w = 1) => `<path d="${outline}" fill="${fill}" filter="url(#wash)"/><g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round"><path d="${outline}" stroke-width="${w}"/>${veins.map(v => `<path d="${v}" stroke-width=".45" opacity=".5"/>`).join('')}</g>`;

// ---------------- flowers computed from each equation ----------------
const FLOWERS = {
  // ẋ = y, ẏ = −x. One petal, carried by the flow for times 2πk/5: the flow is a rotation.
  oscillator(R, C, rand) {
    const id = 'g' + Math.floor(rand() * 1e9), F = ([x, y]) => [y, -x];
    const petal = sc => { const pts = []; for (let i = 0; i <= 40; i++) { const s = i / 40, rho = R * sc * (.12 + .88 * s), a = .72 * Math.pow(Math.sin(Math.PI * Math.pow(s, .7)), .7); pts.push([rho * Math.cos(a), rho * Math.sin(a)]); } for (let i = 40; i >= 0; i--) { const s = i / 40, rho = R * sc * (.12 + .88 * s), a = .72 * Math.pow(Math.sin(Math.PI * Math.pow(s, .7)), .7); pts.push([rho * Math.cos(a), -rho * Math.sin(a)]); } return pts; };
    const carry = (pts, T) => pts.map(p => { const n = 60, tr = rk4(F, p, T / n, n); return tr[tr.length - 1]; });
    const arcs = (sc, T) => [.42, .62, .8].map(q => { const rho = R * sc * q, a = .46 * (1 - q * .3); const pts = []; for (let i = 0; i <= 12; i++) pts.push([rho * Math.cos(-a + 2 * a * i / 12), rho * Math.sin(-a + 2 * a * i / 12)]); return P(carry(pts, T)); });
    let s = grad(id, R, C);
    for (const [sc, off] of [[1, 0], [.68, Math.PI / 5]]) for (let k = 0; k < 5; k++) { const T = 2 * Math.PI * k / 5 + off; s += petalGroup(closed(carry(petal(sc), T)), arcs(sc, T), `url(#${id})`); }
    return s + stamens(R, C, rand);
  },
  // ẋ = x(1 − x). Each ray floret lies between two solutions, from 0.15 and from 1.7, both tending to 1.
  logistic(R, C, rand) {
    const id = 'g' + Math.floor(rand() * 1e9), F = ([x]) => [x * (1 - x)], T = 3.8, n = 60;
    const sol = x0 => rk4(F, [x0], T / n, n).map((p, i) => [R * (.2 + .8 * i / n), (p[0] - 1) * R * .24 + (i === n ? 0 : 0)]);
    const lowS = sol(.35), highS = sol(1.5), v1 = sol(.6), v2 = sol(1.25);
    const tip = [R * 1.04, 0]; lowS.push(tip); highS.push(tip);
    let s = grad(id, R, C); const N = 18;
    for (let k = 0; k < N; k++) {
      const a = k * 2 * Math.PI / N + (k % 2) * .04, ro = p => rot(p, a);
      s += petalGroup(closed([...lowS.map(ro), ...[...highS].reverse().map(ro)]), [P(v1.map(ro)), P(v2.map(ro))], `url(#${id})`, .8);
    }
    // the disc: florets on a Vogel spiral (golden angle)
    for (let i = 0; i < 140; i++) { const rr = R * .2 * Math.sqrt(i / 140), a = i * 2.39996; s += `<circle cx="${f(rr * Math.cos(a))}" cy="${f(rr * Math.sin(a))}" r="${f(R * .014 + R * .006 * (1 - i / 140))}" fill="${i % 3 ? C.ochre : mix(C.ochre, '#5a3a10', .4)}" stroke="${INK}" stroke-width=".3"/>`; }
    return s;
  },
  // ẋ = x(1 − y), ẏ = y(x − 1). Petals are closed orbits around (1, 1); inner orbits are the veins.
  predatorPrey(R, C, rand) {
    const id = 'g' + Math.floor(rand() * 1e9), F = ([x, y]) => [x * (1 - y), y * (x - 1)];
    const orbit = d => rk4(F, [1 + d, 1], .01, 4000, (q, i) => i > 50 && q[1] < 1 && Math.abs(q[0] - (1 + d)) < .02 && q[0] > 1);
    const outer = orbit(1.3), inner = [orbit(.8), orbit(.45), orbit(.2)];
    // scale and orientation: the point of the outer orbit nearest to the origin touches the flower centre
    const near = outer.reduce((m, p) => (p[0] + p[1] < m[0] + m[1] ? p : m));
    const place = (p, k) => { const a = k * 2 * Math.PI / 5; const q = rot([(p[0] - near[0]), (p[1] - near[1])], -Math.PI / 4); return rot([q[0] * R * .5, q[1] * R * .5], a); };
    let s = grad(id, R, C);
    for (const k of [0, 2, 4, 1, 3]) s += petalGroup(closed(outer.map(p => place(p, k))), inner.map(o => closed(o.map(p => place(p, k)))), `url(#${id})`);
    return s + stamens(R * .8, C, rand, 12);
  },
  // ẋ = x² − y², ẏ = xy − 4: trajectories from a ring around the stable focus (−2, −2), spiralling in.
  invariantSquare(R, C, rand) {
    const id = 'g' + Math.floor(rand() * 1e9), F = ([x, y]) => [x * x - y * y, x * y - 4], N = 10, r0 = 1.25;
    const tr = []; for (let k = 0; k < N; k++) { const a = k * 2 * Math.PI / N; tr.push(rk4(F, [-2 + r0 * Math.cos(a), -2 + r0 * Math.sin(a)], .004, 2500, q => Math.hypot(q[0] + 2, q[1] + 2) < .03).map(([x, y]) => [(x + 2) / r0 * R, (y + 2) / r0 * R])); }
    let s = grad(id, R, C);
    for (let k = 0; k < N; k++) {
      const a = tr[k], b = tr[(k + 1) % N], a0 = Math.atan2(a[0][1], a[0][0]); let a1 = Math.atan2(b[0][1], b[0][0]); if (a1 < a0) a1 += 2 * Math.PI;
      const rim = []; for (let i = 0; i <= 12; i++) { const u = i / 12, ang = a0 + (a1 - a0) * u, rr = R * (1 + .09 * Math.sin(Math.PI * u)); rim.push([rr * Math.cos(ang), rr * Math.sin(ang)]); }
      s += petalGroup(closed([...[...a].reverse(), ...rim, ...b]), [], k % 2 ? `url(#${id})` : C.petal, .7);
    }
    s += `<g filter="url(#ink)" fill="none" stroke="${INK}">${tr.map(t => `<path d="${P(t)}" stroke-width=".8"/>`).join('')}</g>`;
    return s + `<circle r="${f(R * .06)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".6"/>`;
  }
};
const flowerAt = (kind, x, y, R, rot0, squash, C, rand) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot0)}) scale(1 ${f(squash)})">${FLOWERS[kind](R, C, rand)}</g>`;

// A leaf of the species' kind: simple shapes, or compound and trifoliate leaves.
function anyLeaf(sp, x, y, ang, state, rand) {
  const C = sp.C, L = sp.leafL || 80, W = sp.leafW || 24;
  if (sp.leaf === 'compound') return compound(x, y, ang, L * 1.15, state, rand, C);
  if (sp.leaf === 'trifoliate') { let s = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})"><path d="M0 0L${f(L * .3)} 0" stroke="${INK}" stroke-width=".9" filter="url(#ink)"/>`; for (const a of [-40, 0, 40]) s += leaf(L * .3, 0, a, 'ovate', L * .62, W * .75, state, rand, C); return s + '</g>'; }
  return leaf(x, y, ang, sp.leaf, L, W, state, rand, C);
}
// ---------------- plant forms ----------------
function roots(x, y, rand) {
  let s = '';
  const br = (x0, y0, a, L, w, d) => { if (d > 3 || L < 8) return; const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; s += `<path d="M${f(x0)} ${f(y0)}Q${f((x0 + x1) / 2 + (rand() - .5) * L * .3)} ${f((y0 + y1) / 2)} ${f(x1)} ${f(y1)}" stroke-width="${f(w)}"/>`; for (let k = 0; k < 2 + (d < 2); k++) br(x0 + (x1 - x0) * (.4 + rand() * .6), y0 + (y1 - y0) * (.4 + rand() * .6), a + (rand() - .5) * 1.4, L * (.45 + rand() * .2), w * .6, d + 1); };
  for (let k = 0; k < 5; k++) br(x + (k - 2) * 4, y, Math.PI / 2 + (k - 2) * .35, 50 + rand() * 30, 2.4, 0);
  return `<g filter="url(#ink)" stroke="${INK}" fill="none" stroke-linecap="round">${s}</g>`;
}
// Wildflower: a basal rosette, one tall stem with alternate leaves, the flower on top and a bud beside it.
function wildflower(sp, rand) {
  const C = sp.C, base = [320, 700]; let s = roots(base[0], base[1], rand);
  const stemPts = cubic(base, [base[0] - 10, 520], [base[0] + 30, 330], [base[0] + 12, 170]);
  const side = cubic(stemPts[18], [stemPts[18][0] + 40, stemPts[18][1] - 40], [stemPts[18][0] + 90, 260], [stemPts[18][0] + 95, 230], 20);
  s += stem(side, 3.2, 1.8, C) + stem(stemPts, 6, 3, C);
  const lv = [];
  for (let k = 0; k < 7; k++) { const a = -180 + k * 30 + (rand() - .5) * 10; lv.push(sp.leaf === 'heart' ? stem(cubic(base, [base[0] + Math.cos(a * Math.PI / 180) * 30, base[1] - 30], [base[0] + Math.cos(a * Math.PI / 180) * 70, base[1] - 45 + Math.sin(a * Math.PI / 180) * 30], [base[0] + Math.cos(a * Math.PI / 180) * 95, base[1] - 40 + Math.sin(a * Math.PI / 180) * 40], 10), 2.4, 1.6, C) + leaf(base[0] + Math.cos(a * Math.PI / 180) * 95, base[1] - 40 + Math.sin(a * Math.PI / 180) * 40, a, 'heart', 70 + rand() * 20, 32, 'colour', rand, C) : anyLeaf({ ...sp, leafL: (sp.rosetteL || 120) + rand() * 40, leafW: sp.rosetteW || 22 }, base[0], base[1] - 4, a, 'colour', rand)); }
  for (let k = 0; k < 4; k++) { const p = stemPts[8 + k * 4], sd = k % 2 ? 1 : -1; lv.push(sp.leaf === 'heart' ? leaf(p[0], p[1], -90 + sd * 62, 'heart', 58 - k * 6, 26, 'colour', rand, C) : anyLeaf({ ...sp, leafL: (sp.leafL || 80) - k * 8, leafW: sp.leafW || 16 }, p[0], p[1], -90 + sd * 62, 'colour', rand)); }
  s += lv.join('');
  s += bud(side[side.length - 1][0], side[side.length - 1][1], 15, 1.5, C);
  s += flowerAt(sp.flower, stemPts[stemPts.length - 1][0], stemPts[stemPts.length - 1][1] - 10, sp.R || 80, 10, .72, C, rand);
  return s;
}
// Shrub: arching stems from one crown, compound or simple leaves, a flower at each stem tip.
function shrub(sp, rand) {
  const C = sp.C, base = [320, 690], n = 7; let s = roots(base[0], base[1], rand), stems = '', lvs = '', tops = '';
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), ang = (-150 + u * 120) * Math.PI / 180, mid = 1 - Math.abs(u - .5) * 1.5, len = 240 + mid * 220 + rand() * 30;
    const root = [base[0] + (u - .5) * 16, base[1]], end = [root[0] + Math.cos(ang) * len * .9, root[1] + Math.sin(ang) * len * .9];
    const pts = cubic(root, [root[0] + Math.cos(ang) * 14, root[1] - len * .55], [end[0] - Math.cos(ang) * len * .22, end[1] - 40], end);
    stems += stem(pts, 6, 2.2, C);
    for (let k = 0; k < 2; k++) { const t = .4 + .3 * k, p = pts[Math.round((pts.length - 1) * t)], q = pts[Math.round((pts.length - 1) * t) + 1], dir = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3; lvs += anyLeaf(sp, p[0], p[1], dir + ((k + i) % 2 ? 50 : -50), 'colour', rand); }
    tops += flowerAt(sp.flower, end[0], end[1] - 6, (sp.R || 40) + rand() * 8, rand() * 60, .55 + rand() * .45, C, rand);
  }
  return s + stems + lvs + tops;
}
// Tree: shown as botanical plates show trees, a flowering branch.
function branch(sp, rand) {
  const C = sp.C; let s = '', lvs = '', tops = '';
  const main = cubic([40, 760], [200, 650], [330, 470], [560, 210], 40);
  s += stem(main, 16, 5, C, true);
  const twigs = [[.25, -1], [.42, 1], [.58, -1], [.74, 1], [.9, -1]];
  twigs.forEach(([t, sd], j) => {
    const p = main[Math.round(t * 40)], q = main[Math.round(t * 40) + 1], dir = Math.atan2(q[1] - p[1], q[0] - p[0]), a = dir + sd * .8, L = 120 - j * 10;
    const end = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L], tw = cubic(p, [p[0] + Math.cos(a) * L * .4, p[1] + Math.sin(a) * L * .4 - 10], [end[0] - 10, end[1] + 6], end, 16);
    s += stem(tw, 7 - j * .6, 2.4, C, true);
    for (let k = 0; k < 2; k++) { const lp = tw[6 + k * 5]; lvs += anyLeaf({ ...sp, leaf: sp.leaf || 'elliptic' }, lp[0], lp[1], a * 57.3 + (k % 2 ? 55 : -55), 'colour', rand); }
    tops += flowerAt(sp.flower, end[0], end[1], 40 + rand() * 8, rand() * 360, .7 + rand() * .3, C, rand);
    if (j % 2 === 0) tops += flowerAt(sp.flower, end[0] - 30 * sd, end[1] + 40, 30, rand() * 360, .6, C, rand);
    else tops += bud(end[0] + 16, end[1] - 30, 30, 1.3, C);
  });
  for (let k = 0; k < 18; k++) { const p = main[2 + Math.floor(rand() * 34)]; s += `<ellipse cx="${f(p[0] + (rand() - .5) * 8)}" cy="${f(p[1] + (rand() - .5) * 8)}" rx="2" ry=".8" fill="${INK}" opacity=".55"/>`; }
  return s + lvs + tops;
}

// ---------------- the seeds of the first batch ----------------
const SPECIES = [
  { id: 'oscillator', plate: 'II', latin: 'Oscillans harmonica', eq: 'ẋ = y,  ẏ = −x', form: wildflower, flower: 'oscillator', leaf: 'heart', R: 82,
    C: { leafLight: '#a7b072', leafDark: '#68784a', stem: '#8b9758', ochre: '#d1a33f', pistil: '#a3ad5c', petal: '#8f79c4', petalLight: '#e4dcf4', petalDeep: '#5f4e96', bark: '#8a7660' },
    key: ['The plant in bloom: heart-shaped leaves on long stalks, one flower on a tall stem.', 'The flower, enlarged. The oscillator’s flow is a rotation, so every petal is the first one carried along by the flow for a fifth of a period. The veins are its circular orbits.'] },
  { id: 'logistic', plate: 'III', latin: 'Logistica capacitas', eq: 'ẋ = kx(c − x)', form: wildflower, flower: 'logistic', leaf: 'runcinate', R: 84,
    C: { leafLight: '#a9b46c', leafDark: '#66773f', stem: '#8b9758', ochre: '#d6a536', pistil: '#a3ad5c', petal: '#7f9bd0', petalLight: '#e3ecf8', petalDeep: '#4f6ea8', bark: '#8a7660' },
    key: ['The plant in bloom: a rosette of toothed leaves and an aster on a single stem.', 'The flower head, enlarged. Each ray is bounded by two solutions, one starting at 0.35 of the carrying capacity and one at 1.5 times it, both tending to it; the veins are other solutions. The disc florets sit on a golden-angle spiral.'] },
  { id: 'predator-prey', plate: 'IV', latin: 'Lotka volterrae', eq: 'ẋ = x(a − by),  ẏ = y(dx − c)', form: shrub, flower: 'predatorPrey', leaf: 'compound', R: 42,
    C: { leafLight: '#9fae6e', leafDark: '#5f7146', stem: '#87925a', ochre: '#d1a33f', pistil: '#a3ad5c', petal: '#c0577e', petalLight: '#f6d3df', petalDeep: '#8e3557', bark: '#8a7660' },
    key: ['The shrub in bloom, with pinnately compound leaves.', 'The flower, enlarged. Its petals are closed orbits of the predator–prey system around the equilibrium (1, 1); smaller orbits form the veins. Their egg shape is the lag between prey and predators.'] },
  { id: 'exam-invariant-square', plate: 'V', latin: 'Quadratum invarians', eq: 'ẋ = x² − y²,  ẏ = xy − 4', form: branch, flower: 'invariantSquare',
    C: { leafLight: '#a0ae6a', leafDark: '#5d6e3d', stem: '#8b9758', ochre: '#d1a33f', pistil: '#b7b86a', petal: '#e48f86', petalLight: '#fbe2db', petalDeep: '#b85a52', bark: '#8b7258' },
    key: ['A flowering branch of the tree: exam seeds grow into trees.', 'The blossom, enlarged. Ten trajectories start on a ring around the equilibrium (−2, −2) and spiral into it: a stable focus, with eigenvalues −3 ± i√7. The petals are the bands between neighbouring trajectories.'] }
];
if (require.main === module) SPECIES.forEach(sp => {
  const rand = rng(sp.id);
  fs.writeFileSync(`herb/${sp.id}-plant.svg`, svg(640, 840, sp.form(sp, rand)));
  fs.writeFileSync(`herb/${sp.id}-flower.svg`, svg(420, 420, `<g transform="translate(210 210)">${FLOWERS[sp.flower](185, sp.C, rng(sp.id + 'f'))}</g>`));
});
if (require.main === module) fs.writeFileSync('herb/species.json', JSON.stringify(SPECIES.map(({ id, plate, latin, eq, key }) => ({ id, plate, latin, eq, key })), null, 1));
console.log('done');

module.exports = { rng, f, P, closed, INK, mix, svg, rk4, rot, SHAPES, serrate, leaf, compound, stem, bud, cubic, stamens, grad, petalGroup, FLOWERS, flowerAt, roots, wildflower, shrub, branch, SPECIES };
