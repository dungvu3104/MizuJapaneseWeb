/* Mizu Japanese · Scene dressing shared by the games */
/* ---------- Scene dressing shared by every game: glows, pagodas, mountains, birds, fireflies, banners ---------- */
function glowTex(T){if(GM.glowT)return GM.glowT;GM.glowT=toonKit(T).tex(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,244,210,1)');g.addColorStop(.4,'rgba(255,196,120,.5)');g.addColorStop(1,'rgba(255,150,80,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});return GM.glowT}
function mkGlow(T,x,y,z,s,col){const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex(T),color:col||0xffffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.setScalar(s);return sp}
function mkPagoda(T,wall,roof,tiers,flat){const g=new T.Group();const B=(c)=>flat?new T.MeshBasicMaterial({color:c,fog:false}):toonKit(T).M(c);const wm=B(wall),rm=B(roof);let y=0;
 for(let i=0;i<tiers;i++){const w=3.2-i*.42;const b=new T.Mesh(new T.BoxGeometry(w*.66,1.25,w*.66),wm);b.position.y=y+.62;const r=new T.Mesh(new T.ConeGeometry(w*.95,.75,4),rm);r.rotation.y=Math.PI/4;r.position.y=y+1.5;g.add(b,r);y+=1.55}
 const sp=new T.Mesh(new T.CylinderGeometry(.05,.09,1.8,6),rm);sp.position.y=y+.9;g.add(sp);return g}
function mkRange(T,sc,z,col,n,spread,hmin,hmax,y0){const m=new T.MeshBasicMaterial({color:col,fog:false});for(let i=0;i<n;i++){const h=hmin+Math.random()*(hmax-hmin);const c=new T.Mesh(new T.ConeGeometry(h*1.25,h,6),m);c.position.set((i/(n-1)-.5)*spread+(Math.random()-.5)*spread*.08,y0+h/2,z-Math.random()*10);c.rotation.y=Math.random()*3;sc.add(c)}}
function mkFlies(T,sc,n,box){const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*box[0];pos[i*3+1]=box[4]+Math.random()*box[1];pos[i*3+2]=box[2]+Math.random()*box[3]}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const p=new T.Points(g,new T.PointsMaterial({size:box[5]||.35,map:glowTex(T),transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xffe9a8}));p.userData.b=pos.slice();sc.add(p);
 return (dt,t)=>{const a=p.geometry.attributes.position,b=p.userData.b;for(let i=0;i<a.count;i++)a.setXYZ(i,b[i*3]+Math.sin(t*.7+i)*.6,b[i*3+1]+Math.sin(t*1.1+i*1.7)*.35,b[i*3+2]+Math.cos(t*.6+i)*.6);a.needsUpdate=true}}
function mkBirds(T,sc,n,y,z,span,sz){const m=new T.MeshBasicMaterial({color:0x2b1d3e,side:T.DoubleSide,fog:false});const arr=[];
 for(let i=0;i<n;i++){const g=new T.Group();[-1,1].forEach(s=>{const geo=new T.PlaneGeometry(.9,.16);geo.translate(.45*s,0,0);const w=new T.Mesh(geo,m);w.userData.s=s;g.add(w)});g.position.set(-span+i*2.4,y+Math.random()*3,z+Math.random()*4);g.scale.setScalar(sz||1);g.userData.o=Math.random()*6;sc.add(g);arr.push(g)}
 return (dt,t)=>{for(const g of arr){g.position.x+=dt*2.6;g.position.y+=Math.sin(t+g.userData.o)*dt*.3;if(g.position.x>span)g.position.x=-span;g.children.forEach(w=>{w.rotation.z=w.userData.s*Math.sin(t*7+g.userData.o)*.55})}}}
function mkNobori(T,sc,x,z,col){const {M,ol}=toonKit(T);const g=new T.Group();const p=new T.Mesh(new T.CylinderGeometry(.05,.05,3.4,6),M(0x3a2a1e));p.position.y=1.7;g.add(p);
 const cl=new T.Group();cl.position.set(0,3.2,0);const f=ol(new T.Mesh(new T.BoxGeometry(.6,2.1,.03),M(col)),1.03);f.position.set(.33,-1.05,0);cl.add(f);
 const st=new T.Mesh(new T.BoxGeometry(.66,.08,.06),M(0xffffff));st.position.set(.33,-.25,0);cl.add(st);g.add(cl);g.position.set(x,0,z);sc.add(g);
 const o=Math.random()*6;return (dt,t)=>{cl.rotation.y=Math.sin(t*2.2+o)*.35}}
