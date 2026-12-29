/* Mizu Japanese · Accounts and cloud save with Firebase
   Used when the page is not running inside Claude.
   - Sign in with Google, or with an email and password (sign up, sign in,
     password reset, email check, change name, email or password, delete account).
   - Progress (the S object) is kept in Firestore at users/{uid}, one document
     per person, as {json, t, dev}. It syncs live between devices.
   - S._uid says which account the copy on this device belongs to. Progress made
     while signed out is added to the account the first time someone signs in. */
var FB={on:false,auth:null,db:null,user:null,busy:false,unsub:null,dev:''};
const FBV='10.14.1';
try{FB.dev=localStorage.getItem('mizu_dev')||'';if(!FB.dev){FB.dev=Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem('mizu_dev',FB.dev)}}catch(e){FB.dev='d'+Date.now()}
function fbConf(){const c=window.MIZU_FIREBASE;return c&&c.apiKey&&c.projectId?c:null}
function fbLoad(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)})}
function fbRefresh(){if(typeof drawCloud==='function')drawCloud();if(typeof acctUp==='function')acctUp()}
async function fbInit(){const c=fbConf();if(!c)return false;FB.on=true;CLOUD.st='wait';fbRefresh();
 try{const b='https://www.gstatic.com/firebasejs/'+FBV+'/';
  await fbLoad(b+'firebase-app-compat.js');await Promise.all([fbLoad(b+'firebase-auth-compat.js'),fbLoad(b+'firebase-firestore-compat.js')]);
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(c);
  FB.auth=app.auth();FB.db=app.firestore();
  try{FB.auth.useDeviceLanguage()}catch(e){}
  try{await FB.auth.getRedirectResult()}catch(e){fbToast(fbErr(e))}
  FB.auth.onAuthStateChanged(u=>{const was=FB.user;FB.user=u||null;
   if(u){if(!was||was.uid!==u.uid)fbAttach(u)}else fbDetach();
   fbRefresh();if(typeof ownAuth==='function')ownAuth(FB.user)});
  if(typeof ownLoadSite==='function')ownLoadSite();
 }catch(e){CLOUD.st='err';fbRefresh()}
 return true}
const fbToast=t=>{if(t&&typeof gToastPage==='function')gToastPage(t)};
const fbUrl=()=>location.origin+location.pathname;

/* ---------- progress: carry over, newest wins, live sync ---------- */
function fbHasProgress(o){o=o||{};const n=x=>x&&typeof x==='object'?Object.keys(x).length:0;
 return !!((o.days&&o.days.length)||n(o.best)||n(o.gbest)||n(o.ticks)||n(o.act)||n(o.seen)||n(o.sd))}
/* Adds what was done on this device to what the account already has:
   lists are joined, counts and scores keep the higher number, settings keep the account's. */
function fbMerge(acc,dev){
 if(Array.isArray(acc)&&Array.isArray(dev)){if(acc.every(x=>x===null||typeof x!=='object')&&dev.every(x=>x===null||typeof x!=='object')){const out=acc.slice();for(const x of dev)if(!out.includes(x))out.push(x);return out}return acc.length>=dev.length?acc:dev}
 if(acc&&dev&&typeof acc==='object'&&typeof dev==='object'&&!Array.isArray(acc)&&!Array.isArray(dev)){const out=Object.assign({},acc);for(const k of Object.keys(dev))out[k]=k in acc?fbMerge(acc[k],dev[k]):dev[k];return out}
 if(typeof acc==='number'&&typeof dev==='number')return Math.max(acc,dev);
 return acc===undefined?dev:acc}
