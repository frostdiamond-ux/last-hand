// v2.2: cari skala HP/damage musuh Wilayah 2 setelah 4 stage disisipkan. node tune_ch2b.mjs
import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
const sc=(f,h,d)=>({...f,hp:Math.round(f.hp*h),acts:f.acts.map(a=>a.d?{...a,d:Math.round(a.d*d)}:a)});
const T=JSON.parse(process.argv[2]||'{}');
for(let i=10;i<STAGES.length;i++){const id=STAGES[i].id,[h,d]=T[id]||[1,1],f=sc(FOES[id],h,d),r=mc(buildNat(i),f,400);
  console.log(String(i+1).padStart(2),id.padEnd(9),'hp',String(f.hp).padStart(4),'| win',r.win.toFixed(2),'turns',r.turns.toFixed(1),'hp%',(r.hp*100|0))}
