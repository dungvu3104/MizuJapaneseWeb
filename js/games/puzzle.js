/* Mizu Japanese · Sort puzzles: Lantern Sort (colours) and Kotoba Sort (words) */
/* Tap a pole to lift the top piece, tap another pole to drop it. A piece can only go on an empty pole or on a piece of the same group. */
const PZ={mode:'color',P:[],cap:4,lift:-1,hist:[],undo:5,extra:0,moves:0,done:false,groups:[],busy:0};
const PZC=[['#e8453c','#a4231b'],['#ff9a2e','#c15f0a'],['#ffd23f','#c49a0b'],['#4cc55a','#23832f'],['#27c0c9','#0f7e86'],['#3f7cf0','#1d47a8'],['#9a5cf0','#5e2aa8'],['#ff6fae','#c0336f'],['#f4efe4','#a89f8a']];
/* ---------- kana to romaji, so every word gets a romaji card ---------- */
const PZR=(()=>{const m={};[...kanaOf(ROWS,0),...kanaOf(DAK,0)].forEach(o=>{m[o.k]=o.r});m['を']='o';m['ゔ']='vu';
 const small={'ゃ':'a','ゅ':'u','ょ':'o','ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o'};
 return s=>{s=String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));let out='',dbl=0;
  for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='っ'){dbl=1;continue}if(c==='ー'){const v=out.match(/[aiueo]$/);if(v)out+=v[0];continue}
   let r=m[c];if(r==null){out+=c;dbl=0;continue}
   if(n&&small[n]){const v=small[n];if(/[ゃゅょ]/.test(n)){r=r==='shi'?'sh'+v:r==='chi'?'ch'+v:r==='ji'?'j'+v:r.slice(0,-1)+'y'+v}else r=r.replace(/[aiueo]$/,'')+v;i++}
   if(dbl){out+=r.startsWith('ch')?'t':r[0];dbl=0}out+=r}
  return out}})();
/* ---------- solver: depth first search over moves, used to make fair levels and give hints ---------- */
function pzTop(p){const t=p[p.length-1];let n=0;for(let i=p.length-1;i>=0&&p[i]===t;i--)n++;return [t,n]}
function pzFull(p,cap){return p.length===cap&&p.every(x=>x===p[0])}
function pzCan(P,i,j,cap){const a=P[i],b=P[j];if(i===j||!a.length||b.length>=cap)return false;if(!b.length)return true;return b[b.length-1]===a[a.length-1]}
function pzMove(P,i,j,cap){const [t,n]=pzTop(P[i]);const k=Math.min(n,cap-P[j].length);const Q=P.map(p=>p.slice());for(let x=0;x<k;x++)Q[j].push(Q[i].pop());return [Q,k]}
function pzWon(P,cap){return P.every(p=>!p.length||pzFull(p,cap))}
function pzSolve(P0,cap,limit){const seen=new Set();let nodes=0;const key=P=>P.map(p=>p.join(',')).sort().join('|');
 const rec=(P,path)=>{if(pzWon(P,cap))return path;if(++nodes>limit)return null;const k=key(P);if(seen.has(k))return null;seen.add(k);
  const mv=[];for(let i=0;i<P.length;i++){const a=P[i];if(!a.length||pzFull(a,cap))continue;const [t,n]=pzTop(a);for(let j=0;j<P.length;j++){if(!pzCan(P,i,j,cap))continue;const b=P[j];if(!b.length&&n===a.length)continue;mv.push([b.length?(n+b.length>=cap?0:1):2,i,j])}}
  mv.sort((x,y)=>x[0]-y[0]);const et=new Set();
  for(const [pr,i,j] of mv){if(pr===2){if(et.has(i))continue;et.add(i)}const r=rec(pzMove(P,i,j,cap)[0],path.concat([[i,j]]));if(r)return r}return null};
 return rec(P0.map(p=>p.slice()),[])}
function pzMake(groups,cap,extra){for(let tries=0;tries<60;tries++){let items=[];for(let g=0;g<groups;g++)for(let c=0;c<cap;c++)items.push(g);items=shuffle(items);
  const P=[];for(let g=0;g<groups;g++)P.push(items.slice(g*cap,g*cap+cap));for(let e=0;e<extra;e++)P.push([]);
  if(P.some(p=>p.length&&pzFull(p,cap)))continue;let same=0;P.forEach(p=>{for(let i=1;i<p.length;i++)if(p[i]===p[i-1])same++});if(same>groups)continue;
  if(pzSolve(P,cap,25000))return P}
 const P=[];for(let g=0;g<groups;g++)P.push(Array(cap).fill(g));for(let e=0;e<extra;e++)P.push([]);return P}
