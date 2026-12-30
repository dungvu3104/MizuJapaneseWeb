/* Mizu Japanese · Today sessions and session stories */
/* ---------- Today sessions: each lesson cut into short sessions of about 8 words ---------- */
if(!S.ses||typeof S.ses!=='object')S.ses={};if(!S.sd||typeof S.sd!=='object')S.sd={};
let TS=null,TSrest=0;
const sesN=L=>L>=80?5:L>=46?4:3;
function sesMig(){if(!S.sx||typeof S.sx!=='object')S.sx={};if(!S.ses||typeof S.ses!=='object')S.ses={};if(S.sesv===3)return;
 const ov=S.sesv===2?2:1;
 for(const k of new Set([...Object.keys(S.ses),...Object.keys(S.sx)])){const n=+k;if(!F[n]||!vocab[n])continue;const L=vocab[n].length;
  const oS=ov===2?(L>=80?4:L>=46?3:2):Math.max(2,Math.min(12,Math.ceil(L/8))),nS=sesN(L),nT=nS+1;const od=j=>j<(S.ses[n]||0)||(S.sx[n]||[]).includes(j);
  const nd=[];for(let i=0;i<nS;i++){const js=[];for(let j=0;j<oS;j++)if(j/oS<(i+1)/nS&&(j+1)/oS>i/nS)js.push(j);if(js.length&&js.every(od))nd.push(i)}
  if(od(oS))nd.push(nS);
  S.sx[n]=nd;let q=0;while(q<nT&&nd.includes(q))q++;S.ses[n]=q}
 S.sesv=3;TS=null}
sesMig();
const sesIsDone=(n,i)=>i<(S.ses[n]||0)||(S.sx[n]||[]).includes(i);
function lesMark(n,on){const tot=sesPlan(n).length;if(on){S.sx[n]=Array.from({length:tot},(_,i)=>i);S.ses[n]=tot}else{S.sx[n]=[];S.ses[n]=0}if(TS&&TS.n===n)TS=null;save()}
function sesUnmark(n,i){S.sx[n]=(S.sx[n]||[]).filter(x=>x!==i);const old=S.ses[n]||0;if(i<old){const a=new Set(S.sx[n]);for(let k=0;k<old;k++)if(k!==i)a.add(k);S.sx[n]=[...a]}S.ses[n]=0;let k=0;const tot=sesPlan(n).length;while(k<tot&&S.sx[n].includes(k))k++;S.ses[n]=k;save()}
function sesMark(n,i){const tot=sesPlan(n).length;const a=S.sx[n]=[...new Set([...(S.sx[n]||[]),i])];let k=S.ses[n]||0;while(k<tot&&(k<(S.ses[n]||0)||a.includes(k)))k++;S.ses[n]=k}
const sesCount=(n,tot)=>{let c=0;for(let i=0;i<tot;i++)if(sesIsDone(n,i))c++;return c};
const STEPN={words:'New words',grammar:'Grammar',kanji:'Kanji',story:'Story',quiz:'Quiz'};
function sesPlan(n){const v=vocab[n],gs=F[n].g,ks=KORD.filter(c=>KL[c]===n),pq=F[n].pq;
 const N=sesN(v.length);
 const cut=(a,i)=>a.slice(Math.round(a.length*i/N),Math.round(a.length*(i+1)/N));
 const spread=(a,i)=>a.filter((_,j)=>Math.floor(j*N/a.length)===i);
 const out=[];for(let i=0;i<N;i++)out.push({i,words:cut(v,i),gram:spread(gs,i),kanji:cut(ks,i),pq:spread(pq,i)});
 out.push({i:N,review:1});return out}
const sesSteps=s=>s.review?['quiz']:['story','words',...(s.gram.length?['grammar']:[]),...(s.kanji.length?['kanji']:[]),'quiz'];
function sesWhat(s){if(s.review)return 'A mixed review quiz on the whole lesson.';
 const p=[`${s.words.length} new word${s.words.length===1?'':'s'}`];if(s.gram.length)p.push(`${s.gram.length} grammar point${s.gram.length===1?'':'s'}`);if(s.kanji.length)p.push(`${s.kanji.length} kanji`);return 'A short story · '+p.join(' · ')+' · a short quiz'}
