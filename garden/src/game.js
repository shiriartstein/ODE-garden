// ---------------- ODE Garden: the playable garden ----------------
const SEEDS = window.SEEDS || [], COURSE = window.COURSE || { lecture: 6, passcode: 'pendulum' };
const SEED = id => SEEDS.find(s => s.id === id);
// A mystery packet hides its name and equation until its last clue is answered.
const solved = sd => !sd.mystery || Object.values(sd.topics).every(t => t.questions.every(q => ST.ans[q.id]));
const nameOf = sd => solved(sd) ? sd.latin : `Mystery packet No. ${sd.mystery}`;
const eqOf = sd => solved(sd) ? sd.eq : 'Equation hidden: work from the clues';
const SHELVES = [['simple', 'Simple examples'], ['other', 'Other examples'], ['variations', 'Variations'], ['exam', 'From exams'], ['mystery', 'Mystery packets'], ['mine', 'Your own linear seeds']];
const FORM_NAME = { wild: 'wildflower', shrub: 'shrub', tree: 'tree' }, SCALE = { wild: .5, shrub: .52, tree: .7 };
const KEY = 'odeGarden2';
const coinSVG = '<svg width="18" height="18" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" fill="#e3b54a" stroke="#2d291c"/><circle cx="11" cy="11" r="6" fill="none" stroke="#2d291c" stroke-width=".8"/></svg>';
const PL = new WeakMap(); // drawing state per planted entry; never saved
let ST = { coins: 3, plants: [], bag: [], ans: {}, guess: {}, preview: null };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.plants)) ST = { ...ST, ...s }; } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } };
const lectureNow = () => ST.preview ?? COURSE.lecture;
// mx: escape, then show ^{…} as a superscript (questions are written as e^{−t}, x^{1/3}).
// text with x^{…} superscripts; "(a b ; c d)" is drawn as a matrix. Entries are split at commas, at double spaces,
// or else at single spaces with "x − 2" and "cos θ" kept together. Anything that is not a clean grid stays as text.
// Unicode sub- and superscripts (x₀, eᵗ, x⁴) are drawn as real <sub>/<sup>: the text font lacks most of them,
// and a borrowed glyph from another font looks wrong
const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ₖ': 'k', 'ᵢ': 'i', 'ⱼ': 'j', 'ₜ': 't', 'ₓ': 'x', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₘ': 'm', 'ₚ': 'p', 'ₛ': 's', 'ₗ': 'l', 'ₕ': 'h', '₊': '+', '₋': '−' };
const SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ᵗ': 't', 'ˣ': 'x', 'ʸ': 'y', 'ᵏ': 'k', 'ⁱ': 'i', 'ᵐ': 'm', '⁻': '−', '⁺': '+' };
const runOf = m => new RegExp('[' + Object.keys(m).join('') + ']+', 'g');
const SUB_RE = runOf(SUBS), SUP_RE = runOf(SUPS);
const sup = t => esc(t).replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>')
  .replace(SUB_RE, r => '<sub>' + [...r].map(c => SUBS[c]).join('') + '</sub>').replace(SUP_RE, r => '<sup>' + [...r].map(c => SUPS[c]).join('') + '</sup>');
const MAT_FN = /^[−-]?(cos|sin|tan|exp|ln|log)$/;
function matCells(inner) {
  const rows = inner.split(';').map(r => r.trim()); if (rows.length < 2 || rows.some(r => !r)) return null;
  const cells = rows.map(r => {
    if (r.includes(',')) return r.split(',').map(x => x.trim());
    if (/\s{2,}/.test(r)) return r.split(/\s{2,}/).map(x => x.trim());
    const t = r.split(/\s+/), out = [];
    for (let i = 0; i < t.length; i++) {
      if ((t[i] === '−' || t[i] === '+' || t[i] === '·') && out.length && i + 1 < t.length) { out[out.length - 1] += ' ' + t[i] + ' ' + t[++i]; continue; }
      if (MAT_FN.test(t[i]) && i + 1 < t.length) { out.push(t[i] + ' ' + t[++i]); continue; }
      out.push(t[i]);
    }
    return out;
  });
  const c = cells[0].length; if (cells.some(r => r.length !== c) || !(c === rows.length || c === 1)) return null;
  if (cells.flat().some(x => !x || x.length > 18)) return null;
  return cells;
}
const matHTML = cells => `<span class="mtx" role="img" aria-label="${esc('matrix with rows ' + cells.map(r => r.join(', ')).join('; '))}"><span class="mtx-g" style="grid-template-columns:repeat(${cells[0].length},auto)" aria-hidden="true">${cells.flat().map(x => `<span>${sup(x)}</span>`).join('')}</span></span>`;
const mx = v => { const s = String(v ?? ''); let out = '', last = 0;
  for (const m of s.matchAll(/\(([^()]*;[^()]*)\)/g)) { const c = matCells(m[1]); out += sup(s.slice(last, m.index)) + (c ? matHTML(c) : sup(m[0])); last = m.index + m[0].length; }
  return out + sup(s.slice(last)); };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id), sceneEl = $('scene'), inner = $('inner'), layer = $('plants'), fx = $('fx');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let S = 1;