function gDress(k,sc){const T=THREE,{M,ol}=toonKit(T);const fx=sc.userData.fx=[];
 if(k==='run'){
  mkRange(T,sc,-330,0xb7a6e0,9,560,22,46,-4);
  const pg=mkPagoda(T,0x6f5aa8,0x5a4794,5,true);pg.position.set(-50,-1,-240);pg.scale.setScalar(4.4);sc.add(pg);
  for(const o of GM.decor)if(o.children.length===4)o.add(mkGlow(T,0,1.45,0,1.7,0xffc070));
  fx.push(mkBirds(T,sc,6,26,-160,60,1.8));
 }
 if(k==='fight'){
  const hall=new T.Group(),wood=M(0x5a3a26),red=M(0xb8322a),roof=M(0x34405a);
  const base=ol(new T.Mesh(new T.BoxGeometry(9,.6,3),M(0xd8c8a8)),1.02);base.position.y=.3;hall.add(base);
  [-3.8,-1.3,1.3,3.8].forEach(x=>{const p=ol(new T.Mesh(new T.CylinderGeometry(.16,.18,2.6,10),red));p.position.set(x,1.9,.9);hall.add(p)});
  const wall=new T.Mesh(new T.BoxGeometry(8.4,2.6,.2),M(0xf4ecdc));wall.position.set(0,1.9,-.6);hall.add(wall);
  for(let i=0;i<6;i++){const sl=new T.Mesh(new T.BoxGeometry(.06,2.6,.22),wood);sl.position.set(-3.5+i*1.4,1.9,-.48);hall.add(sl)}
  const bm=new T.Mesh(new T.BoxGeometry(9.2,.3,2.4),wood);bm.position.y=3.3;hall.add(bm);
  const rf=ol(new T.Mesh(new T.ConeGeometry(7.4,2.6,4),roof),1.02);rf.rotation.y=Math.PI/4;rf.scale.set(1,1,.42);rf.position.y=4.7;hall.add(rf);
  const rg=new T.Mesh(new T.BoxGeometry(5.6,.3,.3),M(0xffcf4a));rg.position.y=6;hall.add(rg);
  hall.position.set(0,0,-8.6);sc.add(hall);
  [[-3.4,-2.4],[3.4,-2.4],[-3.4,2.2],[3.4,2.2]].forEach(([x,z])=>sc.add(mkGlow(T,x,1.6,z,1.4,0xffd890)));
  [-3.4,3.4].forEach(x=>{const st=new T.Group(),sm=M(0xbdb4a8);const a=new T.Mesh(new T.BoxGeometry(.8,.3,.8),sm);a.position.y=.15;const p=new T.Mesh(new T.CylinderGeometry(.16,.2,1.1,8),sm);p.position.y=.85;const l=new T.Mesh(new T.BoxGeometry(.62,.5,.62),new T.MeshBasicMaterial({color:0xffd58a}));l.position.y=1.65;const r=new T.Mesh(new T.ConeGeometry(.66,.5,4),sm);r.rotation.y=Math.PI/4;r.position.y=2.15;st.add(a,p,l,r);st.add(mkGlow(T,0,1.65,0,1.8,0xffc070));st.position.set(x,0,-6.6);sc.add(st)});
  fx.push(mkFlies(T,sc,26,[12,3.5,-6,8,.6,.3]));fx.push(mkBirds(T,sc,5,9,-26,24,.9));
 }
 if(k==='fps'){
  const wA=M(0xf4ecdc),wB=M(0xe9dcc4),woodM=M(0x6b4a33),roofs=[M(0x3d5468),M(0x8a3b2e),M(0x4a3a32)],ground=M(0xd8c7a0);
  const spots=FP.spots=[];const seen=(x,y,z)=>Math.abs(x)<=.26*Math.hypot(22-y,12-z)-1.4&&z<=-6&&z>=-50;const add=o=>{if(seen(o.x,o.y,o.z))spots.push(o)};
  const house=(x0,z,h,d)=>{const g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(4,h,d),Math.random()<.5?wA:wB);b.position.y=h/2;g.add(b);const bm=new T.Mesh(new T.BoxGeometry(4.1,.26,d+.1),woodM);bm.position.y=h*.55;g.add(bm);const r=new T.Mesh(new T.ConeGeometry(3.9,1.9,4),roofs[Math.floor(Math.random()*3)]);r.rotation.y=Math.PI/4;r.position.y=h+.95;g.add(r);g.position.set(x0,0,z);sc.add(g);return g};
  /* back streets: two more rows of houses on each side */
  for(let i=0;i<11;i++){if(i===4)continue;[-1,1].forEach(s=>[1,2].forEach(r=>{const x0=s*(8.6+r*5.4+Math.random()*.4),z=-i*8+2,h=3+Math.random()*3.2;house(x0,z,h,5);if(r===1)add({x:x0-s*1.2,y:h+1.07,z,ax:'z',r:.8})}))}
  /* the crossroad */
  const cr=new T.Mesh(new T.PlaneGeometry(60,5),ground);cr.rotation.x=-Math.PI/2;cr.position.set(0,.004,-30);sc.add(cr);
  [-1,1].forEach(s=>{add({x:s*9.5,y:0,z:-30,ax:'x',r:1.6});add({x:s*15,y:0,z:-30,ax:'x',r:1.6})});
  /* front houses: shop curtains, signs and rooftop spots */
  const noren=[M(0x2c3e75),M(0x9e2b25),M(0x5a3a1e)],board=M(0x3a2a1e),paper=new T.MeshBasicMaterial({color:0xf4ecdc});
  (FP.houses||[]).forEach((o,j)=>{const {x,z,s,h}=o;const n=new T.Mesh(new T.PlaneGeometry(1.7,.7),noren[j%3]);n.position.set(x-s*2.03,1.62,z);n.rotation.y=-s*Math.PI/2;sc.add(n);
   const st=new T.Mesh(new T.PlaneGeometry(1.7,.08),paper);st.position.set(x-s*2.04,1.4,z);st.rotation.y=-s*Math.PI/2;sc.add(st);
   if(j%2===0){const kb=new T.Mesh(new T.BoxGeometry(.08,1.5,.5),board);kb.position.set(x-s*2.08,2.5,z+1.6);sc.add(kb);const kp=new T.Mesh(new T.PlaneGeometry(.32,1.2),paper);kp.position.set(x-s*2.13,2.5,z+1.6);kp.rotation.y=-s*Math.PI/2;sc.add(kp)}
   add({x:x-s*1.2,y:h+1.07,z,ax:'z',r:.8})});
  /* alleys between the houses, and the main street */
  for(let i=0;i<10;i++)[-1,1].forEach(s=>add({x:s*8.3,y:0,z:-i*8-2,ax:'x',r:.6}));
  [-8,-14,-20,-36,-42,-48].forEach(z=>add({x:(Math.random()-.5)*5,y:0,z,ax:'x',r:1.6}));
  /* lantern strings over the street */
  [-18,-46].forEach(z=>{const rope=new T.Mesh(new T.BoxGeometry(13.4,.04,.04),M(0x2a2238));rope.position.set(0,6.6,z);sc.add(rope);for(let i=0;i<7;i++){const x=-5.4+i*1.8;const l=new T.Mesh(new T.SphereGeometry(.22,10,8),new T.MeshBasicMaterial({color:i%2?0xfff1d6:0xd8402e}));l.scale.y=1.3;l.position.set(x,6.3,z);sc.add(l);if(i%2===0)sc.add(mkGlow(T,x,6.3,z,1,0xffc080))}});
  /* rooftops stretching to the castle */
  for(let gx=-5;gx<=5;gx++)for(let gz=0;gz<4;gz++){const x=gx*7.2+(Math.random()-.5)*1.5;if(x>24&&gz>=3)continue;house(x,-68-gz*8+(Math.random()-.5)*2,2.6+Math.random()*2,4.5)}
  const pg=mkPagoda(T,0xf4ecdc,0x3d5468,5);pg.position.set(-28,0,-100);pg.scale.setScalar(2.6);sc.add(pg);
  for(let i=0;i<11;i++){if(i===4)continue;[-1,1].forEach(s=>sc.add(mkGlow(T,s*6.3,2.4,-i*8,1.6,0xffb070)))}
  fx.push(mkBirds(T,sc,7,30,-110,70,2.2));
 }
 if(k==='td'){
  const cols=[0xb8322a,0x34506a,0xf4ecdc];for(let i=0;i<7;i++)[-1,1].forEach(s=>fx.push(mkNobori(T,sc,s*6.4,-3-i*6,cols[(i+(s>0?1:0))%3])));
  [-4.9,4.9].forEach(x=>{const st=new T.Group(),sm=M(0xbdb4a8);const p=new T.Mesh(new T.CylinderGeometry(.18,.24,1.2,8),sm);p.position.y=.6;const l=new T.Mesh(new T.BoxGeometry(.7,.55,.7),new T.MeshBasicMaterial({color:0xffd58a}));l.position.y=1.45;const r=new T.Mesh(new T.ConeGeometry(.74,.55,4),sm);r.rotation.y=Math.PI/4;r.position.y=1.98;st.add(p,l,r);st.add(mkGlow(T,0,1.45,0,2,0xffc070));st.position.set(x,0,1.4);sc.add(st)});
  const pg=mkPagoda(T,0xf6efe0,0x34506a,5);pg.position.set(-24,0,-70);pg.scale.setScalar(2.4);sc.add(pg);
  fx.push(mkBirds(T,sc,6,22,-70,50,1.6));
 }}
