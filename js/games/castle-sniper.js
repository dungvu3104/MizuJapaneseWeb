/* Mizu Japanese · Castle Sniper */
/* ---------- Castle Sniper ---------- */
const FLANES=[-4,0,4];
const FP={sc:null,cam:null,ens:[],aim:{x:.5,y:.62},cool:0,wave:null,wait:0,shake:0,z:0,scope:false,auto:null,lp:null};
GX.fps.G=FP;
FP.setup=function(){if(FP.sc||!window.THREE)return;const T=THREE,{M,ol,tex,star}=toonKit(T);const sc=new T.Scene();FP.sc=sc;
 sc.background=skyTex(T,'#3f8fe0','#8fd0ff','#eef9ff',(x,w,h)=>{for(let i=0;i<8;i++){const cx=Math.random()*w,cy=h*(.08+Math.random()*.4);x.fillStyle='rgba(255,255,255,.92)';[[0,0,40],[34,6,30],[-32,8,28],[12,-16,26]].forEach(([a,b,r])=>{x.beginPath();x.arc(cx+a,cy+b,r,0,7);x.fill()})}});
 sc.fog=new T.Fog(0xd6eeff,70,230);FP.skies=[sc.background,
  skyTex(T,'#4a3a8c','#ff8a7a','#ffd49a',(x,w,h)=>{x.fillStyle='rgba(255,240,200,.95)';x.beginPath();x.arc(w*.72,h*.5,46,0,7);x.fill();for(let i=0;i<7;i++){const cx=Math.random()*w,cy=h*(.1+Math.random()*.35);x.fillStyle='rgba(255,190,200,.7)';[[0,0,36],[30,6,26],[-28,8,24]].forEach(([a,b,r])=>{x.beginPath();x.arc(cx+a,cy+b,r,0,7);x.fill()})}}),
  skyTex(T,'#0b1033','#1d2a66','#3b4a8a',(x,w,h)=>{for(let i=0;i<260;i++){x.fillStyle=`rgba(255,255,255,${.4+Math.random()*.6})`;const r=Math.random()*1.6+.4;x.fillRect(Math.random()*w,Math.random()*h*.7,r,r)}x.fillStyle='#fff6d0';x.beginPath();x.arc(w*.25,h*.2,34,0,7);x.fill();x.fillStyle='#1d2a66';x.beginPath();x.arc(w*.25+14,h*.2-8,30,0,7);x.fill()})];
 const cam=new T.PerspectiveCamera(52,.56,.05,320);cam.position.set(0,22,12);sc.add(cam);FP.cam=cam;
 const bc=new T.PerspectiveCamera(52,.56,.05,320);bc.position.copy(cam.position);bc.lookAt(0,0,-14);bc.updateMatrixWorld();FP.bcam=bc;cam.quaternion.copy(bc.quaternion);
 const hl=new T.HemisphereLight(0xfff8e8,0x5f8a4a,.9);sc.add(hl);const dl=new T.DirectionalLight(0xfff2d8,.7);dl.position.set(-6,14,8);sc.add(dl);FP.hl=hl;FP.dl=dl;
 /* meadow and stone road */
 const grass=tex(256,256,x=>{x.fillStyle='#7cc35a';x.fillRect(0,0,256,256);for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#6db04c':'#8fd46a';x.fillRect(Math.random()*256,Math.random()*256,3,6)}});grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(18,18);
 const gnd=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshLambertMaterial({map:grass}));gnd.rotation.x=-Math.PI/2;gnd.position.set(0,-.02,-50);sc.add(gnd);
 const road=tex(256,256,x=>{x.fillStyle='#dccb9f';x.fillRect(0,0,256,256);x.strokeStyle='#b8a37a';x.lineWidth=5;for(let y=0;y<256;y+=48){const o=(y/48)%2?30:0;for(let xx=-o;xx<256;xx+=60){x.strokeRect(xx+4,y+4,52,40)}}});road.wrapS=road.wrapT=T.RepeatWrapping;road.repeat.set(2,15);
 const rd=new T.Mesh(new T.PlaneGeometry(12,96),new T.MeshLambertMaterial({map:road}));rd.rotation.x=-Math.PI/2;rd.position.set(0,0,-34);sc.add(rd);
 /* old town houses: white walls, wood beams, tiled roofs */
 const wallM=M(0xf4ecdc),woodM=M(0x6b4a33),roofA=M(0x3d5468),roofB=M(0x8a3b2e),lantM=new T.MeshBasicMaterial({color:0xff7a4a});FP.lantM=lantM;
 for(let i=0;i<11;i++)[-1,1].forEach(s=>{if(i===4)return;const h=3+Math.random()*2.5,z=-i*8+2,x0=s*(8.6+Math.random()*.6);
  const b=ol(new T.Mesh(new T.BoxGeometry(4,h,5),wallM),1.02);b.position.set(x0,h/2,z);sc.add(b);(FP.houses=FP.houses||[]).push({x:x0,z,s,h});
  const beam=new T.Mesh(new T.BoxGeometry(4.1,.28,5.1),woodM);beam.position.set(x0,h*.55,z);sc.add(beam);
  const dr=new T.Mesh(new T.PlaneGeometry(1.4,1.9),woodM);dr.position.set(x0-s*2.01,.95,z);dr.rotation.y=-s*Math.PI/2;sc.add(dr);
  const r=ol(new T.Mesh(new T.ConeGeometry(3.9,1.9,4),(i+(s>0?1:0))%3?roofA:roofB),1.03);r.rotation.y=Math.PI/4;r.position.set(x0,h+.95,z);sc.add(r);
  const l=new T.Mesh(new T.SphereGeometry(.3,12,10),lantM);l.scale.y=1.3;l.position.set(s*6.3,2.4,z-2);sc.add(l)});
 /* cherry trees on the meadow */
 const trunkM=M(0x6b4a33),bloss=[M(0xffc4d6),M(0xffd9e4),M(0xffb0c8)];
 for(let i=0;i<30;i++){const s=i%2?1:-1,x0=s*(30+Math.random()*16),z=6-Math.random()*80;const tr=new T.Group();const tk=new T.Mesh(new T.CylinderGeometry(.25,.35,2.4,7),trunkM);tk.position.y=1.2;tr.add(tk);const cr=ol(new T.Mesh(new T.IcosahedronGeometry(1.8,0),bloss[i%3]),1.04);cr.position.y=3.2;tr.add(cr);tr.position.set(x0,0,z);tr.scale.setScalar(.8+Math.random()*.7);sc.add(tr)}
 /* hills, snowy mountain and a far castle */
 [[-70,-120,44],[0,-135,58],[64,-112,40],[-30,-100,28],[34,-98,26]].forEach(([x,z,r],i)=>{const h=new T.Mesh(new T.SphereGeometry(r,20,12),M(i<3?0x67a865:0x86c86a));h.scale.y=.42;h.position.set(x,-r*.1,z);sc.add(h)});
 const mt=new T.Mesh(new T.ConeGeometry(46,52,7),M(0x8aa6c8));mt.position.set(-30,22,-175);sc.add(mt);const cap=new T.Mesh(new T.ConeGeometry(15.4,17.4,7),M(0xffffff));cap.position.set(-30,39.3,-175);sc.add(cap);
 const fc=new T.Group();[[6,3,0xf4ecdc],[4.6,2.4,0xf4ecdc],[3.2,2,0xf4ecdc]].reduce((y,[w,h,c])=>{const b=new T.Mesh(new T.BoxGeometry(w,h,w),M(c));b.position.y=y+h/2;const r=new T.Mesh(new T.ConeGeometry(w*.85,1.2,4),roofA);r.rotation.y=Math.PI/4;r.position.y=y+h+.4;fc.add(b,r);return y+h+.4},0);fc.position.set(34,9,-110);fc.scale.setScalar(1.6);sc.add(fc);
 /* torii gate at the end of the road */
 const toriM=M(0xe8432d);const tg=new T.Group();[-2.6,2.6].forEach(x=>{const p=ol(new T.Mesh(new T.CylinderGeometry(.3,.34,7,12),toriM));p.position.set(x,3.5,0);tg.add(p)});const k=ol(new T.Mesh(new T.BoxGeometry(7.4,.5,.7),M(0x2a2238)));k.position.y=7.1;const k2=ol(new T.Mesh(new T.BoxGeometry(6.4,.35,.5),toriM));k2.position.y=6;tg.add(k,k2);tg.position.z=-60;sc.add(tg);
 /* your castle tower: balcony rail and the roof below it */
 const red=M(0xc8352a),gold=M(0xffcf4a);
 const rail=ol(new T.Mesh(new T.BoxGeometry(9,.22,.22),red),1.08);rail.position.set(0,19.9,10.9);sc.add(rail);
 for(let x=-4;x<=4;x+=1.6){const p=new T.Mesh(new T.BoxGeometry(.18,1.2,.18),red);p.position.set(x,19.35,10.9);sc.add(p)}
 const flr=new T.Mesh(new T.BoxGeometry(9.4,.3,2),woodM);flr.position.set(0,18.7,11.8);sc.add(flr);
 const eave=ol(new T.Mesh(new T.BoxGeometry(16,.7,5),roofA),1.02);eave.position.set(0,15.5,11);eave.rotation.x=-.25;sc.add(eave);
 const ridge=new T.Mesh(new T.BoxGeometry(16.2,.25,.3),gold);ridge.position.set(0,15.1,8.6);sc.add(ridge);
 const tower=new T.Mesh(new T.BoxGeometry(12,15,8),wallM);tower.position.set(0,7.5,16);sc.add(tower);
 /* sniper rifle */
 const gun=new T.Group();const stock=ol(new T.Mesh(new T.BoxGeometry(.11,.14,.44),M(0x8a5a35)),1.05);stock.position.z=.12;
 const bar=ol(new T.Mesh(new T.CylinderGeometry(.03,.036,.95,10),M(0x3a3f4a)),1.08);bar.rotation.x=Math.PI/2;bar.position.set(0,.03,-.52);
 const scp=ol(new T.Mesh(new T.CylinderGeometry(.046,.046,.38,12),M(0xd4a444)),1.06);scp.rotation.x=Math.PI/2;scp.position.set(0,.135,-.12);
 const gr=ol(new T.Mesh(new T.BoxGeometry(.07,.16,.09),woodM),1.05);gr.position.set(0,-.12,.08);gr.rotation.x=.3;
 const gem=new T.Mesh(new T.OctahedronGeometry(.04),new T.MeshBasicMaterial({color:0x7fffd4}));gem.position.set(.065,.02,-.04);
 gun.add(stock,bar,scp,gr,gem);gun.position.set(.3,-.3,-.7);gun.rotation.y=.06;cam.add(gun);FP.gun=gun;
 FP.flash=new T.Sprite(new T.SpriteMaterial({map:star,transparent:true,depthWrite:false,depthTest:false}));FP.flash.scale.setScalar(.2);FP.flash.position.set(.25,-.27,-1.62);FP.flash.visible=false;cam.add(FP.flash);
 FP.tr=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xfff3a0,transparent:true}));FP.tr.visible=false;FP.tr.frustumCulled=false;sc.add(FP.tr);
 /* anime-style townsfolk holding answer signs */
 const skin=M(0xffe0c8),ink=new T.MeshBasicMaterial({color:0x1d1633}),white=new T.MeshBasicMaterial({color:0xffffff}),pink=new T.MeshBasicMaterial({color:0xff9ab4}),legM=M(0x2a2238);
 const looks=[{hair:0x3b6fe0,cloth:0xe8432d,sash:0xffd23f,eye:0x2a6bd6,band:1},{hair:0xeeeefa,cloth:0x2f8f6b,sash:0xff9ac0,eye:0x8a3bd6,hat:1},{hair:0xff8a3d,cloth:0x6a4fc0,sash:0x7fd3ff,eye:0x1f8a4a,tail:1}];
 FP.ens=FLANES.map((x,i)=>{const L=looks[i],o=new T.Group();const mat=M(L.cloth),hairM=M(L.hair);
  const legs=[-1,1].map(s=>{const g=new T.Mesh(new T.CylinderGeometry(.11,.1,.5,8),legM);g.geometry.translate(0,-.25,0);g.position.set(s*.16,.5,0);o.add(g);return g});
  const body=ol(new T.Mesh(new T.ConeGeometry(.55,1.1,14),mat),1.05);body.position.y=.95;o.add(body);
  const sash=new T.Mesh(new T.CylinderGeometry(.31,.33,.16,14),M(L.sash));sash.position.y=1.12;o.add(sash);
  const arms=[-1,1].map(s=>{const a=ol(new T.Mesh(new T.CylinderGeometry(.09,.11,.55,8),mat),1.08);a.geometry.translate(0,-.27,0);a.position.set(s*.32,1.42,0);a.rotation.z=s*.35;o.add(a);return a});
  arms[1].rotation.set(0,0,2.7);
  const head=ol(new T.Mesh(new T.SphereGeometry(.44,20,16),skin),1.05);head.position.y=1.9;o.add(head);
  const cap=ol(new T.Mesh(new T.SphereGeometry(.47,20,12,0,Math.PI*2,0,Math.PI*.55),hairM),1.04);cap.position.y=1.93;cap.rotation.x=-.2;o.add(cap);
  for(let b=-2;b<=2;b++){const c=new T.Mesh(new T.ConeGeometry(.11,.34,6),hairM);c.position.set(b*.15,2.07,.36);c.rotation.set(Math.PI-.35,0,b*.12);o.add(c)}
  [-1,1].forEach(s=>{const sd=new T.Mesh(new T.ConeGeometry(.1,.5,6),hairM);sd.position.set(s*.4,1.75,.12);sd.rotation.z=Math.PI+s*.12;o.add(sd)});
  [-1,1].forEach(s=>{const e=new T.Mesh(new T.SphereGeometry(.1,12,10),new T.MeshBasicMaterial({color:L.eye}));e.scale.set(.8,1.25,.35);e.position.set(s*.16,1.86,.41);o.add(e);const pu=new T.Mesh(new T.SphereGeometry(.05,8,6),ink);pu.scale.set(.8,1.2,.4);pu.position.set(s*.16,1.84,.44);o.add(pu);const h=new T.Mesh(new T.SphereGeometry(.03,8,6),white);h.position.set(s*.16+.03,1.92,.45);o.add(h);const bl=new T.Mesh(new T.SphereGeometry(.06,8,6),pink);bl.scale.set(1.3,.6,.3);bl.position.set(s*.28,1.74,.37);o.add(bl)});
  const mo=new T.Mesh(new T.SphereGeometry(.04,8,6),new T.MeshBasicMaterial({color:0xc2185b}));mo.scale.set(1.4,.7,.4);mo.position.set(0,1.69,.42);o.add(mo);
  if(L.band){const bd=new T.Mesh(new T.TorusGeometry(.45,.05,6,20),M(0xffffff));bd.rotation.x=Math.PI/2-.2;bd.position.y=2.07;o.add(bd)}
  if(L.hat){const ht=ol(new T.Mesh(new T.ConeGeometry(.85,.38,16),M(0xe9c46a)),1.04);ht.position.y=2.42;o.add(ht)}
  if(L.tail){const tl=ol(new T.Mesh(new T.ConeGeometry(.16,.9,8),hairM),1.06);tl.position.set(0,1.9,-.45);tl.rotation.x=-2.5;o.add(tl);const bo=new T.Mesh(new T.SphereGeometry(.1,8,6),M(0xff5fa2));bo.position.set(0,2.15,-.42);o.add(bo)}
  const pole=new T.Mesh(new T.CylinderGeometry(.03,.03,1.4,6),woodM);pole.position.set(.42,2.4,-.05);o.add(pole);
  const cv=document.createElement('canvas');cv.width=512;cv.height=256;const tx=new T.CanvasTexture(cv);const board=new T.Mesh(new T.PlaneGeometry(2.3,1.15),new T.MeshBasicMaterial({map:tx,transparent:true}));board.position.set(.3,3.35,0);board.rotation.x=-.5;board.userData={cv,tex:tx};o.add(board);
  const hit=new T.Mesh(new T.BoxGeometry(1.6,3.9,1.4),new T.MeshBasicMaterial({visible:false}));hit.position.y=1.95;o.add(hit);
  o.scale.setScalar(1.4);
  const shd=new T.Mesh(new T.CircleGeometry(.75,20),new T.MeshBasicMaterial({color:0x1d1633,transparent:true,opacity:.22,depthWrite:false}));shd.rotation.x=-Math.PI/2;shd.position.y=.04;o.add(shd);
  o.userData={i,body,board,mat,hairM,hit,legs,arms,st:'off',t:0,x:x,ph:Math.random()*6};hit.userData.en=o;board.userData.en=o;body.userData.en=o;head.userData.en=o;o.visible=false;sc.add(o);return o});
 /* floating paper lantern: shoot it for a heart */
 const bl=new T.Group();const bb=ol(new T.Mesh(new T.SphereGeometry(.55,16,12),new T.MeshBasicMaterial({color:0xff8a4a})));bb.scale.y=1.25;const rim=new T.Mesh(new T.CylinderGeometry(.3,.3,.14,12),M(0x2a2238));rim.position.y=.72;const rim2=rim.clone();rim2.position.y=-.72;bl.add(bb,rim,rim2);bl.visible=false;bb.userData.en=bl;bl.userData={balloon:1};sc.add(bl);FP.bal=bl;
 /* a sacred rope across the road marks the castle line */
 {const rp=new T.Mesh(new T.CylinderGeometry(.12,.12,13,8),M(0xe8d8a8));rp.rotation.z=Math.PI/2;rp.position.set(0,1.5,-.6);sc.add(rp);
  [-6.6,6.6].forEach(x=>{const po=ol(new T.Mesh(new T.CylinderGeometry(.16,.2,2.2,8),M(0xb0302a)));po.position.set(x,1.1,-.6);sc.add(po)});
  for(let i=-5;i<=5;i++){const sh=new T.Mesh(new T.PlaneGeometry(.32,.6),new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));sh.position.set(i*1.1,1.1,-.58);sc.add(sh)}}
 FP.targets=[...FP.ens.flatMap(e=>[e.userData.hit,e.userData.board,e.userData.body]),bb];
 const zb=$('[data-snb=zoom]'),fb=$('[data-snb=fire]');
 if(zb)zb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(GM.state!=='play'||FP.auto)return;FP.scope=!FP.scope});
 if(fb)fb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(GM.state!=='play'||FP.auto)return;FP.fire()});
 $('#gstage').addEventListener('wheel',e=>{if(curG()!=='fps'||GM.state!=='play'||FP.auto)return;e.preventDefault();FP.scope=e.deltaY<0},{passive:false});
 FP.sparks=mkSparks(T,sc,60);FP.pet=mkPetals(T,sc,70,[44,20,-46,56]);FP.ray=new T.Raycaster()};
