// ODE Garden — the pendulum as a 19th-century botanical plate (style study for designers).
// Visual language for progress:  pencil = topic not taught yet,  ink = open question,
// colour = answered,  bud = topic complete,  flower = whole plant complete.
const fs = require('fs');
fs.mkdirSync('plate', { recursive: true });

function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const f = n => Math.round(n * 10) / 10;
const P = a => a.map(([x, y], i) => (i ? 'L' : 'M') + f(x) + ' ' + f(y)).join('');
const INK = '#2d291c', PENCIL = '#a29d90';
const C = {
  leafLight: '#a3ac70', leafDark: '#6c7a45', leafDeep: '#55633a', veinLight: '#d6d4a3',
  stem: '#8b9758', stemDark: '#64703d', petal: '#d9775b', petalLight: '#f4cdb6', petalDeep: '#b2533c',
  ochre: '#cf9f3e', pistil: '#a3ad5c', root: '#b89b6c', bud: '#cf6f55', bark: '#8a7660'
};

const DEFS = `<defs>
<filter id="wash" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="5" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="m"><feFuncR type="linear" slope=".55" intercept=".68"/><feFuncG type="linear" slope=".55" intercept=".68"/><feFuncB type="linear" slope=".55" intercept=".68"/></feComponentTransfer><feBlend in="d" in2="m" mode="multiply" result="b"/><feComposite in="b" in2="d" operator="in"/></filter>
<filter id="ink" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.3" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="pencil" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="d"/><feComponentTransfer in="d"><feFuncA type="linear" slope=".8"/></feComponentTransfer></filter>
</defs>`;

// ---------- leaf: ovate, serrate, pinnately veined ----------
function leafGeom(L, W, rand, teeth = 13) {
  const bendS = (rand() - .5) * 2, up = [], lo = [], mid = [];
  const half = t => W * Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .85) * (1 - .12 * t);
  const bend = t => Math.sin(t * Math.PI) * L * .05 * bendS;
  for (let i = 0; i <= 70; i++) {
    const t = i / 70, ph = (t * teeth) % 1, tooth = t > .12 && t < .96 ? W * .07 * (ph < .72 ? ph / .72 : (1 - ph) / .28) * (1 - t * .3) : 0;
    up.push([t * L, -(half(t) + tooth) + bend(t)]); lo.push([t * L, half(t) + tooth * .9 + bend(t)]); mid.push([t * L, bend(t)]);
  }
  return { up, lo, mid, half, bend };
}
function leaf(x, y, ang, L, W, state, rand) {
  const g = leafGeom(L, W, rand), out = [];
  const outline = P(g.up) + P([...g.lo].reverse()).replace(/^M/, 'L') + 'Z';
  const tr = `translate(${f(x)} ${f(y)}) rotate(${f(ang)})`;
  const veins = [];
  for (let k = 1; k <= 7; k++) {
    const t0 = .08 + k * .11, t1 = Math.min(.97, t0 + .17), x0 = t0 * L, y0 = g.bend(t0);
    for (const s of [-1, 1]) veins.push(`M${f(x0)} ${f(y0)}Q${f((t0 + .06) * L)} ${f(y0 + s * g.half(t0) * .35)} ${f(t1 * L)} ${f(g.bend(t1) + s * g.half(t1) * .82)}`);
  }
  if (state === 'pencil') {
    return `<g transform="${tr}" filter="url(#pencil)" fill="none" stroke="${PENCIL}" stroke-width=".8" stroke-linecap="round"><path d="${outline}"/><path d="${P(g.mid)}" stroke-width=".6"/><path d="M${f(-L * .12)} 0L0 0"/></g>`;
  }
  let s = `<g transform="${tr}">`;
  if (state === 'colour') {
    const upperHalf = P(g.up) + P([...g.mid].reverse()).replace(/^M/, 'L') + 'Z', lowerHalf = P(g.lo) + P([...g.mid].reverse()).replace(/^M/, 'L') + 'Z';
    s += `<g filter="url(#wash)"><path d="${upperHalf}" fill="${C.leafLight}"/><path d="${lowerHalf}" fill="${C.leafDark}"/>`;
    s += `<ellipse cx="${f(L * .38)}" cy="${f(-W * .35)}" rx="${f(L * .22)}" ry="${f(W * .22)}" fill="#c3c58c" opacity=".55"/></g>`;
    s += `<g stroke="${C.veinLight}" stroke-width="1.1" fill="none" opacity=".7" transform="translate(-.8 -.8)">${veins.map(d => `<path d="${d}"/>`).join('')}<path d="${P(g.mid)}" stroke-width="1.6"/></g>`;
    for (let k = 0; k < 16; k++) { const t = .15 + rand() * .7, x0 = t * L, y0 = g.bend(t) + 2; s += `<path d="M${f(x0)} ${f(y0)}l${f(3 + rand() * 3)} ${f(g.half(t) * (.25 + rand() * .3))}" stroke="${C.leafDeep}" stroke-width=".45" opacity=".55"/>`; }
  }
  s += `<g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><path d="${outline}" stroke-width=".95"/><path d="${P(g.mid)}" stroke-width=".85"/>${veins.map(d => `<path d="${d}" stroke-width=".45" opacity=".8"/>`).join('')}<path d="M${f(-L * .14)} ${f(-1.4)}L0 -1.2M${f(-L * .14)} 1.4L0 1.2" stroke-width=".8"/></g>`;
  return s + '</g>';
}

