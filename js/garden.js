/* Mizu Japanese · Word Garden */
/* ---------- Word Garden: every word is a plant, watered by spaced repetition ---------- */
if(!S.gd||typeof S.gd!=='object')S.gd={};if(!S.gd.w)S.gd.w={};if(S.gd.drops==null)S.gd.drops=0;if(!S.gd.pet)S.gd.pet={t:null,xp:0};
const GD_INT=[0,1,3,7,14,30];
const GD_ST=['·','🌱','🌿','🌷','🌸','🌳'];
const GD_STN=['not planted','sprout','young plant','bud','in flower','full tree'];
const GD_PET={cat:['🐱','ネコ','Neko'],dog:['🐶','イヌ','Inu'],fox:['🦊','キツネ','Kitsune'],rabbit:['🐰','ウサギ','Usagi']};
let GDQ=null;
const gdKey=(n,w)=>n+':'+w.k;
const gdToday=()=>dayNo(new Date());
function gdPlant(n,w){const k=gdKey(n,w);if(!S.gd.w[k])S.gd.w[k]={b:1,due:gdToday()+1,n}}
function gdFind(k){const i=k.indexOf(':'),n=+k.slice(0,i),wk=k.slice(i+1);const w=(vocab[n]||[]).find(x=>x.k===wk);return w?{n,w}:null}
function gdDue(){const t=gdToday();return Object.keys(S.gd.w).filter(k=>S.gd.w[k].due<=t&&gdFind(k))}
function gdNew(c){const out=[],t=topL();for(let n=t;n>=1&&out.length<c;n--)for(const w of vocab[n].filter(okWord)){if(out.length>=c)break;if(!S.gd.w[gdKey(n,w)])out.push({n,w})}return out}
const gdLv=()=>1+Math.floor(S.gd.pet.xp/5);
function gdQ(n,w){const q=vq(w,sesPool(n));q.gk=gdKey(n,w);return q}
function gdStart(kind){const list=kind==='water'?shuffle(gdDue()).slice(0,20).map(gdFind):gdNew(5);if(!list.length)return;
 GDQ={kind,list,ok:0};drawGarden();const box=$('#gdq');if(!box)return;box.hidden=false;
 if(kind==='plant'){box.innerHTML=`<h3 style="margin:0 0 6px">5 new seeds</h3><p class="hint" style="margin:0 0 12px">Read each word and tap the speaker to hear it. Then answer a short quiz to plant them.</p><div class="vgrid">${list.map(x=>wordCard(x.w)).join('')}</div><div class="snav"><span></span><button type="button" class="btn pri" data-gdgo>Plant them: quiz ›</button></div>`}
 else gdQuiz();box.scrollIntoView&&box.scrollIntoView({block:'start',behavior:smoothB()})}
function gdQuiz(){const box=$('#gdq');if(!box||!GDQ)return;box.innerHTML='<div id="gq"></div>';const L=GDQ.list;
 startQuiz('gq',()=>shuffle(L.map(x=>gdQ(x.n,x.w))),(sc,t)=>gdEnd(sc,t));QZ.gq.onAns=gdAns;QZ.gq.sayOk=1}
function gdAns(q,ok){if(!GDQ||!q.gk)return;const t=gdToday();
 if(GDQ.kind==='plant'){const x=gdFind(q.gk);if(x)gdPlant(x.n,x.w);if(!ok)S.gd.w[q.gk].due=t+1}
 else{const r=S.gd.w[q.gk];if(!r)return;if(ok){r.b=Math.min(5,r.b+1);r.due=t+GD_INT[r.b]}else{r.b=Math.max(1,r.b-1);r.due=t+1}}
 if(ok){S.gd.drops++;GDQ.ok++}save()}
function gdEnd(sc,t){if(!GDQ)return;const pb=S.gd.pet.t?Math.floor(gdLv()/3):0;S.gd.drops+=2+pb;act(3);save();const k=GDQ.kind;GDQ=null;markDay();
 const box=$('#gdq');drawGarden();const b=$('#gdq');if(!b)return;b.hidden=false;
 b.innerHTML=`<div class="sdone"><p><b>${k==='plant'?'Seeds planted.':'Plants watered.'}</b> ${sc} of ${t} right, so you earned ${sc+2+pb} water drops${pb?`, including ${pb} your pet found`:''}.</p><p class="hint" style="margin:8px 0 0">${k==='plant'?'They come back tomorrow for their first watering.':'Right answers make a plant grow and wait longer before its next watering. A missed word shrinks back a step and comes back tomorrow.'}</p><div class="row"><button type="button" class="btn" data-gdclose>Back to the garden</button></div></div>`}
