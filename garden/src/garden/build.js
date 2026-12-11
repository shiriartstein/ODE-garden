const fs=require('fs');
const code=require('./engine-build.js')+'\n'+['plants.js','scene.js','runtime.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n');
const shell=fs.readFileSync(__dirname+'/shell.html','utf8');
fs.writeFileSync(__dirname+'/../../index.html',shell.replace('/*ENGINE*/',()=>code));
console.log('index.html',fs.statSync(__dirname+'/../../index.html').size,'bytes');
