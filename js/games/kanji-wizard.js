/* Mizu Japanese · Kanji Wizard */
/* ---------- Kanji Wizard: draw the kanji to cast a spell ---------- */
const WZF='"Noto Sans JP","Hiragino Sans","Yu Gothic","Meiryo",sans-serif';
const WZ={sc:null,cam:null,en:[],orbs:[],cur:null,q:null,strokes:[],live:null,ghost:false,wait:0,shake:0,posed:false,tgt:{},kills:0,miss:0};
GX.wiz={name:'Kanji Wizard',jp:'漢字の魔法使い',ic:'魔',third:'yokai',G:WZ,
 desc:'Shadow yokai float up the shrine path. Draw the kanji anywhere on the screen to cast a spell and send them away.',
 how:['A yokai floats toward your wizard from the right. The top card gives the kanji\'s Hán Việt reading, its meaning in Vietnamese, and a word that uses it in English.','Draw the kanji anywhere on the screen with your finger or mouse, then tap Cast, or press Enter.','A kanji you have not cast before shows a glowing guide on the screen, so you can trace it. After that you draw it from memory, and Hint shows the guide again.','A good drawing fires a spell orb. A neat one is a Critical for extra points. If the drawing is not close enough, the guide appears and you can try again.','If a yokai reaches your wizard you lose a heart and see the kanji. Every 7th yokai is a big oni that takes two spells.','Each stroke is checked the moment you lift your finger: the right order, the right direction and the right number of strokes. A wrong stroke turns red and the right one is shown in gold. Tap 筆順 Rules for the stroke order rules.','Undo removes your last stroke and Clear wipes the paper. On a keyboard, Backspace undoes and Delete clears.']};
WZ.pool=function(){const t=topL();let p=KORD.filter(c=>KL[c]<=t&&KJ[c]);if(!p.length)p=KORD.slice(0,20);return p};
WZ.pick=function(){if(GM.retry.length&&Math.random()<.35){const c=GM.retry.shift();if(KJ[c])return c}const p=WZ.pool(),t=topL();const near=p.filter(c=>KL[c]>=t-2);let c;for(let k=0;k<6;k++){c=near.length&&Math.random()<.55?rand(near):rand(p);if(!WZ.last||!WZ.last.includes(c))break}WZ.last=(WZ.last||[]).concat(c).slice(-6);return c};
WZ.example=function(c){const t=topL();for(let n=Math.min(t,NALL);n>=1;n--){const v=(vocab[n]||[]).filter(w=>w.j&&w.j.includes(c)&&okWord(w));if(v.length){const w=v[0];return{r:clean(boardK(w)),e:shortE(w.e)}}}return null};
WZ.ask=function(){const c=WZ.pick(),k=KJ[c],ex=WZ.example(c);WZ.ghost=!(S.wzk&&S.wzk[c]);WZ.hinted=WZ.ghost;
 WZ.q={c,k,ex,show:`${c} = ${k.hv} · ${k.m}`,say:ex?ex.r:'',ans:{jp:c,sub:k.hv,en:k.m+(ex?` · ${ex.r} = ${ex.e}`:'')},item:c};
 const pr=$('#gprompt');pr.hidden=false;pr.className='gprompt';$('#gplab').textContent=WZ.ghost?'Trace the kanji · Hán Việt':'Draw the kanji · Hán Việt';const pt=$('#gpt');pt.textContent=k.hv;pt.className='';
 $('#gps').textContent=`Nghĩa: ${k.m}${ex?` · as in ${ex.r}, ${ex.e}`:''}`;WZ.clear();WZ.startMsg()};
/* drawing anywhere on the game screen, with glowing magic strokes */
WZ.pad=function(){return $('#gwcv')};
WZ.fx=[];WZ.fade=[];WZ.raf=0;WZ.W=1;WZ.H=1;
WZ.size=function(){if(WZ.sided)WZ.frame();const cv=WZ.pad();if(!cv||!cv.getBoundingClientRect)return;const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);WZ.W=r.width||360;WZ.H=r.height||600;WZ.dpr=d;const w=Math.round(WZ.W*d),h=Math.round(WZ.H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}WZ.draw()};
WZ.loop=function(){WZ.raf=0;const g=$('#gwiz');if(!g||g.hidden)return;WZ.draw();if(WZ.fx.length||WZ.fade.length||WZ.live||WZ.ghost||WZ.strokes.length||WZ.peek)WZ.raf=requestAnimationFrame(WZ.loop)};
WZ.kick=function(){if(!WZ.raf&&typeof requestAnimationFrame==='function')WZ.raf=requestAnimationFrame(WZ.loop)};
WZ.path=function(x,s,S){if(!s.length)return;x.beginPath();x.moveTo(s[0][0]*S,s[0][1]*S);if(s.length===1)x.lineTo(s[0][0]*S+.1,s[0][1]*S);for(let k=1;k<s.length;k++){const a=s[k-1],b=s[k];x.quadraticCurveTo(a[0]*S,a[1]*S,(a[0]+b[0])/2*S,(a[1]+b[1])/2*S)}const l=s[s.length-1];x.lineTo(l[0]*S,l[1]*S);x.stroke()};
WZ.ink=function(x,list,S,c,a){if(!list.length)return;x.save();x.globalAlpha=a;x.lineCap=x.lineJoin='round';
 x.shadowColor=c[0];x.shadowBlur=26;x.strokeStyle=c[1];x.lineWidth=20;for(const s of list)WZ.path(x,s,S);
 x.shadowBlur=12;x.strokeStyle=c[2];x.lineWidth=9;for(const s of list)WZ.path(x,s,S);
 x.shadowBlur=0;x.strokeStyle='#ffffff';x.lineWidth=3.5;for(const s of list)WZ.path(x,s,S);x.restore()};
WZ.CY=['#5fdcff','rgba(95,220,255,.35)','#a8f1ff'];WZ.GO=['#ffd36b','rgba(255,200,90,.4)','#ffe7a6'];WZ.RD=['#ff6b6b','rgba(255,90,90,.35)','#ffb0b0'];
WZ.draw=function(){const cv=WZ.pad();if(!cv||!cv.getContext)return;const x=cv.getContext('2d');if(!x)return;const d=WZ.dpr||1,W=WZ.W,H=WZ.H,S=W;
 x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
 if(WZ.ghost&&WZ.q&&!WZ.guide(x)){const fs=Math.round(Math.min(W,H)*.62),t=(performance.now()/1000)%6.283;x.save();x.textAlign='center';x.textBaseline='middle';x.font=`400 ${fs}px ${WZF}`;x.shadowColor='#8fe6ff';x.shadowBlur=18;x.globalAlpha=.2+.06*Math.sin(t*2);x.fillStyle='#e8fbff';x.fillText(WZ.q.c,W/2,H*.6);x.restore()}
 const now=performance.now();WZ.fade=WZ.fade.filter(f=>{const k=(now-f.t0)/f.dur;if(k>=1)return false;x.save();const sc=1+k*.08*(f.ok?1:0);x.translate(W/2,H*.6);x.scale(sc,sc);x.translate(-W/2,-H*.6);WZ.ink(x,f.s,S,f.c,1-k);x.restore();return true});
 WZ.ink(x,WZ.strokes.concat(WZ.live?[WZ.live]:[]),S,WZ.CY,1);WZ.peekDraw(x);
 if(WZ.fx.length){x.save();x.globalCompositeOperation='lighter';WZ.fx=WZ.fx.filter(p=>{p.life-=1/60;if(p.life<=0)return false;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.97;const a=Math.min(1,p.life/p.max*1.4);x.globalAlpha=a;x.fillStyle=p.c;x.shadowColor=p.c;x.shadowBlur=10;x.beginPath();if(p.st){const r=p.r*a;x.moveTo(p.x,p.y-r*2);x.lineTo(p.x+r*.5,p.y-r*.5);x.lineTo(p.x+r*2,p.y);x.lineTo(p.x+r*.5,p.y+r*.5);x.lineTo(p.x,p.y+r*2);x.lineTo(p.x-r*.5,p.y+r*.5);x.lineTo(p.x-r*2,p.y);x.lineTo(p.x-r*.5,p.y-r*.5);x.closePath()}else x.arc(p.x,p.y,p.r*a,0,7);x.fill();return true});x.restore()}};
