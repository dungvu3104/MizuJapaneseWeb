/* Mizu Japanese · Toon Feed: cartoon clips that teach one grammar point each (normal, joke and chill kinds).
   Data: data/toon/n5.js ... call TOON.add([...]). Lines: [who, japanese, reading, english, vietnamese, emotion, action, camera, grammar part, effect].
   Voices: audio/voice/g/<clip id>/<NN>.mp3 when the clip has v:1. One requestAnimationFrame loop draws only the clip on screen. */
const TOON={clips:new Map(),byL:{},lv:{},wait:{},act:null,raf:0};
const TKIND={n:['Bài học','Lesson'],j:['Hài hước','Joke'],c:['Thư giãn','Chill']};
TOON.add=function(arr){for(const c of arr){TOON.clips.set(c.id,c);(TOON.byL[c.l]=TOON.byL[c.l]||[]).push(c)}};
TOON.lvOf=n=>n<=25?'n5':n<=50?'n4':n<=74?'n3':n<=90?'n2':'n1';
TOON.ver='t1';
TOON.load=function(lvs){return Promise.all(lvs.map(l=>{if(TOON.lv[l])return TOON.lv[l];TOON.lv[l]=new Promise(ok=>{const s=document.createElement('script');s.src=`data/toon/${l}.js?v=${TOON.ver}`;s.onload=()=>ok(true);s.onerror=()=>{ok(false)};document.head.appendChild(s)});return TOON.lv[l]}))};
TOON.need=function(){const f=S.fdf||'mine';if(f==='saved'||f==='all'||f==='fun'||f==='chill')return['n5','n4','n3','n2','n1'];const R=fdRange();return [...new Set(R.map(TOON.lvOf))]};

/* ---------- text: furigana with the grammar part lit ---------- */
function tRuby(jp,rd,hl){const segs=(typeof align==='function'&&align(jp,rd))||[[jp,'']];let a=-1,b=-1;if(hl){a=jp.indexOf(hl);if(a>=0)b=a+hl.length}let pos=0,out='';
 for(const [t,r] of segs){const s0=pos,s1=pos+t.length;pos=s1;const inH=a>=0&&s0<b&&s1>a;
  if(r){const h=`<ruby>${esc(t)}<rt>${esc(r)}</rt></ruby>`;out+=inH?`<mark class="thl">${h}</mark>`:h;continue}
  if(!inH){out+=esc(t);continue}const x=Math.max(a,s0)-s0,y=Math.min(b,s1)-s0;out+=esc(t.slice(0,x))+`<mark class="thl">${esc(t.slice(x,y))}</mark>`+esc(t.slice(y))}
 return out.replace(/<\/mark><mark class="thl">/g,'')}
TOON.strip=w=>String(w).replace(/［[^］]*］|\[[^\]]*\]|（[^）]*）|\([^)]*\)|～|〜/g,'').trim();
TOON.word=function(cl,w){const L=(typeof vocab!=='undefined'&&vocab[cl.l])||[];const v=L.find(x=>(x.j||x.k)===w)||L.find(x=>TOON.strip(x.j||x.k)===w)||{};return{m:w,k:v.k||'',e:v.e||'',v:v.v||''}};
TOON.gram=cl=>{const g=F[cl.l]&&F[cl.l].g[cl.g];return g||{p:'',m:''}};

/* ---------- the stage: canvas, camera, characters, scene ---------- */
TOON.Stage=function(card,cl){this.card=card;this.cl=cl;this.cv=card.querySelector('canvas.tcv');this.g=this.cv.getContext('2d');this.t=0;this.last=0;this.red=TW.reduced();
 this.place=cl.sc||'home';this.tm=cl.tm||'day';this.fx=new TF.Sys();this.fx.setWeather(cl.wx,this.place,this.tm);
 const n=cl.c.length,xs=n===1?[180]:n===2?[112,250]:[84,180,276];
 this.chars=cl.c.map((nm,i)=>{const c=new TR.Char(nm,{x:xs[i],y:452,sc:n===3?.9:1});c.facing=n>1?(xs[i]<180?.45:xs[i]>180?-.45:0):0;return c});
 const S=TW.spring;this.cam={x:S(180,3.2),y:S(320,3.2),z:S(1,3.2),shake:0,tx:180,ty:320,tz:1};this.speed=0;
 this.resize();this.enter()};
