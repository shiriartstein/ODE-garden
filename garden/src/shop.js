// ---------------- the seed store: a shop with wooden shelves ----------------
// Each shelf holds one kind of seed; each seed is a paper packet with its flower painted on the front.
// Pictures are painted once into canvases (textures become CSS backgrounds), like the garden.
const SHOP_K = () => Math.min(2, window.devicePixelRatio || 1);
const SHELF_INFO = { simple: 'wildflowers · 1 coin', other: 'shrubs · 2 coins', variations: 'shrubs · 2 coins', exam: 'trees · 4 coins', mystery: 'wildflowers · 1 coin', mine: 'you choose A · 2 coins for 2 × 2, 3 coins for 3 × 3' };

function grainSVG(L, T, key, base, dark, opts = {}) {
  // wood seen along its length L (grain runs along x), thickness T
  const r = rng(key), boards = opts.boards || 1; let s = `<rect width="${L}" height="${T}" fill="${base}"/><rect width="${L}" height="${T}" fill="${base}" filter="url(#wash)"/>`;
  const bw = T / boards;
  for (let b = 0; b < boards; b++) {
    const y0 = b * bw, tone = mix(base, b % 2 ? dark : '#f2dcb4', .06 + r() * .1);
    s += `<rect y="${f(y0)}" width="${L}" height="${f(bw)}" fill="${tone}" opacity=".7" filter="url(#wash)"/>`;
    const n = Math.max(3, Math.round(bw / 5));
    for (let k = 0; k < n; k++) {
      let y = y0 + (k + .3 + r() * .4) * bw / n, d = `M-10 ${f(y)}`; const amp = 1 + r() * 3, ph = r() * 6;
      for (let x = 0; x <= L + 20; x += 40) d += `L${x} ${f(y + Math.sin(x / (90 + r() * 30) + ph) * amp)}`;
      s += `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${f(.5 + r() * 1.1)}" opacity="${f(.18 + r() * .3)}"/>`;
    }
    for (let k = 0; k < L / 500; k++) { // a knot or two
      const x = r() * L, y = y0 + bw * (.25 + r() * .5);
      for (let j = 1; j <= 3; j++) s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(j * 5 + 4)}" ry="${f(j * 1.6 + 1)}" fill="none" stroke="${dark}" stroke-width=".8" opacity="${f(.5 - j * .1)}"/>`;
    }
    if (b) s += `<path d="M0 ${f(y0)}H${L}" stroke="#2a1a0c" stroke-width="1.6" opacity=".55"/>`;
  }
  return s;
}
function woodSVG(w, h, key, base, dark, opts = {}) {
  const vertical = !!opts.vertical, L = vertical ? h : w, T = vertical ? w : h;
  const body = grainSVG(L, T, key, base, dark, opts);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${DEFS2}${vertical ? `<g transform="translate(${w} 0) rotate(90)">${body}</g>` : body}${opts.extra || ''}</svg>`;
}
const plankSVG = () => woodSVG(1200, 44, 'plank', '#a8774a', '#5b3a1e', { extra: `<rect width="1200" height="11" fill="#e8c99a" opacity=".35"/><path d="M0 11H1200" stroke="#3a2412" stroke-width="1.2" opacity=".6"/><rect y="38" width="1200" height="6" fill="#2a1a0c" opacity=".28"/>` });
const backSVG = () => woodSVG(1200, 1400, 'back', '#7a5534', '#3e2814', { vertical: true, boards: 9 });
const postSVG = () => woodSVG(40, 1400, 'post', '#8e6139', '#47290f', { vertical: true, extra: `<rect width="6" height="1400" fill="#f0d3a4" opacity=".25"/><rect x="33" width="7" height="1400" fill="#1d1208" opacity=".35"/>` });
const crownSVG = () => woodSVG(1200, 54, 'crown', '#8e6139', '#47290f', { extra: `<rect y="0" width="1200" height="9" fill="#f0d3a4" opacity=".3"/><path d="M0 30H1200M0 36H1200" stroke="#2a1a0c" stroke-width="1" opacity=".5"/><rect y="46" width="1200" height="8" fill="#1d1208" opacity=".4"/>` });
const counterSVG = () => woodSVG(1200, 150, 'counter', '#94663c', '#4b2c12', { boards: 4, extra: `<rect width="1200" height="16" fill="#f0d3a4" opacity=".3"/><path d="M0 16H1200" stroke="#2a1a0c" stroke-width="1.4" opacity=".6"/>` });
function wallSVG() {
  const r = rng('wall'); let s = `<rect width="1600" height="1000" fill="#e6dbc0"/>`;
  for (let k = 0; k < 26; k++) s += `<ellipse cx="${f(r() * 1600)}" cy="${f(r() * 1000)}" rx="${f(120 + r() * 260)}" ry="${f(60 + r() * 140)}" fill="${r() < .5 ? '#d8c9a4' : '#efe6d0'}" opacity="${f(.25 + r() * .3)}" filter="url(#wash)"/>`;
  s += `<rect y="0" width="1600" height="1000" fill="url(#wv)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="none">${DEFS2}<radialGradient id="wv" cx=".5" cy=".35" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#4a3418" stop-opacity=".25"/></radialGradient>${s}</svg>`;
}
function signSVG() {
  let chain = x => { let s = ''; for (let y = 4; y < 58; y += 11) s += `<ellipse cx="${x}" cy="${y}" rx="${y % 22 < 11 ? 3.2 : 1.4}" ry="6" fill="none" stroke="#3a3328" stroke-width="1.8"/>`; return s; };
  const body = grainSVG(520, 104, 'sign', '#5e3f24', '#2a1a0a');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170">${DEFS2}${chain(96)}${chain(464)}<g transform="translate(20 58)"><clipPath id="sc"><rect width="520" height="104" rx="14"/></clipPath><g clip-path="url(#sc)">${body}</g><rect x="0" y="0" width="520" height="104" rx="14" fill="none" stroke="#24160a" stroke-width="2" filter="url(#ink)"/><rect x="10" y="10" width="500" height="84" rx="9" fill="none" stroke="#d2ad57" stroke-width="2" opacity=".85"/><rect x="15" y="15" width="490" height="74" rx="6" fill="none" stroke="#d2ad57" stroke-width=".8" opacity=".7"/></g><circle cx="96" cy="66" r="4" fill="#3a3328"/><circle cx="464" cy="66" r="4" fill="#3a3328"/></svg>`;
}

