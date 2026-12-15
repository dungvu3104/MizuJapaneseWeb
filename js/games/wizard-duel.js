/* Mizu Japanese · Kanji Wizard duel */
/* ---------- Kanji Wizard: duel against a bot ---------- */
const DU={on:false,r:0,hp:[100,100],q:null,t0:0,lim:20,raf:0,stage:'',bot:null,miss:0,hint:false,res:null,wins:[0,0]};
const DUBOT={easy:{nm:'Kitsune',jp:'狐',t:[10,14],p:.7,d:20,lab:'Dễ · Easy'},normal:{nm:'Tengu',jp:'天狗',t:[7,10],p:.8,d:25,lab:'Vừa · Normal'},hard:{nm:'Ryuu',jp:'竜',t:[4.5,7],p:.9,d:30,lab:'Khó · Hard'}};
const duB=()=>DUBOT[S.wzbd]||DUBOT.normal;
const duMe=()=>(S.pname||'').trim()||'Bạn · You';
function duModes(){const m=S.wzm||'solo';return `<div class="gmodes wzmodes"><button data-wzm="solo" class="${m==='solo'?'on':''}">Một mình · Solo</button><button data-wzm="bot" class="${m==='bot'?'on':''}">Đấu với máy · Vs bot</button></div>${m==='bot'?`<div class="gmodes wzmodes wzbd">${Object.entries(DUBOT).map(([k,b])=>`<button data-wzbd="${k}" class="${(S.wzbd||'normal')===k?'on':''}">${b.lab}</button>`).join('')}</div><p class="gsmall">Race the bot on the same kanji. Draw it right first to hit them. First to 0 HP loses. · Thi vẽ nhanh với máy trên cùng một chữ. Ai vẽ đúng trước thì đánh trúng đối thủ.</p>`:''}`}
function duUI(){let el=$('#wzdu');if(el)return el;$('#gstage').insertAdjacentHTML('beforeend',`<div class="wzdu" id="wzdu" hidden><div class="wzdt"><div class="wzp" id="wzp0"></div><b class="wzvs">VS</b><div class="wzp" id="wzp1"></div></div><div class="wzdq" id="wzdq"></div><div class="wzdc" id="wzdc" hidden></div><button type="button" class="wzdx" data-du="quit" aria-label="Stop the duel">✕</button></div>`);return $('#wzdu')}
function duCard(i){const b=duB(),nm=i?`${b.nm} <span class="jp">${b.jp}</span>`:esc(duMe());const hp=Math.max(0,DU.hp[i]);const bot=i&&DU.bot&&DU.stage==='draw'?`<small class="wzbt"><i style="width:${Math.min(100,DU.bot.prog*100).toFixed(0)}%"></i><span>${DU.bot.fail?'Vẽ sai, đang vẽ lại · Missed, redrawing':'Đang vẽ · Drawing'}…</span></small>`:'';
 return `<div class="wzpn">${nm}${DU.wins[i]?` <em>★${DU.wins[i]}</em>`:''}</div><div class="wzhp${hp<=30?' low':''}"><i style="width:${hp}%"></i><span>${hp} HP</span></div>${bot}`}
function duHud(){const a=$('#wzp0'),b=$('#wzp1');if(a)a.innerHTML=duCard(0);if(b)b.innerHTML=duCard(1)}
function duPrompt(){const q=DU.q,el=$('#wzdq');if(!el)return;if(!q){el.hidden=true;return}el.hidden=false;const left=Math.max(0,DU.lim-(performance.now()-DU.t0)/1000);
 el.innerHTML=`<small>Vòng ${DU.r} · Round ${DU.r} — Vẽ chữ Hán · Draw the kanji</small><b>${esc(q.k.hv)}</b><span>Nghĩa: ${esc(q.k.m)}${q.ex?` · as in ${esc(q.ex.r)}, ${esc(q.ex.e)}`:''}</span><span class="gtime wzt${left<6?' low':''}"><i style="width:${(left/DU.lim*100).toFixed(1)}%"></i></span>`}