TOON.Stage.prototype.resize=function(){const r=this.cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
 if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}this.k=w/360;this.kh=h/640;const bd=Math.min(2.4,(w/360)*1.25);if(!this.L||this.Lk!==bd){this.L=TSC.build(this.place,this.tm,bd);this.Lk=bd}};
TOON.Stage.prototype.enter=function(){/* characters walk in from the sides (cat hops in) */const red=this.red;this.chars.forEach((c,i)=>{const x=c.tx;if(red){c.p.x.snap(x);return}c.p.x.snap(x<180?-70:x>180?430:x);c.tx=x;if(x===180){c.p.x.snap(x);c.alpha=1;c.doAct('hop',.1)}})};
TOON.Stage.prototype.shot=function(kind,who){const c=this.cam,cs=this.chars,sp=cs.find(x=>x.nm===who);let x=180,y=320,z=1,k=3.2;
 const hp=sp&&sp.headPos();
 if(kind==='wide'||!cs.length){x=180;y=320;z=1}
 else if(kind==='two'){const a=Math.min(...cs.map(q=>q.tx)),b=Math.max(...cs.map(q=>q.tx));x=(a+b)/2;y=300;z=cs.length>1?Math.min(1.25,300/Math.max(150,b-a+130)):1.18}
 else if(kind==='close'&&hp){x=hp.x;y=hp.y+96;z=1.32}
 else if(kind==='zoom'&&hp){x=hp.x;y=hp.y+72;z=1.6;k=9}
 else if(kind==='push'){x=hp?TW.lerp(180,hp.x,.35):180;y=300;z=1.24;k=.7}
 else if(kind==='shake'){this.cam.shake=1;x=hp?TW.lerp(180,hp.x,.3):180;y=310;z=1.15;k=6}
 if(this.red){z=Math.min(z,1.3);k=Math.min(k,3)}
 c.tx=x;c.ty=y;c.tz=z;for(const s of [c.x,c.y,c.z])s.k=k};
TOON.Stage.prototype.frame=function(now){const dt=Math.min(.05,this.last?(now-this.last)/1000:.016);this.last=now;this.t+=dt;const t=this.t,g=this.g,cam=this.cam;
 const lv=typeof voLevel==='function'?voLevel():-1;
 if(lv>=0){this.pk=Math.max(lv,(this.pk||.08)*(1-dt*.25),.04)}const ml=lv<0?-1:TW.clamp((lv-this.pk*.12)/(this.pk*.75),0,1);
 for(const c of this.chars){if(c.talk)c.mouthFn=()=>ml;c.update(t,dt,{calm:this.cl.k==='c',listen:!c.talk&&this.anyTalk,lookX:this.lookFor(c)})}
 this.fx.update(dt);
 /* camera follows its target softly; clamp to the scene */
 let z=cam.z.step(cam.tz,dt);const vw=360/z,vh=640/z;let cx=cam.x.step(TW.clamp(cam.tx,vw/2-TSC.PAD+10,360+TSC.PAD-10-vw/2),dt),cy=cam.y.step(TW.clamp(cam.ty,vh/2,640-vh/2),dt);
 cam.shake=Math.max(0,cam.shake-dt*2.2);const sh=this.red?0:cam.shake;const sx=sh*Math.sin(t*61)*7,sy=sh*Math.cos(t*53)*5;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.cv.width,this.cv.height);
 const W=this.cv.width,H=this.cv.height,k=Math.max(W/360,H/640);
 const layer=(cv,d)=>{const lz=1+(z-1)*d,lx=180+(cx-180)*d,ly=320+(cy-320)*d;g.setTransform(k*lz,0,0,k*lz,W/2-(lx-sx*d)*k*lz,H/2-(ly-sy*d)*k*lz);if(cv)g.drawImage(cv,-TSC.PAD,0,360+TSC.PAD*2,640)};
 layer(this.L.far,.35);TSC.ambient(g,{place:this.place,tm:this.tm},t,{x:cx},this.red);layer(this.L.mid,.8);layer(this.L.near,.92);
 layer(null,1);
 if(this.speed>0){TF.speed(g,cx,cy-40,this.speed,t);this.speed=Math.max(0,this.speed-dt*1.4)}
 const ord=this.chars.slice().sort((a,b)=>a.y-b.y);for(const c of ord)c.draw(g,t);
 for(const s of this.fx.syms.slice()){const c=this.chars.find(q=>q.nm===s.ch);if(!c){continue}const hp=c.headPos();if(!TF.drawSym(g,s,hp.x,hp.y,t))this.fx.syms.splice(this.fx.syms.indexOf(s),1)}
 this.fx.drawP(g);
 layer(this.L.fg,1.22);
 g.setTransform(k,0,0,k,W/2-180*k,H/2-320*k);this.fx.drawWeather(g,t,dt,cx);
 /* light: colour grade by time of day, soft vignette */
 g.setTransform(1,0,0,1,0,0);const gr=TSC.GRADE[this.tm];if(gr){g.save();g.globalCompositeOperation=gr[1];g.fillStyle=gr[0];g.fillRect(0,0,W,H);g.restore()}
 if(this.tm==='night'){g.save();g.globalCompositeOperation='screen';const r=g.createRadialGradient(W*.5,H*.55,10,W*.5,H*.55,H*.5);r.addColorStop(0,'rgba(255,200,140,.16)');r.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=r;g.fillRect(0,0,W,H);g.restore()}
 const v=g.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.45,H*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,30,.32)');g.fillStyle=v;g.fillRect(0,0,W,H)};