/* ---------- levels ---------- */
function pzLv(){if(!S.pz||typeof S.pz!=='object')S.pz={color:1,jp:1};return S.pz[PZ.mode]||1}
function pzSizes(lv){if(PZ.mode==='jp'){const g=Math.min(6,3+Math.floor((lv-1)/2));return {g,cap:3,extra:lv>=7?1:2}}const g=Math.min(9,3+Math.floor((lv-1)/2));return {g,cap:4,extra:lv>=12?1:2}}
function pzWords(n){const pool=shuffle(gPool().filter(w=>w&&w.e&&shortE(w.e).length<=16&&boardK(w).length>=2&&boardK(w).length<=7));const out=[],seenE=new Set(),seenK=new Set();
 for(const w of pool){if(out.length>=n)break;const e=shortE(w.e).toLowerCase(),k=boardK(w);if(seenE.has(e)||seenK.has(k))continue;seenE.add(e);seenK.add(k);out.push(w)}return out}
function pzNew(){const lv=pzLv(),{g,cap,extra}=pzSizes(lv);let n=g;PZ.cap=cap;PZ.groups=[];
 if(PZ.mode==='jp'){const ws=pzWords(g);n=ws.length;PZ.groups=ws.map(w=>{const k=boardK(w);return {w,cards:[{t:w.j||k,s:w.j?k:'',c:'jp'},{t:PZR(k),c:'ro'},{t:shortE(w.e),c:'en'}]}})}
 const P=pzMake(n,cap,extra);let id=0;const seq={};PZ.P=P.map(p=>p.map(g=>{seq[g]=(seq[g]||0);return {g,id:id++,v:seq[g]++%cap}}));
 PZ.lift=-1;PZ.hist=[];PZ.undo=5;PZ.extra=0;PZ.moves=0;PZ.done=false;PZ.full=new Set();PZ.lv=lv;drawPuzzle(1)}
/* ---------- drawing ---------- */
function pzPiece(o){if(PZ.mode==='jp'){const c=PZ.groups[o.g].cards[o.v];return `<span class="pzk pzw ${c.c}" data-id="${o.id}"><b class="${c.c==='jp'?'jp':''}">${esc(c.t)}</b>${c.s?`<small class="jp">${esc(c.s)}</small>`:''}</span>`}
 const [a,b]=PZC[o.g%PZC.length];return `<span class="pzk pzl" data-id="${o.id}" style="--a:${a};--b:${b}"><i></i></span>`}
