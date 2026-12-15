/* Mizu Japanese · Kotoba Farm */
/* ---------- Kotoba Farm: a top-down farm where every job is a small Japanese lesson ---------- */
const FMW=40,FMH=28,FTS=32;
const FMC={
 kabu:{k:'かぶ',e:'turnip',v:'củ cải tròn',d:4,b:20,s:60,c:'個',col:'#f4f1ea',top:'#6fbf4a',lv:1},
 daikon:{k:'だいこん',j:'大根[だいこん]',e:'daikon radish',v:'củ cải trắng',d:5,b:30,s:90,c:'本',col:'#f7f7f2',top:'#5fae3c',lv:1},
 ninjin:{k:'にんじん',j:'人参[にんじん]',e:'carrot',v:'cà rốt',d:5,b:30,s:85,c:'本',col:'#f08a24',top:'#4f9e34',lv:1},
 jaga:{k:'じゃがいも',e:'potato',v:'khoai tây',d:6,b:40,s:110,c:'個',col:'#c9a66b',top:'#5c9a3a',lv:2},
 kyabetsu:{k:'キャベツ',e:'cabbage',v:'bắp cải',d:7,b:50,s:150,c:'個',col:'#a6d877',top:'#7cbf52',lv:2},
 kyuri:{k:'きゅうり',e:'cucumber',v:'dưa chuột',d:6,b:40,s:45,c:'本',rg:2,col:'#3f8f3a',top:'#5aa842',lv:3},
 tomato:{k:'トマト',e:'tomato',v:'cà chua',d:7,b:50,s:55,c:'個',rg:3,col:'#e2412f',top:'#4f9e34',lv:3},
 nasu:{k:'なす',e:'eggplant',v:'cà tím',d:7,b:50,s:55,c:'本',rg:3,col:'#5b2f7a',top:'#4f8e3a',lv:4},
 ichigo:{k:'いちご',e:'strawberry',v:'dâu tây',d:8,b:70,s:65,c:'個',rg:3,col:'#e8344e',top:'#4f9e34',lv:4},
 toumorokoshi:{k:'とうもろこし',e:'corn',v:'ngô (bắp)',d:9,b:60,s:190,c:'本',col:'#f2cf3a',top:'#6aa83f',lv:5},
 kabocha:{k:'かぼちゃ',e:'pumpkin',v:'bí ngô',d:10,b:80,s:270,c:'個',col:'#e98a2a',top:'#5c9a3a',lv:5},
 suika:{k:'すいか',e:'watermelon',v:'dưa hấu',d:10,b:90,s:310,c:'個',col:'#2f8a3a',top:'#4f8e3a',lv:6}};
const FMCNT={'本':['','いっぽん','にほん','さんぼん','よんほん','ごほん','ろっぽん','ななほん','はっぽん','きゅうほん','じゅっぽん'],'個':['','いっこ','にこ','さんこ','よんこ','ごこ','ろっこ','ななこ','はっこ','きゅうこ','じゅっこ']};
const FMCNTX={'本':'long things, like carrots · vật dài, như cà rốt','個':'round things, like tomatoes · vật tròn, như cà chua'};
const FMWD=[['日曜日','にちようび','Sunday','Chủ nhật'],['月曜日','げつようび','Monday','Thứ hai'],['火曜日','かようび','Tuesday','Thứ ba'],['水曜日','すいようび','Wednesday','Thứ tư'],['木曜日','もくようび','Thursday','Thứ năm'],['金曜日','きんようび','Friday','Thứ sáu'],['土曜日','どようび','Saturday','Thứ bảy']];
const FMWX={sun:['晴[は]れ','はれ','sunny','trời nắng','☀'],rain:['雨[あめ]','あめ','rainy','trời mưa','☂'],cloud:['くもり','くもり','cloudy','trời nhiều mây','☁']};
const FMTOOLS=[['hoe','くわ','hoe','cuốc'],['can','じょうろ','watering can','bình tưới'],['seed','たね','seeds','hạt giống'],['hand','て','hand','tay'],['item','もの','items','đồ dùng']];
const FMNPC={
 ume:{n:'ウメさん',role:'たねの店[みせ]',col:['#7a4a8a','#e8e0f0','#b0b0b0'],home:[31,7],wander:0,
  talk:[['たねは 店[みせ]で 買[か]えますよ。','You can buy seeds at the shop.','Hạt giống mua ở cửa hàng nhé.'],['水[みず]を たくさん あげて くださいね。','Give them lots of water.','Nhớ tưới nhiều nước nhé.']]},
 kenta:{n:'ケンタ',role:'村[むら]の 子[こ]ども',col:['#2f62a8','#f2c48a','#3a2a20'],home:[27,13],wander:3,
  talk:[['ぼくは にんじんが 大好[だいす]きです！','I love carrots!','Tớ rất thích cà rốt!'],['いっしょに あそびましょう！','Let\'s play together!','Cùng chơi nhé!']]},
 hana:{n:'ハナさん',role:'花屋[はなや]さん',col:['#e06a8a','#ffe0ea','#5a3020'],home:[24,15],wander:2,
  talk:[['いい 天気[てんき]ですね。','Nice weather, isn\'t it?','Trời đẹp nhỉ.'],['池[いけ]の 水[みず]も 使[つか]えますよ。','You can use the pond water too.','Bạn cũng dùng được nước ao đấy.']]},
 takeda:{n:'タケダさん',role:'村長[そんちょう]',col:['#3f6a3a','#e8dcc0','#c9c9c9'],home:[34,9],wander:2,
  talk:[['毎日[まいにち] がんばって いますね。','You work hard every day.','Ngày nào cậu cũng chăm chỉ nhỉ.'],['掲示板[けいじばん]を 見[み]て ください。','Please look at the notice board.','Hãy xem bảng tin nhé.']]}};
const FM={on:false,raf:0,map:null,solid:null,bg:null,cv:null,x:5.5,y:7.2,d:'d',mv:0,fr:0,joy:null,keys:{},dlg:false,last:0,acc:0,npc:{},fx:[],rain:[],toast:null,saveT:0};
const fmR=s=>esc(s).replace(/([々一-龯]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
const fmRd=s=>s.replace(/([々一-龯]+)\[([^\]]+)\]/g,'$2');
const fmPl=s=>s.replace(/\[[^\]]+\]/g,'');
function jpNum(n){if(n===0)return'ゼロ';const D=['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];let s='';
 const man=Math.floor(n/10000);if(man){s+=jpNum(man)+'まん';n%=10000}
 const th=Math.floor(n/1000);if(th)s+=['','せん','にせん','さんぜん','よんせん','ごせん','ろくせん','ななせん','はっせん','きゅうせん'][th];n%=1000;
 const h=Math.floor(n/100);if(h)s+=['','ひゃく','にひゃく','さんびゃく','よんひゃく','ごひゃく','ろっぴゃく','ななひゃく','はっぴゃく','きゅうひゃく'][h];n%=100;
 const t=Math.floor(n/10);if(t)s+=(t>1?D[t]:'')+'じゅう';n%=10;if(n)s+=D[n];return s}
const fmPlu=(e,n)=>n===1?e:/(sh|ch|o)$/.test(e)?e+'es':/[^aeiou]y$/.test(e)?e.slice(0,-1)+'ies':e+'s';
const fmCnt=(n,c)=>(FMCNT[c]&&FMCNT[c][n])||jpNum(n)+(c==='本'?'ほん':'こ');
function fmTimeJ(m){const h=6+Math.floor(m/60),mi=m%60,pm=h>=12,h12=h>12?h-12:h;const HR=['','いち','に','さん','よ','ご','ろく','しち','はち','く','じゅう','じゅういち','じゅうに'];
 return{jp:`${pm?'午後[ごご]':'午前[ごぜん]'}${h12}時[じ]${mi?mi+'分[ぷん]':''}`,rd:`${pm?'ごご':'ごぜん'}${HR[h12]}じ${mi?(['','じゅっ','にじゅっ','さんじゅっ','よんじゅっ','ごじゅっ'][mi/10]+'ぷん'):''}`,num:`${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}`}}
/* ---------- the save ---------- */
function fmS(){if(!S.farm||typeof S.farm!=='object'||S.farm.v!==1)S.farm={v:1,day:1,min:0,money:500,en:100,wx:'sun',wxT:'cloud',tiles:{},weeds:[],inv:{seed:{kabu:6},crop:{},fert:0,scare:0,grass:0},comp:{n:0,ready:0},can:{w:20,max:20},xp:0,lv:1,req:[],words:[],scare:[],pos:[5.5,7.2,'d'],tool:'hoe',seed:'kabu',fr:{},log:[],tut:0,stats:{ok:0,no:0,harv:0}};return S.farm}
function fmSave(){clearTimeout(FM.saveT);FM.saveT=setTimeout(()=>{const f=fmS();f.pos=[FM.x,FM.y,FM.d];save()},400)}
/* ---------- the map ---------- */
function fmBuild(){const M=[];for(let y=0;y<FMH;y++){M.push([]);for(let x=0;x<FMW;x++)M[y].push('g')}
 const set=(x,y,t)=>{if(x>=0&&y>=0&&x<FMW&&y<FMH)M[y][x]=t},rect=(x0,y0,x1,y1,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,t)};
 for(let x=0;x<FMW;x++){set(x,0,'T');set(x,1,'T');set(x,FMH-1,'T');set(x,FMH-2,'T')}for(let y=0;y<FMH;y++){set(0,y,'T');set(1,y,'T');set(FMW-1,y,'T');set(FMW-2,y,'T')}
 /* paths */
 rect(5,6,5,8,'p');rect(5,7,37,7,'p');rect(10,7,10,8,'p');rect(19,7,19,16,'p');rect(26,7,26,24,'p');rect(26,17,35,17,'p');rect(30,6,30,7,'p');rect(26,24,36,24,'p');
 /* the field, with a fence and two gates */
 for(let x=2;x<=18;x++){set(x,8,'f');set(x,23,'f')}for(let y=8;y<=23;y++){set(2,y,'f');set(18,y,'f')}set(10,8,'p');set(18,15,'p');set(19,15,'p');rect(3,9,17,22,'F');rect(19,15,19,15,'p');
 /* house, shipping box, compost bin */
 rect(3,2,8,5,'H');set(5,5,'D');set(9,5,'B');set(10,5,'C');
 /* well and pond */
 set(21,9,'W');for(let y=18;y<=22;y++)for(let x=21;x<=25;x++){const dx=(x-23)/2.6,dy=(y-20)/2.3;if(dx*dx+dy*dy<=1)set(x,y,'w')}
 /* the village: shop, notice board, two houses, a small shrine */
 rect(28,2,33,5,'S');set(30,5,'d');set(34,6,'N');rect(29,11,33,14,'h');set(31,14,'e');rect(30,19,34,22,'h2');set(32,22,'e');rect(36,20,36,21,'O');set(37,20,'O');
 /* trees and flowers */
 [[13,3],[15,4],[17,2],[21,3],[23,5],[24,2],[36,3],[37,12],[22,12],[23,13],[36,15],[28,21],[21,25],[13,25],[7,25],[4,25],[33,25]].forEach(([x,y])=>{if(M[y]&&M[y][x]==='g')set(x,y,'T')});
 const rnd=fmRand(7);for(let i=0;i<70;i++){const x=2+Math.floor(rnd()*36),y=2+Math.floor(rnd()*24);if(M[y][x]==='g')set(x,y,rnd()<.5?'x':'y')}
 FM.map=M;FM.solid=M.map(r=>r.map(t=>/^(T|f|H|D|B|C|W|w|S|d|N|h|h2|e|O)$/.test(t)))}