function sesPool(n){let p=vocab[n].filter(okWord);for(let k=n-1;p.length<40&&k>=1;k--)p=p.concat(vocab[k].filter(okWord));return p}
// Grammar question: the lesson's own example sentence, asked from its English and Vietnamese translation
function gramQ(n,g){const ex=g.ex.filter(x=>x[0]&&x[2]);if(!ex.length)return null;const x=rand(ex);
 const seen=new Set([x[0]]),o=[];const add=a=>{for(const y of shuffle(a)){if(o.length>=3)break;if(!y[0]||seen.has(y[0]))continue;seen.add(y[0]);o.push(y[0])}};
 add(F[n].g.filter(y=>y!==g).flatMap(y=>y.ex));for(let k=n-1;o.length<3&&k>=1;k--)add(F[k].g.flatMap(y=>y.ex));if(o.length<3)return null;
 return{lab:'Grammar: which sentence means this?',pr:x[2],sub:x[3]||'',a:x[0],opts:shuffle([x[0],...o]),fb:`${x[0]} (${x[1]}) uses ${g.p}.`}}
// Kanji question: pick its Hán Việt reading and meaning
function kanjiQ(c){const k=KJ[c],lab=x=>`${KJ[x].hv} · ${KJ[x].m}`,i=KORD.indexOf(c);const seen=new Set([lab(c)]),o=[];
 for(const x of shuffle(KORD.slice(Math.max(0,i-60),i+60))){if(o.length>=3)break;if(x===c||KJ[x].hv===k.hv||seen.has(lab(x)))continue;seen.add(lab(x));o.push(lab(x))}
 return{lab:'Kanji: Hán Việt and meaning',pr:c,big:1,a:lab(c),opts:shuffle([lab(c),...o]),fb:`${c} is ${k.hv}, ${k.m}. Parts: ${k.parts}.`}}
function sesQs(n,s,P){const pool=sesPool(n),qs=[];
 if(s.review){const all=P.filter(x=>!x.review);qs.push(...lessonQs([n],8,3));
  for(const g of shuffle(F[n].g).slice(0,2)){const q=gramQ(n,g);if(q)qs.push(q)}
  for(const c of shuffle(all.flatMap(x=>x.kanji)).slice(0,2))qs.push(kanjiQ(c));return shuffle(qs)}
 for(const w of s.words.filter(okWord).slice(0,10))qs.push(vq(w,pool));
 for(const g of s.gram){const q=gramQ(n,g);if(q)qs.push(q)}
 const pq=s.pq.length?s.pq:shuffle(F[n].pq).slice(0,1);for(const p of pq)qs.push(pqq(p));
 for(const c of s.kanji.slice(0,4))qs.push(kanjiQ(c));
 const prev=P.slice(0,s.i).flatMap(x=>x.words||[]).filter(okWord);const back=prev.length?prev:(n>1?vocab[n-1].filter(okWord):[]);
 for(const w of shuffle(back).slice(0,2)){const q=vq(w,pool);q.lab='Review: '+q.lab;qs.push(q)}
 return shuffle(qs)}
/* ---------- One short story at the start of each Today session ---------- */
if(!S.sst||typeof S.sst!=='object')S.sst={};
const sstKey=(n,i)=>n+':'+i;
// The lesson's own story, cut into a part for this session (at least 4 lines)
function sesPart(n,i,N){const st=lessonStory(n),L=st.lines.length;let a=Math.round(L*i/N),b=Math.round(L*(i+1)/N);
 while(b-a<Math.min(4,L)){if(b<L)b++;else if(a>0)a--;else break}
 return Object.assign({},st,{lines:st.lines.slice(a,b),q:[],note:`Part ${i+1} of the ${LN(n)} story, lines ${a+1} to ${b}.`})}
function sesStoryBody(n,s,N){const k=sstKey(n,s.i),hit=S.sst[k];
 if(hit)return storyView(hit.story,'tss')+`<p class="hint" style="margin:10px 0 0">Written for this session from its words and grammar. Highlighted words are this session's new words.</p>`;
 if(smOK===false||sstFail[k])return storyView(sesPart(n,s.i,N),'tss')+(sstFail[k]?`<p class="hint" style="margin:10px 0 0">A new story didn't come out this time, so here is part of the lesson story.</p>`:'');
 setTimeout(()=>genSesStory(n,s),0);
 return `<div class="genbox" id="tssgen"><div class="spin"></div><p>Writing a short story from this session's words…</p><p class="hint" id="genst"></p></div>`}
