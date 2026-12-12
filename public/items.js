// v1.7: tiap item punya gambar sendiri (ic). Item otomatis memakai {slot}_{tier}, item khusus memakai kuncinya sendiri. SIC tetap dipakai untuk gambar slot kosong.
// v1.6 Template item. Stat perlengkapan memakai nama yang sama dengan statistik petarung (lihat rpg.js):
// atribut (str, int, vit, agi, dex) dan statistik langsung (hp, patk, matk, pdef, mdef, blk, crit, cdm, eva, pen, lif, reg, pres, fres).
// RING_CAP: v2.3.1 dimatikan. Dulu cincin energi membatasi kartu per giliran walau energi masih sisa (terasa seperti bug). Ubah ke true untuk menghidupkan batas itu lagi.
export const RING_CAP=false;
// card = kartu khusus yang otomatis masuk dek saat item (senjata) dipakai. en = energi tambahan tiap giliran, lim = batas kartu per giliran sebagai harganya (hanya cincin Legend ke atas).
// Penguatan: tiap level menambah ENH (persen) dari nilai dasar. Level 5 kira-kira setara naik setengah sampai satu tier, jadi tier tinggi selalu lebih bernilai dari item rendah yang diperkuat.
export const SLOTS=[['helm','Helm'],['zirah','Zirah'],['celana','Celana'],['sepatu','Sepatu'],['sabuk','Sabuk'],['pedang','Pedang'],['panah','Busur'],['tongkat','Tongkat Sihir'],['cincin','Cincin'],['sarung','Sarung Tangan']];
export const SIC={helm:'helm',zirah:'zirah',celana:'celana',sepatu:'sepatu',sabuk:'sabuk',pedang:'pedang',panah:'busur',tongkat:'tongkat',cincin:'cincin',sarung:'sarung'};
export const RAR=[['Common','#a79bb3'],['Basic','#6fa56f'],['Rare','#6a7ae0'],['Epic','#b86fe0'],['Legend','#e0b84a'],['Mythic','#e05a5a'],['Immortal','#ff9be8']];
export const MAXLV=5;
export const gid=(s,t)=>`g_${s}_${t}`;
// nama, satuan, urutan tampil. Kelompok: atribut dulu, lalu statistik turunan.
export const SEC={
  str:['STR',''],int:['INT',''],vit:['VIT',''],agi:['AGI',''],dex:['DEX',''],
  hp:['HP maks',''],patk:['Serangan Fisik',''],matk:['Serangan Sihir',''],pdef:['DEF Fisik','%'],mdef:['DEF Sihir','%'],blk:['Bonus Blok',''],
  crit:['Peluang Kritis','%'],cdm:['Damage Kritis','%'],eva:['Elak','%'],pen:['Tembus','%'],lif:['Hisap Darah','%'],reg:['Pulih HP/giliran',''],pres:['Tahan Racun',''],fres:['Tahan Api','']
};
export const SK=Object.keys(SEC);
export const ATTRK=['str','int','vit','agi','dex'];
export const ENH=.10;
export const CFG={
  TA:[1,1.3,1.69,2.2,2.86,3.71,4.83],      // kurva tier atribut utama (tiap item membawa satu atribut). Hasil kalibrasi simulator (tools/sim)
  TF:[0.4,0.51,0.66,0.84,1.07,1.38,1.76],  // kurva tier stat langsung datar (hp, serangan, blok, tahan, pulih)
  TP:[0.6,0.77,1,1.29,1.66,2.14,2.77],     // kurva tier stat persen (DEF, kritis, elak, tembus, hisap)
  PCT:['pdef','mdef','crit','cdm','eva','pen','lif']
};
// nilai dasar tier Common per slot
const B={
  helm:{int:1,mdef:1.5,hp:3},
  tongkat:{int:1,matk:1.5,cdm:2.5},
  zirah:{vit:1,pdef:2.5,hp:5,blk:.5},
  sabuk:{vit:1,blk:.5,pres:1,fres:1},
  pedang:{str:1,patk:1.5,crit:1},
  sarung:{str:1,patk:.5,pen:1.5,cdm:1.5},
  sepatu:{agi:1,eva:1,reg:.2},
  celana:{agi:1,pdef:1,mdef:1,hp:3},
  panah:{dex:1,patk:1.5,crit:1.5,pen:1},
  cincin:{dex:1,crit:.5,cdm:2,lif:.5}
};
const NOUN={helm:'Helm',zirah:'Zirah',celana:'Celana',sepatu:'Sepatu',sabuk:'Sabuk',pedang:'Pedang',panah:'Busur',tongkat:'Tongkat',cincin:'Cincin',sarung:'Sarung Tangan'};
const ADJ=['Usang','Besi','Perak','Naga','Cahaya','Langit','Keabadian'];
const r1=v=>Math.round(v*10)/10;
export function buildTPL(cfg=CFG){
  const T={
    pedang_tumpul:{n:'Pedang Tumpul Pengasingan',slot:'pedang',ic:'pedang_tumpul',r:0,patk:1},
    belati_goblin:{n:'Belati Goblin',slot:'pedang',ic:'belati_goblin',r:1,patk:2,dex:1,crit:1,card:'colong'},
    tongkat_jamur:{n:'Tongkat Jamur',slot:'tongkat',ic:'tongkat_jamur',r:1,matk:2,int:1,hp:3,card:'spora'},
    bilah_makam:{n:'Bilah Makam Tua',slot:'pedang',ic:'bilah_makam',r:2,patk:3,str:2,pen:2,card:'tebas_makam'},
    kapak_golem:{n:'Bilah Gerbang Batu',slot:'pedang',ic:'kapak_golem',r:3,patk:5,str:3,crit:2,card:'hantam'},
    topi_kulit:{n:'Topi Kulit Tikus',slot:'helm',ic:'topi_kulit',r:0,vit:1},
    helm_karat:{n:'Helm Besi Karat',slot:'helm',ic:'helm_karat',r:1,vit:1,hp:4,pdef:1},
    jubah_lusuh:{n:'Jubah Bangsawan Lusuh',slot:'zirah',ic:'jubah_lusuh',r:0,hp:4,blk:1,mdef:1},
    zirah_penjaga:{n:'Zirah Penjaga Gua',slot:'zirah',ic:'zirah_penjaga',r:2,vit:1,hp:4,pdef:4,blk:1},
    zirah_pemburu:{n:'Zirah Pemburu',slot:'zirah',ic:'zirah_pemburu',r:2,vit:2,hp:2,pdef:3,agi:1,blk:2},
    cincin_aldervane:{n:'Cincin Keluarga Aldervane',slot:'cincin',ic:'cincin_aldervane',r:0,hp:5,mdef:1},
    cincin_laba:{n:'Cincin Benang Laba-laba',slot:'cincin',ic:'cincin_laba',r:1,patk:2,blk:1,pres:1},
    // Chapter 2 (drop Wilayah 2)
    sepatu_serigala:{n:'Sepatu Kulit Serigala',slot:'sepatu',ic:'sepatu_serigala',r:1,agi:2,hp:3,pdef:1},
    sarung_gagak:{n:'Sarung Tangan Bulu Gagak',slot:'sarung',ic:'sarung_gagak',r:1,dex:2,crit:2,patk:1},
    helm_jerami:{n:'Helm Jerami Anyam',slot:'helm',ic:'helm_jerami',r:2,vit:2,hp:5,pdef:2,mdef:3},
    parang_penjarah:{n:'Parang Penjarah',slot:'pedang',ic:'parang_penjarah',r:2,patk:4,str:2,dex:1,card:'tebas_rampas'},
    busur_penjarah:{n:'Busur Penjarah',slot:'panah',ic:'busur_penjarah',r:2,patk:4,dex:2,pen:3,card:'bidik_celah'},
    zirah_rampasan:{n:'Zirah Rampasan Penjarah',slot:'zirah',ic:'zirah_rampasan',r:3,vit:3,str:1,hp:6,pdef:6,mdef:2,blk:3},
    sabuk_ular:{n:'Sabuk Kulit Ular Rawa',slot:'sabuk',ic:'sabuk_ular',r:1,vit:2,hp:4,blk:1,pres:2},
    celana_taring:{n:'Celana Kulit Babi Hutan',slot:'celana',ic:'celana_taring',r:2,agi:1,vit:1,hp:5,pdef:3,mdef:2},
    cincin_taring:{n:'Cincin Taring Anjing',slot:'cincin',ic:'cincin_taring',r:2,dex:2,crit:2,cdm:5,lif:1},
    tongkat_balai:{n:'Tongkat Pelita Balai',slot:'tongkat',ic:'tongkat_balai',r:2,int:3,matk:4,mdef:1,card:'pelita_balai'},
    // Chapter 3: drop Hutan Kabut
    sepatu_rusa:{n:'Sepatu Kulit Rusa',slot:'sepatu',ic:'sepatu_rusa',r:2,agi:3,hp:4,pdef:2},
    cincin_kunang:{n:'Cincin Kunang Hantu',slot:'cincin',ic:'cincin_kunang',r:2,int:3,matk:2,crit:2},
    sarung_akar:{n:'Sarung Tangan Akar',slot:'sarung',ic:'sarung_akar',r:2,str:3,patk:2,blk:1},
    celana_lumut:{n:'Celana Lumut Beruang',slot:'celana',ic:'celana_lumut',r:3,vit:3,hp:7,pdef:3,mdef:2},
    helm_bayangan:{n:'Helm Prajurit Bayangan',slot:'helm',ic:'helm_bayangan',r:3,vit:3,str:1,hp:6,pdef:4,mdef:2},
    sabuk_kabut:{n:'Sabuk Kabut',slot:'sabuk',ic:'sabuk_kabut',r:2,agi:2,vit:1,hp:5,blk:2},
    tongkat_bulu:{n:'Tongkat Bulu Hantu',slot:'tongkat',ic:'tongkat_bulu',r:3,int:4,matk:5,mdef:2,card:'bulu_hantu'},
    busur_kabut:{n:'Busur Kabut Pos Jaga',slot:'panah',ic:'busur_kabut',r:3,dex:3,patk:5,pen:4,card:'bidik_kabut'},
    zirah_kulitkayu:{n:'Zirah Kulit Kayu Tua',slot:'zirah',ic:'zirah_kulitkayu',r:3,vit:4,hp:9,pdef:7,mdef:3,blk:3},
    pedang_rimba:{n:'Bilah Cabang Rimba',slot:'pedang',ic:'pedang_rimba',r:4,patk:7,str:4,crit:3,card:'tebas_rimba'},
    // Chapter 4: drop Reruntuhan Kuno
    sarung_sengat:{n:'Sarung Tangan Sengat Batu',slot:'sarung',ic:'sarung_sengat',r:3,dex:3,patk:3,pen:2,blk:1},
    helm_gargoyle:{n:'Helm Tanduk Gargoyle',slot:'helm',ic:'helm_gargoyle',r:3,vit:3,hp:7,pdef:5,mdef:2},
    cincin_bisik:{n:'Cincin Bisikan',slot:'cincin',ic:'cincin_bisik',r:3,int:4,matk:3,crit:3},
    tongkat_lentera:{n:'Tongkat Lentera Roh',slot:'tongkat',ic:'tongkat_lentera',r:3,int:4,matk:6,mdef:2,card:'cahaya_lentera'},
    sabuk_kitab:{n:'Sabuk Halaman Tua',slot:'sabuk',ic:'sabuk_kitab',r:3,int:2,vit:2,hp:6,mdef:3,blk:2},
    sepatu_peziarah:{n:'Sepatu Peziarah Makam',slot:'sepatu',ic:'sepatu_peziarah',r:3,agi:4,hp:5,pdef:2,eva:2},
    zirah_kristal:{n:'Zirah Serpih Kristal',slot:'zirah',ic:'zirah_kristal',r:3,vit:4,hp:10,pdef:6,mdef:5,blk:3},
    celana_pemuja:{n:'Celana Jubah Pemuja',slot:'celana',ic:'celana_pemuja',r:3,int:2,vit:2,hp:7,pdef:3,mdef:4},
    busur_cermin:{n:'Busur Kaca Cermin',slot:'panah',ic:'busur_cermin',r:3,dex:4,patk:6,pen:4,crit:2,card:'bidik_cermin'},
    pedang_prasasti:{n:'Bilah Prasasti',slot:'pedang',ic:'pedang_prasasti',r:4,patk:8,str:5,crit:3,pen:3,card:'tebas_prasasti'},
    // Chapter 5: drop Benteng Perbatasan
    sarung_perayap:{n:'Sarung Tangan Cakar Perayap',slot:'sarung',ic:'sarung_perayap',r:3,dex:4,patk:4,pen:2,blk:1},
    helm_prajurit:{n:'Helm Prajurit Benteng',slot:'helm',ic:'helm_prajurit',r:3,vit:4,hp:8,pdef:6,mdef:2},
    cincin_panji:{n:'Cincin Panji Benteng',slot:'cincin',ic:'cincin_panji',r:3,int:4,matk:4,crit:3,hp:3},
    tongkat_elang:{n:'Tongkat Sayap Elang',slot:'tongkat',ic:'tongkat_elang',r:3,int:5,matk:7,mdef:2,card:'sayap_elang'},
    sabuk_komandan:{n:'Sabuk Komandan',slot:'sabuk',ic:'sabuk_komandan',r:3,str:2,vit:2,hp:7,pdef:3,blk:3},
    sepatu_penjaga:{n:'Sepatu Penjaga Tembok',slot:'sepatu',ic:'sepatu_penjaga',r:3,agi:4,hp:6,pdef:3,eva:2},
    zirah_benteng:{n:'Zirah Pelat Benteng',slot:'zirah',ic:'zirah_benteng',r:3,vit:5,hp:11,pdef:8,mdef:4,blk:3},
    celana_benang:{n:'Celana Benang Rahmat',slot:'celana',ic:'celana_benang',r:3,int:2,vit:3,hp:8,pdef:3,mdef:5},
    busur_ordo:{n:'Busur Panji Ordo',slot:'panah',ic:'busur_ordo',r:3,dex:5,patk:7,pen:4,crit:2,card:'bidik_ordo'},
    pedang_rahmat:{n:'Bilah Rahmat Putih',slot:'pedang',ic:'pedang_rahmat',r:4,patk:9,str:6,crit:3,pen:3,card:'tebas_rahmat'}
  };
  // Item otomatis: 10 slot x 7 tier (Common..Immortal). Senjata (pedang/busur/tongkat) tier Rare ke atas membawa kartu khusus unik.
  SLOTS.forEach(([s])=>cfg.TA.forEach((_,t)=>{
    const o={n:`${NOUN[s]} ${ADJ[t]}`,slot:s,ic:`${s}_${t}`,r:t};   // gambar unik per item: assets/items/{slot}_{tier}.png
    for(const k in B[s])o[k]=r1(B[s][k]*(ATTRK.includes(k)?cfg.TA[t]:cfg.PCT.includes(k)?cfg.TP[t]:cfg.TF[t]));
    if(['pedang','panah','tongkat'].includes(s)&&t>=2)o.card=`sp_${s}_${t}`;
    if(s==='cincin'&&t>=4){o.en=1;o.lim=[3,4,5][t-4]}   // Legend ke atas: +1 energi. lim (Legend 3, Mythic 4, Immortal 5) hanya berlaku bila RING_CAP true
    T[gid(s,t)]=o}));
  return T}
