// Extract the drawing engine from herb.js and herb2.js as browser-ready code.
const fs = require('fs');
const h1 = fs.readFileSync(__dirname + '/../herbarium/herb.js', 'utf8'), h2 = fs.readFileSync(__dirname + '/../herbarium/herb2.js', 'utf8');
let a = h1.slice(0, h1.indexOf('// ---------------- the seeds of the first batch'))
  .replace("const fs = require('fs');", '').replace("fs.mkdirSync('herb', { recursive: true });", '');
let b = h2.slice(h2.indexOf('// ---------------- more leaf shapes'), h2.indexOf('const pal ='));
module.exports = a + '\n' + b;
if (require.main === module) fs.writeFileSync(__dirname + '/engine.js', module.exports);
