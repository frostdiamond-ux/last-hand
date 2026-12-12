/* Lengan bersendi untuk Golem dan jiwa Raja Iblis (v0.9z).
   Pose mengikuti ekspresi sprite (e._f) dan dorongan aksi (kick). Tiap sendi memakai pegas, jadi ada jeda dan sedikit memantul. */
import {lvl} from './gfx.js';
export const BODY={golem:'golem_body',rajaiblis:'rajaiblis_body',ksatria:'ksatria_body'};
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* golem: [bahu, siku] dalam derajat, positif = keluar */
const G={idle:[3,2],windup:[62,48],swing:[-8,-16],atk:[48,36],cast:[34,55],release:[62,10],guard:[-12,-42],hurt:[30,28],happy:[52,56],cheer:[52,56]};
/* raja iblis: posisi tangan dari bahu [keluar, turun] untuk [kiri, kanan] */
const K={idle:[[66,167],[56,280]],windup:[[100,-110],[150,-60]],swing:[[20,170],[180,-10]],atk:[[90,40],[170,30]],cast:[[130,-20],[135,-25]],
  release:[[40,150],[185,10]],guard:[[-70,120],[-70,150]],hurt:[[140,70],[130,150]],happy:[[120,-70],[130,-60]],cheer:[[120,-70],[130,-60]]};
