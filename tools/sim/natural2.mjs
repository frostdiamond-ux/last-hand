// v2.1: progres alami stage 1 sampai 20 (termasuk Wilayah 2) dengan item drop asli. node natural2.mjs
import {mc,deckFor} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';
import * as N from '../../public/items.js';import {derive} from '../../public/rpg.js';import {alloc} from './build.mjs';
const need=l=>36+26*(l-1);
function levelAt(i,mult=1.5){let e=0;for(let j=0;j<i;j++)e+=STAGES[j].exp;e*=mult;let l=1;while(e>=need(l)){e-=need(l);l++}return l}
function owned(i){const ids=['pedang_tumpul','jubah_lusuh','cincin_aldervane'];for(let j=0;j<i;j++)if(STAGES[j].drop)ids.push(STAGES[j].drop);
  const bySlot={};ids.forEach(id=>{const t=N.TPL[id];bySlot[t.slot]=id});return Object.values(bySlot)}
export function buildNat(i,order=['str','vit','int','dex','agi'],mult=1.5){
  const L=levelAt(i,mult),ids=owned(i),gear={},attr={},w=[];
  ids.forEach(id=>{const t=N.TPL[id];const x=N.statOf(t,0);for(const k in x){if(N.ATTRK.includes(k))attr[k]=(attr[k]||0)+x[k];else gear[k]=(gear[k]||0)+x[k]}if(t.card)w.push(t.card)});
  const up=alloc(L,order);for(const a in up)attr[a]=(attr[a]||0)+up[a];const d=derive(attr,gear,L);d.hp=Math.round(d.hp);d.deck=deckFor(0,w).slice(0,10-w.length).concat(w);d.L=L;return d}
if((process.argv[1]||'').endsWith('natural2.mjs')){
  console.log('stage Lv | win  turns hp%  | patk matk pdef mdef HP | foe');
  for(let i=0;i<STAGES.length;i++){const P=buildNat(i),f=FOES[STAGES[i].id],r=mc(P,f,300);
    console.log(String(i+1).padStart(2),String(P.L).padStart(3),'|',r.win.toFixed(2),r.turns.toFixed(1).padStart(5),(r.hp*100|0)+'%'.padStart(3),'|',P.patk.toFixed(0).padStart(4),P.matk.toFixed(0).padStart(4),P.pdef.toFixed(0).padStart(4),P.mdef.toFixed(0).padStart(4),String(P.hp).padStart(3),'|',STAGES[i].id)}
}
