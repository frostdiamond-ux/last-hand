import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
const ids=STAGES.slice(10).map(s=>s.id);
const base=Object.fromEntries(ids.map(k=>[k,JSON.parse(JSON.stringify(FOES[k]))]));
const F=[.6,.7,.8,.9,1,1.1,1.2,1.3,1.4,1.5,1.6,1.8,2];
ids.forEach((k,j)=>{const i=10+j,b=base[k];let row=[];
  for(const f of F){const hf=f,df=1+(f-1)*.8;const fo={...b,hp:Math.round(b.hp*hf),acts:b.acts.map(a=>a.d?{...a,d:Math.round(a.d*df)}:a)};
    const P=buildNat(i,['str','vit','int','dex','agi'],1.65),r=mc(P,fo,200);row.push(`${f}:${r.win.toFixed(2)}/${r.win?(r.hp*100|0):0}`)}
  console.log(String(i+1).padStart(2),k.padEnd(9),row.join(' '))});
