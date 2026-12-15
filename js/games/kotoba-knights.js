/* Mizu Japanese · Kotoba Tower Defense */
/* ---------- Kotoba Tower Defense: side view battle. Your castle on the left, the oni fortress on the right ---------- */
const TDU=[
 {id:'yari',k:'槍',n:'Spear',v:'Lính giáo',cost:60,cd:2.5,hp:16,atk:3,rng:80,spd:90,rate:.9,sz:1},
 {id:'sam',k:'侍',n:'Samurai',v:'Samurai',cost:140,cd:6,hp:34,atk:7,rng:80,spd:74,rate:1,sz:1.1},
 {id:'yumi',k:'弓',n:'Archer',v:'Cung thủ',cost:170,cd:7,hp:12,atk:5,rng:300,spd:62,rate:1.7,sz:1},
 {id:'sumo',k:'力',n:'Sumo',v:'Lực sĩ',cost:260,cd:14,hp:100,atk:6,rng:85,spd:46,rate:1.3,sz:1.35,kb:70}];
const TDE={imp:{n:'小鬼',hp:10,atk:2,rng:70,spd:62,rate:1,pts:5,sz:.95},wisp:{n:'鬼火',hp:6,atk:2,rng:65,spd:115,rate:.8,pts:6,sz:.95},
 ogre:{n:'赤鬼',hp:60,atk:7,rng:90,spd:38,rate:1.5,pts:40,sz:1.45,kb:55},boss:{n:'大鬼',hp:200,atk:9,rng:105,spd:30,rate:1.6,pts:150,sz:2.05,kb:80,aoe:1}};
const TD={sc:null,cam:null,al:[],en:[],fx:[],ar:[],q:null,qWait:0,shake:0,t:0};
GX.td.G=TD;
TD.mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
TD.setup=function(){if(TD.sc||!window.THREE)return;TD.sc=new THREE.Scene();TD.sc.userData.dressed=1;TD.cam=new THREE.PerspectiveCamera(50,.56,.1,10);
 const st=$('#gstage');if(!st)return;let cv=$('#gtdcv');if(!cv){cv=document.createElement('canvas');cv.id='gtdcv';cv.className='gtdcv';cv.setAttribute('aria-hidden','true');const g=$('#gcv');if(g)g.after(cv);else st.prepend(cv)}TD.cv=cv;
 let bar=$('#gtd');if(!bar){bar=document.createElement('div');bar.id='gtd';bar.className='gtd';bar.hidden=true;
  bar.innerHTML=`<div class="gtdki"><span class="jp">気</span><i><b></b></i><em>0</em><button type="button" class="tdx" data-tdx="ls" aria-pressed="true" title="Listening questions on or off"><b class="jp">耳</b>Listen</button><button type="button" class="tdx" data-tdx="au" aria-pressed="false" title="Auto-play: Claude commands your army"><b class="jp">自</b>Auto</button></div><div class="gtdu">${TDU.map((u,i)=>`<button type="button" data-tdu="${i}" aria-label="${u.n}, ${u.cost} ki"><i class="cdw"></i><b class="jp">${u.k}</b><small>${u.n}</small><em>${u.cost}</em></button>`).join('')}<button type="button" data-tdu="c" class="cn" aria-label="Castle cannon"><i class="cdw"></i><b class="jp">砲</b><small>Cannon</small><em>0%</em></button></div>`;
  const go=e=>{const x=e.target.closest('[data-tdx]');if(x){e.preventDefault();e.stopPropagation();TD.tog(x.dataset.tdx);return}const b=e.target.closest('[data-tdu]');if(!b)return;e.preventDefault();e.stopPropagation();const v=b.dataset.tdu;TD.buy(v==='c'?'c':+v)};
  bar.addEventListener('pointerdown',go);bar.addEventListener('click',e=>{e.stopPropagation();if(e.detail===0)go(e)});
  const ans=$('#gans');if(ans)ans.after(bar);else st.appendChild(bar)}TD.bar=bar};
TD.lane=()=>Math.round((Math.random()-.5)*14);
TD.start=function(){TD.setup();const k=GM.stg||1;
 Object.assign(TD,{al:[],en:[],fx:[],ar:[],q:null,qWait:.5,shake:0,ki:100,cn:0,cnSaid:0,cdl:TDU.map(()=>0),cmax:150,fmax:320+120*(k-1),spT:2.4,spn:0,boss:0,broke:0,lost:0,kills:0,hs:1.12+.16*(k-1),as:1.08+.09*(k-1),gold:0,uiT:0,hitT:0,bkT:0,waveT:20,wave:0,aiT:1,aiMsg:'',flash:0,qT:0});
 TD.cHP=TD.cmax;TD.fHP=TD.fmax;$('#gprompt').hidden=true;if(TD.bar)TD.bar.hidden=false;TD.ui(1)};
TD.end=function(){gExtrasOff();TD.q=null;TD.al=[];TD.en=[];TD.ar=[];TD.fx=[];if(TD.bar)TD.bar.hidden=true};
TD.ask=function(){const q=TD.makeQ();TD.q=q;TD.qT=TD.t;const pr=$('#gprompt');pr.hidden=false;pr.className='gprompt'+(q.ear?' ear':'');$('#gplab').textContent=q.lab;const pt=$('#gpt');pt.textContent=q.pt;pt.className=q.big?'k jp':'';const ps=$('#gps');if(q.ear){ps.innerHTML='<button type="button" class="tdrep" data-tdrep>Play again</button>';const b=ps.querySelector('[data-tdrep]');const f=e=>{e.preventDefault();e.stopPropagation();say(q.say)};b.addEventListener('pointerdown',f);b.addEventListener('click',e=>e.stopPropagation());setTimeout(()=>{if(TD.q===q)say(q.say)},250)}else ps.textContent=q.sub||'';gAnsShow(q,[0,1,2])};
TD.pick=function(l){const q=TD.q;if(!q||GM.state!=='play')return;const oi=(GM.ansOrder||[0,1,2])[l],ok=oi===q.a,pr=$('#gprompt');TD.q=null;gAnsMark(q,oi);
 if(ok){GM.combo++;GM.correct++;GM.coinN++;GM.score+=10+5*Math.min(GM.combo-1,10)+(q.ear?5:0);GM.level=gLv0()+Math.floor(GM.correct/5);pr.className='gprompt good';sGood();
  const fast=TD.t-TD.qT<3.5,g=50+10*Math.min(GM.combo-1,6)+(fast?10:0);TD.ki+=g;TD.cn=Math.min(1,TD.cn+.25);TD.pop(60,96,'+'+g+' 気'+(fast?' fast!':''),'#ffd86a',1);TD.burst(0,110,8,'#ffd86a');
  if(TD.cn>=1&&!TD.cnSaid){TD.cnSaid=1;setTimeout(()=>gToast('Cannon ready! Tap 砲'),500)}
  if(GM.combo>0&&GM.combo%5===0){const b=40+8*GM.combo;TD.ki+=b;TD.fx.push({k:'aura',t:0,life:1.2});gToast(`Combo ${GM.combo}! +${b} bonus ki`+(GM.combo===5?', and new units come out golden':''))}
  TD.qWait=.45;if(!q.ear)setTimeout(()=>say(q.say),150)}
 else{GM.combo=gKeep();GM.wrong++;pr.className='gprompt bad';gReveal(false,q);sBad();TD.shake=.35;TD.flash=.35;TD.flashC='230,50,60';
  const lost=Math.max(40,Math.round(TD.ki*.3));TD.ki=Math.max(0,TD.ki-lost);TD.cn=Math.max(0,TD.cn-.34);TD.cnSaid=0;TD.cdl=TD.cdl.map((c,i)=>Math.min(TDU[i].cd,c+2));
  TD.pop(60,96,'−'+lost+' 気','#ff7a7a',1);
  if(!GM.missed.some(m=>m.show===q.show))GM.missed.push({show:q.show,say:q.say});GM.retry.push(q.item);
  const k=GM.stg||1,rush=['imp','imp'];if(k>=2)rush.push('wisp');if(k>=4)rush.push('ogre');TD.fx.push({k:'gate',x:1000,t:0,life:.9});rush.forEach((ty,i)=>setTimeout(()=>{if(GM.state==='play')TD.spawn(ty)},150+i*380));
  TD.hitC(6);gToast(`Wrong! You lose ${lost} ki, the cannon drains, and ${rush.length} oni rush out`);TD.qWait=2.6;setTimeout(()=>say(q.say),300)}
 gHud();TD.ui(1)};
