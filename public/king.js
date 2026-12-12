/* Mekanisme Raja Iblis (v0.9i).
   Hotbar di bawah bar HP pemain terisi tiap kartu dimainkan (sebanyak biaya energinya, minimal 1).
   Saat penuh, hotbar bisa diketuk: pemain berubah wujud jadi Raja Iblis dan menjatuhkan serangan pamungkas yang menembus blok.
   Damage mengikuti stat pemain (level, HP maks, bonus serang, bonus blok) dan stat Raja Iblis (S.shadow, tingkat 0-3). */
import {FXP,shake,sleep} from './fx.js';
import {sfx} from './audio.js';
import {sprite,setFace} from './sprite.js';
import {kick} from './rig.js';

export const KMAX=9;                       // jumlah petak hotbar (kira-kira 3 giliran penuh energi)
export const KMULT=[.85,1,1.2,1.5];        // pengali per tingkat Raja Iblis: Jinak, Berbisik, Menghasut, Mendominasi
export const kingDmg=({lv,hp,atk,blk,shadow,tier})=>Math.round((20+2*lv+.4*hp+4*atk+2*blk+2*Math.max(0,shadow))*KMULT[tier]);

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const run=(el,kf,o={})=>{
  if(!el||reduce())return Promise.resolve();
  try{return el.animate(kf,{easing:'ease-out',...o}).finished.catch(()=>{})}catch(e){return Promise.resolve()}
};
const PUR='#b45cff',PUR2='#d9a0ff',DARK='#2a0050';

/* lingkaran sihir di kaki sprite (sama seperti Divine Judgement, tapi ungu) */
function circle(sp,col){
  const b=sp&&sp.querySelector('.bw');if(!b)return null;
  const r=document.createElement('div');r.className='rune';r.style.setProperty('--g',col);r.innerHTML='<img src="assets/props/rune.png" alt="">';
  b.insertBefore(r,b.firstChild);
  run(r,[{opacity:0,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.3)'},{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'}],{duration:500,fill:'forwards'});
  run(r.firstChild,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2400,iterations:Infinity,easing:'linear'});
  return r;
}
/* partikel gelap mengalir ke tubuh pemain */
function gather(x,y,n=18){
  const {mk,an,ctr,rnd}=FXP;
  for(let i=0;i<n;i++){
    const a=rnd(0,6.28),d=rnd(120,230),s=rnd(6,12),sx=Math.cos(a)*d,sy=Math.sin(a)*d*.8;
    an(mk(ctr(x,y,s)+`background:${PUR};border-radius:50%;box-shadow:0 0 10px ${PUR}`),
      [{transform:`translate(${sx}px,${sy}px) scale(1)`,opacity:0},{opacity:1,offset:.25},{transform:'translate(0,0) scale(.3)',opacity:.9}],{duration:rnd(500,800),delay:i*28,easing:'ease-in'});
  }
}

let cur=null;
/* hentikan paksa (dipanggil game.js bila animasi macet) */
export const kingAbort=()=>{if(cur){const f=cur;cur=null;try{f()}catch(e){}}};

/* getP: fungsi yang mengembalikan pos() terbaru ({p: pemain, e: musuh}).
   onHit: dipanggil tepat saat serangan mengenai musuh (game.js menerapkan damage dan menggambar ulang layar). */