FP.bfov=()=>FP.cam.aspect<.8?66:52;
FP.syncB=function(){const b=FP.bcam;b.aspect=FP.cam.aspect;b.fov=FP.bfov();b.updateProjectionMatrix();b.updateMatrixWorld()};
FP.rayAim=function(){FP.syncB();FP.ray.setFromCamera(new THREE.Vector2(FP.aim.x*2-1,-(FP.aim.y*2-1)),FP.bcam);return FP.ray};
FP.scopeUI=function(){const so=$('#gscope'),st=$('#gstage');if(!so)return;const on=GM.state==='play'&&FP.z>.04;so.hidden=!on;if(on){so.style.opacity=Math.min(1,(FP.z-.04)*2.4).toFixed(3);so.style.setProperty('--d',Math.round(Math.min(st.clientWidth,st.clientHeight)*.92)+'px')}st.classList.toggle('scoped',on&&FP.z>.25);const x=$('#gx');if(x)x.style.opacity=FP.z>.25?0:1;const zb=$('[data-snb=zoom]');if(zb&&zb.classList.contains('on')!==FP.scope){zb.classList.toggle('on',FP.scope);zb.querySelector('span').textContent=FP.scope?'Zoom out':'Zoom'}};
FP.start=function(){FP.setup();FP.wave=null;FP.wait=.6;FP.cool=0;FP.z=0;FP.scope=false;FP.auto=null;FP.pt=null;FP.ens.forEach(e=>{e.visible=false;e.userData.st='off'});FP.bal.visible=false;FP.aim={x:.5,y:.62};FP.drawX();gEl('gx',true);gEl('gsnb',true);FP.kick=0;FP.slow=0;FP.phase(0);$('#gprompt').hidden=true};
FP.end=function(){gExtrasOff();FP.wave=null;FP.scope=false;FP.auto=null;FP.z=0;FP.ens.forEach(e=>e.visible=false);FP.bal.visible=false;$('#gstage').classList.remove('scoped')};
FP.drawX=function(){const x=$('#gx');if(!x)return;x.style.left=(FP.aim.x*100)+'%';x.style.top=(FP.aim.y*100)+'%'};
FP.spawn=function(){if(gGoalMet())return;const q=gQuestion(),T=THREE;FP.wave={q,done:false};FP.rush=GM.correct>=4&&(GM.correct+GM.wrong)%6===5;if(FP.rush)gToast('Rush! Less time, double points 急');const order=shuffle([0,1,2]);const pk=FP.pickSpots();FP.tl0=FP.tl=Math.max(8,14-GM.level*.35)*(FP.rush?.7:1);gEl('gtime',true);FP.timeUI();
 FP.ens.forEach((e,i)=>{const u=e.userData;u.st='walk';u.t=0;u.opt=i;u.x=FLANES[order[i]];e.visible=true;e.scale.setScalar(1.4);e.rotation.set(0,0,0);u.sp=pk[order[i]];u.ph=Math.random()*6;e.position.set(u.sp.x,u.sp.y,u.sp.z);u.mat.emissive=new T.Color(0x000000);u.mat.color.setHex([0xe8432d,0x2f8f6b,0x6a4fc0,0x2a6bd6,0xff7a3d,0xd63c8a,0x1f9aa8][Math.floor(Math.random()*7)]);u.hairM.color.setHex([0x3b6fe0,0xeeeefa,0xff8a3d,0x2a2238,0xff9ac0,0x7a4a2a,0x58c4a0][Math.floor(Math.random()*7)]);drawBoard(u.board,q.opts[i],'')});
 const pr=$('#gprompt');pr.hidden=false;pr.className='gprompt';$('#gplab').textContent=q.lab;const pt=$('#gpt');pt.textContent=q.pt;pt.className=q.big?'k jp':'';$('#gps').textContent=q.sub||'';gAnsShow(q,[0,1,2].map(l=>order.indexOf(l)));
 if(GM.hearts<(GM.maxH||3)&&!FP.bal.visible&&Math.random()<.22){FP.bal.visible=true;FP.bal.position.set(-10,9,-16);FP.bal.userData.t=0}};