function fbLocalSave(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
/* Redraw quietly after progress came in from another device, but never in the middle of a lesson or game */
function fbRedraw(){try{if(typeof applyPrefs==='function')applyPrefs()}catch(e){}try{if(typeof applyTheme==='function')applyTheme()}catch(e){}
 const h=(location.hash||'#today').slice(1).split('/')[0];if(['','today','me','lessons','kanji','review'].includes(h)&&typeof route==='function'){try{route()}catch(e){}}}
function fbPayload(){let j=JSON.stringify(S);if(j.length>900000){const c=Object.assign({},S);delete c.pimg;delete c.pimgo;j=JSON.stringify(c)}return {json:j,t:S._t||Date.now(),dev:FB.dev}}
async function fbAttach(u){CLOUD.st='wait';CLOUD.ref=null;fbRefresh();
 try{const ref=FB.db.collection('users').doc(u.uid);
  const snap=await Promise.race([ref.get(),new Promise((_,r)=>setTimeout(()=>r(new Error('slow')),12000))]);
  if(FB.user!==u)return;
  const mine=S._uid,d=snap.exists?(snap.data()||{}):null;let rem=null;if(d){try{rem=JSON.parse(d.json)}catch(e){rem=null}}
  let push=false,msg='';
  if(rem){
   if(!mine){if(fbHasProgress(S)){const keep=S.pimg&&!rem.pimg?{pimg:S.pimg,pimgo:S.pimgo}:{};adopt(Object.assign(fbMerge(rem,S),keep));S._t=Date.now();push=true;msg='Your progress on this device was added to your account.'}else adopt(rem)}
   else if(mine===u.uid){if((d.t||0)>(S._t||0))adopt(rem);else if((S._t||0)>(d.t||0))push=true}
   else adopt(rem)/* this device held another account's copy: show this account's own progress */
  }else{
   if(mine&&mine!==u.uid)adopt({});/* new account on a device that held someone else's progress: start fresh */
   push=true}
  if(!S.pname&&u.displayName)S.pname=u.displayName.slice(0,24);
  S._uid=u.uid;S._t=S._t||Date.now();fbLocalSave();
  CLOUD.ref=ref;CLOUD.st='ok';CLOUD.at=d&&d.t||0;
  if(push){CLOUD.dirty=true;await cloudWrite()}
  fbWatch(ref);fbRedraw();if(msg)fbToast(msg);
 }catch(e){CLOUD.st='err';if(FB.user===u)setTimeout(()=>{if(FB.user===u&&!CLOUD.ref)fbAttach(u)},15000)}
 fbRefresh()}
function fbWatch(ref){if(FB.unsub){FB.unsub();FB.unsub=null}
 FB.unsub=ref.onSnapshot(snap=>{if(!snap.exists||snap.metadata.hasPendingWrites)return;const d=snap.data()||{};
  CLOUD.at=Math.max(CLOUD.at||0,d.t||0);
  if(d.dev===FB.dev||(d.t||0)<=(S._t||0)){fbRefresh();return}
  let o;try{o=JSON.parse(d.json)}catch(e){return}
  o._uid=FB.user&&FB.user.uid;adopt(o);S._t=d.t;fbLocalSave();fbRedraw();fbRefresh()},
  ()=>{CLOUD.st='err';fbRefresh()})}
function fbDetach(){if(FB.unsub){FB.unsub();FB.unsub=null}CLOUD.ref=null;CLOUD.st='signin';CLOUD.at=0}

/* ---------- sign in, sign up, sign out ---------- */
const FBE={
 'auth/invalid-email':'That email address doesn\'t look right.',
 'auth/missing-email':'Type your email address first.',
 'auth/missing-password':'Type your password.',
 'auth/invalid-credential':'The email or password is wrong. Check them, or reset your password.',
 'auth/invalid-login-credentials':'The email or password is wrong. Check them, or reset your password.',
 'auth/wrong-password':'The password is wrong. Try again, or reset your password.',
 'auth/user-not-found':'There\'s no account with that email yet. You can create one.',
 'auth/email-already-in-use':'That email already has an account. Sign in instead, with your password or with Google.',
 'auth/weak-password':'Pick a longer password, at least 8 characters.',
 'auth/password-does-not-meet-requirements':'That password is too simple. Use at least 8 characters with letters and numbers.',
 'auth/too-many-requests':'Too many tries for now. Wait a few minutes and try again.',
 'auth/network-request-failed':'No connection just now. Check your internet and try again.',
 'auth/operation-not-allowed':'Sign-in with email isn\'t switched on for this site yet.',
 'auth/admin-restricted-operation':'Sign-up isn\'t switched on for this site yet.',
 'auth/unauthorized-domain':'Sign-in isn\'t switched on for this web address yet.',
 'auth/requires-recent-login':'For safety, sign in again first, then try once more.',
 'auth/user-disabled':'This account has been switched off.',
 'auth/account-exists-with-different-credential':'That email already has an account with another way of signing in. Sign in that way first.',
 'auth/credential-already-in-use':'That sign-in already belongs to another account.',
 'auth/provider-already-linked':'This account already has a password.',
 'auth/user-mismatch':'That\'s a different account. Use the one you\'re signed in with.',
 'auth/popup-blocked':'Your browser blocked the sign-in window.'};
function fbErr(e){const k=e&&e.code||'';if(k==='auth/popup-closed-by-user'||k==='auth/cancelled-popup-request')return '';return FBE[k]||'That didn\'t work just now. Try again in a moment.'}
async function fbGoogle(){if(!FB.auth)return 'Sign-in isn\'t ready yet.';if(FB.busy)return '';FB.busy=true;const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});let r='';
 try{await FB.auth.signInWithPopup(p)}catch(e){const k=e&&e.code||'';
  if(k==='auth/popup-blocked'||k==='auth/operation-not-supported-in-this-environment'){try{await FB.auth.signInWithRedirect(p)}catch(e2){r=fbErr(e2)}}else r=fbErr(e)}
 FB.busy=false;return r}
