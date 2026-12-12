// v2.7.4: cek kesulitan setelah penyetelan ulang (FOES sudah memuat pengali di data.js). node tune274.mjs
import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
for(let i=0;i<40;i++){if(i===9)continue;const r=mc(buildNat(i),FOES[STAGES[i].id],150);console.log(String(i+1).padStart(2),STAGES[i].id.padEnd(9),STAGES[i].boss?'BOSS':'    ','menang',r.win.toFixed(2),'sisaHP',r.hp.toFixed(2),'rec',STAGES[i].rec,'emas',STAGES[i].gold)}