TOON.Stage.prototype.lookFor=function(c){const sp=this.chars.find(q=>q.talk&&q!==c);if(!sp)return null;return TW.clamp((sp.p.x.v-c.p.x.v)/30,-5,5)};

/* ---------- card markup ---------- */
TOON.look=function(cl){if(cl.k==='c')return'calm';if(cl.k==='j')return FVB.pickW([['paper',6],['comic',3],['pastel',1]]);return FVB.pickW([['paper',70],['pastel',10],['film',8],[cl.tm==='night'?'neon':'pastel',7],['vhs',5]])};
TOON.mus=function(cl){if(cl.k==='c')return'calm';if(cl.k==='j')return Math.random()<.6?'chip':'pop';if(/cafe|restaurant/.test(cl.sc))return Math.random()<.7?'jazz':'lofi';if(/shrine|park/.test(cl.sc))return Math.random()<.6?'wa':'lofi';return FVB.pickW([['lofi',4],['pop',2],['jazz',2],['wa',1]])};
TOON.card=function(cl){if(!cl.look)cl.look=TOON.look(cl);if(!cl.mus)cl.mus=TOON.mus(cl);const g=TOON.gram(cl),kd=TKIND[cl.k]||TKIND.n,mu=(FMU.ST[cl.mus]||{}).name||'';
 return `<div class="fc fc-c fc-t tk-${cl.k} look-${cl.look}" data-k="t:${esc(cl.id)}" data-tid="${esc(cl.id)}"><div class="fstage">${TOON.stageIn(cl,g,kd,mu)}</div></div>`};
TOON.stageIn=function(cl,g,kd,mu){const segs=cl.ln.map(()=>'<i></i>').join('');
 let ov=!/plain|paper/.test(cl.look)?'<div class="fvlook" aria-hidden="true"></div>':'';if(cl.look==='calm')ov+=`<div class="fvmotes" aria-hidden="true">${Array.from({length:9},(_,i)=>`<i style="left:${(i*11+6)%96}%;animation-delay:${(i*1.7)%9}s;animation-duration:${9+(i%4)*2}s"></i>`).join('')}</div>`;if(cl.look==='vhs')ov+=`<div class="fvvhs" aria-hidden="true">▶ PLAY<span>SP</span></div><div class="fvtrack" aria-hidden="true"></div>`;
 const n=cl.l;const lb=n>90?'N1 '+(n-90):n>74?'N2 '+(n-74):n>50?'N3 · TC '+(n-50):(n>25?'N4 · ':'N5 · ')+'Bài '+n;
 return `<canvas class="tcv fscene" aria-hidden="true"></canvas>${ov}<div class="fcbar">${segs}</div>
 <div class="fttl"><em>${kd[1]} · ${kd[0]}</em><b class="jp">${esc(cl.t)}</b><span>${esc(cl.te)}<i lang="vi"> · ${esc(cl.tv)}</i></span>${mu?`<i class="fvmus">♪ ${esc(mu)}</i>`:''}</div>
 <div class="tgram" aria-hidden="true"><small>${esc(lb)}</small><b class="jp">${esc(g.p)}</b></div>
 <div class="tword" hidden></div><div class="fsub" aria-live="polite"></div>
 <div class="fcpz" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></div>
 <div class="fcend tend" hidden></div>${fdBtns({k:'t:'+cl.id,n:cl.l})}`};