function gHit(n){if(n>0&&GM.shield>0){GM.shield--;gToast('Your bamboo shield blocked it! 盾');return 0}return n}
function gKeep(){return gUp('focus')?Math.floor(GM.combo/2):0}
function gBuy(k){const u=GUP[k];if(!u)return;const l=gUp(k);if(l>=u.max)return;const c=u.c[l];if(gGold()<c)return;S.gold=gGold()-c;S.gup[k]=l+1;save();if(S.gsnd)beep(660,.12,'triangle');drawGameUI()}
const GQ=[
 {id:'ans20',t:'Answer 20 questions in games today',sum:'ans',need:20},
 {id:'right30',t:'Get 30 answers right in games today',sum:'right',need:30},
 {id:'combo8',t:'Reach a combo of 8 in any game',f:()=>GM.maxC>=8},
 {id:'combo12',t:'Reach a combo of 12 in any game',f:()=>GM.maxC>=12},
 {id:'score300',t:'Score 300 points in one run',f:()=>GM.score>=300},
 {id:'clean10',t:'Get 10 right in one run with no mistakes',f:()=>GM.correct>=10&&GM.wrong===0},
 {id:'fever',t:'Start a Fever in Sakura Run',f:()=>GM.fevers>0},
 {id:'stage3',t:'Reach stage 3 in Kotoba Fighter',f:()=>curG()==='fight'&&FG.stage>=2},
 {id:'crit5',t:'Land 5 critical hits in Kotoba Fighter',f:()=>GM.crits>=5},
 {id:'bull3',t:'Hit 3 bullseyes in one Castle Sniper run',f:()=>GM.bulls>=3},
 {id:'wave5',t:'Break an oni fortress in Kotoba Tower Defense',f:()=>curG()==='td'&&TD.broke},
 {id:'boss',t:'Defeat a boss in Fighter or Knights',f:()=>GM.bosses>0}
];
function gQuests(){const d=dk(new Date());if(!S.gms||S.gms.d!==d)S.gms={d,ans:0,right:0,done:[]};let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;const p=GQ.slice(),out=[];while(out.length<3){h=(h*1103515245+12345)>>>0;out.push(p.splice(h%p.length,1)[0])}return out}
function gQProg(q){const m=S.gms;if(m.done.includes(q.id))return 1;return q.sum?Math.min(1,(m[q.sum]||0)/q.need):0}
function gReward(){const qs=gQuests(),m=S.gms;m.ans+=GM.correct+GM.wrong;m.right+=GM.correct;GM.qdone=[];
 for(const q of qs){if(m.done.includes(q.id))continue;if(q.sum?m[q.sum]>=q.need:q.f()){m.done.push(q.id);GM.qdone.push(q)}}
 GM.gold=Math.floor(GM.score/10*(1+.25*gUp('luck')))+30*GM.qdone.length+(GM.won?20*GM.won.k:0);S.gold=gGold()+GM.gold}
