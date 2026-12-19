/* Mizu Japanese · Toon engine: easing, springs and small timelines (no libraries) */
const TW={};
TW.clamp=(v,a,b)=>v<a?a:v>b?b:v;
TW.lerp=(a,b,t)=>a+(b-a)*t;
TW.E={
 lin:t=>t,
 inOutSine:t=>-(Math.cos(Math.PI*t)-1)/2,
 inOutCubic:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,
 outCubic:t=>1-Math.pow(1-t,3),
 inCubic:t=>t*t*t,
 outBack:t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)},
 inBack:t=>{const c1=1.70158,c3=c1+1;return c3*t*t*t-c1*t*t},
 outElastic:t=>t===0?0:t===1?1:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI)/3)+1,
 outQuad:t=>1-(1-t)*(1-t)
};
/* value 0..1 over [t0,t0+d] with ease, held at the ends */
TW.seg=(t,t0,d,e)=>{const x=TW.clamp((t-t0)/d,0,1);return (e||TW.E.inOutCubic)(x)};
/* bump that rises then falls back: attack, hold, release */
TW.env=(t,a,h,r)=>t<0?0:t<a?TW.E.outCubic(t/a):t<a+h?1:t<a+h+r?1-TW.E.inOutSine((t-a-h)/r):0;
/* critically damped spring follower: call step(target, dt) */
TW.spring=function(v,k){return{v:v,vel:0,k:k||14,step(target,dt){const k=this.k;let n=Math.max(1,Math.ceil(dt*k*3));if(n>40)n=40;const h=dt/n;for(let i=0;i<n;i++){const x=this.v-target;const a=-k*k*x-2*k*this.vel;this.vel+=a*h;this.v+=this.vel*h}if(!isFinite(this.v)){this.v=target;this.vel=0}return this.v},snap(v){this.v=v;this.vel=0}}};
/* deterministic noise for idle motion */
TW.noise=(x,s)=>{const i=Math.floor(x),f=x-i,h=n=>{const k=Math.sin((n+(s||0)*91.7)*127.1)*43758.5453;return k-Math.floor(k)};const u=f*f*(3-2*f);return TW.lerp(h(i),h(i+1),u)*2-1};
TW.shade=(c,k)=>{if(!c||c[0]!=='#')return c;let h=c.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);let r=n>>16,g=n>>8&255,b=n&255;
 if(k<=1){r*=k;g*=k;b*=k}else{const m=k-1;r+=(255-r)*m;g+=(255-g)*m;b+=(255-b)*m}
 const f=v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0');return '#'+f(r)+f(g)+f(b)};
TW.mix=(a,b,t)=>{const p=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
TW.rr=(c,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
TW.rnd=(s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646})(12345);
TW.seeded=seed=>{let s=(Math.abs(seed|0)%2147483646)+1;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}};
TW.reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
