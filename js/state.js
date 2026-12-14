/* Mizu Japanese · Saved progress in this browser */
/* ---------- Saved state ---------- */
const KEY='mainichi-nihongo-v1';
let S={days:[],ticks:{},cur:6,best:{},seen:{}};
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(o&&typeof o==='object')Object.assign(S,o)}catch(e){}
if(!(S.cur>=1&&S.cur<=NALL))S.cur=6;
const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof cloudPush==='function')cloudPush()};
const pad=n=>String(n).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dayNo=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const topL=()=>Math.min(S.cur,NFULL);
function act(n){if(!S.act||typeof S.act!=='object')S.act={};const k=dk(new Date());S.act[k]=(S.act[k]||0)+(n||1);clearTimeout(act.tm);act.tm=setTimeout(()=>{save();const th=$('#theat');if(th&&location.hash.replace('#','')==='today')drawHeat()},1500)}
const addAct=n=>act(n);const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function heatLv(k,set){const n=(S.act&&S.act[k])||0,ss=(S.sd&&S.sd[k])||0;if(!n&&!ss&&!set.has(k))return 0;return Math.max(n>=50?4:n>=25?3:n>=10?2:1,ss>=3?4:ss===2?3:ss===1?2:0)}
function heatHTML(){const set=new Set(S.days),today=new Date();today.setHours(12,0,0,0);const d=new Date(today);d.setDate(d.getDate()-7*52-today.getDay());
 let cols='',months='',cnt=0,lastM=-1,w=0;
 while(d<=today){let cells='';const m=d.getMonth(),first=d.getDate();for(let i=0;i<7;i++){if(d>today)cells+='<i class="hx"></i>';else{const k=dk(d),l=heatLv(k,set),n=(S.act&&S.act[k])||0;if(l)cnt++;cells+=`<i class="h${l}" title="${d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}: ${l?((S.sd&&S.sd[k])?S.sd[k]+' session'+(S.sd[k]===1?'':'s')+', ':'')+(n?n+' point'+(n===1?'':'s'):'stamped'):'no study'}"></i>`}d.setDate(d.getDate()+1)}
  if(m!==lastM){if(w>0||first<=8)months+=`<span style="grid-column:${w+1}">${MON[m]}</span>`;lastM=m}
  cols+=`<div class="hc">${cells}</div>`;w++}
 return `<div class="card heat"><div class="hhead"><h3>${cnt} study day${cnt===1?'':'s'} in the last year</h3><span>${streak()} day${streak()===1?'':'s'} in a row</span></div><div class="hscroll"><div class="hgrid"><div class="hmon" style="grid-template-columns:repeat(${w},var(--hs))">${months}</div><div class="hbody"><div class="hdays"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div><div class="hcols">${cols}</div></div></div></div><div class="hleg"><span>1 session done makes the day green, 3 sessions make it darkest. Quiz and game answers, opening a lesson and stamping the day add a little too.</span><span>Less <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> More</span></div></div>`}
function drawHeat(){for(const id of ['#theat','#meheat']){const el=$(id);if(!el)continue;el.innerHTML=heatHTML();const sc=el.querySelector('.hscroll');if(sc)sc.scrollLeft=sc.scrollWidth}}
function streak(){const set=new Set(S.days);const d=new Date();if(!set.has(dk(d)))d.setDate(d.getDate()-1);let c=0;while(set.has(dk(d))){c++;d.setDate(d.getDate()-1)}return c}