function gPanel(){const g=gGold();
 if(GM.panel==='shop')return `<div class="jwin jshop"><h3 class="jt">Dojo shop <small>道場</small></h3><p class="jgold">${g} gold</p><p class="jsub">Gold comes from every run: 1 for each 10 points, plus 30 for each quest.</p><ul class="jlist">${Object.entries(GUP).map(([k,u])=>{const l=gUp(k),full=l>=u.max,c=u.c[l];return `<li><div><b>${u.n} <span class="jp">${u.jp}</span></b><span>${u.d}</span><em>Level ${l} of ${u.max}</em></div><button class="jbuy" data-gbuy="${k}"${full||g<c?' disabled':''}>${full?'Max':c+' gold'}</button></li>`}).join('')}</ul><button class="glink" data-gpanel="">‹ Back</button></div>`;
 const qs=gQuests();return `<div class="jwin jquest"><h3 class="jt">Quest board <small>依頼</small></h3><p class="jsub">Three new quests every day. Each one pays 30 gold.</p><ul class="jlist">${qs.map(q=>{const p=gQProg(q),done=S.gms.done.includes(q.id);return `<li class="${done?'done':''}"><div><b>${done?'✓ ':''}${q.t}</b>${q.sum&&!done?`<span>${Math.min(S.gms[q.sum]||0,q.need)} of ${q.need}</span>`:`<span>${done?'Done, 30 gold earned':'Not yet'}</span>`}<i class="jbar"><i style="width:${Math.round(p*100)}%"></i></i></div></li>`}).join('')}</ul><button class="glink" data-gpanel="">‹ Back</button></div>`}
function gMeta(){const qs=gQuests(),d=qs.filter(q=>S.gms.done.includes(q.id)).length;return `<div class="gmeta"><button data-gpanel="shop"><b class="jp">道</b>Dojo shop<span>${gGold()} gold</span></button><button data-gpanel="quest"><b class="jp">依</b>Quests<span>${d} of 3 done</span></button></div>`}


/* fighters: built from simple shapes, cel-shaded with an ink outline */
function mkFighter(T,c){const {M,ol}=toonKit(T);const F=new T.Group();
 const skin=M(c.skin),gi=M(c.gi),pants=M(c.pants),hairM=M(c.hair),belt=M(c.belt),ink=new T.MeshBasicMaterial({color:0x1d1633}),white=new T.MeshBasicMaterial({color:0xffffff}),iris=new T.MeshBasicMaterial({color:c.eye});
 const hips=new T.Group();hips.position.y=.95;F.add(hips);
 const torso=ol(new T.Mesh(new T.CylinderGeometry(.3,.24,.66,14),gi));torso.position.y=.36;hips.add(torso);
 const bl=new T.Mesh(new T.TorusGeometry(.255,.05,6,18),belt);bl.rotation.x=Math.PI/2;bl.position.y=.06;hips.add(bl);
 const hd=new T.Group();hd.position.y=.98;hips.add(hd);
 const head=ol(new T.Mesh(new T.SphereGeometry(.3,22,16),skin));head.scale.set(1,1.04,1);hd.add(head);
 [-1,1].forEach(s=>{const e=new T.Mesh(new T.SphereGeometry(.075,12,10),ink);e.scale.set(.8,1.3,.35);e.position.set(s*.115,.01,.272);hd.add(e);const i=new T.Mesh(new T.SphereGeometry(.055,12,10),iris);i.scale.set(.8,1.15,.35);i.position.set(s*.115,-.005,.29);hd.add(i);const h=new T.Mesh(new T.SphereGeometry(.024,8,6),white);h.position.set(s*.115+.022,.04,.305);hd.add(h);
  const br=new T.Mesh(new T.BoxGeometry(.11,.022,.02),ink);br.position.set(s*.12,.13,.27);br.rotation.z=s*-.18*(c.angry?-1.6:1);hd.add(br)});
 const mo=new T.Mesh(new T.BoxGeometry(.07,.018,.02),ink);mo.position.set(0,-.13,.285);hd.add(mo);
 const cap=ol(new T.Mesh(new T.SphereGeometry(.315,20,12,0,Math.PI*2,0,Math.PI*.52),hairM),1.06);cap.position.y=.03;cap.rotation.x=-.32;hd.add(cap);
 const sg=new T.ConeGeometry(.11,.4,6);for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2+.4;const sp=ol(new T.Mesh(sg,hairM),1.1);sp.position.set(Math.sin(a)*.17,.24,Math.cos(a)*.15-.07);sp.rotation.set(-Math.cos(a)*.95-.25,0,Math.sin(a)*.95);hd.add(sp)}
 [-.12,0,.12].forEach((x,i)=>{const b=ol(new T.Mesh(new T.ConeGeometry(.07,.2,5),hairM),1.1);b.position.set(x,.2,.22);b.rotation.set(Math.PI-.55,0,(i-1)*.25);hd.add(b)});
 const extra=[];
 if(c.band){const bm=M(c.band);const b=new T.Mesh(new T.TorusGeometry(.305,.04,6,24),bm);b.rotation.x=Math.PI/2-.12;b.position.y=.12;hd.add(b);[-1,1].forEach(s=>{const tl=new T.Mesh(new T.BoxGeometry(.05,.035,.36),bm);tl.position.set(s*.05,.1,-.45);tl.rotation.y=s*.3;hd.add(tl);extra.push(tl)})}
 if(c.horn){const hm=M(0xfff3c4);[-1,1].forEach(s=>{const h=ol(new T.Mesh(new T.ConeGeometry(.06,.26,8),hm));h.position.set(s*.14,.36,.04);h.rotation.z=-s*.3;hd.add(h)})}
 if(c.ears){[-1,1].forEach(s=>{const e=ol(new T.Mesh(new T.ConeGeometry(.1,.24,4),hairM));e.position.set(s*.2,.34,-.02);e.rotation.z=-s*.35;hd.add(e)})}
 if(c.plate){const p=ol(new T.Mesh(new T.CylinderGeometry(.16,.16,.04,16),M(0xd9f2e0)));p.position.y=.3;hd.add(p)}
 if(c.nose){const n=ol(new T.Mesh(new T.ConeGeometry(.05,.28,8),skin));n.rotation.x=Math.PI/2;n.position.set(0,-.03,.4);hd.add(n)}
 const glove=c.glove?M(c.glove):skin;
 const arms=[-1,1].map(s=>{const sh=new T.Group();sh.position.set(s*.38,.6,0);hips.add(sh);const a=ol(new T.Mesh(new T.CylinderGeometry(.085,.075,.48,10),gi));a.position.y=-.24;sh.add(a);const f=ol(new T.Mesh(new T.SphereGeometry(.12,12,10),glove));f.position.y=-.54;sh.add(f);return sh});
 const legs=[-1,1].map(s=>{const hp=new T.Group();hp.position.set(s*.15,0,0);hips.add(hp);const l=ol(new T.Mesh(new T.CylinderGeometry(.12,.1,.78,10),pants));l.position.y=-.42;hp.add(l);const ft=ol(new T.Mesh(new T.BoxGeometry(.17,.1,.3),M(0x2a2238)));ft.position.set(0,-.86,.06);hp.add(ft);return hp});
 const shd=new T.Mesh(new T.CircleGeometry(.55,20),new T.MeshBasicMaterial({color:0x1d1633,transparent:true,opacity:.22}));shd.rotation.x=-Math.PI/2;shd.position.y=.01;F.add(shd);
 const aura=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));aura.scale.set(.75,1.15,.75);aura.position.y=1.1;F.add(aura);
 F.userData={hips,hd,arms,legs,extra,aura,act:null,at:0,dur:1,tx:0,x0:0,hp:5,max:5,c};return F}
