import {EVO,EVO_COST,EVO_FUSE,EVO_LV} from './data.js';
import {nameScene,lightScene,cryScene,growScene,ask,ABOUT,LOG} from './extra.js';
import {REKAN} from './data.js';
import {CARDS,START_DECK,REWARDS,PROLOG_DECK,FOES,STAGES,REGION,REGIONS,CHESTS2,CHESTS3,CHESTS4,CHESTS5,CHESTS2_OLD,PROLOG,BABAK1,CHESTS,BUNDLE,SHOPP,FORGE,DMAX,DMIN,SPL,GACHA,FOEFX,dupGold,CRAR,CMAP,STX,ENERGI,SISA_BLOK,TRAIT,trLine,GAYA,RES_AT,KOMBO,resOf,resTxt} from './data.js';
import {TPL,RAR,SLOTS,SIC,MAXLV,START_ITEMS,gid,SEC,SK,statOf,ATTRK,rollItem,rollAx,rollEf,istatOf,gearFx,expandEf,EFD,SETS,SETK,RING_CAP} from './items.js';
import {AT,derive,isMagic,defMul,ATTR_MAX,CAP,perkOf,PERKS,PERK_AT,BAL} from './rpg.js';
import {cfg,saveCfg,apply as applyAudio,unlock,sfx,music,silence} from './audio.js';
import {cutIn,preCut,fxOn,fxOff,sleep,pop,shake,flick,pulse,atkFx,blkFx,CFX,FXP} from './fx.js';
import * as SC from './scene.js';
import {divine} from './finale.js';
import * as Cine from './cine.js';
import {li} from './lic.js';
import {GFX,setGfx,lvl as gfxLvl} from './gfx.js';
import {kingUltimate,kingAbort,kingDmg,KMAX} from './king.js';
import {sprite,setFace,talk,autoBlink,clearFaces,hydrate,faceFiles} from './sprite.js';
import * as Act from './act.js';
import {DAILY_ALT,afkCap,BABAK2,PRE,POST,AWAKEN,DAILY,DAILY_ALL,MAINQ,SH_NAME,shTier,relLabel,ensureQ,qVal,afkRate,afkEl,afkRoll,afkText,afkLetter,whisper,AFK_MAX,AFK_MIN,fmtT} from './story2.js';
const VER='v2.8.1';
const app=document.getElementById('app'),KEY='lhdk02',OLD='lhdk01',$=s=>app.querySelector(s);
let S=null,BG='title';
try{S=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem(OLD))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
STAGES.forEach(st=>{if(POST[st.id])st.post=POST[st.id];if(PRE[st.id])st.pre=PRE[st.id]});
const nm=()=>(S&&S.name)||'Kael',T=s=>s.replace(/\{n\}/g,nm());
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion:reduce)').matches?40:ms));
const mc=()=>S&&S.g==='f'?(S.exiled?'mc_f2':'mc_f'):(S.exiled?'mc_m2':'mc_m');   // setelah diasingkan: tanpa jubah kerajaan, pakaian santai
const WHO={'Malzereth':'malzereth','Aurelian':'aurelian','Lord Dorian':'dorian','Raja Dorian':'dorian','Lady Seraphine':'seraphine','Lucien':'lucien','Pendeta':'pendeta','Guru Sihir':'gurusihir','Pengawal':'pengawal','Raja Iblis':'rajaiblis','Penjaga Gua Sunyi':'penjaga','Golem Penjaga Gerbang':'golem','Eira':'eira','Kael':'kael','Penjaga Hutan':'rimba','Mira':'mira','Penjaga Prasasti':'prasasti','Pemuja':'pemuja','Komandan':'komandan','Ksatria':'ksatria','Ksatria Rahmat':'ksatria'};
const img=(k,c='')=>`<img class="${c}" src="assets/chars/${k}.png" alt="">`;
let scene='ui';   // ui | story | battle (hapus progres hanya boleh di ui)
let LASTBG=null;let NB=null;const MBG=['karakter','dek','dungeon','tempa','toko','gacha','quest'];
/* simpan posisi gulir, kembalikan setelah digambar ulang bila layar & tab masih sama */
const sig=r=>[...r.querySelectorAll('h2,.tabs .on,[data-t].on,[data-kt].on')].map(e=>e.textContent.replace(/[\d/]+/g,'')).join('|');
const keep=(r,draw)=>{const s0=sig(r),all=()=>[r,...r.querySelectorAll('*')],id=e=>e===r?'':e.tagName+'.'+(e.classList[0]||''),
  nth=(l,e)=>l.filter(x=>id(x)===id(e)).indexOf(e),l0=all(),pos=l0.filter(e=>e.scrollTop||e.scrollLeft).map(e=>[id(e),nth(l0,e),e.scrollTop,e.scrollLeft]);
  draw();if(!pos.length||sig(r)!==s0)return;const l1=all();
  for(const[k,i,t,x]of pos){const e=l1.filter(n=>id(n)===k)[i];if(e){e.scrollTop=t;e.scrollLeft=x}}};
const show=(h,bg,sc='ui')=>{if(NB&&sc==='ui'&&(!bg||bg==='cave'))bg=NB;NB=null;if(!(scene==='battle'&&sc==='battle'))clearFaces();
  const xf=sc==='story'&&bg&&bg!==LASTBG,prev=xf?app.querySelector('.bg'):null,pu=prev&&prev.style.backgroundImage;   // v0.9x: latar cerita berganti dengan fade in/out
  document.querySelectorAll('body>.bub,body>.mtr').forEach(e=>e.remove());   // v2.2.1: balon emote dan mantra dari langkah sebelumnya tidak boleh tertinggal di layar baru
  scene=sc;LASTBG=bg||null;keep(app,()=>{app.innerHTML=(bg?`<div class="bg${xf?' fi':''}${MBG.includes(bg)?' dim':''}" style="background-image:url(assets/bg_${bg}.png)"></div>`:'')+h});
  if(pu){const o=document.createElement('div');o.className='bg';o.style.backgroundImage=pu;app.prepend(o);setTimeout(()=>o.remove(),1100)}
  hydrate(app,'[data-s]');music(sc==='battle'?'battle':'calm');queueMicrotask(dots)};
const THRONE='<svg class="throne" viewBox="0 0 300 420" aria-hidden="true"><path d="M20 420V150L50 60l40 30 30-60 40 50 40-50 30 60 40-30 20 70v270z" fill="#1b1a2c" stroke="#0a0a16" stroke-width="6" stroke-linejoin="round"/><path d="M70 420V200h160v220z" fill="#2a2840"/><path d="M50 60l30 150M250 60l-30 150M150 40v170" stroke="#3a3858" stroke-width="5" fill="none"/><path d="M20 330h260" stroke="#0a0a16" stroke-width="6"/><path d="M110 120l40-30 40 30-40 40z" fill="#a02040" opacity=".8"/></svg>';
const spx=(k,c='')=>`<div class="spx ${c}" data-k="${k}"></div>`;
const LOGO='<img class="lgo" src="assets/logo.png" alt="Last Hand of the Demon King">';
const MON=['rusa','kunang','akar','beruang','bayangan','serkabut','burhan','panbay','pohon','rimba','kalajeng','gargoyle','bisik','lentera','kitab','jasad','kristal','pemuja','cermin','prasasti','pemecah','perayap','penombak','elang','pelontar','anjingbatu','apiroh','boneka','pengikut','ksatria','komandan','serigala','gagak','ular','babi','sawah','penjarah','anjing','pemanah','perisai','ketua','eira','kelelawar','tikus','goblin','jamur','lendir','laba','kerangka','goblin2','golem','penjaga'];
const UIK=['atk_stab','atk_punch','atk_bite','atk_arrow','atk_magic','gear','info','log','gacha','gold','diamond','exp','star','star_off','lock','check','cross','play','back','hp','atk','blk','str','int','vit','agi','dex','pack','char','shop','forge','deck','maze','quest','ad','gift','up','bolt','trash','tiket',...[0,1,2,3,4].flatMap(i=>[`chest${i}`,`chest${i}o`])];
const TO=(p,ms)=>Promise.race([Promise.resolve(p),new Promise(r=>setTimeout(r,ms))]);   // penjaga: animasi yang macet tidak boleh membekukan game
const FLIPFOE=new Set(['rusa','serkabut']);
const EPROP=new Set(['goblin','goblin2','penjaga','rimba','kerangka','aurelian']);
const ASSETS=['bg_title.png','bg_karakter.png','bg_dek.png','bg_dungeon.png','bg_tempa.png','bg_toko.png','bg_gacha.png','bg_quest.png','bg_manor.png','bg_cave.png','bg_gereja.png','bg_map.png',...['karung','rebut','desa','crest','simpan','danau','gerbang','duduk','duel','pergi','jalan','puncak','singgasana','alun','asterfall','simbol','taman','latihan','balkon','kembang','map2','padang','ladang','desarusak','gerbangdesa','sungai','balai','hutan','kabut','posjaga','altar','rimba','map3','ruin','ukiran','lentera','perpus','makam','kristal','prasasti','reruntuhan','map4','benteng','btgerbang','bttembok','btbarak','btkomando','bthalaman','btlapangan','map5'].map(n=>`bg_${n}.png`),'brand/fiq-studio.svg','logo.png',...faceFiles(),...['sword','bow','bowdraw','wand','shield','rune','target','arrow','spear','shield_g','kael_bow','rspear'].map(k=>`props/${k}.png`),
  ...[...Object.values(WHO),'mc_m','mc_f',...MON].map(k=>`chars/${k}.png`),
  'chars/mc_m2.png','chars/mc_f2.png','chars/mc_m_cape.png','chars/lucien_cape.png',
  ...new Set(Object.keys(CARDS).map(k=>`cards/${CARDS[k].ic||k}.png`)),
  ...[...new Set([...Object.values(TPL).map(t=>t.ic),...Object.values(SIC),'batu','busur','rune','rune_fuse'])].map(k=>`items/${k}.png`),...UIK.map(k=>`ui/${k}.png`)];
const sparks=e=>{for(let i=0;i<7;i++){const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
  s.style.setProperty('--x',(Math.random()*120-60)+'px');s.style.setProperty('--y',(Math.random()*-110)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}};
/* mode penuh. Di aplikasi (APK/PWA): otomatis masuk mode penuh + landscape di sentuhan pertama, kecuali pemain mematikannya di Pengaturan (cfg.fsOff).
   Di browser biasa: hanya lewat tombol Pengaturan (Chrome HP selalu menampilkan pesan "Untuk keluar dari layar penuh..."). */
const DE=document.documentElement,FSE=()=>document.fullscreenElement||document.webkitFullscreenElement;
const canFS=!!(DE.requestFullscreen||DE.webkitRequestFullscreen);
const mq=q=>{try{return matchMedia(q).matches}catch(x){return false}};
const IN_APP=mq('(display-mode: fullscreen)')||mq('(display-mode: standalone)')||mq('(display-mode: minimal-ui)')||navigator.standalone===true||(document.referrer||'').startsWith('android-app://');
const NATIVE_FS=()=>mq('(display-mode: fullscreen)');   // aplikasi sudah dibungkus mode penuh oleh APK
const isFull=()=>!!FSE()||NATIVE_FS();
const lockLand=()=>{try{const p=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');if(p&&p.catch)p.catch(()=>{})}catch(x){}};
const enterFS=()=>{lockLand();if(!canFS||FSE())return Promise.resolve();try{const r=DE.requestFullscreen||DE.webkitRequestFullscreen;return Promise.resolve(r.call(DE,{navigationUI:'hide'})).then(lockLand).catch(()=>{})}catch(x){return Promise.resolve()}};
const exitFS=()=>{try{if(!FSE())return Promise.resolve();try{screen.orientation.unlock()}catch(x){}const q=document.exitFullscreen||document.webkitExitFullscreen;return Promise.resolve(q.call(document)).catch(()=>{})}catch(x){return Promise.resolve()}};
const fs=()=>{};
let setRedraw=null;
['contextmenu','selectstart','dragstart'].forEach(e=>document.addEventListener(e,ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('input,textarea');if(!t)ev.preventDefault()}));
['fullscreenchange','webkitfullscreenchange'].forEach(e=>document.addEventListener(e,()=>{setRedraw&&setRedraw()}));
if(IN_APP){
  lockLand();
  const auto=()=>{if(!cfg.fsOff&&!FSE()&&!NATIVE_FS())enterFS();else if(!cfg.fsOff)lockLand()};
  ['pointerdown','touchend','keydown'].forEach(e=>document.addEventListener(e,auto,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)lockLand()});
}


/* ---------- helper UI ---------- */
const aIc=n=>{const k=Act.catOf(n),s=Act.styleOf(n);return k==='bow'?'atk_arrow':k==='melee'?(s==='stab'?'atk_stab':s==='punch'?'atk_punch':s==='bite'?'atk_bite':'atk'):'atk_magic'};
const ic=(n,c='')=>`<img class="ic ${c}" src="assets/ui/${n}.png" alt="">`;
const mi=n=>n==='batu'||n==='rune'||n==='fuse'?`<img class="ic" src="assets/items/${n==='fuse'?'rune_fuse':n}.png" alt="">`:ic(n);
const num=n=>n>=10000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(n);
const pill=(n,v,ok=true)=>`<span class="pill${ok?'':' no'}">${mi(n)}${num(v)}</span>`;
const cur=(m=[])=>`<span class="curs">${m.map(k=>pill(k,(S.mats&&S.mats[k])||0)).join('')}${pill('gold',S.gold)}${pill('diamond',S.dia)}</span>`;   // v2.5: m = material yang ikut tampil di header
const hdr=(t,x='',m=[])=>`<div class="hdr"><button class="sm ib" id="b" aria-label="Kembali">${ic('back')}</button><h2>${t}</h2>${x}${cur(m)}</div>`;
const toast=m=>{const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),1900)};
const modal=(h,cb)=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mb">${h}<button class="pri" data-ok>OK</button></div>`;document.body.appendChild(m);m.querySelector('[data-ok]').onclick=()=>{m.remove();cb&&cb()}};
const today=()=>new Date().toISOString().slice(0,10);
// IKLAN: ini iklan percobaan (hitung mundur 5 detik). Ganti isi fungsi ini dengan SDK iklan reward asli (AdMob/AdSense), panggil done() saat iklan selesai ditonton.
function watchAd(done,fail){
  if(S&&S.noAds)return done();   // Bebas Iklan: hadiah iklan langsung diberikan tanpa menonton (jatah harian tetap berlaku)   // fail: dipanggil bila iklan gagal dimuat (SDK asli). Iklan percobaan ini selalu berhasil.
  const m=document.createElement('div');m.className='modal ad';m.innerHTML=`<div class="mb">${ic('ad','big')}<p>Iklan percobaan</p><b id="cd">5</b></div>`;document.body.appendChild(m);let n=5;
  const t=setInterval(()=>{n--;const c=m.querySelector('#cd');if(c)c.textContent=n;if(n<=0){clearInterval(t);m.remove();done()}},1000);
}
// PEMBELIAN: ini pembelian percobaan (konfirmasi saja, belum menagih). Ganti isi fungsi ini dengan Google Play Billing (TWA: Digital Goods API) sebelum rilis, panggil done() hanya setelah pembayaran sah.
function purchase(sku,done){
  const m=document.createElement('div');m.className='modal';m.style.zIndex=60;
  m.innerHTML=`<div class="mb"><h2>Pembelian percobaan</h2><p class="sub" style="margin:0">Versi uji: belum ada tagihan sungguhan.</p><div class="row" style="width:100%"><button class="pri" id="py">Lanjut</button><button id="pn">Batal</button></div></div>`;
  document.body.appendChild(m);m.querySelector('#pn').onclick=()=>m.remove();m.querySelector('#py').onclick=()=>{m.remove();done()};
}
/* adGate: satu pintu untuk semua iklan hadiah. slot = nama jatah, cap = batas per hari (null = tanpa batas harian).
   Hadiah hanya diberikan lewat onReward, yang dipanggil setelah iklan benar-benar selesai. Gagal dimuat = tanpa hadiah. */
const adLeft=(slot,cap)=>{if(cap==null)return Infinity;const n=S.adSl&&S.adSl.d===today()?(S.adSl.c[slot]||0):0;return Math.max(0,cap-n)};
function adGate(slot,cap,onReward){
  if(adLeft(slot,cap)<=0)return toast('Jatah iklan hari ini habis');
  watchAd(()=>{if(!S.adSl||S.adSl.d!==today())S.adSl={d:today(),c:{}};S.adSl.c[slot]=(S.adSl.c[slot]||0)+1;save();onReward()},()=>toast('Iklan belum tersedia'));
}
const readyRows=()=>app.querySelectorAll('.rowi').forEach(r=>{const b=r.querySelector('button.pri');if(b&&!b.disabled)r.classList.add('ready')});   // baris yang bisa dilakukan diberi bingkai emas
/* tombol iklan jujur: selalu menampilkan hadiah dan sisa jatah harian (sisa/jatah hari ini) */
const adLbl=(title,reward,quota)=>`<span class="adl"><b>${title}</b>${reward?`<small>${reward}</small>`:''}${quota?`<small class="aq">${quota}</small>`:''}</span>`;
/* kata kunci: tahan (tekan lama) untuk melihat penjelasan singkat. Dipakai di deskripsi kartu dan daftar tumpukan. */
const KW={...Object.fromEntries(Object.entries(STX).map(([k,v])=>[k,[v.n,v.t,v.col]])),
  fis:['Damage Fisik','Memakai Serangan Fisik milikmu. Dikurangi DEF Fisik target. Kartu Serang berjenis Fisik.','#e0b070'],
  sih:['Damage Sihir','Memakai Serangan Sihir milikmu. Dikurangi DEF Sihir target. Kartu Sihir, Gelap, dan Terang berjenis Sihir.','#c49bff'],
  once:['Sekali Pakai','Kartu kuasa: dimainkan sekali, lalu keluar dari dek sampai battle selesai.','#f0a040'],
  draw:['Tarik','Ambil kartu dari tumpukan Tarik ke tanganmu. Bila tumpukan habis, tumpukan Buang diacak ulang.','#8fb0ff'],
  blk:['Blok','Menahan damage sebelum HP berkurang. Hilang di awal giliranmu berikutnya.','#7ec8e8'],
  eng:['Energi',`Biaya kartu. Terisi tiap giliran. Tiap 1 energi sisa jadi ${SISA_BLOK} blok.`,'#ffd45a']};
const KWMAP={Fisik:'fis',Sihir:'sih',Racun:'pois',Bakar:'burn',Lemah:'weak',Rapuh:'vuln',Kuat:'str',Regen:'regen',Bertahan:'steel',Balas:'thorn',Tarik:'draw',Blok:'blk',Energi:'eng'};
const KWRE=new RegExp(`\\b(${Object.keys(KWMAP).join('|')})\\b`,'g');
const kw=t=>t.replace(KWRE,m=>`<u class="kw" data-kw="${KWMAP[m]}">${m}</u>`);
{ /* tekan lama pada kata kunci (atau di mana saja pada kartu) menampilkan penjelasan. Ketukan biasa tetap bekerja normal. */
  let tm=0,sup=0,tip=null,hideT=0,mvf=null;
  const hide=()=>{clearTimeout(hideT);if(tip){tip.remove();tip=null}};
  const unmv=()=>{if(mvf){document.removeEventListener('pointermove',mvf,true);mvf=null}};
  const showTip=(keys,el,head='')=>{hide();
    tip=document.createElement('div');tip.className='kwtip';
    tip.innerHTML=head+keys.map(k=>`<div><b style="color:${KW[k][2]}">${KW[k][0]}</b><span>${KW[k][1]}</span></div>`).join('');
    document.body.appendChild(tip);
    const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
    let x=r.left+r.width/2-w/2;x=Math.max(6,Math.min(innerWidth-w-6,x));
    let y=r.top-h-8;if(y<6)y=Math.min(innerHeight-h-6,r.bottom+8);
    tip.style.left=x+'px';tip.style.top=y+'px';hideT=setTimeout(hide,5000)};
  document.addEventListener('pointerdown',e=>{
    hide();clearTimeout(tm);unmv();
    if(e.pointerType==='mouse'&&e.button!==0)return;
    const t=e.target.closest&&e.target.closest('[data-kw],.card');if(!t)return;
    const keys=t.dataset.kw?[t.dataset.kw]:[...new Set([...t.querySelectorAll('[data-kw]')].map(n=>n.dataset.kw))];
    const cd=t.closest('.card'),head=cd&&cd.dataset.full?`<div class="kh"><b>${cd.dataset.nm||''}</b><span>${cd.dataset.full}</span></div>`:'';   // v2.6: kartu menampilkan nama + teks lengkap
    if(!keys.length&&!head)return;
    const x0=e.clientX,y0=e.clientY;
    mvf=ev=>{if(Math.abs(ev.clientX-x0)>10||Math.abs(ev.clientY-y0)>10){clearTimeout(tm);unmv()}};
    document.addEventListener('pointermove',mvf,true);
    tm=setTimeout(()=>{unmv();sup=1;try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}showTip(keys,t,head)},420);
  },true);
  ['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{clearTimeout(tm);unmv();if(sup)setTimeout(()=>{sup=0},300)},true));
  document.addEventListener('click',e=>{if(sup){e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('scroll',hide,true);
}
const costs=c=>[c.g&&pill('gold',c.g,S.gold>=c.g),c.d&&pill('diamond',c.d,S.dia>=c.d),c.b&&pill('batu',c.b,S.mats.batu>=c.b),c.r&&pill('rune',c.r,(S.mats.rune||0)>=c.r)].filter(Boolean).join('');
const afford=c=>S.gold>=(c.g||0)&&S.dia>=(c.d||0)&&S.mats.batu>=(c.b||0)&&(S.mats.rune||0)>=(c.r||0);
const pay=c=>{S.gold-=c.g||0;S.dia-=c.d||0;S.mats.batu-=c.b||0;S.mats.rune=(S.mats.rune||0)-(c.r||0)};

/* ---------- data pemain ---------- */
const add=(t,quiet,opt)=>{const it={id:'i'+S.uid++,t,lv:0,...rollItem(t,opt)};S.bag.push(it);autoEq(it,quiet);return it};   // v2.0: tiap item di-roll sekali (stat acak, set, efek)
/* equip otomatis: item baru langsung dipakai bila slotnya kosong atau skornya lebih tinggi dari yang terpasang */
const keepCu=cu=>!!cu&&(!!cu.ef||(!!cu.set&&Object.values(S.eq).filter(id=>{const o=ITEM(id);return o&&o.set===cu.set}).length>=2));   // v2.0: item berefek atau bagian set aktif tidak diganti otomatis kecuali tier lebih tinggi
const autoEq=(it,quiet)=>{const t=TPL[it.t];if(!t||!S.eq||!quiet)return false;const cu=S.eq[t.slot]&&ITEM(S.eq[t.slot]);if(cu||cu&&(score(it)<=score(cu)||(keepCu(cu)&&TPL[it.t].r<=TPL[cu.t].r)))return false;S.eq[t.slot]=it.id;if(!quiet)setTimeout(()=>{try{if(scene!=='story')toast(`Otomatis dipakai: ${t.n}`)}catch(e){}},350);return true};   // v1.5: tanpa teks saat awal game atau cerita, supaya hanya dialog yang terlihat
const bestEq=()=>{let n=0;SLOTS.forEach(([k])=>{const c=S.bag.filter(i=>TPL[i.t].slot===k).sort((a,b)=>score(b)-score(a))[0],cu=S.eq[k]&&ITEM(S.eq[k]);if(c&&(!cu||score(c)>score(cu))){S.eq[k]=c.id;n++}});return n};
const give=()=>{START_ITEMS.forEach(t=>{const it=add(t,1);S.eq[TPL[t].slot]=it.id});S.gs=1};
const mk=(name,g)=>{S={name,g,shadow:0,ayah:0,gold:0,dia:0,stage:0,deck:[...START_DECK],done:0,lv:1,exp:0,sp:0,spv:2,gch:{d:'',n:0},up:{str:0,int:0,vit:0,agi:0,dex:0},bag:[],eq:{},mats:{batu:0},uid:1,stars:{},claimed:[],clv:{},col:{},ads:0,bundle:0,adDay:{d:'',n:0}};
  S.deck.forEach(k=>S.col[k]=1);S.cv=1;S.w2=1;give();v2()};
const ITEM=id=>S.bag.find(i=>i.id===id);
const v2=()=>{if(!S)return;const t=Date.now();S.ibu||=0;S.kakak||=0;S.ayah||=0;S.eira||=0;S.kael||=0;S.mira||=0;S.fate||=[];S.kir||=[];S.mq||=[];if(!S.afk)S.afk={t,seen:t};ensureQ(S,today())};
const qa=k=>{ensureQ(S,today());S.q[k]=(S.q[k]||0)+1};
const norm=()=>{if(!S)return;v2();if(S.done)S.exiled=1;if(S.stage>=10)S.kingOn=1;S.lv||=1;S.exp||=0;S.dia||=0;S.up||={};S.mats||={batu:0};S.mats.rune||=0;S.mats.fuse||=0;S.uid||=1;S.bag||=[];S.eq||={};S.stars||={};S.claimed||=[];S.clv||={};S.ads||=0;S.bundle||=0;S.adDay||={d:'',n:0};S.adSl||={d:'',c:{}};S.gch||={d:'',n:0};
  if(!S.w2){   // v2.2: Wilayah 2 jadi 10 stage (4 stage disisipkan). Progres save v2.1 dipetakan ke urutan baru.
    const old=S.stage||0,MAP={13:15,14:16,15:18,16:20},nw=MAP[old]??old;
    S.sk=STAGES.slice(0,nw).filter(st=>['ular','babi','anjing','perisai'].includes(st.id)).map(st=>st.id);   // stage baru yang terlewati: tampil selesai, hadiah pertama tetap bisa diambil
    S.stage=nw;S.claimed=S.claimed.map(c=>CHESTS2_OLD[c]||c);S.w2=1}
  S.sk||=[];
  if(S.spv!==2){S.up={};S.sp=Math.max(0,(S.lv-1)*SPL);S.spv=2;S.respec=1}   // v1.6: atribut baru (STR, INT, VIT, AGI, DEX). Poin lama dikembalikan penuh dan bisa dibagi ulang gratis
  AT.forEach(a=>{S.up[a.id]=S.up[a.id]||0});
  if(!S.gs)give();
  const o=S.eq;S.eq={};Object.values(o).forEach(id=>{const it=ITEM(id);if(it&&TPL[it.t])S.eq[TPL[it.t].slot]=id});   // migrasi slot lama (senjata/aksesori)
  S.col||={};
  S.bag.forEach(i=>{if(!i.ro&&TPL[i.t])Object.assign(i,rollItem(i.t))});   // v2.0: item save lama di-roll sekali (stat acak, set, efek)
  if(!S.cv){   // save lama (v0.4 ke bawah): kartu ganda dijadikan satu salinan, kelebihannya diganti emas
    const n={};S.deck.forEach(k=>n[k]=(n[k]||0)+1);for(const k in n)S.col[k]=Math.max(S.col[k]||0,n[k]);
    let g=0;for(const k in S.col){if(!CARDS[k]||CARDS[k].sp){delete S.col[k];continue}if(S.col[k]>1)g+=(S.col[k]-1)*dupGold(k);S.col[k]=1}
    S.gold+=g;S.cvg=g;S.cv=1;
  }
  {let g=0;for(const k in S.col){if(CARDS[k]&&!CARDS[k].sp&&S.col[k]>1&&(S.clv[k]||1)>=5){g+=(S.col[k]-1)*dupGold(k);S.col[k]=1}}   // v2.7.6: duplikat kartu Lv Maks otomatis terjual
    if(g){S.gold+=g;S.mxSold=(S.mxSold||0)+g}}
  S.deck=[...new Set(S.deck)].filter(k=>CARDS[k]&&!CARDS[k].sp&&S.col[k]>0).slice(0,DMAX)};
const istat=it=>istatOf(it);
const f1=v=>String(Math.round(v*10)/10).replace('.',',');   // tampilan desimal gaya Indonesia
const secChips=x=>SK.filter(k=>x[k]).map(k=>`<span class="sc sec" title="${SEC[k][0]}">${SEC[k][0]} +${f1(x[k])}${SEC[k][1]}</span>`).join('');
const stats=()=>{const attr={},gear={};AT.forEach(a=>attr[a.id]=S.up[a.id]||0);const inv={...attr},eqi=[];let en=0,lim=0;
  Object.values(S.eq).forEach(id=>{const it=ITEM(id);if(it){eqi.push(it);const x=istat(it),t=TPL[it.t];for(const k in x){if(ATTRK.includes(k))attr[k]+=x[k];else gear[k]=(gear[k]||0)+x[k]}if(t.en){lim=en?Math.min(lim,t.lim):t.lim;en+=t.en}}});
  const gf=gearFx(eqi),pk=perkOf(attr),ef0={...gf.ef};for(const k in pk.ef)ef0[k]=k==='tekad'?Math.max(ef0[k]||0,pk.ef[k]):(ef0[k]||0)+pk.ef[k];
  for(const k in gf.st)gear[k]=(gear[k]||0)+gf.st[k];for(const k in pk.st)gear[k]=(gear[k]||0)+pk.st[k];
  for(const r in REKAN)if(S[r+'On']){const R=REKAN[r];for(const k in R.st)gear[k]=(gear[k]||0)+R.st[k];ef0[R.ef[0]]=(ef0[R.ef[0]]||0)+R.ef[1]}   // v2.7.3: rekan = stat lebih besar + satu efek unik + satu kartu sendiri (REKAN di data.js)
  const ef=expandEf(ef0,gear);   // v2.0: set, efek item, dan perk atribut
  const s=derive(attr,gear,S.lv);for(const k in s)s[k]=Math.round(s[k]*10)/10;s.hp=Math.round(s.hp);ATTRK.forEach(k=>attr[k]=Math.round(attr[k]*10)/10);s.en=en;s.lim=RING_CAP?lim:0;s.attr=attr;s.inv=inv;s.ef=ef;s.sets=gf.sets;s.pk=pk;return s};   // en/lim: aksesori energi (items.js). attr = atribut total, inv = atribut dari Poin Stat
const need=l=>36+26*(l-1);
const PW_A=6;
const powerParts=s=>{const ehp=s.hp/(1-(s.pdef+s.mdef)/200),hi=Math.max(s.patk,s.matk),lo=Math.min(s.patk,s.matk);return{h:ehp,a:PW_A*(hi+.5*lo)*(1+s.crit*(s.cdm+50)/10000),b:4*s.blk}};   // v2.7.4: Power dipecah jadi daya tahan (HP+DEF), serangan, blok
const powerOf=s=>{const p=powerParts(s);return Math.round(p.h+p.a+p.b)};
const pwStat=(pw,rec)=>pw>=rec?['Siap','#7bd88f']:pw>=rec*.85?['Hampir','#f3c969']:['Kurang','#ff7a7a'];
const kAtk=s=>Math.round(((s.patk||0)+(s.matk||0))*.75);   // Serangan rata-rata untuk rumus Raja Iblis   // dibandingkan dengan Power yang disarankan tiap stage (st.rec)
const UP=Object.fromEntries(AT.map(a=>[a.id,[`${a.n} ${a.full}`,a.d]]));   // biaya dalam Poin Stat (didapat dari naik level)
function upCost(n){return 1+(n/3|0)}
const gainExp=n=>{S.exp+=n;let up=0;while(S.lv<30&&S.exp>=need(S.lv)){S.exp-=need(S.lv);S.lv++;up++}S.sp+=up*SPL;return up};
const rarC=it=>RAR[TPL[it.t].r][1];
const itemImg=it=>`<img src="assets/items/${TPL[it.t].ic}.png" alt="">`;
const stChips=x=>secChips(x)||'-';
const totalStars=()=>Object.values(S.stars).reduce((a,v)=>a+v.filter(Boolean).length,0);
// v2.1 Chapter 2: peta multi-wilayah. RV = wilayah yang sedang dilihat di peta (indeks REGIONS).
let RV=-1;
const fresh=i=>i>=S.stage||(S.sk||[]).includes(STAGES[i].id);   // v2.2: stage yang belum pernah dimenangkan (termasuk stage sisipan yang terlewati save lama)
const rgOf=i=>Math.max(0,REGIONS.findIndex(r=>i>=r.from&&i<r.to));
const stageBg=i=>REGIONS[rgOf(i)].bd||'cave';   // latar battle dan layar hasil mengikuti tema wilayah
const rgStages=r=>STAGES.slice(REGIONS[r].from,REGIONS[r].to);
const regStars=r=>rgStages(r).reduce((a,st)=>a+(S.stars[st.id]||[]).filter(Boolean).length,0);
const chestsOf=r=>r===4?CHESTS5:r===3?CHESTS4:r===2?CHESTS3:r?CHESTS2:CHESTS;
const cid=c=>c.id!=null?c.id:c.s;
/* kartu: level kartu menambah efek; kartu senjata (sp) tidak bisa di-upgrade */
const cimg=k=>CARDS[k].ic||k;
const MAXCL=5;   // level kartu maksimum (UPC punya 4 biaya: Lv1 ke Lv5)
const clvOf=k=>(S&&S.clv&&S.clv[k])||1;
const cdat=k=>{const c=CARDS[k],l=clvOf(k);if(l<2)return c;const m=l-1,o={...c},f=v=>v+Math.max(1,Math.round(v*.2))*m;if(c.d)o.d=f(c.d);if(c.b)o.b=f(c.b);if(c.heal)o.heal=c.heal+2*m;if(c.st&&c.st.pois)o.st={...c.st,pois:c.st.pois+m};if(c.ms)o.ms=Object.fromEntries(Object.entries(c.ms).map(([k,v])=>[k,v+m]));if(c.pv)o.pv=c.pv+m;if(c.dx)o.dx=f(c.dx);if(c.sp)return o;   // v1.8: kartu senjata naik angka saja (damage, blok, pulih), tanpa perk dan tanpa potongan biaya
  if(l>=MAXCL){if(c.c>=2&&!c.xc&&!c.nc)o.c=c.c-1;if(c.nrg<0)o.nrg=0}for(const n of[3,5])if(l>=n)addPerk(o,perk(c,n));return o};   // v0.9w: Lv5 menurunkan biaya 2-3 jadi 1-2 (kartu X, kartu senjata, dan kartu nc tidak ikut), dan menghapus utang energi Pinjam Tenaga
/* v0.9z: efek tambahan tiap kartu di Lv3 dan Lv5, di atas kenaikan angka */
const perk=(c,l)=>{const t=c.t,only=!c.d&&!c.dx&&!c.b&&!c.heal;
  if(l===3){if(t==='kuasa'||(only&&c.draw))return{b:6};if(only&&c.st)return{draw:1};
    return t==='serang'?{st:{vuln:1}}:t==='sihir'?{st:{burn:2}}:t==='gelap'?{st:{weak:1}}:t==='bertahan'?{heal:3}:{draw:1}}
  return t==='gelap'?{heal:6}:t==='bertahan'||t==='terang'?{st:{weak:1}}:{draw:1}};
const addPerk=(o,p)=>{for(const k in p){if(k==='st'){o.st={...o.st};for(const s in p.st)o.st[s]=(o.st[s]||0)+p.st[s]}else o[k]=(o[k]||0)+p[k]}};
const gearSp=()=>Object.values(S.eq).map(id=>ITEM(id)).filter(i=>i&&TPL[i.t].card).map(i=>TPL[i.t].card),rekSp=()=>Object.keys(REKAN).filter(r=>S[r+'On']).map(r=>REKAN[r].card),spKeys=()=>[...gearSp(),...rekSp()];   // v2.7.3: kartu rekan ikut otomatis
const inDeck=k=>S.deck.includes(k)?1:0;
const maxSkill=()=>Math.max(0,DMAX-gearSp().length);   // kartu rekan TIDAK memakai slot   // slot kartu pilihan = batas 10 dikurangi kartu senjata yang otomatis ikut
const rollCard=()=>{const un=REWARDS.filter(k=>!S.col[k]);return shuf(un.length?un:REWARDS)[0]};   // utamakan kartu yang belum dimiliki
const takeCard=k=>{const had=S.col[k]>0;if(had&&!CARDS[k].sp&&(S.clv[k]||1)>=MAXCL){const g=dupGold(k);S.gold+=g;return{k,dup:1,sold:1,g,n:S.col[k]}}   // v2.7.6: kartu sudah Lv Maks, duplikat langsung dijual jadi emas
  S.col[k]=(S.col[k]||0)+1;return had?{k,dup:1,g:0,n:S.col[k]}:{k,nw:1,n:1}};   // v2.4: duplikat disimpan sebagai salinan, dipakai untuk upgrade kartu
/* v0.9v: hadiah kartu = pilih 1 dari 3. Utamakan kartu yang belum dimiliki. Pilihan disimpan di S.pendCard supaya tidak hilang bila game ditutup. */
const rollChoices=(avoid=[])=>{
  const ok=k=>!avoid.includes(k),un=REWARDS.filter(k=>!S.col[k]&&ok(k)),a=shuf(un).slice(0,3);
  if(a.length<3)a.push(...shuf(REWARDS.filter(k=>S.col[k]>0&&ok(k))).slice(0,3-a.length));
  if(a.length<3)a.push(...shuf(REWARDS.filter(k=>!a.includes(k))).slice(0,3-a.length));
  return a};
function pickCard(done){
  const P=S&&S.pendCard;if(!P)return done&&done(null);
  const m=document.createElement('div');m.className='modal cp';document.body.appendChild(m);
  const draw=()=>{
    m.innerHTML=`<div class="mb cpb"><h3>Pilih 1 kartu</h3><div class="cpr">${P.c.map((k,i)=>`<div class="cpc">${cardBtn(k,`data-p="${i}"`)}<small class="fd">${kw(desc(cdat(k)))}</small><small class="${S.col[k]>0?'dup':'nw'}">${S.col[k]>0?`Sudah punya, jadi duplikat (${S.col[k]}→${S.col[k]+1})`:'Kartu baru'}</small></div>`).join('')}</div>${P.rr?'':`<button id="rr">${ic('ad','s')}${adLbl('Acak ulang pilihan','3 kartu baru','1x per pilihan kartu')}</button>`}</div>`;
    m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const r=takeCard(P.c[+b.dataset.p]);S.pendCard=null;save();m.remove();done&&done(r)});
    const rr=m.querySelector('#rr');if(rr)rr.onclick=()=>adGate('rr',null,()=>{P.c=rollChoices(P.c);P.rr=1;save();draw()});
  };
  draw();
}
const UPC=[90,170,290,460];   // v2.7.4: naik dari 60,120,200,320
/* v2.4: upgrade kartu skill biasa butuh emas + salinan duplikat (bukan salinan pertama) yang dilebur. Makin langka kartunya, makin sedikit duplikat yang diminta. Indeks = level sekarang - 1 */
const DUPN=[[1,1,2,3],[1,1,1,2],[1,1,1,1]];   // v2.7.3: total duplikat ke Lv5: Common/Rare 7, Epic/Legend 5, Mythic/Immortal 4 (hasil tools/sim/econ.mjs)
const dupNeed=k=>{const r=CARDS[k].r||0;return DUPN[r>=4?2:r>=2?1:0][clvOf(k)-1]||0};   // v2.6: Mythic+ = indeks 2, Epic/Legend = indeks 1
const dupHave=k=>Math.max(0,(S.col[k]||0)-1);
/* v1.8: upgrade kartu senjata butuh Serpihan Rune (mats.rune) + emas. Indeks = level sekarang - 1 */
const WUP=[{g:100,r:2},{g:200,r:4},{g:350,r:7},{g:550,r:11}];
const ucost=k=>{const l=clvOf(k)-1;return CARDS[k].sp?WUP[l]:{g:UPC[l]}};

/* ---------- alur awal ---------- */
function boot(){
  // Layar pembuka Fiq Studio: tampilan sama dengan Casino Card (latar merah anggur, logo masuk berputar, nama merenggang, garis emas).
  show(`<div class="splash" aria-label="Fiq Studio"><div class="sp-logo"><img src="assets/brand/fiq-studio.svg" alt="" draggable="false"><b class="sp-name">FIQ STUDIO</b><i class="sp-line"></i></div></div>`);
  let gone=0;
  const go=()=>{if(gone)return;gone=1;clearTimeout(t);app.onclick=null;const s=$('.splash');if(s)s.classList.add('leave');setTimeout(loading,420)};
  const t=setTimeout(go,2400);app.onclick=go;
}
function loading(){
  app.onclick=sparks;
  show(`<div class="scr intro"><div class="ilogo">${LOGO}</div><div class="icenter"><div class="load"><i id="pg"></i></div><p class="sub" id="ld">Memuat...</p></div></div>`,'title');
  let n=0;const min=new Promise(r=>setTimeout(r,1500));
  Promise.all([min,...ASSETS.map(a=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{$('#pg')&&($('#pg').style.width=(++n/ASSETS.length*100)+'%');r()};i.src='assets/'+a}))]).then(()=>{
    document.body.classList.add('rdy');const l=$('#ld');if(l)l.textContent='Selesai.';setTimeout(()=>{app.onclick=null;menu()},450);
  });
}
const startStory=()=>{fs();story(PROLOG,()=>story(BABAK1,()=>{S.done=1;save();menu()},{ex:0}),{noMc:1,ex:0})};