function fmRand(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
/* ---------- pixel art: the ground, drawn once ---------- */
function fmBg(){const c=document.createElement('canvas');c.width=FMW*FTS;c.height=FMH*FTS;const x=c.getContext&&c.getContext('2d');if(!x)return null;const R=fmRand(3),T=FTS,P=2;
 const px=(tx,ty,ix,iy,w,h,col)=>{x.fillStyle=col;x.fillRect(tx*T+ix*P,ty*T+iy*P,w*P,h*P)};
 const grass=(tx,ty)=>{px(tx,ty,0,0,16,16,'#7cc35a');for(let i=0;i<6;i++)px(tx,ty,Math.floor(R()*15),Math.floor(R()*15),1,2,R()<.5?'#6bb14b':'#93d46c')};
 for(let ty=0;ty<FMH;ty++)for(let tx=0;tx<FMW;tx++){const t=FM.map[ty][tx];grass(tx,ty);
  if(t==='p'){px(tx,ty,0,0,16,16,'#dcc48e');for(let i=0;i<4;i++)px(tx,ty,Math.floor(R()*14),Math.floor(R()*14),2,1,'#c8ac74')}
  else if(t==='F'){px(tx,ty,0,0,16,16,'#88c463');px(tx,ty,0,0,16,1,'#7ab456')}
  else if(t==='x'){px(tx,ty,4,6,2,2,'#ffffff');px(tx,ty,5,7,1,1,'#f2c94c');px(tx,ty,10,10,2,2,'#f48fb1');px(tx,ty,11,11,1,1,'#fff59d')}
  else if(t==='y'){px(tx,ty,6,8,4,3,'#5fae4c');px(tx,ty,7,7,2,1,'#6fbf5a')}
  else if(t==='w'){px(tx,ty,0,0,16,16,'#4fa3d9');px(tx,ty,0,0,16,2,'#3b8cc4')}
  else if(t==='f'){px(tx,ty,0,5,16,2,'#a0703c');px(tx,ty,0,10,16,2,'#a0703c');px(tx,ty,1,3,3,11,'#8a5a2b');px(tx,ty,12,3,3,11,'#8a5a2b');px(tx,ty,1,3,3,1,'#b88a54')}
  else if(t==='T'){px(tx,ty,7,11,3,5,'#7a5232');px(tx,ty,2,1,12,11,'#3f8f3a');px(tx,ty,1,3,14,7,'#3f8f3a');px(tx,ty,3,2,5,3,'#5fae4c');px(tx,ty,10,8,4,3,'#2f7a30');px(tx,ty,4,10,8,2,'#2f7a30')}}
 /* buildings */
 const bld=(x0,y0,w,h,roof,wall,door,sign,signR)=>{const X=x0*T,Y=y0*T,W=w*T,H=h*T;x.fillStyle=wall;x.fillRect(X+4,Y+H*.42,W-8,H*.58);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(X+4,Y+H-6,W-8,6);
  x.fillStyle=roof;x.beginPath();x.moveTo(X-6,Y+H*.48);x.lineTo(X+W*.5,Y);x.lineTo(X+W+6,Y+H*.48);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.18)';for(let i=1;i<6;i++){x.fillRect(X+W*.5-i*W*.08,Y+i*H*.075,i*W*.16,3)}
  x.fillStyle='#5a3a24';x.fillRect(X+door[0]*T+8,Y+H-T*1.05,T-16,T*1.05);x.fillStyle='#f2c94c';x.fillRect(X+door[0]*T+T-14,Y+H-T*.55,3,3);
  x.fillStyle='#bfe3f7';x.fillRect(X+T*.5,Y+H*.55,T*.8,T*.6);x.fillRect(X+W-T*1.3,Y+H*.55,T*.8,T*.6);x.fillStyle='#ffffff';x.fillRect(X+T*.5+T*.38,Y+H*.55,2,T*.6);x.fillRect(X+W-T*1.3+T*.38,Y+H*.55,2,T*.6);
  if(sign){x.fillStyle='#fbf4e2';x.strokeStyle='#5a3a24';x.lineWidth=3;const sw=T*1.3,sx=X+W/2-sw/2,sy=Y+H*.2;x.fillRect(sx,sy,sw,T*.9);x.strokeRect(sx,sy,sw,T*.9);x.fillStyle='#2b1d0e';x.font=`800 ${T*.62}px "Noto Sans JP","Hiragino Sans",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(sign,X+W/2,sy+T*.47)}};
 bld(3,2,6,4,'#c2412f','#f3e3c3',[2],'家');bld(28,2,6,4,'#2f62a8','#f7efe0',[2],'店');bld(29,11,5,4,'#8a5a2b','#efe2c8',[2]);bld(30,19,5,4,'#5a7a3a','#f2e8d0',[2]);
 /* shop curtain */
 x.fillStyle='#2b3a67';x.fillRect(30*T+4,4*T+10,T-8,10);
 /* shipping box, compost bin, well, notice board, shrine gate */
 const box=(tx,ty,col,lid)=>{px(tx,ty,1,5,14,10,col);px(tx,ty,0,3,16,3,lid);px(tx,ty,1,9,14,1,'rgba(0,0,0,.18)')};box(9,5,'#a0703c','#7a5232');box(10,5,'#6b5a3a','#4f4228');
 px(21,9,2,6,12,9,'#9aa0aa');px(21,9,3,7,10,3,'#2a5d8f');px(21,9,2,1,1,6,'#7a5232');px(21,9,13,1,1,6,'#7a5232');px(21,9,1,0,14,2,'#c2412f');
 px(34,6,2,2,12,8,'#a0703c');px(34,6,3,3,10,6,'#fbf4e2');px(34,6,4,4,4,1,'#c2412f');px(34,6,4,6,7,1,'#4a4f63');px(34,6,7,10,2,6,'#7a5232');
 x.fillStyle='#c23a2b';x.fillRect(36*T+6,20*T,6,T*2);x.fillRect(37*T+T-12,20*T,6,T*2);x.fillRect(36*T,20*T+4,T*2,6);x.fillStyle='#241a1a';x.fillRect(36*T-4,20*T-2,T*2+8,5);
 /* signs */
 const tag=(tx,ty,s)=>{x.fillStyle='#fbf4e2';x.fillRect(tx*T+4,ty*T+6,T-8,T-12);x.strokeStyle='#7a5232';x.lineWidth=2;x.strokeRect(tx*T+4,ty*T+6,T-8,T-12);x.fillStyle='#2b1d0e';x.font=`800 ${T*.42}px "Noto Sans JP",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,tx*T+T/2,ty*T+T/2+1)};
 return c}
/* ---------- the characters: an original little farmer and villagers, in 2px pixels ---------- */
function fmChar(x,cx,cy,dir,fr,pal,hat){const P=2,o=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(cx+a*P),Math.round(cy+b*P),w*P,h*P)};const [shirt,skin,hair]=pal;const step=fr%2?1:0;
 o(-4,10,8,2,'rgba(0,0,0,.18)');
 o(-3,6,2,4-(dir!=='u'&&dir!=='d'?0:step),'#3a3f55');o(1,6,2,4-(dir!=='u'&&dir!=='d'?step:1-step),'#3a3f55');
 o(-4,0,8,7,shirt);o(-4,5,8,1,'rgba(0,0,0,.15)');
 if(dir==='l'||dir==='r'){o(dir==='l'?-1:-1,1+step,2,5,skin)}else{o(-5,1,1,5-step,skin);o(4,1,1,4+step,skin)}
 o(-4,-8,8,8,skin);
 if(dir==='u'){o(-4,-8,8,6,hair)}else if(dir==='d'){o(-4,-8,8,3,hair);o(-2,-4,1,1,'#1d1633');o(1,-4,1,1,'#1d1633');o(-3,-2,1,1,'#f4a0a0');o(2,-2,1,1,'#f4a0a0')}
 else{const f=dir==='l'?-1:1;o(-4,-8,8,3,hair);o(f<0?1:-4,-6,3,4,hair);o(f<0?-3:2,-4,1,1,'#1d1633')}
 if(hat){o(-6,-9,12,2,hat);o(-4,-12,8,3,hat);o(-4,-10,8,1,'#c2412f')}}
/* ---------- view ---------- */
function fitAboveNav(v){const nav=$('nav.tabs');v.style.top='0px';v.style.bottom='0px';if(!nav)return;const r=nav.getBoundingClientRect();if(!r.height)return;const vr=v.getBoundingClientRect();if(!vr.height)return;
 if(r.top>vr.top+vr.height/2)v.style.bottom=Math.max(0,Math.floor(vr.bottom-r.top)-1)+'px';else v.style.top=Math.max(0,Math.ceil(r.bottom-vr.top)-1)+'px'}
function navVars(){const nav=$('nav.tabs'),d=document.documentElement;if(!nav)return;const r=nav.getBoundingClientRect(),H=d.clientHeight||innerHeight;const bottomNav=r.top>H/2;d.style.setProperty('--navb',(bottomNav?Math.max(0,Math.floor(H-r.top)-1):0)+'px');d.style.setProperty('--navt',(bottomNav?0:Math.max(0,Math.ceil(r.bottom)-1))+'px');
 if(document.body.classList.contains('fdv')&&typeof fdLayout==='function')fdLayout();if(document.body.classList.contains('fmv'))fmLayout()}
addEventListener('resize',()=>{navVars();setTimeout(navVars,350)});addEventListener('orientationchange',()=>setTimeout(navVars,400));
if(window.visualViewport)visualViewport.addEventListener('resize',()=>navVars());addEventListener('hashchange',()=>{setTimeout(navVars,30);setTimeout(navVars,400)});
afterLoad(()=>setTimeout(()=>{navVars();const nav=$('nav.tabs');if(nav&&'ResizeObserver' in window)new ResizeObserver(()=>navVars()).observe(nav)},0));afterLoad(()=>setTimeout(navVars,800));
function fmLayout(){const v=$('#v-farm');if(!v)return;fitAboveNav(v)}
function drawFarm(){const el=$('#v-farm');if(!el)return;document.body.classList.add('fmv');fmLayout();FM.hintS=null;const f=fmS();if(!FM.map)fmBuild();
 el.innerHTML=`<div class="fmw" id="fmw"><canvas id="fmcv" aria-label="Kotoba Farm. Move with the joystick or the arrow keys."></canvas>
 <div class="fmtop"><a class="fmbk" href="#game" aria-label="Về thư viện game · Back to games">‹</a><div class="fmclock" id="fmclock"></div><div class="fmmoney" id="fmmoney"></div><button type="button" class="fmic" data-fm="fur" aria-label="Furigana" id="fmfur">漢</button><button type="button" class="fmic" data-fm="menu" aria-label="Menu">☰</button></div>
 <div class="fmen" id="fmen"><i></i></div>
 <div class="fmhint" id="fmhint"></div>
 <div class="fmjoy" id="fmjoy"><i></i></div>
 <button type="button" class="fmA" data-fm="act" aria-label="Làm · Action">A</button>
 <div class="fmtools" id="fmtools"></div>
 <div class="fmdlg" id="fmdlg" hidden></div>
 <div class="fmtoast" id="fmtoast" hidden></div></div>`;
 FM.x=f.pos[0];FM.y=f.pos[1];FM.d=f.pos[2]||'d';if(FM.solid[Math.floor(FM.y)]&&FM.solid[Math.floor(FM.y)][Math.floor(FM.x)]){FM.x=5.5;FM.y=7.2}
 FM.cv=$('#fmcv');if(!FM.bg)FM.bg=fmBg();fmNpcInit();fmJoy();fmTools();fmHud();fmFurBtn();FM.on=true;FM.dlg=false;FM.last=0;fmSize();if(!FM.raf)FM.raf=requestAnimationFrame(fmLoop);
 if(!f.tut){f.tut=1;fmSave();fmTalk([['ようこそ、ことば村[むら]へ！ わたしは 村長[そんちょう]の タケダです。','Welcome to Kotoba Village! I am Takeda, the village head.','Chào mừng đến làng Kotoba! Tôi là trưởng làng Takeda.'],['この 畑[はたけ]を 使[つか]って ください。たねは 店[みせ]で 買[か]えます。','Please use this field. You can buy seeds at the shop.','Cứ dùng mảnh ruộng này nhé. Hạt giống mua ở cửa hàng.'],['くわで 耕[たがや]して、たねを まいて、毎日[まいにち] 水[みず]を あげましょう。','Dig the soil with the hoe, sow the seeds, and water them every day.','Cuốc đất, gieo hạt, rồi tưới nước mỗi ngày nhé.']],'タケダさん')}
 else fmMorningMsg(false)}
