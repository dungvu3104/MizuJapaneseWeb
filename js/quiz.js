/* Mizu Japanese · Quiz engine */
/* ---------- Quiz engine ---------- */
const QZ={};
const okWord=w=>!/～/.test(w.k)&&w.e.length<40;
const head=e=>e.replace(/^(to|a|an|the|be)\s+/i,'').split(/[ ,;(?]/)[0].toLowerCase();
function vq(w,pool){const others=[],sk=new Set([w.k]),se=new Set([w.e]),sh=new Set([head(w.e)]);for(const x of shuffle(pool.filter(okWord))){if(others.length>=3)break;if(sk.has(x.k)||se.has(x.e)||sh.has(head(x.e)))continue;sk.add(x.k);se.add(x.e);sh.add(head(x.e));others.push(x)}for(const x of shuffle(pool.filter(okWord))){if(others.length>=3)break;if(sk.has(x.k)||se.has(x.e))continue;sk.add(x.k);se.add(x.e);others.push(x)}const show=w.j||w.k;
 if(Math.random()<.5)return{lab:'What does this mean?',pr:show,sub:w.j?w.k:'',big:1,say:clean(w.k),a:w.e,opts:shuffle([w.e,...others.map(o=>o.e)]),fb:`${show}${w.j?' ('+w.k+')':''} means "${w.e}".`};
 return{lab:'Which word means this?',pr:w.e,a:w.k,jo:1,say:'',opts:shuffle([w.k,...others.map(o=>o.k)]),fb:`"${w.e}" is ${w.k}${w.j?' ('+w.j+')':''}.`}}
const pqq=p=>({lab:'Fill the gap',pr:p[0],jp:1,a:p[1],jo:1,opts:shuffle(p[2]),fb:`${p[0].replace('＿＿',p[1])} ${p[3]}`});
function kq(){const pool=HB.concat(KB);const x=rand(pool);const ds=[...new Set(shuffle(pool.filter(y=>y.r!==x.r).map(y=>y.r)))].slice(0,3);return{lab:'How is this read?',pr:x.k,big:1,say:x.k,a:x.r,opts:shuffle([x.r,...ds]),fb:`${x.k} is read "${x.r}".`,key:x.k}}
function lessonQs(ns,nv,ng){const pool=ns.flatMap(n=>vocab[n]).filter(okWord);const used=new Set();const out=[];
 for(const w of shuffle(pool)){if(out.length>=nv)break;if(used.has(w.k))continue;used.add(w.k);out.push(vq(w,pool))}
 const ps=shuffle(ns.flatMap(n=>F[n].pq)).slice(0,ng);return shuffle(out.concat(ps.map(pqq)))}
function kanaQs(){const used=new Set(),out=[];while(out.length<10){const q=kq();if(used.has(q.key))continue;used.add(q.key);out.push(q)}return out}
function startQuiz(id,build,done){QZ[id]={build,done,qs:build(),i:0,score:0,ans:false};drawQ(id)}
function drawQ(id){const z=QZ[id],el=document.getElementById(id);if(!z||!el)return;
 if(z.i>=z.qs.length){const pct=Math.round(z.score/z.qs.length*100);el.innerHTML=`<div class="qend"><p class="qbig">${z.score} / ${z.qs.length}</p><p>${pct>=80?'Great work. よくできました!':pct>=50?'Good effort. One more round will make it stick.':'Keep going. Read the lesson again and have another try.'}</p><button class="btn pri" data-qagain="${id}">Try again</button></div>`;if(z.done)z.done(z.score,z.qs.length);return}
 const q=z.qs[z.i];
 const pw=z.pw!=null?z.pw:Math.max(0,(z.i-1)/z.qs.length*100);z.pw=z.i/z.qs.length*100;
 el.innerHTML=`<div class="qbar"><span style="width:${pw}%"></span></div><p class="qmeta">Question ${z.i+1} of ${z.qs.length}, score ${z.score}</p><p class="qlab">${esc(q.lab)}</p><div class="qpr${q.big?' bigp':''}"><span><span class="t${q.jp?' jp':''}">${esc(q.pr)}</span>${q.sub?`<span class="s">${esc(q.sub)}</span>`:''}</span>${q.say?spk(q.say):''}</div><div class="opts">${q.opts.map((o,i)=>`<button class="opt${q.jo?' jo':''}" data-qz="${id}" data-o="${i}">${esc(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="btn pri" data-qnext="${id}" hidden>${z.i+1<z.qs.length?'Next question':'See score'}</button>`;
 const qb=el.querySelector('.qbar span');if(qb&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(()=>{qb.style.width=z.pw+'%'}))}
function answer(id,i,btn){const z=QZ[id];if(!z||z.ans)return;z.ans=true;act(1);const q=z.qs[z.i];const ok=q.opts[i]===q.a;if(ok)z.score++;if(z.onAns)z.onAns(q,ok);if(ok&&z.sayOk)gSayOk(qSayT(q));
 const el=document.getElementById(id);el.querySelectorAll('.opt').forEach((b,j)=>{if(q.opts[j]===q.a)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
 const fb=el.querySelector('.fb');fb.className='fb '+(ok?'good':'bad');fb.textContent=(ok?'正解! Correct. ':'Not quite. ')+q.fb;el.querySelector('[data-qnext]').hidden=false;el.querySelector('[data-qnext]').focus()}
