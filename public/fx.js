/* Efek visual pertarungan: setiap kartu dan skill musuh punya animasi sendiri.
   Layer #fx berada di luar #app supaya tidak ikut terhapus saat layar pertarungan dirender ulang. */
import {sfx} from './audio.js';
import {CARDS} from './data.js';
import * as FR from './fire.js';
import {lvl} from './gfx.js';
const Q=n=>Math.max(1,Math.round(n*[.35,.65,1][lvl()]));   // jumlah partikel menurut grafis
let L=null;
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
export const sleep=ms=>new Promise(r=>setTimeout(r,reduce()?0:ms));
export const fxOn=()=>{if(L&&L.isConnected)return;L=document.createElement('div');L.id='fx';document.body.appendChild(L)};
export const fxOff=()=>{if(L)L.remove();L=null};
const rnd=(a,b)=>a+Math.random()*(b-a);
const C=k=>`assets/cards/${(CARDS[k]&&CARDS[k].ic)||k}.png`,U=k=>`assets/ui/${k}.png`;
const mk=(css,html='')=>{if(!L||!L.isConnected)fxOn();const e=document.createElement('div');e.className='f';e.style.cssText=css;if(html)e.innerHTML=html;L.appendChild(e);return e};
const an=(e,kf,o={})=>{
  if(reduce()){e.remove();return Promise.resolve()}
  try{return e.animate(kf,{fill:'both',easing:'ease-out',duration:400,...o}).finished.then(()=>e.remove(),()=>e.remove())}catch(x){e.remove();return Promise.resolve()}
};
const ctr=(x,y,w,h=w)=>`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;`;
const lay=()=>{if(!L||!L.isConnected)fxOn();return L};
const front=(a,d)=>({x:a.x+(d.x>a.x?1:-1)*a.w*.3,y:a.y-a.h*.05});

/* ---------- primitif ---------- */
function slash(x,y,o={}){
  const {ang=-35,len=180,w=14,col='#fff',glow='#ff4d4d',dur=270,at=0}=o;
  const e=mk(ctr(x,y,len,w)+`transform:rotate(${ang}deg);border-radius:50%;background:linear-gradient(90deg,transparent,${col} 25%,${col} 75%,transparent);box-shadow:0 0 14px ${glow},0 0 30px ${glow};opacity:0`);
  return an(e,[{clipPath:'inset(-40px 100% -40px -40px)',opacity:1},{clipPath:'inset(-40px -40px -40px -40px)',opacity:1,offset:.4},{clipPath:'inset(-40px -40px -40px -40px)',opacity:0}],{duration:dur,delay:at,easing:'cubic-bezier(.15,.8,.3,1)'});
}
function burst(x,y,o={}){
  const {n:n0=10,col='#fff',dist=90,size=8,dur=520,shape='50%',base=0,spread=360}=o,n=Q(n0);
  for(let i=0;i<n;i++){
    const a=(base+rnd(0,spread))*Math.PI/180,d=dist*rnd(.5,1.1),s=size*rnd(.6,1.3);
    const e=mk(ctr(x,y,s)+`background:${col};border-radius:${shape};box-shadow:0 0 8px ${col}`);
    an(e,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.15)`,opacity:0}],{duration:dur*rnd(.7,1.15)});
  }
}
function suck(x,y,tx,ty,o={}){   // partikel mengalir dari (x,y) ke (tx,ty)
  const {n:n0=10,col='#c060ff',size=9,dur=600}=o,n=Q(n0);
  for(let i=0;i<n;i++){const e=mk(ctr(x+rnd(-30,30),y+rnd(-30,30),size*rnd(.6,1.3))+`background:${col};border-radius:50%;box-shadow:0 0 8px ${col}`);
    an(e,[{transform:'translate(0,0) scale(1)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${tx-x}px,${ty-y}px) scale(.3)`,opacity:.9}],{duration:dur*rnd(.8,1.2),delay:i*45,easing:'ease-in'})}
}
function ring(x,y,o={}){
  const {col='#fff',size=130,w=6,dur=460,from=.2,at=0}=o;
  return an(mk(ctr(x,y,size)+`border:${w}px solid ${col};border-radius:50%;box-shadow:0 0 16px ${col},inset 0 0 16px ${col}`),[{transform:`scale(${from})`,opacity:1},{transform:'scale(1)',opacity:0}],{duration:dur,delay:at});
}
function glow(x,y,o={}){
  const {col='#fff',size=170,dur=380,at=0,peak=1}=o;
  return an(mk(ctr(x,y,size)+`border-radius:50%;background:radial-gradient(circle,${col} 0%,${col}00 70%)`),[{transform:'scale(.3)',opacity:0},{transform:'scale(1)',opacity:peak,offset:.35},{transform:'scale(1.3)',opacity:0}],{duration:dur,delay:at});
}
function stamp(x,y,url,o={}){
  const {size=100,dur=520,from=1.9,rot=0,at=0,op=1,col='rgba(255,255,255,.6)'}=o;
  return an(mk(ctr(x,y,size)+`background:url(${url}) center/contain no-repeat;filter:drop-shadow(0 0 10px ${col})`),
    [{transform:`scale(${from}) rotate(${rot}deg)`,opacity:0},{transform:`scale(1) rotate(${rot}deg)`,opacity:op,offset:.25},{transform:`scale(1.05) rotate(${rot}deg)`,opacity:op,offset:.7},{transform:'scale(1.25)',opacity:0}],{duration:dur,delay:at});
}
function fly(a,b,o={}){
  const {w=60,h=w,key=null,css='',dur=380,spin=0,arc=0,at=0,rot=null,ease='cubic-bezier(.4,0,.8,.6)'}=o;
  const ang=rot==null?Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI:rot,dx=b.x-a.x,dy=b.y-a.y;
  const e=mk(ctr(a.x,a.y,w,h)+(key?`background:url(${C(key)}) center/contain no-repeat;`:'')+css+';opacity:0');
  return an(e,[{transform:`translate(0,0) rotate(${ang}deg) scale(.8)`,opacity:1},
    {transform:`translate(${dx/2}px,${dy/2-arc}px) rotate(${ang+spin/2}deg) scale(1)`,opacity:1,offset:.5},
    {transform:`translate(${dx}px,${dy}px) rotate(${ang+spin}deg) scale(1)`,opacity:1}],{duration:dur,delay:at,easing:ease});
}
function pillar(x,y,o={}){
  const {col='#ff6a2a',w=70,h=240,dur=540,at=0}=o;
  return an(mk(`left:${x-w/2}px;top:${y-h}px;width:${w}px;height:${h+30}px;transform-origin:50% 100%;border-radius:${w/2}px ${w/2}px 18px 18px;background:linear-gradient(0deg,${col} 0%,#ffd27a 45%,${col}00 100%);box-shadow:0 0 24px ${col}`),
    [{transform:'scaleY(0)',opacity:.2},{transform:'scaleY(1)',opacity:1,offset:.3},{transform:'scaleY(1) scaleX(1.3)',opacity:0}],{duration:dur,delay:at});
}
function bolt(a,b,o={}){
  const {col='#bfe9ff',w=4,dur=280,segs=7,jit=26,at=0}=o,pts=[[a.x,a.y]];
  for(let i=1;i<segs;i++){const t=i/segs;pts.push([a.x+(b.x-a.x)*t+rnd(-jit,jit),a.y+(b.y-a.y)*t+rnd(-jit,jit)])}pts.push([b.x,b.y]);
  const p=pts.map(q=>q.map(Math.round).join(',')).join(' ');
  const e=mk('left:0;top:0;width:100%;height:100%',`<svg width="100%" height="100%" style="position:absolute;inset:0;overflow:visible"><polyline points="${p}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px ${col}) drop-shadow(0 0 14px ${col})"/><polyline points="${p}" fill="none" stroke="#fff" stroke-width="${w/2.4}" stroke-linejoin="round"/></svg>`);
  return an(e,[{opacity:0},{opacity:1,offset:.15},{opacity:.35,offset:.4},{opacity:1,offset:.55},{opacity:0}],{duration:dur,delay:at});
}
function sweep(col,o={}){
  const W=innerWidth,H=innerHeight,{dur=800,y0=.18,h=.62}=o;
  return an(mk(`left:-40%;top:${H*y0}px;width:55%;height:${H*h}px;background:radial-gradient(ellipse at 100% 50%,${col} 0%,${col}99 35%,transparent 70%);filter:blur(3px)`),
    [{transform:'translateX(0)',opacity:0},{opacity:1,offset:.2},{transform:`translateX(${W*1.5}px)`,opacity:.95,offset:.85},{transform:`translateX(${W*1.6}px)`,opacity:0}],{duration:dur,easing:'ease-in'});
}
function dome(x,y,o={}){
  const {col='#7ec8ff',size=150,dur=720}=o;
  return an(mk(ctr(x,y,size)+`border-radius:50%;border:4px solid ${col};background:radial-gradient(circle,${col}22 40%,${col}77 100%);box-shadow:0 0 24px ${col},inset 0 0 24px ${col}`),
    [{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1,offset:.25},{transform:'scale(1)',opacity:.9,offset:.7},{transform:'scale(1.12)',opacity:0}],{duration:dur});
}
function wallUp(x,y,o={}){
  const {col='#9a90a8',w=70,h=150,dur=760}=o;
  return an(mk(`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;transform-origin:50% 100%;border:3px solid #5a5068;border-radius:6px;background:repeating-linear-gradient(0deg,${col} 0 22px,#5a5068 22px 25px);box-shadow:0 0 12px rgba(0,0,0,.7)`),
    [{transform:'translateY(80px) scaleY(.1)',opacity:0},{transform:'translateY(0) scaleY(1)',opacity:1,offset:.25},{transform:'translateY(0) scaleY(1)',opacity:1,offset:.75},{transform:'translateY(0) scaleY(1)',opacity:0}],{duration:dur});
}
function rise(x,y,o={}){
  const {col='#7dffa0',n:n0=10,dist=110,dur=900,size=10}=o,n=Q(n0);
  for(let i=0;i<n;i++){const e=mk(ctr(x+rnd(-45,45),y+rnd(0,40),size)+`background:${col};box-shadow:0 0 10px ${col}`);
    an(e,[{transform:'translateY(0) rotate(45deg) scale(1)',opacity:0},{opacity:1,offset:.2},{transform:`translateY(${-dist}px) rotate(225deg) scale(.4)`,opacity:0}],{duration:dur*rnd(.7,1.1),delay:i*60})}
}
function plus(x,y,col='#7dffa0',size=70,dur=800){
  const bar=`background:${col};border-radius:4px;box-shadow:0 0 12px ${col}`;
  an(mk(ctr(x,y,size,size*.28)+bar),[{transform:'translateY(0) scale(.3)',opacity:0},{transform:'translateY(-18px) scale(1)',opacity:1,offset:.3},{transform:'translateY(-60px) scale(1)',opacity:0}],{duration:dur});
  an(mk(ctr(x,y,size*.28,size)+bar),[{transform:'translateY(0) scale(.3)',opacity:0},{transform:'translateY(-18px) scale(1)',opacity:1,offset:.3},{transform:'translateY(-60px) scale(1)',opacity:0}],{duration:dur});
}
function beam(x,y,o={}){
  const {col='#ffe9a0',w=80,dur=640}=o;
  return an(mk(`left:${x-w/2}px;top:0;width:${w}px;height:${y+20}px;background:linear-gradient(180deg,${col}00,${col} 70%,#fff);box-shadow:0 0 30px ${col};filter:blur(1px)`),
    [{transform:'scaleX(.1)',opacity:0},{transform:'scaleX(1)',opacity:1,offset:.25},{transform:'scaleX(1)',opacity:.9,offset:.6},{transform:'scaleX(1.5)',opacity:0}],{duration:dur});
}
function screen(col,peak=.5,dur=400){
  return an(mk(`left:0;top:0;right:0;bottom:0;background:${col}`),[{opacity:0},{opacity:peak,offset:.25},{opacity:0}],{duration:dur});
}
export function shake(mag=6,dur=300){
  const t=document.getElementById('app');if(!t||reduce())return;mag*=[.5,.8,1][lvl()];const k=[];
  for(let i=0;i<9;i++){const f=1-i/9;k.push({transform:`translate(${rnd(-mag,mag)*f}px,${rnd(-mag,mag)*f}px)`})}k.push({transform:'none'});
  try{t.animate(k,{duration:dur})}catch(e){}
}
export function flick(t){if(!t||!t.el||reduce())return;try{t.el.animate([{filter:'brightness(3) saturate(0)',transform:'translateX(-9px)'},{filter:'brightness(1.6)',transform:'translateX(7px)',offset:.4},{transform:'translateX(0)'}],{duration:280})}catch(e){}}
export function lunge(t,dir){if(!t||!t.el||reduce())return;try{t.el.animate([{transform:'translateX(0)'},{transform:`translateX(${dir*34}px) scale(1.06)`,offset:.4},{transform:'translateX(0)'}],{duration:360})}catch(e){}}
export function pulse(t){if(!t||!t.el||reduce())return;try{t.el.animate([{transform:'scale(1)'},{transform:'scale(1.08)',offset:.4},{transform:'scale(1)'}],{duration:380})}catch(e){}}
export function pop(t,txt,o={}){
  const {cls='dmg',icon=null,dy=-34,size=1}=o,e=mk(`left:${t.x+rnd(-20,20)}px;top:${t.y+dy}px;font-size:${(1.25*size).toFixed(2)}rem`,`${icon?`<img src="${U(icon)}" alt="">`:''}<b>${txt}</b>`);
  e.classList.add('pop',...String(cls).split(' '));
  if(reduce()){setTimeout(()=>e.remove(),900);return}
  an(e,[{transform:'translate(-50%,0) scale(.4)',opacity:0},{transform:'translate(-50%,-10px) scale(1.3)',opacity:1,offset:.18},{transform:'translate(-50%,-34px) scale(1)',opacity:1,offset:.62},{transform:'translate(-50%,-74px) scale(.9)',opacity:0}],{duration:1000});
}

