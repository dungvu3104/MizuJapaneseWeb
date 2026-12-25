/* Mizu Japanese · Toon engine: rigged, layered 2D characters drawn on canvas.
   Every character is built from FDCAST (hair style and colour, eye colour, outfit, accessories).
   Origin of a character is the middle of its feet; units are stage units (stage is 360 x 640). */
const TR={};
TR.SKIN='#ffe3d0';TR.SKIN2='#f5c3ad';
TR.EMO={/* brow lift, brow tilt (inner up +), eye open, smile eyes, pupil size, blush, mouth curve */
 neu:{bl:0,bt:0,eo:1,es:0,ps:1,bh:.35,mc:.35},
 happy:{bl:2,bt:0,eo:1,es:.55,ps:1.05,bh:.6,mc:1},
 surprised:{bl:7,bt:.15,eo:1.18,es:0,ps:.72,bh:.35,mc:0},
 sad:{bl:1,bt:.55,eo:.82,es:0,ps:1,bh:.2,mc:-.8},
 angry:{bl:-4,bt:-.6,eo:.86,es:0,ps:.9,bh:.25,mc:-.5},
 embarrassed:{bl:1,bt:.35,eo:.9,es:.2,ps:.95,bh:1,mc:.2},
 thinking:{bl:3,bt:-.2,eo:.92,es:0,ps:1,bh:.3,mc:-.1},
 sleepy:{bl:-1,bt:.1,eo:.42,es:0,ps:1,bh:.4,mc:.1}};
TR.ALIAS={neu:'neu',happy:'happy',surprise:'surprised',surprised:'surprised',sad:'sad',angry:'angry',nervous:'embarrassed',embarrassed:'embarrassed',think:'thinking',thinking:'thinking',sleepy:'sleepy',laugh:'happy'};
TR.look=nm=>{const c=(typeof fdCastOf==='function')?fdCastOf(nm):{};return c||{}};

TR.Char=function(nm,opt){opt=opt||{};const c=TR.look(nm);this.nm=nm;this.c=c;this.cat=!!c.cat;
 this.x=opt.x||180;this.y=opt.y||470;this.sc=opt.sc||1;this.seed=[...String(nm)].reduce((a,ch)=>a+ch.charCodeAt(0),0);
 const S=TW.spring;this.p={/* smoothed pose */lean:S(0,8),hx:S(0,10),hy:S(0,10),tilt:S(0,9),turn:S(0,7),bow:S(0,7),sq:S(1,16),hop:S(0,18),
  la1:S(.2,11),la2:S(-.15,11),ra1:S(-.2,11),ra2:S(.15,11),lookX:S(0,8),lookY:S(0,8),eo:S(1,22),es:S(0,10),bl:S(0,12),bt:S(0,12),bh:S(.35,6),mc:S(.35,10),ps:S(1,10),mouth:S(0,30),walk:S(0,6),x:S(this.x,5)};
 this.hair=S(0,6);this.skirt=S(0,7);this.emo='neu';this.act=null;this.actT=0;this.talk=false;this.blinkAt=1+Math.random()*2;this.blink=0;this.dbl=0;this.tx=this.x;this.walkPh=0;this.fx=null;this.fxT=0;this.alpha=1;this.lastHT=0;this.nodAt=0;this.sp=0;this.mouthFn=null;this.facing=0;
 /* shapes chosen from the cast data */
 this.hs=c.hs||'short';this.hc=c.hc||'#3b2a20';this.ec=c.ec||'#5a3b2e';this.o=c.o||'tee';this.tc=c.tc||'#3e7cc9';this.bc=c.bc||'#34405a';this.f=!!c.f;this.acc=c.acc||'';this.sk=!!c.sk||this.o==='sailor';
 this.old=/先生|部長|課長|医者|駅員|山田/.test(nm);
};
TR.Char.prototype.setEmo=function(e){this.emo=TR.ALIAS[e]||'neu'};
TR.Char.prototype.doAct=function(a,t){if(!a)return;this.act=a;this.actT=t};
TR.Char.prototype.walkTo=function(x){this.tx=x};
TR.Char.prototype.headPos=function(){return{x:this.p.x.v+this.p.hx.v*this.sc,y:this.y-(this.cat?62:178+this.p.hop.v-this.p.bow.v*20)*this.sc}};

