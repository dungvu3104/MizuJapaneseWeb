/* Mizu Japanese · Toon engine: places drawn as parallax layers (sky, far, mid, near, foreground), light by time of day, ambient motion.
   Stage is 360 x 640; the floor line is near y 400 and characters stand near y 470. Layers are drawn once into off-screen canvases. */
const TSC={PAD:80,W:360,H:640};
TSC.SKY={morning:['#9cc8ee','#ffe4c8'],day:['#5fb0f0','#d8efff'],sunset:['#4f4a8e','#f2897a','#ffc98a'],night:['#0b1230','#1d2a5e','#33407a']};
TSC.GRADE={morning:['rgba(255,196,140,.12)','screen'],day:null,sunset:['rgba(255,110,60,.18)','multiply'],night:['rgba(30,40,110,.42)','multiply']};
TSC.sky=(g,tm,x,y,w,h)=>{const c=TSC.SKY[tm]||TSC.SKY.day,gr=g.createLinearGradient(0,y,0,y+h);c.forEach((k,i)=>gr.addColorStop(i/(c.length-1),k));g.fillStyle=gr;g.fillRect(x,y,w,h);
 if(tm==='night'){const r=TW.seeded(7);g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=.4+r()*.6;g.beginPath();g.arc(x+r()*w,y+r()*h*.7,r()<.15?1.5:.8,0,7);g.fill()}g.globalAlpha=1;
  g.fillStyle='#f6ecc0';g.beginPath();g.arc(x+w*.78,y+h*.18,Math.min(w,h)*.07,0,7);g.fill();g.fillStyle=TSC.SKY.night[0];g.beginPath();g.arc(x+w*.78+8,y+h*.18-4,Math.min(w,h)*.06,0,7);g.fill()}
 else if(tm==='sunset'){const s=g.createRadialGradient(x+w*.7,y+h*.8,4,x+w*.7,y+h*.8,h*.6);s.addColorStop(0,'rgba(255,230,170,.95)');s.addColorStop(.25,'rgba(255,190,120,.5)');s.addColorStop(1,'rgba(255,160,100,0)');g.fillStyle=s;g.fillRect(x,y,w,h)}
 else{const s=g.createRadialGradient(x+w*.8,y+h*.15,2,x+w*.8,y+h*.15,h*.5);s.addColorStop(0,'rgba(255,255,240,.9)');s.addColorStop(1,'rgba(255,255,240,0)');g.fillStyle=s;g.fillRect(x,y,w,h)}};
TSC.cloud=(g,x,y,s,a)=>{g.save();g.globalAlpha=a==null?.9:a;g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,34*s,13*s,0,0,7);g.ellipse(x+20*s,y-9*s,22*s,15*s,0,0,7);g.ellipse(x-18*s,y-5*s,18*s,11*s,0,0,7);g.fill();g.fillStyle='rgba(180,200,230,.35)';g.beginPath();g.ellipse(x,y+6*s,30*s,6*s,0,0,7);g.fill();g.restore()};
TSC.lit=tm=>tm==='night'||tm==='sunset';
TSC.bld=(g,x,y,w,h,col,tm,seed)=>{g.fillStyle=col;g.fillRect(x,y,w,h);g.fillStyle=TW.shade(col,.85);g.fillRect(x+w*.7,y,w*.3,h);const r=TW.seeded(seed||x+y);
 for(let yy=y+10;yy<y+h-14;yy+=18)for(let xx=x+7;xx<x+w-10;xx+=14){const on=TSC.lit(tm)?r()<.55:false;g.fillStyle=on?(r()<.7?'#ffd98a':'#ffe9c0'):tm==='night'?'#2a3460':TW.shade(col,1.25);g.fillRect(xx,yy,8,10)}};
TSC.win=(g,x,y,w,h,tm,opt)=>{opt=opt||{};g.save();TW.rr(g,x,y,w,h,6);g.clip();TSC.sky(g,tm,x,y,w,h);
 if(opt.city!==false){const cc=tm==='night'?'#1a2148':tm==='sunset'?'#6a4a7a':'#a9bfd8';for(let i=0;i<6;i++)TSC.bld(g,x+i*w/5-6,y+h*.55+((i*37)%5)*6,w/5-2,h,cc,tm,i*13+x)}
 if(opt.tree){g.fillStyle=tm==='night'?'#24384a':'#7fbf7a';g.beginPath();g.arc(x+w*.2,y+h*.75,w*.25,0,7);g.fill()}
 g.restore();g.lineWidth=7;g.strokeStyle=opt.frame||'#fbf7f0';TW.rr(g,x,y,w,h,6);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);if(opt.cross!==false){g.moveTo(x,y+h*.5);g.lineTo(x+w,y+h*.5)}g.stroke();
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x+8,y+h-8);g.lineTo(x+w*.35,y+8);g.lineTo(x+w*.48,y+8);g.lineTo(x+w*.13+8,y+h-8);g.closePath();g.fill()};
TSC.curt=(g,x,y,w,h,col)=>{for(const sd of [0,1]){const cx=sd?x+w:x;g.fillStyle=col;g.beginPath();g.moveTo(cx-(sd?28:-28)*0,y-6);g.lineTo(cx+(sd?-26:26),y-6);g.quadraticCurveTo(cx+(sd?-14:14),y+h*.5,cx+(sd?-22:22),y+h+8);g.lineTo(cx+(sd?6:-6),y+h+8);g.lineTo(cx+(sd?6:-6),y-6);g.closePath();g.fill();
 g.strokeStyle=TW.shade(col,.85);g.lineWidth=2;for(let i=1;i<3;i++){g.beginPath();g.moveTo(cx+(sd?-i*8:i*8),y);g.quadraticCurveTo(cx+(sd?-i*6:i*6),y+h*.5,cx+(sd?-i*7:i*7),y+h);g.stroke()}}};
