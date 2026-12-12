export const CARDS = {
  pukul:{n:'Pukulan Lemah',c:1,t:'serang',d:3},
  tebas:{n:'Tebas',c:1,t:'serang',d:6},
  panah:{n:'Panah',c:1,t:'serang',d:5},
  tameng:{n:'Tameng',c:1,t:'bertahan',b:6},
  api:{n:'Api Kecil',c:2,t:'sihir',d:11},
  tusuk:{n:'Tusukan Cepat',c:0,t:'serang',d:3},
  dinding:{n:'Dinding Batu',c:2,t:'bertahan',b:14},
  badai:{n:'Badai Es',c:2,t:'sihir',d:9,draw:1},
  kutuk:{n:'Kutukan',c:1,t:'gelap',d:9,self:3,sh:1},
  pulih:{n:'Doa Pemulihan',c:2,t:'terang',heal:8,sh:-1},
  neraka:{n:'Api Neraka',c:1,t:'sihir',d:45},
  kegelapan:{n:'Gelombang Gelap',c:2,t:'gelap',d:80},
  sayat:{n:'Sayatan Ganda',c:1,t:'serang',d:4,x:2},
  tinju:{n:'Tinju Baja',c:2,t:'serang',d:9,b:5},
  doa:{n:'Doa Perisai',c:1,t:'terang',b:5,heal:3},
  ledakan:{n:'Ledakan Api',c:2,t:'sihir',d:16},
  fokus:{n:'Fokus',c:0,t:'sihir',draw:2},
  // kartu khusus senjata: otomatis masuk dek saat senjata dipakai (sp:1, ic = ikon yang dipakai)
  colong:{n:'Colong Cepat',c:0,t:'serang',d:4,sp:1},
  spora:{n:'Spora Beracun',c:1,t:'sihir',d:7,heal:3,sp:1,ic:'spora'},
  tebas_makam:{n:'Tebasan Makam',c:1,t:'serang',d:10,self:2,sp:1},
  hantam:{n:'Hantaman Gerbang',c:2,t:'serang',d:18,b:6,sp:1},
  // Chapter 2: kartu senjata drop Wilayah 2
  tebas_rampas:{n:'Tebasan Rampas',c:1,t:'serang',d:9,b:3,sp:1,ic:'tebas'},
  bidik_celah:{n:'Bidikan Celah',c:1,t:'serang',d:6,st:{vuln:2},sp:1,ic:'tembus'},
  pelita_balai:{n:'Pelita Balai',c:1,t:'sihir',d:7,b:3,st:{burn:2},sp:1,ic:'percikan'},
  // Chapter 3: kartu senjata drop Wilayah 3 (Hutan Kabut)
  bulu_hantu:{n:'Bulu Hantu',c:1,t:'sihir',d:8,st:{weak:1},sp:1,ic:'kabut'},
  bidik_kabut:{n:'Bidikan Kabut',c:1,t:'serang',d:8,draw:1,sp:1,ic:'panah'},
  tebas_rimba:{n:'Tebasan Rimba',c:2,t:'serang',d:17,heal:5,sp:1,ic:'bulan'},
  // Chapter 4: kartu senjata drop Wilayah 4 (Reruntuhan Kuno)
  cahaya_lentera:{n:'Cahaya Lentera',c:1,t:'sihir',d:9,st:{burn:2},sp:1,ic:'percikan'},
  bidik_cermin:{n:'Bidikan Cermin',c:1,t:'serang',d:7,st:{vuln:2},draw:1,sp:1,ic:'tembus'},
  tebas_prasasti:{n:'Tebasan Prasasti',c:2,t:'serang',d:20,b:6,sp:1,ic:'hantam'},
  // Chapter 5: kartu senjata drop Wilayah 5 (Benteng Perbatasan)
  sayap_elang:{n:'Sayap Elang',c:1,t:'sihir',d:10,draw:1,sp:1,ic:'badai'},
  bidik_ordo:{n:'Bidikan Ordo',c:1,t:'serang',d:8,st:{weak:1},draw:1,sp:1,ic:'lemahkan'},
  tebas_rahmat:{n:'Tebasan Rahmat',c:2,t:'serang',d:22,b:5,heal:6,sp:1,ic:'hujan'}
};
const SPN={pedang:['Tebasan Silang','Badai Bilah','Pemenggal Takdir','Tarian Seribu Bilah','Akhir Segala Duel'],panah:['Hujan Panah','Bidikan Mata','Panah Penembus','Badai Panah','Bintang Jatuh'],tongkat:['Bola Arkana','Rantai Petir','Meteor','Gerhana','Supernova']};
const SPV={pedang:[{c:1,d:6,x:2},{c:2,d:5,x:3},{c:2,d:30},{c:2,d:6,x:5},{c:2,d:70}],panah:[{c:2,d:4,x:3},{c:1,d:14},{c:1,d:22,draw:1},{c:2,d:5,x:6},{c:2,d:60}],tongkat:[{c:1,d:12},{c:2,d:8,x:2,draw:1},{c:2,d:38},{c:2,d:30,heal:10},{c:3,d:90}]};
for(const w in SPN)SPN[w].forEach((n,i)=>{CARDS[`sp_${w}_${i+2}`]={n,t:w==='tongkat'?'sihir':'serang',sp:1,...SPV[w][i]}});
// rarity kartu di bawah ditulis dengan skala lama (0 Common, 1 Basic .. 6 Immortal) lalu dikonversi ke 6 tingkat di akhir berkas (v2.6). Kartu tanpa r (Api Neraka, Gelombang Gelap) khusus prolog.
const CR={pukul:0,tebas:0,panah:0,tameng:0,tusuk:0,api:1,dinding:1,badai:1,sayat:1,fokus:1,doa:1,kutuk:2,pulih:2,tinju:2,ledakan:2};
for(const k in CR)CARDS[k].r=CR[k];
// kartu baru khusus gacha (Epic ke atas). Ikon: assets/cards/<id>.png (tools/gen_ui2.py)
Object.assign(CARDS,{
  bulan:{n:'Tebasan Bulan',c:1,t:'serang',d:12,r:3},
  petir:{n:'Petir Biru',c:2,t:'sihir',d:24,r:3},
  benteng:{n:'Benteng Baja',c:2,t:'bertahan',b:24,r:3},
  hisap:{n:'Hisap Jiwa',c:1,t:'gelap',d:10,heal:5,r:3},
  naga:{n:'Napas Naga',c:2,t:'sihir',d:36,r:4},
  hujan:{n:'Hujan Bilah',c:2,t:'serang',d:8,x:4,r:4},
  aegis:{n:'Aegis Suci',c:1,t:'terang',b:16,heal:6,r:4},
  waktu:{n:'Putaran Waktu',c:1,t:'sihir',draw:3,r:4},
  meteor_m:{n:'Hantaman Meteor',c:3,t:'sihir',d:75,r:5},
  ratu:{n:'Ratapan Maut',c:2,t:'gelap',d:42,heal:10,r:5},
  kubah:{n:'Kubah Abadi',c:2,t:'bertahan',b:40,r:5},
  akhir:{n:'Pemusnah Dunia',c:3,t:'gelap',d:120,r:6},
  surga:{n:'Cahaya Surgawi',c:2,t:'terang',b:30,heal:20,r:6},
  takdir:{n:'Takdir Patah',c:2,t:'serang',d:25,x:3,r:6,nc:1}   // v0.9w: biaya 1 -> 2 (75 damage per 1 energi adalah pencilan, kini 37,5). nc = biaya tetap, tidak turun di Lv5, supaya pencilan tidak kembali
});
// v0.5: satu kartu = satu salinan (1/1). Kartu yang sama tidak bisa ganda; duplikat dari hadiah/gacha diganti emas.
export const START_DECK=['pukul','tebas','panah','tameng','tusuk','api'];
export const REWARDS=['tusuk','dinding','badai','kutuk','pulih','api','tebas','sayat','tinju','doa','ledakan','fokus'];
/* v0.9w: energi datar. Tiap giliran selalu ENERGI (3), tidak naik per giliran dan tidak dari Poin Stat.
   Satu-satunya tambahan permanen: aksesori langka bersyarat (lihat items.js, en dan lim). Energi sisa tidak hangus: tiap 1 energi sisa jadi SISA_BLOK blok. */
export const ENERGI=3,SISA_BLOK=3;
export const DMAX=10,DMIN=1;   // DMAX = batas kartu skill yang dibawa tiap match (termasuk kartu senjata)
/* v2.6: rarity KARTU jadi 6 tingkat: Common, Rare, Epic, Legend, Mythic, Immortal ("Basic" lama digabung ke Common).
   Rarity perlengkapan tetap 7 tingkat (RAR di items.js) karena gambar dan tabel statnya per tier. CMAP: tier gacha/perlengkapan (0..6) -> rarity kartu (0..5). */
