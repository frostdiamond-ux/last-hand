import * as I from '../../public/items.js';
import {derive,FX,AT,ATTR_MAX} from '../../public/rpg.js';
import {deckFor} from './sim.mjs';
export const upCost=n=>1+(n/3|0);
export function alloc(L,order){let sp=(L-1)*2;const up={str:0,int:0,vit:0,agi:0,dex:0};let i=0,g=0,stuck=0;
  while(g++<500){const k=order[i++%order.length];if(up[k]>=ATTR_MAX)continue;const c=upCost(up[k]);if(sp<c){if(++stuck>order.length*2)break;continue}stuck=0;sp-=c;up[k]++}return up}
export function buildNew(tier,enh,L,order=['str','vit','int','dex','agi'],TPL=I.TPL){
  const gear={},weap=[],attr={};
  I.SLOTS.forEach(([s])=>{const t=TPL[I.gid(s,tier)];const x=I.statOf(t,enh);for(const k in x){if(I.ATTRK.includes(k))attr[k]=(attr[k]||0)+x[k];else gear[k]=(gear[k]||0)+x[k]}if(t.card)weap.push(t.card)});
  const up=alloc(L,order);for(const a in up)attr[a]=(attr[a]||0)+up[a];
  const d=derive(attr,gear,L);d.hp=Math.round(d.hp);d.deck=deckFor(tier,weap);d.attr=attr;return d}
