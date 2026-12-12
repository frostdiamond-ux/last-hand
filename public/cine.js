/* Efek sinematik cerita (v1.4).
   - lightSwordSvg: pedang cahaya kuning (siluet menghadap ke bawah), dipakai Divine Judgement dan luka cahaya Malzereth
   - grace: adegan penyerahan Rahmat (cahaya turun, lingkaran sihir, partikel)
   - dyingFx: tubuh Malzereth yang sekarat setelah terkena Divine Judgement (retak cahaya, pedang cahaya samar, serpihan emas)
   - objFx: benda yang disebut di percakapan tapi tidak ada di latar (surat, tas, kereta, jubah, lencana, ...) muncul sebagai gambar
   Semua elemen ditempel ke #app atau ke sprite, jadi hilang sendiri saat layar cerita berganti. */
import {FXP,shake} from './fx.js';
import {setFace} from './sprite.js';
import {sfx} from './audio.js';

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const run=(el,kf,o={})=>{
  if(!el||!el.isConnected||reduce())return Promise.resolve();
  try{const a=el.animate(kf,{easing:'ease-out',...o});return a.finished.then(()=>a,()=>a)}catch(e){return Promise.resolve()}
};
const wait=ms=>new Promise(r=>setTimeout(r,reduce()?0:ms));
const mkd=(cls,html='',css='')=>{const e=document.createElement('div');e.className=cls;if(html)e.innerHTML=html;if(css)e.style.cssText=css;return e};
const rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- pedang cahaya kuning ---------- */
export function lightSwordSvg(){
  return `<svg viewBox="0 0 120 640" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lsg" x1="0" x2="1"><stop offset="0" stop-color="#ffb81f"/><stop offset=".5" stop-color="#fff6c2"/><stop offset="1" stop-color="#ffb81f"/></linearGradient><filter id="lsb" x="-80%" y="-10%" width="260%" height="120%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<g filter="url(#lsb)" fill="#ffd45a" opacity=".9"><path d="M60 636L38 520V140h44v380z"/><rect x="6" y="104" width="108" height="40" rx="12"/></g>
<path d="M60 636L40 522V138h40v384z" fill="url(#lsg)"/><path d="M60 620L54 520V150h12v370z" fill="#fff"/>
<rect x="12" y="108" width="96" height="30" rx="10" fill="url(#lsg)"/><rect x="50" y="30" width="20" height="80" rx="6" fill="url(#lsg)"/><circle cx="60" cy="20" r="14" fill="url(#lsg)"/></svg>`;
}
export const lightSword=(h,css='')=>mkd('lsword',lightSwordSvg(),`height:${h}px;width:${h*.19}px;${css}`);

