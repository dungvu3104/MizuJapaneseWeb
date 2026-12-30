/* Mizu Japanese · Feed "Today" section: today's weather and a daily news feed.
   News lives in data/news.json, so a daily job can update just that file.
   Videos are the publishers' own YouTube uploads, played through YouTube's privacy-enhanced embed
   (nothing is downloaded or re-hosted). Weather: Open-Meteo, no key. */
const NW={data:null,wx:null,obs:null,busy:false};
const NWCAT={gacha:['Gacha','ガチャ','#ff5c8a'],steam:['Steam best sellers','売れ筋','#4aa3ff'],dev:['Game dev','ゲーム開発','#9b7bff'],jobs:['Jobs in Japan','日本で働く','#2fbf8f']};
const NWORD=['gacha','steam','dev','jobs'];
const NWHOME={name:'Ho Chi Minh City',lat:10.8231,lon:106.6297};
/* Today is for the site owner only (LANG.owner comes from the Firestore owner check in js/owner.js, so no email is in this code).
   This hides the chip; data/news.json and audio/news stay public files on GitHub Pages. */
const NWON=typeof LANG==='object'&&!!LANG.owner;
if(NWON)FDCH.unshift(['today','今日 Today']);else if(typeof S==='object'&&S.fdf==='today')S.fdf='mine';
const NWV=10;/* bump with "js" in data/news.json when the data needs newer code; open pages reload once */

/* ---------- Japanese with furigana, at the reader's level ---------- */
const NWEND={'日':'(?:にち|か|たち)','月':'(?:がつ|げつ|つき)','年':'(?:ねん|とし)','時':'じ','円':'えん','回':'かい','位':'い','人':'(?:にん|り|ひと|じん)'};
const NWK=/[一-鿿々〇0-9０-９]/,nwH=t=>String(t).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
/* Same idea as align() in js/reading.js, but a run that ends in a counter (日, 月, 年…) must end in that counter's reading,
   so 12月15日に splits right. tools/news-voice.py checks every reading with the same rule. */
function nwAlign(jp,rd){const r=nwH(String(rd).replace(/[\s　]/g,''));const runs=[];for(const ch of jp){const k=NWK.test(ch),l=runs[runs.length-1];if(l&&l.k===k)l.t+=ch;else runs.push({k,t:ch})}
 if(!runs.some(x=>x.k))return [[jp,'']];
 const re=new RegExp('^'+runs.map(x=>{if(!x.k)return '('+nwH(x.t.replace(/[\s　]/g,'')).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')';const e=x.t.length>1&&NWEND[x.t.slice(-1)];return e?'(.+?'+e+')':'(.+?)'}).join('')+'$');
 const m=re.exec(r);return m?runs.map((x,i)=>[x.t,x.k?m[i+1]:'']):null}
function nwRb(jp,rd){if(!jp)return '';const a=rd?nwAlign(jp,rd):null;if(!a)return esc(jp);return a.map(([t,r])=>r&&r!==t?`<ruby>${esc(t)}<rt>${esc(r)}</rt></ruby>`:esc(t)).join('')}
const nwJ=(p,cls)=>p&&p[0]?`<span class="jp ${cls||''}" lang="ja">${nwRb(p[0],p[1])}</span>`:'';
/* fixed labels: [japanese, reading, english] */
const NWT={today:['今日のニュース','きょうのニュース',"Today's news"],upd:['更新','こうしん','Updated'],swipe:['下のニュースを見ましょう','したのニュースをみましょう','Swipe up for the stories'],
 watch:['ゲームの映像','ゲームのえいぞう','Watch the real footage'],yt:['YouTubeで見ます','YouTubeでみます','Open on YouTube'],read:['記事を読みます','きじをよみます','Read the article'],job:['求人を見ます','きゅうじんをみます','See the job'],
 tap:['絵をタップしてください','えをタップしてください','Tap the picture to hear Haru and Yuki'],end:['今日はここまでです','きょうはここまでです',"That's all for today"],top:['上に戻ります','うえにもどります','Back to the top'],
 words:['ことば','ことば','Words'],gram:['文法','ぶんぽう','Grammar'],feels:['体感','たいかん','Feels'],loading:['天気を読んでいます','てんきをよんでいます',"Loading today's weather"],
 role:['仕事','しごと','Role'],jpn:['日本語','にほんご','Japanese'],pay:['給料','きゅうりょう','Pay'],exp:['経験','けいけん','Experience'],
 visa:['ビザ','ビザ','Visa sponsor'],move:['日本へ','にほんへ','Move to Japan'],abroad:['海外からOK','かいがいからOK','Apply from abroad'],here:['今の場所','いまのばしょ','Use my location']};