function actF(F,a,dur,hold){const u=F.userData;u.act=a;u.at=0;u.dur=dur;u.hold=!!hold}
function animF(F,dt,t){const u=F.userData;let p=1,k=0;if(u.act){u.at+=dt;p=Math.min(1,u.at/u.dur);k=Math.sin(p*Math.PI);if(p>=1&&!u.hold)u.act=null}
 const H=u.hips,A=u.arms,L=u.legs,bob=Math.sin(t*4.2+u.x0)*.025;
 H.position.y=.95+bob;H.rotation.set(0,0,0);u.hd.rotation.set(0,0,0);A[0].rotation.set(-1.25,0,.35);A[1].rotation.set(-.95,0,-.25);L[0].rotation.set(.18,0,-.08);L[1].rotation.set(-.22,0,.08);F.position.y=0;
 u.extra.forEach((e,i)=>{e.rotation.x=Math.sin(t*9+i)*.25});
 const a=u.act;
 if(a==='punchL'){A[0].rotation.set(-1.57*k-1.25*(1-k),0,.35*(1-k));H.rotation.y=-.35*k}
 if(a==='punchR'){A[1].rotation.set(-1.57*k-.95*(1-k),0,-.25*(1-k));H.rotation.y=.35*k}
 if(a==='kick'){L[1].rotation.x=-1.45*k-.22*(1-k);H.rotation.x=-.28*k;H.position.y+=.08*k}
 if(a==='hit'){H.rotation.x=-.45*k;u.hd.rotation.x=-.4*k;A[0].rotation.x=-.4;A[1].rotation.x=-.3}
 if(a==='ko'){const q=Math.min(1,p*1.4);H.rotation.x=-1.45*q;H.position.y=.95-.62*q;A[0].rotation.set(-2.6*q,0,.8);A[1].rotation.set(-2.6*q,0,-.8);L[0].rotation.x=.9*q;L[1].rotation.x=1.1*q}
 if(a==='win'){A[1].rotation.set(-3.0*Math.min(1,p*3),0,-.2);F.position.y=Math.abs(Math.sin(p*Math.PI*3))*.35}
 if(a==='charge'){A[0].rotation.set(.9,0,.5);A[1].rotation.set(.9,0,-.5);H.rotation.x=.12;H.position.y-=.08}
 if(a==='cast'){A[0].rotation.set(-1.57,0,-.25);A[1].rotation.set(-1.57,0,.25);H.rotation.y=0}
 if(a==='block'){A[0].rotation.set(-1.9,0,.9);A[1].rotation.set(-1.9,0,-.9);H.position.y-=.06}
 u.aura.material.opacity=Math.max(0,u.aura.material.opacity-dt*1.5);if(a==='charge')u.aura.material.opacity=.35+Math.sin(t*20)*.1;
 F.position.x+=(u.tx-F.position.x)*Math.min(1,dt*16)}

const HERO={skin:0xffe2cc,hair:0xff5fa2,gi:0xffffff,pants:0x3a5bff,belt:0x1d1633,band:0xe8432d,eye:0x3a5bff,glove:0xff5fa2};
const FOES=[
 {n:'Tanuki Kid',jp:'たぬき',skin:0xf6d7b0,hair:0x7a5230,gi:0xc08a55,pants:0x4a3426,belt:0xffc24a,eye:0x3b2a1a,ears:1,glove:0x7a5230},
 {n:'Kappa Ace',jp:'かっぱ',skin:0x9be0a8,hair:0x2f8f5b,gi:0x3fb27f,pants:0x1f5d46,belt:0xffd23f,eye:0x1d1633,plate:1,glove:0x2f8f5b},
 {n:'Red Oni',jp:'あかおに',skin:0xff8a7a,hair:0xffd23f,gi:0xd9442f,pants:0x1d1633,belt:0xffd23f,eye:0xffd23f,horn:1,angry:1,glove:0x1d1633},
 {n:'Shadow Kitsune',jp:'きつね',skin:0xfff0e0,hair:0xff9a3c,gi:0x5b3fa8,pants:0x2a1f52,belt:0xff9a3c,eye:0xc2185b,ears:1,angry:1,glove:0xff9a3c},
 {n:'Tengu Master',jp:'てんぐ',skin:0xe85a4f,hair:0xf5f5f5,gi:0x2b2d7c,pants:0x1d1633,belt:0xffffff,eye:0x1d1633,nose:1,angry:1,glove:0xf5f5f5}];