FP.pickSpots=function(){let sp=(FP.spots||[]).slice();if(sp.length<3)sp=[{x:-3,y:0,z:-12,ax:'x',r:1.5},{x:2,y:0,z:-24,ax:'x',r:1.5},{x:-1,y:0,z:-38,ax:'x',r:1.5},{x:3,y:0,z:-44,ax:'x',r:1.5}];
 for(let k=0;k<40;k++){const c=shuffle(sp),out=[];for(const o of c){if(out.every(x=>Math.hypot(x.x-o.x,x.z-o.z)>6))out.push(o);if(out.length===3)break}if(out.length===3)return out.sort((a,b)=>a.x-b.x)}
 return shuffle(sp).slice(0,3).sort((a,b)=>a.x-b.x)};
FP.timeUI=function(){const g=$('#gtime');if(!g)return;const f=Math.max(0,FP.tl/(FP.tl0||1));const i=g.querySelector('i');if(i)i.style.width=(f*100)+'%';g.classList.toggle('low',f<.3)};
FP.timeUp=function(){const w=FP.wave;if(!w||w.done)return;const q=w.q;w.done=true;gEl('gtime',false);GM.hearts-=gHit(1);GM.combo=gKeep();GM.wrong++;gFlash();sBad();FP.shake=.4;gReveal(false,q,"Time's up! The answer is");gAnsMark(q,-1);$('#gprompt').className='gprompt bad';
 FP.ens.forEach(e=>{const u=e.userData;if(u.st!=='walk')return;u.t=0;if(u.opt===q.a){u.st='show';drawBoard(u.board,q.opts[q.a],'good')}else u.st='flee'});
 if(!GM.missed.some(m=>m.show===q.show))GM.missed.push({show:q.show,say:q.say});GM.retry.push(q.item);gHud();setTimeout(()=>say(q.say),300);FP.wait=2.6;if(GM.hearts<=0)setTimeout(gOver,900)};