const nwL=(k,cls)=>{const t=NWT[k];return `<span class="nwlb ${cls||''}"><span class="jp" lang="ja">${nwRb(t[0],t[1])}</span><small>${esc(t[2])}</small></span>`};
const NWWD=['日','月','火','水','木','金','土'],NWWR=['にち','げつ','か','すい','もく','きん','ど'];
const NWMR=['','いちがつ','にがつ','さんがつ','しがつ','ごがつ','ろくがつ','しちがつ','はちがつ','くがつ','じゅうがつ','じゅういちがつ','じゅうにがつ'];
const NWDR=['','ついたち','ふつか','みっか','よっか','いつか','むいか','なのか','ようか','ここのか','とおか','じゅういちにち','じゅうににち','じゅうさんにち','じゅうよっか','じゅうごにち','じゅうろくにち','じゅうしちにち','じゅうはちにち','じゅうくにち','はつか','にじゅういちにち','にじゅうににち','にじゅうさんにち','にじゅうよっか','にじゅうごにち','にじゅうろくにち','にじゅうしちにち','にじゅうはちにち','にじゅうくにち','さんじゅうにち','さんじゅういちにち'];
/* the reader's level: their current Minna no Nihongo lesson (S.cur) and the lesson each word comes from (data/lessons.js) */
let NWLX=null;function nwLx(){if(NWLX)return NWLX;NWLX=new Map();if(typeof F!=='object')return NWLX;const cl=w=>String(w||'').replace(/[～〜]/g,'').replace(/［.*?］|\[.*?\]/g,'').trim();
 for(const n of Object.keys(F).map(Number).sort((a,b)=>a-b)){const v=F[n]&&F[n].v;if(typeof v!=='string')continue;for(const ln of v.split('\n')){const [k,kj]=ln.split('|');for(const w of [cl(k),cl(kj)])if(w&&!NWLX.has(w))NWLX.set(w,n)}}return NWLX}
const nwCur=()=>Math.max(1,(typeof S==='object'&&S.cur)||1);
function nwWordLv(w){const lx=nwLx(),cl=x=>String(x||'').replace(/[～〜]/g,'').trim();const n=lx.get(cl(w[0]))||lx.get(cl(w[1]))||+w[5]||0,c=nwCur();
 if(!n)return['nwnew','NEW','Mới · ','New word'];if(n<c)return['nwok','✓ '+n,'Đã học · ',LN(n)];if(n===c)return['nwnow','★ '+n,'Đang học · ',LN(n)+', your lesson now'];return['nwsoon','→ '+n,'Sắp học · ',LN(n)+', coming up']}
function nwLearn(it){const L=it.learn;if(!L||!(L.w||[]).length&&!L.g)return'';const c=nwCur();
 const ws=(L.w||[]).map(w=>{const [cl,b,vi,en]=nwWordLv(w);return `<button class="nww ${cl}" data-nwsay="${esc(w[1]||w[0])}" title="${esc(en)}"><span class="nwwj jp" lang="ja">${nwRb(w[0],w[1])}</span><span class="nwwm">${esc(w[2]||'')}<span lang="vi"> · ${esc(w[3]||'')}</span>${w[4]?`<span class="rd-hv" lang="vi"> · ${esc(w[4])}</span>`:''}</span><i>${b}</i></button>`}).join('');
 const g=L.g;const gl=g&&g.l?(g.l<c?'nwok':g.l===c?'nwnow':'nwsoon'):'nwnew';
 const gh=g?`<div class="nwg ${gl}"><div class="nwgh">${nwL('gram')}<b class="jp" lang="ja">${esc(g.p||'')}</b>${g.l?`<i>${gl==='nwok'?'✓ ':gl==='nwnow'?'★ ':'→ '}${esc(LN(g.l))}</i>`:''}</div>${g.ex?`<div class="nwgx">${nwJ(g.ex)}<small>${esc(g.ex[2]||'')}</small></div>`:''}<p>${esc(g.en||'')}</p>${g.vi?`<p lang="vi">${esc(g.vi)}</p>`:''}</div>`:'';
 return `<div class="nwlearn"><div class="nwlh">${nwL('words')}<span class="nwmut">${esc(LN(c))} · <span class="nwkey"><i class="nwok">✓</i> learned <i class="nwnow">★</i> now <i class="nwnew">NEW</i></span></span></div><div class="nwws">${ws}</div>${gh}</div>`}


