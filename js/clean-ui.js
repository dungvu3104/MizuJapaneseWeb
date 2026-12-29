/* Mizu Japanese · Clean look helpers (Dec 29)
   1. Keeps css/clean.css as the very last stylesheet, also after sheets that games add later.
   2. Feed filter: one menu instead of a long row of chips, so every choice (My lessons, Comedy,
      Chill, N5 to N1, All, Saved, Today) can be picked on a phone. The menu clicks the same
      hidden chip, so the Feed keeps its own logic for each choice. */
(function(){
 const ID='cleancss';
 function keepLast(){let l=document.getElementById(ID);if(!l){l=document.createElement('link');l.rel='stylesheet';l.id=ID;l.href='css/clean.css?v=3'}
  if(document.head.lastElementChild!==l)document.head.appendChild(l)}
 keepLast();
 new MutationObserver(()=>{const l=document.getElementById(ID);if(!l)return;let n=l.nextElementSibling;while(n&&!(n.tagName==='LINK'&&n.rel==='stylesheet')&&n.tagName!=='STYLE')n=n.nextElementSibling;if(n)keepLast()}).observe(document.head,{childList:true});

 const LAB={mine:'My lessons',fun:'Comedy',chill:'Chill',all:'All levels',saved:'Saved'};
 function fdMenu(){const box=document.getElementById('fdchips');if(!box||box.querySelector('.fdsel'))return;
  const bs=[...box.querySelectorAll('button[data-fdf]')];if(bs.length<2)return;
  const cur=(typeof S==='object'&&S.fdf)||'mine';
  const sel=document.createElement('select');sel.className='fdsel';sel.setAttribute('aria-label','Show in the Feed');
  sel.innerHTML=bs.map(b=>{const k=b.dataset.fdf,t=LAB[k]||(/^N[1-5]$/.test(k)?'Level '+k:b.textContent.trim());
   return `<option value="${k}"${k===cur?' selected':''}>${t.replace(/[<>&"]/g,'')}</option>`}).join('');
  bs[0].before(sel);bs.forEach(b=>{b.hidden=true;b.tabIndex=-1});
  sel.addEventListener('change',()=>{const b=bs.find(x=>x.dataset.fdf===sel.value);if(b)b.click()})}
 function hook(){if(typeof drawFeed!=='function'){return false}
  const od=drawFeed;drawFeed=function(){const r=od.apply(this,arguments);try{fdMenu()}catch(e){}return r};
  fdMenu();return true}
 if(!hook())addEventListener('DOMContentLoaded',hook);
})();