TOON.subHTML=function(cl,L){const who=L[0],c=who==='ナレーター'?{tc:'#5a6170'}:fdCastOf(who);const nm=who==='ナレーター'?'ナレーター · Narrator':who;
 let col=c.cat?'#e0903a':c.tc||'#1f2430';if(col[0]==='#'&&col.length===7){const n=parseInt(col.slice(1),16),L=(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255;if(L>.62)col=c.bc||'#4a5260'}
 return `<div class="fsc"><b class="fsw" style="background:${col}">${esc(nm)}</b><div class="fsj jp">${tRuby(L[1],L[2],L[8])}</div><div class="fse">${esc(L[3])}</div>${L[4]?`<div class="fsv" lang="vi">${esc(L[4])}</div>`:''}</div>`};
TOON.endHTML=function(cl){const g=TOON.gram(cl),ws=cl.w.map(w=>TOON.word(cl,w));
 return `<div class="fcein trec"><div class="fcok">+1 <span>clip</span></div><div class="trg"><small>Ngữ pháp · Grammar</small><b class="jp">${esc(g.p)}</b><p>${esc(g.m)}</p>${g.mv?`<p lang="vi">${esc(g.mv)}</p>`:''}</div>
 <b>Từ mới trong clip · New words</b><div class="fckw">${ws.map(w=>`<button class="fckb" data-say="${esc(clean(w.k||w.m))}"><b class="jp">${esc(w.m)}</b>${w.k&&w.k!==w.m?`<small class="jp">${esc(w.k)}</small>`:''}<em>${esc(w.e)}</em><em lang="vi">${esc(w.v)}</em></button>`).join('')}</div>
 <div class="tbtns"><button class="fcre" data-fcre>Xem lại · Replay</button><button class="fcre tnext" data-tnext>Tiếp · Next <i class="tring"></i></button></div></div>`};

/* ---------- playing ---------- */
TOON.loop=function(now){TOON.raf=0;const p=TOON.act;if(!p||document.hidden)return;try{p.st.frame(now)}catch(e){console.error(e)}TOON.raf=requestAnimationFrame(TOON.loop)};
TOON.run=function(){if(!TOON.raf&&TOON.act&&!document.hidden)TOON.raf=requestAnimationFrame(TOON.loop)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)TOON.run()});
addEventListener('resize',()=>{const p=TOON.act;if(p)p.st.resize()});
TOON.T=(p,f,ms)=>{p.tms.push(setTimeout(()=>{if(TOON.act===p&&!p.paused)f()},ms))};
TOON.halt=function(){const p=TOON.act;if(!p)return;TOON.act=null;p.stop&&p.stop();p.tms.forEach(clearTimeout);p.card.classList.remove('play');if(TOON.raf){cancelAnimationFrame(TOON.raf);TOON.raf=0}};
TOON.play=function(card,fresh){TOON.halt();const cl=TOON.clips.get(card.dataset.tid);if(!cl)return;const stg=card.querySelector('.fstage');
 stg.innerHTML=TOON.stageIn(cl,TOON.gram(cl),TKIND[cl.k]||TKIND.n,(FMU.ST[cl.mus]||{}).name||'');
 const p={card,cl,i:0,tms:[],paused:false,stop:null,seen:new Set(),st:null};FD.pl={card,cd:{f:'toon',lines:cl.ln},tms:[],stop:null};
 p.st=new TOON.Stage(card,cl);TOON.act=p;card.classList.add('play');card.classList.remove('paused','done');card.classList.remove('in');void card.offsetWidth;card.classList.add('in');
 p.st.shot('wide');TOON.run();
 if(cl.mus){try{FMU.setStyle(cl.mus);if(!FMU.on)FMU.start()}catch(e){}}
 cl.ln.forEach((L,i)=>{if(cl.v){try{voLoad(TOON.vf(cl,i)).catch(()=>{})}catch(e){}}});
 TOON.T(p,()=>TOON.line(p),fresh===false?500:cl.k==='c'?2400:1500)};
