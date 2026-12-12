// Last Hand v2.7.3 - Monte-Carlo ekonomi: duplikat kartu per level dungeon, Rune Peleburan, biaya Perkuat.
// Jalankan: node tools/sim/econ.mjs   (membaca data nyata dari public/data.js)
import {CARDS,STAGES,EVO,EVO_FUSE,EVO_COST} from '../../public/data.js';
const arg=process.argv[2]||'baru';
const CFG={
  lama:{w:[[70,20,8,1.7,.25,.05],[55,25,14,4.5,1.2,.3],[38,28,20,10,3.2,.8]],D:[[1,2,3,4],[1,1,2,3],[1,1,1,2]]},
  baru:{w:[[76,17,5,1.5,.4,.1],[66,21,8,3.5,1,.5],[52,26,10,7,3.2,1.8]],D:[[1,1,2,3],[1,1,1,2],[1,1,1,1]]}
}[arg];
const NAMES=['Common','Rare','Epic','Legend','Mythic','Immortal'];
const pool=[0,0,0,0,0,0];for(const k in CARDS){const c=CARDS[k];if(c.sp||k.startsWith('ev_')||k==='neraka'||k==='kegelapan')continue;pool[c.r||0]++}
const N=[1,2,3];
const dIdx=r=>r>=4?2:r>=2?1:0, need=r=>CFG.D[dIdx(r)].reduce((a,b)=>a+b,0);
function days(r,lvl,runsPerDay,trials=4000){
  const w=CFG.w[lvl][r]/100/pool[r],need_=need(r),res=[];
  for(let t=0;t<trials;t++){let got=0,d=0;while(got<need_){d++;for(let i=0;i<runsPerDay*N[lvl];i++)if(Math.random()<w)got++;if(d>5000)break}res.push(d)}
  res.sort((a,b)=>a-b);return [res[trials*.1|0],res[trials*.5|0],res[trials*.9|0]];
}
console.log('=== konfigurasi:',arg,' pool kartu per rarity:',pool.join('/'));
console.log('Duplikat total untuk Lv5:',NAMES.map((n,r)=>n+' '+need(r)).join(' | '));
for(const [label,lvl,runs] of [['Lv dungeon 3, 1,5 run skill/hari (santai)',2,1.5],['Lv dungeon 3, 3 run skill/hari (fokus)',2,3],['Lv dungeon 2, 3 run skill/hari',1,3]]){
  console.log('\n'+label+'  [hari: p10 / median / p90 untuk SATU kartu target]');
  NAMES.forEach((n,r)=>{const [a,b,c]=days(r,lvl,runs);console.log('  '+n.padEnd(9),String(a).padStart(4),String(b).padStart(5),String(c).padStart(5))})}

/* ---------- Rune Peleburan (bahan Combine: 2 per kartu evolusi) ---------- */
const DGF=[{p:20,n:[1,1]},{p:30,n:[1,1]},{p:45,n:[1,2]}];
const rr=R=>R.n[0]+Math.floor(Math.random()*(R.n[1]-R.n[0]+1));
function fuseDays(lvl,runs,need=EVO_FUSE,trials=4000){const out=[];for(let t=0;t<trials;t++){let f=0,d=0;while(f<need){d++;for(let i=0;i<runs;i++)if(Math.random()*100<DGF[lvl].p)f+=rr(DGF[lvl]);if(d>999)break}out.push(d)}out.sort((a,b)=>a-b);return [out[trials*.1|0],out[trials*.5|0],out[trials*.9|0]]}
console.log('\n=== Rune Peleburan: hari untuk 2 rune (1 Combine) | p10 / median / p90');
for(const [l,r] of [[0,1],[1,1],[2,1],[2,2]])console.log(`  Dungeon Lv${l+1}, ${r} run Batu&Rune/hari :`,fuseDays(l,r).join(' / '));
console.log('  Combine total (11 resep) = '+EVO.length*EVO_FUSE+' rune, Lv3 1 run/hari ~ '+Math.round(EVO.length*EVO_FUSE/(DGF[2].p/100*1.5))+' hari (tidak perlu semua)');

/* ---------- Perkuat: 25*(Lv+1)*(1+tier) emas, Batu Asah 1+(Lv>>1), Lv0->5 ---------- */
const TIER=['Common','Basic','Rare','Epic','Legend','Mythic','Immortal'];
const goldTo=(r,to=5)=>{let g=0,b=0;for(let l=0;l<to;l++){g+=25*(l+1)*(1+r);b+=1+(l>>1)}return {g,b}};
console.log('\n=== Biaya Perkuat Lv0->5 per item');
TIER.forEach((n,r)=>{const c=goldTo(r);console.log('  '+n.padEnd(9),String(c.g).padStart(6),'emas',String(c.b).padStart(3),'Batu Asah')});
const avg=(a,b)=>{let g=0,x=0,e=0,n=0;for(let i=a;i<b;i++){g+=STAGES[i].gold;e+=STAGES[i].exp;n++}return {first:g,replay:g/n/2,n}};
for(const [nm,a,b,st] of [['Wilayah 3',20,30,25],['Wilayah 4',30,40,35]]){
  const s=avg(a,b);
  // pendapatan harian pemain biasa: AFK 1x (8 jam penuh) + 6 ulang stage (emas 50%, Batu 40%) + quest harian + Dungeon (3 gratis: 1 emas Lv3, 1 batu Lv3, 1 skill)
  const afkG=Math.round((15+12*st+2*40)*.7)*8, afkB=(.3+.05*st)*8;
  const dayG=afkG+6*s.replay+200+550, dayB=afkB+6*.4+4+8;
  console.log(`\n${nm}: emas 1x ${s.first} (rata-rata ${Math.round(s.first/s.n)}/stage), ulang ${Math.round(s.replay)}/stage`);
  console.log(`  pendapatan harian santai: ~${Math.round(dayG)} emas, ~${dayB.toFixed(1)} Batu Asah (AFK ${afkG} emas / ${afkB.toFixed(1)} Batu)`);
  for(const r of [2,3,4]){const c=goldTo(r);console.log(`  1 item ${TIER[r]} +5: ${(c.g/dayG).toFixed(1)} hari emas, ${(c.b/dayB).toFixed(1)} hari Batu  ${c.b/dayB>c.g/dayG?'<- Batu penghambat':''}`)}
  const set=[2,2,2,3,3,3,3,3,3,3].reduce((o,r)=>({g:o.g+goldTo(r).g,b:o.b+goldTo(r).b}),{g:0,b:0});
  console.log(`  10 slot (3 Rare + 7 Epic) +5: ${set.g} emas, ${set.b} Batu = ${(set.g/dayG).toFixed(0)} hari emas / ${(set.b/dayB).toFixed(0)} hari Batu`)}
