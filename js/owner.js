/* Mizu Japanese · Owner panel, paid plan and ads.
   The owner is whoever the Firestore rules say may read owner/check (set in the
   Firebase console, never in this public code). Site settings live in Firestore
   at site/settings, which everyone can read and only the owner can change.
   A person's plan lives at plans/{uid}; only the owner can change it. */
var OWN={me:false,ready:false,set:{ads:{on:false,client:'',slot:''},plus:{on:false,name:'Mizu Plus',price:'',link:'',perks:'No ads, and every lesson and game.'}},plan:null};
function ownMerge(d){d=d||{};const s=OWN.set;Object.assign(s.ads,d.ads||{});Object.assign(s.plus,d.plus||{})}
function ownIsPlus(){if(OWN.me)return true;const p=OWN.plan;return !!(p&&p.plus&&(!p.until||p.until>Date.now()))}
async function ownLoadSite(){if(!FB.db)return;try{const s=await FB.db.collection('site').doc('settings').get();if(s.exists)ownMerge(s.data())}catch(e){}OWN.ready=true;ownAds();ownDraw()}
async function ownAuth(u){
 if(!u){OWN.me=false;OWN.plan=null;ownSetOwner(false);ownAds();ownDraw();return}
 try{await FB.db.collection('owner').doc('check').get();OWN.me=true}catch(e){if(e&&e.code==='permission-denied')OWN.me=false;else OWN.me=LANG.owner}
 try{const p=await FB.db.collection('plans').doc(u.uid).get();OWN.plan=p.exists?p.data():null}catch(e){OWN.plan=null}
 ownSetOwner(OWN.me);ownAds();ownDraw()}
function ownSetOwner(on){if(on===LANG.owner)return;try{localStorage.setItem('mizu_owner',on?'1':'0')}catch(e){}
 if(typeof gToastPage==='function')gToastPage(on?'Welcome back, owner. Switching to your version…':'Signed out of the owner account.');setTimeout(()=>location.reload(),900)}
