/* Mizu Japanese · Today hub */
/* ---------- Today: the session hub, plus one extra story a day ---------- */
let TP=null;
function todayPlan(){const d=new Date(),n=dayNo(d),t=topL();
 const cw=vocab[t].filter(okWord);const words=[];const st=(n*10)%cw.length;for(let i=0;i<Math.min(10,cw.length);i++)words.push(cw[(st+i)%cw.length]);
 for(let k=t-1;words.length<10&&k>=1;k--)for(const w of vocab[k].filter(okWord)){if(words.length>=10)break;if(!words.includes(w))words.push(w)}
 const gs=F[t].g.map(g=>({n:t,g}));const prev=[];for(let i=1;i<t;i++)F[i].g.forEach(g=>prev.push({n:i,g}));
 for(let j=0,p=n;gs.length<5&&j<prev.length;j++,p+=7){const x=prev[p%prev.length];if(!gs.includes(x))gs.push(x)}
 return{key:dk(d)+'|'+t,date:dk(d),d,t,words,grammar:gs.slice(0,5)}}
const markDay=()=>{const k=dk(new Date());if(!S.days.includes(k)){S.days.push(k);act(2);save();const h=$('.hanko');if(h&&!matchMedia('(prefers-reduced-motion: reduce)').matches)h.animate([{transform:'rotate(-8deg) scale(1.5)',opacity:.2},{transform:'rotate(-8deg) scale(1)',opacity:1}],{duration:450,easing:'ease-out'})}$('#hk').textContent=streak();if(location.hash==='#today'||!location.hash)drawDone()};
function drawDone(){const done=S.days.includes(dk(new Date()));$('#tdone').innerHTML=done?`<div class="hanko" style="margin:0 auto;position:static">済</div><p>Today is stamped. ${streak()} day${streak()===1?'':'s'} in a row. また明日!</p>`:`<button class="btn" data-done>I studied today</button><p>Finishing a session stamps today for you.</p>`;drawHeat()}
function drawToday(){TP=todayPlan();const p=TP;
 $('#tdate').textContent=p.d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 $('#cur').innerHTML=Array.from({length:NALL},(_,i)=>`<option value="${i+1}"${i+1===S.cur?' selected':''}>${LN(i+1)} (${lv(i+1)})</option>`).join('');
 drawSes();
 drawTodayStory();drawDone()}
function drawTodayStory(){if(!TP)return;const el=$('#tstory');if(!el)return;const hit=S.dhist.find(x=>x.key===TP.key);
 if(hit){el.innerHTML=`<p class="pill red" style="display:inline-block;margin:0 0 10px">Today's story</p>${storyView(hit.story,'tst')}<p class="hint" style="margin:14px 0 0">Written for you from 10 words and 5 grammar points of lessons 1 to ${TP.t}. Highlighted words are the ones it was built around.</p>`;return}
 if(smOK===false){el.innerHTML=`<p class="pill red" style="display:inline-block;margin:0 0 10px">${LN(TP.t)} story</p>${storyView(lessonStory(TP.t),'tst')}<p class="hint" style="margin:14px 0 0">A fresh story from today's words needs Claude, which isn't available in this view, so here is the ${LN(TP.t)} story.</p>`;return}
 el.innerHTML=`<div class="genbox">${smOK===null?'<div class="spin"></div><p>Getting ready…</p>':`<p class="pill red" style="display:inline-block">Today's story</p><h3 style="margin:10px 0 6px">A new story from words you've learned</h3><p class="hint">It uses 10 words and 5 grammar points from your lessons, and nothing past lesson ${TP.t}.</p><button class="btn pri" data-genstory>Write today's story</button>`}</div>`;
 if(smOK&&S.autoGen)genStory()}
