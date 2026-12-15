/* Mizu Japanese · Sign in and sign out
   A "Sign in" button in the site header while signed out, and an Account card
   at the top of Profile with Sign in with Google or Sign out.
   Uses fbSignIn / fbSignOut from cloud-firebase.js. */
(function(){
 const d=document;
 const inClaude=()=>typeof window.claude==='object'&&window.claude&&typeof window.claude.use==='function';
 const G='<svg class="acg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
 const ex=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const toast=t=>{if(typeof gToastPage==='function')gToastPage(t)};
 /* none: inside Claude (no Google sign-in there) · setup: Firebase settings not added yet
    wait: still connecting · in / out: signed in or not */
 function state(){if(inClaude())return 'none';if(typeof FB!=='object'||!FB.on)return 'setup';if(!FB.auth)return 'wait';return FB.user?'in':'out'}
 function signIn(){const s=state();
  if(s==='setup')return toast('Sign-in turns on once the site\'s Firebase settings are added.');
  if(s==='wait')return toast('Connecting to sign-in… try again in a moment.');
  if(s==='out'&&typeof fbSignIn==='function')fbSignIn()}
 function signOut(){if(state()==='in'&&typeof fbSignOut==='function')fbSignOut()}

 /* Header button: plain "Sign in", shown only while signed out (Profile takes its place once signed in) */
 let hb=null;
 function head(){const acct=d.getElementById('sxacct');if(!acct)return;
  if(!hb){hb=d.createElement('button');hb.type='button';hb.className='sxsign';hb.id='sxsign';hb.dataset.acin='';
   hb.textContent='Sign in';acct.parentNode.insertBefore(hb,acct)}
  const s=state();hb.hidden=(s==='in'||s==='none')}

 /* Account card in Profile */
 function cardHtml(){const s=state();if(s==='none')return '';
  if(s==='in'){const u=FB.user,nm=u.displayName||'',em=u.email||'';
   const pic=u.photoURL?`<img src="${ex(u.photoURL)}" alt="" referrerpolicy="no-referrer">`:`<span>${ex((nm||em||'?').trim().charAt(0).toUpperCase())}</span>`;
   return `<h3>Account</h3><div class="acrow"><div class="acpic">${pic}</div><div class="acwho"><b>${ex(nm||'Signed in')}</b><span>${ex(em)}</span></div><button type="button" class="btn" data-acout>Sign out</button></div><p class="hint" style="margin:10px 0 0">Your progress saves to this Google account and follows you to any device where you sign in.</p>`}
  return `<h3>Account</h3><p class="hint" style="margin:0 0 12px">${s==='wait'?'Connecting to sign-in…':'You\'re not signed in. Sign in with Google so your progress saves online and follows you to any phone or computer.'}</p><div class="row"><button type="button" class="btn pri acbtn" data-acin>${G}<span>Sign in with Google</span></button></div>`}
 function card(){const v=d.getElementById('v-me');if(!v||!v.firstElementChild)return;
  const html=cardHtml();let box=d.getElementById('mzacct');
  if(!html){if(box)box.remove();return}
  if(box){if(box.dataset.h!==html){box.innerHTML=html;box.dataset.h=html}return}
  box=d.createElement('div');box.id='mzacct';box.className='card sec';box.innerHTML=html;box.dataset.h=html;
  const top=v.querySelector('.pfc');if(top&&top.parentNode===v)v.insertBefore(box,top.nextSibling);else v.insertBefore(box,v.firstChild)}

 function up(){head();card()}
 d.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-acin],[data-acout]');if(!t)return;e.preventDefault();if(t.hasAttribute('data-acout'))signOut();else signIn()});
 /* drawCloud runs whenever sign-in changes, so refresh the buttons after it */
 if(typeof drawCloud==='function'){const dc=drawCloud;window.drawCloud=drawCloud=function(){const r=dc.apply(this,arguments);up();return r}}
 const go=()=>{up();const v=d.getElementById('v-me');if(v)new MutationObserver(()=>{if(!d.getElementById('mzacct'))card()}).observe(v,{childList:true})};
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',go);else go();
 setTimeout(up,1500);setTimeout(up,5000);
})();