FP.setAim=function(e){const r=$('#gstage').getBoundingClientRect();
 if(FP.z>.3&&FP.lp){const k=.25;FP.aim.x+=(e.clientX-FP.lp.x)/r.width*k;FP.aim.y+=(e.clientY-FP.lp.y)/r.height*k}
 else{const off=e.pointerType==='mouse'?0:72;FP.aim.x=(e.clientX-r.left)/r.width;FP.aim.y=(e.clientY-r.top-off)/r.height}
 FP.aim.x=Math.max(.02,Math.min(.98,FP.aim.x));FP.aim.y=Math.max(.04,Math.min(.97,FP.aim.y));FP.lp={x:e.clientX,y:e.clientY};FP.drawX()};
FP.down=function(e){if(GM.state!=='play'||e.target.closest('button')||FP.auto)return;if(e.button===2){FP.scope=!FP.scope;return}if(e.pointerType==='mouse'){FP.setAim(e);FP.fire();return}FP.pt={id:e.pointerId};FP.lp=null;FP.setAim(e);$('#gx').classList.add('on');try{$('#gstage').setPointerCapture(e.pointerId)}catch(_){}};
FP.move=function(e){if(GM.state!=='play'||FP.auto)return;if(FP.pt&&e.pointerId!==FP.pt.id)return;if(FP.pt||e.pointerType==='mouse')FP.setAim(e)};
FP.up=function(e){if(!FP.pt)return;FP.pt=null;$('#gx').classList.remove('on')};
FP.fire=function(){if(GM.state!=='play'||FP.cool>0)return;FP.cool=.3;const T=THREE;FP.gun.userData.k=1;FP.flash.visible=FP.gun.visible;FP.flash.userData.t=.06;sShot();FP.kick=1;FP.shake=Math.max(FP.shake,.12);
 FP.sc.updateMatrixWorld();const ray=FP.rayAim();const hits=ray.intersectObjects(FP.targets.filter(m=>{if(FP._only&&m.userData.en!==FP._only)return false;let o=m;while(o){if(!o.visible)return false;o=o.parent}return true}),false);
 const muzzle=new T.Vector3(.25,-.27,-1.6).applyMatrix4(FP.cam.matrixWorld);const end=hits.length?hits[0].point:ray.ray.at(90,new T.Vector3());
 FP.tr.geometry.setFromPoints([muzzle,end]);FP.tr.visible=true;FP.tr.material.opacity=1;FP.tr.userData.t=.14;
 if(!hits.length){sparkAt(FP.sparks,end,3,2);return}
 const exact=hits.find(h=>h.object.userData.cv||h.object.userData.en&&h.object!==h.object.userData.en.userData.hit)||hits[0];const en=exact.object.userData.en;sparkAt(FP.sparks,exact.point,6,3);
 if(en===FP.bal){FP.bal.visible=false;FP.hitMark('+1 ♥');GM.hearts=Math.min(GM.maxH||3,GM.hearts+1);gHud();gToast('Lantern! +1 heart');sCoin();sparkAt(FP.sparks,exact.point,16,5);return}
 const w=FP.wave;if(!w||w.done||en.userData.st!=='walk')return;FP.resolve(en,exact.object===en.userData.board)};