// ---------- stem ----------
function stem(pts, w0, w1, state, rand) {
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (pts.length - 1)) / 2;
    L.push([p[0] - dy / len * w, p[1] + dx / len * w]); R.push([p[0] + dy / len * w, p[1] - dx / len * w]);
  });
  if (state === 'pencil') return `<g filter="url(#pencil)" fill="none" stroke="${PENCIL}" stroke-width=".8"><path d="${P(L)}"/><path d="${P(R)}"/></g>`;
  const body = P(L) + P([...R].reverse()).replace(/^M/, 'L') + 'Z';
  let s = `<path d="${body}" fill="${C.stem}" filter="url(#wash)"/>`;
  s += `<path d="${P(R)}" stroke="${C.stemDark}" stroke-width="${f(w0 * .35)}" fill="none" opacity=".55" filter="url(#wash)"/>`;
  let hatch = '';
  for (let i = 2; i < pts.length - 2; i += 2) { const p = R[i], q = pts[i]; hatch += `<path d="M${f(p[0])} ${f(p[1])}L${f(p[0] + (q[0] - p[0]) * .6 + 1.5)} ${f(p[1] + (q[1] - p[1]) * .6 + 1.5)}" stroke-width=".4"/>`; }
  return s + `<g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round"><path d="${P(L)}" stroke-width=".9"/><path d="${P(R)}" stroke-width="1.05"/>${hatch}</g>`;
}

