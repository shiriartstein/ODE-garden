// Builds garden/seeds.js: names and looks from the seed catalogue (repository root), questions from content/seeds/*.js.
// Usage: node build-seeds.js <repository root> <output seeds.js>
const fs = require('fs'), path = require('path');
const root = process.argv[2], out = process.argv[3];
global.window = { addEventListener() {} }; global.lessons = {};
eval(fs.readFileSync(path.join(root, 'seed-catalog.js'), 'utf8'));
const catalog = window.gardenSeedCatalog;

const pal = (petal, petalLight, petalDeep, leafLight = '#a3ae6e', leafDark = '#617245') => ({ leafLight, leafDark, stem: '#8b9758', ochre: '#d1a33f', pistil: '#a3ad5c', petal, petalLight, petalDeep, bark: '#8b7258' });
// Look of each seed (from the herbarium plates). Shelf sets form and price.
const LOOK = {
  'logistic': { latin: 'Logistica capacitas', flower: 'logistic', leaf: 'runcinate', R: 84, rosetteL: 110, rosetteW: 22, leafL: 70, leafW: 14, C: pal('#7f9bd0', '#e3ecf8', '#4f6ea8', '#a9b46c', '#66773f') },
  'decay': { latin: 'Decrescens dimidia', flower: 'decay', leaf: 'linear', R: 70, rosetteL: 150, rosetteW: 8, leafL: 90, leafW: 7, C: pal('#e9e8dc', '#fbfaf2', '#a8b49a', '#a1b08a', '#5f7258') },
  'oscillator': { latin: 'Oscillans harmonica', flower: 'oscillator', leaf: 'heart', R: 80, leafL: 60, leafW: 24, rosetteL: 70, rosetteW: 30, C: pal('#8f79c4', '#e4dcf4', '#5f4e96', '#a7b072', '#68784a') },
  'prescribed-velocity': { latin: 'Ranunculus translatus', flower: 'prescribed', leaf: 'trifoliate', R: 74, leafL: 74, C: pal('#e6b62b', '#fbe7a0', '#b07f10') },
  'exponential-growth': { latin: 'Papaver exponentiale', flower: 'growth', leaf: 'pinnatifid', R: 84, C: pal('#cc4a33', '#f2a07c', '#8e2618') },
  'harvest': { latin: 'Messis bifurcans', flower: 'harvest', leaf: 'elliptic', R: 40, C: pal('#e2a25e', '#f8dcb4', '#ad6a2a') },
  'linear-saddle': { latin: 'Cornus hyperbolica', flower: 'saddle', leaf: 'elliptic', R: 40, C: pal('#efd6dc', '#fbf1f2', '#c48d9b') },
  'free-fall': { latin: 'Lilium gravitatis', flower: 'freefall', leaf: 'linear', leafL: 90, leafW: 10, R: 44, C: pal('#e58a43', '#f9cfa0', '#b2531d') },
  'terminal-velocity': { latin: 'Taraxacum terminale', flower: 'terminal', leaf: 'runcinate', leafL: 90, leafW: 16, R: 44, C: pal('#d8d3c4', '#f6f3ea', '#9a937f') },
  'damped-spring': { latin: 'Iris amortizata', flower: 'dampedSpring', leaf: 'linear', leafL: 90, leafW: 10, R: 40, C: pal('#6f63b4', '#d6d0f0', '#3e3480', '#9fae7a', '#5b6e4a') },
  'ideal-pendulum': { latin: 'Pendulum simplex', flower: 'pendulum', leaf: 'ovate', R: 40, C: pal('#d9775b', '#f4cdb6', '#b2533c', '#a3ac70', '#6c7a45') },
  'damped-pendulum': { latin: 'Pendulum frictum', flower: 'dampedPendulum', leaf: 'ovate', R: 42, C: pal('#b8573a', '#efbb9e', '#7c321e') },
  'predator-prey': { latin: 'Lotka volterrae', flower: 'predatorPrey', leaf: 'compound', leafL: 80, R: 42, C: pal('#c0577e', '#f6d3df', '#8e3557', '#9fae6e', '#5f7146') },
  'exam-power-oscillator': { latin: 'Malus potentialis', flower: 'powerOsc', leaf: 'ovate', C: pal('#efc9cf', '#fcf0f0', '#c98a95') },
  'exam-power-center': { latin: 'Clematis paritatis', flower: 'powerCenter', leaf: 'trifoliate', leafL: 80, C: pal('#7d74c2', '#dcd8f2', '#4b4290') },
  'exam-invariant-square': { latin: 'Quadratum invarians', flower: 'invariantSquare', leaf: 'elliptic', C: pal('#e48f86', '#fbe2db', '#b85a52', '#a0ae6a', '#5d6e3d') }
};
const SHELF = { simple: ['logistic', 'decay', 'oscillator', 'exponential-growth', 'prescribed-velocity', 'blowup', 'cuberoot'], variations: ['harvest', 'terminal-velocity', 'damped-spring', 'damped-pendulum'] };
const shelfOf = s => s.category === 'exam' ? 'exam' : SHELF.simple.includes(s.id) ? 'simple' : SHELF.variations.includes(s.id) ? 'variations' : 'other';
const FORM = { simple: ['wild', 1], other: ['shrub', 2], variations: ['shrub', 2], exam: ['tree', 4] };

