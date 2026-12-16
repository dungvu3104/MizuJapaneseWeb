/* Mizu Japanese · Feed vibes: quiet "chill" scenes, a different look and music style per clip, and chill clips mixed into the Feed */
FDFMT.chill='Thư giãn · Chill';
const FVB={};
/* --- chill scenes (360 x 640; floor starts near y 400) --- */
FVB.stars=(n,y0,y1,seed)=>{let s='',k=seed||7;for(let i=0;i<n;i++){k=(k*9301+49297)%233280;const x=k/233280*360;k=(k*9301+49297)%233280;const y=y0+k/233280*(y1-y0);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i%5?1:1.8)}" fill="#fff" style="animation-delay:${(i%7)*.45}s"/>`}return `<g class="fstar fvtw">${s}</g>`};
FVB.rainS=(n,op)=>`<g class="fvrain" stroke="#cfe3ff" stroke-width="1.2" opacity="${op||.35}">${Array.from({length:n},(_,i)=>`<path d="M${(i*37+11)%360} ${(i*71)%420-40}v34" style="animation-delay:${((i*.37)%1.6).toFixed(2)}s"/>`).join('')}</g>`;
FVB.ajisai=(x,y,c1,c2)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="10" rx="26" ry="10" fill="#2f5a46"/>${[[-14,-4],[0,-10],[14,-3],[-7,6],[8,6]].map(([a,b],i)=>`<g transform="translate(${a} ${b})">${[[-4,-3],[4,-3],[0,3],[-5,4],[5,4]].map(([p,q])=>`<circle cx="${p}" cy="${q}" r="4.4" fill="${i%2?c1:c2}"/>`).join('')}</g>`).join('')}</g>`;
FVB.SC={
 nightroom:()=>`<defs><radialGradient id="fv-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient><linearGradient id="fv-nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1432"/><stop offset="1" stop-color="#2a3a78"/></linearGradient></defs>
 <rect width="360" height="640" fill="#232a4a"/><rect x="150" y="56" width="184" height="200" rx="10" fill="url(#fv-nsky)" stroke="#3b4672" stroke-width="10"/>${FVB.stars(16,70,240,3)}<circle cx="290" cy="104" r="18" fill="#f3e7b8"/><path d="M242 56v200M150 156h184" stroke="#3b4672" stroke-width="6"/>
 <path d="M150 56q24 100 0 200" fill="#4a3f6e" opacity=".9"/><path d="M334 56q-24 100 0 200" fill="#4a3f6e" opacity=".9"/>
 <rect x="18" y="140" width="104" height="8" rx="3" fill="#3b3456"/><rect x="26" y="112" width="20" height="28" rx="3" fill="#5a7a5a"/><path d="M36 112q-12 -22 -2 -30M36 112q10 -20 4 -32" stroke="#6fae74" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="58" y="118" width="40" height="22" rx="4" fill="#5b4a3a"/><circle cx="70" cy="129" r="6" fill="#2a2030"/><rect x="82" y="124" width="10" height="4" fill="#ffd59a"/>
 <g class="fvnote" fill="#ffd59a"><text x="96" y="108" font-size="14">♪</text><text x="108" y="96" font-size="11" style="animation-delay:1.4s">♫</text></g>
 <circle cx="58" cy="270" r="120" fill="url(#fv-lamp)" class="fvglow"/><rect x="54" y="262" width="6" height="140" fill="#2a2440"/><path d="M34 262h46l-8 -34h-30z" fill="#ffcf86"/>
 <rect y="400" width="360" height="240" fill="#2c2748"/><ellipse cx="180" cy="470" rx="150" ry="34" fill="#3a3260"/><rect x="232" y="372" width="96" height="30" rx="6" fill="#4a3a5a"/><rect x="250" y="362" width="16" height="12" rx="3" fill="#fff" opacity=".9"/><path class="fsteam" d="M256 356q-5 -8 0 -16" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 rainwin:()=>`<defs><linearGradient id="fv-city" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2246"/><stop offset="1" stop-color="#47507e"/></linearGradient></defs>
 <rect width="360" height="640" fill="#3a3550"/><rect x="24" y="46" width="312" height="290" rx="10" fill="url(#fv-city)"/>
 <g opacity=".75">${[[60,230,22,'#ffb36b'],[120,260,14,'#ff8fb0'],[170,215,18,'#7fd6e8'],[236,250,24,'#ffd36b'],[300,222,16,'#a98bff'],[90,190,10,'#fff3c4'],[280,290,12,'#ff9a6b'],[200,300,20,'#6bc0ff']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="${c}" opacity=".5"/>`).join('')}</g>
 <g class="fvdrip" stroke="#dbe9ff" stroke-width="2" stroke-linecap="round" opacity=".55">${Array.from({length:12},(_,i)=>`<path d="M${36+i*26} ${60+(i*47)%120}v14" style="animation-delay:${(i*.53%3).toFixed(2)}s"/>`).join('')}</g>
 <path d="M180 46v290M24 190h312" stroke="#5a5478" stroke-width="8"/><rect x="24" y="46" width="312" height="290" rx="10" fill="none" stroke="#5a5478" stroke-width="12"/>
 <rect x="10" y="336" width="340" height="18" rx="4" fill="#6a5f84"/><rect x="40" y="306" width="26" height="30" rx="4" fill="#c98a5a"/><path d="M53 306q-16 -26 -4 -40M53 306q14 -22 6 -40M53 306q2 -30 0 -44" stroke="#6fae74" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="290" y="318" width="18" height="18" rx="4" fill="#fff"/><path class="fsteam" d="M296 312q-5 -8 0 -16M303 312q-5 -8 0 -16" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <rect y="400" width="360" height="240" fill="#4a4262"/><rect y="354" width="360" height="46" fill="#3e3858"/>`,
 rooftop:()=>`<defs><linearGradient id="fv-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b24"/><stop offset=".6" stop-color="#1c2560"/><stop offset="1" stop-color="#4a3f88"/></linearGradient></defs>
 <rect width="360" height="400" fill="url(#fv-roof)"/><ellipse cx="180" cy="150" rx="240" ry="40" fill="#b9c4ff" opacity=".08" transform="rotate(-24 180 150)"/>${FVB.stars(46,10,300,11)}
 <g class="fvshoot"><path d="M300 40l-70 34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>
 <g fill="#151a3c">${[[0,300,46,100],[40,270,40,130],[84,310,50,90],[140,280,34,120],[178,320,60,80],[244,262,44,138],[292,300,68,100]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
 <g fill="#ffd98a" opacity=".8">${[[10,320],[56,290],[60,330],[100,330],[150,300],[196,340],[256,286],[262,330],[310,320],[330,350],[22,360],[214,360]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="8"/>`).join('')}</g>
 <rect y="400" width="360" height="240" fill="#383c58"/><path d="M0 380h360" stroke="#8a90b8" stroke-width="4"/>${Array.from({length:13},(_,i)=>`<path d="M${i*30} 380v22" stroke="#8a90b8" stroke-width="3"/>`).join('')}<path d="M0 400h360" stroke="#8a90b8" stroke-width="3"/>`,
 dusk:()=>`<defs><linearGradient id="fv-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4a8e"/><stop offset=".45" stop-color="#e3809a"/><stop offset=".8" stop-color="#ffb877"/></linearGradient><linearGradient id="fv-riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a07c"/><stop offset="1" stop-color="#6a5a92"/></linearGradient></defs>
 <rect width="360" height="400" fill="url(#fv-dusk)"/><circle cx="240" cy="300" r="40" fill="#ffd9a0" opacity=".95"/><g class="fcloud" opacity=".6"><ellipse cx="80" cy="120" rx="60" ry="10" fill="#ffd0c0"/><ellipse cx="250" cy="170" rx="70" ry="8" fill="#ffc4b0"/></g>
 <g class="fbird" fill="none" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"><path d="M60 150q6 -6 12 0q6 -6 12 0"/><path d="M96 134q5 -5 10 0q5 -5 10 0"/></g>
 <path d="M0 300q90 -24 180 -8t180 -6v24H0z" fill="#4a3a6a"/><path d="M-10 316q80 -60 160 0" stroke="#3a2c58" stroke-width="10" fill="none"/>
 <rect y="312" width="360" height="88" fill="url(#fv-riv)"/><g class="fvshim" stroke="#ffe2b8" stroke-width="3" stroke-linecap="round" opacity=".7">${[[210,328,40],[220,344,30],[228,360,22],[205,376,36],[150,338,16],[290,352,18]].map(([x,y,w],i)=>`<path d="M${x} ${y}h${w}" style="animation-delay:${i*.4}s"/>`).join('')}</g>
 <rect y="400" width="360" height="240" fill="#5a5a6e"/><path d="M0 400q180 -14 360 0v20H0z" fill="#6c6a7e"/>${[30,330].map(x=>`<path d="M${x} 400l-6 -22M${x} 400l4 -26M${x} 400l10 -18" stroke="#3a3a50" stroke-width="3"/>`).join('')}`,
 snow:()=>`<defs><radialGradient id="fv-halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c8" stop-opacity=".6"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient></defs>
 <rect width="360" height="640" fill="#1c2748"/><g fill="#28345e">${[[0,160,80,240],[86,120,70,280],[160,190,60,210],[226,140,80,260],[310,180,50,220]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
 <g fill="#ffd98a" opacity=".85">${[[16,190],[46,230],[100,160],[120,210],[176,220],[240,170],[270,230],[322,210],[100,280],[250,300]].map(([x,y])=>`<rect x="${x}" y="${y}" width="12" height="14" rx="2"/>`).join('')}</g>
 <circle cx="60" cy="236" r="70" fill="url(#fv-halo)" class="fvglow"/><rect x="56" y="236" width="7" height="166" fill="#3a4060"/><rect x="46" y="226" width="28" height="12" rx="4" fill="#fff2c8"/>
 <rect x="270" y="266" width="66" height="136" rx="6" fill="#d8e6f5"/><rect x="278" y="276" width="50" height="58" rx="3" fill="#8fd0ff"/>${[0,1,2].map(i=>`<rect x="${282+i*15}" y="282" width="10" height="18" rx="2" fill="${['#e5484d','#f5b800','#2f9e5b'][i]}"/>`).join('')}<rect x="284" y="350" width="38" height="12" rx="2" fill="#2a2e3a"/><rect x="270" y="262" width="66" height="10" rx="3" fill="#e5484d"/>
 <rect y="400" width="360" height="240" fill="#e4ecf7"/><path d="M0 400q90 -10 180 0t180 0" fill="#f3f7fc"/>
 <g class="fvsnow" fill="#fff">${Array.from({length:34},(_,i)=>`<circle cx="${(i*53+7)%360}" cy="${-20-(i*37)%300}" r="${i%3?1.8:2.8}" style="animation-delay:${((i*.41)%6).toFixed(2)}s;animation-duration:${(6+(i%4)).toFixed(0)}s"/>`).join('')}</g>`,
 morning:()=>`<defs><linearGradient id="fv-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".7"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient></defs>
 <rect width="360" height="640" fill="#f6ead8"/><rect x="24" y="60" width="140" height="170" rx="8" fill="#cfe9fb" stroke="#fff" stroke-width="8"/><circle cx="130" cy="110" r="22" fill="#fff3c4"/><path d="M94 60v170M24 145h140" stroke="#fff" stroke-width="5"/>
 <g class="fvbeam"><path d="M30 70L164 70L330 400L130 400z" fill="url(#fv-beam)" opacity=".55"/></g>
 <rect x="196" y="90" width="140" height="10" rx="3" fill="#c9a57a"/><rect x="206" y="66" width="18" height="24" rx="3" fill="#7aa36a"/><rect x="236" y="70" width="24" height="20" rx="3" fill="#e9d3b4"/><rect x="270" y="62" width="14" height="28" rx="3" fill="#d9545b" opacity=".8"/>
 <rect y="330" width="360" height="70" fill="#d6b48c"/><rect y="320" width="360" height="14" fill="#e8cfab"/><path d="M250 300h40q4 20 -20 20t-20 -20z" fill="#5a6a7a"/><path d="M290 304q12 0 10 10" stroke="#5a6a7a" stroke-width="4" fill="none"/><path class="fsteam" d="M262 294q-6 -10 0 -20M274 294q-6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
 <rect x="60" y="300" width="22" height="20" rx="4" fill="#fff"/><rect y="400" width="360" height="240" fill="#dcbf98"/>${Array.from({length:6},(_,i)=>`<path d="M0 ${420+i*36}h360" stroke="#cfae84" stroke-width="2"/>`).join('')}`,
 balcony:()=>`<defs><linearGradient id="fv-bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1230"/><stop offset=".55" stop-color="#1d3266"/><stop offset=".72" stop-color="#7fc4f0"/><stop offset=".76" stop-color="#2a4a86"/><stop offset="1" stop-color="#14224a"/></linearGradient></defs>
 <rect width="360" height="400" fill="url(#fv-bsky)"/>${FVB.stars(22,10,180,5)}<ellipse cx="180" cy="262" rx="260" ry="10" fill="#bfe6ff" opacity=".35" class="fvglow"/>
 <g class="fvshim" stroke="#9fd3ff" stroke-width="2" stroke-linecap="round" opacity=".5">${[[40,290,30],[120,300,40],[230,292,26],[300,312,30],[180,322,22]].map(([x,y,w],i)=>`<path d="M${x} ${y}h${w}" style="animation-delay:${i*.5}s"/>`).join('')}</g>
 ${FVB.rainS(20,.3)}
 <rect x="0" y="352" width="360" height="8" rx="3" fill="#cdd6ee"/>${Array.from({length:10},(_,i)=>`<rect x="${8+i*38}" y="360" width="5" height="40" fill="#aab4d4"/>`).join('')}
 <rect x="6" y="344" width="150" height="16" rx="4" fill="#3c4a72"/>${FVB.ajisai(30,334,'#8f7ee0','#6f9ff0')}${FVB.ajisai(84,330,'#b58ae6','#7d8ff0')}${FVB.ajisai(136,336,'#6fa8f0','#a98bff')}
 <rect y="400" width="360" height="240" fill="#26304e"/><path d="M0 400h360" stroke="#3a4670" stroke-width="4"/>`};
/* a scene kind of ours, or the usual ones */
(function(){const o=fdScene2;fdScene2=function(kind,night,rain){const f=FVB.SC[kind];if(f){let s=f(night);if(rain)s+=FVB.rainS(22,.4);return s}return o(kind,night,rain)}})();

/* --- looks: one per clip, so the Feed doesn't all look the same --- */
FVB.LOOKS={calm:'Calm',film:'Film',comic:'Comic',vhs:'VHS',pastel:'Pastel',neon:'Neon',plain:''};
FVB.pickW=ws=>{let r=Math.random()*ws.reduce((a,b)=>a+b[1],0);for(const [k,w] of ws){if((r-=w)<=0)return k}return ws[0][0]};
FVB.look=function(o){if(o.f==='chill')return'calm';const night=(o.sc||[]).some(s=>s.n);
 if(o.f==='vlog')return FVB.pickW([['vhs',4],['film',3],['plain',3]]);
 if(o.f==='news'||o.f==='show'||o.f==='call')return FVB.pickW([['plain',8],['film',2]]);
 if(o.f==='chat')return FVB.pickW([['plain',6],['pastel',4]]);
 if(o.f==='story'||o.f==='lesson')return FVB.pickW([['pastel',4],['film',3],['plain',3]]);
 if(o.fun)return FVB.pickW([['comic',5],['plain',3],['pastel',2]]);
 return FVB.pickW([['plain',35],['pastel',20],['film',15],['comic',15],[night?'neon':'pastel',15]])};
/* --- music: one style per clip --- */
FVB.music=function(o){if(o.f==='chill')return'calm';if(o.f==='show')return'chip';if(o.f==='news')return'pop';
 const b=(o.sc&&o.sc[0]&&o.sc[0].b)||'';
 if(o.fun)return Math.random()<.6?'chip':'pop';
 if(/cafe|ramen/.test(b))return Math.random()<.75?'jazz':'lofi';
 if(/shrine|park/.test(b))return Math.random()<.7?'wa':'calm';
 if(/beach|street|konbini/.test(b))return Math.random()<.5?'pop':'lofi';
 if(o.f==='vlog')return Math.random()<.6?'lofi':'pop';
 if(o.f==='story'||o.f==='lesson')return FVB.pickW([['lofi',4],['calm',2],['wa',2],['jazz',2]]);
 return FVB.pickW([['lofi',4],['jazz',2],['pop',2],['wa',2],['calm',1]])};
(function(){
 const oc=fdClip;fdClip=function(o){if(!o.look)o.look=FVB.look(o);if(!o.mus)o.mus=FVB.music(o);return oc(o).replace('class="fc fc-c ',`class="fc fc-c look-${o.look} `)};
 const os=fdStageIn;fdStageIn=function(cd){let h=os(cd);const lk=cd.look||'plain',mu=(FMU.ST[cd.mus]||{}).name||'';
  h=h.replace('<span>'+esc(cd.sub)+'</span></div>',`<span>${esc(cd.sub)}</span>${mu?`<i class="fvmus">♪ ${esc(mu)}</i>`:''}</div>`);
  let ov='';if(lk!=='plain')ov=`<div class="fvlook" aria-hidden="true"></div>`;
  if(lk==='calm')ov+=`<div class="fvmotes" aria-hidden="true">${Array.from({length:9},(_,i)=>`<i style="left:${(i*11+6)%96}%;animation-delay:${(i*1.7)%9}s;animation-duration:${9+(i%4)*2}s"></i>`).join('')}</div><div class="fvbars" aria-hidden="true"></div>`;
  if(lk==='vhs'&&cd.f!=='vlog')ov+=`<div class="fvvhs" aria-hidden="true">▶ PLAY<span>SP</span></div>`;
  if(lk==='vhs')ov+=`<div class="fvtrack" aria-hidden="true"></div>`;
  return h.replace('<div class="fcbar">',ov+'<div class="fcbar">')};
 const op=fdPlay;fdPlay=function(card,fresh){const r=op.apply(this,arguments);const cd=FDC.get(card.dataset.cid);if(cd&&cd.mus){FMU.setStyle(cd.mus);if(!FMU.on)FMU.start()}return r};
 /* chill clips come round every few clips, mixed in with the rest */
 const on=fdNext;fdNext=function(){const f=S.fdf||'mine';if(f!=='fun'&&f!=='saved'){FD.vc=(FD.vc||0)+1;
   if(FD.vc-(FD.lastChill==null?-2:FD.lastChill)>=5&&Math.random()<.75){const R=fdRange(),rec=FD.recent.slice(-20);const pool=FDCHILL.filter(x=>fdLvOk(x.lv,R)&&!rec.includes('c:'+x.id));
    if(pool.length){FD.lastChill=FD.vc;const x=fdPick(pool);FD.recent.push('c:'+x.id);return fdXClip(x)}}}
  return on()}})();
