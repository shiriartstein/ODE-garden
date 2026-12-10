
const main=document.querySelector('main'),rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),svg=(v,c,cl='')=>'<svg aria-hidden="true" class="'+cl+'" viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg">'+c+'</svg>';
const colors=['#d95531','#5f6bb0','#efae2d'],tones=['#f6e5d5','#e6e9f5','#f6edd0'],inks=['#963f28','#424c87','#80591e'];
function flower(k,x,y,s,a=0){
let n=[5,8,14][k],c=colors[k],dark=['#ad3620','#414c91','#cd751b'][k];
return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+rep(n,i=>'<g transform="rotate('+360*i/n+')"><path fill="'+(i%3?c:dark)+'" d="'+['M0 2Q-25-8-21-25Q-13-36-6-32Q1-40 10-34Q26-35 22-19Q16-5 0 2','M0 0Q-17-18-10-32L-6-29L-3-39L2-32L8-38L9-29L14-32Q14-11 0 0','M0 0Q-15-21 0-43Q13-27 0 0'][k]+'"/><path d="M0 -5L-3 -24M1 -6L4 -19" stroke="#fff4ce" opacity=".38" fill="none"/></g>')+'<circle r="'+(k===2?16:10)+'" fill="#383926"/>'+rep(16,i=>'<circle cx="'+Math.cos(i*2.4)*Math.sqrt(i)*2.9+'" cy="'+Math.sin(i*2.4)*Math.sqrt(i)*2.9+'" r="1.5" fill="'+(k===2?'#a26427':'#f9d16a')+'"/>')+'</g>'}
function stem(x,y,h,w,k,s,stage=4){
let t=y-h,b=x+w;
return '<g><path d="M'+x+' '+y+'q'+(-w*.4)+' '+(-h*.58)+' '+w+' '+(-h)+'" fill="none" stroke="#335d41" stroke-width="'+(1.4+s*1.6)+'"/>'+rep(stage===1?2:4,i=>'<g transform="translate('+(x+w*(i*.11-.04))+' '+(y-h*(.16+i*.145))+') scale('+((i%2?1:-1)*s)+' '+s+') rotate('+(i*6-12)+')"><path fill="'+['#4e783e','#285d46','#739147','#3c6441'][i]+'" d="M0 0Q8-31 48-30Q37-2 0 0"/><path stroke="#bfca85" fill="none" d="M0 0Q20-14 39-25"/></g>')+(stage===4?flower(k,b,t,s,w):stage===3?'<ellipse fill="'+colors[k]+'" cx="'+b+'" cy="'+t+'" rx="10" ry="16"/><path fill="#426c3b" d="M'+b+' '+(t+13)+'q-13-4-11-17l11 10 11-10q2 13-11 17"/>':'')+'</g>'}
function packet(k){return svg('0 0 360 170','<circle cx="180" cy="113" r="94" fill="#fffdf2" opacity=".54"/>'+rep(11,i=>'<path d="M'+(70+i*23)+' '+(50+Math.sin(i*39)*30)+'v8m-4-4h8" stroke="'+inks[k]+'" opacity=".35"/>')+stem(151,186,93,-28,k,.62)+stem(203,185,106,36,k,.69)+stem(179,182,130,4,k,1.07))}
function landscape(){
let c='<circle cx="485" cy="100" r="68" fill="#f4c85e"/>'+rep(3,i=>'<path transform="translate('+(215+i*210)+' '+[116,59,105][i]+')" fill="#fffdf3" d="M0 0q9-17 32-13q16-34 43-6q24-5 32 12l24 7Z"/>')+
'<path fill="#c8d3a7" d="M0 340Q175 187 304 198T571 149Q710 90 850 135V350H0"/><path fill="#92ad7a" d="M46 350Q260 140 470 192T840 200V350Z"/><path fill="#6c905c" d="M180 350Q400 243 595 178T860 164V350Z"/>'+
rep(9,i=>'<path fill="none" stroke="#b4c485" stroke-width="1.4" d="M'+(240+i*56)+' 344Q'+(350+i*37)+' 243 634 168"/>')+
[310,337,594,615,655,746,784].map((x,i)=>'<g transform="translate('+x+' '+[207,214,176,169,165,153,153][i]+') scale('+(i%2?.68:1)+')"><path fill="#355f48" d="M0 0Q-19-1-5-69Q0-100 5-69Q21-3 0 0"/><path stroke="#3d5635" stroke-width="3" d="M0 7V-51"/></g>').join('')+
'<path fill="#436c48" d="M88 350Q270 198 495 249T835 187V350"/><path fill="#254f3d" d="M215 350Q350 266 520 284T840 243V350"/>';
c+=rep(110,i=>{let x=125+(i*97)%720,y=345-(x-110)*.087-28*Math.sin(i*6.7);return '<path stroke="'+['#8ca855','#527e49','#b4bf6c'][i%3]+'" stroke-width="3" d="M'+x+' '+y+'l'+(16*Math.sin(i))+' '+(-20-i%32)+'"/>'});
c+=rep(37,i=>{let x=130+(i*211)%710;return stem(x,358,32+(x-110)*.09+(i*37)%65,24*Math.sin(i*43),i%3,.22+(i%6)*.065)});
c+=stem(407,367,143,-16,0,.92)+stem(536,367,104,22,2,.8)+stem(689,365,177,-20,0,1.03)+stem(751,365,129,22,1,.94)+stem(260,361,103,17,2,.64);
c+='<path stroke="#697a58" stroke-dasharray="4 6" fill="none" d="M45 268C190 226 88 104 166 130S114 209 218 77"/><g transform="translate(219 76) rotate(28)"><path fill="#e89437" stroke="#573e28" stroke-width="2" d="M0 0Q-37-32-29-5Q-27 6-13 6Q-20 22-5 16L0 7Q15 25 15 9L11 4Q36-9 26-23Q14-27 0 0"/><path d="M0 11V-5L-6-14M0-4L5-15" stroke="#453921" stroke-width="2" fill="none"/></g>';
return svg('0 0 820 345',c,'land').replace('aria-hidden','preserveAspectRatio="xMaxYMax meet" aria-hidden')}