TSC.floor=(g,y,col,kind)=>{const gr=g.createLinearGradient(0,y,0,640);gr.addColorStop(0,TW.shade(col,.92));gr.addColorStop(1,TW.shade(col,1.08));g.fillStyle=gr;g.fillRect(-TSC.PAD,y,360+TSC.PAD*2,640-y);
 g.strokeStyle=TW.shade(col,.86);g.lineWidth=1.5;if(kind==='wood'){for(let i=0;i<8;i++){const yy=y+8+i*i*4.2;g.beginPath();g.moveTo(-TSC.PAD,yy);g.lineTo(360+TSC.PAD,yy);g.stroke()}}
 else if(kind==='tile'){for(let i=-8;i<=16;i++){g.beginPath();g.moveTo(180+(i-4)*36,y);g.lineTo(180+(i-4)*110,640);g.stroke()}for(let i=0;i<6;i++){const yy=y+10+i*i*7;g.beginPath();g.moveTo(-TSC.PAD,yy);g.lineTo(360+TSC.PAD,yy);g.stroke()}}
 g.fillStyle='rgba(0,0,0,.08)';g.fillRect(-TSC.PAD,y,360+TSC.PAD*2,4)};
TSC.wall=(g,col,y)=>{g.fillStyle=col;g.fillRect(-TSC.PAD,0,360+TSC.PAD*2,y);const gr=g.createLinearGradient(0,0,0,y);gr.addColorStop(0,'rgba(0,0,0,.06)');gr.addColorStop(1,'rgba(255,255,255,.06)');g.fillStyle=gr;g.fillRect(-TSC.PAD,0,360+TSC.PAD*2,y);g.fillStyle=TW.shade(col,.8);g.fillRect(-TSC.PAD,y-10,360+TSC.PAD*2,10)};
TSC.plant=(g,x,y,s,pot)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=pot||'#c47a4a';g.beginPath();g.moveTo(-14,0);g.lineTo(14,0);g.lineTo(10,22);g.lineTo(-10,22);g.closePath();g.fill();g.fillStyle=TW.shade(pot||'#c47a4a',.8);g.fillRect(-15,-3,30,6);
 const L=[[-.9,30],[-.4,38],[0,42],[.4,36],[.9,28],[-.6,24],[.6,24]];for(const [a,l] of L){g.save();g.rotate(a);g.fillStyle=a%.4?'#5aa15a':'#4a8f4e';g.beginPath();g.ellipse(0,-l/2,7,l/2,0,0,7);g.fill();g.strokeStyle='#3a7a3e';g.lineWidth=1;g.beginPath();g.moveTo(0,-2);g.lineTo(0,-l+4);g.stroke();g.restore()}g.restore()};
TSC.tree=(g,x,y,s,col,trunk)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=trunk||'#8a5a3b';g.beginPath();g.moveTo(-6,0);g.lineTo(6,0);g.lineTo(4,-60);g.lineTo(-4,-60);g.closePath();g.fill();
 for(const [cx,cy,r] of [[0,-90,40],[-28,-70,28],[28,-72,30],[-14,-112,26],[16,-108,26]]){g.fillStyle=col;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(-12,-106,16,0,7);g.fill();g.fillStyle='rgba(0,0,0,.1)';g.beginPath();g.arc(20,-66,22,0,7);g.fill();g.restore()};
TSC.table=(g,x,y,w,col,leg)=>{g.fillStyle=TW.shade(col,.8);g.fillRect(x+8,y+8,6,leg||60);g.fillRect(x+w-14,y+8,6,leg||60);g.fillStyle=col;TW.rr(g,x,y,w,12,4);g.fill();g.fillStyle=TW.shade(col,1.15);g.fillRect(x+3,y+2,w-6,3)};
TSC.lamp=(g,x,y,on)=>{g.strokeStyle='#4a4a50';g.lineWidth=2;g.beginPath();g.moveTo(x,0);g.lineTo(x,y);g.stroke();g.fillStyle=on?'#ffe1a0':'#e8d8b8';g.beginPath();g.moveTo(x-18,y+18);g.lineTo(x+18,y+18);g.lineTo(x+9,y);g.lineTo(x-9,y);g.closePath();g.fill();
 if(on){const r=g.createRadialGradient(x,y+20,2,x,y+20,120);r.addColorStop(0,'rgba(255,220,150,.45)');r.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=r;g.beginPath();g.arc(x,y+20,120,0,7);g.fill()}};