function fmStop(){document.body.classList.remove('fmv');if(!FM.on&&!FM.raf)return;FM.on=false;if(FM.raf)cancelAnimationFrame(FM.raf);FM.raf=0;FM.keys={};FM.joy=null;if(S.farm)fmSave()}
function fmSize(){const cv=FM.cv;if(!cv||!cv.getBoundingClientRect)return;const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);FM.cw=r.width||360;FM.ch=r.height||640;const w=Math.round(FM.cw*d),h=Math.round(FM.ch*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}FM.dpr=d;FM.tile=Math.max(34,Math.min(56,Math.round(Math.min(FM.cw/8.5,FM.ch/12))))}
addEventListener('resize',()=>{if(FM.on){fmLayout();fmSize()}});
/* ---------- input ---------- */
function fmJoy(){const j=$('#fmjoy');if(!j)return;const k=j.querySelector('i');const st=e=>{const r=j.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy),R=r.width/2;if(m>R){dx*=R/m;dy*=R/m}k.style.transform=`translate(${dx}px,${dy}px)`;FM.joy=m>8?[dx/R,dy/R]:null};
 j.onpointerdown=e=>{e.preventDefault();try{j.setPointerCapture(e.pointerId)}catch(_){}st(e)};j.onpointermove=e=>{if(e.buttons||e.pressure)st(e)};const end=()=>{FM.joy=null;k.style.transform=''};j.onpointerup=end;j.onpointercancel=end}
addEventListener('keydown',e=>{if(!FM.on||location.hash!=='#farm')return;if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;const k=e.key;
 if(FM.dlg){if(k==='Escape'){const x=$('#fmdlg [data-fmx]');if(x)x.click()}else if(k===' '||k==='Enter'){const b=$('#fmdlg [data-fmnext]');if(b){e.preventDefault();b.click()}}else if(/^[1-4]$/.test(k)){const b=$$('#fmdlg [data-fmo]')[+k-1];if(b){e.preventDefault();b.click()}}return}
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D'].includes(k)){FM.keys[k.toLowerCase()]=1;e.preventDefault()}
 else if(k===' '||k==='Enter'||k==='e'||k==='E'){e.preventDefault();fmAct()}
 else if(/^[1-5]$/.test(k)){fmSetTool(FMTOOLS[+k-1][0])}});
addEventListener('keyup',e=>{if(!FM.on)return;FM.keys[e.key.toLowerCase()]=0});
function fmSetTool(t){const f=fmS();if(t==='seed'&&f.tool==='seed'){fmSeedPick();return}if(t==='item'&&f.tool==='item'){fmItemPick();return}f.tool=t;fmTools();fmSave()}
function fmTools(){const el=$('#fmtools');if(!el)return;const f=fmS();const sd=FMC[f.seed],sn=f.inv.seed[f.seed]||0;
 el.innerHTML=FMTOOLS.map(([id,jp,en,vi],i)=>{let sub='';if(id==='can')sub=`${f.can.w}/${f.can.max}`;else if(id==='seed')sub=sd?`${sd.k} ×${sn}`:'—';else if(id==='item')sub=f.itm==='scare'?`かかし ×${f.inv.scare}`:`肥料 ×${f.inv.fert}`;
  return `<button type="button" class="fmtool${f.tool===id?' on':''}" data-fmtool="${id}" aria-label="${en} · ${vi}"><span class="fti">${fmToolIc(id)}</span><b class="jp">${jp}</b><small>${esc(sub||en)}</small></button>`}).join('')}
function fmToolIc(id){return{hoe:'<svg viewBox="0 0 24 24"><path d="M5 19 16 8"/><path d="M13 5h6v4"/></svg>',can:'<svg viewBox="0 0 24 24"><path d="M5 10h10v8H5z"/><path d="M15 12l5-4"/><path d="M8 10V7h4v3"/></svg>',seed:'<svg viewBox="0 0 24 24"><path d="M7 6h10l-1 13H8z"/><path d="M10 11c1 2 3 2 4 0"/></svg>',hand:'<svg viewBox="0 0 24 24"><path d="M8 13V6a1.5 1.5 0 0 1 3 0v5"/><path d="M11 11V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 11V7a1.5 1.5 0 0 1 3 0v7c0 4-2 6-5 6s-5-2-6-5l-1-3a1.5 1.5 0 0 1 3-1z"/></svg>',item:'<svg viewBox="0 0 24 24"><path d="M5 9h14v10H5z"/><path d="M9 9V6h6v3"/></svg>'}[id]}
/* ---------- the loop ---------- */
function fmLoop(t){FM.raf=0;if(!FM.on)return;const dt=Math.min(.05,FM.last?(t-FM.last)/1000:0);FM.last=t;
 if(!FM.dlg){fmMove(dt);fmClock(dt);fmNpcStep(dt)}
 fmDraw(t/1000);FM.raf=requestAnimationFrame(fmLoop)}
function fmMove(dt){let dx=0,dy=0;const K=FM.keys;if(K.arrowleft||K.a)dx-=1;if(K.arrowright||K.d)dx+=1;if(K.arrowup||K.w)dy-=1;if(K.arrowdown||K.s)dy+=1;
 if(FM.joy){dx=FM.joy[0];dy=FM.joy[1]}const m=Math.hypot(dx,dy);FM.mv=m>.15;if(!FM.mv)return;if(m>1){dx/=m;dy/=m}
 if(Math.abs(dx)>Math.abs(dy))FM.d=dx<0?'l':'r';else FM.d=dy<0?'u':'d';
 const sp=4.2*dt,nx=FM.x+dx*sp,ny=FM.y+dy*sp;if(!fmHit(nx,FM.y))FM.x=nx;if(!fmHit(FM.x,ny))FM.y=ny;FM.fr+=dt*8;
 if(Math.random()<dt*2)fmSave()}
function fmHit(x,y){const r=.28;for(const [ax,ay] of [[x-r,y-.1],[x+r,y-.1],[x-r,y+.25],[x+r,y+.25]]){const tx=Math.floor(ax),ty=Math.floor(ay);if(tx<0||ty<0||tx>=FMW||ty>=FMH||FM.solid[ty][tx])return true}
 for(const k in FM.npc){const n=FM.npc[k];if(Math.abs(n.x-x)<.55&&Math.abs(n.y-y)<.45)return true}return false}
function fmFace(){const v={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[FM.d];return[Math.floor(FM.x+v[0]*.75),Math.floor(FM.y+.1+v[1]*.75)]}
function fmClock(dt){const f=fmS();FM.acc+=dt;while(FM.acc>=.35){FM.acc-=.35;f.min++;if(f.min%30===0)fmHud();if(f.min>=1080){fmSleep(true);return}}}
/* ---------- drawing ---------- */
function fmDraw(time){const cv=FM.cv;if(!cv||!cv.getContext)return;const x=cv.getContext('2d');if(!x)return;const f=fmS(),d=FM.dpr||1,TS=FM.tile||44,W=FM.cw,H=FM.ch,sc=TS/FTS;
 x.setTransform(d,0,0,d,0,0);x.imageSmoothingEnabled=false;x.fillStyle='#3f8f3a';x.fillRect(0,0,W,H);
 let cx=FM.x*TS-W/2,cy=FM.y*TS-H*.46;cx=Math.max(0,Math.min(FMW*TS-W,cx));cy=Math.max(0,Math.min(FMH*TS-H,cy));FM.cam=[cx,cy];
 x.save();x.translate(-Math.round(cx),-Math.round(cy));
 if(FM.bg)x.drawImage(FM.bg,0,0,FMW*TS,FMH*TS);
 const tx0=Math.max(0,Math.floor(cx/TS)),ty0=Math.max(0,Math.floor(cy/TS)),tx1=Math.min(FMW-1,Math.ceil((cx+W)/TS)),ty1=Math.min(FMH-1,Math.ceil((cy+H)/TS));
 const P=TS/16,o=(tx,ty,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(tx*TS+a*P,ty*TS+b*P,w*P,h*P)};
 /* water shimmer */
 for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){if(FM.map[ty][tx]!=='w')continue;const ph=(time*1.5+tx*.7+ty*1.3)%4;o(tx,ty,2+((ph*3)|0)%10,5+(ty%2)*5,4,1,'rgba(255,255,255,.55)')}
 /* soil and crops */
 for(const key in f.tiles){const [tx,ty]=key.split(',').map(Number);if(tx<tx0-1||tx>tx1+1||ty<ty0-1||ty>ty1+1)continue;const s=f.tiles[key];
  o(tx,ty,1,1,14,14,s.w||f.wx==='rain'?'#6b4a2e':'#9a6c44');o(tx,ty,1,4,14,1,'rgba(0,0,0,.15)');o(tx,ty,1,9,14,1,'rgba(0,0,0,.15)');if(s.f){o(tx,ty,3,3,1,1,'#e8e0c8');o(tx,ty,10,6,1,1,'#e8e0c8');o(tx,ty,6,11,1,1,'#e8e0c8')}
  if(s.c)fmCrop(x,o,tx,ty,s.c,time)}
 for(const key of f.weeds){const [tx,ty]=key.split(',').map(Number);o(tx,ty,5,8,2,5,'#4f8e3a');o(tx,ty,8,6,2,7,'#5fae4c');o(tx,ty,10,9,2,4,'#4f8e3a')}
 for(const key of f.scare){const [tx,ty]=key.split(',').map(Number);o(tx,ty,7,4,2,12,'#7a5232');o(tx,ty,3,6,10,2,'#7a5232');o(tx,ty,5,0,6,5,'#f2d28a');o(tx,ty,4,0,8,2,'#c2412f');o(tx,ty,6,2,1,1,'#2b1d0e');o(tx,ty,9,2,1,1,'#2b1d0e');o(tx,ty,4,7,8,5,'#4a6fb0')}
 /* people, sorted by depth */
 const ppl=[{x:FM.x,y:FM.y,dir:FM.d,fr:FM.mv?Math.floor(FM.fr):0,pal:['#e07a3a','#f6d2a8','#5a3a24'],hat:'#e8c25a',me:1}];for(const k in FM.npc){const n=FM.npc[k];ppl.push({x:n.x,y:n.y,dir:n.d,fr:n.mv?Math.floor(n.fr):0,pal:FMNPC[k].col,nm:FMNPC[k].n,id:k,req:f.req.some(r=>r.who===k&&!r.done)})}
 ppl.sort((a,b)=>a.y-b.y);for(const p of ppl){x.save();x.translate(p.x*TS,p.y*TS);x.scale(sc*1.05,sc*1.05);fmChar(x,0,-14,p.dir,p.fr,p.pal,p.hat);x.restore();
  if(p.nm){x.font='800 11px system-ui,sans-serif';const w=x.measureText(p.nm).width+10;x.fillStyle='rgba(255,255,255,.92)';x.fillRect(p.x*TS-w/2,p.y*TS-TS*1.32,w,15);x.fillStyle='#1d1b45';x.textAlign='center';x.textBaseline='middle';x.fillText(p.nm,p.x*TS,p.y*TS-TS*1.32+8);
   if(p.req){x.fillStyle='#ffd36b';x.strokeStyle='#2b1d0e';x.lineWidth=2;x.beginPath();x.arc(p.x*TS+w/2+4,p.y*TS-TS*1.32+7,8,0,7);x.fill();x.stroke();x.fillStyle='#2b1d0e';x.font='900 11px system-ui';x.fillText('!',p.x*TS+w/2+4,p.y*TS-TS*1.32+8)}}}
 /* the tile in front of you */
 if(!FM.dlg){const [fx,fy]=fmFace();if(fx>=0&&fy>=0&&fx<FMW&&fy<FMH){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.setLineDash([5,4]);x.strokeRect(fx*TS+2,fy*TS+2,TS-4,TS-4);x.setLineDash([])}}
 /* little effects */
 FM.fx=FM.fx.filter(e=>{e.t+=1/60;if(e.t>e.life)return false;const k=e.t/e.life;x.globalAlpha=1-k;if(e.k==='drop'){x.fillStyle='#7fc8ff';x.fillRect(e.x*TS+Math.sin(e.t*20+e.s)*6,e.y*TS-TS*.6+k*TS*.6,3,5)}else if(e.k==='txt'){x.fillStyle=e.c||'#fff';x.font='900 14px system-ui,sans-serif';x.textAlign='center';x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=3;x.strokeText(e.s,e.x*TS,e.y*TS-TS*.8-k*20);x.fillText(e.s,e.x*TS,e.y*TS-TS*.8-k*20)}else{x.fillStyle=e.c;x.fillRect(e.x*TS+e.vx*k*30,e.y*TS+e.vy*k*30,4,4)}x.globalAlpha=1;return true});
 x.restore();
 /* evening light and rain */
 const h=6+f.min/60;let tint=0,col='255,140,60';if(h>=17&&h<19.5){tint=(h-17)/2.5*.22}else if(h>=19.5){tint=.22+Math.min(.23,(h-19.5)/3*.23);col='30,40,110'}if(tint){x.fillStyle=`rgba(${col},${tint})`;x.fillRect(0,0,W,H)}
 if(f.wx==='rain'){x.strokeStyle='rgba(200,225,255,.55)';x.lineWidth=1.2;for(let i=0;i<60;i++){const rx=(i*97+time*220)%W,ry=(i*53+time*620)%H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+10);x.stroke()}x.fillStyle='rgba(40,60,90,.12)';x.fillRect(0,0,W,H)}
 else if(f.wx==='cloud'){x.fillStyle='rgba(60,70,90,.08)';x.fillRect(0,0,W,H)}
 fmHintUpd()}