export const CRAR=[['Common','#a79bb3'],['Rare','#6a7ae0'],['Epic','#b86fe0'],['Legend','#e0b84a'],['Mythic','#e05a5a'],['Immortal','#ff9be8']];
export const CMAP=[0,0,1,2,3,4,5];
const OLDR=[0,2,3,4,5,6];   // nilai emas duplikat tetap seperti skala lama
export const dupGold=k=>14*(OLDR[(CARDS[k]&&CARDS[k].r)||0]+1)**2;   // emas pengganti kartu duplikat
export const PROLOG_DECK=[...Array(8).fill('neraka'),...Array(7).fill('kegelapan'),...Array(5).fill('tameng')];
export const FOES={
  prolog:{n:'Aurelian Vance, Sang Pahlawan',hp:1200,acts:[{d:30},{d:35},{d:45}]},
  kelelawar:{n:'Kelelawar Gua',hp:18,pd:-10,md:10,acts:[{d:4},{d:5}]},
  tikus:{n:'Tikus Raksasa',hp:26,pd:0,md:0,acts:[{d:5},{b:4},{d:7}]},
  goblin:{n:'Goblin Penjarah',hp:54,pd:10,md:-10,tr:{rage:1},acts:[{d:8},{d:8},{b:8}]},
  jamur:{n:'Jamur Beracun',hp:67,pd:-15,md:25,tr:{regen:5},acts:[{b:6},{d:11,m:1,st:{pois:2}},{d:10,m:1}]},
  penjaga:{n:'Penjaga Gua Sunyi',hp:144,pd:20,md:0,tr:{armor:10},acts:[{d:11},{d:11},{b:10},{d:21}]},
  lendir:{n:'Lendir Danau',hp:112,pd:25,md:-20,tr:{swap:1},acts:[{d:10,m:1,st:{weak:2}},{b:8},{d:14,m:1}]},
  laba:{n:'Laba-laba Gua',hp:125,pd:10,md:10,tr:{grow:2},acts:[{d:13},{d:8,st:{pois:3}},{d:17}]},
  kerangka:{n:'Kerangka Makam',hp:147,pd:25,md:-25,tr:{thorn:2},acts:[{d:14},{b:10},{d:17,m:1},{d:13}]},
  goblin2:{n:'Goblin Pemburu',hp:168,pd:10,md:-5,tr:{rage:1,armor:6},acts:[{d:15},{d:15},{b:10},{d:22}]},
  golem:{n:'Golem Penjaga Gerbang',hp:320,pd:35,md:-15,acts:[{d:17},{b:16,ms:{str:2}},{d:25},{d:14},{d:36}]},
  // ---- Chapter 2: Wilayah 2, Desa Perbatasan ----
  serigala:{n:'Serigala Kurus',hp:231,pd:5,md:0,tr:{rage:1},acts:[{d:17},{d:17},{b:10},{d:25}]},
  gagak:{n:'Gagak Ladang',hp:300,pd:-10,md:15,tr:{grow:1},acts:[{d:14},{d:14},{d:14},{b:8},{d:24}]},
  sawah:{n:'Orang-orangan Sawah',hp:279,pd:25,md:-30,tr:{thorn:2},acts:[{d:17},{b:14},{d:24},{d:17,m:1,st:{weak:2}}]},
  penjarah:{n:'Penjarah Berkapak',hp:260,pd:15,md:0,tr:{rage:1},acts:[{d:18},{d:18},{b:11},{d:29}]},
  pemanah:{n:'Penjarah Pemanah',hp:277,pd:0,md:-10,tr:{armor:6},acts:[{d:22},{d:22},{b:10},{d:16,st:{pois:3}},{d:35}]},
  // v2.2: 4 musuh tambahan Chapter 2
  ular:{n:'Ular Rawa',hp:246,pd:0,md:5,tr:{regen:5},acts:[{d:13,st:{pois:3}},{b:9},{d:17},{d:12,m:1,st:{pois:3}}]},
  babi:{n:'Babi Hutan Bertaring',hp:268,pd:15,md:-15,tr:{rage:1,armor:4},acts:[{d:16},{b:10},{d:27},{d:15}]},
  anjing:{n:'Anjing Penjarah',hp:282,pd:0,md:0,tr:{grow:2},acts:[{d:18},{d:18},{d:21,st:{weak:1}},{b:8}]},
  perisai:{n:'Penjarah Berperisai',hp:292,pd:40,md:-20,tr:{armor:10},acts:[{b:16},{d:20},{d:16,st:{weak:2}},{d:29}]},
  ketua:{n:'Pemimpin Penjarah',hp:302,pd:20,md:-10,tr:{armor:6,rage:1},acts:[{d:17},{b:16,ms:{str:2}},{d:24},{d:15},{d:36}]},
  // ---- Chapter 3: Wilayah 3, Hutan Kabut ----
  rusa:{n:'Rusa Tanduk Duri',hp:301,pd:10,md:0,tr:{thorn:2},acts:[{d:20},{b:10},{d:26}]},
  kunang:{n:'Kunang Hantu',hp:285,pd:-20,md:30,tr:{grow:2},acts:[{d:17,m:1},{d:14,m:1,st:{weak:1}},{b:8},{d:22,m:1}]},
  akar:{n:'Akar Pencekik',hp:334,pd:25,md:-20,tr:{regen:6},acts:[{d:18,st:{weak:1}},{b:14},{d:24},{d:16,st:{pois:3}}]},
  beruang:{n:'Beruang Lumut',hp:345,pd:20,md:-10,tr:{rage:1},acts:[{d:22},{b:12},{d:30},{d:20}]},
  bayangan:{n:'Prajurit Bayangan',hp:329,pd:30,md:-25,tr:{armor:8,swap:1},acts:[{d:23},{b:14},{d:20,m:1,st:{weak:2}},{d:29}]},
  serkabut:{n:'Serigala Kabut',hp:336,pd:0,md:10,tr:{rage:1,grow:1},acts:[{d:21},{d:21},{b:10},{d:30}]},
  burhan:{n:'Burung Hantu Kelabu',hp:343,pd:-10,md:25,tr:{regen:6},acts:[{d:18,m:1,st:{weak:1}},{d:24},{b:12},{d:28,m:1}]},
  panbay:{n:'Pemanah Bayangan',hp:304,pd:10,md:-15,tr:{armor:8},acts:[{d:24},{d:24},{b:12},{d:17,st:{pois:3}},{d:36}]},
  pohon:{n:'Pohon Hidup',hp:330,pd:35,md:-25,tr:{thorn:3,regen:6},acts:[{b:16},{d:24},{d:18,st:{weak:2}},{d:32}]},
  rimba:{n:'Penjaga Hutan',hp:340,pd:25,md:10,tr:{armor:8,rage:1},acts:[{d:20},{b:18,ms:{str:2}},{d:18,m:1,st:{weak:2}},{d:26},{d:40}]},
  // Chapter 4: Reruntuhan Kuno (Wilayah 4)
  kalajeng:{n:'Kalajengking Batu',hp:290,pd:25,md:-10,tr:{armor:8},acts:[{d:18},{b:12},{d:14,st:{pois:3}},{d:25}]},
  gargoyle:{n:'Gargoyle Retak',hp:269,pd:35,md:-20,tr:{thorn:2,armor:6},acts:[{b:16},{d:19},{d:16,st:{weak:1}},{d:25}]},
  bisik:{n:'Bisikan Tanpa Wajah',hp:318,pd:-30,md:30,tr:{grow:2},acts:[{d:18,m:1,st:{weak:1}},{d:16,m:1},{b:10},{d:24,m:1}]},
  lentera:{n:'Lentera Melayang',hp:322,pd:-15,md:25,tr:{regen:6},acts:[{d:18,m:1},{d:14,m:1,st:{weak:1}},{b:12},{d:26,m:1}]},
  kitab:{n:'Kitab Terbang',hp:280,pd:5,md:20,tr:{swap:1,grow:1},acts:[{d:17,m:1},{d:17},{b:10},{d:24,m:1}]},
  jasad:{n:'Jasad Peziarah',hp:266,pd:25,md:0,tr:{rage:1,regen:5},acts:[{d:16},{b:12},{d:22},{d:14,st:{pois:3}}]},
  kristal:{n:'Golem Kristal',hp:263,pd:40,md:-25,tr:{armor:10,thorn:2},acts:[{b:18},{d:19},{d:15,st:{weak:2}},{d:25}]},
  pemuja:{n:'Pemuja Bertudung',hp:278,pd:10,md:20,tr:{grow:1,rage:1},acts:[{d:17,m:1},{d:18,m:1,st:{weak:1}},{b:12},{d:15,m:1,st:{pois:3}},{d:28,m:1}]},
  cermin:{n:'Cermin Hantu',hp:259,pd:15,md:15,tr:{swap:1,regen:5},acts:[{d:18},{d:16,m:1},{b:14},{d:22,m:1}]},
  prasasti:{n:'Penjaga Prasasti',hp:268,pd:30,md:20,tr:{armor:10,rage:1},acts:[{d:15},{b:20,ms:{str:2}},{d:14,m:1,st:{weak:2}},{d:21,m:1},{d:33}]},
  // Chapter 5: Benteng Perbatasan (Wilayah 5)
  pemecah:{n:'Pemecah Gerbang',hp:300,pd:35,md:-20,tr:{rage:1,thorn:2},acts:[{b:16},{d:20},{d:17,st:{weak:1}},{d:28}]},
  perayap:{n:'Perayap Tembok',hp:285,pd:20,md:-10,tr:{armor:8},acts:[{d:17},{b:12},{d:15,st:{pois:3}},{d:24}]},
  penombak:{n:'Penombak Batu',hp:280,pd:25,md:-15,tr:{armor:8,grow:1},acts:[{d:18},{d:18},{b:12},{d:27}]},
  elang:{n:'Elang Batu',hp:262,pd:-10,md:25,tr:{regen:5,grow:1},acts:[{d:17,m:1},{d:15,m:1,st:{weak:1}},{b:10},{d:24,m:1}]},
  pelontar:{n:'Pelontar Retak',hp:270,pd:30,md:-20,tr:{thorn:2,armor:6},acts:[{b:14},{d:21},{d:16,st:{weak:1}},{d:27}]},
  anjingbatu:{n:'Anjing Pecahan',hp:268,pd:5,md:10,tr:{rage:1,grow:1},acts:[{d:18},{d:18},{b:10},{d:26}]},
  apiroh:{n:'Api Penjaga',hp:300,pd:-20,md:30,tr:{regen:6},acts:[{d:18,m:1},{d:15,m:1,st:{weak:1}},{b:12},{d:26,m:1}]},
  boneka:{n:'Boneka Benang',hp:256,pd:15,md:15,tr:{swap:1,regen:5},acts:[{d:18},{d:16,m:1},{b:14},{d:22,m:1,st:{weak:1}}]},
  pengikut:{n:'Pengikut Ordo',hp:270,pd:15,md:20,tr:{grow:1,rage:1},acts:[{d:17,m:1},{d:18,m:1,st:{weak:1}},{b:12},{d:15,m:1,st:{pois:3}},{d:28,m:1}]},
  ksatria:{n:'Ksatria Rahmat',hp:275,pd:30,md:25,tr:{armor:10,rage:1},acts:[{d:16},{b:22,ms:{str:2}},{d:15,m:1,st:{weak:2}},{d:22,m:1},{d:35}]}
};
// Chest bintang per wilayah: s = total bintang, g = emas, d = diamond, b = Batu Asah
export const CHESTS=[{s:6,g:150,d:15,b:2,r:1},{s:12,g:300,d:25,b:3,r:2},{s:18,g:500,d:40,b:5,r:3},{s:24,g:800,d:60,b:6,r:4},{s:30,g:1500,d:120,b:10,r:6}];
export const BUNDLE={n:'Paket Pemula',ads:3,gold:500,dia:50,batu:10,items:['g_helm_1','g_zirah_1','g_celana_1','g_sepatu_1','g_pedang_2']};
export const SHOPP=[{g:60},{g:200},{g:700},{d:150},{d:500}];          // harga toko per tier 0-4
export const FORGE=[null,{g:100,b:2},{g:300,b:5},{g:900,b:10,d:15},{g:2500,b:20,d:50},{g:6000,b:40,d:150},{g:15000,b:80,d:400}]; // biaya tempa tier 1-6
export const REGION={n:'Wilayah 1: Gua Sunyi'};
// Chest bintang Wilayah 2 (id string supaya tidak bentrok dengan jumlah bintang Wilayah 1 di S.claimed)
export const CHESTS2=[{s:6,g:220,d:18,b:3,r:1},{s:12,g:420,d:28,b:4,r:2},{s:18,g:650,d:45,b:6,r:3},{s:24,g:1000,d:70,b:8,r:4},{s:30,g:1800,d:140,b:12,r:6}];
// v2.2: Wilayah 2 jadi 10 stage. id chest lama (v2.1, 18 bintang) dipetakan ke chest baru dengan urutan yang sama.
export const CHESTS2_OLD={'r2:4':'r2:6','r2:8':'r2:12','r2:12':'r2:18','r2:15':'r2:24','r2:18':'r2:30'};
CHESTS2.forEach(c=>c.id='r2:'+c.s);
// v2.3: chest bintang Wilayah 3 (Hutan Kabut)
export const CHESTS3=[{s:6,g:300,d:22,b:4,r:1},{s:12,g:560,d:34,b:5,r:2},{s:18,g:850,d:55,b:7,r:3},{s:24,g:1300,d:85,b:10,r:4},{s:30,g:2300,d:170,b:15,r:6}];
CHESTS3.forEach(c=>c.id='r3:'+c.s);
// v2.7: chest bintang Wilayah 4 (Reruntuhan Kuno)
export const CHESTS4=[{s:6,g:380,d:26,b:5,r:1},{s:12,g:700,d:40,b:6,r:2},{s:18,g:1050,d:65,b:8,r:3},{s:24,g:1600,d:100,b:11,r:4},{s:30,g:2800,d:200,b:16,r:6}];
CHESTS4.forEach(c=>c.id='r4:'+c.s);
// v2.8: chest bintang Wilayah 5 (Benteng Perbatasan)
export const CHESTS5=[{s:6,g:440,d:30,b:6,r:1},{s:12,g:800,d:46,b:7,r:2},{s:18,g:1200,d:75,b:9,r:3},{s:24,g:1850,d:115,b:12,r:4},{s:30,g:3200,d:230,b:18,r:6}];
CHESTS5.forEach(c=>c.id='r5:'+c.s);
// Daftar wilayah. from/to = indeks stage global di STAGES (to tidak ikut). need = stage yang harus selesai untuk membuka wilayah.
export const REGIONS=[
  {n:'Wilayah 1: Gua Sunyi',bg:'map',from:0,to:10,need:0},
  {n:'Wilayah 2: Desa Perbatasan',bg:'map2',bd:'padang',from:10,to:20,need:10},
  {n:'Wilayah 3: Hutan Kabut',bg:'map3',bd:'rimba',from:20,to:30,need:20},
  {n:'Wilayah 4: Reruntuhan Kuno',bg:'map4',bd:'reruntuhan',from:30,to:40,need:30},
  {n:'Wilayah 5: Benteng Perbatasan',bg:'map5',bd:'benteng',from:40,to:50,need:40}
];
// p = posisi ikon di peta (persen x, y). drop = item pertama kali menang.
export const STAGES=[
  {id:'kelelawar',n:'Lorong Berdebu',star:[['turns',2],['hp',70]],dia:3,gold:20,exp:10,p:[7,74]},
  {id:'tikus',n:'Sarang Tikus',star:[['turns',3],['hp',60]],dia:3,gold:25,exp:12,p:[17,40],drop:'topi_kulit'},
  {id:'goblin',n:'Perkemahan Goblin',star:[['turns',4],['taken',20]],dia:3,gold:35,exp:15,p:[28,68],drop:'belati_goblin'},
  {id:'jamur',n:'Ruang Jamur',star:[['turns',5],['hp',50]],dia:3,gold:40,exp:18,p:[37,28],drop:'tongkat_jamur'},
  {id:'penjaga',n:'Penjaga Gua Sunyi',star:[['turns',8],['hp',50]],dia:10,gold:80,exp:40,boss:true,p:[47,54],drop:'zirah_penjaga',pre:[
    ['Penjaga Gua Sunyi','Manusia yang dibuang tidak punya hak masuk. Pergi atau mati.','atk'],
    ['{n}','Aku tidak datang untuk meminta izin.','atk']]},
  {id:'lendir',n:'Danau Lendir',star:[['turns',6],['taken',30]],dia:3,gold:45,exp:22,p:[56,80],drop:'helm_karat'},
  {id:'laba',n:'Terowongan Laba-laba',star:[['turns',6],['hp',50]],dia:4,gold:50,exp:25,p:[64,44],drop:'cincin_laba'},
  {id:'kerangka',n:'Makam Tua',star:[['turns',7],['hp',40]],dia:4,gold:55,exp:28,p:[73,20],drop:'bilah_makam'},
  {id:'goblin2',n:'Sarang Pemburu',star:[['turns',7],['taken',40]],dia:4,gold:60,exp:32,p:[82,60],drop:'zirah_pemburu'},
  {id:'golem',n:'Gerbang Batu',star:[['turns',14],['taken',160]],dia:12,gold:150,exp:80,boss:true,p:[92,34],drop:'kapak_golem',pre:[
    ['Golem Penjaga Gerbang','...Dilarang... lewat...'],
    ['{n}','Gerbang ini terlalu kecil untuk menahanku.','atk']]},
  // ---- Chapter 2: Desa yang Terlupakan (rg:1). Cerita sebelum/sesudah stage ada di story2.js (PRE, POST). ----
  {id:'serigala',n:'Jalan Perbatasan',star:[['turns',6],['hp',60]],dia:4,gold:65,exp:36,p:[8,70],rg:1,drop:'sepatu_serigala'},
  {id:'gagak',n:'Ladang Terbengkalai',star:[['turns',6],['taken',60]],dia:4,gold:70,exp:40,p:[17,36],rg:1,drop:'sarung_gagak'},
  {id:'ular',n:'Tepi Sungai',star:[['turns',7],['hp',55]],dia:4,gold:72,exp:42,p:[27,72],rg:1,drop:'sabuk_ular'},
  {id:'babi',n:'Kincir Air Tua',star:[['turns',8],['taken',80]],dia:5,gold:75,exp:44,p:[36,40],rg:1,drop:'celana_taring'},
  {id:'sawah',n:'Kebun Jerami',star:[['turns',8],['hp',50]],dia:5,gold:78,exp:46,p:[45,66],rg:1,drop:'helm_jerami'},
  {id:'penjarah',n:'Pagar Desa',star:[['turns',8],['taken',110]],dia:5,gold:80,exp:48,p:[54,32],rg:1,drop:'parang_penjarah'},
  {id:'anjing',n:'Sumur Desa',star:[['turns',8],['hp',50]],dia:5,gold:83,exp:50,p:[63,70],rg:1,drop:'cincin_taring'},
  {id:'pemanah',n:'Lumbung Desa',star:[['turns',8],['hp',50]],dia:5,gold:85,exp:52,p:[72,38],rg:1,drop:'busur_penjarah'},
  {id:'perisai',n:'Balai Desa',star:[['turns',11],['taken',130]],dia:6,gold:90,exp:56,p:[81,72],rg:1,drop:'tongkat_balai'},
  {id:'ketua',n:'Gerbang Desa',star:[['turns',14],['taken',220]],dia:14,gold:180,exp:100,boss:true,p:[91,38],rg:1,drop:'zirah_rampasan'},
  // ---- Chapter 3: Hutan Tanpa Arah (rg:2). Cerita di story2.js (PRE, POST). ----
  {id:'rusa',n:'Tepi Hutan Kabut',star:[['turns',10],['hp',60]],dia:5,gold:92,exp:58,p:[8,68],rg:2,drop:'sepatu_rusa'},
  {id:'kunang',n:'Jalan Setapak Berkabut',star:[['turns',8],['taken',90]],dia:5,gold:95,exp:60,p:[17,34],rg:2,drop:'cincin_kunang'},
  {id:'akar',n:'Akar Merambat',star:[['turns',12],['hp',45]],dia:5,gold:98,exp:62,p:[26,70],rg:2,drop:'sarung_akar'},
  {id:'beruang',n:'Gua Lumut',star:[['turns',11],['taken',110]],dia:5,gold:100,exp:64,p:[35,36],rg:2,drop:'celana_lumut'},
  {id:'bayangan',n:'Pohon yang Berpindah',star:[['turns',12],['hp',50]],dia:6,gold:104,exp:66,p:[44,68],rg:2,drop:'helm_bayangan'},
  {id:'serkabut',n:'Lembah Gema',star:[['turns',10],['taken',130]],dia:6,gold:108,exp:68,p:[53,30],rg:2,drop:'sabuk_kabut'},
  {id:'burhan',n:'Pohon Tua Bermata',star:[['turns',10],['hp',50]],dia:6,gold:112,exp:70,p:[62,66],rg:2,drop:'tongkat_bulu'},
  {id:'panbay',n:'Pos Jaga Runtuh',star:[['turns',10],['hp',40]],dia:6,gold:116,exp:72,p:[71,34],rg:2,drop:'busur_kabut'},
  {id:'pohon',n:'Jantung Hutan',star:[['turns',13],['taken',160]],dia:7,gold:120,exp:76,p:[80,70],rg:2,drop:'zirah_kulitkayu'},
  {id:'rimba',n:'Altar Kabut',star:[['turns',15],['taken',260]],dia:16,gold:220,exp:120,boss:true,p:[91,40],rg:2,drop:'pedang_rimba'},
  // ---- Chapter 4: Reruntuhan yang Berbisik (rg:3). Cerita di story2.js (PRE, POST). ----
  {id:'kalajeng',n:'Gerbang Reruntuhan',star:[['turns',10],['hp',60]],dia:6,gold:124,exp:78,p:[8,66],rg:3,drop:'sarung_sengat'},
  {id:'gargoyle',n:'Lorong Ukiran',star:[['turns',12],['taken',150]],dia:6,gold:128,exp:80,p:[17,34],rg:3,drop:'helm_gargoyle'},
  {id:'bisik',n:'Aula Berbisik',star:[['turns',11],['hp',50]],dia:6,gold:132,exp:82,p:[26,68],rg:3,drop:'cincin_bisik'},
  {id:'lentera',n:'Ruang Lentera',star:[['turns',12],['taken',160]],dia:7,gold:136,exp:84,p:[35,36],rg:3,drop:'tongkat_lentera'},
  {id:'kitab',n:'Perpustakaan Runtuh',star:[['turns',12],['hp',50]],dia:7,gold:140,exp:86,p:[44,66],rg:3,drop:'sabuk_kitab'},
  {id:'jasad',n:'Makam Peziarah',star:[['turns',12],['taken',170]],dia:7,gold:144,exp:88,p:[53,32],rg:3,drop:'sepatu_peziarah'},
  {id:'kristal',n:'Ruang Kristal',star:[['turns',14],['hp',45]],dia:7,gold:148,exp:90,p:[62,68],rg:3,drop:'zirah_kristal'},
  {id:'pemuja',n:'Ruang Ritual',star:[['turns',12],['taken',190]],dia:8,gold:152,exp:92,p:[71,34],rg:3,drop:'celana_pemuja'},
  {id:'cermin',n:'Ruang Cermin',star:[['turns',13],['hp',45]],dia:8,gold:156,exp:94,p:[80,66],rg:3,drop:'busur_cermin'},
  {id:'prasasti',n:'Ruang Prasasti',star:[['turns',16],['taken',300]],dia:18,gold:260,exp:140,boss:true,p:[91,40],rg:3,drop:'pedang_prasasti'},
  // ---- Chapter 5: Benteng Terakhir (rg:4). Cerita di story2.js (PRE, POST). ----
  {id:'pemecah',n:'Gerbang Benteng',star:[['turns',11],['hp',60]],dia:7,gold:164,exp:98,p:[8,66],rg:4,drop:'sarung_perayap'},
  {id:'perayap',n:'Tembok Utara',star:[['turns',12],['taken',170]],dia:7,gold:168,exp:100,p:[17,34],rg:4,drop:'helm_prajurit'},
  {id:'penombak',n:'Menara Jaga',star:[['turns',12],['hp',50]],dia:7,gold:172,exp:102,p:[26,68],rg:4,drop:'cincin_panji'},
  {id:'elang',n:'Atap Barak',star:[['turns',12],['taken',180]],dia:8,gold:176,exp:104,p:[35,36],rg:4,drop:'tongkat_elang'},
  {id:'pelontar',n:'Halaman Latihan',star:[['turns',13],['hp',50]],dia:8,gold:180,exp:106,p:[44,66],rg:4,drop:'sabuk_komandan'},
  {id:'anjingbatu',n:'Gudang Senjata',star:[['turns',12],['taken',190]],dia:8,gold:184,exp:108,p:[53,32],rg:4,drop:'sepatu_penjaga'},
  {id:'apiroh',n:'Ruang Komando',star:[['turns',14],['hp',45]],dia:8,gold:188,exp:110,p:[62,68],rg:4,drop:'zirah_benteng'},
  {id:'boneka',n:'Ruang Catatan',star:[['turns',13],['taken',200]],dia:9,gold:192,exp:112,p:[71,34],rg:4,drop:'celana_benang'},
  {id:'pengikut',n:'Gerbang Selatan',star:[['turns',13],['hp',45]],dia:9,gold:196,exp:114,p:[80,66],rg:4,drop:'busur_ordo'},
  {id:'ksatria',n:'Lapangan Benteng',star:[['turns',16],['taken',320]],dia:20,gold:300,exp:160,boss:true,p:[91,40],rg:4,drop:'pedang_rahmat'}
];
// Cerita. [pembicara, teks]; null = narasi.
export const PROLOG=[
  {bg:'puncak'},
  [null,'Puncak Gunung Kegelapan. Batu-batu hitam retak di mana-mana. Langit berwarna merah gelap, seolah dunia sedang menahan napas.'],
  {stage:['malzereth','aurelian'],throne:1},
  [null,'Di hadapan batu besar yang menyerupai takhta, seorang pria berdiri dengan pedang bercahaya. Di seberangnya, Raja Iblis Malzereth masih duduk santai.','scene'],
  ['Malzereth','Jauh juga kau berjalan, Aurelian.'],
  ['Aurelian','Perjalanan ini berakhir di sini.','atk','hold'],
  ['Malzereth','Kau sudah mengatakan itu tiga kali.'],
  ['Aurelian','Dan kali ini aku tidak datang sendirian.'],
  ['Malzereth','Pasukanmu sudah habis di luar. Siapa lagi yang kau bawa?'],
  ['Aurelian','Bukan urusanmu.'],
  ['Malzereth','Jawaban yang bagus. Biasanya orang yang yakin menang tidak perlu menyembunyikan apa pun.'],
  ['Aurelian','Cukup. Dunia ini sudah terlalu lama menderita karena dirimu.','atk'],
  ['Malzereth','Dunia selalu menderita. Bedanya, sekarang mereka tahu siapa yang harus disalahkan.'],
  ['Aurelian','Kalau begitu, biar aku yang mengakhirinya.','atk'],
  ['Malzereth','Majulah.','atk'],
  [null,'Malzereth bangkit. Kegelapan menyelimuti puncak gunung. Untuk sesaat, seluruh kekuatan yang pernah ditakuti dunia kembali berada di tangannya.','scene','dark'],
  ['Malzereth','Rasakan ini. Api Neraka!','atk','cast'],
  ['Aurelian','Perisai Cahaya!','guard','shield'],
  {battle:'prolog'},
  {dying:1,white:1},
  [null,'Pedang cahaya menembus dada Malzereth. Seluruh puncak gunung tertelan kilau yang menyilaukan. Ia jatuh berlutut, tubuhnya retak oleh cahaya.'],
  ['Malzereth','Cahaya itu... bukan cuma Rahmatmu. Ada tangan lain...','hurt'],
  ['Aurelian','Berakhir sudah.','atk'],
  ['Malzereth','Kalah... lagi.','hurt'],
  ['Aurelian','Ini bukan permainan.'],
  ['Malzereth','Giliranku... belum...','hurt'],
  [null,'Tubuh Malzereth memudar dalam cahaya. Sebelum kesadarannya lenyap, sebuah suara terdengar di dalam pikirannya.'],
  ['Raja Iblis','Kalau ada kesempatan lagi... kita menang.'],
  ['Malzereth','Kali ini... aku... menang...','hurt'],
  [null,'Layar gelap. Dari kejauhan, suara sorak-sorai rakyat mulai terdengar.'],
  {dying:0},

  /* Adegan 2: pahlawan pulang */
  {bg:'jalan'},
  [null,'Beberapa hari setelah kabar kekalahan Raja Iblis tersebar, gerbang ibu kota dibuka lebar.'],
  [null,'Jalan utama dihiasi kain warna emas dan putih. Bunga ditaburkan di sepanjang jalan. Rakyat memenuhi sisi jalan, menunggu sosok yang selama ini hanya mereka kenal dari cerita perang.'],
  [null,'Dari kejauhan, Aurelian Vance terlihat menunggang kuda putih. Pedangnya tersimpan di sisi pinggang. Wajahnya tenang, seolah perjalanan panjang itu bukan apa-apa.'],
  ['Rakyat 1','Itu dia! Pahlawan kita!'],
  ['Rakyat 2','Raja Iblis sudah kalah!'],
  ['Rakyat 3','Akhirnya anak-anak kita bisa tidur tanpa takut perang!'],
  ['Anak kecil','Ibu! Itu pahlawannya?'],
  ['Ibu','Iya. Dia yang membawa kedamaian untuk kita.'],
  ['Anak kecil','Aku mau jadi seperti dia!'],
  [null,'Aurelian menoleh ke arah rakyat. Ia mengangkat satu tangan dan memberi salam. Sorak-sorai semakin ramai.'],
  ['Aurelian','Terima kasih. Tapi hari ini bukan hanya kemenangan milikku. Ini kemenangan semua orang yang bertahan selama perang.'],
  ['Rakyat','Hidup Pahlawan Aurelian!'],
  [null,'Di balkon istana, Raja Dorian berdiri bersama Seraphine dan para bangsawan.'],
  ['Lady Seraphine','Lihat mereka. Sudah lama sekali ibu kota tidak seramai ini.','happy'],
  ['Raja Dorian','Sudah terlalu lama rakyat menunggu hari seperti ini.'],
  ['Lady Seraphine','Semoga setelah ini benar-benar tidak ada perang lagi.'],
  ['Raja Dorian','Semoga.'],

  /* Adegan 3: penghormatan di hadapan raja */
  {bg:'singgasana'},
  [null,'Setelah memasuki istana, Aurelian dibawa ke aula utama. Para bangsawan berdiri di kedua sisi karpet merah. Raja Dorian duduk di singgasana. Aurelian melangkah ke tengah aula, lalu berlutut.'],
  ['Raja Dorian','Bangkitlah, Aurelian Vance. Hari ini kau berdiri di hadapan kami bukan sebagai prajurit, melainkan sebagai orang yang telah mengakhiri perang terbesar dalam sejarah kerajaan.'],
  ['Aurelian','Yang Mulia terlalu berbaik hati. Aku hanya menjalankan apa yang harus kulakukan.'],
  ['Raja Dorian','Jangan merendahkan pengorbananmu. Banyak prajurit tidak pernah kembali. Banyak keluarga kehilangan orang yang mereka cintai. Kemenangan ini tidak akan pernah kami lupakan.'],
  ['Aurelian','Aku juga tidak akan melupakan mereka.'],
  ['Raja Dorian','Atas nama Kerajaan Arvandel, aku menganugerahkan gelar Pahlawan Agung kepadamu.','atk'],
  [null,'Seorang pendeta membawa lencana berbentuk matahari dengan pedang di tengahnya. Dorian mengambilnya dan menyematkannya di dada Aurelian.'],
  ['Raja Dorian','Mulai hari ini, namamu akan tercatat dalam sejarah kerajaan.'],
  ['Aurelian','Aku menerima kehormatan ini.'],
  ['Lady Seraphine','Semoga gelar itu membawa tanggung jawab yang baik, bukan hanya pujian.'],
  ['Aurelian','Aku akan mengingat ucapan Lady Seraphine.'],
  ['Raja Dorian','Masih ada satu hal. Aku tidak ingin kau kembali hidup sebagai prajurit setelah semua yang kau lakukan.'],
  ['Aurelian','Yang Mulia?'],
  ['Raja Dorian','Di sebelah timur Arvandel ada wilayah kosong. Tanahnya luas, tetapi belum memiliki kota yang layak. Aku akan memberikannya kepadamu. Bangunlah tempat tinggal, ladang, dan kehidupan baru di sana.'],
  ['Aurelian','Wilayah kosong?'],
  ['Raja Dorian','Benar. Kelak, siapa pun yang tinggal di sana harus hidup dalam damai. Nama wilayah itu adalah Kadipaten Asterfall. Semoga tempat itu menjadi lambang kehidupan baru.'],
  ['Bangsawan','Hidup Pahlawan Aurelian! Hidup Kadipaten Asterfall!'],
  ['Aurelian','Kalau itu keinginan Yang Mulia, aku akan menerimanya.'],
  [null,'Aurelian kembali menundukkan kepala. Tidak seorang pun melihat senyum tipis yang muncul sesaat di wajahnya.'],
  ['Aurelian','(Tempat baru. Penduduk baru. Awal yang baru... Semua berjalan sesuai rencana.)'],

  /* Adegan 4: satu bulan perayaan (montase: hanya latar) */
  {bg:'alun'},
  [null,'Selama satu bulan penuh, Kerajaan Arvandel mengadakan perayaan kemenangan. Tidak ada satu hari pun berlalu tanpa musik, pasar malam, atau pesta rakyat.'],
  [null,'Hari pertama, patung Aurelian mulai dibangun di alun-alun ibu kota. Hari ketiga, lampion dan bendera memenuhi jalan. Hari kelima, para prajurit yang pulang disambut keluarga mereka.'],
  ['Rakyat 1','Lihat patungnya! Mirip sekali dengan Pahlawan Aurelian!'],
  ['Rakyat 2','Semoga anak cucu kita masih bisa melihatnya ratusan tahun lagi.'],
  ['Anak kecil','Aku mau jadi pahlawan juga!'],
  ['Ayah anak','Kalau begitu, jadilah orang baik dulu.'],
  [null,'Hari ketujuh, anak-anak bermain menjadi pahlawan dan Raja Iblis di lapangan. Hari kesepuluh, Aurelian mengunjungi rumah sakit dan membantu para korban perang.'],
  {bg:'asterfall'},
  [null,'Hari keempat belas, rombongan pekerja berangkat ke Asterfall untuk membuka jalan dan membangun pemukiman. Hari kedelapan belas, ladang pertama dibuka dan rumah-rumah kayu mulai berdiri.'],
  ['Pekerja','Dulu tempat ini cuma tanah kosong. Sekarang sudah ada jalan dan rumah.'],
  ['Penduduk','Kalau begini terus, beberapa tahun lagi Asterfall bisa jadi kota besar.'],
  [null,'Hari kedua puluh dua, patung kecil Aurelian didirikan di alun-alun Asterfall. Hari kedua puluh enam, pesta rakyat diadakan di wilayah baru.'],
  ['Aurelian','Jangan membangun tempat ini hanya untuk mengenang namaku. Bangunlah agar anak-anak kalian punya tempat untuk pulang.'],
  ['Penduduk','Kami tidak akan melupakan kebaikan Anda!'],
  {bg:'kembang'},
  [null,'Hari ketiga puluh, perayaan ditutup dengan pesta kembang api di ibu kota.'],
  [null,'Bagi rakyat, Aurelian adalah simbol kedamaian. Namanya terpampang di alun-alun, diceritakan di sekolah, dan disebut dalam doa.'],
  {bg:'simbol'},
  [null,'Namun, jauh dari keramaian, sebuah simbol kuno muncul di ruang pribadi Aurelian. Simbol yang sama dengan ukiran yang kelak ditemukan di reruntuhan.'],
  ['Suara Solenne','Panggung pertama telah selesai.'],
  ['Aurelian','Dan dunia menerima cerita yang kita berikan.'],
  ['Suara Solenne','Jangan terburu-buru. Masih ada bagian yang harus disiapkan.'],
  ['Aurelian','Aku tahu. Malzereth belum benar-benar menjadi masalah terakhir.'],

  /* Adegan 5: kabar dari Seraphine */
  {bg:'taman'},
  [null,'Perayaan telah usai. Hari-hari kembali berjalan normal. Suatu pagi, Seraphine meminta Dorian menemuinya di taman.'],
  ['Raja Dorian','Kau memanggilku?'],
  ['Lady Seraphine','Ada sesuatu yang ingin kusampaikan.'],
  ['Raja Dorian','Ada masalah?'],
  ['Lady Seraphine','Tidak. Justru sebaliknya.','happy'],
  ['Raja Dorian','Seraphine?'],
  ['Lady Seraphine','Aku sedang mengandung.','happy'],
  ['Raja Dorian','...Benarkah?'],
  ['Lady Seraphine','Benar. Tabib sudah memeriksanya.'],
  ['Raja Dorian','Anak kita?'],
  ['Lady Seraphine','Iya.','happy'],
  [null,'Dorian terdiam beberapa saat. Untuk pertama kalinya setelah sekian lama, wajahnya menunjukkan kegembiraan yang sulit disembunyikan.'],
  ['Raja Dorian','Kalau begitu, kita harus menyiapkan semuanya.'],
  ['Lady Seraphine','Jangan berlebihan. Kita bahkan belum tahu kapan dia akan lahir.'],
  ['Raja Dorian','Aku seorang raja. Menyiapkan kamar untuk anak sendiri seharusnya bukan hal yang sulit.'],
  ['Lady Seraphine','Kalau begitu, jangan sampai kamarnya lebih besar daripada kamar kita.','happy'],
  ['Raja Dorian','Aku tidak berjanji.'],
  [null,'Seraphine tertawa kecil. Mereka belum tahu bahwa anak yang sedang tumbuh di dalam kandungan itu membawa masa lalu yang seharusnya telah berakhir.']
];
export const BABAK1=[
  /* Adegan 6: kelahiran */
  {bg:'manor'},
  [null,'Beberapa bulan berlalu. Pada suatu malam yang tenang, tangisan bayi terdengar dari kamar keluarga Aldervane.'],
  ['Lady Seraphine','Anak kita...','happy'],
  ['Raja Dorian','Bagaimana kondisinya?'],
  ['Lady Seraphine','Sehat. Lihat, dia bahkan sudah membuka matanya.','happy'],
  ['Raja Dorian','Anak laki-laki atau perempuan?'],
  ['Lady Seraphine','Seorang anak yang akan kita besarkan dengan baik. Itu saja yang penting.'],
  [null,'Bayi itu diberi nama...'],
  {setup:true},
  ['{n}','(Tempat apa ini...?)'],
  [null,'Ingatan tentang puncak gunung kegelapan, perang, dan cahaya putih muncul sekilas. Lalu semuanya menghilang.'],

  /* Adegan 7: masa kecil dan latihan */
  {bg:'latihan'},
  [null,'Tahun demi tahun berlalu. {n} tumbuh di lingkungan keluarga bangsawan. Ia belajar pedang, sihir, dan panah.'],
  {mode:'sword'},
  [null,'Latihan pedang.'],
  ['Lucien','Peganganmu salah.','atk','hold shake'],
  ['{n}','Baru juga mulai.'],
  ['Lucien','Kalau dari awal sudah salah, sampai sore juga tetap salah.'],
  ['{n}','Kalau begitu, tunjukkan caranya.'],
  ['Lucien','Lihat baik-baik.','atk','swing'],
  [null,'Lucien memperagakan ayunan pedangnya. {n} menirunya, dengan gerakan yang terlalu rapi untuk anak seusianya.','','swing'],
  ['Lucien','...Siapa yang mengajarimu?','','b:sweat b:q'],
  ['{n}','Tidak ada. Cuma mengikuti gerakanmu.'],
  ['Lucien','Jangan bercanda.'],
  {mode:'magic'},
  [null,'Latihan sihir.'],
  ['Guru Sihir','Jangan memaksa mana keluar. Rasakan alirannya dulu.','','calm'],
  ['{n}','Kalau seperti ini?','','cast orb:small'],
  ['Guru Sihir','Bagus. Tapi jangan langsung membentuk serangan sebesar itu!','atk','orb:big flinch b:ex'],
  ['{n}','Oh. Kebesaran, ya?','','orb:off b:q'],
  ['Guru Sihir','Kau menyebut itu kebesaran?','hurt'],
  ['Raja Iblis','Lumayan. Setidaknya kau belum lupa semuanya.','happy'],
  ['{n}','(Jangan ikut campur.)'],
  ['Raja Iblis','Aku bahkan tidak melakukan apa-apa.'],
  {mode:'bow'},
  [null,'Latihan panah.'],
  ['Lucien','Targetnya ada di sana. Jangan terburu-buru.','','point'],
  ['{n}','Sudah.','','aim'],
  ['Lucien','Belum. Kau bahkan belum menarik talinya.','','shake b:q'],
  [null,'Anak panah melesat dan mengenai bagian tengah target.','','shoot'],
  ['Lucien','...Aku mulai tidak suka latihan bersamamu.','hurt'],
  ['{n}','Kenapa?'],
  ['Lucien','Karena kau membuatku terlihat buruk.'],
  {mode:null},

  /* Adegan 8: malam sebelum upacara */
  {bg:'balkon'},
  [null,'Malam sebelum upacara. Balkon istana.'],
  ['Lady Seraphine','Kau belum tidur?'],
  ['{n}','Sebentar lagi.'],
  ['Lady Seraphine','Besok hari penting. Kau gugup?'],
  ['{n}','Sedikit. Ibu sendiri dulu bagaimana?'],
  ['Lady Seraphine','Ibu juga gugup. Tapi jangan terlalu memikirkan hasilnya. Apa pun Rahmat yang kau dapat, kau tetap anak Ibu.','happy'],
  ['{n}','Kalau Ayah?'],
  ['Lady Seraphine','...Ayahmu punya cara sendiri dalam menunjukkan perasaannya.'],
  ['{n}','Cara yang sulit dimengerti.'],
  ['Lady Seraphine','Memang.'],
  [null,'Seraphine tersenyum kecil. Namun, saat {n} pergi, senyumnya perlahan menghilang.'],

  /* Adegan 9: upacara Rahmat dan pengasingan */
  {bg:'gereja'},
  [null,'Aula Doa Kerajaan. Seluruh keluarga Aldervane berkumpul di hadapan altar Dewa Solenne.'],
  ['Pendeta','Dengan Rahmat Dewa Solenne, setiap jiwa akan menerima jalan dan tugasnya.'],
  ['Raja Dorian','Lucien. Maju.','atk'],
  ['Pendeta','Rahmat Pedang Cahaya!'],
  {grace:'lucien',t:'Cahaya emas turun dari langit-langit aula. Lingkaran sihir menyala di bawah kaki Lucien, dan sebilah pedang cahaya meresap ke dalam dadanya.'},
  ['Lucien','Terima kasih, Yang Mulia.','happy'],
  ['Raja Dorian','Jaga kehormatan keluarga kita.'],
  ['Lucien','Akan kulakukan.'],
  [null,'Kini giliran {n}.'],
  ['Pendeta','Silakan maju.'],
  ['{n}','Baik.'],
  {grace:'mc',t:'Cahaya turun. Namun, kali ini tidak ada ledakan cahaya seperti sebelumnya. Lingkaran sihir hanya bergetar, lalu meredup.'},
  ['Pendeta','Sebentar... Ini aneh.','hurt'],
  ['Raja Dorian','Ada masalah?'],
  ['Pendeta','Rahmatnya... tidak terbaca.'],
  ['Kerabat','Tidak terbaca?'],
  ['Pendeta','Sepertinya Rahmat Terburuk. Hampir tidak ada kekuatan yang diberikan.'],
  ['Kerabat','Mustahil. Anak keluarga Aldervane mendapat Rahmat seperti itu?'],
  ['Lucien','...','hurt'],
  ['Lady Seraphine','Tidak mungkin. Coba periksa sekali lagi.','hurt'],
  ['Pendeta','Maaf, Lady Seraphine. Hasilnya tetap sama.'],
  ['{n}','Jadi cuma itu?'],
  ['Pendeta','Aku tidak bisa mengubah keputusan dewa.'],
  ['Raja Iblis','Menarik. Mereka menyebut kita kosong.'],
  ['{n}','(Diam dulu.)'],
  ['Raja Dorian','Cukup.','atk'],
  [null,'Semua orang terdiam.'],
  ['Raja Dorian','Bawa dia keluar dari istana.','atk'],
  ['Lady Seraphine','Dorian, tunggu. Dia anak kita.','hurt'],
  ['Raja Dorian','Keputusan sudah dibuat.'],
  ['{n}','Ayah bahkan tidak mau memeriksanya sendiri?'],
  ['Raja Dorian','Tidak ada yang perlu diperiksa.'],
  ['{n}','Jadi cuma karena hasil upacara?'],
  [null,'Dorian merendahkan suara, agar para bangsawan di barisan belakang tidak mendengar.'],
  ['Raja Dorian','Kalau rakyat tahu pewaris Aldervane selemah ini, mereka akan meragukan takhta ini. Aku tidak akan membiarkan itu terjadi.'],
  ['{n}','Jadi aku dibuang... supaya tidak memalukan Ayah.'],
  ['Raja Dorian','Mulai hari ini, kau bukan lagi bagian dari istana. Jangan pernah kembali.','atk'],
  ['Lady Seraphine','Dorian!','hurt'],
  ['Raja Dorian','Lepaskan jubahnya. Dia tidak pantas membawa lambang Aldervane.'],
  [null,'Seorang pengawal melepas jubah putih berlambang dari bahu {n} dan membawanya pergi. Tidak ada yang berani menatap.'],
  {exile:1},
  [null,'Tanpa jubah kerajaan, {n} hanya berdiri dengan pakaian sederhana seperti rakyat biasa.'],
  ['Raja Dorian','Bawa dia pergi.'],
  [null,'Saat para pengawal bergerak, Dorian mendekat dan berbicara pelan, hanya untuk didengar {n}.'],
  ['Raja Dorian','Jangan pernah menunjukkan apa yang ada di dalam dirimu kepada siapa pun.'],
  ['{n}','Apa maksud Ayah?'],
  ['Raja Dorian','Suatu hari nanti kau akan mengerti. Untuk sekarang, pergilah.'],
  ['{n}','Ayah membuangku, tapi masih sempat memberi teka-teki?'],
  ['Raja Dorian','Bencilah aku kalau itu membuatmu tetap hidup.'],
  [null,'Dorian kembali menghadap para bangsawan. Wajahnya kembali dingin. Tidak seorang pun mendengar percakapan singkat itu.'],
  [null,'Seraphine ingin melangkah, tetapi para pengawal sudah bergerak. Ia hanya bisa menatap {n} dengan mata berkaca-kaca.'],
  ['Raja Iblis','Lihat? Mereka bahkan tidak memberi kita waktu untuk bicara.'],
  ['{n}','Belum selesai.','atk'],
  ['Raja Iblis','Bagus. Aku suka jawaban itu.','happy'],
  [null,'Kereta melaju keluar dari ibu kota, melewati gerbang perbatasan.'],
  ['Pengawal','Perintah Raja. Setelah sampai, kami harus kembali.'],
  ['{n}','Tidak perlu menjelaskan. Aku juga tidak berniat meminta kalian tinggal.'],
  ['Pengawal','...Maaf.'],
  ['{n}','Jalankan saja tugas kalian.'],
  {bg:'cave'},
  [null,'Kereta berhenti di tempat yang sepi dan terpencil. Pengawal menurunkan satu tas kecil berisi pakaian dan beberapa perlengkapan.'],
  ['Pengawal','Ini barang-barangmu.'],
  ['{n}','Cuma ini?'],
  ['Pengawal','Perintahnya begitu.'],
  ['Raja Iblis','Setidaknya mereka tidak lupa memberi kita tas. Kerajaan yang sangat dermawan.','happy'],
  ['{n}','Pergilah.'],
  {leave:'r'},
  [null,'Kereta meninggalkan tempat itu. {n} berdiri sendirian, tanpa jubah, tanpa lambang, tanpa gelar.'],
  ['{n}','Baiklah. Kalau mereka tidak mau mengakuiku, aku akan membuat mereka melihat sendiri.','atk'],
  ['Raja Iblis','Bukan cuma mereka, kan?'],
  ['{n}','...Kau tahu jawabannya.'],
  ['Raja Iblis','Heh. Selamat datang kembali, Yang Mulia.','happy']
];