async function fbSignIn(){const r=await fbGoogle();if(r)fbToast(r)}/* kept for older buttons */
async function fbEmailIn(email,pw){if(!FB.auth)return 'Sign-in isn\'t ready yet.';try{await FB.auth.signInWithEmailAndPassword(email.trim(),pw);return ''}catch(e){return fbErr(e)}}
async function fbEmailUp(name,email,pw){if(!FB.auth)return 'Sign-in isn\'t ready yet.';
 try{const c=await FB.auth.createUserWithEmailAndPassword(email.trim(),pw);const u=c.user;name=(name||'').replace(/\s+/g,' ').trim().slice(0,24);
  if(name){try{await u.updateProfile({displayName:name})}catch(e){}if(!S.pname){S.pname=name;save()}}
  try{await u.sendEmailVerification({url:fbUrl()})}catch(e){}
  fbRefresh();return ''}catch(e){return fbErr(e)}}
async function fbReset(email){if(!FB.auth)return 'Sign-in isn\'t ready yet.';
 try{await FB.auth.sendPasswordResetEmail(email.trim(),{url:fbUrl()});return ''}catch(e){const k=e&&e.code||'';if(k==='auth/user-not-found')return '';return fbErr(e)}}
async function fbVerify(){const u=FB.user;if(!u)return '';try{await u.sendEmailVerification({url:fbUrl()});return ''}catch(e){return fbErr(e)}}
async function fbReload(){const u=FB.user;if(!u)return;try{await u.reload();FB.user=FB.auth.currentUser;if(FB.user&&FB.user.emailVerified){try{await FB.user.getIdToken(true)}catch(e){}if(typeof ownAuth==='function')ownAuth(FB.user)}}catch(e){}fbRefresh()}
const fbHasPw=()=>!!(FB.user&&FB.user.providerData.some(p=>p.providerId==='password'));
const fbHasGoogle=()=>!!(FB.user&&FB.user.providerData.some(p=>p.providerId==='google.com'));
async function fbReauth(pw){const u=FB.user;if(!u)throw {code:'auth/user-mismatch'};
 if(fbHasPw()){if(!pw)throw {code:'auth/missing-password'};return u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pw))}
 return u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider())}
async function fbSetName(name){const u=FB.user;if(!u)return '';name=(name||'').replace(/\s+/g,' ').trim().slice(0,24);
 try{await u.updateProfile({displayName:name||null});S.pname=name;if(!name)delete S.pname;save();fbRefresh();return ''}catch(e){return fbErr(e)}}
async function fbSetPassword(cur,pw){const u=FB.user;if(!u)return '';try{await fbReauth(cur);await u.updatePassword(pw);return ''}catch(e){return fbErr(e)}}
async function fbSetEmail(cur,email){const u=FB.user;if(!u)return '';try{await fbReauth(cur);await u.verifyBeforeUpdateEmail(email.trim(),{url:fbUrl()});return ''}catch(e){return fbErr(e)}}
async function fbAddPassword(pw){const u=FB.user;if(!u||!u.email)return '';try{await u.linkWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pw));fbRefresh();return ''}catch(e){return fbErr(e)}}
async function fbSignOut(clear){if(!FB.auth)return;if(CLOUD.dirty){clearTimeout(CLOUD.tm);try{await cloudWrite()}catch(e){}}
 if(FB.unsub){FB.unsub();FB.unsub=null}CLOUD.ref=null;
 try{await FB.auth.signOut()}catch(e){}
 if(clear){adopt({});fbLocalSave();fbRedraw();fbToast('Signed out. This device starts fresh, and your progress is safe in your account.')}
 else fbToast('Signed out. A copy of your progress stays on this device.')}
async function fbDeleteAccount(cur){const u=FB.user;if(!u)return '';
 try{await fbReauth(cur);if(FB.unsub){FB.unsub();FB.unsub=null}CLOUD.ref=null;clearTimeout(CLOUD.tm);CLOUD.dirty=false;
  try{await FB.db.collection('users').doc(u.uid).delete()}catch(e){}
  await u.delete();adopt({});fbLocalSave();fbRedraw();return ''}catch(e){return fbErr(e)}}

/* ---------- words for the Sync card in Profile ---------- */
function fbCloudMsg(tm){const u=FB.user,who=u?(u.email||u.displayName||'your account'):'';
 return {wait:['wait','Connecting to your account…','Your progress is already saved on this device.'],
  signin:['off','Saved on this device only','Sign in and your progress saves to your account, so it follows you to any phone or computer.'],
  ok:['ok','Synced to your account','Signed in as '+who+'. Changes show up on your other devices within a few seconds.'+(tm?' Last saved '+tm+'.':'')],
  err:['err','Couldn\'t reach your account just now','Your progress is still saved on this device, and it will sync when the connection comes back.'],
  off:['off','Saved on this device only','']}}
function fbButtons(){return ''}/* Sign in and Sign out live in the Account card (js/account.js) */
