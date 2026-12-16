/* Mizu Japanese · Feed music: several soft styles made live in the browser (no recorded audio, nothing downloaded).
   Each clip picks a style (see vibes.js); the style changes with a short fade. */
const FMU={ctx:null,on:false,iv:0,next:0,step:0,bar:0,master:null,lp:null,duck:1,style:'lofi',hold:false};
const fdMu=()=>S.fdmu!==0;
FMU.hz=n=>440*Math.pow(2,(n-69)/12);
FMU.init=function(){if(FMU.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;const c=new AC();FMU.ctx=c;
 const m=c.createGain();m.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.Q.value=.4;FMU.lp=lp;
 const dl=c.createDelay(1);dl.delayTime.value=.42;const fb=c.createGain();fb.gain.value=.28;const wet=c.createGain();wet.gain.value=.22;FMU.dl=dl;FMU.wet=wet;
 m.connect(lp);lp.connect(c.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(c.destination);FMU.master=m;
 const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;FMU.noise=b;
 /* vinyl: low hiss with a few soft clicks (only heard in lo-fi) */
 const vb=c.createBuffer(1,c.sampleRate*4,c.sampleRate),vd=vb.getChannelData(0);for(let i=0;i<vd.length;i++)vd[i]=(Math.random()*2-1)*.012+(Math.random()<.0004?(Math.random()-.5)*.5:0);
 const vs=c.createBufferSource();vs.buffer=vb;vs.loop=true;const vf=c.createBiquadFilter();vf.type='bandpass';vf.frequency.value=3000;vf.Q.value=.5;const vg=c.createGain();vg.gain.value=.5;FMU.vinyl=vg;vs.connect(vf);vf.connect(vg);vg.connect(m);vs.start();return true};
/* instruments */
FMU.tone=function(t,note,dur,vol,type,dec,lpf,atk){const c=FMU.ctx,o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=lpf||1500;
 o.type=type||'sine';o2.type='triangle';o.frequency.value=FMU.hz(note);o2.frequency.value=FMU.hz(note)*1.003;const a=atk||.03;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(Math.max(vol*(dec||.35),.0002),t+a+.32);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);o2.connect(g);g.connect(f);f.connect(FMU.master);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)};
FMU.pad=function(t,note,dur,vol){const c=FMU.ctx,g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.linearRampToValueAtTime(vol*.8,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);
 for(const k of [.997,1.004]){const o=c.createOscillator();o.type='sine';o.frequency.value=FMU.hz(note)*k;o.connect(g);o.start(t);o.stop(t+dur+.05)}g.connect(f);f.connect(FMU.master)};
FMU.bell=function(t,note,vol){const c=FMU.ctx;for(const [m,v,d] of [[1,1,2.6],[2.76,.3,1.1],[5.4,.12,.5]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=FMU.hz(note)*m;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(FMU.master);o.start(t);o.stop(t+d+.05)}};
FMU.pluck=function(t,note,vol,dur){const c=FMU.ctx,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(FMU.hz(note)*1.01,t);o.frequency.exponentialRampToValueAtTime(FMU.hz(note),t+.06);
 f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(500,t+.4);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+(dur||1.2));
 o.connect(f);f.connect(g);g.connect(FMU.master);o.start(t);o.stop(t+(dur||1.2)+.05)};
FMU.sq=function(t,note,dur,vol,type){const c=FMU.ctx,o=c.createOscillator(),g=c.createGain();o.type=type||'square';o.frequency.value=FMU.hz(note);g.gain.setValueAtTime(vol,t);g.gain.setValueAtTime(vol,t+dur*.7);g.gain.linearRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(FMU.master);o.start(t);o.stop(t+dur+.02)};
FMU.flute=function(t,note,dur,vol){const c=FMU.ctx,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='sine';o.frequency.value=FMU.hz(note);
 l.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(FMU.hz(note)*.012,t+dur*.5);l.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.25);g.gain.setValueAtTime(vol,t+dur*.75);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(FMU.master);o.start(t);l.start(t);o.stop(t+dur+.05);l.stop(t+dur+.05);
 FMU.hiss(t,FMU.hz(note)*2,4,dur*.6,vol*.25)};
