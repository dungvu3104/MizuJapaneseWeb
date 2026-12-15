/* Mizu Japanese · Feed music: a soft lo-fi loop made live in the browser (no recorded audio, nothing downloaded) */
const FMU={ctx:null,on:false,iv:0,next:0,step:0,bar:0,master:null,duck:1};
const fdMu=()=>S.fdmu!==0;
FMU.PROG=[[[53,57,60,64,67],[52,55,59,62],[50,53,57,60,64],[48,52,55,59]],[[45,48,52,55,59],[50,53,57,60],[43,47,50,53,57],[48,52,55,59,62]]];
FMU.hz=n=>440*Math.pow(2,(n-69)/12);
FMU.init=function(){if(FMU.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;const c=new AC();FMU.ctx=c;
 const m=c.createGain();m.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.Q.value=.4;
 const dl=c.createDelay(1);dl.delayTime.value=.42;const fb=c.createGain();fb.gain.value=.28;const wet=c.createGain();wet.gain.value=.22;
 m.connect(lp);lp.connect(c.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(c.destination);FMU.master=m;
 const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;FMU.noise=b;
 /* vinyl: low hiss with a few soft clicks */
 const vb=c.createBuffer(1,c.sampleRate*4,c.sampleRate),vd=vb.getChannelData(0);for(let i=0;i<vd.length;i++)vd[i]=(Math.random()*2-1)*.012+(Math.random()<.0004?(Math.random()-.5)*.5:0);
 const vs=c.createBufferSource();vs.buffer=vb;vs.loop=true;const vf=c.createBiquadFilter();vf.type='bandpass';vf.frequency.value=3000;vf.Q.value=.5;const vg=c.createGain();vg.gain.value=.5;vs.connect(vf);vf.connect(vg);vg.connect(m);vs.start();return true};
FMU.tone=function(t,note,dur,vol,type,dec){const c=FMU.ctx,o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1500;
 o.type=type||'sine';o2.type='triangle';o.frequency.value=FMU.hz(note);o2.frequency.value=FMU.hz(note)*1.003;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(vol*(dec||.35),t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);o2.connect(g);g.connect(f);f.connect(FMU.master);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)};
FMU.kick=function(t){const c=FMU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(FMU.master);o.start(t);o.stop(t+.35)};
FMU.hiss=function(t,f,q,dur,vol,type){const c=FMU.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=FMU.noise;b.type=type||'bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(b);b.connect(g);g.connect(FMU.master);s.start(t,Math.random());s.stop(t+dur+.02)};
FMU.sched=function(){const c=FMU.ctx;if(!c)return;const spb=60/72,e8=spb/2;
 while(FMU.next<c.currentTime+.35){const t=FMU.next,st=FMU.step%8,bar=FMU.bar,P=FMU.PROG[Math.floor(bar/8)%2],ch=P[bar%4],sw=st%2?e8*.16:0,tt=t+sw;
  if(st===0){ch.forEach((n,i)=>FMU.tone(t+i*.018,n,spb*3.6,.045,'sine'));FMU.tone(t,ch[0]-24,spb*1.6,.16,'sine',.6)}
  if(st===4)FMU.tone(t,ch[0]-24+(bar%2?7:0),spb*1.4,.13,'sine',.6);
  if(st===7&&bar%2)FMU.tone(tt,ch[0]-24+12,e8*.9,.08,'sine',.5);
  if(st===0||st===5&&bar%4===3)FMU.kick(t);if(st===4)FMU.kick(t+(bar%4===1?e8:0));
  if(st===2||st===6)FMU.hiss(tt,1800,.9,.16,.12);
  FMU.hiss(tt,8000,.7,.04,st%2?.025:.04,'highpass');
  if(bar%4>=2&&Math.random()<.28){const pool=ch.concat(ch.map(n=>n+12)).filter(n=>n>=60);FMU.tone(tt,rand(pool)+12,spb*1.2,.035,'sine',.25)}
  FMU.next+=e8;FMU.step++;if(FMU.step%8===0)FMU.bar++}
 /* the voice comes first: music dips while a line is read */
 let sp=false;try{sp=speechSynthesis.speaking}catch(_){}const tgt=(sp?.35:1)*.7;if(Math.abs(FMU.duck-tgt)>.01){FMU.duck=tgt;FMU.master.gain.setTargetAtTime(tgt,c.currentTime,.25)}};
FMU.start=function(){if(!fdMu()||!document.body.classList.contains('fdv'))return;if(!FMU.init())return;const c=FMU.ctx;if(c.state==='suspended')c.resume().catch(()=>{});
 if(FMU.on)return;FMU.on=true;FMU.next=c.currentTime+.1;FMU.step=0;FMU.duck=0;FMU.master.gain.cancelScheduledValues(c.currentTime);FMU.master.gain.setValueAtTime(0,c.currentTime);FMU.iv=setInterval(FMU.sched,90);FMU.sched()};
FMU.stop=function(){if(!FMU.on)return;FMU.on=false;clearInterval(FMU.iv);const c=FMU.ctx;if(!c)return;FMU.master.gain.cancelScheduledValues(c.currentTime);FMU.master.gain.setTargetAtTime(0,c.currentTime,.15);setTimeout(()=>{if(!FMU.on&&c.state==='running')c.suspend().catch(()=>{})},700)};
FMU.icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor"/></svg>';
FMU.btn=()=>`<button class="fdb tg fdmu${fdMu()?'':' off'}" data-fdmu aria-label="Music" aria-pressed="${fdMu()}">${FMU.icon}</button>`;
(function(){const ob=fdBtns;fdBtns=function(cd){const h=ob(cd);const i=h.indexOf('<button class="fdb tg fdfu');return i<0?h:h.slice(0,i)+FMU.btn()+h.slice(i)};
 const od=drawFeed;drawFeed=function(){const r=od.apply(this,arguments);FMU.start();return r};
 const os=fdStop;fdStop=function(){const r=os.apply(this,arguments);FMU.stop();return r}})();
window.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-fdmu]');if(!b)return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();
 S.fdmu=fdMu()?0:1;save();document.querySelectorAll('[data-fdmu]').forEach(x=>{x.classList.toggle('off',!fdMu());x.setAttribute('aria-pressed',fdMu())});if(fdMu())FMU.start();else FMU.stop()},true);
/* browsers only let sound start after a tap, so the first tap in the Feed starts it */
document.addEventListener('pointerdown',()=>{if(fdMu()&&document.body.classList.contains('fdv')){if(!FMU.on)FMU.start();else if(FMU.ctx&&FMU.ctx.state==='suspended')FMU.ctx.resume().catch(()=>{})}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)FMU.stop();else if(document.body.classList.contains('fdv'))FMU.start()});
