/* Mizu Japanese · Toon engine: particles (sparkles, petals, rain, snow, confetti, dust) and cartoon reaction symbols */
const TF={};
TF.Sys=function(){this.ps=[];this.syms=[];this.weather=null};
TF.Sys.prototype.burst=function(kind,x,y,n){const R=Math.random;for(let i=0;i<n;i++){const a=R()*Math.PI*2,s=40+R()*120;
 this.ps.push({k:kind,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(kind==='confetti'?160:40),life:0,max:.8+R()*.8,r:2+R()*3,rot:R()*6,vr:(R()-.5)*10,c:['#e5484d','#f5b800','#3b7be0','#2f9e5b','#ff8fab','#8a63c9'][i%6]})}};
TF.Sys.prototype.sym=function(kind,ch,t){this.syms=this.syms.filter(s=>s.ch!==ch);this.syms.push({k:kind,ch,t0:t})};
TF.Sys.prototype.setWeather=function(wx,place,tm){this.weather=wx||null;this.wp=[];const R=TW.seeded(9),n=wx==='rain'?70:wx==='snow'?60:/park|shrine/.test(place)&&tm!=='night'?14:tm==='night'&&/bedroom|home|cafe/.test(place)?10:0;
 this.amb=wx||(n?(/park|shrine/.test(place)?'petal':'mote'):null);for(let i=0;i<n;i++)this.wp.push({x:R()*520-80,y:R()*640,s:.5+R(),p:R()*6})};
TF.Sys.prototype.update=function(dt){for(const p of this.ps){p.life+=dt;p.vy+=(p.k==='confetti'?260:p.k==='heart'?-30:120)*dt;p.vx*=.98;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt}this.ps=this.ps.filter(p=>p.life<p.max)};
TF.star=(g,x,y,r,k)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*(k||.38):r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath()};
TF.heart=(g,x,y,s)=>{g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.4,y,x-s*.8,y-s*1.1,x,y-s*.35);g.bezierCurveTo(x+s*.8,y-s*1.1,x+s*1.4,y,x,y+s*.9);g.closePath()};
TF.Sys.prototype.drawP=function(g){for(const p of this.ps){const a=1-p.life/p.max;g.save();g.globalAlpha=Math.min(1,a*1.6);g.translate(p.x,p.y);g.rotate(p.rot);
 if(p.k==='sparkle'){g.fillStyle='#fff6b0';TF.star(g,0,0,p.r*2.2);g.fill();g.fillStyle='#ffd23f';TF.star(g,0,0,p.r*1.3);g.fill()}
 else if(p.k==='confetti'){g.fillStyle=p.c;g.fillRect(-p.r,-p.r*.5,p.r*2,p.r)}
 else if(p.k==='heart'){g.fillStyle='#ff5a7a';TF.heart(g,0,0,p.r*1.6);g.fill()}
 g.restore()}};
