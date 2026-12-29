/* Mizu Japanese · Accounts: sign up, sign in, sign out and the Account card
   - Header: a "Sign in" button while signed out (Profile takes its place once signed in).
   - Sign-in window: Sign in / Create account / Forgot password, with Google or email.
   - Account card at the top of Profile: name, email, email check, change name,
     email or password, sign out (keep or clear this device), delete account.
   Uses the fb* functions from cloud-firebase.js. */
(function(){
 const d=document;
 const inClaude=()=>typeof window.claude==='object'&&window.claude&&typeof window.claude.use==='function';
 const G='<svg class="acg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
 const ex=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const toast=t=>{if(t&&typeof gToastPage==='function')gToastPage(t)};
 const okEmail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s||'').trim());
 /* none: inside Claude (no sign-in there) · setup: Firebase settings not added yet
    wait: still connecting · in / out: signed in or not */
 const PREVIEW=/[?&]acpreview\b/.test(location.search);/* ?acpreview shows the sign-in screens before Firebase is set up, to check how they look */
 function state(){if(inClaude())return 'none';if(PREVIEW&&!(typeof FB==='object'&&FB.auth))return 'out';if(typeof FB!=='object'||!FB.on)return 'setup';if(!FB.auth)return 'wait';return FB.user?'in':'out'}
 const hasPw=()=>typeof fbHasPw==='function'&&fbHasPw();
 const hasG=()=>typeof fbHasGoogle==='function'&&fbHasGoogle();

 /* ---------- the window ---------- */
 let dlg=null,view='in',last='';
 function box(){if(dlg)return dlg;dlg=d.createElement('dialog');dlg.id='acdlg';dlg.setAttribute('aria-labelledby','achd');d.body.appendChild(dlg);
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('submit',onSubmit);
  dlg.addEventListener('click',onClick);
  return dlg}
 const fld=(id,label,type,ac,extra)=>`<label class="acf"><span>${label}</span><span class="acin"><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}"${extra||''}>${type==='password'?`<button type="button" class="acey" data-acey="${id}" aria-label="Show password" aria-pressed="false">Show</button>`:''}</span></label>`;
 const gbtn=t=>`<button type="button" class="btn acbtn acg2" data-acgo>${G}<span>${t}</span></button><div class="acor"><span>or with email</span></div>`;
 const err='<p class="acerr" role="alert" hidden></p>';
 function html(v){const u=typeof FB==='object'?FB.user:null,em=u&&u.email||'';
  const x='<button type="button" class="acx" data-acclose aria-label="Close">×</button>';
  if(v==='setup')return `${x}<h3 id="achd">Accounts are coming soon</h3><p>Sign-in isn't switched on for this site yet. Your progress is saved on this device in the meantime, and you can move it with a sync code in Profile.</p><div class="row"><button type="button" class="btn pri" data-acclose>OK</button></div>`;
  if(v==='in')return `${x}<h3 id="achd">Sign in</h3><p class="hint">Your progress saves to your account and follows you to any phone or computer.</p>${gbtn('Continue with Google')}<form data-acform="in" novalidate>${fld('acem','Email','email','username email',' required inputmode="email" spellcheck="false"')}${fld('acpw','Password','password','current-password',' required')}<button type="button" class="aclink acfgt" data-acv="reset">Forgot your password?</button>${err}<button class="btn pri acgo">Sign in</button></form><p class="acsw">New to Mizu? <button type="button" class="aclink" data-acv="up">Create an account</button></p>`;
  if(v==='up')return `${x}<h3 id="achd">Create your account</h3><p class="hint">It's free. ${typeof fbHasProgress==='function'&&fbHasProgress(S)&&!S._uid?'The progress you already have on this device moves into your new account.':'Your progress will follow you to every device.'}</p>${gbtn('Sign up with Google')}<form data-acform="up" novalidate>${fld('acnm','Your name (optional)','text','nickname',' maxlength="24"')}${fld('acem','Email','email','email',' required inputmode="email" spellcheck="false"')}${fld('acpw','Password','password','new-password',' required minlength="8"')}<p class="achint">At least 8 characters.</p>${err}<button class="btn pri acgo">Create account</button></form><p class="acsw">Already have an account? <button type="button" class="aclink" data-acv="in">Sign in</button></p>`;
  if(v==='reset')return `${x}<h3 id="achd">Reset your password</h3><p class="hint">Type the email you signed up with and I'll send a link to pick a new password.</p><form data-acform="reset" novalidate>${fld('acem','Email','email','username email',` required inputmode="email" spellcheck="false" value="${ex(last)}"`)}${err}<button class="btn pri acgo">Send the link</button></form><p class="acsw"><button type="button" class="aclink" data-acv="in">Back to sign in</button></p>`;
  if(v==='sent')return `${x}<h3 id="achd">Check your email</h3><p>If there's an account for <b>${ex(last)}</b>, a reset link is on its way. It can take a minute, and it sometimes lands in spam.</p><div class="row"><button type="button" class="btn pri" data-acv="in">Back to sign in</button></div>`;
  if(v==='name')return `${x}<h3 id="achd">Your name</h3><form data-acform="name" novalidate>${fld('acnm','Name','text','nickname',` maxlength="24" value="${ex(u&&u.displayName||S.pname||'')}"`)}${err}<button class="btn pri acgo">Save</button></form>`;
  if(v==='pw')return hasPw()?`${x}<h3 id="achd">Change your password</h3><form data-acform="pw" novalidate><input type="text" name="username" autocomplete="username" value="${ex(em)}" hidden>${fld('accur','Current password','password','current-password',' required')}${fld('acpw','New password','password','new-password',' required minlength="8"')}<p class="achint">At least 8 characters.</p>${err}<button class="btn pri acgo">Change password</button></form>`
   :`${x}<h3 id="achd">Add a password</h3><p class="hint">Then you can sign in with ${ex(em)} and a password, as well as with Google.</p><form data-acform="addpw" novalidate><input type="text" name="username" autocomplete="username" value="${ex(em)}" hidden>${fld('acpw','New password','password','new-password',' required minlength="8"')}<p class="achint">At least 8 characters.</p>${err}<button class="btn pri acgo">Add password</button></form>`;
  if(v==='email')return `${x}<h3 id="achd">Change your email</h3><p class="hint">I'll send a link to the new address. Your email changes once you open it.</p><form data-acform="email" novalidate>${fld('acem','New email','email','email',' required inputmode="email" spellcheck="false"')}${hasPw()?fld('accur','Current password','password','current-password',' required'):'<p class="achint">Google will ask you to confirm it\'s you.</p>'}${err}<button class="btn pri acgo">Send the link</button></form>`;
  if(v==='out')return `${x}<h3 id="achd">Sign out?</h3><p>Your progress is saved in your account. You can keep a copy on this device, or clear it, for example on a shared computer.</p><div class="acbtns"><button type="button" class="btn pri" data-acdo="out">Sign out</button><button type="button" class="btn" data-acdo="outclear">Sign out and clear this device</button></div>`;
  if(v==='del')return `${x}<div class="dwarn" aria-hidden="true">!</div><h3 id="achd">Delete your account?</h3><p>This deletes your account and all the progress saved in it, on every device. <b>It can't be undone.</b></p><form data-acform="del" novalidate>${hasPw()?`<input type="text" name="username" autocomplete="username" value="${ex(em)}" hidden>${fld('accur','Your password','password','current-password',' required')}`:'<p class="achint">Google will ask you to confirm it\'s you.</p>'}<label class="tg"><input type="checkbox" id="acdelok"> I understand that everything will be gone</label>${err}<button class="btn dang acgo" disabled>Delete my account</button></form>`;
  return ''}
 function open(v){const b=box();view=v;b.className='acdlg acv-'+v;b.innerHTML=html(v);
  if(!b.open){if(b.showModal)b.showModal();else b.setAttribute('open','')}
  const ok=b.querySelector('#acdelok');if(ok)ok.onchange=()=>{b.querySelector('.acgo').disabled=!ok.checked};
  const f=b.querySelector('form input:not([hidden])');if(f&&matchMedia('(pointer:fine)').matches)setTimeout(()=>f.focus(),30)}
 function close(){if(dlg&&dlg.open)dlg.close()}
 function showErr(t){const e=dlg&&dlg.querySelector('.acerr');if(!e){toast(t);return}e.textContent=t;e.hidden=!t}
 function busy(on){if(!dlg)return;dlg.querySelectorAll('button,input').forEach(x=>{if(on){x.dataset.wasd=x.disabled?'1':'';x.disabled=true}else x.disabled=x.dataset.wasd==='1'});const g=dlg.querySelector('.acgo');if(g){if(on){g.dataset.t=g.textContent;g.textContent='Just a moment…'}else if(g.dataset.t)g.textContent=g.dataset.t}}
 const val=id=>{const e=dlg.querySelector('#'+id);return e?e.value:''};
 async function onSubmit(e){const f=e.target.closest('[data-acform]');if(!f)return;e.preventDefault();const k=f.dataset.acform;let r='';
  const em=val('acem').trim(),pw=val('acpw'),cur=val('accur');
  if(['in','up','reset','email'].includes(k)&&!okEmail(em))return showErr('Type a full email address, like name@example.com.');
  if(['in'].includes(k)&&!pw)return showErr('Type your password.');
  if(['up','pw','addpw'].includes(k)&&pw.length<8)return showErr('Pick a password with at least 8 characters.');
  if(['pw','email','del'].includes(k)&&hasPw()&&!cur)return showErr('Type your current password.');
  last=em||last;showErr('');busy(true);
  if(k==='in')r=await fbEmailIn(em,pw);
  else if(k==='up')r=await fbEmailUp(val('acnm'),em,pw);
  else if(k==='reset')r=await fbReset(em);
  else if(k==='name')r=await fbSetName(val('acnm'));
  else if(k==='pw')r=await fbSetPassword(cur,pw);
  else if(k==='addpw')r=await fbAddPassword(pw);
  else if(k==='email')r=await fbSetEmail(cur,em);
  else if(k==='del')r=await fbDeleteAccount(cur);
  busy(false);if(r)return showErr(r);
  if(k==='reset')return open('sent');
  close();
  toast({in:'Signed in. Welcome back!',up:'Account made. Check your email for a link to confirm your address.',name:'Name saved',pw:'Password changed',addpw:'Password added. You can sign in either way now.',email:'Link sent to '+em+'. Open it to finish changing your email.',del:'Your account and its progress are deleted.'}[k]||'');
  up()}
 async function onClick(e){const t=e.target.closest&&e.target.closest('[data-acclose],[data-acv],[data-acgo],[data-acey],[data-acdo]');if(!t)return;e.preventDefault();
  if(t.hasAttribute('data-acclose'))return close();
  if(t.dataset.acv){const em=dlg.querySelector('#acem');if(em&&em.value)last=em.value.trim();return open(t.dataset.acv)}
  if(t.hasAttribute('data-acey')){const i=dlg.querySelector('#'+t.dataset.acey);if(!i)return;const sh=i.type==='password';i.type=sh?'text':'password';t.textContent=sh?'Hide':'Show';t.setAttribute('aria-pressed',sh);t.setAttribute('aria-label',sh?'Hide password':'Show password');return}
  if(t.hasAttribute('data-acgo')){showErr('');busy(true);const r=await fbGoogle();busy(false);if(r)return showErr(r);if(FB.user){close();toast('Signed in. Welcome!')}return}
  if(t.dataset.acdo){busy(true);await fbSignOut(t.dataset.acdo==='outclear');busy(false);close();up()}}

 /* ---------- open from anywhere ---------- */
 function signIn(v){const s=state();if(s==='none')return;if(s==='setup')return open('setup');
  if(s==='wait')return toast('Connecting to sign-in… try again in a moment.');
  if(s==='out')open(v||'in')}
 window.acctOpen=signIn;

 /* ---------- header button ---------- */
 let hb=null;
 function head(){const acct=d.getElementById('sxacct');if(!acct)return;
  if(!hb){hb=d.createElement('button');hb.type='button';hb.className='sxsign';hb.id='sxsign';hb.dataset.acin='';
   hb.textContent='Sign in';acct.parentNode.insertBefore(hb,acct)}
  const s=state();hb.hidden=(s==='in'||s==='none')}

 /* ---------- Account card in Profile ---------- */
 function cardHtml(){const s=state();if(s==='none')return '';
  if(s==='in'){const u=FB.user,nm=u.displayName||S.pname||'',em=u.email||'';
   const pic=u.photoURL?`<img src="${ex(u.photoURL)}" alt="" referrerpolicy="no-referrer">`:`<span>${ex((nm||em||'?').trim().charAt(0).toUpperCase())}</span>`;
   const ways=[hasG()&&'Google',hasPw()&&'email and password'].filter(Boolean).join(' or ');
   const ver=em&&!u.emailVerified?`<div class="acver"><p><b>Confirm your email.</b> I sent a link to ${ex(em)}. Open it so you can always get back into your account.</p><div class="row"><button type="button" class="btn sm" data-acdo2="verify">Send the link again</button><button type="button" class="btn sm" data-acdo2="reload">I've confirmed it</button></div></div>`:'';
   return `<h3>Account</h3><div class="acrow"><div class="acpic">${pic}</div><div class="acwho"><b>${ex(nm||'Signed in')}</b><span>${ex(em)}${em&&u.emailVerified?' <i class="acok" title="Email confirmed">✓</i>':''}</span>${ways?`<small>Signs in with ${ways}</small>`:''}</div></div>${ver}
   <div class="acacts"><button type="button" class="btn sm" data-acop="name">Change name</button>${em?`<button type="button" class="btn sm" data-acop="pw">${hasPw()?'Change password':'Add a password'}</button><button type="button" class="btn sm" data-acop="email">Change email</button>`:''}<button type="button" class="btn sm" data-acop="out">Sign out</button></div>
   <p class="hint" style="margin:12px 0 0">Your progress saves to this account and follows you to any device where you sign in.</p>
   <details class="acdz"><summary>Delete account</summary><p class="hint">This removes your account and everything saved in it.</p><button type="button" class="btn dang sm" data-acop="del">Delete my account…</button></details>`}
  if(s==='setup')return `<h3>Account</h3><p class="hint" style="margin:0">Accounts aren't switched on for this site yet. Your progress is saved on this device, and you can move it with a sync code below.</p>`;
  return `<h3>Account</h3><p class="hint" style="margin:0 0 12px">${s==='wait'?'Connecting to sign-in…':'You\'re not signed in. Make a free account so your progress saves online and follows you to any phone or computer.'}</p><div class="row"><button type="button" class="btn pri" data-acin="up">Create an account</button><button type="button" class="btn" data-acin="in">Sign in</button></div>`}
 function card(){const v=d.getElementById('v-me');if(!v||!v.firstElementChild)return;
  const html=cardHtml();let b=d.getElementById('mzacct');
  if(!html){if(b)b.remove();return}
  if(b){if(b.dataset.h!==html){b.innerHTML=html;b.dataset.h=html}return}
  b=d.createElement('div');b.id='mzacct';b.className='card sec';b.innerHTML=html;b.dataset.h=html;
  const top=v.querySelector('.pfc');if(top&&top.parentNode===v)v.insertBefore(b,top.nextSibling);else v.insertBefore(b,v.firstChild)}

 function up(){head();card()}
 window.acctUp=up;
 d.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('[data-acin],[data-acout],[data-acop],[data-acdo2]');if(!t||(dlg&&dlg.contains(t)))return;e.preventDefault();
  if(t.hasAttribute('data-acout'))return open('out');
  if(t.dataset.acop){if(state()==='in')open(t.dataset.acop);return}
  if(t.dataset.acdo2==='verify'){const r=await fbVerify();toast(r||'Link sent. Check your inbox, and your spam folder too.');return}
  if(t.dataset.acdo2==='reload'){await fbReload();toast(FB.user&&FB.user.emailVerified?'Email confirmed. Thank you!':'Not confirmed yet. Open the link in the email first.');return}
  signIn(t.dataset.acin||'in')});
 /* when someone comes back from the email link, check if their email is confirmed now */
 d.addEventListener('visibilitychange',()=>{if(!d.hidden&&state()==='in'&&FB.user.email&&!FB.user.emailVerified&&typeof fbReload==='function')fbReload()});
 if(typeof drawCloud==='function'){const dc=drawCloud;window.drawCloud=drawCloud=function(){const r=dc.apply(this,arguments);up();return r}}
 const go=()=>{up();const v=d.getElementById('v-me');if(v)new MutationObserver(()=>{if(!d.getElementById('mzacct'))card()}).observe(v,{childList:true})};
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',go);else go();
 setTimeout(up,1500);setTimeout(up,5000);
})();