const sstFail={};let sstBusy='';
async function genSesStory(n,s){const k=sstKey(n,s.i);if(sstBusy===k||S.sst[k])return;const sm=await smP;if(!sm){smOK=false;if(TS&&TS.n===n&&TS.i===s.i)sesStoryRefresh(n,s);return}
 sstBusy=k;const words=s.words.filter(okWord).slice(0,10),gram=s.gram.slice(0,4);
 const allowed=[];for(let j=1;j<=n;j++)vocab[j].forEach(w=>allowed.push(w.j?`${w.k}=${w.j}`:w.k));
 const prompt=`You write a short reading for a Vietnamese learner of Japanese who follows Minna no Nihongo and is studying lesson ${n} (all lessons before it are finished).
Write a natural little story of 6 to 9 short sentences that uses ALL of the target words${gram.length?' and ALL of the target grammar points':''}.
Use ONLY words from the allowed list (plus particles, numbers, counters and names such as ハル, 田中, 山田, 木村), and only grammar taught in lessons 1 to ${n}. Write a word in kanji only if the allowed list gives it in kanji; otherwise use kana. Keep it kind and everyday.

Target words: ${words.map(w=>w.j?`${w.k}=${w.j} (${w.e})`:`${w.k} (${w.e})`).join('; ')}
${gram.length?`Target grammar: ${gram.map(x=>x.p).join(' / ')}\n`:''}Allowed words: ${allowed.join(', ')}

Reply with JSON only, in this shape:
{"title":"short Japanese title","title_reading":"its hiragana reading","title_vi":"Vietnamese title","title_en":"English title","lines":[{"seg":[["私","わたし",0],["は","",0],["りんご","",1],["を","",0],["食べます","たべます",1],["。","",0]],"vi":"Vietnamese translation","en":"English translation"}],"questions":[{"q":"question in English","a":"right answer in English","w":["wrong answer","wrong answer"]}]}
Rules for seg: split each sentence into pieces that join back into the exact sentence. A piece with kanji gets its full hiragana reading; a piece with no kanji gets "". The third item is 1 when the piece is one of the target words (in any form), else 0.
Give exactly 2 questions about the story, in English. Use only Japanese names and places in Japan for people and settings; never Vietnamese names or places.`;
 try{const v=await sm.json(prompt,{modelTier:'default',onText:({text})=>{const e=$('#genst');if(e)e.textContent=`${text.length} characters so far`}});
  const story=normGen(v);S.sst[k]={t:Date.now(),story};const ks=Object.keys(S.sst).sort((a,b)=>S.sst[b].t-S.sst[a].t);ks.slice(40).forEach(x=>delete S.sst[x]);save()}
 catch(e){if(e&&e.code==='not_granted')smOK=false;else sstFail[k]=1}
 sstBusy='';if(TS&&TS.n===n&&TS.i===s.i)sesStoryRefresh(n,s)}