/* ---------- motion: idle, gestures, lip sync ---------- */
TR.Char.prototype.update=function(t,dt,o){const p=this.p,E=TR.EMO[this.emo]||TR.EMO.neu,R=o&&o.calm?.5:1;
 /* walking */
 const dx=this.tx-p.x.v;const moving=Math.abs(dx)>1.5;p.x.step(this.tx,dt);if(moving)this.walkPh+=dt*11;p.walk.step(moving?1:0,dt);
 /* idle life */
 const s=this.seed,br=Math.sin(t*2*Math.PI/3.4+s)*.5+.5;this.breath=br;
 let lean=TW.noise(t*.25,s)*.035*R,hx=TW.noise(t*.3,s+3)*2*R,hy=0,tilt=TW.noise(t*.35,s+7)*.06*R,turn=this.facing*.35+TW.noise(t*.2,s+9)*.08*R;
 let la1=.22+Math.sin(t*1.3+s)*.03,la2=-.18,ra1=-.22-Math.sin(t*1.3+s+1)*.03,ra2=.18,bow=0,sq=1-br*.012,hop=0,lookX=o&&o.lookX!=null?o.lookX:0,lookY=0;
 if(this.f){la1+=.04;ra1-=.04}
 if(this.talk){const k=Math.sin(t*5.3+s)*.5+.5;tilt+=Math.sin(t*2.1+s)*.05;hy+=-k*1.5;la1+=k*.08;ra2+=Math.sin(t*3.7)*.12}
 /* emotion body language */
 if(this.emo==='sad'){hy+=4;tilt+=.04;la1-=.05;ra1+=.05;lookY=3}
 if(this.emo==='sleepy'){hy+=3;tilt+=Math.sin(t*.9)*.12+.08;lookY=2}
 if(this.emo==='happy'){hy-=Math.abs(Math.sin(t*3.2+s))*1.5}
 if(this.emo==='angry'){la1=.55;ra1=-.55;la2=-1.2;ra2=1.2;lean+=.03}
 if(this.emo==='surprised'){la1=.5;ra1=-.5;la2=-.9;ra2=.9}
 if(this.emo==='embarrassed'){tilt+=.08;la1=.35;la2=-1.9;ra1=-.35;ra2=1.9;lookY=3}
 if(this.emo==='thinking'){ra1=-.75;ra2=2.55;tilt-=.1;lookY=-4;lookX=4}
 /* listening nods */
 if(o&&o.listen&&!this.talk&&t>this.nodAt){this.nodAt=t+3+Math.random()*4;if(Math.random()<.55)this.doAct('nodl',t)}
 /* gestures */
 const a=this.act,u=t-this.actT;let done=false;
 if(a){switch(a){
  case 'wave':{const e=TW.env(u,.25,1.1,.35);ra1=TW.lerp(ra1,-2.6,e);ra2=TW.lerp(ra2,-.4+Math.sin(u*13)*.55,e);tilt+=.06*e;done=u>1.8;break}
  case 'point':{const e=TW.env(u,.3,1.2,.4);const dir=this.p.x.v<180?1:-1;if(dir>0){ra1=TW.lerp(ra1,-1.45,e);ra2=TW.lerp(ra2,-.1,e)}else{la1=TW.lerp(la1,1.45,e);la2=TW.lerp(la2,.1,e)}lean+=dir*.05*e;hy-=TW.env(u,.12,.1,.2)*3;done=u>2;break}
  case 'nod':case 'nodl':{const n=a==='nod'?2:1,d=.42*n;hy+=Math.max(0,Math.sin(Math.min(u,d)/d*Math.PI*n))*(a==='nod'?7:4);done=u>d+.1;break}
  case 'shake':{const e=TW.env(u,.12,.8,.2);turn+=Math.sin(u*16)*.55*e;done=u>1.2;break}
  case 'chin':case 'think':{const e=TW.env(u,.35,1.8,.4);ra1=TW.lerp(ra1,-.75,e);ra2=TW.lerp(ra2,2.55,e);tilt-=.12*e;lookY-=4*e;lookX+=4*e;done=u>2.6;break}
  case 'jump':case 'cheer':{/* anticipation, stretch up, squash on landing */const T=u;if(T<.16){sq=1-.14*TW.E.outCubic(T/.16)}else if(T<.66){const k=(T-.16)/.5;hop=Math.sin(k*Math.PI)*42;sq=1+.1*Math.sin(k*Math.PI)}else if(T<.82){sq=1-.12*Math.sin((T-.66)/.16*Math.PI)}
   const e=TW.env(u,.18,.6,.3);if(a==='cheer'||T>.1){la1=TW.lerp(la1,2.5,e);ra1=TW.lerp(ra1,-2.5,e);la2=TW.lerp(la2,.3,e);ra2=TW.lerp(ra2,-.3,e)}done=u>1.15;break}
  case 'bow':{const e=TW.env(u,.45,.7,.5);bow=e;la1=TW.lerp(la1,.05,e);ra1=TW.lerp(ra1,-.05,e);la2=TW.lerp(la2,-.6,e);ra2=TW.lerp(ra2,.6,e);lookY+=4*e;done=u>1.8;break}
  case 'shrug':{const e=TW.env(u,.25,.7,.35);la1=TW.lerp(la1,.95,e);ra1=TW.lerp(ra1,-.95,e);la2=TW.lerp(la2,-1.9,e);ra2=TW.lerp(ra2,1.9,e);tilt+=.12*e;hy-=3*e;done=u>1.4;break}
  case 'facepalm':{const e=TW.env(u,.3,1.2,.4);ra1=TW.lerp(ra1,-1.05,e);ra2=TW.lerp(ra2,2.75,e);hy+=4*e;tilt+=.1*e;done=u>2;break}
  case 'hop':{if(u<.4)hop=Math.sin(u/.4*Math.PI)*14;done=u>.45;break}
  case 'flinch':{const e=TW.env(u,.06,.15,.35);sq=1-.08*e;hy+=-3*e;la1=TW.lerp(la1,.7,e);ra1=TW.lerp(ra1,-.7,e);done=u>.6;break}
 }if(done)this.act=null}
 if(this.walk>.01||p.walk.v>.05){hop+=Math.abs(Math.sin(this.walkPh))*4*p.walk.v;la1+=Math.sin(this.walkPh)*.35*p.walk.v;ra1+=Math.sin(this.walkPh)*.35*p.walk.v}
 if(TW.reduced()){hop*=.3;turn*=.5}
 p.lean.step(lean,dt);p.hx.step(hx,dt);p.hy.step(hy,dt);p.tilt.step(tilt,dt);p.turn.step(turn,dt);p.bow.step(bow,dt);p.sq.step(sq,dt);p.hop.step(hop,dt);
 p.la1.step(la1,dt);p.la2.step(la2,dt);p.ra1.step(ra1,dt);p.ra2.step(ra2,dt);p.lookX.step(lookX,dt);p.lookY.step(lookY,dt);
 /* face */
 if(t>this.blinkAt&&!this.blink){this.blink=t;this.dbl=Math.random()<.2}
 let bk=1;if(this.blink){const k=(t-this.blink)/.13;bk=k<1?Math.abs(1-k*2):1;if(k>=1){if(this.dbl){this.dbl=false;this.blink=t+.05}else{this.blink=0;this.blinkAt=t+2+Math.random()*3}}}
 const eo=E.eo*(bk<1?Math.max(.06,bk):1)*(this.act==='bow'?.6:1);p.eo.v=eo<p.eo.v?eo:p.eo.step(eo,dt);
 p.es.step(this.talk&&this.emo==='happy'?E.es*.5:E.es,dt);p.bl.step(E.bl,dt);p.bt.step(E.bt,dt);p.bh.step(E.bh,dt);p.mc.step(E.mc,dt);p.ps.step(E.ps,dt);
 /* hair and skirt follow the head with a delay (follow-through) */
 const hv=(p.tilt.vel*1.2+p.hx.vel*.04+p.hop.vel*.01);this.hair.step(-hv*.6,dt);this.skirt.step(-p.x.vel*.004-p.hop.vel*.004,dt);
 /* mouth: real voice level (envelope follower), else a talking pattern; then one of 4 mouth shapes, each held for a few frames like hand-drawn animation */
 let m=0;if(this.talk){m=this.mouthFn?this.mouthFn(t):-1;if(m==null||m<0){if(t>(this.patT||0)){const seq=[1,2,3,2,1,0,2,3,1,2,0,3,2,1];this.patI=((this.patI||0)+1)%seq.length;this.patV=[.05,.25,.5,.85][seq[(this.patI+(s%5))%seq.length]];this.patT=t+.07+Math.random()*.07}m=this.patV}}
 const env=this.menv||0;this.menv=m>env?env+(m-env)*Math.min(1,dt*30):env+(m-env)*Math.min(1,dt*11);
 const th=[.1,.3,.56],cur=this.mShape||0;let want=this.menv<th[0]?0:this.menv<th[1]?1:this.menv<th[2]?2:3;
 if(want!==cur){const hy=.04;if(want>cur&&this.menv<th[want-1]+hy)want=cur;if(want<cur&&this.menv>th[cur-1]-hy)want=cur}
 if(!this.talk)want=0;if(want!==cur&&t>=(this.mHold||0)){this.mShape=want;this.mHold=t+.06}
 p.mouth.v=this.menv};

