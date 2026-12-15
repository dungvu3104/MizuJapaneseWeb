/* Mizu Japanese · Game library */
/* ---------- Game library ---------- */
let GOPEN=null;
const LIBX={
 quiz:{ic:'問',name:'Quick Quiz',jp:'クイズ',c:'#2f62a8',d:'Pick the right answer before the bar runs out. Three hearts, no 3D.',tag:'Simple'},
 run:{c:'#b3123f',d:'Run your cat through the gate with the right answer.',tag:'3D'},
 fight:{c:'#8a4b00',d:'Play word cards to win one on one duels.',tag:'3D'},
 fps:{c:'#1d6b3a',d:'Find the person in town with the right word and take the shot.',tag:'3D'},
 td:{c:'#5b3cc4',d:'Defend your castle: answer words for ki, send out samurai and break the oni fortress. Has listening questions and auto-play.',tag:'New'},
 wiz:{c:'#0f6b73',d:'Draw the kanji to cast a spell at the yokai.',tag:'3D'},
 pz:{ic:'灯',name:'Lantern Sort',jp:'ちょうちんソート',c:'#e0533d',d:'A relaxing sort puzzle. Move paper lanterns between poles until every pole holds one colour.',tag:'Puzzle',href:'#puzzle',go:'Play',bt:()=>'Level '+((S.pz&&S.pz.color)||1)},
 pzjp:{ic:'語',name:'Kotoba Sort',jp:'ことばソート',c:'#d0457a',d:'The same sort puzzle with words. Put each word\'s Japanese, romaji and meaning cards on one pole.',tag:'Puzzle',href:'#kotobasort',go:'Play',bt:()=>'Level '+((S.pz&&S.pz.jp)||1)},
 farm:{ic:'農',name:'Kotoba Farm',jp:'言葉の農園',c:'#8a5a2b',d:'Grow crops in a little village. Every seed carries a lesson word, and you water, buy and trade by answering in Japanese.',tag:'Farm',href:'#farm'},
 garden:{ic:'庭',name:'Word Garden',jp:'言葉の庭',c:'#4d7c0f',d:'Every word you learn grows a plant. Water the ones you are about to forget.',tag:'Garden',href:'#garden'}};
function libBest(k){let b=0;for(const x in S.gbest)if(x.startsWith(k+'-'))b=Math.max(b,S.gbest[x]||0);return b}
function drawLib(){const gk=Object.keys(GX).filter(k=>LIBX[k]),keys=[gk[0],'pz','pzjp','quiz',...gk.slice(1),'farm','garden'];
 $('#glib').innerHTML=`<div class="glhead"><h2>Games <span class="jp">ゲーム</span></h2><p class="hint">Every game uses the words from the lessons you have reached, from Lesson 1 to ${LN(topL())}. Pick one to play.</p></div><div class="glgrid">${keys.map(k=>{const L=LIBX[k],g=GX[k]||{},nm=L.name||g.name,jp=L.jp||g.jp,ic=L.ic||g.ic,b=libBest(k);const inner=`<span class="glart" aria-hidden="true"><span class="jp">${ic}</span></span><span class="gltx"><span class="gltag">${L.tag}</span><b>${esc(nm)}</b><small class="jp">${jp}</small></span><span class="gld">${esc(L.d)}</span><span class="glft"><span class="glbest">${L.href?(L.bt?L.bt():'Grow your words'):b?'Best '+b:'Not played yet'}</span><span class="glgo">${L.href?(L.go||'Open'):'Play'}</span></span>`;return L.href?`<a class="glc" href="${L.href}" style="--gc:${L.c}">${inner}</a>`:`<button type="button" class="glc" data-gopen="${k}" style="--gc:${L.c}">${inner}</button>`}).join('')}</div>`}
function gOpen(k){if(k==='quiz'){GOPEN='quiz';QG.state='menu';drawGame();scrollTo(0,0);return}if(!GX[k])return;if(GM.state==='play'||GM.state==='pause'){GM.state='play';gOver()}GM.state='menu';GM.panel=null;if(GM.R)gSwitch(k);else{S.ggame=k;save()}GOPEN=k;drawGame();scrollTo(0,0)}
function gLib(){if(GOPEN&&GOPEN!=='quiz'&&(GM.state==='play'||GM.state==='pause')){GM.state='play';gOver()}if(GM.state==='over')GM.state='menu';GM.panel=null;qgHalt();GOPEN=null;drawGame();scrollTo(0,0)}