export const TPL=buildTPL();
// stat item pada level penguatan lv (satu desimal)
export const statOf=(t,lv)=>{const o={};for(const k of SK)if(t[k])o[k]=r1(t[k]*(1+ENH*lv));return o};
export const START_ITEMS=['pedang_tumpul','jubah_lusuh','cincin_aldervane'];

/* ===== v2.0: variasi perlengkapan =====
   Tiap item yang dibuat (drop, tempa, toko, gabung) di-roll sekali dan hasilnya disimpan di item:
   ax = stat acak [[kunci,nilai],...]  (jumlah menurut tier, AXN)
   set = id set (tier Rare ke atas)    ef = [kunci efek, nilai] (tier Epic ke atas, satu efek khusus)
   ro = penanda sudah di-roll (save lama di-roll saat dimuat). */
export const AXN=[0,1,1,2,2,3,3];
const AXB={patk:1.5,matk:1.5,hp:4,blk:.6,reg:.25,pdef:1.5,mdef:1.5,crit:1,cdm:2.5,eva:1,pen:1.5,lif:.5,str:.7,int:.7,vit:.7,agi:.7,dex:.7};
export const AXK=Object.keys(AXB);
const AXC=k=>ATTRK.includes(k)?CFG.TA:CFG.PCT.includes(k)?CFG.TP:CFG.TF;
const AXS=.6;   // stat acak sengaja lebih kecil dari stat dasar item, supaya tier tetap menentukan kekuatan dan roll hanya mengarahkan build
/* nama efek (dipakai item, set, dan perk atribut). Kunci yang sama diproses di battle (game.js). */
export const EFD={
  tiap:{n:'Perisai Tetap',t:v=>`Awal tiap giliran: +${v} blok.`,c:'#6fa0e0'},
  balas:{n:'Duri Baja',t:v=>`Saat diserang musuh: balas ${v} damage (menembus blok).`,c:'#c8c8d8'},
  pf:{n:'Amarah Baja',t:v=>`Damage kartu Fisik +${v}%.`,c:'#ff8a7a'},
  pm:{n:'Gema Arkana',t:v=>`Damage kartu Sihir, Gelap, Terang +${v}%.`,c:'#c77dff'},
  buka:{n:'Serangan Pembuka',t:v=>`Kartu damage pertama tiap giliran +${v}% damage.`,c:'#ffd070'},
  buru:{n:'Naluri Pemburu',t:v=>`Damage +${v}% ke musuh dengan HP 40% ke bawah.`,c:'#e0b84a'},
  racun:{n:'Taring Ular',t:v=>`Awal tiap giliran: musuh terkena Racun +${v}.`,c:'#7bd88f'},
  napas:{n:'Napas Pertama',t:v=>`Giliran pertama tiap battle: +${v} energi.`,c:'#6ad0ff'},
  tekad:{n:'Tekad Terakhir',t:v=>`Sekali per battle: saat HP habis, pulih ${v}% HP maks dan lanjut bertarung.`,c:'#ff9be8'},
  tarik:{n:'Tangan Cekatan',t:v=>`Tarik ${v} kartu lebih banyak tiap giliran.`,c:'#9fe0d0'},
  kaca:{n:'Mata Pisau',t:v=>`Semua damage kartu +${v}%, tetapi DEF Fisik dan DEF Sihir -${Math.round(v*.6)}%.`,c:'#ff6a6a'}
};
/* efek khusus item (tier Epic ke atas). v = nilai untuk [Epic, Legend, Mythic, Immortal]. sl = slot yang bisa membawa efek itu. */
export const EFX={
  tiap:{v:[2,3,5,7],sl:['zirah','sabuk','celana','helm','sepatu']},
  balas:{v:[3,5,8,12],sl:['zirah','sabuk','sarung','celana']},
  pf:{v:[6,9,13,18],sl:['pedang','sarung','panah','cincin']},
  pm:{v:[6,9,13,18],sl:['tongkat','helm','cincin','sarung']},
  buka:{v:[15,22,32,45],sl:['pedang','panah','tongkat','sarung']},
  buru:{v:[12,18,26,36],sl:['panah','pedang','cincin','helm']},
  racun:{v:[1,1,2,3],sl:['sarung','panah','sepatu','pedang']},
  napas:{v:[1,1,1,2],sl:['sepatu','cincin','sabuk','celana']},
  tekad:{v:[15,20,30,40],sl:['zirah','helm','sabuk','celana']},
  kaca:{v:[12,18,26,36],sl:['pedang','panah','tongkat','sarung']}
};
/* Set perlengkapan: tiap item Rare ke atas milik satu set. 2/4/6 potong yang dipakai bersamaan membuka bonus (kunci stat atau kunci efek). */
export const SETS={
  jaga:{n:'Penjaga Gerbang',c:'#6fa0e0',b:[[2,{blk:3}],[4,{pdef:10}],[6,{tiap:6,balas:4}]]},
  buru:{n:'Pemburu Bayangan',c:'#e0b84a',b:[[2,{crit:6}],[4,{cdm:25}],[6,{pen:15,buru:20}]]},
  sihir:{n:'Penenun Sihir',c:'#c77dff',b:[[2,{matk:3}],[4,{mdef:10}],[6,{pm:20,napas:1}]]},
  naga:{n:'Darah Naga',c:'#ff7a5a',b:[[2,{hp:20}],[4,{lif:6}],[6,{reg:2,pf:15}]]},
  angin:{n:'Penari Angin',c:'#7bd8c8',b:[[2,{eva:6}],[4,{reg:1,tarik:1}],[6,{eva:8,buka:30}]]}
};
export const SETK=Object.keys(SETS);
export const isEfKey=k=>!!EFD[k];
const pick=(a,r)=>a[Math.floor(r()*a.length)];
export function rollAx(r,rnd=Math.random){
  const n=AXN[r]||0,pool=[...AXK],o=[];
  for(let i=0;i<n&&pool.length;i++){
    const k=pool.splice(Math.floor(rnd()*pool.length),1)[0],q=.7+rnd()*.6;   // kualitas roll 70% sampai 130%
    o.push([k,r1(AXB[k]*AXC(k)[r]*AXS*q)])}
  return o}
