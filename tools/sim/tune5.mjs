import {mc,foeAt} from './sim.mjs';import {buildNew} from './build.mjs';import * as I from '../../public/items.js';
const LV=[3,6,10,15,20,25,30];
const avgFoe=(i,P)=>{const ids=i<10?[i]:[i,i+1,i+2,i+3];let w=0;ids.forEach(j=>{w+=mc(P,foeAt(j),80).win});return w/ids.length};
function lad(TPL,tiers=7){const o=[[],[]];[0,5].forEach((enh,e)=>{for(let t=0;t<tiers;t++){const P=buildNew(t,enh,LV[t],undefined,TPL);let best=-1,fails=0;for(let i=0;i<=130;i+=2){if(avgFoe(i,P)>=.8){best=i;fails=0}else if(++fails>=3)break}o[e].push(best)}});return o}
const geo=(f,r)=>[0,1,2,3,4,5,6].map(t=>+(f*r**t).toFixed(3));
for(const [rA,fD,rD,fP,rP] of [[1.30,.55,1.28,.8,1.29],[1.30,.4,1.28,.6,1.29],[1.27,.55,1.26,.8,1.26],[1.3,.7,1.24,.9,1.24]]){
 const cfg={...I.CFG,TA:geo(1,rA),TF:geo(fD,rD),TP:geo(fP,rP)};const o=lad(I.buildTPL(cfg));console.log(JSON.stringify({rA,fD,rD,fP,rP}),'\n +0',o[0].join(' '),'\n +5',o[1].join(' '))}
console.log('target +0: 6 16 28 42 58 76 95 | +5: 14 28 42 58 76 95 120');
