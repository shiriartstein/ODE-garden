// Shorthand for writing seed content.
// Q: a real question with one or several right answers (an array of indices means "select all").
// A: a real question where the student sets arrows on intervals of a phase line.
// show: a ladder step that reveals its answer. check: a ladder step with choices.
const Q = (id, prompt, choices, correct, explain, hint, ladder = []) =>
  ({ id, kind: Array.isArray(correct) ? 'many' : 'one', prompt, choices, correct, hint, explain, ladder });
const A = (id, prompt, intervals, correct, explain, hint, ladder = []) =>
  ({ id, kind: 'arrows', prompt, intervals, correct, hint, explain, ladder });
const show = (prompt, answer) => ({ prompt, answer });
const check = (prompt, choices, correct) => ({ prompt, choices, correct });
const T = (know, ...questions) => ({ know, questions });
module.exports = { Q, A, show, check, T };
