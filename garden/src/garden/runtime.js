// ---------------- the living garden ----------------
const pal = (petal, petalLight, petalDeep, leafLight = '#a3ae6e', leafDark = '#617245') => ({ leafLight, leafDark, stem: '#8b9758', ochre: '#d1a33f', pistil: '#a3ad5c', petal, petalLight, petalDeep, bark: '#8b7258' });
const START = [
  { key: 'tree', name: 'Quadratum invarians', eq: 'ẋ = x² − y²,  ẏ = xy − 4', form: 'tree', flower: 'invariantSquare', leaf: 'elliptic', x: 330, y: 600, s: 0.7, C: pal('#e48f86', '#fbe2db', '#b85a52', '#a0ae6a', '#5d6e3d'), topics: [[0, 1], [2, 2], [3, 2], [5, 1], [6, 2], [7, 3], [8, 2]], done: [1, 2, 1, 0, 0, 0, 0] },
  { key: 'dand', name: 'Taraxacum terminale', eq: 'v̇ = −g − cv', form: 'shrub', flower: 'terminal', leaf: 'runcinate', leafL: 90, leafW: 16, R: 44, x: 1150, y: 560, s: 0.5, C: pal('#d8d3c4', '#f6f3ea', '#9a937f'), topics: [[0, 2], [1, 2], [2, 1], [3, 2], [5, 1], [7, 1]], done: [2, 2, 1, 2, 1, 0] },
  { key: 'pend', name: 'Pendulum simplex', eq: 'θ̈ = −sin θ', form: 'shrub', flower: 'pendulum', leaf: 'ovate', R: 40, x: 950, y: 650, s: 0.58, C: pal('#d9775b', '#f4cdb6', '#b2533c', '#a3ac70', '#6c7a45'), topics: [[0, 2], [2, 2], [3, 3], [4, 2], [5, 2], [6, 2], [7, 3], [8, 2], [9, 2]], done: [2, 2, 2, 1, 0, 0, 0, 0, 0] },
  { key: 'osc', name: 'Oscillans harmonica', eq: 'ẋ = y,  ẏ = −x', form: 'wild', flower: 'oscillator', leaf: 'heart', R: 80, leafL: 60, leafW: 24, rosetteL: 70, rosetteW: 30, x: 470, y: 820, s: 0.53, C: pal('#8f79c4', '#e4dcf4', '#5f4e96', '#a7b072', '#68784a'), topics: [[0, 2], [1, 2], [2, 1], [3, 2], [4, 2], [6, 3], [7, 1], [8, 2]], done: [2, 1, 1, 0, 0, 0, 0, 0] },
  { key: 'lv', name: 'Lotka volterrae', eq: 'ẋ = x(a − by),  ẏ = y(dx − c)', form: 'shrub', flower: 'predatorPrey', leaf: 'compound', leafL: 80, R: 42, x: 200, y: 885, s: 0.54, C: pal('#c0577e', '#f6d3df', '#8e3557', '#9fae6e', '#5f7146'), topics: [[0, 2], [2, 2], [3, 2], [4, 2], [7, 2], [9, 1]], done: [2, 1, 0, 0, 0, 0] },
  { key: 'log', name: 'Logistica capacitas', eq: 'ẋ = kx(c − x)', form: 'wild', flower: 'logistic', leaf: 'runcinate', R: 84, rosetteL: 110, rosetteW: 22, leafL: 70, leafW: 14, x: 905, y: 905, s: 0.5, C: pal('#7f9bd0', '#e3ecf8', '#4f6ea8', '#a9b46c', '#66773f'), topics: [[0, 3], [1, 3], [2, 2], [3, 2], [5, 1], [7, 1]], done: [3, 2, 1, 0, 0, 0] },
  { key: 'lily', name: 'Lilium gravitatis', eq: 'ẋ = v,  v̇ = −g', form: 'shrub', flower: 'freefall', leaf: 'linear', leafL: 90, leafW: 10, R: 44, x: 1470, y: 935, s: 0.5, C: pal('#e58a43', '#f9cfa0', '#b2531d'), topics: [[0, 2], [1, 2], [3, 2], [4, 2], [5, 1]], done: [2, 2, 2, 2, 1] }
];
const PLANTS = START.map(p => ({ ...p, done: [...p.done] }));
const $ = id => document.getElementById(id), sceneEl = $('scene'), inner = $('inner'), layer = $('plants'), fx = $('fx');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let S = 1;
const fit = () => { S = sceneEl.clientWidth / SW; inner.style.transform = `scale(${S})`; sceneEl.style.height = SH * S + 'px'; };
const sceneObs = new ResizeObserver(fit); sceneObs.observe(sceneEl);
const url = svg => URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
// Paint an SVG once into a canvas at the size it is shown; afterwards only the canvas moves.
const RES = () => Math.min(2, Math.max(.6, S * (window.devicePixelRatio || 1)));
async function raster(svg, w, h, layers = []) {
  const k = RES(), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const ctx = c.getContext('2d');
  for (const [src, op] of [[svg, 'source-over'], ...layers]) { const img = new Image(), u = url(src); img.src = u; try { await img.decode(); } catch (e) { await new Promise(r => { img.onload = r; img.onerror = r; }); } ctx.globalCompositeOperation = op; ctx.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); }
  c.style.width = w + 'px'; c.style.height = h + 'px'; return c;
}
async function paintBackdrop() {
  const bg = await raster(gardenSVG(), SW, SH, [[paperSVG(), 'multiply']]); bg.id = 'ground'; $('ground').replaceWith(bg);
  const sky = await raster(skySVG(), SW, 420); sky.id = 'sky'; $('sky').replaceWith(sky);
  const cl = document.querySelectorAll('.cloud'); for (let i = 0; i < cl.length; i++) { const c = await raster(cloudSVG(i), 300, 110); c.className = 'cloud'; c.setAttribute('style', cl[i].getAttribute('style')); c.style.height = 'auto'; cl[i].replaceWith(c); }
}
const baseY = pl => pl.form === 'tree' ? 780 : 700;
const toScene = (pl, p) => [pl.x + (p[0] - 320) * pl.s, pl.y + (p[1] - baseY(pl)) * pl.s];

