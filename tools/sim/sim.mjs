// Simulator keseimbangan sederhana. Meniru aturan battle: tangan 5 kartu, energi 3, sisa energi jadi blok 3, musuh bergiliran.
import {CARDS,START_DECK,FOES,STAGES,ENERGI,SISA_BLOK} from '../../public/data.js';
let seed=12345;export const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const isMagic=c=>['sihir','gelap','terang'].includes(c.t);
// deck sesuai tier (kartu hadiah/gacha yang masuk akal dimiliki pemain di tier itu)
const POOL=[[],['api','sayat'],['badai','dinding'],['bulan','benteng'],['naga','aegis'],['meteor_m','kubah'],['akhir','surga']];
export function deckFor(tier,weap){const d=[...START_DECK];for(let t=1;t<=tier;t++)(POOL[t]||[]).forEach(k=>{if(!d.includes(k))d.push(k)});
  const w=weap.slice();// kartu senjata
  // buang kartu lemah dari awal supaya total 10 (pemain pintar mengganti kartu)
  const weak=['pukul','tusuk','panah'];const out=[...d];while(out.length+w.length>10){const i=out.findIndex(k=>weak.includes(k));if(i<0)out.pop();else out.splice(i,1)}return [...out,...w]}
export function fight(P,foe,{maxT=40}={}){
  let hp=P.hp,eh=foe.hp,eb=0,estr=0,pois=0,turn=0,blk=0;const deckAll=P.deck;let pile=shuf(deckAll),disc=[],hand=[];
  const draw=n=>{for(let i=0;i<n;i++){if(!pile.length){pile=shuf(disc);disc=[]}if(pile.length)hand.push(pile.pop())}};
  const mit=(def,pen)=>1-Math.max(-.5,Math.min(.6,(def||0)/100*(1-(pen||0)/100)));
  let taken=0;
  while(turn<maxT){turn++;
    if(pois>0){const n=Math.max(0,pois-(P.pres||0));hp-=n;taken+=n;pois--;if(hp<=0)return {win:0,turns:turn,hp:0}}
    if(P.reg)hp=Math.min(P.hp,hp+P.reg);
    blk=0;disc.push(...hand);hand=[];draw(5);let en=ENERGI+(P.en||0);
    const a=foe.acts[(turn-1)%foe.acts.length];
    const inc=a.d?Math.max(0,Math.floor((a.d+estr)*(a.m?mit(P.mdef,0):mit(P.pdef,0)))*(1-Math.min(40,P.eva||0)/100)):0;
    // pilih subset terbaik
    const cs=hand.map(k=>CARDS[k]);let best=null,bu=-1e9;const n=cs.length;
    for(let m=0;m<(1<<n);m++){let cost=0,u=0,b=0,dd=0,c=0;for(let i=0;i<n;i++)if(m>>i&1){const x=cs[i];c++;cost+=x.xc?en:x.c;
        if(x.d){const bonus=isMagic(x)?(P.matk||0):(P.patk||0);const defE=isMagic(x)?(foe.md||0):(foe.pd||0);
          const per=Math.max(1,Math.floor((x.d+bonus+(P.dmg||0))*mit(defE,P.pen)));dd+=per*(x.x||1)*(1+((P.crit||0)/100)*((P.cdm||0)+50)/100)}
        if(x.b)b+=x.b+(P.blk||0);if(x.heal)u+=x.heal*.6;if(x.self)u-=x.self;if(x.draw)u+=2*x.draw}
      if(P.lim&&c>P.lim)continue;if(cost>en)continue;const left=en-cost;b+=left*SISA_BLOK;
      const eff=Math.max(0,dd-eb);const kill=eff>=eh?1000:0;u+=eff+kill+Math.min(b,inc)*1.15+Math.max(0,b-inc)*.05;if(u>bu){bu=u;best=m}}
    let used=0;
    for(let i=0;i<n;i++)if(best>>i&1){const x=cs[i];used+=x.xc?en:x.c;
      if(x.d){const bonus=isMagic(x)?(P.matk||0):(P.patk||0);const defE=isMagic(x)?(foe.md||0):(foe.pd||0);
        for(let h=0;h<(x.x||1);h++){let v=Math.floor((x.d+bonus+(P.dmg||0)));if(rnd()*100<(P.crit||0))v=Math.floor(v*(1.5+(P.cdm||0)/100));v=Math.max(1,Math.floor(v*mit(defE,P.pen)));
          const ab=Math.min(eb,v);eb-=ab;const dm=v-ab;eh-=dm;if(P.lif)hp=Math.min(P.hp,hp+dm*P.lif/100);if(eh<=0)return {win:1,turns:turn,hp:hp/P.hp,taken}}}
      if(x.b)blk+=x.b+(P.blk||0);if(x.heal)hp=Math.min(P.hp,hp+x.heal);if(x.self)hp-=x.self}
    blk+=Math.max(0,en-used)*SISA_BLOK;if(hp<=0)return {win:0,turns:turn,hp:0};
    const cards=hand.filter((k,i)=>!(best>>i&1));disc.push(...hand.filter((k,i)=>best>>i&1));hand=cards;
    // musuh bergerak
    eb=0;if(a.ms&&a.ms.str)estr+=a.ms.str;
    if(a.b)eb=a.b;
    if(a.d){if(rnd()*100>=Math.min(40,P.eva||0)){let v=Math.floor((a.d+estr)*(a.m?mit(P.mdef,0):mit(P.pdef,0)));v=Math.max(1,v);const ab=Math.min(blk,v);const dm=v-ab;hp-=dm;taken+=dm;if(a.st&&a.st.pois)pois+=a.st.pois}}
    if(hp<=0)return {win:0,turns:turn,hp:0,taken};
  }
  return {win:0,turns:maxT,hp:Math.max(0,hp)/P.hp,taken};
}
export function mc(P,foe,N=300){let w=0,t=0,h=0,tk=0;for(let i=0;i<N;i++){const r=fight(P,foe);w+=r.win;t+=r.turns;h+=r.win?r.hp:0;tk+=r.taken||0}return {win:w/N,turns:t/N,hp:w?h/w:0}}
// musuh virtual untuk stage ke-i (0-9 asli; >9 memakai pola penskalaan v0.9q dengan templat berputar)
const BASE={};const raw=await import('../../public/data.js');
export function foeAt(i){if(i<10)return raw.FOES[raw.STAGES[i].id];
  const tpl=['goblin','laba','kerangka','goblin2','golem','penjaga','lendir','jamur'];const id=tpl[i%tpl.length];const f=BASEFOE[id];
  return {...f,hp:Math.round(f.hp*(1.12+.04*i)),acts:f.acts.map(a=>a.d?{...a,d:Math.round(a.d*(1.08+.03*i))}:a)}}
// FOES di data.js sudah diskalakan untuk 10 stage pertama; ambil nilai dasar dengan membagi balik
export const BASEFOE={};raw.STAGES.forEach((s,i)=>{const f=raw.FOES[s.id];BASEFOE[s.id]={...f,hp:Math.round(f.hp/(1.12+.04*i)),acts:f.acts.map(a=>a.d?{...a,d:Math.round(a.d/(1.08+.03*i))}:a)}});