// ---- v0.1g ----
export const SPL=2;   // Poin Stat per naik level
// Gacha. tiers = tier yang bisa keluar (indeks RAR), w = bobot persen per tier, coin = peluang koin (hanya peti biasa),
// cardP = peluang hasil non-koin berupa kartu (sisanya perlengkapan), c1/c10 = harga diamond, free = jatah gratis per hari, gar = tier minimal terjamin di bukaan 10x.
export const GACHA=[
  {id:'biasa',n:'Peti Biasa',chest:0,tiers:[0,1,2],w:[65,28,7],coin:{p:30,min:40,max:150},cardP:.4,c1:10,c10:90,free:3,gar:1,col:'#c79a64'},
  {id:'sedang',n:'Peti Sedang',chest:2,tiers:[2,3,4],w:[70,25,5],cardP:.4,c1:50,c10:450,free:0,gar:3,col:'#b86fe0'},
  {id:'besar',n:'Peti Besar',chest:4,tiers:[4,5,6],w:[70,25,5],cardP:.4,c1:150,c10:1350,free:0,gar:5,col:'#ffd45a'}
];
// Efek serangan/bertahan musuh: a = [efek, nama skill serang, warna], b = [efek, nama skill bertahan]
export const FOEFX={
  _:{a:['slash','Serangan'],b:['edome','Bertahan']},
  kelelawar:{a:['bite','Gigitan'],b:['edome','Mengepak']},
  tikus:{a:['bite','Gigitan Tikus'],b:['edome','Meringkuk']},
  goblin:{a:['slash','Tebasan Kasar'],b:['edome','Menangkis']},
  jamur:{a:['spore','Semburan Spora'],b:['edome','Kulit Spora']},
  penjaga:{a:['spearstab','Tusukan Tombak'],b:['edome','Perisai Gua']},
  lendir:{a:['slime','Lempar Lendir'],b:['edome','Memadat']},
  laba:{a:['web','Gigitan Racun'],b:['edome','Jaring Pelindung']},
  kerangka:{a:['bone','Tebasan Tulang'],b:['edome','Tulang Rusuk']},
  goblin2:{a:['arrow','Panah Pemburu'],b:['edome','Berlindung']},
  golem:{a:['golemslam','Hantaman Batu'],b:['edome','Kulit Batu']},
  aurelian:{a:['holy','Tebasan Cahaya'],b:['edome','Cahaya Pelindung']},
  serigala:{a:['bite','Gigitan Lapar'],b:['edome','Mengendus']},
  gagak:{a:['bite','Patukan'],b:['edome','Mengepak']},
  sawah:{a:['slash','Sabetan Jerami'],b:['edome','Menegak']},
  penjarah:{a:['slash','Ayunan Kapak'],b:['edome','Menangkis']},
  pemanah:{a:['arrow','Panah Penjarah'],b:['edome','Berlindung']},
  ketua:{a:['slash','Tebasan Cleaver'],b:['edome','Perisai Bahu']},
  ular:{a:['bite','Gigitan Bisa'],b:['edome','Melingkar']},
  babi:{a:['bite','Seruduk Taring'],b:['edome','Bulu Kaku']},
  anjing:{a:['bite','Terkaman'],b:['edome','Menggeram']},
  perisai:{a:['slash','Hantaman Gada'],b:['edome','Dinding Perisai']},
  rusa:{a:['bite','Seruduk Tanduk'],b:['edome','Tanduk Berduri']},
  kunang:{a:['spore','Cahaya Pucat'],b:['edome','Sayap Kabut']},
  akar:{a:['web','Lilitan Akar'],b:['edome','Kulit Kayu']},
  beruang:{a:['bite','Cakaran Lumut'],b:['edome','Meringkuk']},
  bayangan:{a:['slash','Tebasan Bayangan'],b:['edome','Zirah Lama']},
  serkabut:{a:['bite','Terkaman Kabut'],b:['edome','Menghilang']},
  burhan:{a:['bite','Cakar Senyap'],b:['edome','Mengepak']},
  panbay:{a:['arrow','Panah Bayangan'],b:['edome','Berlindung']},
  pohon:{a:['bone','Hantaman Dahan'],b:['edome','Kulit Kayu Tua']},
  rimba:{a:['spearstab','Tusukan Cabang'],b:['edome','Perisai Lumut']},
  kalajeng:{a:['web','Sengatan Batu'],b:['edome','Kulit Batu']},
  gargoyle:{a:['golemslam','Hantaman Gargoyle'],b:['edome','Sayap Batu']},
  bisik:{a:['spore','Bisikan Pucat'],b:['edome','Menghilang']},
  lentera:{a:['spore','Semburan Api Roh'],b:['edome','Meredup']},
  kitab:{a:['slash','Sayatan Halaman'],b:['edome','Menutup Sampul']},
  jasad:{a:['bone','Hantaman Tongkat'],b:['edome','Balutan Kain']},
  kristal:{a:['golemslam','Hantaman Kristal'],b:['edome','Kulit Kristal']},
  pemuja:{a:['spore','Bola Ritual'],b:['edome','Jubah Gelap']},
  cermin:{a:['slash','Cakar Pantulan'],b:['edome','Pecahan Kaca']},
  prasasti:{a:['golemslam','Hantaman Prasasti'],b:['edome','Lempeng Batu']},
  pemecah:{a:['golemslam','Tanduk Pendobrak'],b:['edome','Kulit Batu']},
  perayap:{a:['web','Cakar Dinding'],b:['edome','Menempel']},
  penombak:{a:['spearstab','Tusukan Tombak Batu'],b:['edome','Perisai Batu']},
  elang:{a:['bite','Cakar Elang Batu'],b:['edome','Mengepak']},
  pelontar:{a:['golemslam','Lontaran Batu'],b:['edome','Lengan Retak']},
  anjingbatu:{a:['bite','Gigitan Pecahan'],b:['edome','Kulit Batu']},
  apiroh:{a:['spore','Semburan Api Roh'],b:['edome','Meredup']},
  boneka:{a:['slash','Cakar Kayu'],b:['edome','Menarik Benang']},
  pengikut:{a:['spore','Bola Cahaya Ordo'],b:['edome','Jubah Putih']},
  ksatria:{a:['slash','Tebasan Rahmat'],b:['edome','Perisai Cahaya']}
};

