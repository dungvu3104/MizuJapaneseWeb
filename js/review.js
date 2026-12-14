/* Mizu Japanese · Review quiz */
/* ---------- Review quiz ---------- */
let qMode='review';
function drawQuizTab(){const t=topL();const modes=[['review',`Lesson 1 to ${LN(t)}`],['lesson',`${LN(t)} only`],['kana','Kana']];
 $('#qmodes').innerHTML=modes.map(([k,l])=>`<button class="chip${k===qMode?' on':''}" data-qm="${k}">${l}</button>`).join('');
 const build=qMode==='kana'?kanaQs:qMode==='lesson'?()=>lessonQs([topL()],6,4):()=>lessonQs(Array.from({length:topL()},(_,i)=>i+1),7,3);
 startQuiz('rq',build,()=>markDay())}