// ---- plants ----
function place(pl) {
  const w = 640 * pl.s, h = 840 * pl.s, b = baseY(pl) * pl.s, e = pl.el;
  Object.assign(e.style, { left: pl.x - 320 * pl.s + 'px', top: pl.y - b + 'px', width: w + 'px', height: h + 'px', zIndex: Math.round(pl.y) });
  e.querySelector('.sway').style.transformOrigin = `${320 * pl.s}px ${b}px`;
  Object.assign(e.querySelector('.hit').style, { left: w * .22 + 'px', top: h * (pl.form === 'tree' ? .12 : .3) + 'px', width: w * .56 + 'px', height: b - h * (pl.form === 'tree' ? .12 : .3) + 'px' });
}
function swap(pl, ms = 600) {
  const r = plantSVG(pl, { roots: pl.lifted }); pl.anchors = r.anchors.map(a => toScene(pl, a)); pl.leafPos = r.leaves;
  const job = (pl.job || 0) + 1; pl.job = job;
  return raster(r.svg, 640 * pl.s, 840 * pl.s).then(c => new Promise(res => {
    if (pl.job !== job) return res();
    c.className = 'pimg'; c.style.opacity = ms ? 0 : 1; pl.imgs.append(c);
    requestAnimationFrame(() => { c.style.transition = `opacity ${ms}ms ease`; c.style.opacity = 1; });
    setTimeout(() => { [...pl.imgs.children].forEach(o => { if (o !== c) o.remove(); }); res(); }, ms + 40);
  }));
}
function mount(pl) {
  pl.el = document.createElement('div'); pl.el.className = 'plant';
  pl.el.innerHTML = `<div class="sway"><div class="imgs"></div></div><button class="hit" type="button" aria-label="${pl.name}: open plant card, or drag to replant"></button>`;
  layer.append(pl.el); pl.imgs = pl.el.querySelector('.imgs'); pl.swayEl = pl.el.querySelector('.sway'); pl.phase = Math.random() * 6; place(pl); swap(pl, 0); bindDrag(pl);
}