const fit = () => { S = sceneEl.clientWidth / SW; inner.style.transform = `scale(${S})`; sceneEl.style.height = SH * S + 'px'; };
const sceneObs = new ResizeObserver(fit); sceneObs.observe(sceneEl);
const url = svg => URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
const RES = () => Math.min(2, Math.max(.6, S * (window.devicePixelRatio || 1)));
async function raster(svg, w, h, layers = [], k = RES()) {
  const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const ctx = c.getContext('2d');
  for (const [src, op] of [[svg, 'source-over'], ...layers]) { const img = new Image(), u = url(src); img.src = u; try { await img.decode(); } catch (e) { await new Promise(r => { img.onload = r; img.onerror = r; }); } ctx.globalCompositeOperation = op; ctx.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); }
  c.style.width = w + 'px'; c.style.height = h + 'px'; return c;
}
async function paintBackdrop() {
  const bg = await raster(gardenSVG(), SW, SH, [[paperSVG(), 'multiply']]); bg.id = 'ground'; $('ground').replaceWith(bg);
  const sky = await raster(skySVG(), SW, 420); sky.id = 'sky'; $('sky').replaceWith(sky);
  const cl = document.querySelectorAll('.cloud'); for (let i = 0; i < cl.length; i++) { const c = await raster(cloudSVG(i), 300, 110); c.className = 'cloud'; c.setAttribute('style', cl[i].getAttribute('style')); c.style.height = 'auto'; cl[i].replaceWith(c); }
}

// ---- seeds, questions, progress ----
const topicKeys = sd => Object.keys(sd.topics).map(Number).sort((a, b) => a - b);
const questionsOf = (sd, ci) => sd.topics[ci].questions;
const answeredIn = (sd, ci) => questionsOf(sd, ci).filter(q => ST.ans[q.id]).length;
function openQuestions(sd) { const L = lectureNow(), out = []; for (const ci of topicKeys(sd)) if (ci < L) for (const q of questionsOf(sd, ci)) if (!ST.ans[q.id]) out.push([ci, q]); return out; }
const guessRevealed = sd => { const ci = sd.anticipation.revealTopic, t = sd.topics[ci]; return !!t && ci < lectureNow() && answeredIn(sd, ci) === t.questions.length; };
function model(entry) {
  const sd = SEED(entry.seed), ks = topicKeys(sd);
  let pl = PL.get(entry); if (!pl) { pl = {}; PL.set(entry, pl); }
  return Object.assign(pl, { ...sd, key: sd.id, x: entry.x, y: entry.y, s: SCALE[sd.form], topics: ks.map(ci => [ci, questionsOf(sd, ci).length]), done: ks.map(ci => answeredIn(sd, ci)), entry, sd });
}
const PLANTS = () => ST.plants.map(e => PL.get(e)).filter(p => p && p.el);

// ---- drawing and placing plants ----
const baseY = pl => pl.form === 'tree' ? 780 : 700;
const toScene = (pl, p) => [pl.x + (p[0] - 320) * pl.s, pl.y + (p[1] - baseY(pl)) * pl.s];
function place(pl) {
  const w = 640 * pl.s, h = 840 * pl.s, b = baseY(pl) * pl.s, e = pl.el, top = pl.form === 'tree' ? .12 : .3;
  Object.assign(e.style, { left: pl.x - 320 * pl.s + 'px', top: pl.y - b + 'px', width: w + 'px', height: h + 'px', zIndex: Math.round(pl.y) });
  pl.swayEl.style.transformOrigin = `${320 * pl.s}px ${b}px`;
  Object.assign(pl.el.querySelector('.hit').style, { left: w * .22 + 'px', top: h * top + 'px', width: w * .56 + 'px', height: b - h * top + 'px' });
}
function swap(pl, ms = 600) {
  G.lecture = lectureNow(); model(pl.entry);
  const r = plantSVG(pl, { roots: pl.lifted }); pl.anchors = r.anchors.map(a => toScene(pl, a)); pl.leafPos = r.leaves;
  const job = (pl.job || 0) + 1; pl.job = job;
  return raster(r.svg, 640 * pl.s, 840 * pl.s).then(c => new Promise(res => {
    if (pl.job !== job) return res();
    c.className = 'pimg'; c.style.opacity = ms ? 0 : 1; pl.imgs.append(c);
    requestAnimationFrame(() => { c.style.transition = `opacity ${ms}ms ease`; c.style.opacity = 1; });
    // only the newest drawing clears the older ones; a superseded one leaves the cleanup to it
    setTimeout(() => { if (pl.job === job) [...pl.imgs.children].forEach(o => { if (o !== c) o.remove(); }); res(); }, ms + 40);
  }));
}
function mount(entry) {
  const pl = model(entry); pl.el = document.createElement('div'); pl.el.className = 'plant';
  pl.el.innerHTML = `<div class="sway"><div class="imgs"></div></div><button class="hit" type="button" aria-label="${esc(nameOf(pl.sd))}: open its card, or drag to replant"></button>`;
  layer.append(pl.el); pl.imgs = pl.el.querySelector('.imgs'); pl.swayEl = pl.el.querySelector('.sway'); pl.phase = Math.random() * 6;
  place(pl); bindDrag(pl); return swap(pl, 0);
}
const redrawAll = (ms = 1200) => PLANTS().reduce((p, pl, i) => p.then(() => new Promise(r => setTimeout(r, 90))).then(() => { swap(pl, ms); }), Promise.resolve());

// ---- header, toasts, welcome ----
function hud() {
  const L = lectureNow();
  $('lecture').textContent = (L >= 10 ? 'All ten topics have been taught' : `Taught so far: ${L} of 10 topics. Latest: ${TOPICS[L - 1]}`) + (ST.preview != null ? ' (lecturer preview)' : '');
  $('coins').textContent = ST.coins;
  $('welcome').hidden = ST.plants.length > 0 || ST.bag.length > 0 || planting;
}
let toastT;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 4200); }

