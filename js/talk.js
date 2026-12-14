/* Mizu Japanese · Talk: repeat after me and role play */
/* ---------- Talk: repeat after me and role play, checked with the phone's speech recognition when it is there ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition||null;
let TK={n:0,mode:'rep',i:0,role:'',res:null,busy:false,rec:null,chunks:[],url:''};
const kataToHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const tkNorm=s=>kataToHira(String(s).replace(/^[^：:]{1,8}[：:]/,'')).replace(/[\s　、。！？!?「」『』（）()・…〜~,.ー]/g,'');
function lcs(a,b){const m=a.length,n=b.length;if(!m||!n)return 0;let prev=new Array(n+1).fill(0);for(let i=1;i<=m;i++){const cur=[0];for(let j=1;j<=n;j++)cur[j]=a[i-1]===b[j-1]?prev[j-1]+1:Math.max(prev[j],cur[j-1]);prev=cur}return prev[n]}
function tkScore(line,alts){let best=0;const ts=[tkNorm(line[0]),tkNorm(line[1])];for(const a of alts){const h=tkNorm(a);for(const t of ts){if(!t)continue;const sc=lcs(t,h)/Math.max(t.length,h.length);if(sc>best)best=sc}}return best}
function tkLines(n){return F[n].st.s.map(s=>{const m=/^([^：]{1,8})：/.exec(s[0]);return {jp:s[0],rd:s[1],en:s[2],vi:s[3]||'',who:m?m[1]:'',body:m?s[0].slice(m[0].length):s[0],bodyRd:m?String(s[1]).replace(/^[^：]{1,12}：/,''):s[1]}})}
function tkRoles(n){const w=[...new Set(tkLines(n).map(l=>l.who).filter(Boolean))];return w.length>=2?w:[]}
function tkRuby(jp,rd){const a=align(jp,rd);if(!a)return esc(jp);return a.map(([t,r])=>r?`<ruby>${esc(t)}<rt>${esc(r)}</rt></ruby>`:esc(t)).join('')}
function drawTalk(){const v=$('#v-talk');if(!TK.n)TK.n=topL();const n=TK.n;const roles=tkRoles(n);if(TK.mode==='role'&&!roles.length)TK.mode='rep';if(TK.mode==='role'&&!roles.includes(TK.role))TK.role=roles[0]||'';
 const lines=tkLines(n);if(TK.i>=lines.length)TK.i=0;const L=lines[TK.i];const mine=TK.mode==='rep'||L.who===TK.role;
 const micNote=SRC?'':'<p class="hint tkwarn">This browser can\'t check your speech, so say each line out loud, then compare it with the recording or tap Next.</p>';
 v.innerHTML=`<div class="vhead"><div><h2>Talk</h2><p class="hint">Listen, then say it out loud. ${SRC?'The mic checks how close you were.':''}</p></div></div>
 <div class="row tkctl"><label class="tksel">Lesson <select id="tkn">${Array.from({length:NFULL},(_,i)=>`<option value="${i+1}"${i+1===n?' selected':''}>${LN(i+1)}. ${esc(F[i+1].st.t)}</option>`).join('')}</select></label>
 <div class="seg"><button data-tkm="rep" class="${TK.mode==='rep'?'on':''}">Repeat after me</button><button data-tkm="role" class="${TK.mode==='role'?'on':''}"${roles.length?'':' disabled title="This lesson\'s story has only one speaker"'}>Role play</button></div>
 ${TK.mode==='role'?`<div class="seg">${roles.map(r=>`<button data-tkr="${esc(r)}" class="${r===TK.role?'on':''}">Be ${esc(r)}</button>`).join('')}</div>`:''}</div>
 ${micNote}
 <div class="card sec tkcard ${mine?'mine':'theirs'}"><p class="tkpos">Line ${TK.i+1} of ${lines.length}${L.who?` · ${esc(L.who)}`:''}${TK.mode==='role'?(mine?' · <b>your line</b>':' · listen'):''}</p>
 ${TK.mode==='role'&&mine&&!TK.show?`<p class="tkprompt">Say this in Japanese:</p><p class="bi big"><span lang="en">${esc(L.en)}</span>${L.vi?`<span lang="vi">${esc(L.vi)}</span>`:''}</p><button class="btn" data-tk="show">Show the Japanese</button>`:
 `<p class="tkjp jp">${tkRuby(L.body,L.bodyRd)}</p><p class="bi"><span lang="en">${esc(L.en)}</span>${L.vi?`<span lang="vi">${esc(L.vi)}</span>`:''}</p>`}
 <div class="row tkbtns"><button class="btn" data-tk="hear">▶ Listen</button>${mine?(SRC?`<button class="btn pri tkmic${TK.busy?' on':''}" data-tk="mic">${TK.busy?'Listening…':'🎤 Say it'}</button>`:`<button class="btn pri" data-tk="rec">${TK.rec?'■ Stop':'● Record me'}</button>${TK.url?'<button class="btn" data-tk="play">▶ My voice</button>':''}`):''}<button class="btn" data-tk="next">Next ›</button></div>
 <div id="tkres" class="tkres">${tkResHTML()}</div></div>`;
 const sel=$('#tkn');sel.onchange=()=>{TK.n=+sel.value;TK.i=0;TK.res=null;TK.show=false;drawTalk()}}
function tkResHTML(){const r=TK.res;if(!r)return '';if(r.err)return `<p class="tkbad">${esc(r.err)}</p>`;
 const pct=Math.round(r.score*100);const lv=r.score>=.85?['great','Great!','Tuyệt vời!']:r.score>=.6?['close','Close, try once more','Gần đúng rồi, thử lại nhé']:['again','Not quite, listen and try again','Chưa đúng, nghe lại rồi thử nhé'];
 return `<div class="tkmeter ${lv[0]}"><i style="width:${pct}%"></i></div><p><b>${lv[1]}</b> <span lang="vi">${lv[2]}</span> · ${pct}%</p><p class="hint">I heard: <span class="jp">${esc(r.heard||'(nothing)')}</span></p>`}
function tkSay(L){say(L.bodyRd||L.body)}
function tkMic(){if(TK.busy||!SRC)return;const L=tkLines(TK.n)[TK.i];let r;try{r=new SRC()}catch(e){TK.res={err:'The microphone isn\'t available here.'};drawTalk();return}
 r.lang='ja-JP';r.interimResults=false;r.maxAlternatives=5;TK.busy=true;TK.res=null;drawTalk();let got=false;
 r.onresult=e=>{got=true;const alts=[...e.results[0]].map(a=>a.transcript);TK.res={score:tkScore([L.body,L.bodyRd],alts),heard:alts[0]||''}};
 r.onerror=e=>{got=true;TK.res={err:e.error==='not-allowed'||e.error==='service-not-allowed'?'The microphone is blocked here. Allow it in your browser settings, or use the app version.':e.error==='no-speech'?'I didn\'t hear anything. Tap the mic and speak a little louder.':'Speech check isn\'t working right now.'}};
 r.onend=()=>{TK.busy=false;if(!got)TK.res={err:'I didn\'t hear anything. Tap the mic and try again.'};drawTalk()};
 try{r.start()}catch(e){TK.busy=false;TK.res={err:'The microphone isn\'t available here.'};drawTalk()}}
async function tkRec(){if(TK.rec){TK.rec.stop();return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);TK.chunks=[];mr.ondataavailable=e=>TK.chunks.push(e.data);
  mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(TK.url)URL.revokeObjectURL(TK.url);TK.url=URL.createObjectURL(new Blob(TK.chunks,{type:mr.mimeType||'audio/webm'}));TK.rec=null;drawTalk();new Audio(TK.url).play().catch(()=>{})};
  TK.rec=mr;mr.start();drawTalk()}catch(e){TK.res={err:'The microphone is blocked here, so just say the line out loud and tap Next.'};TK.rec=null;drawTalk()}}
function tkAct(a){const lines=tkLines(TK.n);const L=lines[TK.i];
 if(a==='hear')tkSay(L);else if(a==='mic')tkMic();else if(a==='rec')tkRec();else if(a==='play'){if(TK.url)new Audio(TK.url).play().catch(()=>{})}
 else if(a==='show'){TK.show=true;drawTalk()}
 else if(a==='next'){TK.i=(TK.i+1)%lines.length;TK.res=null;TK.show=false;if(TK.url){URL.revokeObjectURL(TK.url);TK.url=''}drawTalk();const N=lines[TK.i];if(TK.mode==='role'&&N.who!==TK.role)setTimeout(()=>tkSay(N),250)}}