/* ---------- ads ---------- */
function ownAds(){const s=OWN.set.ads,show=OWN.ready&&s.on&&s.client&&s.slot&&!ownIsPlus();let box=$('#mzad');
 if(!show){if(box)box.hidden=true;return}
 if(!box){box=document.createElement('aside');box.id='mzad';box.className='wrap mzad';box.setAttribute('aria-label','Advertisement');
  box.innerHTML=`<small>Ad</small><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(s.client)}" data-ad-slot="${esc(s.slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
  const f=document.querySelector('footer.foot');(f?f.parentNode:document.body).insertBefore(box,f||null);
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(s.client);document.head.appendChild(sc);
  try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}
 ownAdsView()}
function ownAdsView(){const b=$('#mzad');if(!b)return;const h=(location.hash||'#today').split('/')[0];b.hidden=!(OWN.set.ads.on&&!ownIsPlus())||['#game','#feed','#farm'].includes(h)}
window.addEventListener('hashchange',ownAdsView);
/* ---------- Me page: plan card and owner panel ---------- */
function ownPlanCard(){const p=OWN.set.plus;if(!p.on)return '';const u=FB.user;const plus=ownIsPlus();
 const until=plus&&OWN.plan.until?' until '+new Date(OWN.plan.until).toLocaleDateString():'';
 return `<div class="card sec mzplan"><h3>Your plan</h3><p><b>${plus?esc(p.name)+until:'Free'}</b>${p.price&&!plus?` · ${esc(p.name)} is ${esc(p.price)}`:''}</p><p class="hint">${esc(p.perks)}</p>
 ${u?`${!plus&&p.link?`<div class="row"><a class="btn pri" href="${esc(p.link)}" target="_blank" rel="noopener">Get ${esc(p.name)}</a></div>`:''}<p class="hint">Your user ID: <code>${esc(u.uid)}</code> <button class="btn" data-own="copyid">Copy</button><br>Include it in your payment note so your plan can be switched on.</p>`:'<p class="hint">Sign in with Google above to get it.</p>'}</div>`}
function ownPanel(){if(!OWN.me)return '';const a=OWN.set.ads,p=OWN.set.plus,vi=LANG.vi;
 const chk=(k,on,l)=>`<label class="sw"><input type="checkbox" data-ownf="${k}"${on?' checked':''}><span>${l}</span></label>`;
 const tx=(k,v,l,ph)=>`<label class="mzf"><span>${l}</span><input type="text" data-ownf="${k}" value="${esc(v||'')}" placeholder="${esc(ph||'')}"></label>`;
 return `<div class="card sec mzown"><h3>Owner panel</h3><p class="hint" style="margin-top:0">You're signed in as the owner. Only you see this.</p>
 <h4>Your version</h4>${chk('vi',vi,'Show Vietnamese')}${chk('ownall',S.ownall!==false,'Unlock everything: every game level, shop item and paid-plan perk (only on your account)')}
 <h4>Paid plan</h4>${chk('plus.on',p.on,'Offer a paid plan')}${tx('plus.name',p.name,'Plan name','Mizu Plus')}${tx('plus.price',p.price,'Price shown','e.g. $3 a month')}${tx('plus.link',p.link,'Payment link','https://…')}${tx('plus.perks',p.perks,'What it gives','No ads, and every lesson and game.')}
 <h4>Ads</h4>${chk('ads.on',a.on,'Show ads to free users')}${tx('ads.client',a.client,'AdSense publisher ID','ca-pub-…')}${tx('ads.slot',a.slot,'Ad unit ID','1234567890')}
 <div class="row"><button class="btn pri" data-own="save">Save settings</button></div>
 <h4>Give someone the paid plan</h4>${tx('g.uid','','User ID','paste the ID from their Me page')}${tx('g.days','30','Days (0 = forever)','30')}
 <div class="row"><button class="btn" data-own="give">Give plan</button><button class="btn" data-own="take">Remove plan</button></div></div>`}
function ownDraw(){const v=$('#v-me');if(!v||!v.firstElementChild)return;const old=$('#mzownbox');const html=ownPlanCard()+ownPanel();
 if(old){if(old.dataset.h!==html){old.innerHTML=html;old.dataset.h=html}return}
 if(!html)return;const box=document.createElement('div');box.id='mzownbox';box.innerHTML=html;box.dataset.h=html;
 const sync=$('#cloudst');const card=sync&&sync.closest('.card');if(card&&card.parentNode)card.parentNode.insertBefore(box,card.nextSibling);else v.appendChild(box)}
(function(){const go=()=>{const v=$('#v-me');if(!v)return;new MutationObserver(()=>{if(!$('#mzownbox'))ownDraw()}).observe(v,{childList:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
const ownVal=k=>{const e=document.querySelector(`[data-ownf="${k}"]`);return e?(e.type==='checkbox'?e.checked:e.value.trim()):''};
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.ownf==='ownall'){S.ownall=t.checked;save();gToastPage(t.checked?'Everything is unlocked for you':'Back to your own progress, like a normal learner');return}if(t&&t.dataset&&t.dataset.ownf==='vi'){try{localStorage.setItem('mizu_vi',t.checked?'1':'0')}catch(x){}gToastPage(t.checked?'Vietnamese on':'Vietnamese off');setTimeout(()=>location.reload(),600)}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-own]');if(!b)return;e.preventDefault();const k=b.dataset.own;
 if(k==='copyid'){try{await navigator.clipboard.writeText(FB.user.uid);gToastPage('User ID copied')}catch(x){gToastPage('Copy it by hand: '+FB.user.uid)}return}
 if(!OWN.me||!FB.db)return;
 if(k==='save'){const link=ownVal('plus.link');if(link&&!/^https:\/\//.test(link)){gToastPage('The payment link must start with https://');return}
  const d={ads:{on:ownVal('ads.on'),client:ownVal('ads.client'),slot:ownVal('ads.slot')},plus:{on:ownVal('plus.on'),name:ownVal('plus.name')||'Mizu Plus',price:ownVal('plus.price'),link,perks:ownVal('plus.perks')}};
  try{await FB.db.collection('site').doc('settings').set(d);ownMerge(d);ownAds();ownDraw();gToastPage('Settings saved for everyone')}catch(x){gToastPage('Couldn\'t save just now. Try again in a moment.')}return}
 const uid=ownVal('g.uid');if(!/^[A-Za-z0-9]{20,40}$/.test(uid)){gToastPage('Paste a user ID from their Me page first');return}
 try{if(k==='give'){const days=parseInt(ownVal('g.days'),10)||0;await FB.db.collection('plans').doc(uid).set({plus:true,until:days?Date.now()+days*864e5:0,by:'owner',at:Date.now()});gToastPage('Plan given'+(days?' for '+days+' days':' for good'))}
  else{await FB.db.collection('plans').doc(uid).delete();gToastPage('Plan removed')}}catch(x){gToastPage('Couldn\'t change that plan just now.')}});
(function(){const st=document.createElement('style');st.textContent='.mzad{margin:18px auto;text-align:center}.mzad small{display:block;color:var(--mute);font-size:11px;margin-bottom:4px}.mzown h4{margin:16px 0 6px}.mzf{display:grid;gap:4px;margin:8px 0}.mzf span{font-size:13px;color:var(--mute)}.mzf input{font:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line,#ccc);background:transparent;color:inherit}.mzplan code{font-size:12px;word-break:break-all}';document.head.appendChild(st)})();