/* ---------- questions: many kinds, plus listening ---------- */
TD.KD=[...kanaOf(DAK,0)],TD.KDK=[...kanaOf(DAK,1)];
TD.pick2=function(pool,w,key,extra){const out=[],seen=new Set([key(w)]);for(const x of shuffle(pool)){if(out.length>=2)break;const v=key(x);if(!v||seen.has(v)||x===w||(extra&&!extra(x)))continue;seen.add(v);out.push(x)}return out.length===2?out:null};
TD.canEar=()=>S.tdListen!==false&&typeof canSay!=='undefined'&&canSay;
TD.makeQ=function(){const ear=TD.canEar();
 if(GM.mode==='kana'){const all=HB.concat(KB);let x=GM.retry.length&&Math.random()<.35?GM.retry.shift():null;if(!x||!x.r)x=rand(all);const same=HB.includes(x)?HB:KB;
  const ty=rand(ear?['k2r','k2r','r2k','ear']:['k2r','k2r','r2k']);const ot=TD.pick2(ty==='k2r'?all:same,x,y=>ty==='k2r'?y.r:y.k,y=>y.r!==x.r);if(!ot)return gQuestion();const opts=shuffle([x,...ot]);
  const base={say:x.k,show:`${x.k} = ${x.r}`,ans:{jp:x.k,sub:'',en:x.r},item:x,a:opts.indexOf(x)};
  if(ty==='k2r')return Object.assign(base,{lab:'Pick how this is read',pt:x.k,big:1,sub:'',opts:opts.map(o=>({m:o.r,s:''}))});
  if(ty==='r2k')return Object.assign(base,{lab:'Pick the kana for this sound',pt:x.r,big:0,sub:'',opts:opts.map(o=>({m:o.k,s:''}))});
  return Object.assign(base,{lab:'Listen, then pick the kana you hear',pt:'🔊',big:1,sub:'',ear:1,opts:opts.map(o=>({m:o.k,s:''}))})}
 const pool=gPool();if(pool.length<4)return gQuestion();let w=GM.retry.length&&Math.random()<.35?GM.retry.shift():null;if(!w||!w.e)w=rand(pool);
 const kn=x=>boardK(x),en=x=>shortE(x.e),jp=x=>x.j||kn(x);const mean=y=>!(shortE(y.e)===en(w)||head(y.e)===head(w.e));
 const main=GM.mode==='ej'?'ej':'je';const types=[main,main,main==='je'?'ej':'je','miss'];
 if(w.j&&pool.filter(x=>x.j).length>=3)types.push('read','kanji');if(ear)types.push('earE','earJ');
 const show=`${w.j?w.j+' · ':''}${kn(w)} = ${en(w)}`,base={say:clean(w.k),show,ans:{jp:jp(w),sub:w.j?kn(w):'',en:en(w)},item:w};
 for(let tries=0;tries<6;tries++){const ty=rand(types);let o=null;
  if(ty==='ej'||ty==='earE'){o=TD.pick2(pool,w,en,mean);if(o){const opts=shuffle([w,...o]);return Object.assign(base,ty==='ej'?{lab:'Pick what this means',pt:jp(w),big:1,sub:w.j?kn(w):''}:{lab:'Listen, then pick what it means',pt:'🔊',big:1,sub:'',ear:1},{opts:opts.map(x=>({m:en(x),s:''})),a:opts.indexOf(w)})}}
  else if(ty==='je'){o=TD.pick2(pool,w,jp,mean);if(o){const opts=shuffle([w,...o]);return Object.assign(base,{lab:'Pick the word that means',pt:en(w),sub:'',opts:opts.map(x=>({m:jp(x),s:x.j?kn(x):''})),a:opts.indexOf(w)})}}
  else if(ty==='earJ'){o=TD.pick2(pool,w,kn);if(o){const opts=shuffle([w,...o]);return Object.assign(base,{lab:'Listen, then pick the word you hear',pt:'🔊',big:1,sub:'',ear:1,opts:opts.map(x=>({m:kn(x),s:''})),a:opts.indexOf(w)})}}
  else if(ty==='read'&&w.j){o=TD.pick2(pool,w,kn);if(o){const opts=shuffle([w,...o]);return Object.assign(base,{lab:'Pick how this word is read',pt:w.j,big:1,sub:'',opts:opts.map(x=>({m:kn(x),s:''})),a:opts.indexOf(w)})}}
  else if(ty==='kanji'&&w.j){o=TD.pick2(pool.filter(x=>x.j),w,x=>x.j);if(o){const opts=shuffle([w,...o]);return Object.assign(base,{lab:'Pick the kanji for this word',pt:kn(w),big:1,sub:en(w),opts:opts.map(x=>({m:x.j,s:''})),a:opts.indexOf(w)})}}
  else if(ty==='miss'){const k=[...kn(w)],ok=i=>/[あ-んア-ン]/.test(k[i])&&!/[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]/.test(k[i]);const idx=k.map((c,i)=>i).filter(ok);
   if(k.length>=2&&k.length<=9&&idx.length){const i=rand(idx),c=k[i],kata=/[ア-ン]/.test(c),cp=(kata?KB.concat(TD.KDK):HB.concat(TD.KD)).map(y=>y.k);const ot=shuffle(cp.filter(y=>y!==c)).slice(0,2);const opts=shuffle([c,...ot]);const pt=k.map((ch,j)=>j===i?'＿':ch).join('');
    return Object.assign(base,{lab:'Fill in the missing kana',pt,big:1,sub:en(w),opts:opts.map(m=>({m,s:''})),a:opts.indexOf(c)})}}}
 return gQuestion()};
TD.tog=function(k){if(k==='au'){S.tdAuto=!S.tdAuto;TD.aiMsg='';TD.aiT=.2;gToast(S.tdAuto?'Auto on: your army plays itself. You still answer the words':'Auto off: you send out the army')}
 else{S.tdListen=S.tdListen===false;gToast(S.tdListen?'Listening questions on':'Listening questions off')}save();beep(660,.06,'triangle',.05);TD.ui(1)};
/* ---------- auto-play: a commander that reads the field and saves ki on purpose ---------- */
TD.ai=function(){if(TD.broke||TD.lost)return;
 const en=TD.en.filter(e=>e.st!=='die'&&e.st!=='idle'),al=TD.al.filter(a=>a.st!=='die');
 const cnt=id=>al.filter(a=>a.u.id===id).length,can=i=>TD.cdl[i]<=0&&TD.ki>=TDU[i].cost;
 const go=(i,why)=>{TD.aiMsg=why;TD.buy(i);return 1};
 const near=en.reduce((m,e)=>Math.min(m,e.x),1000),big=en.filter(e=>e.ty==='ogre'||e.boss);
 const melee=al.filter(a=>a.u.id!=='yumi'),eHP=en.reduce((v,e)=>v+e.hp,0),aHP=al.reduce((v,a)=>v+a.hp,0);
 const close=en.filter(e=>e.x<380);
 if(TD.cn>=1&&(close.length>=3||close.some(e=>e.boss||e.ty==='ogre')||near<170)){TD.aiMsg='Cannon: oni at the gate';TD.fire();return}
 const guard=melee.some(a=>a.x>=near-240&&a.x<=near+30);
 if(near<320&&!guard){if(big.some(e=>e.x<420)&&can(3))return go(3,'Sumo to stop the big oni');if(can(1))return go(1,'Samurai to guard the gate');if(can(0))return go(0,'Spear to hold the gate');TD.aiMsg='Gate in danger, waiting for ki';return}
 if(big.length&&cnt('sumo')<big.length){if(can(3))return go(3,'Sumo for the '+(big.some(e=>e.boss)?'Great Oni':'red oni'));if(TD.cdl[3]<=0){TD.aiMsg='Saving ki for Sumo';return}}
 if(!TD.boss&&TD.fHP<TD.fmax*.62&&cnt('sumo')<1&&TD.ki<300){TD.aiMsg='Saving ki for the Great Oni';return}
 if(al.length>=16){TD.aiMsg='Army is full, saving ki';return}
 if(melee.length>=1&&cnt('yumi')<Math.ceil(melee.length/2)&&can(2))return go(2,'Archer behind the front line');
 if(melee.length<2||(en.length&&aHP<eHP*1.3)){if(can(1))return go(1,'Samurai to hold the line');if(!melee.length&&en.length&&can(0))return go(0,'Spear to screen');TD.aiMsg='Saving for a samurai';return}
 if(TD.ki>=420){if(can(1))return go(1,'Big push: samurai');if(can(2))return go(2,'Big push: archer');if(can(3))return go(3,'Big push: sumo')}
 TD.aiMsg=en.length?'Holding ki in reserve':'Saving up for a big push'};
TD.buy=function(i){if(GM.state!=='play'||TD.broke||TD.lost)return;if(i==='c')return TD.fire();const u=TDU[i];if(!u)return;
 if(TD.cdl[i]>0){beep(200,.06,'square',.03);return}if(TD.ki<u.cost){if(!S.tdAuto)gToast(`${u.n} needs ${u.cost} ki. Answer words to get more`);beep(200,.08,'square',.04);return}
 TD.ki-=u.cost;TD.cdl[i]=u.cd;const gd=GM.combo>=5?1.4:1;TD.al.push({u,x:0,dy:TD.lane(),hp:u.hp*gd,max:u.hp*gd,atk:u.atk*gd,gold:gd>1,cd:.25,st:'walk',t:0,a:0,ph:Math.random()*6,fl:0});
 TD.fx.push({k:'ring',x:0,t:0,c:gd>1?'#ffd86a':'#9fe8ff'});for(let j=0;j<8;j++)TD.fx.push({k:'sp',x:10,h:20+Math.random()*30,vx:(Math.random()-.2)*90,vh:60+Math.random()*80,t:0,life:.6,c:gd>1?'#ffd86a':'#ffffff'});
 beep(392,.1,'triangle',.08);setTimeout(()=>beep(587,.12,'triangle',.08),80);TD.ui(1)};