/* ---------- weather ---------- */
const NWWMO=c=>c===0?['☀️','Clear','晴れ','はれ']:c<=2?['🌤️','Partly cloudy','晴れ時々くもり','はれときどきくもり']:c===3?['☁️','Cloudy','くもり','くもり']:c<=48?['🌫️','Fog','霧','きり']:c<=57?['🌦️','Drizzle','小雨','こさめ']:c<=67?['🌧️','Rain','雨','あめ']:c<=77?['❄️','Snow','雪','ゆき']:c<=82?['🌧️','Showers','にわか雨','にわかあめ']:c<=86?['🌨️','Snow showers','雪','ゆき']:['⛈️','Thunderstorm','雷雨','らいう'];
function nwPlace(){return S.nwloc&&S.nwloc.lat!=null?S.nwloc:NWHOME}
async function nwWeather(force){const p=nwPlace(),key=`${p.lat.toFixed(2)},${p.lon.toFixed(2)}`;
 const c=NW.wx;if(!force&&c&&c.key===key&&Date.now()-c.t<15*60e3)return c;
 const u=`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&timezone=auto&forecast_days=2`;
 let d=null;for(let a=0;a<2&&!d;a++){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),9000);const r=await fetch(u,{signal:ac.signal});clearTimeout(tm);if(r.ok)d=await r.json()}catch(e){}}
 if(d){NW.wx={key,t:Date.now(),d,place:p.name};try{localStorage.setItem('mizu_nwwx',JSON.stringify(NW.wx))}catch(e){}return NW.wx}
 try{const o=JSON.parse(localStorage.getItem('mizu_nwwx')||'null');if(o&&o.key===key&&Date.now()-o.t<12*3600e3){o.old=1;return o}}catch(e){}
 throw new Error('weather')}
function nwHours(d){const now=d.current.time.slice(0,13),h=d.hourly,out=[];let i=h.time.findIndex(t=>t.slice(0,13)>=now);if(i<0)i=0;
 for(let k=i;k<h.time.length&&out.length<6;k+=2)out.push({t:h.time[k].slice(11,16),c:h.weather_code[k],tp:Math.round(h.temperature_2m[k]),p:h.precipitation_probability[k]});return out}