const cloneCanvas = c => { const n = document.createElement('canvas'); n.width = c.width; n.height = c.height; n.style.width = c.style.width; n.style.height = c.style.height; n.getContext('2d').drawImage(c, 0, 0); return n; };

// ---- planting: choose a spot, then a sealed guess ----
const POND = [1330, 760, 190, 74];
let planting = null;
function startPlanting(id) { planting = id; sceneEl.classList.add('planting'); $('plantbar').hidden = false; $('plantwhat').textContent = nameOf(SEED(id)); hud(); closeCard(); }
function stopPlanting() { planting = null; sceneEl.classList.remove('planting'); $('plantbar').hidden = true; hud(); }
$('plantcancel').onclick = () => { stopPlanting(); toast('The seed stays in your bag. Plant it from the seed store.'); };
$('zone').addEventListener('click', e => {
  if (!planting) return; const r = inner.getBoundingClientRect(), x = (e.clientX - r.left) / S, y = (e.clientY - r.top) / S;
  if (y < WALL[1] + 70) return toast('Plant on the lawn, below the border.');
  if (((x - POND[0]) / POND[2]) ** 2 + ((y - POND[1]) / POND[3]) ** 2 < 1.1) return toast('Not in the pond.');
  if (ST.plants.some(p => Math.hypot(p.x - x, p.y - y) < 50)) return toast('Too close to another plant. Choose another spot.');
  askGuess(planting, x, y);
});
async function plantNow(id, x, y) {
  const sd = SEED(id); ST.bag = ST.bag.filter(b => b !== id); const entry = { seed: id, x, y }; ST.plants.push(entry); save(); stopPlanting();
  await mount(entry); toast(`${nameOf(sd)} is planted. Open it to answer its first question.`); hud(); rest();
}
// the guesses asked before planting: the seed's own long-run question, then up to two more about what this plant
// will teach (existence and uniqueness, a formula, a conserved quantity). Each is written freely and comes back,
// next to what the plant found, once that topic is finished.
function guessPrompts(sd) {
  const a = sd.anticipation, has = ci => !!sd.topics[ci] && ci !== a.revealTopic, items = [{ topic: a.revealTopic, prompt: a.prompt }];
  if (has(5) && !/defined/.test(a.prompt)) items.push({ topic: 5, prompt: 'Are the solutions defined for all time, or can one blow up at a finite time? Is there just one solution from each starting point?' });
  if (has(1) && items.length < 3) items.push({ topic: 1, prompt: 'Can you guess a formula for the solutions, or at least how they look as functions of t?' });
  if (has(4) && items.length < 3) items.push({ topic: 4, prompt: 'Is some quantity conserved as a solution moves? If so, which?' });
  if (sd.custom && items.length < 3) items.push({ topic: a.revealTopic, prompt: 'Do you expect the solutions to turn round the origin? What signs do you expect the eigenvalues to have?' });
  return items;
}
const topicDone = (sd, ci) => !!sd.topics[ci] && ci < lectureNow() && answeredIn(sd, ci) === sd.topics[ci].questions.length;
function askGuess(id, x, y) {
  // a mystery packet hides its equation, so there is nothing to guess from: it is planted straight away
  if (SEED(id).mystery) return plantNow(id, x, y);
  const sd = SEED(id), a = sd.anticipation, d = $('guess'), items = guessPrompts(sd);
  d.innerHTML = `<h2>Before you plant: your guesses</h2><p class="eq big">${mx(eqOf(sd))}</p>
    <p>Write what you expect, in your own words. A few words for each is enough, and you may leave one blank.</p>
    ${items.map((it, k) => `<label class="gq" for="g${k}">${mx(it.prompt)}</label><textarea id="g${k}" rows="2" placeholder="Your guess"></textarea>`).join('')}
    <p class="caution">${mx(a.caution || 'This is a guess, not a proof: go by what the equation suggests. Some of the reasons come only later in the course.')}</p>
    <p class="note">Your guesses are sealed. Each one comes back beside what the plant shows, once you finish that topic on this plant. There is no penalty for being wrong.</p>
    <div class="row"><button class="btn" type="button" data-cancel>Back</button><button class="btn main" type="button" data-go disabled>Seal my guesses and plant</button></div>`;
  const go = d.querySelector('[data-go]'), tas = [...d.querySelectorAll('textarea')];
  tas.forEach(t => t.oninput = () => { go.disabled = !tas.some(u => u.value.trim()); });
  d.querySelector('[data-cancel]').onclick = () => d.close();
  go.onclick = async () => {
    ST.guess[id] = { items: items.map((it, k) => ({ ...it, text: tas[k].value.trim().slice(0, 600) })).filter(it => it.text) };
    d.close(); await plantNow(id, x, y);
  };
  d.showModal(); tas[0].focus();
}