FMU.kick=function(t,v,lo){const c=FMU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(lo?80:110,t);o.frequency.exponentialRampToValueAtTime(lo?38:42,t+(lo?.3:.18));g.gain.setValueAtTime(v||.55,t);g.gain.exponentialRampToValueAtTime(.001,t+(lo?.7:.32));o.connect(g);g.connect(FMU.master);o.start(t);o.stop(t+(lo?.75:.35))};
FMU.hiss=function(t,f,q,dur,vol,type){const c=FMU.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=FMU.noise;b.type=type||'bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(b);b.connect(g);g.connect(FMU.master);s.start(t,Math.random());s.stop(t+dur+.02)};
FMU.rnd=a=>a[Math.floor(Math.random()*a.length)];
/* styles: tempo, filter, echo, loudness, chords, and what plays on each eighth step (st 0..7) of a bar */
FMU.ST={
 lofi:{name:'Lo-fi',bpm:72,lp:2600,wet:.22,vol:.7,vinyl:.5,sw:.16,prog:[[53,57,60,64,67],[52,55,59,62],[50,53,57,60,64],[48,52,55,59],[45,48,52,55,59],[50,53,57,60],[43,47,50,53,57],[48,52,55,59,62]],
  play(t,st,bar,ch,e8,spb){const tt=t+(st%2?e8*this.sw:0);
   if(st===0){ch.forEach((n,i)=>FMU.tone(t+i*.018,n,spb*3.6,.045,'sine'));FMU.tone(t,ch[0]-24,spb*1.6,.16,'sine',.6)}
   if(st===4)FMU.tone(t,ch[0]-24+(bar%2?7:0),spb*1.4,.13,'sine',.6);
   if(st===7&&bar%2)FMU.tone(tt,ch[0]-12,e8*.9,.08,'sine',.5);
   if(st===0||st===5&&bar%4===3)FMU.kick(t);if(st===4)FMU.kick(t+(bar%4===1?e8:0));
   if(st===2||st===6)FMU.hiss(tt,1800,.9,.16,.12);
   FMU.hiss(tt,8000,.7,.04,st%2?.025:.04,'highpass');
   if(bar%4>=2&&Math.random()<.28){const pool=ch.concat(ch.map(n=>n+12)).filter(n=>n>=60);FMU.tone(tt,FMU.rnd(pool)+12,spb*1.2,.035,'sine',.25)}}},
 calm:{name:'Calm',bpm:56,lp:1700,wet:.34,vol:.62,vinyl:0,prog:[[53,57,60,64],[50,53,57,60],[46,50,53,57],[48,52,55,60],[45,48,52,57],[41,45,48,52],[43,47,50,55],[48,52,55,59]],
  play(t,st,bar,ch,e8,spb){if(st===0){ch.forEach((n,i)=>FMU.pad(t+i*.05,n,spb*4.6,.03));FMU.pad(t,ch[0]-12,spb*4.6,.05);FMU.hiss(t,600,.5,spb*3,.018,'lowpass')}
   if((st===2||st===5||st===7)&&Math.random()<.42){const pool=ch.map(n=>n+12).concat(ch.map(n=>n+24)).filter(n=>n<88);FMU.bell(t+Math.random()*.08,FMU.rnd(pool),.028)}}},
 pop:{name:'Pop',bpm:108,lp:5200,wet:.12,vol:.55,vinyl:0,prog:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[55,59,62],[53,57,60],[55,59,62,65]],
  play(t,st,bar,ch,e8,spb){if(st%2===0)FMU.kick(t,.5);if(st===2||st===6)FMU.hiss(t,1500,.8,.18,.16);if(st%2)FMU.hiss(t,9000,.7,.05,.035,'highpass');
   FMU.tone(t,ch[0]-24+(st%2?12:0),e8*.8,.09,'triangle',.4,900);
   FMU.tone(t,ch[st%ch.length]+12,e8*.7,.028,'square',.25,2600);
   if(st===0)ch.forEach(n=>FMU.tone(t,n,spb*1.8,.03,'sine',.5,2000));
   if(bar%2&&st===3)FMU.bell(t,ch[2]+24,.02)}},
 jazz:{name:'Jazz café',bpm:92,lp:3200,wet:.16,vol:.62,vinyl:.3,sw:.33,prog:[[50,53,57,60,64],[43,47,53,57,64],[48,52,55,59,62],[45,49,52,55,58],[50,53,57,60,64],[43,47,53,57,62],[48,52,55,59,64],[48,52,55,59,64]],
  play(t,st,bar,ch,e8,spb){const tt=t+(st%2?e8*this.sw:0);
   if(st%2===0){const b=[ch[0],ch[2]||ch[1],ch[1],ch[3]||ch[2]][st/2]-12;FMU.tone(t,b>=38?b:b+12,spb*.9,.15,'triangle',.5,700)}
   if((st===3||st===6)&&Math.random()<.75)ch.slice(1).forEach((n,i)=>FMU.tone(tt+i*.012,n,spb*.9,.03,'sine',.4,1800));
   if(st===0||st===2||st===3||st===4||st===6||st===7)FMU.hiss(tt,7000,.6,st%2?.05:.12,st%2?.02:.035,'highpass');
   if(st===2||st===6)FMU.hiss(t,3000,.5,.25,.03);
   if(bar%4===3&&st%2&&Math.random()<.5)FMU.tone(tt,FMU.rnd(ch)+12,e8*.9,.035,'sine',.3,2400)}},
 chip:{name:'8-bit',bpm:138,lp:4200,wet:.08,vol:.42,vinyl:0,prog:[[60,64,67],[57,60,64],[53,57,60],[55,59,62],[60,64,67],[57,60,64],[53,57,60],[55,59,62,67]],
  play(t,st,bar,ch,e8,spb){FMU.sq(t,[ch[0],ch[1],ch[2],ch[1]][st%4]+12+(bar%2&&st>3?12:0),e8*.8,.022);
   if(st%2===0)FMU.sq(t,ch[0]-12+(st%4?12:0),e8*.9,.06,'triangle');
   if(st===0||st===4)FMU.kick(t,.4);if(st===2||st===6)FMU.hiss(t,2500,.5,.08,.09);
   if(bar%4===3&&st===7)FMU.sq(t,ch[2]+24,e8*.9,.02)}},
 wa:{name:'Wa (Japanese)',bpm:76,lp:2400,wet:.3,vol:.6,vinyl:0,scale:[57,60,62,64,67,69,72,74,76],prog:[[45,52,57],[45,52,57],[43,50,55],[45,52,57]],
  play(t,st,bar,ch,e8,spb){if(st===0){FMU.pad(t,ch[0],spb*4.4,.04);FMU.pad(t,ch[1],spb*4.4,.03)}
   if(st===0&&bar%2===0)FMU.kick(t,.5,1);if(st===6&&bar%2)FMU.kick(t,.25,1);
   if(Math.random()<(st%2?.28:.5)){const s=this.scale;FMU.pluck(t,FMU.rnd(s),.05,1.4)}
   if(st===0&&bar%4===2)FMU.flute(t+.1,FMU.rnd([69,72,74,76]),spb*3.2,.035)}}};