TOON.vf=(cl,i)=>`g/${cl.id}/${String(i+1).padStart(2,'0')}`;
TOON.auto=function(cl,L,i){/* sensible camera when the writer left it blank */const n=cl.ln.length,last=i===n-1;if(L[7])return L[7];
 if(cl.k==='c')return i===0?'wide':'push';if(cl.chars===1)return 'push';
 if(cl.k==='j'&&last)return'zoom';if(L[5]==='surprised')return'shake';return i%3===2?'two':'close'};
TOON.line=function(p){const {card,cl,st}=p;if(p.i>=cl.ln.length)return TOON.fin(p);const L=cl.ln[p.i],i=p.i;
 card.querySelectorAll('.fcbar i').forEach((s,j)=>s.className=j<i?'full':j===i?'cur':'');
 const sp=st.chars.find(c=>c.nm===L[0]);
 for(const c of st.chars){c.talk=false;if(c===sp){c.setEmo(L[5]);if(L[6])c.doAct(L[6],st.t)}else{/* listeners react */const e=L[5];if(e==='surprised'&&cl.k==='j')c.setEmo('surprised');else if(e==='happy')c.setEmo('happy');else if(e==='angry')c.setEmo('embarrassed');else if(e==='sad')c.setEmo('sad');else if(c.emo==='surprised'||c.emo==='angry')c.setEmo('neu')}}
 cl.chars=st.chars.length;st.shot(TOON.auto(cl,L,i),L[0]);
 const fx=L[9];if(sp&&fx){st.fx.sym(fx,sp.nm,st.t);const hp=sp.headPos();if(fx==='sparkle')st.fx.burst('sparkle',hp.x,hp.y-20,10);if(fx==='heart')st.fx.burst('heart',hp.x,hp.y-10,6)}
 if(sp&&(L[5]==='surprised'||L[7]==='zoom'||L[7]==='shake')&&cl.k!=='c'){st.speed=L[7]==='zoom'?1:.7;if(L[5]==='surprised'&&!fx)st.fx.sym('exclaim',sp.nm,st.t);for(const c of st.chars)if(c!==sp&&cl.k==='j')c.doAct('flinch',st.t)}
 const sub=card.querySelector('.fsub');
 const show=()=>{if(sp)sp.talk=true;st.anyTalk=true;if(sub)sub.innerHTML=TOON.subHTML(cl,L);TOON.wordPop(p,L);const gb=card.querySelector('.tgram');if(gb)gb.classList.toggle('on',!!L[8])};
 const end=()=>{if(TOON.act!==p||p.paused)return;if(sp)sp.talk=false;st.anyTalk=false;TOON.T(p,()=>{p.i++;TOON.line(p)},cl.k==='c'?1500:cl.k==='j'&&i===cl.ln.length-2?700:520)};
 p.stop=TOON.speak(cl,i,L,show,end)};
TOON.wordPop=function(p,L){const {cl,card}=p;const w=cl.w.find(w=>L[1].includes(w)&&!p.seen.has(w));if(!w)return;p.seen.add(w);const x=TOON.word(cl,w),box=card.querySelector('.tword');if(!box)return;
 box.innerHTML=`<small>Từ mới · New word</small><b class="jp">${x.k&&x.k!==x.m?`<ruby>${esc(x.m)}<rt>${esc(x.k)}</rt></ruby>`:esc(x.m)}</b><span>${esc(x.e)}</span>${x.v?`<span lang="vi">${esc(x.v)}</span>`:''}`;
 const sb=card.querySelector('.fsub .fsc'),stg=card.querySelector('.fstage');if(sb&&stg){const r=sb.getBoundingClientRect(),q=stg.getBoundingClientRect();box.style.bottom=Math.max(70,q.bottom-r.top+10)+'px'}
 box.hidden=false;box.classList.remove('pop');void box.offsetWidth;box.classList.add('pop');clearTimeout(p.wt);p.wt=setTimeout(()=>{box.classList.remove('pop');box.hidden=true},2800)};
