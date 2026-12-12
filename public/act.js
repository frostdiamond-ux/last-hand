/* Gerak aksi karakter di pertarungan: maju menebas/memukul, busur muncul, tongkat sihir + mantra, perisai saat bertahan.
   Semua prop (pedang, busur, tongkat, perisai, lingkaran rune) ditempel DI DALAM sprite (.bw) supaya ikut bergerak
   saat karakter melangkah, dan tetap ada ketika layar pertarungan dirender ulang (elemen sprite dipertahankan). */
import {kick,holdProp} from './rig.js';
import {setFace,once} from './sprite.js';
import {sfx} from './audio.js';

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,reduce()?0:ms));
const run=(el,kf,o={})=>{
  if(!el||reduce())return Promise.resolve();
  try{const a=el.animate(kf,{easing:'ease-out',...o});return a.finished.then(()=>a,()=>a)}catch(e){return Promise.resolve()}
};
const layer=()=>document.getElementById('fx')||document.body;

/* jenis gerakan tiap efek serangan */
const MELEE='spearstab punch smash slash heavy slashX cross flurry blades execute finale moon stab dagger ghost slam golemslam bite claw bone web holy darkslash steelsmash leafslash runeslash'.split(' ');
const BOW='arrow poisonarrow arrowRain volley snipe pierce starfall boltArrow mirrorshot eirarain snare'.split(' ');
/* gaya serangan jarak dekat: tusuk (tombak/pedang), tinju (tangan kosong), gigit (taring/cakar), tebas (pedang) */
const STAB=new Set(['spearstab','stab','pierce']),PUNCH=new Set(['punch','smash','slam','golemslam','steelsmash']),BITE=new Set(['bite','claw','web']);
export const styleOf=n=>STAB.has(n)?'stab':PUNCH.has(n)?'punch':BITE.has(n)?'bite':'slash';
export const catOf=n=>BOW.includes(n)?'bow':MELEE.includes(n)?'melee':n==='slime'?'throw':'magic';
/* unsur sihir: warna dan mantra */
const EL={
  fire:{c:'#ff9a3a',w:['Ignis…','Ardens flamma…','Exurge!']},
  ice:{c:'#9fe0ff',w:['Glacies…','Frigus aeternum…','Congela!']},
  bolt:{c:'#bfe9ff',w:['Fulgur…','Tonitrus…','Percute!']},
  dark:{c:'#c060ff',w:['Tenebrae…','Umbra mortis…','Devora!']},
  holy:{c:'#ffe27a',w:['Lumen…','Sol invictus…','Illumina!']},
  arc:{c:'#b890ff',w:['Arcanum…','Vox magica…','Surge!']},
  nat:{c:'#9be070',w:['Sporae…','Viridis…','Crescite!']}
};
const ELOF={fireball:'fire',blast:'fire',hellfire:'fire',meteor:'fire',hellmeteor:'fire',dragon:'fire',ice:'ice',lanternfire:'fire',eirarain:'nat',snare:'fire',runebook:'arc',chain:'bolt',orb:'arc',curse:'dark',drain:'dark',darkwave:'dark',void:'dark',eclipse:'holy',nova:'holy',spore:'nat',poisonrain:'nat',emberstorm:'fire',armorcurse:'dark',perfectfocus:'arc'};
export const elOf=n=>EL[ELOF[n]||'arc'];

const tf=(rot,sc=1,x='-50%',y='0px')=>`translate(${x},${y}) rotate(${rot}deg) scale(${sc})`;

function addProp(a,name,css,col,mir){
  const im=document.createElement('img');
  im.className='wp '+name;im.alt='';im.src=`assets/props/${name==='bowdraw'?'bowdraw':name}.png`;
  if(mir){css=css.replace(/left:(\d+(?:\.\d+)?)%/,(m,v)=>`left:${100-v}%`);im.style.scale='-1 1'}
  im.style.cssText+=css+`;--g:${col||'#fff'}`;a.bw.appendChild(im);holdProp(a.el,im,name);return im;
}
const drop=(p,ms=160)=>{if(!p)return;run(p,[{opacity:1},{opacity:0}],{duration:ms,fill:'forwards'});setTimeout(()=>p.remove(),reduce()?0:ms+30)};

/* kata mantra melayang di atas kepala */
function chant(a,words,col){
  const L=layer();
  words.forEach((w,i)=>{
    const e=document.createElement('div');e.className='f mt';e.textContent=w;
    const x=a.x+(i%2?18:-18)*(1+i*.2),y=a.y-a.h*.52-i*14;
    e.style.cssText=`left:${x}px;top:${y}px;--g:${col}`;L.appendChild(e);
    if(reduce()){e.remove();return}
    e.animate([{transform:'translate(-50%,10px) scale(.7)',opacity:0},{transform:'translate(-50%,-6px) scale(1)',opacity:1,offset:.25},{transform:'translate(-50%,-34px) scale(1.05)',opacity:0}],
      {duration:900,delay:i*260,fill:'both',easing:'ease-out'}).finished.then(()=>e.remove(),()=>e.remove());
  });
}