// Seeds whose full question set lives in content/seeds/<id>.js (every seed, from this batch on).
const fileOf = id => path.join(__dirname, 'seeds', id + '.js');
const SEEDS_EXTRA = [
  { id: 'blowup', title: 'Explosion in finite time', equation: 'ẋ = x²', category: 'simple', meaning: 'A quantity whose growth rate is the square of its size. x² is locally Lipschitz, so solutions are unique, but not globally, so they can become infinite in finite time.' },
  { id: 'cuberoot', title: 'Non-uniqueness', equation: 'ẋ = ∛x', category: 'simple', meaning: 'A rate equal to the real cube root of the quantity. ∛x is continuous but not Lipschitz at 0: solutions exist, but from 0 they are not unique; a solution can leave 0 at any moment it likes.' }
];
LOOK['blowup'] = { latin: 'Erumpens finita', flower: 'blowup', leaf: 'elliptic', R: 80, rosetteL: 96, rosetteW: 20, leafL: 64, leafW: 16, C: pal('#e0662f', '#f8c08f', '#a8341a') };
LOOK['cuberoot'] = { latin: 'Ambigua multiplex', flower: 'cuberoot', leaf: 'trifoliate', leafL: 70, R: 80, rosetteL: 90, rosetteW: 20, C: pal('#5f9aa8', '#d3e8ec', '#336b78', '#9fae7a', '#5b6e4a') };
const MYSTERY_LOOK = [
  { leaf: 'runcinate', R: 80, rosetteL: 100, rosetteW: 20, leafL: 66, leafW: 13, C: pal('#d98fb0', '#f6dde8', '#a35377') },
  { leaf: 'linear', R: 70, rosetteL: 140, rosetteW: 8, leafL: 86, leafW: 7, C: pal('#9cb85a', '#e6efcf', '#5f7a2b', '#a1b08a', '#5f7258') },
  { leaf: 'heart', R: 78, leafL: 58, leafW: 22, rosetteL: 66, rosetteW: 28, C: pal('#e0a33a', '#f8e2b4', '#a8701a') }
];