function gdFeed(){if(S.gd.drops<3)return;S.gd.drops-=3;S.gd.pet.xp++;act(1);save();drawGarden();const p=$('#gdpet');if(p&&p.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)p.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:400})}
const GDGOAL=[5,15,30,60,100,200,400];
function gdGoalCard(trees){const done=S.gd.gl||0;const gi=GDGOAL.findIndex(n=>trees<n);const reached=GDGOAL.filter(n=>trees>=n);const fresh=reached.length&&reached[reached.length-1]>done?reached[reached.length-1]:0;
 if(fresh){S.gd.gl=fresh;S.gd.glAt=Date.now();save();try{S.gsnd&&sGood()}catch(e){}}const show=fresh||(S.gd.gl&&Date.now()-(S.gd.glAt||0)<600000?S.gd.gl:0);
 const goal=gi<0?GDGOAL[GDGOAL.length-1]:GDGOAL[gi],prev=gi<=0?0:GDGOAL[gi-1];
 return `<div class="card gdgoal${show?' win':''}">${show?`<p class="gdgw">Goal reached! ${show} full trees · Đạt mục tiêu ${show} cây!</p>`:''}<p class="gdgl"><b>Garden goal ${gi<0?GDGOAL.length:gi+1} of ${GDGOAL.length}</b> · grow ${goal} words into full trees · trồng ${goal} cây trưởng thành</p><div class="gdgbar"><i style="width:${Math.min(100,Math.round((trees-prev)/(goal-prev)*100))}%"></i></div><small>${Math.min(trees,goal)} / ${goal} trees${gi<0?' · every goal done':''}</small></div>`}
