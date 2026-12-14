/* Mizu Japanese · Course outline and lesson data glue */
/*FVEND*/
for(const n in FV){const L=F[n],x=FV[n];if(!L)continue;L.vv=x.v;L.g.forEach((g,i)=>{g.mv=x.m[i]||''});let k=0;L.g.forEach(g=>g.ex.forEach(e=>{e[3]=x.ex[k++]||''}));L.st.s.forEach((s,i)=>{s[3]=x.s[i]||''});L.pq.forEach((q,i)=>{q[4]=x.pq[i]||''})}for(const k in GXT){const[a,b]=k.split(":");const g=F[a]&&F[a].g[+b];if(!g)continue;const x=GXT[k];if(x.f)g.f=x.f;if(x.n)g.n=x.n;if(x.nv)g.nv=x.nv;if(x.ex)g.ex=g.ex.concat(x.ex)}/*GXT-END*/
const NFULL=121;
const vocab={};
for(const n in F){vocab[n]=F[n].v.trim().split('\n').map((l,i)=>{const p=l.split('|');return{k:p[0].trim(),j:(p[1]||'').trim(),e:(p[2]||'').trim(),v:((F[n].vv||[])[i]||''),n:+n}})}
const lv=n=>n<=25?'N5':n<=50?'N4':n<=74?'N3':n<=90?'N2':'N1';
const NALL=121;
const LN=n=>n>90?`N1 lesson ${n-90}`:n>74?`N2 lesson ${n-74}`:n>50?`Chukyu ${n-50}`:`Lesson ${n}`;
const LNv=n=>n>90?`N1 bài ${n-90}`:n>74?`N2 bài ${n-74}`:n>50?`Trung cấp ${n-50}`:`Bài ${n}`;
