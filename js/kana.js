/* Mizu Japanese · Kana tables */
/* ---------- Kana ---------- */
const ROWS=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa shi su se so'],['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['や ゆ よ','ya - yu - yo'],['らりるれろ','ra ri ru re ro'],['わ   を','wa - - - wo'],['ん    ','n - - - -']];
const DAK=[['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po']];
const toKata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const kanaOf=(rows,kata)=>rows.flatMap(([k,r])=>{const rs=r.split(' ');return [...k].map((c,i)=>({k:kata?toKata(c):c,r:rs[i]})).filter(x=>x.k.trim())});
const HB=kanaOf(ROWS,0),KB=kanaOf(ROWS,1);
let kMode='h';
function drawKana(){const kata=kMode==='k';const g=rows=>rows.map(([k,r])=>{const rs=r.split(' ');return [...k].map((c,i)=>{if(!c.trim())return '<span class="kc empty"></span>';const ch=kata?toKata(c):c;return `<button class="kc" data-say="${ch}"><b>${ch}</b><small>${rs[i]}</small></button>`}).join('')}).join('');$('#kgrid').innerHTML=g(ROWS);$('#kdak').innerHTML=g(DAK);drawSounds();$$('#kseg button').forEach(b=>b.classList.toggle('on',b.dataset.k===kMode))}
