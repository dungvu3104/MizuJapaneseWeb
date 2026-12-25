/* Mizu Japanese · Spine characters for the Toon Feed.
   A cast member with a Spine skeleton (TSP.CAST) is drawn by the Spine canvas runtime instead of the hand-drawn rig.
   Assets: assets/spine/<key>/<key>.json + .atlas + .png (Spine 4.2 export). Runtime: js/vendor/spine-canvas-4.2.121.min.js, loaded on first use.
   Animations a skeleton may have: idle (loop), talk (loop, added while speaking), wave, point, nod, shake, think, jump/hop, bow, and emo_<emotion> (loop).
   Slots it may have: mouth (attachments mouth_closed / mouth_open, driven by the voice level), eyes. */
const TSP={data:{},wait:{},rt:null,on:!/[?&]spine=0/.test(location.search)&&localStorage.getItem('mizu.spine')!=='0'};
/* cast name -> skeleton key and size on the stage */
TSP.CAST={'ハル':'haru','ユキ':'yuki','ケンタ':'kenta','ミナミ':'minami','山田':'yamada','田中':'tanaka','先生':'sensei','課長':'kacho','部長':'bucho','店員':'tenin','駅員':'ekiin','医者':'isha','お母さん':'okasan','女の人':'onna','ホスト':'host','キャスター':'caster','ネコ':'neko'};
TSP.SIZE={neko:.9};
TSP.ACT={wave:'wave',point:'point',nod:'nod',nodl:'nod',shake:'shake',chin:'think',think:'think',jump:'hop',cheer:'hop',hop:'hop',bow:'bow'};
TSP.runtime=function(){if(TSP.rt)return TSP.rt;TSP.rt=new Promise((ok,no)=>{if(window.spine)return ok();const s=document.createElement('script');s.src='js/vendor/spine-canvas-4.2.121.min.js';s.onload=()=>ok();s.onerror=no;document.head.appendChild(s)}).then(()=>{spine.Skeleton.yDown=true});return TSP.rt};
TSP.load=function(key){if(TSP.wait[key])return TSP.wait[key];const base=`assets/spine/${key}/${key}`;
 TSP.wait[key]=TSP.runtime().then(()=>Promise.all([fetch(base+'.atlas').then(r=>r.text()),fetch(base+'.json').then(r=>r.json())])).then(([at,js])=>{
  const atlas=new spine.TextureAtlas(at);return Promise.all(atlas.pages.map(p=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{p.setTexture(new spine.CanvasTexture(im));ok()};im.onerror=no;im.src=`assets/spine/${key}/${p.name}`}))).then(()=>{
   const d=new spine.SkeletonJson(new spine.AtlasAttachmentLoader(atlas)).readSkeletonData(js);TSP.data[key]=d;return d})}).catch(e=>{console.warn('spine',key,e);TSP.data[key]=null});
 return TSP.wait[key]};
TSP.castOf=function(nm){const c=typeof fdCastOf==='function'?fdCastOf(nm):null;let k=null;if(c&&typeof FDCAST!=='undefined'){for(const n in FDCAST)if(FDCAST[n]===c){k=TSP.CAST[n];break}}
 if(!k)k=TSP.CAST[String(nm||'').replace(/さん$|くん$|ちゃん$/,'')];return k?{k,s:TSP.SIZE[k]||.64}:null};
TSP.Actor=function(d,cfg){this.sk=new spine.Skeleton(d);const sd=new spine.AnimationStateData(d);sd.defaultMix=.18;this.st=new spine.AnimationState(sd);this.d=d;this.cfg=cfg;
 this.has=n=>!!d.findAnimation(n);this.base='idle';if(this.has('idle'))this.st.setAnimation(0,'idle',true);this.talk=false;this.act=null;this.emo='';this.lt=0;this.blinkAt=1+Math.random()*3;this.blink=0;
 this.face=this.sk.findBone('face');this.fx0=this.face?this.face.data.x:0;this.st.update(Math.random()*2)};
