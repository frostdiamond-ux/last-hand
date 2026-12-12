// v2.7: cari pengali (hp, damage) musuh Chapter 4 supaya stage biasa menang ~100% dengan sisa HP 35-55%, bos ~75%. node tune_ch4.mjs
import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
const scale=(f,k)=>({...f,hp:Math.round(f.hp*k),acts:f.acts.map(a=>a.d?{...a,d:Math.round(a.d*k)}:a)});
for(let i=30;i<40;i++){
  const P=buildNat(i),id=STAGES[i].id,boss=STAGES[i].boss;let best=null;
  for(let k=1.0;k>=0.45;k-=0.025){const r=mc(P,scale(FOES[id],k),300);
    const ok=boss?(r.win>=.7&&r.win<=.85):(r.win>=.97&&r.hp>=.35);
    if(ok||(boss&&r.win>.85)){best={k:+k.toFixed(3),win:r.win,hp:r.hp,turns:r.turns};break}}
  console.log(i+1,id,best?JSON.stringify(best):'tidak ketemu');
}