function drawGarden(){const el=$('#v-garden');if(!el)return;const t=gdToday(),W=S.gd.w,keys=Object.keys(W),due=gdDue().length,trees=keys.filter(k=>W[k].b>=5).length,P=S.gd.pet,lv=gdLv(),cur=topL();
 const nx=gdNew(1).length;
 const pet=P.t?GD_PET[P.t]:null;const xpIn=P.xp%5;
 const said=keys.filter(k=>W[k].b>=3).map(gdFind).filter(Boolean);const sw=said.length?said[(P.xp+keys.length)%said.length].w:null;
 const petCard=!P.t&&P.xp<1?`<div class="gdpet"><div class="gdpi" id="gdpet">🥚</div><div><h3>A pet egg</h3><p>Feed it 3 water drops to hatch it.</p><button type="button" class="btn pri" data-gdfeed${S.gd.drops<3?' disabled':''}>Feed 3 💧</button></div></div>`
  :!P.t?`<div class="gdpet"><div class="gdpi" id="gdpet">🐣</div><div><h3>It's hatching. Who is it?</h3><div class="row">${Object.entries(GD_PET).map(([k,v])=>`<button type="button" class="btn" data-gdpet="${k}">${v[0]} ${v[2]}</button>`).join('')}</div></div></div>`
  :`<div class="gdpet"><div class="gdpi" id="gdpet" style="font-size:${Math.min(96,52+lv*4)}px">${pet[0]}${lv>=10?'<i>👑</i>':lv>=5?'<i>🎀</i>':''}</div><div><h3><span class="jp">${pet[1]}</span> ${pet[2]} · Level ${lv}</h3><div class="gdxp" aria-label="${xpIn} of 5 to the next level"><i style="width:${xpIn*20}%"></i></div><p>${sw?`${pet[2]} says: <b class="jp">${esc(sw.j||sw.k)}</b> (${esc(sw.e)})`:'Grow a few words to flowers and your pet will start saying them.'}</p><button type="button" class="btn" data-gdfeed${S.gd.drops<3?' disabled':''}>Feed 3 💧</button></div></div>`;
 const beds=[cur,...[...new Set(keys.map(k=>+k.split(':')[0]))].filter(n=>n!==cur).sort((a,b)=>b-a)];
 const bed=(n,open)=>{const ws=vocab[n].filter(okWord);const pl=ws.filter(w=>W[gdKey(n,w)]).length;
  return `<details class="card gdbed"${open?' open':''}><summary><b>${LN(n)}</b> <span>${esc(EN[n-1])}</span><small>${pl} of ${ws.length} planted</small></summary><div class="gdplots">${ws.map(w=>{const r=W[gdKey(n,w)];const d=r?r.due-t:0;return `<button type="button" class="gdp${r?'':' empty'}${r&&d<=0?' due':''}" data-gdw="${esc(gdKey(n,w))}" title="${esc((w.j||w.k)+' · '+w.e)}"><span class="e" aria-hidden="true">${GD_ST[r?r.b:0]}</span><span class="w jp">${esc(w.j||w.k)}</span></button>`}).join('')}</div><p class="gdinfo" id="gdi-${n}"></p></details>`};
 el.innerHTML=`<a class="back" href="#game">‹ Games</a><h2>Word Garden <span class="jp">言葉の庭</span></h2>
 <p class="hint">Every new word is a seed. Water a plant when it's due with a quick review, and it grows from sprout to tree. Each right answer makes it wait longer before the next watering: 1, 3, 7, 14, then 30 days. That spacing is what makes words stick. Water drops you earn feed your pet.</p>
 ${gdGoalCard(trees)}
 <div class="card gdtop"><div class="gdst"><div><b>${keys.length}</b><span>planted</span></div><div><b>${trees}</b><span>full trees 🌳</span></div><div><b>${due}</b><span>need water</span></div><div><b>${S.gd.drops}</b><span>water drops 💧</span></div></div>
 <div class="row" style="margin-top:14px">${due?`<button type="button" class="btn pri" data-gdstart="water">Water ${Math.min(due,20)} plant${due===1?'':'s'}</button>`:'<span class="gdok">Nothing needs water today.</span>'}${nx?`<button type="button" class="btn${due?'':' pri'}" data-gdstart="plant">Plant 5 new seeds</button>`:''}</div>
 <p class="hint" style="margin:12px 0 0">New seeds come from ${LN(cur)} first, then earlier lessons. Finishing a session on Today plants its words for you too.</p></div>
 <div class="card qwrap" id="gdq" hidden></div>
 <div class="card">${petCard}${P.t?`<p class="hint" style="margin:10px 0 0">At level 3 and every 3 levels after, your pet finds 1 more water drop after each round.</p>`:''}</div>
 <div class="card"><h3>Badges</h3><div class="gdbadges">${[['🌱','First seed',keys.length>=1],['🌿','50 words planted',keys.length>=50],['🌾','100 words planted',keys.length>=100],['🌳','10 full trees',trees>=10],['🌲','30 full trees',trees>=30],['🎀','Pet level 5',!!P.t&&lv>=5],['👑','Pet level 10',!!P.t&&lv>=10]].map(([e,n,g])=>`<span class="${g?'got':''}">${g?e:'🔒'} ${n}</span>`).join('')}</div></div>
 <h3 class="h3b" style="margin-top:26px">Your beds</h3><div class="gdlegend">${GD_ST.slice(1).map((e,i)=>`<span>${e} ${GD_STN[i+1]}</span>`).join('')}</div>
 ${beds.map((n,i)=>bed(n,i===0)).join('')}`;
}
function gdInfo(k){const x=gdFind(k);if(!x)return;const r=S.gd.w[k],t=gdToday(),el=$('#gdi-'+x.n);if(!el)return;const w=x.w;
 el.innerHTML=`<b class="jp">${esc(w.j||w.k)}</b>${w.j?` (${esc(w.k)})`:''} ${spk(w.k)} ${esc(w.e)}${w.v?`<span lang="vi"> · ${esc(w.v)}</span>`:''}<br>${r?`${GD_ST[r.b]} ${GD_STN[r.b]}, ${r.due<=t?'needs water now':`next watering in ${r.due-t} day${r.due-t===1?'':'s'}`}`:'Not planted yet.'}`}