// Combine kartu: [bahan1, bahan2, hasil, elemen, warna]. Tambah resep chapter berikutnya di sini.
export const EVO=[
  ['api','ledakan','ev_api','Api','#ff6a2a'],
  ['panah','badai','ev_petir','Petir','#ffd92e'],
  ['tameng','dinding','ev_tanah','Tanah','#b98248'],
  ['doa','pulih','ev_cahaya','Cahaya','#fff2a8'],
  ['tebas','sayat','ev_gelap','Kegelapan','#9a4dff'],
  // v2.5: resep baru. Kedua bahan harus Lv5.
  ['panah_racun','kabut','ev_racun','Racun','#7ad060'],
  ['percikan','api','ev_bara','Bara','#ff8a3a'],
  ['lemahkan','tembus','ev_kutuk','Kutukan','#b06aff'],
  ['kulit_baja','duri','ev_bastion','Baja','#9fb4d0'],
  ['fokus','fokus_penuh','ev_fokus','Fokus','#6ad0ff'],
  ['tinju','pukul','ev_hancur','Hantaman','#ffb060']];
export const EVO_COST=450,EVO_FUSE=2,EVO_LV=5;   // v2.5: Combine butuh emas, Rune Peleburan, dan kedua kartu bahan Lv5
Object.assign(CARDS,{
  ev_api:{n:'Meteor Neraka',c:2,t:CARDS.ledakan.t,d:28,r:3,evo:1},
  ev_petir:{n:'Panah Petir',c:2,t:CARDS.panah.t,d:8,x:3,r:3,evo:1},
  ev_tanah:{n:'Benteng Bumi',c:2,t:CARDS.tameng.t,b:22,r:3,evo:1},
  ev_cahaya:{n:'Berkah Cahaya',c:2,t:CARDS.doa.t,b:10,heal:14,r:3,evo:1},
  ev_gelap:{n:'Tebasan Kegelapan',c:2,t:CARDS.tebas.t,d:22,heal:6,r:3,evo:1}});

