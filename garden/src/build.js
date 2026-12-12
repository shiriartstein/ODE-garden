// Builds the playable garden: writes garden/index.html (engine + plants + scene + game), next to course.js and seeds.js.
const fs = require('fs'), path = require('path');
const lib = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const engine = require('./engine-build.js');
const code = engine + '\n' + ['flowers3.js', 'plants.js', 'scene.js', 'linear.js', 'game.js', 'shop.js'].map(lib).join('\n');
const out = process.argv[2] || path.join(__dirname, '..');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), lib('shell.html').replace('/*ENGINE*/', () => code));
console.log('built', path.join(out, 'index.html'), fs.statSync(path.join(out, 'index.html')).size, 'bytes');