function duShow(on){const st=$('#gstage');if(st)st.classList.toggle('duel',on);duUI().hidden=!on;$('#ghud').hidden=!on;$('#gover').hidden=on;const pa=$('#gpause');if(pa)pa.hidden=true;$('#gprompt').hidden=true;gEl('gwiz',on);if(on){WZ.posed=true;setTimeout(WZ.size,30)}}
function duStart(){if(!KORD.length)return;DU.on=true;DU.r=0;DU.hp=[100,100];DU.q=null;DU.res=null;GM.state='duel';GM.retry=GM.retry||[];GM.correct=0;GM.wrong=0;GM.missed=[];WZ.setup&&WZ.setup();WZ.last=[];duShow(true);WZ.clear();duHud();duMsg(`<h3>${esc(duMe())} <span>vs</span> ${duB().nm} <span class="jp">${duB().jp}</span></h3><p>Vẽ đúng chữ Hán trước đối thủ để tấn công. Đúng và đẹp là Critical.</p><p>Draw the kanji right before the bot does to hit it. A neat drawing is a Critical.</p><button class="gplay" data-du="go">Bắt đầu · Start</button>`);if(!DU.raf)DU.raf=requestAnimationFrame(duTick)}
function duMsg(h){const c=$('#wzdc');if(!c)return;if(!h){c.hidden=true;c.innerHTML='';return}c.innerHTML=`<div class="wzdcin">${h}</div>`;c.hidden=false}
function duRound(){DU.r++;DU.miss=0;DU.hint=false;DU.res=null;const c=WZ.pick();const k=KJ[c];DU.q={c,k,ex:WZ.example(c)};WZ.q={c};WZ.ghost=false;WZ.clear();WZ.startMsg();duMsg('');DU.stage='draw';DU.t0=performance.now();
 const b=duB();const T=b.t[0]+Math.random()*(b.t[1]-b.t[0]);DU.bot={T,prog:0,fail:Math.random()>b.p,at:performance.now()};duHud();duPrompt();if(S.gsnd)beep(660,.08,'triangle',.04)}