WZ.spark=function(px,py,n,cols,sp,up){if(WZ.fx.length>320)WZ.fx.splice(0,WZ.fx.length-320);for(let k=0;k<n;k++){const a=Math.random()*6.283,v=(sp||1)*(.3+Math.random()*1.6),l=.4+Math.random()*.6;WZ.fx.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),g:.02,life:l,max:l,r:1.5+Math.random()*2.5,c:cols[(Math.random()*cols.length)|0],st:Math.random()<.35})}WZ.kick()};
WZ.SPK=['#9ff0ff','#ffffff','#ffd36b','#c9a8ff'];
WZ.pt=function(e){const cv=WZ.pad(),r=cv.getBoundingClientRect(),S=r.width||1;return[(e.clientX-r.left)/S,(e.clientY-r.top)/S]};
WZ.down=function(e){if(WZ.frozen)return;if(!((GM.state==='play'&&WZ.q)||(typeof DU!=='undefined'&&DU.on&&DU.stage==='draw'&&WZ.q)))return;e.preventDefault();e.stopPropagation();const p=WZ.pt(e);WZ.live=[p];try{WZ.pad().setPointerCapture(e.pointerId)}catch(_){}WZ.spark(p[0]*WZ.W,p[1]*WZ.W,6,WZ.SPK,1);if(S.gsnd)beep(1200+Math.random()*300,.05,'sine',.025,1.4);WZ.kick()};
WZ.move=function(e){if(!WZ.live)return;e.preventDefault();const p=WZ.pt(e),l=WZ.live[WZ.live.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.004){WZ.live.push(p);if(Math.random()<.7)WZ.spark(p[0]*WZ.W,p[1]*WZ.W,2,WZ.SPK,.6,.3);WZ.kick()}};
WZ.up=function(){if(!WZ.live)return;WZ.strokes.push(WZ.live);WZ.live=null;try{WZ.live1()}catch(e){}WZ.kick()};
WZ.clear=function(){clearTimeout(WZ.acT);WZ.strokes=[];WZ.live=null;WZ.draw();WZ.kick()};
WZ.burst=function(ok){const all=WZ.strokes;if(!all.length)return;WZ.fade.push({s:all.map(x=>x.slice()),c:ok?WZ.GO:WZ.RD,t0:performance.now(),dur:ok?650:450,ok});
 if(ok){const S=WZ.W;for(const st of all)for(let k=0;k<st.length;k+=3)WZ.spark(st[k][0]*S,st[k][1]*S,2,['#ffd36b','#fff3c4','#ffffff','#9ff0ff'],1.4,.6)}WZ.strokes=[];WZ.live=null;WZ.kick()};
WZ.undo=function(){clearTimeout(WZ.acT);WZ.strokes.pop();const R=WZ.ref();if(R)WZ.msg(`<b>${WZ.strokes.length}/${R.length}</b> Viết nét ${WZ.strokes.length+1} · Draw stroke ${WZ.strokes.length+1}.`,'');WZ.draw();WZ.kick()};
WZ.hint=function(){if(!WZ.q||GM.state!=='play')return;WZ.ghost=!WZ.ghost;if(WZ.ghost)WZ.hinted=true;WZ.draw();WZ.kick()};
/* matching: how much of the drawing sits on the kanji, and how much of the kanji the drawing covers */
WZ.target=function(c){if(WZ.tgt[c])return WZ.tgt[c];const N=64,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext&&cv.getContext('2d');if(!x||!x.getImageData)return null;
 x.fillStyle='#000';x.textAlign='center';x.textBaseline='middle';x.font=`400 56px ${WZF}`;x.fillText(c,32,34);let d;try{d=x.getImageData(0,0,N,N).data}catch(e){return null}if(!d||d.length<N*N*4)return null;
 const a=new Uint8Array(N*N);let x0=N,y0=N,x1=-1,y1=-1;for(let i=0;i<N*N;i++)if(d[i*4+3]>100){a[i]=1;const px=i%N,py=(i/N)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
 if(x1<0)return null;return WZ.tgt[c]={a,b:[x0,y0,x1,y1]}};
WZ.dil=function(a,r){const N=64,o=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!a[y*N+x])continue;for(let dy=-r;dy<=r;dy++){const yy=y+dy;if(yy<0||yy>=N)continue;for(let dx=-r;dx<=r;dx++){const xx=x+dx;if(xx>=0&&xx<N)o[yy*N+xx]=1}}}return o};
WZ.score=function(c){const pts=WZ.strokes.flat();if(pts.length<2)return -1;let len=0;for(const s of WZ.strokes)for(let i=1;i<s.length;i++)len+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);if(len<.15)return -1;
 const T=WZ.target(c);if(!T)return .9;const N=64;
 let ux0=1,uy0=1,ux1=0,uy1=0;for(const p of pts){ux0=Math.min(ux0,p[0]);ux1=Math.max(ux1,p[0]);uy0=Math.min(uy0,p[1]);uy1=Math.max(uy1,p[1])}
 const [tx0,ty0,tx1,ty1]=T.b,tw=tx1-tx0+1,th=ty1-ty0+1;const uw=Math.max(ux1-ux0,.001),uh=Math.max(uy1-uy0,.001),um=Math.max(uw,uh);
 const s=Math.max(tw,th)/um;let sx=uw<.18*um?s:Math.min(Math.max(tw/uw,s*.75),s*1.33),sy=uh<.18*um?s:Math.min(Math.max(th/uh,s*.75),s*1.33);
 const cxT=(tx0+tx1+1)/2,cyT=(ty0+ty1+1)/2,cxU=(ux0+ux1)/2,cyU=(uy0+uy1)/2;
 const cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d');x.strokeStyle='#000';x.lineCap=x.lineJoin='round';x.lineWidth=3;
 for(const st of WZ.strokes){x.beginPath();st.forEach((p,i)=>{const X=(p[0]-cxU)*sx+cxT,Y=(p[1]-cyU)*sy+cyT;if(i)x.lineTo(X,Y);else{x.moveTo(X,Y);x.lineTo(X+.1,Y)}});x.stroke()}
 let d;try{d=x.getImageData(0,0,N,N).data}catch(e){return .9}const U=new Uint8Array(N*N);let nu=0,nt=0;for(let i=0;i<N*N;i++){if(d[i*4+3]>80){U[i]=1;nu++}if(T.a[i])nt++}if(!nu||!nt)return .9;
 const dT=WZ.dil(T.a,1),dU=WZ.dil(U,2);let p=0,r=0;for(let i=0;i<N*N;i++){if(U[i]&&dT[i])p++;if(T.a[i]&&dU[i])r++}return Math.min(p/nu,r/nt)};