/* voice: recorded file first (subtitle and mouth start when the sound starts), browser voice next, else a timed line */
TOON.speak=function(cl,i,L,show,end){const t=L[1],len=[...t].length;let fin=false,shown=false,tm=0,sm=0;
 const done=()=>{if(fin)return;fin=true;clearTimeout(tm);clearTimeout(sm);end()};const sh=()=>{clearTimeout(sm);if(shown||fin)return;shown=true;show()};
 const slow=cl.k==='c'?1.25:1;const tts=()=>{sh();try{const u=fdUtt(clean(t),L[0]==='ナレーター'?'お母さん':L[0]);if(cl.k==='c'){u.rate*=.85}u.onend=()=>{clearTimeout(tm);tm=setTimeout(done,200)};sayNow(u)}catch(e){}};
 if(fdVo()&&cl.v){tm=setTimeout(done,9000+len*400);sm=setTimeout(sh,1500);voPlay(TOON.vf(cl,i),()=>{clearTimeout(tm);tm=setTimeout(done,180)},()=>{if(fin)return;clearTimeout(tm);tm=setTimeout(done,2600+len*240);canSay?tts():sh()},sh)}
 else if(fdVo()&&canSay){tm=setTimeout(done,2600+len*240);tts()}
 else{sh();tm=setTimeout(done,(1400+len*130)*slow)}
 return()=>{fin=true;clearTimeout(tm);clearTimeout(sm);try{voStop()}catch(e){}try{canSay&&speechSynthesis.cancel()}catch(e){}}};
TOON.fin=function(p){const {card,cl,st}=p;card.querySelectorAll('.fcbar i').forEach(s=>s.className='full');const sub=card.querySelector('.fsub');
 /* a closing beat: laugh at the joke, a sleepy smile for chill, a happy nod for lessons */
 for(const c of st.chars){c.talk=false;if(cl.k==='j'){c.setEmo('happy');c.doAct(Math.random()<.5?'hop':'jump',st.t+Math.random()*.2)}else if(cl.k==='c'){c.setEmo(c.cat?'sleepy':'happy')}else{c.setEmo('happy');c.doAct('nod',st.t)}}
 st.shot('wide');if(cl.k==='j')st.fx.burst('confetti',180,200,26);
 TOON.T(p,()=>{if(sub)sub.innerHTML='';card.classList.add('done');const e=card.querySelector('.tend');if(e){e.innerHTML=TOON.endHTML(cl);e.hidden=false}
  if(!card.dataset.got){card.dataset.got=1;FD.clipN=(FD.clipN||0)+1;try{fdBump(2)}catch(x){}}
  if(S.fdauto!==0){const ring=card.querySelector('.tring');if(ring)ring.classList.add('go');TOON.T(p,()=>TOON.next(card),4200)}},cl.k==='c'?2000:1300)};
TOON.next=function(card){const el=$('#feed');if(!el||!card)return;const nx=card.nextElementSibling;if(nx)el.scrollTo({top:nx.offsetTop,behavior:TW.reduced()?'auto':'smooth'})};
TOON.pause=function(card){const p=TOON.act;if(!p||p.card!==card){TOON.play(card);return}
 if(card.classList.contains('done')){return}
 if(!p.paused){p.paused=true;p.stop&&p.stop();p.tms.forEach(clearTimeout);p.tms=[];for(const c of p.st.chars)c.talk=false;card.classList.add('paused')}
 else{p.paused=false;card.classList.remove('paused');TOON.run();TOON.line(p)}};
TOON.skip=function(card){const p=TOON.act;if(!p||p.card!==card){TOON.play(card);return}if(card.classList.contains('done')){TOON.next(card);return}
 p.stop&&p.stop();p.tms.forEach(clearTimeout);p.tms=[];for(const c of p.st.chars)c.talk=false;if(p.paused){p.paused=false;card.classList.remove('paused')}p.i++;TOON.line(p)};