/* ---------- efek serang: (penyerang, target, indeks hit, jumlah hit, opsi) -> resolve saat kena ---------- */
const arrowCss='background:linear-gradient(90deg,#8a5a34 0 68%,#d8dce6 68%);clip-path:polygon(0 38%,78% 38%,78% 0,100% 50%,78% 100%,78% 62%,0 62%);filter:drop-shadow(0 0 5px #fff)';
const orbCss=c=>`border-radius:50%;background:radial-gradient(circle,#fff 0,${c} 38%,${c}00 72%);box-shadow:0 0 22px ${c}`;
const A={
  punch:async(a,d)=>{sfx('punch');stamp(d.x,d.y,C('pukul'),{size:110,from:2.2,dur:420});ring(d.x,d.y,{size:140});burst(d.x,d.y,{n:8,col:'#ffe08a',dist:80});shake(5,220);await sleep(80)},
  smash:async(a,d)=>{sfx('smash');stamp(d.x,d.y,C('tinju'),{size:130,from:2.6,dur:520});ring(d.x,d.y,{col:'#ffb35a',size:210,w:8});ring(d.x,d.y,{size:120,at:90});burst(d.x,d.y,{n:12,col:'#ffcf6a',dist:110});shake(11,380);await sleep(110)},
  slash:async(a,d,i,n,o)=>{sfx('slash');slash(d.x,d.y,{ang:(i%2?1:-1)*35-5,col:o.col||'#fff',glow:o.glow||'#ff5a5a'});await sleep(110);burst(d.x,d.y,{n:6,col:o.glow||'#ff8a8a',dist:70,size:6});shake(3,160)},
  heavy:async(a,d)=>{sfx('heavy');slash(d.x,d.y,{ang:-40,len:280,w:22,col:'#fff',glow:'#ffa040',dur:340});await sleep(140);ring(d.x,d.y,{col:'#ffb060',size:170});burst(d.x,d.y,{n:10,col:'#ffb060',dist:100});shake(8,260)},
  slashX:async(a,d)=>{sfx('slash');slash(d.x,d.y,{ang:-38});slash(d.x,d.y,{ang:38,at:110});setTimeout(()=>sfx('slash'),110);await sleep(120);burst(d.x,d.y,{n:8,col:'#ff8a8a',dist:80});shake(5,200)},
  cross:async(a,d,i)=>{sfx('slash');slash(d.x,d.y,{ang:i%2?38:-38,len:210,col:'#fff',glow:'#9ad0ff'});slash(d.x,d.y,{ang:i%2?-38:38,len:210,glow:'#9ad0ff',at:70});await sleep(110);ring(d.x,d.y,{col:'#9ad0ff',size:130});shake(4,180)},
  flurry:async(a,d,i)=>{sfx('slash');const ox=rnd(-35,35),oy=rnd(-35,35);slash(d.x+ox,d.y+oy,{ang:rnd(-70,70),len:170,col:'#e6f2ff',glow:'#6ab0ff',dur:220});burst(d.x+ox,d.y+oy,{n:4,col:'#bfe0ff',dist:50,size:5,dur:350});await sleep(70);shake(3,140)},
  blades:async(a,d,i)=>{sfx('slash');for(let k=0;k<2;k++)slash(d.x+rnd(-45,45),d.y+rnd(-45,45),{ang:rnd(-80,80),len:150,w:10,col:'#fff7d0',glow:'#ffcf5a',dur:200,at:k*40});stamp(d.x+rnd(-30,30),d.y-30,C('tebas'),{size:46,from:1.6,dur:300,op:.8});await sleep(60);shake(3,120)},
  execute:async(a,d)=>{sfx('heavy');screen('#000',.45,520);slash(d.x,d.y,{ang:-30,len:380,w:24,col:'#fff',glow:'#ff2020',dur:380});await sleep(210);slash(d.x,d.y,{ang:28,len:320,w:16,col:'#ffd0d0',glow:'#ff2020',dur:300});sfx('smash');burst(d.x,d.y,{n:18,col:'#ff3030',dist:140,size:9});ring(d.x,d.y,{col:'#ff3030',size:240,w:8});shake(14,420);await sleep(140)},
  finale:async(a,d)=>{sfx('heavy');slash(d.x,d.y,{ang:-40,len:420,w:26,col:'#fff7c8',glow:'#ffcf3a',dur:380});slash(d.x,d.y,{ang:40,len:420,w:26,col:'#fff7c8',glow:'#ffcf3a',dur:380,at:120});await sleep(230);sfx('nova');screen('#fff4c0',.7,520);glow(d.x,d.y,{col:'#ffe27a',size:420,dur:600});stamp(d.x,d.y-10,C('sp_pedang_6'),{size:150,dur:600});burst(d.x,d.y,{n:20,col:'#ffe27a',dist:170,size:9});shake(16,480);await sleep(160)},
  moon:async(a,d)=>{sfx('slash');slash(d.x,d.y,{ang:-55,len:300,w:20,col:'#f0f6ff',glow:'#7aa8ff',dur:360});stamp(d.x,d.y,C('bulan'),{size:120,dur:520,col:'rgba(140,180,255,.9)'});await sleep(180);ring(d.x,d.y,{col:'#9ec0ff',size:190});burst(d.x,d.y,{n:10,col:'#cfe0ff',dist:100});shake(6,220)},
  spearstab:async(a,d)=>{sfx('stab');const dir=d.x>a.x?1:-1;await fly({...front(a,d)},d,{w:150,h:8,css:'background:linear-gradient(90deg,transparent,#cfe0ff 70%,#fff);border-radius:5px;box-shadow:0 0 14px #bcd4ff',dur:150,ease:'ease-in'});glow(d.x,d.y,{col:'#bcd4ff',size:130,dur:260,peak:.8});slash(d.x,d.y,{ang:90,len:130,w:9,dur:200});ring(d.x,d.y,{col:'#cfe0ff',size:110,w:4,dur:260});burst(d.x,d.y,{n:8,col:'#e8f0ff',dist:70,size:5});shake(5,180)},
  stab:async(a,d)=>{sfx('stab');await fly(front(a,d),d,{w:96,h:9,css:'background:linear-gradient(90deg,transparent,#fff);border-radius:5px;box-shadow:0 0 12px #fff',dur:170,ease:'ease-in'});slash(d.x,d.y,{ang:90,len:90,w:8,dur:180});burst(d.x,d.y,{n:6,col:'#fff',dist:55,size:5});shake(3,140)},
  dagger:async(a,d,i)=>{sfx('stab');slash(d.x,d.y,{ang:-60,len:120,w:9,dur:190});slash(d.x,d.y,{ang:60,len:120,w:9,dur:190,at:70});setTimeout(()=>sfx('stab'),70);await sleep(90);burst(d.x,d.y,{n:6,col:'#d6d6ee',dist:55,size:5})},
  arrow:async(a,d)=>{sfx('arrow');await fly(front(a,d),d,{w:96,h:12,css:arrowCss,dur:300,ease:'ease-in'});sfx('arrowhit');burst(d.x,d.y,{n:6,col:'#e8d8b0',dist:60,size:6});ring(d.x,d.y,{size:90,w:4});shake(3,160)},
  arrowRain:async(a,d)=>{sfx('arrow');const t={x:d.x+rnd(-24,24),y:d.y+rnd(-20,20)};await fly({x:t.x-70,y:t.y-300},t,{w:96,h:12,css:arrowCss,dur:240,ease:'ease-in'});sfx('arrowhit');burst(t.x,t.y,{n:5,col:'#e8d8b0',dist:50,size:5});ring(t.x,t.y,{size:80,w:4,dur:320})},
  volley:async(a,d)=>{sfx('arrow');const t={x:d.x+rnd(-40,40),y:d.y+rnd(-40,40)};await fly({x:t.x-120,y:t.y-260},t,{w:100,h:12,css:arrowCss,dur:190,ease:'ease-in'});sfx('arrowhit');burst(t.x,t.y,{n:4,col:'#ffe9a0',dist:45,size:5,dur:300});shake(2,100)},
  snipe:async(a,d)=>{sfx('whoosh');ring(d.x,d.y,{col:'#ff4040',size:150,w:4,from:2.2,dur:380});ring(d.x,d.y,{col:'#ff4040',size:70,w:3,from:2.6,dur:380});slash(d.x,d.y,{ang:0,len:200,w:3,col:'#ff4040',glow:'#ff0000',dur:380});slash(d.x,d.y,{ang:90,len:200,w:3,col:'#ff4040',glow:'#ff0000',dur:380});await sleep(300);sfx('arrow');await fly(front(a,d),d,{w:110,h:12,css:arrowCss,dur:130,ease:'linear'});sfx('arrowhit');glow(d.x,d.y,{col:'#ff6060',size:150});burst(d.x,d.y,{n:10,col:'#ff8080',dist:80});shake(6,200)},
  pierce:async(a,d)=>{sfx('arrow');const dir=d.x>a.x?1:-1,end={x:d.x+dir*260,y:d.y};fly(front(a,d),end,{w:170,h:16,css:arrowCss+';box-shadow:0 0 20px #9ad0ff',dur:420,ease:'ease-in'});await sleep(230);sfx('arrowhit');glow(d.x,d.y,{col:'#9ad0ff',size:200});ring(d.x,d.y,{col:'#9ad0ff',size:160,w:7});burst(d.x,d.y,{n:10,col:'#cfe8ff',dist:100});shake(7,240)},
  starfall:async(a,d)=>{sfx('whoosh');await fly({x:d.x-230,y:d.y-340},d,{w:130,key:'sp_panah_6',css:'filter:drop-shadow(0 0 18px #ffd45a)',dur:420,spin:360,rot:0,ease:'ease-in'});sfx('blast');screen('#ffe9a0',.5,420);glow(d.x,d.y,{col:'#ffd45a',size:340,dur:560});ring(d.x,d.y,{col:'#ffd45a',size:260,w:8});burst(d.x,d.y,{n:16,col:'#fff2a0',dist:150,size:9});shake(12,400);await sleep(120)},
  fireball:async(a,d)=>{sfx('fire');await FR.fireball(lay(),front(a,d),d,{size:54,dur:380,arc:30});sfx('blast');glow(d.x,d.y,{col:'#ff8a2a',size:200,dur:420});FR.explode(lay(),d.x,d.y,{size:70,power:.9});FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.7,h:d.h*.8,dur:1100});ring(d.x,d.y,{col:'#ff9a3a',size:130,w:4});shake(6,240);await sleep(150)},
  blast:async(a,d)=>{sfx('fire');await FR.fireball(lay(),front(a,d),{x:d.x,y:d.y-20},{size:40,dur:240,arc:10});sfx('blast');screen('#ff7a20',.3,360);glow(d.x,d.y,{col:'#ffb040',size:280,dur:520});FR.explode(lay(),d.x,d.y,{size:110,power:1.4});FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.8,h:d.h*.9,dur:1300,power:1.2});ring(d.x,d.y,{col:'#ff7a20',size:230,w:6});shake(10,340);await sleep(180)},
  ice:async(a,d)=>{sfx('ice');for(let i=0;i<6;i++){const x=d.x+rnd(-55,55),e=mk(ctr(x,d.y,16,46)+'background:linear-gradient(180deg,#fff,#7ec8ff);clip-path:polygon(50% 100%,0 0,100% 0);filter:drop-shadow(0 0 6px #9fe0ff)');an(e,[{transform:`translateY(-240px) rotate(${rnd(-15,15)}deg)`,opacity:0},{opacity:1,offset:.2},{transform:'translateY(0)',opacity:1,offset:.85},{transform:'translateY(6px)',opacity:0}],{duration:300,delay:i*45,easing:'ease-in'})}
    stamp(d.x,d.y,C('badai'),{size:120,from:1.3,rot:90,dur:620,at:200});await sleep(300);glow(d.x,d.y,{col:'#9fe0ff',size:200});ring(d.x,d.y,{col:'#cfeeff',size:160});burst(d.x,d.y,{n:12,col:'#e6f8ff',dist:90,size:7});shake(4,180)},
  curse:async(a,d)=>{sfx('dark');ring(d.x,d.y,{col:'#a040e0',size:220,from:1.1,dur:520,w:5});ring(d.x,d.y,{col:'#d080ff',size:140,from:1.6,dur:520,w:4});stamp(d.x,d.y,C('kutuk'),{size:120,from:.5,dur:640,col:'rgba(180,80,255,.9)'});await sleep(260);glow(d.x,d.y,{col:'#a040e0',size:190});burst(d.x,d.y,{n:10,col:'#c060ff',dist:80});shake(4,200)},
  drain:async(a,d)=>{sfx('dark');glow(d.x,d.y,{col:'#8a30c0',size:170});suck(d.x,d.y,a.x,a.y,{n:12,col:'#c060ff',dur:620});stamp(d.x,d.y,C('hisap'),{size:100,from:1.4,dur:520,col:'rgba(160,60,230,.9)'});await sleep(220);burst(d.x,d.y,{n:6,col:'#d080ff',dist:60});shake(4,160)},
  hellfire:async(a,d)=>{sfx('fire');[-46,0,46].forEach((dx,i)=>FR.column(lay(),d.x+dx,d.y+d.h*.35,{r:'hell',w:i===1?100:70,h:i===1?320:230,at:i*90,dur:760}));FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.8,h:d.h*.9,dur:1400,r:'hell',power:1.2});await sleep(280);sfx('blast');glow(d.x,d.y,{col:'#ff4a2a',size:260,dur:520});FR.explode(lay(),d.x,d.y+d.h*.1,{size:80,power:.9,r:'hell'});shake(9,360);await sleep(200)},
  darkwave:async(a,d)=>{sfx('dark');sweep('#5b1790',{dur:820});await sleep(430);glow(d.x,d.y,{col:'#8a30c0',size:300,dur:520});ring(d.x,d.y,{col:'#b060ff',size:230,w:7});burst(d.x,d.y,{n:14,col:'#b060ff',dist:130,size:8});shake(12,420);await sleep(100)},
  spore:async(a,d)=>{sfx('puff');for(let i=0;i<6;i++)glow(d.x+rnd(-50,50),d.y+rnd(-40,40),{col:'#7ad060',size:rnd(70,120),dur:640,at:i*60,peak:.8});rise(d.x,d.y+20,{col:'#b6ff7a',n:10,dist:90,size:8});await sleep(260);burst(d.x,d.y,{n:8,col:'#9be070',dist:70,size:6});shake(3,160)},
  ghost:async(a,d)=>{sfx('slash');stamp(d.x,d.y,C('tebas'),{size:130,from:1.2,dur:560,op:.55,col:'rgba(90,255,140,.9)'});slash(d.x,d.y,{ang:-40,len:240,w:18,col:'#d6ffe0',glow:'#3adf7a',dur:320});rise(d.x,d.y+20,{col:'#7dffa0',n:8,dist:100,size:8});await sleep(150);burst(d.x,d.y,{n:8,col:'#7dffa0',dist:80});shake(5,200)},
  slam:async(a,d)=>{sfx('wall');await fly({x:d.x,y:d.y-300},d,{w:130,key:'hantam',css:'filter:drop-shadow(0 0 10px #000)',dur:300,rot:0,ease:'ease-in'});sfx('smash');ring(d.x,d.y+d.h*.2,{col:'#c8b090',size:240,w:10});burst(d.x,d.y+d.h*.2,{n:14,col:'#b09070',dist:110,size:10});stamp(d.x,d.y,C('hantam'),{size:130,from:1,dur:420,op:.6});shake(14,420);await sleep(80)},
  golemslam:async(a,d)=>{sfx('wall');await fly({x:d.x,y:d.y-300},d,{w:140,key:'dinding',css:'filter:drop-shadow(0 0 10px #000)',dur:320,rot:0,ease:'ease-in'});sfx('smash');ring(d.x,d.y+d.h*.2,{col:'#c8b090',size:260,w:10});burst(d.x,d.y+d.h*.2,{n:16,col:'#b09070',dist:120,size:10});shake(15,440);await sleep(80)},
  orb:async(a,d)=>{sfx('whoosh');await fly(front(a,d),d,{w:70,css:orbCss('#b070ff'),dur:340,arc:20});sfx('blast');glow(d.x,d.y,{col:'#b070ff',size:200});ring(d.x,d.y,{col:'#d0a0ff',size:150});burst(d.x,d.y,{n:10,col:'#d0a0ff',dist:90});shake(5,200)},
  chain:async(a,d)=>{sfx('zap');const s={x:d.x-60,y:d.y-340};bolt(s,d,{});bolt(d,{x:d.x+rnd(-110,110),y:d.y+rnd(-90,90)},{segs:4,jit:16,at:120,w:3});bolt(d,{x:d.x+rnd(-110,110),y:d.y+rnd(-90,90)},{segs:4,jit:16,at:170,w:3});glow(d.x,d.y,{col:'#9ad8ff',size:200,at:80});await sleep(150);burst(d.x,d.y,{n:10,col:'#d6f2ff',dist:90,size:6});shake(6,220)},
  meteor:async(a,d)=>{sfx('whoosh');await FR.fireball(lay(),{x:d.x-300,y:d.y-380},d,{size:96,dur:480,arc:0,ease:1.8});sfx('blast');screen('#ff7a20',.45,460);glow(d.x,d.y,{col:'#ff8a2a',size:340,dur:600});FR.explode(lay(),d.x,d.y,{size:140,power:2});FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.9,h:d.h,dur:1500,power:1.4});ring(d.x,d.y,{col:'#ffb040',size:280,w:7});ring(d.x,d.y,{col:'#fff',size:160,at:80});shake(15,480);await sleep(200)},
  eclipse:async(a,d)=>{sfx('dark');an(mk(ctr(d.x,d.y-10,170)+'border-radius:50%;background:radial-gradient(circle,#000 0 52%,#ffd25a 55%,#ffd25a00 72%);box-shadow:0 0 40px #ffb020'),[{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1,offset:.35},{transform:'scale(1.05)',opacity:1,offset:.75},{transform:'scale(1.4)',opacity:0}],{duration:820});await sleep(420);sfx('blast');glow(d.x,d.y,{col:'#ffcf5a',size:280,dur:480});burst(d.x,d.y,{n:14,col:'#ffe08a',dist:120,size:8});shake(8,300)},
  nova:async(a,d)=>{sfx('nova');ring(d.x,d.y,{col:'#fff',size:260,w:6,from:.1,dur:500});await sleep(330);screen('#fff',.8,560);glow(d.x,d.y,{col:'#fff5c0',size:520,dur:620});ring(d.x,d.y,{col:'#ffe27a',size:560,w:10,from:.1,dur:640});burst(d.x,d.y,{n:22,col:'#fff0a0',dist:200,size:10});shake(16,520);await sleep(160)},
  dragon:async(a,d)=>{sfx('fire');await FR.stream(lay(),front(a,d),d,{dur:560,size:52});sfx('blast');screen('#ff6a1a',.3,420);glow(d.x,d.y,{col:'#ff7a1a',size:300,dur:560});FR.explode(lay(),d.x,d.y,{size:100,power:1.2});FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.8,h:d.h*.9,dur:1400,power:1.2});shake(10,360);await sleep(200)},
  void:async(a,d)=>{sfx('nova');screen('#10002a',.6,900);an(mk(ctr(d.x,d.y,60)+'border-radius:50%;background:radial-gradient(circle,#000 0 55%,#8a30d0 60%,#8a30d000 75%);box-shadow:0 0 40px #a040ff'),[{transform:'scale(.2)',opacity:0},{transform:'scale(3.2)',opacity:1,offset:.5},{transform:'scale(3.8)',opacity:1,offset:.8},{transform:'scale(.3)',opacity:0}],{duration:900});suck(d.x+160,d.y-100,d.x,d.y,{n:14,col:'#d080ff',dur:520});suck(d.x-160,d.y+100,d.x,d.y,{n:14,col:'#d080ff',dur:520});ring(d.x,d.y,{col:'#a040ff',size:300,from:1.2,w:6,dur:560});await sleep(620);sfx('blast');screen('#fff',.6,420);glow(d.x,d.y,{col:'#e0a0ff',size:480,dur:560});burst(d.x,d.y,{n:24,col:'#d080ff',dist:210,size:10});shake(18,520);await sleep(120)},
  /* khusus musuh */
  bite:async(a,d,i,n,o)=>{sfx('bite');slash(d.x-10,d.y-26,{ang:68,len:120,w:9,col:'#fff',glow:'#ff3a3a',dur:220});slash(d.x+10,d.y+26,{ang:-68,len:120,w:9,col:'#fff',glow:'#ff3a3a',dur:220,at:60});await sleep(120);burst(d.x,d.y,{n:6,col:'#ff5a5a',dist:60,size:5});shake(4,160)},
  claw:async(a,d)=>{sfx('claw');[-30,0,30].forEach((dy,k)=>slash(d.x+dy*.4,d.y+dy,{ang:-62,len:150,w:9,col:'#ffe6e6',glow:'#ff4a4a',dur:230,at:k*60}));await sleep(200);burst(d.x,d.y,{n:8,col:'#ff6a6a',dist:70,size:5});shake(5,180)},
  bone:async(a,d)=>{sfx('slash');slash(d.x,d.y,{ang:-35,len:210,w:16,col:'#f4ecd0',glow:'#a89a70'});await sleep(120);burst(d.x,d.y,{n:9,col:'#efe6c8',dist:80,size:6,shape:'20%'});shake(5,180)},
  web:async(a,d)=>{sfx('bite');[-55,10,65].forEach((g,k)=>slash(d.x,d.y,{ang:g,len:170,w:5,col:'#fff',glow:'#cfd8e0',dur:260,at:k*50}));glow(d.x,d.y,{col:'#7ad060',size:150,dur:500,peak:.7});await sleep(200);burst(d.x,d.y,{n:8,col:'#9be070',dist:70,size:6});shake(4,160)},
  slime:async(a,d)=>{sfx('slime');await fly(front(a,d),d,{w:62,css:orbCss('#6ad06a'),dur:330,arc:36});sfx('puff');glow(d.x,d.y,{col:'#6ad06a',size:170});ring(d.x,d.y,{col:'#8ae88a',size:130,w:8});burst(d.x,d.y,{n:10,col:'#6ad06a',dist:75,size:9});shake(4,160)},
  holy:async(a,d)=>{sfx('holy');beam(d.x,d.y,{col:'#fff2b0',w:90});slash(d.x,d.y,{ang:-40,len:300,w:20,col:'#fff',glow:'#ffd860',dur:320,at:120});await sleep(330);glow(d.x,d.y,{col:'#fff2b0',size:260,dur:500});burst(d.x,d.y,{n:14,col:'#fff2b0',dist:120,size:8});shake(9,320)}
};