/* ---- v0.9u: status dan kartu kuasa ----
   Status disimpan di .s tiap pihak ({pois:4,...}). st = status ke musuh, ms = status ke diri sendiri,
   dbl = gandakan stack status musuh, pw = kuasa pasif (pv = nilainya), nrg = energi tambahan giliran depan.
   t:'kuasa' = Sekali Pakai: kartu keluar dari dek sampai battle selesai. ic = pinjam ikon kartu lain (belum ada gambar baru). */
export const STX={
  pois:{n:'Racun',col:'#7ad060',t:'Di awal giliran pemiliknya: damage sebesar jumlah stack, menembus blok, lalu stack turun 1.'},
  burn:{n:'Bakar',col:'#ff8a2a',t:'Di awal giliran pemiliknya: 3 damage tetap, menembus blok. Angkanya sisa giliran, turun 1 tiap giliran.'},
  weak:{n:'Lemah',col:'#9fb0d8',t:'Damage yang diberikan turun 25%. Angkanya sisa giliran.'},
  vuln:{n:'Rapuh',col:'#e8a850',t:'Damage kartu yang diterima naik 50%. Angkanya sisa giliran.'},
  str:{n:'Kuat',col:'#ff6a6a',t:'Serangan bertambah sebesar angkanya sampai battle selesai.'},
  regen:{n:'Regen',col:'#6fe0a0',t:'Di awal giliran: pulih sebesar angkanya, lalu stack turun 1.'},
  steel:{n:'Kulit Baja',col:'#7ec8e8',t:'Tiap kartu bertahan yang dimainkan memberi blok tambahan sebesar angkanya.'},
  thorn:{n:'Duri Besi',col:'#d8a0ff',t:'Musuh yang menyerang terkena damage balasan sebesar angkanya.'}
};
Object.assign(CARDS,{
  panah_racun:{n:'Panah Beracun',c:1,t:'serang',d:3,st:{pois:4},r:1},
  kabut:{n:'Kabut Racun',c:2,t:'sihir',st:{pois:8},r:2},
  wabah:{n:'Wabah',c:2,t:'gelap',dbl:'pois',r:3},
  percikan:{n:'Percikan Api',c:1,t:'sihir',d:4,st:{burn:3},r:1},
  lemahkan:{n:'Lemahkan',c:1,t:'gelap',st:{weak:2},r:1},
  tembus:{n:'Tembus Zirah',c:1,t:'serang',st:{vuln:2},r:1},
  amarah:{n:'Amarah',c:1,t:'kuasa',ms:{str:2},r:1},
  kulit_baja:{n:'Kulit Baja',c:1,t:'kuasa',pw:'steel',pv:3,r:2},
  duri:{n:'Duri Besi',c:1,t:'kuasa',pw:'thorn',pv:3,r:2},
  napas:{n:'Napas Tenang',c:1,t:'kuasa',ms:{regen:3},r:1},
  persiapan:{n:'Persiapan',c:0,t:'kuasa',nrg:1,r:1}
});
REWARDS.push('panah_racun','percikan','lemahkan','tembus','amarah','napas','persiapan','kulit_baja','duri','kabut');

