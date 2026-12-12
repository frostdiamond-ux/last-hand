/* Aksi karakter saat dialog: prop (pedang, busur, tongkat, perisai), gerak badan, lingkaran sihir di kaki,
   gelembung emosi. Aksi dipilih dari tag di data cerita (elemen ke-4) atau otomatis dari teks dan ekspresi.
   Semua elemen ditempel pada sprite (.bw) atau lapisan sementara, jadi hilang sendiri saat layar cerita berganti. */
import {kick,holdProp} from './rig.js';
import {setFace,once} from './sprite.js';
import {sfx} from './audio.js';

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,reduce()?0:ms));
const run=(el,kf,o={})=>{
  if(!el||!el.isConnected||reduce())return Promise.resolve();
  try{const a=el.animate(kf,{easing:'ease-out',...o});return a.finished.then(()=>a,()=>a)}catch(e){return Promise.resolve()}
};
const bw=sp=>sp&&sp.querySelector('.bw');
const tf=(rot,sc=1,x='-50%',y='0px')=>`translate(${x},${y}) rotate(${rot}deg) scale(${sc})`;
const COL={sword:'#ffffff',bow:'#ffe6a0',wand:'#c9a0ff',shield:'#9fd0ff'};

function prop(sp,name,css,src){
  const b=bw(sp);if(!b)return null;
  const im=document.createElement('img');im.className='wp '+name;im.alt='';im.src=`assets/props/${src||name}.png`;
  im.style.cssText=css+`;--g:${COL[name]||'#fff'}`;b.appendChild(im);holdProp(sp,im,name);return im;
}
const get=(sp,n)=>sp.querySelector('.wp.'+n);
const sword=(sp,rot=-18)=>{let p=get(sp,'sword');if(!p){p=prop(sp,'sword','left:76%;bottom:36%');}p.style.transform=tf(rot);return p};
const bow=(sp,drawn)=>{let p=get(sp,'bow');if(!p){p=prop(sp,'bow','left:90%;top:50%','bow');}p.src=`assets/props/${drawn?'bowdraw':'bow'}.png`;p.style.transform='translate(-93.5%,-50%) scale(1)';return p};
const wand=(sp,rot=-8)=>{let p=get(sp,'wand');if(!p){p=prop(sp,'wand','left:78%;bottom:30%');}p.style.transform=tf(rot);return p};
const shield=sp=>{let p=get(sp,'shield');if(!p){p=prop(sp,'shield','left:80%;bottom:26%');}p.style.transform='translateX(-50%) scale(1)';return p};