TSP.Actor.prototype.att=function(slot,name,alt){const s=this.sk.findSlot(slot);if(!s)return;const n=this.sk.getAttachment(s.data.index,name)?name:alt;if(n&&(!s.attachment||s.attachment.name!==n))this.sk.setAttachment(slot,n)};
TSP.EYE={neu:'open',happy:'happy',surprised:'surprised',sad:'sad',angry:'angry',embarrassed:'open',thinking:'think',sleepy:'sleepy'};
TSP.MOUTH={neu:'closed',happy:'happy',surprised:'surprised',sad:'sad',angry:'angry',embarrassed:'embarrassed',thinking:'thinking',sleepy:'sleepy'};
TSP.Actor.prototype.sync=function(c,t){const dt=this.lt?Math.min(.05,Math.max(0,t-this.lt)):0;this.lt=t;const st=this.st;
 /* walking in and out uses the walk loop on the base track */
 const base=c.p.walk&&c.p.walk.v>.3&&this.has('walk')?'walk':'idle';if(base!==this.base){this.base=base;if(this.has(base))st.setAnimation(0,base,true)}
 if(c.talk!==this.talk){this.talk=c.talk;if(this.has('talk')){if(c.talk)st.setAnimation(1,'talk',true);else st.setEmptyAnimation(1,.25)}}
 if(c.act&&(c.act!==this.act||c.actT!==this.actT)){this.act=c.act;this.actT=c.actT;let a=TSP.ACT[c.act];if(a==='point')a=c.p.x.v<180?'point_r':'point_l';
  if(a&&this.has(a)){st.setAnimation(2,a,false);st.addEmptyAnimation(2,.25,0)}}
 if(c.emo!==this.emo){this.emo=c.emo;const a='emo_'+c.emo;if(this.has(a))st.setAnimation(3,a,true);else st.setEmptyAnimation(3,.3)}
 st.update(dt);st.apply(this.sk);
 /* face: emotion, blinking and lip sync are set straight on the slots */
 const e=c.emo||'neu';if(t>this.blinkAt){this.blink=.13;this.blinkAt=t+2.2+Math.random()*3.2}this.blink-=dt;
 const shut=this.blink>0&&!/happy|sleepy/.test(e);this.att('eyes',shut?'eyes_closed':'eyes_'+(TSP.EYE[e]||'open'),'eyes_open');
 this.att('brows','brows_'+e,'brows_neu');this.att('blush',e==='embarrassed'?'blush_strong':'blush_soft','blush_soft');
 const lv=c.talk&&c.mouthFn?c.mouthFn():0,open=c.talk&&(lv<0?Math.sin(t*14)>0:lv>.28);
 this.att('mouth',open?'mouth_open':'mouth_'+(TSP.MOUTH[e]||'closed'),'mouth_closed');
 /* a little turn toward the other speaker */
 if(this.face)this.face.x=this.fx0+(c.facing||0)*9};
/* returns true when the character was drawn with Spine */
TSP.drawChar=function(c,g,t){if(!TSP.on)return false;const cfg=TSP.castOf(c.nm);if(!cfg)return false;
 const d=TSP.data[cfg.k];if(d===undefined){TSP.load(cfg.k);return true}if(!d)return false;
 if(!c.spa||c.spa.d!==d)c.spa=new TSP.Actor(d,cfg);const A=c.spa,p=c.p;A.sync(c,t);
 const sk=A.sk,S=c.sc*(cfg.s||1),flip=cfg.mirror&&c.facing<0?-1:1;
 g.save();g.globalAlpha=c.alpha;
 g.save();g.globalAlpha=.22*c.alpha;g.fillStyle='#1a1030';g.beginPath();g.ellipse(p.x.v,c.y+2*c.sc,40*c.sc,8*c.sc,0,0,7);g.fill();g.restore();
 sk.x=p.x.v;sk.y=c.y-p.hop.v*c.sc;sk.scaleX=S*flip;sk.scaleY=S;sk.updateWorldTransform(spine.Physics.update);
 if(!A.r||A.r.ctx!==g){A.r=new spine.SkeletonRenderer(g)}A.r.draw(sk);g.restore();return true};