const seeds = [...catalog, ...SEEDS_EXTRA].map(c => {
  const shelf = shelfOf(c), [form, price] = FORM[shelf], look = LOOK[c.id];
  const seed = { id: c.id, title: c.title, eq: c.equation, shelf, form, price, ...look, meaning: c.meaning, topics: {} };
  if (!fs.existsSync(fileOf(c.id))) throw new Error('missing content file for ' + c.id);
  const P = require(fileOf(c.id)); seed.topics = P.topics; seed.anticipation = P.anticipation; seed.draft = true;
  return seed;
});
// Seeds made from exam problems the lecturer chose to build; each flower is drawn from its own equation.
const EXAM_LOOK = [
  ['ovate', pal('#c9785e', '#f6d6c6', '#97452e')], ['elliptic', pal('#7d8fc4', '#dfe5f5', '#4a5c94')], ['runcinate', pal('#d4a03c', '#f8e6b8', '#9c6c16')],
  ['heart', pal('#b86aa8', '#f2daec', '#80407a')], ['trifoliate', pal('#5f9a8a', '#d5ece5', '#356c5e')], ['ovate', pal('#a9665a', '#f0d2cb', '#723a30')],
  ['compound', pal('#8a7cc0', '#e3def4', '#574a8e')], ['linear', pal('#d0704a', '#f7d3c0', '#953d1e')], ['elliptic', pal('#6f8fb0', '#dbe6f1', '#3f5f80')],
  ['pinnatifid', pal('#c4586c', '#f4d2d8', '#8c2f43')], ['heart', pal('#9a9a4a', '#ecedcf', '#66661f')], ['ovate', pal('#4f86a8', '#d2e5ef', '#2a5a7a')]
];
for (const [i, e] of [...require(path.join(__dirname, 'seeds', 'exam-seeds.js')), ...require(path.join(__dirname, 'seeds', 'exam-seeds2.js'))].entries()) {
  const [leaf, C] = EXAM_LOOK[i % EXAM_LOOK.length];
  seeds.push({ id: e.id, title: e.title, eq: e.eq, shelf: 'exam', form: 'tree', price: 4, latin: e.latin, flower: e.id, leaf, C, source: e.source, meaning: e.meaning, topics: e.topics, anticipation: e.anticipation, draft: true });
}
for (const [i, m] of require(path.join(__dirname, 'seeds', 'mysteries.js')).entries())
  seeds.push({ id: m.id, mystery: m.number, title: m.title, eq: m.eq, latin: m.latin, flower: m.flower, shelf: 'mystery', form: 'wild', price: 1, ...MYSTERY_LOOK[i], meaning: m.meaning, topics: m.topics, anticipation: m.anticipation, draft: true });
const n = seeds.reduce((a, s) => a + Object.values(s.topics).reduce((b, t) => b + t.questions.length, 0), 0);
// Answer choices are written with the right answer first; shuffle them here, the same way on every build
// (seeded by the question's id), so the right answer is not always in the same place. "None…", "Nothing…" and
// "Neither…" stay last.
function shuffleChoices(key, item) {
  if (!Array.isArray(item.choices) || item.choices.length < 2 || item.correct == null) return;
  let h = 2166136261; for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const idx = item.choices.map((_, i) => i), tail = /^(None|Nothing|Neither)\b/;
  const free = idx.filter(i => !tail.test(item.choices[i])), fixed = idx.filter(i => tail.test(item.choices[i]));
  for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [free[i], free[j]] = [free[j], free[i]]; }
  const order = [...free, ...fixed], where = i => order.indexOf(i);
  item.choices = order.map(i => item.choices[i]);
  item.correct = Array.isArray(item.correct) ? item.correct.map(where).sort((p, q) => p - q) : where(item.correct);
}
for (const sd of seeds) {
  if (sd.anticipation) shuffleChoices('guess-' + sd.id, sd.anticipation);
  for (const tp of Object.values(sd.topics)) for (const q of tp.questions) {
    if (q.kind === 'one' || q.kind === 'many') shuffleChoices(q.id, q);
    (q.ladder || []).forEach((st, k) => shuffleChoices(q.id + '-' + k, st));
  }
}
fs.writeFileSync(out, '// Seeds of the ODE Garden: generated by garden/src/content/build-seeds.js, then editable by hand.\nwindow.SEEDS = ' + JSON.stringify(seeds, null, 1) + ';\n');
console.log(seeds.length, 'seeds,', n, 'real questions');