export function rollEf(slot,r,rnd=Math.random){
  if(r<3)return null;const ks=Object.keys(EFX).filter(k=>EFX[k].sl.includes(slot));const k=pick(ks,rnd);return [k,EFX[k].v[r-3]]}
/* opt.set = set pilihan (tempa dengan set). opt.keepSet = set turunan saat gabung. */
export function rollItem(tid,opt={},rnd=Math.random){
  const t=TPL[tid];if(!t)return {ro:1};const o={ro:1},ax=rollAx(t.r,rnd);
  if(ax.length)o.ax=ax;
  if(t.r>=2)o.set=opt.set&&SETS[opt.set]?opt.set:pick(SETK,rnd);
  const ef=rollEf(t.slot,t.r,rnd);if(ef)o.ef=ef;
  return o}
/* stat item = stat dasar + penguatan, ditambah stat acak (ikut diperkuat) */
export const istatOf=(it)=>{const o=statOf(TPL[it.t],it.lv||0);for(const [k,v] of (it.ax||[]))o[k]=r1((o[k]||0)+v*(1+ENH*(it.lv||0)));return o};
/* ringkasan efek dari perlengkapan terpasang: st = delta statistik, ef = efek battle, sets = kemajuan set */
export function gearFx(items){
  const st={},ef={},cnt={};
  const addEf=(k,v)=>{if(k==='tekad')ef[k]=Math.max(ef[k]||0,v);else ef[k]=(ef[k]||0)+v};
  for(const it of items){if(it.set)cnt[it.set]=(cnt[it.set]||0)+1;if(it.ef)addEf(it.ef[0],it.ef[1])}
  const sets=[];
  for(const id in SETS){const n=cnt[id]||0;if(!n)continue;const act=[];
    for(const [need,b] of SETS[id].b)if(n>=need){act.push(need);for(const k in b){if(isEfKey(k))addEf(k,b[k]);else st[k]=(st[k]||0)+b[k]}}
    sets.push({id,n,act})}
  return {st,ef,sets}}
/* kaca: dipecah jadi damage Fisik dan Sihir plus DEF turun */
export function expandEf(ef,st){
  const e={...ef};if(e.kaca){e.pf=(e.pf||0)+e.kaca;e.pm=(e.pm||0)+e.kaca;const d=Math.round(e.kaca*.6);st.pdef=(st.pdef||0)-d;st.mdef=(st.mdef||0)-d;delete e.kaca;e._kaca=1}
  return e}