// ---- the plant card ----
let openPl = null;
const leafIcon = st => `<svg viewBox="0 0 30 16" width="26" height="14" aria-hidden="true"><path d="M2 8Q14 0 28 8Q14 16 2 8Z" fill="${st === 'colour' ? '#8c9a5c' : 'none'}" stroke="${st === 'pencil' ? '#b3ada0' : INK}" stroke-width="1.2" ${st === 'pencil' ? 'stroke-dasharray="2 2"' : ''}/></svg>`;
function openCard(pl) {
  openPl = pl; const sd = pl.sd, L = lectureNow(), c = $('card'), a = sd.anticipation, g = ST.guess[sd.id];
  const rows = topicKeys(sd).map(ci => { const n = questionsOf(sd, ci).length, d = answeredIn(sd, ci), st = ci >= L ? 'pencil' : d === n ? 'colour' : 'ink';
    return `<li class="${st}">${leafIcon(st)}<span>${TOPICS[ci]}${st === 'colour' ? `<small>${mx(sd.topics[ci].know)}</small>` : ''}</span><em>${st === 'pencil' ? `after lecture ${ci + 1}` : st === 'colour' ? 'complete' : `${d} of ${n}`}</em></li>`; }).join('');
  // written guesses (older gardens may hold one picked from a list): each opens when its topic is finished
  const items = !g ? [] : g.items || [{ topic: a.revealTopic, prompt: a.prompt, text: g.choice != null ? a.choices[g.choice] : g.text }];
  const found = it => it.topic === a.revealTopic && it.prompt === a.prompt ? a.reveal : sd.topics[it.topic] ? sd.topics[it.topic].know : '';
  const guess = !items.length ? '' : `<div class="guess"><p class="gh">Your guesses</p>${items.map(it => topicDone(sd, it.topic)
    ? `<div class="gi"><p class="gp">${mx(it.prompt)}</p><p><b>You wrote:</b> “${mx(it.text)}”</p><p><b>What we found:</b> ${mx(found(it))}</p></div>`
    : `<div class="gi sealed"><p class="gp">${mx(it.prompt)}</p><p>Sealed until you finish <i>${TOPICS[it.topic]}</i> on this plant.</p></div>`).join('')}</div>`;
  const open = openQuestions(sd);
  c.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><h2>${mx(nameOf(sd))}</h2><p class="sub"><span class="eq">${mx(eqOf(sd))}</span></p>${allDone(pl) && sd.meaning ? `<div class="bloomnote"><b>${mx(sd.title)}.</b> ${mx(sd.meaning)}</div>` : ''}${guess}<ul>${rows}</ul>
    <button class="go" type="button" ${open.length ? '' : 'disabled'}>${open.length ? `Answer a question (${open.length} open)` : allDone(pl) ? 'In bloom: every topic is complete' : 'Nothing open until the next lecture'}</button>
    ${sd.draft ? '<p class="note">The questions for this seed are a draft for the lecturer’s review.</p>' : ''}<p class="note">Drag the plant to replant it.</p>`;
  c.hidden = false; c.querySelector('.x').onclick = closeCard; c.querySelector('.go').onclick = () => { closeCard(); openQuiz(pl); };
}
function closeCard() { $('card').hidden = true; openPl = null; }

// ---- questions, with hints and ladders ----
let quiz = null;
// a field arrow: v = −3…3 (sign = direction, size = short, medium, long; 0 = no motion; null = not set yet)
function fieldArrow(v) {
  if (v == null) return `<svg viewBox="0 0 70 26" width="70" height="26"><text x="35" y="18" text-anchor="middle" font-size="16" fill="#8a8170" font-family="Georgia,serif">?</text></svg>`;
  if (v === 0) return `<svg viewBox="0 0 70 26" width="70" height="26"><circle cx="35" cy="13" r="3" fill="${INK}"/></svg>`;
  const L = 10 + Math.abs(v) * 9, s = Math.sign(v), x0 = 35 - s * L / 2, x1 = 35 + s * L / 2;
  return `<svg viewBox="0 0 70 26" width="70" height="26"><path d="M${x0} 13H${x1}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x1 - s * 8} 7L${x1} 13L${x1 - s * 8} 19" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const fieldWords = v => v == null ? 'not set' : v === 0 ? 'no motion' : `${['', 'short', 'medium', 'long'][Math.abs(v)]} arrow to the ${v > 0 ? 'right' : 'left'}`;
function fieldCheck(got, want) {
  if (got.some((v, i) => Math.sign(v) !== Math.sign(want[i]))) return 'directions';
  for (let i = 0; i < got.length; i++) for (let j = 0; j < got.length; j++)
    if (Math.sign(Math.abs(got[i]) - Math.abs(got[j])) !== Math.sign(Math.abs(want[i]) - Math.abs(want[j]))) return 'lengths';
  return 'ok';
}
function openQuiz(pl) { quiz = { pl, grew: [], wasSolved: solved(pl.sd) }; nextQuestion(); $('quiz').showModal(); }
$('quiz').addEventListener('close', () => { if (quiz) finishQuiz(); });
function nextQuestion() {
  const { pl } = quiz, open = openQuestions(pl.sd); if (!open.length) return finishQuiz();
  const [ci, q] = open[0], sd = pl.sd, all = questionsOf(sd, ci), k = all.indexOf(q);
  quiz.q = q; quiz.ci = ci; quiz.pick = q.kind === 'many' ? [] : null; quiz.arrows = (q.intervals || []).map(() => '?'); quiz.field = (q.points || []).map(() => null);
  const d = $('quiz');
  let body = '';
  if (q.kind === 'one' || q.kind === 'many') body = `<div class="choices">${q.choices.map((c, i) => `<button class="choice" type="button" data-i="${i}" aria-pressed="false"><span class="letter">${'ABCDEFG'[i]}</span><span class="ct">${mx(c)}</span></button>`).join('')}</div>${q.kind === 'many' ? '<p class="note">Select all that apply.</p>' : ''}`;
  else if (q.kind === 'arrows') body = `<div class="arrows">${q.intervals.map((iv, i) => `<button class="arrow" type="button" data-a="${i}" aria-label="Direction on ${esc(iv)}">?</button><span class="iv">${mx(iv)}</span>`).join('')}</div><p class="note">Tap an interval to set the arrow; tap again to reverse it.</p>`;
  else if (q.kind === 'field') {
    const half = Math.ceil(q.points.length / 2), pt = (p, i) => `<div class="fp"><span class="fa" data-fa="${i}" aria-hidden="true">${fieldArrow(null)}</span>
      <span class="fx">${mx(p)}</span><span class="fb"><button type="button" data-f="${i}" data-d="-1" aria-label="${esc(p)}: more to the left">◀</button><button type="button" data-f="${i}" data-d="1" aria-label="${esc(p)}: more to the right">▶</button></span><span class="sr" data-fs="${i}" role="status">not set</span></div>`;
    body = `<div class="field"><div class="fline">${q.points.slice(0, half).map((p, i) => pt(p, i)).join('')}<div class="fp mid"><span class="fa" aria-hidden="true"><svg viewBox="0 0 70 26" width="70" height="26"><circle cx="35" cy="13" r="5" fill="${INK}"/></svg></span><span class="fx">${mx(q.mid || '')}</span></div>${q.points.slice(half).map((p, i) => pt(p, i + half)).join('')}</div></div>
      <p class="note">Use ◀ and ▶ to set each arrow: which way it points, and how long it is (short, medium, long). Pressing the other way shortens it, then turns it round.</p>`;
  }
  else body = `<label class="note" for="qtext">Write your reasoning, then compare it with a worked answer.</label><textarea id="qtext" rows="4"></textarea>`;
  const ladder = q.ladder && q.ladder.length ? `<button class="link" type="button" data-ladder>Need a ladder? ${q.ladder.length} small ${q.ladder.length === 1 ? 'step' : 'steps'}</button><ol class="ladder" hidden>${q.ladder.map((s, i) => `<li data-step="${i}"><p>${mx(s.prompt)}</p>${s.choices ? `<div class="mini">${s.choices.map((c, j) => `<button type="button" data-j="${j}">${mx(c)}</button>`).join('')}</div><p class="res" hidden></p>` : `<button type="button" class="show">Show</button><p class="res" hidden>${mx(s.answer)}</p>`}</li>`).join('')}</ol><p class="note small">Ladder steps earn no coins.</p>` : '';
  d.innerHTML = `<div class="qtop"><div class="qhead"><span><b>${mx(nameOf(sd))}</b> · ${TOPICS[ci]} · real question ${k + 1} of ${all.length}</span><span class="badge">${coinSVG} 1 coin</span><button class="x" type="button" data-close aria-label="Close">×</button></div>
    <div class="eqbar"><span class="eq">${mx(eqOf(sd))}</span></div></div>
    <h2>${mx(q.prompt)}</h2>${body}<div id="fb" role="status"></div>
    <div class="row"><button class="link" type="button" data-hint ${q.hint ? '' : 'hidden'}>Show hint</button><button class="btn main" type="button" data-check ${q.kind === 'write' ? '' : 'disabled'}>${q.kind === 'write' ? 'Compare with the worked answer' : 'Check answer'}</button></div>${ladder}`;
  const check = d.querySelector('[data-check]');
  d.querySelector('[data-close]').onclick = finishQuiz;
  d.querySelectorAll('.choice').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; if (q.kind === 'many') { quiz.pick = quiz.pick.includes(i) ? quiz.pick.filter(x => x !== i) : [...quiz.pick, i]; } else quiz.pick = i;
    d.querySelectorAll('.choice').forEach(o => o.setAttribute('aria-pressed', q.kind === 'many' ? quiz.pick.includes(+o.dataset.i) : +o.dataset.i === i)); check.disabled = q.kind === 'many' ? !quiz.pick.length : false; $('fb').innerHTML = '';
  });
  d.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    const i = +b.dataset.f, dir = +b.dataset.d, v = quiz.field[i]; quiz.field[i] = v == null ? dir : Math.max(-3, Math.min(3, v + dir));
    d.querySelector(`[data-fa="${i}"]`).innerHTML = fieldArrow(quiz.field[i]); d.querySelector(`[data-fs="${i}"]`).textContent = fieldWords(quiz.field[i]);
    check.disabled = quiz.field.includes(null); $('fb').innerHTML = '';
  });
  d.querySelectorAll('.arrow').forEach(b => b.onclick = () => { const i = +b.dataset.a; quiz.arrows[i] = quiz.arrows[i] === '→' ? '←' : '→'; b.textContent = quiz.arrows[i]; check.disabled = quiz.arrows.includes('?'); $('fb').innerHTML = ''; });
  const hint = d.querySelector('[data-hint]'); hint.onclick = () => { $('fb').innerHTML = `<div class="hintbox">${mx(q.hint)}</div>`; };
  const lb = d.querySelector('[data-ladder]'), lad = d.querySelector('.ladder');
  if (lb) lb.onclick = () => { lad.hidden = !lad.hidden; lb.textContent = lad.hidden ? `Need a ladder? ${q.ladder.length} small ${q.ladder.length === 1 ? 'step' : 'steps'}` : 'Hide the ladder'; };
  d.querySelectorAll('.ladder li').forEach(li => { const s = q.ladder[+li.dataset.step], res = li.querySelector('.res');
    li.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { const ok = +b.dataset.j === s.correct; res.hidden = false; res.textContent = ok ? 'Yes.' : 'Not quite: try another.'; res.className = 'res ' + (ok ? 'ok' : 'no'); });
    const sh = li.querySelector('.show'); if (sh) sh.onclick = () => { res.hidden = false; sh.remove(); }; });
  check.onclick = () => {
    if (q.kind === 'write') {
      $('fb').innerHTML = `<div class="worked"><b>Worked answer.</b> ${mx(q.explain)}</div><p>Did your reasoning reach this?</p><div class="row"><button class="btn" type="button" data-no>Not yet</button><button class="btn main" type="button" data-yes>Yes, I had it</button></div>`;
      check.hidden = true; $('fb').querySelector('[data-yes]').onclick = () => correct(); $('fb').querySelector('[data-no]').onclick = () => wrong(); return;
    }
    if (q.kind === 'field') { const r = fieldCheck(quiz.field, q.correct); if (r === 'ok') return correct(); return wrong(r === 'lengths' ? 'The directions are right; now look at the lengths: a faster point needs a longer arrow.' : null); }
    const ok = q.kind === 'one' ? quiz.pick === q.correct : q.kind === 'many' ? [...quiz.pick].sort().join() === [...q.correct].sort().join() : quiz.arrows.join('') === q.correct;
    ok ? correct() : wrong();
  };
  function wrong(why) {
    $('fb').innerHTML = `<div class="hintbox"><b>Not yet.</b> ${why ? why + ' ' : ''}${lad ? 'The ladder below breaks it into small steps.' : q.hint ? mx(q.hint) : 'Have another look and try again.'} There is no penalty.</div>`;
    if (lad && lad.hidden) lb.click(); check.hidden = false;
  }
  function correct() {
    const pl = quiz.pl, i = pl.topics.findIndex(t => t[0] === ci); quiz.grew.push(pl.leafPos && pl.leafPos[i + ':' + answeredIn(sd, ci)]);
    ST.ans[q.id] = 1; ST.coins++; save(); hud();
    const more = openQuestions(sd).length, doneTopic = answeredIn(sd, ci) === all.length;
    $('fb').innerHTML = `<div class="worked ok"><b>Correct · +1 coin${doneTopic ? `. ${TOPICS[ci]} is complete on this plant` : ''}.</b> ${mx(q.explain)}</div><div class="row"><button class="btn" type="button" data-back>Back to the garden</button>${more ? '<button class="btn main" type="button" data-next>Next question</button>' : ''}</div>`;
    d.querySelectorAll('.choice,.arrow,[data-f],[data-check],[data-hint]').forEach(b => b.disabled = true); check.hidden = true;
    $('fb').querySelector('[data-back]').onclick = finishQuiz; const nx = $('fb').querySelector('[data-next]'); if (nx) nx.onclick = nextQuestion;
  }
}
async function finishQuiz() {
  const d = $('quiz'); if (d.open) d.close(); if (!quiz) return; const { pl, grew, wasSolved } = quiz; quiz = null;
  if (!grew.length) return; grew.forEach(p => splash(pl, p, pl.C.leafLight)); await swap(pl, 1000);
  if (pl.sd.mystery && solved(pl.sd) && !wasSolved) toast(`Mystery solved: ${pl.sd.eq}. Its name is ${pl.sd.latin}.`);
  else if (allDone(pl)) toast(`${nameOf(pl.sd)} is in bloom.`); else toast(`${nameOf(pl.sd)} grew: ${grew.length} new ${grew.length === 1 ? 'leaf' : 'leaves'}.`);
}
function splash(pl, p, col) {
  if (!p) return; const [x, y] = toScene(pl, p), d = document.createElement('div'); d.className = 'splash';
  Object.assign(d.style, { left: x + 'px', top: y + 'px', background: `radial-gradient(circle, ${col} 0, ${col}aa 40%, transparent 70%)` }); inner.append(d); setTimeout(() => d.remove(), 1300);
}