const HOLD={windup:700,swing:420,release:450,hurt:360,guard:700,cast:900,cheer:700};
const S=v=>({x:v,v:0});
function spr(s,t,k,c,dt){if(!dt){s.x=t;s.v=0;return s.x}for(let h=dt/3,i=0;i<3;i++){s.v+=(k*(t-s.x)-c*s.v)*h;s.x+=s.v*h}return s.x}
const div=(p,o,before)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;inset:0;pointer-events:none;transform-origin:${o}`;before?p.insertBefore(d,before):p.appendChild(d);return d};
const pic=(p,n)=>{const i=new Image();i.alt='';i.src=`assets/chars/${n}.png`;i.style.cssText='position:absolute;inset:0;width:100%;height:100%';p.appendChild(i)};
const set=new Set();let raf=0,last=0;

function golem(L,b){
  const A=[['L',1,'24.4% 46.5%','19% 66.5%'],['R',-1,'75.6% 46.5%','81% 66.5%']].map(([n,sd,o1,o2])=>{
    const up=div(b,o1,b.querySelector('img.b'));pic(up,'golem_up'+n);const fo=div(up,o2);pic(fo,'golem_fore'+n);
    return{sd,up,fo,s:S(3),f:S(2)}});
  L.draw=(pose,t,dt)=>A.forEach((a,i)=>{
    let [s,f]=G[pose]||G.idle;
    if(dt&&(pose==='idle'||pose==='talk')){s+=2.6*Math.sin(t*1.5+i*1.3);f+=3.5*Math.sin(t*1.5+i*1.3-.9);if(pose==='talk'&&i){s+=14;f+=24+9*Math.sin(t*7)}}
    const fast=pose==='swing';
    const x=spr(a.s,s,fast?240:75,fast?20:10,dt),y=spr(a.f,f+(dt?-a.s.v*.08:0),fast?200:60,fast?17:8,dt);
    a.up.style.transform=`rotate(${a.sd*x}deg)`;a.fo.style.transform=`rotate(${a.sd*y}deg)`;
    a.up.style.zIndex=pose==='guard'?1:'';
  });
}

/* ksatria rahmat (v2.8.1): lengan kiri memegang pedang (bahu > siku > pergelangan, pedang ikut berputar), lengan kanan bebas (bahu > siku).
   Pose = [bahu, siku, pergelangan] derajat; positif = keluar dari badan. Jumlah sudut ketiganya menentukan kemiringan bilah (positif = condong ke belakang, negatif = menebas ke depan). */
const KL={idle:[4,3,0],windup:[34,20,16],swing:[-8,-26,-52],atk:[12,8,-24],cast:[24,38,6],release:[-6,-14,-40],guard:[-18,-52,26],hurt:[28,26,22],happy:[72,12,-44],cheer:[72,12,-44]};
const KR={idle:[4,6],windup:[44,30],swing:[-12,-22],atk:[16,12],cast:[70,44],release:[56,12],guard:[-22,-62],hurt:[32,32],happy:[150,24],cheer:[150,24]};
function knight(L,b){
  const mkA=(n,sd,o1,o2,o3)=>{const up=div(b,o1);pic(up,'ksatria_up'+n);const fo=div(up,o2);pic(fo,'ksatria_fore'+n);let sw=null;if(o3){sw=div(fo,o3);pic(sw,'ksatria_sword')}
    return{sd,up,fo,sw,s:S(4),f:S(3),w:S(0)}};
  const A=[mkA('R',-1,'68.1% 46.9%','76.6% 62.8%'),mkA('L',1,'31.9% 46.9%','23.4% 62.8%','17.5% 81.3%')];
  L.draw=(pose,t,dt)=>A.forEach((a,i)=>{
    const P=(i?KL:KR)[pose]||(i?KL:KR).idle;let [s,f,w]=P;w=w||0;
    if(dt&&(pose==='idle'||pose==='talk')){const ph=t*1.4+i*1.7;s+=2.2*Math.sin(ph);f+=3*Math.sin(ph-.8);w+=i?2.5*Math.sin(ph-1.4):0;if(pose==='talk'&&!i){s+=22;f+=30+10*Math.sin(t*7)}}
    const fast=pose==='swing'||pose==='release';
    const x=spr(a.s,s,fast?260:80,fast?21:10,dt),y=spr(a.f,f,fast?230:70,fast?19:9,dt);
    a.up.style.transform=`rotate(${a.sd*x}deg)`;a.fo.style.transform=`rotate(${a.sd*y}deg)`;
    if(a.sw){const z=spr(a.w,w,fast?300:90,fast?22:10,dt);a.sw.style.transform=`rotate(${a.sd*z}deg)`}
  });
}

const NS='http://www.w3.org/2000/svg',INK='#241a48';
const el=(p,tag,at)=>{const n=document.createElementNS(NS,tag);for(const k in at)n.setAttribute(k,at[k]);p.appendChild(n);return n};
const f1=v=>v.toFixed(1);
function demon(L,b){
  const svg=el(b,'svg',{viewBox:'0 0 800 1120'});svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none';
  const front=new Image();front.alt='';front.src='assets/chars/rajaiblis_front.png';front.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';b.insertBefore(front,svg.nextSibling);
  const A=[-1,1].map((sd,i)=>{
    const g=el(svg,'g',{'stroke-linejoin':'round','stroke-linecap':'round'});
    const sleeve=el(g,'path',{fill:'#231640',stroke:INK,'stroke-width':5});
    const fold=el(g,'path',{fill:'none',stroke:'#4a3478','stroke-width':5});
    const trim=el(g,'path',{fill:'none',stroke:'#c9a14a','stroke-width':7});
    const hand=el(g,'g',{});
    el(hand,'path',{d:'M-18 14l-8 15M0 22l0 18M18 14l8 15',stroke:'#e8e0f8','stroke-width':5,fill:'none'});
    el(hand,'ellipse',{rx:26,ry:24,fill:'#8d6bb8',stroke:INK,'stroke-width':5});
    const r=K.idle[i];return{sd,sleeve,fold,trim,hand,x:S(r[0]),y:S(r[1]),ex:S(0),ey:S(0),init:0}});
  const orb=el(svg,'g',{});
  el(orb,'circle',{r:66,fill:'#c04bff',opacity:.3});el(orb,'circle',{r:40,fill:'#a030f0',stroke:INK,'stroke-width':5});
  el(orb,'circle',{r:22,fill:'#f0a0ff'});const flame=el(orb,'path',{d:'M-24-36Q0-80 10-34Q34-62 26-26Z',fill:'#e070ff'});
  const ox=S(150),oy=S(472),os=S(1);
  L.draw=(pose,t,dt)=>{
    A.forEach((a,i)=>{
      let [o,d]=(K[pose]||K.idle)[i];
      if(dt){const w=t*1.35+i*1.9;o+=9*Math.sin(w);d+=11*Math.sin(w*.8+1);if(pose==='talk'&&i){o+=42+16*Math.sin(t*5);d-=100+20*Math.sin(t*3.7)}}
      const fast=pose==='swing',k=fast?220:65,c=fast?21:10;
      const sx=400+a.sd*134,sy=418,hx=sx+a.sd*spr(a.x,o,k,c,dt),hy=sy+spr(a.y,d,k,c,dt);
      /* siku tertinggal sedikit di belakang tangan, menekuk ke luar */
      const dx=hx-sx,dy=hy-sy,len=Math.hypot(dx,dy)||1,bend=Math.max(16,(290-len)*.34);
      let nx=-dy/len,ny=dx/len;if(nx*a.sd+ny*.5<0){nx=-nx;ny=-ny}
      const tx=sx+dx*.5+nx*bend,ty=sy+dy*.5+ny*bend;
      if(!a.init){a.ex.x=tx;a.ey.x=ty;a.init=1}
      const ex=spr(a.ex,tx,110,13,dt),ey=spr(a.ey,ty,110,13,dt);
      const cx=2*ex-(sx+hx)/2,cy=2*ey-(sy+hy)/2,P=[],Q=[],M=[];
      for(let j=0;j<=14;j++){
        const u=j/14*.9,v=1-u,x=v*v*sx+2*v*u*cx+u*u*hx,y=v*v*sy+2*v*u*cy+u*u*hy;
        let gx=v*(cx-sx)+u*(hx-cx),gy=v*(cy-sy)+u*(hy-cy);const m=Math.hypot(gx,gy)||1;gx/=m;gy/=m;
        const w=31-9*Math.sin(Math.min(1,u*1.5)*Math.PI/2)+24*Math.pow(u/.9,3);
        P.push(`${f1(x-gy*w)} ${f1(y+gx*w)}`);Q.unshift(`${f1(x+gy*w)} ${f1(y-gx*w)}`);M.push(`${f1(x)} ${f1(y)}`);
      }
      a.sleeve.setAttribute('d',`M${P.join('L')}L${Q.join('L')}Z`);
      a.trim.setAttribute('d',`M${P[14]}L${Q[0]}`);
      a.fold.setAttribute('d',`M${M.slice(2,12).join('L')}`);
      const ang=Math.atan2(hy-cy,hx-cx)*180/Math.PI-90;
      a.hand.setAttribute('transform',`translate(${f1(hx)} ${f1(hy)}) rotate(${f1(ang)})`);
      if(!i){
        const up=pose==='cast'||pose==='windup';
        const x=spr(ox,hx-46,28,6,dt),y=spr(oy,hy-(up?95:110)+(dt?10*Math.sin(t*2.2):0),28,6,dt),s=spr(os,up?1.45:pose==='hurt'?.7:1,60,9,dt);
        orb.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})`);
        flame.setAttribute('transform',`scale(1 ${dt?(1+.18*Math.sin(t*9)).toFixed(2):1})`);
      }
    });
  };
}