/* ---------- drawing ---------- */
TR.out=c=>TW.shade(c,.55);
TR.cel=function(g,path,fill,opt){opt=opt||{};g.save();path(g);g.fillStyle=fill;g.fill();g.clip();
 if(opt.sh!==false){g.fillStyle=TW.shade(fill,opt.k||.82);g.beginPath();const b=opt.b||[0,0,0,0];if(opt.shp)opt.shp(g);else{g.rect(b[0],b[1],b[2],b[3])}g.fill()}
 if(opt.hl){g.globalAlpha=opt.hla||.22;g.fillStyle='#fff';g.beginPath();opt.hl(g);g.fill();g.globalAlpha=1}
 g.restore();if(opt.line!==false){path(g);g.lineWidth=opt.lw||2.2;g.strokeStyle=opt.oc||TR.out(fill);g.lineJoin='round';g.stroke()}};
TR.limb=function(g,x,y,a1,a2,l1,l2,w,col,hand,flip){/* upper arm + forearm from a shoulder, angles from straight down */
 const ex=x+Math.sin(a1)*l1*flip,ey=y+Math.cos(a1)*l1,a=a1+a2,hx=ex+Math.sin(a)*l2*flip,hy=ey+Math.cos(a)*l2;
 g.lineCap='round';g.lineJoin='round';g.strokeStyle=TR.out(col);g.lineWidth=w+4.4;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.lineTo(hx,hy);g.stroke();
 g.strokeStyle=col;g.lineWidth=w;g.stroke();g.strokeStyle=TW.shade(col,.86);g.lineWidth=w*.35;g.beginPath();g.moveTo(x+2*flip,y+2);g.lineTo(ex+2*flip,ey);g.stroke();
 if(hand){g.beginPath();g.arc(hx,hy,6.2,0,7);g.fillStyle=TR.SKIN;g.fill();g.lineWidth=2;g.strokeStyle=TR.out(TR.SKIN2);g.stroke()}
 return{hx,hy,ex,ey}};