/* ---------- efek bertahan / pulih / bantu: (target, opsi) ---------- */
const side=(t)=>t.x<innerWidth/2?1:-1;
const Bf={
  shield:async(t)=>{sfx('shield');dome(t.x,t.y,{col:'#7ec8ff',size:Math.max(130,t.w*.7)});stamp(t.x,t.y-t.h*.3,U('blk'),{size:60,from:2,dur:620});ring(t.x,t.y,{col:'#cfeaff',size:150,w:4});await sleep(200)},
  wall:async(t)=>{sfx('wall');wallUp(t.x+side(t)*Math.max(50,t.w*.42),t.y+t.h*.05,{w:70,h:Math.max(120,t.h*.7)});burst(t.x+side(t)*50,t.y+t.h*.3,{n:10,col:'#b09070',dist:70,size:8});shake(4,220);await sleep(240)},
  holyshield:async(t)=>{sfx('holy');beam(t.x,t.y,{col:'#ffe9a0',w:70});dome(t.x,t.y,{col:'#ffe27a',size:Math.max(140,t.w*.75),dur:800});rise(t.x,t.y+20,{col:'#fff2a0',n:10,dist:100,size:8});await sleep(260)},
  dome:async(t)=>{sfx('shield');dome(t.x,t.y,{col:'#9fd8ff',size:Math.max(170,t.w*.9),dur:900});ring(t.x,t.y,{col:'#cfeaff',size:200,w:5});ring(t.x,t.y,{col:'#9fd8ff',size:150,w:4,at:120});stamp(t.x,t.y-t.h*.3,U('blk'),{size:70,from:2.2,dur:700});await sleep(260)},
  edome:async(t,o)=>{sfx('shield');dome(t.x,t.y,{col:o.col||'#ffb070',size:Math.max(130,t.w*.7)});stamp(t.x,t.y-t.h*.3,U('blk'),{size:56,from:2,dur:560});await sleep(200)},
  heal:async(t)=>{sfx('heal');rise(t.x,t.y+10,{col:'#7dffa0',n:12,dist:120});plus(t.x,t.y,'#7dffa0',60);glow(t.x,t.y,{col:'#7dffa0',size:190,dur:600,peak:.7});await sleep(200)},
  focus:async(t)=>{sfx('draw');suck(t.x+170,t.y-120,t.x,t.y,{n:8,col:'#9ad0ff',size:12,dur:480});suck(t.x-150,t.y+90,t.x,t.y,{n:8,col:'#cfe6ff',size:12,dur:480});ring(t.x,t.y,{col:'#9ad0ff',size:170,from:1.3,w:4,dur:520});glow(t.x,t.y,{col:'#9ad0ff',size:160,dur:520,peak:.6});await sleep(200)},
  selfhit:async(t)=>{sfx('hurt');glow(t.x,t.y,{col:'#a020a0',size:160,dur:420});burst(t.x,t.y,{n:8,col:'#d060d0',dist:60,size:6});await sleep(80)}
};