function fmCrop(x,o,tx,ty,c,time){const C=FMC[c.id];if(!C)return;const p=Math.min(1,c.g/C.d),ripe=c.g>=C.d,sw=Math.sin(time*2+tx)*.5;
 if(p<.25){o(tx,ty,7,9,2,3,'#6fbf4a');o(tx,ty,6,8,1,1,'#8fd46a');o(tx,ty,9,8,1,1,'#8fd46a')}
 else if(p<.6){o(tx,ty,7,6,2,6,C.top);o(tx,ty,4,7,3,2,C.top);o(tx,ty,9,6,3,2,C.top);o(tx,ty,5,5,2,1,'#8fd46a')}
 else if(!ripe){o(tx,ty,7,4,2,8,C.top);o(tx,ty,3,5,4,3,C.top);o(tx,ty,9,4,4,3,C.top);o(tx,ty,6,2,4,2,'#8fd46a')}
 else{const id=c.id;
  if(id==='daikon'||id==='kabu'||id==='ninjin'){o(tx,ty,4,1+sw,8,4,C.top);o(tx,ty,id==='kabu'?5:6,6,id==='kabu'?6:4,id==='kabu'?5:7,C.col);o(tx,ty,id==='kabu'?6:7,6,2,1,'rgba(255,255,255,.4)')}
  else if(id==='kyabetsu'){o(tx,ty,3,5,10,8,C.top);o(tx,ty,5,6,6,6,C.col);o(tx,ty,7,7,2,4,'#d4efb0')}
  else if(id==='kabocha'||id==='suika'){o(tx,ty,2,3,5,3,C.top);o(tx,ty,4,7,9,7,C.col);o(tx,ty,6,7,1,7,id==='suika'?'#1f6a2a':'#c86a1a');o(tx,ty,9,7,1,7,id==='suika'?'#1f6a2a':'#c86a1a');o(tx,ty,8,6,1,2,'#5a3a24')}
  else if(id==='toumorokoshi'){o(tx,ty,7,1,2,13,C.top);o(tx,ty,3,4,4,2,C.top);o(tx,ty,9,6,4,2,C.top);o(tx,ty,8,4,3,6,C.col);o(tx,ty,9,3,1,1,'#c9a66b')}
  else if(id==='jaga'){o(tx,ty,4,3,8,5,C.top);o(tx,ty,3,9,4,3,C.col);o(tx,ty,9,10,4,3,C.col)}
  else{o(tx,ty,7,2,2,11,C.top);o(tx,ty,3,4,4,3,C.top);o(tx,ty,9,6,4,3,C.top);const fr=id==='kyuri'||id==='nasu'?[[4,8,2,4],[10,4,2,4]]:[[4,8,3,3],[10,4,3,3],[6,11,3,3]];for(const q of fr)o(tx,ty,q[0],q[1],q[2],q[3],C.col)}
  if((time*2+tx)%3<.25)o(tx,ty,12,1,2,2,'#ffffff')}}
