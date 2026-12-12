/* Api realistis: sistem partikel di satu canvas (blend aditif "lighter"), tanpa gambar emot.
   Dipakai efek fireball, blast, meteor, dragon, hellfire di fx.js. Canvas hidup hanya selama ada api, lalu dihapus. */
import {lvl} from './gfx.js';
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a);
const RAMPS={
  fire:[[255,255,242],[255,238,150],[255,180,60],[240,96,24],[150,36,14],[46,24,22]],
  hell:[[255,232,224],[255,150,120],[232,52,52],[172,22,62],[92,12,52],[32,10,32]],
  blue:[[240,250,255],[170,220,255],[80,150,255],[50,80,220],[30,40,140],[16,20,50]]
};
const lerpRamp=(r,t)=>{const x=t*(r.length-1),i=Math.min(r.length-2,x|0),f=x-i;return r[i].map((v,k)=>Math.round(v+(r[i+1][k]-v)*f)).join(',')};
const SPR={};
const spr=(ramp,i)=>{
  const k=ramp+i;if(SPR[k])return SPR[k];
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const col=lerpRamp(RAMPS[ramp]||RAMPS.fire,i/11),gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,`rgba(${col},1)`);gr.addColorStop(.32,`rgba(${col},.8)`);gr.addColorStop(.7,`rgba(${col},.25)`);gr.addColorStop(1,`rgba(${col},0)`);
  g.fillStyle=gr;g.fillRect(0,0,64,64);return SPR[k]=c;
};
let SMK=null;
const smoke=()=>{
  if(SMK)return SMK;SMK=document.createElement('canvas');SMK.width=SMK.height=64;const g=SMK.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(40,34,38,.9)');gr.addColorStop(.6,'rgba(30,26,30,.35)');gr.addColorStop(1,'rgba(20,18,22,0)');
  g.fillStyle=gr;g.fillRect(0,0,64,64);return SMK;
};

let cv=null,cx=null,dpr=1,P=[],E=[],raf=0,last=0;
const maxP=()=>[240,520,900][lvl()];

function ensure(L){
  if(cv&&cv.isConnected&&cv.parentNode===L)return;
  cv=document.createElement('canvas');dpr=Math.min(devicePixelRatio||1,[1,1.25,1.5][lvl()]);
  cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';
  L.appendChild(cv);cx=cv.getContext('2d');
}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}

function loop(t){
  raf=0;
  if(!cv||!cv.isConnected){P=[];E=[];return}
  const dt=Math.min(.04,(t-last)/1000);last=t;
  E=E.filter(e=>e(dt));
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(dpr,0,0,dpr,0,0);
  const alive=[];
  // asap dulu (normal), lalu api (aditif)
  for(const p of P){
    p.age+=dt;if(p.age>=p.life)continue;
    p.vx*=Math.max(0,1-p.drag*dt);p.vy=p.vy*Math.max(0,1-p.drag*dt)+p.g*dt;
    p.x+=p.vx*dt;p.y+=p.vy*dt;alive.push(p);
  }
  P=alive;
  cx.globalCompositeOperation='source-over';
  for(const p of P){if(p.k!=='s')continue;const u=p.age/p.life,s=p.s0+(p.s1-p.s0)*u;cx.globalAlpha=p.a*(1-u)*Math.min(1,u*6);cx.drawImage(smoke(),p.x-s/2,p.y-s/2,s,s)}
  cx.globalCompositeOperation='lighter';
  for(const p of P){
    if(p.k==='s')continue;
    const u=p.age/p.life,s=p.s0+(p.s1-p.s0)*u;
    if(p.k==='e'){cx.globalAlpha=p.a*(1-u*u);cx.drawImage(spr(p.r,Math.min(11,2+(u*5|0))),p.x-s/2,p.y-s/2,s,s)}
    else{cx.globalAlpha=Math.min(1,p.a*(1-u)**.6*Math.min(1,u*14+.15));cx.drawImage(spr(p.r,Math.min(11,u*11|0)),p.x-s/2,p.y-s/2,s,s)}
  }
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  if(P.length||E.length)raf=requestAnimationFrame(loop);
  else{cv.remove();cv=null}
}
const add=p=>{if(P.length<maxP()&&(lvl()>0||Math.random()<.6))P.push({vx:0,vy:0,g:0,drag:0,a:1,age:0,k:'f',...p,r:RAMPS[p.r]?p.r:'fire'})};