const fate=(id,t)=>{if(!S.fate.some(f=>f.id===id))S.fate.push({id,t})};
const applyChoice=f=>{
  S.shadow+=f.sh||0;S.ayah+=f.ayah||0;S.ibu+=f.ibu||0;S.kakak+=f.kakak||0;S.eira=(S.eira||0)+(f.eira||0);S.kael=(S.kael||0)+(f.kael||0);S.mira=(S.mira||0)+(f.mira||0);S.gold+=f.gold||0;if(f.fate)fate(f.fate[0],f.fate[1]);
  const sg=v=>(v>0?'+':'')+v,p=[];
  if(f.sh)p.push(`Raja Iblis ${sg(f.sh)}`);if(f.ayah)p.push(`Ayah ${sg(f.ayah)}`);if(f.ibu)p.push(`Ibu ${sg(f.ibu)}`);if(f.kakak)p.push(`Kakak ${sg(f.kakak)}`);if(f.eira)p.push(`Eira ${sg(f.eira)}`);if(f.kael)p.push(`Kael ${sg(f.kael)}`);if(f.mira)p.push(`Mira ${sg(f.mira)}`);if(f.gold)p.push(`+${f.gold} emas`);
  if(p.length)toast(p.join(' · '));save();
};
const NAMES=k=>k.startsWith('mc')?[nm()]:Object.keys(WHO).filter(n=>WHO[n]===k);
function story(steps,done,o={}){   // o.noMc: prolog tanpa MC; o.ex: 0 = belum diasingkan (pakaian kerajaan), default mengikuti S.exiled
  steps=[...steps];let i=0;   // salinan: cabang pilihan menyisipkan langkah tanpa mengubah data asli
  const ST={l:null,r:null,g:null,mode:null,orb:null,dying:0,mem:{},ex:o.ex!=null?!!o.ex:!!(S&&S.exiled),throne:0,wi:0};   // dying: Malzereth sekarat (setelah Divine Judgement); mem: benda yang sudah ditampilkan   // panggung: kiri, kanan, hantu (Raja Iblis), mode latihan, bola sihir
  const mcl=()=>S&&S.g==='f'?(ST.ex?'mc_f2':'mc_f'):(ST.ex?'mc_m2':'mc_m');   // pakaian MC menurut adegan: kerajaan sebelum langkah {exile}, santai sesudahnya (juga saat cerita diulang)
  const place=k=>{
    if(k==='rajaiblis'){ST.g=k;return}
    ST.g=null;
    if(ST.l===k||ST.r===k)return;
    if(k.startsWith('mc')||k==='malzereth'){ST.l=k;return}
    if(!ST.r)ST.r=k;else if(!ST.l)ST.l=k;else ST.r=k;
  };
  const dyc=k=>ST.dying&&k==='malzereth'?' dying':'';
  const next=()=>{
    const s=steps[i++];
    if(!s){app.onclick=null;return done()}
    if(Array.isArray(s)){
      if(S&&S.name&&!ST.l&&!o.noMc)ST.l=mcl();
      const k=s[0]?(s[0]==='{n}'?mcl():WHO[s[0]]):null;
      if(k)place(k);else ST.g=null;
      const txt=T(s[1]),hl=k?[k]:[ST.l,ST.r].filter(x=>x&&NAMES(x).some(n=>txt.includes(n)));
      const sc0=s[2]==='scene',cl=x=>(k?x===k:(sc0||hl.includes(x)))?'on':'off',vis=!!(k||ST.mode||sc0||(ST.dying&&ST.l)),any=vis&&(ST.l||ST.r||ST.g);   // v0.9x: karakter hanya tampil saat percakapan (atau latihan); narasi dan suara tanpa sprite hanya latar
      if(s[3]){const m=/orb:(\w+)/.exec(s[3]);if(m)ST.orb=m[1]==='off'?null:m[1]}
      show(`<div class="scene"></div>${vis&&ST.throne?THRONE:''}${vis&&ST.g?spx(ST.g,'pt g on'+(ST.dying?' ds':'')):''}${vis&&ST.l?spx(ST.l,'pt l '+cl(ST.l)+dyc(ST.l)):''}${vis&&ST.r?spx(ST.r,'pt r '+cl(ST.r)+dyc(ST.r)):''}${ST.mode==='bow'?'<img class="tgt" src="assets/props/target.png" alt="">':''}<div class="story${any?'':' full'}"><b>${s[0]?T(s[0]):''}</b><p>${txt}</p><div class="hint">ketuk untuk lanjut</div></div>`,BG,'story');
      app.onclick=next;
      if(ST.wi){ST.wi=0;app.insertAdjacentHTML('beforeend','<div class="whitein"></div>')}
      if(sc0&&s[3]==='dark')app.insertAdjacentHTML('beforeend','<div class="darkaura"></div>');
      if(k==='malzereth')app.insertAdjacentHTML('beforeend',`<div class="demonfx ${s[2]||''}"></div>`);
      if(ST.dying){const m=app.querySelector('.sp.dying');if(m){setFace(m,'hurt');try{Cine.dyingFx(m)}catch(e){console.error(e)}}}
      const sp=k&&app.querySelector('.sp.pt.on');if(sp)talk(sp,Math.min(2800,420+String(s[1]).length*46),s[2]||(ST.dying&&k==='malzereth'?'hurt':undefined));
      try{Cine.objFx(app,txt,ST.mem,i)}catch(e){console.error(e)}
      try{SC.play(app,sc0?{mode:null,orb:null,spk:null,hl:[],text:'',emote:'',act:'none'}:{mode:ST.mode,orb:ST.orb,spk:k,hl,text:txt,emote:s[2],act:s[3]})}catch(e){console.error(e)}
    }else if('dying' in s){ST.dying=s.dying?1:0;if(s.white)ST.wi=1;next()}
    else if(s.when){const ok=S.fate.some(f=>f.id===s.when[0]&&f.t.includes(s.when[1]));steps.splice(i,0,...((ok?s.yes:s.no)||[]));next()}   // v2.1: langkah bersyarat menurut Catatan Takdir
    else if(s.join){if(s.join==='mira'){S.miraOn=1;save();toast('Mira bergabung sebagai rekan perjalanan')}else if(s.join==='kael'){S.kaelOn=1;save();toast('Kael bergabung sebagai rekan perjalanan')}else{S.eiraOn=1;save();toast('Eira bergabung sebagai rekan perjalanan')}next()}
    else if(s.ifname){const ok=nm().trim().toLowerCase()===s.ifname.toLowerCase();steps.splice(i,0,...((ok?s.yes:s.no)||[]));next()}   // v2.3: cabang bila nama pemain sama dengan nama tokoh
    else if(s.stage){ST.l=s.stage[0]||null;ST.r=s.stage[1]||null;ST.g=null;ST.throne=s.throne?1:0;next()}   // atur penghuni panggung sebelum narasi
    else if(s.leave){const w=s.leave;if(w==='all'||w==='r')ST.r=null;if(w==='all'||w==='g')ST.g=null;if(w==='all'||w==='l')ST.l=S&&S.name&&!o.noMc?mcl():null;next()}   // karakter keluar panggung
    else if(s.grace){   // penyerahan Rahmat: satu karakter di tengah, cahaya turun
      const gk=s.grace==='mc'?mcl():s.grace;ST.l=gk;ST.r=ST.g=null;
      show(`<div class="scene"></div>${spx(gk,'pt l on ctr')}<div class="story"><b></b><p>${T(s.t||'')}</p><div class="hint">ketuk untuk lanjut</div></div>`,BG,'story');
      app.onclick=null;try{Cine.grace(app,app.querySelector('.sp.pt'),s.grace==='mc'?'mc':'hero')}catch(e){console.error(e)}
      setTimeout(()=>{if(scene==='story')app.onclick=next},1400);
    }else if('mode' in s){ST.mode=s.mode;ST.orb=null;ST.r=null;ST.g=null;ST.l=S&&S.name&&!o.noMc?mcl():null;next()}
    else if(s.bg&&!s.choice){BG=s.bg;ST.l=ST.r=ST.g=null;ST.throne=0;next()}
    else if(s.setup){
      app.onclick=null;nameScene(app,(n,x)=>{mk(n,x);save();next()});
    }else if(s.exile){S.exiled=1;ST.ex=1;save();ST.l=mcl();ST.g=ST.r=null;next()
    }else if(s.light||s.cry||s.grow){
      app.onclick=null;clearFaces();(s.light?lightScene:s.cry?cryScene:(a,f)=>growScene(a,S.g,f))(app,next);
    }else if(s.choice){
      app.onclick=null;
      const prev=BG;if(s.bg)BG=s.bg;   // latar layar pilihan mengikuti isi pilihan (mis. lambang kerajaan)
      const wk=s.who?(s.who==='mc'?mcl():s.who):null;   // v2.2.1: tokoh yang dimaksud teks pilihan tampil di panggung
      show(`<div class="scene"></div>${wk?spx(wk,'pt '+(s.side||'r')+' on'):''}${s.cap?`<div class="chcap">${T(s.cap)}</div>`:''}${s.obj?`<div class="chobjs${wk?' sd-'+(s.side||'r'):''}">${s.obj.map(o=>Cine.chObj(o)).join('')}</div>`:''}<div class="col chbtn">${s.choice.map((c,k)=>`<button data-k="${k}">${s.ico&&s.ico[k]?`<span class="cbi">${Cine.chObj(s.ico[k],1)}</span>`:''}<span>${c[0]}</span></button>`).join('')}</div>`,BG,'story');
      app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
        const c=s.choice[b.dataset.k];applyChoice(c[1]);
        const br=[...(c[2]||[])];if(s.bg||br.some(x=>x&&x.bg))br.push({bg:prev});   // adegan cabang punya latar sendiri, setelahnya latar kembali
        steps.splice(i,0,...br);ST.l=ST.r=ST.g=null;next();
      });
    }else if(s.gift){
      const g=s.gift;S.gold+=g.gold||0;S.mats.batu+=g.batu||0;S.dia+=g.dia||0;S.kir.push({t:Date.now(),from:'ibu'});save();
      toast(`Kiriman Tanpa Nama: +${g.gold||0} emas, +${g.batu||0} Batu Asah`);next();
    }else if(s.battle){app.onclick=null;battle({foe:FOES[s.battle],img:'aurelian',me:'malzereth',deck:PROLOG_DECK,pmax:150,prolog:1,tutorial:1},()=>next())}
  };
  next();
}

/* ---------- kartu dan pertarungan ---------- */
const R1=v=>Math.round((+v||0)*10)/10;
const desc=(c,b={patk:0,matk:0,blk:0})=>[c.d&&`${isMagic(c)?'Sihir':'Fisik'} ${Math.floor(c.d+(isMagic(c)?b.matk:b.patk)||0)}${c.x?` x${c.x}`:''}`,c.b&&`Blok ${R1(c.b+b.blk)}`,c.heal&&`Pulih ${c.heal}`,c.self&&`-${c.self} HP`,c.draw&&`Tarik ${c.draw}`,c.st&&Object.entries(c.st).map(([k,v])=>`${STX[k].n} ${v}`).join(', '),c.dbl&&`${STX[c.dbl].n} x2`,c.ms&&Object.entries(c.ms).map(([k,v])=>`${STX[k].n} +${v}`).join(', '),c.pw==='steel'&&`Bertahan +${c.pv} blok`,c.pw==='thorn'&&`Balas ${c.pv} damage`,c.dx&&`Serang ${c.dx} per energi`,c.eg&&`Energi +${c.eg} sekarang`,c.nrg&&(c.eg?`${c.nrg>0?'+':''}${c.nrg} depan`:`Energi ${c.nrg>0?'+':''}${c.nrg} depan`),c.nx&&'Kartu berikutnya gratis',c.sh&&(c.sh>0?'Raja Iblis +1':'Raja Iblis -1')].filter(Boolean).join(', ');
const GL={pois:'<path d="M6 1C6 1 2.5 5 2.5 7.4a3.5 3.5 0 007 0C9.5 5 6 1 6 1z"/>',burn:'<path d="M6 1c.6 2 3 3 3 5.6A3 3 0 013 6.6C3 5.5 3.8 5 4 4c.8.6 1 1 1.2 1.6C5.6 4.2 5.4 2.4 6 1z"/>',weak:'<path d="M6 11L1.5 5.5h3V1h3v4.5h3z"/>',vuln:'<path d="M6 1l4.5 1.5v3.2c0 2.6-1.8 4.3-4.5 5.3C3.3 10 1.5 8.3 1.5 5.7V2.5z" fill-opacity=".55"/><path d="M6 2l-1 3 2 1-1 4" fill="none" stroke="#000" stroke-width=".9"/>',str:'<path d="M6 1l4.5 5.5h-3V11h-3V6.5h-3z"/>',regen:'<path d="M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z"/>',steel:'<path d="M6 1l4.5 1.5v3.2c0 2.6-1.8 4.3-4.5 5.3C3.3 10 1.5 8.3 1.5 5.7V2.5z"/>',thorn:'<path d="M6 .5l1.3 3.7 3.7.3-2.9 2.4 1 3.7L6 8.5 2.9 10.6l1-3.7L1 4.5l3.7-.3z"/>'};
/* v2.6: deskripsi kartu ringkas = chip ikon + angka (bukan kalimat), supaya gambar kartu dan battle tetap terlihat.
   Teks lengkap ada di tooltip tekan-lama (data-full) dan di layar detail kartu. Setiap chip membawa data-kw supaya tekan-lama menjelaskan istilahnya. */
