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

// Spatial view. Uses the same lesson data and progress as the card view.
window.addEventListener('DOMContentLoaded', function mountOrchard(){
  const key='odeGardenLayoutV1', byId=s=>document.getElementById(s);
  const cards=home, originalOpen=openSeed, lessonPlant=plant;
  const places=[[18,46],[50,46],[82,46],[18,79],[50,79],[82,79]];
  const names=['back left','back middle','back right','front left','front middle','front right'];
  const bloom=['#dd6047','#736ab1','#eca72c'], light=['#ffada0','#b8b0ed','#ffe593'];
  const treeNames=['Coral blossom','Blue jacaranda','Golden wattle'];
  let slots=[-1,-1,-1], view='garden', chosen=-1, just=-1, inspecting=-1;
  try{
    const data=!practice&&JSON.parse(localStorage.getItem(key));
    if(data && Array.isArray(data.slots)&&data.slots.length===3){
      slots=data.slots.map((j,i)=>Number.isInteger(j)&&j>=0&&j<6&&data.slots.indexOf(j)===i&&progress[i]>=0?j:-1);
      if(data.view==='cards')view='cards';
    }
  }catch{}
  function remember(){if(!practice)try{localStorage.setItem(key,JSON.stringify({slots,view}))}catch{canSave=false}}
  function locate(i){
    if(slots[i]<0)slots[i]=[i,4,0,2,3,5,1].find(j=>!slots.includes(j));
  }
  progress.forEach((n,i)=>{if(n>=0)locate(i)});
  remember();
  const style=document.createElement('style');
  style.textContent=`
  .orchard{width:min(1380px,92%);margin:0 auto;padding:30px 0 36px}
  .orchHead{display:flex;justify-content:space-between;align-items:center;gap:15px;margin:0 0 23px}
  .orchHead h1{font-size:clamp(39px,4.1vw,62px);margin:0;line-height:1.1}
  .viewSwitch{display:flex;padding:4px;background:#eeefe4;border:1px solid #d7dcce;border-radius:40px;gap:3px;align-items:center;flex-shrink:0}
  .viewSwitch button{display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 17px;border-radius:30px;font-weight:600;font-size:14px}
  .viewSwitch button[aria-pressed=true]{background:#245740;color:white}
  .viewSwitch svg,.orchIcon{width:18px;height:18px}
  .cardSwitch{position:absolute;z-index:2;right:5.5%;top:14px;background:#faf9ed}
  .orchBody{display:grid;grid-template-columns:clamp(245px,23%,320px) minmax(0,1fr);border:1px solid #d8dbca;background:#fffdf6;border-radius:23px;overflow:hidden;box-shadow:0 6px 26px #3a5e3110}
  .seedShelf{padding:25px 19px 22px;display:flex;flex-direction:column;gap:13px}
  .seedShelf h2{font-size:28px;letter-spacing:-.8px}.seedShelf>p,.shelfFoot{font-size:14px;color:#576b5e}
  .seedShelf>p{margin:-6px 0 3px}.packets{display:grid;gap:12px}
  .seedChoice{display:flex;align-items:center;gap:12px;padding:10px;text-align:left;border-radius:14px;background:var(--paper);border:1.5px solid #0001;min-width:0;color:#203f33;position:relative;transition:transform .18s}
  .seedChoice:hover{transform:translateY(-2px);border-color:#547351;color:#203f33}
  .seedChoice[aria-pressed=true]{box-shadow:0 0 0 2px #25583d;border-color:white}
  .seedChoice>svg{width:29%;max-width:68px;transform:rotate(-6deg);filter:drop-shadow(1px 3px 1px #724f2926)}
  .seedChoice>span{display:grid;gap:5px}.seedChoice strong{font:600 16px/1.14 Georgia,serif;letter-spacing:-.25px}
  .seedChoice i{font:italic 17px Georgia,serif}.seedChoice small{font-size:12px;font-weight:550;color:#42604b}
  .shelfFoot{margin-top:auto;padding-top:15px;border-top:1px solid #d8dece;display:flex;align-items:center;gap:8px}
  .meadow{position:relative;isolation:isolate;background:#c5db87;min-height:clamp(545px,43vw,690px);overflow:hidden}
  .meadow>.scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
  .gardenGuide{position:absolute;bottom:3.5%;left:50%;transform:translateX(-50%);display:flex;justify-content:center;align-items:center;gap:8px;width:max-content;max-width:93%;padding:10px 18px;background:#fffdf0f5;border-radius:30px;color:#244833;box-shadow:0 3px 12px #36522420;font-size:14px;font-weight:550;text-align:center;z-index:6}
  .gardenGuide button{border-left:1px solid #b5c2aa;padding-left:10px;text-decoration:underline}
  .plotSpot{position:absolute;transform:translate(-50%,-50%);width:23%;height:13%;display:grid;place-items:center;isolation:isolate;border-radius:50%;color:#315938}
  .plotSpot .earth{width:95%;height:100%;position:absolute;inset:0;margin:auto;transition:transform .15s;z-index:-1}
  .plotSpot .plus{background:#fffcef;border:1px solid #ffffffbb;box-shadow:0 3px 6px #52311730;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;font:400 27px/1 system-ui;padding-bottom:3px}
  .plotSpot:hover .earth,.plotSpot:focus-visible .earth{transform:scale(1.06)}
  .plotSpot:hover .plus,.placing .plus{background:#245740;color:white}
  .plotSpot.occupied{height:28%;transform:translate(-50%,-86%);width:26%;border-radius:15px;z-index:2}
  .plotSpot.occupied .treeArt{position:absolute;width:100%;height:116%;bottom:-3%;filter:drop-shadow(0 3px 1px #36342411);transform-origin:50% 88%;transition:transform .2s ease}
  .plotSpot.occupied:hover .treeArt{transform:scale(1.05)}
  .plotTag{position:absolute;top:96%;border:1px solid #c2a373;border-radius:6px;font:600 15px/1.15 Georgia,serif;white-space:nowrap;background:#fff5d9;color:#403f28;padding:6px 12px;box-shadow:0 2px 0 #a08359}
  .plotTag:before{content:"";position:absolute;bottom:100%;height:12px;width:5px;background:#98683d;left:calc(50% - 2px);z-index:-1}
  .plotTag small{color:#5b623f;font:500 11px system-ui;margin-left:5px}
  .plotSpot.budding .treeArt{animation:springUp .6s ease-out}
  @keyframes springUp{0%{transform:scale(.1)}70%{transform:scale(1.08)}100%{transform:scale(1)}}
  .treeSheet{padding:0;width:min(590px,94vw);max-height:92dvh;overflow:auto;overscroll-behavior:contain}
  .treeSheet h2{font-size:32px}.treeSheet .eq{font-size:23px;margin:9px 0}
  .treeTop{display:flex;padding:22px 32px 14px 20px;align-items:center;gap:18px;background:var(--paper)}
  .treeTop>.treeArt{width:26%;height:128px}.treeTop p{font-size:13px;color:#405a49;margin:0}
  .dismissTree{position:absolute;top:13px;right:13px;width:32px;height:32px;border-radius:50%;font:25px/1 system-ui;background:#fff9;display:grid;place-items:center;padding-bottom:3px}
  .treeTabs{display:flex;margin:0 24px;gap:20px;border-bottom:1px solid #d7dbca}
  .treeTabs button{font-size:14px;font-weight:600;padding:14px 0 12px;flex:1;border-bottom:3px solid transparent;white-space:nowrap}
  .treeTabs button[aria-pressed=true]{border-color:#376643;color:#215136}
  .treeBody{padding:18px 26px 16px;min-height:235px}.treeBody p{margin:0 0 12px;font-size:15px}.treeBody h3{font-size:23px;margin-bottom:12px}
  .treeBody .fact{padding:12px 14px;background:#f1f3e8;border-radius:12px;font-size:15px;margin:10px 0}
  .treeBody .fact b{display:block;margin-bottom:4px}
  .treeBody svg{width:100%;max-height:222px}.treeBody label{display:flex;align-items:center;gap:12px;margin:9px 0;font-size:14px}
  .treeBody input{flex:1;min-width:60px}.treeBody output{font-variant-numeric:tabular-nums}
  .treeActions{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:15px 25px 22px;border-top:1px solid #dedfcc}
  .treeActions .link{font-size:14px}.treeActions .primary{padding:11px 16px}
  .treePlant{background:var(--tint)}.treePlant .treeArt{max-width:100%}
  @media(max-width:1120px){.orchard{width:95%}.seedShelf{padding:20px 14px}.seedChoice{gap:8px;padding:9px}.plotTag{font-size:14px;padding:5px 8px}.plotTag small{display:block;margin:2px 0 0}.gardenGuide{font-size:13px;bottom:2%}.meadow{min-height:555px}.seedChoice i{font-size:16px}}
  @media(max-width:880px){.orchard{width:94%;padding-top:20px}.orchBody{grid-template-columns:1fr}.seedShelf{display:grid;grid-template-columns:1fr auto;padding:13px 15px 16px;gap:9px}.seedShelf>p{display:none}.seedShelf h2{font-size:22px}.packets{grid-column:1/-1;grid-row:2;grid-template-columns:repeat(3,1fr);gap:10px}.shelfFoot{grid-column:2;grid-row:1;border:none;padding:0;margin:auto;font-size:12px}.seedChoice>svg{width:25%;max-width:49px}.seedChoice strong{font-size:15px}.seedChoice small{font-size:11px}.seedChoice>span{gap:3px}.meadow{min-height:0;height:clamp(470px,68vw,585px)}.orchHead{margin-bottom:16px}.plotTag small{display:inline;margin-left:5px}}
  @media(max-width:640px){.orchHead{flex-wrap:wrap;gap:10px}.orchHead h1{font-size:clamp(30px,7vw,40px)}.viewSwitch button{font-size:12px;padding:7px 10px;gap:4px}.viewSwitch svg{height:15px;width:15px}.seedChoice{flex-direction:column;text-align:center;padding:8px 3px 7px;gap:6px}.seedChoice>svg{width:36px}.seedChoice strong{font-size:14px}.seedChoice i{display:none}.seedShelf{padding:12px 10px}.packets{gap:7px}.seedChoice>span{align-content:space-between;flex:1}.meadow{height:clamp(425px,99vw,515px)}.plotSpot{width:28%}.plotSpot.occupied{width:31%}.plotTag{font-size:12px;white-space:normal;width:max-content;max-width:99%;padding:4px 5px}.plotTag small{display:none}.gardenGuide{font-size:12px;padding:8px 12px;max-width:96%;bottom:2%}.plotSpot .plus{width:31px;height:31px;font-size:22px}.cardSwitch{right:4%;top:9px}.hero:has(.cardSwitch) .wrap{padding-top:64px}.treeTabs{gap:10px;margin:0 12px}.treeTabs button{font-size:13px}.treeTop{padding:20px 34px 12px 10px;gap:9px}.treeSheet h2{font-size:25px}.treeTop .eq{font-size:20px}.treeTop>.treeArt{height:98px}.treeBody{padding:14px 16px}.treeActions{padding:14px}.treeActions .primary{font-size:13px}.treeActions .link{font-size:13px}}
  @media(max-width:510px){.orchHead{justify-content:space-between}.orchHead h1{font-size:clamp(26px,6.6vw,33px)}.viewSwitch svg{display:none}.viewSwitch button{padding:6px 8px;font-size:11px}.viewSwitch{padding:3px;gap:0}.seedChoice strong{font-size:13px}.seedChoice small{font-size:10px}.orchBody{border-radius:16px}}
  `;
  document.head.append(style);
  const icon=(d)=>svg('0 0 24 24','<path d="'+d+'" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>','orchIcon');
  const sprout=icon('M12 21V13Q12 5 22 4Q22 14 12 13M12 16Q1 16 2 7Q11 7 12 16M6 21H18');
  const cardsIcon=icon('M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z');
  const rand=(i)=>{let x=Math.sin(i*782.431+18.2)*43758.5453;return x-Math.floor(x)};
  const group=(x,y,s,art)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';
  const ellipse=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
  const circle=(x,y,r,c)=>ellipse(x,y,r,r,c);
  const shape=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
  const stroke=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  function packetArt(i){
    const ink=inks[i];
    return svg('0 0 74 96','<rect x="2" y="3" width="70" height="90" rx="5" fill="#fff9e8" stroke="#bbac8e"/><rect x="7" y="8" width="60" height="80" rx="3" fill="'+tones[i]+'" stroke="'+ink+'" stroke-opacity=".55"/>'+stroke('M8 17H66M8 77H66',ink,.8)+ellipse(37,47,25,27,'#fff9eb')+stem(37,75,34,-1,i,.51)+rep(5,j=>circle(25+j*6,83,1.2,ink))+stroke('M24 12H50',ink,1.2))
  }
  function tree(i,n){
    const r=Math.min(1,Math.max(0,n/total(i))),k=.54+.46*Math.sqrt(r);
    const palette=[['#285c3d','#468046','#78a346','#a4bf51'],['#234f49','#397761','#609769','#a1be68'],['#3d6232','#6b8e3a','#90ac46','#b6c957']][i];
    let art=ellipse(107,187,78,10,'#39513132')+ellipse(102,181,45,8,'#9e754a')+ellipse(102,179,40,7,'#bc9258');
    const branch=(x,y,dx,dy,w)=>stroke('M'+x+' '+y+'q'+dx*.73+' '+dy*.26+' '+dx+' '+dy,'#744322',w);
    let trunk=shape('M87 182Q100 165 96 126Q91 98 101 66L107 74Q99 102 108 133Q108 165 118 182L103 178Z','#744626')+shape('M99 178Q108 155 101 126Q97 107 102 92Q100 117 107 134L110 173Z','#ac7240');
    let leaves='';
    const canopy=[[[46,91],[149,88],[75,68],[133,53],[98,39],[100,87]],[[100,38],[69,66],[129,64],[44,97],[154,92],[90,91],[120,104]],[[48,84],[154,71],[71,54],[120,44],[100,85],[143,98]]][i];
    canopy.forEach(([x,y],j)=>{
      if(j>1+r*12&&r<.36&&j!==4)return;
      trunk+=branch(101,144-j*6,x-101,y-144+j*6,Math.max(3,8-j*.7));
      const radius=(21+10*Math.min(1,r*3))*(i===1?.88:1);
      leaves+=rep(12,z=>{
        const a=z*2.4,rad=radius*(.37+.62*rand(j*149+z)),cx=x+Math.cos(a)*rad*.78,cy=y+Math.sin(a)*rad*.65;
        return ellipse(cx,cy,radius*(.53+rand(58*z+j)*.25),radius*(.54+rand(35*z+j)*.19),palette[z<4?0:z<8?1:cy<y?3:2])
      });
      leaves+=rep(14,z=>{
        const u=rand(j*51+z)*radius*1.85-radius*.9,v=rand(j*43+z)*radius*1.55-radius*.8;
        return '<ellipse transform="translate('+(x+u)+' '+(y+v)+') rotate('+(z%2?38:-38)+')" rx="5" ry="2.4" fill="'+palette[(z+2)%4]+'"/>'
      });
      leaves+=rep(r===0?0:1+Math.floor(r*7),z=>{
        const cx=x+(rand(257*j+z)*1.8-.9)*radius,cy=y+(rand(j*138+z+21)*1.5-.7)*radius;
        return rep(5,l=>circle(cx+Math.cos(l*1.257)*3.8,cy+Math.sin(l*1.257)*3.8,3.55,z%2?light[i]:bloom[i]))+circle(cx,cy,2.3,'#fff0a5')
      });
    });
    art+=group(102*(1-k),180*(1-k),k,trunk+leaves);
    art+=rep(11,j=>{let x=58+j*9;return stroke('M'+x+' 183l'+(j%2?5:-5)+' -'+(4+rand(j)*7),'#5f862e',2)});
    return svg('0 0 208 200',art,'treeArt');
  }
  function scenery(){
    const sky='<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#93cfd7"/><stop offset="1" stop-color="#fff2cf"/></linearGradient><linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#a4c46d"/><stop offset="1" stop-color="#d8e588"/></linearGradient></defs><rect width="1000" height="250" fill="url(#sky)"/>';
    const cloud=shape('M0 0C2-12 18-19 32-16C43-49 85-44 92-21Q118-28 126-8Q144-9 151 0Z','#fffbe8');
    const distant=group(64,66,.78,cloud)+group(396,85,.55,cloud)+group(845,48,.95,cloud)+group(613,42,.48,cloud)+rep(5,j=>group(290+rand(j)*155,18+rand(j+15)*34,.55+rand(j)*.4,stroke('M-11 -3Q-3 -4 0 2Q5 -5 11 -4','#547a76',2)))+
    shape('M0 149Q101 65 215 95T450 121Q620 59 766 106Q883 86 1000 110V230H0Z','#94b99c')+
    shape('M0 105Q90 91 257 146Q413 108 540 129Q810 53 1000 94V223H0Z','#759f80')+
    shape('M0 140Q135 93 327 140Q438 169 626 115Q803 77 1000 146V230H0Z','#b2c86c')+
    rep(12,j=>stroke('M'+(430+j*45)+' 173 Q'+(583+j*24)+' 120 '+(727+j*9)+' 103','#d5d982',2))+
    shape('M0 154Q233 108 504 160Q697 115 1000 147V239H0Z','#83ac58');
    function cypress(x,y,s){return group(x,y,s,stroke('M0 8V-22','#6a5736',5)+shape('M0 1C-34-1-5-105 0-108C9-102 32 0 0 1Z','#315e47')+shape('M1-106Q26-12 0-5Q6-44 1-106','#598554'))}
    const grove=[[12,167,1.13],[60,158,.78],[94,152,.66],[231,155,.61],[250,155,.82],[275,157,.52],[652,136,.42],[666,135,.54],[745,145,.73],[900,165,.83],[942,165,1.16],[975,164,.83]].map(t=>cypress(...t)).join('');
    const house=group(780,83,1.03,'<rect x="63" y="-18" width="13" height="26" fill="#ae6c4b"/>'+shape('M0 25L26-7H77L101 24V70H0Z','#f6da9c')+shape('M49 24H101V70H49Z','#e7b17a')+shape('M-7 26L24-12H83L109 26H46L24-2L2 26Z','#b35132')+shape('M23-12H83L109 21H49Z','#cf6942')+rep(7,j=>stroke('M'+(28+8*j)+' -10l23 29','#e88a58',1.6))+shape('M14 70V47A10 10 0 0 1 34 47V70Z','#5e5034')+circle(24,21,6,'#446554')+rep(2,j=>group(58+j*24,37,1,'<rect width="15" height="17" fill="#38706a"/>'+stroke('M7 0V17M0 8H15','#ffeac4',1.6))));
    const lawn=shape('M0 178Q230 157 480 173T1000 164V640H0Z','url(#lawn)')+
    shape('M0 185Q200 153 494 180T1000 169L1000 211Q650 237 375 201Q108 187 0 224Z','#93ba60')+
    shape('M0 325Q201 269 417 323Q670 363 1000 307V355Q777 411 462 362Q243 317 0 367Z','#bbd477')+
    shape('M0 510Q200 440 467 491T1000 476V558Q786 489 480 533T0 555Z','#b6d071');
    const path=shape('M801 151Q718 170 760 185C894 223 658 214 680 282C702 345 852 342 1000 327V375C780 394 650 352 635 293C606 200 850 221 740 186Q710 162 801 151Z','#ecd494')+
    shape('M-20 361Q161 392 469 355Q638 335 730 349L761 369Q649 354 476 388Q209 431 -20 397Z','#eed698')+
    shape('M332 371C524 417 173 470 361 640H230C111 458 466 427 303 388Z','#efd89f')+
    rep(48,j=>ellipse(rand(j)*1000,375+Math.sin(rand(j)*6.28)*17+rand(j+22)*12,2+rand(j)*4,1.5,'#d9bc7c'));
    const hedge=rep(54,j=>{let x=j*20,y=158+9*Math.sin(j*.31);return x>706&&x<840?'':group(x,y,1,circle(0,0,13+rand(j)*17,'#517f45')+circle(-8,3,14+rand(j+1)*8,'#739e4f')+circle(-10,-3,8,'#94b451'))});
    const fence=rep(26,j=>{if(j===18||j===19||j===20)return '';return group(j*40,185+4*Math.sin(j*.4),1,stroke('M-6 -18h46M-6 -4h46','#b7996a',6)+stroke('M-6 -20h46M-6 -6h46','#f6dfab',5)+shape('M-4 5V-28L1-32L6-28V5Z','#fff0c2')+stroke('M6 4V-26','#ccae7a',2))});
    const grass=rep(200,j=>{const x=rand(j*5)*1000,y=195+rand(13*j+24)*423;if((y>332&&y<417)||(x>226&&x<398&&y>400)||(x>630&&x<770&&y<350))return '';return group(x,y,.6+rand(j)*.9,stroke('M-5 0L-8 -5M0 0L1 -8M5 0L9 -4',j%3?'#94b956':'#e8ea9d',1.9))});
    const bed=(x,y,h,k)=>group(x,y,h,shape('M0 0Q-14-37-32-37Q-25-7 0 0M0 0Q12-54 29-49Q22-8 0 0','#507f44')+shape('M0 0Q-8-45 4-60Q17-30 0 0','#779948')+stroke('M1 -3Q-8-26-5-47','#436e38',2)+rep(6,z=>circle(-5+Math.cos(z*1.047)*6,-47+Math.sin(z*1.047)*6,4.8,['#fff9df','#ee714b','#ffd359','#a999de'][k]))+circle(-5,-47,4,'#e69b2e'));
    const edges=rep(69,j=>bed((j%2?1000:0)+(j%2?-1:1)*rand(5*j)*46,220+rand(j+35)*440,.5+rand(j+59)*.9,j%4))+
    rep(72,j=>bed(1000*rand(j+15),660+rand(j+22)*40,.95+rand(j+37)*.65,j%4))+
    rep(49,j=>{const x=rand(357+j)*990;return (x>697&&x<822)?'':bed(x,195+rand(j)*14,.28+rand(j+7)*.27,j%4)});
    const sun=circle(190,54,43,'#ffeda582')+circle(190,54,33,'#ffdc7a');
    return '<svg class="scene" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">'+sky+sun+distant+grove+house+lawn+path+hedge+fence+grass+edges+'</svg>'
  }
  const scene=scenery();
  const soil='<svg class="earth" viewBox="0 0 200 75" preserveAspectRatio="none" aria-hidden="true">'+ellipse(100,42,97,31,'#82a74280')+ellipse(100,36,92,29,'#af7747')+ellipse(100,32,90,26,'#c9915a')+rep(23,i=>ellipse(100+Math.cos(i)*rand(i)*82,32+Math.sin(i)*rand(i)*22,2+rand(i)*3,1.7,i%3?'#ab703f':'#ecc28b'))+'<ellipse cx="100" cy="33" rx="86" ry="24" fill="none" stroke="#ffe6ae" stroke-width="2" stroke-dasharray="6 5"/></svg>';
  const toggle=()=>'<div class="viewSwitch '+(view==='cards'?'cardSwitch':'')+'" role="group" aria-label="Garden view"><button data-view="garden" aria-pressed="'+(view==='garden')+'">'+sprout+'Garden</button><button data-view="cards" aria-pressed="'+(view==='cards')+'">'+cardsIcon+'Cards</button></div>';
  function wireSwitch(){
    document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;remember();home()})
  }
  function beds(){
    const placing=chosen>=0,moving=placing&&slots[chosen]>=0;
    byId('packets').innerHTML=seeds.map((s,i)=>'<button class="seedChoice" aria-pressed="'+(chosen===i)+'" data-seed="'+i+'" style="--paper:'+tones[i]+'">'+packetArt(i)+'<span><strong>'+s.title+'</strong><i>'+s.eq+'</i><small>'+(slots[i]<0?(chosen===i?'Choose a spot':'Plant seed'):(progress[i]===total(i)?'In bloom':progress[i]+' of '+total(i)+' stages'))+'</small></span></button>').join('');
    const spots=byId('spots');spots.className=placing?'placing':'';
    spots.innerHTML=places.map(([x,y],j)=>{
      const i=slots.indexOf(j),taken=i>=0;
      const desc=taken?seeds[i].title+', '+names[j]+', '+progress[i]+' of '+total(i)+' stages':(placing?(moving?'Move ':'Plant ')+seeds[chosen].title+' at ':slots.every(s=>s>=0)?'Move a tree to ':'Choose a seed for ')+names[j];
      return '<button class="plotSpot '+(taken?'occupied':'')+(taken&&i===just?' budding':'')+'" style="left:'+x+'%;top:'+y+'%" data-spot="'+j+'" aria-label="'+desc+'" title="'+desc+'">'+(taken?tree(i,progress[i])+'<span class="plotTag">'+seeds[i].title+'<small>'+progress[i]+'/'+total(i)+'</small></span>':soil+'<span class="plus">+</span>')+'</button>'
    }).join('');
    just=-1;
    byId('statusSeed').innerHTML=sprout+slots.filter(j=>j>=0).length+' of 3 planted';
    byId('guide').innerHTML=placing?(moving?'Move ':'Plant ')+seeds[chosen].title+' in an empty spot. <button id="cancelPlace">Cancel</button>':slots.every(j=>j>=0)?'Select a tree to explore its equation.':slots.some(j=>j>=0)?'Choose a seed or explore a tree.':'Choose a seed, then select a planting spot.';
    if(placing)byId('cancelPlace').onclick=()=>{chosen=-1;beds()};
    document.querySelectorAll('[data-seed]').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.seed;
      if(slots[i]>=0){inspect(i);return}
      chosen=chosen===i?-1:i;beds();byId('packets').children[i].focus({preventScroll:true})
    });
    document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{
      const j=+b.dataset.spot,i=slots.indexOf(j);
      if(i>=0){inspect(i);return}
      if(chosen<0){chooseAt(j);return}
      place(chosen,j)
    })
  }
  function place(i,j){
    const first=progress[i]<0;slots[i]=j;chosen=-1;just=i;
    if(first){progress[i]=0;save()}
    remember();beds();byId('spots').children[j].focus({preventScroll:true});
    byId('guide').innerHTML=first?seeds[i].title+' planted! <button id="startNow">Start lesson →</button>':'Tree moved. Your progress is saved.';
    if(first)byId('startNow').onclick=()=>openSeed(i)
  }
  function chooseAt(j){
    const relocate=slots.every(s=>s>=0);
    const available=seeds.map((s,i)=>relocate||slots[i]<0?'<button class="seedChoice" data-pick="'+i+'" style="--paper:'+tones[i]+'">'+packetArt(i)+'<span><strong>'+s.title+'</strong><i>'+s.eq+'</i></span></button>':'').join('');
    
    sheet.innerHTML='<div class="treeBody"><button class="dismissTree" aria-label="Close">×</button><h2 id="treeTitle">'+(relocate?'Move a tree':'Choose a seed')+'</h2><p>'+(relocate?'Select a tree to move to the ':'Plant in the ')+''+names[j]+' spot.</p><div style="display:grid;gap:10px">'+available+'</div></div>';
    sheet.querySelector('.dismissTree').onclick=()=>sheet.close();
    sheet.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{sheet.close();place(+b.dataset.pick,j)});
    sheet.showModal()
  }
  const sheet=document.createElement('dialog');sheet.className='treeSheet';sheet.setAttribute('aria-labelledby','treeTitle');document.body.append(sheet);
  sheet.onclick=e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}};
  home=function(){
    chosen=-1;just=-1;
    progress.forEach((n,i)=>{if(n>=0)locate(i)});remember();
    if(view==='cards'){
      cards();document.querySelector('.hero').insertAdjacentHTML('afterbegin',toggle());wireSwitch();return
    }
    show('<section class="orchard"><div class="orchHead"><h1>Garden of <em>Examples</em></h1>'+toggle()+'</div><div class="orchBody"><aside class="seedShelf"><h2>Seed collection</h2><p>Pick an equation to grow.</p><div class="packets" id="packets"></div><div class="shelfFoot" id="statusSeed"></div></aside><div class="meadow" role="region" aria-label="Garden planting area">'+scene+'<div id="spots"></div><div id="guide" class="gardenGuide" role="status"></div></div></div>'+(canSave?'':'<p>Progress is available only until you reload this page.</p>')+'</section>');
    beds();wireSwitch()
  };
  openSeed=function(i){
    locate(i);remember();originalOpen(i)
  };
  plant=function(i,n){
    return view==='garden' && n>=0?tree(i,n):lessonPlant(i,n)
  };
  const facts=[
    [
      ['x = 0  ·  Unstable','A tiny positive population grows away from zero. Negative states decrease further, outside the population model.'],
      ['x = c  ·  Asymptotically stable','Every solution starting at x₀ > 0 tends to c as time increases. A nonconstant solution cannot reach c in finite time.']
    ],[
      ['x = 0  ·  Globally asymptotically stable','The velocity has the opposite sign to x. From either side, the state moves toward zero.'],
      ['Why it never crosses','The exact solution is x(t) = x₀ exp(−t). The exponential factor is positive for every finite time.']
    ],[
      ['(0, 0)  ·  Stable center','Both velocity components vanish only at the origin. A small displacement stays small forever.'],
      ['Why it does not attract','The derivative of x² + y² is 2xy − 2yx = 0. Every nonzero orbit stays at a fixed distance from the origin.']
    ]
  ];
  const meanings=[
    [['Limited resources','For a population x, the per-capita growth rate k(c − x) falls as x grows. The carrying capacity c is the level at which births and losses balance.'],['A spreading rumor','When x out of c people know a rumor, there are x(c − x) possible pairs with one informed and one uninformed person. The rate peaks at x = c/2.']],
    [['Cooling toward room temperature','Let x be the difference between an object’s temperature and the room temperature. In suitable time units, Newton’s law of cooling gives ẋ = −x.'],['A constant half-life','Every interval of length ln 2 halves the magnitude of the temperature difference. A cold object warms and a hot one cools.']],
    [['A mass on a spring','Let x be displacement from rest and y the velocity. With unit mass, unit spring constant and no friction, the restoring force is −x.'],['Reading the orbit','At the left and right turning points, velocity is zero. At x = 0 the speed is largest. Every nonzero orbit takes time 2π to complete one revolution.']]
  ];
  function inspect(i){
    inspecting=i;const s=seeds[i],n=progress[i];
    sheet.innerHTML='<div class="treeTop" style="--paper:'+tones[i]+'">'+tree(i,n)+'<div><p>'+treeNames[i]+' · '+n+' of '+total(i)+' stages</p><h2 id="treeTitle">'+s.title+'</h2><div class="eq">'+s.eq+'</div>'+(i===0?'<p>k > 0, c > 0</p>':'')+'</div></div><button class="dismissTree" aria-label="Close tree">×</button><div class="treeTabs" role="group" aria-label="Explore equation">'+['Phase portrait','Equilibria','Meaning'].map((text,k)=>'<button data-panel="'+k+'">'+text+'</button>').join('')+'</div><div class="treeBody" id="treeDetails"></div><div class="treeActions"><button class="link" id="moveTree">Move tree</button><button class="primary" id="treeLesson">'+(n===0?'Start lesson':n===total(i)?'Open full lab':'Continue lesson')+go+'</button></div>';
    sheet.querySelector('.dismissTree').onclick=()=>sheet.close();
    sheet.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>panel(+b.dataset.panel));
    byId('moveTree').onclick=()=>{sheet.close();chosen=i;beds();byId('cancelPlace').focus({preventScroll:true})};
    byId('treeLesson').onclick=()=>{sheet.close();chosen=-1;openSeed(i)};
    panel(0);sheet.showModal();sheet.scrollTop=0
  }
  function panel(p){
    const i=inspecting,body=byId('treeDetails');
    sheet.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.panel===p));
    if(p){body.innerHTML=(p===1?facts:meanings)[i].map(([t,v])=>'<div class="fact"><b>'+t+'</b>'+v+'</div>').join('');return}
    const osc=i===2;
    const slider=(label,name,min,max,step,value)=>'<label>'+label+'<input type="range" id="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output for="'+name+'" id="'+name+'Out"></output></label>';
    body.innerHTML='<p>'+(osc?'Follow a clockwise orbit starting at (r, 0). The orange arrow shows the velocity vector at the moving point, scaled for display.':i===0?'Here k = c = 1. Move x along the phase line. Compare the arrow with the sign of the velocity on the graph below.':'Move x along the phase line. The graph below shows how the velocity changes with position.')+'</p><div id="portrait"></div>'+(osc?slider('Radius r','radius',0,2,.05,1.5)+slider('Time t','position',0,6.28,.01,.6):slider('State x','position',i===0?-.5:-2,i===0?1.5:2,.05,i===0?.35:1))+'<div class="fact" id="phaseRead" aria-live="polite"></div>';
    const text=(x,y,v,c='#345445')=>'<text font-family="system-ui" text-anchor="middle" font-size="14" x="'+x+'" y="'+y+'" fill="'+c+'">'+v+'</text>';
    const arrow=(x,y,dx,dy,col)=>{
      const a=Math.atan2(dy,dx),u=x+dx,v=y+dy;
      return stroke('M'+x+' '+y+'L'+u+' '+v,col,2.6)+stroke('M'+(u-8*Math.cos(a-.6))+' '+(v-8*Math.sin(a-.6))+'L'+u+' '+v+'L'+(u-8*Math.cos(a+.6))+' '+(v-8*Math.sin(a+.6)),col,2.6)
    };
    const orange='#ba4829',ink='#285d43',faint='#a9baab';
    const point=(x,y)=>circle(x,y,7,'#fffdf6')+circle(x,y,5.1,orange);
    const number=x=>Math.abs(x)<.00005?'0':String(+x.toFixed(4));
    function draw(){
      const a=+byId('position').value;byId('positionOut').textContent=a.toFixed(2);
      let picture='',read='';
      if(osc){
        const r=+byId('radius').value;byId('radiusOut').textContent=r.toFixed(2);
        const x=r*Math.cos(a),y=-r*Math.sin(a),px=230+42*x,py=113-42*y;
        picture=stroke('M115 113H345M230 10V214',faint,1.4)+text(359,118,'x')+text(245,16,'y')+
        rep(2,j=>'<circle cx="230" cy="113" r="'+(42*(j+1))+'" stroke="#d9dfcd" stroke-dasharray="4 4" fill="none"/>')+
        '<circle cx="230" cy="113" r="'+(r*42)+'" stroke="'+ink+'" stroke-width="2.5" fill="none"/>'+stroke('M230 113L'+px+' '+py,faint,1.3)+circle(230,113,3.5,ink)+(r>0?arrow(px,py,19*y,19*x,orange):'')+point(px,py);
        read='(x, y) ≈ ('+number(x)+', '+number(y)+'). '+(r===0?'At rest at the origin.':'The distance from the origin stays '+number(r)+'.')
      }else{
        const v=x=>i===0?x*(1-x):-x, X=x=>230+(x-(i===0?.5:0))*(i===0?193:96.5),Y=y=>(i===0?118:147)-y*(i===0?108:31);
        picture=stroke('M26 32H434',faint,2)+text(447,37,'x')+
        (i===0?[[.5,1],[-.25,-1],[1.25,-1]]:[[-1,1],[1,-1]]).map(([x,d])=>arrow(X(x)-d*16,32,d*32,0,ink)).join('')+
        (i===0?[0,1]:[0]).map(x=>circle(X(x),32,5,ink)+text(X(x),57,x)).join('')+
        stroke('M26 '+Y(0)+'H434M'+X(0)+' 78V219',faint,1.5)+text(448,Y(0)+5,'x')+text(X(0)-14,84,'ẋ')+
        stroke(rep(101,j=>{const x=i===0?j/50-.5:j/25-2;return(j?'L':'M')+X(x)+' '+Y(v(x))}),ink,2.6)+
        '<path d="M'+X(a)+' 32V'+Y(v(a))+'" stroke="'+orange+'" stroke-dasharray="4 4" fill="none"/>'+point(X(a),32)+point(X(a),Y(v(a)));
        read='ẋ = '+number(v(a))+'   ·   '+(v(a)===0?'Equilibrium. The state stays fixed.':v(a)>0?'Positive velocity. The state moves right.':'Negative velocity. The state moves left.')
      }
      byId('portrait').innerHTML=svg('0 0 460 226',picture);byId('phaseRead').textContent=read
    }
    body.querySelectorAll('input').forEach(input=>input.oninput=draw);draw()
  }
  const help=document.querySelector('dialog:not(.treeSheet)');
  help.innerHTML='<h2>Grow an equation</h2><p>Choose a seed, then select an empty spot. You can also start by choosing a spot. Each equation grows into one tree.</p><p>Select a tree to explore its phase portrait, equilibria and meaning. Choose Move tree to change its location. Continue the lesson to grow the tree and collect field notes.</p><p>Garden and Cards share your progress in this browser. Practice mode is temporary.</p><button class="primary" onclick="this.closest(\'dialog\').close()">Got it</button>';
  if(!(practice&&location.hash==='#logistic'))home();
});
