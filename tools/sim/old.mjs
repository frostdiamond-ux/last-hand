import * as I from './items_v15.mjs';
import {mc,foeAt,deckFor} from './sim.mjs';
export const upCost=n=>1+(n/3|0);
export function buildOld(tier,enh,L){
  const keys=['hp','atk','blk',...I.SK];const g={};keys.forEach(k=>g[k]=0);const weap=[];
  I.SLOTS.forEach(([s])=>{const t=I.TPL[I.gid(s,tier)];keys.forEach(k=>{g[k]+=(t[k]||0)+((t.up||{})[k]||0)*enh});if(t.card)weap.push(t.card)});
  let sp=(L-1)*2;const up={hp:0,atk:0,blk:0};const order=['atk','hp','blk','atk','hp'];let i=0,guard=0;
  while(guard++<200){const k=order[i++%order.length];if(up[k]>=10)continue;const c=upCost(up[k]);if(sp<c){break}sp-=c;up[k]++}
  const hp=40+4*(L-1)+5*up.hp+g.hp,atk=up.atk+g.atk,blk=up.blk+g.blk;
  const P={hp,patk:atk,matk:atk,blk,crit:g.crit,cdm:g.cdm,dmg:g.dmg,pen:0,lif:0,eva:Math.min(40,g.eva),pdef:Math.min(50,g.dr),mdef:Math.min(50,g.dr),reg:g.reg,pres:g.pres,fres:g.fres};
  P.deck=deckFor(tier,weap);return P}
export const powerOld=P=>P.hp+5*P.patk+4*P.blk;