const sv=k=>`<svg viewBox="0 0 12 12" aria-hidden="true">${GL[k]}</svg>`,uim=n=>`<img src="assets/ui/${n}.png" alt="">`;
const chip=(cls,g,v,kwk,col)=>`<i class="cdc ${cls}"${kwk?` data-kw="${kwk}"`:''}${col?` style="--sc:${col}"`:''}>${g}<b>${v}</b></i>`;
const chips=(c,b={patk:0,matk:0,blk:0})=>{
  const m=isMagic(c),o=[];
  if(c.d)o.push(chip(m?'mg':'ph',uim(m?'atk_magic':'atk'),`${Math.floor(c.d+(m?b.matk:b.patk)||0)}${c.x?`x${c.x}`:''}`,m?'sih':'fis'));
  if(c.dx)o.push(chip(m?'mg':'ph',uim(m?'atk_magic':'atk'),`${c.dx}/E`,m?'sih':'fis'));
  if(c.b)o.push(chip('bk',uim('blk'),R1(c.b+b.blk),'blk'));
  if(c.heal)o.push(chip('hl',uim('hp'),c.heal));
  if(c.self)o.push(chip('sf',uim('hp'),'-'+c.self));
  if(c.draw)o.push(chip('dr',uim('deck'),c.draw,'draw'));
  if(c.st)for(const k in c.st)o.push(chip('stx',sv(k),c.st[k],k,STX[k].col));
  if(c.dbl)o.push(chip('stx',sv(c.dbl),'x2',c.dbl,STX[c.dbl].col));
  if(c.ms)for(const k in c.ms)o.push(chip('stx',sv(k),'+'+c.ms[k],k,STX[k].col));
  if(c.pw)o.push(chip('stx',sv(c.pw),c.pv,c.pw,STX[c.pw].col));
  if(c.eg)o.push(chip('en',uim('bolt'),'+'+c.eg,'eng'));
  if(c.nrg)o.push(chip('en',uim('bolt'),`${c.nrg>0?'+':''}${c.nrg}›`,'eng'));
  if(c.nx)o.push(chip('en',uim('bolt'),'0','eng'));
  if(c.sh)o.push(chip('sh',sv('thorn'),c.sh>0?'+1':'-1'));
  return o.join('');
};
const qa2=t=>String(t).replace(/"/g,'&quot;');
const cardBtn=(k,extra='',o={})=>{const c=o.c||cdat(k),lv=o.base?1:clvOf(k),cc=o.cost!=null?o.cost:c.c,cb=CARDS[k].c,cs=c.xc?'':cc<cb?' dn':cc>cb?' hi':'';return `<button class="card t-${c.t}${o.sel?' sel':''}${o.lk?' lk':''}${c.sp?' spc':''}" ${extra} data-nm="${qa2(c.n)}" data-full="${qa2(desc(c,o.b))}"><span class="c${cs}">${c.xc?'X':cc}</span>${c.t==='kuasa'?'<i class="once" data-kw="once">SEKALI</i>':''}${o.ord?`<span class="o">${o.ord}</span>`:''}<img src="assets/cards/${cimg(k)}.png" alt=""><span class="n">${c.n}</span><span class="d cs">${chips(c,o.b)}</span>${lv>1?`<span class="lv">Lv${lv}</span>`:''}${c.r!=null?`<i class="rb" style="background:${CRAR[c.r][1]}"></i>`:''}</button>`};

function battle(o,done){
  app.onclick=null;fxOn();
  const bn=o.bonus||{patk:0,matk:0,blk:0},BN=k=>bn[k]||0,EF=k=>(bn.ef&&bn.ef[k])||0,D=k=>o.prolog?CARDS[k]:cdat(k),FF=FOEFX[o.foe.id||o.img]||FOEFX._;
  let KING=!o.prolog&&!o.awaken&&!!(S&&S.kingOn);   // Raja Iblis: hotbar ultimate. Terkunci sampai stage 10 (o.awaken: Golem dilawan normal, Raja Iblis muncul lewat cut scene setelah Golem kalah)
  const B={kg:0,hp:o.pmax,max:o.pmax,blk:0,en:ENERGI,mx:ENERGI,pc:0,fr:false,pile:shuf(o.deck),hand:[],disc:[],q:[],turn:1,log:'',cast:'',ecast:null,busy:0,over:0,played:0,taken:0,s:{},pw:{},nrg:0,ex:[],e:{n:o.foe.n,hp:o.foe.hp,max:o.foe.hp,b:0,s:{},acts:o.foe.acts,pd:o.foe.pd||0,md:o.foe.md||0}};
  const TR=(!o.prolog&&o.foe.tr)||{};   // v1.9: sifat musuh (data.js TRAIT)
  let AUTO=!o.prolog&&!!cfg.auto;   // auto-battle: pengaturan tersimpan di perangkat, mati sendiri bila kalah
  const SP={p:sprite(o.me||mc(),''),e:sprite(o.img||o.foe.id,'')};if(FLIPFOE.has(o.img||o.foe.id))SP.e.classList.add('fl');   // sprite asli menghadap kanan: balik agar menghadap MC
autoBlink(SP.p);autoBlink(SP.e);
  const WC=(()=>{const c=sl=>{const i=!o.prolog&&S&&S.eq&&S.eq[sl]&&ITEM(S.eq[sl]);if(!i||!TPL[i.t])return '#ffffff';return RAR[i.r!=null?i.r:TPL[i.t].r][1]};return o.prolog?{melee:'#ffffff',bow:'#ffffff',magic:'#c060ff'}:{melee:c('pedang'),bow:c('panah'),magic:c('tongkat')}})();
  const HAS=true;   // tongkat/perisai/pedang dipakai juga di prolog (Malzereth merapal dengan tongkat, Aurelian membawa pedang), sama seperti battle di game
  /* v0.9w: simulasi antrean. Kartu dimainkan berurutan saat Akhiri giliran, jadi biaya tiap kartu dihitung berurutan:
     xc = memakai semua energi sisa pada posisinya, eg = tambah energi setelah dimainkan, nx = kartu berikutnya gratis (kecuali kartu X).
     o.lim = batas kartu per giliran (cincin energi). Mengembalikan null bila antrean tidak bisa dibayar. */
  const sim=q=>{
    let en=B.en,fr=B.fr;const cs=[];
    if(B.pc+q.length>(o.lim||99))return null;
    for(const c of q){const d=D(c.k);let cost;
      if(d.xc){cost=en;if(cost<1)return null}
      else{cost=fr?0:d.c;if(cost>en)return null}
      fr=!!d.nx;en+=(d.eg||0)-cost;cs.push(cost)}
    return{en,fr,cs}};
  const left=()=>{const r=sim(B.q);return r?r.en:0};
  const canAdd=c=>!!sim([...B.q,c]);
  const kdmg=()=>kingDmg({lv:S.lv,hp:B.max,atk:kAtk(bn),blk:bn.blk,shadow:S.shadow,tier:shTier(S.shadow)});
  const kgHtml=()=>{const full=B.kg>=KMAX,dis=B.busy||B.over||!full;
    return `<button class="dkg${full?' full':''}" id="dkg" ${dis?'disabled':''} aria-label="Raja Iblis ${B.kg} dari ${KMAX}"><span class="dkp">${Array.from({length:KMAX},(_,i)=>`<i class="${i<B.kg?'on':''}"></i>`).join('')}</span><span class="dkl">${full?`RAJA IBLIS <b>${kdmg()}</b> · ketuk`:`Raja Iblis ${B.kg}/${KMAX}`}</span></button>`};
  const kgGhost=()=>`<div class="dkg ph" aria-hidden="true"><span class="dkp">${Array.from({length:KMAX},()=>'<i></i>').join('')}</span><span class="dkl">&nbsp;</span></div>`;   // penyeimbang tinggi: musuh punya ruang kosong yang sama dengan hotbar Raja Iblis, jadi kedua sprite sama tinggi
  const fitNames=()=>app.querySelectorAll('.bt .nm span,.hand .card .n').forEach(e=>{let f=parseFloat(getComputedStyle(e).fontSize);const mn=e.closest('.card')?7.5:9;while(e.scrollWidth>e.clientWidth+1&&f>mn){f-=.5;e.style.fontSize=f+'px'}});   // nama panjang mengecil, tidak turun baris
  const draw=n=>{for(let k=0;k<n;k++){if(!B.pile.length){B.pile=shuf(B.disc);B.disc=[]}if(B.pile.length)B.hand.push({k:B.pile.pop()})}};
  const startTurn=()=>{B.lastD=null;if(TR.armor)B.e.b=Math.max(B.e.b,TR.armor);B.blk=EF('tiap');B.fd=0;B.mx=Math.max(0,ENERGI+(o.en||0)+B.nrg+(B.turn===1?EF('napas'):0));B.en=B.mx;B.nrg=0;B.pc=0;B.fr=false;B.disc.push(...B.hand.map(c=>c.k));B.hand=[];B.q=[];if(EF('racun'))addSt(B.e,'pois',EF('racun'));draw(5+EF('tarik'))};   // v2.0: efek item, set, dan perk atribut
  const act=()=>{const a=B.e.acts[(B.turn-1)%B.e.acts.length];if(TR.grow&&a.d)return{...a,d:a.d+(B.turn-1)*TR.grow};return o.prolog&&a.d?{...a,d:a.d+Math.max(0,B.turn-3)*15}:a};   // prolog: Aurelian makin kuat tiap giliran, supaya pertarungan pasti berakhir
  const skill=a=>a.d?FF.a:FF.b;   // [efek, nama skill]
  /* ---- status v0.9u ---- */
  // GL (glyph status) sekarang di tingkat modul, dipakai juga oleh chip kartu
  const dfB=(k,v)=>`<i class="stb dfc" data-df="${k}" style="--sc:${k==='p'?'#e0b070':'#c49bff'}">${k==='p'?`<svg viewBox="0 0 12 12" aria-hidden="true">${GL.steel}</svg>`:'<img class="dfi" src="assets/ui/mdf.png" alt="">'}<b>${v}%</b></i>`;
  const trB=(k,v)=>`<i class="stb dfc" data-tr="${k}" style="--sc:${TRAIT[k].col}"><svg viewBox="0 0 12 12" aria-hidden="true">${GL[TRAIT[k].gl]}</svg><b>${TRAIT[k].v(v)}</b></i>`;
  const trRow=()=>Object.keys(TR).length?`<div class="sts trs">${Object.entries(TR).map(([k,v])=>trB(k,v)).join('')}</div>`:'';
  const trTip=k=>info(`<h3 style="color:${TRAIT[k].col};margin:0 0 .3rem">Sifat: ${TRAIT[k].n}</h3><p>${TRAIT[k].t(TR[k])}</p>`);
  const dfRow=()=>o.prolog?'':`<div class="sts">${dfB('p',B.e.pd||0)}${dfB('m',B.e.md||0)}</div>`;
  const dfTip=k=>{const m=k==='m',v=m?(B.e.md||0):(B.e.pd||0),n=m?'Sihir':'Fisik',pn=BN('pen');info(`<h3 style="color:${m?'#c49bff':'#e0b070'};margin:0 0 .3rem">DEF ${n} musuh ${v}%</h3><p>${v>0?`Damage ${n.toLowerCase()} dari kartumu berkurang ${v}%.${pn>0?` Tembus ${f1(pn)}% mengurangi DEF ini.`:''}`:v<0?`Musuh lemah terhadap damage ${n.toLowerCase()}: damage kartumu naik ${-v}%.`:'Tidak ada pengurangan atau tambahan.'}</p>`)};
  const stB=(k,n,pre='')=>`<i class="stb" data-st="${k}" style="--sc:${STX[k].col}"><svg viewBox="0 0 12 12" aria-hidden="true">${GL[k]}</svg><b>${pre}${n}</b></i>`;
  const stRow=(s,pw)=>{const h=[...Object.keys(s).filter(k=>s[k]>0).map(k=>stB(k,s[k])),...Object.keys(pw||{}).filter(k=>pw[k]>0).map(k=>stB(k,pw[k]))].join('');return `<div class="sts">${h}</div>`};
  const addSt=(w,k,n)=>{w.s[k]=(w.s[k]||0)+n;if(w.s[k]<=0)delete w.s[k]};
  const decay=(w,ks)=>ks.forEach(k=>{if(w.s[k]){w.s[k]--;if(w.s[k]<=0)delete w.s[k]}});
  const abn=c=>isMagic(c)?BN('matk'):BN('patk');   // Serangan Fisik atau Serangan Sihir, menurut jenis kartu
  const emul=c=>(1+EF(isMagic(c)?'pm':'pf')/100)*(B.e.hp<=B.e.max*.4?1+EF('buru')/100:1);   // v2.0: Amarah Baja/Gema Arkana (menurut jenis kartu) dan Naluri Pemburu
  const pdmg=(v,c)=>Math.max(0,Math.floor((v+abn(c)+(B.s.str||0))*(B.s.weak?.75:1)*(B.e.s.vuln?1.5:1)*emul(c)));
  const foeMit=(v,c)=>v<=0?0:Math.max(1,Math.floor(v*defMul(isMagic(c)?(B.e.md||0):(B.e.pd||0),BN('pen'))));   // DEF Fisik/Sihir musuh, dikurangi Tembus. DEF negatif = musuh lemah
  const lifeSteal=dm=>{const L=BN('lif');if(L<=0||dm<=0)return;B.lfAcc=(B.lfAcc||0)+dm*L/100;const g=Math.floor(B.lfAcc);if(g<=0)return;B.lfAcc-=g;const hh=Math.min(B.max-B.hp,g);if(hh>0){B.hp+=hh;render();const Q=pos();pop(Q.p,'+'+hh,{cls:'heal'})}};   // Hisap Darah
  const critOn=()=>BN('crit')>0&&Math.random()*100<Math.min(100,BN('crit'));   // peluang kritis dari perlengkapan
  const critMul=()=>1.5+BN('cdm')/100;   // damage kartu pemain: Kuat, Lemah (pemain), Rapuh (musuh)
  const eDmg=a=>Math.max(0,Math.floor((a.d+(B.e.s.str||0))*(B.e.s.weak?.75:1)*(B.s.vuln?1.5:1)*(TR.rage&&B.e.hp<=B.e.max/2?1.4:1)));
  const eHit=a=>{if(!a.d)return 0;const v=eDmg(a);return v<=0?0:Math.max(1,Math.round(v*(1-Math.min(60,a.m?BN('mdef'):BN('pdef'))/100)))};   // damage akhir setelah DEF Fisik (serangan biasa) atau DEF Sihir (a.m)
  const dotFoe=v=>{B.e.hp=Math.max(o.prolog?1:0,B.e.hp-v)};   // damage status: menembus blok
  const dotMe=v=>{const h0=B.hp;B.hp=o.prolog?Math.max(1,h0-v):h0-v;B.taken+=h0-B.hp;return h0-B.hp};
  const saveMe=async()=>{if(B.hp>0||o.prolog||B.tk||!EF('tekad'))return false;B.tk=1;B.hp=Math.max(1,Math.ceil(B.max*EF('tekad')/100));B.blk=0;render();const Q=pos();pop(Q.p,'Tekad Terakhir!',{cls:'txt',dy:-60});pop(Q.p,'+'+B.hp,{cls:'heal'});pulse(Q.p);sfx('heal');await sleep(600);return true};   // v2.0: Tekad Terakhir, sekali per battle
  const stNames=(m,pre='')=>Object.entries(m).map(([k,v])=>`${STX[k].n} ${pre}${v}`).join(', ');
  const intent=()=>{const a=act(),v=a.d?eHit(a):a.b,ex=[...Object.entries(a.st||{}).map(([k,n])=>stB(k,n)),...Object.entries(a.ms||{}).map(([k,n])=>stB(k,n,'+'))].join('');return `<div class="ih">${ic(a.d?aIc(skill(a)[0]):'blk','ei')}<b>${v}</b>${a.d?`<i class="ty ${a.m?'m':'p'}">${a.m?'Sihir':'Fisik'}</i>`:'<i class="ty b">Blok</i>'}</div><span class="in2">${skill(a)[1]}</span>${ex?`<div class="ix">${ex}</div>`:''}`};   // v2.6: 3 baris rapi: angka+tipe, nama serangan, status
  /* DOT musuh: di awal giliran musuh (setelah kartu pemain selesai) */
  const tickFoe=async()=>{
    const s=B.e.s;if(!s.pois&&!s.burn)return null;
    B.cast='';B.ecast=null;B.log='Racun dan api bekerja...';render();
    for(const [k,n] of [['pois',s.pois||0],['burn',s.burn?3:0]]){
      if(!n)continue;dotFoe(n);render();const P=pos();pop(P.e,'-'+n,{cls:'dmg',size:.95});flick(P.e);Act.hurt(P.e,1,n/8);sfx('hurt');
      if(B.e.hp<=0){await sleep(300);return 'win'}
      await sleep(380);
    }
    decay(B.e,['pois','burn']);render();return null;
  };
  /* status pemain: DOT dan Regen di awal giliran pemain (setelah musuh bergerak) */
  const tickMe=async()=>{
    const s=B.s;
    for(const [k,n0] of [['pois',s.pois||0],['burn',s.burn?3:0]]){
      if(!n0)continue;const n=Math.max(0,n0-Math.round(BN(k==='pois'?'pres':'fres')));const dm=dotMe(n);render();const P=pos();
      if(dm>0){pop(P.p,'-'+dm,{cls:'dmg',size:.95});flick(P.p);Act.hurt(P.p,-1,dm/6);sfx('hurt')}
      if(B.hp<=0&&!(await saveMe()))return 'lose';await sleep(380);
    }
    decay(B,['pois','burn']);
    if(BN('reg')>0){B.regAcc=(B.regAcc||0)+BN('reg');const g=Math.floor(B.regAcc);if(g>0){B.regAcc-=g;const hh=Math.min(B.max-B.hp,g);if(hh>0){B.hp+=hh;render();const P=pos();pop(P.p,'+'+hh,{cls:'heal'});pulse(P.p);await sleep(220)}}}
    if(s.regen){const hh=Math.min(B.max-B.hp,s.regen);B.hp+=hh;s.regen--;if(s.regen<=0)delete s.regen;render();const P=pos();if(hh>0){pop(P.p,'+'+hh,{cls:'heal'});pulse(P.p);sfx('heal')}await sleep(300)}
    return null;
  };
  const stTip=k=>info(`<h3 style="color:${STX[k].col};margin:0 0 .3rem">${STX[k].n}</h3><p>${STX[k].t}</p>`);
  /* Bangkit: kalah di battle biasa boleh bangkit sekali dengan HP 40% lewat iklan (1x per battle). Tidak di prolog/tutorial. */
  const finish=r=>{
    if(r!=='lose'||o.prolog||B.rv)return fin(r);
    B.rv=1;B.busy=1;AUTO=false;
    const m=document.createElement('div');m.className='modal';m.style.zIndex=60;
    m.innerHTML=`<div class="mb"><h2>Kau tumbang</h2><p class="sub" style="margin:0">Bangkit sekali dengan 40% HP dan lanjutkan pertarungan.</p><div class="row" style="width:100%"><button class="adb ready" id="rvy">${ic('ad','s')}${adLbl('Bangkit','HP pulih 40%','1x per pertarungan')}</button><button id="rvn">Menyerah</button></div></div>`;
    document.body.appendChild(m);
    m.querySelector('#rvn').onclick=()=>{m.remove();fin('lose')};
    m.querySelector('#rvy').onclick=()=>adGate('rv',null,()=>{m.remove();
      B.hp=Math.max(1,Math.ceil(B.max*.4));B.blk=0;delete B.s.pois;delete B.s.burn;B.over=0;B.cast='';B.ecast=null;
      B.turn++;startTurn();B.busy=0;B.log='Bangkit!';render();toast('Bangkit dengan HP 40%');autoKick()});
  };
  const fin=r=>{
    if(r==='win'&&o.awaken&&!B.awk){B.awk=1;B.busy=1;awakenCut().catch(e=>console.error(e)).then(()=>fin('win'));return}   // stage 10: Golem kalah, lanjut cut scene Raja Iblis
    AUTO=false;if(r==='lose'&&!o.prolog&&cfg.auto){cfg.auto=0;saveCfg();toast('Auto-battle dimatikan karena kalah.')}
    B.over=1;B.busy=0;render();document.querySelectorAll('.tut').forEach(e=>e.remove());if(r==='win')Act.cheer(pos().p);else Act.emote(pos().p,'hurt',2500);if(r==='win')sfx('win');else if(!o.prolog)sfx('lose');
    setTimeout(()=>{fxOff();done(r,B)},r==='win'?1000:r==='lose'&&o.prolog?900:700)};
  const hitFoe=(v)=>{const ab=Math.min(B.e.b,v),dm=v-ab;B.e.b-=ab;B.e.hp=Math.max(o.prolog?1:0,B.e.hp-dm);return{ab,dm}};
  const pos=()=>{const f=el=>{const bw=el.querySelector('.bw'),r=bw.getBoundingClientRect();return{el,bw,x:r.left+r.width/2,y:r.top+r.height*.58,w:r.width,h:r.height}};return{p:f(SP.p),e:f(SP.e)}};
  const popDmg=(t,r,mg)=>{if(r.dm>0)pop(t,'-'+r.dm,{cls:mg?'dmg mag':'dmg',size:1+Math.min(r.dm,120)/110});if(r.ab>0)pop(t,r.ab,{cls:'blk',icon:'blk',dy:r.dm>0?4:-30})};
  /* tutorial prolog: kotak panduan + sorotan, maju saat pemain melakukan langkahnya */
  const TUT=o.tutorial?[
    {w:'ok',sel:()=>app.querySelector('.side:last-child .intent.in'),t:'<b>Selamat datang.</b> Ini pertarungan kartu. Angka di atas Aurelian adalah serangannya. Ia menebas sebesar angka itu di akhir giliran.'},
    {w:'pick',sel:()=>[...app.querySelectorAll('.hand .card')].find(b=>!b.classList.contains('t-bertahan')),t:'Ketuk satu <b>kartu serang</b> di tanganmu untuk memilihnya. Ketuk lagi untuk membatalkan.'},
    {w:'ok',sel:()=>app.querySelector('.side:first-child .intent'),t:'Energimu 3 tiap giliran. Angka kuning di pojok kartu adalah biayanya. Kartu yang tidak cukup energi jadi redup. Energi yang tidak terpakai tidak hangus: tiap 1 energi sisa jadi 3 blok.'},
    {w:'pickblk',sel:()=>app.querySelector('.hand .card.t-bertahan'),t:'Pilih juga kartu <b>Tameng</b>. Blok menahan serangan musuh sebelum mengenai HP-mu.',skip:()=>!B.hand.some(c=>D(c.k).b)},
    {w:'end',sel:()=>$('#end'),t:'Sekarang ketuk <b>Akhiri giliran</b>. Kartumu dimainkan berurutan, lalu musuh membalas.'},
    {w:'ok',min:2,sel:null,t:'Blok hilang tiap giliran baru. Kartu yang sudah dipakai masuk tumpukan buangan dan diacak ulang saat tumpukan habis.'},
    {w:'ok',min:2,sel:null,t:'<b>Gelombang Gelap</b> memakai 2 Energi tetapi menyerang 80. Atur energimu: banyak kartu murah, atau satu kartu kuat.'},
    {w:'ok',min:3,sel:null,t:'Perhatikan HP-mu. Bertarunglah sebaik mungkin, Malzereth. Aurelian ternyata jauh lebih kuat dari yang kau kira.'}
  ]:[];
  let tI=0;
  const tutDraw=()=>{
    document.querySelectorAll('.tut').forEach(e=>e.remove());
    if(!o.tutorial||B.over)return;
    let st=TUT[tI];
    while(st&&((st.skip&&st.skip())||(st.w==='pick'&&B.q.length)||(st.w==='pickblk'&&B.q.some(c=>D(c.k).b)))){tI++;st=TUT[tI]}
    if(!st||(st.min&&B.turn<st.min)||B.busy)return;
    const box=document.createElement('div');box.className='tut';
    box.innerHTML=`${st.t}<div class="tr2">${st.w==='ok'?'<button class="pri" data-tn>Mengerti</button>':''}<button data-ts>Lewati tutorial</button></div>`;
    document.body.appendChild(box);
    const el=st.sel&&st.sel();if(el)el.classList.add('tuthl');
    const n=box.querySelector('[data-tn]');if(n)n.onclick=()=>{tI++;tutDraw()};
    box.querySelector('[data-ts]').onclick=()=>{tI=99;tutDraw()};
  };
  /* Divine Judgement: dipicu saat HP Raja Iblis 50 atau kurang. Raja Iblis pasti kalah. */
  const judgement=async()=>{
    B.cast='';B.ecast=null;B.log='';render();
    await TO(divine(pos()),9000).catch(()=>{});
    const Pp=pos();[Pp.p.el,Pp.e.el].forEach(e=>e.getAnimations().filter(x=>!x.animationName).forEach(x=>x.cancel()));
    B.hp=0;B.e.b=0;render();return finish('lose');
  };
  /* ---- daftar isi tumpukan (ketuk Tarik / Buang / Habis). Urutan tarik tidak ditampilkan, hanya isinya. ---- */
  const pileView=kind=>{
    const T={pile:['Tumpukan Tarik','Kartu yang akan kamu tarik. Urutannya acak, jadi hanya isinya yang terlihat. Bila habis, tumpukan Buang diacak ulang ke sini.',B.pile],
      disc:['Tumpukan Buang','Kartu yang sudah dipakai atau tidak terpakai di giliran. Diacak ulang jadi tumpukan Tarik saat Tarik habis.',B.disc],
      ex:['Kartu Habis','Kartu kuasa yang sudah dimainkan. Keluar dari dek sampai battle selesai.',B.ex]}[kind];
    const cnt={};T[2].forEach(k=>cnt[k]=(cnt[k]||0)+1);
    const ks=Object.keys(cnt).sort((a,b)=>D(a).t.localeCompare(D(b).t)||D(a).n.localeCompare(D(b).n));
    info(`<h3 style="margin:0 0 .2rem">${T[0]} <span class="mut">(${T[2].length})</span></h3><p class="mut" style="margin:0 0 .5rem;font-size:.76rem">${T[1]}</p>${ks.length?`<div class="plist">${ks.map(k=>{const d=D(k);return `<div class="pli t-${d.t}"><span class="c">${d.xc?'X':d.c}</span><img src="assets/cards/${cimg(k)}.png" alt=""><div><b>${d.n}</b><small>${kw(desc(d,bn))}</small></div><em>x${cnt[k]}</em></div>`}).join('')}</div>`:'<p class="mut">Kosong.</p>'}`);
  };
  /* ---- preview damage: angka akhir tiap kartu serang di antrean, setelah Kuat, Lemah (pemain) dan Rapuh (musuh). Buff dari kartu di depannya ikut dihitung. ---- */
  const qPrev=()=>{
    const r=sim(B.q);if(!r)return[];const ps={...B.s},es={...B.e.s};
    return B.q.map((c,i)=>{const d0=D(c.k),d=d0.xc?{...d0,d:(d0.dx||0)*r.cs[i]}:d0;let pv=null;
      if(d.d){const base=d.d+abn(d);pv={v:foeMit(Math.max(0,Math.floor((base+(ps.str||0))*(ps.weak?.75:1)*(es.vuln?1.5:1)*emul(d))),d),n:d.x||1,base:foeMit(Math.floor(base),d)}}
      if(d.dbl&&es[d.dbl])es[d.dbl]*=2;
      for(const k in d.st)es[k]=(es[k]||0)+d.st[k];
      for(const k in d.ms)ps[k]=(ps[k]||0)+d.ms[k];
      return pv})};
  /* ---- auto-battle: memilih kartu sendiri tiap giliran. Mencari urutan terbaik dari kartu di tangan, lalu mengetuk Akhiri giliran.
     Prioritas: menang giliran ini, bertahan hidup, damage, lalu buff dan status. Kartu pilihan moral (sh: Kutukan, Doa Pemulihan) tidak pernah dimainkan otomatis. ---- */
  const autoEval=q=>{
    const r=sim(q);if(!r)return null;
    let eh=B.e.hp,eb=B.e.b,hp=B.hp,blk=B.blk,sc=0,nrg=0;
    const es={...B.e.s},ps={...B.s},pw={...B.pw};
    q.forEach((c,i)=>{const d0=D(c.k),d=d0.xc?{...d0,d:(d0.dx||0)*r.cs[i]}:d0;
      if(d.d){for(let j=0;j<(d.x||1);j++){const v=foeMit(Math.max(0,Math.floor((d.d+abn(d)+(ps.str||0))*(ps.weak?.75:1)*(es.vuln?1.5:1)*emul(d))),d),ab=Math.min(eb,v);eb-=ab;eh-=v-ab;sc+=(v-ab)+ab*.25}}
      if(d.dbl&&es[d.dbl])es[d.dbl]*=2;
      for(const k in d.st)es[k]=(es[k]||0)+d.st[k];
      for(const k in d.ms)ps[k]=(ps[k]||0)+d.ms[k];
      if(d.pw)pw[d.pw]=(pw[d.pw]||0)+d.pv;
      if(d.nrg)nrg+=d.nrg;
      if(d.b)blk+=d.b+bn.blk+(d.t==='bertahan'?(pw.steel||0):0);
      if(d.heal)hp+=Math.min(B.max-hp,d.heal);
      if(d.self)hp-=d.self;
      if(d.draw)sc+=d.draw*2;
    });
    blk+=r.en*SISA_BLOK;
    const dot=(es.pois||0)+(es.burn?3:0);
    if(eh-dot<=0)return 1e6-q.length*5+hp;   // musuh mati giliran ini
    const a=act(),inc=a.d?Math.max(0,Math.floor((a.d+(B.e.s.str||0))*(es.weak?.75:1)*(ps.vuln?1.5:1))):0;
    hp-=Math.max(0,inc-blk);
    if(a.d&&pw.thorn)sc+=pw.thorn;
    if(hp<=0)sc-=1e5-hp;else sc+=(hp-B.hp)*1.3;
    const val=s=>(s.pois||0)*Math.min(s.pois||0,4)*.5+(s.burn||0)*2.4+(s.vuln||0)*3+(s.weak||0)*1.5;
    sc+=val(es)-val(B.e.s);
    sc+=((ps.str||0)-(B.s.str||0))*4+((ps.regen||0)-(B.s.regen||0))*1.8+((pw.steel||0)-(B.pw.steel||0))*2.5+((pw.thorn||0)-(B.pw.thorn||0))*(a.d?2.5:.8)+nrg*2.5;
    return sc-q.length*.01};
  const autoBest=()=>{
    const cand=B.hand.filter(c=>!D(c.k).sh&&B.q.indexOf(c)<0).slice(0,8);
    let best=[...B.q],bs=autoEval(best),nodes=0;if(bs==null)bs=-Infinity;
    const go=(q,rest)=>{
      if(nodes++>30000)return;
      const sc=autoEval(q);if(sc!=null&&sc>bs){bs=sc;best=q}
      const seen=new Set();
      for(let i=0;i<rest.length;i++){if(seen.has(rest[i].k))continue;seen.add(rest[i].k);
        const q2=[...q,rest[i]];if(!sim(q2))continue;
        go(q2,rest.filter((_,j)=>j!==i))}
    };
    go([...B.q],cand);return best};
  const autoNote=()=>toast('Auto-battle aktif. Matikan Auto untuk main sendiri.');
  const autoTurn=async()=>{
    if(!AUTO||B.busy||B.over||B.auto)return;B.auto=1;
    try{
      await sleep(550);
      if(KING&&B.kg>=KMAX&&AUTO&&!B.busy&&!B.over){await kingGo();if(B.over||!AUTO)return}
      for(let it=0;it<4&&AUTO&&!B.busy&&!B.over;it++){   // ulang: kartu Tarik membuka kartu baru di tangan
        const best=autoBest();if(!best||best.length<=B.q.length)break;
        for(const c of best.slice(B.q.length)){
          if(!AUTO||B.busy||B.over)return;
          if(B.hand.indexOf(c)<0||B.q.indexOf(c)>=0||!canAdd(c))break;
          toggle(c);await sleep(320)}
      }
      if(AUTO&&!B.busy&&!B.over){await sleep(380);if(AUTO&&!B.busy&&!B.over){B.auto=0;endTurn()}}
    }finally{B.auto=0}
  };
  const autoKick=()=>{if(AUTO&&!o.prolog&&!B.over&&!B.busy&&!B.auto)autoTurn().catch(e=>{console.error(e);B.auto=0})};
  const render=()=>{
    const L=left(),SM=sim(B.q)||{en:0,fr:B.fr,cs:[]},QP=qPrev(),QT=QP.reduce((t,x)=>t+(x?x.v*x.n:0),0);
    const autoBtn=`<button class="autob${AUTO?' on':''}" id="auto" aria-pressed="${AUTO}" aria-label="Auto-battle ${AUTO?'nyala':'mati'}">${ic('play','s')}<span>Auto</span><i>${AUTO?'Nyala':'Mati'}</i></button>`;
    show(`<div class="bt"><div class="side">
      <div class="nm"><span>${o.prolog?'Malzereth':nm()}</span></div><div class="bar p hp"><i style="width:${Math.max(0,B.hp)/B.max*100}%"></i><em>${Math.max(0,B.hp)}/${B.max}</em></div>${KING?kgHtml():''}
      <div class="zn"><div class="stz">${B.blk?`<div class="bk" aria-label="Blok ${R1(B.blk)}">${ic('blk')}<b>${R1(B.blk)}</b></div>`:''}${stRow(B.s,B.pw)}</div>
      <div class="intent en2"><div class="egy${L<=0?' z':''}${B.mx>ENERGI||L>B.mx?' hi':B.mx<ENERGI?' lo':''}" aria-label="Energi ${L} dari ${B.mx}">${ic('bolt','s')}<b>${L}</b><small>/${B.mx}</small></div><div class="piles">${L>0&&!B.over&&!B.busy?`<span class="pl sisa" title="Energi sisa diubah jadi blok">${ic('blk','s')}<em>Sisa jadi blok</em><b>+${L*SISA_BLOK}</b></span>`:''}<div class="prow"><button class="pl tarik" data-pile="pile" title="Lihat isi tumpukan tarik" aria-label="Lihat tumpukan tarik, ${B.pile.length} kartu">${ic('deck','s')}<em>Tarik</em><b>${B.pile.length}</b></button><button class="pl buang" data-pile="disc" title="Lihat isi tumpukan buang" aria-label="Lihat tumpukan buang, ${B.disc.length} kartu">${ic('trash','s')}<em>Buang</em><b>${B.disc.length}</b></button>${B.ex.length?`<button class="pl habis" data-pile="ex" title="Lihat kartu yang habis dipakai" aria-label="Lihat kartu habis, ${B.ex.length} kartu">${ic('cross','s')}<em>Habis</em><b>${B.ex.length}</b></button>`:''}</div></div></div><div class="spx" data-s="p"></div></div></div>
      <div class="mid"><div class="cast">${B.cast?`<img src="assets/cards/${cimg(B.cast)}.png" alt="">`:B.ecast?`<img class="ec" src="assets/ui/${B.ecast.i}.png" alt="">`:''}<span>${B.log}</span></div>
      <div class="queue">${B.q.length?B.q.map((c,i)=>{const p=QP[i];return `<button class="chip t-${D(c.k).t}${D(c.k).draw?' fx':''}" data-q="${i}" aria-label="${D(c.k).n}${p?`, damage ${p.v}${p.n>1?` kali ${p.n}`:''}`:''}"><img src="assets/cards/${cimg(c.k)}.png" alt=""><b>${i+1}</b>${p?`<i class="dp${p.v>p.base?' up':p.v<p.base?' dn':''}">${p.v}${p.n>1?`x${p.n}`:''}</i>`:''}</button>`}).join('')+(QT>0?`<span class="qtot" title="Total damage antrean (sebelum blok musuh)">${ic('atk','s')}<b>${QT}</b></span>`:''):(B.busy||B.over?'':`<span class="hintq">${AUTO&&!o.prolog?'Auto-battle bermain untukmu.':'Pilih kartu, lalu ketuk Akhiri giliran.'}</span>`)}</div></div>
      <div class="side"><div class="nm"><span>${o.prolog?B.e.n.split(',')[0]:B.e.n}</span></div><div class="bar hp"><i style="width:${Math.max(0,B.e.hp)/B.e.max*100}%"></i><em>${Math.max(0,B.e.hp)}/${B.e.max}</em></div>
      <div class="zn"><div class="stz">${B.e.b?`<div class="bk" aria-label="Blok musuh ${R1(B.e.b)}">${ic('blk')}<b>${R1(B.e.b)}</b></div>`:''}${dfRow()}${trRow()}${stRow(B.e.s)}</div>
      ${B.over||B.busy?'':`<div class="plan"><div class="ilab">Rencana musuh</div><div class="intent in ${act().d?'atk':'def'}">${intent()}</div></div>`}<div class="spx" data-s="e"></div></div></div></div>
      <div class="hand">${B.hand.map((c,i)=>{const sel=B.q.indexOf(c)+1,d=D(c.k),ok=sel||canAdd(c);return cardBtn(c.k,`data-i="${i}" ${B.busy||B.over||!ok?'disabled':''}`,{c:d,sel:!!sel,ord:sel,b:bn,lk:!ok,cost:sel?(SM.cs[sel-1]!=null?SM.cs[sel-1]:d.c):(SM.fr?0:d.c)})}).join('')}<div class="endc">${o.prolog?'':autoBtn}<button class="pri${B.q.length?' rdy':''}" id="end" ${B.over||B.busy?'disabled':''}>${ic('play','ei')}<span class="et">Akhiri<br>giliran</span>${B.q.length?`<small>${B.q.length} kartu</small>`:''}</button></div></div>`,BG,'battle');fitNames();
    app.querySelector('.spx[data-s=p]').replaceWith(SP.p);app.querySelector('.spx[data-s=e]').replaceWith(SP.e);
    SP.p.classList.toggle('dead',B.hp<=0);SP.e.classList.toggle('dead',B.e.hp<=0&&!B.cut);
    app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(AUTO&&!o.prolog)return autoNote();toggle(B.hand[+b.dataset.i])});
    app.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(AUTO&&!o.prolog)return autoNote();toggle(B.q[+b.dataset.q])});
    app.querySelectorAll('[data-st]').forEach(b=>b.onclick=e=>{e.stopPropagation();stTip(b.dataset.st)});
    app.querySelectorAll('[data-df]').forEach(b=>b.onclick=e=>{e.stopPropagation();dfTip(b.dataset.df)});
    app.querySelectorAll('[data-tr]').forEach(b=>b.onclick=e=>{e.stopPropagation();trTip(b.dataset.tr)});
    $('#end').onclick=()=>{if(AUTO&&!o.prolog)return autoNote();endTurn()};
    app.querySelectorAll('[data-pile]').forEach(b=>b.onclick=e=>{e.stopPropagation();pileView(b.dataset.pile)});
    const au=$('#auto');if(au)au.onclick=()=>{AUTO=!AUTO;cfg.auto=AUTO?1:0;saveCfg();sfx('click');render();if(AUTO)autoKick()};
    const kb=$('#dkg');if(kb)kb.onclick=kingGo;
    tutDraw();
  };
  const undo=c=>{   // batalkan kartu (dan kartu yang tadi ditarik olehnya) tanpa mengunci kartu tarik
    const qi=B.q.indexOf(c);if(qi>=0)B.q.splice(qi,1);
    if(c.drew){const dr=c.drew;c.drew=null;dr.forEach(x=>{undo(x);const hi=B.hand.indexOf(x);if(hi>=0){B.hand.splice(hi,1);B.pile.push(x.k)}})}
  };
  const toggle=c=>{
    if(!c||B.busy||B.over)return;const d=D(c.k);
    if(B.q.indexOf(c)>=0){undo(c);while(B.q.length&&!sim(B.q))undo(B.q[B.q.length-1])}   // batal kartu pemberi energi atau gratis: kartu di belakangnya yang tak terbayar ikut keluar
    else{if(!canAdd(c))return;B.q.push(c);if(d.draw){const n0=B.hand.length;draw(d.draw);c.drew=B.hand.slice(n0);sfx('draw')}}
    render();
  };
  /* satu kartu: efek visual tiap bagian (serang, blok, pulih, tarik), angka muncul di posisi target */
  const playCard=async c=>{
    const d0=D(c.k),f=CFX[c.k]||{},parts=[];
    const cost=Math.max(0,Math.min(B.en,d0.xc?B.en:(B.fr?0:d0.c)));   // biaya nyata: kartu X memakai semua energi sisa, kartu setelah Fokus Penuh gratis
    const d=d0.xc?{...d0,d:(d0.dx||0)*cost}:d0;
    B.fr=!!d0.nx;B.pc++;B.en+=(d0.eg||0)-cost;if(d0.xc)parts.push(`${cost} energi`);
    B.played++;if(KING)B.kg=Math.min(KMAX,B.kg+Math.max(1,cost));B.hand.splice(B.hand.indexOf(c),1);(d.t==='kuasa'?B.ex:B.disc).push(c.k);B.q.shift();B.cast=c.k;B.ecast=null;B.log=d.n;render();
    let P=pos();
    if(CARDS[c.k].rek||CARDS[c.k].r===5){await TO(cutIn(c.k,mc()),3200).catch(()=>{});P=pos()}   // v2.7.3: splash art kartu rekan / Immortal
    if(d.d){
      let v=pdmg(d.d,d);const n=d.x||1,an=f.a||'slash',kd=Act.catOf(an),mgc=isMagic(d),cross=B.lastD!=null&&B.lastD!==mgc;   // v1.9: Kombo Silang
      if(cross)v=Math.floor(v*(1+KOMBO));B.lastD=mgc;
      let bk=0;if(!B.fd){B.fd=1;if(EF('buka')){v=Math.floor(v*(1+EF('buka')/100));bk=1}}   // v2.0: Serangan Pembuka
      const ctl=await TO(Act.open(kd,P.p,P.e,{prop:HAS,col:WC[kd]||'#fff',name:an,power:Math.max(1,cost)}),3500).catch(()=>null);
      if(cross){P=pos();pop(P.e,`Kombo Silang +${Math.round(KOMBO*100)}%`,{cls:'txt',dy:-64});sfx('ok')}
      if(bk){P=pos();pop(P.e,`Pembuka +${EF('buka')}%`,{cls:'txt',dy:-84})}
      for(let i=0;i<n;i++){
        if(ctl)await TO(ctl.strike(()=>TO(atkFx(an,ctl.from(),P.e,i,n,{}),3500),i,n),5000).catch(()=>{});
        const cr=critOn(),vv=foeMit(cr?Math.floor(v*critMul()):v,d),r=hitFoe(vv);render();P=pos();popDmg(P.e,r,isMagic(d));if(cr){pop(P.e,'Kritis!',{cls:'txt',dy:-46});sfx('heavy')}flick(P.e);Act.hurt(P.e,1,r.dm/8);lifeSteal(r.dm);
        if(TR.thorn&&!mgc&&r.dm+r.ab>0){const t=Math.min(TR.thorn,Math.max(0,B.hp-1));if(t>0){B.hp-=t;B.taken+=t;render();P=pos();pop(P.p,'-'+t,{cls:'dmg',size:.85,dy:-14});flick(P.p);sfx('hurt')}}   // sifat Duri: hanya serangan Fisik
        if(B.e.hp<=0){B.log=`${d.n}: ${v}${n>1?`x${n}`:''} damage`;if(ctl)await TO(ctl.close(),1500).catch(()=>{});return 'win'}
        if(n>1)await sleep(60);
      }
      if(ctl)await TO(ctl.close(),1500).catch(()=>{});
      parts.push(`${v}${n>1?`x${n}`:''} damage`);
    }
    if(d.st||d.dbl){
      const nm=[];
      if(d.dbl){const n0=B.e.s[d.dbl]||0;if(n0){addSt(B.e,d.dbl,n0);nm.push(`${STX[d.dbl].n} x2`)}else nm.push(`tanpa ${STX[d.dbl].n}`)}
      for(const k in d.st){addSt(B.e,k,d.st[k]);nm.push(`${STX[k].n} +${d.st[k]}`)}
      if(!d.d&&f.s)await TO(atkFx(f.s,P.p,P.e,0,1,{}),3500).catch(()=>{});
      render();P=pos();pop(P.e,nm.join(', '),{cls:'txt'});pulse(P.e);parts.push(nm.join(', '));await sleep(200);
    }
    if(d.ms||d.pw||d.nrg||d.eg||d.nx){
      const nm=[];await blkFx(f.k||'focus',P.p);
      for(const k in d.ms){addSt(B,k,d.ms[k]);nm.push(`${STX[k].n} +${d.ms[k]}`)}
      if(d.pw){B.pw[d.pw]=(B.pw[d.pw]||0)+d.pv;nm.push(`${STX[d.pw].n} +${d.pv}`)}
      if(d.eg)nm.push(`Energi +${d.eg}`);
      if(d.nrg){B.nrg+=d.nrg;nm.push(`Energi ${d.nrg>0?'+':''}${d.nrg} giliran depan`)}
      if(d.nx)nm.push('Kartu berikutnya gratis');
      render();P=pos();pop(P.p,nm.join(', '),{cls:'txt'});pulse(P.p);parts.push(nm.join(', '));await sleep(200);
    }
    if(d.b){const v=d.b+bn.blk+(d.t==='bertahan'?(B.pw.steel||0):0);const g=Act.guardOn(P.p,{shield:HAS,col:'#9fd0ff'});await blkFx(f.b||'shield',P.p);B.blk+=v;render();P=pos();pop(P.p,'+'+R1(v),{cls:'blk',icon:'blk'});pulse(P.p);parts.push(`blok +${v}`);await sleep(180);await g.off(200)}
    if(d.heal){await blkFx(f.h||'heal',P.p);B.hp=Math.min(B.max,B.hp+d.heal);render();P=pos();pop(P.p,'+'+d.heal,{cls:'heal'});pulse(P.p);Act.emote(P.p,'happy',700);parts.push(`pulih ${d.heal}`)}
    if(d.draw){await blkFx('focus',P.p);P=pos();pop(P.p,`Tarik ${d.draw}`,{cls:'txt'});parts.push(`tarik ${d.draw}`)}
    if(d.self){await blkFx('selfhit',P.p);{const h0=B.hp;B.hp=h0-d.self;B.taken+=h0-B.hp}render();P=pos();pop(P.p,'-'+d.self,{cls:'dmg'});flick(P.p);Act.hurt(P.p,-1,1);parts.push(`-${d.self} HP`)}
    if(d.sh&&!o.prolog){S.shadow+=d.sh;save()}
    B.log=`${d.n}: ${parts.join(', ')||'dipakai'}`;render();
    if(B.hp<=0&&!(await saveMe()))return 'lose';   // v2.0.1: kartu yang melukai diri juga memicu Tekad Terakhir
    await sleep(340);
  };
  /* ultimate Raja Iblis: hotbar penuh lalu diketuk. Bukan bagian dari antrean kartu dan tidak memakai energi. Damage menembus blok musuh. */
  const kingGo=async()=>{
    if(!KING||B.busy||B.over||B.kg<KMAX)return;
    B.busy=1;B.kg=0;B.cast='';B.ecast=null;B.log='Raja Iblis bangkit...';render();sfx('click');
    const dmg=kdmg();let r=null;
    const onHit=()=>{
      const had=B.e.b;B.e.b=0;r=hitFoe(dmg);render();const P=pos();
      pop(P.e,'-'+r.dm,{cls:'dmg',size:1.9});if(had>0)pop(P.e,'Tembus blok',{cls:'txt',dy:-34});
      flick(P.e);Act.hurt(P.e,1,6);
    };
    try{
      const ok=await Promise.race([kingUltimate(pos,onHit).then(()=>1),new Promise(x=>setTimeout(()=>x(0),16000))]);
      if(!ok)kingAbort();
    }catch(e){console.error(e);kingAbort()}
    if(!r){const had=B.e.b;B.e.b=0;r=hitFoe(dmg)}
    B.log=`Raja Iblis: ${dmg} damage, menembus blok`;
    if(B.e.hp<=0){render();return finish('win')}
    B.busy=0;render();
  };
  /* stage 10: Golem dilawan normal (bisa mati, MC bisa kalah). Hanya bila Golem kalah, cut scene ini diputar:
     serangan terakhir MC dibalas Golem sampai HP MC tinggal 1, MC pingsan, Golem hendak menghabisi, pelindung Raja Iblis memental-kannya,
     lalu Raja Iblis menyerang dan Golem mati. Damage cut scene tidak dihitung ke syarat bintang. */
  const awakenCut=async()=>{
    const {ring,glow,burst,screen}=FXP,who=nm();
    B.cut=1;B.cast='';B.ecast=null;B.q=[];B.log='';B.e.b=0;B.e.hp=1;render();
    const cap=async(t,ms)=>{const d=document.createElement('div');d.className='awcap';d.textContent=t;document.body.appendChild(d);await sleep(ms);d.remove()};
    const cancelAnim=el=>{try{el.getAnimations().filter(x=>!x.animationName).forEach(x=>x.cancel())}catch(e){}};
    let P=pos();await sleep(450);
    /* 1. serangan terakhir MC */
    await cap(`${who} mengerahkan sisa tenaganya untuk serangan terakhir...`,1500);
    const an='slash',c1=await TO(Act.open('melee',P.p,P.e,{prop:HAS,col:WC.melee||'#fff',name:an,power:3}),3500).catch(()=>null);
    if(c1)await TO(c1.strike(()=>TO(atkFx(an,c1.from(),P.e,0,1,{}),3500),0,1),5000).catch(()=>{});
    P=pos();pop(P.e,'Ditangkis!',{cls:'txt'});sfx('wall');Act.brace(P.e,500);
    await sleep(450);if(c1)await TO(c1.close(),1500).catch(()=>{});
    /* 2. Golem menangkis dan membalas tiga kali sampai HP MC tinggal 1 */
    await cap('Golem menangkis, lalu membalas dengan hantaman bertubi-tubi!',1300);
    P=pos();const h0=B.hp,N=3,c2=await TO(Act.open(Act.catOf('golemslam'),P.e,P.p,{enemy:true,prop:EPROP.has(o.foe.id||o.img),col:'#ffd8a0',name:'golemslam',power:1}),3500).catch(()=>null);
    for(let i=0;i<N;i++){
      if(c2)await TO(c2.strike(()=>TO(atkFx('golemslam',c2.from(),P.p,i,N,{}),3500),i,N),5000).catch(()=>{});
      const prev=B.hp;B.hp=i===N-1?1:Math.max(1,Math.round(h0-(h0-1)*(i+1)/N));render();P=pos();
      if(prev>B.hp)pop(P.p,'-'+(prev-B.hp),{cls:'dmg',size:1.4+i*.3});
      flick(P.p);Act.hurt(P.p,-1,6+i*2);shake(10+i*5,320);sfx('hurt');await sleep(380);
    }
    if(c2)await TO(c2.close(),1500).catch(()=>{});
    /* 3. MC pingsan, Golem mengangkat tinjunya */
    P=pos();setFace(P.p.el,'hurt');P.p.el._busy=true;
    const dE=P.e.x>P.p.x?1:-1;
    P.p.el.animate&&P.p.el.animate([{transform:'none'},{transform:`translate(${dE*46}px,26px) rotate(${-dE*76}deg)`}],{duration:700,fill:'forwards',easing:'ease-in'});
    await cap(`${who} ambruk. Kesadarannya padam.`,1600);
    P=pos();
    P.e.el.animate&&P.e.el.animate([{transform:'none'},{transform:`translate(${dE*8}px,-34px) scale(1.1)`}],{duration:900,fill:'forwards',easing:'ease-out'});
    await cap('Golem mengangkat tinjunya untuk serangan terakhir...',1500);
    /* 4. pelindung Raja Iblis memental-kan Golem */
    P=pos();const sz=Math.max(150,P.p.w*1.2),ar=document.createElement('div');ar.className='awaura';
    ar.style.cssText=`left:${P.p.x-sz/2}px;top:${P.p.y-sz/2}px;width:${sz}px;height:${sz}px`;document.body.appendChild(ar);
    P.e.el.animate&&P.e.el.animate([{transform:`translate(${dE*8}px,-34px) scale(1.1)`},{transform:`translate(${-dE*30}px,16px) scale(1.12)`}],{duration:240,fill:'forwards',easing:'ease-in'});
    await sleep(240);
    sfx('nova');screen('#f0d4ff',.85,420);shake(22,650);
    ring(P.p.x,P.p.y,{col:'#d9a0ff',size:sz*1.6,w:8,dur:700,from:.2});glow(P.p.x,P.p.y,{col:'#b45cff',size:sz*1.8,dur:900});burst(P.p.x,P.p.y,{n:28,col:'#b45cff',dist:220,size:11});
    ar.animate&&ar.animate([{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1)',offset:.3},{opacity:1,transform:'scale(1)'}],{duration:1500,fill:'forwards'});
    P.e.el.animate&&P.e.el.animate([{transform:`translate(${-dE*30}px,16px) scale(1.12)`},{transform:`translate(${dE*120}px,-50px) rotate(${dE*22}deg)`,offset:.45},{transform:`translate(${dE*70}px,6px) rotate(${dE*8}deg)`}],{duration:900,fill:'forwards',easing:'ease-out'});
    flick(P.e);pop(P.e,'Terpental!',{cls:'txt'});sfx('heavy');
    await sleep(1000);
    await cap('Aura gelap menyelimuti tubuh yang tak sadarkan diri itu...',1600);
    /* 5. Raja Iblis menyerang, Golem mati */
    ar.remove();P=pos();[P.p.el,P.e.el].forEach(cancelAnim);P.p.el._busy=false;setFace(P.p.el,'idle');
    const onHit=()=>{B.e.b=0;B.e.hp=0;B.cut=0;render();const Q=pos();pop(Q.e,'MUSNAH',{cls:'dmg',size:2.1});flick(Q.e);Act.hurt(Q.e,1,10);shake(18,600)};
    try{const ok=await Promise.race([kingUltimate(pos,onHit).then(()=>1),new Promise(x=>setTimeout(()=>x(0),16000))]);if(!ok)kingAbort()}catch(e){console.error(e);kingAbort()}
    ar.remove();B.cut=0;B.e.b=0;B.e.hp=0;B.log='Raja Iblis menghabisi Golem';render();await sleep(600);
  };
  const endTurn=async()=>{
    if(B.busy||B.over)return;
    try{const r=await Promise.race([endTurn0(),new Promise(x=>setTimeout(()=>x('to'),30000))]);if(r==='to'){B.busy=0;B.ecast=null;if(!B.over)render()}}
    catch(e){console.error(e);B.busy=0;B.ecast=null;if(!B.over)render()}
  };
  const endTurn0=async()=>{
    B.busy=1;if(o.tutorial){const e=TUT.findIndex(x=>x.w==='end');if(tI<=e)tI=e+1}
    for(const c of [...B.q]){const r=await playCard(c);if(r)return finish(r)}
    if(B.en>0){   // v0.9w: energi sisa tidak hangus, tiap 1 energi jadi SISA_BLOK blok sebelum musuh bergerak
      const v=B.en*SISA_BLOK;B.en=0;B.cast='';B.ecast=null;B.log=`Sisa energi: blok +${v}`;render();let Q=pos();
      const g=Act.guardOn(Q.p,{shield:HAS,col:'#9fd0ff'});await blkFx('shield',Q.p);B.blk+=v;render();Q=pos();pop(Q.p,'+'+v,{cls:'blk',icon:'blk'});pulse(Q.p);await sleep(220);await g.off(200)}
    decay(B,['weak','vuln']);
    {const dr=await tickFoe();if(dr)return finish(dr)}
    if(TR.regen&&B.e.hp<B.e.max){const h=Math.min(B.e.max-B.e.hp,TR.regen);B.e.hp+=h;render();const Q=pos();pop(Q.e,'+'+h,{cls:'heal'});pulse(Q.e);sfx('heal');await sleep(320)}
    if(TR.rage&&!B.raged&&B.e.hp<=B.e.max/2){B.raged=1;const Q=pos();pop(Q.e,'Mengamuk!',{cls:'txt',dy:-50});sfx('heavy');shake(8,300);await sleep(380)}
    B.cast='';B.ecast=null;B.log=`${B.e.n} bergerak...`;render();await wait(380);
    if(o.prolog&&B.hp<=50){await wait(300);return judgement()}
    const a=act(),s=skill(a);let dv=a.d?eHit(a):0;const dodged=a.d&&BN('eva')>0&&Math.random()*100<Math.min(40,BN('eva'));if(dodged)dv=0;B.e.b=0;B.ecast={i:a.d?aIc(s[0]):'blk'};B.log=`${s[1]}: ${a.d?(dodged?'dielakkan':`serang ${dv}`):`bertahan ${a.b}`}`;render();
    let P=pos();
    if(a.d){
      const kd=Act.catOf(s[0]),g=B.blk>0?Act.guardOn(P.p,{shield:HAS,col:'#9fd0ff'}):null;
      const ctl=await TO(Act.open(kd,P.e,P.p,{enemy:true,prop:EPROP.has(o.foe.id||o.img),wp:(o.foe.id||o.img)==='penjaga'?'spear':(o.foe.id||o.img)==='rimba'?'rspear':'sword',col:'#ffd8a0',name:s[0],power:1}),3500).catch(()=>null);
      if(ctl)await TO(ctl.strike(()=>TO(atkFx(s[0],ctl.from(),P.p,0,1,{}),3500),0,1),5000).catch(()=>{});
      const ab=Math.min(B.blk,dv),dm0=dv-ab,h0=B.hp;B.blk-=ab;B.hp=o.prolog?Math.max(1,h0-dm0):h0-dm0;const dm=dm0;B.taken+=dm;render();P=pos();
      if(g)g.hit(dm);else if(dm>0)Act.hurt(P.p,-1,dm/6);
      if(dodged)pop(P.p,'Elak!',{cls:'txt',dy:-46});
      if(dm>0){pop(P.p,'-'+dm,{cls:'dmg',size:1+Math.min(dm,60)/70});flick(P.p);shake(Math.min(14,4+dm/3),260);sfx('hurt')}
      if(ab>0)pop(P.p,ab,{cls:'blk',icon:'blk',dy:dm>0?4:-30});
      await sleep(260);if(ctl)await TO(ctl.close(),1500).catch(()=>{});if(g)await g.off(200);
      if(a.st){for(const k in a.st)addSt(B,k,a.st[k]);render();P=pos();pop(P.p,stNames(a.st),{cls:'txt',dy:-60});await sleep(260)}
      if(B.pw.thorn){const t=B.pw.thorn;dotFoe(t);render();P=pos();pop(P.e,'-'+t,{cls:'dmg',size:.9});flick(P.e);Act.hurt(P.e,1,t/8);await sleep(300);if(B.e.hp<=0){render();return finish('win')}}
      if(EF('balas')&&dv>0&&!dodged){const t=EF('balas');dotFoe(t);render();P=pos();pop(P.e,'-'+t,{cls:'dmg',size:.9});flick(P.e);Act.hurt(P.e,1,t/8);await sleep(300);if(B.e.hp<=0){render();return finish('win')}}   // v2.0: Duri Baja
    }else{
      Act.brace(P.e,640);await blkFx(s[0],P.e,{});B.e.b+=a.b;render();P=pos();pop(P.e,'+'+a.b,{cls:'blk',icon:'blk'});
    }
    if(a.ms){for(const k in a.ms)addSt(B.e,k,a.ms[k]);render();P=pos();pop(P.e,stNames(a.ms,'+'),{cls:'txt',dy:-60});await sleep(260)}
    decay(B.e,['weak','vuln']);
    if(TR.swap&&B.turn%2===0){[B.e.pd,B.e.md]=[B.e.md,B.e.pd];render();const Q=pos();pop(Q.e,'Wujud berubah!',{cls:'txt',dy:-50});sfx('ok')}
    await wait(650);
    if(o.prolog&&B.hp<=50){await wait(200);return judgement()}
    if(B.hp<=0&&!(await saveMe()))return finish('lose');
    {const mr=await tickMe();if(mr)return finish(mr)}
    B.turn++;startTurn();B.ecast=null;B.busy=0;B.log='';render();autoKick();
  };
  if(!o.prolog&&!cfg.kwHint){cfg.kwHint=1;saveCfg();setTimeout(()=>toast('Tahan sebuah kartu untuk melihat teks lengkap dan arti istilahnya.'),900)}
  startTurn();render();autoKick();
}

/* ---------- peta stage, bintang, chest ---------- */
const actTxt=a=>(a.d?`${a.m?'Sihir':'Fisik'} ${a.d}`:`Bertahan ${a.b}`)+(a.st?' + '+Object.entries(a.st).map(([k,v])=>`${STX[k].n} ${v}`).join(', '):'')+(a.ms?' + '+Object.entries(a.ms).map(([k,v])=>`${STX[k].n} +${v}`).join(', '):'');
const pth=pts=>{let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6},${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6},${p2[0]} ${p2[1]}`}return d};
// syarat bintang: bintang 1 = menang, bintang 2 dan 3 = syarat tambahan per stage (data.js: star)
const cTxt=c=>({win:'Menangkan stage',turns:`Menang dalam ${c[1]} giliran atau kurang`,hp:`Menang dengan sisa HP ${c[1]}% atau lebih`,cards:`Pakai ${c[1]} kartu atau kurang`,taken:`Terima damage ${c[1]} atau kurang`})[c[0]];
const chk=(c,r)=>c[0]==='win'||(c[0]==='turns'?r.turn<=c[1]:c[0]==='hp'?r.hp/r.max*100>=c[1]:c[0]==='cards'?r.played<=c[1]:r.taken<=c[1]);
const conds=st=>[['win'],...st.star];
const rc=(i,h)=>`<div class="rc" style="--i:${i}">${h}</div>`;
function chestBar(){
  const ts=regStars(RV),mx=rgStages(RV).length*3;
  return `<div class="cb"><div class="tr"><i style="width:${ts/mx*100}%"></i></div>${chestsOf(RV).map((c,i)=>{const cl=S.claimed.includes(cid(c)),rd=ts>=c.s&&!cl;
    return `<button class="cc${cl?' got':''}${rd?' rdy':''}" data-c="${i}" style="left:${c.s/mx*100}%" aria-label="Chest ${c.s} bintang"><img src="assets/ui/chest${i}${cl?'o':''}.png" alt=""><span>${ic('star','x')}${c.s}</span></button>`}).join('')}</div>`;
}
function claimChest(i){
  const c=chestsOf(RV)[i];
  if(S.claimed.includes(cid(c)))return toast('Chest sudah diklaim');
  if(regStars(RV)<c.s)return toast(`Butuh ${c.s} bintang (kamu ${regStars(RV)})`);
  S.claimed.push(cid(c));dg().tix+=2;S.gold+=c.g;S.dia+=c.d;S.mats.batu+=c.b;S.mats.rune=(S.mats.rune||0)+(c.r||0);save();
  modal(`<img class="chbig" src="assets/ui/chest${i}o.png" alt=""><h2>Chest ${c.s} Bintang</h2><div class="gr">${rc(3,`${ic('tiket')}<b>+2</b>`)}${rc(0,`${ic('gold')}<b>+${c.g}</b>`)}${rc(1,`${ic('diamond')}<b>+${c.d}</b>`)}${rc(2,`${mi('batu')}<b>+${c.b}</b>`)}${c.r?rc(4,`${mi('rune')}<b>+${c.r}</b>`):''}</div>`,()=>stageMap(null));
}
function stageMap(sel){
  if(RV<0||RV>=REGIONS.length)RV=rgOf(Math.min(S.stage,STAGES.length-1));
  BG='map';const RG=REGIONS[RV],F0=RG.from,cur0=Math.min(Math.max(S.stage,F0),RG.to-1)-F0,RS=rgStages(RV),pts=RS.map(s=>s.p),ts=regStars(RV),mx=RS.length*3;
  const info=i=>{
    const st=STAGES[i],f=FOES[st.id],lock=i>S.stage,first=fresh(i),lc=RS.filter((o,j)=>j+F0!==i&&o.p[0]<40&&o.p[1]>35).length,rcn=RS.filter((o,j)=>j+F0!==i&&o.p[0]>60&&o.p[1]>35).length,right=true,ea=S.stars[st.id]||[];
    return `<div class="info ${right?'r':'l'}"><h3>${i-F0+1}. ${lock?'???':st.n}${st.boss?' <span class="boss">Bos</span>':''}</h3>
      ${lock?'<p>Terkunci. Menangkan stage sebelumnya untuk membuka.</p>':`<div class="mon">${img(st.id)}<div><p><b>${f.n}</b></p><p>HP ${f.hp}</p><p>${f.acts.map(actTxt).join(' → ')}</p><p class="dfl"><span class="dfp">DEF Fisik ${f.pd||0}%</span> <span class="dfm">DEF Sihir ${f.md||0}%</span></p>${f.tr?`<p class="trl">Sifat: ${trLine(f.tr)}</p>`:''}${(()=>{const pw=powerOf(stats()),c=pw>=st.rec?'#7bd88f':pw>=st.rec*.85?'#f3c969':'#ff7a7a';return `<p style="color:${c}">Power ${pw} / disarankan ${st.rec}</p>`})()}</div></div>
      <div class="sl">${conds(st).map((c,j)=>`<div class="sr${ea[j]?' on':''}">${ic(ea[j]?'star':'star_off')}<span>${cTxt(c)}</span></div>`).join('')}</div>
      <div class="gr s">${rc(0,`${ic('gold')}<b>${first?st.gold:Math.round(st.gold/2)}</b>`)}${rc(1,`${ic('exp')}<b>${first?st.exp:Math.round(st.exp/2)}</b>`)}${first?rc(2,`${ic('diamond')}<b>${st.dia}</b>`):''}${st.drop&&first?rc(3,`<img class="ic" src="assets/items/${TPL[st.drop].ic}.png" alt=""><b>${TPL[st.drop].n}</b>`):''}</div>`}
      <div class="row"><button class="pri" data-go="${i}" ${lock?'disabled':''}>${ic('play')}${first?'Lawan':'Ulangi'}</button><button id="cl" class="ib" aria-label="Tutup">${ic('cross')}</button></div></div>`};
  show(`<div class="scr">${hdr(RG.n,`${REGIONS.length>1?`<button class="ib rgb" data-rg="-1" aria-label="Wilayah sebelumnya" ${RV<1?'disabled':''}>‹</button><button class="ib rgb" data-rg="1" aria-label="Wilayah berikutnya" ${RV>=REGIONS.length-1?'disabled':''}>›</button>`:''}<span class="pill">${ic('star')}${ts}/${mx}</span>`)}${chestBar()}
    <div class="map rg${RV}" style="background-image:url(assets/${RG.bg==='map'?'bg_map':'bg_'+RG.bg}.png)"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="base" d="${pth(pts)}"/>${cur0>0?`<path class="prog" d="${pth(pts.slice(0,cur0+1))}"/>`:''}</svg>
    ${STAGES.map((s,i)=>i<F0||i>=RG.to?'':`<button class="node${s.boss?' boss':''}${i<S.stage&&!fresh(i)?' done':''}${i<S.stage&&fresh(i)?' cur':''}${i===S.stage?' cur':''}${i>S.stage?' lock':''}${sel===i?' sel':''}" data-n="${i}" style="left:${s.p[0]}%;top:${s.p[1]}%" aria-label="Stage ${i-F0+1}">${img(s.id)}<b>${i-F0+1}</b>${i<=S.stage?`<span class="ns">${[0,1,2].map(j=>ic((S.stars[s.id]||[])[j]?'star':'star_off')).join('')}</span>`:''}</button>`).join('')}
    ${sel!=null?info(sel):''}${S.stage===0&&RV===0&&sel==null?`<div class="tipmap" style="left:${STAGES[0].p[0]}%;top:${STAGES[0].p[1]}%">Ketuk stage 1 untuk mulai bertarung</div><i class="tiparr" style="left:${STAGES[0].p[0]}%;top:${STAGES[0].p[1]}%"></i>`:''}</div>
    ${S.stage>=RG.to&&RV>=REGIONS.length-1?'<p class="sub" style="margin:0;text-align:center">Wilayah ini tuntas. Wilayah berikutnya hadir di versi selanjutnya.</p>':''}</div>`,RG.bd||'cave');
  app.querySelectorAll('[data-rg]').forEach(b=>b.onclick=()=>{const n=RV+ +b.dataset.rg;if(n<0||n>=REGIONS.length)return;if(S.stage<REGIONS[n].need)return toast('Wilayah terkunci. Selesaikan wilayah sebelumnya.');RV=n;stageMap(null)});
  $('#b').onclick=menu;
  app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>stageMap(+b.dataset.n===sel?null:+b.dataset.n));
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>fight(+b.dataset.go));
  {const tp=app.querySelector('.tipmap');if(tp){const fit=()=>{const par=tp.offsetParent;if(!par)return;const m=parseFloat(tp.style.getPropertyValue('--tx'))||0,l=tp.offsetLeft-m-tp.offsetWidth/2,r=l+tp.offsetWidth;let dx=0;if(l<6)dx=6-l;else if(r>par.clientWidth-6)dx=par.clientWidth-6-r;tp.style.setProperty('--tx',dx+'px')};fit();requestAnimationFrame(fit);setTimeout(fit,150);setTimeout(fit,600)}}
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>claimChest(+b.dataset.c));
  const c=$('#cl');if(c)c.onclick=e=>{e.stopPropagation();stageMap(null)};
  const mp=$('.map');if(mp&&sel!=null)mp.addEventListener('click',e=>{if(e.target===mp||e.target.closest('svg'))stageMap(null)});
}
function fight(idx){
  if(S.deck.length<DMIN)return toast('Pasang minimal 1 kartu di menu Kartu.');
  if(S.deck.length>maxSkill())return toast(`Dek kelebihan: maksimal ${DMAX} kartu per match termasuk kartu senjata. Copot ${S.deck.length-maxSkill()} kartu di menu Kartu.`);
  const st=STAGES[idx],st0=stats();BG=stageBg(idx);
  const aw=st.id==='golem'&&!S.kingOn;   // stage 10: pengenalan mekanik Raja Iblis
  preCut([...S.deck,...spKeys()],mc());
  const run=()=>battle({foe:{...FOES[st.id],id:st.id},deck:[...S.deck,...spKeys()],pmax:st0.hp,bonus:withRes(st0,[...S.deck,...spKeys()]),en:st0.en,lim:st0.lim,...(aw?{awaken:1}:{})},(r,B)=>{
    if(r==='win'&&B.awk){S.kingOn=1;save();story(AWAKEN,()=>reward(st,idx,B))}
    else if(r==='win')reward(st,idx,B);
    else{show(`<div class="center"><h2>Kau mundur ke gua.</h2><p class="sub">Atur ulang dek, perlengkapan, atau naikkan stat lalu coba lagi.</p><button class="pri" id="b" style="margin-top:.8rem">${ic('back')}Kembali ke peta</button></div>`,BG);$('#b').onclick=()=>stageMap(idx)}
  });
  if(st.pre&&fresh(idx))story(st.pre,run);else run();
}
function reward(st,idx,B){
  const first=fresh(idx),f=first?1:.5,gold=Math.round(st.gold*f),exp=Math.round(st.exp*f);
  const res={turn:B.turn,hp:B.hp,max:B.max,played:B.played,taken:B.taken},cs=conds(st),ok=cs.map(c=>chk(c,res)),old=S.stars[st.id]||[0,0,0],ts0=regStars(rgOf(idx));
  const nw=ok.filter((v,i)=>v&&!old[i]).length;S.stars[st.id]=ok.map((v,i)=>v||!!old[i]);
  const dia=(first?st.dia:0)+nw;S.gold+=gold;S.dia+=dia;let lv=gainExp(exp),got=null,mat=0,rune=0,want=false;
  if(first){if(idx>=S.stage){S.stage=idx+1;RV=rgOf(Math.min(S.stage,STAGES.length-1))}else S.sk=S.sk.filter(k=>k!==st.id);if(st.drop){if(S.bag.length<60)got=add(st.drop);else mat+=2}mat+=st.boss?3:1;if(st.boss)rune+=2;want=true}
  else{if(Math.random()<.4)mat=1;if(Math.random()<.12)rune=1;if(Math.random()<.25)want=true}   // v1.8: Rune dari bos (pertama kali menang) dan 12% saat mengulang stage
  S.mats.batu+=mat;S.mats.rune=(S.mats.rune||0)+rune;qa('win');
  // v2.4: kartu skill tidak lagi jatuh dari battle stage. Sumbernya Dungeon Skill.
  const tk=0;   // v1.2: tiket tidak lagi dari stage; Dungeon punya 3 masuk gratis per hari
  save();
  const newChest=chestsOf(rgOf(idx)).some(c=>ts0<c.s&&regStars(rgOf(idx))>=c.s),wh=Math.random()<.35?whisper(S):'',R={cr:null,x2:0},CAP=5;
  const draw=()=>{
    let n=0;const m=R.x2?2:1,left=adLeft('dbl',CAP),wait=!!S.pendCard;
    show(`<div class="scr"><div class="rw"><div class="rl"><h2>${st.n} selesai</h2><small class="mut">${REGIONS[rgOf(idx)].n}</small><div class="sl">${cs.map((c,i)=>`<div class="sr${ok[i]?' on':''}" style="--i:${i}">${ic(ok[i]?'star':'star_off')}<span>${cTxt(c)}</span>${ic(ok[i]?'check':'cross','s')}</div>`).join('')}</div></div>
    <div class="rr"><div class="gr">${tk?rc(n++,`${ic('tiket')}<b>+1</b>`):''}${rc(n++,`${ic('gold')}<b>+${gold*m}</b>`)}${rc(n++,`${ic('exp')}<b>+${exp*m}</b>`)}${dia?rc(n++,`${ic('diamond')}<b>+${dia}</b>`):''}${mat?rc(n++,`${mi('batu')}<b>+${mat}</b>`):''}${rune?rc(n++,`${mi('rune')}<b>+${rune}</b>`):''}${got?rc(n++,`${itemImg(got)}<b>${TPL[got.t].n}</b>`):''}${R.cr?rc(n++,`<img class="ic" src="assets/cards/${cimg(R.cr.k)}.png" alt=""><b>${CARDS[R.cr.k].n}${R.cr.dup?` (sudah punya, +${R.cr.g} emas)`:' (kartu baru)'}</b>`):''}</div>
      ${lv?`<div class="lvup">${ic('up')}Level naik ke ${S.lv}! +${lv*SPL} Poin Stat</div>`:''}${newChest?`<div class="lvup">${ic('chest0')}Chest bintang baru bisa diklaim!</div>`:''}
      ${wh?`<div class="whisp"><b>Raja Iblis</b>${wh}</div>`:''}
      <div class="rbtn">${gold+exp>0&&!R.x2?`<button id="x2" class="adb${left>0?' ready':''}" ${left>0?'':'disabled'}>${ic('ad','s')}${adLbl('Gandakan',`+${gold} emas, +${exp} EXP`,`${left}/${CAP} hari ini`)}</button>`:''}<button class="pri" id="nx" ${wait?'disabled':''}>${ic('play')}${adLbl(wait?'Pilih kartu dulu':'Lanjut','','')}</button></div></div></div></div>`,stageBg(idx));
    $('#nx').onclick=()=>{if(S.pendCard)return;if(first&&st.post)story(st.post,()=>{save();stageMap(null)});else stageMap(null)};
    const x=$('#x2');if(x)x.onclick=()=>adGate('dbl',CAP,()=>{S.gold+=gold;lv+=gainExp(exp);R.x2=1;save();draw();toast(`+${gold} emas, +${exp} EXP`)});
  };
  draw();
  if(lv)setTimeout(()=>sfx('lvup'),450);
  if(S.pendCard)setTimeout(()=>pickCard(r=>{R.cr=r;draw()}),1100);
}

/* ---------- karakter (boneka equipment) + ransel ---------- */
const STN={hp:'HP',atk:'Serang',blk:'Blok'};
const sell=it=>8*(TPL[it.t].r+1)**2*(it.lv+1);
const itemRow=(tid,cost,btn,attrs,ok)=>{const t=TPL[tid],c=RAR[t.r][1];
  return `<div class="rowi"><div class="cell" style="border-color:${c}"><img src="assets/items/${t.ic}.png" alt=""></div><div class="ri"><b style="color:${c}">${t.n}</b><small>${RAR[t.r][0]}</small><div class="scs">${stChips(t)}</div>${t.card?`<small class="cd">${ic('deck','s')}${CARDS[t.card].n}: ${desc(CARDS[t.card])}</small>`:''}${t.en?`<small class="cd">${ic('bolt','s')}Energi +${t.en}, maks ${t.lim} kartu per giliran</small>`:''}</div><div class="rcst">${costs(cost)}</div><button class="pri" ${attrs} ${ok?'':'disabled'}>${btn}</button></div>`};
let ctab='bag',bagSel=null,bagF=null;
/* v2.7.3: filter dan urutan Ransel/Kartu (tidak disimpan di save). rd = rarity tinggi ke rendah, ra = rendah ke tinggi */
const FB={bs:'rd',br:null,bx:null,ks:'rd',kr:null,kt:null,kx:null};
const SRT_BAG=[['rd','Rarity ↓'],['ra','Rarity ↑'],['sk','Skor'],['lv','Level']],SRT_CARD=[['rd','Rarity ↓'],['ra','Rarity ↑'],['nm','Nama'],['co','Biaya'],['lv','Level']];
const nextSort=(L,cur)=>L[(L.findIndex(x=>x[0]===cur)+1)%L.length][0],sortLbl=(L,cur)=>L.find(x=>x[0]===cur)[1];
const fch=(attr,v,on,label,col)=>`<button class="fch${on?' on':''}"${col?` style="--rc:${col}"`:''} ${attr}="${v}">${label}</button>`;
const bagBar=()=>`<div class="fbar"><button class="fch srt" data-fb="s">⇅ ${sortLbl(SRT_BAG,FB.bs)}</button>${RAR.map((r,i)=>fch('data-fbr',i,FB.br===i,r[0].slice(0,3),r[1])).join('')}${fch('data-fbx','ef',FB.bx==='ef','✦ Efek')}${fch('data-fbx','set',FB.bx==='set','Set')}${fch('data-fbx','free',FB.bx==='free','Bebas')}</div>`;
const KTYPE=[['serang','Serang'],['sihir','Sihir'],['bertahan','Blok'],['gelap','Gelap'],['terang','Terang'],['kuasa','Kuasa']];
const cardBar=()=>`<div class="fbar kbar"><button class="fch srt" data-fk="s">⇅ ${sortLbl(SRT_CARD,FB.ks)}</button>${CRAR.map((r,i)=>fch('data-fkr',i,FB.kr===i,r[0].slice(0,3),r[1])).join('')}${KTYPE.map(([t,l])=>fch('data-fkt',t,FB.kt===t,l)).join('')}${fch('data-fkx','up',FB.kx==='up','▲ Upgrade')}${fch('data-fkx','dup',FB.kx==='dup','Duplikat')}</div>`;
/* ---------- v2.0: tampilan efek, set, perk atribut ---------- */
const fxTxt=b=>Object.entries(b).filter(([k])=>EFD[k]||SEC[k]).map(([k,v])=>EFD[k]?EFD[k].t(v):`${SEC[k][0]} ${v>0?'+':''}${f1(v)}${SEC[k][1]}`).join(' · ');
const efBlock=ef=>`<div class="kinfo efb2" style="border-color:${EFD[ef[0]].c}"><span><b style="color:${EFD[ef[0]].c}">${EFD[ef[0]].n}</b></span></div>`;
const setBar=(n,c)=>`<span class="sbar" style="--c:${c}" role="img" aria-label="Set ${n} dari 6">${[1,2,3,4,5,6].map(i=>`<i class="${i<=n?'on':''}${i===2||i===4||i===6?' ms':''}"></i>`).join('')}</span>`;
const setN=(set,slot)=>1+Object.entries(S.eq).filter(([sl,id])=>sl!==slot&&ITEM(id)&&ITEM(id).set===set).length;
const setBlock=it=>{const D=SETS[it.set],n=setN(it.set,TPL[it.t].slot);return `<div class="kinfo setb" style="border-color:${D.c}"><span><b style="color:${D.c}">${D.n}</b> ${setBar(n,D.c)}${D.b.filter(([need])=>n>=need).map(([need,b])=>`<br><small class="sbon"><em class="sn">${need}</em> ${fxTxt(b)}</small>`).join('')}</span></div>`};
const perkLbl=p=>{const k0=Object.keys(p.p.ef||{})[0];if(k0)return EFD[k0].n;return SEC[Object.keys(p.p.st)[0]][0]};
const perkRow=(k,st)=>`<div class="pks">${st.pk.list.filter(p=>p.a===k).map(p=>`<span class="pk${p.on?' on':''}${p.p.sp?' spc':''}" data-pk="${k}:${p.i}">${p.need}${p.p.sp?'\u2605':''} ${perkLbl(p)}</span>`).join('')}</div>`;
const balRow=st=>`<div class="pks"><span class="pk spc${st.pk.bal?' on':''}" data-pk="bal:0">Seimbang</span></div>`;
const fxSection=st=>{const ef=Object.entries(st.ef||{}).filter(([k])=>EFD[k]),sets=(st.sets||[]).map(x=>{const D=SETS[x.id];return `<div class="stat"><span style="color:${D.c}">Set ${D.n}</span><b>${x.n}/6${x.act.length?` \u00b7 aktif ${x.act.join('/')}`:''}</b></div>`}).join('');
  if(!ef.length&&!sets)return '';
  return `<div class="sh">Efek dan Set Aktif</div>${sets}${ef.map(([k,v])=>`<div class="stat"><span style="color:${EFD[k].c}">${EFD[k].n}<small class="hlp">${EFD[k].t(v)}</small></span></div>`).join('')}`};
const perkInfo=(a,i,st)=>{
  if(a==='bal'){const x=st.pk;return `<h3 style="margin:0 0 .3rem">Seimbang</h3><p>${fxTxt({...BAL.b.st,...BAL.b.ef})}</p><p class="mut">Aktif bila kelima atribut total minimal ${BAL.min} dan selisih atribut tertinggi dan terendah maksimal ${BAL.gap}. ${x.bal?'Sedang aktif.':'Belum aktif: '+x.balWhy+'.'}</p>`}
  const p=st.pk.list.find(x=>x.a===a&&x.i===+i),A=AT.find(x=>x.id===a);
  return `<h3 style="margin:0 0 .3rem">${A.n} ${p.need}${p.p.sp?' \u2605 Spesialis':''}</h3><p>${fxTxt({...p.p.st,...p.p.ef})}</p><p class="mut">${p.p.sp?`Aktif otomatis bila ${A.n} total minimal ${p.need} (Poin Stat + perlengkapan). `:`Aktif otomatis bila ${A.n} total minimal ${p.need} (Poin Stat + perlengkapan). `}${p.on?'Sedang aktif.':'Belum aktif: '+p.why+'.'}</p>`};
const rxC=it=>({g:40*(TPL[it.t].r+1),b:TPL[it.t].r}),reC=it=>({g:80*(TPL[it.t].r+1),r:[2,3,4,6][Math.max(0,TPL[it.t].r-3)]});
/* v2.5: tab Efek di Ransel = rincian efek bonus (efek item, set, perk atribut) tanpa mengubah tampilan Stat yang ringkas */
function fxView(st){
  const eqi=Object.values(S.eq).map(id=>ITEM(id)).filter(Boolean),keys=Object.keys(st.ef||{}).filter(k=>EFD[k]);
  const src=k=>{const o=[];
    eqi.filter(i=>i.ef&&i.ef[0]===k).forEach(i=>o.push(`${TPL[i.t].n} (${i.ef[1]})`));
    Object.keys(REKAN).filter(r=>S[r+'On']&&REKAN[r].ef[0]===k).forEach(r=>o.push(`Rekan ${REKAN[r].n} (${REKAN[r].ef[1]})`));
    (st.sets||[]).forEach(x=>SETS[x.id].b.forEach(([need,b])=>{if(x.n>=need&&b[k]!=null)o.push(`Set ${SETS[x.id].n} ${need} (${b[k]})`)}));
    (st.pk.list||[]).filter(p=>p.on&&p.p.ef&&p.p.ef[k]!=null).forEach(p=>o.push(`${AT.find(a=>a.id===p.a).n} ${p.need} (${p.p.ef[k]})`));
    if(st.pk.bal&&BAL.b.ef&&BAL.b.ef[k]!=null)o.push(`Seimbang (${BAL.b.ef[k]})`);
    return o};
  const efs=keys.map(k=>`<div class="fxr" style="--c:${EFD[k].c}"><b>${EFD[k].n}</b><span>${EFD[k].t(st.ef[k])}</span><small>Sumber: ${src(k).join(', ')||'-'}</small></div>`).join('');
  const sets=(st.sets||[]).map(x=>{const D=SETS[x.id];return `<div class="fxr" style="--c:${D.c}"><b>${D.n} ${setBar(x.n,D.c)}</b>${D.b.map(([need,b])=>`<span class="${x.n>=need?'':'off'}"><em class="sn${x.n>=need?' on':''}">${need}</em> ${fxTxt(b)}</span>`).join('')}</div>`}).join('');
  const pks=(st.pk.list||[]).filter(p=>p.on).map(p=>{const A=AT.find(a=>a.id===p.a);return `<span>${A.n} ${p.need}${p.p.sp?' \u2605':''}: ${fxTxt({...p.p.st,...p.p.ef})}</span>`}).join('')+(st.pk.bal?`<span>Seimbang: ${fxTxt({...BAL.b.st,...BAL.b.ef})}</span>`:'');
  const mate=(S.eiraOn?'<span>Panah Pengawas Eira: Kritis +7%, Tembus +5%, Naluri Pemburu +15%, kartu Hujan Panah</span>':'')+(S.kaelOn?'<span>Jerat Pemburu Kael: DEF Fisik +6%, Blok +4, Duri Baja 6, kartu Jerat Pemburu</span>':'')+(S.miraOn?'<span>Catatan Peneliti Mira: Serangan Sihir +7, DEF Sihir +6%, Napas Pertama +1, kartu Catatan Arkana</span>':'');
  return `<div class="fxv">${efs?`<h4>Efek aktif</h4>${efs}`:'<p class="mut">Belum ada efek bonus. Efek ada di item Epic ke atas, set perlengkapan, dan perk atribut.</p>'}${sets?`<h4>Set perlengkapan</h4>${sets}`:''}${pks?`<h4>Perk atribut aktif</h4><div class="fxr">${pks}</div>`:''}${mate?`<h4>Rekan</h4><div class="fxr">${mate}</div>`:''}</div>`}
function charView(tab){
  if(tab)ctab=tab;BG=NB='karakter';
  const st=stats(),x=Math.min(100,S.exp/need(S.lv)*100),eqIds=Object.values(S.eq),it=bagSel&&ITEM(bagSel),t=it&&TPL[it.t];
  const slotBtn=([k,l])=>{const i=S.eq[k]&&ITEM(S.eq[k]);return `<button class="slot${i?' fl':''}${bagF===k?' f':''}${i&&bagSel===i.id?' on':''}" data-s="${k}" aria-label="${l}"${i?` style="border-color:${rarC(i)};--rc:${rarC(i)}"`:''}><img class="${i?'':'ghost'}" src="assets/items/${i?TPL[i.t].ic:SIC[k]}.png" alt="">${i&&i.lv?`<small>+${i.lv}</small>`:''}</button>`};
  // item sampah: tidak dipakai dan skornya lebih rendah dari item yang dipakai di slot yang sama
  const junk=S.bag.filter(i=>{const cu=S.eq[TPL[i.t].slot],c=cu&&ITEM(cu);return c&&c!==i&&!eqIds.includes(i.id)&&score(i)<score(c)&&!i.ef&&!(i.set&&eqIds.some(e=>{const o=ITEM(e);return o&&o.set===i.set}))})  /* v2.0: item berefek dan calon potongan set tidak dianggap sampah */,junkGold=junk.reduce((n,i)=>n+sell(i),0);
  let main='';
  if(ctab==='bag'){
    const bagOk=i=>(!bagF||TPL[i.t].slot===bagF)&&(FB.br===null||TPL[i.t].r===FB.br)&&(!FB.bx||(FB.bx==='ef'?i.ef:FB.bx==='set'?i.set:!eqIds.includes(i.id)));
    const bagCmp=(a,b)=>FB.bs==='ra'?(TPL[a.t].r-TPL[b.t].r)||(score(b)-score(a)):FB.bs==='sk'?score(b)-score(a):FB.bs==='lv'?((b.lv||0)-(a.lv||0))||(TPL[b.t].r-TPL[a.t].r):(TPL[b.t].r-TPL[a.t].r)||(score(b)-score(a));
    const items=S.bag.filter(bagOk).sort(bagCmp),eqL=SLOTS.map(([sl])=>S.eq[sl]&&ITEM(S.eq[sl])).filter(Boolean),bgL=items.filter(i=>!eqIds.includes(i.id));   // v2.7.5: Terpasang urut slot tetap, tidak ikut filter/sortir   // v2.7.3: dipisah Terpasang / Tas seperti menu Dek
    let det='<p class="mut">Pilih item.</p>';
    if(it){
      const cs=istat(it),cu=S.eq[t.slot]&&S.eq[t.slot]!==it.id?istat(ITEM(S.eq[t.slot])):null,on=S.eq[t.slot]===it.id;
      const rows=SK.filter(k=>cs[k]||(cu&&cu[k])).map(k=>{const dl=cu?Math.round(((cs[k]||0)-(cu[k]||0))*10)/10:0;return `<div class="stat"><span>${SEC[k][0]}</span><b>+${f1(cs[k]||0)}${SEC[k][1]} ${dl?`<span class="${dl>0?'up':'dn'}">${dl>0?'▲':'▼'}${f1(Math.abs(dl))}</span>`:''}</b></div>`}).join('');
      const gc=25*(it.lv+1)*(1+t.r),bc=1+(it.lv>>1),can=it.lv<MAXLV;
      det=`<h3 style="color:${rarC(it)}">${t.n}${it.lv?` +${it.lv}`:''}</h3><div class="mut">${RAR[t.r][0]} · ${SLOTS.find(s=>s[0]===t.slot)[1]}${on?' · dipakai':''}</div>${rows}${it.ef?efBlock(it.ef):''}${it.set?setBlock(it):''}
        ${t.card?`<div class="kinfo">${ic('deck','s')}<span><b>${CARDS[t.card].n}</b> <small>${CARDS[t.card].c}E</small></span></div>`:''}
        ${t.en?`<div class="kinfo">${ic('bolt','s')}<span><b>Energi +${t.en}</b> ${RING_CAP?`<small>maks ${t.lim} kartu/giliran</small>`:''}</span></div>`:''}
        <div class="row" style="margin-top:auto"><button class="${on?'':'pri'}" id="eq">${on?'Lepas':'Pasang'}</button>${on?'':`<button id="sl">${ic('gold','s')}${sell(it)}</button>`}</div>
        <div class="iact"><button id="enh" ${can&&S.gold>=gc&&S.mats.batu>=bc?'':'disabled'}>${can?`<span>Perkuat</span>${pill('gold',gc,S.gold>=gc)}${pill('batu',bc,S.mats.batu>=bc)}`:'Maks'}</button>${it.ax&&it.ax.length?`<button id="rx" ${afford(rxC(it))?'':'disabled'}><span>Gulung</span>${costs(rxC(it))}</button>`:''}${it.ef?`<button id="re" ${afford(reC(it))?'':'disabled'}><span>Ganti efek</span>${costs(reC(it))}</button>`:''}</div></div>`;
    }
    main=`<div class="twocol"><div class="gcol"><div class="bsecs">${bagBar()}<section class="ksec kdeck"><h4>${ic('up','s')}Terpasang <b>${eqL.length}/${SLOTS.length}</b></h4><div class="grid">${eqL.map(i=>`<button class="cell${bagSel===i.id?' on':''}" data-id="${i.id}" style="border-color:${rarC(i)}">${itemImg(i)}${eqIds.includes(i.id)?'<em>P</em>':''}${i.lv?`<small>+${i.lv}</small>`:''}${i.ef?'<b class="efm" style="color:'+EFD[i.ef[0]].c+'">\u2726</b>':''}${i.set?`<i class="sdot" style="background:${SETS[i.set].c}"></i>`:''}</button>`).join('')||'<p class="mut" style="grid-column:1/-1">Tidak ada.</p>'}</div></section><section class="ksec kcolr"><h4>${ic('deck','s')}Tas <b>${bgL.length}</b><small>${bgL.length<S.bag.length-eqL.length?'difilter':''}</small></h4><div class="grid">${bgL.map(i=>`<button class="cell${bagSel===i.id?' on':''}" data-id="${i.id}" style="border-color:${rarC(i)}">${itemImg(i)}${eqIds.includes(i.id)?'<em>P</em>':''}${i.lv?`<small>+${i.lv}</small>`:''}${i.ef?'<b class="efm" style="color:'+EFD[i.ef[0]].c+'">\u2726</b>':''}${i.set?`<i class="sdot" style="background:${SETS[i.set].c}"></i>`:''}</button>`).join('')||'<p class="mut" style="grid-column:1/-1">Kosong.</p>'}</div></section></div><div class="brow"><button id="aeq" class="autoeq">${ic('up','s')}Pasang terbaik</button><button id="sa" class="sellall" ${junk.length?'':'disabled'}>${ic('trash','s')}Jual semua${junk.length?` (${junk.length}) ${ic('gold','s')}${junkGold}`:''}</button></div></div><div class="det">${det}</div></div>`;
  }else if(ctab==='fx'){
    main=fxView(st);
  }else if(ctab==='rel'){
    main=relView();
  }else if(ctab==='mat'){
    main=`<div class="twocol"><div class="grid"><button class="cell on" style="border-color:#6a5a85">${mi('batu')}<small>x${S.mats.batu}</small></button><button class="cell" style="border-color:#8a5ad0">${mi('rune')}<small>x${S.mats.rune||0}</small></button><button class="cell" style="border-color:#4ad0a0">${mi('fuse')}<small>x${S.mats.fuse||0}</small></button></div><div class="det"><h3>Batu Asah</h3><p class="mut">Bahan penguatan dan tempa. Didapat dari bos, saat mengulang stage, chest bintang, dan toko.</p><h3 style="margin-top:.8rem">Serpihan Rune</h3><p class="mut">Bahan upgrade kartu senjata (Skill Weapon). Didapat dari Dungeon Batu &amp; Rune, bos stage (pertama kali menang), mengulang stage (peluang kecil), chest bintang, dan toko (tab Bahan).</p><h3 style="margin-top:.8rem">Rune Peleburan</h3><p class="mut">Bahan Combine kartu (${EVO_FUSE} per Combine). Didapat dari Dungeon Batu &amp; Rune (peluang) dan toko (tab Bahan).</p></div></div>`;
  }else{
    const spent=Object.values(S.up).reduce((t,l)=>{for(let n=0;n<l;n++)t+=upCost(n);return t},0);
    const HELP={patk:'Ditambah ke tiap pukulan kartu Fisik.',matk:'Ditambah ke tiap pukulan kartu Sihir, Gelap, Terang.',crit:'Peluang tiap pukulan jadi kritis.',cdm:'Damage saat kritis (dasar 150%).',pen:'Mengabaikan sebagian DEF musuh.',lif:'Pulihkan HP dari damage yang tembus blok.',hp:'Darah maksimal.',pdef:'Kurangi damage serangan Fisik musuh.',mdef:'Kurangi damage serangan Sihir musuh.',blk:'Tambahan blok tiap kartu Bertahan.',eva:'Peluang menghindari serangan sepenuhnya.',reg:'HP pulih tiap awal giliran.',pres:'Kurangi damage Racun tiap giliran.',fres:'Kurangi damage Api tiap giliran.'};
    const sv=k=>k==='cdm'?`${f1(150+st.cdm)}%`:`${f1(st[k])}${SEC[k][1]}`;
    const srow=k=>`<div class="stat" title="${HELP[k]}"><span>${SEC[k][0]}</span><b>${sv(k)}</b></div>`;
    const pkc=k=>st.pk.list.filter(p=>p.a===k).map(p=>`<span class="pk${p.on?' on':''}${p.p.sp?' spc':''}" data-pk="${k}:${p.i}" title="${perkLbl(p)}">${p.need}${p.p.sp?'\u2605':''}</span>`).join('');
    main=`<div class="stt"><div class="sth"><span class="spp">${ic('up','s')}Poin <b>${S.sp}</b></span><span class="pk spc${st.pk.bal?' on':''}" data-pk="bal:0">Seimbang</span><small class="mut">Ketuk angka perk untuk info</small><button id="rst" ${spent&&S.dia>=10?'':'disabled'}>Reset ${pill('diamond',10,S.dia>=10)}</button></div>
      <div class="ats">${AT.map(a=>{const k=a.id,lv=S.up[k],cost=upCost(lv),mx=lv>=ATTR_MAX,tot=st.attr[k],gx=Math.round((tot-lv)*10)/10;return `<div class="ar" title="${a.full}: ${a.d}">${ic(k)}<span class="an"><b>${a.n}</b><small>${a.full}</small></span><b class="aval">${f1(tot)}</b><span class="ap"><i style="width:${lv/ATTR_MAX*100}%"></i><em>${lv}/${ATTR_MAX}${gx>0?` +${f1(gx)}`:''}</em></span><span class="pkx">${pkc(k)}</span><button data-u="${k}" ${mx||S.sp<cost?'disabled':''}>${mx?'Maks':`${ic('up','s')}${cost}`}</button></div>`}).join('')}</div>
      <div class="sg"><span class="sgh">Serangan</span>${['patk','matk','crit','cdm','pen','lif'].map(srow).join('')}<span class="sgh">Pertahanan</span>${['hp','pdef','mdef','blk','eva','reg','pres','fres'].map(srow).join('')}<span class="sgh">Raja Iblis</span><div class="stat"><span>Tingkat</span><b>${S.shadow} \u00b7 ${SH_NAME[shTier(S.shadow)]}</b></div><div class="stat"><span>Ultimate</span><b>${kingDmg({lv:S.lv,hp:st.hp,atk:kAtk(st),blk:st.blk,shadow:S.shadow,tier:shTier(S.shadow)})}</b></div></div></div>`;
  }
  show(`<div class="scr">${hdr('Karakter',S.sp?`<span class="pill">${ic('up')}${S.sp}</span>`:'',['batu','rune','fuse'])}<div class="chv"><div class="doll"><div class="sc1">${SLOTS.slice(0,5).map(slotBtn).join('')}</div>
    <div class="pr">${spx(mc())}<div class="pcard"><div class="nmx"><b>${nm()}</b><span class="lvb">Lv ${S.lv}</span></div><div class="xpb" role="img" aria-label="EXP ${S.exp} dari ${need(S.lv)}"><i style="width:${x}%"></i><span>${ic('exp','s')}EXP ${S.exp}/${need(S.lv)}</span></div><div class="mn"><span class="ms hp">${ic('hp','s')}<b>${st.hp}</b><small>HP</small></span><span class="ms atk">${ic('atk','s')}<b>${f1(st.patk)}</b><small>Fisik</small></span><span class="ms mag">${ic('atk_magic','s')}<b>${f1(st.matk)}</b><small>Sihir</small></span><span class="ms blk">${ic('blk','s')}<b>${f1(st.pdef)}%</b><small>DEF Fis</small></span><span class="ms mdf">${ic('mdf','s')}<b>${f1(st.mdef)}%</b><small>DEF Sih</small></span><span class="ms crt">${ic('crit','s')}<b>${f1(st.crit)}%</b><small>Kritis</small></span></div></div></div>
    <div class="sc1">${SLOTS.slice(5).map(slotBtn).join('')}</div></div>
    <div class="rbag"><div class="tabs"><button data-t="bag" class="${ctab==='bag'?'on':''}">${ic('pack','s')}Ransel<small class="cnt">${S.bag.length}/60</small></button><button data-t="stat" class="${ctab==='stat'?'on':''}">Stat</button><button data-t="fx" class="${ctab==='fx'?'on':''}">Efek${Object.keys(st.ef||{}).filter(k=>EFD[k]).length?`<small class="cnt">${Object.keys(st.ef).filter(k=>EFD[k]).length}</small>`:''}</button><button data-t="mat" class="${ctab==='mat'?'on':''}">Material</button><button data-t="rel" class="${ctab==='rel'?'on':''}">Catatan</button>${bagF&&ctab==='bag'?`<button data-t="clr">${SLOTS.find(s=>s[0]===bagF)[1]} ${ic('cross','s')}</button>`:''}</div>${main}</div></div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(b.dataset.t==='clr')bagF=null;else{ctab=b.dataset.t;bagSel=null}charView()});
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const k=b.dataset.s,i=S.eq[k]&&ITEM(S.eq[k]);ctab='bag';if(i){bagSel=i.id;bagF=null}else{bagF=bagF===k?null:k;bagSel=null}charView()});
  app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{bagSel=b.dataset.id;charView()});
  app.querySelectorAll('[data-fb]').forEach(b=>b.onclick=()=>{FB.bs=nextSort(SRT_BAG,FB.bs);charView()});
  app.querySelectorAll('[data-fbr]').forEach(b=>b.onclick=()=>{const v=+b.dataset.fbr;FB.br=FB.br===v?null:v;charView()});
  app.querySelectorAll('[data-fbx]').forEach(b=>b.onclick=()=>{const v=b.dataset.fbx;FB.bx=FB.bx===v?null:v;charView()});
  app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,c=upCost(S.up[k]);if(S.sp<c||S.up[k]>=10)return;S.sp-=c;S.up[k]++;save();sfx('ok');charView()});
  const rst=$('#rst');if(rst)rst.onclick=()=>{if(S.dia<10)return;const sp=Object.values(S.up).reduce((t,l)=>{for(let n=0;n<l;n++)t+=upCost(n);return t},0);if(!sp)return;S.dia-=10;S.sp+=sp;S.up=Object.fromEntries(AT.map(a=>[a.id,0]));save();toast(`${sp} Poin Stat dikembalikan`);charView()};
  const e=$('#eq');if(e)e.onclick=()=>{if(S.eq[t.slot]===it.id)delete S.eq[t.slot];else S.eq[t.slot]=it.id;save();charView()};
  const h=$('#enh');if(h)h.onclick=()=>{const gc=25*(it.lv+1)*(1+t.r),bc=1+(it.lv>>1);if(S.gold<gc||S.mats.batu<bc)return;S.gold-=gc;S.mats.batu-=bc;it.lv++;qa('enh');save();charView()};
  const rx=$('#rx');if(rx)rx.onclick=()=>{const c=rxC(it);if(!afford(c))return;pay(c);it.ax=rollAx(t.r);save();sfx('ok');toast('Stat acak digulung ulang');charView()};
  const re=$('#re');if(re)re.onclick=()=>{const c=reC(it);if(!afford(c))return;pay(c);it.ef=rollEf(t.slot,t.r);save();sfx('ok');toast('Efek diganti');charView()};
  app.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const [a,i]=b.dataset.pk.split(':');info(perkInfo(a,i,st))});
  const ae=$('#aeq');if(ae)ae.onclick=()=>{const n=bestEq();save();toast(n?`${n} slot diperbarui ke yang terbaik`:'Perlengkapanmu sudah yang terbaik');sfx('ok');charView()};
  const sa=$('#sa');if(sa)sa.onclick=()=>{if(!junk.length)return;ask(`Jual ${junk.length} item yang tidak dipakai dan statnya di bawah item yang kamu pakai? Kamu dapat ${junkGold} emas.`,()=>{S.gold+=junkGold;S.bag=S.bag.filter(i=>!junk.includes(i));bagSel=null;save();sfx('coin');toast(`${junk.length} item terjual, +${junkGold} emas`);charView()},'Jual')};
  const sl=$('#sl');if(sl)sl.onclick=()=>{const go=()=>{S.gold+=sell(it);S.bag.splice(S.bag.indexOf(it),1);bagSel=null;save();charView()};const cur=S.eq[t.slot]&&ITEM(S.eq[t.slot]);if(cur&&cur!==it&&score(it)<score(cur))go();else ask(`Jual ${t.n} seharga ${sell(it)} emas?`,go)};
}