/* ------------------------------------------------------------------
   open(kind, a, t, o) -> {strike(fx,i,n), from(), close()}
   kind: melee | bow | magic | throw ; a = pelaku, t = sasaran (hasil pos()).
   o: {prop, col, el(unsur sihir), power, enemy}
------------------------------------------------------------------ */
export async function open(kind,a,t,o={}){
  const dir=t.x>a.x?1:-1,el=a.el,props=[];
  let cur=null,last='none',dx=0;
  const go=async(tfm,ms,ease='ease-out')=>{
    if(reduce()){last=tfm;return}
    const n=el.animate([{transform:last},{transform:tfm}],{duration:ms,easing:ease,fill:'forwards'});
    await n.finished.catch(()=>{});if(cur)cur.cancel();cur=n;last=tfm;
  };
  const lift=()=>{el.style.zIndex=6;el.style.position='relative'};
  const unlift=()=>{el.style.zIndex='';el.style.position=''};
  const tint=o.col||'#ffffff';
  if(o.enemy&&(kind==='magic'||kind==='throw'))kind='swell';
  let sw=null,bo=null,wd=null,rn=null,blinkT=null;

  const sty=kind==='melee'?styleOf(o.name):'slash',spn=o.wp==='rspear'?'rspear':'spear',spr=sty==='stab'&&(o.wp==='spear'||o.wp==='rspear');
  if(kind==='melee'){
    lift();setFace(el,'atk');el._busy=true;kick(el,sty==='slash'?'windup':sty);
    const wn=sty==='bite'||sty==='punch'?null:spr?spn:'sword';
    if(o.prop&&wn){
      if(spr){sw=addProp(a,spn,spn==='rspear'?'left:84%;bottom:1%':'left:70%;bottom:20%',tint,o.enemy);props.push(sw);sw.style.transform=tf(8);run(sw,[{opacity:0,transform:tf(0,.6)},{opacity:1,transform:tf(8)}],{duration:200,fill:'forwards'}).then(()=>{sw.style.transform=tf(8)})}
      else if(sty==='stab'){sw=addProp(a,'sword','left:76%;bottom:36%',tint,o.enemy);props.push(sw);sw.style.transform=tf(60);run(sw,[{opacity:0,transform:tf(40,.5)},{opacity:1,transform:tf(60)}],{duration:200,fill:'forwards'}).then(()=>{sw.style.transform=tf(60)})}
      else{sw=addProp(a,'sword','left:76%;bottom:36%',tint,o.enemy);props.push(sw);sw.style.transform=tf(-40);run(sw,[{opacity:0,transform:tf(-20,.5)},{opacity:1,transform:tf(-70)}],{duration:200,fill:'forwards'}).then(()=>{sw.style.transform=tf(-70)})}
    }
    const back=sty==='bite'?`translateX(${-dir*14}px) rotate(${-dir*9}deg) scale(1.03,.9)`:sty==='punch'?`translateX(${-dir*(o.enemy?30:22)}px) rotate(${-dir*8}deg) scale(1.05,.92)`:`translateX(${-dir*(o.enemy?26:18)}px) rotate(${-dir*6}deg) scale(1.04,.93)`;
    await go(back,sty==='bite'?130:o.enemy?260:170,'cubic-bezier(.4,0,.2,1)');
    if(o.enemy)await sleep(sty==='bite'?40:120);
    dx=t.x-a.x-dir*(a.w*.34+t.w*.30);
    sfx(sty==='bite'?'puff':'whoosh');
    await go(`translateX(${dx}px) rotate(${dir*(sty==='bite'?14:7)}deg) scale(${sty==='bite'?'1.08,.96':'1.05'})`,sty==='bite'?160:sty==='stab'?170:o.enemy?300:220,sty==='stab'?'cubic-bezier(.5,0,.1,1)':'cubic-bezier(.25,.1,.3,1)');
  }else if(kind==='bow'){
    lift();setFace(el,'atk');el._busy=true;kick(el,'draw');
    if(o.prop){bo=addProp(a,'bow','left:90%;top:50%',tint,o.enemy);props.push(bo);
      bo.style.transform='translate(-93.5%,-50%) scale(.3)';
      await run(bo,[{opacity:0,transform:'translate(-93.5%,-50%) scale(.3)'},{opacity:1,transform:'translate(-93.5%,-50%) scale(1)'}],{duration:190,fill:'forwards'});
      bo.style.transform='translate(-93.5%,-50%) scale(1)';
      await sleep(80);
      bo.src='assets/props/bowdraw.png';
    }
    await go(`translateX(${-dir*10}px) rotate(${-dir*3}deg)`,o.prop?220:200,'ease-out');
  }else if(kind==='magic'){
    lift();el._busy=true;kick(el,'cast');
    rn=document.createElement('div');rn.className='rune';rn.style.setProperty('--g',tint);rn.innerHTML='<img src="assets/props/rune.png" alt="">';
    a.bw.insertBefore(rn,a.bw.firstChild);props.push(rn);
    run(rn,[{opacity:0,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.4)'},{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'}],{duration:260,fill:'forwards'});
    run(rn.firstChild,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:1800,iterations:3});
    if(o.prop){wd=addProp(a,'wand','left:78%;bottom:30%',tint);props.push(wd);wd.style.transform=tf(28,.7,'-50%','24px');
      run(wd,[{opacity:0,transform:tf(34,.6,'-50%','30px')},{opacity:1,transform:tf(-8,1)}],{duration:300,fill:'forwards'}).then(()=>{wd.style.transform=tf(-8)})}
    setFace(el,'cast');let on=true;
    blinkT=setInterval(()=>{on=!on;setFace(el,on?'cast':'blink')},150);
    const el1=elOf(o.name);chant(a,el1.w.slice(0,Math.min(3,1+(o.power||1))),el1.c);
    sfx('draw');
    go('translateY(-10px) scale(1.03)',280,'ease-out');
    await sleep(260+Math.min(3,o.power||1)*200);
    clearInterval(blinkT);blinkT=null;setFace(el,'atk');
  }else if(kind==='swell'||kind==='throw'){
    setFace(el,'atk');el._busy=true;
    await go(`translateX(${-dir*10}px) scale(1.12,.86)`,190,'ease-in-out');
  }

  const self={
    /* posisi pelaku saat ini (setelah melangkah / ujung tongkat), dipakai sebagai titik awal efek */
    from(){
      const p={...a,x:a.x+dx};
      if(kind==='magic'&&wd){const r=a.bw.getBoundingClientRect(),L=r.height*.5,th=20*Math.PI/180;
        const gx=r.left+r.width*.78,gy=r.top+r.height*.70;
        return {...p,x:gx+L*Math.sin(th)-dir*a.w*.3,y:gy-L*Math.cos(th)+a.h*.05}}
      return p;
    },
    async strike(fx,i=0,n=1){
      kick(el,kind==='melee'?(sty==='slash'?'swing':sty):kind==='bow'?'shoot':kind==='magic'?'release':'hurt');
      if(kind==='melee'){
        if(sty==='stab'&&sw){const X=spr?'calc(-50% + 70px)':'calc(-50% + 46px)',R=spr?86:96,R0=spr?70:84;
          run(sw,[{transform:tf(R0,1,'calc(-50% - 26px)')},{transform:tf(R,1,X),offset:.35},{transform:tf(R,1,X),offset:.55},{transform:tf(R0,1,'calc(-50% - 6px)')}],{duration:360,fill:'forwards'}).then(()=>{sw.style.transform=tf(R0,1,'calc(-50% - 6px)')});
          await sleep(110);
        }else if(sty==='slash'&&sw){const s=i%2?-1:1;
          run(sw,[{transform:tf(-70*s)},{transform:tf(-100*s),offset:.18},{transform:tf(84*s),offset:.55},{transform:tf(64*s)}],{duration:320,fill:'forwards'}).then(()=>{sw.style.transform=tf(64*s)});
          await sleep(100);
        }else if(sty==='punch'){
          run(el,[{transform:last},{transform:`translateX(${dir*(o.enemy?16:12)}px) rotate(${dir*10}deg) scale(1.12,.97)`,offset:.35},{transform:last}],{duration:300,easing:'cubic-bezier(.2,.8,.3,1)'});
          await sleep(90);
        }else if(sty==='bite'){
          const k=i%2?-1:1;
          run(el,[{transform:last},{transform:`translateX(${dir*8}px) translateY(${4*k}px) rotate(${dir*(i%2?6:20)}deg) scale(1.1,.94)`,offset:.3},{transform:`translateX(${dir*-3}px) rotate(${dir*3}deg)`,offset:.55},{transform:`translateX(${dir*8}px) rotate(${dir*18}deg) scale(1.1,.94)`,offset:.75},{transform:last}],{duration:340});
          await sleep(70);
        }else run(el,[{transform:last},{transform:`translateX(${dx}px) rotate(${-dir*8}deg) scale(1.1)`,offset:.4},{transform:last}],{duration:260});
        await fx();
      }else if(kind==='bow'){
        if(bo){bo.src='assets/props/bow.png';run(bo,[{transform:'translate(-93.5%,-50%) scale(1)'},{transform:'translate(-90%,-50%) scale(1.04)',offset:.3},{transform:'translate(-93.5%,-50%) scale(1)'}],{duration:200});}
        run(el,[{transform:last},{transform:`translateX(${-dir*18}px) rotate(${-dir*4}deg)`,offset:.35},{transform:last}],{duration:240});
        await fx();
        if(bo&&i<n-1){bo.src='assets/props/bowdraw.png';await sleep(70)}
      }else if(kind==='magic'){
        if(wd)run(wd,[{transform:tf(-8)},{transform:tf(42),offset:.35},{transform:tf(30)}],{duration:260,fill:'forwards'}).then(()=>{wd.style.transform=tf(30)});
        run(el,[{transform:last},{transform:`translateX(${dir*14}px) translateY(-6px) scale(1.04)`,offset:.3},{transform:last}],{duration:260});
        await fx();
        if(wd&&i<n-1)run(wd,[{transform:tf(30)},{transform:tf(-8)}],{duration:160,fill:'forwards'}).then(()=>{wd.style.transform=tf(-8)});
      }else{
        run(el,[{transform:last},{transform:`translateX(${dir*22}px) scale(.9,1.14)`,offset:.35},{transform:last}],{duration:300});
        await fx();
      }
    },
    async close(){
      if(blinkT)clearInterval(blinkT);
      props.forEach(p=>drop(p,200));
      if(kind==='melee'||kind==='bow'||kind==='magic'||kind==='swell')await go('none',kind==='melee'?300:220,'ease-out');
      if(cur)cur.cancel();
      unlift();el._busy=false;setFace(el,'idle');
    }
  };
  return self;
}