TD.fire=function(){if(TD.cn<1){gToast('Answer 4 words to charge the cannon');beep(200,.08,'square',.04);return}
 TD.cn=0;TD.cnSaid=0;TD.fx.push({k:'cn',x:0,t:0,hit:new Set()});TD.fx.push({k:'boom',x:20,t:0,life:.5});TD.flash=Math.max(TD.flash,.25);TD.shake=.45;beep(90,.5,'sawtooth',.12,.3);TD.ui(1)};
TD.spawn=function(ty){if(TD.en.length>=32||TD.broke)return;const b=TDE[ty],hs=TD.hs*(ty==='boss'?1+.08*((GM.stg||1)-1):1);
 TD.en.push({ty,b,x:1000,dy:TD.lane(),hp:b.hp*hs,max:b.hp*hs,atk:b.atk*TD.as,cd:.6,st:'walk',t:0,a:0,ph:Math.random()*6,fl:0,boss:ty==='boss'});
 TD.fx.push({k:'ring',x:1000,t:0,c:'#d77cff'})};
TD.pop=function(x,h,txt,c,big){TD.fx.push({k:'num',x,h,txt,c,t:0,life:big?1.1:.75,big})};
TD.burst=function(x,h,n,c){for(let j=0;j<n;j++)TD.fx.push({k:'sp',x,h,vx:(Math.random()-.5)*160,vh:40+Math.random()*120,t:0,life:.45+Math.random()*.25,c})};
TD.hit=function(e,d,kb,arw){if(e.st==='die')return;e.hp-=d;e.fl=.12;TD.burst(e.x,22*e.b.sz,4,'#fff3a0');if(!arw)TD.fx.push({k:'sl',x:e.x-6,h:26*e.b.sz,t:0,life:.22,r:(Math.random()-.5)*1.4,z:e.b.sz});TD.pop(e.x,46*e.b.sz,String(Math.round(d)),'#ffffff');if(kb)e.x=Math.min(1000,e.x+kb);
 if(e.hp<=0){e.st='die';e.t=0;GM.score+=e.b.pts;TD.kills++;TD.ki+=e.boss?60:e.ty==='ogre'?20:6;for(let j=0;j<5;j++)TD.fx.push({k:'pf',x:e.x+(Math.random()-.5)*30,h:(10+Math.random()*30)*e.b.sz,t:0,life:.6+Math.random()*.3,r:(6+Math.random()*8)*e.b.sz});TD.pop(e.x,60*e.b.sz,'+'+e.b.pts,'#ffd86a');sCoin();
  if(e.ty==='ogre'||e.boss){TD.shake=.35;TD.burst(e.x,30,18,'#ff9a5a');TD.flash=Math.max(TD.flash,e.boss?.5:.2);gToast(e.boss?'Great Oni defeated! 大鬼を倒した':'Red oni down! 赤鬼 +'+e.b.pts)}gHud()}};
TD.hitA=function(a,d,kb){if(a.st==='die')return;a.hp-=d;a.fl=.12;TD.burst(a.x,22*a.u.sz,3,'#ffd0d0');if(kb)a.x=Math.max(0,a.x-kb);if(a.hp<=0){a.st='die';a.t=0;beep(180,.15,'triangle',.05,.5)}};
TD.hitF=function(d){if(TD.broke)return;TD.fHP=Math.max(0,TD.fHP-d);TD.ff=.15;TD.burst(1000,40+Math.random()*60,3,'#e8b0ff');TD.pop(1000,90+Math.random()*30,String(Math.round(d)),'#ffffff');
 if(!TD.boss&&TD.fHP<=TD.fmax*.5){TD.boss=1;TD.shake=.6;gToast('The fortress shakes… the Great Oni comes out! 大鬼');beep(110,.6,'sawtooth',.1,.6);TD.spawn('boss');[700,1300,1900].forEach(ms=>setTimeout(()=>{if(GM.state==='play')TD.spawn('imp')},ms))}
 if(TD.fHP<=0){TD.broke=1;TD.bkT=0;TD.shake=.9;GM.score+=200;for(const e of TD.en)if(e.st!=='die'){e.st='die';e.t=0}TD.burst(1000,60,40,'#ffd86a');TD.burst(1000,100,30,'#d77cff');beep(80,.8,'sawtooth',.12,.4);setTimeout(()=>sGood(),300)}
 gHud()};
TD.hitC=function(d){if(TD.lost||TD.broke)return;if(gHit(1)===0)return;TD.cHP=Math.max(0,TD.cHP-d);TD.cf=.15;TD.burst(0,40+Math.random()*50,3,'#ffd0d0');
 const mh=gMaxH();GM.hearts=Math.max(0,Math.ceil(TD.cHP/TD.cmax*mh));if(TD.t-TD.hitT>.8){TD.hitT=TD.t;sBad();gFlash();if(navigator.vibrate)try{navigator.vibrate(80)}catch(_){}}
 if(TD.cHP<=0){TD.lost=1;GM.hearts=0;TD.shake=.8;gToast('The castle has fallen… 落城');gHud();setTimeout(gOver,1000)}else gHud()};
TD.ui=function(force){const b=TD.bar;if(!b||(!force&&TD.t-TD.uiT<.1))return;TD.uiT=TD.t;const ki=Math.floor(TD.ki||0);
 const f=b.querySelector('.gtdki i b');if(f)f.style.width=Math.min(100,100*ki/260)+'%';const em=b.querySelector('.gtdki em');if(em)em.textContent=String(ki);b.querySelectorAll('[data-tdx]').forEach(x=>{const on=x.dataset.tdx==='au'?!!S.tdAuto:S.tdListen!==false;x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on))});
 b.querySelectorAll('[data-tdu]').forEach(x=>{const v=x.dataset.tdu;if(v==='c'){x.classList.toggle('rdy',TD.cn>=1);x.querySelector('em').textContent=Math.round(TD.cn*100)+'%';x.style.setProperty('--cd',(1-TD.cn).toFixed(2));return}
  const i=+v,u=TDU[i],cd=TD.cdl[i]||0;x.classList.toggle('no',TD.ki<u.cost||cd>0);x.style.setProperty('--cd',(cd/u.cd).toFixed(2))})};
TD.step=function(dt,t){if(GM.state==='pause')dt=0;const play=GM.state==='play';TD.t+=dt;
 if(TD.bar&&TD.bar.hidden===play)TD.bar.hidden=!play;
 if(play){
  if(!TD.q&&!TD.broke&&!TD.lost){TD.qWait-=dt;if(TD.qWait<=0)TD.ask()}
  if(!TD.broke&&!TD.lost){TD.ki+=5*dt;TD.cdl=TD.cdl.map(c=>Math.max(0,c-dt));
   TD.spT-=dt;if(TD.spT<=0){TD.spn++;const k=GM.stg||1,half=TD.fHP<TD.fmax*.5;let ty='imp';if(Math.random()<.16+.03*k)ty='wisp';if((k>=2&&TD.spn%6===0)||(half&&TD.spn%4===0)||(k===1&&TD.spn%9===0))ty='ogre';TD.spawn(ty);if(k>=5&&Math.random()<.25)setTimeout(()=>{if(GM.state==='play')TD.spawn('imp')},400);
    TD.spT=Math.max(1.25,3.1-.16*k)*(half?.72:1)*(.75+Math.random()*.5)}
   TD.waveT-=dt;if(TD.waveT<=0){TD.wave++;const k=GM.stg||1,n=3+Math.min(4,k);TD.waveT=Math.max(14,24-k);TD.fx.push({k:'gate',x:1000,t:0,life:.9});gToast(`Wave ${TD.wave}! ${n} oni charge out 鬼の群れ`);beep(130,.4,'sawtooth',.08,.7);for(let i=0;i<n;i++)setTimeout(()=>{if(GM.state==='play')TD.spawn(i===n-1&&k>=3?'ogre':Math.random()<.35?'wisp':'imp')},i*420)}
   if(S.tdAuto){TD.aiT-=dt;if(TD.aiT<=0){TD.aiT=.35;TD.ai()}}}
  else TD.bkT+=dt;
  TD.ui()}
 else if(!TD.al.length&&!TD.en.length)TD.idle();
 if(dt>0){TD.sim(dt,play);TD.flash=Math.max(0,(TD.flash||0)-dt);TD.cf=Math.max(0,(TD.cf||0)-dt);TD.ff=Math.max(0,(TD.ff||0)-dt);TD.shake=Math.max(0,TD.shake-dt)}
 TD.draw(t)};
