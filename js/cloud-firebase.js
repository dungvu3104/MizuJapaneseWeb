/* Mizu Japanese · Google sign-in and cloud save with Firebase
   Used when the page is not running inside Claude. Progress (the S object)
   is kept in Firestore at users/{uid}, one document per person. */
var FB={on:false,auth:null,db:null,user:null,busy:false};
const FBV='10.14.1';
function fbConf(){const c=window.MIZU_FIREBASE;return c&&c.apiKey&&c.projectId?c:null}
function fbLoad(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)})}
async function fbInit(){const c=fbConf();if(!c)return false;FB.on=true;CLOUD.st='wait';drawCloud();
 try{const b='https://www.gstatic.com/firebasejs/'+FBV+'/';
  await fbLoad(b+'firebase-app-compat.js');await Promise.all([fbLoad(b+'firebase-auth-compat.js'),fbLoad(b+'firebase-firestore-compat.js')]);
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(c);
  FB.auth=app.auth();FB.db=app.firestore();
  try{await FB.auth.getRedirectResult()}catch(e){}
  FB.auth.onAuthStateChanged(u=>{FB.user=u||null;if(u)fbAttach(u);else{CLOUD.ref=null;CLOUD.st='signin';CLOUD.at=0;drawCloud()}if(typeof ownAuth==='function')ownAuth(FB.user)});
  if(typeof ownLoadSite==='function')ownLoadSite();
 }catch(e){CLOUD.st='err';drawCloud()}
 return true}
async function fbAttach(u){CLOUD.st='wait';drawCloud();
 try{const ref=FB.db.collection('users').doc(u.uid);
  const snap=await Promise.race([ref.get(),new Promise((_,r)=>setTimeout(()=>r(new Error('slow')),10000))]);
  if(FB.user!==u)return;
  if(snap.exists){const d=snap.data()||{};if((d.t||0)>(S._t||0)){try{adopt(JSON.parse(d.json))}catch(e){}}CLOUD.ref=ref;CLOUD.st='ok';CLOUD.at=d.t||0;if((S._t||0)>(d.t||0))cloudPush()}
  else{CLOUD.ref=ref;CLOUD.st='ok';if(S._t)cloudPush()}
 }catch(e){CLOUD.st='err'}drawCloud()}
async function fbSignIn(){if(!FB.auth||FB.busy)return;FB.busy=true;const p=new firebase.auth.GoogleAuthProvider();
 try{await FB.auth.signInWithPopup(p)}catch(e){const k=e&&e.code||'';
  if(k==='auth/popup-blocked'||k==='auth/operation-not-supported-in-this-environment'){try{await FB.auth.signInWithRedirect(p)}catch(e2){gToastPage('Sign-in didn\'t work just now. Try again in a moment.')}}
  else if(k!=='auth/popup-closed-by-user'&&k!=='auth/cancelled-popup-request')gToastPage(k==='auth/unauthorized-domain'?'Sign-in isn\'t switched on for this web address yet.':'Sign-in didn\'t work just now. Try again in a moment.')}
 FB.busy=false}
async function fbSignOut(){if(!FB.auth)return;if(CLOUD.dirty){clearTimeout(CLOUD.tm);await cloudWrite()}try{await FB.auth.signOut()}catch(e){}gToastPage('Signed out. Your progress stays on this device too.')}
function fbCloudMsg(tm){const u=FB.user,who=u?(u.email||u.displayName||'your Google account'):'';
 return {wait:['wait','Connecting to your account…','Your progress is already saved on this device.'],
  signin:['off','Saved on this device only','Sign in with Google and your progress saves online, so it follows you to any phone or computer.'],
  ok:['ok','Synced to your Google account','Signed in as '+who+'. Your progress follows you to any device where you sign in.'+(tm?' Last saved '+tm+'.':'')],
  err:['err','Couldn\'t reach your account just now','Your progress is still saved on this device, and it will sync when the connection comes back.'],
  off:['off','Saved on this device only','']}}
function fbButtons(){return '';/* Sign in and Sign out now live in the Account card (js/account.js) */
 if(!FB.on||!FB.auth)return '';return FB.user?'<div class="row" style="margin-top:10px"><button class="btn" data-fb="out">Sign out</button></div>':'<div class="row" style="margin-top:10px"><button class="btn pri" data-fb="in">Sign in with Google</button></div>'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fb]');if(!b)return;e.preventDefault();if(b.dataset.fb==='in')fbSignIn();else fbSignOut()});