export async function kingUltimate(getP,onHit){
  const {ring,glow,burst,screen,beam,pillar,bolt,lay,mk,an,ctr}=FXP;
  let P=getP();const hero=P.p.el,foe=P.e.el,tm=[],made=[];
  let ov=null,r1=null,r2=null,banner=null,hit=false;
  const later=(f,ms)=>tm.push(setTimeout(f,reduce()?0:ms));
  const cleanup=()=>{
    tm.forEach(clearTimeout);
    [ov,r1,r2,banner].forEach(e=>e&&e.remove());
    made.forEach(e=>e&&e.remove());
    hero.style.opacity='';hero.getAnimations().filter(x=>!x.animationName).forEach(x=>x.cancel());hero._busy=false;setFace(hero,'idle');
    foe.getAnimations().filter(x=>!x.animationName).forEach(x=>x.cancel());foe._busy=false;
  };
  cur=cleanup;
  const strike=()=>{if(!hit){hit=true;onHit()}};
  try{
    /* 1. mengumpulkan kegelapan */
    hero._busy=true;setFace(hero,'cast');kick(hero,'guard');sfx('dark');
    r1=circle(hero,PUR);
    gather(P.p.x,P.p.y,20);
    glow(P.p.x,P.p.y,{col:PUR,size:Math.max(260,P.p.w*1.2),dur:900});
    screen(DARK,.55,900);
    run(hero,[{transform:'none'},{transform:'translate(-4px,0) scale(1.01)'},{transform:'translate(4px,-2px) scale(1.02)'},{transform:'translate(-3px,0) scale(1.03)'},{transform:'translateY(-8px) scale(1.04)'}],{duration:900,fill:'forwards'});
    await sleep(950);

    /* 2. berubah wujud jadi Raja Iblis: sprite Raja Iblis menggantikan pemain di tempat yang sama */
    P=getP();
    const R=hero.getBoundingClientRect();
    ov=document.createElement('div');ov.className='dkov';
    ov.style.cssText=`left:${R.left}px;top:${R.top}px;width:${R.width}px;height:${R.height}px`;
    const K=sprite('rajaiblis','');K.style.width='100%';K.style.height='100%';ov.appendChild(K);lay().appendChild(ov);
    hero.style.opacity='0';
    sfx('nova');screen('#f0d4ff',.9,520);shake(16,600);
    ring(P.p.x,P.p.y,{col:PUR2,size:Math.max(300,P.p.w*1.6),w:8,dur:700,from:.2});
    ring(P.p.x,P.p.y,{col:'#fff',size:Math.max(200,P.p.w),w:5,dur:500,from:.1});
    burst(P.p.x,P.p.y,{n:30,col:PUR,dist:240,size:11});
    await run(ov,[{opacity:0,transform:'scale(.6)',filter:'brightness(0)'},{opacity:1,transform:'scale(1.25)',filter:'brightness(2.2)',offset:.55},{opacity:1,transform:'scale(1.25)',filter:'brightness(1)'}],{duration:620,fill:'forwards'});
    setFace(K,'cast');K._busy=true;kick(K,'windup');

    banner=document.createElement('div');banner.className='dkname';banner.textContent='RAJA IBLIS';document.body.appendChild(banner);
    run(banner,[{opacity:0,transform:'scale(1.7)'},{opacity:1,transform:'scale(1)',offset:.2},{opacity:1,offset:.8},{opacity:0}],{duration:2200,fill:'both'});
    await sleep(300);

    /* 3. maju ke arah musuh, lingkaran gelap di bawah kaki musuh, petir ungu, ledakan */
    const dx=(P.e.x-P.p.x)*.28;
    run(ov,[{transform:'scale(1.25)'},{transform:`translateX(${dx}px) scale(1.32)`}],{duration:420,fill:'forwards',easing:'ease-in-out'});
    sfx('whoosh');
    r2=circle(foe,PUR);
    ring(P.e.x,P.e.y+P.e.h*.4,{col:PUR,size:Math.max(240,P.e.w*1.4),w:6,dur:800,from:.3});
    await sleep(650);
    const from={x:P.p.x+dx+P.p.w*.12,y:P.p.y-P.p.h*.12},to={x:P.e.x,y:P.e.y};
    sfx('zap');kick(K,'swing');setFace(K,'atk');
    for(let i=0;i<4;i++){bolt(from,{x:to.x+(i-1.5)*18,y:to.y+(i%2?-14:14)},{col:PUR2,w:6,dur:360,segs:8,jit:34,at:i*90})}
    glow(from.x,from.y,{col:PUR2,size:200,dur:500});
    beam(to.x,to.y+P.e.h*.35,{col:PUR,w:Math.max(110,P.e.w*.9),dur:900});
    await sleep(380);
    sfx('blast');
    screen(DARK,.85,800);screen('#ffffff',.55,260);
    glow(to.x,to.y,{col:PUR,size:Math.max(520,P.e.w*2.6),dur:900});
    ring(to.x,to.y+P.e.h*.3,{col:PUR2,size:460,w:10,dur:850,from:.1});
    ring(to.x,to.y+P.e.h*.3,{col:'#fff',size:280,w:6,dur:700,from:.1});
    pillar(to.x,to.y+P.e.h*.4,{col:'#7a22ff',w:Math.max(120,P.e.w*.8),h:Math.max(300,innerHeight*.62),dur:900});
    burst(to.x,to.y,{n:34,col:PUR2,dist:260,size:11});
    shake(22,850);
    strike();
    await sleep(1000);

    /* 4. kembali ke wujud pemain */
    sfx('puff');
    burst(P.p.x+dx,P.p.y,{n:26,col:PUR,dist:200,size:10});
    glow(P.p.x+dx,P.p.y,{col:PUR2,size:Math.max(280,P.p.w*1.3),dur:600});
    run(banner,[{opacity:0}],{duration:200,fill:'forwards'});
    hero.style.opacity='';
    run(hero,[{opacity:0,filter:'brightness(3)'},{opacity:1,filter:'brightness(1)'}],{duration:520});
    await run(ov,[{opacity:1,filter:'brightness(1)'},{opacity:0,transform:`translateX(${dx}px) scale(1.05)`,filter:'brightness(3)'}],{duration:520,fill:'forwards'});
  }finally{
    strike();            // pastikan damage tetap masuk bila animasi terputus
    if(cur===cleanup)cur=null;
    cleanup();
  }
}
