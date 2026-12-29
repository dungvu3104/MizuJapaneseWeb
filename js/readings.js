/* Mizu Japanese · Korean and Chinese readings beside Hán Việt, each with its own switch on the Me page.
   Data: data/kanji-cjk.js (KJX). Settings live in S like the other Profile settings: S.rdHv, S.rdKo, S.rdZh
   (missing means on). Hiding is done with classes on <html>, so a switch takes effect at once. */
const rdOn=k=>S[k]!==false;
const rdX=c=>(typeof KJX==='object'&&KJX[c])||null;
function rdApply(){const r=document.documentElement.classList;const vi=typeof LANG!=='object'||LANG.vi;
 r.toggle('nohv',vi&&!rdOn('rdHv'));r.toggle('noko',!rdOn('rdKo'));r.toggle('nozh',!rdOn('rdZh'));
 $$('[data-rd]').forEach(x=>x.checked=rdOn(x.dataset.rd))}
/* Korean and Chinese reading chips for one kanji. full adds labels and the simplified Chinese form. */
function rdHTML(c,full){const x=rdX(c);if(!x)return'';const [ko,zh,f]=x;let h='';
 if(ko)h+=`<span class="rd-ko"${full?'':' title="Korean reading"'}>${full?'<i><span lang="vi">Hàn · </span>Korean</i>':''}<span lang="ko">${esc(ko)}</span></span>`;
 if(zh)h+=`<span class="rd-zh"${full?'':' title="Chinese reading"'}>${full?'<i><span lang="vi">Trung · </span>Chinese</i>':''}<span lang="zh-Latn">${esc(zh)}</span>${full&&f?`<span class="rdf" lang="zh-Hans" title="Simplified Chinese form">${esc(f)}</span>`:''}</span>`;
 return h?`<span class="rdx">${h}</span>`:''}
function rdCard(){setTimeout(rdApply);const vi=typeof LANG!=='object'||LANG.vi;
 const sw=(k,l)=>`<label class="sw"><input type="checkbox" data-rd="${k}"${rdOn(k)?' checked':''}><span>${l}</span></label>`;
 return `<div class="card sec"><h3>Kanji readings</h3><p class="hint" style="margin:0 0 10px">Kanji came from Chinese, so most have a cousin reading in Korean and Chinese too. Pick which readings show beside each kanji.</p><div class="row rdsw" style="flex-wrap:wrap;gap:10px">${vi?sw('rdHv','Hán Việt'):''}${sw('rdKo','<span lang="ko">한국어</span> Korean')}${sw('rdZh','<span lang="zh">中文</span> Chinese pinyin')}</div></div>`}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-rd]'))return;S[t.dataset.rd]=t.checked;save();rdApply()});
rdApply();document.addEventListener("DOMContentLoaded",rdApply);