function drawPuzzle(fresh){const el=$('#v-puzzle');if(!el)return;document.body.classList.add('pzv');
 if(!PZ.P.length||fresh===undefined&&PZ.lastMode!==PZ.mode){PZ.lastMode=PZ.mode;return pzNew()}PZ.lastMode=PZ.mode;
 const jp=PZ.mode==='jp',nm=jp?'Kotoba Sort':'Lantern Sort',jn=jp?'ことばソート':'ちょうちんソート';const n=PZ.P.length,per=n<=(jp?4:6)?n:Math.ceil(n/2);
 const tip=jp?'Each word has 3 cards: the Japanese, the romaji and the meaning. Put the 3 cards of one word on one pole. A card can only go on an empty pole or on a card of the same word.':'Tap a pole to lift the top lantern, then tap another pole to drop it. It can only go on an empty pole or on the same colour. Fill each pole with one colour.';
 const old={};if(!fresh)el.querySelectorAll('.pzk').forEach(k=>{old[k.dataset.id]=k.getBoundingClientRect()});
 el.innerHTML=`<div class="pz ${jp?'pzjp':''}"><div class="pzhead"><a class="pzback" href="#game">‹ Games</a><div class="pzttl"><b>${nm}</b><small class="jp">${jn}</small></div>${ownAll()?`<span class="pzlv pzlvp"><button type="button" data-pzlv="-1" aria-label="Previous level"${PZ.lv<=1?' disabled':''}>‹</button>Level ${PZ.lv}<button type="button" data-pzlv="1" aria-label="Next level">›</button></span>`:`<span class="pzlv">Level ${PZ.lv}</span>`}</div>
 <div class="pzseg"><a href="#puzzle" class="${jp?'':'on'}">Lantern Sort</a><a href="#kotobasort" class="${jp?'on':''}">Kotoba Sort <span class="jp">日本語</span></a></div>
 <p class="pztip">${esc(tip)}</p>
 <div class="pzboard" style="--per:${per};--cap:${PZ.cap}">${PZ.P.map((p,i)=>`<button type="button" class="pzp${i===PZ.lift?' up':''}${PZ.full.has(i)?' full':''}" style="--up:${PZ.cap-p.length}" data-pzp="${i}" aria-label="Pole ${i+1}, ${p.length} of ${PZ.cap}"><span class="pzt">${p.map(pzPiece).join('')}</span></button>`).join('')}</div>
 <div class="pztools"><button type="button" data-pz="undo" ${PZ.hist.length&&PZ.undo?'':'disabled'}>↶ Undo <em>${PZ.undo}</em></button><button type="button" data-pz="pole" ${PZ.extra?'disabled':''}>＋ Pole</button><button type="button" data-pz="hint">💡 Hint</button><button type="button" data-pz="restart">↻ Restart</button></div>
 <p class="pzmv">Moves: ${PZ.moves}</p>
 ${PZ.done?pzWin():''}<div class="pzfx" aria-hidden="true"></div></div>`;
 /* lifted pieces float above their pole */
 if(PZ.lift>=0){const p=PZ.P[PZ.lift],[,k]=pzTop(p);const ks=el.querySelectorAll(`[data-pzp="${PZ.lift}"] .pzk`);for(let i=ks.length-k;i<ks.length;i++)ks[i]&&ks[i].classList.add('lift')}
 /* pieces glide from where they were */
 if(!fresh)el.querySelectorAll('.pzk').forEach(k=>{const r0=old[k.dataset.id];if(!r0)return;const r1=k.getBoundingClientRect();const dx=r0.left-r1.left,dy=r0.top-r1.top;if(Math.abs(dx)+Math.abs(dy)<2)return;k.style.transition='none';k.style.transform=`translate(${dx}px,${dy}px)`;requestAnimationFrame(()=>{k.style.transition='';k.style.transform=''})})}
function pzWin(){const jp=PZ.mode==='jp';return `<div class="pzwin"><div class="pzwc"><p class="pzwt">Level ${PZ.lv} clear! <span class="jp">クリア</span></p><p class="pzws">${'★'.repeat(PZ.stars)}${'☆'.repeat(3-PZ.stars)}</p><p>${PZ.moves} moves</p>
 ${jp?`<ul class="pzwl">${PZ.groups.map((g,i)=>`<li><button type="button" data-pzsay="${i}" aria-label="Hear it">🔊</button><b class="jp">${esc(g.cards[0].t)}</b>${g.cards[0].s?` <small class="jp">${esc(g.cards[0].s)}</small>`:''} · ${esc(g.cards[1].t)} · ${esc(g.cards[2].t)}</li>`).join('')}</ul>`:''}
 <button type="button" class="btn pri" data-pz="next">Next level ›</button></div></div>`}
/* ---------- playing ---------- */
function pzFx(i,col){const el=$('#v-puzzle .pzfx'),p=$(`#v-puzzle [data-pzp="${i}"]`);if(!el||!p)return;const r=p.getBoundingClientRect(),R=el.getBoundingClientRect();
 for(let k=0;k<18;k++){const s=document.createElement('i');s.style.left=(r.left-R.left+r.width/2)+'px';s.style.top=(r.top-R.top+10)+'px';s.style.background=col||PZC[k%PZC.length][0];s.style.setProperty('--dx',((Math.random()-.5)*160)+'px');s.style.setProperty('--dy',(-40-Math.random()*110)+'px');el.appendChild(s);setTimeout(()=>s.remove(),900)}}
