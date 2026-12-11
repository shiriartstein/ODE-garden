// ---------------- living garden: plants that grow with progress ----------------
// Progress language: a topic not taught yet is a pencil sketch (graphite filter), an open
// question is an inked leaf without colour, an answered one is coloured. A finished topic
// sets a bud; when every topic is finished the plant flowers.
// The pendulum flower from Plate I: petals are closed orbits ω²/2 − cos θ = E, veins lower energies.
FLOWERS.pendulum = (R, C, rand) => {
  const orbit = E => { const tm = Math.acos(-E), top = [], bot = []; for (let i = 0; i <= 48; i++) { const th = -tm + 2 * tm * i / 48, w = Math.sqrt(Math.max(0, 2 * (E + Math.cos(th)))); top.push([th, w]); bot.unshift([th, -w]); } return [...top, ...bot].map(([th, w]) => [(th + Math.PI) / (2 * Math.PI) * R, w / 2 * R * .36]); };
  const g = 'g' + Math.floor(rand() * 1e9); let s = grad(g, R, C);
  for (const k of [0, 3, 1, 4, 2, 5]) { const a = k * Math.PI / 3 - Math.PI / 2, r = p => rot(p, a); s += petalGroup(closed(orbit(.985).map(r)), [.72, .42, .14].map(E => closed(orbit(E).map(r))), `url(#${g})`); }
  return s + stamens(R, C, rand);
};
const TOPICS = ['Reading the equation', 'Solving explicitly', 'Equilibria', 'Phase portraits', 'Energy', 'Existence and uniqueness', 'Linear systems', 'Linearization', 'Lyapunov functions', 'Limit sets'];
const GRAPHITE = '<filter id="graphite" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="matrix" values=".22 .45 .1 0 .36  .22 .45 .1 0 .35  .22 .45 .1 0 .32  0 0 0 .55 0"/></filter>';
const DEFS2 = DEFS.replace('</defs>', GRAPHITE + '</defs>');
const G = { lecture: 6, coins: 3 };

function stateOf(pl, i) { const [ci, q] = pl.topics[i], locked = ci >= G.lecture, d = pl.done[i]; return { ci, q, d, locked, full: !locked && d >= q }; }
const allDone = pl => pl.topics.every((t, i) => stateOf(pl, i).full);
function leafState(pl, i, k) { const s = stateOf(pl, i); if (s.locked) return 'pencil'; return k < s.d ? 'colour' : 'ink'; }
function inkBud(x, y, ang, sc) { return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)}) scale(${f(sc)})" filter="url(#ink)" fill="none" stroke="${INK}" stroke-width=".9"><path d="M0 0C-5 -5 -5 -14 0 -20C5 -14 5 -5 0 0Z"/><path d="M0 2C-6 -2 -10 -10 -9 -17C-5 -12 -2 -8 0 -5C2 -8 5 -12 9 -17C10 -10 6 -2 0 2Z"/></g>`; }
const pencil = s => s ? `<g filter="url(#graphite)">${s}</g>` : '';
function bedPatch(x, y, w, key) {
  const r = rng(key + 'bed'); let pts = []; for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283, j = 1 + (r() - .5) * .2; pts.push([x + Math.cos(a) * w * j, y + Math.sin(a) * w * .24 * j]); }
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = 'M' + m(pts[15], pts[0]).map(f).join(' '); pts.forEach((p, i) => { const q = m(p, pts[(i + 1) % 16]); d += `Q${f(p[0])} ${f(p[1])} ${f(q[0])} ${f(q[1])}`; });
  let s = `<ellipse cx="${f(x + w * .25)}" cy="${f(y + w * .1)}" rx="${f(w * 1.2)}" ry="${f(w * .22)}" fill="#2c3a18" opacity=".22" filter="url(#wash)"/><path d="${d}Z" fill="#6b5137" filter="url(#wash)"/><path d="${d}Z" fill="none" stroke="${INK}" stroke-width=".8" opacity=".7" filter="url(#ink)"/>`;
  for (let k = 0; k < w * .9; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * .85; s += `<circle cx="${f(x + Math.cos(a) * w * q)}" cy="${f(y + Math.sin(a) * w * .24 * q)}" r="${f(.6 + r() * .9)}" fill="${r() < .5 ? INK : '#a58a63'}" opacity=".6"/>`; }
  for (let k = 0; k < 7; k++) { const gx = x + (r() - .5) * w * 2.1, gy = y + (r() - .3) * w * .3, h = 8 + r() * 8; s += `<path d="M${f(gx)} ${f(gy)}q-2 ${f(-h * .6)} -5 ${f(-h)}M${f(gx)} ${f(gy)}q1 ${f(-h * .7)} 2 ${f(-h * 1.1)}M${f(gx)} ${f(gy)}q3 ${f(-h * .5)} 6 ${f(-h * .8)}" stroke="#4f6a2e" stroke-width="1" fill="none" filter="url(#ink)"/>`; }
  return s;
}

