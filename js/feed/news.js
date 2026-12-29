/* Mizu Japanese · Feed "Today" section: today's weather and a daily news feed.
   News lives in data/news.json, so a daily job can update just that file.
   Videos are the publishers' own YouTube uploads, played through YouTube's privacy-enhanced embed
   (nothing is downloaded or re-hosted). Weather: Open-Meteo, no key. */
const NW={data:null,wx:null,obs:null,busy:false};
const NWCAT={gacha:['Gacha','ガチャ','#ff5c8a'],steam:['Steam best sellers','売れ筋','#4aa3ff'],dev:['Game dev','ゲーム開発','#9b7bff'],jobs:['Jobs in Japan','日本で働く','#2fbf8f']};
const NWORD=['gacha','steam','dev','jobs'];
const NWHOME={name:'Ho Chi Minh City',lat:10.8231,lon:106.6297};
FDCH.unshift(['today','Today']);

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
function nwWxHtml(w){if(!w)return`<div class="nwwx nwload"><div class="nwwxtop"><span class="nwic">⛅</span><div><b>Loading today's weather…</b></div></div></div>`;
 if(w.err)return`<div class="nwwx"><div class="nwwxtop"><span class="nwic">⛅</span><div><b>Weather isn't loading right now.</b><div class="nwmut">Check your connection and tap to try again.</div></div></div><button class="nwbtn" data-nwwx="retry">Try again</button></div>`;
 const d=w.d,cu=d.current,dy=d.daily,[ic,en,jp,kana]=NWWMO(cu.weather_code);const night=!cu.is_day&&cu.weather_code<=1;
 return `<div class="nwwx${night?' night':''}"><div class="nwwxtop"><span class="nwic">${night?'🌙':ic}</span><div class="nwtmp"><b>${Math.round(cu.temperature_2m)}°</b><span>Feels ${Math.round(cu.apparent_temperature)}°</span></div><div class="nwcond"><div class="jp nwjp"><ruby>${esc(jp)}<rt>${esc(kana)}</rt></ruby></div><div>${esc(en)}</div><div class="nwmut">${Math.round(dy.temperature_2m_max[0])}° / ${Math.round(dy.temperature_2m_min[0])}°</div></div></div>
 <div class="nwstats"><span>☔ ${dy.precipitation_probability_max[0]??0}%</span><span>💧 ${cu.relative_humidity_2m}%</span><span>🌬️ ${Math.round(cu.wind_speed_10m)} km/h</span><span>UV ${Math.round(dy.uv_index_max[0]??0)}</span></div>
 <div class="nwhrs">${nwHours(d).map(x=>`<div><small>${x.t}</small><span>${NWWMO(x.c)[0]}</span><b>${x.tp}°</b><small class="nwrp">${x.p??0}%</small></div>`).join('')}</div>
 <div class="nwloc"><span>📍 ${esc(w.place)}${w.old?` · as of ${new Date(w.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`:''}</span>${S.nwloc?`<button class="nwlnk" data-nwwx="home">Use ${esc(NWHOME.name)}</button>`:`<button class="nwlnk" data-nwwx="geo">Use my location</button>`}</div></div>`}
async function nwDrawWx(force){const el=document.getElementById('nwwx');if(!el)return;try{const w=await nwWeather(force);el.innerHTML=nwWxHtml(w)}catch(e){el.innerHTML=nwWxHtml({err:1})}}
function nwGeo(){if(!navigator.geolocation){alert('Your browser cannot share its location.');return}
 const el=document.getElementById('nwwx');if(el)el.innerHTML=nwWxHtml(null);
 navigator.geolocation.getCurrentPosition(async pos=>{const lat=+pos.coords.latitude.toFixed(3),lon=+pos.coords.longitude.toFixed(3);let name='Your location';
  try{const r=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);if(r.ok){const g=await r.json();name=g.city||g.locality||g.principalSubdivision||name}}catch(e){}
  S.nwloc={lat,lon,name};save();nwDrawWx(true)},()=>{nwDrawWx();alert('Location was not shared, so the weather stays on '+nwPlace().name+'.')},{timeout:12000,maximumAge:30*60e3})}

/* ---------- news ---------- */
async function nwLoad(){if(NW.data)return NW.data;const d=new Date(),k=`${d.getFullYear()}${d.getMonth()+1}${d.getDate()}${d.getHours()}`;
 const r=await fetch('data/news.json?h='+k,{cache:'no-cache'});if(!r.ok)throw new Error('news '+r.status);NW.data=await r.json();return NW.data}
const nwDate=s=>{if(!s)return'';const d=new Date(s.length<=10?s+'T12:00:00':s);return isNaN(d)?esc(s):d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
const nwYtId=id=>/^[\w-]{11}$/.test(id||'')?id:'';
const nwUrl=u=>/^https:\/\//.test(u||'')?u:'';
function nwMedia(it,c){const yt=nwYtId(it.yt);
 if(yt)return`<button class="nwvid" data-nwyt="${yt}" aria-label="Play video: ${esc(it.vt||it.title)}"><img src="https://i.ytimg.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy"><span class="nwplay"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></span>${it.vt?`<span class="nwvt">▶ ${esc(it.vt)}</span>`:''}</button>`+`<a class="nwyt" href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>`;
 if(it.job){const j=it.job;return`<div class="nwjob" style="--nc:${c[2]}"><div class="nwjlogo">${esc((j.company||'?').slice(0,1))}</div><div><b>${esc(j.company||'')}</b><div>${esc(j.city||'')}</div></div><div class="nwjtags">${j.visa?'<span>Visa sponsor</span>':''}${j.move?'<span>Move to Japan</span>':''}${j.abroad?'<span>Apply from abroad</span>':''}</div></div>`}
 const img=nwUrl(it.img);if(img)return`<div class="nwimg"><img src="${esc(img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('nwnoimg');this.remove()"><span>${esc(it.src||'')}</span></div>`;
 return`<div class="nwimg nwnoimg" style="--nc:${c[2]}"><span>${esc(it.src||'')}</span></div>`}
function nwCard(it,i,n){const c=NWCAT[it.cat]||['News','ニュース','#888'];const url=nwUrl(it.url);const j=it.job;
 return `<div class="fc fc-n" data-k="" style="--nc:${c[2]}"><div class="nwin">${nwMedia(it,c)}
 <div class="nwmeta"><span class="nwcat">${esc(c[0])} <i class="jp">${esc(c[1])}</i></span><span class="nwmut">${esc(it.src||'')} · ${nwDate(it.date)}</span></div>
 <h3 class="nwh">${esc(it.title)}</h3><p class="nwsum">${esc(it.sum)}</p>
 ${j?`<div class="nwjf">${j.role?`<div><b>Role</b>${esc(j.role)}</div>`:''}${j.jp?`<div><b>Japanese</b>${esc(j.jp)}</div>`:''}${j.pay?`<div><b>Pay</b>${esc(j.pay)}</div>`:''}${j.exp?`<div><b>Experience</b>${esc(j.exp)}</div>`:''}</div>`:''}
 <div class="nwfoot">${url?`<a class="nwread" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${j?'See the job on ':'Read on '}${esc(it.src||'the source')} ›</a>`:''}<span class="nwmut">${i+1} / ${n}</span></div></div></div>`}
function nwTop(d){const its=d.items||[];const dd=new Date();const day=dd.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 const counts=NWORD.map(k=>[k,its.filter(x=>x.cat===k).length]).filter(x=>x[1]);
 return `<div class="fc fc-n fc-nt" data-k=""><div class="nwin"><div class="nwday"><span class="jp">今日</span> ${esc(day)}</div><div id="nwwx">${nwWxHtml(NW.wx)}</div>
 <div class="nwidx"><div class="nwidxh">Today's news<span class="nwmut">${d.date?`Updated ${nwDate(d.updated||d.date)}`:''}</span></div>${its.map((x,i)=>`<button class="nwir" data-nwgo="${i+1}" style="--nc:${(NWCAT[x.cat]||[0,0,'#888'])[2]}"><i></i><span>${esc(x.title)}</span></button>`).join('')}
 <div class="nwcnt">${counts.map(([k,n])=>`<span style="--nc:${NWCAT[k][2]}">${esc(NWCAT[k][0])} ${n}</span>`).join('')}</div></div>
 <div class="nwswipe">Swipe up for the stories ⌃</div></div></div>`}
function nwSort(its){return its.map((x,i)=>[x,i]).sort((a,b)=>(NWORD.indexOf(a[0].cat)-NWORD.indexOf(b[0].cat))||a[1]-b[1]).map(x=>x[0])}
async function nwFill(){const el=$('#feed');if(!el||NW.busy||el.querySelector('.fc-n'))return;NW.busy=true;el.classList.add('nwmode');
 el.innerHTML=`<div class="fc fc-n fc-nt" data-k=""><div class="nwin"><div class="nwday">Loading today…</div></div></div>`;
 try{const d=await nwLoad();if((S.fdf||'mine')!=='today')return;const its=nwSort(d.items||[]);d.items=its;
  el.innerHTML=nwTop(d)+its.map((x,i)=>nwCard(x,i,its.length)).join('')+`<div class="fc fc-n fc-nend" data-k=""><div class="nwin"><div class="nwday">That's all for today ✨</div><p class="nwsum">New stories come in every evening. Want more study clips? Tap "My lessons" at the top.</p><button class="nwbtn" data-nwgo="0">Back to the top</button></div></div>`;
  el.querySelectorAll('.fc').forEach(c=>{c.dataset.ob=1;NW.obs&&NW.obs.observe(c)});nwDrawWx()}
 catch(e){el.innerHTML=`<div class="fc fc-n" data-k=""><div class="nwin"><div class="nwday">Today's news isn't loading</div><p class="nwsum">Check your connection, then try again.</p><button class="nwbtn" data-nwretry>Try again</button></div></div>`}
 finally{NW.busy=false}}
function nwStopVids(root){(root||document).querySelectorAll('.nwvid.on').forEach(b=>{const f=b.querySelector('iframe');if(f)f.remove();b.classList.remove('on')})}
if('IntersectionObserver' in window)NW.obs=new IntersectionObserver(es=>{for(const e of es)if(!e.isIntersecting||e.intersectionRatio<.3)nwStopVids(e.target)},{threshold:[0,.3]});

/* hook into the Feed */
(function(){const of=fdFill;fdFill=function(m){const el=$('#feed');if((S.fdf||'mine')==='today'){nwFill();return}if(el&&el.classList.contains('nwmode')){el.classList.remove('nwmode');document.body.classList.remove('nwv')}return of.apply(this,arguments)};
 const od=drawFeed;drawFeed=function(){const on=(S.fdf||'mine')==='today';document.body.classList.toggle('nwv',on);if(on)nwFill();return od.apply(this,arguments)};
 const ost=fdStop;fdStop=function(){nwStopVids();document.body.classList.remove('nwv');return ost.apply(this,arguments)};
 if(typeof FMU!=='undefined'){const ms=FMU.start;FMU.start=function(){if((S.fdf||'mine')==='today'&&document.body.classList.contains('fdv'))return;return ms.apply(this,arguments)}}})();
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 const ch=t.closest('[data-fdf]');if(ch){nwStopVids();if(ch.dataset.fdf==='today'&&typeof FMU!=='undefined')FMU.stop();const el=$('#feed');if(el&&ch.dataset.fdf!=='today')el.classList.remove('nwmode');return}
 const v=t.closest('[data-nwyt]');if(v){if(v.classList.contains('on'))return;nwStopVids();v.classList.add('on');if(typeof FMU!=='undefined')FMU.stop();
  v.insertAdjacentHTML('beforeend',`<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.nwyt}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);return}
 const w=t.closest('[data-nwwx]');if(w){const a=w.dataset.nwwx;if(a==='geo')nwGeo();else if(a==='home'){delete S.nwloc;save();nwDrawWx(true)}else nwDrawWx(true);return}
 const g=t.closest('[data-nwgo]');if(g){const el=$('#feed'),c=el&&el.querySelectorAll('.fc')[+g.dataset.nwgo];if(c)el.scrollTo({top:c.offsetTop,behavior:'smooth'});return}
 if(t.closest('[data-nwretry]')){NW.data=null;const el=$('#feed');if(el)el.innerHTML='';nwFill()}},true);
