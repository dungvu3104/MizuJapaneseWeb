/* Mizu Japanese · Kanji table parsing */
const KJ={};KJT.trim().split('\n').forEach(l=>{const p=l.split('|');KJ[p[0]]={c:p[0],hv:p[1],m:p[2],parts:p[3],tip:p[4]}});
const isK=c=>/[一-鿿々]/.test(c);
const kHref=c=>'#kanji-'+c.codePointAt(0);
const KL={};const KORD=[];for(let n=1;n<=NFULL;n++)for(const w of vocab[n])for(const c of w.j)if(isK(c)&&KJ[c]&&!KL[c]){KL[c]=n;KORD.push(c)}
const kWords=c=>Object.values(vocab).flat().filter(w=>w.j.includes(c));
const hvLinks=s=>[...new Set([...String(s)].filter(c=>isK(c)&&KJ[c]&&c!=='々'))].map(c=>`<a href="${kHref(c)}" title="${esc(KJ[c].m)}">${esc(c)}<span class="rd-hv"> ${esc(KJ[c].hv)}</span>${typeof rdHTML==='function'?rdHTML(c):''}</a>`).join('');