// Shrub: one arching stem per topic, a leaf per real question, a flower on every stem when complete.
function shrubForm(pl, o) {
  const C = pl.C, base = [320, 700], n = pl.topics.length, g = rng(pl.key + 'geo'), ad = allDone(pl);
  let pen = '', live = '', tops = '', anchors = [], leaves = {};
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : .5, ang = (-150 + u * 120) * Math.PI / 180, mid = 1 - Math.abs(u - .5) * 1.5, len = (240 + mid * 220 + g() * 30) * (pl.lenK || 1);
    const root = [base[0] + (u - .5) * 16, base[1]], end = [root[0] + Math.cos(ang) * len * .9, root[1] + Math.sin(ang) * len * .9];
    const pts = cubic(root, [root[0] + Math.cos(ang) * 14, root[1] - len * .55], [end[0] - Math.cos(ang) * len * .22, end[1] - 40], end);
    const s = stateOf(pl, i); let part = stem(pts, 6, 2.2, C);
    for (let k = 0; k < s.q; k++) {
      const t = .36 + .46 * (s.q > 1 ? k / (s.q - 1) : .5), j = Math.round((pts.length - 1) * t), p = pts[j], q = pts[j + 1], dir = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3, st = leafState(pl, i, k);
      part += anyLeaf(pl, p[0], p[1], dir + ((k + i) % 2 ? 50 : -50), st === 'colour' ? 'colour' : 'ink', rng(pl.key + ':' + i + ':' + k)); leaves[i + ':' + k] = p;
    }
    const tr = rng(pl.key + ':tip:' + i), R = (pl.R || 40) + tr() * 8;
    if (s.locked) pen += part + inkBud(end[0], end[1], ang * 57.3 + 90, 1.1);
    else { live += part; tops += ad ? flowerAt(pl.flower, end[0], end[1] - 6, R, tr() * 60, .55 + tr() * .45, C, tr) : s.full ? bud(end[0], end[1], ang * 57.3 + 90, 1.3, C) : inkBud(end[0], end[1], ang * 57.3 + 90, 1.1); if (ad) anchors.push([end[0], end[1] - 6]); }
  }
  return { body: (o.roots ? roots(base[0], base[1], rng(pl.key + 'roots')) : bedPatch(base[0], base[1] + 4, 120, pl.key)) + pencil(pen) + live + tops, anchors, leaves, baseY: 700 };
}

// Wildflower: a rosette, one stem with a short side branch per topic, one large flower on top.
function wildForm(pl, o) {
  const C = pl.C, base = [320, 700], n = pl.topics.length, g = rng(pl.key + 'geo'), ad = allDone(pl);
  const pts = cubic(base, [base[0] - 10, 520], [base[0] + 30, 330], [base[0] + 12, 150], 40);
  let hi = -1; for (let i = 0; i < n; i++) if (!stateOf(pl, i).locked) hi = i;
  const cut = ad ? 40 : Math.max(4, Math.round(40 * (.24 + .62 * (hi + 1) / n)));
  let pen = stem(pts.slice(cut), 3.4, 3, C), live = stem(pts.slice(0, cut + 1), 6.5, 3.4, C), tops = '', anchors = [], leaves = {};
  for (let k = 0; k < 6; k++) { const a = -180 + k * 36 + (g() - .5) * 10; live += anyLeaf({ ...pl, leafL: (pl.rosetteL || 110) + g() * 30, leafW: pl.rosetteW || 20 }, base[0], base[1] - 4, a, hi >= 0 ? 'colour' : 'ink', rng(pl.key + ':ros:' + k)); }
  for (let i = 0; i < n; i++) {
    const s = stateOf(pl, i), sp = .2 + .62 * (n > 1 ? i / (n - 1) : 0), p = pts[Math.round(40 * sp)], side = i % 2 ? 1 : -1;
    const a = ((side > 0 ? -32 : -148) + (g() - .5) * 14) * Math.PI / 180, len = 70 - 26 * sp + g() * 16, end = [p[0] + Math.cos(a) * len, p[1] + Math.sin(a) * len];
    const bp = cubic(p, [p[0] + Math.cos(a) * len * .5, p[1] + Math.sin(a) * len * .2 + 4], end, end, 10);
    let part = stem(bp, 3, 1.5, C);
    for (let k = 0; k < s.q; k++) { const t = .3 + .6 * (s.q > 1 ? k / (s.q - 1) : .5), lp = bp[Math.round(10 * t)], st = leafState(pl, i, k); part += anyLeaf({ ...pl, leafL: (pl.leafL || 60) * .85, leafW: (pl.leafW || 16) * .9 }, lp[0], lp[1], a * 57.3 + (k % 2 ? 48 : -48), st === 'colour' ? 'colour' : 'ink', rng(pl.key + ':' + i + ':' + k)); leaves[i + ':' + k] = lp; }
    part += s.full ? bud(end[0], end[1], a * 57.3 + 90, .9, C) : inkBud(end[0], end[1], a * 57.3 + 90, .8);
    if (s.locked) pen += part; else live += part;
  }
  const top = pts[40];
  if (ad) { tops = flowerAt(pl.flower, top[0], top[1] - 10, pl.R || 80, 10, .75, C, rng(pl.key + ':top')); anchors.push([top[0], top[1] - 10]); }
  else (hi === n - 1 ? (live += inkBud(top[0], top[1], 0, 1.5)) : (pen += inkBud(top[0], top[1], 0, 1.5)));
  return { body: (o.roots ? roots(base[0], base[1], rng(pl.key + 'roots')) : bedPatch(base[0], base[1] + 4, 80, pl.key)) + pencil(pen) + live + tops, anchors, leaves, baseY: 700 };
}