TD.idle=function(){TD.cHP=TD.cmax=100;TD.fHP=TD.fmax=300;TD.broke=0;TD.lost=0;TD.cn=0;
 [[0,170],[1,250],[3,110]].forEach(([i,x])=>TD.al.push({u:TDU[i],x,dy:TD.lane(),hp:1,max:1,atk:0,cd:9,st:'idle',t:0,a:0,ph:Math.random()*6,fl:0}));
 [['imp',800],['ogre',880],['wisp',740]].forEach(([ty,x])=>TD.en.push({ty,b:TDE[ty],x,dy:TD.lane(),hp:1,max:1,atk:0,cd:9,st:'idle',t:0,a:0,ph:Math.random()*6,fl:0}))};
TD.sim=function(dt,play){
 for(const a of TD.al){a.t+=dt;a.fl=Math.max(0,a.fl-dt);a.a=Math.max(0,a.a-dt*3);if(a.st==='die'||a.st==='idle'||!play)continue;
  let tg=null,best=1e9;for(const e of TD.en){if(e.st==='die'||e.st==='idle')continue;const d=e.x-a.x;if(d>=-40&&d<=a.u.rng&&d<best){best=d;tg=e}}
  const atF=!tg&&!TD.broke&&1000-a.x<=a.u.rng;
  if(tg||atF){a.st='atk';a.cd-=dt;if(a.cd<=0){a.cd=a.u.rate;a.a=1;
   if(a.u.id==='yumi'){TD.ar.push({x0:a.x+10,tg,f:atF,x1:tg?tg.x:1000,t:0,dur:.45,d:a.atk,c:a.gold});beep(900,.04,'triangle',.03,.6)}
   else if(tg)TD.hit(tg,a.atk,a.u.kb);else TD.hitF(a.atk);if(a.u.id!=='yumi')beep(1100+Math.random()*300,.03,'square',.02,.5)}}
  else{a.st='walk';a.x=Math.min(1000-20,a.x+a.u.spd*dt)}}
 for(const e of TD.en){e.t+=dt;e.fl=Math.max(0,e.fl-dt);e.a=Math.max(0,e.a-dt*3);if(e.st==='die'||e.st==='idle'||!play)continue;
  let tg=null,best=1e9;for(const a of TD.al){if(a.st==='die'||a.st==='idle')continue;const d=e.x-a.x;if(d>=-40&&d<=e.b.rng&&d<best){best=d;tg=a}}
  const atC=!tg&&!TD.lost&&e.x<=e.b.rng;
  if(tg||atC){e.st='atk';e.cd-=dt;if(e.cd<=0){e.cd=e.b.rate;e.a=1;if(atC)TD.hitC(e.atk);else if(e.b.aoe){for(const a of TD.al)if(a.st!=='die'&&e.x-a.x>=-40&&e.x-a.x<=e.b.rng)TD.hitA(a,e.atk,e.b.kb)}else TD.hitA(tg,e.atk,e.b.kb);if(e.b.sz>1.3)TD.shake=Math.max(TD.shake,.15)}}
  else{e.st='walk';e.x=Math.max(10,e.x-e.b.spd*dt)}}
 for(const r of TD.ar){r.t+=dt;if(r.tg&&r.tg.st!=='die')r.x1=r.tg.x;if(r.t>=r.dur&&!r.done){r.done=1;if(r.f)TD.hitF(r.d);else if(r.tg&&r.tg.st!=='die')TD.hit(r.tg,r.d,0,1)}}
 TD.ar=TD.ar.filter(r=>!r.done);
 for(const f of TD.fx){f.t+=dt;if(f.k==='pf'){f.h+=24*dt}if(f.k==='sp'){f.x+=f.vx*dt;f.h+=f.vh*dt;f.vh-=260*dt}else if(f.k==='cn'){f.x+=950*dt;if(Math.random()<.7)TD.fx.push({k:'sp',x:f.x-10,h:10+Math.random()*50,vx:-60,vh:20+Math.random()*40,t:0,life:.4,c:'#ffd86a'});for(const e of TD.en)if(e.st!=='die'&&!f.hit.has(e)&&e.x<=f.x){f.hit.add(e);TD.hit(e,(30+8*(GM.stg||1))*(e.boss?.5:1),e.boss?40:120)}}}
 TD.fx=TD.fx.filter(f=>f.k==='cn'?f.x<720:f.k==='ring'?f.t<.7:f.t<(f.life||1));
 TD.al=TD.al.filter(a=>!(a.st==='die'&&a.t>.7));TD.en=TD.en.filter(e=>!(e.st==='die'&&e.t>.6))};