function pzTap(i){if(PZ.done)return;const P=PZ.P.map(p=>p.map(o=>o.g));
 if(PZ.lift<0){if(!P[i].length||PZ.full.has(i)){beep(220,.05,'square',.03);return}PZ.lift=i;beep(520,.05,'triangle',.06);drawPuzzle(0);return}
 const a=PZ.lift;if(a===i){PZ.lift=-1;beep(380,.05,'triangle',.05);drawPuzzle(0);return}
 if(!pzCan(P,a,i,PZ.cap)){const b=$(`#v-puzzle [data-pzp="${i}"]`);if(b){b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}beep(180,.12,'sawtooth',.05,.6);if(P[i].length&&P[i].length<PZ.cap)PZ.lift=i,drawPuzzle(0);return}
 PZ.hist.push(PZ.P.map(p=>p.slice()));const [,k]=pzTop(P[a]),m=Math.min(k,PZ.cap-P[i].length);for(let x=0;x<m;x++)PZ.P[i].push(PZ.P[a].pop());PZ.lift=-1;PZ.moves++;beep(660,.06,'triangle',.06);
 const G=PZ.P.map(p=>p.map(o=>o.g));let newly=-1;G.forEach((p,j)=>{if(pzFull(p,PZ.cap)&&!PZ.full.has(j)){PZ.full.add(j);newly=j}});
 if(pzWon(G,PZ.cap))pzClear();drawPuzzle(0);
 if(newly>=0){const g=G[newly][0],gr=PZ.mode==='jp'?PZ.groups[g]:null;setTimeout(()=>{pzFx(newly,gr?'#ffd86a':PZC[g%PZC.length][0]);sGood();if(gr){gSayOk(gr.w.k,0);gToastPage(`${gr.cards[0].t} = ${gr.cards[2].t}`)}},180)}}
function pzClear(){PZ.done=true;const par=PZ.P.length*(PZ.cap-1)+2;PZ.stars=PZ.moves<=par?3:PZ.moves<=par*1.4?2:1;S.pz[PZ.mode]=(PZ.lv||1)+1;act(PZ.mode==='jp'?4:1);if(PZ.mode==='jp'&&typeof markDay==='function')markDay();save();setTimeout(()=>{beep(784,.12,'triangle',.08);setTimeout(()=>beep(1046,.2,'triangle',.08),120);for(let i=0;i<PZ.P.length;i++)setTimeout(()=>pzFx(i),i*60)},300)}
function pzTool(t){if(t==='next'){pzNew();return}if(t==='restart'){if(PZ.hist.length){PZ.P=PZ.hist[0];PZ.hist=[];PZ.moves=0;PZ.undo=5;PZ.lift=-1;PZ.full=new Set()}drawPuzzle(0);return}
 if(t==='undo'){if(!PZ.hist.length||!PZ.undo)return;PZ.P=PZ.hist.pop();if(PZ.extra&&PZ.P.length<PZ.extraN)PZ.P.push([]);PZ.undo--;PZ.lift=-1;PZ.full=new Set();PZ.P.forEach((p,j)=>{if(pzFull(p.map(o=>o.g),PZ.cap))PZ.full.add(j)});drawPuzzle(0);return}
 if(t==='pole'){if(PZ.extra)return;PZ.extra=1;PZ.P.push([]);PZ.extraN=PZ.P.length;PZ.hist=PZ.hist.map(h=>h.concat([[]]));drawPuzzle(0);return}
 if(t==='hint'){const G=PZ.P.map(p=>p.map(o=>o.g));const s=pzSolve(G,PZ.cap,40000);if(!s||!s.length){gToastPage&&gToastPage(PZ.extra?'No way out from here. Try Undo or Restart':'No way out from here. Try Undo, or add a pole');return}
  const [i,j]=s[0];PZ.lift=-1;drawPuzzle(0);[i,j].forEach((x,n)=>{const b=$(`#v-puzzle [data-pzp="${x}"]`);if(b){b.classList.add(n?'hintb':'hinta');setTimeout(()=>b.classList.remove('hinta','hintb'),1600)}})}}
function pzStop(){document.body.classList.remove('pzv')}
document.addEventListener('click',e=>{const v=e.target.closest&&e.target.closest('#v-puzzle');if(!v)return;const p=e.target.closest('[data-pzp]');if(p){pzTap(+p.dataset.pzp);return}
 const lb=e.target.closest('[data-pzlv]');if(lb&&!lb.disabled&&ownAll()){pzLv();S.pz[PZ.mode]=Math.max(1,(PZ.lv||1)+(+lb.dataset.pzlv));save();pzNew();return}const t=e.target.closest('[data-pz]');if(t&&!t.disabled){pzTool(t.dataset.pz);return}const sy=e.target.closest('[data-pzsay]');if(sy){const g=PZ.groups[+sy.dataset.pzsay];if(g)say(clean(g.w.k))}});