// ---- replanting ----
function bindDrag(pl) {
  const hit = pl.el.querySelector('.hit'); let d = null, justDragged = false;
  hit.addEventListener('pointerdown', e => { if (planting) return; d = { sx: e.clientX, sy: e.clientY, ox: pl.x, oy: pl.y, moved: false }; hit.setPointerCapture(e.pointerId); });
  hit.addEventListener('pointermove', e => {
    if (!d) return; const dx = (e.clientX - d.sx) / S, dy = (e.clientY - d.sy) / S;
    if (!d.moved) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 7) return; d.moved = true; pl.lifted = true; pl.el.classList.add('lifted'); closeCard(); swap(pl, 180); }
    pl.entry.x = pl.x = Math.min(SW - 60, Math.max(60, d.ox + dx)); pl.entry.y = pl.y = Math.min(SH - 8, Math.max(WALL[1] + 70, d.oy + dy)); place(pl);
  });
  const end = () => {
    if (!d) return; const was = d.moved; d = null; if (!was) return; justDragged = true; setTimeout(() => justDragged = false, 50);
    const ex = (pl.x - POND[0]) / POND[2], ey = (pl.y - POND[1]) / POND[3], r = Math.hypot(ex, ey); if (r < 1) { pl.entry.x = pl.x = POND[0] + ex / r * POND[2] * 1.05; pl.entry.y = pl.y = POND[1] + ey / r * POND[3] * 1.05; }
    pl.lifted = false; pl.el.classList.remove('lifted'); place(pl); swap(pl, 300); save(); rest();
  };
  hit.addEventListener('pointerup', end); hit.addEventListener('pointercancel', end);
  hit.addEventListener('click', () => { if (!justDragged && !planting) openCard(pl); });
}