/* ---------- reaksi ---------- */
/* kena serangan: ekspresi sakit + terpental */
export function hurt(a,dir,power=1){
  if(!a)return;const el=a.el;
  once(el,'hurt',460);kick(el,'hurt');
  run(el,[{transform:'none'},{transform:`translateX(${dir*Math.min(34,12+power*5)}px) rotate(${dir*6}deg)`,offset:.3},{transform:'none'}],{duration:380});
}
/* bertahan dengan perisai (pemain): dipanggil sebelum serangan musuh tiba atau saat memakai kartu blok */
export function guardOn(a,o={}){
  const el=a.el;let sh=null;el._busy=true;setFace(el,'guard');kick(el,'guard');
  if(o.shield){sh=addProp(a,'shield','left:80%;bottom:26%',o.col||'#9fd0ff');sh.style.transform='translateX(-50%) scale(.4)';
    run(sh,[{opacity:0,transform:'translateX(-50%) scale(.3)'},{opacity:1,transform:'translateX(-50%) scale(1)'}],{duration:200,fill:'forwards'}).then(()=>{sh.style.transform='translateX(-50%) scale(1)'});}
  const lean=run(el,[{transform:'none'},{transform:'translateX(-8px) scale(1.02,.96)'}],{duration:170,fill:'forwards'});
  return {
    /* benturan: dm = damage yang tembus. Tidak tembus = tetap tegar */
    hit(dm){
      if(sh)run(sh,[{transform:'translateX(-50%) scale(1)'},{transform:`translateX(-50%) translateX(-9px) scale(${dm>0?.92:1.08})`,offset:.3},{transform:'translateX(-50%) scale(1)'}],{duration:260,filter:'brightness(2)'});
      run(el,[{transform:'translateX(-8px) scale(1.02,.96)'},{transform:`translateX(${dm>0?-26:-16}px) rotate(-3deg) scale(1.02,.96)`,offset:.3},{transform:'translateX(-8px) scale(1.02,.96)'}],{duration:300});
      if(dm>0){setFace(el,'hurt');setTimeout(()=>setFace(el,'guard'),360)}
    },
    async off(ms=220){
      drop(sh,ms);await run(el,[{transform:'translateX(-8px) scale(1.02,.96)'},{transform:'none'}],{duration:ms});
      el.getAnimations().filter(x=>!x.animationName).forEach(x=>x.cancel());lean.then(()=>{});el._busy=false;setFace(el,'idle');
    }
  };
}
/* musuh bertahan: jongkok dan menyipit */
export async function brace(a,ms=520){
  const el=a.el;setFace(el,'guard');el._busy=true;kick(el,'guard');
  await run(el,[{transform:'none'},{transform:'scale(1.06,.9)',offset:.3},{transform:'scale(1.04,.93)',offset:.8},{transform:'none'}],{duration:ms});
  el._busy=false;setFace(el,'idle');
}
export function cheer(a){
  if(!a)return;const el=a.el;el._busy=true;setFace(el,'happy');kick(el,'cheer');
  run(el,[{transform:'none'},{transform:'translateY(-18px)',offset:.25},{transform:'none',offset:.5},{transform:'translateY(-12px)',offset:.75},{transform:'none'}],{duration:760});
}
export function emote(a,st,ms=600){if(a)once(a.el,st,ms)}
