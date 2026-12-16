/* Mizu Japanese · Reading preferences and furigana */
/* ---------- Reading preferences: furigana, translation, language ---------- */
if(S.fur==null)S.fur=true;if(S.tr==null)S.tr=false;if(!S.lang)S.lang='vi';
const JPFS=[['noto','Noto Sans JP','Gothic, like vnjpclub','"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif'],['serif','Noto Serif JP','Mincho, like a book','"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif'],['maru','Zen Maru Gothic','Soft and rounded','"Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif'],['mplus','M PLUS Rounded 1c','Round and friendly','"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif'],['klee','Klee One','Handwriting, like a textbook','"Klee One","Hiragino Mincho ProN",serif']];
const TSZ=[['s','Small',.9],['m','Normal',1],['l','Large',1.15],['xl','Extra large',1.3]];
function applySize(){const z=(TSZ.find(x=>x[0]===S.tsz)||TSZ[1])[2];try{document.documentElement.style.setProperty('--tz',z)}catch(e){}$$('[data-tsz]').forEach(b=>{const on=b.dataset.tsz===(S.tsz||'m');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function applyFont(){applySize();const f=JPFS.find(x=>x[0]===S.jpf)||JPFS[0];try{document.documentElement.style.setProperty('--jpf',f[3])}catch(e){}$$('[data-jpf]').forEach(b=>b.classList.toggle('on',b.dataset.jpf===f[0]))}
function applyPrefs(){applyFont();const r=document.documentElement.classList;r.toggle('nofur',!S.fur);r.toggle('showtr',!!S.tr);r.toggle('len',S.lang==='en');$$('[data-fur]').forEach(x=>x.checked=!!S.fur);$$('[data-tr]').forEach(x=>x.checked=!!S.tr);$$('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.lang))}
const switches=()=>`<label class="sw"><input type="checkbox" data-fur${S.fur?' checked':''}><span class="jp">ふりがな</span></label><label class="sw"><input type="checkbox" data-tr${S.tr?' checked':''}><span>Dịch · Translate</span></label>`;

/* ---------- Furigana: line up kanji with the reading line ---------- */
const KRE=/[一-鿿々〇0-9０-９]/;
const toH=t=>t.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function align(jp,rd){const r=toH(String(rd).replace(/[\s　]/g,''));const runs=[];for(const ch of jp){const k=KRE.test(ch);const l=runs[runs.length-1];if(l&&l.k===k)l.t+=ch;else runs.push({k,t:ch})}
 if(!runs.some(x=>x.k))return [[jp,'']];
 const re=new RegExp('^'+runs.map(x=>x.k?'(.+?)':'('+toH(x.t.replace(/[\s　]/g,'')).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')').join('')+'$');const m=re.exec(r);if(!m)return null;
 return runs.map((x,i)=>x.k?[x.t,m[i+1],0]:[x.t,'',0])}
function lessonStory(n){const st=F[n].st;return{title:st.t,sub:{vi:st.e,en:st.e},note:`${LN(n)} story. Uses only words and grammar up to ${LN(n)}.`,lines:st.s.map(s=>({segs:align(s[0],s[1]),jp:s[0],rd:s[1],say:s[1],tr:{en:s[2],vi:s[3]||''}})),q:st.q.map(q=>({q:q[0],a:q[1],w:[q[2],q[3]]}))}}
function storyView(o,id){
 const segH=segs=>segs.map(([t,r,nw])=>{const tt=esc(t);const inner=r?`<ruby>${tt}<rt>${esc(r)}</rt></ruby>`:tt;return nw?`<mark>${inner}</mark>`:inner}).join('');
 return `<div class="story" id="${id}"><div class="shead"><div><h3 class="jp stitle">${o.title?segH(align(o.title,o.titleRd||'')||[[o.title,'',0]]):''}</h3><p class="hint" style="margin:4px 0 0">${esc(o.sub[S.lang]||o.sub.en||o.sub.vi||'')}</p></div></div>
 <div class="sbar">${switches()}</div>
 <ol class="sent">${o.lines.map(x=>{const vi=x.tr.vi||'',en=x.tr.en||'';return `<li><div class="sj"><span class="jp">${x.segs?segH(x.segs):esc(x.jp)}</span>${spkV(x.say||x.jp,x.jp)}</div>${x.segs?'':`<div class="sr">${esc(x.rd||'')}</div>`}<div class="se">${en?`<span class="en">${esc(en)}</span>`:''}${vi?`<span class="vi" lang="vi">${esc(vi)}</span>`:''}</div></li>`}).join('')}</ol>
 <p class="hint" style="margin-top:10px">Tap a line to see its furigana and translation.${o.note?' '+esc(o.note):''}</p>
 ${o.q&&o.q.length?`<div class="sq">${o.q.map((q,qi)=>{const opts=shuffle([q.a,...q.w]);return `<p>${esc(q.q)}</p><div class="opts">${opts.map(op=>`<button class="opt" data-sq="${op===q.a?1:0}" data-grp="${id}-${qi}">${esc(op)}</button>`).join('')}</div>`}).join('')}</div>`:''}</div>`}
const storyHTML=(n,id)=>`<div class="card">${storyView(lessonStory(n),id)}</div>`;
