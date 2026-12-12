# ODE Garden: design decisions

Working notes from the design sessions, December 2026. This is the brief for whoever builds the
final version; storage, accounts and integration with the university system are left to them.

## What the garden is for

A place to come back to, holding the course's example equations. Students learn something in
class, then try it on the equations in their garden. Every plant is one equation.

## Topics and lectures

The course is organised into ten topics, unlocked by the lecturer as they are taught:

1. Reading the equation (order, dimension, autonomy, writing it as a system)
2. Solving explicitly (separation of variables, linear 1D, variation of parameters)
3. Equilibria and the phase line
4. Phase portraits in the plane
5. Energy and conserved quantities
6. Existence, uniqueness, blow-up, Picard iteration
7. Linear systems (eigenvalues, classification)
8. Stability by linearization
9. Lyapunov functions and LaSalle
10. Limit sets, periodic orbits, Poincaré–Bendixson

Each plant carries only the topics that make sense for its equation. When a topic is unlocked,
its questions appear on every plant in every garden. Chapters 6 (bits and pieces) and 8 (Laplace,
Fourier, series) of the notes are left out for now.

## Seeds

Sixteen seeds, taken from the examples in the notes and from past exams, sorted on shelves:
simple examples, other examples, variations, and from exam. A seed's shelf sets its growth form:
simple examples grow into wildflowers, other examples and variations into shrubs, and exam
seeds into trees. Exam seeds should cost more coins than simple ones (in
`seed-catalog.js` every seed still costs 1).

Exam questions are used only where their method is taught in this course. Kept: Picard
iteration, variation of parameters, Wronskians, the equation of variation, det e^{tA} and
volume, substitutions. Left out: Green’s functions, Sturm comparison, Euler equations, power
series, Sturm–Liouville, exact equations.

## Questions

- **Real questions** are the ones that matter, roughly at exam level. Only real questions earn
  coins and grow the plant.
- **Ladders**: each real question has an optional ladder of small steps. A strong student skips
  it; a student who is lost climbs it. It opens on request, or after a wrong answer. Ladder
  steps earn nothing and cost nothing. A real question answered after climbing the ladder still
  earns its coin.
- **Anticipation**: when a plant is first planted, the student guesses its long-term behaviour
  from the equation alone. The guess is sealed and later shown beside what was actually found.
- The pendulum is the first seed to receive a full question set.

## The plant card

Tapping a plant opens a short card: one line per topic saying what is known so far, the first
guess beside what is known now, and for each locked topic the lecture after which it opens.
No long explanations unless asked for.

## Growth and its visual language

- **Pencil**: a topic not taught yet, drawn as a faint underdrawing, so the whole plant to come
  is always visible.
- **Ink**: an open question; the leaf is drawn but not coloured.
- **Colour**: an answered question.
- **Bud**: a topic completed.
- **Flower**: every topic completed. Each flower is computed from its own equation, for example
  the pendulum's petals are its closed orbits, the predator–prey petals are Lotka–Volterra
  orbits, and the damped spring's iris ripples with its decaying solution.
- Students plant wherever they like, so no two gardens look alike. Roots stay underground and
  show only while a plant is lifted to be moved. Neighbouring plants grow around each other.

## The garden

A real garden, a little fantastical, living and growing: ink and watercolour in the style of
19th-century botanical plates. Plants sway in the wind; butterflies and bees visit the flowers;
seeds drift and petals fall; the pond ripples.

The garden is static by default, so it is quick on any machine. An **Animate** button lets the
wind, butterflies and bees move for anyone who wants to feel it alive.

## The lecturer panel

The **Lecturer** link opens a panel behind a passcode (set in `garden/course.js`). There the
lecturer can preview later lectures, give coins, answer everything and empty the garden: tools for
trying the game, which change only the browser they are used in. What students see is set by
`lecture:` in `garden/course.js`. The passcode is not real security: the file is public.

## Mystery packets

A shelf of plain brown packets marked only with a number. The equation is hidden: each topic, as it is
taught, gives clue questions built on observations (a sample that stays put, one that rises, a quantity
that stays constant), and the last clue names the equation. Then the plant shows its name and equation,
and flowers. Mysteries hold new equations only, never one sold on the shelves.

## Reviewing questions

Every question is checked by a script first (`garden/src/content/lint.js`), then reviewed by the lecturer
in a review sheet, one row per question, with a verdict and a comment.

## Later

- **Weeds** grow on plants that have not been practised for a while, and are cleared by quick
  review questions on topics already unlocked.
- Easter eggs.
- A designer to draw a kit of parts (leaves, stems, buds, flower heads) in the botanical style,
  assembled by code according to progress. The botanical plates are the brief.

## Data the final system needs

- **Course**: the current lecture (which topics are unlocked).
- **Seeds**: id, equation, shelf and price, growth form, and for each topic its real questions
  with their ladders.
- **Each student**: planted seeds with positions, answers per question, coins, anticipation
  guesses, and when each plant was last practised (for weeds).
  Also the matrices of the student's own linear seeds (each a short list of the entries as typed);
  everything else about those seeds is recomputed from the matrix.
