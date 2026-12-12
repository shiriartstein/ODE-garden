# ODE Garden

A companion site for an ordinary differential equations course. Each equation from the course
notes is a seed; students plant it in their own garden and it grows as they learn. Every topic
taught in class opens new questions on every plant, and a plant flowers when all its topics are
done. Each flower is drawn from its own equation's phase portrait.

**Play it:** on GitHub Pages the garden is at `/garden/`.

## What is here

| Path | What it is |
|---|---|
| `garden/index.html` | The game: seed store, planting, questions with ladders, coins, the lecturer panel. Generated; see below. |
| `garden/course.js` | **Edit this when you teach a new topic.** `lecture:` is how many of the ten topics are open (1 to 10); `passcode:` opens the lecturer panel. |
| `garden/seeds.js` | Every seed and its questions. Generated from the sources below. |
| `garden/src/content/seeds/` | Every seed's questions, one file per seed: real questions by topic, each with a hint, an explanation and a ladder, plus the first-guess question. `mysteries.js` holds the mystery packets. All drafts for the lecturer's review. |
| `garden/src/content/build-seeds.js` | Builds `seeds.js` from those files, with names and looks from the earlier prototype's `seed-catalog.js`. |
| `garden/src/content/lint.js` | Checks every question before review: answers in range, a ladder on every question, and no symbol or story that is not in the seed's equation. |
| `garden/src/` | The game itself: `game.js` (planting, questions, coins, saving), `shop.js` (the seed store: shelves and packets), `flowers3.js` (flowers of the newer seeds), `linear.js` (linear seeds: the student types a 2 × 2 or 3 × 3 matrix A, and its eigenvalues, type, questions, ladders and flower are worked out in the page, exactly with fractions when every entry is rational), `plants.js` (how plants grow), `scene.js` (the painted garden), `shell.html` (page layout), `build.js`. |
| `garden/src/herbarium/` | The botanical-plate drawing engine: leaves, stems and a flower computed for each equation. |
| `DESIGN.md` | The design decisions so far. |
| `index.html` and the other files at the top | The earlier prototype (see `START-HERE.txt`). Its lesson files are still the source for most questions. |

Progress is saved in the student's browser (localStorage) for now; the university system will
replace that. `DESIGN.md` lists what it needs to store.

## Rebuilding

After changing a source file, run from the top of the repository (Node.js 18 or later):

```
node garden/src/content/build-seeds.js . garden/seeds.js   # after changing questions
node garden/src/content/lint.js garden/seeds.js            # then check them
node garden/src/build.js                                   # after changing the game or drawings
```

## Testing checklist

- Buy a seed, plant it, seal a guess, answer questions; wrong answers open the ladder.
- Coins come only from real questions; exam seeds cost more.
- Raising `lecture:` in `course.js` turns pencil sketches into ink on every plant.
- A plant whose topics are all answered flowers; the card compares the first guess with what was found.
- Reloading keeps the garden.