// Tree: a trunk with one limb per topic; each real question is a cluster of small leaves.
function treeForm(pl, o) {
  const C = pl.C, base = [320, 780], n = pl.topics.length, g = rng(pl.key + 'geo'), ad = allDone(pl);
  const trunk = cubic(base, [312, 650], [338, 520], [326, 400], 30);
  let pen = '', wood = stem(trunk, 36, 15, C, true), live = '', tops = '', anchors = [], leaves = {};
  [[-1, 46], [1, 52], [-1, 30]].forEach(([sd, L]) => { wood += stem(cubic([base[0] + sd * 8, base[1] - 10], [base[0] + sd * L * .4, base[1] - 4], [base[0] + sd * L * .7, base[1] + 2], [base[0] + sd * L, base[1] + 6], 8), 13, 3, C, true); });
  for (let i = 0; i < n; i++) {
    const s = stateOf(pl, i), side = i % 2 ? 1 : -1, up = n > 1 ? i / (n - 1) : .5, at = trunk[Math.round(29 * (.42 + .58 * up))];
    const a = side < 0 ? Math.PI + (.38 + up * .85) : -(.38 + up * .85), len = 185 + g() * 45 - up * 55, end = [at[0] + Math.cos(a) * len, at[1] + Math.sin(a) * len];
    const pts = cubic(at, [at[0] + Math.cos(a) * len * .35, at[1] + Math.sin(a) * len * .2 - 10], [end[0] - Math.cos(a) * len * .25, end[1] + 14], end, 24);
    let part = stem(pts, 15 - up * 5, 3.5, C, true), cl = '';
    for (let k = 0; k < s.q; k++) {
      const t = s.q === 1 ? 1 : .5 + .5 * k / (s.q - 1), p = pts[Math.round(24 * t)], r = rng(pl.key + ':' + i + ':' + k), tw = a + (k % 2 ? .7 : -.7) * (1 - t * .4), c = [p[0] + Math.cos(tw) * 26, p[1] + Math.sin(tw) * 26 - 8];
      part += stem(cubic(p, [(p[0] + c[0]) / 2, (p[1] + c[1]) / 2], c, c, 6), 4, 1.5, C, true);
      const st = leafState(pl, i, k);
      if (st === 'colour') cl += `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="34" ry="26" fill="${C.leafLight}" opacity=".55" filter="url(#wash)"/>`;
      const ls = []; for (let m = 0; m < 20; m++) { const b = r() * 6.283, d = Math.sqrt(r()), x = c[0] + Math.cos(b) * d * 30, y = c[1] + Math.sin(b) * d * 22; ls.push([x, y, b * 57.3 + (r() - .5) * 80, 22 + r() * 14]); }
      ls.sort((u, v) => u[1] - v[1]).forEach(([x, y, ang, L]) => { cl += leaf(x, y, ang, 'elliptic', L, L * .34, st === 'colour' ? 'colour' : 'ink', r, C); });
      leaves[i + ':' + k] = c;
      if (!s.locked && ad) { for (let m = 0; m < 2; m++) { const b = r() * 6.283; tops += flowerAt(pl.flower, c[0] + Math.cos(b) * 12, c[1] + Math.sin(b) * 9, 15 + r() * 4, r() * 360, .7 + r() * .3, C, r); } anchors.push(c); }
      else if (s.full) tops += bud(c[0], c[1] - 6, r() * 40 - 20, .8, C);
    }
    if (s.locked) pen += part + cl + inkBud(end[0], end[1], a * 57.3 + 90, 1.1); else live += part + cl;
  }
  return { body: (o.roots ? roots(base[0], base[1], rng(pl.key + 'roots')) : bedPatch(base[0], base[1] + 4, 150, pl.key)) + pencil(pen) + wood + live + tops, anchors, leaves, baseY: 780 };
}
const FORMS = { shrub: shrubForm, wild: wildForm, tree: treeForm };
function plantSVG(pl, o = {}) { const r = FORMS[pl.form](pl, o); r.svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 840">${DEFS2}${r.body}</svg>`; return r; }