/* ---- v0.9w: kartu pemakai energi ----
   xc = biaya X: memakai semua energi sisa saat dimainkan. dx = damage per energi yang dipakai. Kartu X dimainkan terakhir.
   eg = energi tambahan SEKARANG (langsung bisa dipakai kartu berikutnya di antrean). nrg negatif = utang energi giliran depan.
   nx = kartu berikutnya di antrean gratis (biaya 0). Kartu X tidak ikut digratiskan, ia tetap memakai semua energi sisa. */
Object.assign(CARDS,{
  badai_penuh:{n:'Badai Penuh',c:0,xc:1,t:'sihir',dx:8,r:2},
  pinjam:{n:'Pinjam Tenaga',c:0,t:'kuasa',eg:2,nrg:-1,r:2},
  fokus_penuh:{n:'Fokus Penuh',c:1,t:'sihir',nx:1,r:2}
});
REWARDS.push('badai_penuh','pinjam','fokus_penuh');

/* ---- Keseimbangan v0.9q: musuh makin kuat per stage (tingkat chapter), ekonomi diperketat ----
   rec = Power yang disarankan. Power pemain = HP + 5*Serang + 4*Blok (lihat powerOf di game.js). */
STAGES.forEach((s,i)=>{
  const f=FOES[s.id];
  f.hp=Math.round(f.hp*(1.12+.04*i));
  f.acts=f.acts.map(a=>a.d?{...a,d:Math.round(a.d*(1.08+.03*i))}:a);
  s.gold=Math.round(s.gold*.7);s.exp=Math.round(s.exp*.85);
  s.rec=Math.round(32+9.5*i+(s.boss?10:0));
});
SHOPP.forEach(p=>{for(const k in p)p[k]=Math.round(p[k]*1.5)});
FORGE.forEach(c=>{if(c)for(const k in c)c[k]=Math.round(c[k]*1.4)});
CHESTS.forEach(c=>{c.g=Math.round(c.g*.8)});CHESTS2.forEach(c=>{c.g=Math.round(c.g*.8)});CHESTS3.forEach(c=>{c.g=Math.round(c.g*.8)});CHESTS4.forEach(c=>{c.g=Math.round(c.g*.8)});CHESTS5.forEach(c=>{c.g=Math.round(c.g*.8)});