// ---------- the pendulum flower: petals are closed orbits ω²/2 − cos θ = E ----------
function orbit(E, r) {
  const tmax = Math.acos(-E), top = [], bot = [];
  for (let i = 0; i <= 48; i++) { const th = -tmax + 2 * tmax * i / 48, w = Math.sqrt(Math.max(0, 2 * (E + Math.cos(th)))); top.push([th, w]); bot.unshift([th, -w]); }
  return [...top, ...bot].map(([th, w]) => [(th + Math.PI) / (2 * Math.PI) * r, w / 2 * r * .36]);
}
function flower(cx, cy, r, rot, squash, state, rand) {
  const tr = `translate(${f(cx)} ${f(cy)}) rotate(${f(rot)}) scale(1 ${f(squash)})`;
  if (state === 'pencil') { let s = `<g transform="${tr}" filter="url(#pencil)" fill="none" stroke="${PENCIL}" stroke-width="${f(.8 / Math.max(.5, squash))}">`; for (let k = 0; k < 6; k++) s += `<path transform="rotate(${k * 60})" d="${P(orbit(.985, r))}Z"/>`; return s + '</g>'; }
  const id = 'fg' + Math.floor(rand() * 1e9);
  let s = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${f(r)}"><stop offset="0" stop-color="${C.petalLight}"/><stop offset=".35" stop-color="${C.petalLight}"/><stop offset=".75" stop-color="${C.petal}"/><stop offset="1" stop-color="${C.petalDeep}"/></radialGradient>`;
  s += `<g transform="${tr}">`;
  // each petal is washed and inked in turn, so front petals cover the lines of those behind
  for (const k of [0, 3, 1, 4, 2, 5]) {
    s += `<g transform="rotate(${k * 60 - 90})"><path d="${P(orbit(.985, r))}Z" fill="url(#${id})" filter="url(#wash)"/><g filter="url(#ink)" fill="none" stroke="${INK}" stroke-linecap="round"><path d="${P(orbit(.985, r))}Z" stroke-width="${f(1 / squash ** .3)}"/>`;
    for (const E of [.72, .42, .14]) s += `<path d="${P(orbit(E, r))}Z" stroke-width=".45" opacity=".5"/>`;
    s += `<path d="M${f(r * .2)} 0L${f(r * .92)} 0" stroke-width=".45" opacity=".55"/></g></g>`;
  }
  // stamens and pistil
  for (let k = 0; k < 16; k++) {
    const a = k * 22.5 + rand() * 8, L = r * (.17 + rand() * .07), ex = Math.cos(a * Math.PI / 180) * L, ey = Math.sin(a * Math.PI / 180) * L;
    s += `<path d="M0 0Q${f(ex * .5 + ey * .1)} ${f(ey * .5 - ex * .1)} ${f(ex)} ${f(ey)}" stroke="${INK}" stroke-width=".55" fill="none"/><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(r * .028)}" ry="${f(r * .018)}" transform="rotate(${f(a)} ${f(ex)} ${f(ey)})" fill="${C.ochre}" stroke="${INK}" stroke-width=".4"/>`;
  }
  s += `<circle r="${f(r * .07)}" fill="${C.pistil}" stroke="${INK}" stroke-width=".6"/>`;
  return s + '</g>';
}
function bud(x, y, ang, s, state) {
  const tr = `translate(${f(x)} ${f(y)}) rotate(${f(ang)}) scale(${f(s)})`;
  const petals = 'M0 0C-7 -6 -8 -20 0 -30C8 -20 7 -6 0 0Z', sep = 'M0 2C-6 -2 -10 -10 -9 -17C-5 -12 -2 -8 0 -5C2 -8 5 -12 9 -17C10 -10 6 -2 0 2Z';
  if (state === 'pencil') return `<g transform="${tr}" filter="url(#pencil)" fill="none" stroke="${PENCIL}" stroke-width=".9"><path d="${petals}"/><path d="${sep}"/></g>`;
  const open = state === 'colour';
  return `<g transform="${tr}"><g filter="url(#wash)">${open ? `<path d="${petals}" fill="${C.bud}"/><path d="M0 -4C-3 -10 -3 -20 0 -27C2 -20 2 -10 0 -4Z" fill="${C.petalLight}" opacity=".7"/>` : ''}<path d="${sep}" fill="${open ? C.leafDark : C.leafLight}"/></g><g filter="url(#ink)" fill="none" stroke="${INK}" stroke-width=".8">${open ? `<path d="${petals}"/><path d="M0 -3C-2 -12 -1 -22 0 -29" stroke-width=".4"/>` : '<path d="M0 0C-5 -5 -5 -14 0 -20C5 -14 5 -5 0 0Z"/>'}<path d="${sep}"/></g></g>`;
}
function roots(x, y, rand, state) {
  let s = '';
  const branch = (x0, y0, a, L, w, d) => {
    if (d > 3 || L < 8) return;
    const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, mx = (x0 + x1) / 2 + (rand() - .5) * L * .3, my = (y0 + y1) / 2;
    s += `<path d="M${f(x0)} ${f(y0)}Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)}" stroke-width="${f(w)}"/>`;
    for (let k = 0; k < 2 + (d < 2 ? 1 : 0); k++) branch(x0 + (x1 - x0) * (.4 + rand() * .6), y0 + (y1 - y0) * (.4 + rand() * .6), a + (rand() - .5) * 1.4, L * (.45 + rand() * .2), w * .6, d + 1);
  };
  for (let k = 0; k < 5; k++) branch(x + (k - 2) * 4, y, Math.PI / 2 + (k - 2) * .35, 55 + rand() * 30, 2.4, 0);
  return state === 'pencil' ? `<g filter="url(#pencil)" stroke="${PENCIL}" fill="none">${s.replace(/stroke-width="[^"]*"/g, 'stroke-width=".7"')}</g>` : `<g filter="url(#ink)" stroke="${INK}" fill="none" stroke-linecap="round">${s}</g>`;
}

