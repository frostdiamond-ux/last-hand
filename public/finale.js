/* Divine Judgement: skill pamungkas Aurelian di prolog. Lingkaran sihir tepat di bawah kaki pahlawan dan di bawah kaki Raja Iblis,
   Pahlawan mengangkat pedang ke atas dengan dua tangan di tengah (lengan rig memegang gagang), lalu pedang CAHAYA KUNING raksasa
   (siluet pedang dari cahaya, bukan gambar PNG) jatuh dari langit menghantam Raja Iblis. */
import {FXP,shake,sleep} from './fx.js';
import {setFace} from './sprite.js';
import {sfx} from './audio.js';
import {holdProp} from './rig.js';
import {lightSword} from './cine.js';

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const run=(el,kf,o={})=>{
  if(!el||reduce())return Promise.resolve();
  try{return el.animate(kf,{easing:'ease-out',...o}).finished.catch(()=>{})}catch(e){return Promise.resolve()}
};
const circle=(sp,col)=>{
  const b=sp&&sp.querySelector('.bw');if(!b)return null;
  const r=document.createElement('div');r.className='rune';r.style.setProperty('--g',col);r.innerHTML='<img src="assets/props/rune.png" alt="">';
  b.insertBefore(r,b.firstChild);
  run(r,[{opacity:0,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.3)'},{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'}],{duration:500,fill:'forwards'});
  run(r.firstChild,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2400,iterations:Infinity,easing:'linear'});
  return r;
};

/* P = hasil pos() ({p: raja iblis, e: pahlawan}) */
export async function divine(P){
  const {ring,glow,beam,screen,burst}=FXP,hero=P.e.el,king=P.p.el,tm=[];
  const later=(f,ms)=>tm.push(setTimeout(f,reduce()?0:ms));
  const banner=document.createElement('div');banner.className='jname';banner.textContent='DIVINE JUDGEMENT';document.body.appendChild(banner);
  run(banner,[{opacity:0,transform:'scale(1.6)'},{opacity:1,transform:'scale(1)',offset:.25},{opacity:1,offset:.8},{opacity:0}],{duration:3000,fill:'both'}).then(()=>banner.remove());
  sfx('holy');setFace(hero,'cast');hero._busy=true;
  // pahlawan mengangkat pedang, lingkaran emas di bawah kakinya
  const r1=circle(hero,'#ffd45a');
  const sw=document.createElement('img');sw.className='wp sword';sw.alt='';sw.src='assets/props/sword.png';
  // pedang tegak di tengah, gagang tepat di atas kepala; dua telapak menggenggam gagang (sword2 = dua tangan)
  sw.style.cssText='left:50%;bottom:95%;height:34%;--g:#ffe27a;transform:translate(-50%,70px) rotate(-14deg) scale(1)';
  hero.querySelector('.bw').appendChild(sw);holdProp(hero,sw,'sword2');
  run(sw,[{transform:'translate(-50%,70px) rotate(-14deg) scale(1)'},{transform:'translate(-50%,0) rotate(0deg) scale(1)'}],{duration:900,fill:'forwards'});
  run(hero,[{transform:'none'},{transform:'translateY(-10px) scale(1.03)'}],{duration:900,fill:'forwards'});
  glow(P.e.x,P.e.y,{col:'#ffe27a',size:300,dur:900});
  await sleep(1000);
  // lingkaran penanda di bawah kaki Raja Iblis, tiang cahaya dari langit
  const r2=circle(king,'#fff2b0');
  sfx('nova');
  beam(P.p.x,P.p.y+P.p.h*.4,{col:'#fff2b0',w:Math.max(110,P.p.w*.8),dur:1500});
  ring(P.p.x,P.p.y+P.p.h*.4,{col:'#ffe27a',size:Math.max(220,P.p.w*1.4),w:6,dur:900,from:.3});
  await sleep(700);
  // pedang raksasa jatuh, ujung menghunjam ke dada Raja Iblis
  const Hs=innerHeight*.78,tipY=P.p.y+P.p.h*.1;
  const g=lightSword(Hs,`left:${P.p.x}px;top:${tipY-Hs}px`);document.body.appendChild(g);
  sfx('whoosh');
  await run(g,[{transform:`translate(-50%,${-(tipY)-20}px)`,opacity:1},{transform:'translate(-50%,0)',opacity:1}],{duration:520,easing:'cubic-bezier(.5,0,1,.6)',fill:'forwards'});
  // benturan
  sfx('blast');screen('#ffffff',.9,700);glow(P.p.x,P.p.y,{col:'#fff2b0',size:520,dur:800});
  ring(P.p.x,P.p.y+P.p.h*.4,{col:'#ffe27a',size:420,w:10,dur:800,from:.1});ring(P.p.x,P.p.y+P.p.h*.4,{col:'#fff',size:260,w:6,dur:700,from:.1});
  burst(P.p.x,P.p.y,{n:26,col:'#fff0a0',dist:220,size:10});shake(18,700);
  setFace(king,'hurt');king._busy=true;
  run(king,[{transform:'none'},{transform:'translateX(-30px) rotate(-5deg) scale(.98)'},{transform:'translateX(-12px)'}],{duration:600,fill:'forwards'});
  await sleep(900);
  run(g,[{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).then(()=>g.remove());
  await sleep(500);
  tm.forEach(clearTimeout);
  [r1,r2,sw].forEach(e=>e&&e.remove());
  hero.getAnimations().forEach(a=>a.cancel());hero._busy=false;setFace(hero,'idle');
}