/* ---------- drawing ---------- */
TD.size=function(){const cv=TD.cv,st=$('#gstage');if(!cv||!st)return null;const W=st.clientWidth||390,H=st.clientHeight||700,dpr=Math.min(2,window.devicePixelRatio||1);
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}return {W,H,dpr}};
TD.draw=function(t){const cv=TD.cv;if(!cv)return;cv.hidden=false;const z=TD.size();if(!z)return;const x=cv.getContext('2d');if(!x||!x.setTransform)return;x.setTransform(z.dpr,0,0,z.dpr,0,0);TD.paint(x,z.W,z.H,t)};
TD.geo=function(W,H){const gy=Math.round(150+(H-310)*.72),s=Math.max(.72,Math.min(1.45,W/335,(gy-150)/200)),x0=58*s,x1=W-58*s;return {s,gy,x0,x1,X:v=>x0+v/1000*(x1-x0)}};
TD.paint=function(x,W,H,t){const G=TD.geo(W,H),{s,gy}=G;x.save();if(TD.shake>0)x.translate((Math.random()-.5)*TD.shake*14,(Math.random()-.5)*TD.shake*10);
 x.drawImage(TD.bgc(W,H,G),0,0,W,H);TD.sky(x,W,G,t);
 if(GM.state==='play'&&GM.combo>=5&&!TD.lost){const cx=G.x0-30*s,cy=gy-60*s,r=(78+Math.sin(t*4)*6)*s;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,216,106,.45)');g.addColorStop(1,'rgba(255,216,106,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore()}
 TD.drawCastle(x,G,t);TD.drawFort(x,G,t);
 const list=[...TD.al.map(a=>({a,e:0,y:a.dy})),...TD.en.map(e=>({a:e,e:1,y:e.dy}))].sort((p,q)=>p.y-q.y);
 for(const it of list)TD.drawUnit(x,G,it.a,it.e,t);
 for(const r of TD.ar){const p=Math.min(1,r.t/r.dur),X0=G.X(r.x0),X1=G.X(r.x1),px=X0+(X1-X0)*p,py=gy-26*s-Math.sin(p*Math.PI)*46*s,ang=Math.atan2(-Math.cos(p*Math.PI)*46*s*Math.PI,(X1-X0)||1);
  x.save();x.translate(px,py);x.rotate(ang);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3*s;x.beginPath();x.moveTo(-24*s,0);x.lineTo(-9*s,0);x.stroke();x.strokeStyle=r.c?'#c98a14':'#6b4a33';x.lineWidth=2*s;x.beginPath();x.moveTo(-9*s,0);x.lineTo(7*s,0);x.stroke();x.fillStyle='#e8eef5';x.beginPath();x.moveTo(10*s,0);x.lineTo(5*s,-3*s);x.lineTo(5*s,3*s);x.fill();x.restore()}
 for(const f of TD.fx){const fx=G.X(f.x);
  if(f.k==='sp'){const a=1-f.t/(f.life||1);x.globalAlpha=Math.max(0,a);x.fillStyle=f.c;x.beginPath();x.arc(fx,gy-f.h*s,2.6*s,0,7);x.fill();x.globalAlpha=1}
  else if(f.k==='ring'){const p=f.t/.7;x.globalAlpha=1-p;x.strokeStyle=f.c;x.lineWidth=3*s;x.beginPath();x.ellipse(fx,gy-2,(10+34*p)*s,(4+10*p)*s,0,0,7);x.stroke();x.fillStyle=f.c;x.globalAlpha=.25*(1-p);x.fillRect(fx-8*s,gy-90*s,16*s,90*s);x.globalAlpha=1}
  else if(f.k==='num'){const p=f.t/f.life;x.globalAlpha=Math.min(1,2-2*p);x.font=`900 ${Math.round((f.big?17:13)*s)}px "Nunito","Noto Sans JP",sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#1d1633';const yy=gy-(f.h+30*p)*s;x.strokeText(f.txt,fx,yy);x.fillStyle=f.c;x.fillText(f.txt,fx,yy);x.globalAlpha=1}
  else if(f.k==='cn'){const g=x.createLinearGradient(fx-60*s,0,fx,0);g.addColorStop(0,'rgba(255,216,106,0)');g.addColorStop(1,'rgba(255,236,170,.85)');x.fillStyle=g;x.fillRect(fx-60*s,gy-70*s,60*s,72*s);x.fillStyle='#fff6d0';x.beginPath();x.ellipse(fx,gy-34*s,9*s,38*s,0,0,7);x.fill()}
  else if(f.k==='sl'){const p=f.t/f.life,R=(14+10*p)*s*f.z;x.save();x.translate(fx,gy-f.h*s);x.rotate(f.r);x.globalAlpha=1-p;x.strokeStyle='#ffffff';x.lineWidth=3.4*s*(1-p)+.6;x.beginPath();x.arc(0,0,R,-1.1,.6);x.stroke();x.strokeStyle='#ffe39a';x.lineWidth=1.4*s;x.beginPath();x.arc(0,0,R*.8,-.9,.4);x.stroke();x.restore()}
  else if(f.k==='pf'){const p=f.t/f.life;x.globalAlpha=.5*(1-p);x.fillStyle='#ece6f7';x.beginPath();x.arc(fx,gy-f.h*s,f.r*s*(1+p),0,7);x.fill();x.globalAlpha=1}
  else if(f.k==='boom'){const p=f.t/f.life,cx=G.x0+12*s,cy=gy-58*s,R=80*s*(.4+p);x.globalAlpha=1-p;const g=x.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.4,'rgba(255,200,90,.8)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle='#ffd86a';x.lineWidth=3*s;x.beginPath();x.ellipse(cx,gy-2,(20+200*p)*s,(6+24*p)*s,0,0,7);x.stroke();x.globalAlpha=1}
  else if(f.k==='gate'){const p=f.t/f.life,gx=G.x1+20*s,w=60*s*(1+p);x.globalAlpha=(1-p)*.85;const g=x.createLinearGradient(0,gy-210*s,0,gy);g.addColorStop(0,'rgba(215,124,255,0)');g.addColorStop(1,'rgba(215,124,255,.9)');x.fillStyle=g;x.fillRect(gx-w/2,gy-210*s,w,210*s);x.globalAlpha=1}
  else if(f.k==='aura'){const p=f.t/f.life,cx=G.x0-30*s;x.globalAlpha=1-p;x.strokeStyle='#ffd86a';x.lineWidth=4*s;x.beginPath();x.ellipse(cx,gy-60*s,(40+90*p)*s,(50+90*p)*s,0,0,7);x.stroke();x.globalAlpha=1}}
 /* auto-play shows what it is thinking */
 if(S.tdAuto&&GM.state==='play'&&TD.aiMsg&&!TD.broke&&!TD.lost){x.font='800 12px "Nunito","Noto Sans JP",sans-serif';const txt='自 Auto · '+TD.aiMsg,tw=(x.measureText(txt).width||120)+18,yy=gy-178*s;x.fillStyle='rgba(22,27,61,.82)';x.beginPath();if(x.roundRect)x.roundRect(W/2-tw/2,yy-15,tw,22,11);else x.rect(W/2-tw/2,yy-15,tw,22);x.fill();x.fillStyle='#ffd86a';x.textAlign='center';x.fillText(txt,W/2,yy+1)}
 /* low castle: red edges pulse */
 if(GM.state==='play'&&!TD.lost&&TD.cHP<TD.cmax*.35){const a=.18+.12*Math.sin(t*6);const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(200,30,40,0)');g.addColorStop(1,`rgba(200,30,40,${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(TD.flash>0){x.fillStyle=`rgba(${TD.flashC||'255,244,214'},${Math.min(.5,TD.flash)})`;x.fillRect(-20,-20,W+40,H+40)}else TD.flashC=null
 /* banners when the battle ends */
 if(TD.broke||TD.lost){const p=Math.min(1,(TD.broke?TD.bkT:1)*2);x.globalAlpha=p;x.fillStyle='rgba(22,27,61,.86)';const bw=Math.min(W-40,300),by=gy-190*s;x.fillRect(W/2-bw/2,by,bw,54);x.strokeStyle='#d9b25a';x.lineWidth=2;x.strokeRect(W/2-bw/2+3,by+3,bw-6,48);
  x.fillStyle=TD.broke?'#ffd86a':'#ffb0a8';x.textAlign='center';x.font='900 22px "Noto Sans JP",sans-serif';x.fillText(TD.broke?'勝利！ Victory':'落城 The castle fell',W/2,by+35);x.globalAlpha=1}
 x.restore()};
TD.PAL=[['#6fb0f2','#bfe2f8','#ffe9c9','#a7b9de',0],['#5f9fe6','#aed5f2','#ffd6a3','#9cb0d8',0],['#5566b8','#e3948a','#ffc98a','#8a7fb8',.08],['#33397f','#8a5fb8','#f39ab0','#6a5aa0',.16],['#121735','#2f3a6b','#b9845e','#3a3f6e',.28]];
TD.bgc=function(W,H,G){const k=GM.stg||1,pi=Math.min(4,Math.floor((k-1)/2)),P=TD.PAL[pi],key=W+'x'+H+'p'+pi;if(TD.bgk===key&&TD.bgI)return TD.bgI;const dpr=Math.min(2,window.devicePixelRatio||1);const c=TD.mkCv(Math.round(W*dpr),Math.round(H*dpr)),x=c.getContext('2d');x.scale(dpr,dpr);const {gy,s}=G;
 let g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,P[0]);g.addColorStop(.62,P[1]);g.addColorStop(1,P[2]);x.fillStyle=g;x.fillRect(0,0,W,gy);
 /* stars at dusk and night */
 if(pi>=3){x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<40;i++){const sy=((i*53)%100)/100*gy*.6;x.globalAlpha=.4+((i*7)%5)/8;x.fillRect((i*137)%W,sy,1.6,1.6)}x.globalAlpha=1}
 /* sun or moon with a soft glow */
 const sx=W*.72,sy=gy*(pi>=3?.22:.3),sr=26*s;g=x.createRadialGradient(sx,sy,sr*.6,sx,sy,sr*3);g.addColorStop(0,pi>=3?'rgba(230,235,255,.45)':'rgba(255,240,200,.6)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.beginPath();x.arc(sx,sy,sr*3,0,7);x.fill();
 x.fillStyle=pi>=3?'#f1f3ff':pi===2?'#ffd29a':'rgba(255,247,220,.98)';x.beginPath();x.arc(sx,sy,sr,0,7);x.fill();
 /* far mountains, one with snow */
 x.fillStyle=P[3];x.beginPath();x.moveTo(0,gy-70*s);x.lineTo(W*.2,gy-120*s);x.lineTo(W*.38,gy-80*s);x.lineTo(W*.55,gy-150*s);x.lineTo(W*.72,gy-90*s);x.lineTo(W*.9,gy-125*s);x.lineTo(W,gy-95*s);x.lineTo(W,gy);x.lineTo(0,gy);x.fill();
 x.fillStyle='#ffffff';x.beginPath();x.moveTo(W*.55,gy-150*s);x.lineTo(W*.505,gy-129*s);x.lineTo(W*.53,gy-133*s);x.lineTo(W*.55,gy-126*s);x.lineTo(W*.57,gy-133*s);x.lineTo(W*.595,gy-129*s);x.fill();
 /* mist band */
 g=x.createLinearGradient(0,gy-80*s,0,gy-30*s);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.35)');x.fillStyle=g;x.fillRect(0,gy-80*s,W,50*s);
 /* a pagoda on the far hill */
 const pg=(px,py,sc)=>{x.fillStyle='rgba(60,50,90,.55)';for(let i=0;i<4;i++){const w=(26-i*5)*sc,yy=py-i*13*sc;x.fillRect(px-w*.35,yy-9*sc,w*.7,9*sc);x.beginPath();x.moveTo(px-w*.6,yy-8*sc);x.quadraticCurveTo(px,yy-15*sc,px+w*.6,yy-8*sc);x.lineTo(px+w*.4,yy-13*sc);x.lineTo(px-w*.4,yy-13*sc);x.fill()}x.fillRect(px-.8*sc,py-66*sc,1.6*sc,14*sc)};
 x.fillStyle='#86b96a';x.beginPath();x.moveTo(0,gy-36*s);for(let i=0;i<=8;i++)x.quadraticCurveTo(W*(i+.5)/8,gy-(i%2?58:30)*s,W*(i+1)/8,gy-40*s);x.lineTo(W,gy);x.lineTo(0,gy);x.fill();
 pg(W*.31,gy-46*s,s);
 /* cherry trees along the back */
 for(let i=0;i<7;i++){const tx=W*(.12+i*.13)+((i*37)%11-5)*s,ty=gy-24*s;x.fillStyle='#6b4a33';x.fillRect(tx-2*s,ty-16*s,4*s,18*s);x.fillStyle=['#ffc4d6','#ffb0c8','#ffd9e4'][i%3];[[0,-24,11],[-9,-19,8],[9,-19,8],[4,-31,7]].forEach(([p,q,r])=>{x.beginPath();x.arc(tx+p*s,ty+q*s,r*s,0,7);x.fill()});x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(tx-3*s,ty-28*s,4*s,0,7);x.fill()}
 /* a torii gate in the middle of the field */
 const tx=W*.5,ty=gy-6*s;x.fillStyle='#c8352a';x.fillRect(tx-17*s,ty-40*s,4*s,40*s);x.fillRect(tx+13*s,ty-40*s,4*s,40*s);x.fillRect(tx-20*s,ty-33*s,40*s,3.5*s);x.fillStyle='#2b2238';x.beginPath();x.moveTo(tx-26*s,ty-41*s);x.quadraticCurveTo(tx,ty-45*s,tx+26*s,ty-41*s);x.lineTo(tx+24*s,ty-46*s);x.quadraticCurveTo(tx,ty-50*s,tx-24*s,ty-46*s);x.fill();
 /* the ground and the road */
 g=x.createLinearGradient(0,gy-14*s,0,H);g.addColorStop(0,'#8cc865');g.addColorStop(.1,'#7ab654');g.addColorStop(1,'#3f6b30');x.fillStyle=g;x.fillRect(0,gy-14*s,W,H-gy+14*s);
 x.fillStyle='#e2d3a8';x.fillRect(0,gy-9*s,W,16*s);x.fillStyle='#c9b483';for(let i=0;i<W;i+=26*s)x.fillRect(i,gy+5*s,14*s,2*s);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,gy+7*s,W,3*s);
 /* stone lanterns by the road */
 [.22,.78].forEach(f=>{const lx=W*f,ly=gy-8*s;x.fillStyle='#8f8a80';x.fillRect(lx-2.5*s,ly-16*s,5*s,16*s);x.fillRect(lx-6*s,ly-24*s,12*s,8*s);x.beginPath();x.moveTo(lx-8*s,ly-24*s);x.lineTo(lx,ly-31*s);x.lineTo(lx+8*s,ly-24*s);x.fill();x.fillStyle='#ffd86a';x.fillRect(lx-3*s,ly-22*s,6*s,4*s)});
 /* front meadow: stones, grass tufts and flowers */
 for(let i=0;i<26;i++){const fx=(i*73+17)%100/100*W,fy=gy+20*s+((i*41)%100)/100*(H-gy-24*s);if(i%5===0){x.fillStyle='rgba(120,120,110,.8)';x.beginPath();x.ellipse(fx,fy,7*s,4*s,0,0,7);x.fill()}else if(i%3===0){x.fillStyle=['#ffd1dc','#fff6b0','#ffffff'][i%3];[[0,0],[3,1],[-3,1],[0,3]].forEach(([p,q])=>{x.beginPath();x.arc(fx+p*s,fy+q*s,1.8*s,0,7);x.fill()})}else{x.strokeStyle='rgba(40,80,30,.55)';x.lineWidth=1.3;x.beginPath();x.moveTo(fx-3*s,fy);x.lineTo(fx-4*s,fy-6*s);x.moveTo(fx,fy);x.lineTo(fx,fy-8*s);x.moveTo(fx+3*s,fy);x.lineTo(fx+4*s,fy-6*s);x.stroke()}}
 /* evening light over everything */
 if(P[4]){x.fillStyle=`rgba(40,30,100,${P[4]})`;x.fillRect(0,0,W,H)}
 TD.bgI=c;TD.bgk=key;return c};
/* drifting clouds and falling petals, drawn every frame */
TD.sky=function(x,W,G,t){const {gy,s}=G;x.fillStyle='rgba(255,255,255,.88)';
 [[.1,.18,1,7],[.5,.1,.8,5],[.82,.26,1.1,9],[.32,.36,.7,6]].forEach(([a,b,z,v])=>{const cx=((a*(W+160)+t*v*s)%(W+160))-80,cy=gy*b;[[0,0,16],[14,3,12],[-14,4,11],[5,-8,11]].forEach(([p,q,r])=>{x.beginPath();x.arc(cx+p*s*z,cy+q*s*z,r*s*z,0,7);x.fill()})});
 x.fillStyle='#ffc4d6';for(let i=0;i<16;i++){const sp=18+(i*7)%14,px=((i*0.137%1)*(W+40)+t*sp*s)%(W+40)-20,py=((i*0.271%1)*gy*1.2+t*(14+(i%5)*4)*s)%(gy+30)-20,r=(2.2+(i%3))*s;x.save();x.translate(px+Math.sin(t*2+i)*6*s,py);x.rotate(t*2+i);x.globalAlpha=.85;x.beginPath();x.ellipse(0,0,r,r*.55,0,0,7);x.fill();x.restore()}};
TD.bar2=function(x,cx,y,w,v,c,lab,txt){let CW=9999;try{const m=x.getTransform&&x.getTransform();if(x.canvas&&x.canvas.width)CW=x.canvas.width/((m&&m.a)||1)}catch(_){}if(lab){x.font='800 12px "Nunito","Noto Sans JP",sans-serif';const tw=(x.measureText(lab+'  '+txt).width||0)/2+4;cx=Math.max(tw,Math.min(CW-tw,cx))}cx=Math.max(w/2+4,Math.min(CW-w/2-4,cx));x.fillStyle='rgba(22,27,61,.9)';x.fillRect(cx-w/2-2,y-2,w+4,12);x.fillStyle='#3a3f63';x.fillRect(cx-w/2,y,w,8);x.fillStyle=c;x.fillRect(cx-w/2,y,w*Math.max(0,Math.min(1,v)),8);
 if(lab){x.font='800 12px "Nunito","Noto Sans JP",sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#1d1633';x.strokeText(lab+'  '+txt,cx,y-5);x.fillStyle='#ffffff';x.fillText(lab+'  '+txt,cx,y-5)}};
TD.drawCastle=function(x,G,t){const {s,gy}=G,cx=G.x0-22*s;x.save();x.translate(cx,gy);if(TD.cf>0)x.translate((Math.random()-.5)*4,0);
 const dark=TD.cHP<=0;x.globalAlpha=dark?.55:1;
 /* stone base */
 x.fillStyle='#9a958a';x.beginPath();x.moveTo(-58*s,0);x.lineTo(40*s,0);x.lineTo(32*s,-34*s);x.lineTo(-50*s,-34*s);x.closePath();x.fill();x.strokeStyle='#6e6a60';x.lineWidth=1.2;for(let r=0;r<3;r++){x.beginPath();x.moveTo(-56*s+r*2.6*s,-r*11*s-11*s);x.lineTo(38*s-r*2.6*s,-r*11*s-11*s);x.stroke()}
 const tier=(y,w,h,rw)=>{x.fillStyle='#fbf6ea';x.fillRect(-w/2*s-9*s,(y-h)*s,w*s,h*s);x.strokeStyle='#5a3a1e';x.lineWidth=1.4;x.strokeRect(-w/2*s-9*s,(y-h)*s,w*s,h*s);
  x.fillStyle='#2b3a55';for(let i=-1;i<=1;i++)x.fillRect(-9*s+i*w/3.4*s-3*s,(y-h*.62)*s,6*s,5*s);
  x.fillStyle='#34506a';x.beginPath();x.moveTo((-rw/2-9)*s,(y-h)*s);x.quadraticCurveTo(-9*s,(y-h-4)*s,(rw/2-9)*s,(y-h)*s);x.lineTo((rw/2-15)*s,(y-h-10)*s);x.lineTo((-rw/2-3)*s,(y-h-10)*s);x.closePath();x.fill();
  x.fillStyle='#d9b25a';x.fillRect((-rw/2-10)*s,(y-h-1)*s,3*s,2*s);x.fillRect((rw/2-11)*s,(y-h-1)*s,3*s,2*s)};
 tier(-34,70,26,92);tier(-70,52,22,72);tier(-102,34,18,50);
 x.fillStyle='#d9b25a';x.beginPath();x.arc(-9*s,-123*s,3.4*s,0,7);x.fill();
 /* gate and banner */
 x.fillStyle='#a8231b';x.fillRect(14*s,-26*s,18*s,26*s);x.fillStyle='#5a1410';x.fillRect(22.4*s,-26*s,1.2*s,26*s);
 x.strokeStyle='#5a3a1e';x.lineWidth=1.6;x.beginPath();x.moveTo(40*s,0);x.lineTo(40*s,-58*s);x.stroke();x.fillStyle='#fbf6ea';const wv=Math.sin(t*3)*2*s;x.beginPath();x.moveTo(41*s,-58*s);x.lineTo(58*s+wv,-56*s);x.lineTo(58*s-wv,-40*s);x.lineTo(41*s,-42*s);x.fill();x.fillStyle='#c8352a';x.beginPath();x.arc(49*s,-49*s,4*s,0,7);x.fill();
 x.globalAlpha=1;x.restore();
 TD.bar2(x,cx-4*s,gy-146*s,Math.min(90,84*s),TD.cHP/TD.cmax,'#3fd07a','城 Castle',`${Math.ceil(TD.cHP)}/${TD.cmax}`)};
TD.drawFort=function(x,G,t){const {s,gy}=G,cx=G.x1+26*s;x.save();x.translate(cx,gy);if(TD.ff>0)x.translate((Math.random()-.5)*5,0);
 const bk=TD.broke?Math.min(1,TD.bkT/1.2):0;if(bk){x.translate(0,bk*30*s);x.globalAlpha=1-bk*.6}
 /* the rock */
 x.fillStyle='#3a2a5a';x.beginPath();x.moveTo(-46*s,0);x.lineTo(-40*s,-60*s);x.lineTo(-30*s,-78*s);x.lineTo(-22*s,-70*s);x.lineTo(-12*s,-112*s);x.lineTo(0,-96*s);x.lineTo(12*s,-122*s);x.lineTo(22*s,-90*s);x.lineTo(34*s,-102*s);x.lineTo(44*s,-64*s);x.lineTo(54*s,0);x.closePath();x.fill();
 x.fillStyle='#4f3a78';x.beginPath();x.moveTo(-30*s,0);x.lineTo(-26*s,-54*s);x.lineTo(-12*s,-84*s);x.lineTo(2*s,-70*s);x.lineTo(14*s,-96*s);x.lineTo(26*s,-60*s);x.lineTo(34*s,0);x.closePath();x.fill();
 /* horns */
 x.fillStyle='#fff0d0';[[-12,-112,-1],[12,-122,1]].forEach(([a,b,d])=>{x.beginPath();x.moveTo((a-4)*s,(b+6)*s);x.quadraticCurveTo((a+d*2)*s,(b-14)*s,(a+d*12)*s,(b-20)*s);x.quadraticCurveTo((a+d*4)*s,(b-6)*s,(a+4)*s,(b+6)*s);x.fill()});
 /* glowing gate */
 const pu=.75+Math.sin(t*3)*.2;x.fillStyle=`rgba(215,124,255,${pu})`;x.beginPath();x.moveTo(-22*s,0);x.lineTo(-22*s,-30*s);x.quadraticCurveTo(-6*s,-48*s,10*s,-30*s);x.lineTo(10*s,0);x.fill();x.fillStyle='rgba(255,220,255,.8)';x.beginPath();x.ellipse(-6*s,-18*s,6*s,12*s,0,0,7);x.fill();
 /* eyes in the rock and torches */
 x.fillStyle='#ffe14a';[[-8,-74],[8,-78]].forEach(([a,b])=>{x.beginPath();x.ellipse(a*s,b*s,4*s,2.4*s,0,0,7);x.fill()});
 [[-38,-36],[46,-36]].forEach(([a,b])=>{x.fillStyle='#5a3a1e';x.fillRect((a-1.5)*s,b*s,3*s,14*s);x.fillStyle=`rgba(255,${150+Math.sin(t*9+a)*40|0},60,.95)`;x.beginPath();x.ellipse(a*s,(b-3)*s,3.4*s,(5+Math.sin(t*11+a))*s,0,0,7);x.fill()});
 /* cracks as it takes damage */
 const dmg=1-TD.fHP/TD.fmax;if(dmg>.25){x.strokeStyle='#1d1633';x.lineWidth=2;x.beginPath();x.moveTo(20*s,-80*s);x.lineTo(14*s,-62*s);x.lineTo(22*s,-48*s);if(dmg>.5){x.moveTo(-28*s,-50*s);x.lineTo(-18*s,-40*s);x.lineTo(-24*s,-26*s)}if(dmg>.75){x.moveTo(0,-96*s);x.lineTo(-4*s,-80*s);x.lineTo(4*s,-66*s)}x.stroke()}
 x.restore();
 TD.bar2(x,cx-4*s,gy-146*s,Math.min(90,84*s),TD.fHP/TD.fmax,'#ff5a6a','鬼 Fortress',`${Math.ceil(TD.fHP)}/${TD.fmax}`)};
TD.drawUnit=function(x,G,o,isE,t){const {s,gy}=G,sz=(isE?o.b.sz:o.u.sz)*s,X=G.X(o.x),Y=gy+o.dy*.6*s;let al=1,lift=0;
 if(o.st==='die'){al=Math.max(0,1-o.t/.6);lift=o.t*40*s}
 const walk=o.st==='walk'||o.st==='idle';const bob=walk?Math.abs(Math.sin(o.t*9+o.ph))*2.2*sz:0;
 if((o.gold||o.boss)&&o.st!=='die'){const gr=(o.boss?46:26)*sz,gc=o.boss?'160,90,255':'255,216,106';x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y-22*sz,0,X,Y-22*sz,gr);g.addColorStop(0,`rgba(${gc},${.35+.1*Math.sin(t*5+o.ph)})`);g.addColorStop(1,`rgba(${gc},0)`);x.fillStyle=g;x.beginPath();x.arc(X,Y-22*sz,gr,0,7);x.fill();x.restore()}
 x.save();x.globalAlpha=al*(o.fl>0&&Math.floor(t*30)%2?.45:1);x.fillStyle='rgba(29,22,51,.22)';x.beginPath();x.ellipse(X,Y,13*sz,3.5*sz,0,0,7);x.fill();
 x.translate(X,Y-bob-lift);if(isE)x.scale(-1,1);x.scale(sz,sz);if(o.st==='die')x.rotate(-o.t*2);
 const ln=o.a>0?Math.sin(o.a*Math.PI)*6:0;x.translate(ln,0);
 if(isE)TD['e_'+o.ty](x,o,t);else TD['u_'+o.u.id](x,o,t);
  x.restore();
 if(o.st!=='die'&&o.st!=='idle'&&(o.hp<o.max||o.boss)){const w=(o.boss?56:24)*s;const y=Y-(isE?(o.ty==='wisp'?52:46):50)*sz-8;TD.bar2(x,X,y,w,o.hp/o.max,isE?'#ff5a6a':'#3fd07a',o.boss?'大鬼 Great Oni':'','')}};