/* ---------- v1.9: sifat musuh (FOES[x].tr) ---------- */
// v: teks ringkas pada lencana. t: penjelasan saat lencana diketuk (n = angkanya). gl: kunci ikon (lihat GL di game.js)
export const TRAIT={
  armor:{n:'Zirah',col:'#7ec8e8',gl:'steel',v:n=>n,t:n=>`Tiap awal giliranmu musuh sudah punya ${n} blok. Kartu kecil habis tertahan. Pakai damage besar atau Tembus.`},
  rage:{n:'Mengamuk',col:'#ff6a6a',gl:'str',v:()=>'50%',t:()=>'Saat HP musuh di bawah 50%, damage serangannya naik 40%. Habisi dengan cepat atau tahan dengan blok.'},
  regen:{n:'Regenerasi',col:'#6fe0a0',gl:'regen',v:n=>n,t:n=>`Musuh pulih ${n} HP tiap giliran. Damage kecil dan lambat akan sia-sia. Serang bertubi-tubi.`},
  thorn:{n:'Duri',col:'#d8a0ff',gl:'thorn',v:n=>n,t:n=>`Tiap pukulan kartu Fisik melukaimu ${n} HP (tidak sampai membunuh). Kartu Sihir, Gelap, dan Terang aman.`},
  grow:{n:'Menguat',col:'#ffb060',gl:'str',v:n=>'+'+n,t:n=>`Damage serangan musuh naik ${n} di tiap giliran. Semakin lama, semakin sakit.`},
  swap:{n:'Wujud Ganda',col:'#9fd8ff',gl:'vuln',v:()=>'2g',t:()=>'Tiap 2 giliran, DEF Fisik dan DEF Sihir musuh bertukar. Bawa kedua jenis serangan, atau sesuaikan.'}
};
export const trLine=tr=>Object.entries(tr||{}).map(([k,v])=>TRAIT[k].n+(['armor','regen','thorn','grow'].includes(k)?' '+v:'')).join(', ');