FMU.cur=()=>FMU.ST[FMU.style]||FMU.ST.lofi;
FMU.sched=function(){const c=FMU.ctx;if(!c)return;const S_=FMU.cur(),spb=60/S_.bpm,e8=spb/2;
 if(!FMU.hold)while(FMU.next<c.currentTime+.35){const t=FMU.next,st=FMU.step%8,bar=FMU.bar,ch=S_.prog[bar%S_.prog.length];
  try{S_.play(t,st,bar,ch,e8,spb)}catch(e){}
  FMU.next+=e8;FMU.step++;if(FMU.step%8===0)FMU.bar++}
 /* the voice comes first: music dips while a line is read */
 let sp=FMU.vox;try{sp=sp||speechSynthesis.speaking}catch(_){}const tgt=FMU.hold?0:(sp?.35:1)*S_.vol;if(Math.abs(FMU.duck-tgt)>.01){FMU.duck=tgt;FMU.master.gain.setTargetAtTime(tgt,c.currentTime,FMU.hold?.08:.25)}};
FMU.apply=function(){const c=FMU.ctx;if(!c)return;const S_=FMU.cur();FMU.lp.frequency.setTargetAtTime(S_.lp,c.currentTime,.05);FMU.wet.gain.setTargetAtTime(S_.wet,c.currentTime,.05);FMU.vinyl.gain.setTargetAtTime(S_.vinyl,c.currentTime,.05)};
/* change style with a short fade; the new one starts on a fresh bar */
FMU.setStyle=function(name){if(!FMU.ST[name]||name===FMU.style&&!FMU.hold)return;FMU.style=name;const c=FMU.ctx;if(!c||!FMU.on){FMU.step=0;FMU.bar=0;return}
 FMU.hold=true;FMU.sched();clearTimeout(FMU.sw);FMU.sw=setTimeout(()=>{FMU.hold=false;FMU.apply();FMU.next=c.currentTime+.08;FMU.step=0;FMU.bar=0;FMU.duck=-1;FMU.sched()},420)};
FMU.start=function(){if(!fdMu()||!document.body.classList.contains('fdv'))return;if(!FMU.init())return;const c=FMU.ctx;if(c.state==='suspended')c.resume().catch(()=>{});
 if(FMU.on)return;FMU.on=true;FMU.hold=false;FMU.apply();FMU.next=c.currentTime+.1;FMU.step=0;FMU.duck=0;FMU.master.gain.cancelScheduledValues(c.currentTime);FMU.master.gain.setValueAtTime(0,c.currentTime);FMU.iv=setInterval(FMU.sched,90);FMU.sched()};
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