// the front of a seed packet; exam packets are a little larger
const PACKET = { wild: [150, 210], shrub: [150, 210], tree: [164, 228] };
// a mystery packet: plain brown paper tied with string, nothing printed on it
function mysteryPacketSVG(sd) {
  const [W, H] = PACKET[sd.form], r = rng(sd.id + 'packet'), j = () => f((r() - .5) * 1.6), paper = '#c8a676';
  const body = `M4 ${18 + +j()} L${W / 2} ${17 + +j()} L${W - 4} ${18 + +j()} L${W - 4 + +j()} ${H - 4} L${W / 2} ${H - 3 + +j()} L${4 + +j()} ${H - 4}Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${DEFS2}
  <path d="M8 6 L${W - 8} 6 L${W - 4} 19 L4 19Z" fill="${mix(paper, '#5a3e1c', .3)}" stroke="${INK}" stroke-width=".7" filter="url(#ink)"/>
  <path d="${body}" fill="${paper}" filter="url(#wash)"/><path d="${body}" fill="none" stroke="${INK}" stroke-width=".8" filter="url(#ink)"/>
  <path d="M5 20H${W - 5}" stroke="#5a3e1c" stroke-width=".8" opacity=".5"/>
  <rect x="11" y="27" width="${W - 22}" height="${H - 37}" fill="none" stroke="#5a3e1c" stroke-width=".9" stroke-dasharray="4 3" opacity=".6"/>
  <path d="M${W * .5} 19V${H - 4}" stroke="#efe3c6" stroke-width="2.2" opacity=".9"/><path d="M4 ${H * .62}H${W - 4}" stroke="#efe3c6" stroke-width="2.2" opacity=".9"/>
  <circle cx="${W * .5}" cy="${H * .62}" r="5" fill="none" stroke="#efe3c6" stroke-width="2"/>
  ${[...Array(40)].map(() => `<circle cx="${f(8 + r() * (W - 16))}" cy="${f(22 + r() * (H - 30))}" r="${f(.4 + r() * .8)}" fill="#6b4c26" opacity=".35"/>`).join('')}</svg>`;
}
function packetSVG(sd) {
  if (sd.mystery) return mysteryPacketSVG(sd);
  const [W, H] = PACKET[sd.form], C = sd.C, r = rng(sd.id + 'packet');
  const paper = mix('#f4ead0', C.petalLight, .32), j = () => f((r() - .5) * 1.6);
  const cx = W / 2, cy = H * .47, rx = W * .33, ry = H * .225;
  const body = `M4 ${18 + +j()} L${W / 2} ${17 + +j()} L${W - 4} ${18 + +j()} L${W - 4 + +j()} ${H - 4} L${W / 2} ${H - 3 + +j()} L${4 + +j()} ${H - 4}Z`;
  const leafP = (x, y, a, s, c) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${s})" d="M0 0C6 -8 18 -10 28 -4C18 2 8 4 0 0Z" fill="${c}" stroke="${INK}" stroke-width=".5" filter="url(#wash)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${DEFS2}
  <path d="M8 6 L${W - 8} 6 L${W - 4} 19 L4 19Z" fill="${mix(paper, '#a88d60', .35)}" stroke="${INK}" stroke-width=".7" filter="url(#ink)"/>
  <path d="${body}" fill="${paper}" filter="url(#wash)"/><path d="${body}" fill="none" stroke="${INK}" stroke-width=".8" filter="url(#ink)"/>
  <path d="M5 20H${W - 5}" stroke="#7a6542" stroke-width=".8" opacity=".5"/>
  <rect x="11" y="27" width="${W - 22}" height="${H - 37}" fill="none" stroke="${C.petalDeep}" stroke-width="1" opacity=".75"/>
  <rect x="14.5" y="30.5" width="${W - 29}" height="${H - 44}" fill="none" stroke="${C.petalDeep}" stroke-width=".45" opacity=".6"/>
  <ellipse cx="${cx}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${mix(paper, C.petalLight, .7)}" filter="url(#wash)"/>
  <ellipse cx="${cx}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${INK}" stroke-width=".6" opacity=".7" filter="url(#ink)"/>
  ${leafP(cx - rx * .55, cy + ry * .86, 160, .95, C.leafLight)}${leafP(cx + rx * .55, cy + ry * .86, 20, .95, C.leafDark)}
  <g transform="translate(${cx} ${f(cy - 2)})">${FLOWERS[sd.flower](rx * .86, C, rng(sd.id + 'thumb'))}</g>
  <path d="M${W - 30} ${H - 5}L${W - 5} ${H - 30}" stroke="#7a6542" stroke-width=".5" opacity=".35"/></svg>`;
}

const shopCache = {};
async function shopTex(name, fn, w, h, fmt = 'image/png') {
  if (!shopCache[name]) shopCache[name] = raster(fn(), w, h, [], SHOP_K()).then(c => c.toDataURL(fmt, .9));
  return shopCache[name];
}
async function packetCanvas(sd) {
  const [W, H] = PACKET[sd.form];
  if (!shopCache['pk' + sd.id]) shopCache['pk' + sd.id] = raster(packetSVG(sd), W, H, [], SHOP_K());
  return cloneCanvas(await shopCache['pk' + sd.id]);
}

const seedQs = sd => Object.values(sd.topics).reduce((a, t) => a + t.questions.length, 0);
const coins = n => `${n} ${n === 1 ? 'coin' : 'coins'}`;
function packetHTML(sd, i) {
  const owned = ST.plants.some(p => p.seed === sd.id), bagged = ST.bag.includes(sd.id), poor = ST.coins < sd.price;
  const [W, H] = PACKET[sd.form], tilt = ((rng(sd.id + 'tilt')() - .5) * 4).toFixed(1);
  const stamp = owned && sd.mystery && solved(sd) ? '<span class="stamp">Solved</span>' : owned ? '<span class="stamp">Planted</span>' : bagged ? '<span class="stamp">In your bag</span>' : '';
  const label = owned ? 'already in your garden' : bagged ? 'in your bag' : `${coins(sd.price)}${poor ? ', not enough coins yet' : ''}`;
  return `<div class="slot" style="--w:${W}px;--h:${H}px;--tilt:${tilt}deg">
    <button class="pk" type="button" data-seed="${sd.id}" aria-label="${esc(nameOf(sd))}, ${esc(sd.mystery && !solved(sd) ? 'equation hidden' : sd.eq)}: ${label}">
      <span class="art" data-art="${sd.id}"></span>
      ${sd.mystery && !solved(sd) ? `<span class="pk-latin">Mystery No. ${sd.mystery}</span><span class="pk-q" aria-hidden="true">?</span><span class="pk-foot"><span class="pk-eq">Equation hidden</span></span>` : `<span class="pk-latin${sd.latin.length > 18 ? ' sm' : ''}">${esc(sd.latin)}</span>
      <span class="pk-foot"><span class="pk-eq${sd.eq.length > 19 ? ' sm' : ''}">${sd.eq.split(', ').map(p => `<span class="nw">${mx(p)}</span>`).join(', ')}</span></span>`}
      ${sd.shelf === 'exam' ? '<span class="seal">Exam</span>' : ''}${stamp}
    </button>
    <span class="ptag${poor && !owned && !bagged ? ' poor' : ''}" aria-hidden="true">${owned || bagged ? '✓' : coinSVG + sd.price}</span>
  </div>`;
}
// three shelves; on each, three packets face out in the middle and the rest stand turned to the side
const SHELF_GROUPS = [
  ['course', 'Course seeds', ['simple', 'other', 'variations'], 'wildflowers 1 coin · shrubs 2 coins'],
  ['exam', 'From exams', ['exam'], 'trees · 4 coins'],
  ['special', 'Mysteries and your own', ['mystery', 'mine'], 'mysteries 1 coin · your own linear seeds 2 or 3 coins']];
const shelfAt = {}; // which packet is in the middle of each shelf, kept while the page is open
function shelfList(cats) {
  const out = [];
  for (const c of cats) { if (c === 'mine') out.push(DESIGNER_ID + 2, DESIGNER_ID + 3); out.push(...SEEDS.filter(s => s.shelf === c)); }
  return out;
}
function shopHTML() {
  const shelves = SHELF_GROUPS.map(([key, name, cats, info]) => {
    const list = shelfList(cats); if (!list.length) return '';
    return `<section class="shelf turn" data-shelf="${key}" aria-label="${name}">
      <div class="track">${list.map((x, i) => isDesigner(x) ? designerPacketHTML(+x.slice(-1)) : packetHTML(x, i)).join('')}</div>
      <button class="nav prev" type="button" aria-label="${name}: earlier packets">‹</button><button class="nav next" type="button" aria-label="${name}: later packets">›</button>
      <div class="plank"><span class="plate"><b>${name}</b><span class="info"> · ${info}</span></span></div></section>`;
  }).join('');
  const bag = ST.bag.length
    ? `<div class="bagrow">${ST.bag.map(id => `<div class="bagged"><span class="art small" data-art="${id}"></span><button class="btn main" type="button" data-plant="${id}">Plant <i>${esc(nameOf(SEED(id)))}</i></button></div>`).join('')}</div>`
    : `<p class="slip">Click a packet to read its back. Seeds you buy go straight to your garden to be planted.</p>`;
  return `<div class="sign"><span>The Seed Store</span></div>
  <p class="shoplede">Every packet is an equation from the course. Real questions in your garden earn the coins.</p>
  <div class="cabinet"><div class="crown"></div>${shelves}</div>
  <div class="counter"><div class="ctop"></div><div class="cfront"><h2>Your bag</h2>${bag}</div></div>
  <p class="shopback"><button class="btn" type="button" data-leave>Back to my garden</button></p>`;
}

function layoutShelf(sec) {
  const track = sec.querySelector('.track'), slots = [...track.children], n = slots.length; if (!n) return;
  const zoom = matchMedia('(max-width:640px)').matches ? .78 : 1, W = track.clientWidth;
  const ws = slots.map(el => parseFloat(el.style.getPropertyValue('--w')) * zoom), hs = slots.map(el => parseFloat(el.style.getPropertyValue('--h')) * zoom);
  const flatN = W < 600 ? 1 : 3, half = (flatN - 1) / 2, wMax = Math.max(...ws), stepFlat = wMax + 26 * zoom, stepSide = 34 * zoom;
  const lo = Math.min(half, (n - 1) / 2), hi = Math.max(n - 1 - half, (n - 1) / 2);
  let c = shelfAt[sec.dataset.shelf] ?? Math.floor((n - 1) / 2); c = Math.round(Math.max(lo, Math.min(hi, c))); shelfAt[sec.dataset.shelf] = c;
  track.style.height = Math.max(...hs) + 'px';
  const edge = half * stepFlat + wMax / 2 + 10 * zoom;
  slots.forEach((el, i) => {
    const d = i - c, a = Math.abs(d), sg = Math.sign(d), flat = a <= half + 1e-9;
    let x, tf;
    // CSS zoom (phones) also scales a transform, so positions are given in unzoomed pixels
    if (flat) { x = d * stepFlat; tf = `translateX(${x / zoom}px)`; }
    else { const k = a - half; x = sg * (edge + ws[i] * .22 + (k - 1) * stepSide); tf = `translateX(${x / zoom}px) rotateY(${-sg * 66}deg)`; }
    const hidden = !flat && Math.abs(x) + ws[i] * .2 > W / 2;
    el.style.marginLeft = -ws[i] / zoom / 2 + 'px';
    el.style.transform = tf; el.style.zIndex = flat ? 200 : 100 - Math.round(a);
    el.classList.toggle('flat', flat); el.classList.toggle('gone', hidden);
    const b = el.querySelector('button'); b.tabIndex = hidden ? -1 : 0;
  });
  sec.querySelector('.prev').disabled = c <= lo; sec.querySelector('.next').disabled = c >= hi;
}
function moveShelf(sec, to) { shelfAt[sec.dataset.shelf] = to; layoutShelf(sec); }
const relayoutShelves = () => { if (shopOpen) $('shop').querySelectorAll('.shelf.turn').forEach(layoutShelf); };
addEventListener('resize', relayoutShelves);
let shopOpen = false;
async function openStore() {
  const shop = $('shop'); shopOpen = true; closeCard();
  shop.innerHTML = shopHTML(); shop.hidden = false; document.body.classList.add('in-shop');
  document.querySelector('header h1').textContent = 'The seed store'; $('storebtn').textContent = 'Back to my garden';
  window.scrollTo(0, 0);
  shop.querySelectorAll('.shelf.turn').forEach(sec => {
    const slots = [...sec.querySelector('.track').children], step = () => matchMedia('(max-width:640px)').matches || sec.clientWidth < 600 ? 1 : 3;
    slots.forEach((el, i) => el.querySelector('button').onclick = () => {
      if (!el.classList.contains('flat')) return moveShelf(sec, i);
      const b = el.querySelector('button'); b.dataset.design ? openDesigner(+b.dataset.design) : openPacket(b.dataset.seed);
    });
    sec.querySelector('.prev').onclick = () => moveShelf(sec, shelfAt[sec.dataset.shelf] - step());
    sec.querySelector('.next').onclick = () => moveShelf(sec, shelfAt[sec.dataset.shelf] + step());
    layoutShelf(sec);
  });
  shop.querySelectorAll('[data-plant]').forEach(b => b.onclick = () => { closeStore(); startPlanting(b.dataset.plant); });
  shop.querySelector('[data-leave]').onclick = closeStore;
  // paint: textures first (they set the mood), then every packet
  const [wall, plank, back, post, crown, counter, sign] = await Promise.all([
    shopTex('wall', wallSVG, 1600, 1000, 'image/jpeg'), shopTex('plank', plankSVG, 1200, 44), shopTex('back', backSVG, 1200, 1400, 'image/jpeg'),
    shopTex('post', postSVG, 40, 1400), shopTex('crown', crownSVG, 1200, 54), shopTex('counter', counterSVG, 1200, 150, 'image/jpeg'), shopTex('sign', signSVG, 560, 170)]);
  const st = shop.style;
  st.setProperty('--wall', `url(${wall})`); st.setProperty('--plank', `url(${plank})`); st.setProperty('--back', `url(${back})`);
  st.setProperty('--post', `url(${post})`); st.setProperty('--crown', `url(${crown})`); st.setProperty('--counter', `url(${counter})`); st.setProperty('--sign', `url(${sign})`);
  shop.classList.add('painted');
  // the packets in view first, then the rest
  const arts = [...shop.querySelectorAll('[data-art]')].sort((a, b) => (a.closest('.gone') ? 1 : 0) - (b.closest('.gone') ? 1 : 0));
  for (const el of arts) { if (!shopOpen) return; const id = el.dataset.art;
    if (isDesigner(id)) { const n = +id.slice(-1), key = 'designer' + n; el.replaceChildren(cloneCanvas(await (shopCache[key] = shopCache[key] || raster(designerPacketSVG(n), ...PACKET[n === 2 ? 'shrub' : 'tree'], [], SHOP_K())))); }
    else el.replaceChildren(await packetCanvas(SEED(id))); }
}
function closeStore() {
  if (!shopOpen) return; shopOpen = false;
  if ($('packet').open) $('packet').close();
  $('shop').hidden = true; document.body.classList.remove('in-shop');
  document.querySelector('header h1').textContent = 'My garden'; $('storebtn').textContent = 'Seed store';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && shopOpen && !document.querySelector('dialog[open]')) closeStore(); });

// the back of the packet: what the seed is, how it grows, and the price
async function openPacket(id) {
  const sd = SEED(id), d = $('packet'), L = lectureNow();
  const owned = ST.plants.some(p => p.seed === id), bagged = ST.bag.includes(id), poor = ST.coins < sd.price;
  const ks = topicKeys(sd), openNow = ks.filter(ci => ci < L), qNow = openNow.reduce((a, ci) => a + questionsOf(sd, ci).length, 0);
  const later = ks.filter(ci => ci >= L);
  const action = owned ? `<p class="have">This seed is already growing in your garden.</p>`
    : bagged ? `<button class="btn main" type="button" data-plant>Plant it now</button>`
    : poor ? `<p class="have">You need ${coins(sd.price - ST.coins)} more. Answer real questions in your garden to earn them.</p><button class="btn" type="button" disabled>Buy · ${coins(sd.price)}</button>`
    : `<button class="btn main" type="button" data-buy>Buy · ${coins(sd.price)}</button>`;
  d.style.setProperty('--deep', sd.C.petalDeep); d.style.setProperty('--tint', mix('#f6efdc', sd.C.petalLight, .25));
  d.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button>
  <div class="pback"><div class="pfront" data-big></div><div>
    ${sd.shelf === 'exam' ? `<p class="kicker">From an exam${sd.source ? ': ' + esc(sd.source) : ''}</p>` : ''}${sd.custom ? '<p class="kicker">Your own seed</p>' : ''}
    <h2>${esc(nameOf(sd))}</h2><p class="eq big">${mx(eqOf(sd))}</p>
    <dl class="sow">
      <dt>Grows into</dt><dd>a ${FORM_NAME[sd.form]}</dd>
      <dt>${sd.mystery ? 'Clues' : 'Questions'}</dt><dd>${seedQs(sd)} real ${sd.mystery ? 'clue questions' : 'questions'} over ${ks.length} topics${qNow ? `; ${qNow} can be answered now` : ''}</dd>
      ${sd.mystery ? '<dt>Solved</dt><dd>when the last clue names the equation</dd>' : ''}
      ${later.length ? `<dt>Opens later</dt><dd>${later.map(ci => esc(TOPICS[ci])).join(', ')}</dd>` : ''}
      <dt>Flowers</dt><dd>when every topic on it is answered</dd>
    </dl>
    <div class="row">${action}</div></div></div>`;
  if (!d.open) d.showModal();
  d.querySelector('[data-close]').onclick = () => d.close();
  const b = d.querySelector('[data-buy]'); if (b) b.onclick = () => { d.close(); buy(id); };
  const p = d.querySelector('[data-plant]'); if (p) p.onclick = () => { d.close(); closeStore(); startPlanting(id); };
  const [W, H] = PACKET[sd.form];
  if (!shopCache['big' + id]) shopCache['big' + id] = raster(packetSVG(sd), W, H, [], 3);
  const big = cloneCanvas(await shopCache['big' + id]); big.style.width = '100%'; big.style.height = 'auto'; d.querySelector('[data-big]').replaceChildren(big);
}
function buy(id) {
  const sd = SEED(id); if (ST.coins < sd.price) return;
  ST.coins -= sd.price; ST.bag.push(id); save(); hud(); closeStore(); startPlanting(id);
}
