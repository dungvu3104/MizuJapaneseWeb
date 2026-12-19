/* Mizu Japanese · Shared helpers and speech */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rand=a=>a[Math.floor(Math.random()*a.length)];
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const clean=t=>String(t).replace(/[\[\]［］～？?…]/g,'').replace(/\|/g,'');
const spk=t=>`<button class="ib spk" data-say="${esc(clean(t))}" aria-label="Listen">${SPK}</button>`;
/* Recorded AI voices for Feed and lesson Story lines. data/voice.js maps a line's text key to its file in audio/voice/; any other line uses the browser voice. */
const voKey=t=>{t=fdSayT(clean(t));let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,'0')};
const voF=t=>{try{return(typeof VOICE!=='undefined'&&VOICE[voKey(t)])||''}catch(e){return''}};
const spkV=(t,j)=>{const f=j?voF(j):'';return f?spk(t).replace('<button ',`<button data-vo="${esc(f)}" `):spk(t)};
let VOA=null,VOT=0,VOC=null,VOS=null;const VOB=new Map();
/* Voices play through Web Audio from files loaded ahead of time, so a line starts the moment it is shown; leading silence in a file is skipped. */
function voCtx(){if(VOC)return VOC;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;try{VOC=new AC()}catch(e){VOC=null}return VOC}
['touchend','click','keydown'].forEach(ev=>addEventListener(ev,()=>{const c=voCtx();if(c&&c.state!=='running')c.resume().catch(()=>{})},{capture:true,passive:true}));
const voUrl=f=>'audio/voice/'+f+'.mp3'+(typeof VOICEV!=='undefined'?'?v='+VOICEV:'');
function voLoad(f){let pr=VOB.get(f);if(pr)return pr;const c=voCtx();if(!c||!window.fetch)return Promise.reject(new Error('no audio'));
 pr=fetch(voUrl(f)).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>c.decodeAudioData(b,ok,no))).then(buf=>{const d=buf.getChannelData(0),n=Math.min(d.length,buf.sampleRate*.6);let i=0;while(i<n&&Math.abs(d[i])<.015)i++;buf._lead=Math.max(0,i/buf.sampleRate-.03);return buf});
 pr.catch(()=>VOB.delete(f));VOB.set(f,pr);if(VOB.size>80)VOB.delete(VOB.keys().next().value);return pr}
const voPre=t=>{const f=t&&voF(t);if(f)voLoad(f).catch(()=>{})};
/* level meter for lip sync: voices pass through one analyser */
let VOAN=null,VOAB=null;function voAn(c){if(!VOAN){try{VOAN=c.createAnalyser();VOAN.fftSize=512;VOAN.connect(c.destination);VOAB=new Float32Array(VOAN.fftSize)}catch(e){return c.destination}}return VOAN}
function voLevel(){if(!VOS||!VOAN)return -1;VOAN.getFloatTimeDomainData(VOAB);let s=0;for(let i=0;i<VOAB.length;i++)s+=VOAB[i]*VOAB[i];return Math.sqrt(s/VOAB.length)}
function voDuck(on){try{if(typeof FMU!=='undefined')FMU.vox=on}catch(e){}}
function voStop(){VOT++;if(VOS){try{VOS.onended=null;VOS.stop()}catch(e){}VOS=null}if(VOA){try{VOA.onended=VOA.onerror=VOA.onplaying=null;VOA.pause()}catch(e){}}voDuck(false)}
function voPlay(f,onend,onfail,onstart){voStop();const id=VOT;const fail=()=>{if(id!==VOT)return;voDuck(false);onfail&&onfail()};
 try{canSay&&speechSynthesis.cancel()}catch(e){}voDuck(true);const c=voCtx();
 if(c&&c.state==='running'){voLoad(f).then(buf=>{if(id!==VOT)return;const s=c.createBufferSource();s.buffer=buf;s.connect(voAn(c));
  s.onended=()=>{if(id!==VOT)return;VOS=null;voDuck(false);onend&&onend()};VOS=s;s.start(0,buf._lead||0);onstart&&onstart()}).catch(()=>{if(id===VOT)voEl(f,id,onend,fail,onstart)});return}
 voEl(f,id,onend,fail,onstart)}
function voEl(f,id,onend,fail,onstart){try{if(!VOA)VOA=new Audio();const a=VOA;
  a.onended=()=>{if(id!==VOT)return;voDuck(false);onend&&onend()};a.onerror=fail;a.onplaying=()=>{if(id===VOT&&onstart)onstart()};a.src=voUrl(f);const pr=a.play();if(pr&&pr.catch)pr.catch(fail)}catch(e){fail()}}
const canSay='speechSynthesis' in window;
if(!canSay)document.documentElement.classList.add('nosay');
let SAYU=null,SAYOK=false,SAYJUST=0,SAYLAST=null;
function sayNow(u){if(VOA)voStop();SAYU=u;const ss=speechSynthesis;try{ss.resume()}catch(e){}if(ss.speaking||ss.pending){ss.cancel();setTimeout(()=>{if(SAYU===u){try{ss.resume()}catch(e){}ss.speak(u)}},80)}else ss.speak(u)}
function sayUnlock(){if(SAYOK||!canSay)return;SAYOK=true;SAYJUST=Date.now();try{document.body.classList.add('sayok')}catch(e){}try{const L=SAYLAST;let u;if(L&&Date.now()-L.at<6000&&typeof fdUtt==='function'&&fdVo()){u=fdUtt(L.t,L.who);L.u=u;u.onend=L.onend}else{u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='ja-JP'}SAYU=u;speechSynthesis.cancel();speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){}}
if(canSay){['touchend','click','keydown'].forEach(ev=>addEventListener(ev,sayUnlock,{capture:true,passive:true}))}
function gSayOk(t,d){if(!t||(typeof S!=='undefined'&&S.gsnd===false))return;t=clean(String(t).replace(/<[^>]*>/g,'').replace(/&amp;/g,'&'));if(t)setTimeout(()=>say(t),d==null?150:d)}
function qSayT(q){if(!q)return'';if(q.say)return q.say;if(q.a&&typeof q.pr==='string'&&q.pr.includes('＿＿'))return q.pr.replace('＿＿',q.a);if(q.jo&&q.a)return q.a;return''}
const say=t=>{if(!canSay)return;try{const u=new SpeechSynthesisUtterance(fdSayT(t));u.lang='ja-JP';u.rate=S.jrate||.95;const vs=fdJaVoices();const v=(S.jvoice&&vs.find(x=>x.name===S.jvoice))||vs[0];if(v)u.voice=v;sayNow(u)}catch(e){}};

/* Start-up callbacks that need every script file loaded first. js/main.js runs them before anything else. */
const AFTERLOAD=[],afterLoad=f=>{AFTERLOAD.push(f)};