/* ---------- efek kartu evolusi (combine): Meteor Neraka, Panah Petir, Tebasan Kegelapan, Benteng Bumi, Berkah Cahaya ---------- */
Object.assign(A,{
  /* Meteor Neraka: bola api neraka jatuh dari langit (karakter merapal, bukan menebas) */
  hellmeteor:async(a,d)=>{
    sfx('whoosh');ring(d.x,d.y,{col:'#ff3a2a',size:260,w:5,from:1.4,dur:520});
    await FR.fireball(lay(),{x:d.x-340,y:d.y-420},d,{size:104,dur:520,arc:0,ease:1.8,r:'hell'});
    sfx('blast');screen('#ff2a1a',.5,520);glow(d.x,d.y,{col:'#ff4a2a',size:380,dur:640});
    FR.explode(lay(),d.x,d.y,{size:150,power:2.2,r:'hell'});
    [-70,0,70].forEach((dx,i)=>FR.column(lay(),d.x+dx,d.y+d.h*.35,{r:'hell',w:i===1?110:76,h:i===1?340:240,at:i*80,dur:800}));
    FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.9,h:d.h,dur:1600,r:'hell',power:1.5});
    ring(d.x,d.y,{col:'#ff5a3a',size:300,w:8});ring(d.x,d.y,{col:'#fff',size:170,at:80});
    burst(d.x,d.y,{n:18,col:'#ff6a4a',dist:190,size:9});shake(16,520);await sleep(220)},
  /* Panah Petir: anak panah bersalut listrik; tiap panah disambar petir dari langit saat mengenai sasaran */
  boltArrow:async(a,d,i)=>{
    const t={x:d.x+rnd(-26,26),y:d.y+rnd(-24,24)},css=arrowCss+';box-shadow:0 0 22px #ffe84a,0 0 40px #ffd92e;filter:drop-shadow(0 0 8px #ffe84a) brightness(1.2)';
    sfx('arrow');setTimeout(()=>sfx('zap'),60);
    await fly(front(a,d),t,{w:104,h:13,css,dur:280,ease:'ease-in'});
    sfx('arrowhit');sfx('zap');
    bolt({x:t.x-30+rnd(-30,30),y:t.y-360},t,{col:'#ffe84a',w:5,segs:8,jit:22});
    bolt(t,{x:t.x+rnd(-100,100),y:t.y+rnd(-70,70)},{col:'#fff3a0',segs:4,jit:14,at:90,w:3});
    glow(t.x,t.y,{col:'#ffe84a',size:200,dur:360});ring(t.x,t.y,{col:'#ffe84a',size:130,w:5,dur:380});
    burst(t.x,t.y,{n:9,col:'#fff3a0',dist:90,size:6});shake(5,180)},
  /* Tebasan Kegelapan: bulan sabit gelap menyilang, sisa kegelapan terserap ke penyerang */
  darkslash:async(a,d)=>{
    sfx('dark');
    slash(d.x,d.y,{ang:-38,len:360,w:24,col:'#e6c8ff',glow:'#8a30d0',dur:340});
    slash(d.x,d.y,{ang:-38,len:300,w:12,col:'#2a0a45',glow:'#5b1790',dur:340,at:40});
    await sleep(190);sfx('slash');
    slash(d.x,d.y,{ang:38,len:320,w:18,col:'#e6c8ff',glow:'#8a30d0',dur:300});
    glow(d.x,d.y,{col:'#7a20c0',size:260,dur:520});ring(d.x,d.y,{col:'#b060ff',size:200,w:6});
    burst(d.x,d.y,{n:14,col:'#b060ff',dist:120,size:8});shake(8,260);await sleep(120)}
});
Object.assign(Bf,{
  /* Benteng Bumi: tiga dinding batu menjulang dari tanah, debu dan serpihan */
  earthwall:async(t)=>{
    sfx('wall');setTimeout(()=>sfx('wall'),140);
    const sx=side(t),bx=t.x+sx*Math.max(50,t.w*.42),gy=t.y+t.h*.05;
    [[0,1,0],[sx*34,.78,110],[sx*-30,.7,200]].forEach(([dx,k,at])=>{
      setTimeout(()=>wallUp(bx+dx,gy+(1-k)*t.h*.18,{col:'#a07848',w:64,h:Math.max(120,t.h*.7)*k,dur:900}),at)});
    ring(bx,t.y+t.h*.38,{col:'#c8a070',size:230,w:6,from:.3,dur:520});
    burst(bx,t.y+t.h*.36,{n:16,col:'#b08a58',dist:110,size:9,base:200,spread:140});
    burst(bx,t.y+t.h*.36,{n:8,col:'#6a4a2a',dist:70,size:11,base:200,spread:140});
    glow(bx,t.y+t.h*.3,{col:'#c8a070',size:200,dur:520,peak:.5});shake(7,300);await sleep(300)},
  /* Berkah Cahaya: tiang cahaya dari langit, kubah emas, bintang naik */
  blessing:async(t)=>{
    sfx('holy');beam(t.x,t.y,{col:'#fff2a8',w:110,dur:760});
    await sleep(160);
    dome(t.x,t.y,{col:'#ffe27a',size:Math.max(160,t.w*.85),dur:900});ring(t.x,t.y,{col:'#fff6c8',size:230,w:5,dur:640});
    glow(t.x,t.y,{col:'#fff2a8',size:300,dur:700,peak:.8});rise(t.x,t.y+20,{col:'#fff2a8',n:16,dist:150,size:9});
    stamp(t.x,t.y-t.h*.3,U('blk'),{size:64,from:2,dur:640,col:'rgba(255,230,120,.9)'});await sleep(260)},
  goldheal:async(t)=>{sfx('heal');rise(t.x,t.y+10,{col:'#ffe27a',n:14,dist:130});plus(t.x,t.y,'#ffe27a',64);glow(t.x,t.y,{col:'#ffe27a',size:200,dur:620,peak:.7});await sleep(200)},
  darkheal:async(t)=>{sfx('heal');suck(t.x+120,t.y-60,t.x,t.y,{n:10,col:'#c060ff',size:10,dur:520});rise(t.x,t.y+10,{col:'#c060ff',n:8,dist:110});plus(t.x,t.y,'#d890ff',50);glow(t.x,t.y,{col:'#a040e0',size:170,dur:560,peak:.6});await sleep(200)}
});

/* ---------- peta kartu -> efek ---------- */
export const CFX={
  pukul:{a:'punch'},tebas:{a:'slash'},panah:{a:'arrow'},tameng:{b:'shield'},api:{a:'fireball'},tusuk:{a:'stab'},dinding:{b:'wall'},badai:{a:'ice',c:'focus'},
  kutuk:{a:'curse'},pulih:{h:'heal'},neraka:{a:'hellfire'},kegelapan:{a:'darkwave'},sayat:{a:'slashX'},tinju:{a:'smash',b:'shield'},doa:{b:'holyshield',h:'heal'},
  ledakan:{a:'blast'},fokus:{c:'focus'},colong:{a:'dagger'},spora:{a:'spore',h:'heal'},tebas_makam:{a:'ghost'},hantam:{a:'slam',b:'wall'},
  sp_pedang_2:{a:'cross'},sp_pedang_3:{a:'flurry'},sp_pedang_4:{a:'execute'},sp_pedang_5:{a:'blades'},sp_pedang_6:{a:'finale'},
  sp_panah_2:{a:'arrowRain'},sp_panah_3:{a:'snipe',c:'focus'},sp_panah_4:{a:'pierce',c:'focus'},sp_panah_5:{a:'volley'},sp_panah_6:{a:'starfall'},
  sp_tongkat_2:{a:'orb',c:'focus'},sp_tongkat_3:{a:'chain',c:'focus'},sp_tongkat_4:{a:'meteor'},sp_tongkat_5:{a:'eclipse',h:'heal'},sp_tongkat_6:{a:'nova'},
  bulan:{a:'moon'},petir:{a:'chain'},benteng:{b:'wall'},hisap:{a:'drain',h:'heal'},naga:{a:'dragon'},hujan:{a:'blades'},aegis:{b:'holyshield',h:'heal'},waktu:{c:'focus'},
  ev_api:{a:'hellmeteor'},ev_petir:{a:'boltArrow'},ev_gelap:{a:'darkslash',h:'darkheal'},ev_tanah:{b:'earthwall'},ev_cahaya:{b:'blessing',h:'goldheal'},
  panah_racun:{a:'arrow',s:'spore'},kabut:{s:'spore'},wabah:{s:'curse'},percikan:{a:'fireball'},lemahkan:{s:'curse'},tembus:{s:'slash'},
  amarah:{k:'focus'},kulit_baja:{k:'wall'},duri:{k:'shield'},napas:{k:'heal'},persiapan:{k:'focus'},
  badai_penuh:{a:'chain'},pinjam:{k:'focus'},fokus_penuh:{k:'focus'},
  meteor_m:{a:'meteor'},ratu:{a:'drain',h:'heal'},kubah:{b:'dome'},akhir:{a:'void'},surga:{b:'holyshield',h:'heal'},takdir:{a:'execute'}
};
export const atkFx=(name,a,d,i=0,n=1,o={})=>(A[name]||A.slash)(a,d,i,n,o);
export const blkFx=(name,t,o={})=>(Bf[name]||Bf.shield)(t,o);
export const FXP={slash,burst,ring,glow,beam,screen,stamp,pillar,mk,an,ctr,lay,rnd,bolt};

