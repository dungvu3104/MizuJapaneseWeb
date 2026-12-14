/* Mizu Japanese · Special sounds */
/* ---------- Special sounds: long vowels, small っ, ん, voiced marks, combined sounds (written fresh) ---------- */
const SMALLK='ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ';
const moras=w=>{const o=[];for(const c of w){if(SMALLK.includes(c)&&o.length)o[o.length-1]+=c;else o.push(c)}return o};
let spOpen='long',spQ=null;
function spBeats(w){return `<span class="beats">${moras(w).map(m=>`<i>${esc(m)}</i>`).join('')}</span>`}
function drawSounds(){const el=$('#ksp');if(!el)return;const g=SPS.find(x=>x.id===spOpen)||SPS[0];
 el.innerHTML=`<div class="vhead" style="margin-top:28px"><div><h2>Special sounds</h2><p class="hint">Tap any word to hear it. Each box is one beat.</p></div></div>
 <div class="seg spseg" role="tablist">${SPS.map(x=>`<button data-sp="${x.id}" class="${x.id===g.id?'on':''}" role="tab" aria-selected="${x.id===g.id}">${esc(x.t)}</button>`).join('')}</div>
 <div class="card sec spcard"><div class="sphead"><b class="jp">${g.jp}</b><div><h3>${esc(g.t)}</h3><p class="vi-l">${esc(g.vi)}</p></div></div>
 <p class="bi"><span lang="en">${esc(g.en)}</span><span lang="vi">${esc(g.vn)}</span></p>
 <ul class="sprules">${g.rules.map(([a,b,ex])=>`<li><b class="jp">${esc(a)}</b><span>${esc(b)}</span><button class="spw" data-say="${esc(ex.split('・')[0])}">${esc(ex)}</button></li>`).join('')}</ul>
 <h3 style="margin-top:20px">Hear the difference</h3>
 <div class="sppairs">${g.pairs.map(p=>`<div class="sppair">${[0,3].map(o=>`<button class="spword" data-say="${esc(p[o])}">${spBeats(p[o])}<small>${esc(p[o+1])}<br><span lang="vi">${esc(p[o+2])}</span></small></button>`).join('<span class="vs">vs</span>')}</div>`).join('')}</div>
 <div class="spquiz" id="spquiz">${spQuizHTML()}</div></div>`}
function spQuizHTML(){if(!spQ)return `<button class="btn pri" data-spq="start">Which one did you hear? Try 5</button>`;
 if(spQ.i>=spQ.list.length)return `<p class="big">${spQ.ok} / ${spQ.list.length} right</p><button class="btn pri" data-spq="start">Try again</button>`;
 const p=spQ.list[spQ.i];return `<p><b>${spQ.i+1} / ${spQ.list.length}</b> · Listen, then pick the word you heard.</p><div class="row"><button class="btn" data-spq="play">▶ Play again</button></div><div class="opts">${spQ.opts.map((w,k)=>`<button class="opt" data-spa="${k}">${spBeats(w)}</button>`).join('')}</div>${spQ.msg?`<p class="hint">${spQ.msg}</p>`:''}`}
function spQuiz(act,k){const g=SPS.find(x=>x.id===spOpen);
 if(act==='start'){spQ={list:shuffle(g.pairs.slice()).slice(0,5).map(p=>{const pick=Math.random()<.5?0:3;return {p,ans:p[pick]}}),i:0,ok:0};spQ.opts=shuffle([spQ.list[0].p[0],spQ.list[0].p[3]]);setTimeout(()=>say(spQ.list[0].ans),200)}
 else if(act==='play'){say(spQ.list[spQ.i].ans);return}
 else if(act==='ans'){const cur=spQ.list[spQ.i];const right=spQ.opts[k]===cur.ans;addAct(1);if(right)spQ.ok++;
  spQ.msg=right?'Right!':`It was ${cur.ans}.`;spQ.i++;if(spQ.i<spQ.list.length){const n=spQ.list[spQ.i];spQ.opts=shuffle([n.p[0],n.p[3]]);setTimeout(()=>say(n.ans),700)}}
 const q=$('#spquiz');if(q)q.innerHTML=spQuizHTML()}