/* ---------- kartu: koleksi, pasang/copot ke dek, upgrade ---------- */
let kTab='col',kSel=null;
const ownN=()=>Object.keys(S.col).filter(k=>S.col[k]>0&&CARDS[k]&&!CARDS[k].sp).length;
const evoLv=([a,b])=>clvOf(a)>=EVO_LV&&clvOf(b)>=EVO_LV;
const canEvo=e=>{const [a,b,r]=e;return S.col[a]>0&&S.col[b]>0&&evoLv(e)&&!(S.col[r]>0)&&S.gold>=EVO_COST&&(S.mats.fuse||0)>=EVO_FUSE&&ownN()-1>=DMIN};
function doEvo([a,b,r]){
  const lv=1;   // v2.5: syarat bahan Lv5 sudah jadi biayanya, hasil mulai dari Lv1
  S.gold-=EVO_COST;S.mats.fuse-=EVO_FUSE;
  const gone=k=>{S.col[k]--;if(S.col[k]<=0){delete S.col[k];delete S.clv[k];S.deck=S.deck.filter(x=>x!==k);return true}return false};   // v2.4: tiap bahan memakai 1 salinan; bila masih ada sisa, kartu tetap di koleksi
  const used=S.deck.includes(a)||S.deck.includes(b);gone(a);gone(b);
  S.col[r]=1;if(lv>1)S.clv[r]=lv;
  if(used&&S.deck.length<maxSkill())S.deck.push(r);
  for(const k in S.col)if(S.deck.length<DMIN&&S.col[k]>0&&CARDS[k]&&!CARDS[k].sp&&!S.deck.includes(k))S.deck.push(k);
  kSel=null;save();toast(`Evolusi berhasil: ${CARDS[r].n}!`);comboView();
}
function comboView(){
  const pic=k=>{const own=S.col[k]>0,lv=clvOf(k),ok=own&&lv>=EVO_LV;return `<div class="cell" style="opacity:${own?1:.35};${own&&!ok?'border-color:#e05a5a':''}"><img src="assets/cards/${cimg(k)}.png" alt=""><em class="l" style="${ok?'':'color:#ff9a9a'}">Lv${own?lv:'-'}/${EVO_LV}</em></div>`};
  const fz=S.mats.fuse||0,cost=e=>`${pill('gold',EVO_COST,S.gold>=EVO_COST)}${pill('fuse',EVO_FUSE,fz>=EVO_FUSE)}`;
  const why=e=>S.col[e[2]]>0?'Dimiliki':!(S.col[e[0]]>0&&S.col[e[1]]>0)?'Bahan kurang':!evoLv(e)?`Bahan harus Lv${EVO_LV}`:'';
  show(`<div class="scr">${hdr('Combine Kartu','',['fuse'])}<div class="tabs"><button class="cbk" data-kt="col">${ic('back')}Kembali ke Dek Kartu</button></div><p class="mut">2 kartu Lv${EVO_LV} melebur jadi 1 kartu evolusi (mulai dari Lv1). Biaya: ${EVO_COST} emas + ${EVO_FUSE} ${mi('fuse')} Rune Peleburan. Rune Peleburan dari Dungeon Batu &amp; Rune dan Toko (tab Bahan). Kartu bahan hilang satu salinan.</p><div class="list">${EVO.map((e,i)=>{const [a,b,r,el,col]=e,w=why(e);return `<div class="rowi">${pic(a)}<b>+</b>${pic(b)}<div class="ri"><b style="color:${col}">${CARDS[r].n} (${el})</b><small>${CARDS[a].n} + ${CARDS[b].n}</small><small>${desc(cdat(r))}</small></div><button class="pri" data-ev="${i}" ${canEvo(e)?'':'disabled'}>${S.col[r]>0?'Dimiliki':`Combine ${cost(e)}`}${w&&!S.col[r]?`<small>${w}</small>`:''}</button></div>`}).join('')}</div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelector('[data-kt]').onclick=()=>cardsView('col');
  app.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{const e=EVO[b.dataset.ev];ask(`Lebur ${CARDS[e[0]].n} dan ${CARDS[e[1]].n} jadi ${CARDS[e[2]].n}? Satu salinan tiap bahan hilang dan ${EVO_FUSE} Rune Peleburan terpakai.`,()=>doEvo(e),'Combine')});
}
const resPanel=()=>{const R=resOf([...S.deck,...spKeys()]);   // v1.9
  return `<div class="res"><b>Resonansi Dek</b> <small class="mut">${RES_AT[0]} sejenis = tingkat 1, ${RES_AT[1]} = tingkat 2</small>${Object.entries(GAYA).map(([g,x])=>{const n=R.n[g],t=R.tier[g];return `<div class="rz${t?' on':''}" style="--rc:${x.col}"><span>${x.n} <i>${n}</i></span><small>${t?resTxt(g,t)+(t<2&&n<RES_AT[1]?` · ${RES_AT[1]-n} lagi: ${resTxt(g,2)}`:''):n?`${RES_AT[0]-n} kartu lagi: ${resTxt(g,1)}`:resTxt(g,1)}</small></div>`}).join('')}<small class="mut">Kombo Silang: damage Fisik lalu Sihir (atau sebaliknya) dalam satu giliran = +${Math.round(KOMBO*100)}%.</small></div>`};
function cardsView(tab){
  if(tab)kTab=tab;BG=NB='dek';
  if(kTab==='combo')return comboView();
  const kcmp=(a,b)=>{const ra=CARDS[a].r||0,rb=CARDS[b].r||0,nm=CARDS[a].n.localeCompare(CARDS[b].n);
    return FB.ks==='ra'?(ra-rb)||(CARDS[a].c-CARDS[b].c)||nm:FB.ks==='nm'?nm:FB.ks==='co'?(CARDS[a].c-CARDS[b].c)||(rb-ra)||nm:FB.ks==='lv'?(clvOf(b)-clvOf(a))||(rb-ra)||nm:(rb-ra)||(CARDS[a].c-CARDS[b].c)||nm};
  const own=Object.keys(S.col).filter(k=>S.col[k]>0&&CARDS[k]&&!CARDS[k].sp).sort(kcmp);
  const kOk=c=>(FB.kr===null||(CARDS[c].r||0)===FB.kr)&&(!FB.kt||CARDS[c].t===FB.kt)&&(!FB.kx||(FB.kx==='dup'?(S.col[c]||1)>1:clvOf(c)<5&&S.gold>=UPC[clvOf(c)-1]&&dupHave(c)>=dupNeed(c)));
  const dk=S.deck.filter(c=>own.includes(c)),cl=own.filter(c=>!inDeck(c)&&kOk(c));const sp=spKeys(),wsrc=Object.values(S.eq).map(id=>ITEM(id)).filter(i=>i&&TPL[i.t].card).map(i=>({k:TPL[i.t].card,n:TPL[i.t].n,slot:TPL[i.t].slot})).concat(Object.keys(REKAN).filter(r=>S[r+'On']).map(r=>({k:REKAN[r].card,n:'rekan '+REKAN[r].n,slot:'rekan'})));if(kSel&&!own.includes(kSel)&&!sp.includes(kSel))kSel=null;
  const k=kSel;let det=`<p class="mut">Pilih kartu. Maks ${DMAX} kartu per battle.</p>`;
  if(k&&CARDS[k].sp){
    const w=wsrc.find(x=>x.k===k),lv=clvOf(k),cost=ucost(k),o=S.clv[k],cur=cdat(k);let nx='';
    if(lv<MAXCL){S.clv[k]=lv+1;const n2=cdat(k);nx=desc(n2);if(nx===desc(cur))nx='tanpa perubahan';if(o===undefined)delete S.clv[k];else S.clv[k]=o}
    det=`<div class="kp">${cardBtn(k,'tabindex="-1"')}</div><div class="mut fd">${kw(desc(cur))}</div><div class="mut"><b style="color:${CRAR[CARDS[k].r||0][1]}">${w&&w.slot==='rekan'?'Kartu Rekan':'Skill Weapon'}</b> · otomatis ikut battle · Lv ${lv}/${MAXCL}</div>${nx?`<div class="mut">Lv ${lv+1}: ${nx}</div>`:''}<div class="mut">Dari ${w?w.n:'senjata'} · upgrade pakai ${mi('rune')} Rune</div>
      <div class="row kact"><button id="kup" ${lv<MAXCL&&afford(cost)?'':'disabled'}>${ic('up','s')}${lv<MAXCL?`Upgrade ${costs(cost)}`:'Maks'}</button></div>`;
  }else if(k){
    const lv=clvOf(k),cost=UPC[lv-1],o=S.clv[k],cur=cdat(k),dn=lv<5?dupNeed(k):0,dh=dupHave(k),okU=lv<5&&S.gold>=cost&&dh>=dn;let nx='';
    if(lv<5){S.clv[k]=lv+1;const n2=cdat(k);nx=desc(n2)+(n2.c<cur.c?`, biaya ${cur.c} → ${n2.c}`:'');if(nx===desc(cur))nx='tanpa perubahan';if(o===undefined)delete S.clv[k];else S.clv[k]=o}
    det=`<div class="kp">${cardBtn(k,'tabindex="-1"')}</div><div class="mut fd">${kw(desc(cur))}</div><div class="mut"><b style="color:${CRAR[CARDS[k].r||0][1]}">${CRAR[CARDS[k].r||0][0]}</b> · ${inDeck(k)?'Ada di dek':'Tidak di dek'} · Lv ${lv}/5 · Salinan ${S.col[k]||1}</div>${lv<5?`<div class="mut" style="color:${dh>=dn?'#7ad060':'var(--gold)'}">Upgrade ke Lv ${lv+1}: lebur ${dn} duplikat (punya ${dh}). Duplikat dari Dungeon Skill.</div>`:''}${CARDS[k].t==='kuasa'?'<div class="mut">Kuasa: dimainkan sekali, lalu keluar dari dek sampai battle selesai.</div>':''}${nx?`<div class="mut">Lv ${lv+1}: ${nx}</div>`:''}${CARDS[k].sp?'':`<div class="mut">${[3,5].map(n=>`<span style="color:${lv>=n?'#7ad060':'var(--gold)'}">${lv>=n?'✓':'★'} Lv${n}: tambah ${desc(perk(CARDS[k],n))}</span>`).join('<br>')}</div>`}${!CARDS[k].sp&&!CARDS[k].xc&&!CARDS[k].nc&&CARDS[k].c>=2&&lv<MAXCL?`<div class="mut">Lv ${MAXCL}: biaya turun 1 energi.</div>`:''}${CARDS[k].nrg<0&&lv<MAXCL?`<div class="mut">Lv ${MAXCL}: tanpa utang energi.</div>`:''}
      <div class="row kact">${inDeck(k)?`<button class="kdn" id="krm">▼ Copot dari dek</button>`:`<button class="pri kup" id="kadd" ${S.deck.length<maxSkill()?'':'disabled'}>${S.deck.length<maxSkill()?'▲ Pasang ke dek':'Dek penuh'}</button>`}<button id="kup" ${okU?'':'disabled'}>${ic('up','s')}${lv<5?`Upgrade ${pill('gold',cost,S.gold>=cost)}<span class="pill${dh>=dn?'':' no'}">${ic('deck','s')}${dh}/${dn}</span>`:'Maks'}</button></div>`;
  }
  const wcell=w=>`<button class="cell kc wk t-${CARDS[w.k].t}${kSel===w.k?' on':''}" data-w="${w.k}" title="${w.n}"><img src="assets/cards/${cimg(w.k)}.png" alt="">${clvOf(w.k)>1?`<em class="l">Lv${clvOf(w.k)}</em>`:''}<i class="rb" style="background:${CRAR[CARDS[w.k].r||0][1]}"></i><span class="wn">${w.n}</span></button>`;
  const kcell=c=>`<button class="cell kc t-${CARDS[c].t}${kSel===c?' on':''}" data-k="${c}"><img src="assets/cards/${cimg(c)}.png" alt="">${(S.col[c]||1)>1?`<em class="cn">x${S.col[c]}</em>`:''}${clvOf(c)>1?`<em class="l">Lv${clvOf(c)}</em>`:''}<i class="rb" style="background:${CRAR[CARDS[c].r||0][1]}"></i></button>`;
  show(`<div class="scr">${hdr('Dek',`<span class="pill${S.deck.length<DMIN?' no':''}">${ic('deck')}${S.deck.length+gearSp().length}/${DMAX}</span>`,['rune','fuse'])}<div class="tabs"><button class="cmb" data-kt="combo">✦ Combine</button><button id="krand" class="rnd" ${own.length?'':'disabled'}>${ic('deck','s')}Acak dek</button></div>
    <div class="twocol"><div class="kcol">${cardBar()}<section class="ksec kwpn"><h4>${ic('atk','s')}Dek Skill Weapon <b>${wsrc.length}</b><small>otomatis dari senjata</small></h4><div class="grid kg">${wsrc.map(wcell).join('')||'<p class="mut" style="grid-column:1/-1">Belum ada. Pakai pedang, busur, atau tongkat Rare ke atas untuk mendapat kartu khusus.</p>'}</div></section><section class="ksec kdeck"><h4>${ic('deck','s')}Dek Skill Biasa <b>${S.deck.length}/${maxSkill()}</b><small>ketuk 2x untuk copot</small></h4><div class="grid kg">${dk.map(kcell).join('')||'<p class="mut" style="grid-column:1/-1">Dek kosong. Ketuk kartu di Koleksi untuk memasang.</p>'}</div></section><section class="ksec kcolr"><h4>${ic('pack','s')}Koleksi kartu <b>${cl.length}</b><small>ketuk 2x untuk pasang</small></h4><div class="grid kg">${cl.map(kcell).join('')||'<p class="mut" style="grid-column:1/-1">Semua kartu sudah ada di dek.</p>'}</div></section></div>
    <div class="det">${det}<div class="wcs" style="margin-top:auto">${resPanel()}<small class="mut">Total dibawa: ${S.deck.length} biasa + ${gearSp().length} weapon = ${S.deck.length+gearSp().length} dari batas ${DMAX}${rekSp().length?` · +${rekSp().length} kartu rekan (di luar batas)`:''}</small></div></div></div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>cardsView(b.dataset.kt));
  const toDeck=c=>{if(!S.deck.includes(c)&&S.deck.length<maxSkill()){S.deck.push(c);sfx('ok');return true}if(!S.deck.includes(c))toast('Dek penuh');return false},offDeck=c=>{S.deck=S.deck.filter(x=>x!==c);sfx('ok')};
  /* ketuk sekali = pilih dan lihat detail, ketuk kartu yang sama lagi = pindah (koleksi <-> dek) */
  app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const c=b.dataset.k;if(kSel===c){if(inDeck(c))offDeck(c);else toDeck(c);save()}else kSel=c;cardsView()});
  app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{kSel=b.dataset.w;sfx('click');cardsView()});
  app.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{FB.ks=nextSort(SRT_CARD,FB.ks);cardsView()});
  app.querySelectorAll('[data-fkr]').forEach(b=>b.onclick=()=>{const v=+b.dataset.fkr;FB.kr=FB.kr===v?null:v;cardsView()});
  app.querySelectorAll('[data-fkt]').forEach(b=>b.onclick=()=>{const v=b.dataset.fkt;FB.kt=FB.kt===v?null:v;cardsView()});
  app.querySelectorAll('[data-fkx]').forEach(b=>b.onclick=()=>{const v=b.dataset.fkx;FB.kx=FB.kx===v?null:v;cardsView()});
  const a=$('#kadd');if(a)a.onclick=()=>{toDeck(k);save();cardsView()};
  const r=$('#krm');if(r)r.onclick=()=>{offDeck(k);save();cardsView()};
  $('#krand').onclick=()=>{S.deck=shuf(own).slice(0,maxSkill());save();toast(`Dek diacak: ${S.deck.length} kartu`);cardsView()};
  const u=$('#kup');if(u)u.onclick=()=>{const lv=clvOf(k),c=ucost(k);if(lv>=MAXCL||!afford(c))return;if(!CARDS[k].sp){const n=dupNeed(k);if(dupHave(k)<n)return toast(`Butuh ${n} duplikat kartu ini`);S.col[k]-=n}pay(c);S.clv[k]=lv+1;if(!CARDS[k].sp&&lv+1>=MAXCL&&S.col[k]>1){const x=S.col[k]-1,gg=x*dupGold(k);S.gold+=gg;S.col[k]=1;toast(`Lv Maks! ${x} duplikat terjual +${gg} emas`)}save();sfx('ok');cardsView()};
}