// ---------- the whole plant ----------
const TOPICS = [2, 2, 3, 2, 2, 2, 3, 2, 2];
function cubic(p0, p1, p2, p3, n = 30) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
// state(i): {stem, leaves[q], tip} with values 'pencil' | 'ink' | 'colour' | 'bud' | 'flower'
function plant(stateOf, seed = 'pendulum-plate') {
  const rand = rng(seed), n = TOPICS.length, base = [320, 690];
  const stems = [], leaves = [], tops = [];
  const order = [...Array(n).keys()].sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2));
  const geo = TOPICS.map((q, i) => {
    const u = i / (n - 1), ang = (-152 + u * 124) * Math.PI / 180, mid = 1 - Math.abs(u - .5) * 1.5;
    const len = 230 + mid * 250 + rand() * 30, root = [base[0] + (u - .5) * 16, base[1]];
    const end = [root[0] + Math.cos(ang) * len * .9, root[1] + Math.sin(ang) * len * .92];
    const pts = cubic(root, [root[0] + Math.cos(ang) * 12, root[1] - len * .55], [end[0] - Math.cos(ang) * len * .22, end[1] - 40], end);
    return { pts, ang, end, q };
  });
  order.forEach(i => {
    const { pts, ang, end, q } = geo[i], st = stateOf(i);
    stems.push(stem(pts, 6.5, 2.2, st.stem, rand));
    for (let k = 0; k < q; k++) {
      const t = .32 + .55 * (q > 1 ? k / (q - 1) : .5), p = pts[Math.round((pts.length - 1) * t)], a2 = pts[Math.round((pts.length - 1) * t) + 1];
      const dir = Math.atan2(a2[1] - p[1], a2[0] - p[0]) * 57.3, side = (k + i) % 2 ? 1 : -1;
      leaves.push(leaf(p[0], p[1], dir + side * (48 + rand() * 18), 78 + rand() * 22, 24 + rand() * 6, st.leaves[k], rand));
    }
    const tipA = ang * 57.3 + 90;
    if (st.tip === 'flower') tops.push(flower(end[0], end[1] - 6, 36 + rand() * 10, rand() * 60, .5 + rand() * .5, 'colour', rand));
    else if (st.tip === 'bud') tops.push(bud(end[0], end[1], tipA, 1.3, 'colour'));
    else if (st.tip === 'pencil') tops.push(flower(end[0], end[1] - 6, 36 + rand() * 10, rand() * 60, .5 + rand() * .5, 'pencil', rand));
    else tops.push(bud(end[0], end[1], tipA, 1.1, 'ink'));
  });
  const anyLive = [...Array(n).keys()].some(i => stateOf(i).stem !== 'pencil');
  return roots(base[0], base[1], rand, anyLive ? 'ink' : 'pencil') + stems.join('') + leaves.join('') + tops.join('');
}
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${DEFS}${body}</svg>`;

// Fig. 1 — in bloom
fs.writeFileSync('plate/fig1.svg', svg(640, 840, plant(i => ({ stem: 'ink', leaves: Array(TOPICS[i]).fill('colour'), tip: 'flower' }))));
// Fig. 5 — after lecture 4: topics 0–3 open, answers [2,2,1,0]; the rest pencil
const answered = [2, 2, 1, 0];
fs.writeFileSync('plate/fig5.svg', svg(640, 840, plant(i => i >= 4 ? { stem: 'pencil', leaves: Array(TOPICS[i]).fill('pencil'), tip: 'pencil' } :
  { stem: 'ink', leaves: Array(TOPICS[i]).fill(0).map((_, k) => k < answered[i] ? 'colour' : 'ink'), tip: answered[i] === TOPICS[i] ? 'bud' : 'ink' })));
// Fig. 2 — the flower, enlarged
const r2 = rng('fig2');
fs.writeFileSync('plate/fig2.svg', svg(420, 420, flower(210, 210, 190, 0, 1, 'colour', r2)));
// Fig. 3 — a finished topic sets a bud
const r3 = rng('fig3');
fs.writeFileSync('plate/fig3.svg', svg(220, 300, stem(cubic([110, 300], [112, 240], [104, 170], [108, 92], 20), 5, 2.6, 'ink', r3) + leaf(110, 230, -40, 82, 24, 'colour', r3) + leaf(106, 175, -150, 70, 21, 'colour', r3) + bud(108, 92, 0, 1.9, 'colour')));
// Fig. 4 — an open question: the leaf is inked, waiting for its colour; beside it, an answered one
const r4 = rng('fig4');
fs.writeFileSync('plate/fig4.svg', svg(220, 300, stem(cubic([110, 300], [108, 240], [114, 170], [110, 100], 20), 5, 2.6, 'ink', r4) + leaf(112, 238, -35, 84, 25, 'colour', r4) + leaf(110, 168, -148, 84, 25, 'ink', r4) + bud(110, 100, 0, 1.4, 'ink')));

// paper
const R = rng('paper');
let paper = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1600" preserveAspectRatio="none"><defs><radialGradient id="v" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#6b4f22" stop-opacity=".22"/></radialGradient>
<filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .25  0 0 0 -.9 .62"/></filter>
<filter id="blot"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="1100" height="1600" fill="#efe5cc"/><rect width="1100" height="1600" filter="url(#fib)" opacity=".5"/>`;
for (let k = 0; k < 14; k++) paper += `<circle cx="${f(R() * 1100)}" cy="${f(R() * 1600)}" r="${f(6 + R() * 18)}" fill="#a87d3c" opacity="${f(.05 + R() * .08)}" filter="url(#blot)"/>`;
paper += `<rect width="1100" height="1600" fill="url(#v)"/><rect x="34" y="34" width="1032" height="1532" fill="none" stroke="#5a4a2c" stroke-width="1.2" opacity=".55"/><rect x="42" y="42" width="1016" height="1516" fill="none" stroke="#5a4a2c" stroke-width=".5" opacity=".45"/></svg>`;
fs.writeFileSync('plate/paper.svg', paper);
console.log('ok');
