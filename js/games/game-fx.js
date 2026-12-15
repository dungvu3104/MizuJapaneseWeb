/* Mizu Japanese · Game polish: shared feedback effects for every game */
/* ---------- Bursts, confetti, score bumps and end-of-round animations ----------
   This file only adds looks. It wraps a few shared game functions, calls the
   original first and never changes what they return, so gameplay and scoring
   stay exactly the same. Everything respects prefers-reduced-motion. */
const GFX={
 calm:()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(_){return false}},
 cols:['#ffd36b','#ff8fb1','#7fe0a0','#8fd3ff','#fff3c4','#c9a7ff'],
 host(el){return el&&(el.closest('.gstage,#fmdlg,.qg')||document.body)},
 /* a short star burst centred on an element */
 burst(el,o){if(!el||GFX.calm())return;try{o=o||{};const h=GFX.host(el),hr=h.getBoundingClientRect(),r=el.getBoundingClientRect();if(!r.width)return;
  const b=document.createElement('div');b.className='gfx-burst'+(o.bad?' bad':'');b.setAttribute('aria-hidden','true');
  b.style.left=(r.left-hr.left+r.width/2+(h===document.body?scrollX:h.scrollLeft||0))+'px';b.style.top=(r.top-hr.top+r.height/2+(h===document.body?scrollY:h.scrollTop||0))+'px';
  const n=o.n||(o.bad?8:16),cols=o.bad?['#ff8a7a','#ffc0b6','#fff']:GFX.cols;let s='<b></b>';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.random()*.4,d=(o.bad?34:46)+Math.random()*(o.bad?20:44);s+=`<i style="--dx:${(Math.cos(a)*d).toFixed(1)}px;--dy:${(Math.sin(a)*d).toFixed(1)}px;--c:${cols[i%cols.length]};--s:${(.6+Math.random()*.8).toFixed(2)};--r:${Math.round(Math.random()*360)}deg;--t:${(.5+Math.random()*.3).toFixed(2)}s"></i>`}
  b.innerHTML=s;if(getComputedStyle(h).position==='static'&&h!==document.body)h.style.position='relative';h.appendChild(b);setTimeout(()=>{try{b.remove()}catch(_){}},950)}catch(_){}},
 /* confetti that falls over a container, for a won stage or a new best */
 confetti(host,n){if(!host||GFX.calm())return;try{const c=document.createElement('div');c.className='gfx-confetti';c.setAttribute('aria-hidden','true');let s='';n=n||42;
  for(let i=0;i<n;i++)s+=`<i style="left:${(Math.random()*100).toFixed(1)}%;--c:${GFX.cols[i%GFX.cols.length]};--d:${(Math.random()*.7).toFixed(2)}s;--t:${(1.6+Math.random()*1.2).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*120)}px;--r:${Math.round(360+Math.random()*540)}deg;--w:${(6+Math.random()*6).toFixed(0)}px"></i>`;
  c.innerHTML=s;host.appendChild(c);setTimeout(()=>{try{c.remove()}catch(_){}},3400)}catch(_){}},
 /* restart a one-shot css class */
 kick(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);clearTimeout(el['_gfx'+c]);el['_gfx'+c]=setTimeout(()=>el.classList.remove(c),700)},
 /* count a number up to its final value */
 count(el,to,ms){if(!el)return;if(GFX.calm()||!(to>0)){return}const t0=performance.now();ms=ms||Math.min(1200,400+to*2);const f=now=>{const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f);else el.textContent=to};el.textContent='0';requestAnimationFrame(f)},
 /* count the first number inside an element, keeping the text around it */
 countIn(el){if(!el||GFX.calm())return;const tn=[...el.childNodes].find(x=>x.nodeType===3&&/\d/.test(x.nodeValue));if(!tn)return;const m=tn.nodeValue.match(/^(\D*)(\d+)(.*)$/s);if(!m)return;const to=+m[2];if(!(to>0))return;const t0=performance.now(),ms=Math.min(1200,450+to*2);const f=now=>{const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);tn.nodeValue=m[1]+Math.round(to*e)+m[3];if(k<1)requestAnimationFrame(f);else tn.nodeValue=m[1]+to+m[3]};tn.nodeValue=m[1]+'0'+m[3];requestAnimationFrame(f)},
 /* split ★ text into spans so each star can pop in turn */
 stars(root){[...root.querySelectorAll('.gstars')].forEach(g=>{if(g.dataset.gfx)return;g.dataset.gfx=1;const on=(g.textContent.match(/★/g)||[]).length-g.querySelectorAll('i').length;let h='';for(let i=0;i<3;i++)h+=i<on?`<span class="gfx-st" style="--i:${i}">★</span>`:`<i class="gfx-st" style="--i:${i}">★</i>`;g.innerHTML=h})},
 wrap(name,after,before){const f=window[name];if(typeof f!=='function'||f._gfx)return;const w=function(){let pre;try{if(before)pre=before.apply(this,arguments)}catch(_){}const r=f.apply(this,arguments);try{if(after)after.call(this,arguments,r,pre)}catch(_){}return r};w._gfx=1;window[name]=w},
 hud:{s:0,h:0,c:0}
};
function gfxSetup(){
 /* the stylesheet goes last so it sits on top of the game skins */
 if(!document.getElementById('gfxcss')){const l=document.createElement('link');l.rel='stylesheet';l.id='gfxcss';l.href='css/game-fx.css?v=1';document.head.appendChild(l)}
 /* answer cards (Sakura Run, Castle Sniper, Kotoba Tower Defense) */
 GFX.wrap('gAnsShow',()=>{const el=$('#gans');if(el){el.classList.remove('gfx-done');el.classList.add('gfx-new');clearTimeout(el._gfxn);el._gfxn=setTimeout(()=>el.classList.remove('gfx-new'),600)}});
 GFX.wrap('gAnsMark',a=>{const el=$('#gans');if(!el)return;el.classList.add('gfx-done');
  const r=el.querySelector('.gcard.right'),w=el.querySelector('.gcard.wrong');if(w){GFX.burst(w,{bad:1});}else if(r)GFX.burst(r)});
 GFX.wrap('gReveal',null,()=>{const el=$('#greveal');if(el){el.classList.remove('on');void el.offsetWidth}});
 /* score, hearts and combo in the top bar */
 GFX.wrap('gHud',()=>{if(GM.state!=='play'){GFX.hud={s:GM.score,h:GM.hearts,c:GM.combo};return}const H=GFX.hud,sc=$('#gscore'),hs=$('#ghearts'),cb=$('#gcombo');
  if(GM.score>H.s&&sc)GFX.kick(sc.closest('span')||sc,'gfx-bump');
  if(GM.hearts<H.h&&hs){GFX.kick(hs,'gfx-hurt');GFX.kick($('#gvig'),'gfx-hit')}
  else if(GM.hearts>H.h&&hs)GFX.kick(hs,'gfx-heal');
  if(GM.combo>H.c&&GM.combo>1&&cb)GFX.kick(cb,'gfx-bump');
  GFX.hud={s:GM.score,h:GM.hearts,c:GM.combo}});
 GFX.wrap('gStart',()=>{GFX.hud={s:GM.score||0,h:GM.hearts,c:0}});
 /* toast: restart its entrance each time */
 GFX.wrap('gToast',null,()=>{const el=$('#gtoast');if(el){el.classList.remove('on');void el.offsetWidth}});
 /* end of a round */
 GFX.wrap('gOver',null,()=>{if(GM.state==='play')GFX.fresh=1});
 GFX.wrap('drawGameUI',a=>{const o=$('#gover');if(!o)return;o.classList.remove('gfx-end','gfx-menu');
  if(GM.state==='over'&&!GM.panel){GFX.stars(o);if(GFX.fresh){GFX.fresh=0;void o.offsetWidth;o.classList.add('gfx-end');o.scrollTop=0;GFX.countIn(o.querySelector('h3'));[...o.querySelectorAll('.gstat b')].forEach(b=>{const n=+b.textContent;if(n>0&&String(n)===b.textContent)GFX.count(b,n,900)});
   if(GM.won||(a[0]&&!GM.goal))setTimeout(()=>GFX.confetti($('#gstage'),GM.won?56:40),250)}}
  else if(GM.state==='menu'&&!GM.panel&&GFX.menu){GFX.menu=0;void o.offsetWidth;o.classList.add('gfx-menu')}});
 GFX.wrap('gOpen',null,()=>{GFX.menu=1});
 /* long answers get a smaller font instead of a tall card */
 try{const mo=new MutationObserver(()=>{$$('#gans .gcard,#gcards .gcard').forEach(c=>{if(c._gfxl)return;c._gfxl=1;const b=c.querySelector('b');if(b&&b.textContent.length>5)c.classList.add('gfx-long')})});['#gans','#gcards'].forEach(s=>{const e=$(s);if(e)mo.observe(e,{childList:true})})}catch(_){}
 /* Kotoba Fighter cards */
 if(typeof FG==='object'&&typeof FG.pick==='function'&&!FG.pick._gfx){const p=FG.pick;FG.pick=function(i){const r=p.apply(this,arguments);try{const w=$('#gcards .gcard.wrong'),k=$('#gcards .gcard.right');if(w)GFX.burst(w,{bad:1});else if(k&&i>=0)GFX.burst(k)}catch(_){}return r};FG.pick._gfx=1}
 /* Quick Quiz */
 GFX.wrap('qgAns',a=>{const el=$('#gqz');if(!el)return;const card=el.querySelector('.qgp');if(card)card.classList.add('gfx-done');const w=el.querySelector('.opt.wrong'),r=el.querySelector('.opt.right');
  if(a[0]>=0&&!w&&r){GFX.burst(r);GFX.kick(el.querySelector('#qgsc'),'gfx-bump')}else{if(w)GFX.burst(w,{bad:1});GFX.kick(card,'gfx-shake');const h=el.querySelector('.qghs');if(h)h.classList.add('gfx-hurt')}});
 GFX.wrap('qgEnd',null,()=>{GFX.qfresh=1});
 GFX.wrap('drawQG',()=>{const el=$('#gqz');if(!el||QG.state!=='over'||!GFX.qfresh)return;GFX.qfresh=0;const c=el.querySelector('.qg');if(!c)return;GFX.stars(c);c.classList.add('gfx-end');const big=c.querySelector('.qbig');if(big)GFX.count(big,+big.textContent||0,1000);if(QG.won||QG.nb)setTimeout(()=>GFX.confetti(c,QG.won?50:36),200)});
 /* Kotoba Farm answer buttons */
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#fmdlg [data-fmo]');if(!b)return;setTimeout(()=>{const ok=$('#fmdlg .fmo.ok'),no=$('#fmdlg .fmo.no');if(no)GFX.burst(no,{bad:1});else if(ok)GFX.burst(ok)},0)});
}
if(typeof afterLoad==='function')afterLoad(gfxSetup);else addEventListener('load',gfxSetup);