WZ.cast=function(){if(GM.state!=='play'||!WZ.q||!WZ.cur||WZ.cur.userData.st!=='walk')return;const q=WZ.q,R0=WZ.ref();if(R0&&WZ.strokes.length&&WZ.strokes.length<R0.length){WZ.msg(`Còn thiếu ${R0.length-WZ.strokes.length} nét. Chữ này có ${R0.length} nét · ${R0.length-WZ.strokes.length} more stroke${R0.length-WZ.strokes.length>1?'s':''} to go. This kanji has ${R0.length}.`,'bad');return}let sc=WZ.score(q.c);if(R0&&WZ.strokes.length===R0.length&&sc>=0)sc=Math.max(sc,!WZ.errN&&WZ.okd.length&&Math.max(...WZ.okd)<.08?.9:.8);
 if(sc<0){gToast('Draw the kanji first, anywhere on the screen.');return}
 const pad=$('#gwiz');if(sc<.72){WZ.miss++;if(S.gsnd)beep(300,.18,'triangle',.06,.7);gToast(sc>.58?'Close! Look at the guide and try again.':'Not quite. Trace the guide and try again.');WZ.ghost=true;WZ.hinted=true;WZ.burst(false);if(pad){pad.classList.remove('bad');void pad.offsetWidth;pad.classList.add('bad')}return}
 const great=sc>=.86,e=WZ.cur,u=e.userData;WZ.q=null;$('#gprompt').className='gprompt good';
 GM.combo++;GM.correct++;GM.level=gLv0()+Math.floor(GM.correct/5);const left=Math.max(0,u.left||0);
 const pts=(WZ.hinted?10:20)+(great?10:0)+2*Math.min(GM.combo-1,10)+Math.round(left*10);GM.score+=pts;S.wzk=S.wzk||{};S.wzk[q.c]=1;
 gPop((great?'Critical! ':'')+'+'+pts,great);if(great)gStamp('Critical!','会心');sGood();WZ.fire(e,great);
 u.hp--;if(u.hp<=0)u.st='doomed';
 const pr=$('#gpt');if(pr)pr.textContent=q.c;$('#gps').textContent=`${q.k.hv} · ${q.k.m}${q.ex?` · ${q.ex.r}, ${q.ex.e}`:''}`;setTimeout(()=>say(q.say||q.c),150);
 WZ.burst(true);if(u.hp>0){u.pause=1.3;WZ.askT=1.1;gToast('One more spell for the big oni!')}gHud()};
WZ.fire=function(e,great){const o=WZ.orbs.find(x=>!x.visible);WZ.castT=.5;if(WZ.ring){WZ.ring.visible=true;WZ.ring.userData.t=0}if(!o)return;const u=o.userData;u.a=WZ.tip.getWorldPosition(new THREE.Vector3());u.tgt=e;u.t=0;u.dur=.45;u.great=great;o.scale.setScalar(great?1.6:1);o.position.copy(u.a);o.visible=true};
WZ.hit=function(e,great){const u=e.userData;sparkAt(WZ.sparks,e.position.clone().setY(e.position.y+.2),great?30:18,great?7:5);u.flash=.15;if(S.gsnd)beep(900,.12,'square',.05,1.6);
 if(u.st==='doomed'){u.st='die';u.t=0;GM.coinN++;WZ.kills++;if(u.boss){GM.bosses=(GM.bosses||0)+1;gToast('The big oni is gone! 大成功');WZ.shake=.3;GM.score+=60}WZ.wait=1.2;gHud()}};
WZ.spawn=function(){if(gGoalMet())return;const e=WZ.cur=WZ.en[0],u=e.userData;const boss=GM.goal?WZ.kills+1===GM.goal.n:WZ.kills>0&&(WZ.kills+1)%7===0;u.boss=boss;u.hp=boss?2:1;u.st='walk';u.t=0;u.pause=0;
 const T=Math.max(9,17-(GM.level-1)*.8)*(boss?1.5:1);u.spd=10.6/T;u.left=1;e.position.set((Math.random()-.5)*1.2,1.9,-13.2);e.rotation.set(0,.5,0);e.scale.setScalar((boss?1.7:1)*1.5);u.horns.visible=boss;u.bodyM.color.setHex(boss?0x8a2a3a:0x4c3f86);e.visible=true;WZ.ask()};
WZ.reach=function(){const e=WZ.cur,u=e.userData,q=WZ.q;u.st='die';u.t=0;WZ.q=null;sBad();WZ.shake=.4;if(typeof gFlash==='function')gFlash();
 const dmg=gHit(u.boss?2:1);GM.hearts-=dmg;GM.combo=gKeep();GM.wrong++;if(q){gReveal(false,q,'✗ The kanji was');if(!GM.missed.some(m=>m.show===q.show))GM.missed.push({show:q.show,say:q.say||q.c});GM.retry.push(q.c);setTimeout(()=>say(q.say||q.c),300)}
 $('#gprompt').className='gprompt bad';WZ.clear();if(navigator.vibrate)try{navigator.vibrate(120)}catch(_){}gHud();WZ.wait=2.6;if(GM.hearts<=0)setTimeout(gOver,900)};