// ---- HUD, card, toasts ----
function hud() {
  $('lecture').textContent = G.lecture >= 10 ? 'End of semester: every topic taught' : `After lecture ${G.lecture}: ${TOPICS[G.lecture - 1]}`;
  $('coins').textContent = G.coins; $('next').disabled = G.lecture >= 10;
}
let toastT;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3600); }
let open = null;
const leafIcon = st => `<svg viewBox="0 0 30 16" width="26" height="14" aria-hidden="true"><path d="M2 8Q14 0 28 8Q14 16 2 8Z" fill="${st === 'colour' ? '#8c9a5c' : 'none'}" stroke="${st === 'pencil' ? '#b3ada0' : INK}" stroke-width="1.2" ${st === 'pencil' ? 'stroke-dasharray="2 2"' : ''}/></svg>`;
function openCard(pl) {
  open = pl; const c = $('card'), ad = allDone(pl);
  const rows = pl.topics.map(([ci, q], i) => { const s = stateOf(pl, i), st = s.locked ? 'pencil' : s.full ? 'colour' : 'ink'; return `<li class="${st}">${leafIcon(st)}<span>${TOPICS[ci]}</span><em>${s.locked ? `after lecture ${ci + 1}` : s.full ? 'complete' : `${s.d} of ${q}`}</em></li>`; }).join('');
  const can = pl.topics.some((t, i) => { const s = stateOf(pl, i); return !s.locked && s.d < s.q; });
  c.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><h2>${pl.name}</h2><p class="eq">${pl.eq}</p><ul>${rows}</ul><button class="go" type="button" ${can ? '' : 'disabled'}>${can ? 'Answer a real question' : ad ? 'In bloom' : 'Nothing open until the next lecture'}</button><p class="note">Demo: answering is simulated as correct.</p>`;
  c.hidden = false; c.querySelector('.x').onclick = closeCard; c.querySelector('.go').onclick = () => answer(pl);
}
function closeCard() { $('card').hidden = true; open = null; }
function splash(pl, p, col) {
  if (!p) return; const [x, y] = toScene(pl, p), d = document.createElement('div'); d.className = 'splash';
  Object.assign(d.style, { left: x + 'px', top: y + 'px', background: `radial-gradient(circle, ${col} 0, ${col}aa 40%, transparent 70%)` }); inner.append(d); setTimeout(() => d.remove(), 1300);
}
async function answer(pl) {
  const i = pl.topics.findIndex((t, j) => { const s = stateOf(pl, j); return !s.locked && s.d < s.q; }); if (i < 0) return;
  const p = pl.leafPos[i + ':' + pl.done[i]]; pl.done[i]++; splash(pl, p, pl.C.leafLight); await swap(pl, 900);
  G.coins++; hud(); const ci = pl.topics[i][0];
  if (allDone(pl)) toast(`${pl.name} is in bloom.`); else if (stateOf(pl, i).full) toast(`${TOPICS[ci]} is complete on this plant: the stem sets a bud.`); else toast('Correct: the leaf takes its colour. +1 coin');
  if (open === pl) openCard(pl);
}
async function nextLecture() {
  if (G.lecture >= 10) return; G.lecture++; hud(); closeCard();
  toast(`Lecture ${G.lecture}: ${TOPICS[G.lecture - 1]}. Its pencil sketches are inked in.`);
  for (const pl of PLANTS) { await new Promise(r => setTimeout(r, 120)); swap(pl, 1300); }
}
async function endSemester() {
  G.lecture = 10; PLANTS.forEach(pl => pl.done = pl.topics.map(t => t[1])); hud(); closeCard();
  toast('End of semester: everything learned is in flower.');
  for (const pl of PLANTS) { await new Promise(r => setTimeout(r, 220)); swap(pl, 1600); }
}
function restart() { G.lecture = 6; G.coins = 3; PLANTS.forEach((pl, i) => Object.assign(pl, { done: [...START[i].done], x: START[i].x, y: START[i].y })); PLANTS.forEach(pl => { place(pl); swap(pl, 800); }); hud(); closeCard(); }
$('next').onclick = nextLecture; $('end').onclick = endSemester; $('reset').onclick = restart;

// ---- replanting: drag a plant; its roots show while it is lifted ----
const POND = [1330, 760, 190, 74];
function bindDrag(pl) {
  const hit = pl.el.querySelector('.hit'); let d = null, justDragged = false;
  hit.addEventListener('pointerdown', e => { d = { sx: e.clientX, sy: e.clientY, ox: pl.x, oy: pl.y, moved: false }; hit.setPointerCapture(e.pointerId); });
  hit.addEventListener('pointermove', e => {
    if (!d) return; const dx = (e.clientX - d.sx) / S, dy = (e.clientY - d.sy) / S;
    if (!d.moved) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 7) return; d.moved = true; pl.lifted = true; pl.el.classList.add('lifted'); closeCard(); swap(pl, 180); }
    pl.x = Math.min(SW - 60, Math.max(60, d.ox + dx)); pl.y = Math.min(SH - 8, Math.max(WALL[1] + 70, d.oy + dy)); place(pl);
  });
  const end = () => {
    if (!d) return; const was = d.moved; d = null; if (!was) return; justDragged = true; setTimeout(() => justDragged = false, 50);
    const ex = (pl.x - POND[0]) / POND[2], ey = (pl.y - POND[1]) / POND[3], r = Math.hypot(ex, ey); if (r < 1) { pl.x = POND[0] + ex / r * POND[2] * 1.05; pl.y = POND[1] + ey / r * POND[3] * 1.05; }
    pl.lifted = false; pl.el.classList.remove('lifted'); place(pl); swap(pl, 300); toast(`${pl.name} replanted.`);
  };
  hit.addEventListener('pointerup', end); hit.addEventListener('pointercancel', end);
  hit.addEventListener('click', () => { if (!justDragged) openCard(pl); });
}

// ---- life: wind, butterflies, bees, seeds, petals ----
fx.innerHTML = `<g id="ripples">${[0, 1, 2].map(k => `<ellipse cx="${1270 + k * 60}" cy="${748 + k * 10}" rx="6" ry="2" fill="none" stroke="#f4f7f2" stroke-width="1"><animate attributeName="rx" values="4;34" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/><animate attributeName="ry" values="1.5;11" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`;
const mk = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; fx.append(g); return g; };
const BF = [['#e39a3b', '#f3c36b'], ['#7ea6d6', '#c3d7ee'], ['#efdc78', '#f8efbe']].map(([a, b]) => ({ g: mk(butterflySVG(a, b)), p: [200 + Math.random() * 1200, 450 + Math.random() * 300], v: [0, 0], t: null, land: 0, ph: Math.random() * 6 }));
const BEES = [0, 1].map(() => ({ g: mk(beeSVG()), p: [800, 600], v: [0, 0], t: null, land: 0, ph: Math.random() * 6 }));
const flowerSpots = () => [...PLANTS.flatMap(pl => pl.anchors || []), ...[0, 1, 2, 3, 4, 5].map(k => [1050 + k * 40, 330 + (k % 3) * 18])];
const pick = (c, flowers) => { const fl = flowerSpots(); c.t = flowers && fl.length && Math.random() < .8 ? fl[Math.floor(Math.random() * fl.length)] : [100 + Math.random() * 1400, 430 + Math.random() * 500]; };
let parts = [], wind = 0, gustAt = 6, last = performance.now() / 1000;
function emitSeed(x, y) { parts.push({ kind: 'seed', g: mk(seedSVG()), p: [x, y], v: [0, -8], age: 0, life: 14 + Math.random() * 6, ph: Math.random() * 6 }); }
function emitPetal(x, y, c) { parts.push({ kind: 'petal', g: mk(petalSVG(c)), p: [x, y], v: [0, 18], age: 0, life: 9, ph: Math.random() * 6 }); }
let anim = false;
function frame(now) {
  if (!anim) return;
  const t = now / 1000, dt = Math.min(.05, t - last); last = t;
  if (t > gustAt) gustAt = t + 10 + Math.random() * 10;
  const gs = gustAt - t, gust = gs > 0 && gs < 4 ? Math.sin((4 - gs) / 4 * Math.PI) : 0; wind = .35 + 1.5 * gust;
  for (const pl of PLANTS) { if (!pl.swayEl) continue; const k = pl.form === 'tree' ? .45 : pl.form === 'wild' ? 1.3 : 1; const a = reduce ? 0 : k * (Math.sin(t * 1.1 + pl.phase) * .9 + wind * 1.4 * Math.sin(t * 2.3 + pl.phase * 1.7)); pl.swayEl.style.transform = `rotate(${a.toFixed(3)}deg)`; }
  if (!reduce) {
    for (const [list, speed, flap] of [[BF, 70, 16], [BEES, 140, 60]]) for (const c of list) {
      if (!c.t) pick(c, true);
      const dx = c.t[0] - c.p[0], dy = c.t[1] - c.p[1], dist = Math.hypot(dx, dy);
      if (c.land > 0) { c.land -= dt; if (c.land <= 0) pick(c, true); }
      else if (dist < 8) { c.land = list === BF ? 2 + Math.random() * 4 : .6 + Math.random(); }
      else { const ws = Math.sin(t * 2 + c.ph) * .9, des = [dx / dist * speed + Math.cos(t * 3 + c.ph) * speed * .5 + wind * 20, dy / dist * speed + ws * speed * .5]; c.v[0] += (des[0] - c.v[0]) * dt * 2.2; c.v[1] += (des[1] - c.v[1]) * dt * 2.2; c.p[0] += c.v[0] * dt; c.p[1] += c.v[1] * dt; }
      const s = c.land > 0 ? .55 + .2 * Math.sin(t * 2.5 + c.ph) : .2 + .8 * Math.abs(Math.sin(t * flap + c.ph)), ang = c.land > 0 ? -10 : Math.atan2(c.v[1], c.v[0]) * 57.3 + 90;
      c.g.setAttribute('transform', `translate(${c.p[0].toFixed(1)} ${c.p[1].toFixed(1)}) rotate(${ang.toFixed(1)})`);
      c.g.querySelectorAll(list === BF ? '.wl,.wr' : '.bw').forEach(w => w.setAttribute('transform', `scale(${list === BF ? s.toFixed(3) : 1} ${list === BF ? 1 : s.toFixed(3)})`));
    }
    if (Math.random() < dt * (.5 + wind)) emitSeed(80 + Math.random() * 1440, WALL[1] + 16);
    const dand = PLANTS.find(p => p.key === 'dand'); if (dand && dand.anchors && dand.anchors.length && Math.random() < dt * (1 + 2 * wind)) { const a = dand.anchors[Math.floor(Math.random() * dand.anchors.length)]; emitSeed(a[0], a[1]); }
    if (Math.random() < dt * .4) emitPetal(1050 + Math.random() * 200, 320 + Math.random() * 60, '#e8aab5');
    const tree = PLANTS.find(p => p.key === 'tree'); if (tree && tree.anchors && tree.anchors.length && Math.random() < dt * (.8 + wind)) { const a = tree.anchors[Math.floor(Math.random() * tree.anchors.length)]; emitPetal(a[0], a[1], '#f1b9b0'); }
    parts = parts.filter(q => {
      q.age += dt; if (q.age > q.life || q.p[0] > SW + 20 || q.p[1] > SH + 10) { q.g.remove(); return false; }
      if (q.kind === 'seed') { q.p[0] += (14 + wind * 55) * dt; q.p[1] += (-6 + Math.sin(t * 1.4 + q.ph) * 14) * dt; }
      else { q.p[0] += (Math.sin(t * 2 + q.ph) * 22 + wind * 30) * dt; q.p[1] += 26 * dt; }
      const o = Math.min(1, q.age * 2, (q.life - q.age) / 2);
      q.g.setAttribute('transform', `translate(${q.p[0].toFixed(1)} ${q.p[1].toFixed(1)}) rotate(${((q.kind === 'seed' ? Math.sin(t + q.ph) * 15 : t * 120 + q.ph * 40) % 360).toFixed(1)})`); q.g.setAttribute('opacity', o.toFixed(2));
      return true;
    });
  }
  requestAnimationFrame(frame);
}
// Still by default: nothing moves and nothing runs between clicks. "Animate" brings the garden to life.
function rest() {
  const fl = flowerSpots();
  BF.forEach((c, i) => { const p = fl[(i * 3 + 1) % fl.length]; c.p = [p[0], p[1]]; c.t = null; c.g.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${-10 + i * 12})`); c.g.querySelectorAll('.wl,.wr').forEach(w => w.setAttribute('transform', 'scale(.6 1)')); });
  BEES.forEach(c => c.g.setAttribute('display', 'none'));
  parts.forEach(q => q.g.remove()); parts = [];
  PLANTS.forEach(pl => { if (pl.swayEl) pl.swayEl.style.transform = ''; });
}
function setAnim(on) {
  anim = on; const b = $('anim'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Pause' : 'Animate';
  sceneEl.classList.toggle('still', !on); on ? fx.unpauseAnimations() : fx.pauseAnimations();
  if (on) { BEES.forEach(c => c.g.removeAttribute('display')); last = performance.now() / 1000; requestAnimationFrame(frame); } else rest();
}
$('anim').onclick = () => setAnim(!anim);
hud(); paintBackdrop().then(() => { for (const pl of PLANTS) mount(pl); setAnim(false); });
