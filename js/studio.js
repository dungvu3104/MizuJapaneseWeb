/* Mizu Japanese · Studio look: header, pill nav, page bar and scroll reveal (Dec 14) */
(function(){
 const d=document,root=d.documentElement,body=d.body;
 const RM=matchMedia('(prefers-reduced-motion: reduce)');
 const WIDE=matchMedia('(min-width: 601px)');
 const head=d.getElementById('sxhead'),slot=d.getElementById('sxslot'),bar=d.getElementById('sxbar');
 const nav=d.querySelector('nav.tabs'),tabs=d.getElementById('tabs'),ind=tabs&&tabs.querySelector('.sxind');
 if(!head||!nav)return;
 root.classList.add('sxjs');

 /* Pill nav sits inside the header on tablets and desktops; on phones it goes back to the bottom bar */
 const navHome=d.createComment('nav');nav.parentNode.insertBefore(navHome,nav);
 function placeNav(){
  if(WIDE.matches){if(nav.parentNode!==slot)slot.appendChild(nav)}
  else if(nav.parentNode===slot)navHome.parentNode.insertBefore(nav,navHome.nextSibling);
  moveInd(true);
  try{if(typeof navVars==='function')navVars()}catch(e){}
 }

 /* Sliding pill under the current tab */
 function moveInd(jump){
  if(!ind)return;const a=tabs.querySelector('a.on');
  if(!a||!WIDE.matches){ind.classList.remove('on');return}
  if(jump||RM.matches){ind.style.transition='none'}
  ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';ind.classList.add('on');
  if(jump||RM.matches){void ind.offsetWidth;ind.style.transition=''}
  const s=tabs.scrollLeft,l=a.offsetLeft,r=l+a.offsetWidth;
  if(l<s||r>s+tabs.clientWidth)tabs.scrollTo({left:l-24,behavior:RM.matches?'auto':'smooth'});
 }

 /* Header turns solid once the page scrolls */
 let ticking=false;
 function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{head.classList.toggle('sxs',scrollY>8);ticking=false})}
 addEventListener('scroll',onScroll,{passive:true});onScroll();

 /* Thin bar across the top while a page changes */
 let barT=0;
 function runBar(){
  if(!bar||RM.matches)return;clearTimeout(barT);
  bar.className='sxbar';void bar.offsetWidth;bar.className='sxbar go';
  barT=setTimeout(()=>{bar.className='sxbar end';barT=setTimeout(()=>{bar.className='sxbar'},600)},320);
 }

 /* Cards and rows rise in as they come into view */
 const SEL=['.sxchips','.tday','#tses>.card','#tses>*','.tdone>*','.theat','.lvl','.llist>.lirow','.llist>.li','.card','.kgrid','.vhead','.lhead','.hint','#glib>*','.foot'].join(',');
 const SKIP='#v-game .gwrap,#v-feed,#v-farm,.sxhero,dialog';
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>{
  let k=0;es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);show(e.target,k++)})
 },{rootMargin:'0px 0px -6% 0px',threshold:.04}):null;
 function show(el,k){
  el.style.setProperty('--sxd',Math.min(k,8)*0.06+'s');
  requestAnimationFrame(()=>el.classList.add('sxon'));
  setTimeout(()=>{el.classList.remove('sxr','sxon');el.style.removeProperty('--sxd')},1300+Math.min(k,8)*60);
 }
 function scan(){
  if(RM.matches||!io)return;
  const v=d.querySelector('main .view:not([hidden])');if(!v||v.id==='v-feed'||v.id==='v-farm')return;
  const H=innerHeight;let k=0;
  v.querySelectorAll(SEL).forEach(el=>{
   if(el.dataset.sxr||el.closest(SKIP))return;
   if(el.parentElement&&el.parentElement.closest('[data-sxr]'))return;
   el.dataset.sxr='1';
   const r=el.getBoundingClientRect();if(!r.height)return;
   el.classList.add('sxr');
   if(r.top<H*0.96)show(el,k++);else io.observe(el);
  });
 }

 /* Count up a number the first time it shows */
 function countUp(el){
  if(!el||RM.matches)return;const n=parseInt(el.textContent,10);if(!(n>0)||n>9999)return;
  const t0=performance.now(),dur=900;
  (function step(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=String(Math.round(n*e));if(p<1)requestAnimationFrame(step)})(t0);
 }

 /* The anime wallpaper shows only when the user chose one in Me */
 function wallMode(){
  let live=false;try{live=typeof S!=='undefined'&&!!S.live&&S.live!=='studio'}catch(e){}
  body.classList.toggle('sxwall',body.classList.contains('haswall')||live);
 }
 new MutationObserver(wallMode).observe(body,{attributes:true,attributeFilter:['class']});
 d.addEventListener('click',e=>{if(e.target.closest('[data-live],[data-wall]'))setTimeout(wallMode,60)});


 /* Profile button: shows the user's picture and name from Me */
 const acct=d.getElementById('sxacct'),sav=d.getElementById('sxav'),san=d.getElementById('sxan');
 const ICON=sav?sav.innerHTML:'';let akey='';
 function acctUp(){
  if(!acct)return;
  let nm='',img='',ch='',bg='';
  try{nm=(typeof S!=='undefined'&&S.pname)||'';if(typeof pfImg==='function')img=pfImg()||'';if(!img&&typeof pfAv==='function'&&typeof S!=='undefined'&&S.pav!=null&&S.pav!=='img'){const a=pfAv();ch=a[0];bg=a[1]}}catch(e){}
  const k=nm+'|'+img.length+'|'+ch+bg;
  acct.classList.toggle('on',location.hash==='#me');
  if(k===akey)return;akey=k;
  san.textContent=nm||'Profile';
  acct.setAttribute('aria-label',nm?'Profile: '+nm:'Profile and account');
  sav.style.background=bg||'';
  if(img){sav.textContent='';const i=d.createElement('img');i.src=img;i.alt='';sav.appendChild(i)}
  else if(ch){sav.textContent=ch}
  else sav.innerHTML=ICON;
 }
 d.addEventListener('input',e=>{if(e.target&&e.target.id==='pfname')acctUp()});
 d.addEventListener('click',()=>setTimeout(acctUp,120));
 d.addEventListener('change',()=>setTimeout(acctUp,120));

 /* Colour style picked in Me > Look */
 const ACC=['blue','sakura','matcha','fuji','sunset'];
 function accApply(){
  let a='blue';try{if(typeof S!=='undefined'&&ACC.includes(S.acc))a=S.acc}catch(e){}
  if(a==='blue')delete d.documentElement.dataset.acc;else d.documentElement.dataset.acc=a;
  d.querySelectorAll('[data-acc]').forEach(b=>{if(b===d.documentElement)return;const on=b.dataset.acc===a;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 }
 d.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-acc]');if(!b||!ACC.includes(b.dataset.acc))return;try{S.acc=b.dataset.acc;if(typeof save==='function')save()}catch(x){}accApply()});
 accApply();
 function onRoute(){
  runBar();acctUp();accApply();
  requestAnimationFrame(()=>{moveInd(false);scan();setTimeout(scan,350)});
 }
 addEventListener('hashchange',onRoute);
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>moveInd(true),120)});
 (WIDE.addEventListener?WIDE.addEventListener('change',placeNav):WIDE.addListener(placeNav));
 if(d.fonts&&d.fonts.ready)d.fonts.ready.then(()=>moveInd(true));

 placeNav();wallMode();acctUp();
 setTimeout(()=>{moveInd(true);scan();countUp(d.getElementById('hk'))},60);
 const boot=d.getElementById('boot');
 if(boot&&!boot.classList.contains('out'))new MutationObserver((m,o)=>{if(boot.classList.contains('out')){o.disconnect();runBar()}}).observe(boot,{attributes:true,attributeFilter:['class']});
})();