/* ---------- v1.9: Resonansi Dek ----------
   Hitung kartu yang dibawa (dek biasa + kartu senjata) menurut gaya. 3 kartu sejenis membuka tingkat 1, 5 kartu tingkat 2.
   Bonus ditambah ke statistik petarung selama battle (kunci sama dengan rpg.js: crit, cdm, pen, lif, reg, blk, matk, pdef, mdef). */
export const GAYA={
  fisik:{n:'Pendekar',t:'serang',col:'#ff8a6a',b:[{crit:10},{crit:18,cdm:30}]},
  sihir:{n:'Penyihir',t:'sihir',col:'#7aa0ff',b:[{pen:12},{pen:25,matk:3}]},
  gelap:{n:'Bayangan',t:'gelap',col:'#c077ff',b:[{lif:6},{lif:12,pen:10}]},
  terang:{n:'Pendeta',t:'terang',col:'#ffe27a',b:[{reg:1},{reg:2,mdef:10}]},
  jaga:{n:'Penjaga',t:'bertahan',col:'#7ec8e8',b:[{blk:2},{blk:4,pdef:8}]}
};
export const RES_AT=[3,5];
export const KOMBO=.25;   // Kombo Silang: kartu damage yang jenisnya (Fisik/Sihir) beda dari kartu damage sebelumnya di giliran yang sama
export const BN_NAMA={crit:'Kritis',cdm:'Dmg Kritis',pen:'Tembus',matk:'Serangan Sihir',lif:'Hisap Darah',reg:'Pulih/giliran',mdef:'DEF Sihir',blk:'Blok',pdef:'DEF Fisik'};
export function resOf(keys){
  const n={},tier={},bonus={};
  for(const g in GAYA){n[g]=keys.filter(k=>CARDS[k]&&CARDS[k].t===GAYA[g].t).length;tier[g]=RES_AT.filter(x=>n[g]>=x).length;
    if(tier[g])for(const k in GAYA[g].b[tier[g]-1])bonus[k]=(bonus[k]||0)+GAYA[g].b[tier[g]-1][k]}
  return{n,tier,bonus};
}
export const resTxt=(g,t)=>Object.entries(GAYA[g].b[t-1]).map(([k,v])=>`${BN_NAMA[k]} +${v}${['crit','cdm','pen','lif','mdef','pdef'].includes(k)?'%':''}`).join(', ');

// v2.5: hasil resep Combine baru
Object.assign(CARDS,{
  ev_racun:{n:'Hujan Racun',c:2,t:'sihir',d:6,st:{pois:10},r:3,evo:1},
  ev_bara:{n:'Badai Bara',c:2,t:'sihir',d:14,st:{burn:5},r:3,evo:1},
  ev_kutuk:{n:'Kutukan Zirah',c:1,t:'gelap',st:{weak:2,vuln:2},r:3,evo:1},
  ev_bastion:{n:'Bastion Baja',c:1,t:'kuasa',pw:'steel',pv:5,r:3,evo:1},
  ev_fokus:{n:'Fokus Sempurna',c:1,t:'sihir',d:8,draw:2,r:3,evo:1},
  ev_hancur:{n:'Hantaman Baja',c:2,t:'serang',d:14,b:8,r:3,evo:1}});

/* ---- v2.6: konversi rarity kartu ke skala 6 tingkat ----
   Semua r di atas memakai skala lama 7 tingkat. Di sini dipetakan sekali: Common+Basic -> Common, sisanya turun satu tingkat.
   Hasil Combine (evo) dijadikan Legend: kartu ini butuh dua kartu Lv5, emas, dan Rune Peleburan. */
for(const k in CARDS){const c=CARDS[k];if(c.r!=null)c.r=CMAP[c.r]}
for(const k in CARDS)if(CARDS[k].evo)CARDS[k].r=3;

/* ---- v2.7.3: kartu rekan. Otomatis ikut battle selama rekan bergabung (seperti kartu senjata), r = Legend ---- */
Object.assign(CARDS,{
  eira_hujan:{n:'Hujan Panah Eira',c:2,t:'serang',d:5,x:3,st:{vuln:1},sp:1,rek:'eira',r:3},
  kael_jerat:{n:'Jerat Pemburu Kael',c:1,t:'serang',d:7,b:6,st:{weak:1,vuln:1},sp:1,rek:'kael',r:3},
  mira_catatan:{n:'Catatan Arkana Mira',c:1,t:'sihir',d:8,draw:1,heal:3,sp:1,rek:'mira',r:3}});
export const REKAN={eira:{n:'Eira',card:'eira_hujan',ef:['buru',15],st:{crit:7,pen:5},t:'Panah Pengawas Eira'},kael:{n:'Kael',card:'kael_jerat',ef:['balas',6],st:{pdef:6,blk:4},t:'Jerat Pemburu Kael'},mira:{n:'Mira',card:'mira_catatan',ef:['napas',1],st:{matk:7,mdef:6},t:'Catatan Peneliti Mira'}};

/* ---- v2.7.4: penyetelan ulang kesulitan dan ekonomi ("terlalu gampang") ----
   Dasar: tools/sim/tune274.mjs (pemain progres alami, tanpa bonus Resonansi/rekan/penguatan tinggi).
   Hasil simulasi: stage biasa menang 90-100% dengan sisa HP 15-35% (sebelumnya sisa 35-70%), bos Wilayah 2-4 menang 35-50% (sebelumnya 68-78%).
   Pemain sungguhan lebih kuat dari simulator, jadi angka ini tetap terasa menantang tapi adil. */
const HPK=[1.06,1.08,1.10,1.12,1.14],DMK=[1.05,1.06,1.08,1.10,1.12];   // pengali HP dan damage musuh per wilayah
const OVR={1:[1.15,1.1],2:[1.15,1.1],3:[1.12,1.08],4:[1.12,1.08],6:[1.1,1.06],5:[1.06,1.05],9:[1,1],10:[1.05,1.05],18:[1.03,1.02],19:[1.02,1.02],20:[1.02,1.02],30:[1.03,1.03],40:[1.03,1.02],41:[1,.98],42:[1.11,1.09],43:[1.08,1.06],45:[1.08,1.06]};   // nomor stage -> [HP, damage]; stage lonjakan dan bos
STAGES.forEach((s,i)=>{
  const f=FOES[s.id],o=OVR[i+1]||[HPK[i/10|0],DMK[i/10|0]];
  f.hp=Math.round(f.hp*o[0]);
  f.acts=f.acts.map(a=>({...a,...(a.d?{d:Math.round(a.d*o[1])}:{}),...(a.b?{b:Math.round(a.b*(1+(o[1]-1)*.8))}:{})}));
  s.rec=Math.round(s.rec*1.1);
  // ekonomi stage: emas dan EXP lebih sedikit, diamond sedikit turun (bos tetap menarik)
  s.gold=Math.round(s.gold*(s.boss?.88:.8));s.exp=Math.round(s.exp*.9);s.dia=Math.max(2,Math.round(s.dia*.85));
  // bintang lebih ketat: batas damage diterima 8% lebih kecil, sisa HP minimal +3 poin
  s.star=s.star.map(([k,v])=>k==='taken'?[k,Math.round(v*.92)]:k==='hp'?[k,Math.min(85,v+3)]:[k,v]);
});
[CHESTS,CHESTS2,CHESTS3,CHESTS4,CHESTS5].forEach(L=>L.forEach(c=>{c.g=Math.round(c.g*.85);c.d=Math.round(c.d*.9)}));
SHOPP.forEach(p=>{for(const k in p)p[k]=Math.round(p[k]*1.25)});
FORGE.forEach(c=>{if(c)for(const k in c)c[k]=Math.round(c[k]*1.25)});