/* lidah api */
const tongue=(x,y,o)=>add({x,y,vx:o.vx||0,vy:o.vy||0,g:o.g??-40,drag:o.drag??1.2,life:o.life,s0:o.s0,s1:o.s1,r:o.r,a:o.a??1});
const ember=(x,y,o)=>add({k:'e',x,y,vx:o.vx,vy:o.vy,g:o.g??120,drag:.6,life:o.life??rnd(.5,1.1),s0:o.s0??rnd(5,10),s1:2,r:o.r,a:1});
const puff=(x,y,o)=>add({k:'s',x,y,vx:o.vx||0,vy:o.vy||-40,g:-10,drag:.8,life:o.life??rnd(.8,1.4),s0:o.s0,s1:o.s1,a:o.a??.35});

/* bola api terbang dari a ke b. Mengembalikan Promise saat sampai. */
export function fireball(L,a,b,o={}){
  if(reduce())return Promise.resolve();
  ensure(L);
  const {size=56,dur=380,arc=30,r='fire',ease=1.5}=o,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
  return new Promise(res=>{
    let t=0,fin=false;setTimeout(()=>{if(!fin){fin=true;res()}},dur+700);
    E.push(dt=>{
      if(fin)return false;
      t+=dt*1000;const u=Math.min(1,t/dur),e=Math.pow(u,ease);
      const hx=a.x+dx*e,hy=a.y+dy*e-arc*Math.sin(Math.PI*e);
      const n=Math.ceil(dt*60*3.2);
      for(let i=0;i<n;i++){
        // inti terang
        tongue(hx+rnd(-4,4),hy+rnd(-4,4),{vx:-ux*rnd(20,90)+rnd(-30,30),vy:-uy*rnd(20,90)+rnd(-60,-10),life:rnd(.16,.3),s0:size*rnd(.9,1.35),s1:size*.35,r,a:1});
        // ekor memanjang di belakang
        const k=rnd(0,1);
        tongue(hx-ux*size*k*1.8+rnd(-6,6),hy-uy*size*k*1.8+rnd(-6,6),{vx:-ux*rnd(40,140)+rnd(-40,40),vy:-uy*rnd(40,140)+rnd(-90,-20),life:rnd(.3,.6),s0:size*rnd(.5,.95),s1:size*.1,r,a:.85,g:-90});
        if(Math.random()<.35)ember(hx+rnd(-8,8),hy+rnd(-8,8),{vx:-ux*rnd(60,220)+rnd(-90,90),vy:-uy*rnd(60,220)+rnd(-140,10),r});
        if(Math.random()<.16)puff(hx-ux*size,hy-uy*size,{s0:size*.8,s1:size*2.2,vx:-ux*30,vy:-50});
      }
      tongue(hx,hy,{life:.06,s0:size*2.1,s1:size*1.7,r,a:.55,drag:0,g:0});   // pendar panas
      if(u>=1){fin=true;res();return false}
      return true;
    });
    kick();
  });
}

/* semburan api (naga): partikel melesat berbentuk kerucut dari a ke b */
export function stream(L,a,b,o={}){
  if(reduce())return Promise.resolve();
  ensure(L);
  const {dur=520,size=46,spread=.16,r='fire'}=o,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,sp=len/.34;
  return new Promise(res=>{
    let t=0;
    E.push(dt=>{
      t+=dt*1000;const n=Math.ceil(dt*60*7);
      for(let i=0;i<n&&t<dur;i++){
        const ang=Math.atan2(uy,ux)+rnd(-spread,spread),v=sp*rnd(.85,1.25);
        tongue(a.x+rnd(-5,5),a.y+rnd(-5,5),{vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,life:rnd(.28,.42),s0:size*rnd(.4,.7),s1:size*rnd(1.2,1.8),r,a:.9,drag:.15,g:-30});
        if(Math.random()<.3)ember(a.x,a.y,{vx:Math.cos(ang)*v*.8,vy:Math.sin(ang)*v*.8-30,r,life:rnd(.3,.6)});
      }
      if(t>=dur){res();return false}
      return true;
    });
    kick();
  });
}