/* lingkaran sihir di kaki sprite */
function rune(sp,col){
  const b=sp&&sp.querySelector('.bw');if(!b)return null;
  const r=mkd('rune','<img src="assets/props/rune.png" alt="">');r.style.setProperty('--g',col);b.insertBefore(r,b.firstChild);
  run(r,[{opacity:0,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.3)'},{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'}],{duration:600,fill:'forwards'});
  run(r.firstChild,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2600,iterations:Infinity,easing:'linear'});
  return r;
}
function motes(x,y,w,{col='#ffe27a',n=26,dist=240,dur=1800,size=9,gap=70,down=false}={}){
  for(let i=0;i<n;i++){
    const e=mkd('cmote','',`left:${x+rnd(-w/2,w/2)}px;top:${y+rnd(-20,20)}px;width:${size*rnd(.6,1.3)}px;height:${size*rnd(.6,1.3)}px;background:${col};box-shadow:0 0 10px ${col}`);
    document.body.appendChild(e);
    run(e,[{transform:'translate(0,0) scale(1)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${rnd(-30,30)}px,${down?dist:-dist}px) scale(.2)`,opacity:0}],{duration:dur*rnd(.7,1.2),delay:i*gap,easing:'ease-out'}).then(()=>e.remove());
  }
}

/* ---------- penyerahan Rahmat ----------
   kind: 'hero' = Rahmat Pedang Cahaya (terang, penuh), 'mc' = tidak terbaca (redup, goyah) */
export async function grace(app,sp,kind){
  if(!sp)return;
  const hero=kind==='hero',col=hero?'#ffe27a':'#9fb4d8';
  const r=sp.getBoundingClientRect(),cx=r.left+r.width/2,bot=r.bottom,H=r.height,chest=r.top+H*.36;
  const dim=mkd('cdim');app.appendChild(dim);
  run(dim,[{opacity:0},{opacity:1}],{duration:700,fill:'forwards'});
  const ring=rune(sp,hero?'#ffd45a':'#8da4cc');
  await wait(450);
  if(!sp.isConnected)return;
  /* tiang cahaya dari langit-langit */
  const bw=r.width*(hero?.95:.3);
  const bm=mkd('gbeam','',`left:${cx-bw/2}px;width:${bw}px;height:${bot}px;--c:${col}`);
  app.appendChild(bm);
  if(hero){
    sfx('holy');
    run(bm,[{opacity:0,transform:'scaleX(.1)'},{opacity:1,transform:'scaleX(1)',offset:.2},{opacity:.85,offset:.7},{opacity:.5}],{duration:2600,fill:'forwards'});
    motes(cx,bot-H*.1,r.width*.9,{col:'#ffe9a0',n:34,dist:H*.9,dur:2200,gap:60});
    await wait(900);
    if(!sp.isConnected)return;
    /* pedang cahaya turun dan meresap ke dada */
    const ls=lightSword(H*.5,`left:${cx}px;top:${r.top-H*.5}px;opacity:0`);app.appendChild(ls);
    await run(ls,[{transform:'translate(-50%,0)',opacity:0},{transform:'translate(-50%,0)',opacity:1,offset:.2},{transform:`translate(-50%,${chest-r.top+H*.5-H*.08}px)`,opacity:1}],{duration:900,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'});
    sfx('nova');FXP.screen('#fff6c0',.75,800);FXP.glow(cx,chest,{col:'#fff2b0',size:r.width*2.2,dur:900});
    FXP.ring(cx,chest,{col:'#ffe27a',size:r.width*1.8,w:8,dur:800,from:.1});FXP.ring(cx,chest,{col:'#fff',size:r.width*1.1,w:5,dur:700,from:.1});
    FXP.burst(cx,chest,{n:22,col:'#fff0a0',dist:r.width*1.1,size:10});shake(10,420);
    setFace(sp,'happy');
    const b=sp.querySelector('.bw');
    run(b,[{filter:'brightness(1)'},{filter:'brightness(2.4) saturate(.6)',offset:.25},{filter:'brightness(1)'}],{duration:1100});
    run(ls,[{opacity:1},{opacity:0}],{duration:700,fill:'forwards'}).then(()=>ls.remove());
  }else{
    /* Rahmat tidak terbaca: cahaya tipis berkedip, lingkaran goyah, lalu padam */
    run(bm,[{opacity:0},{opacity:.7,offset:.12},{opacity:.1,offset:.22},{opacity:.6,offset:.34},{opacity:.05,offset:.48},{opacity:.4,offset:.6},{opacity:0,offset:.8},{opacity:0}],{duration:3000,fill:'forwards'});
    if(ring)run(ring,[{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'},{opacity:.9,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1.04)',offset:.2},{opacity:.7,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.96)',offset:.4},{opacity:.35,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.9)',offset:.8},{opacity:0.12,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.88)'}],{duration:3000,fill:'forwards'});
    motes(cx,r.top+H*.1,r.width*.5,{col:'#b9c6e0',n:9,dist:H*.5,dur:2200,gap:240,size:7,down:true});
    await wait(1700);
    if(!sp.isConnected)return;
    FXP.glow(cx,chest,{col:'#9fb4d8',size:r.width*1.1,dur:700,peak:.5});
    const b=sp.querySelector('.bw');
    run(b,[{filter:'brightness(1)'},{filter:'brightness(.7)'},{filter:'brightness(.85)'}],{duration:1500,fill:'forwards'});
  }
}

/* ---------- Malzereth sekarat setelah Divine Judgement ---------- */
const CRACKS=['M400 330L372 420L410 470L376 560L420 640L396 740','M400 360L450 430L430 500L480 560L458 650','M390 420L330 450L318 520L262 556','M410 440L478 420L520 470L560 460','M395 540L340 600L350 690L300 760','M415 560L470 620L452 700L500 780'];
export function dyingFx(sp){
  const b=sp&&sp.querySelector('.bw');if(!b||b.querySelector('.dyfx'))return;
  const parts=Array.from({length:14},(_,i)=>`<i class="dyp" style="left:${(20+Math.random()*60).toFixed(1)}%;top:${(25+Math.random()*60).toFixed(1)}%;--d:${(Math.random()*3).toFixed(2)}s;--s:${(2.4+Math.random()*2).toFixed(2)}s;--x:${((Math.random()-.5)*50).toFixed(0)}px"></i>`).join('');
  const d=mkd('dyfx',`<i class="dyg"></i><div class="dysw">${lightSwordSvg()}</div>
<svg class="dycr" viewBox="0 0 800 1120" aria-hidden="true">${CRACKS.map((p,i)=>`<path d="${p}" style="animation-delay:${(i*.35).toFixed(2)}s"/>`).join('')}</svg>${parts}`);
  b.appendChild(d);
  run(d,[{opacity:0},{opacity:1}],{duration:700,fill:'forwards'});
}

/* ---------- benda yang disebut di percakapan ---------- */
const INK='#241a48',ST_=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const SV=(vb,body,w)=>`<svg viewBox="${vb}" ${w?`style="width:${w}"`:''} aria-hidden="true">${body}</svg>`;
const bundle=c=>SV('0 0 120 120',`<path d="M60 12c-9 0-11 9-9 15C35 35 22 52 22 72c0 22 17 36 38 36s38-14 38-36c0-20-13-37-29-45 2-6 0-15-9-15z" fill="${c}" ${ST_}/><path d="M44 31c10 7 22 7 32 0" fill="none" ${ST_}/><path d="M60 32l-9 14 9-5 9 5z" fill="#a8803f" ${ST_}/><path d="M38 72c8 6 13 17 12 30M82 72c-8 6-13 17-12 30" fill="none" stroke="#7a5a2a" stroke-width="3"/>`);
const STAR='M60 30l7 20 21-2-16 14 8 20-20-10-20 10 8-20-16-14 21 2z';
/* v2.3 Chapter 3: gambar benda Hutan Kabut (dipakai objFx dan layar pilihan) */
const DCREST=()=>SV('0 0 120 120',`<path d="M22 12h76v48c0 28-22 42-38 50C44 102 22 88 22 60z" fill="#3a1a4a" ${ST_}/><path d="M30 20h60v40c0 22-17 33-30 40C47 93 30 82 30 60z" fill="none" stroke="#b45cff" stroke-width="3"/><path d="M60 30l16 26-16 34-16-34z" fill="#c03a5a" ${ST_}/><path d="M40 36l-12-18M80 36l12-18" stroke="#b45cff" stroke-width="5" stroke-linecap="round"/>`);
const MAPP=()=>SV('0 0 150 110',`<path d="M10 16l40-8 50 8 40-8v86l-40 8-50-8-40 8z" fill="#e9d6a6" ${ST_}/><path d="M50 8v86M100 16v86" stroke="#c9ad74" stroke-width="3"/><path d="M22 70q20-30 40-10t40-20" fill="none" stroke="#8a4a2a" stroke-width="4" stroke-dasharray="7 6"/><path d="M110 30l12 12M122 30l-12 12" stroke="#c0302a" stroke-width="5" stroke-linecap="round"/><path d="M18 30h20v14H18z" fill="#6a8a5a" opacity=".7"/><path d="M118 62l8 20h-16z" fill="#8a8a8a" ${ST_}/>`);
const MIST=()=>SV('0 0 120 120',`<ellipse cx="44" cy="54" rx="34" ry="18" fill="#e8eef4" ${ST_}/><ellipse cx="78" cy="70" rx="38" ry="18" fill="#d8e2ec" ${ST_}/><ellipse cx="50" cy="88" rx="30" ry="14" fill="#eef4f8" ${ST_}/><path d="M30 30q4-10 10 0M76 40q4-10 10 0" fill="none" stroke="#b45cff" stroke-width="4" stroke-linecap="round"/>`);
const OB=[
  {id:'note',re:/secarik kertas|\bsurat\b|\bkertas\b/i,html:t=>{const q=/["“]([^"”]+)["”]/.exec(t);return `<div class="ob-note"><p>${q?q[1]:''}</p></div>`}},
  {id:'food',re:/\broti\b|\bkeju\b|kain wol/i,html:()=>SV('0 0 260 110',`<ellipse cx="55" cy="62" rx="44" ry="26" fill="#d9a35a" ${ST_}/><path d="M34 50l10 20M54 46l10 22M74 50l9 18" stroke="#9a6a2c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M110 78l54-8-8-30z" fill="#f2d04a" ${ST_}/><circle cx="140" cy="64" r="4" fill="#c9a020"/><circle cx="152" cy="52" r="3" fill="#c9a020"/><rect x="180" y="40" width="68" height="44" rx="8" fill="#efe6d2" ${ST_}/><path d="M184 54h60M184 66h60" stroke="#c9bb9c" stroke-width="3"/>`)},
  {id:'bundle',re:/bungkusan|\btas\b/i,html:()=>bundle('#c9a36b')},
  {id:'sack',re:/karung/i,html:()=>bundle('#b99455')},
  {id:'cart',re:/\bkereta\b/i,html:t=>SV('0 0 220 120',`<path d="M34 34h112l-8-20H44z" fill="#1b2862" ${ST_}/><rect x="30" y="34" width="120" height="54" rx="8" fill="#2a3a7a" ${ST_}/><rect x="48" y="44" width="30" height="24" rx="4" fill="#9fd0ff" ${ST_}/><path d="${STAR}" transform="translate(52 -3) scale(.55)" fill="#e8c05a" ${ST_}/><path d="M150 70h50" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="96" r="18" fill="#7a5a30" ${ST_}/><circle cx="62" cy="96" r="5" fill="#e8c05a"/><circle cx="128" cy="96" r="18" fill="#7a5a30" ${ST_}/><circle cx="128" cy="96" r="5" fill="#e8c05a"/>`),go:t=>/melaju|meninggalkan/i.test(t)},
  {id:'cloak',re:/jubah/i,html:()=>SV('0 0 120 120',`<path d="M38 14c8 8 36 8 44 0l26 96H12z" fill="#f2eefa" ${ST_}/><path d="M30 106h60" stroke="#e8c05a" stroke-width="6" stroke-linecap="round"/><path d="M38 14c8 8 36 8 44 0" fill="none" stroke="#e8c05a" stroke-width="6"/><path d="${STAR}" transform="translate(0 20)" fill="#e8c05a" ${ST_}/>`)},
  {id:'badge',re:/lencana/i,html:()=>SV('0 0 120 120',`<g stroke="${INK}" stroke-width="3" fill="#f0c860">${Array.from({length:12},(_,i)=>`<path d="M60 6l7 22h-14z" transform="rotate(${i*30} 60 60)"/>`).join('')}</g><circle cx="60" cy="60" r="30" fill="#f6d878" ${ST_}/><path d="M60 30l7 40h-14z" fill="#fff" ${ST_}/><rect x="46" y="64" width="28" height="7" rx="3" fill="#e8c05a" ${ST_}/><rect x="56" y="70" width="8" height="16" rx="3" fill="#7a5a30" ${ST_}/>`)},
  {id:'dcrest',re:/lambang (lama )?pasukan|lambang Malzereth|lambang Raja Iblis|lambang lama/i,html:DCREST},
  {id:'map',re:/\bpeta\b/i,html:MAPP},
  {id:'bow',re:/\bbusur(nya)?\b/i,html:()=>'<img src="assets/props/bow.png" alt="">'},
  {id:'arrow',re:/anak panah/i,html:()=>'<img src="assets/props/arrow.png" alt="">'},
  {id:'horse',re:/\bkuda\b/i,html:()=>SV('0 0 140 120',`<path d="M24 60q6-20 40-20h30l14-22 10 4-4 16 10 20-10 6-10-8-6 12v30h-10l-2-26H52l-4 26H38l-2-28q-12-4-12-10z" fill="#9a6a3a" ${ST_}/><path d="M104 18q-12 6-16 22" fill="none" stroke="#4a2a14" stroke-width="7" stroke-linecap="round"/><path d="M24 60q-14 10-12 30" fill="none" stroke="#4a2a14" stroke-width="7" stroke-linecap="round"/><circle cx="110" cy="30" r="3" fill="${INK}"/>`)},
  {id:'torch',re:/\bobor\b/i,html:()=>SV('0 0 80 130',`<path d="M34 54h12l-2 70h-8z" fill="#7a5230" ${ST_}/><path d="M28 50h24v10H28z" fill="#4e331f" ${ST_}/><path d="M40 6c14 14 20 26 12 40H28c-8-14-2-26 12-40z" fill="#ff8a2a" ${ST_}/><path d="M40 20c6 8 8 16 4 24h-8c-4-8-2-16 4-24z" fill="#ffe07a"/>`)},
  {id:'trap',re:/\bjerat\b/i,html:()=>SV('0 0 120 120',`<path d="M60 8v40" stroke="#8a6a3a" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="74" rx="40" ry="26" fill="none" stroke="#a8803f" stroke-width="7"/><ellipse cx="60" cy="74" rx="40" ry="26" fill="none" stroke="${INK}" stroke-width="2"/><path d="M52 44l8 8 8-8" fill="none" stroke="#8a6a3a" stroke-width="6"/><path d="M96 92l12 16" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/>`)},
  {id:'armor',re:/\bzirah(nya)?\b/i,html:()=>SV('0 0 120 120',`<path d="M30 20h60l16 20-10 14v56H24V54L14 40z" fill="#3a3a52" ${ST_}/><path d="M42 30h36l-4 40H46z" fill="#4a4a66" ${ST_}/><path d="M60 40l9 14-9 18-9-18z" fill="#c03a5a" ${ST_}/><path d="M30 84h60M30 98h60" stroke="#24243a" stroke-width="4"/><path d="M50 106q10 10 20 0" fill="none" stroke="#b45cff" stroke-width="3" opacity=".8"/>`)},
  {id:'compass',re:/kompas/i,html:()=>SV('0 0 120 120',`<circle cx="60" cy="62" r="44" fill="#c9a04a" ${ST_}/><circle cx="60" cy="62" r="34" fill="#f4ecd8" ${ST_}/><path d="M60 34l8 28-8 28-8-28z" fill="#c0302a" ${ST_}/><path d="M60 62l8 0-8 28-8-28z" fill="#e8e8f0"/><circle cx="60" cy="62" r="5" fill="${INK}"/><rect x="52" y="10" width="16" height="10" rx="3" fill="#c9a04a" ${ST_}/>`)},
  {id:'feather',re:/\bbulu\b/i,html:()=>SV('0 0 120 120',`<path d="M30 104C40 60 70 24 104 14 100 50 76 86 30 104z" fill="#9a94ae" ${ST_}/><path d="M30 104L96 24" stroke="#46425a" stroke-width="4"/><path d="M56 70l-14-4M70 54l-14-6M82 40l-12-6M60 76l8 10M74 60l10 8" stroke="#6e6a7e" stroke-width="3"/>`)},
  {id:'door',re:/menutup pintu|membuka semuanya/i,html:()=>SV('0 0 120 130',`<path d="M20 124V50Q20 10 60 10t40 40v74z" fill="#6a7a6a" ${ST_}/><path d="M34 124V56q0-28 26-28t26 28v68z" fill="#2a3a30" ${ST_}/><path d="M60 28v96" stroke="#1a241e" stroke-width="4"/><circle cx="52" cy="80" r="4" fill="#e8c05a"/><circle cx="68" cy="80" r="4" fill="#e8c05a"/><path d="M60 50l8 12-8 12-8-12z" fill="#a8ff8a" ${ST_}/>`)},
  {id:'crest',re:/lambang/i,html:()=>SV('0 0 120 120',`<path d="M22 12h76v48c0 28-22 42-38 50C44 102 22 88 22 60z" fill="#233a7a" ${ST_}/><path d="M30 20h60v40c0 22-17 33-30 40C47 93 30 82 30 60z" fill="none" stroke="#e8c05a" stroke-width="3"/><path d="${STAR}" fill="#e8c05a" ${ST_}/>`)},
  {id:'ring',re:/cincin/i,html:()=>SV('0 0 120 120',`<circle cx="60" cy="68" r="32" fill="none" stroke="${INK}" stroke-width="18"/><circle cx="60" cy="68" r="32" fill="none" stroke="#e8c05a" stroke-width="11"/><path d="M60 14l16 18-16 18-16-18z" fill="#5aa0ff" ${ST_}/><path d="M60 20l8 12-8 4z" fill="#cfe6ff"/>`)},
  {id:'tablet',re:/prasasti|\bukiran\b|\brelief\b/i,html:()=>SV('0 0 120 130',`<path d="M26 124V30Q26 10 60 10t34 20v94z" fill="#7a8494" ${ST_}/><circle cx="60" cy="58" r="22" fill="none" stroke="#6ae8d0" stroke-width="4"/><path d="M60 40l10 18-10 18-10-18z" fill="none" stroke="#6ae8d0" stroke-width="3"/><path d="M40 98h40M44 108h32" stroke="#6ae8d0" stroke-width="4" stroke-linecap="round"/>`)},
  {id:'lantern',re:/\blentera\b/i,html:()=>SV('0 0 100 130',`<path d="M50 4v18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M28 30h44l-6-12H34z" fill="#4a4a58" ${ST_}/><path d="M30 30h40l4 70H26z" fill="#ffd36b" ${ST_}/><path d="M50 44c14 14 16 30 8 40H42c-8-10-6-26 8-40z" fill="#ff8a2a" ${ST_}/><path d="M24 100h52v10H24z" fill="#4a4a58" ${ST_}/>`)},
  {id:'crystal',re:/kristal/i,html:()=>SV('0 0 120 130',`<path d="M40 122L24 70l22-46 12 98z" fill="#8a7af8" ${ST_}/><path d="M56 122L50 18l30 46 18 58z" fill="#bfb8ff" ${ST_}/><path d="M78 122l12-34 18 34z" fill="#7a6af0" ${ST_}/>`)},
  {id:'mirror',re:/\bcermin\b|pantulan/i,html:()=>SV('0 0 100 130',`<path d="M16 124V44Q16 8 50 8t34 36v80z" fill="#c9a04a" ${ST_}/><path d="M26 118V46Q26 18 50 18t24 28v72z" fill="#0e1a30" ${ST_}/><path d="M50 18L42 56l16 22-10 40" fill="none" stroke="#bfe0ff" stroke-width="3"/>`)},
  {id:'book',re:/\bkitab\b|\bbuku\b|buku catatan/i,html:()=>SV('0 0 120 100',`<path d="M10 18h46v70H10z" fill="#efe4cf" ${ST_}/><path d="M64 18h46v70H64z" fill="#efe4cf" ${ST_}/><path d="M56 18v70M64 18v70" stroke="#6a2a4a" stroke-width="6"/><path d="M18 34h30M18 46h26M72 34h30M72 46h24" stroke="#8a7650" stroke-width="3"/>`)},
  {id:'sigil',re:/simbol kuno/i,html:()=>'<img class="ob-sig" src="assets/props/rune.png" alt="">'},
  // v2.8.1 Chapter 5: benda yang disebut di benteng
  {id:'banner',re:/\bpanji\b/i,html:()=>SV('0 0 100 130',`<path d="M16 8h68v8H16z" fill="#6a4a2a" ${ST_}/><path d="M22 16h56v84l-28-22-28 22z" fill="#2e4a8a" ${ST_}/><circle cx="50" cy="46" r="13" fill="#e8c25a" ${ST_}/><path d="M50 36v20M40 46h20" stroke="#a8842a" stroke-width="4" stroke-linecap="round"/>`)},
  {id:'spear',re:/\btombak(nya)?\b|bertombak/i,html:()=>SV('0 0 60 150',`<path d="M30 6l12 30H18z" fill="#d8dce6" ${ST_}/><path d="M30 36v108" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M30 36v108" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M20 40h20" stroke="#e8c25a" stroke-width="6" stroke-linecap="round"/>`)},
  {id:'mace',re:/\bgada\b/i,html:()=>SV('0 0 80 150',`<path d="M40 52v94" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M40 52v94" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="34" r="26" fill="#e8c25a" ${ST_}/><circle cx="40" cy="34" r="12" fill="#fff6d0" ${ST_}/><path d="M40 4v8M40 56v8M10 34h8M62 34h8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`)},
  {id:'sword',re:/\bpedang(nya)?\b/i,html:()=>SV('0 0 70 150',`<path d="M35 4l11 20v70H24V24z" fill="#d8dce6" ${ST_}/><path d="M35 14v76" stroke="#fff" stroke-width="3"/><path d="M12 94h46v12H12z" fill="#e8c25a" ${ST_}/><path d="M30 106h10v28H30z" fill="#6a4a2a" ${ST_}/><circle cx="35" cy="140" r="7" fill="#e8c25a" ${ST_}/>`)},
  {id:'thread',re:/\bbenang(-benang)?\b/i,html:()=>SV('0 0 140 130',`<g fill="none" stroke-linecap="round"><path d="M20 4C26 40 16 70 34 124" stroke="#a8842a" stroke-width="8"/><path d="M50 4C58 40 46 76 62 124" stroke="#a8842a" stroke-width="8"/><path d="M80 4C86 38 76 80 92 124" stroke="#a8842a" stroke-width="8"/><path d="M110 4C114 44 104 70 120 124" stroke="#a8842a" stroke-width="8"/><path d="M20 4C26 40 16 70 34 124" stroke="#ffe08a" stroke-width="4"/><path d="M50 4C58 40 46 76 62 124" stroke="#ffe08a" stroke-width="4"/><path d="M80 4C86 38 76 80 92 124" stroke="#ffe08a" stroke-width="4"/><path d="M110 4C114 44 104 70 120 124" stroke="#ffe08a" stroke-width="4"/></g><circle cx="34" cy="124" r="5" fill="#fff6d0"/><circle cx="62" cy="124" r="5" fill="#fff6d0"/><circle cx="92" cy="124" r="5" fill="#fff6d0"/><circle cx="120" cy="124" r="5" fill="#fff6d0"/>`)},
  {id:'bell',re:/\blonceng\b/i,html:()=>SV('0 0 110 120',`<path d="M55 6v12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M26 92c6-6 8-18 8-34 0-16 8-30 21-30s21 14 21 30c0 16 2 28 8 34z" fill="#c9a04a" ${ST_}/><path d="M18 92h74v10H18z" fill="#e8c25a" ${ST_}/><circle cx="55" cy="108" r="8" fill="#7a5a22" ${ST_}/><path d="M42 50c2-10 8-16 14-18" stroke="#fff6d0" stroke-width="4" stroke-linecap="round" fill="none"/>`)},
  {id:'scroll',re:/gulungan/i,html:()=>SV('0 0 130 100',`<path d="M24 18h86v64H24z" fill="#efe4cf" ${ST_}/><ellipse cx="24" cy="50" rx="12" ry="32" fill="#d8c8a0" ${ST_}/><ellipse cx="110" cy="50" rx="12" ry="32" fill="#d8c8a0" ${ST_}/><path d="M42 34h56M42 48h50M42 62h56" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="68" r="8" fill="#cc4040" ${ST_}/>`)},
  {id:'gate',re:/gerbang benteng|daun gerbang|gerbang selatan|gerbang utama|menutup gerbang/i,html:()=>SV('0 0 140 130',`<path d="M10 124V40h28v84zM102 124V40h28v84z" fill="#6a6a84" ${ST_}/><path d="M10 40h28v-10H10zM102 40h28v-10h-28z" fill="#8a8aa4" ${ST_}/><path d="M34 124V48Q34 12 70 12t36 36v76z" fill="#7a5a3a" ${ST_}/><path d="M70 12v112M34 70h72M34 98h72" stroke="#4a3220" stroke-width="5"/><path d="M52 44l16 28-10 22" stroke="${INK}" stroke-width="3" fill="none"/>`)},
  {id:'helm',re:/\bhelm\b/i,html:()=>SV('0 0 120 120',`<path d="M24 98V54Q24 14 60 14t36 40v44z" fill="#9aa6b8" ${ST_}/><path d="M38 52h44v18H38z" fill="#1a1a30" ${ST_}/><path d="M60 14v38M24 98h72" stroke="#5c6678" stroke-width="5"/><path d="M60 6l8 14H52z" fill="#e8c25a" ${ST_}/>`)},
  {id:'puppet',re:/\bboneka\b/i,html:()=>SV('0 0 120 140',`<path d="M60 0v22M30 0l14 40M90 0L76 40" stroke="#e8c25a" stroke-width="3" fill="none"/><circle cx="60" cy="38" r="17" fill="#b8814a" ${ST_}/><circle cx="53" cy="36" r="4" fill="#fff"/><circle cx="67" cy="36" r="4" fill="#fff"/><path d="M44 58h32l-4 40H48z" fill="#d9a86a" ${ST_}/><path d="M44 62l-18 26M76 62l18-20" stroke="#b8814a" stroke-width="10" stroke-linecap="round"/><path d="M52 98l-4 32M68 98l4 32" stroke="#b8814a" stroke-width="10" stroke-linecap="round"/>`)},
  {id:'boulder',re:/bongkahan batu|batu bongkah|melontarkan/i,html:()=>SV('0 0 120 110',`<path d="M16 86L10 52l26-34 40-8 30 26 6 38-22 28-46 4z" fill="#8a8a92" ${ST_}/><path d="M36 18l8 30-26 4M44 48l28 6 30-22M72 54l-8 36" stroke="${INK}" stroke-width="3" fill="none"/><path d="M56 32l10 12M40 64l14 4" stroke="#6ae8d0" stroke-width="4" stroke-linecap="round"/>`)},
  {id:'fire',re:/kembang api/i,fx:'fire'}
];

/* ---------- benda di layar pilihan (v2.2.1): gambar sesuai teks pilihan ---------- */
const GOLD='#e8c05a';
const CO={
  sack:()=>bundle('#b99455'),
  coin:()=>SV('0 0 120 120',`<ellipse cx="60" cy="88" rx="40" ry="14" fill="#c9a020" ${ST_}/><ellipse cx="60" cy="76" rx="40" ry="14" fill="#f2d04a" ${ST_}/><ellipse cx="60" cy="62" rx="40" ry="14" fill="#c9a020" ${ST_}/><ellipse cx="60" cy="50" rx="40" ry="14" fill="#f6d878" ${ST_}/><ellipse cx="60" cy="50" rx="22" ry="7" fill="none" stroke="#a8802f" stroke-width="3"/>`),
  bread:()=>SV('0 0 120 120',`<ellipse cx="60" cy="68" rx="48" ry="30" fill="#d9a35a" ${ST_}/><path d="M36 54l12 24M60 48l12 26M84 54l10 22" stroke="#9a6a2c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 40q20-14 40 0" fill="none" stroke="#f2d04a" stroke-width="4" opacity=".0"/>`),
  crest:()=>SV('0 0 120 120',`<path d="M22 12h76v48c0 28-22 42-38 50C44 102 22 88 22 60z" fill="#233a7a" ${ST_}/><path d="M30 20h60v40c0 22-17 33-30 40C47 93 30 82 30 60z" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="${STAR}" fill="${GOLD}" ${ST_}/>`),
  wave:()=>SV('0 0 120 120',`<circle cx="60" cy="62" r="46" fill="#2f78b8" ${ST_}/><path d="M22 54q9-10 19 0t19 0t19 0t19 0M26 72q9-10 18 0t18 0t18 0t16 0" fill="none" stroke="#bfe8ff" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="92" rx="18" ry="5" fill="none" stroke="#bfe8ff" stroke-width="3" opacity=".7"/>`),
  cup:()=>SV('0 0 120 120',`<path d="M26 40h52l-6 54q-1 10-12 10H44q-11 0-12-10z" fill="#e9dcc4" ${ST_}/><path d="M78 52h8q14 0 14 14t-14 14h-10" fill="none" ${ST_} stroke-width="6"/><path d="M31 54h42l-2 22H33z" fill="#5ab4e8" opacity=".95"/><path d="M40 28q-6-10 2-16M58 30q-6-12 2-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`),
  swords:()=>SV('0 0 120 120',`<g ${ST_}><path d="M20 14l10-6 52 62-10 10z" fill="#d6dcf0"/><path d="M100 14l-10-6-52 62 10 10z" fill="#c4cce8"/><rect x="26" y="70" width="34" height="9" rx="4" transform="rotate(48 43 74)" fill="${GOLD}"/><rect x="60" y="70" width="34" height="9" rx="4" transform="rotate(-48 77 74)" fill="${GOLD}"/><circle cx="30" cy="104" r="7" fill="${GOLD}"/><circle cx="90" cy="104" r="7" fill="${GOLD}"/></g>`),
  bow:()=>'<img src="assets/props/bow.png" alt="">',
  dcrest:DCREST,map:MAPP,mist:MIST,
  ruin:()=>SV('0 0 120 120',`<path d="M18 104V54h84v50z" fill="#c9a572" ${ST_}/><path d="M10 56L60 14l50 42-24 -4-12 14-14-16-16 12z" fill="#8a4a34" ${ST_}/><rect x="48" y="72" width="24" height="32" rx="3" fill="#4a2f1a" ${ST_}/><path d="M26 66l8 12M94 70l-6 14" stroke="${INK}" stroke-width="3"/>`),
  crown:()=>SV('0 0 120 120',`<path d="M16 92V36l26 26 18-34 18 34 26-26v56z" fill="#7a2a9a" ${ST_}/><path d="M16 92h88v10H16z" fill="${GOLD}" ${ST_}/><path d="M62 52l-6 16 8 8-6 14" fill="none" stroke="#f4e8ff" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="86" r="5" fill="#ff5a7a"/>`),
  tablet:()=>OB.find(o=>o.id==='tablet').html(),crystal:()=>OB.find(o=>o.id==='crystal').html(),mirror:()=>OB.find(o=>o.id==='mirror').html(),book:()=>OB.find(o=>o.id==='book').html(),lantern:()=>OB.find(o=>o.id==='lantern').html(),
  qmark:()=>SV('0 0 120 120',`<path d="M20 16h80v88H20z" fill="#f0e0b4" ${ST_}/><path d="M46 46q0-16 14-16t14 14q0 10-12 16-4 2-4 10" fill="none" stroke="#4a3320" stroke-width="9" stroke-linecap="round"/><circle cx="58" cy="90" r="6" fill="#4a3320"/>`)
};
export const chObj=(id,sm)=>CO[id]?`<div class="cho cho-${id}${sm?' sm':''}">${CO[id]()}</div>`:'';
function fireworks(app){
  const cols=['#ff7a9a','#ffd45a','#7ad0ff','#b69cff','#8dff9a'];
  for(let k=0;k<7;k++)setTimeout(()=>{
    if(!app.isConnected)return;
    const x=innerWidth*rnd(.15,.85),y=innerHeight*rnd(.12,.45),c=cols[k%cols.length];
    FXP.burst(x,y,{n:30,col:c,dist:rnd(90,150),size:7,dur:1100});FXP.glow(x,y,{col:c,size:200,dur:700,peak:.5});
    if(k%2===0)sfx('nova');
  },reduce()?0:k*520);
}
/* mem = {id: nomor langkah terakhir benda itu ditampilkan}; i = nomor langkah sekarang. Benda yang sama tidak diulang dalam 6 langkah. */
export function objFx(app,text,mem,i){
  if(!text||!app)return;
  const hit=OB.filter(o=>o.re.test(text)&&i-(mem[o.id]==null?-99:mem[o.id])>5);
  // 'bundle' dan 'sack' tidak tampil bersamaan; 'food' menggantikan 'bundle' bila disebut dalam kalimat yang sama
  const use=hit.filter(o=>!(o.id==='bundle'&&hit.some(x=>x.id==='food'||x.id==='note'))&&!(o.id==='crest'&&OB.find(x=>x.id==='dcrest').re.test(text))).slice(0,2);   // v2.3: lambang pasukan Malzereth menggantikan lambang Aldervane
  if(!use.length)return;
  use.forEach(o=>mem[o.id]=i);
  const fx=use.find(o=>o.fx==='fire');if(fx)fireworks(app);
  const items=use.filter(o=>o.html);if(!items.length)return;
  const w=mkd('objfx');
  items.forEach(o=>{const c=mkd('ob ob-'+o.id,o.html(text));if(o.go&&o.go(text))c.classList.add('go');w.appendChild(c)});
  app.appendChild(w);
  /* letakkan tepat di atas kotak teks supaya tidak tertutup */
  try{const sb=app.querySelector('.story'),ar=app.getBoundingClientRect(),top=sb?sb.getBoundingClientRect().top-ar.top:ar.height*.7;w.style.top='auto';w.style.bottom=Math.max(4,ar.height-top+8)+'px';w.style.setProperty('--oh',Math.max(56,Math.min(190,top-24))+'px')}catch(e){}
  run(w,[{opacity:0,transform:'translate(-50%,16px) scale(.6)'},{opacity:1,transform:'translate(-50%,0) scale(1.08)',offset:.6},{opacity:1,transform:'translate(-50%,0) scale(1)'}],{duration:520,fill:'forwards'});
}