const FG={sc:null,cam:null,ph:'idle',at:0,seq:[],ci:0,qt:0,sp:0,stage:0,shake:0,zoom:0};
GX.fight.G=FG;
FG.setup=function(){if(FG.sc||!window.THREE)return;const T=THREE,{M,ol,tex,star}=toonKit(T);const sc=new T.Scene();FG.sc=sc;
 sc.background=skyTex(T,'#4b3aa8','#ff8fb8','#ffd59e',(x,w,h)=>{x.fillStyle='rgba(255,246,214,.95)';x.beginPath();x.arc(w*.7,h*.47,70,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.75)';[[90,260,60],[150,240,46],[40,250,40],[380,200,52],[440,215,38]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  const mt=(c,base,amp,sd)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,h);for(let i=0;i<=24;i++)x.lineTo(i/24*w,base-amp*(.55+.45*Math.sin(i*1.3+sd))*(.6+.4*Math.sin(i*.37+sd*2)));x.lineTo(w,h);x.fill()};mt('#9a82cf',h*.58,170,1);mt('#7559b0',h*.63,100,4);const pg=(cx,base,s,tiers,c)=>{x.fillStyle=c;let y=base;for(let i=0;i<tiers;i++){const ww=(70-i*9)*s;x.fillRect(cx-ww*.33,y-24*s,ww*.66,24*s);x.beginPath();x.moveTo(cx-ww*.7,y-20*s);x.lineTo(cx+ww*.7,y-20*s);x.lineTo(cx+ww*.28,y-34*s);x.lineTo(cx-ww*.28,y-34*s);x.fill();x.fillStyle='rgba(255,226,140,.9)';x.fillRect(cx-4*s,y-16*s,8*s,7*s);x.fillStyle=c;y-=34*s}x.fillRect(cx-2*s,y-34*s,4*s,34*s)};pg(w*.17,h*.66,1.15,5,'#4a3380');pg(w*.86,h*.66,.9,3,'#523a8c');x.fillStyle='#4a3380';for(let i=0;i<9;i++){const bx=w*.3+i*30,bh=34+(i*37%30);x.fillRect(bx,h*.66-bh,26,bh);x.beginPath();x.moveTo(bx-8,h*.66-bh);x.lineTo(bx+34,h*.66-bh);x.lineTo(bx+13,h*.66-bh-16);x.fill()}
  x.fillStyle='#352566';x.fillRect(0,h*.66,w,h)});
 const cam=new T.PerspectiveCamera(58,.56,.1,200);FG.cam=cam;
 sc.add(new T.HemisphereLight(0xfff0f8,0x6a58a8,.75));const dl=new T.DirectionalLight(0xffffff,.75);dl.position.set(-3,6,5);sc.add(dl);
 const fl=new T.Mesh(new T.CylinderGeometry(4.6,4.9,.4,40),M(0xe9c08f));fl.position.y=-.2;sc.add(fl);
 const ring=new T.Mesh(new T.RingGeometry(3.9,4.2,40),new T.MeshBasicMaterial({color:0xe8432d}));ring.rotation.x=-Math.PI/2;ring.position.y=.005;sc.add(ring);
 const mid=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35}));mid.rotation.x=-Math.PI/2;mid.position.y=.006;sc.add(mid);
 const postM=M(0xe8432d),ropeM=new T.MeshBasicMaterial({color:0xffd23f});[[-3.4,-2.4],[3.4,-2.4],[-3.4,2.2],[3.4,2.2]].forEach(([x,z])=>{const p=ol(new T.Mesh(new T.CylinderGeometry(.1,.1,1.5,10),postM));p.position.set(x,.75,z);sc.add(p);const l=new T.Mesh(new T.SphereGeometry(.18,12,10),new T.MeshBasicMaterial({color:0xfff1b8}));l.position.set(x,1.6,z);sc.add(l)});
 [1.05,.65].forEach(y=>{const r=new T.Mesh(new T.BoxGeometry(6.8,.04,.04),ropeM);r.position.set(0,y,-2.4);sc.add(r)});
 const banM=[M(0xff5fa2),M(0x3a5bff),M(0xffd23f)];for(let i=0;i<7;i++){const b=ol(new T.Mesh(new T.BoxGeometry(.5,1.6,.05),banM[i%3]),1.04);b.position.set(-4.5+i*1.5,3.2,-5.5);sc.add(b)}
 FG.P=mkFighter(T,HERO);FG.P.userData.x0=-1.3;FG.P.userData.tx=-1.3;FG.P.position.x=-1.3;FG.P.rotation.y=Math.PI/2-.5;sc.add(FG.P);
 FG.foes=FOES.map(c=>{const E=mkFighter(T,c);E.userData.x0=1.3;E.userData.tx=1.3;E.position.x=1.3;E.rotation.y=-(Math.PI/2-.5);E.visible=false;sc.add(E);return E});
 FG.E=FG.foes[0];FG.E.visible=true;
 FG.sparks=mkSparks(T,sc,40);FG.pet=mkPetals(T,sc,60,[12,7,-5,7]);
 FG.boom=new T.Sprite(new T.SpriteMaterial({map:star,transparent:true,depthWrite:false,depthTest:false}));FG.boom.visible=false;sc.add(FG.boom);
 FG.ball=new T.Group();const core=new T.Mesh(new T.SphereGeometry(.22,16,12),new T.MeshBasicMaterial({color:0xffffff}));const glow=new T.Mesh(new T.SphereGeometry(.42,16,12),new T.MeshBasicMaterial({color:0xff5fa2,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));FG.ball.add(core,glow);FG.ball.visible=false;sc.add(FG.ball)};