// ---- the lecturer's panel ----
let lecturer = false; try { lecturer = sessionStorage.getItem('odeLecturer') === '1'; } catch (e) { }
function openLecturer() {
  const d = $('lect');
  if (!lecturer) {
    d.innerHTML = `<h2>Lecturer</h2><form id="passf"><label for="pass">Passcode</label><input id="pass" type="password" autocomplete="off"><p class="note" id="passmsg">This only keeps students from clicking by accident; the passcode is readable in the site’s files.</p><div class="row"><button class="btn" type="button" data-close>Cancel</button><button class="btn main">Open</button></div></form>`;
    d.querySelector('[data-close]').onclick = () => d.close();
    d.querySelector('form').onsubmit = e => { e.preventDefault(); if ($('pass').value === String(COURSE.passcode)) { lecturer = true; try { sessionStorage.setItem('odeLecturer', '1'); } catch (er) { } openLecturer(); } else $('passmsg').textContent = 'That passcode is not right.'; };
    if (!d.open) d.showModal(); $('pass').focus(); return;
  }
  const L = lectureNow();
  d.innerHTML = `<h2>Lecturer</h2><p>Students see lecture <b>${COURSE.lecture}</b>, set in <code>garden/course.js</code>. To unlock the next topic for everyone, edit that file on GitHub and change the number.</p>
    <h3>Preview in this browser only</h3><div class="row stepper"><button class="btn" type="button" data-l="-1" aria-label="Previous lecture">−</button><span>Lecture <b>${L}</b>: ${TOPICS[L - 1]}</span><button class="btn" type="button" data-l="1" aria-label="Next lecture">+</button></div>
    <div class="row wrap"><button class="btn" type="button" data-course ${ST.preview == null ? 'disabled' : ''}>Back to the course lecture</button><button class="btn" type="button" data-coins>Add 10 coins</button><button class="btn" type="button" data-all>Answer everything in this garden</button><button class="btn" type="button" data-reset>Empty this garden</button></div>
    <div class="row"><button class="btn main" type="button" data-close>Done</button></div>`;
  d.querySelector('[data-close]').onclick = () => d.close();
  d.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { ST.preview = Math.min(10, Math.max(1, L + +b.dataset.l)); save(); hud(); redrawAll(); openLecturer(); });
  d.querySelector('[data-course]').onclick = () => { ST.preview = null; save(); hud(); redrawAll(); openLecturer(); };
  d.querySelector('[data-coins]').onclick = () => { ST.coins += 10; save(); hud(); toast('10 coins added.'); };
  d.querySelector('[data-all]').onclick = () => { for (const e of ST.plants) for (const ci of topicKeys(SEED(e.seed))) if (ci < lectureNow()) for (const q of questionsOf(SEED(e.seed), ci)) ST.ans[q.id] = 1; save(); d.close(); redrawAll(1600); toast('Every open question in this garden is answered.'); };
  d.querySelector('[data-reset]').onclick = () => { if (d.querySelector('[data-reset]').dataset.sure !== '1') { d.querySelector('[data-reset]').dataset.sure = '1'; d.querySelector('[data-reset]').textContent = 'Tap again to empty the garden'; return; } ST = { coins: 3, plants: [], bag: [], ans: {}, guess: {}, preview: ST.preview }; save(); layer.replaceChildren(); hud(); d.close(); rest(); };
  if (!d.open) d.showModal();
}
$('lectbtn').onclick = openLecturer; $('storebtn').onclick = () => shopOpen ? closeStore() : openStore(); $('welcomebtn').onclick = openStore;