function nwWxHtml(w){if(!w)return`<div class="nwwx nwload"><div class="nwwxtop"><span class="nwic">⛅</span><div><b>${nwL('loading')}…</b></div></div></div>`;
 if(w.err)return`<div class="nwwx"><div class="nwwxtop"><span class="nwic">⛅</span><div><b>Weather isn't loading right now.</b><div class="nwmut">Check your connection and tap to try again.</div></div></div><button class="nwbtn" data-nwwx="retry">Try again</button></div>`;
 const d=w.d,cu=d.current,dy=d.daily,[ic,en,jp,kana]=NWWMO(cu.weather_code);const night=!cu.is_day&&cu.weather_code<=1;
 return `<div class="nwwx${night?' night':''}"><div class="nwwxtop"><span class="nwic">${night?'🌙':ic}</span><div class="nwtmp"><b>${Math.round(cu.temperature_2m)}°</b><span>${nwL('feels','in')} ${Math.round(cu.apparent_temperature)}°</span></div><div class="nwcond"><div class="jp nwjp"><ruby>${esc(jp)}<rt>${esc(kana)}</rt></ruby></div><div>${esc(en)}</div><div class="nwmut">${Math.round(dy.temperature_2m_max[0])}° / ${Math.round(dy.temperature_2m_min[0])}°</div></div></div>
 <div class="nwstats"><span>☔ ${dy.precipitation_probability_max[0]??0}%</span><span>💧 ${cu.relative_humidity_2m}%</span><span>🌬️ ${Math.round(cu.wind_speed_10m)} km/h</span><span>UV ${Math.round(dy.uv_index_max[0]??0)}</span></div>
 <div class="nwhrs">${nwHours(d).map(x=>`<div><small>${x.t}</small><span>${NWWMO(x.c)[0]}</span><b>${x.tp}°</b><small class="nwrp">${x.p??0}%</small></div>`).join('')}</div>
 <div class="nwloc"><span>📍 ${esc(w.place)}${w.old?` · as of ${new Date(w.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`:''}</span>${S.nwloc?`<button class="nwlnk" data-nwwx="home">Use ${esc(NWHOME.name)}</button>`:`<button class="nwlnk" data-nwwx="geo">${nwL('here','in')}</button>`}</div></div>`}
async function nwDrawWx(force){const el=document.getElementById('nwwx');if(!el)return;try{const w=await nwWeather(force);el.innerHTML=nwWxHtml(w)}catch(e){el.innerHTML=nwWxHtml({err:1})}}
function nwGeo(){if(!navigator.geolocation){alert('Your browser cannot share its location.');return}
 const el=document.getElementById('nwwx');if(el)el.innerHTML=nwWxHtml(null);
 navigator.geolocation.getCurrentPosition(async pos=>{const lat=+pos.coords.latitude.toFixed(3),lon=+pos.coords.longitude.toFixed(3);let name='Your location';
  try{const r=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);if(r.ok){const g=await r.json();name=g.city||g.locality||g.principalSubdivision||name}}catch(e){}
  S.nwloc={lat,lon,name};save();nwDrawWx(true)},()=>{nwDrawWx();alert('Location was not shared, so the weather stays on '+nwPlace().name+'.')},{timeout:12000,maximumAge:30*60e3})}

/* ---------- news ---------- */
async function nwLoad(){if(NW.data)return NW.data;const d=new Date(),k=`${d.getFullYear()}${d.getMonth()+1}${d.getDate()}${d.getHours()}`;
 const r=await fetch('data/news.json?h='+k,{cache:'no-cache'});if(!r.ok)throw new Error('news '+r.status);NW.data=await r.json();
 if((NW.data.js||0)>NWV){try{if(sessionStorage.getItem('nwrl')!==String(NW.data.js)){sessionStorage.setItem('nwrl',String(NW.data.js));location.reload();return new Promise(()=>{})}}catch(e){}}
 return NW.data}
const nwDate=s=>{if(!s)return'';const d=new Date(s.length<=10?s+'T12:00:00':s);return isNaN(d)?esc(s):d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
const nwYtId=id=>/^[\w-]{11}$/.test(id||'')?id:'';
const nwUrl=u=>/^https:\/\//.test(u||'')?u:'';
function nwVid(it,small){const yt=nwYtId(it.yt);if(!yt)return'';
 return `<div class="nwvid${small?' sm':''}" data-nwyt="${yt}" role="button" tabindex="0" aria-label="Play video: ${esc(it.vt||it.title)}"><img src="https://i.ytimg.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy"><span class="nwplay"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></span></div>`}
function nwTrailer(it){const yt=nwYtId(it.yt);if(!yt)return'';
 return `<div class="nwtr" data-nwtr>${nwVid(it,1)}<div class="nwtrt"><b>▶ ${nwL('watch','in')}</b><span>${esc(it.vt||'Official video')}</span><a href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener noreferrer">${nwL('yt','in')} ↗</a></div></div>`}
function nwShow(it,c){return `<div class="nwshow" data-nwshow><canvas class="tcv" aria-hidden="true"></canvas><div class="nwlow"><b>MIZU NEWS</b><span style="background:${c[2]}">${esc(c[1])}</span></div><button class="nwpp" data-nwpp aria-label="Play the news"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button></div>`}
function nwMedia(it,c){if(nwYtId(it.yt))return nwVid(it)+`<a class="nwyt" href="https://www.youtube.com/watch?v=${nwYtId(it.yt)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>`;
 if(it.job){const j=it.job;return`<div class="nwjob" style="--nc:${c[2]}"><div class="nwjlogo">${esc((j.company||'?').slice(0,1))}</div><div><b>${esc(j.company||'')}</b><div>${esc(j.city||'')}</div></div><div class="nwjtags">${j.visa?`<span>${nwL('visa','in')}</span>`:''}${j.move?`<span>${nwL('move','in')}</span>`:''}${j.abroad?`<span>${nwL('abroad','in')}</span>`:''}</div></div>`}
 const img=nwUrl(it.img);if(img)return`<div class="nwimg"><img src="${esc(img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('nwnoimg');this.remove()"><span>${esc(it.src||'')}</span></div>`;
 return`<div class="nwimg nwnoimg" style="--nc:${c[2]}"><span>${esc(it.src||'')}</span></div>`}
function nwCard(it,i,n){const c=NWCAT[it.cat]||['News','ニュース','#888'];const url=nwUrl(it.url);const j=it.job,talk=Array.isArray(it.talk)&&it.talk.length,ja=it.ja||{},jj=ja.job||{};
 const tags=j?`<div class="nwjtags in">${j.visa?`<span>${nwL('visa','in')}</span>`:''}${j.move?`<span>${nwL('move','in')}</span>`:''}${j.abroad?`<span>${nwL('abroad','in')}</span>`:''}</div>`:'';
 return `<div class="fc fc-n${talk?' fc-nv':''}" data-k="" data-nwi="${i}" style="--nc:${c[2]}"><div class="nwin">${talk?nwShow(it,c):nwMedia(it,c)}
 <div class="nwmeta"><span class="nwcat"><i class="jp">${esc(c[1])}</i> ${esc(c[0])}</span><span class="nwmut">${esc(it.src||'')} · ${nwDate(it.date)}</span></div>
 ${talk?'<div class="nwsub" aria-live="polite"></div>':''}${ja.t?`<h3 class="nwh">${nwJ(ja.t)}</h3><div class="nwhe">${esc(it.title)}${ja.vi?`<span lang="vi"> · ${esc(ja.vi)}</span>`:''}</div>`:`<h3 class="nwh">${esc(it.title)}</h3>`}${talk?'':`<p class="nwsum">${esc(it.sum)}</p>`}${talk&&j?`<div class="nwjco"><b>${esc(j.company||'')}</b> · ${esc(j.city||'')}${tags}</div>`:''}
 ${j?`<div class="nwjf">${[['role','role'],['jp','jpn'],['pay','pay'],['exp','exp']].map(([f,lb])=>j[f]?`<div><b>${nwL(lb)}</b>${jj[f]?`${nwJ(jj[f])}<small>${esc(j[f])}</small>`:esc(j[f])}</div>`:'').join('')}</div>`:''}
 ${nwLearn(it)}
 ${talk?nwTrailer(it):''}
 <div class="nwfoot">${url?`<a class="nwread" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${nwL(j?'job':'read','in')} <small>· ${esc(it.src||'')}</small> ›</a>`:''}<span class="nwmut">${i+1} / ${n}</span></div></div></div>`}
function nwTop(d){const its=d.items||[];const dd=new Date();const day=dd.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 const jday=nwRb(`${dd.getMonth()+1}月${dd.getDate()}日（${NWWD[dd.getDay()]}）`,`${NWMR[dd.getMonth()+1]}${NWDR[dd.getDate()]}（${NWWR[dd.getDay()]}）`);
 const counts=NWORD.map(k=>[k,its.filter(x=>x.cat===k).length]).filter(x=>x[1]);
 return `<div class="fc fc-n fc-nt" data-k=""><div class="nwin"><div class="nwday"><span class="jp" lang="ja"><ruby>今日<rt>きょう</rt></ruby></span> <span class="jp" lang="ja">${jday}</span><small class="nwdaye">${esc(day)}</small></div><div id="nwwx">${nwWxHtml(NW.wx)}</div>
 <div class="nwidx"><div class="nwidxh">${nwL('today')}<span class="nwmut">${d.level&&d.level.lesson?`${esc(LN(1))}–${d.level.lesson} · `:''}${d.date?`${nwDate(d.updated||d.date)}`:''}</span></div>${its.map((x,i)=>`<button class="nwir" data-nwgo="${i+1}" style="--nc:${(NWCAT[x.cat]||[0,0,'#888'])[2]}"><i></i><span>${x.ja&&x.ja.t?`${nwJ(x.ja.t)}<small>${esc(x.title)}</small>`:esc(x.title)}</span></button>`).join('')}
 <div class="nwcnt">${counts.map(([k,n])=>`<span style="--nc:${NWCAT[k][2]}"><span class="jp">${esc(NWCAT[k][1])}</span> ${n}</span>`).join('')}</div></div>
 <div class="nwswipe">${nwL('swipe','in')} ⌃</div></div></div>`}
function nwSort(its){return its.map((x,i)=>[x,i]).sort((a,b)=>(NWORD.indexOf(a[0].cat)-NWORD.indexOf(b[0].cat))||a[1]-b[1]).map(x=>x[0])}
async function nwFill(){if(!NWON)return;const el=$('#feed');if(!el||NW.busy||el.querySelector('.fc-n'))return;NW.busy=true;el.classList.add('nwmode');
 el.innerHTML=`<div class="fc fc-n fc-nt" data-k=""><div class="nwin"><div class="nwday">Loading today…</div></div></div>`;
 try{const d=await nwLoad();if((S.fdf||'mine')!=='today')return;const its=nwSort(d.items||[]);d.items=its;
  el.innerHTML=nwTop(d)+its.map((x,i)=>nwCard(x,i,its.length)).join('')+`<div class="fc fc-n fc-nend" data-k=""><div class="nwin"><div class="nwday">${nwL('end')} ✨</div><p class="nwsum">New stories come in every evening, written for the lesson you're on (${esc(LN(nwCur()))}). Want more study clips? Tap "My lessons" at the top.</p><button class="nwbtn" data-nwgo="0">${nwL('top','in')}</button></div></div>`;
  el.querySelectorAll('.fc').forEach(c=>{c.dataset.ob=1;NW.obs&&NW.obs.observe(c)});nwDrawWx()}
 catch(e){el.innerHTML=`<div class="fc fc-n" data-k=""><div class="nwin"><div class="nwday">Today's news isn't loading</div><p class="nwsum">Check your connection, then try again.</p><button class="nwbtn" data-nwretry>Try again</button></div></div>`}
 finally{NW.busy=false}}
function nwStopVids(root){(root||document).querySelectorAll('.nwvid.on').forEach(b=>{const f=b.querySelector('iframe');if(f)f.remove();b.classList.remove('on');const tr=b.closest('[data-nwtr]');if(tr)tr.classList.remove('open')})}
if('IntersectionObserver' in window)NW.obs=new IntersectionObserver(es=>{for(const e0 of es){/* Today cards are as tall as their story, so measure how much of the screen a card fills, not how much of the card shows */const rh=(e0.rootBounds&&e0.rootBounds.height)||innerHeight,e={target:e0.target,isIntersecting:e0.isIntersecting,intersectionRatio:Math.max(e0.intersectionRatio,e0.intersectionRect.height/rh)};if(!e.isIntersecting||e.intersectionRatio<.3){nwStopVids(e.target);if(NWP.card===e.target)nwHalt()}else if(e.intersectionRatio>.6&&e.target.classList.contains('fc-nv')&&NWP.card!==e.target&&!e.target.querySelector('.nwvid.on'))nwPlay(e.target)}},{threshold:[0,.05,.1,.15,.2,.25,.3,.4,.5,.65,.8,1]});

/* hook into the Feed */
(function(){const of=fdFill;fdFill=function(m){const el=$('#feed');if((S.fdf||'mine')==='today'){nwFill();return}if(el&&el.classList.contains('nwmode')){el.classList.remove('nwmode');document.body.classList.remove('nwv')}return of.apply(this,arguments)};
 const od=drawFeed;drawFeed=function(){const on=(S.fdf||'mine')==='today';document.body.classList.toggle('nwv',on);if(on)nwFill();return od.apply(this,arguments)};
 const ost=fdStop;fdStop=function(){nwStopVids();nwHalt();document.body.classList.remove('nwv');return ost.apply(this,arguments)};
 if(typeof FMU!=='undefined'){const ms=FMU.start;FMU.start=function(){if((S.fdf||'mine')==='today'&&document.body.classList.contains('fdv'))return;return ms.apply(this,arguments)}}})();
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 const ch=t.closest('[data-fdf]');if(ch){nwStopVids();nwHalt();if(ch.dataset.fdf==='today'&&typeof FMU!=='undefined')FMU.stop();const el=$('#feed');if(el&&ch.dataset.fdf!=='today')el.classList.remove('nwmode');return}
 const v=t.closest('[data-nwyt]');if(v){if(v.classList.contains('on'))return;nwStopVids();nwHalt();v.classList.add('on');const tr=v.closest('[data-nwtr]');if(tr)tr.classList.add('open');if(typeof FMU!=='undefined')FMU.stop();
  v.insertAdjacentHTML('beforeend',`<iframe src="https://www.youtube.com/embed/${v.dataset.nwyt}?autoplay=1&playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}" title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);return}
 const sy=t.closest('[data-nwsay]');if(sy){try{const u=new SpeechSynthesisUtterance(sy.dataset.nwsay);u.lang='ja-JP';const v=speechSynthesis.getVoices().find(x=>/^ja/i.test(x.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}return}
 const w=t.closest('[data-nwwx]');if(w){const a=w.dataset.nwwx;if(a==='geo')nwGeo();else if(a==='home'){delete S.nwloc;save();nwDrawWx(true)}else nwDrawWx(true);return}
 const g=t.closest('[data-nwgo]');if(g){const el=$('#feed'),c=el&&el.querySelectorAll('.fc')[+g.dataset.nwgo];if(c)el.scrollTo({top:c.offsetTop,behavior:'smooth'});return}
 const pp=t.closest('[data-nwshow]');if(pp){const card=pp.closest('.fc');if(NWP.card===card&&!NWP.done){NWP.paused?nwResume():nwPause()}else nwPlay(card,true);return}
 if(t.closest('[data-nwretry]')){NW.data=null;const el=$('#feed');if(el)el.innerHTML='';nwFill()}},true);

/* ---------- the news hosts: Haru and Yuki read each story (Kokoro voices in audio/news/<id>/NN.mp3) ---------- */
const NWP={card:null,st:null,i:0,tms:[],raf:0,paused:false,done:false,stop:null};
const NWNAME={'ハル':'Haru','ユキ':'Yuki'};
const NWPLACE={gacha:'cafe',steam:'bedroom',dev:'office',jobs:'station'};
function nwTm(){const h=new Date().getHours();return h<6||h>=19?'night':h<10?'morning':h>=17?'sunset':'day'}
function nwItem(card){const i=+card.dataset.nwi;return NW.data&&NW.data.items?NW.data.items[i]:null}
function nwShot(st,who){const c=st.cam,sp=st.chars.find(x=>x.nm===who);if(!sp){c.tx=181;c.ty=318;c.tz=1;return}const hp=sp.headPos();c.tx=TW.lerp(181,hp.x,.4);c.ty=hp.y+58;c.tz=1.16}
function nwLoop(now){NWP.raf=0;if(!NWP.st||document.hidden)return;try{NWP.st.frame(now)}catch(e){console.error(e)}NWP.raf=requestAnimationFrame(nwLoop)}
function nwRun(){if(!NWP.raf&&NWP.st&&!document.hidden)NWP.raf=requestAnimationFrame(nwLoop)}
function nwT(f,ms){const c=NWP.card;NWP.tms.push(setTimeout(()=>{if(NWP.card===c&&!NWP.paused)f()},ms))}
function nwHalt(){if(!NWP.card)return;NWP.stop&&NWP.stop();NWP.stop=null;NWP.tms.forEach(clearTimeout);NWP.tms=[];if(NWP.raf){cancelAnimationFrame(NWP.raf);NWP.raf=0}
 if(NWP.card){NWP.card.classList.remove('nwplaying','nwpaused');const sb=NWP.card.querySelector('.nwsub');if(sb)sb.innerHTML=''}NWP.card=null;NWP.st=null}
function nwPlay(card,force){const it=nwItem(card);if(!it||!it.talk)return;nwHalt();if(typeof TOON!=='undefined')TOON.halt&&TOON.halt();if(typeof FMU!=='undefined')FMU.stop();
 const box=card.querySelector('[data-nwshow]');if(!box)return;const cl={sc:NWPLACE[it.cat]||'office',tm:nwTm(),c:['ハル','ユキ'],k:'n',ln:[]};
 let st;try{st=new TOON.Stage(box,cl)}catch(e){console.error(e);return}st.chars.forEach((c,k)=>{c.tx=k?232:130;c.facing=k?-.45:.45});
 Object.assign(NWP,{card,st,i:0,tms:[],paused:false,done:false});card.classList.add('nwplaying');card.classList.remove('nwdone');nwShot(st,null);nwRun();
 nwT(()=>nwLine(it),force?400:1100)}
function nwTl(l){const ja=l.length>=4;return{who:l[0],jp:ja?l[1]:'',rd:ja?l[2]:'',en:ja?l[3]:l[1],vi:ja?l[4]||'':'',say:ja?l[1]:l[1],ja}}
function nwRb(jp,rd){try{if(rd&&typeof tkRuby==='function')return tkRuby(jp,rd)}catch(e){}return esc(jp)}
function nwLine(it){const {card,st}=NWP;if(!st)return;if(NWP.i>=it.talk.length)return nwFin(it);const i=NWP.i,L=nwTl(it.talk[i]),who=L.who;
 const sp=st.chars.find(c=>c.nm===who);for(const c of st.chars){c.talk=false;c.setEmo(c===sp?(/[!?！？]/.test(L.say)?'happy':'neu'):'neu')}
 if(sp&&i===0)sp.doAct('wave',st.t);nwShot(st,i%3===2?null:who);
 const sub=card.querySelector('.nwsub');const show=()=>{if(sp)sp.talk=true;st.anyTalk=true;if(sub)sub.innerHTML=`<b>${esc(NWNAME[who]||who)}</b>${L.ja?`<span class="nwj jp" lang="ja">${nwRb(L.jp,L.rd)}</span><span class="nwe">${esc(L.en)}</span>${L.vi?`<span class="nwe nwv" lang="vi">${esc(L.vi)}</span>`:''}`:esc(L.en)}`};
 const end=()=>{if(sp)sp.talk=false;st.anyTalk=false;nwT(()=>{NWP.i++;nwLine(it)},450)};
 NWP.stop=nwSpeak(it,i,who,L,show,end)}
function nwSpeak(it,i,who,L,show,end){let fin=false,tm=0,shown=false;const text=L.say,words=L.ja?Math.ceil(text.length/4):text.split(/\s+/).length;
 const done=()=>{if(fin)return;fin=true;clearTimeout(tm);end()};const sh=()=>{if(!shown){shown=true;show()}};
 const tts=()=>{sh();try{if(!window.speechSynthesis)throw 0;const u=new SpeechSynthesisUtterance(text);const lg=L.ja?'ja':'en';u.lang=L.ja?'ja-JP':'en-US';const vs=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lg));const want=who==='ハル'?/male|otoya|ichiro|keita|daniel|alex|fred|david|guy/i:/female|kyoko|haruka|nanami|ayumi|samantha|karen|victoria|zira|aria|jenny/i;u.voice=vs.find(v=>want.test(v.name))||vs[0]||null;u.rate=1;u.onend=()=>{clearTimeout(tm);tm=setTimeout(done,150)};speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
 const on=typeof fdVo!=='function'||fdVo();const pre=it.vo==='j'?'j':'';const vo=it.vo&&(L.ja?pre==='j':pre==='');
 if(on&&vo&&typeof voPlay==='function'){tm=setTimeout(done,15000+words*500);voPlay(`../news/${it.id}/${pre}${String(i+1).padStart(2,'0')}`,()=>{clearTimeout(tm);tm=setTimeout(done,150)},()=>{if(fin)return;clearTimeout(tm);tm=setTimeout(done,1500+words*380);tts()},sh)}
 else if(on&&window.speechSynthesis){tm=setTimeout(done,1500+words*380);tts()}
 else{sh();tm=setTimeout(done,1200+words*330)}
 return()=>{fin=true;clearTimeout(tm);try{voStop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}}
function nwFin(it){const {card,st}=NWP;for(const c of st.chars){c.talk=false;c.setEmo('happy');c.doAct('nod',st.t+Math.random()*.2)}nwShot(st,null);NWP.done=true;card.classList.add('nwdone');
 const sub=card.querySelector('.nwsub');nwT(()=>{if(NWP.card===card){NWP.raf&&cancelAnimationFrame(NWP.raf);NWP.raf=0}},4000)}
function nwPause(){if(!NWP.card||NWP.paused)return;NWP.paused=true;NWP.stop&&NWP.stop();NWP.tms.forEach(clearTimeout);NWP.tms=[];if(NWP.st)for(const c of NWP.st.chars)c.talk=false;NWP.card.classList.add('nwpaused')}
function nwResume(){if(!NWP.card||!NWP.paused)return;NWP.paused=false;NWP.card.classList.remove('nwpaused');nwRun();const it=nwItem(NWP.card);if(it)nwLine(it)}
addEventListener('resize',()=>{if(NWP.st)NWP.st.resize()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)nwPause()});