export function limbs(e){
  const b=e.querySelector('.bw');if(!b||!BODY[e._k])return;
  const L={e,t:Math.random()*9,act:null,until:0};
  (e._k==='golem'?golem:e._k==='ksatria'?knight:demon)(L,b);
  e._limb=L;L.draw('idle',L.t,0);set.add(L);
  if(!raf)raf=requestAnimationFrame(tick);
}
const ALIAS={punch:'swing',stab:'swing',bite:'swing'};
export function limbKick(e,name){name=ALIAS[name]||name;const L=e&&e._limb;if(L&&HOLD[name]){L.act=name;L.until=performance.now()+HOLD[name]}}
function tick(now){
  raf=0;if(!set.size)return;raf=requestAnimationFrame(tick);
  if(now-last<[200,33,0][lvl()])return;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  const still=reduce()||lvl()===0;
  for(const L of set){
    if(!L.e.isConnected){L.miss=(L.miss||0)+1;if(L.miss>600)set.delete(L);continue}
    L.miss=0;L.t+=dt;
    const f=L.e._f,pose=now<L.until?L.act:(f==='blink'||!f?'idle':f);
    /* saat bicara, mulut berganti talk/idle: tahan gestur bicara sebentar */
    if(f==='talk')L.talk=now+400;
    L.draw(pose==='idle'&&now<L.talk?'talk':pose,L.t,still?0:dt);
  }
}