FG.hpUI=function(){const E=FG.E,u=E.userData,c=u.c;const el=gEl('ghp',true);el.innerHTML=`<div class="ghpn"><b>${esc(c.n)}</b><span class="jp">${esc(c.jp)}</span><em>Stage ${FG.stage+1}</em></div><div class="ghpb"><i style="width:${Math.max(0,u.hp/u.max*100)}%"></i></div>`;$('#gspi').style.width=Math.min(100,FG.sp)+'%';$('#gfight').classList.toggle('full',FG.sp>=100)};
FG.foe=function(){const i=FG.stage%FOES.length;FG.foes.forEach(f=>f.visible=false);const E=FG.foes[i];FG.E=E;const u=E.userData;u.boss=GM.goal?FG.stage-(FG.st0||0)===GM.goal.n-1:(FG.stage+1)%5===0;u.max=u.hp=Math.min(10,4+FG.stage)+(u.boss?6:0);u.act=null;u.tx=u.x0;E.position.set(u.x0,0,0);E.visible=true;E.userData.drop=4};
FG.start=function(){FG.setup();FG.stage=GM.goal?GM.stg-1:0;FG.st0=FG.stage;FG.sp=0;FG.shake=0;FG.P.userData.act=null;FG.P.userData.tx=FG.P.userData.x0;FG.foe();gEl('gfight',true);$('#gcards').innerHTML='';FG.hpUI();FG.intro()};
FG.end=function(){gExtrasOff();FG.ph='idle';FG.ball.visible=false};
FG.intro=function(){FG.ph='intro';FG.at=0;$('#gprompt').hidden=true;$('#gcards').innerHTML='';FG.hpUI();gToast(`${FG.E.userData.boss?'BOSS · ':''}${GM.goal?`Stage ${GM.stg} · Round ${FG.stage-(FG.st0||0)+1}/${GM.goal.n}`:`Stage ${FG.stage+1}`} · VS ${FG.E.userData.c.n}`);beep(392,.12,'square',.05);setTimeout(()=>beep(523,.18,'square',.05),140)};
FG.per=()=>Math.max(1,1.5-(GM.level-1)*.04);
FG.nextQ=function(){const q=gQuestion();FG.q=q;FG.ph='q';FG.qt=0;FG.ci=0;
 const pr=$('#gprompt');pr.hidden=false;pr.className='gprompt';$('#gplab').textContent=q.lab;const pt=$('#gpt');pt.textContent=q.pt;pt.className=q.big?'k jp':'';$('#gps').textContent=q.sub||'';
 $('#gcards').innerHTML=q.opts.map((o,i)=>`<button class="gcard${i===0?' hot':''}" data-gans="${i}"><b class="jp">${esc(o.m)}</b>${o.s?`<span class="jp">${esc(o.s)}</span>`:''}</button>`).join('')};
FG.act=function(){if(GM.state!=='play')return;if(FG.ph==='q')FG.pick(FG.ci);else if(FG.ph==='parry')FG.parry()};
FG.run=function(list){FG.seq=list.sort((a,b)=>a[0]-b[0]);FG.at=0;FG.ph='anim'};
FG.hitFx=function(F,big){const p=F.position.clone();p.y=1.35;p.x+=F===FG.E?-.25:.25;sparkAt(FG.sparks,p,big?22:10,big?7:4);FG.boom.position.copy(p);FG.boom.visible=true;FG.boom.userData.t=big?.35:.2;FG.boom.scale.setScalar(.2);FG.shake=Math.max(FG.shake,big?.5:.22);beep(big?110:160,.12,'square',.09,.5)};
FG.pick=function(i){const q=FG.q,ok=i===q.a,cards=$$('#gcards .gcard'),pr=$('#gprompt');cards.forEach((c,j)=>{c.classList.remove('hot');if(j===q.a)c.classList.add('right');else if(j===i)c.classList.add('wrong')});
 const P=FG.P,E=FG.E,pu=P.userData,eu=E.userData;
 if(ok){GM.combo++;GM.correct++;GM.score+=10+5*Math.min(GM.combo-1,10);GM.level=gLv0()+Math.floor(GM.correct/5);pr.className='gprompt good';sGood();FG.sp+=34;FG.crit=FG.qt<FG.per()*2;if(FG.crit){GM.crits++;GM.score+=10;gToast('Critical hit! 会心')}
  if(FG.sp>=100){FG.sp=0;FG.run([[0,()=>{actF(P,'charge',.6,true);gToast('必殺! Sakura Blast');beep(300,.6,'sawtooth',.06,3)}],[.62,()=>{actF(P,'cast',.35);FG.ball.visible=true;FG.ball.position.set(P.position.x+.5,1.35,0);FG.ball.userData={t:0}}],[1.05,()=>{FG.ball.visible=false;FG.hitFx(E,1);actF(E,'hit',.5);eu.tx=eu.x0+.6;eu.hp-=3;FG.hpUI()}],[1.5,()=>{eu.tx=eu.x0}],[1.75,()=>FG.after()]])}
  else FG.run([[0,()=>{pu.tx=eu.x0-.95;beep(600,.08,'triangle',.05,1.6)}],[.12,()=>actF(P,'punchL',.18)],[.2,()=>{FG.hitFx(E);actF(E,'hit',.2)}],[.32,()=>actF(P,'punchR',.18)],[.4,()=>{FG.hitFx(E);actF(E,'hit',.2)}],[.55,()=>actF(P,'kick',.3)],[.7,()=>{FG.hitFx(E,1);actF(E,'hit',.35);eu.tx=eu.x0+.45;eu.hp-=FG.crit?2:1;FG.hpUI()}],[.95,()=>{pu.tx=pu.x0;eu.tx=eu.x0}],[1.2,()=>FG.after()]]);
  gReveal(true,q)}
 else{GM.combo=gKeep();GM.wrong++;pr.className='gprompt bad';sBad();if(!GM.missed.some(m=>m.show===q.show))GM.missed.push({show:q.show,say:q.say});GM.retry.push(q.item);gReveal(false,q,i<0?'⏱ Too slow. The answer is':'');FG.foeHits()}
 FG.hpUI();setTimeout(()=>say(q.say),ok?150:350);gHud()};