TSC.sign=(g,x,y,w,h,bg,fg,txt,fs)=>{g.fillStyle=bg;TW.rr(g,x,y,w,h,5);g.fill();g.fillStyle=fg;g.font=`800 ${fs||16}px "M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Noto Sans JP",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x+w/2,y+h/2+1)};
TSC.mount=(g,y,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(-TSC.PAD,y);for(let x=-TSC.PAD;x<=360+TSC.PAD;x+=40)g.lineTo(x,y-20-Math.abs(Math.sin(x*.02))*50);g.lineTo(360+TSC.PAD,y+40);g.lineTo(-TSC.PAD,y+40);g.closePath();g.fill()};

/* each place: far (sky and outside), mid (walls, big shapes), near (furniture), fg (in front of the cast) */
TSC.P={
 classroom:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#f1e8d6',400);g.fillStyle='#2f5d46';TW.rr(g,30,70,300,150,6);g.fill();g.strokeStyle='#8b6a45';g.lineWidth=9;g.stroke();g.fillStyle='#f3f1e7';g.font='600 30px "Klee One","M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillText('日本語',180,140);g.font='600 14px "Klee One",sans-serif';g.fillText('きょうの ぶんぽう',180,180);
   g.fillStyle='#e8e2d2';g.fillRect(40,224,280,6);TSC.win(g,-70,80,80,200,tm,{tree:1});TSC.win(g,350,80,80,200,tm,{tree:1});g.fillStyle='#fff';g.beginPath();g.arc(180,40,14,0,7);g.fill();g.strokeStyle='#555';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(180,40);g.lineTo(180,31);g.moveTo(180,40);g.lineTo(186,43);g.stroke();
   TSC.floor(g,400,'#c9a77c','wood')},
  near:(g,tm)=>{for(const x of [-60,60,260,380]){TSC.table(g,x,398,90,'#d2a86e',40);g.fillStyle='#8a8f9a';g.fillRect(x+30,370,30,28)}},
  fg:(g,tm)=>{TSC.table(g,-90,560,150,'#c9995e',80)}},
 station:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400);for(let i=0;i<9;i++)TSC.bld(g,-80+i*62,150+((i*53)%4)*30,54,260,tm==='night'?'#26305a':'#a8bcd4',tm,i)},
  mid:(g,tm)=>{g.fillStyle='#d7d9de';g.fillRect(-TSC.PAD,40,520,16);for(const x of [-40,100,240,380]){g.fillStyle='#9aa0ab';g.fillRect(x,56,10,340)}g.fillStyle='#7d8492';g.fillRect(-TSC.PAD,300,520,100);
   TSC.sign(g,120,78,120,34,'#23466e','#fff','えき',18);g.fillStyle='#fff';g.fillRect(126,104,108,3);TSC.floor(g,396,'#c9c4b8','tile');g.fillStyle='#e8c446';g.fillRect(-TSC.PAD,396,520,10);g.fillStyle='rgba(0,0,0,.1)';for(let x=-80;x<440;x+=8)g.fillRect(x,398,4,6)},
  near:(g,tm)=>{g.fillStyle='#6f8fa8';TW.rr(g,276,330,70,40,6);g.fill();g.fillStyle='#3d5a74';g.fillRect(282,370,6,28);g.fillRect(334,370,6,28);TSC.sign(g,-50,250,70,26,'#2f9e5b','#fff','でぐち',13)},
  fg:(g,tm)=>{g.fillStyle='#8a8f9a';g.fillRect(-TSC.PAD,0,60,640);g.fillStyle='#6f747e';g.fillRect(-TSC.PAD+50,0,10,640)}},
 cafe:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#f1dfc6',400);for(let x=-80;x<440;x+=24){g.fillStyle=x%48?'#ead3b4':'#efdabd';g.fillRect(x,0,24,250)}g.fillStyle='#b9875a';g.fillRect(-TSC.PAD,250,520,8);
   TSC.win(g,24,70,150,160,tm,{frame:'#8a5a36'});g.fillStyle='#4a3628';TW.rr(g,200,80,130,90,8);g.fill();g.fillStyle='#f6e7d0';g.font='700 18px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillText('メニュー',265,108);g.font='500 12px "M PLUS Rounded 1c",sans-serif';['コーヒー  ４００','こうちゃ  ３５０','ケーキ  ５００'].forEach((t,i)=>g.fillText(t,265,130+i*15));
   g.fillStyle='#8a5a36';g.fillRect(-TSC.PAD,300,520,100);g.fillStyle='#a8754a';g.fillRect(-TSC.PAD,294,520,10);TSC.floor(g,400,'#b78a62','wood')},
  near:(g,tm)=>{TSC.lamp(g,90,40,TSC.lit(tm));TSC.lamp(g,280,30,TSC.lit(tm));TSC.plant(g,330,276,1.1,'#e8e0d4');g.fillStyle='#fff';TW.rr(g,40,276,20,18,4);g.fill();g.fillStyle='#d9545b';TW.rr(g,200,272,30,22,4);g.fill()},
  fg:(g,tm)=>{TSC.table(g,250,520,170,'#7a4e2e',80)}},
 street:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,420);for(let i=0;i<8;i++)TSC.cloud(g,-40+i*70,60+(i%3)*30,.7+(i%2)*.3,tm==='night'?.15:.85)},
  mid:(g,tm)=>{const cols=['#f0c9a0','#e9d6b8','#cfd8e6','#f2b8a8','#d8e6c8','#e6d0ec'];for(let i=0;i<7;i++){const x=-80+i*76,h=200+((i*71)%3)*50;TSC.bld(g,x,400-h,72,h,cols[i%cols.length],tm,i*31);g.fillStyle=TW.shade(cols[i%cols.length],.7);g.fillRect(x-2,400-h,76,8)}
   TSC.sign(g,250,250,96,26,'#3b7be0','#fff','ほんや',14);TSC.sign(g,10,280,70,24,'#e5484d','#fff','ラーメン',13);
   g.strokeStyle='#3a3a40';g.lineWidth=1.5;g.beginPath();g.moveTo(-TSC.PAD,120);g.quadraticCurveTo(180,150,440,110);g.moveTo(-TSC.PAD,135);g.quadraticCurveTo(180,165,440,125);g.stroke();g.fillStyle='#6a5a4a';g.fillRect(318,100,7,300);
   g.fillStyle='#8f949e';g.fillRect(-TSC.PAD,396,520,244);g.fillStyle='#b5b8be';g.fillRect(-TSC.PAD,392,520,8);g.fillStyle='#f4f4f4';for(let x=-60;x<440;x+=44)g.fillRect(x,470,26,70)},
  near:(g,tm)=>{g.fillStyle='#2a2e3a';TW.rr(g,328,150,16,40,4);g.fill();g.fillStyle=tm==='night'?'#5aff9a':'#3fd17a';g.beginPath();g.arc(336,180,5,0,7);g.fill();g.fillStyle='#552';g.beginPath();g.arc(336,162,5,0,7);g.fill();g.fillStyle='#d9545b';TW.rr(g,-50,340,40,56,6);g.fill();g.fillStyle='#fff';g.fillRect(-44,350,28,14)},
  fg:(g,tm)=>{TSC.tree(g,-40,420,1.3,tm==='night'?'#2a4a3a':'#6faa60')}},
 bedroom:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#e9e0f0',400);TSC.win(g,190,70,140,150,tm);TSC.curt(g,190,64,140,160,'#b8a6d8');g.fillStyle='#c9b48e';g.fillRect(14,120,110,8);g.fillStyle='#7aa36a';TW.rr(g,22,96,18,24,3);g.fill();g.fillStyle='#e5484d';g.fillRect(50,100,12,20);g.fillStyle='#3b7be0';g.fillRect(64,104,10,16);g.fillStyle='#f5b800';g.fillRect(76,98,12,22);
   g.fillStyle='#fff7e0';TW.rr(g,30,170,60,44,3);g.fill();g.fillStyle='#ffb3c0';g.beginPath();g.arc(60,192,10,0,7);g.fill();TSC.floor(g,400,'#d4b48c','wood');g.fillStyle='rgba(160,120,200,.25)';g.beginPath();g.ellipse(180,500,150,30,0,0,7);g.fill()},
  near:(g,tm)=>{g.fillStyle='#8a6a9a';TW.rr(g,250,330,150,70,10);g.fill();g.fillStyle='#fff';TW.rr(g,262,320,60,26,10);g.fill();g.fillStyle='#c8b8e8';TW.rr(g,250,346,150,40,8);g.fill();TSC.lamp(g,40,0,TSC.lit(tm))},
  fg:(g,tm)=>{TSC.plant(g,-30,560,1.8,'#e8e0d4')}},
 park:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400);for(let i=0;i<5;i++)TSC.cloud(g,-30+i*100,70+(i%2)*40,.9,tm==='night'?.12:.9);TSC.mount(g,330,tm==='night'?'#24304a':'#9fc0a8')},
  mid:(g,tm)=>{const gc=tm==='night'?'#2f4a3a':'#8cc48a';g.fillStyle=gc;g.beginPath();g.moveTo(-TSC.PAD,340);g.quadraticCurveTo(90,300,180,330);g.quadraticCurveTo(280,360,440,320);g.lineTo(440,400);g.lineTo(-TSC.PAD,400);g.closePath();g.fill();
   TSC.tree(g,40,370,1.1,tm==='night'?'#5a3a4a':'#f4b6c8','#7a4a3a');TSC.tree(g,300,360,1,tm==='night'?'#2a4a3a':'#79b36f');TSC.tree(g,400,380,.9,tm==='night'?'#5a3a4a':'#f2a8bf','#7a4a3a');
   g.fillStyle=tm==='night'?'#3a5a42':'#a7d39a';g.fillRect(-TSC.PAD,398,520,242);g.fillStyle=tm==='night'?'#5a5a52':'#e6d6b0';g.beginPath();g.moveTo(120,398);g.lineTo(240,398);g.lineTo(330,640);g.lineTo(30,640);g.closePath();g.fill()},
  near:(g,tm)=>{g.fillStyle='#8a5a3b';TW.rr(g,240,360,110,12,4);g.fill();g.fillRect(250,372,8,26);g.fillRect(332,372,8,26);g.fillRect(244,340,102,8);TSC.lamp(g,-30,240,TSC.lit(tm))},
  fg:(g,tm)=>{for(let i=0;i<7;i++){g.fillStyle=['#f6c3d2','#fff3a0','#ffffff'][i%3];g.beginPath();g.arc(-50+i*16,600-(i%2)*12,5,0,7);g.fill()}}},
 konbini:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#f6f8fb',400);g.fillStyle='#2f9e5b';g.fillRect(-TSC.PAD,30,520,26);g.fillStyle='#f5b800';g.fillRect(-TSC.PAD,56,520,8);g.fillStyle='#e5484d';g.fillRect(-TSC.PAD,64,520,6);
   for(const x of [-70,40,150,260,370]){g.fillStyle='#dfe5ec';g.fillRect(x,100,96,296);for(let s=0;s<5;s++){g.fillStyle='#b9c2cc';g.fillRect(x,150+s*55,96,5);const r=TW.seeded(x+s*7);for(let k=0;k<6;k++){g.fillStyle=['#e5484d','#3b7be0','#f5b800','#2f9e5b','#ff8fab','#8a63c9'][Math.floor(r()*6)];TW.rr(g,x+4+k*15,150+s*55-22-r()*8,12,22+r()*8,2);g.fill()}}}
   TSC.floor(g,396,'#e8ecf0','tile')},
  near:(g,tm)=>{g.fillStyle='#cfd8e2';TW.rr(g,270,300,140,96,6);g.fill();g.fillStyle='#8fd0ff';TW.rr(g,280,310,120,50,4);g.fill();for(let k=0;k<5;k++){g.fillStyle=['#fff','#ffd36b','#ff9a9a','#a8e6a8','#fff'][k];g.fillRect(286+k*22,330,16,26)}TSC.sign(g,-60,330,80,26,'#e5484d','#fff','セール',13)},
  fg:(g,tm)=>{}},
 office:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400);for(let i=0;i<9;i++)TSC.bld(g,-80+i*60,160+((i*31)%4)*30,54,260,tm==='night'?'#202a50':'#b4c6dc',tm,i+40)},
  mid:(g,tm)=>{TSC.wall(g,'#e4e9ef',400);g.save();g.beginPath();g.rect(-TSC.PAD,0,520,250);g.clip();g.restore();for(const x of [10,190]){g.save();TW.rr(g,x,60,160,180,4);g.clip();TSC.sky(g,tm,x,60,160,180);for(let i=0;i<4;i++)TSC.bld(g,x+i*42-4,150+((i*31+x)%4)*16,38,120,tm==='night'?'#202a50':'#b4c6dc',tm,i+x);g.restore();g.strokeStyle='#c4ccd6';g.lineWidth=6;TW.rr(g,x,60,160,180,4);g.stroke()}
   TSC.floor(g,400,'#9fa8b4','tile')},
  near:(g,tm)=>{for(const x of [-60,240]){TSC.table(g,x,350,160,'#c9b79c',48);g.fillStyle='#2d3440';TW.rr(g,x+40,300,70,48,4);g.fill();g.fillStyle=tm==='night'?'#9de0ff':'#7fb7e8';g.fillRect(x+45,305,60,36);g.fillStyle='#2d3440';g.fillRect(x+70,348,10,4)}TSC.plant(g,354,330,1.2,'#ddd')},
  fg:(g,tm)=>{}},
 home:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#f3e6d4',400);TSC.win(g,200,70,130,150,tm,{tree:1});TSC.curt(g,200,64,130,160,'#e7b9a5');g.fillStyle='#8a5a36';g.fillRect(20,150,120,8);
   for(let i=0;i<3;i++){g.fillStyle=['#fff','#cfe3f5','#f5d6cf'][i];TW.rr(g,30+i*36,118,26,32,3);g.fill();g.strokeStyle='#b89a7a';g.lineWidth=2;g.stroke()}g.fillStyle='#c9a983';g.fillRect(-TSC.PAD,330,520,70);TSC.floor(g,400,'#c9a983','wood')},
  near:(g,tm)=>{g.fillStyle='#7aa36a';TW.rr(g,-70,320,140,80,14);g.fill();g.fillStyle='#8fbf7a';TW.rr(g,-60,300,120,40,12);g.fill();TSC.table(g,140,360,90,'#b07a4a',36);g.fillStyle='#fff';TW.rr(g,160,346,16,14,3);g.fill();TSC.lamp(g,330,0,TSC.lit(tm))},
  fg:(g,tm)=>{TSC.plant(g,380,560,1.8,'#c47a4a')}},
 clinic:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#eef5f7',400);g.fillStyle='#fff';TW.rr(g,140,70,80,80,12);g.fill();g.strokeStyle='#d6e4ea';g.lineWidth=3;g.stroke();g.strokeStyle='#d9545b';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(180,92);g.lineTo(180,128);g.moveTo(162,110);g.lineTo(198,110);g.stroke();
   TSC.win(g,250,90,100,130,tm,{tree:1});g.fillStyle='#cfe6ee';TW.rr(g,10,180,110,150,8);g.fill();g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(20,196+i*32,90,20);TSC.floor(g,400,'#d4e2e6','tile')},
  near:(g,tm)=>{g.fillStyle='#9ad0c8';TW.rr(g,240,340,130,40,8);g.fill();g.fillStyle='#fff';TW.rr(g,250,330,40,16,6);g.fill();g.fillStyle='#7ab0a8';g.fillRect(250,380,8,18);g.fillRect(352,380,8,18)},
  fg:(g,tm)=>{TSC.plant(g,-40,560,1.6,'#ddd')}},
 restaurant:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#e9d2b0',400);g.fillStyle='#7a4a2a';for(let x=-80;x<440;x+=50)g.fillRect(x,0,8,400);g.fillStyle='#5a3420';g.fillRect(-TSC.PAD,0,520,30);
   for(const x of [40,170,300]){g.fillStyle='#e5484d';g.beginPath();g.ellipse(x,70,16,22,0,0,7);g.fill();g.fillStyle='#f5b800';g.fillRect(x-14,48,28,4);g.fillRect(x-14,88,28,4);if(TSC.lit(tm)){const r=g.createRadialGradient(x,70,2,x,70,60);r.addColorStop(0,'rgba(255,160,120,.4)');r.addColorStop(1,'rgba(255,160,120,0)');g.fillStyle=r;g.beginPath();g.arc(x,70,60,0,7);g.fill()}}
   g.fillStyle='#fff7e8';TW.rr(g,70,130,220,70,4);g.fill();g.fillStyle='#3a2418';g.font='700 14px "Klee One","M PLUS Rounded 1c",sans-serif';g.textAlign='center';['ラーメン','ていしょく','てんぷら'].forEach((t,i)=>g.fillText(t,112+i*68,172));
   g.fillStyle='#8a5a36';g.fillRect(-TSC.PAD,300,520,100);g.fillStyle='#b07a4a';g.fillRect(-TSC.PAD,292,520,12);TSC.floor(g,400,'#a87c55','wood')},
  near:(g,tm)=>{g.fillStyle='#fff';g.beginPath();g.ellipse(70,288,22,8,0,0,7);g.fill();g.fillStyle='#f0c070';g.beginPath();g.ellipse(70,286,16,5,0,0,7);g.fill();g.fillStyle='#3a2418';g.fillRect(260,268,4,24);g.fillRect(268,268,4,24)},
  fg:(g,tm)=>{TSC.table(g,-120,530,190,'#6a3e22',80)}},
 shop:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#fbeff0',400);for(const x of [-60,60,180,300]){g.fillStyle='#d9c3a5';g.fillRect(x,200,4,200);g.strokeStyle='#9a8a7a';g.lineWidth=3;g.beginPath();g.moveTo(x-10,110);g.lineTo(x+90,110);g.stroke();
    const r=TW.seeded(x+3);for(let k=0;k<4;k++){const c=['#e5484d','#3b7be0','#f5b800','#2f9e5b','#ff8fab','#8a63c9'][Math.floor(r()*6)];g.fillStyle=c;g.beginPath();g.moveTo(x+k*22,114);g.lineTo(x+k*22+18,114);g.lineTo(x+k*22+22,170);g.lineTo(x+k*22-4,170);g.closePath();g.fill()}}
   TSC.sign(g,120,40,120,34,'#ff8fab','#fff','SALE',18);TSC.floor(g,400,'#e9dccf','tile')},
  near:(g,tm)=>{g.fillStyle='#c9a983';TW.rr(g,250,320,140,80,6);g.fill();g.fillStyle='#fff';TW.rr(g,270,300,30,24,3);g.fill();g.fillStyle='#ffd36b';TW.rr(g,310,296,40,28,4);g.fill()},
  fg:(g,tm)=>{}},
 train:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400)},
  mid:(g,tm)=>{TSC.wall(g,'#dfe3e8',400);for(const x of [-60,90,240,390]){g.fillStyle='#2a3a4a';TW.rr(g,x,70,130,130,10);g.fill()}g.fillStyle='#c0c6cf';g.fillRect(-TSC.PAD,40,520,10);for(let x=-70;x<440;x+=40){g.strokeStyle='#9aa0a8';g.lineWidth=2;g.beginPath();g.moveTo(x,50);g.lineTo(x,64);g.stroke();g.fillStyle='#f0f0f0';g.beginPath();g.arc(x,70,7,0,7);g.fill()}
   g.fillStyle='#4a6a9a';TW.rr(g,-TSC.PAD,300,520,70,10);g.fill();g.fillStyle='#5a7ab0';TW.rr(g,-TSC.PAD,280,520,30,10);g.fill();TSC.floor(g,396,'#b0b4ba','tile')},
  near:(g,tm)=>{g.fillStyle='#c0c6cf';for(const x of [60,300]){g.fillRect(x,40,6,360)}},
  fg:(g,tm)=>{}},
 rooftop:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,420);for(let i=0;i<10;i++)TSC.bld(g,-80+i*54,260+((i*41)%4)*28,50,200,tm==='night'?'#151a3c':'#8a9fc0',tm,i+77)},
  mid:(g,tm)=>{g.fillStyle='#8a90a8';g.fillRect(-TSC.PAD,380,520,4);for(let x=-70;x<440;x+=26){g.fillStyle='#8a90a8';g.fillRect(x,340,4,44)}g.fillRect(-TSC.PAD,340,520,4);TSC.floor(g,396,'#9a9aa8','tile')},
  near:(g,tm)=>{g.fillStyle='#6a7088';TW.rr(g,280,330,70,60,4);g.fill();g.fillStyle='#4a5068';g.fillRect(288,340,54,6)},
  fg:(g,tm)=>{}},
 shrine:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,400);TSC.mount(g,300,tm==='night'?'#1e2a40':'#8fb09a')},
  mid:(g,tm)=>{TSC.tree(g,-30,380,1.3,tm==='night'?'#1e3a2a':'#4f8f4e');TSC.tree(g,390,380,1.3,tm==='night'?'#1e3a2a':'#4f8f4e');
   g.fillStyle='#d9452f';g.fillRect(90,160,14,240);g.fillRect(256,160,14,240);g.fillRect(66,150,228,14);g.fillStyle='#2a2a2a';g.beginPath();g.moveTo(54,140);g.quadraticCurveTo(180,124,306,140);g.lineTo(306,150);g.lineTo(54,150);g.closePath();g.fill();g.fillStyle='#d9452f';g.fillRect(80,190,200,10);g.fillStyle='#2a2a2a';g.fillRect(90,392,14,8);g.fillRect(256,392,14,8);
   TSC.floor(g,400,'#cfc3ad','tile');g.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<5;i++){g.fillRect(150-i*14,410+i*44,60+i*28,6)}},
  near:(g,tm)=>{for(const x of [20,340]){g.fillStyle='#a8a49a';g.fillRect(x-8,330,16,66);g.fillRect(x-16,322,32,10);g.fillStyle=TSC.lit(tm)?'#ffd98a':'#d8d2c4';g.fillRect(x-8,300,16,22);g.fillStyle='#8a867c';g.beginPath();g.moveTo(x-18,300);g.lineTo(x+18,300);g.lineTo(x,288);g.closePath();g.fill()}},
  fg:(g,tm)=>{}},
 beach:{far:(g,tm)=>{TSC.sky(g,tm,-TSC.PAD,0,520,330);g.fillStyle=tm==='night'?'#1a2a5a':tm==='sunset'?'#e98a7a':'#3a9ad9';g.fillRect(-TSC.PAD,300,520,100);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<10;i++)g.fillRect(-60+i*52,320+(i%3)*20,28,3)},
  mid:(g,tm)=>{g.fillStyle=tm==='night'?'#8a8070':'#f0dcae';g.beginPath();g.moveTo(-TSC.PAD,392);g.quadraticCurveTo(180,370,440,392);g.lineTo(440,640);g.lineTo(-TSC.PAD,640);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(-TSC.PAD,394);g.quadraticCurveTo(180,372,440,394);g.lineTo(440,400);g.quadraticCurveTo(180,380,-TSC.PAD,400);g.closePath();g.fill()},
  near:(g,tm)=>{g.strokeStyle='#8a6a4a';g.lineWidth=4;g.beginPath();g.moveTo(320,400);g.lineTo(300,250);g.stroke();g.fillStyle='#e5484d';g.beginPath();g.moveTo(240,262);g.quadraticCurveTo(300,200,360,238);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(270,244);g.quadraticCurveTo(300,214,326,230);g.lineTo(300,250);g.closePath();g.fill()},
  fg:(g,tm)=>{}}
};
/* ambient things that move: drawn every frame */
TSC.ambient=function(g,P,t,cam,reduced){const pl=P.place,tm=P.tm,out=/street|park|station|rooftop|shrine|beach/.test(pl);
 if(out&&tm!=='night'&&!reduced){for(let i=0;i<3;i++){const x=((t*(6+i*3)+i*170)%560)-100-cam.x*.3+cam.x*0;TSC.cloud(g,x,60+i*36,.6+i*.15,.75)}}
 if(pl==='station'){const ph=(t%14);if(ph<5){const x=TW.lerp(-520,520,TW.E.inOutSine(ph/5));g.save();g.translate(x,0);g.fillStyle='#f4f4f0';TW.rr(g,-260,300,520,88,18);g.fill();g.fillStyle='#2f7d4f';g.fillRect(-260,350,520,9);g.fillStyle=tm==='night'?'#ffe8a8':'#9cc3de';for(let k=0;k<7;k++){TW.rr(g,-240+k*72,312,52,30,5);g.fill()}g.restore()}}
 if(pl==='train'){g.save();for(const x of [-60,90,240,390]){g.save();TW.rr(g,x+6,76,118,118,8);g.clip();TSC.sky(g,tm,x,70,130,130);const off=(t*120)%300;const cc=tm==='night'?'#1a2148':'#7fa0c0';for(let k=-1;k<4;k++){TSC.bld(g,x-off+k*90+x*.3%90,150+(k*37%3)*10,70,80,cc,tm,k*9)}g.restore()}g.restore()}
 if((pl==='cafe'||pl==='restaurant'||pl==='home')&&!reduced){g.save();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2.4;g.lineCap='round';const sx=pl==='home'?168:pl==='cafe'?50:70,sy=pl==='home'?342:pl==='cafe'?272:280;for(let k=0;k<2;k++){const ph=(t*.6+k*.5)%1;g.globalAlpha=Math.sin(ph*Math.PI)*.7;g.beginPath();const y0=sy-ph*30;g.moveTo(sx+k*8,y0);g.quadraticCurveTo(sx+k*8+Math.sin(t*3+k)*6,y0-10,sx+k*8,y0-20);g.stroke()}g.restore()}
 if((pl==='konbini'||pl==='street')&&tm==='night'){g.save();g.globalAlpha=.35+.25*Math.sin(t*4);g.fillStyle='#fff6c0';g.fillRect(250,250,96,26);g.restore()}
 if(pl==='beach'&&!reduced){g.save();g.fillStyle='rgba(255,255,255,.65)';const w=Math.sin(t*1.3)*6;g.beginPath();g.moveTo(-TSC.PAD,396+w);g.quadraticCurveTo(180,376+w,440,396+w);g.lineTo(440,402+w);g.quadraticCurveTo(180,384+w,-TSC.PAD,402+w);g.closePath();g.fill();g.restore()}
 if(tm==='sunset'&&out&&!reduced){g.save();g.strokeStyle='rgba(50,30,60,.7)';g.lineWidth=1.8;for(let k=0;k<3;k++){const x=((t*18+k*40)%520)-80,y=120+k*14+Math.sin(t*2+k)*4,f=Math.sin(t*8+k)*4;g.beginPath();g.moveTo(x-7,y-f);g.quadraticCurveTo(x-3,y-3,x,y);g.quadraticCurveTo(x+3,y-3,x+7,y-f);g.stroke()}g.restore()}
};
TSC.build=function(place,tm,dpr){const P=TSC.P[place]||TSC.P.home;const L={};const W=360+TSC.PAD*2;for(const k of ['far','mid','near','fg']){const cv=document.createElement('canvas');cv.width=Math.ceil(W*dpr);cv.height=Math.ceil(640*dpr);const g=cv.getContext('2d');g.scale(dpr,dpr);g.translate(TSC.PAD,0);try{P[k]&&P[k](g,tm)}catch(e){console.warn(e)}L[k]=k==='far'?TSC.grain(cv,dpr):TSC.paper(cv,dpr)}return L};

/* Paper look: every scene layer in front of the sky becomes cut paper (white edge and a soft shadow); the back layer gets a fine paper grain. Done once per build. */
TSC.paper=function(cv,dpr){const w=cv.width,h=cv.height,r=Math.max(2,2.6*dpr);
 const sil=document.createElement('canvas');sil.width=w;sil.height=h;const s=sil.getContext('2d');s.drawImage(cv,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#fffaf2';s.fillRect(0,0,w,h);
 const out=document.createElement('canvas');out.width=w;out.height=h;const o=out.getContext('2d');
 o.save();o.shadowColor='rgba(60,30,40,.30)';o.shadowBlur=7*dpr;o.shadowOffsetY=3*dpr;o.drawImage(sil,0,0);o.restore();
 for(let i=0;i<8;i++){const a=i*Math.PI/4;o.drawImage(sil,Math.cos(a)*r,Math.sin(a)*r)}
 o.drawImage(cv,0,0);return out};
TSC.grain=function(cv,dpr){if(!TSC.gp){const n=document.createElement('canvas');n.width=n.height=96;const q=n.getContext('2d'),im=q.createImageData(96,96);for(let i=0;i<im.data.length;i+=4){const v=200+Math.random()*55|0;im.data[i]=v;im.data[i+1]=v*.97|0;im.data[i+2]=v*.92|0;im.data[i+3]=255}q.putImageData(im,0,0);TSC.gp=n}
 const g=cv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=.10;g.globalCompositeOperation='multiply';g.fillStyle=g.createPattern(TSC.gp,'repeat');g.fillRect(0,0,cv.width,cv.height);g.restore();return cv};