let genBusy=false;
async function genStory(){if(genBusy||!TP)return;const sm=await smP;if(!sm){smOK=false;drawTodayStory();return}
 genBusy=true;const p=TP;const el=$('#tstory');el.innerHTML=`<div class="genbox"><div class="spin"></div><p>Writing today's story…</p><p class="hint" id="genst"></p></div>`;
 const allowed=[];for(let i=1;i<=p.t;i++)vocab[i].forEach(w=>allowed.push(w.j?`${w.k}=${w.j}`:w.k));
 const prompt=`You write a short daily reading for a Vietnamese learner of Japanese who follows Minna no Nihongo and has finished lessons 1 to ${p.t}.
Write a natural little story of 8 to 12 short sentences, in polite です/ます style, that uses ALL 10 target words and ALL 5 target grammar points.
Use ONLY words from the allowed list (plus particles, numbers, counters and names such as ハル, 田中, 山田, 木村), and only grammar taught in lessons 1 to ${p.t}. Write a word in kanji only if the allowed list gives it in kanji; otherwise use kana. Keep it kind and everyday.

Target words: ${p.words.map(w=>w.j?`${w.k}=${w.j} (${w.e})`:`${w.k} (${w.e})`).join('; ')}
Target grammar: ${p.grammar.map(x=>x.g.p).join(' / ')}
Allowed words: ${allowed.join(', ')}

Reply with JSON only, in this shape:
{"title":"short Japanese title","title_reading":"its hiragana reading","title_vi":"Vietnamese title","title_en":"English title","lines":[{"seg":[["私","わたし",0],["は","",0],["りんご","",1],["を","",0],["食べます","たべます",1],["。","",0]],"vi":"Vietnamese translation","en":"English translation"}],"questions":[{"q":"question in English","a":"right answer in English","w":["wrong answer","wrong answer"]}]}
Rules for seg: split each sentence into pieces that join back into the exact sentence. A piece with kanji gets its full hiragana reading; a piece with no kanji gets "". The third item is 1 when the piece is one of today's target words (in any form), else 0.
Give exactly 3 questions about the story, in English. Use only Japanese names and places in Japan for people and settings; never Vietnamese names or places.`;
 try{const v=await sm.json(prompt,{modelTier:'default',onText:({text})=>{const s=$('#genst');if(s)s.textContent=`${text.length} characters so far`}});
  const story=normGen(v);S.autoGen=true;S.dhist=[{key:p.key,date:p.date,t:p.t,story},...S.dhist.filter(x=>x.key!==p.key)].slice(0,14);save();genBusy=false;drawTodayStory()}
 catch(e){genBusy=false;if(e&&e.code==='not_granted'){smOK=false;drawTodayStory();return}
  el.innerHTML=`<div class="genbox"><p>${e&&e.code==='rate_limited'?'Claude is busy right now. Please try again in a minute.':'The story didn\'t come out right this time.'}</p><button class="btn pri" data-genstory>Try again</button> <button class="btn" data-lessonstory>Read the lesson ${p.t} story</button></div>`}}
function normGen(v){if(!v||!Array.isArray(v.lines))throw new Error('shape');
 const lines=v.lines.filter(x=>x&&Array.isArray(x.seg)).map(x=>{const segs=x.seg.filter(s=>Array.isArray(s)&&typeof s[0]==='string').map(s=>[String(s[0]),typeof s[1]==='string'&&/[一-鿿々0-9]/.test(s[0])?String(s[1]):'',s[2]?1:0]);const jp=segs.map(s=>s[0]).join('');return{segs,jp,rd:'',say:segs.map(s=>s[1]||s[0]).join(''),tr:{vi:String(x.vi||''),en:String(x.en||'')}}}).filter(x=>x.jp);
 if(lines.length<4)throw new Error('short');
 const q=(Array.isArray(v.questions)?v.questions:[]).filter(x=>x&&x.q&&x.a&&Array.isArray(x.w)&&x.w.length).slice(0,3).map(x=>({q:String(x.q),a:String(x.a),w:x.w.slice(0,2).map(String)}));
 return{title:String(v.title||'今日の話'),titleRd:String(v.title_reading||''),sub:{vi:String(v.title_vi||''),en:String(v.title_en||'')},lines,q}}