FG.foeHits=function(after){const P=FG.P,E=FG.E,pu=P.userData,eu=E.userData;FG.run([[0,()=>{eu.tx=pu.x0+.95}],[.12,()=>actF(E,'punchR',.18)],[.2,()=>{FG.hitFx(P,1);actF(P,'hit',.35);pu.tx=pu.x0-.35;GM.hearts-=gHit(1);gHud();gFlash();if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}}],[.36,()=>actF(E,'kick',.28)],[.5,()=>FG.hitFx(P)],[.8,()=>{eu.tx=eu.x0;pu.tx=pu.x0}],[2.2,()=>FG.after()]])};
FG.after=function(){FG.ball.visible=false;const eu=FG.E.userData;
 if(GM.hearts<=0){FG.ph='dead';actF(FG.P,'ko',.8,true);actF(FG.E,'win',1.2);setTimeout(gOver,1100);return}
 if(eu.hp<=0){FG.ph='ko';FG.at=0;actF(FG.E,'ko',.8,true);actF(FG.P,'win',1.4);GM.coinN++;GM.score+=eu.boss?150:50;if(eu.boss)GM.bosses++;GM.hearts=Math.min(GM.maxH||3,GM.hearts+1);gHud();gToast(eu.boss?'Boss down! +150':'K.O.! +50');FG.hpUI();sGood();$('#gprompt').hidden=true;$('#gcards').innerHTML='';
  FG.seq=[[1.9,()=>{if(gGoalMet())return;FG.stage++;FG.foe();FG.intro()}]];return}
 FG.since=(FG.since||0)+1;if(FG.since>=3&&Math.random()<.55){FG.since=0;FG.ph='parry';FG.at=0;FG.ring=0;$('#gprompt').hidden=true;$('#gcards').innerHTML='';actF(FG.E,'charge',2,true);gEl('gring',true).className='gring';return}
 FG.nextQ()};
FG.parry=function(){const s=FG.ringS(),ok=s>.82&&s<1.22;gEl('gring',false);const P=FG.P,E=FG.E,pu=P.userData,eu=E.userData;E.userData.act=null;
 if(ok){GM.score+=20;gToast('Blocked! Counter!');sGood();FG.run([[0,()=>actF(P,'block',.25)],[.25,()=>{pu.tx=eu.x0-.95}],[.38,()=>actF(P,'kick',.3)],[.5,()=>{FG.hitFx(E,1);actF(E,'hit',.35);eu.tx=eu.x0+.5;eu.hp-=1;FG.hpUI()}],[.8,()=>{pu.tx=pu.x0;eu.tx=eu.x0}],[1.05,()=>FG.after()]])}
 else{gToast('Missed the block');sBad();FG.foeHits()}};
FG.ringS=()=>2.6-FG.at*Math.min(2.6,1.5+GM.level*.12);
FG.step=function(dt,t){if(GM.state==='pause')dt=0;const play=GM.state==='play';
 if(!play&&GM.state!=='pause'){FG.P.userData.tx=FG.P.userData.x0}
 const E=FG.E,eu=E.userData;if(eu.drop>0){eu.drop=Math.max(0,eu.drop-dt*10);E.position.y=eu.drop}
 animF(FG.P,dt,t);animF(E,dt,t);if(eu.drop>0)E.position.y=eu.drop;
 if(play){FG.at+=dt;while(FG.seq.length&&FG.seq[0][0]<=FG.at)FG.seq.shift()[1]();
  if(FG.ph==='intro'&&FG.at>1.5)FG.nextQ();
  if(FG.ph==='q'){FG.qt+=dt;const per=FG.per(),ci=Math.floor(FG.qt/per)%3;if(ci!==FG.ci){FG.ci=ci;$$('#gcards .gcard').forEach((c,j)=>c.classList.toggle('hot',j===ci));beep(880,.03,'square',.025)}if(FG.qt>per*3*3){FG.ph='anim';FG.pick(-1)}}
  if(FG.ph==='parry'){const s=FG.ringS();const r=$('#gring');if(r){r.style.setProperty('--s',Math.max(0,s).toFixed(3));r.classList.toggle('in',s>.82&&s<1.22)}if(s<.6)FG.parry()}}
 if(FG.ball.visible){const u=FG.ball.userData;u.t+=dt;FG.ball.position.x+=dt*6;FG.ball.rotation.z+=dt*8;FG.ball.scale.setScalar(1+Math.sin(t*30)*.1);sparkAt(FG.sparks,FG.ball.position,1,1.5)}
 if(FG.boom.visible){const u=FG.boom.userData;u.t-=dt;FG.boom.scale.setScalar(FG.boom.scale.x+dt*7);FG.boom.material.opacity=Math.max(0,u.t*4);if(u.t<=0)FG.boom.visible=false}
 stepSparks(FG.sparks,dt);stepPetals(FG.pet,dt,t);
 FG.shake=Math.max(0,FG.shake-dt);const sk=FG.shake*.35,cam=FG.cam;const mx=(FG.P.position.x+E.position.x)/2;
 cam.position.set(mx*.5+Math.sin(t*.4)*.25+(Math.random()-.5)*sk,2.15+(Math.random()-.5)*sk,6.4-(FG.ph==='anim'?.5:0)*0+Math.sin(t*.3)*.15);cam.lookAt(mx*.5,1.15,0)};
