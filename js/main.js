/* Mizu Japanese · Events and start-up */
AFTERLOAD.splice(0).forEach(f=>f());
/* ---------- Events ---------- */
document.addEventListener('click',e=>{const t=e.target;
 const spb=t.closest('[data-sp]');if(spb){spOpen=spb.dataset.sp;spQ=null;drawSounds();return}
 const spq=t.closest('[data-spq]');if(spq){spQuiz(spq.dataset.spq);return}
 const spa=t.closest('[data-spa]');if(spa){spQuiz('ans',+spa.dataset.spa);return}
 const tkm=t.closest('[data-tkm]');if(tkm&&!tkm.disabled){TK.mode=tkm.dataset.tkm;TK.i=0;TK.res=null;TK.show=false;drawTalk();return}
 const tkr=t.closest('[data-tkr]');if(tkr){TK.role=tkr.dataset.tkr;TK.i=0;TK.res=null;TK.show=false;drawTalk();return}
 const tka=t.closest('[data-tk]');if(tka){tkAct(tka.dataset.tk);return}
 if(t.closest('#thm')){const o=['auto','light','dark'];S.theme=o[(o.indexOf(S.theme||'auto')+1)%3];save();applyTheme();return}
 const th=t.closest('[data-thm]');if(th){S.theme=th.dataset.thm;save();applyTheme();return}
 const tz=t.closest('[data-tsz]');if(tz){S.tsz=tz.dataset.tsz;save();applySize();return}
 const jf=t.closest('[data-jpf]');if(jf){S.jpf=jf.dataset.jpf;save();applyFont();$$('[data-jpf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.jpf===S.jpf));return}
 const dl=t.closest('[data-del]');if(dl){askDelete(dl.dataset.del);return}
 if(t.closest('[data-pfav]')){const p=$('#pfavs');if(p)p.hidden=!p.hidden;return}
 const pa=t.closest('[data-pfa]');if(pa){S.pav=pa.dataset.pfa==='img'?'img':+pa.dataset.pfa;save();drawMe();const p=$('#pfavs');if(p)p.hidden=false;return}
 if(t.closest('[data-pfcrop]')){pfCropOpen(null);return}
 if(t.closest('[data-pfrm]')){delete S.pimg;delete S.pimgo;if(S.pav==='img')S.pav=0;save();drawMe();gToastPage('Photo removed');return}
 const pr=t.closest('[data-pfr]');if(pr){PFR=pr.dataset.pfr;const el=$('#pfbars');if(el)el.innerHTML=pfBars();$$('[data-pfr]').forEach(b=>{const on=b.dataset.pfr===PFR;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});return}
 const pc=t.closest('[data-pfcode]');if(pc){if(pc.dataset.pfcode==='load')pfLoad();else pfCode(pc.dataset.pfcode);return}
 if(t.closest('[data-bk=out]')){bkOut();return}
 if(t.closest('[data-wall=clear]')){wallClear();return}
 const lv=t.closest('[data-live]');if(lv){S.live=lv.dataset.live;save();if(S.wname)wallClear();else{lwApply();drawMe()}gToastPage(lv.dataset.live==='off'?'Still sky wallpaper':lv.dataset.live==='studio'?'Clean grid background':'Live wallpaper on');return}
 const ga=t.closest('[data-gans]');if(ga){gAnsPick(+ga.dataset.gans);return}
 const gg=t.closest('[data-ggame]');if(gg){gSwitch(gg.dataset.ggame);return}
 if(t.closest('[data-gplay]')){S.gmode=S.gmode||GM.mode;GM.panel=null;if(GM.R)gStart();return}
 const gm=t.closest('[data-gmode]');if(gm){S.gmode=GM.mode=gm.dataset.gmode;save();drawGameUI();return}
 if(t.closest('[data-gresume]')){GM.state='play';$('#gover').hidden=true;$('#gpause').hidden=false;GM.last=performance.now();return}
 if(t.closest('[data-gquit]')){GM.state='play';gOver();return}
 {const sb=t.closest('[data-gstg]');if(sb&&!sb.disabled&&!sb.closest('#gqz')){gSt(curG()).sel=+sb.dataset.gstg;save();drawGameUI();return}}
 if(t.closest('[data-gnext]')){GM.state='menu';GM.panel=null;if(GM.R)gStart();return}
 {const rp=t.closest('[data-greplay]');if(rp){gSt(curG()).sel=+rp.dataset.greplay;save();GM.state='menu';GM.panel=null;if(GM.R)gStart();return}}
 if(t.closest('[data-gmenu]')){GM.state='menu';GM.panel=null;drawGameUI();return}
 const gpn=t.closest('[data-gpanel]');if(gpn){GM.panel=gpn.dataset.gpanel||null;drawGameUI();$('#gover').scrollTop=0;return}
 const gby=t.closest('[data-gbuy]');if(gby){if(!gby.disabled)gBuy(gby.dataset.gbuy);return}
 if(t.closest('#gpause')){gPause();return}
 if(t.closest('#gsnd')){S.gsnd=!S.gsnd;save();drawGameUI();if(GM.state==='play')$('#gover').hidden=true;return}
 const sp=t.closest('[data-say]');if(sp){if(sp.dataset.vo)voPlay(sp.dataset.vo,null,()=>say(sp.dataset.say));else say(sp.dataset.say);return}
 const o=t.closest('[data-qz]');if(o){answer(o.dataset.qz,+o.dataset.o,o);return}
 const nx=t.closest('[data-qnext]');if(nx){const z=QZ[nx.dataset.qnext];z.i++;z.ans=false;drawQ(nx.dataset.qnext);return}
 const ag=t.closest('[data-qagain]');if(ag){const id=ag.dataset.qagain,z=QZ[id];startQuiz(id,z.build,z.done);return}
 const sq=t.closest('[data-sq]');if(sq){const grp=sq.dataset.grp;const bs=$$(`[data-grp="${grp}"]`);if(bs.some(b=>b.classList.contains('right')||b.classList.contains('wrong')))return;bs.forEach(b=>{if(b.dataset.sq==='1')b.classList.add('right')});if(sq.dataset.sq!=='1')sq.classList.add('wrong');return}
 const lg=t.closest('[data-lang]');if(lg){S.lang=lg.dataset.lang;save();applyPrefs();return}
 if(t.closest('.sw'))return;
 const li=t.closest('.sent li');if(li){li.classList.toggle('show');return}
 const st=t.closest('[data-st]');if(st){const v=st.dataset.st;sSel=v[0]==='d'?v:+v;drawStories();applyPrefs();return}
 if(t.closest('[data-genstory]')){genStory();return}
 if(t.closest('[data-lessonstory]')){$('#tstory').innerHTML=`<p class="pill red" style="display:inline-block;margin:0 0 10px">${LN(TP.t)} story</p>${storyView(lessonStory(TP.t),'tst')}`;applyPrefs();return}
 if(t.closest('[data-done]')){markDay();return}
 const gds=t.closest('[data-gdstart]');if(gds){gdStart(gds.dataset.gdstart);return}
 if(t.closest('[data-gdgo]')){gdQuiz();return}
 if(t.closest('[data-gdclose]')){const b=$('#gdq');if(b)b.hidden=true;return}
 const gdf=t.closest('[data-gdfeed]');if(gdf){if(!gdf.disabled)gdFeed();return}
 const gdpt=t.closest('[data-gdpet]');if(gdpt){S.gd.pet.t=gdpt.dataset.gdpet;save();drawGarden();return}
 const gdw=t.closest('[data-gdw]');if(gdw){gdInfo(gdw.dataset.gdw);return}
 const sb=t.closest('[data-ses]');if(sb){sesOpen(+sb.dataset.ses);return}
 {const st=t.closest('[data-sesstep]');if(st&&TS){TS.si=+st.dataset.sesstep;drawSes();applyPrefs();sesTop();return}}
 if(t.closest('[data-sesunmark]')&&TS){sesUnmark(TS.n,TS.i);drawSes();applyPrefs();drawDone();return}
 {const lm=t.closest('[data-lmark]');if(lm){e.preventDefault();const n=+lm.dataset.lmark;const tot=sesPlan(n).length;lesMark(n,sesCount(n,tot)<tot);drawList();return}}
 if(t.closest('[data-sesmark]')&&TS){const n=TS.n,i=TS.i,dt=dk(new Date());if(!sesIsDone(n,i)){const ps=sesPlan(n)[i];if(ps&&ps.words)ps.words.filter(okWord).forEach(w=>gdPlant(n,w));sesMark(n,i);S.sd[dt]=(S.sd[dt]||0)+1;act(10);save();markDay()}TS=null;TSrest=0;drawSes();applyPrefs();drawDone();sesTop();return}
 if(t.closest('[data-sesx]')){TS=null;TSrest=1;drawSes();sesTop();return}
 const sg=t.closest('[data-sesgo]');if(sg&&TS){TS.si=Math.max(0,TS.si+(+sg.dataset.sesgo));drawSes();sesTop();return}
 const sn=t.closest('[data-sesnext]');if(sn){S.cur=+sn.dataset.sesnext;save();TS=null;TSrest=0;drawToday();applyPrefs();sesTop();return}
 const qm=t.closest('[data-qm]');if(qm){qMode=qm.dataset.qm;drawQuizTab();return}
 const wzb=t.closest('[data-wz]');if(wzb){const a=wzb.dataset.wz;if(a==='cast')WZ.cast();else if(a==='undo')WZ.undo();else if(a==='clear')WZ.clear();else if(a==='hint')WZ.hint();return}
 const gop=t.closest('[data-gopen]');if(gop){gOpen(gop.dataset.gopen);return}
 if(t.closest('[data-glib]')){gLib();return}
 const qgm=t.closest('[data-qgm]');if(qgm){QG.mode=qgm.dataset.qgm;drawQG();return}
 if(t.closest('[data-qgplay]')){if(QG.state==='over'&&QG.won)gSt('quiz').sel=QG.won.k;qgStart();return}
 if(t.closest('[data-qgnext]')){qgStart();return}
 {const sb=t.closest('#gqz [data-gstg]');if(sb&&!sb.disabled){gSt('quiz').sel=+sb.dataset.gstg;save();drawQG();return}}
 if(t.closest('[data-qgmenu]')){qgHalt();QG.state='menu';drawQG();return}
 const qga=t.closest('[data-qga]');if(qga){qgAns(+qga.dataset.qga);return}
 const go=t.closest('[data-go]');if(go){e.preventDefault();qgHalt();QG.mode='kana';QG.state='menu';GOPEN='quiz';if(location.hash==='#game')drawGame();else location.hash='game';return}
 const kb=t.closest('#kseg button');if(kb){kMode=kb.dataset.k;drawKana();return}
 const jp=t.closest('[data-jump]');if(jp){document.getElementById(jp.dataset.jump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 const sc=t.closest('[data-setcur]');if(sc){S.cur=+sc.dataset.setcur;save();drawLesson(S.cur);applyPrefs();return}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.matches('[data-fur]')){S.fur=t.checked;save();applyPrefs();return}
 if(t.matches('[data-tr]')){S.tr=t.checked;save();applyPrefs();return}
 if(t.id==='cur'){S.cur=+t.value;save();sSel=0;drawToday();applyPrefs();return}
 if(t.matches('[data-hk]')){document.getElementById('vg-'+t.dataset.hk).classList.toggle('hidekana',t.checked);return}
});
if(canSay){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}}
LOADT=S._t||0;applyTheme();wallLoad();try{lwApply()}catch(e){}
$('#hk').textContent=streak();
route();
cloudInit();
{const bt=document.getElementById('boot'),bm=document.getElementById('bootmsg');if(bt){if(bm)bm.textContent='Getting fonts ready…';let gone=false;const fin=()=>{if(gone)return;gone=true;if(bm)bm.textContent='Ready';bt.classList.add('done');bt.setAttribute('aria-valuetext','Ready');setTimeout(()=>{bt.classList.add('out');setTimeout(()=>bt.remove(),500)},300)};
 try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fin,fin)}catch(e){}setTimeout(fin,2500);if(!(document.fonts&&document.fonts.ready))fin()}}