/* ---------- hooking into the Feed: only cartoon clips now ---------- */
(function(){
 const oPlay=fdPlay;fdPlay=function(card,fresh){if(card&&card.classList.contains('fc-t')){try{fdHalt()}catch(e){}return TOON.play(card,fresh)}TOON.halt();return oPlay.apply(this,arguments)};
 const oHalt=fdHalt;fdHalt=function(){TOON.halt();return oHalt.apply(this,arguments)};
 const oPause=fdPause;fdPause=function(card){if(card&&card.classList.contains('fc-t'))return TOON.pause(card);return oPause.apply(this,arguments)};
 const oSkip=fdSkip;fdSkip=function(card){if(card&&card.classList.contains('fc-t'))return TOON.skip(card);return oSkip.apply(this,arguments)};
 const oFit=fdFit;fdFit=function(card){if(card&&card.classList.contains('fc-t')){const p=TOON.act;if(p&&p.card===card)p.st.resize();return}return oFit.apply(this,arguments)};
 const oKey=fdFromKey;fdFromKey=function(k){if(/^t:/.test(k)){const cl=TOON.clips.get(k.slice(2));return cl?TOON.card(cl):''}return oKey.apply(this,arguments)};
 /* mixer: normal, joke and chill clips for the chosen lessons; newer lessons come up more in "My lessons" */
 fdNext=function(){const R=fdRange(),f=S.fdf||'mine';let pool=[];for(const n of R)pool.push(...(TOON.byL[n]||[]));
  if(f==='fun')pool=pool.filter(c=>c.k==='j');else if(f==='chill')pool=pool.filter(c=>c.k==='c');
  if(!pool.length)return'';const rec=FD.recent.slice(-40);let fresh=pool.filter(c=>!rec.includes('t:'+c.id));if(!fresh.length){FD.recent=[];fresh=pool}
  FD.vc=(FD.vc||0)+1;let want=f==='fun'?'j':f==='chill'?'c':FD.vc%5===0?'c':Math.random()<.42?'j':'n';let cand=fresh.filter(c=>c.k===want);if(!cand.length)cand=fresh;
  if(f==='mine'&&R.length>3&&Math.random()<.5){const top=Math.max(...R);const near=cand.filter(c=>c.l>top-3);if(near.length)cand=near}
  const cl=fdPick(cand);FD.recent.push('t:'+cl.id);if(FD.recent.length>80)FD.recent.shift();return TOON.card(cl)};
 const oFill=fdFill;fdFill=function(m){const el=$('#feed');if(!el)return;if((S.fdf||'mine')!=='saved'&&!el.querySelector('.fc')){let h='';for(let i=0;i<m;i++)h+=fdNext();if(!h){el.innerHTML=`<div class="fc fc-empty"><div class="fcin"><div class="fwbig">…</div><p>Chưa có clip cho phần này. · No clips for this part yet.</p></div></div>`;return}el.insertAdjacentHTML('beforeend',h);el.querySelectorAll('.fc:not([data-ob])').forEach(c=>{c.dataset.ob=1;FD.obs&&FD.obs.observe(c)});return}
  return oFill.apply(this,arguments)};
 const oDraw=drawFeed;drawFeed=function(){const need=TOON.need();if(need.every(l=>TOON.lv[l]&&TOON.lv[l].done)){return oDraw.apply(this,arguments)}
  const v=$('#feed');if(v&&!v.querySelector('.fc'))v.innerHTML='<div class="fc fc-empty tload"><div class="fcin"><div class="tspin"></div><p>Đang tải clip… · Loading clips…</p></div></div>';document.body.classList.add('fdv');
  TOON.load(need).then(()=>{need.forEach(l=>{TOON.lv[l].done=1});if(!document.body.classList.contains('fdv'))return;const el=$('#feed');if(el&&el.querySelector('.tload'))el.innerHTML='';drawFeed()})};
 if(typeof FDCH!=='undefined'&&!FDCH.some(x=>x[0]==='chill'))FDCH.splice(2,0,['chill','Chill']);
 document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;const nx=t.closest('[data-tnext]');if(nx){TOON.next(nx.closest('.fc'));e.stopImmediatePropagation()}},true);
 /* scrolling away stops the auto-next */
 document.addEventListener('pointerdown',e=>{const p=TOON.act;if(p&&e.target&&e.target.closest&&e.target.closest('.tend')&&!e.target.closest('[data-tnext]'))p.tms.forEach(clearTimeout)},true);
})();
