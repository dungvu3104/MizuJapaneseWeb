/* Mizu Japanese · Daily stories and the Stories tab */
/* ---------- Saved daily stories ---------- */
if(!Array.isArray(S.dhist))S.dhist=[];
const smP=(typeof window.claude==='object'&&window.claude&&typeof window.claude.use==='function')?window.claude.use('sample').catch(()=>null):Promise.resolve(null);
let smOK=null;afterLoad(()=>smP.then(x=>{smOK=!!x;if(location.hash.slice(1)===''||location.hash==='#today')drawTodayStory()}));

/* ---------- Stories tab ---------- */
let sSel=0;
function drawStories(){const t=topL();if(sSel===0)sSel=S.dhist.length?'d0':t;
 $('#shint').textContent=`You're on ${LN(S.cur)}, so these stories only use what you've learned up to there.${S.cur>NFULL?` Lesson stories are ready up to ${LN(NFULL)} so far.`:''}`;
 let h=S.dhist.slice(0,7).map((d,i)=>`<button class="chip${sSel==='d'+i?' on':''}" data-st="d${i}">${i===0&&d.date===dk(new Date())?'Today':esc(d.date.slice(5).replace('-','/'))}</button>`).join('');
 for(let n=1;n<=NFULL;n++)h+=`<button class="chip${n===sSel?' on':''}" data-st="${n}">${LN(n)}</button>`;
 $('#schips').innerHTML=h;
 const o=typeof sSel==='string'?S.dhist[+sSel.slice(1)]?.story:lessonStory(sSel);
 $('#sbox').innerHTML=o?storyView(o,'sv'):''}