/* ---------- dungeon (v1.0) ---------- */
const DGN={gold:['Emas','gold',[110,220,400]],exp:['EXP','exp',[32,70,125]],batu:['Batu & Rune','batu',[2,4,6]],skill:['Skill','deck',[1,2,3]],dia:['Diamond','diamond',[8,14,24]]};
/* v2.4: Dungeon Batu & Rune = Batu Asah pasti, Serpihan Rune berpeluang. p = peluang %, n = [min,maks] jumlah. Indeks = lantai. */
const DGR=[{p:50,n:[1,2]},{p:65,n:[1,3]},{p:80,n:[2,4]}];
const DGF=[{p:20,n:[1,1]},{p:30,n:[1,1]},{p:45,n:[1,2]}];   // v2.5: Rune Peleburan (bahan Combine kartu), peluang % dan jumlah per lantai
const rr=R=>R.n[0]+Math.floor(Math.random()*(R.n[1]-R.n[0]+1));
const rng=R=>`${R.n[0]}${R.n[1]>R.n[0]?'-'+R.n[1]:''}`;
/* v2.4: Dungeon Skill. Jumlah kartu per lantai dan peluang rarity (%, total 100) per level dungeon. Urutan: Common, Rare, Epic, Legend, Mythic, Immortal (v2.6: 6 tingkat, Basic digabung ke Common). Makin tinggi level, Mythic dan Immortal makin sering. */
const DGK={n:[1,2,3],w:[[76,17,5,1.5,.4,.1],[66,21,8,3.5,1,.5],[52,26,10,7,3.2,1.8]]};
const pc=v=>String(v).replace('.',',')+'%';
const dgRates=i=>DGK.w[i].map((w,r)=>`<span style="color:${CRAR[r][1]}">${CRAR[r][0]} ${pc(w)}</span>`).join(' · ');
const skPool=r=>Object.keys(CARDS).filter(k=>!CARDS[k].sp&&(CARDS[k].r||0)===r&&!k.startsWith('ev_')&&k!=='neraka'&&k!=='kegelapan');   // semua kartu skill biasa; hasil Combine (ev_) dan kartu prolog tidak ikut
const rollSkill=i=>{const w=DGK.w[i];let x=Math.random()*100,r=0;for(;r<w.length-1;r++){if(x<w[r])break;x-=w[r]}while(r>0&&!skPool(r).length)r--;const k=shuf(skPool(r))[0],t=takeCard(k);return{...t,r}};
const DGL=[{foe:'goblin',hp:1,star:6},{foe:'laba',hp:1.2,star:8},{foe:'kerangka',hp:1.8,star:10}];
const DIAMAX=3,DG_FREE=3,DG_AD=2;   // Dungeon: 3 masuk gratis per hari (semua tab), lalu tiket sisa, lalu iklan 'masuk tambahan' maks 3 per hari
const dg=()=>{S.tix??=5;S.dgs||={};S.dgw||={k:'',n:0};S.dgf||={d:'',n:0};return S};
/* kuota diamond: 3x per minggu, diisi ulang tiap Jumat 00.00 waktu perangkat */
const friday=()=>{const d=new Date(nowT());d.setDate(d.getDate()-(d.getDay()+2)%7);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const diaLeft=()=>{const w=dg().dgw;if(friday()!==w.k&&new Date(friday().replace(/-/g,'/'))>new Date((w.k||'2000/1/1').replace(/-/g,'/'))){w.k=friday();w.n=0}return Math.max(0,DIAMAX-w.n)};
let dTab='gold';
const dgFree=()=>{dg();if(S.dgf.d!==today())S.dgf={d:today(),n:0};return Math.max(0,DG_FREE-S.dgf.n)};
const dgBadge=()=>dgFree()||'';   // lencana di menu: sisa masuk gratis
const dgSrc=()=>dgFree()>0?'free':S.tix>0?'tix':adLeft('dgx',DG_AD)>0?'ad':null;   // urutan pemakaian: gratis harian, tiket, iklan
/* masuk gua: bayar (gratis harian / tiket / iklan) lalu jalankan go(). Jatah diamond mingguan dan kuota dihitung hanya setelah pembayaran sah. */
function dgEnter(t,go){
  dg();
  if(t==='dia'&&!diaLeft())return toast('Jatah diamond habis. Terisi lagi hari Jumat.');
  const src=dgSrc();
  if(!src)return toast('Masuk gratis habis. Kembali besok.');
  const pay=()=>{if(t==='dia')S.dgw.n++;if(src==='free')S.dgf.n++;else if(src==='tix')S.tix--;qa('dgn');save();go()};
  if(src==='ad')adGate('dgx',DG_AD,pay);else pay();
}
function dgGive(t,i,skip){
  const v=DGN[t][2][i];let up=0,body='';
  if(t==='gold'){S.gold+=v;body=rc(0,`${mi('gold')}<b>+${v}</b>`)}
  else if(t==='exp'){up=gainExp(v);body=rc(0,`${mi('exp')}<b>+${v}</b>`)}
  else if(t==='dia'){S.dia+=v;body=rc(0,`${mi('diamond')}<b>+${v}</b>`)}
  else if(t==='batu'){   // v2.4: Batu Asah pasti + Serpihan Rune berpeluang
    const R=DGR[i],F=DGF[i],n=Math.random()*100<R.p?rr(R):0,f=Math.random()*100<F.p?rr(F):0;
    S.mats.batu+=v;S.mats.rune=(S.mats.rune||0)+n;S.mats.fuse=(S.mats.fuse||0)+f;
    body=rc(0,`${mi('batu')}<b>+${v}</b>`)+(n?rc(1,`${mi('rune')}<b>+${n}</b>`):'')+(f?rc(2,`${mi('fuse')}<b>+${f}</b>`):'')+(n||f?'':`<small class="mut">Rune tidak keluar kali ini</small>`)}
  else{   // skill: kartu duplikat disimpan sebagai salinan untuk upgrade
    const cs=[...Array(DGK.n[i])].map(()=>rollSkill(i));
    body=cs.map((c,x)=>rc(x,`<img class="ic" src="assets/cards/${cimg(c.k)}.png" alt=""><b style="color:${CRAR[c.r][1]}">${CARDS[c.k].n}</b><small>${CRAR[c.r][0]} · ${c.nw?'BARU':c.sold?`Lv Maks, terjual +${c.g} emas`:`duplikat, punya ${c.n}`}</small>`)).join('')}
  save();sfx('coin');
  modal(`<h2>${skip?'Skip selesai':'Dungeon selesai'}</h2><div class="gr">${body}</div>${up?`<div class="lvup">${ic('up')}Level naik ke ${S.lv}!</div>`:''}`,()=>dungeon());
}
function dgFight(t,i){
  if(S.deck.length<DMIN||S.deck.length>maxSkill())return toast('Atur dek dulu di menu Kartu.');
  dgEnter(t,()=>{BG='cave';const L=DGL[i],st0=stats(),f=FOES[L.foe];
  preCut([...S.deck,...spKeys()],mc());
  battle({foe:{...f,hp:Math.round(f.hp*L.hp),id:L.foe},deck:[...S.deck,...spKeys()],pmax:st0.hp,bonus:withRes(st0,[...S.deck,...spKeys()]),en:st0.en,lim:st0.lim},(r,B)=>{
    if(r!=='win'){dungeon();return toast('Kalah. Jatah masuk sudah terpakai.')}
    const old=S.dgs[t+i]||[],ok=[true,B.turn<=L.star,B.hp>=B.max/2];
    S.dgs[t+i]=ok.map((v,j)=>v||!!old[j]);qa('win');dungeon();dgGive(t,i);
  })});
}
function dungeon(tab){
  if(tab)dTab=tab;BG=NB='dungeon';dg();const t=dTab,left=diaLeft(),fr=dgFree(),src=dgSrc(),al=adLeft('dgx',DG_AD);
  const enter=(cls,i)=>src==='ad'?`<button class="adb ${cls} ready" data-${cls==='dgs'?'sk':'dg'}="${i}">${ic('ad','s')}${adLbl(cls==='dgs'?'Skip tambahan':'Masuk tambahan','Tonton iklan',`${al}/${DG_AD} hari ini`)}</button>`:`<button class="${cls==='dgs'?'dgs':'pri'}" data-${cls==='dgs'?'sk':'dg'}="${i}">${cls==='dgs'?'Skip':'Masuk'} ${src==='free'?'<small>Gratis</small>':src==='tix'?`${ic('tiket','s')}1`:''}</button>`;
  const rows=DGL.map((L,i)=>{const s=S.dgs[t+i]||[],full=s.filter(Boolean).length===3,lock=i>0&&!(S.dgs[t+(i-1)]||[])[0],no=lock||!src||(t==='dia'&&!left);
    const btn=no?`<button class="pri" disabled>Masuk</button>`:enter('dg',i);
    return `<div class="rowi dgr"><div class="cell">${img(L.foe)}</div><div class="ri"><b>${t==='skill'?'Level':'Lantai'} ${i+1} ${[0,1,2].map(j=>ic(s[j]?'star':'star_off','s')).join('')}</b>
      <small>${lock?'Menangkan lantai sebelumnya.':`${FOES[L.foe].n}, HP ${Math.round(FOES[L.foe].hp*L.hp)}`}</small><small>Bintang: menang, ≤${L.star} giliran, HP ≥50%</small>${t==='skill'?`<small class="dgrt">Peluang: ${dgRates(i)}</small>`:''}</div>
      <div class="rcst">${t==='skill'?pill('deck',`${DGK.n[i]} kartu`):t==='batu'?pill('batu',DGN[t][2][i])+`<span class="pill">${mi('rune')}${pc(DGR[i].p)} x${rng(DGR[i])}</span><span class="pill">${mi('fuse')}${pc(DGF[i].p)} x${rng(DGF[i])}</span>`:pill(DGN[t][1],DGN[t][2][i])}</div>${full&&!no&&src!=='ad'?enter('dgs',i):''}${btn}</div>`}).join('');
  show(`<div class="scr">${hdr('Dungeon',`<span class="pill">Gratis ${fr}/${DG_FREE}</span>${S.tix>0?`<span class="pill">${ic('tiket','s')}${S.tix}</span>`:''}`)}<div class="tabs">${Object.entries(DGN).map(([k,d])=>`<button data-dt="${k}" class="${t===k?'on':''}">${mi(d[1])}${d[0]}</button>`).join('')}</div>
    <p class="mut dgn">${fr?(t==='skill'||t==='batu'?'':`Sisa ${fr} masuk gratis hari ini (dipakai bersama semua tab). Terisi lagi besok.`):S.tix>0?'Masuk gratis habis. Tiket dipakai sebagai gantinya.':al?`Masuk gratis habis. Iklan bisa memberi ${al} masuk tambahan lagi hari ini.`:'Semua jatah masuk hari ini sudah terpakai. Kembali besok.'}</p>
    ${t==='dia'?`<p class="mut dgn">Diamond: sisa ${left}/${DIAMAX} kali minggu ini. Terisi lagi tiap Jumat.</p>`:''}<div class="list">${rows}</div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>dungeon(b.dataset.dt));
  app.querySelectorAll('[data-dg]').forEach(b=>b.onclick=()=>dgFight(t,+b.dataset.dg));
  app.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sk;if((S.dgs[t+i]||[]).filter(Boolean).length<3)return;dgEnter(t,()=>{dungeon();dgGive(t,i,1)})});
}

/* ---------- tempa (forge) ---------- */
let fTab='make',fSlot='pedang',fSet='';
const fC=t=>fSet&&t>=2?{...FORGE[t],g:Math.ceil(FORGE[t].g*1.5)}:FORGE[t];   // v2.0: memilih set menambah biaya emas 50%
const slotChips=(cur,attr)=>`<div class="slotrow">${SLOTS.map(([k,l])=>`<button class="slot${cur===k?' f':''}" ${attr}="${k}" aria-label="${l}"><img src="assets/items/${SIC[k]}.png" alt=""></button>`).join('')}</div>`;
function forge(tab){
  if(tab)fTab=tab;BG=NB='tempa';let body;
  if(fTab==='make')body=`${slotChips(fSlot,'data-fs')}<div class="setrow"><button class="sbtn${fSet?'':' f'}" data-fz="-">Set acak</button>${SETK.map(k=>`<button class="sbtn${fSet===k?' f':''}" data-fz="${k}" style="--sc:${SETS[k].c}">${SETS[k].n}</button>`).join('')}</div>${fSet?`<p class="mut setinfo">${SETS[fSet].b.map(([n,b])=>`${n} potong: ${fxTxt(b)}`).join(' | ')}<br>Set pilihan berlaku untuk tier Rare ke atas, biaya emas +50%.</p>`:`<p class="mut setinfo">Item Rare ke atas mendapat set acak. Pilih set untuk menentukannya.</p>`}<div class="list">${[1,2,3,4,5,6].sort((a,b)=>(afford(fC(b))&&S.bag.length<60)-(afford(fC(a))&&S.bag.length<60)).map(t=>itemRow(gid(fSlot,t),fC(t),'Tempa',`data-mk="${t}"`,afford(fC(t))&&S.bag.length<60)).join('')}</div>`;
  else{
    const eq=Object.values(S.eq),ue=S.bag.filter(i=>!eq.includes(i.id)),gr=[];
    SLOTS.forEach(([s])=>{for(let t=0;t<6;t++){const n=ue.filter(i=>TPL[i.t].slot===s&&TPL[i.t].r===t).length;if(n>=3)gr.push([s,t,n])}});
    gr.sort((a,b)=>afford({g:100*(b[1]+1)**2})-afford({g:100*(a[1]+1)**2}));
    body=`<div class="list">${gr.map(([s,t,n])=>{const c={g:100*(t+1)**2},a=TPL[gid(s,t)],b=TPL[gid(s,t+1)];
      return `<div class="rowi"><div class="cell" style="border-color:${RAR[t][1]}"><img src="assets/items/${a.ic}.png" alt=""><small>x${n}</small></div><div class="ri"><b>3 ${a.n} → <span style="color:${RAR[t+1][1]}">${b.n}</span></b><small>Hasil: ${RAR[t+1][0]}${t+1>=2?' · mewarisi set terbanyak':''}${b.card?` · kartu ${CARDS[b.card].n}`:''}</small></div><div class="rcst">${costs(c)}</div><button class="pri" data-mg="${s}:${t}" ${afford(c)?'':'disabled'}>Gabung</button></div>`}).join('')||'<p class="mut">Belum ada 3 item sejenis (slot dan tier sama) di ransel. Item yang sedang dipakai tidak ikut digabung.</p>'}</div>`;
  }
  show(`<div class="scr">${hdr('Tempa')}<div class="tabs"><button data-ft="make" class="${fTab==='make'?'on':''}">${ic('forge','s')}Tempa Item</button><button data-ft="merge" class="${fTab==='merge'?'on':''}">${ic('up','s')}Naik Tier</button></div>${body}</div>`,'cave');
  $('#b').onclick=menu;
  readyRows();
  app.querySelectorAll('[data-ft]').forEach(b=>b.onclick=()=>forge(b.dataset.ft));
  app.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{fSlot=b.dataset.fs;forge()});
  app.querySelectorAll('[data-fz]').forEach(b=>b.onclick=()=>{fSet=b.dataset.fz==='-'?'':b.dataset.fz;forge()});
  app.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const t=+b.dataset.mk,c=fC(t);if(!afford(c)||S.bag.length>=60)return;pay(c);const it=add(gid(fSlot,t),0,{set:fSet&&t>=2?fSet:undefined});save();toast(`Berhasil menempa ${TPL[it.t].n}!`);forge()});
  app.querySelectorAll('[data-mg]').forEach(b=>b.onclick=()=>{const [s,t]=b.dataset.mg.split(':'),tt=+t,c={g:100*(tt+1)**2};if(!afford(c))return;
    const eq=Object.values(S.eq),pick=S.bag.filter(i=>!eq.includes(i.id)&&TPL[i.t].slot===s&&TPL[i.t].r===tt).sort((a,b)=>score(a)-score(b)).slice(0,3);if(pick.length<3)return;
    const sc={};pick.forEach(i=>{if(i.set)sc[i.set]=(sc[i.set]||0)+1});const inh=Object.keys(sc).sort((a,b)=>sc[b]-sc[a])[0];   // v2.0: hasil gabung mewarisi set terbanyak
    pay(c);S.bag=S.bag.filter(i=>!pick.includes(i));const it=add(gid(s,tt+1),0,{set:inh});save();toast(`Naik tier: ${TPL[it.t].n}!`);forge()});
}

/* ---------- toko ---------- */
let pTab='paket',pSlot='helm';
const BAHAN=[{n:1,c:{g:40}},{n:10,c:{g:350}},{n:10,c:{d:30}}];
const RBAHAN=[{n:2,c:{g:500}},{n:5,c:{d:40}},{n:12,c:{d:90}}];
const FBAHAN=[{n:2,c:{d:30}},{n:5,c:{d:70}},{n:12,c:{d:150}}];   // v2.5: Rune Peleburan di toko   // v1.8: Serpihan Rune di toko
function shop(tab){
  if(tab)pTab=tab;BG=NB='toko';let body;const dd=S.adDay.d===today()?S.adDay.n:0;
  if(pTab==='paket'){
    const bd=BUNDLE,rd=S.ads>=bd.ads;
    body=`<div class="bundle"><div class="bi">${ic('gift','big')}</div><div class="bm"><h3>${bd.n}</h3>
      <div class="gr s">${rc(0,`${ic('gold')}<b>${bd.gold}</b>`)}${rc(1,`${ic('diamond')}<b>${bd.dia}</b>`)}${rc(2,`${mi('batu')}<b>${bd.batu}</b>`)}</div>
      <div class="mcs">${bd.items.map(id=>`<span class="cell sm" style="border-color:${RAR[TPL[id].r][1]}" title="${TPL[id].n}"><img src="assets/items/${TPL[id].ic}.png" alt=""></span>`).join('')}</div>
      <div class="adp">${[...Array(bd.ads)].map((_,i)=>ic(i<S.ads?'check':'ad','s')).join('')}<span>Iklan ${Math.min(S.ads,bd.ads)}/${bd.ads}</span></div>
      ${S.bundle?'<b class="mut">Sudah diklaim</b>':rd?`<button class="pri" id="claim">${ic('gift','s')}Klaim Paket</button>`:`<button class="pri" id="ad">${ic('ad','s')}${adLbl('Tonton Iklan',`Progres paket ${S.ads}/${bd.ads}`,'tanpa batas harian')}</button>`}</div></div>
      <div class="rowi"><div class="cell">${ic('ad')}</div><div class="ri"><b>Bebas Iklan</b><small>Sekali bayar. Semua bonus iklan (x2, Bangkit, Masuk tambahan, dan lainnya) langsung didapat tanpa menonton. Jatah harian tetap berlaku.</small></div>${S.noAds?'<b class="mut">Aktif</b>':'<button class="pri" id="noads">Beli</button>'}</div>`;
  }else if(pTab==='gear')body=`${slotChips(pSlot,'data-ps')}<div class="list">${[0,1,2,3,4].sort((a,b)=>(afford(SHOPP[b])&&S.bag.length<60)-(afford(SHOPP[a])&&S.bag.length<60)).map(t=>itemRow(gid(pSlot,t),SHOPP[t],'Beli',`data-by="${t}"`,afford(SHOPP[t])&&S.bag.length<60)).join('')}</div>`;
  else if(pTab==='bahan')body=`<div class="list">${[[1,15],[5,60]].map(([n,d])=>`<div class="rowi"><div class="cell">${ic('tiket')}</div><div class="ri"><b>Tiket Dungeon x${n}</b><small>Punya ${dg().tix}</small></div><div class="rcst">${costs({d})}</div><button class="pri" data-tx="${n},${d}" ${S.dia>=d?'':'disabled'}>Beli</button></div>`).join('')}${BAHAN.map((b,i)=>[b,i]).sort((x,y)=>afford(y[0].c)-afford(x[0].c)).map(([b,i])=>`<div class="rowi"><div class="cell">${mi('batu')}</div><div class="ri"><b>Batu Asah x${b.n}</b><small>Bahan penguatan dan tempa</small></div><div class="rcst">${costs(b.c)}</div><button class="pri" data-bm="${i}" ${afford(b.c)?'':'disabled'}>Beli</button></div>`).join('')}${RBAHAN.map((b,i)=>`<div class="rowi"><div class="cell">${mi('rune')}</div><div class="ri"><b>Serpihan Rune x${b.n}</b><small>Bahan upgrade kartu senjata</small></div><div class="rcst">${costs(b.c)}</div><button class="pri" data-br="${i}" ${afford(b.c)?'':'disabled'}>Beli</button></div>`).join('')}${FBAHAN.map((b,i)=>`<div class="rowi"><div class="cell">${mi('fuse')}</div><div class="ri"><b>Rune Peleburan x${b.n}</b><small>Bahan Combine kartu</small></div><div class="rcst">${costs(b.c)}</div><button class="pri" data-bf="${i}" ${afford(b.c)?'':'disabled'}>Beli</button></div>`).join('')}</div>`;
  else body=`<div class="list"><div class="rowi"><div class="cell">${ic('diamond')}</div><div class="ri"><b>Diamond gratis x10</b><small>Tonton 1 iklan, dapat 10 diamond.</small></div><div class="rcst"></div><button class="pri" id="dad" ${dd<3?'':'disabled'}>${ic('ad','s')}${adLbl('Tonton','+10 diamond',`${3-dd}/3 hari ini`)}</button></div></div>`;
  show(`<div class="scr">${hdr('Toko')}<div class="tabs">${[['paket','gift','Paket'],['gear','shop','Gear'],['bahan','up','Bahan'],['dia','diamond','Diamond']].map(([k,i,l])=>`<button data-pt="${k}" class="${pTab===k?'on':''}">${ic(i,'s')}${l}</button>`).join('')}</div>${body}</div>`,'cave');
  $('#b').onclick=menu;
  readyRows();
  app.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>shop(b.dataset.pt));
  app.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>{pSlot=b.dataset.ps;shop()});
  app.querySelectorAll('[data-by]').forEach(b=>b.onclick=()=>{const t=+b.dataset.by,c=SHOPP[t];if(!afford(c)||S.bag.length>=60)return;pay(c);const it=add(gid(pSlot,t));save();toast(`Membeli ${TPL[it.t].n}`);shop()});
  app.querySelectorAll('[data-bm]').forEach(b=>b.onclick=()=>{const x=BAHAN[+b.dataset.bm];if(!afford(x.c))return;pay(x.c);S.mats.batu+=x.n;save();shop()});
  app.querySelectorAll('[data-bf]').forEach(b=>b.onclick=()=>{const x=FBAHAN[+b.dataset.bf];if(!afford(x.c))return;pay(x.c);S.mats.fuse=(S.mats.fuse||0)+x.n;save();sfx('coin');shop()});
  app.querySelectorAll('[data-br]').forEach(b=>b.onclick=()=>{const x=RBAHAN[+b.dataset.br];if(!afford(x.c))return;pay(x.c);S.mats.rune=(S.mats.rune||0)+x.n;save();sfx('coin');shop()});
  app.querySelectorAll('[data-tx]').forEach(b=>b.onclick=()=>{const [n,d]=b.dataset.tx.split(',').map(Number);if(S.dia<d)return;S.dia-=d;dg().tix+=n;save();toast(`+${n} tiket`);shop()});
  const na=$('#noads');if(na)na.onclick=()=>purchase('noads',()=>{S.noAds=1;save();toast('Bebas Iklan aktif');shop()});
  const ad=$('#ad');if(ad)ad.onclick=()=>watchAd(()=>{S.ads++;save();shop()});
  const dad=$('#dad');if(dad)dad.onclick=()=>watchAd(()=>{if(S.adDay.d!==today())S.adDay={d:today(),n:0};S.adDay.n++;S.dia+=10;save();toast('+10 diamond');shop()});
  const cl=$('#claim');if(cl)cl.onclick=()=>{const bd=BUNDLE;if(S.bundle||S.ads<bd.ads)return;if(S.bag.length+bd.items.length>60)return toast('Ransel penuh');
    S.bundle=1;S.gold+=bd.gold;S.dia+=bd.dia;S.mats.batu+=bd.batu;bd.items.forEach(add);save();
    modal(`<h2>${bd.n}</h2><div class="gr">${rc(0,`${ic('gold')}<b>+${bd.gold}</b>`)}${rc(1,`${ic('diamond')}<b>+${bd.dia}</b>`)}${rc(2,`${mi('batu')}<b>+${bd.batu}</b>`)}</div><div class="mcs">${bd.items.map(id=>`<span class="cell sm" style="border-color:${RAR[TPL[id].r][1]}"><img src="assets/items/${TPL[id].ic}.png" alt=""></span>`).join('')}</div>`,()=>shop())};
}

const info=h=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="imw"><button class="xb" aria-label="Tutup">${ic('cross')}</button><div class="mb">${h}</div></div>`;document.body.appendChild(m);m.querySelector('.xb').onclick=()=>m.remove()};
/* ---------- gacha: peti biasa / sedang / besar ---------- */
const gFree=()=>S.gch.d===today()?S.gch.n:0;
const pickW=ws=>{let r=Math.random()*ws.reduce((a,b)=>a+b,0);for(let i=0;i<ws.length;i++){r-=ws[i];if(r<0)return i}return ws.length-1};
const cardPool=t=>Object.keys(CARDS).filter(k=>!CARDS[k].sp&&!CARDS[k].evo&&CARDS[k].r===CMAP[t]);
function rollOne(g,minT){
  if(g.coin&&minT==null&&Math.random()*100<g.coin.p)return{k:'gold',n:Math.round(g.coin.min+Math.random()*(g.coin.max-g.coin.min))};
  const t=g.tiers[pickW(g.w.map((w,i)=>minT==null||g.tiers[i]>=minT?w:0))];
  if(Math.random()<g.cardP){const p=cardPool(t);return{k:'card',id:p[Math.random()*p.length|0],t}}
  return{k:'item',id:gid(SLOTS[Math.random()*SLOTS.length|0][0],t),t};
}
function rollChest(g,n){
  const r=[...Array(n)].map(()=>rollOne(g));
  if(n>=10&&!r.some(x=>x.t!=null&&x.t>=g.gar))r[n-1]=rollOne(g,g.gar);   // bukaan 10x: minimal 1 hasil tier terjamin
  return r;
}
function grant(res){
  {const n=Math.ceil(res.length/5);dg().tix+=n;toast(`+${n} tiket dungeon`)}   // masukkan hasil ke data pemain; ransel penuh = item dijual otomatis
  let sold=0;
  res.forEach(x=>{
    if(x.k==='gold')S.gold+=x.n;
    else if(x.k==='card'){const r=takeCard(x.id);x.nw=!!r.nw;x.dup=!!r.dup;x.sold=!!r.sold;x.dg=r.g||0}
    else if(S.bag.length<60)add(x.id);
    else{const v=10*(x.t+1)**2;S.gold+=v;sold+=v}
  });
  return sold;
}
const gInfo=x=>x.k==='gold'?{img:'assets/ui/gold.png',name:`${x.n} Koin`,rar:'Koin',c:'#ffd45a',t:-1}
  :x.k==='card'?{img:`assets/cards/${cimg(x.id)}.png`,name:CARDS[x.id].n,rar:`${CRAR[CMAP[x.t]][0]} · Kartu${x.sold?' (Maks, terjual)':x.dup?' (duplikat)':''}`,c:CRAR[CMAP[x.t]][1],t:x.t}
  :{img:`assets/items/${TPL[x.id].ic}.png`,name:TPL[x.id].n,rar:`${RAR[x.t][0]} · ${SLOTS.find(s=>s[0]===TPL[x.id].slot)[1]}`,c:RAR[x.t][1],t:x.t};
function openChest(gi,n,free){
  if(free==='ad'){const g=GACHA[gi];return adGate('gch',2,()=>{const res=rollChest(g,1),sold=grant(res);qa('gacha');save();chestAnim(g,gi,1,res,sold)})}   // buka gratis tambahan lewat iklan (tidak memakai jatah gratis harian)
  const g=GACHA[gi];let cost=0;
  if(free){if(gFree()>=g.free)return toast('Jatah gratis hari ini habis')}
  else{cost=n===10?g.c10:g.c1;if(S.dia<cost){sfx('err');return toast('Diamond kurang')}}
  if(free){if(S.gch.d!==today())S.gch={d:today(),n:0};S.gch.n++}else S.dia-=cost;
  const res=rollChest(g,n),sold=grant(res);qa('gacha');save();chestAnim(g,gi,n,res,sold);
}
function chestAnim(g,gi,n,res,sold){
  const best=Math.max(-1,...res.map(x=>x.t==null?-1:x.t)),m=document.createElement('div');
  m.className='modal gan';m.style.setProperty('--bc',best<0?'#ffd45a':RAR[best][1]);document.body.appendChild(m);
  let stage=0,tm=[];const later=(f,t)=>tm.push(setTimeout(f,t)),clear=()=>{tm.forEach(clearTimeout);tm=[]};
  const intro=()=>{
    m.innerHTML=`<div class="rays"></div><img class="cz shk" src="assets/ui/chest${g.chest}.png" alt=""><div class="skip">ketuk untuk lewati</div>`;
    const cz=m.querySelector('.cz');
    [0,260,520,780,980].forEach(t=>later(()=>sfx('shake'),t));
    later(()=>{cz.src=`assets/ui/chest${g.chest}o.png`;cz.classList.remove('shk');cz.classList.add('opn');m.classList.add('flash');sfx('open')},1250);
    later(results,1950);
    m.onclick=()=>{clear();results()};
  };
  const results=()=>{
    if(stage)return;stage=1;m.onclick=null;m.classList.remove('flash');
    const tile=(x,i)=>{const f=gInfo(x);return `<div class="gi${f.t>=3?' hi':''}${n===1?' one':''}" style="--c:${f.c};--i:${i}"><img src="${f.img}" alt=""><b>${f.name}</b><small>${f.rar}</small>${x.nw?'<em>BARU</em>':''}${x.dup?`<em class="dup">${x.sold?`Maks, +${x.dg} emas`:'+1 salinan'}</em>`:''}</div>`};
    const again=()=>{const fr=n===1&&g.free&&gFree()<g.free,c=n===10?g.c10:g.c1;return{fr,c,ok:fr||S.dia>=c}};
    const ag=again();
    m.innerHTML=`<div class="gres"><h2>${g.n}${n>1?` x${n}`:''}</h2><div class="gg ${n>1?'ten':''}">${res.map(tile).join('')}</div>${sold?`<small class="mut">Ransel penuh: sebagian item dijual otomatis (+${sold} emas)</small>`:''}
      <div class="row gbtn"><button id="gx">Tutup</button><button class="pri" id="ga" ${ag.ok?'':'disabled'}>${ag.fr?`${ic('gift','s')}Gratis lagi`:`Buka ${n}x ${pill('diamond',ag.c,S.dia>=ag.c)}`}</button></div></div>`;
    res.forEach((x,i)=>later(()=>sfx('rev',gInfo(x).t),150+i*(n>1?130:0)));
    m.querySelector('#gx').onclick=()=>{clear();m.remove();gachaView()};
    m.querySelector('#ga').onclick=()=>{clear();m.remove();openChest(gi,n,ag.fr)};
  };
  intro();
}
function gachaView(){
  BG=NB='gacha';const fr=gFree();
  const panel=(g,gi)=>{const rem=g.free?Math.max(0,g.free-fr):0;
    return `<div class="gp" style="--gc:${g.col}"><h3>${g.n}</h3><div class="gc"><img src="assets/ui/chest${g.chest}.png" alt=""></div>
      <div class="gk">${(()=>{const m={};g.tiers.forEach((t,i)=>{m[CMAP[t]]=(m[CMAP[t]]||0)+g.w[i]});return Object.keys(m).map(r=>`<span style="color:${CRAR[r][1]}">${CRAR[r][0]} ${m[r]}%</span>`).join('')})()}</div>
      <small class="mut">${g.coin?'Koin, ':''}Perlengkapan, Kartu</small>
      <div class="gb">${g.free?`${rem||!adLeft('gch',2)?`<button class="pri" data-gf="${gi}" ${rem?'':'disabled'}>${ic('gift','s')}Gratis ${rem}/${g.free}</button>`:`<button class="adb ready" data-ga="${gi}">${ic('ad','s')}${adLbl('Buka gratis',`ke-${g.free+1}`,`${adLeft('gch',2)}/2 hari ini`)}</button>`}`:''}
      <button data-g1="${gi}" ${S.dia>=g.c1?'':'disabled'}>1x ${pill('diamond',g.c1,S.dia>=g.c1)}</button>
      <button class="pri" data-g10="${gi}" ${S.dia>=g.c10?'':'disabled'}>10x ${pill('diamond',g.c10,S.dia>=g.c10)}</button></div></div>`};
  show(`<div class="scr">${hdr('Gacha')}<div class="gz">${GACHA.map(panel).join('')}</div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>openChest(+b.dataset.gf,1,true));
  app.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>openChest(+b.dataset.ga,1,'ad'));
  app.querySelectorAll('[data-g1]').forEach(b=>b.onclick=()=>openChest(+b.dataset.g1,1,false));
  app.querySelectorAll('[data-g10]').forEach(b=>b.onclick=()=>openChest(+b.dataset.g10,10,false));
}

/* ---------- pengaturan (pojok kanan atas): musik, efek suara, mode penuh, hapus progres, tutup game ---------- */
function quitGame(){
  try{S&&save()}catch(e){}
  exitFS();silence();
  try{window.close()}catch(e){}
  setTimeout(()=>{   // jika browser menolak window.close(), tampilkan layar penutup
    const q=document.createElement('div');q.className='modal quit';q.style.zIndex=60;
    q.innerHTML=`<div class="mb"><h2>Game ditutup</h2><p class="sub" style="margin:0">Progres sudah tersimpan. Tab ini boleh kamu tutup.</p><button class="pri" data-ok>Main lagi</button></div>`;
    document.body.appendChild(q);q.querySelector('[data-ok]').onclick=()=>{q.remove();music(scene==='battle'?'battle':'calm')};
  },250);
}
function settings(){
  if(document.querySelector('.modal.set'))return;
  const m=document.createElement('div');m.className='modal set';document.body.appendChild(m);let conf=0;
  const close=()=>{document.removeEventListener('keydown',esc);setRedraw=null;m.remove()};
  const esc=e=>{if(e.key==='Escape')close()};
  document.addEventListener('keydown',esc);
  m.addEventListener('click',e=>{if(e.target===m)close()});
  const draw=()=>{
    const can=S&&scene==='ui',full=isFull(),nat=NATIVE_FS()&&!FSE();
    const y=(m.querySelector('.setb')||{}).scrollTop||0;queueMicrotask(()=>{const b=m.querySelector('.setb');if(b)b.scrollTop=y});
    m.innerHTML=`<div class="mb setb"><button class="xb" data-ok aria-label="Tutup">${ic('cross')}</button><h2>${ic('gear')}Pengaturan</h2>
      ${[['music','Musik','mv'],['sfx','Efek suara','sv']].map(([k,l,v])=>`<div class="srow"><span>${l}</span><button class="tg${cfg[k]?' on':''}" data-tg="${k}" aria-pressed="${cfg[k]}">${cfg[k]?'Nyala':'Mati'}</button><input type="range" min="0" max="100" value="${Math.round(cfg[v]*100)}" data-rg="${v}" data-k="${k}" ${cfg[k]?'':'disabled'} aria-label="Volume ${l}"></div>`).join('')}
      <div class="srow"><span>Grafis</span><div class="seg">${GFX.map(([k,l])=>`<button data-gf="${k}" class="${(cfg.gfx||'auto')===k?'on':''}" aria-pressed="${(cfg.gfx||'auto')===k}">${l}</button>`).join('')}</div></div>
      <div class="srow hint"><span>${['Rendah: tanpa jaring gerak jubah dan rambut, efek lebih sedikit, paling hemat baterai.','Sedang: gerak jubah 25 fps, efek dikurangi.','Tinggi: semua efek dan gerak penuh.'][gfxLvl()]}</span></div>
      ${canFS||nat?`<div class="srow"><span>Mode penuh${nat?' (diatur aplikasi)':''}</span><button class="tg${full?' on':''}" id="fsb" ${nat?'disabled':''} aria-pressed="${full}">${full?'Nyala':'Mati'}</button></div>`:''}
      ${S?conf===1?`<div class="srow dz"><span>Hapus semua progres secara permanen?</span><button class="pri" id="dy">Ya, hapus</button><button id="dn">Batal</button></div>`
        :`<div class="srow"><span>${can?'Progres permainan':'Hapus progres hanya bisa dari menu atau peta'}</span><button id="dl" ${can?'':'disabled'}>${ic('trash','s')}Hapus progres</button></div>`:''}
      ${conf===2?`<div class="srow dz"><span>Tutup game sekarang? Progres tersimpan.</span><button class="pri" id="qy">Ya, tutup</button><button id="qn">Batal</button></div>`
        :`<div class="srow"><span>Keluar dari permainan</span><button id="qg">${ic('cross','s')}Tutup game</button></div>`}</div>`;
    m.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const k=b.dataset.tg;cfg[k]=!cfg[k];saveCfg();applyAudio();if(k==='sfx')sfx('ok');draw()});
    m.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>{setGfx(b.dataset.gf);sfx('ok');draw()});
    m.querySelectorAll('[data-rg]').forEach(r=>{r.oninput=()=>{cfg[r.dataset.rg]=r.value/100;applyAudio()};r.onchange=()=>{saveCfg();if(r.dataset.k==='sfx')sfx('coin')}});
    m.querySelectorAll('[data-ok]').forEach(b=>b.onclick=close);
    const on=(id,f)=>{const e=m.querySelector(id);if(e)e.onclick=f};
    on('#fsb',()=>{if(FSE()){cfg.fsOff=true;saveCfg();exitFS().then(draw)}else{cfg.fsOff=false;saveCfg();enterFS().then(()=>setTimeout(draw,150))}});
    on('#dl',()=>{conf=1;draw()});on('#dn',()=>{conf=0;draw()});
    on('#qg',()=>{conf=2;draw()});on('#qn',()=>{conf=0;draw()});on('#qy',()=>{close();quitGame()});
    on('#dy',()=>{try{localStorage.removeItem(KEY);localStorage.removeItem(OLD)}catch(e){}S=null;bagSel=null;bagF=null;close();menu()});
  };
  setRedraw=draw;draw();
}
const gear=document.createElement('button');gear.id='gear';gear.setAttribute('aria-label','Pengaturan');gear.innerHTML=li('gear');gear.onclick=settings;document.body.appendChild(gear);
['pointerdown','keydown'].forEach(e=>document.addEventListener(e,unlock,{passive:true}));
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)sfx(b.id==='b'?'back':'click')},true);

/* ---------- v0.2: hadiah AFK, quest, catatan (Raja Iblis, hubungan, Catatan Takdir) ---------- */
// Waktu memakai jam HP, dengan penjaga mundur (waktu tidak boleh lebih kecil dari yang pernah tercatat). Versi server menyusul.
const nowT=()=>{const t=Math.max(Date.now(),S.afk.seen||0);S.afk.seen=t;return t};
const rpills=r=>[r.gold&&pill('gold',r.gold),r.exp&&pill('exp',r.exp),r.dia&&pill('diamond',r.dia),r.batu&&pill('batu',r.batu)].filter(Boolean).join('');
const giveR=r=>{let lv=0;S.gold+=r.gold||0;S.dia+=r.dia||0;S.mats.batu+=r.batu||0;if(r.exp)lv=gainExp(r.exp);if(lv)toast(`Level naik ke ${S.lv}!`)};
const afkBtn=()=>{const el=afkEl(S,nowT()),rd=el>=AFK_MIN;return `<button class="afkb${rd?' rdy':''}" id="afk">${li('gift')}<span>Hadiah AFK</span><b>${fmtT(el,1)}</b></button>`};
function afkView(){
  if(document.querySelector('.modal.afkm'))return;
  const m=document.createElement('div');m.className='modal afkm';document.body.appendChild(m);let tm=0;
  const close=()=>{clearInterval(tm);m.remove()};
  const info=()=>{const el=afkEl(S,nowT()),h=el/3.6e6,r=afkRate(S);return{el,g:Math.round(r.gold*h),e:Math.round(r.exp*h),b:+(r.batu*h).toFixed(1)}};
  const r0=afkRate(S);
  m.innerHTML=`<div class="mb"><h2>${ic('gift')}Hadiah AFK</h2><div class="afkt" id="at"></div><div class="bar x" style="width:100%"><i id="ab"></i></div>
    <small class="mut">Terkumpul maksimal ${afkCap(S)/3.6e6} jam. Per jam: ${r0.gold} emas, ${r0.exp} EXP (naik tiap stage dibuka).</small><div class="gr" id="ap"></div>
    <div class="row" style="width:100%"><button class="pri" id="ak">Klaim</button><button id="akd">${ic('ad','s')}${adLbl('Klaim x2','Hadiah AFK digandakan','tanpa batas harian')}</button></div>${!S.afkX&&adLeft('afkx',1)>0?`<button id="akx" class="adb">${ic('ad','s')}${adLbl('Perpanjang batas AFK','8 jam jadi 12 jam sampai klaim berikutnya','1/1 hari ini')}</button>`:''}<button id="ax">Tutup</button></div>`;
  const tick=()=>{const i=info(),ok=i.el>=AFK_MIN;
    m.querySelector('#at').textContent=fmtT(i.el)+' / '+fmtT(afkCap(S));m.querySelector('#ab').style.width=(i.el/afkCap(S)*100)+'%';
    m.querySelector('#ap').innerHTML=`${pill('gold',i.g)}${pill('exp',i.e)}${i.b>=.1?`<span class="pill">${mi('batu')}~${i.b}</span>`:''}`;
    m.querySelector('#ak').disabled=!ok;m.querySelector('#akd').disabled=!ok};
  tick();tm=setInterval(tick,1000);
  m.addEventListener('click',e=>{if(e.target===m)close()});
  m.querySelector('#ax').onclick=close;
  m.querySelector('#ak').onclick=()=>{close();afkClaim(1)};
  m.querySelector('#akd').onclick=()=>{close();watchAd(()=>afkClaim(2))};
  const akx=m.querySelector('#akx');if(akx)akx.onclick=()=>adGate('afkx',1,()=>{S.afkX=1;save();close();afkView();toast('Batas AFK 12 jam sampai klaim berikutnya')});
}
function afkClaim(mult){
  const now=nowT(),el=afkEl(S,now);if(el<AFK_MIN)return menu();
  const h=el/3.6e6,r=afkRoll(S,h,mult),tx=afkText(S),lt=afkLetter(S,h),cards=[];
  for(let i=0;i<r.cards;i++)cards.push(takeCard(rollCard()))
  const tk=0;   // v1.2: AFK tidak lagi memberi tiket
  giveR({gold:r.gold,exp:r.exp,batu:r.batu});
  if(lt){giveR(lt.r);S.kir.push({t:now,from:lt.from})}
  S.afk.t=now;S.afk.seen=now;S.afkX=0;qa('afk');save();
  modal(`<h2>Hadiah AFK${mult>1?' x2':''}</h2><small class="mut">${fmtT(el,1)} berlalu di gua</small>
    <div class="gr">${tk?rc(0,`${ic('tiket')}<b>+${tk}</b>`):''}${rc(0,`${ic('gold')}<b>+${r.gold}</b>`)}${rc(1,`${ic('exp')}<b>+${r.exp}</b>`)}${r.batu?rc(2,`${mi('batu')}<b>+${r.batu}</b>`):''}${cards.map((c,i)=>rc(3+i,`<img class="ic" src="assets/cards/${cimg(c.k)}.png" alt=""><b>${CARDS[c.k].n}${c.sold?` (Maks, +${c.g} emas)`:c.dup?' (+1 salinan)':' (baru)'}</b>`)).join('')}</div>
    <p class="evt">${tx.ev}</p><div class="whisp"><b>Raja Iblis</b>${tx.bay}</div>
    ${lt?`<div class="ltr"><b>Kiriman Tanpa Nama</b><br>${lt.line}<br><small class="mut">${lt.what}</small><div class="gr">${rpills(lt.r)}</div></div>`:''}`,()=>menu());
  sfx('coin');
}
let qTab='daily';
const dDef=d=>{const q=ensureQ(S,today()),a=q.sw&&q.sw[d.id],x=a&&DAILY_ALT.find(y=>y.id===a);return x?{...d,...x,id:d.id,alt:1}:d};   // quest harian yang diganti lewat iklan memakai definisi pengganti, id slot tetap
const qDaily=()=>{const q=ensureQ(S,today());return DAILY.map(dDef).map(d=>({id:d.id,n:d.n,val:q[d.k]||0,v:d.v,r:d.r,done:q.cl.includes(d.id),kind:'d',alt:d.alt})).concat([{id:'all',n:'Selesaikan semua quest harian',val:q.cl.length,v:DAILY.length,r:DAILY_ALL,done:!!q.bonus,kind:'b'}])};
const qMain=()=>MAINQ.map(m=>({id:m.id,n:m.n,val:qVal(S,m.k),v:m.v,r:m.r,done:S.mq.includes(m.id),kind:'m'}));
const qReady=x=>!x.done&&x.val>=x.v;
const qRank=x=>x.done?2:qReady(x)?0:1;
const qSort=a=>[...a].sort((x,y)=>qRank(x)-qRank(y));   // siap klaim di atas, lalu berjalan, lalu selesai
const qBadge=()=>qDaily().filter(qReady).length+qMain().filter(qReady).length;
const qClaim=x=>{   // validasi ulang lalu tandai diklaim; mengembalikan hadiah atau null
  const q=ensureQ(S,today());
  if(x.kind==='d'){const d=DAILY.map(dDef).find(y=>y.id===x.id);if(!d||q.cl.includes(x.id)||(q[d.k]||0)<d.v)return null;q.cl.push(x.id);return d.r}
  if(x.kind==='b'){if(q.bonus||q.cl.length<DAILY.length)return null;q.bonus=1;return DAILY_ALL}
  const m=MAINQ.find(y=>y.id===x.id);if(!m||S.mq.includes(x.id)||qVal(S,m.k)<m.v)return null;S.mq.push(x.id);return m.r;
};
function questView(tab){
  if(tab)qTab=tab;BG=NB='quest';const q=ensureQ(S,today());
  const dl=qDaily(),ml=qMain(),cur=qTab==='daily'?dl:ml,items=qSort(cur),rd=a=>a.filter(qReady).length;
  const row=x=>{const p=Math.min(x.val,x.v),ok=p>=x.v;
    return `<div class="rowi qb${qReady(x)?' ready':''}${x.done?' done':''}"><div class="cell">${ic(x.done?'check':'quest')}</div><div class="ri"><b>${x.n}</b><div class="bar x"><i style="width:${p/x.v*100}%"></i></div><small>${p}/${x.v}</small></div><div class="rcst">${rpills(x.r)}</div>${x.done?`<button disabled>${ic('check','s')}</button>`:`${x.kind==='d'&&!ok&&!x.alt&&!(q.sw&&Object.keys(q.sw).length)&&adLeft('qsw',1)>0?`<button class="adb" data-qs="${x.id}">${ic('ad','s')}${adLbl('Ganti','quest lain','1/1 hari ini')}</button>`:''}<button class="pri" data-q="${x.kind}:${x.id}" ${ok?'':'disabled'}>Klaim</button>`}</div>`};
  const body=items.map(row).join('')+(qTab==='daily'?'<small class="mut">Quest harian reset tiap hari (jam HP).</small>':'');
  const n=rd(cur);
  show(`<div class="scr">${hdr('Quest')}<div class="tabs"><button data-qt="daily" class="${qTab==='daily'?'on':''}${rd(dl)?' dot':''}">Harian</button><button data-qt="main" class="${qTab==='main'?'on':''}${rd(ml)?' dot':''}">Utama</button><button class="pri qall" id="qall" ${n?'':'disabled'}>Klaim semua${n?` (${n})`:''}</button></div><div class="list">${body}</div></div>`,'cave');
  $('#b').onclick=menu;
  app.querySelectorAll('[data-qt]').forEach(b=>b.onclick=()=>questView(b.dataset.qt));
  app.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
    const [k,id]=b.dataset.q.split(':'),x=cur.find(y=>y.kind===k&&y.id===id),r=x&&qClaim(x);
    if(!r)return;giveR(r);sfx('coin');save();questView();
  });
  app.querySelectorAll('[data-qs]').forEach(b=>b.onclick=()=>adGate('qsw',1,()=>{const alt=DAILY_ALT.find(a=>!Object.values(q.sw||{}).includes(a.id));if(!alt)return;q.sw={...(q.sw||{}),[b.dataset.qs]:alt.id};save();toast('Quest diganti');questView()}));
  $('#qall').onclick=()=>{   // klaim semua yang siap di tab ini (bonus harian ikut kalau semua harian sudah diklaim)
    let c=0;const tot={gold:0,exp:0,dia:0,batu:0};
    (qTab==='daily'?qDaily():qMain()).forEach(x=>{const r=qClaim(x);if(r){c++;for(const k in r)tot[k]=(tot[k]||0)+r[k]}});
    if(!c)return;giveR(tot);sfx('coin');save();toast(`${c} misi diklaim`);questView();
  };
  readyRows();
}
function relView(){
  const t=shTier(S.shadow),R=[...(S.eiraOn?[['Eira',S.eira]]:[]),...(S.kaelOn?[['Kael',S.kael]]:[]),...(S.miraOn?[['Mira',S.mira]]:[]),['Ayah',S.ayah],['Ibu',S.ibu],['Kakak',S.kakak]];
  return `<div class="stt"><div class="stat"><span>Raja Iblis</span><b>${SH_NAME[t]}</b></div><div class="whisp"><b>Raja Iblis</b>${whisper(S)}</div>
    ${R.map(([n,v])=>`<div class="rel"><span>${n}</span><div class="bar x"><i style="width:${Math.max(0,Math.min(100,(v+3)/9*100))}%"></i></div><small>${relLabel(v)}</small></div>`).join('')}
    <b style="font-size:.85rem">Catatan Takdir</b>${S.fate.length?`<ul class="fates">${S.fate.map(f=>`<li>${f.t}</li>`).join('')}</ul>`:'<small class="mut">Belum ada pilihan besar.</small>'}</div>`;
}

/* ---------- menu utama ---------- */
/* v2.7.5: kartu Power ada di profil menu utama (bukan di layar Karakter). Ketuk = rincian. */
const pwData=()=>{const pp=powerParts(stats()),pw=Math.round(pp.h+pp.a+pp.b),ti=Math.min(S.stage,STAGES.length-1),rec=STAGES[ti].rec,ps=pwStat(pw,rec),psc=Math.max(rec*1.3,pw),pct=v=>(v/psc*100).toFixed(1);return{pp,pw,ti,rec,ps,pct}};
const pwBlock=sh=>{const {pp,pw,ti,rec,ps,pct}=pwData();return `<button class="pwr" id="pw" style="--pc:${ps[1]}" aria-label="Power ${pw}, saran stage ${ti+1} ${rec}"><span class="pwn">${ic('bolt','s')}<small>POWER</small><b>${pw}</b></span><span class="pwm"><span class="pwg"><i class="h" style="width:${pct(pp.h)}%"></i><i class="a" style="width:${pct(pp.a)}%"></i><i class="b" style="width:${pct(pp.b)}%"></i><u style="left:${pct(rec)}%"></u></span><small class="pwt"><b style="color:${ps[1]}">${ps[0]}</b> · ${sh?'saran '+rec:'saran stage '+(ti+1)+': '+rec}</small></span></button>`};
const pwOpen=()=>{const {pp,pw}=pwData();const tot=pp.h+pp.a+pp.b,row=(n,d,v,c)=>`<div class="pdr"><span><b>${n}</b><small>${d}</small></span><span class="pdb"><i style="width:${(v/tot*100).toFixed(1)}%;background:${c}"></i></span><b>${Math.round(v)}</b><small>${Math.round(v/tot*100)}%</small></div>`;
    const nx=STAGES.slice(S.stage,S.stage+5).map((s,k)=>{const q=pwStat(pw,s.rec);return `<div class="pds"><span>Stage ${S.stage+k+1}${s.boss?' (Bos)':''}</span><span>${s.n}</span><b>${s.rec}</b><b style="color:${q[1]}">${q[0]}</b></div>`}).join('')||'<p class="mut">Semua stage sudah dibuka.</p>';
    modal(`<h2>${ic('bolt')}Power ${pw}</h2><div class="pdl">${row('Daya tahan','HP dan DEF',pp.h,'#4fa3ff')}${row('Serangan','Fisik/Sihir dan kritis',pp.a,'#ff7a5a')}${row('Blok','Perisai tiap giliran',pp.b,'#5be0d0')}</div><h3>Stage berikutnya</h3><div class="pdl">${nx}</div><small class="mut">Power hanya perkiraan. Sifat musuh, kartu, dan Resonansi dek tidak dihitung.</small>`)};
const hud=()=>{const x=Math.min(100,S.exp/need(S.lv)*100);
  return `<div class="hud hp"><div class="av"><img src="assets/chars/${mc()}.png" alt=""></div><div class="hm"><div class="hn"><b>${nm()}</b><span>Lv ${S.lv}</span></div><div class="bar x"><i style="width:${x}%"></i></div><div class="hc">${pill('gold',S.gold)}${pill('diamond',S.dia)}</div></div>${pwBlock(1)}</div>`};   // v2.7.5: Power satu kotak dengan profil
function menu(){
  if(S&&S.mxSold){const m=S.mxSold;S.mxSold=0;save();setTimeout(()=>toast(`Duplikat kartu Lv Maks terjual +${m} emas`),600)}   // v2.7.6
  if(S&&S.respec){S.respec=0;save();toast('Statistik diperbarui: STR, INT, VIT, AGI, DEX. Poin Stat dikembalikan penuh, silakan bagi ulang di menu Karakter.')}
  BG='title';const has=S&&S.done,adv=has&&S.stage>=1;
  if(S&&S.cvg){const g=S.cvg;S.cvg=0;save();if(g)setTimeout(()=>toast(`Kartu ganda dijadikan 1 salinan. Kelebihannya diganti ${g} emas.`),500)}
  if(S&&S.pendCard&&S.done)setTimeout(()=>{if(!document.querySelector('.modal.cp'))pickCard(()=>menu())},400);   // hadiah kartu yang belum dipilih
  clearInterval(window._afkT);
  if(!has){   // pemain baru: logo di tengah atas, tombol mulai di tengah, tanpa karakter
    show(`<div class="scr intro"><div class="ilogo"><h1>${LOGO}</h1></div><div class="icenter"><button class="pri main" id="go"><span class="mi">${li('play')}</span><span class="mt"><b>Mulai cerita</b></span></button></div><div class="ver">${VER}</div></div>`,'title');
    app.insertAdjacentHTML('beforeend',`<div class="hubinfo"><button class="sm" id="abt" aria-label="Tentang">${li('info')}</button><button class="sm" id="log" aria-label="Log update">${li('log')}</button></div>`);
    $('#abt').onclick=()=>info(ABOUT);$('#log').onclick=()=>info(LOG);$('#go').onclick=()=>{fs();startStory()};return;
  }   // Tempa, Toko, Gacha, Quest dan Hadiah AFK terbuka setelah stage 1 dimenangkan
  const tile=(id,i,l,bd)=>`<button class="tile" id="${id}"><span class="ti">${li(i)}${bd?`<i class="bdg">${bd}</i>`:''}</span><span>${l}</span></button>`;
  const tl=has?[tile('t-ch','char','Karakter',Object.keys(UP).some(k=>S.up[k]<10&&S.sp>=upCost(S.up[k]))?S.sp:0),tile('t-bg','pack','Ransel'),tile('t-kt','deck','Kartu')]:[];
  const tl2=[];   // kelompok kanan: Toko, Gacha, Quest
  if(adv){tl.push(tile('t-fg','forge','Tempa'));tl2.push(tile('t-dg','dgn','Dungeon',dgBadge()).replace('<span class="ti">','<span class="ti">🏰'),tile('t-sh','shop','Toko'),tile('t-gc','gacha','Gacha'),tile('t-qs','quest','Quest',qBadge()))}
  show(`<div class="scr hub"><div class="lf">${has?hud():''}${spx(has?mc():'malzereth',has?'':'dim')}</div>
    <div class="rt"><h1>${LOGO}</h1><div class="spacer"></div>
      <button class="pri main" id="go"><span class="mi">${li('play')}</span><span class="mt"><b>${has?'Lanjutkan cerita':'Mulai cerita'}</b>${adv?`<small>Stage ${Math.min(S.stage+1,STAGES.length)} dari ${STAGES.length}</small>`:''}</span></button>${adv?afkBtn():''}
      ${has?`<div class="tiles"><div class="tg" style="--n:${tl.length}">${tl.join('')}</div>${tl2.length?`<i class="tsep"></i><div class="tg" style="--n:${tl2.length}">${tl2.join('')}</div>`:''}</div>${adv?'':'<p class="tip">Menangkan stage pertama untuk membuka Tempa, Toko, Gacha, dan Quest.</p>'}`:''}</div></div>`,'title');
  app.insertAdjacentHTML('beforeend',`<div class="hubinfo"><button class="sm" id="abt" aria-label="Tentang">${li('info')}</button><button class="sm" id="log" aria-label="Log update">${li('log')}</button></div>`);
  $('#abt').onclick=()=>info(ABOUT);$('#log').onclick=()=>info(LOG);
  $('#go').onclick=()=>{fs();if(!has)startStory();else if(!S.ch2)story(BABAK2,()=>{S.ch2=1;save();stageMap(null)});else stageMap(null)};
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  if(has){on('#pw',pwOpen);on('#t-ch',()=>charView('stat'));on('#t-bg',()=>{bagSel=null;bagF=null;charView('bag')});on('#t-kt',()=>cardsView('col'));on('#t-fg',()=>forge('make'));on('#t-sh',()=>shop('paket'));on('#t-gc',gachaView);on('#t-qs',()=>questView(qTab));on('#t-dg',()=>dungeon());on('#afk',afkView)}
  window._afkT=setInterval(()=>{const b=$('#afk');if(!b||scene!=='ui')return;const el=afkEl(S,nowT());b.classList.toggle('rdy',el>=AFK_MIN);b.classList.toggle('dot',el>=afkCap(S));const t=b.querySelector('b');if(t)t.textContent=fmtT(el,1)},15000);
}
const withRes=(st,keys)=>{const b={...st},r=resOf(keys).bonus;for(const k in r)b[k]=Math.min(CAP[k]!=null?CAP[k]:1e9,(b[k]||0)+r[k]);return b};   // v1.9: Resonansi Dek ditambahkan ke statistik battle
const SCW={str:4,int:4,vit:3,agi:3,dex:3,hp:1,patk:4,matk:4,pdef:4,mdef:4,blk:4,crit:3,cdm:.8,eva:3,pen:2,lif:5,reg:6,pres:2,fres:2};
const score=i=>{const x=istat(i);let v=0;for(const k in x)v+=(SCW[k]||1)*x[k];return v+(TPL[i.t].en?30*TPL[i.t].en:0)+(i.ef?24:0)};   // aksesori energi bernilai tinggi, jangan dianggap sampah
const better=i=>{const c=S.eq[TPL[i.t].slot];return c!==i.id&&(!c||!ITEM(c)||score(i)>score(ITEM(c)))};
function dots(){
  if(!S||!S.bag)return;
  const mark=(q,on)=>on&&app.querySelectorAll(q).forEach(e=>{if(!e.querySelector('.bdg'))e.classList.add('dot')});   // tile yang sudah punya badge angka tidak diberi titik lagi
  const sp=Object.keys(UP).some(k=>S.up[k]<10&&S.sp>=upCost(S.up[k]));
  const up=S.bag.filter(better);
  const best=sl=>Math.max(0,...S.bag.filter(i=>TPL[i.t].slot===sl).map(score));
  const worth=(sl,t)=>S.bag.length<60&&afford(FORGE[t])&&score({t:gid(sl,t),lv:0})>best(sl);
  const craft=SLOTS.some(([sl])=>[1,2,3,4,5,6].some(t=>worth(sl,t)));
  app.querySelectorAll('[data-mk]').forEach(b=>{if(worth(fSlot,+b.dataset.mk))b.classList.add('dot')});
  app.querySelectorAll('[data-fs]').forEach(b=>{if([1,2,3,4,5,6].some(t=>worth(b.dataset.fs,t)))b.classList.add('dot')});
  mark('[data-ft=make]',craft);   // v1.8: titik Tempa hanya bila ada item tempaan yang lebih baik dari semua item di ransel/terpasang
  // v2.7.2: titik Kartu hanya untuk kartu yang BENAR-BENAR bisa di-upgrade sekarang: emas cukup, dan (kartu skill biasa) duplikat cukup, atau (kartu senjata) Serpihan Rune cukup
  const cardUp=k=>CARDS[k]&&clvOf(k)<MAXCL&&afford(ucost(k))&&(CARDS[k].sp||dupHave(k)>=dupNeed(k));
  const kUp=[...new Set([...Object.keys(S.col).filter(k=>S.col[k]>0&&!CARDS[k].sp),...S.deck,...spKeys()])].filter(cardUp);
  const kUse=[...S.deck,...spKeys()].filter(cardUp);   // v2.7.6: titik menu Dek hanya bila kartu yang DIPAKAI (dek + senjata) bisa di-upgrade
  mark('#t-kt',kUse.length);kUp.forEach(k=>mark(`[data-k="${k}"],[data-w="${k}"]`,1));if(kSel&&kUp.includes(kSel))mark('#kup:not([disabled])',1);
  // v2.7.2: titik Perlengkapan: item terpasang yang bisa diperkuat sekarang (emas + Batu Asah cukup), selain item yang lebih baik di ransel
  const enhOk=i=>i&&i.lv<MAXLV&&S.gold>=25*(i.lv+1)*(1+TPL[i.t].r)&&S.mats.batu>=1+(i.lv>>1);
  const eqUp=Object.values(S.eq).map(id=>ITEM(id)).filter(enhOk);
  mark('#t-ch',sp||eqUp.length);mark('[data-t=stat]',sp);mark('#t-bg,[data-t=bag]',up.length||eqUp.length);
  eqUp.forEach(i=>mark(`[data-id="${i.id}"],[data-s="${TPL[i.t].slot}"]`,1));
  up.forEach(i=>mark(`[data-id="${i.id}"],[data-s="${TPL[i.t].slot}"]`,1));
  mark('#t-fg',craft);mark('#enh:not([disabled])',1);
  mark('#t-qs',qBadge());mark('[data-kt=combo]',EVO.some(canEvo));mark('[data-ev]:not([disabled])',1);mark('#t-gc',GACHA.some(x=>x.free&&gFree()<x.free));mark('[data-gf]:not([disabled])',1);mark('#afk',afkEl(S,nowT())>=AFK_MAX);
}
norm();
boot();