/* ---------- v0.9y: efek untuk kartu yang sebelumnya memakai efek kartu lain ---------- */
Object.assign(A,{
  sparks:async(a,d)=>{sfx('fire');for(let i=0;i<4;i++){const x=d.x+rnd(-55,55),y=d.y+rnd(-50,40);glow(x,y,{col:'#ff9a3a',size:rnd(70,110),dur:420});burst(x,y,{n:6,col:'#ffd070',dist:50,size:5});await sleep(90)}FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.5,h:d.h*.6,dur:900,power:.6});shake(3,150);await sleep(120)},
  drill:async(a,d)=>{sfx('arrow');await fly(front(a,d),d,{w:120,h:12,css:arrowCss+'filter:drop-shadow(0 0 8px #ff6060);',dur:240,ease:'ease-in'});sfx('smash');ring(d.x,d.y,{col:'#ff8080',size:150,w:5});stamp(d.x,d.y,C('tembus'),{size:120,from:1.3,dur:520,op:.7,col:'rgba(255,100,100,.9)'});burst(d.x,d.y,{n:10,col:'#ffb0b0',dist:80,size:6});shake(5,220);await sleep(200)},
  poisonarrow:async(a,d)=>{sfx('arrow');await fly(front(a,d),d,{w:96,h:12,css:arrowCss+'filter:drop-shadow(0 0 8px #7ad060);',dur:300,ease:'ease-in'});sfx('puff');for(let i=0;i<4;i++)glow(d.x+rnd(-40,40),d.y+rnd(-30,30),{col:'#7ad060',size:rnd(60,100),dur:560,at:i*50,peak:.8});rise(d.x,d.y+20,{col:'#b6ff7a',n:8,dist:80,size:7});burst(d.x,d.y,{n:6,col:'#9be070',dist:60,size:6});shake(3,160);await sleep(200)},
  fog:async(a,d)=>{sfx('puff');sweep('#3a7a30',{dur:760});for(let i=0;i<9;i++)glow(d.x+rnd(-90,90),d.y+rnd(-70,60),{col:'#7ad060',size:rnd(100,170),dur:900,at:i*70,peak:.7});rise(d.x,d.y+30,{col:'#b6ff7a',n:14,dist:110,size:8});await sleep(520);burst(d.x,d.y,{n:10,col:'#9be070',dist:90,size:7});await sleep(120)},
  plague:async(a,d)=>{sfx('dark');ring(d.x,d.y,{col:'#7ad060',size:240,from:1.2,dur:560,w:6});ring(d.x,d.y,{col:'#b6ff7a',size:150,from:1.7,dur:560,w:4});stamp(d.x,d.y,C('wabah'),{size:130,from:.5,dur:680,col:'rgba(120,220,90,.9)'});await sleep(260);glow(d.x,d.y,{col:'#5aa040',size:210,dur:560});rise(d.x,d.y+20,{col:'#9be070',n:12,dist:100,size:8});burst(d.x,d.y,{n:10,col:'#7ad060',dist:80});shake(4,200);await sleep(120)},
  weaken:async(a,d)=>{sfx('dark');ring(d.x,d.y,{col:'#a040e0',size:200,from:1.5,dur:560,w:5});stamp(d.x,d.y-d.h*.2,C('lemahkan'),{size:110,from:.8,dur:640,col:'rgba(180,80,255,.9)'});for(let i=0;i<3;i++){await sleep(110);burst(d.x,d.y+i*24,{n:5,col:'#c060ff',dist:50,size:6})}glow(d.x,d.y+d.h*.15,{col:'#7a30b0',size:190,dur:560});Act_shrink(d);await sleep(150)},
  stormfull:async(a,d)=>{sfx('zap');screen('#cfe6ff',.4,260);for(let i=0;i<3;i++){const x=d.x+(i-1)*70;bolt({x:x-40,y:d.y-360},{x,y:d.y+(i%2?10:-10)},{w:6,at:i*110});glow(x,d.y,{col:'#9ad8ff',size:170,at:i*110+80})}await sleep(420);sfx('blast');ring(d.x,d.y,{col:'#cfeeff',size:240,w:7});stamp(d.x,d.y,C('badai_penuh'),{size:130,from:1.4,dur:520,op:.6,col:'rgba(150,210,255,.9)'});burst(d.x,d.y,{n:16,col:'#d6f2ff',dist:120,size:7});shake(11,380);await sleep(120)}
});
function Act_shrink(d){if(d&&d.el&&d.el.animate)try{d.el.animate([{transform:'none'},{transform:'scale(.94) translateY(6px)'},{transform:'none'}],{duration:520})}catch(e){}}
Object.assign(Bf,{
  steelskin:async(t)=>{sfx('shield');ring(t.x,t.y,{col:'#b8c4d8',size:190,w:7});stamp(t.x,t.y-t.h*.1,C('kulit_baja'),{size:100,from:1.8,dur:640,col:'rgba(190,200,220,.9)'});glow(t.x,t.y,{col:'#b8c4d8',size:170,dur:560,peak:.6});burst(t.x,t.y,{n:8,col:'#e0e8f4',dist:70,size:6});await sleep(240)},
  thorns:async(t)=>{sfx('wall');dome(t.x,t.y,{col:'#cfe0ff',size:Math.max(120,t.w*.6)});for(let i=0;i<12;i++){const ang=i*Math.PI/6;burst(t.x+Math.cos(ang)*50,t.y+Math.sin(ang)*50,{n:2,col:'#f0f6ff',dist:60,size:7})}stamp(t.x,t.y-t.h*.1,C('duri'),{size:100,from:1.8,dur:620,col:'rgba(200,220,255,.9)'});shake(3,160);await sleep(240)},
  rage:async(t)=>{sfx('heavy');glow(t.x,t.y,{col:'#ff4030',size:220,dur:620,peak:.8});rise(t.x,t.y+20,{col:'#ff7040',n:14,dist:130,size:10});ring(t.x,t.y,{col:'#ff6040',size:190,w:6});stamp(t.x,t.y-t.h*.1,C('amarah'),{size:100,from:1.8,dur:620,col:'rgba(255,90,60,.9)'});shake(5,240);await sleep(240)},
  breath:async(t)=>{sfx('heal');ring(t.x,t.y,{col:'#bfe8ff',size:220,from:.5,dur:900,w:4});ring(t.x,t.y,{col:'#dff4ff',size:150,from:.5,dur:900,w:3,at:200});rise(t.x,t.y+20,{col:'#cfeaff',n:12,dist:90,dur:1100,size:8});glow(t.x,t.y,{col:'#bfe8ff',size:190,dur:800,peak:.5});stamp(t.x,t.y-t.h*.1,C('napas'),{size:90,from:1.5,dur:700,col:'rgba(180,230,255,.9)'});await sleep(320)},
  prep:async(t)=>{sfx('draw');suck(t.x,t.y+160,t.x,t.y-20,{n:10,col:'#ffd070',size:11,dur:520});ring(t.x,t.y,{col:'#ffd070',size:170,from:1.3,w:5,dur:520});stamp(t.x,t.y-t.h*.1,C('persiapan'),{size:96,from:1.6,dur:620,col:'rgba(255,210,110,.9)'});glow(t.x,t.y,{col:'#ffd070',size:170,dur:520,peak:.6});await sleep(220)},
  borrow:async(t)=>{sfx('zap');bolt({x:t.x-40,y:t.y-340},{x:t.x,y:t.y-10},{w:5,col:'#fff2a0'});glow(t.x,t.y,{col:'#ffe070',size:200,dur:520,at:80});suck(t.x+170,t.y-110,t.x,t.y,{n:8,col:'#ffe070',size:11,dur:480});ring(t.x,t.y,{col:'#ffe070',size:180,from:1.3,w:5,dur:520});stamp(t.x,t.y-t.h*.1,C('pinjam'),{size:96,from:1.6,dur:620,col:'rgba(255,225,110,.9)'});await sleep(260)},
  fullfocus:async(t)=>{sfx('draw');for(let i=0;i<3;i++)ring(t.x,t.y,{col:'#9ad0ff',size:240-i*60,from:1.6,w:4,dur:520,at:i*110});suck(t.x+180,t.y-120,t.x,t.y,{n:10,col:'#cfe6ff',size:12,dur:480});suck(t.x-160,t.y+90,t.x,t.y,{n:10,col:'#9ad0ff',size:12,dur:480});stamp(t.x,t.y-t.h*.1,C('fokus_penuh'),{size:96,from:1.7,dur:620,col:'rgba(150,210,255,.9)'});glow(t.x,t.y,{col:'#fff',size:150,dur:520,peak:.6,at:300});await sleep(300)}
});
Object.assign(CFX,{
  percikan:{a:'sparks'},tembus:{s:'drill'},panah_racun:{a:'poisonarrow'},kabut:{s:'fog'},wabah:{s:'plague'},lemahkan:{s:'weaken'},badai_penuh:{a:'stormfull'},
  kulit_baja:{k:'steelskin'},duri:{k:'thorns'},amarah:{k:'rage'},napas:{k:'breath'},persiapan:{k:'prep'},pinjam:{k:'borrow'},fokus_penuh:{k:'fullfocus'}
});