/* ---------- HUD ---------- */
function fmHud(){const f=fmS(),el=$('#fmclock');if(!el)return;const t=fmTimeJ(f.min),wd=FMWD[(f.day)%7],wx=FMWX[f.wx];
 el.innerHTML=`<span class="jp">${fmR(wd[0]+'['+wd[1]+']')}</span><b>${t.num}</b><span class="fmwx" title="${wx[2]} · ${wx[3]}">${wx[4]}</span><small>${f.day}日[にち]目[め]`.replace(/([一-龯]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>')+'</small>';
 const m=$('#fmmoney');if(m)m.innerHTML=`<b>${f.money.toLocaleString('en-US')}</b><span class="jp">円</span><small>Lv ${f.lv}</small>${(()=>{const se=fmSea(f),left=FMSEAD-(f.day-se.d0);return `<small class="fmgl" title="Harvest festival goal">祭 ${se.earn.toLocaleString('en-US')}/${fmSeaT(se.n).toLocaleString('en-US')} · ${left}d</small>`})()}`;const e=$('#fmen i');if(e){e.style.width=Math.max(0,f.en)+'%';e.parentNode.classList.toggle('low',f.en<25)}}
function fmFurBtn(){const w=$('#v-farm');if(w)w.classList.toggle('nofu',S.fmfur===false);const b=$('#fmfur');if(b){b.classList.toggle('on',S.fmfur!==false);b.setAttribute('aria-pressed',S.fmfur!==false)}}
function fmToast(h){const t=$('#fmtoast');if(!t)return;t.innerHTML=h;t.hidden=false;t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop');clearTimeout(FM.toastT);FM.toastT=setTimeout(()=>{t.hidden=true},3200)}
function fmFx(k,tx,ty,o){if(k==='txt'){FM.fx.push({k,x:tx+.5,y:ty+.5,t:0,life:1.1,s:o.s,c:o.c});return}for(let i=0;i<(o&&o.n||8);i++)FM.fx.push({k,x:tx+.5,y:ty+.5,t:0,life:.6+Math.random()*.3,s:Math.random()*6,c:o&&o.c||'#7fc8ff',vx:Math.random()-.5,vy:Math.random()-.8})}
function fmWhat(tx,ty){const f=fmS();if(tx<0||ty<0||tx>=FMW||ty>=FMH)return null;for(const k in FM.npc){const n=FM.npc[k];if(Math.floor(n.x)===tx&&Math.abs(n.y-(ty+.6))<.9)return{k:'npc',id:k}}
 const t=FM.map[ty][tx],key=tx+','+ty;if(t==='D')return{k:'home'};if(t==='d')return{k:'shop'};if(t==='B')return{k:'ship'};if(t==='C')return{k:'comp'};if(t==='W'||t==='w')return{k:'well',pond:t==='w'};if(t==='N')return{k:'board'};if(t==='e')return{k:'door2'};if(t==='O')return{k:'shrine'};
 if(f.weeds.includes(key))return{k:'weed',key};if(f.scare.includes(key))return{k:'scare',key};if(t==='F'||f.tiles[key])return{k:'soil',key,s:f.tiles[key]};return{k:'ground',t}}
function fmHintUpd(){const el=$('#fmhint');if(!el||FM.dlg){if(el){el.hidden=true;FM.hintS=null}return}const [tx,ty]=fmFace(),w=fmWhat(tx,ty),f=fmS();let h='';
 if(!w)h='';else if(w.k==='npc')h=`${FMNPC[w.id].n}と 話[はな]す · Nói chuyện · Talk`;else if(w.k==='home')h='家[いえ] · Nhà · Home: ねる / テレビ';else if(w.k==='shop')h='店[みせ] · Cửa hàng · Shop';else if(w.k==='ship')h='出荷箱[しゅっかばこ] · Thùng bán · Shipping box';else if(w.k==='comp')h='たいひばこ · Thùng ủ phân · Compost bin';else if(w.k==='well')h=w.pond?'池[いけ] · Ao · Pond: 水[みず]を くむ':'井戸[いど] · Giếng · Well: 水[みず]を くむ';else if(w.k==='board')h='掲示板[けいじばん] · Bảng tin · Notice board';else if(w.k==='door2')h='よその 家[いえ] · Nhà hàng xóm · A neighbour\'s house';else if(w.k==='shrine')h='神社[じんじゃ] · Đền · Shrine';else if(w.k==='weed')h='草[くさ] · Cỏ dại · Weed: て で ぬく';
 else if(w.k==='soil'){const s=w.s;if(!s)h='畑[はたけ] · Ruộng · Field: くわ で 耕[たがや]す';else if(!s.c)h=`耕[たがや]した 土[つち] · Đất đã cuốc · Tilled soil: たね を まく`;else{const C=FMC[s.c.id];h=s.c.g>=C.d?`${C.k}: 収穫[しゅうかく]できます · Thu hoạch được · Ready to harvest`:`${C.k} ${Math.min(C.d,Math.floor(s.c.g))}/${C.d}日[にち]${s.w||f.wx==='rain'?' · 💧':' · 水[みず]が ほしい'}`}}
 if(FM.hintS===h&&el.hidden===!h)return;FM.hintS=h;el.innerHTML=h?fmR(h):'';el.hidden=!h}
/* ---------- villagers ---------- */
function fmNpcInit(){for(const k in FMNPC)if(!FM.npc[k]){const h=FMNPC[k].home;FM.npc[k]={x:h[0]+.5,y:h[1]+.6,d:'d',t:Math.random()*3,mv:0,fr:0,tx:null}}}
function fmNpcStep(dt){for(const k in FM.npc){const n=FM.npc[k],N=FMNPC[k];if(!N.wander)continue;n.t-=dt;
 if(n.t<=0&&!n.tx){n.t=2+Math.random()*4;const h=N.home;const tx=h[0]+.5+Math.round((Math.random()*2-1)*N.wander),ty=h[1]+.6+Math.round((Math.random()*2-1)*Math.min(1,N.wander));if(!fmHitN(tx,ty,k))n.tx=[tx,ty]}
 if(n.tx){const dx=n.tx[0]-n.x,dy=n.tx[1]-n.y,m=Math.hypot(dx,dy);if(m<.05){n.tx=null;n.mv=0;continue}const sp=Math.min(m,1.6*dt);const nx=n.x+dx/m*sp,ny=n.y+dy/m*sp;if(fmHitN(nx,ny,k)){n.tx=null;n.mv=0;continue}n.x=nx;n.y=ny;n.mv=1;n.fr+=dt*7;n.d=Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d')}}}
function fmHitN(x,y,me){const tx=Math.floor(x),ty=Math.floor(y);if(tx<0||ty<0||tx>=FMW||ty>=FMH||FM.solid[ty][tx])return true;if(Math.abs(FM.x-x)<.6&&Math.abs(FM.y-y)<.5)return true;const f=fmS();if(f.tiles[tx+','+ty]&&f.tiles[tx+','+ty].c)return true;return false}
/* ---------- dialogs ---------- */
function fmDlg(h){const d=$('#fmdlg');if(!d)return;FM.dlg=true;FM.joy=null;FM.keys={};d.innerHTML=`<div class="fmdin">${h}</div>`;d.hidden=false;const b=d.querySelector('[data-fmnext],[data-fmo]');if(b)try{b.focus({preventScroll:true})}catch(e){}}
function fmClose(){const d=$('#fmdlg');if(d){d.hidden=true;d.innerHTML=''}FM.dlg=false;FM.last=0;fmHud();fmTools();fmSave()}
function fmLine(l,who){const tr=S.fmtr!==false;return `<div class="fml">${who?`<b class="fmwho">${fmR(who)}</b>`:''}<p class="jp fmjp">${fmR(l[0])}<button type="button" class="fmsp" data-fmsay="${esc(fmRd(l[0]))}" aria-label="Nghe · Listen">🔊</button></p>${l[1]?`<p class="fmtr"${tr?'':' hidden'}>${esc(l[1])}${l[2]?`<span lang="vi"> · ${esc(l[2])}</span>`:''}</p>`:''}</div>`}
function fmTalk(lines,who,done){let i=0;const show=()=>{const l=lines[i];fmDlg(`${fmLine(l,who)}<div class="fmbtns"><button type="button" class="fmb tr" data-fmtr>Dịch · Translate</button><button type="button" class="fmb pri" data-fmnext>${i<lines.length-1?'次[つぎ] ▶':'OK'}</button></div>`.replace('次[つぎ]','<ruby>次<rt>つぎ</rt></ruby>'));try{say(fmRd(l[0]))}catch(e){}
  $('#fmdlg [data-fmnext]').onclick=()=>{i++;if(i<lines.length)show();else{fmClose();if(done)done()}}};show()}
/* a question: q = {lab, pr (html), opts:[text], a:index, fb, say} */
function fmAsk(q,cb){const opts=q.opts;fmDlg(`<div class="fmq"><small>${q.lab}</small>${q.pr?`<div class="fmqpr jp">${q.pr}</div>`:''}<div class="fmopts">${opts.map((o,i)=>`<button type="button" class="fmo${q.jo?' jp':''}" data-fmo="${i}"><i>${i+1}</i>${o}</button>`).join('')}</div><div class="fmfb" id="fmfb" hidden></div></div>`);if(q.say)try{say(q.say)}catch(e){}
 $$('#fmdlg [data-fmo]').forEach(b=>b.onclick=()=>{const i=+b.dataset.fmo,ok=i===q.a;$$('#fmdlg [data-fmo]').forEach(x=>{x.disabled=true;const j=+x.dataset.fmo;if(j===q.a)x.classList.add('ok');else if(j===i)x.classList.add('no')});const f=fmS();if(ok)f.stats.ok++;else f.stats.no++;
  if(S.gsnd!==false)beep(ok?880:260,.1,ok?'sine':'triangle',.04,ok?1.4:.8);if(ok)gSayOk(q.jo?q.opts[q.a]:q.say,250);const fb=$('#fmfb');fb.hidden=false;fb.className='fmfb '+(ok?'ok':'no');fb.innerHTML=`<p>${ok?'正解[せいかい]！ · Đúng rồi! · Right!':'ざんねん · Chưa đúng · Not quite.'}</p>${q.fb?`<p class="fbx">${q.fb}</p>`:''}<button type="button" class="fmb pri" data-fmnext>OK</button>`.replace('正解[せいかい]','<ruby>正解<rt>せいかい</rt></ruby>');
  fb.querySelector('[data-fmnext]').onclick=()=>{fmClose();cb(ok)};try{fb.querySelector('[data-fmnext]').focus({preventScroll:true})}catch(e){}})}
/* ---------- the action button ---------- */
function fmAct(){if(FM.dlg)return;const f=fmS(),[tx,ty]=fmFace(),w=fmWhat(tx,ty);if(!w)return;const key=tx+','+ty;
 if(w.k==='npc')return fmNpcTalk(w.id);if(w.k==='home')return fmHome();if(w.k==='shop')return fmShop();if(w.k==='ship')return fmShip();if(w.k==='comp')return fmComp();if(w.k==='board')return fmBoard();
 if(w.k==='well'){f.can.w=f.can.max;fmTools();fmFx('drop',tx,ty,{n:10});fmToast(fmR('じょうろに 水[みず]を 入[い]れました。')+'<small>Đã đổ đầy bình tưới · You filled the watering can.</small>');try{say('じょうろに みずを いれました')}catch(e){}return}
 if(w.k==='door2')return fmTalk([['だれも いません。','Nobody is home.','Không có ai ở nhà.']]);if(w.k==='shrine')return fmTalk([['手[て]を あわせました。いい 一日[いちにち]に なりますように。','You put your hands together. May it be a good day.','Bạn chắp tay. Mong một ngày tốt lành.']]);
 if(w.k==='weed'){if(f.tool!=='hand'&&f.tool!=='hoe')return fmToast(fmR('草[くさ]は て で ぬきます。')+'<small>Nhổ cỏ bằng tay (phím 4) · Pull weeds with your hand (key 4).</small>');if(!fmTire(1))return;f.weeds=f.weeds.filter(k=>k!==key);f.inv.grass++;fmFx('leaf',tx,ty,{c:'#5fae4c'});fmToast(fmR('草[くさ]を ぬきました。')+`<small>Đã nhổ cỏ, mang tới thùng ủ phân · Weed pulled. Take it to the compost bin. (${f.inv.grass})</small>`);fmSave();return}
 if(w.k==='scare'){if(f.tool==='hand'){f.scare=f.scare.filter(k=>k!==key);f.inv.scare++;fmTools();fmToast('かかしを とりました · Bạn nhổ bù nhìn lên · You picked up the scarecrow.');fmSave()}return}
 if(w.k==='soil'){const s=w.s;
  if(f.tool==='hoe'){if(s&&s.c)return fmToast('もう 植[う]えて あります · Đã trồng rồi · Something is planted here.'.replace('植[う]','<ruby>植<rt>う</rt></ruby>'));if(s)return fmToast(fmR('もう 耕[たがや]して あります。')+'<small>Đất đã cuốc rồi, giờ gieo hạt (phím 3) · Already tilled. Now sow seeds (key 3).</small>');if(!fmTire(2))return;f.tiles[key]={t:1,w:0,f:0};fmFx('dirt',tx,ty,{c:'#9a6c44'});if(S.gsnd!==false)beep(180,.06,'square',.03,.8);fmSave();return}
  if(f.tool==='seed'){if(!s)return fmToast(fmR('まず くわで 耕[たがや]しましょう。')+'<small>Cuốc đất trước (phím 1) · Dig with the hoe first (key 1).</small>');if(s.c)return;const id=f.seed,n=f.inv.seed[id]||0;if(!n){fmSeedPick();return}fmPlant(tx,ty,id);return}
  if(f.tool==='can'){if(!s)return fmToast('ここは まだ 耕[たがや]して いません · Chưa cuốc đất · Not tilled yet.'.replace('耕[たがや]','<ruby>耕<rt>たがや</rt></ruby>'));if(f.wx==='rain')return fmToast(fmR('雨[あめ]です。水[みず]やりは いりません。')+'<small>Trời mưa, không cần tưới · It is raining, no need to water.</small>');if(s.w)return fmToast(fmR('もう 水[みず]を あげました。')+'<small>Đã tưới hôm nay · Already watered today.</small>');if(f.can.w<=0)return fmToast(fmR('じょうろが からです。井戸[いど]へ 行[い]きましょう。')+'<small>Bình hết nước, ra giếng hoặc ao · The can is empty. Go to the well or the pond.</small>');
   if(!s.c){if(!fmTire(1))return;f.can.w--;s.w=1;fmFx('drop',tx,ty,{});fmTools();fmSave();return}
   fmWater(tx,ty,s);return}
  if(f.tool==='hand'){if(s&&s.c){const C=FMC[s.c.id];if(s.c.g>=C.d)return fmHarvest(tx,ty,s);return fmToast(`${C.k}: まだです · Chưa chín · Not ready yet (${Math.floor(s.c.g)}/${C.d})`)}return}
  if(f.tool==='item'){if(f.itm==='scare'){if(!f.inv.scare)return fmToast('かかしが ありません · Không có bù nhìn · No scarecrow. Buy one at the shop.');if(s&&s.c)return fmToast('ここには 立[た]てられません · Không đặt ở đây được · Not here.'.replace('立[た]','<ruby>立<rt>た</rt></ruby>'));f.inv.scare--;delete f.tiles[key];f.scare.push(key);fmTools();fmToast(fmR('かかしを 立[た]てました。')+'<small>Bù nhìn bảo vệ ruộng quanh nó khỏi quạ · The scarecrow keeps crows away from nearby crops.</small>');fmSave();return}
   if(!s)return fmToast('まず 耕[たがや]しましょう · Cuốc đất trước · Till the soil first.'.replace('耕[たがや]','<ruby>耕<rt>たがや</rt></ruby>'));if(s.f)return fmToast('もう 肥料[ひりょう]を まきました · Đã bón phân · Already fertilized.'.replace('肥料[ひりょう]','<ruby>肥料<rt>ひりょう</rt></ruby>'));if(!f.inv.fert)return fmToast(fmR('肥料[ひりょう]が ありません。')+'<small>Bỏ 3 bó cỏ vào thùng ủ phân để có phân bón · Put 3 weeds in the compost bin to make fertilizer.</small>');f.inv.fert--;s.f=1;fmTools();fmFx('dirt',tx,ty,{c:'#e8e0c8'});fmToast(fmR('肥料[ひりょう]を まきました。')+'<small>Cây lớn nhanh hơn 50% · This crop grows 50% faster.</small>');fmSave();return}}
 if(w.k==='ground'&&f.tool==='hoe')fmToast(fmR('畑[はたけ]の 中[なか]で 耕[たがや]しましょう。')+'<small>Chỉ cuốc được trong ruộng có rào · You can only dig inside the fenced field.</small>')}
function fmTire(n){const f=fmS();if(f.en<n){fmTalk([['つかれました。もう 休[やす]みましょう。','You are tired. Time to rest.','Bạn mệt rồi. Nghỉ thôi.']]);return false}f.en-=n;fmHud();return true}
/* words for crops come from the lessons you have reached */
function fmWordPick(){const f=fmS(),t=topL(),used=new Set(Object.values(f.tiles).filter(s=>s.c).map(s=>s.c.wk));for(let k=0;k<20;k++){const n=Math.max(1,t-Math.floor(Math.random()*Math.min(t,4)));const ws=(vocab[n]||[]).filter(okWord);if(!ws.length)continue;const w=ws[Math.floor(Math.random()*ws.length)];const key=n+':'+w.k;if(!used.has(key))return key}const ws=vocab[1].filter(okWord);return '1:'+ws[0].k}
function fmWord(wk){const i=wk.indexOf(':'),n=+wk.slice(0,i),k=wk.slice(i+1);const w=(vocab[n]||[]).find(x=>x.k===k);return w?{n,w}:null}
function fmPlant(tx,ty,id){const f=fmS(),C=FMC[id],wk=fmWordPick(),W=fmWord(wk);if(!fmTire(1))return;f.inv.seed[id]--;f.tiles[tx+','+ty].c={id,g:0,wk,q:1,day:f.day};fmTools();fmFx('dirt',tx,ty,{c:'#6b4a2e'});
 fmToast(`${fmR(`${C.k}の たねを まきました。`)}${W?`<small>Hạt này mang từ · This seed carries the word <b class="jp">${esc(W.w.j||boardK(W.w))}</b>. Tưới nước là ôn từ · Watering it reviews the word.</small>`:''}`);fmSave()}
function fmWater(tx,ty,s){const f=fmS(),W=fmWord(s.c.wk);if(!W){if(!fmTire(1))return;f.can.w--;s.w=1;fmFx('drop',tx,ty,{});fmTools();fmSave();return}
 const w=W.w,q=vq(w,sesPool(W.n)),opts=q.opts,a=opts.indexOf(q.a);
 fmAsk({lab:`${FMC[s.c.id].k} ${fmR('に 水[みず]を あげる')} · Tưới cây · Water it: ${esc(q.lab)}`,pr:q.jo?esc(q.pr):`<b>${esc(q.pr)}</b>${q.sub?`<small>${esc(q.sub)}</small>`:''}`,opts:opts.map(esc),a,jo:q.jo,say:q.say,fb:`${esc(q.fb)}${w.v?` <span lang="vi">${esc(w.v)}</span>`:''}`},ok=>{
  if(!fmTire(1))return;f.can.w--;s.w=1;s.c.q=Math.max(0,Math.min(3,s.c.q+(ok?.34:-.5)));if(!ok){try{S.gd&&gdPlant&&gdPlant(W.n,w)}catch(e){}}fmFx('drop',tx,ty,{n:12});fmFx('txt',tx,ty,{s:ok?'+★':'💧',c:ok?'#ffd36b':'#bfe3ff'});fmTools();f.xp+=ok?2:1;fmLv();fmSave()})}
function fmHarvest(tx,ty,s){const f=fmS(),C=FMC[s.c.id],ids=Object.keys(FMC).filter(k=>k!==s.c.id);const others=shuffle(ids).slice(0,2).map(k=>FMC[k].k);const opts=shuffle([C.k,...others]);
 fmAsk({lab:fmR('これは 何[なん]ですか。')+' · Đây là gì? · What is this?',pr:`<span class="fmcropic" style="--cc:${C.col}"></span>`,opts:opts.map(esc),a:opts.indexOf(C.k),jo:1,say:'これは なんですか',fb:`${esc(C.k)} = ${esc(C.e)}<span lang="vi"> · ${esc(C.v)}</span>`},ok=>{
  const n=1+(s.c.q>=2.4?1:0),q=Math.round(Math.max(0,Math.min(3,s.c.q+(ok?.5:0))));f.inv.crop[s.c.id]=(f.inv.crop[s.c.id]||0)+n;f.inv.cq=f.inv.cq||{};f.inv.cq[s.c.id]=Math.max(f.inv.cq[s.c.id]||0,q);f.stats.harv+=n;
  const W=fmWord(s.c.wk);if(W){if(!f.words.includes(s.c.wk))f.words.push(s.c.wk);try{if(S.gd&&gdPlant)gdPlant(W.n,W.w)}catch(e){}}
  if(C.rg){s.c.g=C.d-C.rg;s.c.q=1}else{delete s.c;s.f=0}s.w=0;f.xp+=ok?6:3;fmLv();fmFx('leaf',tx,ty,{c:C.col,n:12});fmFx('txt',tx,ty,{s:`${C.k} ×${n}`,c:'#fff'});
  fmToast(`${fmR(`${C.k}を ${n}${C.c}[${fmCnt(n,C.c)}] 収穫[しゅうかく]しました！`)}<small>Thu hoạch ${n} ${esc(C.v)}${W?`. Từ <b class="jp">${esc(W.w.j||boardK(W.w))}</b> đã vào Vườn chữ · The word went into your Word Garden`:''}.</small>`);try{say(`${C.k}を ${fmCnt(n,C.c)} しゅうかくしました`)}catch(e){}fmSave()})}
function fmLv(){const f=fmS(),need=f.lv*40;if(f.xp>=need){f.xp-=need;f.lv++;const nw=Object.values(FMC).filter(c=>c.lv===f.lv).map(c=>c.k);fmToast(`<b>${fmR('レベルアップ！')} Lv ${f.lv}</b>${nw.length?`<small>${fmR('新[あたら]しい たねが 買[か]えます')}: ${esc(nw.join('、'))}</small>`:''}`);if(S.gsnd!==false)beep(990,.18,'triangle',.05,1.5)}fmHud()}
/* ---------- places ---------- */
function fmHome(){fmDlg(`${fmLine(['家[いえ]に 帰[かえ]りました。','You are home.','Bạn đã về nhà.'],'')}<div class="fmbtns col"><button type="button" class="fmb pri" data-fmh="sleep">${fmR('ねる')} · Đi ngủ · Sleep</button><button type="button" class="fmb" data-fmh="tv">${fmR('テレビを 見[み]る')} · Xem dự báo · Weather forecast</button><button type="button" class="fmb" data-fmx>${fmR('出[で]る')} · Ra ngoài · Go out</button></div>`);
 $('#fmdlg [data-fmx]').onclick=fmClose;$('#fmdlg [data-fmh="tv"]').onclick=()=>{const f=fmS(),w=FMWX[f.wxT];fmTalk([[`あしたの 天気[てんき]は ${w[0]}です。`,`Tomorrow will be ${w[2]}.`,`Ngày mai ${w[3]}.`],...(f.wxT==='rain'?[['雨[あめ]の 日[ひ]は 水[みず]やりが いりません。','On rainy days you do not need to water.','Ngày mưa không cần tưới.']]:[])],'テレビ')};
 $('#fmdlg [data-fmh="sleep"]').onclick=()=>{fmClose();fmSleep(false)}}
const FMSEAD=14;function fmSea(f){if(!f.sea||typeof f.sea!=='object')f.sea={n:1,d0:f.day,earn:0};return f.sea}
function fmSeaT(n){return 1500+1000*(n-1)}
function fmFestDlg(R,next){const W=R.won,yen=x=>x.toLocaleString('en-US');fmDlg(`<div class="fmfest${W?' win':''}"><p class="fmfh jp">${fmR(W?'収穫祭[しゅうかくさい] 優勝[ゆうしょう]！':'収穫祭[しゅうかくさい]が おわりました')}</p><p class="fmfe">${W?`You won harvest festival ${R.n}! · Bạn đã thắng lễ hội thu hoạch lần ${R.n}!`:'Not this time. · Lần này chưa đủ.'}</p>${W?`<span class="gstars" aria-label="${R.st} of 3 stars">${[0,1,2].map(i=>i<R.st?'★':'<i>★</i>').join('')}</span>`:''}<div class="fmfbar"><i style="width:${Math.min(100,Math.round(R.earn/R.T*100))}%"></i></div><p class="fmfn"><b>${yen(R.earn)}</b> / ${yen(R.T)}円 earned · đã kiếm</p>${W?`<p>Prize · Phần thưởng: <b>+${yen(R.prize)}円</b></p><p>Next festival: earn ${yen(fmSeaT(R.n+1))}円 in ${FMSEAD} days. · Lễ hội sau: kiếm ${yen(fmSeaT(R.n+1))} yên trong ${FMSEAD} ngày.</p>`:`<p>The next festival starts today with the same goal. · Lễ hội mới bắt đầu hôm nay với cùng mục tiêu.</p>`}<div class="fmbtns"><button type="button" class="fmb pri" data-fmfest>OK</button></div></div>`);const b=document.querySelector('#fmdlg [data-fmfest]');if(b)b.onclick=e=>{e.stopPropagation();fmClose();next&&next()}}
function fmSleep(late){const f=fmS();const sold=[];let money=0;const sh=f.ship||{};for(const id in sh){const n=sh[id],C=FMC[id];if(!n||!C)continue;const q=(f.shipq&&f.shipq[id])||0;const p=Math.round(C.s*(1+.25*q))*n;money+=p;sold.push([id,n,p])}f.ship={};f.shipq={};f.money+=money;fmSea(f).earn+=money;
 /* growth */
 const wet=f.wx==='rain';for(const key in f.tiles){const s=f.tiles[key];if(s.c&&(s.w||wet))s.c.g+=s.f?1.5:1;else if(s.c&&!s.w&&!wet)s.c.q=Math.max(0,s.c.q-.25);s.w=0;if(!s.c&&!s.f&&Math.random()<.08)delete f.tiles[key]}
 /* crows */
 let crow=null;if(f.day>=4&&Math.random()<.3){const cand=Object.keys(f.tiles).filter(k=>{const s=f.tiles[k];if(!s.c)return false;const [x,y]=k.split(',').map(Number);return!f.scare.some(q=>{const [a,b]=q.split(',').map(Number);return Math.abs(a-x)<=4&&Math.abs(b-y)<=4})});if(cand.length){const k=cand[Math.floor(Math.random()*cand.length)];crow=FMC[f.tiles[k].c.id];delete f.tiles[k].c}}
 /* compost, weeds, weather, requests */
 if(f.comp.n>=3){const m=Math.floor(f.comp.n/3);f.inv.fert+=m;f.comp.n-=m*3;f.comp.made=m}else f.comp.made=0;
 for(let i=0;i<3&&f.weeds.length<12;i++){const x=3+Math.floor(Math.random()*15),y=9+Math.floor(Math.random()*14),k=x+','+y;if(!f.tiles[k]&&!f.weeds.includes(k)&&!f.scare.includes(k))f.weeds.push(k)}
 f.wx=f.wxT;const r=Math.random();f.wxT=r<.55?'sun':r<.8?'cloud':'rain';
 f.req=f.req.filter(q=>!q.done&&f.day-q.day<3);fmNewReq();
 let fest=null;{const se=fmSea(f);if(f.day-se.d0+1>=FMSEAD){const T=fmSeaT(se.n),won=se.earn>=T,st=se.earn>=T*1.6?3:se.earn>=T*1.25?2:1,prize=won?300+200*se.n:0;fest={n:se.n,earn:se.earn,T,won,st,prize};if(won){f.money+=prize;f.fest=(f.fest||0)+1}f.sea={n:won?se.n+1:se.n,d0:f.day+1,earn:0}}}
 f.day++;f.min=0;f.en=late?60:100;f.last={sold,money,crow,late,fert:f.comp.made,fest};FM.x=5.5;FM.y=6.6;FM.d='d';fmSave();fmHud();fmTools();fmMorningMsg(true)}
function fmMorningMsg(full){const f=fmS(),wd=FMWD[f.day%7],w=FMWX[f.wx],L=f.last||{};if(full&&L.fest&&!L.festSeen){L.festSeen=1;fmSave();fmFestDlg(L.fest,()=>fmMorningMsg(true));return}const lines=[[`おはようございます！ 今日[きょう]は ${wd[0]}[${wd[1]}]です。`.replace(/(曜日)\[[^\]]+\]/,'$1').replace(wd[0],wd[0].replace(/(.)曜日/,`$1[${wd[1].replace(/ようび$/,'')}]曜日[ようび]`)),`Good morning! Today is ${wd[2]}.`,`Chào buổi sáng! Hôm nay là ${wd[3]}.`],[`天気[てんき]は ${w[0]}です。`,`The weather is ${w[2]}.`,`Thời tiết: ${w[3]}.`]];
 if(!full){fmToast(`${fmR(lines[0][0])}<small>${esc(lines[0][1])} · ${esc(lines[0][2])}</small>`);return}
 if(L.late)lines.unshift(['つかれて ねて しまいました。','You were so tired you fell asleep outside.','Bạn mệt quá nên ngủ quên ngoài trời.']);
 for(const [id,n,p] of L.sold||[]){const C=FMC[id];lines.push([`${C.k}を ${n}${C.c}[${fmCnt(n,C.c)}] 売[う]りました。${p}円[えん]です。`,`You sold ${n} ${fmPlu(C.e,n)}: ${p} yen.`,`Bạn đã bán ${n} ${C.v}: ${p} yên.`])}
 if(L.crow)lines.push([`からすが ${L.crow.k}を 食[た]べました！`,`A crow ate a ${L.crow.e}! A scarecrow keeps crows away.`,`Con quạ đã ăn ${L.crow.v}! Bù nhìn giữ quạ tránh xa.`]);
 {const se=fmSea(f),left=FMSEAD-(f.day-se.d0),T=fmSeaT(se.n).toLocaleString('en-US');if(f.day===se.d0)lines.push([`収穫祭[しゅうかくさい]まで ${FMSEAD}日[にち]です。`,`The harvest festival is in ${FMSEAD} days. Earn ${T} yen by then to win.`,`Còn ${FMSEAD} ngày đến lễ hội thu hoạch. Kiếm đủ ${T} yên để thắng.`]);else if(left<=3)lines.push([`収穫祭[しゅうかくさい]まで あと ${left}日[にち]です。`,`${left} day${left>1?'s':''} left until the festival. You have earned ${se.earn.toLocaleString('en-US')} of ${T} yen.`,`Còn ${left} ngày đến lễ hội. Bạn đã kiếm ${se.earn.toLocaleString('en-US')} / ${T} yên.`])}
 if(L.fert)lines.push([`肥料[ひりょう]が できました。`,`Your compost made ${L.fert} fertilizer.`,`Thùng ủ đã làm ra ${L.fert} phân bón.`]);
 if(f.req.some(q=>q.day===f.day))lines.push(['掲示板[けいじばん]に 新[あたら]しい おねがいが あります。','There is a new request on the notice board.','Có lời nhờ mới trên bảng tin.']);
 fmTalk(lines,'')}
function fmNewReq(){const f=fmS();if(f.req.filter(q=>!q.done).length>=2)return;const ids=Object.keys(FMC).filter(k=>FMC[k].lv<=Math.max(1,f.lv));const who=shuffle(['kenta','hana','takeda','ume'].filter(k=>!f.req.some(q=>q.who===k&&!q.done)))[0];if(!who)return;const id=who==='kenta'&&Math.random()<.5?'ninjin':ids[Math.floor(Math.random()*ids.length)];const n=1+Math.floor(Math.random()*Math.min(5,1+f.lv));f.req.push({who,id,n,day:f.day+1,done:0})}
function fmReqLine(q){const C=FMC[q.id];return[`${C.k}を ${q.n}${C.c}[${fmCnt(q.n,C.c)}] ください。`,`Please bring me ${q.n} ${fmPlu(C.e,q.n)}.`,`Cho tôi ${q.n} ${C.v} nhé.`]}
function fmBoard(){const f=fmS(),open=f.req.filter(q=>!q.done);if(!open.length)return fmTalk([['今日[きょう]は おねがいが ありません。','No requests today.','Hôm nay không có lời nhờ nào.']],'掲示板[けいじばん]');
 fmDlg(`<div class="fml"><b class="fmwho">${fmR('掲示板[けいじばん]')} · Bảng tin · Notice board</b>${open.map(q=>{const l=fmReqLine(q);return `<div class="fmreq"><b>${fmR(FMNPC[q.who].n)}</b><p class="jp fmjp">${fmR(l[0])}<button type="button" class="fmsp" data-fmsay="${esc(fmRd(l[0]))}" aria-label="Nghe · Listen">🔊</button></p><p class="fmtr">${esc(l[1])}<span lang="vi"> · ${esc(l[2])}</span></p></div>`}).join('')}<p class="fmnote"><b>${fmR('数[かぞ]え方[かた]')}</b> 本 = ${esc(FMCNTX['本'])}. 個 = ${esc(FMCNTX['個'])}.</p></div><div class="fmbtns"><button type="button" class="fmb pri" data-fmx data-fmnext>OK</button></div>`);$('#fmdlg [data-fmx]').onclick=fmClose}
function fmNpcTalk(id){const f=fmS(),N=FMNPC[id],q=f.req.find(r=>r.who===id&&!r.done);
 if(q&&q.day<=f.day){const C=FMC[q.id],have=f.inv.crop[q.id]||0;const l=fmReqLine(q);
  if(have<q.n)return fmTalk([l,have?[`今[いま] ${have}${C.c}[${fmCnt(have,C.c)}] あります。もっと とって きて ください。`,`You have ${have} now. Please bring more.`,`Bạn đang có ${have}. Hãy mang thêm nhé.`]:[`${C.k}は まだ ありませんね。`,`You do not have any ${fmPlu(C.e,2)} yet.`,`Bạn chưa có ${C.v} nào.`]],N.n);
  const right=fmCnt(q.n,C.c),wrong=[...new Set([right.replace('っぽん','ほん').replace('ぼん','ほん').replace('っこ','こ'),right.replace('ほん','ぼん').replace('こ','っこ'),fmCnt(q.n%10+1,C.c),fmCnt(Math.max(1,q.n-1),C.c)])].filter(x=>x!==right).slice(0,2);const opts=shuffle([right,...wrong]);
  return fmTalk([l],N.n,()=>fmAsk({lab:`「${q.n}${C.c}」は どう 読[よ]みますか · Đọc thế nào? · How do you read it?`.replace('読[よ]','<ruby>読<rt>よ</rt></ruby>'),pr:`<b>${q.n}${C.c}</b><small>${esc(FMCNTX[C.c])}</small>`,opts:opts.map(esc),a:opts.indexOf(right),jo:1,fb:`${q.n}${C.c} = ${right}`},ok=>{
   f.inv.crop[q.id]-=q.n;q.done=1;const pay=Math.round(C.s*q.n*(ok?1.6:1.3));f.money+=pay;fmSea(f).earn+=pay;f.fr[id]=(f.fr[id]||0)+1;f.xp+=8;fmLv();fmTalk([['ありがとう！ これは お礼[れい]です。','Thank you! This is a thank-you gift.','Cảm ơn nhé! Đây là quà cảm ơn.'],[`${pay}円[えん]を もらいました。`,`You received ${pay} yen.`,`Bạn nhận được ${pay} yên.`]],N.n);fmHud();fmSave()}))}
 const i=(f.fr[id]||0)+f.day;const rain=f.wx==='rain'?[['雨[あめ]ですね。かさを 持[も]って いますか。','It\'s raining. Do you have an umbrella?','Trời mưa nhỉ. Bạn có ô không?']]:[];const ln=[...N.talk,...rain];fmTalk([ln[i%ln.length]],N.n+(N.role?` · ${N.role}`:''))}
function fmShop(){const f=fmS(),lvC=ownAll()?99:f.lv;const list=Object.keys(FMC).filter(k=>FMC[k].lv<=lvC);
 fmDlg(`${fmLine(['いらっしゃいませ！ たねは いかがですか。','Welcome! Would you like some seeds?','Xin mời! Bạn mua hạt giống không?'],'ウメさん')}<div class="fmshop">${list.map(k=>{const C=FMC[k];return `<button type="button" class="fmsi" data-fmbuy="${k}"><span class="fmcropic sm" style="--cc:${C.col}"></span><b class="jp">${esc(C.k)}</b><small>${esc(C.e)} · ${esc(C.v)} · ${C.d}${fmR('日[にち]')}${C.rg?' · ♻':''}</small><em>5つ ${C.b*5}円</em></button>`}).join('')}
 <button type="button" class="fmsi" data-fmbuy="scare"><span class="fmcropic sm" style="--cc:#c2412f"></span><b class="jp">かかし</b><small>scarecrow · bù nhìn</small><em>300円</em></button><button type="button" class="fmsi" data-fmbuy="can"${f.can.max>=40?' disabled':''}><span class="fmcropic sm" style="--cc:#4fa3d9"></span><b class="jp">大[おお]きい じょうろ</b><small>big watering can · bình tưới lớn (40)</small><em>800円</em></button></div>
 <p class="fmnote">${fmR('所持金[しょじきん]')}: <b>${f.money}円</b> · Số tiền · Money. ${Object.values(FMC).some(c=>c.lv>lvC)?'Lên cấp để mua thêm hạt · Level up for more seeds.':''}</p><div class="fmbtns"><button type="button" class="fmb" data-fmx>${fmR('出[で]る')} · Ra · Leave</button></div>`.replace('大[おお]きい','<ruby>大<rt>おお</rt></ruby>きい'));
 $('#fmdlg [data-fmx]').onclick=fmClose;$$('#fmdlg [data-fmbuy]').forEach(b=>b.onclick=()=>fmBuy(b.dataset.fmbuy))}
function fmBuy(id){const f=fmS();const C=FMC[id],price=C?C.b*5:id==='scare'?300:800,name=C?C.k+'の たね':id==='scare'?'かかし':'大[おお]きい じょうろ',qty=C?5:1;
 if(f.money<price)return fmTalk([[`${price}円[えん]です。お金[かね]が たりません。`,`That is ${price} yen. You do not have enough money.`,`Giá ${price} yên. Bạn không đủ tiền.`]],'ウメさん',fmShop);
 const kinds=[()=>{const right=`${name}を ください。`,w1=`${name}が ください。`,w2=`${name}に ください。`;const opts=shuffle([right,w1,w2]);return{lab:'Nói thế nào để mua? · How do you ask for it?',opts:opts.map(o=>fmR(o)),a:opts.indexOf(right),jo:1,fb:`${fmR(right)} · "Please give me ${C?'the '+C.e+' seeds':id==='scare'?'the scarecrow':'the big watering can'}." Dùng を với ください · Use を before ください.`}},
  ()=>{const right=jpNum(price)+'えん',alt=[...new Set([right.replace('びゃく','ひゃく').replace('ぴゃく','ひゃく').replace('ぜん','せん').replace('っせん','ちせん').replace('ろっ','ろく').replace('はっ','はち'),jpNum(price+100)+'えん',jpNum(price+200)+'えん'])].filter(x=>x!==right);const opts=shuffle([right,...alt.slice(0,2)]);return{lab:`「${price}円」は いくらですか · Đọc giá thế nào? · How do you say this price?`,pr:`<b>${price}円</b>`,opts:opts.map(esc),a:opts.indexOf(right),jo:1,say:'',fb:`${price}円 = ${right}`}}];
 const q=kinds[(f.stats.ok+f.stats.no)%2]();
 fmAsk(q,ok=>{if(!ok)return fmTalk([['もう 一度[いちど] どうぞ。','Please try once more.','Thử lại lần nữa nhé.']],'ウメさん',()=>fmBuy(id));f.money-=price;if(C){f.inv.seed[id]=(f.inv.seed[id]||0)+qty;f.seed=id}else if(id==='scare'){f.inv.scare++;f.itm='scare'}else{f.can.max=40;f.can.w=40}f.xp+=2;fmLv();
  fmTalk([[`${price}円[えん]です。ありがとうございます！`,`That is ${price} yen. Thank you very much!`,`${price} yên. Cảm ơn quý khách!`]],'ウメさん',fmShop);fmHud();fmTools();fmSave()})}
function fmShip(){const f=fmS(),ids=Object.keys(f.inv.crop).filter(k=>f.inv.crop[k]>0);if(!ids.length)return fmTalk([['出荷箱[しゅっかばこ]です。とった やさいを 入[い]れると、夜[よる]に 売[う]れます。','This is the shipping box. Put your harvest in, and it sells at night.','Đây là thùng bán hàng. Bỏ rau đã thu hoạch vào, đêm sẽ bán được.']]);
 fmDlg(`${fmLine(['どれを 出荷[しゅっか]しますか。','What will you ship?','Bạn muốn bán gì?'],'出荷箱[しゅっかばこ]')}<div class="fmshop">${ids.map(k=>{const C=FMC[k],n=f.inv.crop[k];return `<button type="button" class="fmsi" data-fmship="${k}"><span class="fmcropic sm" style="--cc:${C.col}"></span><b class="jp">${esc(C.k)} ×${n}</b><small>${fmR(`${n}${C.c}[${fmCnt(n,C.c)}]`)} · ${C.s}円</small><em>${fmR('ぜんぶ 入[い]れる')}</em></button>`}).join('')}</div><div class="fmbtns"><button type="button" class="fmb" data-fmx>OK</button></div>`);
 $('#fmdlg [data-fmx]').onclick=fmClose;$$('#fmdlg [data-fmship]').forEach(b=>b.onclick=()=>{const k=b.dataset.fmship,n=f.inv.crop[k];f.ship=f.ship||{};f.shipq=f.shipq||{};f.ship[k]=(f.ship[k]||0)+n;f.shipq[k]=Math.max(f.shipq[k]||0,(f.inv.cq||{})[k]||0);f.inv.crop[k]=0;fmSave();fmClose();fmToast(`${fmR(`${FMC[k].k}を 出荷箱[しゅっかばこ]に 入[い]れました。`)}<small>Sẽ bán vào đêm nay · It sells tonight.</small>`)})}
function fmComp(){const f=fmS();if(!f.inv.grass)return fmTalk([[`たいひばこです。草[くさ]を 3つ 入[い]れると、肥料[ひりょう]が できます。今[いま] ${f.comp.n}つ 入[はい]って います。`,`The compost bin. Put in 3 weeds and you get fertilizer. There are ${f.comp.n} in it now.`,`Thùng ủ phân. Bỏ 3 bó cỏ vào là có phân bón. Hiện có ${f.comp.n}.`]]);
 const n=f.inv.grass;f.comp.n+=n;f.inv.grass=0;fmSave();fmToast(`${fmR(`草[くさ]を ${n}つ 入[い]れました。`)}<small>${f.comp.n>=3?'Sáng mai có phân bón · Fertilizer tomorrow morning.':`Cần ${3-f.comp.n%3} bó nữa · ${3-f.comp.n%3} more needed.`}</small>`)}
function fmSeedPick(){const f=fmS(),ids=Object.keys(f.inv.seed).filter(k=>f.inv.seed[k]>0);if(!ids.length)return fmTalk([['たねが ありません。店[みせ]で 買[か]いましょう。','You have no seeds. Buy some at the shop.','Bạn hết hạt giống. Mua ở cửa hàng nhé.']]);
 fmDlg(`<div class="fml"><b class="fmwho">たね · Hạt giống · Seeds</b></div><div class="fmshop">${ids.map(k=>{const C=FMC[k];return `<button type="button" class="fmsi${f.seed===k?' on':''}" data-fmseed="${k}"><span class="fmcropic sm" style="--cc:${C.col}"></span><b class="jp">${esc(C.k)} ×${f.inv.seed[k]}</b><small>${esc(C.e)} · ${esc(C.v)} · ${C.d}${fmR('日[にち]')}</small></button>`}).join('')}</div><div class="fmbtns"><button type="button" class="fmb" data-fmx>OK</button></div>`);
 $('#fmdlg [data-fmx]').onclick=fmClose;$$('#fmdlg [data-fmseed]').forEach(b=>b.onclick=()=>{f.seed=b.dataset.fmseed;f.tool='seed';fmClose()})}
function fmItemPick(){const f=fmS();fmDlg(`<div class="fml"><b class="fmwho">もの · Đồ dùng · Items</b></div><div class="fmshop"><button type="button" class="fmsi${f.itm!=='scare'?' on':''}" data-fmitm="fert"><span class="fmcropic sm" style="--cc:#e8e0c8"></span><b class="jp">${fmR('肥料[ひりょう]')} ×${f.inv.fert}</b><small>fertilizer · phân bón: +50%</small></button><button type="button" class="fmsi${f.itm==='scare'?' on':''}" data-fmitm="scare"><span class="fmcropic sm" style="--cc:#c2412f"></span><b class="jp">かかし ×${f.inv.scare}</b><small>scarecrow · bù nhìn</small></button></div><div class="fmbtns"><button type="button" class="fmb" data-fmx>OK</button></div>`);
 $('#fmdlg [data-fmx]').onclick=fmClose;$$('#fmdlg [data-fmitm]').forEach(b=>b.onclick=()=>{f.itm=b.dataset.fmitm;f.tool='item';fmClose()})}
function fmMenu(){const f=fmS(),inv=Object.keys(f.inv.crop).filter(k=>f.inv.crop[k]>0),seeds=Object.keys(f.inv.seed).filter(k=>f.inv.seed[k]>0),ws=f.words.slice(-12).map(fmWord).filter(Boolean);
 fmDlg(`<div class="fml fmmenu"><b class="fmwho">${fmR('持[も]ち物[もの]')} · Đồ đạc · Your things</b>
 <p>${seeds.length?seeds.map(k=>`<span class="fmchip"><span class="jp">${esc(FMC[k].k)}</span>のたね ×${f.inv.seed[k]}</span>`).join(''):'<span class="fmchip">たね なし · no seeds</span>'}${inv.map(k=>`<span class="fmchip"><span class="jp">${esc(FMC[k].k)}</span> ×${f.inv.crop[k]}</span>`).join('')}<span class="fmchip">${fmR('肥料[ひりょう]')} ×${f.inv.fert}</span><span class="fmchip">${fmR('草[くさ]')} ×${f.inv.grass}</span><span class="fmchip">かかし ×${f.inv.scare}</span></p>
 <b class="fmwho">${fmR('畑[はたけ]で 覚[おぼ]えた ことば')} · Từ đã học ở ruộng · Words from your field (${f.words.length})</b><p>${ws.length?ws.map(x=>`<span class="fmchip"><b class="jp">${esc(x.w.j||boardK(x.w))}</b> ${esc(x.w.e)}</span>`).join(''):'Thu hoạch để học từ · Harvest crops to collect words.'}</p>
 <b class="fmwho">Cách chơi · How to play</b><ol class="fmhow"><li>${fmR('くわ')} (1): cuốc đất trong ruộng · dig the soil in the field.</li><li>${fmR('たね')} (3): gieo hạt. Mỗi hạt mang một từ trong bài học · sow seeds. Each seed carries a word from your lessons.</li><li>${fmR('じょうろ')} (2): tưới mỗi ngày bằng cách trả lời câu hỏi về từ đó. Đúng thì cây tốt hơn · water every day by answering a question on its word. Right answers make better crops.</li><li>${fmR('て')} (4): thu hoạch và nhổ cỏ · harvest and pull weeds. Cỏ vào thùng ủ thành phân bón · weeds make fertilizer.</li><li>${fmR('出荷箱[しゅっかばこ]')}: bán rau vào ban đêm · sells your harvest at night. ${fmR('掲示板[けいじばん]')}: lời nhờ của dân làng · villagers' requests.</li><li>Phím · Keys: WASD/mũi tên di chuyển · move, Space/E làm · action, 1 to 5 đổi đồ · tools.</li></ol>
 <button type="button" class="fmb" data-fmtrx>${S.fmtr!==false?'Ẩn bản dịch · Hide translations':'Hiện bản dịch · Show translations'}</button> <button type="button" class="fmb" data-fmrst>Chơi lại từ đầu · Start over</button></div><div class="fmbtns"><button type="button" class="fmb pri" data-fmx>OK</button></div>`);
 $('#fmdlg [data-fmx]').onclick=fmClose;$('#fmdlg [data-fmtrx]').onclick=()=>{S.fmtr=S.fmtr===false;save();fmClose();fmMenu()};
 $('#fmdlg [data-fmrst]').onclick=e=>{const b=e.currentTarget;if(b.dataset.sure){delete S.farm;save();fmClose();FM.x=5.5;FM.y=7.2;drawFarm();return}b.dataset.sure=1;b.textContent='Bấm lần nữa để xóa · Tap again to erase the farm'}}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||!FM.on)return;
 const sp=t.closest('[data-fmsay]');if(sp){e.preventDefault();try{say(sp.dataset.fmsay)}catch(_){}return}
 if(t.closest('[data-fmtr]')){$$('#fmdlg .fmtr').forEach(p=>p.hidden=!p.hidden);return}
 const tl=t.closest('[data-fmtool]');if(tl){fmSetTool(tl.dataset.fmtool);return}
 const a=t.closest('[data-fm]');if(!a)return;const k=a.dataset.fm;if(k==='act')fmAct();else if(k==='menu'&&!FM.dlg)fmMenu();else if(k==='fur'){S.fmfur=S.fmfur===false;save();fmFurBtn()}});

const gVerb=()=>({run:'Run through',fight:'Pick',fps:'Shoot',td:'Pick',wiz:'Draw'})[curG()];
const gKeyB=()=>{const m=S.gmode||GM.mode;return curG()==='run'?m:curG()==='wiz'?'wiz-k':curG()+'-'+m};
function toonKit(T){if(GM.toon)return GM.toon;const g=new T.DataTexture(new Uint8Array([95,95,95,255,175,175,175,255,255,255,255,255]),3,1,T.RGBAFormat);g.minFilter=g.magFilter=T.NearestFilter;g.generateMipmaps=false;g.needsUpdate=true;
 const OL=new T.MeshBasicMaterial({color:0x1d1633,side:T.BackSide});
 const M=(c,o)=>new T.MeshToonMaterial(Object.assign({color:c,gradientMap:g},o||{}));
 const ol=(m,s)=>{const o=new T.Mesh(m.geometry,OL);o.scale.setScalar(s||1.08);m.add(o);return m};
 const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);return t};
 const star=tex(128,128,(x)=>{x.translate(64,64);const g2=x.createRadialGradient(0,0,4,0,0,60);g2.addColorStop(0,'#fff');g2.addColorStop(.35,'#fff3a0');g2.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=g2;x.beginPath();for(let i=0;i<16;i++){const r=i%2?22:62,a=i/16*Math.PI*2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill()});
 const petal=tex(32,32,(x)=>{x.fillStyle='#ffc4d6';x.beginPath();x.ellipse(16,16,14,8,.6,0,7);x.fill()});
 return GM.toon={M,ol,OL,tex,star,petal}}
function mkPetals(T,sc,n,box){const {petal}=toonKit(T);const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*box[0];pos[i*3+1]=Math.random()*box[1];pos[i*3+2]=box[2]+Math.random()*box[3]}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const p=new T.Points(g,new T.PointsMaterial({size:.22,map:petal,transparent:true,depthWrite:false}));sc.add(p);p.userData.box=box;return p}
function stepPetals(p,dt,t){const a=p.geometry.attributes.position,b=p.userData.box;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*.8;const x=a.getX(i)+Math.sin(t+i)*dt*.5;if(y<0)y=b[1];a.setXYZ(i,x,y,a.getZ(i))}a.needsUpdate=true}
function mkSparks(T,sc,n){return Array.from({length:n},(_,i)=>{const m=new T.Mesh(new T.TetrahedronGeometry(.07),new T.MeshBasicMaterial({color:[0xffd23f,0xff5fa2,0xffffff,0x7fd3ff][i%4]}));m.visible=false;m.userData={v:new T.Vector3(),life:0};sc.add(m);return m})}
function sparkAt(arr,p,n,sp){let k=0;for(const m of arr){if(k>=n)break;if(m.userData.life>0)continue;m.visible=true;m.position.copy(p);m.userData.v.set((Math.random()-.5)*sp,Math.random()*sp*.8,(Math.random()-.5)*sp);m.userData.life=.6+Math.random()*.3;k++}}
function stepSparks(arr,dt){for(const m of arr){const u=m.userData;if(u.life<=0)continue;u.life-=dt;u.v.y-=9*dt;m.position.addScaledVector(u.v,dt);m.rotation.x+=dt*9;if(u.life<=0)m.visible=false}}
function skyTex(T,top,mid,bot,draw){return toonKit(T).tex(512,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(.55,mid);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.14;x.fillStyle='#ffffff';for(let i=0;i<5;i++){x.beginPath();x.ellipse((i*.37%1)*w,h*(.07+i*.07),w*.34,9+i*2,0,0,7);x.fill()}x.globalAlpha=1;if(draw)draw(x,w,h)})}
function gEl(id,show){const e=$('#'+id);if(e)e.hidden=!show;return e}
function gExtrasOff(){['ghp','gfight','gring','gx','gans','gscope','gsnb','gtime','gwiz'].forEach(i=>gEl(i,false))}
