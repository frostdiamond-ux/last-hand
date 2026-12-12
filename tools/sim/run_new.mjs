import {mc,foeAt} from './sim.mjs';import {buildNew} from './build.mjs';import * as I from '../../public/items.js';
const LV=[3,6,10,15,20,25,30];const NM=['Common','Basic','Rare','Epic','Legend','Mythic','Immortal'];
const avgFoe=(i,P)=>{const ids=i<10?[i]:[i,i+1,i+2,i+3];let w=0,h=0;ids.forEach(j=>{const r=mc(P,foeAt(j),120);w+=r.win;h+=r.hp});return {win:w/ids.length,hp:h/ids.length}};
export function ladder(TPL,label,order){
  const out=[];for(const enh of [0,5]){const row=[];
   for(let t=0;t<7;t++){const P=buildNew(t,enh,LV[t],order,TPL);let best=-1;for(let i=0;i<=130;i+=2){const r=avgFoe(i,P);if(r.win>=.8)best=i}row.push(best)}out.push(row)}
  console.log(label,'\n  +0:',out[0].join(' '),'\n  +5:',out[1].join(' '));return out}
if(process.argv[1].endsWith('run_new.mjs'))ladder(I.TPL,'KONFIG AWAL');
