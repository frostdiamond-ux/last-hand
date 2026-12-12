import {mc,foeAt} from './sim.mjs';import {buildOld,powerOld} from './old.mjs';
const LV=[3,6,10,15,20,25,30];
const avgFoe=(i,P)=>{const ids=i<10?[i]:[i,i+1,i+2,i+3];let w=0,h=0,t=0;ids.forEach(j=>{const r=mc(P,foeAt(j),150);w+=r.win;h+=r.hp;t+=r.turns});return {win:w/ids.length,hp:h/ids.length,turns:t/ids.length}};
for(const enh of [0,5]){console.log('--- model LAMA, penguatan +'+enh);
 for(let t=0;t<7;t++){const P=buildOld(t,enh,LV[t]);let best=-1,lastOk=-1;
  for(let i=0;i<=130;i+=2){const r=avgFoe(i,P);if(r.win>=.8)best=i}
  console.log(['Common','Basic','Rare','Epic','Legend','Mythic','Immortal'][t].padEnd(9),'Lv',LV[t],'HP',P.hp,'ATK',P.patk,'BLK',P.blk,'power',powerOld(P),'| stage terjauh win>=80%:',best,'(rec stage itu ~',Math.round(32+9.5*best),')')}}