/* lingkaran sihir tepat di bawah telapak kaki (pusat lingkaran = garis kaki) */
function rune(sp,col){
  const b=bw(sp);if(!b||b.querySelector('.rune'))return;
  const r=document.createElement('div');r.className='rune';r.style.setProperty('--g',col||'#c9a0ff');r.innerHTML='<img src="assets/props/rune.png" alt="">';
  b.insertBefore(r,b.firstChild);
  run(r,[{opacity:0,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(.4)'},{opacity:1,transform:'translate(-50%,50%) perspective(420px) rotateX(68deg) scale(1)'}],{duration:300,fill:'forwards'});
  run(r.firstChild,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2600,iterations:Infinity,easing:'linear'});
}
function orb(sp,size){
  const b=bw(sp);if(!b)return;let o=b.querySelector('.orb');
  if(!size){if(o)o.remove();return}
  if(!o){o=document.createElement('i');o.className='orb';b.appendChild(o)}
  o.style.setProperty('--s',size==='big'?'62%':'20%');
}
function arc(sp,flip){
  const b=bw(sp);if(!b)return;const a=document.createElement('i');a.className='arc';a.style.cssText=flip?'left:6%;transform:scaleX(-1)':'';b.appendChild(a);
  run(a,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)',offset:.4},{opacity:0,clipPath:'inset(0 0 0 0)'}],{duration:340}).then(()=>a.remove());
}
function sparks(sp,n=8,col='#d8b8ff'){
  const r=sp.getBoundingClientRect();if(!r.width)return;
  for(let i=0;i<n;i++){
    const e=document.createElement('i');e.className='spk';e.style.cssText=`left:${r.left+r.width*(.62+Math.random()*.3)}px;top:${r.top+r.height*(.45+Math.random()*.2)}px;background:${col};box-shadow:0 0 8px ${col}`;
    document.body.appendChild(e);
    run(e,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(Math.random()-.5)*90}px,${-30-Math.random()*80}px) scale(.2)`,opacity:0}],{duration:700+Math.random()*400}).then(()=>e.remove());
  }
}
function chant(sp,words,col='#d8b8ff'){
  const r=sp.getBoundingClientRect();
  words.forEach((w,i)=>{const e=document.createElement('div');e.className='mtr';e.textContent=w;e.style.cssText=`left:${r.left+r.width*.5+(i%2?24:-24)}px;top:${r.top+r.height*.1-i*16}px;--g:${col}`;document.body.appendChild(e);
    run(e,[{transform:'translate(-50%,10px)',opacity:0},{transform:'translate(-50%,-6px)',opacity:1,offset:.3},{transform:'translate(-50%,-34px)',opacity:0}],{duration:1000,delay:i*260,fill:'both'}).then(()=>e.remove())});
}
const BUB={ex:'❗',q:'❓',dots:'…',anger:'💢',sweat:'💧',spark:'✨',heart:'💗',think:'💭'};
function bubble(sp,k){
  const r=sp.getBoundingClientRect();if(!r.width||!BUB[k])return;
  const e=document.createElement('div');e.className='bub';e.textContent=BUB[k];
  e.style.cssText=`left:${r.left+r.width*.66}px;top:${r.top+r.height*.04}px`;document.body.appendChild(e);
  run(e,[{transform:'translate(-50%,8px) scale(.3)',opacity:0},{transform:'translate(-50%,-6px) scale(1.2)',opacity:1,offset:.25},{transform:'translate(-50%,-10px) scale(1)',opacity:1,offset:.75},{transform:'translate(-50%,-26px) scale(.9)',opacity:0}],{duration:1500,fill:'both'}).then(()=>e.remove());
}
/* gerak badan (di elemen sprite luar, jadi tidak bentrok dengan napas idle di .bw) */
const dirOf=sp=>sp.classList.contains('r')?-1:1;
const BODY={
  nod:sp=>run(sp,[{transform:'none'},{transform:'translateY(6px) rotate(1.5deg)',offset:.3},{transform:'none',offset:.55},{transform:'translateY(5px)',offset:.75},{transform:'none'}],{duration:620}),
  shake:sp=>run(sp,[{transform:'none'},{transform:'translateX(-9px) rotate(-2deg)'},{transform:'translateX(9px) rotate(2deg)'},{transform:'translateX(-6px)'},{transform:'none'}],{duration:560}),
  hop:sp=>kick(sp,'cheer')||run(sp,[{transform:'none'},{transform:'translateY(-26px)',offset:.25},{transform:'none',offset:.5},{transform:'translateY(-16px)',offset:.75},{transform:'none'}],{duration:760}),
  lunge:sp=>run(sp,[{transform:'none'},{transform:`translateX(${-dirOf(sp)*10}px) scale(1.02,.96)`,offset:.25},{transform:`translateX(${dirOf(sp)*34}px) scale(1.05)`,offset:.55},{transform:'none'}],{duration:620,easing:'cubic-bezier(.3,.7,.3,1)'}),
  flinch:sp=>kick(sp,'hurt')||run(sp,[{transform:'none'},{transform:`translateX(${-dirOf(sp)*22}px) rotate(${-dirOf(sp)*4}deg)`,offset:.25},{transform:`translateX(${-dirOf(sp)*10}px)`,offset:.6},{transform:'none'}],{duration:620}),
  brace:sp=>run(sp,[{transform:'none'},{transform:'scale(1.04,.94)',offset:.3},{transform:'scale(1.03,.95)',offset:.8},{transform:'none'}],{duration:700}),
  bow:sp=>run(sp,[{transform:'none'},{transform:'translateY(14px) rotate(4deg)',offset:.4},{transform:'translateY(14px) rotate(4deg)',offset:.7},{transform:'none'}],{duration:900}),
  step:sp=>run(sp,[{transform:'none'},{transform:`translateX(${dirOf(sp)*26}px)`,offset:.5},{transform:'none'}],{duration:700}),
  slump:sp=>run(sp,[{transform:'none'},{transform:'translateY(10px) scale(1,.97)',offset:.5},{transform:'translateY(6px)'}],{duration:900,fill:'forwards'})
};
const body=(sp,n)=>(BODY[n]||BODY.nod)(sp);

/* ---- aksi bernama ---- */
async function swing(sp,key){
  const s=sword(sp,-30);sfx('whoosh');body(sp,'lunge');kick(sp,'windup');setTimeout(()=>kick(sp,'swing'),140);
  const d=sp.classList.contains('r');
  await run(s,[{transform:tf(-30)},{transform:tf(-95),offset:.25},{transform:tf(78),offset:.6},{transform:tf(55)}],{duration:560,fill:'forwards'});
  arc(sp,d);s.style.transform=tf(55);await wait(260);if(s.isConnected)s.style.transform=tf(-18);
}
async function holdUp(sp){
  kick(sp,'windup');const s=sword(sp,-18);await run(s,[{transform:tf(-18)},{transform:tf(-50,1.1),offset:.4},{transform:tf(-12)}],{duration:700,fill:'forwards'});s.style.transform=tf(-12);
}
async function aim(sp){kick(sp,'draw');const b=bow(sp,true);await run(b,[{transform:'translate(-93.5%,-50%) scale(.8)'},{transform:'translate(-93.5%,-50%) scale(1)'}],{duration:260,fill:'forwards'});body(sp,'lean')}
async function shoot(sp,app){
  const b=bow(sp,true);sfx('draw');await wait(520);if(!sp.isConnected)return;
  b.src='assets/props/bow.png';sfx('arrow');kick(sp,'shoot');
  run(b,[{transform:'translate(-93.5%,-50%) scale(1)'},{transform:'translate(-90%,-50%) scale(1.05)',offset:.3},{transform:'translate(-93.5%,-50%) scale(1)'}],{duration:220});
  const tg=app.querySelector('.tgt'),r=b.getBoundingClientRect();
  if(!tg){return}
  const t=tg.getBoundingClientRect(),sx=r.left+r.width*.9,sy=r.top+r.height*.5,tx=t.left+t.width*.5,ty=t.top+t.height*.3;
  const a=document.createElement('img');a.className='arw';a.src='assets/props/arrow.png';a.alt='';
  const ang=Math.atan2(ty-sy,tx-sx)*180/Math.PI;
  a.style.cssText=`left:${sx}px;top:${sy}px;transform-origin:0 50%;transform:rotate(${ang}deg)`;document.body.appendChild(a);
  await run(a,[{transform:`translate(0,0) rotate(${ang}deg)`},{transform:`translate(${tx-sx}px,${ty-sy}px) rotate(${ang}deg)`}],{duration:380,easing:'cubic-bezier(.4,0,.9,.7)',fill:'forwards'});
  a.remove();if(!tg.isConnected)return;
  const st=document.createElement('img');st.className='arw hit';st.src='assets/props/arrow.png';st.alt='';st.style.cssText=`left:${tx-70}px;top:${ty}px;transform-origin:100% 50%;transform:rotate(${ang}deg)`;document.body.appendChild(st);
  setTimeout(()=>st.remove(),1800);sfx('arrowhit');
  run(tg,[{transform:'rotate(0)'},{transform:'rotate(3deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(0)'}],{duration:400});
  sparks(tg,6,'#ffe6a0');
}
async function cast(sp,key,col='#c9a0ff'){
  rune(sp,col);setFace(sp,'cast');kick(sp,'cast');setTimeout(()=>kick(sp,'release'),700);
  if(key.startsWith('mc')){const w=wand(sp,-8);run(w,[{transform:tf(-8)},{transform:tf(30),offset:.5},{transform:tf(-8)}],{duration:700,fill:'forwards'})}
  chant(sp,['Arcanum…','Surge!'],col);sfx('draw');body(sp,'hop');sparks(sp,10,col);
}
async function brace(sp){kick(sp,'guard');const s=shield(sp);run(s,[{transform:'translateX(-50%) scale(.3)',opacity:0},{transform:'translateX(-50%) scale(1)',opacity:1}],{duration:240,fill:'forwards'});body(sp,'brace')}

/* aksi otomatis dari teks + ekspresi */
export function autoAct(text,emote){
  const t=(text||'').trim(),a=[];
  if(emote==='atk')a.push('lunge','b:anger');
  else if(emote==='hurt')a.push('flinch','b:sweat');
  else if(emote==='happy')a.push('hop','b:spark');
  else if(emote==='guard')a.push('brace');
  else if(/!$/.test(t))a.push('lunge','b:ex');
  else if(/^\(/.test(t))a.push('nod','b:think');
  else if(/^\.{3}/.test(t)&&t.length<20)a.push('b:dots');
  else if(/\?$/.test(t)&&t.length<60)a.push('b:q');
  if(/\b(maaf|terima kasih)\b/i.test(t))a.push('bow');
  return a;
}

/* mulai: pasang prop sesuai mode, lalu jalankan aksi baris ini.
   o: {mode, orb, spk(kunci pembicara), hl[kunci yang dibicarakan di narasi], text, emote, act(string tag)} */
export function play(app,o){
  const sps=[...app.querySelectorAll('.sp.pt')];if(!sps.length)return;
  const spOf=k=>sps.find(s=>s._k===k);
  const canWand=k=>k.startsWith('mc');
  sps.forEach(sp=>{
    const k=sp._k;
    if(o.mode==='sword'&&(k.startsWith('mc')||k==='lucien'||k==='dorian'))sword(sp);
    if(o.mode==='bow'&&(k.startsWith('mc')||k==='lucien'))bow(sp,false);
    if(o.mode==='magic'&&canWand(k))wand(sp);
    if(o.mode==='magic'&&(k.startsWith('mc')||k==='gurusihir'))rune(sp,k==='gurusihir'?'#8fe8ff':'#c9a0ff');
    if(k.startsWith('mc'))orb(sp,o.orb);
  });
  const spk=o.spk?spOf(o.spk):null;
  const who=spk?[spk]:o.hl.map(spOf).filter(Boolean);
  const tags=(o.act?o.act.split(/\s+/):[]).filter(Boolean);
  const list=tags.length?tags:(o.mode?[]:autoAct(o.text,o.emote));
  const extra=(!tags.length&&o.mode)?autoAct(o.text,o.emote):[];
  [...list,...extra].forEach(tg=>{
    if(tg.startsWith('orb:'))return;
    who.forEach((sp,i)=>{
      const d=i*650+60;
      setTimeout(()=>{
        if(!sp.isConnected)return;
        if(tg.startsWith('b:'))return bubble(sp,tg.slice(2));
        const k=sp._k;
        if(tg==='swing')return swing(sp,k);
        if(tg==='hold')return holdUp(sp);
        if(tg==='aim')return aim(sp);
        if(tg==='shoot')return shoot(sp,app);
        if(tg==='cast')return cast(sp,k,k==='malzereth'?'#ff5a7a':'#c9a0ff');
        if(tg==='shield')return brace(sp);
        if(tg==='calm'){bubble(sp,'spark');return body(sp,'nod')}
        if(tg==='point'){body(sp,'step');return bubble(sp,'ex')}
        return body(sp,tg);
      },d);
    });
  });
  /* pendengar bereaksi */
  if(spk){
    const other=sps.find(s=>s!==spk&&!s.classList.contains('g'));
    if(other){
      if(o.emote==='atk')setTimeout(()=>other.isConnected&&body(other,'flinch'),500);
      else if(o.text&&o.text.length>38)setTimeout(()=>other.isConnected&&body(other,'nod'),1100);
    }
  }
}
