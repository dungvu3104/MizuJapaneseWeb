/* Mizu Japanese · English version and the owner's Vietnamese switch.
   Everyone sees English. The owner, once signed in, sees Vietnamese too and
   can turn it on or off in the owner panel on the Me page (see js/owner.js). */
var LANG={owner:false,vi:false};
(function(){let o=false,v=true;try{o=localStorage.getItem('mizu_owner')==='1';v=localStorage.getItem('mizu_vi')!=='0'}catch(e){}
 LANG.owner=o;LANG.vi=o&&v;
 const r=document.documentElement;r.classList.toggle('novi',!LANG.vi);
 if(!LANG.vi){
  if(typeof S==='object'&&S)S.lang='en';
  // Kanji in English: ON reading in place of Hán Việt, English meaning and parts, no Vietnamese memory tip.
  if(typeof VI==='object'&&typeof VIEN==='object'&&VIEN.length===VI.length)VIEN.forEach((t,i)=>VI[i]=t);
  if(typeof KJ==='object'&&typeof KJE==='object')for(const c in KJ){const e=KJE[c];if(!e)continue;const k=KJ[c];k.hv=e[0]||k.hv;k.kun=e[1];k.m=e[2];k.parts=e[3];k.tip=''}
  const st=document.createElement('style');st.id='novi-css';
  st.textContent='html.novi [lang=vi],html.novi .vi,html.novi .vim,html.novi .vi-l,html.novi .fwvi,html.novi .fsv,html.novi .ktip,html.novi [data-lang=vi]{display:none!important}html.novi #v-kanji>h2:first-child::before{content:"漢字 · Kanji"}';
  document.head.appendChild(st);
 }
})();
/* Bilingual labels such as "Ví dụ · Examples" keep only their English side. */
const VIRX=/[ăâđêôơưĂÂĐÊÔƠƯạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ]/;
const VIPH=[[/Hán Việt reading/g,'reading'],[/Hán Việt/g,'reading'],[/Hán tự/g,'Kanji'],[/\bbài (\d+)/g,'Lesson $1']];
const VIRX2=/[àáèéìíòóùúýõãÀÁÈÉÌÍÒÓÙÚÝÕÃ]/,VIBAI=/(^|[^\p{L}])[Bb]ài(?![\p{L}])/u;
let viPair=false;const viT=x=>VIRX.test(x)||VIBAI.test(x)||(viPair&&VIRX2.test(x));
function viStrip(t){viPair=/\s·\s/.test(t);if(!viT(t))return null;let s=t;for(const [a,b] of VIPH)s=s.replace(a,b);if(!viT(s))return s;
 const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],segs=s.trim().split(/\s+·\s+/);
 if(segs.length<2){const ss=s.split(/(?<=[.!?])\s+/),kp=ss.filter(x=>!viT(x));return kp.length&&kp.length<ss.length?lead+kp.join(' ').trim()+trail:(s===t?null:s)}
 const keep=segs.filter(x=>!viT(x));
 if(!keep.length||keep.length===segs.length)return s===t?null:s;
 return lead+keep.join(' · ')+trail}
function viWalk(root){if(LANG.vi||!root)return;
 if(root.nodeType===3){const p=root.parentElement;if(p&&p.closest('[lang=vi],script,style'))return;const n=viStrip(root.nodeValue);if(n!=null&&n!==root.nodeValue)root.nodeValue=n;return}
 if(root.nodeType!==1)return;if(root.matches('script,style,[lang=vi]'))return;
 for(const a of ['title','aria-label','placeholder']){const v=root.getAttribute(a);if(v){const n=viStrip(v);if(n!=null&&n!==v)root.setAttribute(a,n)}}
 const w=document.createTreeWalker(root,5,{acceptNode:n=>n.nodeType===1&&n.matches('script,style,[lang=vi]')?2:1});
 let n;const todo=[];while((n=w.nextNode()))todo.push(n);
 for(const x of todo){if(x.nodeType===3){const v=viStrip(x.nodeValue);if(v!=null&&v!==x.nodeValue)x.nodeValue=v}else for(const a of ['title','aria-label','placeholder']){const v=x.getAttribute(a);if(v){const m=viStrip(v);if(m!=null&&m!==v)x.setAttribute(a,m)}}}}
if(!LANG.vi){const go=()=>{viWalk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')viWalk(m.target);else if(m.type==='attributes')viWalk(m.target);else m.addedNodes.forEach(viWalk)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder']})};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