FP.phase=function(n,say){const i=n%3,P=[{f:0xd6eeff,h:0xfff8e8,hi:.9,d:0xfff2d8,di:.7,l:0xff7a4a},{f:0xffc2a8,h:0xffd6b8,hi:.85,d:0xff9a5a,di:.65,l:0xff9a4a},{f:0x26346a,h:0x8a98ff,hi:.6,d:0xa8b8ff,di:.35,l:0xffc04a}][i];FP.sc.background=FP.skies[i];FP.sc.fog.color.setHex(P.f);FP.hl.color.setHex(P.h);FP.hl.intensity=P.hi;FP.dl.color.setHex(P.d);FP.dl.intensity=P.di;FP.lantM.color.setHex(P.l);if(say){gToast(['Morning again 朝 · Stage '+(n+1),'Sunset 夕暮れ · Stage '+(n+1),'Night 夜 · Stage '+(n+1)][i]);beep(523,.15,'triangle');setTimeout(()=>beep(784,.25,'triangle'),140)}};
FP.hitMark=function(txt,bad){const h=$('#ghit');if(!h)return;const z=FP.z>.25;h.style.left=(z?50:FP.aim.x*100)+'%';h.style.top=(z?50:FP.aim.y*100)+'%';h.className='ghit'+(bad?' bad':'');h.querySelector('b').textContent=txt||'';void h.offsetWidth;h.classList.add('on')};
FP.pickLane=function(l){const w=FP.wave;if(!w||w.done||FP.auto)return;const en=FP.ens[(GM.ansOrder||[])[l]];if(!en||!en.visible||en.userData.st!=='walk')return;FP.auto={en,t:0};FP.scope=true;FP.pt=null};
FP.aimAt=function(en){FP.syncB();const p=en.position.clone();p.y+=2.4;p.project(FP.bcam);FP.aim.x=Math.max(.02,Math.min(.98,(p.x+1)/2));FP.aim.y=Math.max(.04,Math.min(.97,(1-p.y)/2));FP.drawX()};
FP.resolve=function(en,bull){const w=FP.wave,q=w.q,u=en.userData,ok=u.opt===q.a,pr=$('#gprompt');w.done=true;gEl('gtime',false);gAnsMark(q,u.opt);
 if(ok){GM.combo++;GM.correct++;GM.coinN++;const pts=(10+5*Math.min(GM.combo-1,10)+(bull?10:0)+Math.round(Math.max(0,FP.tl||0)))*(FP.rush?2:1);if(bull)GM.bulls++;GM.score+=pts;FP.hitMark((bull?'Bullseye! ':'')+'+'+pts);FP.slow=.45;if(GM.correct%8===0)FP.phase(GM.correct/8,true);GM.level=gLv0()+Math.floor(GM.correct/5);u.st='pop';u.t=0;drawBoard(u.board,q.opts[u.opt],'good');sparkAt(FP.sparks,en.position.clone().setY(2.5),26,6);FP.ens.forEach(e=>{if(e!==en&&e.userData.st==='walk'){e.userData.st='flee';e.userData.t=0}});pr.className='gprompt good';gReveal(true,q);sGood()}
 else{FP.hitMark('',1);GM.hearts-=gHit(1);GM.combo=gKeep();GM.wrong++;u.st='flash';u.t=0;u.mat.emissive.setHex(0x8a0020);drawBoard(u.board,q.opts[u.opt],'bad');const c=FP.ens.find(e=>e.userData.opt===q.a);if(c){drawBoard(c.userData.board,q.opts[q.a],'good');c.userData.st='show';c.userData.t=0}FP.ens.forEach(e=>{if(e.userData.st==='walk'){e.userData.st='flee';e.userData.t=0}});pr.className='gprompt bad';gReveal(false,q);sBad();FP.shake=.4;gFlash();
  if(!GM.missed.some(m=>m.show===q.show))GM.missed.push({show:q.show,say:q.say});GM.retry.push(q.item);if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}}
 setTimeout(()=>say(q.say),ok?120:300);gHud();FP.wait=ok?1.2:2.6;if(GM.hearts<=0)setTimeout(gOver,900)};