WZ.setup=function(){if(WZ.sc||!window.THREE)return;const T=THREE,{M,ol,tex,star}=toonKit(T);const sc=new T.Scene();WZ.sc=sc;
 sc.background=skyTex(T,'#24386e','#6f86b8','#f2c49a',(x,w,h)=>{x.fillStyle='rgba(255,250,230,.95)';x.beginPath();x.arc(w*.24,h*.2,34,0,7);x.fill();x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<40;i++){x.fillRect(Math.random()*w,Math.random()*h*.4,2,2)}});
 sc.fog=new T.Fog(0xc9b8b0,30,110);
 const cam=new T.PerspectiveCamera(58,.56,.1,240);cam.position.set(0,7,12);cam.lookAt(0,-4,-12);sc.add(cam);WZ.cam=cam;WZ.cp=cam.position.clone();
 sc.add(new T.HemisphereLight(0xe8eeff,0x5a6a4a,.85));const dl=new T.DirectionalLight(0xffe6c8,.7);dl.position.set(6,14,8);sc.add(dl);
 const grass=tex(256,256,x=>{x.fillStyle='#6fa25a';x.fillRect(0,0,256,256);for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#5f9450':'#82b46a';x.fillRect(Math.random()*256,Math.random()*256,3,6)}});grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(14,14);
 const g=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshLambertMaterial({map:grass}));g.rotation.x=-Math.PI/2;g.position.set(0,0,-30);sc.add(g);
 const st=tex(128,256,x=>{x.fillStyle='#cfc6b4';x.fillRect(0,0,128,256);x.strokeStyle='#ada28c';x.lineWidth=3;for(let y=0;y<256;y+=32){const o=(y/32)%2?32:0;for(let xx=-o;xx<128;xx+=64)x.strokeRect(xx+2,y+2,60,28)}});st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(1,10);
 const path=new T.Mesh(new T.PlaneGeometry(4.2,60),new T.MeshLambertMaterial({map:st}));path.rotation.x=-Math.PI/2;path.position.set(0,.01,-24);sc.add(path);
 /* torii at the far end of the path */
 const red=M(0xc23a2b),blk=M(0x241a1a);const tg=new T.Group();[-2.6,2.6].forEach(x=>{const p=ol(new T.Mesh(new T.CylinderGeometry(.26,.3,5.6,10),red));p.position.set(x,2.8,0);tg.add(p)});
 const kb=ol(new T.Mesh(new T.BoxGeometry(7,.4,.6),blk));kb.position.y=5.8;const nk=new T.Mesh(new T.BoxGeometry(5.8,.3,.4),red);nk.position.y=4.9;tg.add(kb,nk);tg.position.z=-44;sc.add(tg);WZ.torii=tg;
 /* stone lanterns that glow along the path */
 const stn=M(0xb5ad9c),glow=new T.MeshBasicMaterial({color:0xffd27a});
 for(let i=0;i<5;i++)[-1,1].forEach(sd=>{const l=new T.Group();const b=ol(new T.Mesh(new T.CylinderGeometry(.18,.26,1,8),stn));b.position.y=.5;const h=new T.Mesh(new T.BoxGeometry(.6,.45,.6),stn);h.position.y=1.2;const w=new T.Mesh(new T.BoxGeometry(.36,.26,.62),glow);w.position.y=1.2;const r=ol(new T.Mesh(new T.ConeGeometry(.55,.4,4),stn));r.rotation.y=Math.PI/4;r.position.y=1.62;l.add(b,h,w,r);l.position.set(sd*3,0,-4-i*8);sc.add(l)});
 /* cherry trees */
 const trunk=M(0x6b4a33),pinkA=M(0xf4b6c8),pinkB=M(0xe892ad);
 for(let i=0;i<10;i++){const sd=i%2?1:-1;const t=new T.Group();const tr=ol(new T.Mesh(new T.CylinderGeometry(.18,.28,2.4,8),trunk));tr.position.y=1.2;t.add(tr);for(let k=0;k<4;k++){const b=ol(new T.Mesh(new T.SphereGeometry(.9+Math.random()*.4,10,8),k%2?pinkA:pinkB),1.04);b.position.set((Math.random()-.5)*1.4,2.7+Math.random()*.7,(Math.random()-.5)*1.2);t.add(b)}t.position.set(sd*(6+Math.random()*3),0,-2-i*5.5);sc.add(t)}
 if(typeof mkPagoda==='function'){try{const pg=mkPagoda(T,0x5a6a9a,0x46557e,5,true);pg.position.set(-34,-1,-10);pg.scale.setScalar(3);sc.add(pg)}catch(e){}}
 /* the wizard */
 const wz=new T.Group();const robe=M(0x2c3e8c),skin=M(0xffe0c4),gold=M(0xe0b44a),hatM=M(0x1f4a5e),hair=M(0x2b2140),wood=M(0x7a5232);
 const body=ol(new T.Mesh(new T.ConeGeometry(.75,1.9,12),robe));body.position.y=.95;wz.add(body);
 const sash=new T.Mesh(new T.CylinderGeometry(.42,.48,.14,12),gold);sash.position.y=1.2;wz.add(sash);
 const head=ol(new T.Mesh(new T.SphereGeometry(.34,14,12),skin));head.position.y=2.1;wz.add(head);
 const hr=new T.Mesh(new T.SphereGeometry(.36,14,10,0,Math.PI*2,0,Math.PI*.55),hair);hr.position.y=2.14;hr.rotation.x=.25;wz.add(hr);
 const brim=ol(new T.Mesh(new T.CylinderGeometry(.78,.78,.06,18),hatM),1.03);brim.position.y=2.36;wz.add(brim);
 const band=new T.Mesh(new T.CylinderGeometry(.43,.45,.12,14),gold);band.position.y=2.45;wz.add(band);
 const hat=ol(new T.Mesh(new T.ConeGeometry(.44,1.15,14),hatM));hat.position.set(0,2.98,.05);hat.rotation.x=.18;wz.add(hat);
 const arm=new T.Group();arm.position.set(.55,1.55,0);const sl=ol(new T.Mesh(new T.CylinderGeometry(.12,.17,.75,8),robe));sl.position.y=-.3;arm.add(sl);const hd=new T.Mesh(new T.SphereGeometry(.11,8,8),skin);hd.position.y=-.68;arm.add(hd);
 const staff=new T.Group();const sf=ol(new T.Mesh(new T.CylinderGeometry(.05,.06,2.4,8),wood));sf.position.y=.25;staff.add(sf);const orb=new T.Mesh(new T.SphereGeometry(.16,12,10),new T.MeshBasicMaterial({color:0x9be7ff}));orb.position.y=1.5;staff.add(orb);
 const halo=new T.Sprite(new T.SpriteMaterial({map:star,color:0x9be7ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));halo.scale.setScalar(.9);orb.add(halo);staff.position.y=-.68;arm.add(staff);wz.add(arm);
 const arm2=ol(new T.Mesh(new T.CylinderGeometry(.12,.17,.75,8),robe));arm2.position.set(-.55,1.25,0);arm2.rotation.z=-.25;wz.add(arm2);
 wz.position.set(0,0,0);wz.rotation.y=Math.PI+.35;sc.add(wz);WZ.wz=wz;WZ.arm=arm;WZ.tip=orb;WZ.halo=halo;
 const ring=new T.Mesh(new T.RingGeometry(1,1.12,48),new T.MeshBasicMaterial({color:0xffd166,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));const r2=new T.Mesh(new T.RingGeometry(.6,.66,6),ring.material);ring.add(r2);ring.rotation.x=-Math.PI/2;ring.position.y=.05;ring.visible=false;ring.userData.t=0;wz.add(ring);WZ.ring=ring;
 /* the yokai */
 const e=new T.Group();const bodyM=M(0x4c3f86);const bd=ol(new T.Mesh(new T.SphereGeometry(.62,16,12),bodyM));bd.scale.y=1.1;e.add(bd);const tl=ol(new T.Mesh(new T.ConeGeometry(.58,1,14),bodyM));tl.rotation.x=Math.PI;tl.position.y=-.75;e.add(tl);
 const wht=new T.MeshBasicMaterial({color:0xffffff}),blkM=new T.MeshBasicMaterial({color:0x1d1633}),yel=new T.MeshBasicMaterial({color:0xffe37a});
 [-.22,.22].forEach(x=>{const ey=new T.Mesh(new T.SphereGeometry(.14,10,8),yel);ey.position.set(x,.12,.52);ey.scale.z=.5;const pu=new T.Mesh(new T.SphereGeometry(.06,8,6),blkM);pu.position.set(x,.12,.6);e.add(ey,pu)});
 const mo=new T.Mesh(new T.TorusGeometry(.12,.03,6,12,Math.PI),wht);mo.position.set(0,-.12,.56);mo.rotation.z=Math.PI;e.add(mo);
 const horns=new T.Group();[-.32,.32].forEach(x=>{const h=new T.Mesh(new T.ConeGeometry(.12,.45,8),M(0xffe28a));h.position.set(x,.68,0);h.rotation.z=-x*.9;horns.add(h)});e.add(horns);
 const aura=new T.Sprite(new T.SpriteMaterial({map:star,color:0xb08cff,transparent:true,opacity:.45,depthWrite:false,blending:T.AdditiveBlending}));aura.scale.setScalar(2.4);e.add(aura);
 e.visible=false;e.userData={st:'off',t:0,horns,bodyM,ph:Math.random()*6,flash:0};sc.add(e);WZ.en=[e];
 WZ.orbs=[0,1,2].map(()=>{const o=new T.Mesh(new T.SphereGeometry(.24,12,10),new T.MeshBasicMaterial({color:0x8fe8ff}));const s=new T.Sprite(new T.SpriteMaterial({map:star,color:0x8fe8ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));s.scale.setScalar(1.4);o.add(s);o.visible=false;o.userData={a:new T.Vector3(),t:0,dur:.45};sc.add(o);return o});
 WZ.sparks=mkSparks(T,sc,48);WZ.petals=mkPetals(T,sc,60,[30,10,-40,44]);WZ.side()};
WZ.start=function(){WZ.setup();WZ.en.forEach(e=>{e.visible=false;e.userData.st='off'});WZ.orbs.forEach(o=>o.visible=false);WZ.cur=null;WZ.q=null;WZ.askT=0;WZ.kills=0;WZ.miss=0;WZ.wait=.6;WZ.shake=0;WZ.posed=false;WZ.last=[];
 $('#gprompt').hidden=true;gEl('gwiz',true);setTimeout(WZ.size,30);WZ.clear()};
WZ.end=function(){gExtrasOff();WZ.q=null;WZ.cur=null;WZ.en.forEach(e=>{e.visible=false;e.userData.st='off'});WZ.orbs&&WZ.orbs.forEach(o=>o.visible=false)};
WZ.step=function(dt,t){if(GM.state==='pause'||WZ.frozen)dt=0;const play=GM.state==='play',T=THREE;
 if(WZ.halo)WZ.halo.material.opacity=.7+Math.sin(t*4)*.25;
 if(!play&&GM.state!=='pause'&&!WZ.posed){WZ.posed=true;const e=WZ.en[0],u=e.userData;u.st='idle';u.horns.visible=false;u.bodyM.color.setHex(0x4c3f86);e.scale.setScalar(1.5);e.rotation.set(0,.5,0);e.position.set(0,1.9,-9);e.visible=true;gEl('gwiz',false)}
 if(play){WZ.posed=false;if(!WZ.cur||WZ.cur.userData.st==='off'){WZ.wait-=dt;if(WZ.wait<=0)WZ.spawn()}else if(!WZ.q&&WZ.askT>0&&WZ.cur.userData.st==='walk'){WZ.askT-=dt;if(WZ.askT<=0)WZ.ask()}}
 const e=WZ.en[0];if(e&&e.visible){const u=e.userData;u.t+=dt;if(u.flash>0)u.flash-=dt;u.bodyM.emissive&&u.bodyM.emissive.setHex(u.flash>0?0x664488:0);
  if(u.st==='walk'||u.st==='doomed'){if(u.pause>0)u.pause-=dt;else if(u.st==='walk'){e.position.z+=u.spd*dt;u.left=Math.max(0,(-2.6-e.position.z)/10.6)}
   e.position.y=1.9+Math.sin(t*3+u.ph)*.25;e.position.x+=Math.sin(t*1.3+u.ph)*dt*.5;e.rotation.z=Math.sin(t*2+u.ph)*.12;
   if(play&&u.st==='walk'&&e.position.z>-2.6)WZ.reach()}
  else if(u.st==='idle'){e.position.y=1.9+Math.sin(t*2)*.25;e.rotation.z=Math.sin(t*1.4)*.1}
  else if(u.st==='die'){const p=Math.min(1,u.t/.6);e.scale.setScalar((u.boss?1.7:1)*1.5*(1+p*.6)*(1-p)+.001);e.rotation.y+=dt*10;if(p>=1){e.visible=false;u.st='off'}}}
 if(WZ.cur&&play&&WZ.q){const g=$('#gtime');if(g){g.hidden=false;const i=g.querySelector('i');const f=WZ.cur.userData.left||0;if(i)i.style.width=(f*100)+'%';g.classList.toggle('low',f<.3)}}
 for(const o of WZ.orbs){if(!o.visible)continue;const u=o.userData;u.t+=dt;const b=u.tgt&&u.tgt.visible?u.tgt.position:u.a;const p=Math.min(1,u.t/u.dur);o.position.lerpVectors(u.a,b,p);o.position.y+=Math.sin(p*Math.PI)*1.2;if(p>=1){o.visible=false;if(u.tgt&&u.tgt.visible)WZ.hit(u.tgt,u.great)}}
 if(WZ.castT>0){WZ.castT-=dt;WZ.arm.rotation.x=-1.6*Math.sin(Math.min(1,(.5-WZ.castT)/.5)*Math.PI)}else WZ.arm.rotation.x=Math.sin(t*1.5)*.05;
 if(WZ.ring&&WZ.ring.visible){const u=WZ.ring.userData;u.t+=dt;WZ.ring.rotation.z+=dt*3;WZ.ring.scale.setScalar(1+u.t*.8);WZ.ring.material.opacity=Math.max(0,1-u.t/.7);if(u.t>.7)WZ.ring.visible=false}
 if(WZ.wz)WZ.wz.position.y=Math.abs(Math.sin(t*1.6))*.04;
 stepSparks(WZ.sparks,dt);if(WZ.petals)stepPetals(WZ.petals,dt,t);
 if(WZ.shake>0){WZ.shake-=dt;WZ.cam.position.set(WZ.cp.x+(Math.random()-.5)*WZ.shake,WZ.cp.y+(Math.random()-.5)*WZ.shake,WZ.cp.z)}else WZ.cam.position.copy(WZ.cp)};
addEventListener('keydown',e=>{if(location.hash!=='#game'||curG()!=='wiz'||GM.state!=='play')return;if(e.key==='Enter'){WZ.cast();e.preventDefault();e.stopImmediatePropagation()}else if(e.key==='Backspace'){WZ.undo();e.preventDefault()}else if(e.key==='Delete'||e.key==='Escape'){WZ.clear();e.preventDefault()}else if(e.key==='h'||e.key==='H'){WZ.hint()}},true);
{const cv=document.getElementById('gwcv');if(cv&&cv.addEventListener){cv.addEventListener('pointerdown',WZ.down);cv.addEventListener('pointermove',WZ.move);cv.addEventListener('pointerup',WZ.up);cv.addEventListener('pointercancel',WZ.up);cv.addEventListener('pointerleave',WZ.up)}}
const KVA='!#$%&()*+-./0123456789;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{}~';
const KV={m:null,c:{},
 get(ch){if(!KV.m){KV.m={};for(const e of KVD.split('|')){const i=e.indexOf(':');KV.m[e.slice(0,i)]=e.slice(i+1)}}if(KV.c[ch])return KV.c[ch];const s=KV.m[ch];if(!s)return null;const Q=KVA.length-1;
  return KV.c[ch]=s.split(',').map(t=>{const p=[];for(let i=0;i+1<t.length;i+=2)p.push([KVA.indexOf(t[i])/Q,KVA.indexOf(t[i+1])/Q]);return p})},
 len(s){let l=0;for(let i=1;i<s.length;i++)l+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);return l},
 rs(s,n){n=n||12;if(s.length<2)return Array(n).fill(s[0]);const L=KV.len(s)||1e-6,o=[s[0]];let acc=0,i=1,prev=s[0],step=L/(n-1),need=step;
  while(o.length<n-1&&i<s.length){const cur=s[i],d=Math.hypot(cur[0]-prev[0],cur[1]-prev[1]);if(acc+d>=need){const t=(need-acc)/d;const q=[prev[0]+(cur[0]-prev[0])*t,prev[1]+(cur[1]-prev[1])*t];o.push(q);prev=q;acc=0;need=step}else{acc+=d;prev=cur;i++}}
  while(o.length<n)o.push(s[s.length-1]);return o},
 md(a,b){let d=0;for(let i=0;i<a.length;i++)d+=Math.hypot(a[i][0]-b[i][0],a[i][1]-b[i][1]);return d/a.length},
 box(ss){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const s of ss)for(const p of s){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}return[x0,y0,x1,y1]},
 /* map the user's strokes into the model's frame, using strokes 0..k of both */
 fit(U,R){const a=KV.box(U),b=KV.box(R);const uw=a[2]-a[0],uh=a[3]-a[1],rw=b[2]-b[0],rh=b[3]-b[1];const um=Math.max(uw,uh,1e-4),rm=Math.max(rw,rh,1e-4),s=rm/um;
  const sx=uw<.25*um||rw<.25*rm?s:Math.min(Math.max(rw/uw,s*.7),s*1.4),sy=uh<.25*um||rh<.25*rm?s:Math.min(Math.max(rh/uh,s*.7),s*1.4);
  const cu=[(a[0]+a[2])/2,(a[1]+a[3])/2],cr=[(b[0]+b[2])/2,(b[1]+b[3])/2];const f=p=>[(p[0]-cu[0])*sx+cr[0],(p[1]-cu[1])*sy+cr[1]];f.inv=q=>[(q[0]-cr[0])/sx+cu[0],(q[1]-cr[1])/sy+cu[1]];return f},
 /* check stroke k of the user's drawing. map: optional fixed mapping into the model's 0..1 box */
 ang(a,b){const ca=[a[a.length-1][0]-a[0][0],a[a.length-1][1]-a[0][1]],cb=[b[b.length-1][0]-b[0][0],b[b.length-1][1]-b[0][1]];const la=Math.hypot(...ca),lb=Math.hypot(...cb);if(la<1e-4||lb<1e-4)return 0;return Math.acos(Math.max(-1,Math.min(1,(ca[0]*cb[0]+ca[1]*cb[1])/la/lb)))*57.3},
 chk(R,U,k,map){const T=.13,n=12;const f=map||KV.fit(U.slice(0,k+1),R.slice(0,k+1));const u=KV.rs(U[k].map(f),n),ur=u.slice().reverse();
  const r=KV.rs(R[k],n),L=KV.len(R[k]),d=KV.md(u,r),dr=KV.md(ur,r),short=L<.12;
  const straight=Math.hypot(R[k][R[k].length-1][0]-R[k][0][0],R[k][R[k].length-1][1]-R[k][0][1])>.6*L,a=straight?KV.ang(u,r):0;
  const okA=a<(short?60:45);
  if((d<T&&okA)||(short&&!straight&&dr<T))return{ok:1,d};
  let bj=-1,bd=9;for(let j=k+1;j<R.length;j++){const g=map||KV.fit(U.slice(0,k+1),R.slice(0,k).concat([R[j]]));const v=KV.rs(U[k].map(g),n),rj=KV.rs(R[j],n);const x=KV.md(v,rj);if(x<bd){bd=x;bj=j}}
  const dirC=dr<1.6*T&&(straight?KV.ang(ur,r)<45:true)?dr:9,ordC=bd<1.3*T?bd:9;
  if(Math.min(dirC,ordC)<Math.max(d*.8,okA?0:9)){if(ordC<=dirC)return{ok:0,t:'order',j:bj,d,bd};return{ok:0,t:'dir',d,dr}}
  if(d<1.6*T&&d<=dr&&okA)return{ok:1,d,loose:1};
  return{ok:0,t:'shape',d}}};
const wzRule=()=>S.wzrule!==false;
/* ---------- Kanji Wizard: stroke order checks, guide and rules panel ---------- */
WZ.ref=function(){return WZ.q&&WZ.q.c&&wzRule()?KV.get(WZ.q.c):null};
WZ.errN=0;WZ.okd=[];WZ.peek=null;WZ.frozen=false;
WZ.msg=function(h,cls){const m=$('#wzmsg');if(!m)return;if(!h){m.hidden=true;m.innerHTML='';return}m.innerHTML=h;m.className='wzmsg'+(cls?' '+cls:'');m.hidden=false;if(cls){m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop')}};
WZ.startMsg=function(){const R=WZ.ref();WZ.errN=0;WZ.okd=[];WZ.peek=null;clearTimeout(WZ.acT);
 if(R)WZ.msg(`<b>0/${R.length}</b> Chữ này có ${R.length} nét. Viết đúng thứ tự · ${R.length} strokes. Write them in order.`,'');else WZ.msg('')};
WZ.dirW=function(s){const a=s[0],b=s[s.length-1],dx=b[0]-a[0],dy=b[1]-a[1];if(Math.hypot(dx,dy)<.6*KV.len(s))return null;
 if(Math.abs(dy)<.35*Math.abs(dx))return dx>0?['từ trái sang phải','left to right']:['từ phải sang trái','right to left'];
 if(Math.abs(dx)<.35*Math.abs(dy))return dy>0?['từ trên xuống dưới','top to bottom']:['từ dưới lên trên','bottom to top'];
 if(dy>0)return dx<0?['từ trên bên phải xuống bên trái','from the top right down to the left']:['từ trên bên trái xuống bên phải','from the top left down to the right'];
 return dx>0?['từ dưới bên trái hất lên bên phải','from the bottom left up to the right']:['từ dưới bên phải lên bên trái','from the bottom right up to the left']};
WZ.ruleHint=function(R,k,j){const bx=s=>KV.box([s]),A=bx(R[k]),B=bx(R[j]);
 const hz=s=>{const a=s[0],z=s[s.length-1];return Math.abs(z[1]-a[1])<.35*Math.abs(z[0]-a[0])},vt=s=>{const a=s[0],z=s[s.length-1];return Math.abs(z[0]-a[0])<.35*Math.abs(z[1]-a[1])};
  const cross=A[0]<B[2]&&B[0]<A[2]&&A[1]<B[3]&&B[1]<A[3];
 if(R.length>2&&j===R.length-1&&KV.len(R[j])>.6&&(hz(R[j])||vt(R[j])))return['nét xuyên qua cả chữ viết sau cùng','a stroke that cuts through the whole kanji comes last'];
 if(cross&&hz(R[k])&&vt(R[j]))return['nét ngang trước nét dọc','horizontal before vertical'];
 const cy=x=>(x[1]+x[3])/2,cx=x=>(x[0]+x[2])/2;
 if(cy(A)<cy(B)-.15)return['trên trước, dưới sau','top before bottom'];
 if(cx(A)<cx(B)-.15)return['trái trước, phải sau','left before right'];
 return null};
WZ.inDuel=()=>typeof DU!=='undefined'&&DU.on;
/* check the stroke that was just drawn */
WZ.live1=function(){const R=WZ.ref();if(!R)return;const U=WZ.strokes,k=U.length-1;if(k<0)return;
 if(KV.len(U[k])<.006&&KV.len(R[Math.min(k,R.length-1)])>.05){WZ.strokes.pop();WZ.kick();return}
 if(k>=R.length){WZ.reject(k,`Chữ này chỉ có ${R.length} nét. Bấm Cast ✦ · This kanji has only ${R.length} strokes. Tap Cast ✦.`,-1);return}
 const v=KV.chk(R,U,k);
 if(v.ok){WZ.okd[k]=v.d;const s=U[k],p=s[s.length-1];WZ.spark(p[0]*WZ.W,p[1]*WZ.W,9,['#ffd36b','#fff3c4','#9ff0ff'],1.1);if(S.gsnd)beep(760+k*55,.06,'sine',.03,1.25);
  if(k===R.length-1){WZ.msg(`<b>✓ ${R.length}/${R.length}</b> Đúng hết các nét! · Every stroke is right!`,'ok');clearTimeout(WZ.acT);WZ.acT=setTimeout(()=>{if(WZ.inDuel()){if(DU.stage==='draw')duCast()}else WZ.cast()},280)}
  else WZ.msg(`<b>✓ ${k+1}/${R.length}</b> Nét ${k+1} đúng. Tiếp nét ${k+2} · Stroke ${k+1} is right. Next is stroke ${k+2}.`,'ok');
  return}
 let m;
 if(v.t==='dir'){const w=WZ.dirW(R[k]);m=w?`Nét ${k+1} viết ${w[0]} · Stroke ${k+1} goes ${w[1]}.`:`Nét ${k+1} bị ngược chiều. Bắt đầu ở chấm có số · Stroke ${k+1} goes the other way. Start at the numbered dot.`}
 else if(v.t==='order'){const h=WZ.ruleHint(R,k,v.j);m=`Sai thứ tự: bạn vẽ nét ${v.j+1}. Bây giờ là nét ${k+1} · Wrong order: you drew stroke ${v.j+1}. Stroke ${k+1} comes first.`+(h?`<small>Quy tắc: ${h[0]} · Rule: ${h[1]}</small>`:'')}
 else m=`Nét ${k+1} chưa đúng. Xem nét mẫu màu vàng · Stroke ${k+1} doesn't match. Watch the gold stroke.`;
 WZ.reject(k,m,k)};
WZ.reject=function(k,m,show){const s=WZ.strokes.pop();if(s)WZ.fade.push({s:[s],c:WZ.RD,t0:performance.now(),dur:550,ok:false});WZ.errN++;
 if(S.gsnd)beep(250,.16,'triangle',.05,.8);WZ.msg(m,'bad');const pad=$('#gwiz');if(pad){pad.classList.remove('bad');void pad.offsetWidth;pad.classList.add('bad')}
 const R=WZ.ref();if(show>=0&&R&&s){let f=null;try{f=k>0?KV.fit(WZ.strokes.slice(0,k),R.slice(0,k)):KV.fit([s],[R[0]])}catch(e){}
  let pts=f?R[k].map(f.inv):null;if(pts){const b=KV.box([pts]);if(!(b[2]-b[0]<1.4&&b[3]-b[1]<1.6&&b[0]>-.3&&b[2]<1.3))pts=null}
  if(!pts){const g=WZ.gbox();pts=R[k].map(p=>[(g.x+p[0]*g.B)/WZ.W,(g.y+p[1]*g.B)/WZ.W])}
  WZ.peek={pts,k,t0:performance.now()}}
 if(WZ.errN>=3&&!WZ.ghost){WZ.ghost=true;WZ.hinted=true;if(WZ.inDuel())DU.hint=true}
 if(WZ.inDuel())DU.miss=(DU.miss||0)+1;else WZ.miss++;WZ.kick()};
/* the guide box and smooth lines in pixels */
WZ.gbox=function(){const B=Math.min(WZ.W*.78,WZ.H*.38);return{x:WZ.W/2-B/2,y:WZ.H*.45-B/2,B}};
WZ.poly=function(x,s){if(!s.length)return;x.beginPath();x.moveTo(s[0][0],s[0][1]);for(let k=1;k<s.length;k++){const a=s[k-1],b=s[k];x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}const l=s[s.length-1];x.lineTo(l[0],l[1]);x.stroke()};
WZ.along=function(s,t){let L=0;const seg=[];for(let i=1;i<s.length;i++){const d=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);seg.push(d);L+=d}let need=L*t;for(let i=1;i<s.length;i++){if(need<=seg[i-1]){const f=seg[i-1]?need/seg[i-1]:0;return[s[i-1][0]+(s[i][0]-s[i-1][0])*f,s[i-1][1]+(s[i][1]-s[i-1][1])*f]}need-=seg[i-1]}return s[s.length-1]};
WZ.part=function(s,t){if(t>=1)return s;const o=[s[0]];let L=0;for(let i=1;i<s.length;i++)L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);let need=L*t;for(let i=1;i<s.length;i++){const d=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);if(need<=d){const f=d?need/d:0;o.push([s[i-1][0]+(s[i][0]-s[i-1][0])*f,s[i-1][1]+(s[i][1]-s[i-1][1])*f]);return o}o.push(s[i]);need-=d}return o};
WZ.arrow=function(x,s,r){if(s.length<2)return;const b=s[s.length-1];let a=s[s.length-2];for(let i=s.length-2;i>=0;i--){a=s[i];if(Math.hypot(b[0]-a[0],b[1]-a[1])>r)break}const an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.beginPath();x.moveTo(b[0]+Math.cos(an)*r*.4,b[1]+Math.sin(an)*r*.4);x.lineTo(b[0]+Math.cos(an+2.5)*r,b[1]+Math.sin(an+2.5)*r);x.lineTo(b[0]+Math.cos(an-2.5)*r,b[1]+Math.sin(an-2.5)*r);x.closePath();x.fill()};
WZ.badge=function(x,p,n,on){x.save();x.shadowBlur=0;x.globalAlpha=on?1:.85;x.fillStyle=on?'#ffd36b':'rgba(20,24,48,.9)';x.strokeStyle=on?'#2b1d0e':'#ffffff';x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],10,0,7);x.fill();x.stroke();x.fillStyle=on?'#2b1d0e':'#ffffff';x.font='800 11px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,p[0],p[1]+.5);x.restore()};
WZ.guide=function(x){const R=WZ.q&&KV.get(WZ.q.c);if(!R)return false;const g=WZ.gbox(),P=p=>[g.x+p[0]*g.B,g.y+p[1]*g.B],nk=wzRule()?WZ.strokes.length:-1,now=performance.now();
 x.save();x.lineCap=x.lineJoin='round';
 R.forEach((s,i)=>{const done=nk>=0&&i<nk,nx=i===nk;x.globalAlpha=done?.16:nx?.95:.36;x.strokeStyle=nx?'#ffd36b':'#eefcff';x.shadowColor=nx?'#ffb84d':'#8fe6ff';x.shadowBlur=nx?16:8;x.lineWidth=g.B*(nx?.06:.05);WZ.poly(x,s.map(P))});
 if(nk>=0&&nk<R.length){const s=R[nk].map(P);x.globalAlpha=1;x.fillStyle='#ffd36b';x.shadowColor='#ffb84d';x.shadowBlur=10;WZ.arrow(x,s,g.B*.07);const q=WZ.along(s,(now%1500)/1500);x.fillStyle='#ffffff';x.shadowBlur=14;x.beginPath();x.arc(q[0],q[1],g.B*.03,0,7);x.fill()}
 const used=[];R.forEach((s,i)=>{if(nk>=0&&i<nk)return;let p=P(s[0]);for(const u of used)if(Math.hypot(u[0]-p[0],u[1]-p[1])<18)p=[p[0]+16,p[1]-4];used.push(p);WZ.badge(x,p,i+1,i===nk)});
 x.restore();return true};
