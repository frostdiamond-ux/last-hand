/* Sprite karakter: gambar dasar + tambalan wajah (kedip, bicara, kena pukul, dll).
   Tambalan dibuat oleh tools/gen_faces.py dan posisinya ada di faces.js. */
import {attach} from './rig.js';
import {limbs,BODY} from './limbs.js';
import {FACE} from './faces.js';

const HUM=new Set(['mc_m','mc_f','mc_m2','mc_f2','malzereth','aurelian','lucien','dorian','seraphine','pendeta','rajaiblis','gurusihir','pengawal','penjaga','rimba','eira','kael','mira']);
export const dims=k=>HUM.has(k)?[800,1120]:[640,640];
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=new Set();
const later=(fn,ms)=>{const id=setTimeout(()=>{T.delete(id);fn()},ms);T.add(id);return id};
export const clearFaces=()=>{T.forEach(clearTimeout);T.clear()};

/* daftar file tambalan wajah untuk preload */
export const faceFiles=()=>Object.entries(FACE).flatMap(([k,v])=>Object.keys(v).map(s=>`faces/${k}_${s}.png`));

export function sprite(k,cls=''){
  const [W,H]=dims(k),e=document.createElement('div');
  e.className='sp '+cls;e.dataset.k=k;e._k=k;e._f='idle';
  e.style.setProperty('--ar',`${W} / ${H}`);e.style.setProperty('--arn',W/H);e.style.setProperty('--dl',`-${(Math.random()*3).toFixed(2)}s`);
  const fs=FACE[k]||{};
  e.innerHTML=`<div class="bw"><img class="b" src="assets/chars/${BODY[k]||k}.png" alt="">${Object.entries(fs).map(([s,b])=>
    `<img class="fc" data-s="${s}" hidden alt="" src="assets/faces/${k}_${s}.png" style="left:${b[0]/W*100}%;top:${b[1]/H*100}%;width:${b[2]/W*100}%;height:${b[3]/H*100}%">`).join('')}</div>`;
  if(BODY[k])limbs(e);
  if(HUM.has(k))attach(e);
  return e;
}

/* ganti ekspresi: idle | blink | talk | hurt | guard | atk | cast | happy. Ekspresi yang tidak ada = idle. */
export function setFace(e,st='idle'){
  if(!e||!e._k)return;
  const ok=st!=='idle'&&FACE[e._k]&&FACE[e._k][st];
  e._f=ok?st:'idle';
  e.querySelectorAll('.fc').forEach(f=>{f.hidden=!(ok&&f.dataset.s===st)});
}
/* ekspresi sementara, lalu kembali ke idle (atau ke ekspresi dasar e._base) */
export function once(e,st,ms,back){
  if(!e)return;setFace(e,st);e._tok=(e._tok||0)+1;const t=e._tok;
  later(()=>{if(e._tok===t)setFace(e,back||'idle')},ms);
}
/* kedip acak selama sprite masih ada di halaman */
export function autoBlink(e){
  if(!e||!FACE[e._k]||!FACE[e._k].blink||reduce())return;
  let miss=0;
  const loop=()=>later(()=>{
    if(!e.isConnected){if(++miss>6)return}else miss=0;
    if(e.isConnected&&e._f==='idle'&&!e._busy){setFace(e,'blink');later(()=>{if(e._f==='blink')setFace(e,'idle')},120+Math.random()*60);
      if(Math.random()<.18)later(()=>{if(e._f==='idle'){setFace(e,'blink');later(()=>{if(e._f==='blink')setFace(e,'idle')},110)}},300)}
    loop();
  },1800+Math.random()*3400);
  loop();
}
/* mulut bergerak selama ms milidetik; emote = ekspresi awal singkat (marah, kaget, senang) */
export function talk(e,ms,emote){
  if(!e||reduce())return;
  e._busy=true;let on=false;const end=Date.now()+ms;
  const t0=emote&&FACE[e._k]&&FACE[e._k][emote]?emote:null;
  if(t0)setFace(e,t0);
  const step=()=>{
    if(!e.isConnected||Date.now()>end){e._busy=false;setFace(e,t0&&t0!=='atk'?t0:'idle');return}
    if(!(t0&&Date.now()<end-ms+520)){on=!on;setFace(e,on?'talk':(t0&&t0!=='atk'?t0:'idle'))}
    later(step,on?150:120);
  };
  later(step,t0?520:60);
}
/* ganti semua .spx (penampung) di dalam root dengan sprite sungguhan */
export function hydrate(root,skip=''){
  root.querySelectorAll('.spx'+(skip?`:not(${skip})`:'')).forEach(ph=>{
    const s=sprite(ph.dataset.k,[...ph.classList].filter(c=>c!=='spx').join(' ')+(ph.dataset.c?' '+ph.dataset.c:''));
    ph.replaceWith(s);autoBlink(s);
  });
}
