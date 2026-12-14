// Builds data/kanji-en.js: English meaning, ON/kun reading and English parts for each kanji in data/kanji.js.
// Usage: node make-kanji-en.js <kanji.json from KANJIDIC-derived kanji-data> <repo dir>
const fs=require('fs'),path=require('path');
const [src,repo]=process.argv.slice(2);
const D=JSON.parse(fs.readFileSync(src,'utf8'));
global.window=global;
const KJT=new Function(fs.readFileSync(path.join(repo,'data/kanji.js'),'utf8')+';return KJT')();
const RAD={'⺧':'cow','⺍':'small','⺌':'small','⺮':'bamboo','⻊':'foot','⻌':'road','⺈':'knife','⺹':'old','⺆':'box','⺪':'cliff','丷':'horns','龺':'sunrise','𠃊':'hook','㇇':'stroke','𠂇':'left hand','ヨ':'broom','龶':'growing','戋':'small','ツ':'small','夹':'squeeze','𧘇':'clothes','㔾':'kneel','ナ':'hand','ㄴ':'hidden','罙':'deep','龰':'foot','亏':'lack','业':'business','录':'record','ネ':'altar','厉':'severe','⻏':'town','⻖':'hill','⺅':'person','⺡':'water','⺘':'hand','⺖':'heart','⺗':'heart','⺾':'grass','⻗':'rain','⺙':'strike','⺝':'moon','⺼':'flesh','⻂':'clothes','⻞':'eat','⻟':'eat','⺤':'claw','⺣':'fire','⺨':'dog','⺩':'jewel','⺯':'thread','⺶':'sheep','⺺':'brush','⻎':'road','电':'electric','兑':'exchange','尔':'you','龹':'roll','㐅':'cross','㐫':'evil','𭕄':'hand','㑒':'all','㣇':'pig','堇':'clay','㐱':'hair','㡭':'silk','𬜯':'grass','㐌':'it','㥁':'virtue','䙴':'rise','㒸':'follow'};
const low=s=>{s=s.replace(/\s*radical\s*\(no\.?\s*\d+\)/i,'').trim();return /^[A-Z]{2,}$|^I$/.test(s)?s:s.toLowerCase()};
const kata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const isHan=c=>/[⺀-⿟々㇀-㇯㐀-䶿一-鿿豈-﫿぀-ヿ]|[\u{20000}-\u{2FA1F}]/u.test(c);
const out={};let noP=0;
for(const l of KJT.trim().split('\n')){const p=l.split('|'),c=p[0],d=D[c]||{};
 const m=(d.meanings||[]).slice(0,3).map(low).join(', ')||'repeat mark';
 const on=(d.readings_on||[]).map(kata).slice(0,2).join('・');const kun=(d.readings_kun||[]).slice(0,2).map(s=>s.replace(/\..*/,'')).join('・');
 const parts=(p[3]||'').split('+').map(s=>s.trim()).filter(Boolean).map(s=>{const ch=[...s][0];if(!isHan(ch))return null;const e=D[ch]&&D[ch].meanings&&D[ch].meanings[0]?low(D[ch].meanings[0]):RAD[ch]||'';return (ch+' '+e).trim()}).filter(Boolean);
 if(!parts.length)noP++;
 out[c]=[c==='々'?'(repeat)':on||kun,kun,m,parts.join(' + ')||c+' picture'];}
const body='/* Mizu Japanese · English kanji data: reading, meaning and parts in English.\n   Meanings and readings come from KANJIDIC2 (Electronic Dictionary Research and Development Group), CC BY-SA 4.0,\n   by way of the kanji-data project. Made with tools/make-kanji-en.js. Each entry: [ON reading, kun reading, meaning, parts]. */\nconst KJE='+JSON.stringify(out).replace(/\],"/g,'],\n"')+';\n';
fs.writeFileSync(path.join(repo,'data/kanji-en.js'),body);console.log(Object.keys(out).length,'kanji, no parts',noP,(body.length/1024|0)+'KB');