FP.step=function(dt,t){if(GM.state==='pause')dt=0;const play=GM.state==='play';const cam=FP.cam,T=THREE;
 FP.cool=Math.max(0,FP.cool-dt);const gk=FP.gun.userData.k||0;FP.gun.position.z=-.7+gk*.1;FP.gun.rotation.x=gk*.3;FP.gun.userData.k=Math.max(0,gk-dt*7);
 if(FP.flash.visible){FP.flash.userData.t-=dt;if(FP.flash.userData.t<=0)FP.flash.visible=false}
 if(FP.tr.visible){FP.tr.userData.t-=dt;FP.tr.material.opacity=Math.max(0,FP.tr.userData.t*7);if(FP.tr.userData.t<=0)FP.tr.visible=false}
 if(FP.auto){const a=FP.auto;if(!play||!FP.wave||FP.wave.done||a.en.userData.st!=='walk'){FP.auto=null;FP.scope=false}else{FP.aimAt(a.en);a.t+=dt;if(a.t>.5&&FP.z>.8){FP.auto=null;FP.cool=0;FP._only=a.en;FP.fire();FP._only=null;if(FP.wave&&!FP.wave.done&&['walk','show','flash','idle'].includes(a.en.userData.st))FP.resolve(a.en);FP.scope=false}}}
 const v=Math.min(2.6,1.5+GM.level*.1)*(FP.rush?1.5:1);const rdt=dt;FP.slow=Math.max(0,(FP.slow||0)-dt);if(FP.slow>0)dt*=.3;
 if(play){const w=FP.wave;if(!w){FP.wait-=dt;if(FP.wait<=0)FP.spawn()}else if(!w.done){FP.tl-=dt;FP.timeUI();if(FP.tl<=0)FP.timeUp()}else if(w.done){FP.wait-=dt;if(FP.wait<=0&&FP.ens.every(e=>!e.visible||e.userData.st==='off')){FP.wave=null;FP.wait=.3;$('#gprompt').hidden=true;gEl('gans',false)}}
  if(FP.bal.visible){const b=FP.bal;b.userData.t+=dt;b.position.x+=dt*1.5;b.position.y=9+Math.sin(b.userData.t*2)*.5;if(b.position.x>10)b.visible=false}}
 else if(GM.state!=='pause'&&!FP.wave){FP.ens.forEach((e,i)=>{const u=e.userData;e.visible=true;u.st='idle';u.sp=null;e.scale.setScalar(1.4);e.position.set(FLANES[i]+Math.sin(t*.5+i*2)*.8,0,-18-i*5)})}
 for(const e of FP.ens){const u=e.userData;if(!e.visible)continue;u.t+=dt;const sw=Math.sin(t*7+u.ph);
  if(u.st==='walk'||u.st==='idle'){e.position.y=Math.abs(sw)*.08;u.legs[0].rotation.x=sw*.5;u.legs[1].rotation.x=-sw*.5;u.arms[0].rotation.x=-sw*.4;e.rotation.z=0;
   if(u.st==='walk'&&u.sp){const sp=u.sp,o=Math.sin(t*(FP.rush?1.6:.9)+u.ph)*sp.r;if(sp.ax==='z'){e.position.x=sp.x;e.position.z=sp.z+o}else{e.position.x=sp.x+o;e.position.z=sp.z}e.position.y=(sp.y||0)+Math.abs(sw)*.08;e.rotation.y=Math.atan2(-e.position.x,12-e.position.z)}}
  if(u.st==='pop'){const s=Math.max(.01,1.4*(1-u.t*2.6));e.scale.setScalar(s);e.rotation.y+=dt*18;e.position.y+=dt*3;if(u.t>.38){e.visible=false;u.st='off';e.rotation.y=0}}
  if(u.st==='flee'||u.st==='show'){e.rotation.y=Math.PI;e.position.z-=dt*(u.st==='show'?1.2:8);if(u.st==='flee')e.scale.setScalar(Math.max(.01,1.4*(1-u.t*1.1)));if(u.t>(u.st==='show'?1.3:.9)){e.visible=false;u.st='off';e.rotation.y=0}}
  if(u.st==='flash'){e.rotation.z=Math.sin(u.t*40)*.15;if(u.t>.9){e.visible=false;u.st='off';e.rotation.z=0;u.mat.emissive.setHex(0)}}}
 stepSparks(FP.sparks,dt);stepPetals(FP.pet,dt,t);dt=rdt;
 /* scope: zoom toward where you aim */
 FP.syncB();const zt=FP.scope&&play?1:0;FP.z+=(zt-FP.z)*Math.min(1,dt*9);if(Math.abs(zt-FP.z)<.002)FP.z=zt;const ez=FP.z*FP.z*(3-2*FP.z);
 const dir=FP.rayAim().ray.direction.clone();const qa=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(new T.Vector3(),dir,new T.Vector3(0,1,0)));
 cam.quaternion.copy(FP.bcam.quaternion).slerp(qa,ez);FP.kick=Math.max(0,(FP.kick||0)-dt*5);if(FP.kick>0)cam.rotateX(FP.kick*FP.kick*(.012+.03*(1-ez)));const bf=FP.bfov();cam.fov=bf+(bf/4-bf)*ez;cam.updateProjectionMatrix();
 FP.shake=Math.max(0,FP.shake-dt);const sk=FP.shake*.25;cam.position.set(FP.bcam.position.x+(Math.random()-.5)*sk,FP.bcam.position.y+(Math.random()-.5)*sk,FP.bcam.position.z);
 FP.gun.visible=FP.z<.45;const ax=FP.aim.x-.5,ay=FP.aim.y-.5;FP.gun.position.x=.3+ax*.06;FP.gun.position.y=-.3-ay*.04;FP.scopeUI()};
