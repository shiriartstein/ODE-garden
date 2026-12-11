# ODE Garden

A companion site for an ordinary differential equations course. Each equation from the course
notes is a seed; students plant it in their own garden and it grows as they learn. Every topic
taught in class opens new questions on every plant, and a plant flowers when all its topics are
done. Each flower is drawn from its own equation’s phase portrait.

This branch is a **prototype for testing**. Answers are simulated and nothing is saved.

## What is here

| Path | What it is |
|---|---|
| `index.html` and the other files at the top | The earlier prototype: seed store, logistic lesson, Hebrew layer, lesson editors (see `START-HERE.txt`). |
| `garden/index.html` | The living garden prototype. Open it in a browser; no server or build needed. On GitHub Pages it is at `/garden/`. |
| `DESIGN.md` | The design decisions so far: topics, questions, coins, growth, art direction. |
| `garden/src/garden/` | Source of the living garden: plant growth (`plants.js`), the painted scene (`scene.js`), animation and interaction (`runtime.js`), page shell (`shell.html`). |
| `garden/src/herbarium/` | The botanical-plate drawing engine: leaves, stems, and a flower computed for each equation (`herb.js`, `herb2.js`); `botanical.js` draws Plate I (the pendulum). |

## Rebuilding the page

`garden/index.html` is generated. After changing anything in `garden/src/`, run (with Node.js 18 or later):

```
node garden/src/garden/build.js
```

To redraw the herbarium plates as SVG files (written to `herb/` and `plate/`, which git ignores):

```
node garden/src/herbarium/herb.js
node garden/src/herbarium/herb2.js
node garden/src/herbarium/botanical.js
```

## Testing checklist

- Loads quickly and animates smoothly on an older phone and on a laptop.
- Works in Safari, Chrome and Firefox; on a phone the plant card opens from the bottom.
- First-time users discover “click a plant” and “drag to replant” without help.
- “Next lecture” inks in the pencil sketches; “End of semester” brings everything into flower.