/* ledakan api di titik (x,y) */
export function explode(L,x,y,o={}){
  if(reduce())return;
  ensure(L);
  const {size=90,power=1,r='fire'}=o;
  for(let i=0;i<Math.round(46*power);i++){
    const a=rnd(0,Math.PI*2),v=rnd(80,420)*power*Math.sqrt(rnd(.2,1));
    tongue(x+Math.cos(a)*rnd(0,14),y+Math.sin(a)*rnd(0,14),{vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-40,life:rnd(.4,.85),s0:size*rnd(.5,1),s1:size*rnd(.2,.5),r,a:1,drag:3.2,g:-60});
  }
  for(let i=0;i<Math.round(28*power);i++){const a=rnd(0,Math.PI*2),v=rnd(160,560)*power;ember(x,y,{vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,r,life:rnd(.6,1.4),g:260})}
  for(let i=0;i<Math.round(7*power);i++)puff(x+rnd(-30,30),y+rnd(-20,10),{s0:size*.8,s1:size*2.6,vx:rnd(-50,50),vy:rnd(-90,-30),life:rnd(.9,1.6),a:.4});
  tongue(x,y,{life:.18,s0:size*3,s1:size*2.2,r,a:.9,drag:0,g:0});   // kilatan putih-kuning
  tongue(x,y,{life:.1,s0:size*1.5,s1:size*1.1,r,a:1,drag:0,g:0});
  kick();
}

/* target terbakar: lidah api naik dari badan sasaran selama dur ms */
export function burn(L,x,y,o={}){
  if(reduce())return Promise.resolve();
  ensure(L);
  const {w=120,h=160,dur=1100,power=1,r='fire'}=o;
  return new Promise(res=>{
    let t=0;
    E.push(dt=>{
      t+=dt*1000;const u=t/dur,k=u<.12?u/.12:u>.62?Math.max(0,(1-u)/.38):1,n=Math.ceil(dt*60*3.4*power*k+Math.random());
      for(let i=0;i<n;i++){
        const px=x+rnd(-w/2,w/2)*Math.abs(rnd(-1,1)**.5),py=y+rnd(-h*.12,h*.22);
        tongue(px,py,{vx:rnd(-24,24),vy:-rnd(70,190)*(.6+k*.5),life:rnd(.45,.9),s0:w*rnd(.22,.4),s1:w*rnd(.05,.12),r,a:.9*k+.1,drag:.6,g:-60});
      }
      if(Math.random()<.5*k)ember(x+rnd(-w/2,w/2),y-rnd(0,h*.4),{vx:rnd(-40,40),vy:-rnd(90,230),g:-20,r,life:rnd(.6,1.3)});
      if(Math.random()<.22*k)puff(x+rnd(-w/3,w/3),y-h*.45,{s0:w*.3,s1:w*.8,vy:-rnd(50,100),life:rnd(.9,1.5),a:.3});
      if(t>=dur){res();return false}
      return true;
    });
    kick();
  });
}

/* tiang api menjulang (neraka) */
export function column(L,x,y,o={}){
  if(reduce())return Promise.resolve();
  ensure(L);
  const {w=70,h=260,dur=620,at=0,r='fire'}=o;
  return new Promise(res=>{
    let t=-at;
    E.push(dt=>{
      t+=dt*1000;if(t<0)return true;
      const u=t/dur,k=u<.2?u/.2:u>.7?Math.max(0,(1-u)/.3):1,n=Math.ceil(dt*60*4.5*k);
      for(let i=0;i<n;i++){
        const px=x+rnd(-w/2,w/2)*.8;
        tongue(px,y+rnd(-6,8),{vx:rnd(-20,20),vy:-rnd(h*1.1,h*2.1),life:rnd(.3,.55),s0:w*rnd(.5,.85),s1:w*rnd(.15,.3),r,a:.95*k,drag:1.8,g:-80});
      }
      if(Math.random()<.5*k)ember(x+rnd(-w/2,w/2),y-rnd(0,h*.6),{vx:rnd(-60,60),vy:-rnd(120,320),r,g:-30,life:rnd(.6,1.2)});
      if(t>=dur){res();return false}
      return true;
    });
    kick();
  });
}