TR.Char.prototype.draw=function(g,t){if(typeof TSP!=="undefined"&&TSP.drawChar(this,g,t))return;if(this.cat)return this.drawCat(g,t);const p=this.p,S=this.sc;
 g.save();g.translate(p.x.v,this.y);g.scale(S,S);g.globalAlpha=this.alpha;
 /* soft contact shadow */
 g.save();g.globalAlpha=.22*this.alpha;g.fillStyle='#1a1030';g.beginPath();g.ellipse(0,2,40-p.hop.v*.25,8-p.hop.v*.05,0,0,7);g.fill();g.restore();
 g.translate(0,-p.hop.v);g.scale(2-p.sq.v,p.sq.v);
 const legC=this.sk?TR.SKIN:this.bc,bow=p.bow.v;
 /* legs (walk cycle) */
 const wk=p.walk.v,ph=this.walkPh;for(const sd of [-1,1]){const sw=Math.sin(ph+(sd>0?Math.PI:0))*wk;g.save();g.translate(sd*10,-56);g.rotate(sw*.35);
  TR.cel(g,q=>{q.beginPath();TW.rr(q,-7,0,14,52,6)},this.sk?TR.SKIN:this.bc,{b:[2,0,10,60],lw:2});
  if(this.sk){g.fillStyle='#fff';TW.rr(g,-7,30,14,16,4);g.fill();}
  g.fillStyle=this.old?'#3a2a22':'#4a3a44';g.beginPath();g.ellipse(sd*2,52,11,6.5,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(sd*2-3,50,4,2,0,0,7);g.fill();g.restore()}
 /* torso pivots at the hips */
 g.save();g.translate(0,-58);g.rotate(p.lean.v);g.scale(1,1-bow*.16);g.translate(0,58);
 const breath=1+this.breath*.018;g.save();g.translate(0,-90);g.scale(breath,breath);g.translate(0,90);
 const tw=p.turn.v;
 /* back arm (far side) is drawn before the body when turned */
 const sh=-118;const arms=()=>{};
 /* back hair behind everything of the head */
 this.backHair(g,t,true);
 /* body */
 this.body(g,t);
 g.restore();
 /* arms */
 const sl=this.o==='tee'||this.o==='apron'?TR.SKIN:this.tc,slc=this.o==='coat'?'#f4f6f8':this.o==='sailor'?'#f6f7fb':this.tc;
 const Lh=TR.limb(g,-25,sh+4,p.la1.v,p.la2.v,30,27,12,slc,true,-1);
 const Rh=TR.limb(g,25,sh+4,-p.ra1.v,-p.ra2.v,30,27,12,slc,true,1);
 this.hands={L:Lh,R:Rh};
 /* head */
 g.save();g.translate(p.hx.v,p.hy.v+bow*22);g.translate(0,-124);g.rotate(p.tilt.v);g.scale(1+bow*.05,1+bow*.05);g.translate(0,124);
 this.head(g,t);g.restore();
 /* hands in front of the face for chin / facepalm */
 if(p.ra2.v>2.2){g.beginPath();g.arc(Rh.hx,Rh.hy,6.6,0,7);g.fillStyle=TR.SKIN;g.fill();g.lineWidth=2;g.strokeStyle=TR.out(TR.SKIN2);g.stroke()}
 if(this.prop)TR.prop(g,this.prop,Rh.hx,Rh.hy);
 g.restore();g.restore()};

TR.Char.prototype.body=function(g,t){const o=this.o,tc=this.tc,bc=this.bc;
 /* skirt or hips */
 if(this.sk){const sw=this.skirt.v*20;TR.cel(g,q=>{q.beginPath();q.moveTo(-23,-62);q.lineTo(23,-62);q.lineTo(32+sw,-26);q.quadraticCurveTo(0,-20,-32+sw,-26);q.closePath()},bc,{b:[4,-70,40,50]});
  g.strokeStyle=TW.shade(bc,.7);g.lineWidth=1.4;for(const x of [-14,-5,5,14]){g.beginPath();g.moveTo(x*.75,-60);g.lineTo(x*1.15+sw*.5,-25);g.stroke()}}
 else TR.cel(g,q=>{q.beginPath();TW.rr(q,-23,-70,46,18,6)},bc,{b:[6,-70,20,20]});
 /* torso */
 const torso=q=>{q.beginPath();q.moveTo(-26,-118);q.quadraticCurveTo(-29,-90,-23,-60);q.lineTo(23,-60);q.quadraticCurveTo(29,-90,26,-118);q.quadraticCurveTo(0,-125,-26,-118);q.closePath()};
 const col=o==='coat'?'#f4f6f8':o==='sailor'?'#f6f7fb':tc;
 TR.cel(g,torso,col,{shp:q=>{q.moveTo(8,-130);q.quadraticCurveTo(18,-90,6,-55);q.lineTo(40,-55);q.lineTo(40,-130);q.closePath()},hl:q=>{q.ellipse(-13,-102,4,10,0,0,7)},hla:.14});
 /* neck */
 g.fillStyle=TR.SKIN2;g.beginPath();TW.rr(g,-7,-130,14,14,5);g.fill();
 if(o==='tee'){g.fillStyle=TR.SKIN;g.beginPath();g.moveTo(-11,-120);g.quadraticCurveTo(0,-108,11,-120);g.closePath();g.fill();g.strokeStyle=TR.out(tc);g.lineWidth=2;g.stroke();
  }
 else if(o==='hoodie'){g.fillStyle=TW.shade(tc,.8);g.beginPath();g.ellipse(0,-120,20,7,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.moveTo(-5,-116);g.lineTo(-6,-100);g.moveTo(5,-116);g.lineTo(6,-100);g.stroke();
  g.strokeStyle=TR.out(tc);g.lineWidth=1.8;g.beginPath();g.moveTo(-14,-76);g.quadraticCurveTo(0,-82,14,-76);g.lineTo(16,-64);g.lineTo(-16,-64);g.closePath();g.stroke()}
 else if(o==='sailor'){TR.cel(g,q=>{q.beginPath();q.moveTo(-27,-118);q.lineTo(0,-90);q.lineTo(27,-118);q.lineTo(24,-104);q.lineTo(0,-80);q.lineTo(-24,-104);q.closePath()},bc,{sh:false});
  g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.moveTo(-23,-109);g.lineTo(0,-86);g.lineTo(23,-109);g.stroke();
  g.fillStyle='#e0455a';g.beginPath();g.moveTo(0,-88);g.lineTo(-10,-80);g.lineTo(-4,-70);g.lineTo(0,-80);g.lineTo(4,-70);g.lineTo(10,-80);g.closePath();g.fill();g.strokeStyle='#9a2a3a';g.lineWidth=1.2;g.stroke()}
 else if(o==='suit'||o==='coat'){const sh=o==='coat'?'#dfe5ec':tc;g.fillStyle='#fff';g.beginPath();g.moveTo(-9,-120);g.lineTo(0,-84);g.lineTo(9,-120);g.closePath();g.fill();
  g.fillStyle=o==='coat'?'#5a7ab0':this.f?'#fff':'#b83a3a';if(!this.f||o==='coat'){g.beginPath();g.moveTo(-3,-116);g.lineTo(3,-116);g.lineTo(4,-92);g.lineTo(0,-86);g.lineTo(-4,-92);g.closePath();g.fill()}
  g.strokeStyle=TR.out(o==='coat'?'#c8d0d8':tc);g.lineWidth=2;g.beginPath();g.moveTo(-11,-121);g.lineTo(-2,-80);g.lineTo(-8,-60);g.moveTo(11,-121);g.lineTo(2,-80);g.lineTo(8,-60);g.stroke();
  if(o==='coat'){g.fillStyle='#8fb7d8';g.beginPath();TW.rr(g,10,-100,9,11,2);g.fill()}else{g.fillStyle=TW.shade(tc,.75);g.beginPath();g.arc(-2,-72,1.6,0,7);g.arc(-2,-64,1.6,0,7);g.fill()}}
 else if(o==='apron'){g.fillStyle=TR.SKIN;g.beginPath();g.moveTo(-10,-120);g.quadraticCurveTo(0,-110,10,-120);g.closePath();g.fill();
  TR.cel(g,q=>{q.beginPath();TW.rr(q,-17,-104,34,50,6)},this.tc==='#2f8f6a'?'#2f8f6a':TW.shade(tc,.85),{b:[6,-110,20,60]});g.strokeStyle='#e9e2d0';g.lineWidth=2;g.beginPath();g.moveTo(-14,-104);g.lineTo(-20,-122);g.moveTo(14,-104);g.lineTo(20,-122);g.stroke();
  g.fillStyle='#fff';g.beginPath();TW.rr(g,-10,-92,20,8,2);g.fill()}
};

TR.Char.prototype.backHair=function(g,t,behind){const h=this.hc,hs=this.hs,sw=this.hair.v*30;g.save();g.translate(this.p.hx.v,this.p.hy.v+this.p.bow.v*22);g.translate(0,-124);g.rotate(this.p.tilt.v*.7);g.translate(0,124);
 const col=this.old&&!this.f&&this.hc==='#8a8a8a'?'#9a9a9a':h;
 if(hs==='long'){TR.cel(g,q=>{q.beginPath();q.moveTo(-48,-190);q.quadraticCurveTo(-58,-130,-46+sw,-86);q.quadraticCurveTo(-30,-78,-20,-92);q.lineTo(20,-92);q.quadraticCurveTo(30,-78,46+sw,-86);q.quadraticCurveTo(58,-130,48,-190);q.closePath()},col,{b:[0,-200,60,120]})}
 else if(hs==='pony'){g.save();g.translate(40,-214);g.rotate(-.15+sw*.02+Math.sin(t*2.2+this.seed)*.07);TR.cel(g,q=>{q.beginPath();q.moveTo(-6,-4);q.quadraticCurveTo(34,0,30,56);q.quadraticCurveTo(24,72,12,62);q.quadraticCurveTo(16,24,-8,12);q.closePath()},col,{b:[10,0,30,80]});g.restore()}
 else if(hs==='bob'){TR.cel(g,q=>{q.beginPath();q.moveTo(-50,-188);q.quadraticCurveTo(-56,-150,-48+sw*.2,-132);q.quadraticCurveTo(0,-124,48+sw*.2,-132);q.quadraticCurveTo(56,-150,50,-188);q.closePath()},col,{b:[0,-200,60,80]})}
 else if(hs==='bun'){g.beginPath();g.arc(0,-232,15,0,7);g.fillStyle=col;g.fill();g.strokeStyle=TR.out(col);g.lineWidth=2.2;g.stroke()}
 g.restore()};

TR.Char.prototype.head=function(g,t){const p=this.p,tw=p.turn.v*6,E=this.emo;const h=this.hc,hd=TR.out(h);
 /* ears */
 for(const sd of [-1,1]){g.fillStyle=TR.SKIN;g.beginPath();g.ellipse(sd*44+tw*.3,-170,6,9,0,0,7);g.fill();g.strokeStyle=TR.out(TR.SKIN2);g.lineWidth=2;g.stroke()}
 /* face: round top, soft chin */
 const face=q=>{q.beginPath();q.moveTo(-45,-182);q.bezierCurveTo(-46,-150,-32,-128,0+tw*.4,-124);q.bezierCurveTo(32,-128,46,-150,45,-182);q.bezierCurveTo(44,-228,-44,-228,-45,-182);q.closePath()};
 TR.cel(g,face,TR.SKIN,{oc:TR.out(TR.SKIN2),shp:q=>{q.moveTo(20+tw,-230);q.bezierCurveTo(44,-190,40,-140,6,-120);q.lineTo(60,-120);q.lineTo(60,-230);q.closePath()},k:.94});
 /* shadow under the fringe */
 g.save();face(g);g.clip();g.fillStyle='rgba(200,120,110,.22)';g.beginPath();g.ellipse(tw,-196,44,13,0,0,7);g.fill();g.restore();
 /* blush */
 const bh=p.bh.v;g.save();g.globalAlpha=Math.min(1,bh*.75);g.fillStyle='#ff8c9a';for(const sd of [-1,1]){g.beginPath();g.ellipse(sd*27+tw,-150,9,5,0,0,7);g.fill()}
 if(bh>.8){g.strokeStyle='#e86a7a';g.lineWidth=1.3;g.globalAlpha=(bh-.8)*4;for(const sd of [-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(sd*22+i*4+tw,-147);g.lineTo(sd*22+i*4-3+tw,-153);g.stroke()}}g.restore();
 /* eyes */
 for(const sd of [-1,1])this.eye(g,sd*19+tw,-166,sd);
 /* nose */
 g.strokeStyle='rgba(190,110,100,.8)';g.lineWidth=1.6;g.beginPath();g.moveTo(1+tw*1.1,-155);g.lineTo(-1+tw*1.1,-152);g.stroke();
 /* mouth: closed, small, open, wide "a" */
 this.mouth(g,tw*1.05,-142);
 /* glasses */
 if(this.acc==='glasses'){g.strokeStyle='#2c2a34';g.lineWidth=2;for(const sd of [-1,1]){g.beginPath();TW.rr(g,sd*19+tw-12,-177,24,20,7);g.stroke()}g.beginPath();g.moveTo(-7+tw,-169);g.lineTo(7+tw,-169);g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(-24+tw,-176);g.lineTo(-16+tw,-176);g.lineTo(-26+tw,-160);g.closePath();g.fill()}
 /* front hair */
 this.frontHair(g,t,tw);
 /* brows */
 const bl=p.bl.v,bt=p.bt.v;g.globalAlpha=.92;g.strokeStyle=TW.shade(h,.62);g.lineCap='round';g.lineWidth=3.2;
 for(const sd of [-1,1]){const x=sd*19+tw,y=-189-bl;g.save();g.translate(x,y);g.rotate(-sd*bt*.32);g.beginPath();g.moveTo(-sd*9,1);g.quadraticCurveTo(0,-3.5,sd*9,0.5);g.stroke();g.restore()}
 g.globalAlpha=1;
 if(this.acc==='cap'){TR.cel(g,q=>{q.beginPath();q.moveTo(-46,-200);q.bezierCurveTo(-44,-246,44,-246,46,-200);q.closePath()},this.tc,{b:[10,-250,50,60]});g.fillStyle=TW.shade(this.tc,.7);g.beginPath();g.ellipse(tw*.6,-200,52,7,0,0,7);g.fill()}
 if(this.acc==='clip'){g.save();g.translate(30+tw,-208);g.rotate(-.5);g.fillStyle='#ffd166';g.beginPath();TW.rr(g,-9,-4,18,8,3);g.fill();g.strokeStyle='#c99a2e';g.lineWidth=1.4;g.stroke();g.restore()}
};
TR.Char.prototype.eye=function(g,x,y,sd){const p=this.p,eo=TW.clamp(p.eo.v,0,1.25),es=p.es.v,w=this.f?12:11.2,hh=this.f?15:14;const ec=this.ec;
 const lx=TW.clamp(p.lookX.v,-5,5)*.7,ly=TW.clamp(p.lookY.v,-5,5)*.6;
 if(es>.45||eo<.12){/* happy closed ^ or shut */g.strokeStyle='#2a1a1c';g.lineWidth=3.2;g.lineCap='round';g.beginPath();if(es>.45){g.moveTo(x-w,y+3);g.quadraticCurveTo(x,y-11,x+w,y+3)}else{g.moveTo(x-w,y+2);g.quadraticCurveTo(x,y+6,x+w,y+2)}g.stroke();
  if(this.f&&es>.45){g.beginPath();g.moveTo(x+sd*w,y+1);g.lineTo(x+sd*(w+4),y-3);g.stroke()}return}
 g.save();const H=hh*eo;g.beginPath();g.ellipse(x,y,w,H,0,0,7);g.fillStyle='#fff';g.fill();g.clip();
 /* iris with gradient, pupil, two highlights */
 const ir=w*.78*Math.max(.8,p.ps.v>1?1:1),ix=x+lx,iy=y+ly+1;const gr=g.createLinearGradient(ix,iy-ir,ix,iy+ir);gr.addColorStop(0,TW.shade(ec,.45));gr.addColorStop(.55,ec);gr.addColorStop(1,TW.shade(ec,1.45));
 g.fillStyle=gr;g.beginPath();g.ellipse(ix,iy,ir,ir*1.18,0,0,7);g.fill();
 g.fillStyle='#1a1220';g.beginPath();g.ellipse(ix,iy+1,ir*.45*p.ps.v,ir*.55*p.ps.v,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.ellipse(ix-ir*.38,iy-ir*.45,ir*.32,ir*.38,0,0,7);g.fill();g.beginPath();g.arc(ix+ir*.42,iy+ir*.42,ir*.16,0,7);g.fill();
 /* eyelid shadow */
 g.fillStyle='rgba(120,70,90,.12)';g.beginPath();g.ellipse(x,y-H*1.05,w*1.1,H*.32,0,0,7);g.fill();g.restore();
 /* upper lash line */
 g.strokeStyle='#2a1a1c';g.lineCap='round';g.lineWidth=this.f?3.6:3;g.beginPath();g.moveTo(x-sd*(w+.5),y-H*.25);g.quadraticCurveTo(x-sd*2,y-H-4,x+sd*(w+1.5),y-H*.5);g.stroke();
 if(this.f){g.lineWidth=2;g.beginPath();g.moveTo(x+sd*(w),y-H*.4);g.lineTo(x+sd*(w+4),y-H*.75);g.stroke()}
 g.lineWidth=1.3;g.strokeStyle='rgba(42,26,28,.55)';g.beginPath();g.moveTo(x-w*.55,y+H*.95);g.quadraticCurveTo(x,y+H*1.08,x+w*.55,y+H*.95);g.stroke()};
TR.Char.prototype.mouth=function(g,x,y){const k=this.mShape||0,mc=this.p.mc.v,E=this.emo;g.lineCap='round';g.lineJoin='round';
 const ink='#6a2430',fill='#7a2236';
 if(k===0){/* closed */g.strokeStyle=ink;g.lineWidth=2.2;g.beginPath();if(E==='surprised'){g.ellipse(x,y+1,3.2,4,0,0,7);g.fillStyle=fill;g.fill();g.lineWidth=1.4;g.stroke()}else if(E==='angry'){g.moveTo(x-6,y+1.5);g.lineTo(x-2.5,y-.5);g.lineTo(x+1,y+1.5);g.lineTo(x+5,y-.5);g.stroke()}else{const c=TW.clamp(mc,-1,1);g.moveTo(x-6,y-c*1.2);g.quadraticCurveTo(x,y+c*4.2,x+6,y-c*1.2);g.stroke()}return}
 /* small, open, wide "a": a soft D shape, top edge gently curved by the mood; it never reaches the chin */
 const W=[0,3.6,5.2,6.6][k],D=[0,3.4,6,8.4][k],up=TW.clamp(mc,-1,1)*.8;
 g.beginPath();g.moveTo(x-W,y-.5+up*.4);g.quadraticCurveTo(x,y-1.2-up*.6,x+W,y-.5+up*.4);g.bezierCurveTo(x+W*.95,y+D*.7,x+W*.45,y+D,x,y+D);g.bezierCurveTo(x-W*.45,y+D,x-W*.95,y+D*.7,x-W,y-.5+up*.4);g.closePath();
 g.fillStyle=fill;g.fill();g.save();g.clip();
 g.fillStyle='#ff8f9a';g.beginPath();g.ellipse(x,y+D+.5,W*.62,D*.42,0,0,7);g.fill();
 if(k===3){g.fillStyle='#fff';g.beginPath();g.ellipse(x,y-1.4,W*.8,1.9,0,0,7);g.fill()}
 g.restore();g.strokeStyle=ink;g.lineWidth=1.5;g.stroke()};
TR.Char.prototype.frontHair=function(g,t,tw){const h=this.hc,hs=this.hs,sw=this.hair.v*14+Math.sin(t*1.7+this.seed)*.8;const col=h;
 const top=q=>{q.moveTo(-50,-180);q.bezierCurveTo(-56,-244,56,-244,50,-180)};
 let path;
 if(hs==='spiky')path=q=>{q.beginPath();q.moveTo(-50,-176);q.bezierCurveTo(-58,-250,58,-250,50,-176);q.lineTo(44,-186);q.lineTo(40,-170+sw);q.lineTo(30,-196);q.lineTo(20,-178+sw);q.lineTo(10,-200);q.lineTo(-2+tw*.5,-180+sw);q.lineTo(-12,-202);q.lineTo(-22,-180+sw);q.lineTo(-30,-198);q.lineTo(-40,-174+sw);q.lineTo(-44,-188);q.closePath()};
 else if(hs==='neat')path=q=>{q.beginPath();q.moveTo(-48,-178);q.bezierCurveTo(-54,-244,54,-244,48,-178);q.quadraticCurveTo(30,-212,-6+tw*.4,-208);q.quadraticCurveTo(-30,-206,-40,-190);q.quadraticCurveTo(-44,-182,-48,-178);q.closePath()};
 else if(hs==='short')path=q=>{q.beginPath();q.moveTo(-49,-176);q.bezierCurveTo(-56,-246,56,-246,49,-176);q.quadraticCurveTo(40,-190,34,-186+sw);q.quadraticCurveTo(26,-200,14,-188+sw);q.quadraticCurveTo(4,-204,-8,-190+sw);q.quadraticCurveTo(-22,-204,-30,-186+sw);q.quadraticCurveTo(-40,-192,-49,-176);q.closePath()};
 else if(hs==='bob'||hs==='bun')path=q=>{q.beginPath();q.moveTo(-50,-150);q.bezierCurveTo(-60,-250,60,-250,50,-150);q.quadraticCurveTo(46,-178,40,-186+sw);q.quadraticCurveTo(10,-176,0+tw*.4,-196+sw);q.quadraticCurveTo(-14,-180,-40,-186+sw);q.quadraticCurveTo(-46,-178,-50,-150);q.closePath()};
 else /* long, pony */path=q=>{q.beginPath();q.moveTo(-50,-140);q.bezierCurveTo(-62,-252,62,-252,50,-140);q.quadraticCurveTo(46,-176,38,-188+sw);q.quadraticCurveTo(24,-182,18,-196+sw);q.quadraticCurveTo(8,-180,-2+tw*.4,-198+sw);q.quadraticCurveTo(-16,-180,-26,-194+sw);q.quadraticCurveTo(-36,-182,-40,-186+sw);q.quadraticCurveTo(-46,-176,-50,-140);q.closePath()};
 g.save();g.translate(tw*.5,0);
 TR.cel(g,path,this.old&&!this.f&&h==='#8a8a8a'?'#a0a0a8':col,{shp:q=>{q.moveTo(14,-260);q.bezierCurveTo(60,-230,60,-170,40,-130);q.lineTo(80,-130);q.lineTo(80,-260);q.closePath()},k:.78,
  hl:q=>{q.ellipse(-14,-226,22,6,-.25,0,7)},hla:.32,lw:2.4});
 /* a few strand lines, kept inside the hair */
 g.save();path(g);g.clip();g.strokeStyle=TW.shade(col,.7);g.lineWidth=1.3;g.beginPath();g.moveTo(-20,-220);g.quadraticCurveTo(-26,-204,-24,-192);g.moveTo(16,-222);g.quadraticCurveTo(22,-208,20,-196);g.stroke();g.restore();
 g.restore()};

/* the cat */
TR.Char.prototype.drawCat=function(g,t){const p=this.p,S=this.sc*.95;g.save();g.translate(p.x.v,this.y);g.scale(S,S);
 g.save();g.globalAlpha=.2;g.fillStyle='#1a1030';g.beginPath();g.ellipse(0,2,34,7,0,0,7);g.fill();g.restore();
 g.translate(0,-p.hop.v);g.scale(2-p.sq.v,p.sq.v);const fur='#f0a050',fd=TR.out(fur);
 /* tail sways */
 const tw=Math.sin(t*2.1+this.seed)*.4;g.save();g.translate(22,-14);g.rotate(tw);g.strokeStyle=fd;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(30,-6,28,-40);g.stroke();g.strokeStyle=fur;g.lineWidth=8;g.stroke();g.strokeStyle='#fff7ea';g.lineWidth=8;g.beginPath();g.moveTo(28,-34);g.lineTo(28,-40);g.stroke();g.restore();
 TR.cel(g,q=>{q.beginPath();q.ellipse(0,-26,28,26*(1+this.breath*.02),0,0,7)},fur,{b:[8,-60,30,60]});
 g.fillStyle='#fff7ea';g.beginPath();g.ellipse(0,-20,15,17,0,0,7);g.fill();
 g.save();g.translate(p.hx.v,-60+p.hy.v);g.rotate(p.tilt.v);
 for(const sd of [-1,1]){g.fillStyle=fur;g.beginPath();g.moveTo(sd*26,-8);g.lineTo(sd*22,-34);g.lineTo(sd*6,-18);g.closePath();g.fill();g.strokeStyle=fd;g.lineWidth=2;g.stroke();g.fillStyle='#ffb3c0';g.beginPath();g.moveTo(sd*21,-12);g.lineTo(sd*20,-26);g.lineTo(sd*11,-17);g.closePath();g.fill()}
 TR.cel(g,q=>{q.beginPath();q.ellipse(0,0,30,24,0,0,7)},fur,{b:[10,-30,30,60]});
 g.strokeStyle=TW.shade(fur,.75);g.lineWidth=2.4;for(const x of [-8,0,8]){g.beginPath();g.moveTo(x,-23);g.lineTo(x,-15);g.stroke()}
 const eo=TW.clamp(p.eo.v,0,1.2);for(const sd of [-1,1]){const x=sd*12;if(eo<.25||p.es.v>.45){g.strokeStyle='#2a1a1c';g.lineWidth=2.6;g.beginPath();g.moveTo(x-6,0);g.quadraticCurveTo(x,p.es.v>.45?-6:3,x+6,0);g.stroke()}else{g.fillStyle='#3a2a1a';g.beginPath();g.ellipse(x,0,5.5,7*eo,0,0,7);g.fill();g.fillStyle='#9ad06a';g.beginPath();g.ellipse(x,1,4,5.5*eo,0,0,7);g.fill();g.fillStyle='#1a1a1a';g.beginPath();g.ellipse(x,1,1.6,5*eo,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-1.6,-2*eo,1.6,0,7);g.fill()}}
 g.fillStyle='#ff8fa0';g.beginPath();g.moveTo(-3,6);g.lineTo(3,6);g.lineTo(0,9);g.closePath();g.fill();
 const m=p.mouth.v;g.strokeStyle='#5a2a2a';g.lineWidth=1.8;g.beginPath();g.moveTo(-6,11);g.quadraticCurveTo(-3,15,0,10);g.quadraticCurveTo(3,15,6,11);g.stroke();if(m>.15){g.fillStyle='#7a2236';g.beginPath();g.ellipse(0,15,4,3+m*4,0,0,7);g.fill()}
 g.strokeStyle='rgba(60,40,30,.6)';g.lineWidth=1;for(const sd of [-1,1])for(const k of [-2,2]){g.beginPath();g.moveTo(sd*16,8+k);g.lineTo(sd*34,6+k*2);g.stroke()}
 if(p.bh.v>.5){g.fillStyle='rgba(255,140,154,.5)';for(const sd of [-1,1]){g.beginPath();g.ellipse(sd*18,8,5,3,0,0,7);g.fill()}}
 g.restore();
 for(const sd of [-1,1]){g.fillStyle='#fff7ea';g.beginPath();g.ellipse(sd*11,-2,8,6,0,0,7);g.fill();g.strokeStyle=fd;g.lineWidth=1.6;g.stroke()}
 g.restore()};

/* props in a hand */
TR.prop=function(g,pr,x,y){g.save();g.translate(x,y);
 if(pr==='cup'){g.fillStyle='#fff';g.beginPath();TW.rr(g,-7,-14,14,15,3);g.fill();g.strokeStyle='#9aa';g.lineWidth=1.6;g.stroke();g.fillStyle='#8a5a3a';g.fillRect(-6,-13,12,3)}
 else if(pr==='phone'){g.fillStyle='#2a2e3a';g.beginPath();TW.rr(g,-6,-18,12,20,3);g.fill();g.fillStyle='#7fc0ff';g.fillRect(-4.5,-16,9,14)}
 else if(pr==='book'){g.fillStyle='#d9545b';g.beginPath();TW.rr(g,-11,-16,22,16,2);g.fill();g.fillStyle='#fff';g.fillRect(-9,-14,18,3)}
 else if(pr==='umbrella'){g.strokeStyle='#5a4a3a';g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,-60);g.stroke();g.fillStyle='#5aa0e0';g.beginPath();g.moveTo(-34,-58);g.quadraticCurveTo(0,-96,34,-58);g.closePath();g.fill()}
 g.restore()};