/* shared bits for the little people */
const tdLine=(x,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round'};
TD.legs=function(x,o,c,h){const sw=o.st==='walk'?Math.sin(o.t*10+o.ph)*4:0;tdLine(x,c,4);x.beginPath();x.moveTo(-3,-h);x.lineTo(-3+sw,0);x.moveTo(3,-h);x.lineTo(3-sw,0);x.stroke()};
TD.head=function(x,y,r,skin){x.fillStyle=skin;x.beginPath();x.arc(0,y,r,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();x.fillStyle='#1d1633';x.beginPath();x.arc(2.4,y,1.3,0,7);x.arc(r-1.8,y,1.3,0,7);x.fill()};
TD.body=function(x,y0,y1,w,c){x.fillStyle=c;x.beginPath();x.moveTo(-w/2,y1);x.lineTo(-w/2+1,y0+3);x.quadraticCurveTo(0,y0-2,w/2-1,y0+3);x.lineTo(w/2,y1);x.closePath();x.fill();tdLine(x,'#1d1633',1.6);x.stroke()};
TD.u_yari=function(x,o){TD.legs(x,o,'#2b2238',12);TD.body(x,-28,-11,15,o.gold?'#e0b030':'#3b6fd1');x.fillStyle='#e8c25a';x.fillRect(-7.5,-17,15,2.5);TD.head(x,-35,7,'#ffe0c8');
 x.fillStyle='#4a3424';x.beginPath();x.moveTo(-13,-37);x.lineTo(13,-37);x.lineTo(0,-48);x.closePath();x.fill();x.fillStyle='#c8352a';x.beginPath();x.arc(0,-41.5,2,0,7);x.fill();
 const th=o.a>0?Math.sin(o.a*Math.PI)*8:0;tdLine(x,'#8a5a2b',2.2);x.beginPath();x.moveTo(-6+th,-14);x.lineTo(24+th,-30);x.stroke();x.fillStyle='#dfe6f0';x.beginPath();x.moveTo(30+th,-33.2);x.lineTo(22+th,-31.6);x.lineTo(24.4+th,-27.6);x.closePath();x.fill();tdLine(x,'#1d1633',1);x.stroke();
 x.fillStyle='#ffe0c8';x.beginPath();x.arc(7+th,-22,2.6,0,7);x.fill()};
TD.u_sam=function(x,o){TD.legs(x,o,'#2b2238',12);TD.body(x,-29,-10,17,o.gold?'#e0b030':'#c8352a');tdLine(x,'#7a1d18',1.2);for(let i=0;i<3;i++){x.beginPath();x.moveTo(-7,-23+i*4.5);x.lineTo(7,-23+i*4.5);x.stroke()}
 x.fillStyle=o.gold?'#b07a10':'#7a1d18';x.beginPath();x.ellipse(-8,-27,4,3,0,0,7);x.ellipse(8,-27,4,3,0,0,7);x.fill();TD.head(x,-36,7,'#ffe0c8');
 x.fillStyle='#2b2238';x.beginPath();x.arc(0,-38,8.4,Math.PI,0);x.fill();x.fillRect(-9.6,-38,3,6);tdLine(x,'#f2c14e',2);x.beginPath();x.arc(0,-49,6,Math.PI*1.15,Math.PI*1.85);x.stroke();
 const sw=o.a>0?(-1.4+2.4*(1-o.a)):-.9;x.save();x.translate(6,-21);x.rotate(sw);x.fillStyle='#4a2a1a';x.fillRect(-1.2,-1,2.4,7);x.fillStyle='#d9b25a';x.fillRect(-3,-2,6,1.6);tdLine(x,'#e8f4ff',2.4);x.beginPath();x.moveTo(0,-2);x.lineTo(1.5,-24);x.stroke();x.restore();
 x.fillStyle='#ffe0c8';x.beginPath();x.arc(6,-21,2.6,0,7);x.fill()};
TD.u_yumi=function(x,o){TD.legs(x,o,'#2b2238',12);TD.body(x,-28,-11,14,o.gold?'#e0b030':'#3f9a54');x.fillStyle='#e8c25a';x.fillRect(-7,-17,14,2.5);TD.head(x,-35,7,'#ffe0c8');
 x.fillStyle='#2b2238';x.beginPath();x.arc(0,-37,7.4,Math.PI*1.05,Math.PI*1.95);x.fill();x.fillStyle='#ffffff';x.fillRect(-7,-38.5,14,2.4);tdLine(x,'#ffffff',1.8);x.beginPath();x.moveTo(-7,-37);x.lineTo(-13,-34+Math.sin(o.t*8)*2);x.stroke();
 const dr=o.a>0?Math.sin(o.a*Math.PI)*-4:0;tdLine(x,'#8a5a2b',2.2);x.beginPath();x.arc(8,-23,13,-1.25,1.25);x.stroke();tdLine(x,'#f5efe2',1);x.beginPath();x.moveTo(8+13*Math.cos(-1.25),-23+13*Math.sin(-1.25));x.lineTo(4+dr,-23);x.lineTo(8+13*Math.cos(1.25),-23+13*Math.sin(1.25));x.stroke();
 x.fillStyle='#ffe0c8';x.beginPath();x.arc(4+dr,-23,2.4,0,7);x.arc(19,-23,2.4,0,7);x.fill()};
TD.u_sumo=function(x,o){TD.legs(x,o,'#e9b894',10);x.fillStyle='#ffd2b0';x.beginPath();x.arc(0,-21,14,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();
 x.fillStyle=o.gold?'#e0b030':'#2d4fa8';x.fillRect(-14,-13,28,6);x.fillRect(-3,-13,6,12);tdLine(x,'#1d1633',1.2);x.strokeRect(-14,-13,28,6);
 x.fillStyle='#ffd2b0';x.beginPath();x.arc(0,-39,7.6,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();x.fillStyle='#1d1633';x.beginPath();x.arc(2.6,-39,1.3,0,7);x.arc(5.6,-39,1.3,0,7);x.fill();
 x.fillStyle='#2b2238';x.beginPath();x.arc(0,-43,7.6,Math.PI,0);x.fill();x.beginPath();x.ellipse(-1,-50,4,2.4,.3,0,7);x.fill();
 const pu=o.a>0?Math.sin(o.a*Math.PI)*7:0;x.fillStyle='#ffd2b0';x.beginPath();x.ellipse(12+pu,-24,5,3.6,0,0,7);x.fill();tdLine(x,'#1d1633',1.2);x.stroke()};
TD.e_imp=function(x,o,t){TD.legs(x,o,'#2a2238',7);x.fillStyle='#6a46a0';x.beginPath();x.ellipse(0,-15,11,12,0,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();x.fillStyle='#9b7ad0';x.beginPath();x.ellipse(3,-12,5.5,6,0,0,7);x.fill();
 x.fillStyle='#fff0d0';[-1,1].forEach(d=>{x.beginPath();x.moveTo(d*5-2,-25);x.lineTo(d*7,-34);x.lineTo(d*5+2,-25);x.fill()});
 x.fillStyle='#ffe14a';x.beginPath();x.ellipse(3,-19,3,3.4,0,0,7);x.ellipse(9,-19,2.6,3.2,0,0,7);x.fill();x.fillStyle='#1d1633';x.beginPath();x.arc(4,-19,1.3,0,7);x.arc(9.6,-19,1.2,0,7);x.fill();
 const cl=o.a>0?Math.sin(o.a*Math.PI)*6:0;x.fillStyle='#6a46a0';x.beginPath();x.ellipse(11+cl,-12,3.6,2.6,0,0,7);x.fill()};
TD.e_wisp=function(x,o,t){const f=Math.sin(t*12+o.ph)*1.5;x.translate(0,-6+Math.sin(t*5+o.ph)*2);x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(-10,-10);x.quadraticCurveTo(-12,-26,-2+f,-38);x.quadraticCurveTo(2,-28,6,-30);x.quadraticCurveTo(14,-20,10,-10);x.quadraticCurveTo(0,0,-10,-10);x.fill();
 x.fillStyle='#ffd25a';x.beginPath();x.ellipse(0,-14,6,8,0,0,7);x.fill();x.fillStyle='#1d1633';x.beginPath();x.ellipse(1,-16,1.4,2.4,0,0,7);x.ellipse(5,-16,1.4,2.4,0,0,7);x.fill()};
TD.e_ogre=function(x,o,t,boss){const sk=boss?'#5b3a8c':'#d8403a',dk=boss?'#2a1a44':'#8a1d18';TD.legs(x,o,'#2a2238',10);
 x.fillStyle='#f2c14e';x.fillRect(-11,-14,22,6);x.fillStyle='#1d1633';for(let i=-9;i<10;i+=5)x.fillRect(i,-14,2,6);
 x.fillStyle=sk;x.beginPath();x.ellipse(0,-26,13,14,0,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();x.fillStyle=boss?'#7a5aac':'#f08a6a';x.beginPath();x.ellipse(3,-24,6.5,7,0,0,7);x.fill();
 x.fillStyle=sk;x.beginPath();x.arc(0,-43,8.6,0,7);x.fill();tdLine(x,'#1d1633',1.6);x.stroke();x.fillStyle='#1d1633';x.beginPath();x.arc(0,-46,8.6,Math.PI*1.05,Math.PI*1.95);x.fill();
 x.fillStyle=boss?'#f2c14e':'#fff0d0';[-1,1].forEach(d=>{x.beginPath();x.moveTo(d*4-2.4,-50);x.lineTo(d*7,-61);x.lineTo(d*4+2.4,-50);x.fill()});
 x.fillStyle='#ffe14a';x.beginPath();x.ellipse(3,-44,2.6,2.2,0,0,7);x.ellipse(8,-44,2.4,2,0,0,7);x.fill();x.fillStyle='#1d1633';x.beginPath();x.arc(3.8,-44,1.1,0,7);x.arc(8.4,-44,1,0,7);x.fill();
 x.fillStyle='#fff0d0';x.beginPath();x.moveTo(3,-38);x.lineTo(4.2,-35);x.lineTo(5.4,-38);x.moveTo(7,-38);x.lineTo(8.2,-35);x.lineTo(9.4,-38);x.fill();
 const sw=o.a>0?(-1.6+2.4*(1-o.a)):-.5;x.save();x.translate(10,-30);x.rotate(sw);x.fillStyle=dk==='#2a1a44'?'#3a2a1e':'#6b4a33';x.beginPath();x.moveTo(-2,0);x.lineTo(2,0);x.lineTo(4.5,-24);x.lineTo(-4.5,-24);x.closePath();x.fill();tdLine(x,'#1d1633',1.2);x.stroke();
 x.fillStyle='#fff0d0';for(let i=0;i<3;i++){x.beginPath();x.arc(i%2?3.6:-3.6,-10-i*5,1.4,0,7);x.fill()}x.restore();
 x.fillStyle=sk;x.beginPath();x.arc(10,-30,3.4,0,7);x.fill()};
TD.e_boss=function(x,o,t){x.save();x.globalAlpha*=.35;x.fillStyle='#a05aff';x.beginPath();x.ellipse(0,-30,22+Math.sin(t*4)*2,30,0,0,7);x.fill();x.restore();TD.e_ogre(x,o,t,1)};
function gFlash(){const f=$('#gflash');if(!f)return;f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
function drawHow(){const g=GX[curG()],el=$('#ghow');if(!el)return;el.innerHTML=`<h2>${g.name} <span class="jp">${g.jp}</span></h2><p class="hint">${esc(g.desc)}</p><div class="card"><h3>How to play</h3><ol>${g.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="hint" style="margin:0">Every game uses words from the lessons you've reached, and missed words come back until you get them.</p></div>`}
function gSwitch(k){if(!GX[k]||GM.state==='play')return;{const tc=$('#gtdcv');if(tc)tc.hidden=k!=='td';const tb=$('#gtd');if(tb&&k!=='td')tb.hidden=true}if(curG()!=='run'&&GX[curG()].G)GX[curG()].G.end();S.ggame=k;save();if(k!=='run'&&window.THREE)GX[k].G.setup();gResize();$('#gstage').dataset.g=k;gExtrasOff();if(GM.gates&&k!=='run')GM.gates.forEach(g=>g.visible=false);drawHow();drawGameUI()}

function gTick(dt,t){const g=curG();const X=GX[g].G;if(X&&!X.sc&&window.THREE)X.setup();if(GM.hs>0){GM.hs-=dt;dt*=.2}const sc=X&&X.sc?X.sc:GM.sc;if(sc&&!sc.userData.dressed){sc.userData.dressed=1;try{gDress(g,sc)}catch(e){console.warn(e)}}if(sc&&sc.userData.fx){GM.ft=(GM.ft||0)+(GM.state==='pause'?0:dt);for(const f of sc.userData.fx)f(dt,GM.ft)}if(X&&X.sc){X.step(dt,t);GM.R.render(X.sc,X.cam)}else{gStep(dt,t);GM.R.render(GM.sc,GM.cam)}}