TF.Sys.prototype.drawWeather=function(g,t,dt,cam){if(!this.amb)return;const k=this.amb;g.save();
 for(const w of this.wp){if(k==='rain'){w.y+=dt*520*w.s;w.x-=dt*60;if(w.y>660){w.y=-20;w.x=Math.random()*520-80}g.strokeStyle='rgba(210,228,255,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(w.x,w.y);g.lineTo(w.x-3,w.y+14*w.s);g.stroke()}
  else if(k==='snow'){w.y+=dt*40*w.s;w.x+=Math.sin(t+w.p)*dt*14;if(w.y>660){w.y=-10;w.x=Math.random()*520-80}g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(w.x,w.y,1.4+w.s*1.4,0,7);g.fill()}
  else if(k==='petal'){w.y+=dt*30*w.s;w.x+=Math.sin(t*.8+w.p)*dt*22+dt*10;if(w.y>660){w.y=-10;w.x=Math.random()*520-80}g.save();g.translate(w.x,w.y);g.rotate(t*1.5+w.p);g.fillStyle='rgba(255,182,200,.9)';g.beginPath();g.ellipse(0,0,4*w.s,2.4*w.s,0,0,7);g.fill();g.restore()}
  else if(k==='mote'){const y=(w.y-t*8*w.s)%640,yy=y<0?y+640:y;g.fillStyle='rgba(255,236,190,'+(.25+.25*Math.sin(t*2+w.p))+')';g.beginPath();g.arc(w.x+Math.sin(t*.5+w.p)*10,yy,1.6*w.s,0,7);g.fill()}}
 g.restore()};
/* reaction symbols drawn next to a character's head */
TF.drawSym=function(g,s,hx,hy,t){const u=t-s.t0;if(u>2.4)return false;const pop=TW.E.outBack(TW.clamp(u/.3,0,1)),fade=u>2?1-(u-2)/.4:1;g.save();g.globalAlpha=fade;
 const k=s.k;
 if(k==='sweat'){g.translate(hx+38,hy-28+u*6);g.scale(pop,pop);g.fillStyle='#8fd0ff';g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(10,2,0,8);g.quadraticCurveTo(-10,2,0,-14);g.fill();g.strokeStyle='#3a8ac0';g.lineWidth=1.8;g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(-2,1,2,3,0,0,7);g.fill()}
 else if(k==='anger'){g.translate(hx+34,hy-46);g.scale(pop*(1+.08*Math.sin(u*14)),pop*(1+.08*Math.sin(u*14)));g.strokeStyle='#e5484d';g.lineWidth=4;g.lineCap='round';for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);g.beginPath();g.moveTo(3,-11);g.quadraticCurveTo(3,-3,11,-3);g.stroke();g.restore()}}
 else if(k==='sparkle'){for(let i=0;i<3;i++){const a=u*2+i*2.1;g.save();g.translate(hx+Math.cos(a)*48,hy-30+Math.sin(a)*22);g.scale(pop*(.8+.3*Math.sin(u*6+i)),pop*(.8+.3*Math.sin(u*6+i)));g.fillStyle='#ffd23f';TF.star(g,0,0,9);g.fill();g.fillStyle='#fff';TF.star(g,0,0,4);g.fill();g.restore()}}
 else if(k==='heart'){for(let i=0;i<2;i++){g.save();g.translate(hx+30+i*16,hy-40-u*18-i*10);g.scale(pop,pop);g.fillStyle='#ff5a7a';TF.heart(g,0,0,7+i*2);g.fill();g.restore()}}
 else if(k==='exclaim'||k==='question'){g.translate(hx+36,hy-58);g.scale(pop,pop);g.rotate(Math.sin(u*10)*.1*(1-TW.clamp(u,0,1)));g.font='900 34px "M PLUS Rounded 1c","Arial Rounded MT Bold",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='#fff';const tx=k==='exclaim'?'!':'?';g.strokeText(tx,0,0);g.fillStyle=k==='exclaim'?'#e5484d':'#3b7be0';g.fillText(tx,0,0)}
 else if(k==='music'){for(let i=0;i<2;i++){g.save();g.translate(hx+30+i*18,hy-40-((u*20+i*12)%30));g.fillStyle='#8a63c9';g.font='700 20px sans-serif';g.fillText(i?'♫':'♪',0,0);g.restore()}}
 else if(k==='zzz'){g.fillStyle='#5a7ab0';g.font='800 16px "M PLUS Rounded 1c",sans-serif';for(let i=0;i<3;i++){const v=(u*.8+i*.33)%1;g.globalAlpha=fade*Math.sin(v*Math.PI);g.fillText('Z',hx+30+v*22+i*2,hy-34-v*34);}}
 else if(k==='gloom'){g.strokeStyle='rgba(80,70,140,.7)';g.lineWidth=2.2;for(let i=0;i<5;i++){const x=hx-30+i*15;g.beginPath();g.moveTo(x,hy-70);g.lineTo(x,hy-50+Math.sin(u*3+i)*3);g.stroke()}}
 else if(k==='idea'){g.translate(hx+40,hy-62);g.scale(pop,pop);const gl=g.createRadialGradient(0,0,2,0,0,26);gl.addColorStop(0,'rgba(255,240,150,.9)');gl.addColorStop(1,'rgba(255,240,150,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,26,0,7);g.fill();g.fillStyle='#ffe36b';g.beginPath();g.arc(0,-3,10,0,7);g.fill();g.fillStyle='#9a9aa8';g.fillRect(-5,7,10,6);g.strokeStyle='#c9a02e';g.lineWidth=1.6;g.beginPath();g.arc(0,-3,10,0,7);g.stroke()}
 g.restore();return true};
/* speed lines behind a shout or a big surprise */
TF.speed=function(g,cx,cy,a,t){if(a<=0)return;g.save();g.globalAlpha=a*.55;g.strokeStyle='#fff';g.lineCap='round';const R=TW.seeded(Math.floor(t*12));for(let i=0;i<34;i++){const an=R()*Math.PI*2,r0=150+R()*60,r1=r0+120+R()*200;g.lineWidth=1+R()*3;g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);g.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);g.stroke()}g.restore()};