/* ---------- v2.6: efek skill baru untuk 6 kartu Combine ---------- */
Object.assign(A,{
  // Hujan Racun: awan beracun di atas musuh, tetesan hijau jatuh dan memercik
  poisonrain:async(a,d)=>{sfx('dark');const top=d.y-d.h*.85;
    glow(d.x,top,{col:'#4a8a3a',size:300,dur:1000,peak:.85});
    stamp(d.x,top,C('ev_racun'),{size:130,from:.5,dur:1000,col:'rgba(120,230,80,.9)'});
    const fall=d.y-top+d.h*.15;
    for(let i=0;i<Q(16);i++){const x=d.x+rnd(-d.w*.45,d.w*.45),dl=i*55;
      an(mk(ctr(x,top,10,16)+'background:#8ae060;border-radius:50% 50% 50% 50%/65% 65% 35% 35%;box-shadow:0 0 8px #7ad060'),[{transform:'translateY(0)',opacity:0},{opacity:1,offset:.15},{transform:`translateY(${fall}px) scaleY(1.3)`,opacity:1,offset:.9},{transform:`translateY(${fall}px) scaleY(.2)`,opacity:0}],{duration:520,delay:dl,easing:'ease-in'});
      setTimeout(()=>burst(x,top+fall,{n:3,col:'#9be070',dist:34,size:5,dur:300}),520+dl)}
    await sleep(760);glow(d.x,d.y,{col:'#6ad040',size:220,dur:520});rise(d.x,d.y+d.h*.3,{col:'#9be070',n:10,dist:90,size:9});Act_shrink(d);shake(3,160);await sleep(240)},
  // Badai Bara: pusaran bara mengitari musuh lalu meledak
  emberstorm:async(a,d)=>{sfx('fire');
    FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.5,h:d.h*.6,dur:1000,power:.6});
    stamp(d.x,d.y-d.h*.55,C('ev_bara'),{size:120,from:.6,dur:900,col:'rgba(255,140,50,.95)'});
    for(let i=0;i<Q(20);i++){const e=mk(ctr(d.x,d.y,rnd(7,12))+'background:#ffb040;border-radius:50%;box-shadow:0 0 10px #ff7a20,0 0 18px #ff4a10');
      const ph=rnd(0,6.28),h0=rnd(.2,1),kf=[];
      for(let s=0;s<=12;s++){const t=s/12,ang=ph+t*7,r=(1-t*.4)*d.w*.45*(.4+h0*.6);kf.push({transform:`translate(${Math.cos(ang)*r}px,${d.h*.4-t*d.h*(.9+h0*.3)+Math.sin(ang)*r*.28}px) scale(${1-t*.6})`,opacity:t<.1?t*10:t>.85?(1-t)/.15:1})}
      an(e,kf,{duration:1000*rnd(.8,1.2),delay:i*35,easing:'linear'})}
    await sleep(900);sfx('heavy');ring(d.x,d.y,{col:'#ff9040',size:260,w:8,from:.4,dur:520});glow(d.x,d.y,{col:'#ff6a20',size:260,dur:520,peak:.9});burst(d.x,d.y,{n:16,col:'#ffd070',dist:140,size:8});Act_shrink(d);shake(7,280);await sleep(200)},
  // Kutukan Zirah: retakan ungu menjalar di zirah musuh, serpihan baja berjatuhan
  armorcurse:async(a,d)=>{sfx('dark');ring(d.x,d.y,{col:'#a040e0',size:240,from:1.3,dur:560,w:6});
    stamp(d.x,d.y-d.h*.1,C('ev_kutuk'),{size:150,from:1.8,dur:760,col:'rgba(176,90,255,.95)'});
    await sleep(220);sfx('slash');
    for(let i=0;i<4;i++)bolt({x:d.x-d.w*.3+rnd(-20,20),y:d.y-d.h*.4+i*26},{x:d.x+d.w*.3+rnd(-20,20),y:d.y-d.h*.2+i*34},{col:'#c47aff',w:4,segs:5,jit:16,at:i*70,dur:300});
    for(let i=0;i<Q(10);i++)an(mk(ctr(d.x+rnd(-50,50),d.y+rnd(-50,20),rnd(10,18),rnd(6,12))+'background:linear-gradient(#cfd6e6,#6a7894);border:1px solid #2a2f44;box-shadow:0 0 8px #a040e0'),[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${rnd(-60,60)}px,${rnd(60,130)}px) rotate(${rnd(-300,300)}deg)`,opacity:0}],{duration:rnd(600,900),delay:rnd(0,200),easing:'ease-in'});
    glow(d.x,d.y,{col:'#7a30b0',size:240,dur:640});Act_shrink(d);shake(4,200);await sleep(300)},
  // Fokus Sempurna: lingkaran mengerut ke satu titik, lalu sinar silang menembus
  perfectfocus:async(a,d)=>{sfx('draw');
    for(let i=0;i<3;i++)ring(d.x,d.y,{col:'#6ad0ff',size:280-i*70,from:1.7,w:4,dur:520,at:i*120});
    stamp(d.x,d.y,C('ev_fokus'),{size:150,from:2.2,dur:700,col:'rgba(106,208,255,.95)'});
    suck(a.x,a.y,d.x,d.y,{n:10,col:'#9ae0ff',size:10,dur:520});
    await sleep(440);sfx('zap');
    for(const v of[0,1])an(mk(ctr(d.x,d.y,v?6:380,v?380:6)+'background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 14px #6ad0ff'+(v?';transform:rotate(90deg)':'')),[{transform:`${v?'rotate(90deg) ':''}scaleX(0)`,opacity:1},{transform:`${v?'rotate(90deg) ':''}scaleX(1)`,opacity:1,offset:.4},{transform:`${v?'rotate(90deg) ':''}scaleX(1)`,opacity:0}],{duration:340});
    glow(d.x,d.y,{col:'#d6f4ff',size:230,dur:480});burst(d.x,d.y,{n:12,col:'#bfeaff',dist:100,size:7});Act_shrink(d);shake(4,180);await sleep(180)},
  // Hantaman Baja: kepalan baja menghantam, gelombang kejut dan percikan logam
  steelsmash:async(a,d)=>{sfx('heavy');
    stamp(d.x,d.y,C('ev_hancur'),{size:170,from:2.8,dur:620,col:'rgba(255,176,80,.95)'});
    await sleep(180);ring(d.x,d.y,{col:'#ffcf7a',size:260,w:9,dur:480});ring(d.x,d.y,{col:'#fff',size:140,at:80});
    burst(d.x,d.y,{n:14,col:'#ffe08a',dist:130,size:7});burst(d.x,d.y,{n:8,col:'#cfd8ea',dist:90,size:9});
    glow(d.x,d.y,{col:'#ffb050',size:240,dur:420});Act_shrink(d);shake(12,420);await sleep(200)}
});
// Bastion Baja: dua menara baja naik di sisi pemain, kubah menutup
Object.assign(Bf,{bastion:async(t)=>{sfx('wall');setTimeout(()=>sfx('shield'),200);const gy=t.y+t.h*.05;
  [[-1,0],[1,120]].forEach(([s,at])=>setTimeout(()=>wallUp(t.x+s*Math.max(50,t.w*.55),gy,{col:'#b4c2dc',w:58,h:Math.max(120,t.h*.8),dur:1000}),at));
  dome(t.x,t.y,{col:'#9fb4d0',size:Math.max(180,t.w*1.1),dur:1000});
  ring(t.x,t.y+t.h*.3,{col:'#cfdcf0',size:260,w:7,from:.3,dur:600});
  stamp(t.x,t.y-t.h*.1,C('ev_bastion'),{size:130,from:2,dur:800,col:'rgba(159,180,208,.95)'});
  burst(t.x,t.y+t.h*.3,{n:14,col:'#cfdcf0',dist:100,size:7,base:200,spread:140});shake(5,240);await sleep(320)}});
Object.assign(CFX,{ev_racun:{a:'poisonrain'},ev_bara:{a:'emberstorm'},ev_kutuk:{s:'armorcurse'},ev_bastion:{k:'bastion'},ev_fokus:{a:'perfectfocus'},ev_hancur:{a:'steelsmash'}});

/* ---------- v2.7.3: efek untuk 9 kartu senjata yang sebelumnya tidak punya entri CFX (jatuh ke "tebas" = melee) ---------- */
Object.assign(A,{
  // Pelita Balai / Cahaya Lentera: bola api lentera melayang, pecah jadi bara naik
  lanternfire:async(a,d)=>{sfx('fire');await fly(front(a,d),d,{w:38,h:38,css:orbCss('#ffc44a')+';filter:drop-shadow(0 0 12px #ff9a20)',dur:380,arc:40,ease:'ease-in'});
    sfx('blast');glow(d.x,d.y,{col:'#ffb040',size:190,dur:520});ring(d.x,d.y,{col:'#ffd070',size:120,w:4});
    rise(d.x,d.y+d.h*.2,{col:'#ffcf60',n:10,dist:100,size:8});burst(d.x,d.y,{n:8,col:'#ffd890',dist:70,size:6});FR.burn(lay(),d.x,d.y+d.h*.15,{w:d.w*.5,h:d.h*.6,dur:800,power:.5});shake(3,170);await sleep(120)},
  // Bulu Hantu: tiga bulu pucat melesat bergantian
  feather:async(a,d)=>{sfx('puff');
    for(let i=0;i<3;i++)fly(front(a,d),{x:d.x+rnd(-14,14),y:d.y+rnd(-24,24)},{w:36,h:12,css:'background:linear-gradient(90deg,#dfeaff00,#eaf2ff);border-radius:50%;box-shadow:0 0 10px #bcd4ff',dur:360+i*70,arc:rnd(-40,40),at:i*90});
    await sleep(600);glow(d.x,d.y,{col:'#a8c4ff',size:200,dur:520});rise(d.x,d.y,{col:'#dfeaff',n:9,dist:80,size:8});ring(d.x,d.y,{col:'#cfe0ff',size:120,w:3});shake(2,140)},
  // Tebasan Rimba: tebasan hijau dengan daun beterbangan
  leafslash:async(a,d,i)=>{sfx('slash');slash(d.x,d.y,{ang:(i%2?1:-1)*40-10,len:260,w:16,col:'#eaffd0',glow:'#6ad050',dur:340});await sleep(110);
    rise(d.x,d.y+d.h*.2,{col:'#7ad060',n:10,dist:90,size:9});burst(d.x,d.y,{n:9,col:'#9be070',dist:80,size:7});glow(d.x,d.y,{col:'#6ad050',size:170,dur:420});shake(5,200)},
  // Bidikan Cermin: panah pecah jadi serpihan kaca
  mirrorshot:async(a,d)=>{sfx('arrow');await fly(front(a,d),d,{w:96,h:12,css:arrowCss+';filter:drop-shadow(0 0 7px #9ae0ff)',dur:300,ease:'ease-in'});sfx('arrowhit');
    for(let i=0;i<8;i++)an(mk(ctr(d.x,d.y,rnd(8,15),rnd(14,24))+'background:linear-gradient(135deg,#fff,#8fd0ff 60%,#4a80c0);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);box-shadow:0 0 8px #9ae0ff'),[{transform:'translate(0,0) rotate(0) scale(.6)',opacity:1},{transform:`translate(${rnd(-90,90)}px,${rnd(-80,70)}px) rotate(${rnd(-260,260)}deg) scale(1)`,opacity:0}],{duration:rnd(450,700)});
    ring(d.x,d.y,{col:'#9ae0ff',size:130,w:4});glow(d.x,d.y,{col:'#8fd0ff',size:170,dur:420});shake(3,160)},
  // Tebasan Prasasti: lingkaran rune menyala lalu tebasan berat
  runeslash:async(a,d)=>{sfx('heavy');ring(d.x,d.y,{col:'#c8a0ff',size:200,w:5,from:.5,dur:480});ring(d.x,d.y,{col:'#ffe08a',size:130,w:3,from:1.4,dur:480});
    slash(d.x,d.y,{ang:-35,len:320,w:22,col:'#fff2c0',glow:'#b080ff',dur:360});await sleep(150);burst(d.x,d.y,{n:12,col:'#e0c0ff',dist:110,size:7});glow(d.x,d.y,{col:'#a070e0',size:220,dur:460});shake(9,300)}
});
Object.assign(CFX,{tebas_rampas:{a:'slash'},bidik_celah:{a:'snipe'},pelita_balai:{a:'lanternfire'},bulu_hantu:{a:'feather'},bidik_kabut:{a:'arrow'},tebas_rimba:{a:'leafslash'},cahaya_lentera:{a:'lanternfire'},bidik_cermin:{a:'mirrorshot'},tebas_prasasti:{a:'runeslash'}});

/* v2.7.3: efek serang kartu rekan (Eira, Kael, Mira) */
Object.assign(A,{
  // Hujan Panah Eira: panah hijau jatuh dari atas ke musuh, tiga gelombang, tiap tancap memercik daun
  eirarain:async(a,d)=>{sfx('arrow');
    for(let w=0;w<3;w++){
      for(let i=0;i<3;i++){const tx=d.x+rnd(-46,46),ty=d.y+rnd(-30,34);
        fly({x:tx-rnd(70,110),y:d.y-330},{x:tx,y:ty},{w:92,h:11,css:arrowCss+';filter:drop-shadow(0 0 8px #8fe070);transform-origin:center',dur:260,ease:'ease-in',at:w*210+i*50});
        setTimeout(()=>{sfx('arrowhit');burst(tx,ty,{n:4,col:'#a8f08c',dist:46,size:6});glow(tx,ty,{col:'#8fe070',size:70,dur:300,peak:.8})},w*210+i*50+250)}
      await sleep(210)}
    await sleep(300);ring(d.x,d.y,{col:'#8fe070',size:150,w:4});rise(d.x,d.y+10,{col:'#b8ff9a',n:8,dist:70,size:7});shake(5,220)},
  // Jerat Pemburu Kael: tali dilempar, cincin tali mengecil menjerat musuh, duri mencuat
  // v2.7.5: dilepas sebagai panah (sama dengan panah MC) dengan lingkaran tali yang dilewati panah; setelah kena, lingkaran membesar di musuh lalu mengecil menjerat
  snare:async(a,d)=>{sfx('arrow');const f=front(a,d),L=Math.hypot(d.x-f.x,d.y-f.y)||1,ux=(d.x-f.x)/L,uy=(d.y-f.y)/L,hoop='border:4px solid #d6a05c;border-radius:50%;box-shadow:0 0 10px #ffb36a,inset 0 0 6px #8a5a2a;background:rgba(255,179,106,.12)';
    fly(f,d,{w:96,h:12,css:arrowCss+';filter:drop-shadow(0 0 7px #ffb36a)',dur:300,ease:'ease-in'});
    for(const [k,sz] of[[-8,40],[22,48]]){const o={x:ux*k,y:uy*k};fly({x:f.x+o.x,y:f.y+o.y},{x:d.x+o.x,y:d.y+o.y},{w:14,h:sz,css:hoop,dur:300,ease:'ease-in'})}   // lingkaran tali ikut terbang mengelilingi batang panah
    await sleep(300);sfx('arrowhit');burst(d.x,d.y,{n:6,col:'#e8d8b0',dist:60,size:6});
    const r=an(mk(ctr(d.x,d.y,230,230)+'border:9px solid #d6a05c;border-radius:50%;box-shadow:0 0 14px #ffb36a,inset 0 0 14px #8a5a2a'),[{transform:'scale(1.3) rotate(0)',opacity:.2},{transform:'scale(.95) rotate(80deg)',opacity:1,offset:.5},{transform:'scale(.55) rotate(160deg)',opacity:1}],{duration:420,fill:'forwards'});
    await sleep(430);sfx('slash');
    for(let i=0;i<8;i++){const ang=i*Math.PI/4,x=d.x+Math.cos(ang)*60,y=d.y+Math.sin(ang)*60;
      an(mk(ctr(x,y,10,30)+`background:linear-gradient(0deg,#8a8fa6,#e8ecf6);clip-path:polygon(50% 0,100% 100%,0 100%);transform:rotate(${ang*57.3+90}deg)`),[{opacity:0,transform:`rotate(${ang*57.3+90}deg) scale(.2)`},{opacity:1,transform:`rotate(${ang*57.3+90}deg) scale(1)`}],{duration:200,fill:'forwards'})}
    burst(d.x,d.y,{n:8,col:'#ffb36a',dist:70,size:7});shake(5,200);await sleep(260)},
  // Catatan Arkana Mira: buku melayang membuka, halaman beterbangan membawa rune ke musuh
  runebook:async(a,d)=>{sfx('puff');const f=front(a,d);
    glow(f.x,f.y-40,{col:'#b79bff',size:150,dur:520});
    for(let i=0;i<6;i++)fly({x:f.x,y:f.y-40},{x:d.x+rnd(-26,26),y:d.y+rnd(-30,30)},{w:30,h:38,css:'background:linear-gradient(135deg,#fff6d8,#e6d3a4);border-radius:3px;box-shadow:0 0 12px #b79bff;',dur:420+i*40,arc:rnd(-90,90),at:i*80});
    await sleep(760);sfx('boom');ring(d.x,d.y,{col:'#c9b0ff',size:170,w:4});ring(d.x,d.y,{col:'#7ad8ff',size:110,w:3});
    glow(d.x,d.y,{col:'#9a7aff',size:230,dur:520});burst(d.x,d.y,{n:10,col:'#e0d0ff',dist:90,size:7});shake(5,220)}
});
Object.assign(CFX,{eira_hujan:{a:'eirarain'},kael_jerat:{a:'snare'},mira_catatan:{a:'runebook'}});