function duHit(win,great,secs){if(DU.stage!=='draw')return;DU.stage='res';const b=duB(),q=DU.q;let dmg=0;
 if(win===0){dmg=Math.max(8,18+(great?10:0)+Math.round(Math.max(0,DU.lim-secs)/DU.lim*10)-(DU.hint?10:0));DU.hp[1]-=dmg;GM.correct++;S.wzk=S.wzk||{};S.wzk[q.c]=1;act(1);sGood();WZ.burst(true);gPop((great?'Critical! ':'')+'−'+dmg+' HP',great);if(great)gStamp('Critical!','会心');const p=$('#wzp1');if(p){p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit')}}
 else if(win===1){dmg=b.d;DU.hp[0]-=dmg;GM.wrong++;GM.retry.push(q.c);if(!GM.missed.some(m=>m.show===q.c))GM.missed.push({show:q.c,say:q.ex?q.ex.r:q.c});sBad();WZ.burst(false);WZ.shake=.35;const p=$('#wzp0');if(p){p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit')}if(typeof gFlash==='function')gFlash()}
 else{GM.wrong++;GM.retry.push(q.c);WZ.burst(false)}
 setTimeout(()=>say(q.ex?q.ex.r:q.c),200);duHud();
 const head=win===0?`Bạn thắng vòng này! · You win the round! <b>−${dmg} HP</b> cho ${b.nm}`:win===1?`${b.nm} vẽ xong trước · ${b.nm} was faster <b>−${dmg} HP</b>`:'Hết giờ · Time\'s up';
 duMsg(`<p class="wzres ${win===0?'ok':'bad'}">${head}</p><div class="wzans"><b class="jp">${esc(q.c)}</b><span>${esc(q.k.hv)} · ${esc(q.k.m)}${q.ex?`<br><span class="jp">${esc(q.ex.r)}</span> · ${esc(q.ex.e)}`:''}</span></div>${DU.hp[0]<=0||DU.hp[1]<=0?'':'<button class="gplay" data-du="next">Vòng tiếp · Next round</button>'}`);
 if(DU.hp[0]<=0||DU.hp[1]<=0)setTimeout(duEnd,1400)}
function duEnd(){DU.stage='end';DU.q=null;WZ.q=null;const won=DU.hp[1]<=0&&DU.hp[0]>0;if(won)DU.wins[0]++;else DU.wins[1]++;const b=duB();duPrompt();duHud();
 if(won){S.gold=(S.gold||0)+20;S.wzbw=S.wzbw||{};S.wzbw[S.wzbd||'normal']=(S.wzbw[S.wzbd||'normal']||0)+1}save();if(GM.correct>=5)markDay();
 duMsg(`<h3>${won?'Bạn thắng! · You win!':`${b.nm} thắng · ${b.nm} wins`}</h3><div class="gstat"><div><b>${GM.correct}</b><span>đúng · right</span></div><div><b>${DU.r}</b><span>vòng · rounds</span></div><div><b>${(S.wzbw&&S.wzbw[S.wzbd||'normal'])||0}</b><span>lần thắng · wins vs ${b.nm}</span></div>${won?'<div><b>+20</b><span>gold</span></div>':''}</div>${GM.missed.length?`<p>Chữ cần ôn · Kanji to review</p><ul class="gmiss">${GM.missed.slice(0,6).map(x=>`<li><b class="jp">${esc(x.show)}</b>${spk(x.say)}</li>`).join('')}</ul>`:''}<button class="gplay" data-du="again">Đấu lại · Play again</button><button class="glink" data-du="quit">Đổi chế độ · Change mode</button>`);
 if(won&&S.gsnd)beep(880,.2,'triangle',.05,1.5)}
function duQuit(){DU.on=false;DU.stage='';DU.q=null;WZ.q=null;if(DU.raf)cancelAnimationFrame(DU.raf);DU.raf=0;duMsg('');duShow(false);GM.state='menu';drawGameUI()}
function duTick(){DU.raf=0;if(!DU.on)return;const now=performance.now();
 if(DU.stage==='draw'){const el=(now-DU.t0)/1000,b=DU.bot;b.prog=Math.min(1,(now-b.at)/1000/b.T);
  if(b.prog>=1){if(b.fail){b.fail=Math.random()>duB().p;b.at=now;b.T=3+Math.random()*2;b.prog=0}else duHit(1)}
  else if(el>=DU.lim)duHit(-1);
  if(DU.stage==='draw'){const t=$('#wzdq .wzt i');if(t){const left=Math.max(0,DU.lim-el);t.style.width=(left/DU.lim*100).toFixed(1)+'%';t.parentNode.classList.toggle('low',left<6)}const bi=$('#wzp1 .wzbt i');if(bi)bi.style.width=(b.prog*100).toFixed(0)+'%';else duHud();const bs=$('#wzp1 .wzbt span');if(bs)bs.textContent=b.fail&&b.prog>.6?'Vẽ sai, đang vẽ lại · Missed, redrawing…':'Đang vẽ · Drawing…'}}
 DU.raf=requestAnimationFrame(duTick)}
function duCast(){if(DU.stage!=='draw'||!DU.q)return;const R0=WZ.ref();if(R0&&WZ.strokes.length&&WZ.strokes.length<R0.length){WZ.msg(`Còn thiếu ${R0.length-WZ.strokes.length} nét. Chữ này có ${R0.length} nét · ${R0.length-WZ.strokes.length} more stroke${R0.length-WZ.strokes.length>1?'s':''} to go. This kanji has ${R0.length}.`,'bad');return}let sc=WZ.score(DU.q.c);if(R0&&WZ.strokes.length===R0.length&&sc>=0)sc=Math.max(sc,!WZ.errN&&WZ.okd.length&&Math.max(...WZ.okd)<.08?.9:.8);if(sc<0){gToast('Vẽ chữ trước đã · Draw the kanji first.');return}
 if(sc<.72){DU.miss++;if(S.gsnd)beep(300,.18,'triangle',.06,.7);WZ.burst(false);if(DU.miss>=2){WZ.ghost=true;DU.hint=true;gToast('Đây là chữ mẫu, vẽ theo nhé · Here is the guide. Trace it.')}else gToast(sc>.58?'Gần đúng rồi, thử lại · Close! Try again.':'Chưa đúng, thử lại · Not quite. Try again.');const pad=$('#gwiz');if(pad){pad.classList.remove('bad');void pad.offsetWidth;pad.classList.add('bad')}return}
 duHit(0,sc>=.86,(performance.now()-DU.t0)/1000)}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 const m=t.closest('[data-wzm]');if(m){S.wzm=m.dataset.wzm;save();drawGameUI();e.stopImmediatePropagation();return}
 const bd=t.closest('[data-wzbd]');if(bd){S.wzbd=bd.dataset.wzbd;save();drawGameUI();e.stopImmediatePropagation();return}
 if(t.closest('[data-gplay]')&&curG()==='wiz'&&S.wzm==='bot'&&!DU.on){e.stopImmediatePropagation();e.preventDefault();duStart();return}
 const d=t.closest('[data-du]');if(d){e.stopImmediatePropagation();const a=d.dataset.du;if(a==='go'||a==='next')duRound();else if(a==='again')duStart();else if(a==='quit')duQuit();return}
 if(DU.on){const w=t.closest('[data-wz]');if(w){e.stopImmediatePropagation();const a=w.dataset.wz;if(a==='cast')duCast();else if(a==='undo')WZ.undo();else if(a==='clear')WZ.clear();else if(a==='hint'&&DU.stage==='draw'){WZ.ghost=!WZ.ghost;if(WZ.ghost)DU.hint=true;WZ.draw();WZ.kick()}}}},true);
addEventListener('keydown',e=>{if(!DU.on||location.hash!=='#game')return;if(/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;e.stopImmediatePropagation();
 if(e.key==='Enter'){e.preventDefault();if(DU.stage==='draw')duCast();else{const b=$('#wzdc [data-du="next"],#wzdc [data-du="go"],#wzdc [data-du="again"]');if(b)b.click()}}else if(e.key==='Backspace'){e.preventDefault();WZ.undo()}else if(e.key==='Delete'||e.key==='Escape'){e.preventDefault();WZ.clear()}else if(e.key==='h'||e.key==='H'){if(DU.stage==='draw'){WZ.ghost=!WZ.ghost;if(WZ.ghost)DU.hint=true;WZ.draw();WZ.kick()}}},true);
addEventListener('hashchange',()=>{if(DU.on&&location.hash!=='#game')duQuit()});

function jvFill(){const sel=$('#jvsel');if(!sel)return;const vs=fdJaVoices();const note=$('#jvnote');
 if(!vs.length){sel.innerHTML='<option>Tự động · Automatic</option>';if(note)note.textContent='Máy này chưa có giọng tiếng Nhật. Bạn có thể tải thêm trong cài đặt giọng nói của điện thoại. · This device has no Japanese voice yet. You can add one in your phone\'s speech settings.';if(canSay&&!jvFill.t){jvFill.t=1;try{speechSynthesis.addEventListener('voiceschanged',()=>jvFill())}catch(e){}}return}
 sel.innerHTML=`<option value="">Tự động (tốt nhất) · Automatic (best): ${esc(vs[0].name)}</option>`+vs.map(v=>`<option value="${esc(v.name)}"${S.jvoice===v.name?' selected':''}>${esc(v.name)}${/Natural|Neural|Online|Premium|Enhanced|Siri/i.test(v.name)?' ★':''}</option>`).join('');
 if(note)note.textContent=`${vs.length} giọng tiếng Nhật trên máy này · ${vs.length} Japanese voices on this device`;
 sel.onchange=()=>{S.jvoice=sel.value;save();say('こんにちは。いっしょに 日本語を べんきょうしましょう。')};
 const r=$('#jvrate');if(r)r.onchange=()=>{S.jrate=+r.value;save();say('はじめまして。どうぞ よろしく。')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jvtest]');if(b)say('こんにちは。いっしょに 日本語を べんきょうしましょう。')});
function route(){let h=location.hash.slice(1);let view=h,ln=0,kc='';let m=/^lesson-(\d+)$/.exec(h);if(m){ln=+m[1];view=ln>=1&&ln<=NALL?'lesson':'today'}
 m=/^kanji-(\d+)$/.exec(h);if(m){kc=String.fromCodePoint(+m[1]);view='kanji'}
 if(view==='kotobasort'){view='puzzle';PZ.mode='jp'}else if(view==='puzzle')PZ.mode='color';
 if(!['today','lessons','lesson','feed','kanji','game','garden','farm','puzzle','kana','quiz','me'].includes(view))view='today';if(view!=='puzzle'&&typeof pzStop==='function')pzStop();if(view!=='feed')fdStop();if(view!=='farm')fmStop();
 if(view==='quiz'){GOPEN='quiz';view='game';try{history.replaceState(null,'','#game')}catch(e){}}
 $$('.view').forEach(v=>v.hidden=v.id!=='v-'+view);{const v=$('#v-'+view);const ti=TABO.indexOf(TABOF[view]||view);let dir='';if(ti>=0&&TABLAST>=0&&ti!==TABLAST)dir=ti>TABLAST?'r':'l';TABLAST=ti;if(v&&v.dataset){if(dir)v.dataset.dir=dir;else delete v.dataset.dir}if(v&&v.style){v.style.animation='none';void v.offsetWidth;v.style.animation=''}}document.body.classList.toggle('gm',view==='game');
 $$('#tabs a').forEach(a=>{const on=a.getAttribute('href')==='#'+(view==='lesson'?'lessons':view==='garden'||view==='farm'||view==='puzzle'?'game':view);a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(view!=='game'){gPause();gStop();qgHalt()}
 if(view==='today')drawToday();if(view==='lessons')drawList();if(view==='lesson'){drawLesson(ln);const kk=dk(new Date())+':'+ln;if(!act.seen)act.seen=new Set();if(!act.seen.has(kk)){act.seen.add(kk);act(2)}}if(view==='stories')drawStories();if(view==='kanji'){if(kc)drawKanji(kc);else drawKanjiList()}if(view==='kana')drawKana();if(view==='game')drawGame();if(view==='garden'){GDQ=null;drawGarden()}if(view==='me')drawMe();if(view==='feed')drawFeed();if(view==='farm')drawFarm();if(view==='puzzle')drawPuzzle();if(view==='talk')drawTalk();
 applyPrefs();window.scrollTo(0,0)}
addEventListener('hashchange',route);
