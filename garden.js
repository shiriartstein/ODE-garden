// Escape lesson text before rendering it in the student interface.

function safe(value) {
  if (Array.isArray(value)) return value.map(safe);
  if (typeof value !== 'string') return value;
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
const seeds = ['logistic','decay','oscillator'].map(key => {
  const lesson = lessons[key];
  return {title:safe(lesson.title), eq:safe(lesson.eq),
    steps:lesson.steps.map(q=>safe([q.topic,q.question,q.choices,q.correct,q.hint,q.discovery]))};
});
const total = i => seeds[i].steps.length;
const stage = (i,n) => n<=0 ? 0 : n>=total(i) ? 4 : 1+Math.floor(3*(n-1)/(total(i)-1));
let progress=[-1,-1,-1],id=0,pick,arrows,canSave=true;
const practice = location.search.includes('practice=1');
if(!practice)try{const a=JSON.parse(localStorage.getItem('odeGarden1'));if(Array.isArray(a)&&a.length===3&&a.every(v=>Number.isInteger(v)&&v>=-1&&v<=1000))progress=a.map((v,i)=>Math.min(v,total(i)))}catch{canSave=false}

function save(){if(practice)return;try{localStorage.setItem('odeGarden1',JSON.stringify(progress))}catch{canSave=false}}

function show(content,tab='garden'){main.innerHTML=content;for(let t of ['garden','book'])document.getElementById(t).classList.toggle('active',tab===t);window.scrollTo(0,0)}
const go='<span aria-hidden="true" style="font-size:20px;line-height:1">→</span>',back='<button class="link back" onclick="home()">← &nbsp; My garden</button>';

function theme(i){return '--tint:'+tones[i]+';--ink:'+inks[i]}

function plant(i,n){n=stage(i,n);return svg('0 0 250 240','<ellipse cx="125" cy="216" rx="88" ry="9" fill="#87663b" opacity=".12"/><path fill="#866044" d="M48 215Q119 172 202 215Z"/>'+ (n===0?'<ellipse cx="125" cy="192" rx="16" ry="9" transform="rotate(-27 125 192)" fill="#ac6935" stroke="#754329" stroke-width="2"/><path d="M115 198q8-10 20-11" stroke="#f6c68f" fill="none"/>':stem(125,201,[0,50,99,126,146][n],-4,i,[0,.65,1,1.12,1.23][n],n)+(n===4?stem(114,205,92,-50,i,.64)+stem(140,206,107,48,i,.68):'')),'grow')}

function home(){show('<section class="hero">'+landscape()+'<div class="wrap"><div class="eyebrow">Ordinary differential equations</div><h1>Garden of <em>Examples</em></h1><p>Plant an equation. Grow your understanding with each question, from equilibria to phase portraits.</p></div></section><section class="wrap section"><div class="row"><h2>'+(progress.every(p=>p<0)?'Choose a seed':'My garden')+'</h2><div class="count">'+progress.filter((p,i)=>p===total(i)).length+' of 3 in bloom</div></div><div class="grid">'+seeds.map((s,i)=>{let n=progress[i];return '<article class="card" style="'+theme(i)+'"><div class="art"><span class="num">'+(n<0?'Seed 0'+(i+1):n===total(i)?'In bloom':n+' / '+total(i))+'</span>'+(n<0?packet(i):plant(i,n))+'</div><div class="info"><h3>'+s.title+'</h3><div class="eq">'+s.eq+'</div><button class="primary" onclick="openSeed('+i+')" aria-label="'+(n<0?'Plant ':n===total(i)?'Explore ':'Continue ')+s.title+'">'+(n<0?'Plant seed':n===total(i)?'Explore portrait':'Continue growing')+go+'</button></div></article>'}).join('')+'</div>'+(canSave?'':'<p>Progress is available only until you reload this page.</p>')+'</section>')}

function notes(){show('<section class="wrap section notes">'+back+'<h2>Field notes</h2><p class="muted" style="margin:12px 0">Each discovery is recorded here as your garden grows.</p>'+seeds.map((s,i)=>'<article class="panel"><h3>'+s.title+'</h3><div class="eq">'+s.eq+'</div>'+s.steps.slice(0,Math.max(0,progress[i])).map(q=>'<div class="note"><b>'+q[0]+'</b>'+q[5]+'</div>').join('')+'<button class="primary" onclick="openSeed('+i+')">'+(progress[i]===total(i)?'Explore portrait':progress[i]<0?'Plant seed':'Continue growing')+go+'</button></article>').join('')+'</section>','book')}

function side(){let n=progress[id],s=seeds[id];return '<aside class="panel plant" style="'+theme(id)+'"><h3>'+s.title+'</h3><div class="eq">'+s.eq+'</div>'+plant(id,n)+'<b>'+['Seed','Sprout','Leaves','Bud','In bloom'][stage(id,n)]+'</b><div class="bar">'+rep(total(id),i=>'<span class="'+(i<n?'done':'')+'"></span>')+'</div><small>'+n+' of '+total(id)+' discoveries</small></aside>'}

function layout(x){show('<section class="wrap section">'+back+'<div class="layout">'+side()+'<article class="panel work">'+x+'</article></div></section>')}

function resumeSeed(){openSeed(id)}

function replant(){progress[id]=0;save();resumeSeed()}

function openSeed(i){id=i;if(progress[i]<0){progress[i]=0;save()}let n=progress[i];if(n===total(i))return explore();let q=seeds[i].steps[n];pick=undefined;arrows=Array(q[3].length||0).fill('?');
layout('<div class="eyebrow">Question '+(n+1)+' of '+total(id)+'</div><h2>'+q[0]+'</h2><p>'+q[1]+'</p><div id="answers">'+(q[2]?q[2].map((a,j)=>'<button class="choice" aria-pressed="false" onclick="selectAnswer('+j+')"><span class="letter">'+'ABC'[j]+'</span>'+a+'</button>').join(''):'')+'</div><div id="message" role="status"></div><div class="row actions"><button class="link" onclick="hint()">Show hint</button><button class="primary" id="check" disabled onclick="check()">Check answer '+go+'</button></div>');if(!q[2])line()}
const el=x=>document.getElementById(x);

function line(){el('answers').innerHTML='<div style="display:flex;align-items:center;justify-content:space-around;margin:32px 0;background:linear-gradient(transparent 48%,#567460 48% 52%, transparent 52%)">'+arrows.map((a,j)=>'<button aria-label="'+['Left interval',id===0?'Middle interval':'Right interval','Right interval'][j]+', '+a+'" class="choice" style="width:auto;justify-content:center;font-size:26px;padding:3px 16px" onclick="flip('+j+')">'+a+'</button>'+(j<arrows.length-1?'<b style="background:#fffef9;padding:6px">'+j+'</b>':'')).join('')+'</div>'}

function flip(j){arrows[j]=arrows[j]==='→'?'←':'→';line();el('answers').querySelectorAll('button')[j].focus();pick=arrows.join('');el('check').disabled=pick.includes('?');el('message').innerHTML=''}

function selectAnswer(j){pick=j;document.querySelectorAll('.choice').forEach((b,k)=>{b.classList.toggle('selected',k===j);b.setAttribute('aria-pressed',k===j)});el('check').disabled=false;el('message').innerHTML=''}

function hint(prefix=''){el('message').innerHTML='<div class="feedback hint">'+prefix+seeds[id].steps[progress[id]][4]+'</div>'}

function check(){let n=progress[id],q=seeds[id].steps[n];if(pick!==q[3]){hint('<b>Try again. </b>');return}progress[id]++;save();document.querySelector('aside').outerHTML=side();document.querySelectorAll('.choice').forEach(b=>b.disabled=true);el('message').innerHTML='<div class="feedback"><b>'+(n+1===total(id)?'Your plant is in bloom!':'Correct!')+'</b> '+q[5]+'</div>';document.querySelector('.actions').innerHTML='<button class="link" onclick="notes()">Field notes</button><button id="next" class="primary" onclick="resumeSeed()">'+(n+1===total(id)?'Explore portrait':'Next question')+go+'</button>';el('next').focus({preventScroll:true});if(innerWidth<=760)window.scrollTo(0,0)}

function explore(){let osc=id===2;
layout('<div class="eyebrow">In bloom · Interactive lab</div><h2>'+(osc?'A circle in phase space':'From motion to a curve')+'</h2><p>'+(osc?'Start at (a, 0). Vary a and watch the orbit and its horizontal coordinate x(t).':'Change the initial value. Compare the direction on the phase line with the slope of the solution.')+'</p><div class="plot"><label>'+(osc?'a':'x₀')+' <input aria-label="Initial value" type="range" id="initial" min="'+(id===0?0:-2)+'" max="2" step=".05" value="'+(id===0?.15:1.5)+'" oninput="plot()"><output id="val"></output></label><div id="chart"></div><label>Time <input aria-label="Time" id="time" type="range" min="0" max="'+(osc?6.28:6)+'" step=".01" value="0" oninput="plot()"><output id="timeval"></output></label></div><p id="readout" aria-live="polite"></p><p class="muted">'+['Try x₀ = 0, 0.1, 1 and 1.4. This graph shows nonnegative initial values. For x₀ < 0 the solution diverges to −∞ in finite forward time.','Compare x₀ = 1 and −1. Which feature of the equation explains the reflection symmetry?','Compare a = 0.5 and a = 2. Does the time for one revolution depend on the radius?'][id]+'</p><div class="row actions"><button class="link" onclick="notes()">Field notes</button><button class="primary" onclick="home()">My garden '+go+'</button></div><details style="margin-top:24px"><summary style="cursor:pointer">Practice again</summary><p>Replanting clears this equation’s discoveries.</p><button class="link" onclick="replant()">Clear and replant this seed</button></details>');plot()}

function plot(){let a=+el('initial').value,t=+el('time').value,osc=id===2,T=osc?2*Math.PI:6,f=u=>osc?a*Math.cos(u):id?a*Math.exp(-u):a/(a+(1-a)*Math.exp(-u)),x=f(t),y=-a*Math.sin(t);el('val').value=a.toFixed(2);el('timeval').value=t.toFixed(2);
let X=u=>42+406*u/T,Y=v=>id?131-v*48:225-v*96;
let path=(d,col='#6e8173',w=1)=>'<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" fill="none"/>',txt=(u,v,z)=>'<text x="'+u+'" y="'+v+'" font-size="15" text-anchor="middle" fill="#33543d">'+z+'</text>',dot=(u,v,r=6,c='#c34c27')=>'<circle cx="'+u+'" cy="'+v+'" r="'+r+'" fill="'+c+'"/>',circle=(u,v,r)=>'<circle cx="'+u+'" cy="'+v+'" r="'+r+'" fill="none" stroke="#316c53" stroke-width="2"/>';
let chart=rep(7,j=>path('M'+X(j)+' 23V225','#dce4d9')+txt(X(j),248,j))+rep(id?5:3,j=>{let v=id?j-2:j;return path('M42 '+Y(v)+'H448','#dce4d9')+txt(21,Y(v)+5,v)})+path('M42 15V225M42 '+Y(0)+'H455')+txt(461,248,'t')+txt(22,16,'x')+path(rep(241,j=>(j?'L':'M')+X(T*j/240)+' '+Y(f(T*j/240))),'#276547',3)+path('M'+X(t)+' '+Y(0)+'V'+Y(x),'#cb7a42')+dot(X(t),Y(x));
let portrait;if(osc){portrait=path('M123 113H357M240 7V220')+txt(367,118,'x')+txt(253,16,'y')+circle(240,113,Math.abs(a)*48)+dot(240+48*x,113-48*y);if(a!==0)portrait+=path('M'+(240+48*Math.abs(a)-6)+' 103l6 10 6-10','#276547',2)}
else{let u=v=>id?240+92*v:139+143*v;portrait=path('M24 31H456')+(id?[0]:[0,1]).map(v=>dot(u(v),31,4,'#22543e')+txt(u(v),56,v)).join('')+(id?[[125,1],[350,-1]]:[[75,-1],[211,1],[372,-1]]).map(([p,d])=>path('M'+(p-14*d)+' 31h'+28*d+'l'+(-8*d)+' -6m'+(8*d)+' 6l'+(-8*d)+' 6','#24523d',2.5)).join('')+dot(u(x),31)}
el('chart').innerHTML=svg('0 0 480 '+(osc?228:64),portrait)+svg('0 0 480 260',chart);el('readout').textContent='At t = '+t.toFixed(2)+',  x = '+x.toFixed(3)+(osc?' and y = '+y.toFixed(3):' and ẋ = '+(id?-x:x*(1-x)).toFixed(3))+'.'}
home()
