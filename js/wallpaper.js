/* Mizu Japanese · Wallpaper and live wallpaper */
/* ---------- Wallpaper: the user's own picture or video, kept only on this device ---------- */
var WURL='';
const WDB={open(){return new Promise((res,rej)=>{if(!window.indexedDB){rej(new Error('no idb'));return}const r=indexedDB.open('mizu-wall',1);r.onupgradeneeded=()=>r.result.createObjectStore('w');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 async get(){const d=await this.open();return new Promise(res=>{const q=d.transaction('w').objectStore('w').get('cur');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})},
 async put(v){const d=await this.open();return new Promise((res,rej)=>{const tx=d.transaction('w','readwrite');tx.objectStore('w').put(v,'cur');tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})},
 async del(){const d=await this.open();return new Promise(res=>{const tx=d.transaction('w','readwrite');tx.objectStore('w').delete('cur');tx.oncomplete=()=>res();tx.onerror=()=>res()})}};
function wallDim(){const v=typeof S.wdim==='number'?S.wdim:30;document.documentElement.style.setProperty('--wdim',String(v/100))}
function wallShow(w){const el=$('#wall');if(!el)return;if(WURL){URL.revokeObjectURL(WURL);WURL=''}el.innerHTML='';document.body.classList.toggle('haswall',!!w);if(!w){try{lwApply()}catch(e){}return}
 WURL=URL.createObjectURL(w.blob);try{lwApply()}catch(e){}
 if(String(w.type).startsWith('video/')){const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.src=WURL;el.appendChild(v);v.play().catch(()=>{})}
 else{const i=new Image();i.alt='';i.decoding='async';i.src=WURL;el.appendChild(i)}}
async function wallLoad(){wallDim();try{const w=await WDB.get();if(w&&w.blob){S.wname=w.name||S.wname;wallShow(w)}}catch(e){}}
async function wallSet(f){if(!f)return;if(!/^(image|video)\//.test(f.type)){gToastPage('Pick a picture or a video');return}
 const w={blob:f,type:f.type,name:f.name};wallShow(w);S.wname=f.name;
 try{await WDB.put(w);save();gToastPage('Wallpaper set')}catch(e){save();gToastPage('Showing it now, but this page can\'t keep it after you close it')}
 if(location.hash==='#me')drawMe()}
async function wallClear(){try{await WDB.del()}catch(e){}wallShow(null);delete S.wname;save();gToastPage('Back to the live wallpaper');if(location.hash==='#me')drawMe()}
/* ---------- Live wallpaper: anime-style scenes this page draws and animates itself ---------- */
const LIVE=[['studio','Clean grid','白'],['sakura','Sakura dawn','桜'],['summer','Summer sky','夏'],['night','Star night','星'],['rain','Rainy city','雨'],['off','Still sky','静']];
const LW={cv:null,g:null,bg:null,W:0,H:0,k:1,raf:0,last:0,acc:0,t:0,sc:'',cl:[],p:[],fx:[],glow:null,next:0};
const lwDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
const lwCur=()=>LIVE.some(x=>x[0]===S.live)?S.live:'studio';
const lwStill=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function lwRng(n){let s=n;return()=>(s=(s*16807)%2147483647)/2147483647}
function lwSky(g,W,H,st){const gr=g.createLinearGradient(0,0,0,H);st.forEach(([o,c])=>gr.addColorStop(o,c));g.fillStyle=gr;g.fillRect(0,0,W,H)}
function lwGlow(g,x,y,r,c,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=a==null?1:a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1}
function lwCloud(w,c,R){w=Math.max(40,Math.round(w));const h=Math.round(w*.75),cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');const n=6+Math.floor(R()*5),P=[];
 for(let i=0;i<n;i++){const t=(i+.5)/n,r=w*(.09+.13*Math.sin(t*Math.PI)+R()*.05);P.push([w*(.13+.74*t)+(R()-.5)*w*.05,h*.78-r*(.5+R()*.5),r])}
 const draw=(col,dx,dy,k)=>{g.fillStyle=col;g.beginPath();P.forEach(([x,y,r])=>{g.moveTo(x+dx+r*k,y+dy);g.arc(x+dx,y+dy,r*k,0,7)});g.fill()};
 draw(c[0],0,w*.03,1);draw(c[1],0,0,.96);g.globalAlpha=.92;draw(c[2],-w*.022,-w*.03,.7);g.globalAlpha=1;
 g.globalCompositeOperation='destination-out';g.fillRect(0,h*.8,w,h);g.globalCompositeOperation='source-over';return cv}
function lwCity(g,W,H,y0,col,win,dens,R,k,tall){g.fillStyle=col;let x=-5*k;const B=[];while(x<W){const bw=(24+R()*46)*k,bh=H*(.03+R()*(tall||.14));B.push([x,y0-bh,bw]);g.fillRect(x,y0-bh,bw+1,H-y0+bh);if(R()<.3){g.fillRect(x+bw*.4,y0-bh-14*k,2*k,14*k)}x+=bw}
 if(win){g.fillStyle=win;for(const [bx,by,bw] of B)for(let yy=by+8*k;yy<y0-4*k;yy+=10*k)for(let xx=bx+5*k;xx<bx+bw-6*k;xx+=8*k)if(R()<dens)g.fillRect(xx,yy,4*k,5*k)}}
function lwWires(g,W,H,col,k,px){const x=W*px,top=H*.36;g.fillStyle=col;g.fillRect(x-6*k,top,12*k,H-top);[[0,150],[44,120]].forEach(([dy,w])=>g.fillRect(x-w*k/2,top+18*k+dy*k,w*k,7*k));
 g.strokeStyle=col;g.lineWidth=2.4*k;g.beginPath();[-60,-20,20,60].forEach((o,i)=>{const ey=top+18*k+(i>1?44:0)*k+3*k,ex=x+o*k*(i>1?.8:1.1);g.moveTo(-10,H*(.4+i*.03));g.quadraticCurveTo(ex*.5,H*(.47+i*.03),ex,ey);g.moveTo(ex,ey);g.quadraticCurveTo((ex+W)/2,ey+H*.06,W+10,H*(.33+i*.025))});g.stroke()}
function lwBranch(g,x0,y0,dir,k,R,cols){g.strokeStyle='#4a2c3a';g.lineCap='round';const tips=[];const seg=(x,y,a,len,w,d)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(R()-.5)*len*.3,(y+y2)/2+(R()-.5)*len*.3,x2,y2);g.stroke();tips.push([x2,y2]);if(d<4){seg(x2,y2,a+(R()-.3)*.9,len*.7,w*.66,d+1);if(R()<.75)seg(x2,y2,a-(R()-.2)*.9,len*.6,w*.6,d+1)}};
 seg(x0,y0,dir,170*k,16*k,0);for(const [x,y] of tips)for(let i=0;i<5;i++){const r=(7+R()*11)*k;g.fillStyle=cols[Math.floor(R()*cols.length)];g.beginPath();g.arc(x+(R()-.5)*36*k,y+(R()-.5)*30*k,r,0,7);g.fill()}}
const LWS={
 sakura:{sky:[[0,'#7b6fd6'],[.38,'#f4a6c8'],[.72,'#ffd6c4'],[1,'#ffe9d0']],cl:[['#e9a9c9','#fff0f6','#ffffff'],4,.08,.34],
  draw(g,W,H,k,R){lwGlow(g,W*.68,H*.58,H*.4,'#fff4d8',.95);g.fillStyle='#fffaf0';g.beginPath();g.arc(W*.68,H*.58,40*k,0,7);g.fill();
   const fx=W*.36,fb=H*.8,fw=Math.max(W*.95,H*.85),fh=H*.3;g.fillStyle='#8f7ccf';g.beginPath();g.moveTo(fx-fw/2,fb);g.lineTo(fx-fw*.09,fb-fh);g.lineTo(fx+fw*.09,fb-fh);g.lineTo(fx+fw/2,fb);g.fill();
   g.fillStyle='#fbf4ff';g.beginPath();g.moveTo(fx-fw*.09,fb-fh);g.lineTo(fx+fw*.09,fb-fh);g.lineTo(fx+fw*.17,fb-fh*.6);for(let i=0;i<6;i++)g.lineTo(fx+fw*.17-i*fw*.068,fb-fh*(i%2?.66:.58));g.lineTo(fx-fw*.17,fb-fh*.6);g.fill();
   g.fillStyle='#a58fd0';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=W/12)g.lineTo(x,H*.82-Math.sin(x/W*6+1)*H*.025);g.lineTo(W,H);g.fill();
   g.fillStyle='#6a5aa8';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=W/10)g.lineTo(x,H*.9-Math.sin(x/W*4)*H*.02);g.lineTo(W,H);g.fill();
   const tx=W*.62,ty=H*.885,s=k*1.2;g.fillStyle='#e8432d';g.fillRect(tx-22*s,ty-44*s,5*s,44*s);g.fillRect(tx+17*s,ty-44*s,5*s,44*s);g.fillRect(tx-28*s,ty-48*s,56*s,6*s);g.fillRect(tx-22*s,ty-38*s,44*s,4*s);
   for(let i=0;i<14;i++){const x=R()*W,y=H*(.9+R()*.08);g.fillStyle=['#ff9fbd','#ffc4d6','#f78fb3'][i%3];g.beginPath();g.arc(x,y,(14+R()*18)*k,0,7);g.fill()}
   lwBranch(g,-10*k,H*.05,.35,k,R,['#ffb7cc','#ff9fbd','#ffd1de','#ffffff']);lwBranch(g,W+10*k,H*.16,Math.PI-.45,k,R,['#ffb7cc','#ff9fbd','#ffd1de'])},
  init(){for(let i=0;i<70;i++)LW.p.push(lwPetal(true))}},
 summer:{sky:[[0,'#1f6fe0'],[.5,'#6fb6ff'],[.82,'#cfeaff'],[1,'#f2fbff']],cl:[['#a9c4f0','#e9f2ff','#ffffff'],4,.06,.3],
  draw(g,W,H,k,R){lwGlow(g,W*.82,H*.12,H*.45,'#fffbe8',.9);g.fillStyle='#ffffff';g.beginPath();g.arc(W*.82,H*.12,46*k,0,7);g.fill();
   g.globalAlpha=.35;g.fillStyle='#ffffff';for(let i=0;i<4;i++){g.beginPath();g.arc(W*.82-(i+1)*W*.12,H*.12+(i+1)*H*.09,(10+i*7)*k,0,7);g.fill()}g.globalAlpha=1;
   const C=['#a9c4f0','#e6f0ff','#ffffff'];[[-.1,.5,.75],[.45,.58,.62],[.2,.66,.5]].forEach(([x,y,w])=>{const c=lwCloud(Math.max(W,H*.7)*w,C,R);g.drawImage(c,W*x,H*y-c.height*.8)});
   lwCity(g,W,H,H*.9,'#6d86c8','rgba(255,255,255,.55)',.25,R,k,.12);lwCity(g,W,H,H*.95,'#3e4f92','rgba(255,255,255,.35)',.2,R,k,.07);lwWires(g,W,H,'#1e2350',k,.8)},
  init(){for(let i=0;i<24;i++)LW.p.push({m:1,x:Math.random()*LW.W,y:Math.random()*LW.H,ph:Math.random()*7,s:.5+Math.random()})}},
 night:{sky:[[0,'#070622'],[.5,'#1d1660'],[.85,'#5a2f7a'],[1,'#8a4a8a']],cl:[['#140f40','#271e66','#3a2f8a'],3,.12,.4],
  draw(g,W,H,k,R){g.fillStyle='#ffffff';for(let i=0;i<500;i++){const t=R(),x=t*W+(R()-.5)*W*.25,y=H*.75-t*H*.7+(R()-.5)*H*.18;g.globalAlpha=R()*.35;g.fillRect(x,y,1.3*k,1.3*k)}g.globalAlpha=1;
   lwGlow(g,W*.76,H*.2,150*k,'#c9b8ff',.6);g.fillStyle='#fff6dc';g.beginPath();g.arc(W*.76,H*.2,44*k,0,7);g.fill();g.fillStyle='rgba(200,190,160,.35)';[[-12,-8,9],[10,10,6],[14,-14,5]].forEach(([a,b,r])=>{g.beginPath();g.arc(W*.76+a*k,H*.2+b*k,r*k,0,7);g.fill()});
   lwCity(g,W,H,H*.84,'#1a1248','#ffd66b',.28,R,k,.16);lwCity(g,W,H,H*.93,'#0d0930','#ffb35c',.18,R,k,.08);lwWires(g,W,H,'#05041a',k,.18)},
  init(){for(let i=0;i<170;i++)LW.p.push({m:2,x:Math.random()*LW.W,y:Math.random()*LW.H*.7,r:(.6+Math.random()*1.6)*LW.k,ph:Math.random()*7,sp:1+Math.random()*3});for(let i=0;i<18;i++)LW.p.push({m:3,x:Math.random()*LW.W,y:LW.H*(.8+Math.random()*.18),ph:Math.random()*7})}},
 rain:{sky:[[0,'#2b3157'],[.6,'#5a5f8f'],[1,'#9a8fb5']],cl:[['#2d3158','#454a78','#5e6392'],4,.02,.24],
  draw(g,W,H,k,R){lwCity(g,W,H,H*.8,'#454b7a','#ffd9a0',.3,R,k,.2);lwCity(g,W,H,H*.9,'#262a50','#ffe3b8',.2,R,k,.12);
   const N=[['#ff5fa2','ラーメン'],['#4fe3ff','カフェ'],['#ffd23f','本屋'],['#b388ff','駅']];N.forEach(([c,t],i)=>{const x=W*(.1+i*.24),y=H*(.62+(i%2)*.06),w=(30+t.length*22)*k,h=34*k;lwGlow(g,x+w/2,y+h/2,w*.9,c,.35);g.fillStyle='#1a1d3a';g.fillRect(x,y,w,h);g.strokeStyle=c;g.lineWidth=3*k;g.strokeRect(x,y,w,h);g.fillStyle=c;g.font=`700 ${20*k}px "Noto Sans JP",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w/2,y+h/2+1)});
   const gr=g.createLinearGradient(0,H*.9,0,H);gr.addColorStop(0,'#2a2e55');gr.addColorStop(1,'#3d4275');g.fillStyle=gr;g.fillRect(0,H*.9,W,H*.1);
   N.forEach(([c],i)=>{g.globalAlpha=.25;g.fillStyle=c;g.fillRect(W*(.1+i*.24),H*.92,60*k,H*.08);g.globalAlpha=1})},
  init(){for(let i=0;i<240;i++)LW.p.push({m:4,x:Math.random()*LW.W*1.2,y:Math.random()*LW.H,l:(14+Math.random()*22)*LW.k,v:(500+Math.random()*350)*LW.k})}}};
function lwPetal(any){return{m:0,x:Math.random()*LW.W*1.1-LW.W*.1,y:any?Math.random()*LW.H:-20*LW.k,s:(4+Math.random()*5)*LW.k,r:Math.random()*7,vr:(Math.random()-.5)*3,ph:Math.random()*7,vy:(30+Math.random()*40)*LW.k,c:Math.random()<.5?'#ffc4d6':'#ffadc6'}}
function lwBuild(){const sc=lwCur(),D=LWS[sc];if(!D||!LW.W)return;LW.sc=sc;const W=LW.W,H=LW.H,k=LW.k;const bg=document.createElement('canvas');bg.width=W;bg.height=H;const g=bg.getContext('2d');lwSky(g,W,H,D.sky);
 const R=lwRng(1+sc.length*7919);D.draw(g,W,H,k,R);LW.bg=bg;
 const [cc,n,y0,y1]=D.cl;LW.cl=Array.from({length:n},(_,i)=>{const img=lwCloud((140+R()*200)*k,cc,R);return{img,x:R()*(W+img.width)-img.width,y:H*(y0+R()*(y1-y0)),v:(5+R()*10)*k,a:sc==='night'?.75:1}});
 LW.p=[];LW.fx=[];LW.next=2;D.init();
 if(!LW.glow){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,245,190,.8)');gr.addColorStop(1,'rgba(255,240,160,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);LW.glow=c}}
function lwFrame(dt){const g=LW.g,W=LW.W,H=LW.H,k=LW.k,t=(LW.t+=dt),sc=LW.sc;if(!LW.bg)return;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(LW.bg,0,0);
 for(const c of LW.cl){c.x+=c.v*dt;if(c.x>W)c.x=-c.img.width;g.globalAlpha=c.a;g.drawImage(c.img,c.x,c.y)}g.globalAlpha=1;
 if(sc==='rain'){g.strokeStyle='rgba(215,225,255,.42)';g.lineWidth=1.3*k;g.beginPath();for(const p of LW.p){p.y+=p.v*dt;p.x-=p.v*dt*.18;if(p.y>H){p.y=-p.l;p.x=Math.random()*W*1.2}g.moveTo(p.x,p.y);g.lineTo(p.x-p.l*.18,p.y+p.l)}g.stroke();
  if(Math.random()<dt*6)LW.fx.push({x:Math.random()*W,y:H*(.91+Math.random()*.08),r:0,life:1});g.strokeStyle='rgba(220,230,255,.5)';g.lineWidth=1.2*k;for(const f of LW.fx){f.life-=dt*1.4;f.r+=dt*30*k;g.globalAlpha=Math.max(0,f.life);g.beginPath();g.ellipse(f.x,f.y,f.r,f.r*.3,0,0,7);g.stroke()}g.globalAlpha=1;LW.fx=LW.fx.filter(f=>f.life>0)}
 if(sc==='sakura'){for(const p of LW.p){p.y+=p.vy*dt;p.x+=(18*k+Math.sin(t*1.3+p.ph)*28*k)*dt;p.r+=p.vr*dt;if(p.y>H+20*k||p.x>W+20*k)Object.assign(p,lwPetal(false));g.setTransform(Math.cos(p.r),Math.sin(p.r),-Math.sin(p.r),Math.cos(p.r),p.x,p.y);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.s,p.s*(.2+.4*Math.abs(Math.sin(t*2+p.ph))),0,0,7);g.fill()}g.setTransform(1,0,0,1,0,0)}
 if(sc==='summer'){for(const p of LW.p){p.y-=6*k*dt*p.s;p.x+=Math.sin(t*.7+p.ph)*8*k*dt;if(p.y<0)p.y=H;g.globalAlpha=.25+.35*Math.abs(Math.sin(t+p.ph));const s=10*k*p.s;g.drawImage(LW.glow,p.x-s/2,p.y-s/2,s,s)}g.globalAlpha=1;
  LW.next-=dt;if(LW.next<=0){LW.next=7+Math.random()*8;const y=H*(.15+Math.random()*.3);for(let i=0;i<3;i++)LW.fx.push({x:-40*k-i*30*k,y:y+(i%2)*18*k,v:(60+Math.random()*10)*k,ph:i})}
  g.strokeStyle='#1e2350';g.lineWidth=2.2*k;g.lineCap='round';for(const b of LW.fx){b.x+=b.v*dt;const f=Math.sin(t*9+b.ph)*5*k;g.beginPath();g.moveTo(b.x-9*k,b.y-f);g.lineTo(b.x,b.y);g.lineTo(b.x+9*k,b.y-f);g.stroke()}LW.fx=LW.fx.filter(b=>b.x<W+40*k)}
 if(sc==='night'){g.fillStyle='#ffffff';for(const p of LW.p){if(p.m===2){g.globalAlpha=.25+.75*Math.abs(Math.sin(t*p.sp*.5+p.ph));g.fillRect(p.x,p.y,p.r,p.r)}else{const x=p.x+Math.sin(t*.5+p.ph)*30*k,y=p.y+Math.cos(t*.7+p.ph)*12*k;g.globalAlpha=.3+.7*Math.max(0,Math.sin(t*1.5+p.ph));const s=18*k;g.drawImage(LW.glow,x-s/2,y-s/2,s,s)}}g.globalAlpha=1;
  LW.next-=dt;if(LW.next<=0){LW.next=4+Math.random()*6;LW.fx.push({x:Math.random()*W*.8+W*.2,y:Math.random()*H*.3,vx:-520*k,vy:220*k,life:.9})}
  for(const s of LW.fx){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const gr=g.createLinearGradient(s.x,s.y,s.x-s.vx*.18,s.y-s.vy*.18);gr.addColorStop(0,'rgba(255,255,255,'+Math.max(0,s.life)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=gr;g.lineWidth=2.2*k;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x-s.vx*.18,s.y-s.vy*.18);g.stroke()}LW.fx=LW.fx.filter(s=>s.life>0)}}
function lwSize(force){const cv=LW.cv;if(!cv)return;const d=Math.min(window.devicePixelRatio||1,2),W=Math.round(innerWidth*d),H=Math.round(Math.max(innerHeight,document.documentElement.clientHeight||0)*d);
 if(!force&&LW.W&&Math.abs(W-LW.W)<3&&Math.abs(H-LW.H)<LW.H*.2)return;cv.width=LW.W=W;cv.height=LW.H=H;LW.k=Math.max(.6,Math.min(W,H)/700);lwBuild();lwFrame(0)}
function lwStop(){if(LW.raf)cancelAnimationFrame(LW.raf);LW.raf=0}
function lwLoop(){if(LW.raf||lwStill()||document.hidden)return;LW.last=performance.now();const f=now=>{LW.raf=requestAnimationFrame(f);const dt=Math.min(.1,(now-LW.last)/1000);LW.last=now;LW.acc+=dt;const step=document.body.classList.contains('gm')?1/20:1/30;if(LW.acc<step)return;lwFrame(LW.acc);LW.acc=0};LW.raf=requestAnimationFrame(f)}
function lwApply(){const sc=lwCur(),own=document.body.classList.contains('haswall');if(!LW.cv){LW.cv=$('#livewall');if(!LW.cv)return;LW.g=LW.cv.getContext('2d');let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>lwSize(),250)})}
 const on=sc!=='off'&&sc!=='studio'&&!own;document.body.classList.toggle('haslive',on);if(!on){lwStop();return}
 if(!LW.W)lwSize(true);else if(sc!==LW.sc){lwBuild();lwFrame(0)}lwLoop()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)lwStop();else if(document.body.classList.contains('haslive'))lwLoop()});

document.addEventListener('visibilitychange',()=>{const v=document.querySelector('#wall video');if(v&&!document.hidden)v.play().catch(()=>{})});