WZ.peekDraw=function(x){const pk=WZ.peek;if(!pk)return;const age=performance.now()-pk.t0;if(age>2600){WZ.peek=null;return}const S=WZ.W,s=pk.pts.map(p=>[p[0]*S,p[1]*S]);const t=Math.min(1,(age%1300)/800);
 x.save();x.lineCap=x.lineJoin='round';x.globalAlpha=age>2200?(2600-age)/400:1;x.strokeStyle='rgba(255,211,107,.35)';x.lineWidth=16;WZ.poly(x,s);
 x.strokeStyle='#ffd36b';x.shadowColor='#ffb84d';x.shadowBlur=16;x.lineWidth=9;const part=WZ.part(s,t);WZ.poly(x,part);x.fillStyle='#ffd36b';if(t>=1)WZ.arrow(x,s,16);
 x.restore();WZ.badge(x,s[0],pk.k+1,true)};
/* the stroke order picture used in the rules panel */
const WZCOL=['#d33a2c','#e07a10','#b88a00','#2f8f3a','#0a7fa3','#3157c9','#7d3cc4','#c23a8f','#4a4f63','#8a5a2b','#0b7a6f','#5a5fb0'];
function kvSvg(c,anim,mark){const R=KV.get(c);if(!R)return`<span class="jp wzbig">${esc(c)}</span>`;const D=109,P=p=>[p[0]*D,p[1]*D];
 const path=s=>{const q=s.map(P);let d=`M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;for(let k=1;k<q.length;k++){const a=q[k-1],b=q[k];d+=` Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`}const l=q[q.length-1];return d+` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`};
 const used=[];let lines='',nums='';R.forEach((s,i)=>{const col=mark!=null?(i===mark?'#d33a2c':'#9aa1b5'):WZCOL[i%WZCOL.length];lines+=`<path d="${path(s)}" pathLength="1" stroke="${col}"${anim?` class="wzan" style="animation-delay:${(i*.55).toFixed(2)}s"`:''}/>`;
  let p=P(s[0]);for(const u of used)if(Math.hypot(u[0]-p[0],u[1]-p[1])<9)p=[p[0]+8,p[1]-2];used.push(p);nums+=`<g${anim?` class="wzan2" style="animation-delay:${(i*.55).toFixed(2)}s"`:''}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.6" fill="${col}"/><text x="${p[0].toFixed(1)}" y="${(p[1]+2.2).toFixed(1)}">${i+1}</text></g>`});
 return `<svg class="kvs" viewBox="0 0 109 109" aria-label="${esc(c)}: ${R.length} nét · ${R.length} strokes"><path class="kvgrid" d="M54.5 2V107M2 54.5H107"/><g class="kvl">${lines}</g><g class="kvn">${nums}</g></svg>`}
const WZRULES=[
 ['三','上から下へ','Từ trên xuống dưới','Top to bottom'],
 ['川','左から右へ','Từ trái sang phải','Left to right'],
 ['十','横画が先','Nét ngang trước nét dọc khi chúng cắt nhau','Horizontal before vertical when they cross'],
 ['人','左払いが先','Nét phẩy (ノ) trước nét mác (㇏)','The left-falling stroke before the right-falling stroke'],
 ['小','中心が先','Nét giữa trước, hai bên sau','The middle first, then the two sides'],
 ['同','外側が先','Khung bên ngoài trước, bên trong sau','The outside frame before what is inside'],
 ['国','囲みの最後は下','Nét đáy đóng khung viết cuối cùng','Close the box with the bottom stroke last'],
 ['中','貫く縦画は最後','Nét dọc xuyên qua cả chữ viết sau cùng','A vertical stroke that cuts through comes last'],
 ['女','貫く横画は最後','Nét ngang xuyên qua cả chữ viết sau cùng','A horizontal stroke that cuts through comes last'],
 ['犬','点は最後','Nét chấm nhỏ viết sau cùng','Small dots come last']];
function wzRulesHTML(){const q=WZ.q&&WZ.q.c,k=q&&KJ[q],R=q&&KV.get(q),on=wzRule();
 const cur=q&&R?`<div class="wzrcur"><div class="wzrpic" id="wzrpic">${kvSvg(q,true)}</div><div><small>Chữ bây giờ · This kanji</small><b class="jp">${esc(q)}</b><span>${k?esc(k.hv)+' · ':''}${R.length} nét · ${R.length} strokes</span><button type="button" class="btn sm" data-wzrl="play">▶ Xem lại · Replay</button></div></div>`:'';
 return `<div class="wzrin" role="dialog" aria-modal="true" aria-label="Stroke order rules"><div class="wzrh"><div><b>筆順のきまり</b><span>Quy tắc thứ tự nét · Stroke order rules</span></div><button type="button" class="wzrx" data-wzrl="x" aria-label="Đóng · Close">✕</button></div>
 ${cur}
 <button type="button" class="wzrsw${on?' on':''}" data-wzrl="rule" aria-pressed="${on}"><i></i><span>Kiểm tra thứ tự và chiều nét · Check stroke order and direction<small>${on?'Bật: mỗi nét được kiểm tra ngay khi bạn nhấc tay · On: each stroke is checked as soon as you lift your finger':'Tắt: chỉ xem hình dạng chữ · Off: only the shape is checked'}</small></span></button>
 <div class="wzrdir"><b>Chiều nét · Stroke direction</b><span>Nét ngang viết từ trái sang phải. Nét dọc viết từ trên xuống dưới · Horizontal strokes go left to right. Vertical strokes go top to bottom.</span></div>
 <ol class="wzrules">${WZRULES.map((r,i)=>`<li><div class="wzrpic">${kvSvg(r[0])}</div><div><b class="jp">${i+1}. ${r[1]}</b><span>${r[2]}</span><span class="en">${r[3]}</span></div></li>`).join('')}</ol>
 <div class="wzrex"><div class="wzrpic">${kvSvg('右')}</div><div class="wzrpic">${kvSvg('左')}</div><p><b>Ngoại lệ · Exceptions</b> Có chữ không theo quy tắc chung. 右 bắt đầu bằng nét phẩy ノ, còn 左 bắt đầu bằng nét ngang 一. Hãy làm theo số trên chữ mẫu · Some kanji break the general rules: 右 starts with ノ, but 左 starts with 一. Always follow the numbers on the guide.</p></div>
 <p class="wzrsrc">Quy tắc theo 「筆順指導の手びき」 của Bộ Giáo dục Nhật Bản (1958) · Rules from the Japanese Ministry of Education's stroke order guide (1958). Dữ liệu nét chữ · Stroke data: KanjiVG by Ulrich Apel, CC BY-SA 3.0.</p></div>`}
function wzRules(open){let el=$('#wzrl');if(!el){$('#gstage').insertAdjacentHTML('beforeend','<div class="wzrl" id="wzrl" hidden></div>');el=$('#wzrl')}
 if(open){el.innerHTML=wzRulesHTML();el.hidden=false;if(!WZ.frozen){WZ.frozen=true;WZ.fz0=performance.now()}const x=el.querySelector('.wzrx');if(x)try{x.focus()}catch(e){}}
 else{el.hidden=true;el.innerHTML='';if(WZ.frozen){WZ.frozen=false;const dt=performance.now()-(WZ.fz0||performance.now());if(WZ.inDuel()&&DU.stage==='draw'){DU.t0+=dt;if(DU.bot)DU.bot.at+=dt}}}}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 if(t.closest('[data-wz="rules"]')){e.stopImmediatePropagation();e.preventDefault();wzRules(true);return}
 const r=t.closest('[data-wzrl]');if(!r)return;e.stopImmediatePropagation();e.preventDefault();const a=r.dataset.wzrl;
 if(a==='x')wzRules(false);
 else if(a==='rule'){S.wzrule=!wzRule();save();const el=$('#wzrl');if(el)el.innerHTML=wzRulesHTML();if(WZ.q)WZ.startMsg();WZ.strokes=[];WZ.kick()}
 else if(a==='play'){const p=$('#wzrpic');if(p&&WZ.q)p.innerHTML=kvSvg(WZ.q.c,true)}},true);
addEventListener('keydown',e=>{const el=$('#wzrl');if(el&&!el.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();wzRules(false)}},true);
/* side view: the wizard on the left, the yokai comes from the right */
WZ.side=function(){const sc=WZ.sc;if(!sc||WZ.sided)return;WZ.sided=true;const keep=new Set([WZ.wz,WZ.en[0],...WZ.orbs,...(WZ.sparks||[]),WZ.petals,WZ.cam]);
 for(const o of sc.children){if(keep.has(o)||o.isLight)continue;if(o.position.x>1.2)o.position.x=-o.position.x-3}
 if(WZ.torii){WZ.torii.position.set(-8,0,-7);WZ.torii.rotation.y=Math.PI/2}
 WZ.wz.scale.setScalar(1.5);WZ.wz.rotation.y=Math.PI-.55;WZ.frame()};
WZ.frame=function(){const C=WZ.cam;if(!C)return;const hv=Math.tan(C.fov*Math.PI/360),hh=hv*C.aspect;const d=Math.max(8/hh,6/hv),cy=.4*d*hv;C.position.set(d,cy,-6.2);C.lookAt(0,cy,-6.2);C.updateProjectionMatrix&&C.updateProjectionMatrix();WZ.cp=C.position.clone()};