// ---- life: still by default; "Animate" brings wind, butterflies and bees ----
fx.innerHTML = `<g id="ripples">${[0, 1, 2].map(k => `<ellipse cx="${1270 + k * 60}" cy="${748 + k * 10}" rx="6" ry="2" fill="none" stroke="#f4f7f2" stroke-width="1"><animate attributeName="rx" values="4;34" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/><animate attributeName="ry" values="1.5;11" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="4s" begin="${k * 1.3}s" repeatCount="indefinite"/></ellipse>`).join('')}</g>`;
const mk = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; fx.append(g); return g; };
const BF = [['#e39a3b', '#f3c36b'], ['#7ea6d6', '#c3d7ee'], ['#efdc78', '#f8efbe']].map(([a, b]) => ({ g: mk(butterflySVG(a, b)), p: [300 + Math.random() * 1000, 450 + Math.random() * 300], v: [0, 0], t: null, land: 0, ph: Math.random() * 6 }));
const BEES = [0, 1].map(() => ({ g: mk(beeSVG()), p: [800, 600], v: [0, 0], t: null, land: 0, ph: Math.random() * 6 }));
const ROSE = [0, 1, 2, 3, 4, 5].map(k => [1050 + k * 40, 330 + (k % 3) * 18]);
const flowerSpots = () => [...PLANTS().flatMap(pl => pl.anchors || []), ...ROSE];
const pick = c => { const fl = flowerSpots(); c.t = Math.random() < .8 ? fl[Math.floor(Math.random() * fl.length)] : [100 + Math.random() * 1400, 430 + Math.random() * 500]; };
let parts = [], wind = 0, gustAt = 6, last = 0, anim = false;
function emit(kind, x, y, c) { parts.push({ kind, g: mk(kind === 'seed' ? seedSVG() : petalSVG(c)), p: [x, y], age: 0, life: kind === 'seed' ? 14 + Math.random() * 6 : 9, ph: Math.random() * 6 }); }
function frame(now) {
  if (!anim) return; const t = now / 1000, dt = Math.min(.05, t - last); last = t;
  if (t > gustAt) gustAt = t + 10 + Math.random() * 10;
  const gs = gustAt - t, gust = gs > 0 && gs < 4 ? Math.sin((4 - gs) / 4 * Math.PI) : 0; wind = .35 + 1.5 * gust;
  for (const pl of PLANTS()) { if (!pl.swayEl || pl.lifted) continue; const k = pl.form === 'tree' ? .45 : pl.form === 'wild' ? 1.3 : 1; pl.swayEl.style.transform = `rotate(${(k * (Math.sin(t * 1.1 + pl.phase) * .9 + wind * 1.4 * Math.sin(t * 2.3 + pl.phase * 1.7))).toFixed(3)}deg)`; }
  for (const [list, speed, flap] of [[BF, 70, 16], [BEES, 140, 60]]) for (const c of list) {
    if (!c.t) pick(c); const dx = c.t[0] - c.p[0], dy = c.t[1] - c.p[1], dist = Math.hypot(dx, dy);
    if (c.land > 0) { c.land -= dt; if (c.land <= 0) pick(c); }
    else if (dist < 8) c.land = list === BF ? 2 + Math.random() * 4 : .6 + Math.random();
    else { const des = [dx / dist * speed + Math.cos(t * 3 + c.ph) * speed * .5 + wind * 20, dy / dist * speed + Math.sin(t * 2 + c.ph) * speed * .45]; c.v[0] += (des[0] - c.v[0]) * dt * 2.2; c.v[1] += (des[1] - c.v[1]) * dt * 2.2; c.p[0] += c.v[0] * dt; c.p[1] += c.v[1] * dt; }
    const s = c.land > 0 ? .55 + .2 * Math.sin(t * 2.5 + c.ph) : .2 + .8 * Math.abs(Math.sin(t * flap + c.ph)), ang = c.land > 0 ? -10 : Math.atan2(c.v[1], c.v[0]) * 57.3 + 90;
    c.g.setAttribute('transform', `translate(${c.p[0].toFixed(1)} ${c.p[1].toFixed(1)}) rotate(${ang.toFixed(1)})`);
    c.g.querySelectorAll(list === BF ? '.wl,.wr' : '.bw').forEach(w => w.setAttribute('transform', list === BF ? `scale(${s.toFixed(3)} 1)` : `scale(1 ${s.toFixed(3)})`));
  }
  if (Math.random() < dt * (.5 + wind)) emit('seed', 80 + Math.random() * 1440, WALL[1] + 16);
  for (const pl of PLANTS()) { if (!pl.anchors || !pl.anchors.length) continue; const a = pl.anchors[Math.floor(Math.random() * pl.anchors.length)];
    if (pl.flower === 'terminal' && Math.random() < dt * (1 + 2 * wind)) emit('seed', a[0], a[1]); if (pl.form === 'tree' && Math.random() < dt * (.6 + wind)) emit('petal', a[0], a[1], pl.C.petalLight); }
  if (Math.random() < dt * .4) emit('petal', 1050 + Math.random() * 200, 320 + Math.random() * 60, '#e8aab5');
  parts = parts.filter(q => {
    q.age += dt; if (q.age > q.life || q.p[0] > SW + 20 || q.p[1] > SH + 10) { q.g.remove(); return false; }
    if (q.kind === 'seed') { q.p[0] += (14 + wind * 55) * dt; q.p[1] += (-6 + Math.sin(t * 1.4 + q.ph) * 14) * dt; } else { q.p[0] += (Math.sin(t * 2 + q.ph) * 22 + wind * 30) * dt; q.p[1] += 26 * dt; }
    q.g.setAttribute('transform', `translate(${q.p[0].toFixed(1)} ${q.p[1].toFixed(1)}) rotate(${((q.kind === 'seed' ? Math.sin(t + q.ph) * 15 : t * 120 + q.ph * 40) % 360).toFixed(1)})`); q.g.setAttribute('opacity', Math.min(1, q.age * 2, (q.life - q.age) / 2).toFixed(2));
    return true;
  });
  requestAnimationFrame(frame);
}
function rest() {
  const fl = flowerSpots();
  BF.forEach((c, i) => { const p = fl.length ? fl[(i * 3 + 1) % fl.length] : ROSE[i]; c.p = [p[0], p[1]]; c.t = null; c.g.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${-10 + i * 12})`); c.g.querySelectorAll('.wl,.wr').forEach(w => w.setAttribute('transform', 'scale(.6 1)')); });
  BEES.forEach(c => c.g.setAttribute('display', 'none')); parts.forEach(q => q.g.remove()); parts = [];
  PLANTS().forEach(pl => { if (pl.swayEl) pl.swayEl.style.transform = ''; });
}
function setAnim(on) {
  anim = on && !reduce; const b = $('anim'); b.setAttribute('aria-pressed', anim); b.textContent = anim ? 'Pause' : 'Animate';
  sceneEl.classList.toggle('still', !anim); anim ? fx.unpauseAnimations() : fx.pauseAnimations();
  if (anim) { BEES.forEach(c => c.g.removeAttribute('display')); last = performance.now() / 1000; requestAnimationFrame(frame); } else rest();
}
$('anim').onclick = () => setAnim(!anim);
// the student's own linear seeds are rebuilt from their matrices
(ST.custom || []).forEach(r => LINEAR.register(r));
// a plant whose seed no longer exists is dropped rather than breaking the garden
ST.plants = ST.plants.filter(p => SEED(p.seed)); ST.bag = ST.bag.filter(id => SEED(id));
hud(); paintBackdrop().then(async () => { for (const e of ST.plants) await mount(e); setAnim(false); hud(); });
