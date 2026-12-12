import {mc,foeAt,deckFor,fight} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';
import * as N from '../../public/items.js';import * as O from './items_v15.mjs';import {derive} from '../../public/rpg.js';import {alloc} from './build.mjs';
const need=l=>36+26*(l-1);
function levelAt(i,mult=1.5){let e=0;for(let j=0;j<i;j++)e+=STAGES[j].exp;e*=mult;let l=1;while(e>=need(l)){e-=need(l);l++}return l}
const strip=f=>({...f,pd:0,md:0,acts:f.acts.map(a=>({...a,m:0}))});
const upCost=n=>1+(n/3|0);
function owned(i,TPLmod){const ids=['pedang_tumpul','jubah_lusuh','cincin_aldervane'];for(let j=0;j<i;j++)if(STAGES[j].drop)ids.push(STAGES[j].drop);
  const bySlot={};ids.forEach(id=>{const t=TPLmod[id];bySlot[t.slot]=id});return Object.values(bySlot)}
function buildNat(i,model){const L=levelAt(i);const ids=owned(i,model==='old'?O.TPL:N.TPL);
 if(model==='old'){const g={hp:0,atk:0,blk:0};const w=[];ids.forEach(id=>{const t=O.TPL[id];g.hp+=t.hp||0;g.atk+=t.atk||0;g.blk+=t.blk||0;if(t.card)w.push(t.card)});
  let sp=(L-1)*2;const up={hp:0,atk:0,blk:0},ord=['atk','hp','blk'];let k=0,s=0;while(s++<100){const a=ord[k++%3];if(up[a]>=10)continue;const c=upCost(up[a]);if(sp<c)break;sp-=c;up[a]++}
  const hp=40+4*(L-1)+5*up.hp+g.hp;const P={hp,patk:up.atk+g.atk,matk:up.atk+g.atk,blk:up.blk+g.blk,deck:deckFor(0,w).slice(0,10-w.length).concat(w)};return P}
 const gear={},attr={},w=[];ids.forEach(id=>{const t=N.TPL[id];const x=N.statOf(t,0);for(const k in x){if(N.ATTRK.includes(k))attr[k]=(attr[k]||0)+x[k];else gear[k]=(gear[k]||0)+x[k]}if(t.card)w.push(t.card)});
 const up=alloc(L,['str','vit','int','dex','agi']);for(const a in up)attr[a]=(attr[a]||0)+up[a];const d=derive(attr,gear,L);d.hp=Math.round(d.hp);d.deck=deckFor(0,w).slice(0,10-w.length).concat(w);return d}
console.log('stage  Lv | LAMA: win turns hp% ATK HP | BARU: win turns hp% patk matk pdef mdef HP');
for(let i=0;i<10;i++){const Po=buildNat(i,'old'),Pn=buildNat(i,'new');const ro=mc(Po,strip(foeAt(i)),300),rn=mc(Pn,foeAt(i),300);
 console.log(String(i+1).padStart(2),String(levelAt(i)).padStart(3),'|',ro.win.toFixed(2),ro.turns.toFixed(1).padStart(5),(ro.hp*100|0)+'%',Po.patk,Po.hp,'|',rn.win.toFixed(2),rn.turns.toFixed(1).padStart(5),(rn.hp*100|0)+'%',Pn.patk.toFixed(1),Pn.matk.toFixed(1),Pn.pdef.toFixed(1),Pn.mdef.toFixed(1),Pn.hp)}