/* v2.7.3: cut-in splash art. Kartu rekan = karakter masuk dari samping; kartu Immortal = ikon kartu besar dengan sinar emas. Dipanggil sebelum efek serang. */
const CUT={eira:{c:'#6fdc5a',g:'#c6ff9a',n:'EIRA',side:1},kael:{c:'#ff9a3c',g:'#ffd49a',n:'KAEL',side:-1},mira:{c:'#9a7aff',g:'#dccbff',n:'MIRA',side:1}};
const cutSrc=(k,who)=>{const C=CARDS[k];if(!C)return null;return C.rek?`assets/chars/${C.rek}_cast.png`:C.r===5?`assets/chars/${who||'mc_f2'}_${k}.png`:null};
export const preCut=(keys,who)=>{for(const k of keys){const s=cutSrc(k,who);if(s){const i=new Image();i.src=s;if(i.decode)i.decode().catch(()=>{})}}};   // dipanggil saat battle mulai
/* v2.7.5: animasi splash Immortal khusus MC cowok. Lapisan: latar gelap berwarna, sinar berputar, tokoh masuk + napas bercahaya, lalu efek per kartu
   takdir = pedang bersilang menyambar, kilat, serpihan emas | surga = halo, sayap bercahaya, bulu berjatuhan | akhir = pusaran, orb menyerap energi, cincin kejut */
