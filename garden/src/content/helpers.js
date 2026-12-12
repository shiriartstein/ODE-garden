// Shorthand for writing seed content.
// Q: a real question with one or several right answers (an array of indices means "select all").
// A: a real question where the student sets arrows on intervals of a phase line.
// show: a ladder step that reveals its answer. check: a ladder step with choices.
const Q = (id, prompt, choices, correct, explain, hint, ladder = []) =>
  ({ id, kind: Array.isArray(correct) ? 'many' : 'one', prompt, choices, correct, hint, explain, ladder });
// F: a real question where the student sets an arrow at each marked point of a phase line: its direction and
// its length (1 short, 2 medium, 3 long; 0 for no motion). Marked right when every direction is right and the
// lengths are in the same order as the speeds. 'mid' is the point drawn between the two halves (an equilibrium).
const F = (id, prompt, points, correct, mid, explain, hint, ladder = []) =>
  ({ id, kind: 'field', prompt, points, correct, mid, hint, explain, ladder });
const A = (id, prompt, intervals, correct, explain, hint, ladder = []) =>
  ({ id, kind: 'arrows', prompt, intervals, correct, hint, explain, ladder });
const show = (prompt, answer) => ({ prompt, answer });
const check = (prompt, choices, correct) => ({ prompt, choices, correct });
const T = (know, ...questions) => ({ know, questions });
module.exports = { F, Q, A, show, check, T };
