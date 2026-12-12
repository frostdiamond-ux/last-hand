import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
const ids=STAGES.slice(10).map(s=>s.id);
const base=Object.fromEntries(ids.map(k=>[k,JSON.parse(JSON.stringify(FOES[k]))]));
const hf=+process.argv[2]||1,df=+process.argv[3]||1,bf=+(process.argv[4]||df);
for(const mult of [1.5,1.8]){
  console.log(`-- hp x${hf}, dmg x${df}, boss x${bf}, exp mult ${mult}`);
  ids.forEach((k,j)=>{const i=10+j,b=base[k],isb=k==='ketua',h=isb?bf:hf,d=isb?bf:df;
    const f={...b,hp:Math.round(b.hp*h),acts:b.acts.map(a=>a.d?{...a,d:Math.round(a.d*d)}:a)};
    const P=buildNat(i,['str','vit','int','dex','agi'],mult),r=mc(P,f,300);
    console.log(String(i+1).padStart(2),k.padEnd(9),'Lv',P.L,'win',r.win.toFixed(2),'turns',r.turns.toFixed(1),'hp%',(r.hp*100|0))})
}
