// Builds garden/seeds.js from the existing lesson files (repository root) and content/pendulum.js.
// Usage: node build-seeds.js <repository root> <output seeds.js>
const fs = require('fs'), path = require('path');
const root = process.argv[2], out = process.argv[3];
global.window = { addEventListener() {} }; global.lessons = {};
for (const f of ['seed-catalog.js', 'logistic.js', 'decay.js', 'oscillator.js']) eval(fs.readFileSync(path.join(root, f), 'utf8'));
const catalog = window.gardenSeedCatalog, L = lessons;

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
const SHELF = { simple: ['logistic', 'decay', 'oscillator', 'exponential-growth', 'prescribed-velocity'], variations: ['harvest', 'terminal-velocity', 'damped-spring', 'damped-pendulum'] };
const shelfOf = s => s.category === 'exam' ? 'exam' : SHELF.simple.includes(s.id) ? 'simple' : SHELF.variations.includes(s.id) ? 'variations' : 'other';
const FORM = { simple: ['wild', 1], other: ['shrub', 2], variations: ['shrub', 2], exam: ['tree', 4] };

// Topic of each existing catalogue question (index → course topic 0–9).
const CAT_TOPIC = {
  'prescribed-velocity': [0, 1], 'exponential-growth': [2, 1], 'harvest': [2, 3], 'linear-saddle': [6, 4], 'free-fall': [3, 4],
  'terminal-velocity': [2, 3], 'damped-spring': [8, 3], 'damped-pendulum': [8, 9], 'predator-prey': [0, 3],
  'exam-power-oscillator': [2, 8, 7], 'exam-power-center': [4, 8, 7], 'exam-invariant-square': [2, 5, 6]
};
// decay and oscillator keep their four-step lessons, as real questions.
const LESSON_TOPIC = { decay: [2, 2, 5, 1], oscillator: [2, 3, 4, 6] };
const ARROWS = { decay: { intervals: ['x < 0', 'x > 0'], correct: '→←' } };

// The logistic lesson: chosen stages become real questions; the others become their ladders.
const LOG_CHAPTER_TOPIC = { 'Reading the equation': 0, 'Building a phase line': 2, 'From arrows to solutions': 3, 'Why the limit is 1': 5, 'Sketching the family': 3, 'Solving exactly': 1, 'Finding logistic growth': 0 };
const LOG_REAL = { 0: [1], 4: [2, 3, 5], 9: [6, 7], 10: [11], 13: [12], 15: [14, 16], 19: [17, 18, 20], 21: [], 23: [22], 24: [], 27: [25, 26], 30: [28, 29], 32: [31, 33] };
const LOG_ARROWS = { 9: { intervals: ['x < 0', '0 < x < c', 'x > c'], correct: '←→←' } };

const asLadder = st => st.choices && st.kind !== 'write' && st.kind !== 'draw' ? { prompt: st.question, choices: st.choices, correct: st.correct } : { prompt: st.question, answer: st.discovery };
function fromStage(st, id, extra = {}) {
  const kind = st.kind === 'many' ? 'many' : st.kind === 'arrows' ? 'arrows' : (st.kind === 'write' || st.kind === 'draw') ? 'write' : 'one';
  return { id, kind, prompt: st.question, choices: st.choices || undefined, correct: st.correct, hint: st.hint, explain: st.discovery, ladder: [], ...extra };
}
const firstSentence = s => (s || '').split(/(?<=\.)\s/)[0];

const seeds = catalog.map(c => {
  const shelf = shelfOf(c), [form, price] = FORM[shelf], look = LOOK[c.id];
  const seed = { id: c.id, title: c.title, eq: c.equation, shelf, form, price, ...look, meaning: c.meaning, topics: {} };
  const put = (ci, q) => { (seed.topics[ci] = seed.topics[ci] || { questions: [] }).questions.push(q); };
  if (c.id === 'ideal-pendulum') {
    const P = require('./pendulum.js'); seed.topics = P.topics; seed.anticipation = P.anticipation; seed.draft = true;
  } else if (c.id === 'logistic') {
    const st = L.logistic.steps;
    for (const [r, lad] of Object.entries(LOG_REAL)) {
      const s = st[r], q = fromStage(s, 'log-' + r, LOG_ARROWS[r] ? { kind: 'arrows', ...LOG_ARROWS[r] } : {});
      if (r === '9') q.prompt = 'The equilibria of ẋ = kx(c − x) are 0 and c. For this step, extend the model to negative x. Tap each interval to set the direction of motion as time increases.';
      q.ladder = lad.map(j => asLadder(st[j])); put(LOG_CHAPTER_TOPIC[s.chapter], q);
    }
  } else if (LESSON_TOPIC[c.id]) {
    L[c.id].steps.forEach((s, i) => put(LESSON_TOPIC[c.id][i], fromStage(s, c.id + '-' + i, s.choices ? {} : { kind: 'arrows', ...ARROWS[c.id] })));
  } else {
    c.questions.forEach((q, i) => put(CAT_TOPIC[c.id][i], { id: c.id + '-' + i, kind: 'one', prompt: q.prompt, choices: q.choices, correct: q.answer, explain: q.explanation, ladder: [] }));
  }
  for (const t of Object.values(seed.topics)) if (!t.know) t.know = firstSentence(t.questions[t.questions.length - 1].explain);
  if (!seed.anticipation) {
    const ks = Object.keys(seed.topics).map(Number);
    seed.anticipation = { prompt: `Look only at ${c.equation}. What do you expect its solutions to do in the long run?`, revealTopic: ks.includes(3) ? 3 : ks.includes(2) ? 2 : Math.max(...ks), reveal: c.equilibria };
  }
  return seed;
});
const n = seeds.reduce((a, s) => a + Object.values(s.topics).reduce((b, t) => b + t.questions.length, 0), 0);
fs.writeFileSync(out, '// Seeds of the ODE Garden: generated by garden/src/content/build-seeds.js, then editable by hand.\nwindow.SEEDS = ' + JSON.stringify(seeds, null, 1) + ';\n');
console.log(seeds.length, 'seeds,', n, 'real questions');