const r1=(a,b)=>a+Math.random()*(b-a);
function maleImm(ov,k,W,H,T,col,gl,quick,src){
  const h=H*1.02,w=h*.714,bx=W*.1,by=H*.02,pt=(fx,fy)=>[bx+fx*w,by+fy*h],N=n=>quick?Math.ceil(n/2):n;
  const add=(css,kf,o={})=>{const e=document.createElement('div');e.style.cssText='position:absolute;pointer-events:none;'+css;ov.appendChild(e);an(e,kf,o);return e};
  const bgc={takdir:'#3a2800',surga:'#052a44',akhir:'#2a0016'}[k]||'#000';
  add(`left:0;top:0;width:${W}px;height:${H}px;background:radial-gradient(circle at ${bx+w*.5}px ${H*.4}px,${col}44,${bgc}b0 72%)`,[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.85},{opacity:0}],{duration:T});
  const [cx,cy]=pt(.5,.3),R=Math.max(W,H)*.9,mask='radial-gradient(circle,#000 8%,transparent 62%)';
  add(`left:${cx-R}px;top:${cy-R}px;width:${R*2}px;height:${R*2}px;border-radius:50%;background:repeating-conic-gradient(from 0deg,${gl}66 0 6deg,transparent 6deg 18deg);-webkit-mask-image:${mask};mask-image:${mask}`,[{transform:'rotate(0deg) scale(.5)',opacity:0},{transform:'rotate(30deg) scale(1)',opacity:.9,offset:.3},{transform:'rotate(80deg) scale(1.05)',opacity:.8}],{duration:T,easing:'linear'});
  // tokoh: masuk dari bawah dengan kilau, lalu "bernapas" pelan
  const box=document.createElement('div');box.style.cssText=`position:absolute;left:${bx}px;top:${by}px;width:${w}px;height:${h}px;transform-origin:50% 100%`;
  const pic=document.createElement('img');pic.src=src;pic.draggable=false;pic.style.cssText='width:100%;height:100%;display:block';pic.onerror=()=>{box.style.display='none'};box.appendChild(pic);ov.appendChild(box);
  box.animate([{transform:'translateY(14%) scale(.8)',opacity:0,filter:'brightness(3) blur(6px)'},{transform:'translateY(0) scale(1.07)',opacity:1,filter:'brightness(1.5) blur(0)',offset:.26},{transform:'translateY(0) scale(1)',opacity:1,filter:'brightness(1)',offset:.4},{transform:'translateY(-1.2%) scale(1.025)',opacity:1,filter:'brightness(1.05)'}],{duration:T,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
  const g1=`drop-shadow(0 0 8px ${gl}) drop-shadow(0 0 18px ${col})`,g2=`drop-shadow(0 0 18px ${gl}) drop-shadow(0 0 46px ${col})`;
  pic.animate([{filter:g1},{filter:g2},{filter:g1},{filter:g2}],{duration:T,easing:'ease-in-out'});
  const ring=(x,y,s,c,d,dl,w2=4)=>add(`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;border-radius:50%;border:${w2}px solid ${c};box-shadow:0 0 16px ${c},inset 0 0 12px ${c}`,[{transform:'scale(.3)',opacity:.95},{transform:'scale(3.4)',opacity:0}],{duration:d,delay:dl});
  if(k==='takdir'){
    const [sx,sy]=pt(.5,.06);
    add(`left:${sx-100}px;top:${sy-100}px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#fff,${gl} 35%,transparent 70%)`,[{transform:'scale(.2)',opacity:1},{transform:'scale(2.6)',opacity:0}],{duration:T*.45,delay:T*.3});
    for(const a of[-32,32])add(`left:${sx-W*.5}px;top:${sy-3}px;width:${W}px;height:6px;border-radius:3px;background:linear-gradient(90deg,transparent,#fff 30%,${gl} 50%,#fff 70%,transparent);box-shadow:0 0 18px ${col},0 0 40px ${col}`,[{transform:`rotate(${a}deg) scaleX(0)`,opacity:1},{transform:`rotate(${a}deg) scaleX(1)`,opacity:1,offset:.35},{transform:`rotate(${a}deg) scaleX(1.06)`,opacity:0}],{duration:T*.42,delay:T*.3});
    ring(sx,sy,140,gl,T*.5,T*.32);ring(sx,sy,140,'#fff',T*.45,T*.42,3);
    for(let i=0;i<N(16);i++){const a=r1(0,6.283),d=r1(120,340);add(`left:${sx-5}px;top:${sy-9}px;width:10px;height:18px;background:linear-gradient(${gl},${col});clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)`,[{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+70}px) rotate(${r1(-540,540)}deg)`,opacity:0}],{duration:T*.5,delay:T*.32+r1(0,70)})}
    for(let i=0;i<N(12);i++){const [x,y]=pt(r1(.2,.8),r1(.45,.95));add(`left:${x}px;top:${y}px;width:6px;height:6px;border-radius:50%;background:${gl};box-shadow:0 0 10px ${col}`,[{transform:'translateY(0)',opacity:0},{opacity:1,offset:.3},{transform:`translateY(${-r1(120,260)}px)`,opacity:0}],{duration:T*.6,delay:r1(T*.2,T*.55)})}
    setTimeout(()=>shake(7,340),T*.3);
  }else if(k==='surga'){
    const [hx,hy]=pt(.5,.035);
    add(`left:${hx-w*.23}px;top:${hy-h*.02}px;width:${w*.46}px;height:${h*.04}px;border-radius:50%;border:6px solid #ffe88c;box-shadow:0 0 22px #ffe88c,0 0 50px ${col}`,[{opacity:0,transform:'translateY(-30px) scale(.3)'},{opacity:1,transform:'translateY(0) scale(1)',offset:.4},{opacity:.75,offset:.7},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:T*.8,delay:T*.2});
    add(`left:${bx+w*.2}px;top:0;width:${w*.6}px;height:${H}px;background:linear-gradient(180deg,#fff,${col}66 45%,transparent);mix-blend-mode:screen`,[{opacity:0,transform:'scaleX(.2)'},{opacity:.75,transform:'scaleX(1)',offset:.4},{opacity:.35,transform:'scaleX(1.1)'}],{duration:T*.9,delay:T*.1});
    for(const fx of[.13,.86]){const [x,y]=pt(fx,.236);
      add(`left:${x-80}px;top:${y-80}px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#fff 0,${gl}aa 30%,transparent 70%)`,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.4)',opacity:1,offset:.3},{transform:'scale(.9)',opacity:.8,offset:.6},{transform:'scale(1.4)',opacity:.95,offset:.85},{transform:'scale(1.6)',opacity:0}],{duration:T*.75,delay:T*.25});
      ring(x,y,90,'#fff',T*.45,T*.3,3)}
    for(let i=0;i<N(18);i++){const sw=r1(-120,120);add(`left:${r1(bx-w*.1,bx+w*1.1)}px;top:-40px;width:12px;height:28px;border-radius:60% 0 60% 0;background:linear-gradient(135deg,#fff,#cfeeff);box-shadow:0 0 8px ${gl}`,[{transform:'translate(0,0) rotate(0deg)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${sw}px,${H*1.1}px) rotate(${r1(-300,300)}deg)`,opacity:.8}],{duration:r1(T*.6,T*.9),delay:r1(0,T*.4),easing:'ease-in-out'})}
  }else{   // akhir: pusaran + orb menyerap energi
    const [ox,oy]=pt(.92,.29),vs=H*1.1,vm='radial-gradient(circle,#000 10%,transparent 68%)';
    add(`left:${ox-vs/2}px;top:${oy-vs/2}px;width:${vs}px;height:${vs}px;border-radius:50%;background:conic-gradient(from 0deg,transparent 0,${col}aa 12%,#1a0014 25%,transparent 40%,${col}88 58%,#1a0014 75%,transparent 100%);-webkit-mask-image:${vm};mask-image:${vm}`,[{transform:'rotate(0deg) scale(.1)',opacity:0},{opacity:.9,offset:.3},{transform:'rotate(300deg) scale(1)',opacity:.85}],{duration:T*.85,delay:T*.15,easing:'linear'});
    add(`left:${ox-45}px;top:${oy-45}px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#fff 0 8%,#ff78be 14%,#20041c 46%,transparent 72%)`,[{transform:'scale(.4)',opacity:0},{transform:'scale(1.3)',opacity:1,offset:.35},{transform:'scale(1)',opacity:1,offset:.5},{transform:'scale(1.9)',opacity:1,offset:.75},{transform:'scale(2.6)',opacity:0}],{duration:T*.85,delay:T*.15});
    for(let i=0;i<N(18);i++){const a=r1(0,6.283),d=r1(110,240);add(`left:${ox+Math.cos(a)*d-4}px;top:${oy+Math.sin(a)*d-4}px;width:8px;height:8px;border-radius:50%;background:#ff8ec8;box-shadow:0 0 10px ${col}`,[{transform:'translate(0,0) scale(1)',opacity:0},{opacity:1,offset:.3},{transform:`translate(${-Math.cos(a)*d}px,${-Math.sin(a)*d}px) scale(.2)`,opacity:0}],{duration:T*.35,delay:T*.12+r1(0,T*.45),easing:'ease-in'})}
    for(let i=0;i<3;i++)ring(ox,oy,100,i?'#ffd0ea':col,T*.45,T*.5+i*T*.08);
    add(`left:0;top:0;width:${W}px;height:${H}px;background:${col}`,[{opacity:0},{opacity:.5,offset:.2},{opacity:0}],{duration:T*.3,delay:T*.5});
    setTimeout(()=>shake(9,380),T*.5);
  }
  return box;
}
export async function cutIn(k,who){
  if(reduce())return;
  const C=CARDS[k];if(!C)return;const rek=C.rek&&CUT[C.rek],imm=C.r===5;if(!rek&&!imm)return;
  const psrc=cutSrc(k,who);if(psrc){const im=new Image();im.src=psrc;await Promise.race([im.decode?im.decode().catch(()=>{}):0,new Promise(r=>setTimeout(r,700))])}   // gambar besar: decode dulu supaya animasi tidak telat
  const IM={takdir:['#ffc83c','#fff0a0'],surga:['#7fd8ff','#e6faff'],akhir:['#e03c8c','#ffb0d8']}[k]||['#ff5ad0','#ffe27a'],col=rek?rek.c:IM[0],gl=rek?rek.g:IM[1],W=innerWidth,H=innerHeight,dir=rek?rek.side:1,quick=lvl()===0,male=imm&&/^mc_m/.test(who||''),T=quick?(male?900:650):(imm?(male?1900:1250):1000);
  const ov=mk(`left:0;top:0;width:${W}px;height:${H}px;overflow:hidden;z-index:30`);
  an(ov,[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.8},{opacity:0}],{duration:T,fill:'forwards'});
  // pita diagonal berwarna + garis kecepatan
  const band=document.createElement('div');band.style.cssText=`position:absolute;left:-10%;top:${H*.22}px;width:120%;height:${H*.56}px;transform:skewY(${-8*dir}deg);background:linear-gradient(90deg,transparent,${col}cc 18%,${col}ee 50%,${col}cc 82%,transparent);box-shadow:0 0 40px ${col}`;ov.appendChild(band);
  an(band,[{transform:`skewY(${-8*dir}deg) scaleY(.05)`},{transform:`skewY(${-8*dir}deg) scaleY(1)`,offset:.22},{transform:`skewY(${-8*dir}deg) scaleY(1)`}],{duration:T,fill:'forwards',easing:'ease-out'});
  for(let i=0;i<(quick?6:14);i++){const l=document.createElement('div'),y=H*(.2+Math.random()*.6),w=W*(.15+Math.random()*.3);
    l.style.cssText=`position:absolute;top:${y}px;left:${dir>0?-w:W}px;width:${w}px;height:${2+Math.random()*3}px;background:linear-gradient(90deg,transparent,${gl});opacity:.8`;ov.appendChild(l);
    an(l,[{transform:'translateX(0)'},{transform:`translateX(${dir*(W+w*2)}px)`}],{duration:T*.55,delay:Math.random()*T*.3,fill:'forwards',easing:'ease-in'})}
  let pic;
  if(rek){   // splash art karakter
    pic=document.createElement('img');pic.src=`assets/chars/${C.rek}_cast.png`;const h=H*1.02;
    pic.style.cssText=`position:absolute;height:${h}px;width:auto;bottom:-${H*.04}px;${dir>0?'left':'right'}:${W*.08}px;filter:drop-shadow(0 0 18px ${col});${dir<0?'transform:scaleX(-1);':''}`;
    ov.appendChild(pic);const sx=dir<0?'scaleX(-1)':'';
    an(pic,[{transform:`translateX(${-dir*W*.5}px) ${sx}`,opacity:0},{transform:`translateX(0) ${sx}`,opacity:1,offset:.28},{transform:`translateX(${dir*W*.03}px) ${sx}`,opacity:1}],{duration:T,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
  }else if(male){pic=maleImm(ov,k,W,H,T,col,gl,quick,`assets/chars/${who}_${k}.png`);   // v2.7.5: animasi lengkap khusus MC cowok
  }else{      // Immortal: hanya tokoh utama dengan pose dramatis + sinar (v2.7.4: lambang kartu raksasa dihapus, pose sudah mewakili)
    for(let i=0;i<12;i++){const r=document.createElement('div');r.style.cssText=`position:absolute;left:${W*.62}px;top:${H/2}px;width:${W*.5}px;height:${H*.05}px;transform-origin:0 50%;transform:rotate(${i*30}deg);background:linear-gradient(90deg,${gl}cc,transparent)`;ov.appendChild(r)}
    pic=document.createElement('img');pic.src=`assets/chars/${who||'mc_f2'}_${k}.png`;const h=H*1.02;
    pic.style.cssText=`position:absolute;height:${h}px;width:auto;bottom:-${H*.04}px;left:${W*.1}px;filter:drop-shadow(0 0 14px ${gl}) drop-shadow(0 0 34px ${col})`;
    pic.onerror=()=>{pic.style.display='none'};ov.appendChild(pic);
    an(pic,[{transform:`translateX(${-W*.4}px) scale(.9)`,opacity:0},{transform:'translateX(0) scale(1.04)',opacity:1,offset:.3},{transform:`translateX(${W*.03}px) scale(1)`,opacity:1}],{duration:T,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
    shake(6,320);
  }
  // pita nama kartu
  const tag=document.createElement('div');tag.style.cssText=`position:absolute;${imm?'right':dir>0?'right':'left'}:${W*.06}px;bottom:${H*.27}px;text-align:${dir>0?'right':'left'};font-family:Georgia,serif;font-style:italic;font-weight:bold;color:#fff;text-shadow:0 0 12px ${col},0 0 26px ${col},0 2px 3px #000;line-height:1`;
  tag.innerHTML=`<div style="font-size:${Math.max(11,H*.04)}px;letter-spacing:.3em;color:${gl}">${rek?rek.n:'IMMORTAL'}</div><div style="font-size:${Math.max(20,H*.1)}px">${C.n}</div>`;ov.appendChild(tag);
  an(tag,[{transform:`translateX(${dir*60}px)`,opacity:0},{transform:'translateX(0)',opacity:1,offset:.3},{transform:`translateX(${-dir*18}px)`,opacity:1}],{duration:T,fill:'forwards',easing:'ease-out'});
  // kilat putih di awal
  const fl=mk(`left:0;top:0;width:${W}px;height:${H}px;background:${gl};z-index:31`);an(fl,[{opacity:.55},{opacity:0}],{duration:240,fill:'forwards'});
  sfx(imm?'boom':'puff');await sleep(T-80);ov.remove();fl.remove();
}

/* ---------- v2.8.1: efek untuk 3 kartu senjata Chapter 5 (Sayap Elang, Bidikan Ordo, Tebasan Rahmat) ---------- */
Object.assign(A,{
  // Sayap Elang: dua kepakan sayap batu menyapu menyilang, bulu batu berhamburan, hembusan angin teal
  wingslash:async(a,d,i)=>{sfx('whoosh');const f=front(a,d);
    ring(f.x,f.y,{col:'#bff4ea',size:150,w:4,from:.5,dur:360});
    slash(d.x,d.y,{ang:-32,len:340,w:20,col:'#eefcf8',glow:'#6ae8d0',dur:320});
    slash(d.x,d.y,{ang:-32,len:260,w:9,col:'#6ae8d0',glow:'#2a9a88',dur:320,at:40});
    await sleep(170);sfx('slash');
    slash(d.x,d.y,{ang:34,len:320,w:16,col:'#eefcf8',glow:'#6ae8d0',dur:300});
    for(let k=0;k<6;k++)fly({x:d.x-60,y:d.y+rnd(-30,30)},{x:d.x+rnd(40,150),y:d.y+rnd(-110,70)},{w:30,h:11,css:'background:linear-gradient(90deg,#8a8a9200,#c9c9d4);border-radius:50%;box-shadow:0 0 8px #6ae8d0',dur:420+k*50,arc:rnd(-50,50),spin:rnd(-200,200),at:k*40});
    glow(d.x,d.y,{col:'#6ae8d0',size:210,dur:480});burst(d.x,d.y,{n:10,col:'#bff4ea',dist:100,size:7});shake(4,180);await sleep(120)},
  // Bidikan Ordo: panah cahaya emas, saat kena muncul simbol silang Ordo dan tiang cahaya tipis
  orderarrow:async(a,d)=>{sfx('arrow');
    ring(front(a,d).x,front(a,d).y,{col:'#ffe08a',size:110,w:3,from:1.4,dur:300});
    await fly(front(a,d),d,{w:110,h:13,css:arrowCss+';box-shadow:0 0 20px #ffe08a;filter:drop-shadow(0 0 8px #ffe08a) brightness(1.25)',dur:290,ease:'ease-in'});
    sfx('arrowhit');sfx('holy');beam(d.x,d.y,{col:'#ffe9a0',w:46,dur:520});
    slash(d.x,d.y,{ang:45,len:170,w:9,col:'#fff6d0',glow:'#e8c25a',dur:300});slash(d.x,d.y,{ang:-45,len:170,w:9,col:'#fff6d0',glow:'#e8c25a',dur:300});
    ring(d.x,d.y,{col:'#ffe08a',size:150,w:4,dur:420});glow(d.x,d.y,{col:'#ffd870',size:190,dur:420});
    rise(d.x,d.y+d.h*.2,{col:'#ffe9a0',n:8,dist:90,size:7});shake(3,150);await sleep(100)},
  // Tebasan Rahmat: bulan sabit putih-emas besar, tiang cahaya dari langit, benang cahaya putus
  rahmatslash:async(a,d)=>{sfx('heavy');
    glow(d.x,d.y,{col:'#fff2c0',size:260,dur:520,peak:.6});beam(d.x,d.y,{col:'#fff2a8',w:90,dur:640});
    await sleep(130);
    slash(d.x,d.y,{ang:-40,len:380,w:26,col:'#ffffff',glow:'#e8c25a',dur:360});
    slash(d.x,d.y,{ang:-40,len:300,w:12,col:'#ffe08a',glow:'#a8842a',dur:360,at:40});
    await sleep(190);sfx('slash');
    slash(d.x,d.y,{ang:38,len:340,w:18,col:'#fff6d0',glow:'#e8c25a',dur:320});
    for(let k=0;k<5;k++)bolt({x:d.x+(k-2)*46,y:d.y-300},{x:d.x+(k-2)*46+rnd(-14,14),y:d.y+rnd(-20,30)},{col:'#ffe08a',w:2,segs:5,jit:8,at:k*50});
    ring(d.x,d.y,{col:'#ffe08a',size:240,w:6,dur:520});ring(d.x,d.y,{col:'#fff',size:150,w:3,at:90});
    burst(d.x,d.y,{n:16,col:'#ffe9a0',dist:140,size:8});shake(10,320);await sleep(120)}
});
Object.assign(CFX,{sayap_elang:{a:'wingslash',c:'focus'},bidik_ordo:{a:'orderarrow'},tebas_rahmat:{a:'rahmatslash',h:'goldheal'}});
