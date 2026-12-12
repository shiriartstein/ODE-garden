// Automatic check of every question before the lecturer reviews it.
// Usage: node lint.js <seeds.js>. Prints one line per problem; exits 1 if there are structural errors.
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(process.argv[2], 'utf8'));
const STORY = /\b(rumou?rs?|informed|town|people|normali[sz]ed|bacteria|cells|fish)\b/i;
// letters any question may use: time, constants it introduces itself, common names of functions and sets
const COMMON = new Set('t e i C A T V E H L F Q W u p q s n m δ ε λ ℝ R a I π ω D Δ f φ'.split(' '));
const words = s => String(s || '').normalize('NFD');
// letters a seed's questions introduce on purpose (v = θ̇ or ẋ, y and z as a second point in a Lipschitz estimate, constants of a mystery label)
const EXTRA = { 'damped-spring': 'v', 'ideal-pendulum': 'v k b x', 'damped-pendulum': 'v', 'decay': 'y', 'exponential-growth': 'y', 'blowup': 'y', 'prescribed-velocity': 'y z', 'mystery-1': 'b d y', 'exam-saddle-ivp': 'x y', 'exam-lyap-sink': 'V b', 'exam-cubic-repel': 'y E T', 'exam-cubic-osc': 'y d', 'exam-escape-3d': 'c v p', 'exam-center-lyap': 'V', 'exam-variation': 'y a b', 'exam-global-zero': 'g T', 'exam-picard-damped': 'a b', 'exam-forced-osc': 'c p q', 'exam-picard-osc': 'y', 'exam-forced-center': 'Y c v', 'exam-degenerate-node': 'N v x y', 'exam-wronskian': 'f g W c', 'exam-jordan': 'c n', 'exam-gradient': 'V K', 'exam-integral-eq': 'k u z', 'exam-exp-potential': 'E V y', 'exam-saddle-sink-lyap': 'u v V', 'exam-nullclines': 'p', 'exam-hyperbola': 'r', 'exam-3d-saddles': 'G', 'exam-lv-lyap': 'L V p', 'exam-straight-lines': 'Y d c γ y z', 'exam-gronwall-lower': 'D K L R s u w c', 'exam-sin-system': 'V D a b m n', 'exam-sin-sum': 'G P y z γ', 'exam-jacobi': 'X Y Z k u v', 'exam-tan-sq': 'C' };
let errors = 0, warnings = 0; const ids = new Set();
const err = (sd, q, m) => { errors++; console.log(`ERROR  ${sd.id} ${q ? q.id : ''}: ${m}`); };
const warn = (sd, q, m) => { warnings++; console.log(`check  ${sd.id} ${q ? q.id : ''}: ${m}`); };
for (const sd of window.SEEDS) {
  const own = new Set([...(sd.eq.normalize('NFD').match(/[A-Za-zα-ω]/g) || []), ...(EXTRA[sd.id] || '').split(' ')]);
  if (!sd.anticipation || !sd.anticipation.choices) err(sd, null, 'anticipation has no choices');
  else if (!(sd.anticipation.correct >= 0 && sd.anticipation.correct < sd.anticipation.choices.length)) err(sd, null, 'anticipation answer out of range');
  if (sd.anticipation && !sd.topics[sd.anticipation.revealTopic]) err(sd, null, 'anticipation reveal topic has no questions');
  for (const [ci, t] of Object.entries(sd.topics)) {
    if (!t.know) err(sd, null, `topic ${ci} has no summary`);
    for (const q of t.questions) {
      if (ids.has(q.id)) err(sd, q, 'duplicate id'); ids.add(q.id);
      if (!q.explain) err(sd, q, 'no explanation');
      if (!q.hint) warn(sd, q, 'no hint');
      if (!q.ladder || !q.ladder.length) err(sd, q, 'no ladder');
      if (q.kind === 'one' && !(q.correct >= 0 && q.correct < q.choices.length)) err(sd, q, 'answer out of range');
      if (q.kind === 'many' && !(q.correct.length && q.correct.every(i => i >= 0 && i < q.choices.length))) err(sd, q, 'answers out of range');
      if (q.kind === 'arrows' && q.correct.length !== q.intervals.length) err(sd, q, 'arrows do not match intervals');
      if (q.kind === 'field' && (q.correct.length !== q.points.length || q.correct.some(v => !Number.isInteger(v) || Math.abs(v) > 3))) err(sd, q, 'field arrows do not match points');
      if (q.choices && new Set(q.choices).size !== q.choices.length) err(sd, q, 'repeated choice');
      for (const l of q.ladder || []) if (l.choices && !(l.correct >= 0 && l.correct < l.choices.length)) err(sd, q, 'ladder answer out of range');
      const text0 = [q.prompt, ...(q.choices || []), ...(q.intervals || []), q.hint, q.explain, ...(q.ladder || []).flatMap(l => [l.prompt, l.answer, ...(l.choices || [])])].map(words).join(' \n ');
      const text = text0.replace(/d\/d[tx]/g, ' ').replace(/\bd(t|x)\b/g, ' ');
      const m = text.match(STORY); if (m) warn(sd, q, `story word "${m[0]}"`);
      const letters = new Set();
      for (const mm of text.matchAll(/(?<![A-Za-zα-ωΑ-Ω])([A-Za-zα-ωΑ-Ω])(?![A-Za-zα-ωΑ-Ω])/g)) letters.add(mm[1]);
      const stray = [...letters].filter(c => !own.has(c) && !COMMON.has(c));
      if (stray.length) warn(sd, q, `letters not in ${sd.eq}: ${stray.join(' ')}`);
      if (/\bN\b/.test(text) && !own.has('N')) warn(sd, q, 'uses N');
      const params = ['k', 'c', 'g', 'a', 'b', 'd'].filter(p => own.has(p));
      for (const p of ['k', 'c', 'g', 'b', 'd']) if (!own.has(p) && new RegExp(`(?<![A-Za-z])${p}(?![A-Za-z])`).test(text)) warn(sd, q, `uses ${p}, which is not in the equation`);
    }
  }
}
console.log(`\n${window.SEEDS.length} seeds, ${ids.size} questions: ${errors} errors, ${warnings} things to check.`);
process.exit(errors ? 1 : 0);
