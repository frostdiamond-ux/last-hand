import {mc} from './sim.mjs';import {STAGES,FOES} from '../../public/data.js';import {buildNat} from './natural2.mjs';
const i=15,P=buildNat(i,['str','vit','int','dex','agi'],1.65);
const V=[['A pd30 ar10 hp x1 d x1',{hp:400,pd:30,tr:{armor:10,rage:1}},1],['B pd20 ar6 hp330 d x1',{hp:330,pd:20,tr:{armor:6,rage:1}},1],
 ['C pd20 ar6 hp300 d x1',{hp:300,pd:20,tr:{armor:6,rage:1}},1],['D pd20 ar6 hp280 d x.9',{hp:280,pd:20,tr:{armor:6,rage:1}},.9],['E pd15 ar5 hp300 d x.95',{hp:300,pd:15,tr:{armor:5,rage:1}},.95],['F pd15 ar5 hp260 d x1',{hp:260,pd:15,tr:{armor:5,rage:1}},1]];
const k=FOES.ketua,b=JSON.parse(JSON.stringify(k));const sc=1.12+.04*i,dc=1.08+.03*i;
for(const [n,o,d] of V){const acts=[{d:18},{b:16,ms:{str:2}},{d:26},{d:16},{d:38}].map(a=>a.d?{...a,d:Math.round(a.d*d*dc)}:a);
 const f={n:'k',hp:Math.round(o.hp*sc),pd:o.pd,md:-10,tr:o.tr,acts};const r=mc(P,f,300);console.log(n.padEnd(26),'hp',f.hp,'win',r.win.toFixed(2),'turns',r.turns.toFixed(1),'hp%',(r.hp*100|0))}
console.log('player Lv',P.L,'hp',P.hp,'patk',P.patk.toFixed(0))