function sesOpen(i){TSrest=0;const n=topL(),P=sesPlan(n);i=Math.max(0,Math.min(i,P.length-1));TS={n,i,si:0,fin:0};drawSes();applyPrefs();sesTop()}
const smoothB=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
function sesTop(){const el=$('#tses');if(el&&el.scrollIntoView)el.scrollIntoView({block:'start',behavior:smoothB()})}
function drawSes(){const el=$('#tses');if(!el)return;const n=topL(),P=sesPlan(n),tot=P.length,done=Math.min(S.ses[n]||0,tot),dt=dk(new Date()),today=S.sd[dt]||0;
 if(TS&&TS.n!==n)TS=null;
 if(!TS&&!TSrest&&done<tot)TS={n,i:done,si:0,fin:0};
 const nd=sesCount(n,tot);const dots=`<div class="sdots mini" role="group" aria-label="${nd} of ${tot} sessions studied">${P.map((s,i)=>{const ok=sesIsDone(n,i),lab=s.review?'Review':'Session '+(i+1);return `<button type="button" class="sdot${ok?' ok':''}${TS&&i===TS.i||!TS&&done<tot&&i===done?' now':''}" data-ses="${i}" title="${lab}${ok?', studied':''}" aria-label="${lab}${ok?', studied':''}">${ok?'✓':s.review?'★':i+1}</button>`}).join('')}</div>`;
 const todayTxt=`<span class="pill">${today} session${today===1?'':'s'} today</span>`;
 if(!TS){const cur=Math.min(done,tot-1);
  el.innerHTML=`<div class="card ses"><div class="shd"><div><p class="sub">${LN(n)} · ${esc(EN[n-1])}</p><h3>${done>=tot?'Every session done':P[done].review?`Session ${tot} of ${tot}: review`:`Session ${done+1} of ${tot}`}</h3></div>${todayTxt}</div>
  ${dots}
  ${done<tot?`<p class="sin">${esc(sesWhat(P[done]))}</p><button type="button" class="btn pri" data-ses="${done}">Start session ${done+1}</button>`
   :`<p class="sin">You finished all ${tot} sessions of ${LN(n)}.</p>${n<NFULL?`<button type="button" class="btn pri" data-sesnext="${n+1}">Start ${LN(n+1)}</button>`:''}`}
  </div>`;return}
 /* Dec 30: every part of the session sits on one page you scroll through (story, words, grammar, kanji, quiz).
    The numbered chips jump to a part; nothing has to be finished before you can scroll on. */
 const s=P[TS.i],steps=sesSteps(s);
 const part=x=>x==='words'?`<p class="hint" style="margin:0 0 12px">Read each word out loud, and tap the speaker to hear it.</p><div class="vgrid">${s.words.map(wordCard).join('')}</div>`
  :x==='grammar'?s.gram.map(gpCard).join('')
  :x==='kanji'?`<p class="hint" style="margin:0 0 12px">New kanji in this session, with Hán Việt and the parts each one is built from. Tap one for its memory tip.</p><div class="lkj">${s.kanji.map(kCard).join('')}</div>`
  :x==='story'?`<div id="tsstory">${sesStoryBody(n,s,tot-1)}</div>`
  :`<div class="qwrap" id="tq"></div>`;
 el.innerHTML=`<div class="card ses sesall"><div class="shd"><div><p class="sub">${LN(n)} · ${s.review?'Review':`Session ${TS.i+1} of ${tot}`}</p><h3>${esc(s.review?'Review quiz':EN[n-1])}</h3></div>${sesIsDone(n,TS.i)?`<button type="button" class="btn sm okb" data-sesunmark title="Tap to unmark">✓ Studied</button>`:`<button type="button" class="btn sm okb" data-sesmark>✓ Mark as studied</button>`}</div>${dots}
 ${steps.length>1?`<div class="ssteps" role="group" aria-label="Jump to a part of this session">${steps.map((x,j)=>`<button type="button" data-sesjump="${x}" class="${j===0?'now':''}">${j+1}. ${STEPN[x]}</button>`).join('')}</div>`:''}
 ${steps.map((x,j)=>`<section class="sseg" id="ss-${x}" aria-label="${STEPN[x]}">${steps.length>1?`<h4 class="ssh">${j+1}. ${STEPN[x]}</h4>`:''}<div class="sbody">${part(x)}</div></section>`).join('')}
 <div class="smark">${sesIsDone(n,TS.i)?`<span class="did">✓ Studied</span><button type="button" class="btn sm" data-sesunmark>Unmark</button>`:`<button type="button" class="btn okb" data-sesmark>✓ Mark as studied</button>`}</div></div>`;
 {const ti=TS.i;startQuiz('tq',()=>sesQs(n,s,P),(sc,t)=>sesDone(n,ti,tot))}
 sesWatch(el)}
/* the chip of the part you are reading lights up as you scroll */
let sesIO=null;
function sesWatch(el){if(sesIO)sesIO.disconnect();if(!('IntersectionObserver' in window))return;
 sesIO=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const x=e.target.id.slice(3);el.querySelectorAll('[data-sesjump]').forEach(b=>b.classList.toggle('now',b.dataset.sesjump===x))}},{rootMargin:'-35% 0px -60% 0px'});
 el.querySelectorAll('.sseg').forEach(c=>sesIO.observe(c))}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-sesjump]');if(!b)return;const sec=document.getElementById('ss-'+b.dataset.sesjump);if(sec)sec.scrollIntoView({block:'start',behavior:smoothB()})});
/* a story that finishes writing only swaps the story part, so a quiz in progress is kept */
function sesStoryRefresh(n,s){const box=document.getElementById('tsstory');if(!box){drawSes();return}const P=sesPlan(n);box.innerHTML=sesStoryBody(n,s,P.length-1);if(typeof applyPrefs==='function')applyPrefs()}
function sesDone(n,i,tot){if(!TS||TS.n!==n||TS.i!==i)return;const dt=dk(new Date());
 if(!TS.fin){TS.fin=1;const ps=sesPlan(n)[i];if(ps&&ps.words)ps.words.filter(okWord).forEach(w=>gdPlant(n,w));sesMark(n,i);S.sd[dt]=(S.sd[dt]||0)+1;act(10);save();markDay()}
 const c=S.sd[dt],last=i+1>=tot,all=sesCount(n,tot)>=tot;
 const q=document.getElementById('tq');if(!q)return;const box=document.createElement('div');box.className='sdone';
 box.innerHTML=`<p><b>${last?'Review done.':`Session ${i+1} done.`}</b> That's ${c} session${c===1?'':'s'} today.${last?'':' Its words are now planted in your Word Garden.'}</p><div class="row">${!last?`<button type="button" class="btn pri" data-ses="${i+1}">Next session</button>`:all&&n<NFULL?`<button type="button" class="btn pri" data-sesnext="${n+1}">Start ${LN(n+1)}</button>`:''}<button type="button" class="btn" data-sesx>Done for now</button></div>`;
 q.appendChild(box)}
