/* Mizu Japanese · Dojo shop, quests and shared run rules */
/* ---------- Dojo shop, quest board and shared run rules for every game ---------- */
const GUP={
 charm:{n:'Omamori charm',jp:'お守り',d:'+1 heart at the start of every run',max:2,c:[60,150]},
 shield:{n:'Bamboo shield',jp:'竹の盾',d:'Blocks one lost heart per run, per level',max:2,c:[40,120]},
 focus:{n:'Calm focus',jp:'集中',d:'A wrong answer keeps half your combo',max:1,c:[80]},
 luck:{n:'Lucky cat',jp:'招き猫',d:'+25% gold from every run, per level',max:2,c:[50,140]}
};
function gUp(k){S.gup=S.gup||{};return S.gup[k]||0}
function gGold(){return S.gold||0}
function gMaxH(){return 3+gUp('charm')}
function gRunInit(){return {maxH:gMaxH(),shield:gUp('shield'),fever:0,maxC:0,fevers:0,_new:1,_ls:0,_lc:0,bulls:0,bosses:0,crits:0,gold:0,qdone:[],panel:null}}
function gPop(t,big){const st=$('#gstage');try{const e=document.createElement('div');e.className='gpop'+(big?' big':'');e.textContent=t;e.style.left=(40+Math.random()*20)+'%';st.appendChild(e);setTimeout(()=>{try{e.remove()}catch(_){}},950)}catch(_){}}
function gStamp(a,b){const e=$('#gstamp');if(!e)return;e.innerHTML=`<b>${esc(a)}</b>${b?`<small class="jp">${esc(b)}</small>`:''}`;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(GM.stt);GM.stt=setTimeout(()=>e.classList.remove('on'),1200)}
function gFx(){const v=$('#gvig');if(GM.state!=='play'){if(v){v.classList.remove('fever');v.classList.remove('low')}return}
 if(GM._new){GM._new=0;GM._ls=GM.score;GM._lc=0;gStamp('Start!','はじめ')}
 const d=GM.score-(GM._ls||0);GM._ls=GM.score;
 if(d>0){GM.hs=d>=40?.12:.07;gPop('+'+d,d>=40);if(v){v.classList.remove('good');void v.offsetWidth;v.classList.add('good')}}
 if(GM.combo>(GM._lc||0)&&(GM.combo===3||GM.combo===5||GM.combo%10===0))gStamp(GM.combo+' Combo!','連撃');
 GM._lc=GM.combo;
 if(v){v.classList.toggle('fever',GM.fever>0);v.classList.toggle('low',GM.hearts===1&&(GM.maxH||3)>1)}}
