// v0.2: data cerita Babak 2, quest, AFK, Raja Iblis, hubungan keluarga. Logika murni (tanpa DOM).
const pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];

/* ---------- Raja Iblis & hubungan ---------- */
export const SH_NAME=['Jinak','Berbisik','Menghasut','Mendominasi'];
export const shTier=s=>s<=-2?0:s<=2?1:s<=6?2:3;
export const relLabel=v=>v<=-2?'Dingin':v<=1?'Jauh':v<=3?'Mencair':'Dekat';
const BAY=[
  ['Kau makin lunak, Raja kecil. Aku tidak suka. ...Tapi ya, tidak buruk juga.','Baik hati itu mahal. Semoga dompetmu kuat.','Aku hampir tidak kebagian bicara. Kau puas?','Kalau kau terus begini, siapa yang menang kali ini?'],
  ['Pelan-pelan saja. Kita belum butuh kejam. Belum.','Aku di sini. Seperti biasa.','Lihat sekelilingmu, Yang Mulia. Semua ini bisa jadi milik kita.','Mereka membuangmu. Jangan sampai lupa.'],
  ['Kenapa mengalah? Mereka tidak akan mengalah padamu.','Satu langkah lagi dan jalan kita jauh lebih cepat.','Rasa kasihan itu beban. Buang saja.','Raja tidak minta izin. Ingat?'],
  ['Minggir. Biar aku yang pegang kendali.','Kita sudah terlalu jauh untuk berhenti. Atau kau lupa siapa kita?','Mereka akan berlutut. Semua. Cepat atau lambat.','Kau dan aku sudah tidak beda lagi.']
];
export const whisper=(S,rng=Math.random)=>pick(BAY[shTier(S.shadow||0)],rng);

/* ---------- Babak 2 (diputar sekali di awal) ---------- */
// choice: [label, efek, langkah lanjutan (opsional, diputar hanya untuk pilihan itu)]
export const BABAK2=[
  {bg:'cave'},
  [null,'Pagi pertama di Gua Sunyi. Tidak ada pelayan, tidak ada kasur empuk, bahkan makanan pun tidak tersedia.'],
  ['Raja Iblis','Bagaimana? Nyaman?','happy'],
  ['{n}','Kalau kau mau, kau boleh tidur di batu paling keras.'],
  ['Raja Iblis','Aku tidak punya tubuh. Tapi terima kasih atas perhatiannya.'],
  ['{n}','Kalau begitu, diam dan bantu cari makanan.'],
  ['Raja Iblis','Dulu kita punya dapur sebesar aula. Sekarang harus berburu tikus.'],
  ['{n}','Jangan mengingatkanku.'],
  [null,'Dari lorong gua terdengar suara beberapa goblin. Mereka membawa karung berisi makanan dan barang milik pengungsi desa. Mereka tidak menyadari kehadiranmu.'],
  ['Raja Iblis','Ambil saja semuanya. Kita yang menemukan mereka lebih dulu.'],
  ['{n}','Barang itu bukan milik mereka.'],
  ['Raja Iblis','Dan bukan milik kita juga. Jadi?'],
  {bg:'karung',cap:'Karung persediaan pengungsi, tergeletak tanpa penjaga.',ico:['sack','bread'],choice:[
    ['Rebut semuanya',{sh:1,gold:60,fate:['b2_karung','Merebut seluruh persediaan pengungsi untuk dirimu sendiri.']},[
      {bg:'rebut'},
      [null,'{n} menyapu semua karung ke pundaknya. Roti, keju, dan koin pengungsi berpindah tangan dalam sekejap. Dari kejauhan terdengar tangis kecil, lalu hening.'],
      ['{n}','Aku butuh persediaan. Sisanya bukan urusanku.'],
      ['Raja Iblis','Nah, itu baru masuk akal.','happy']]],
    ['Ambil secukupnya, kembalikan sisanya',{sh:-1,gold:20,fate:['b2_karung','Mengambil secukupnya dan mengembalikan sisa persediaan ke desa.']},[
      {bg:'desa'},
      [null,'Menjelang senja, {n} meletakkan sisa karung di depan pintu desa pengungsi, lalu pergi sebelum ada yang sempat membuka pintu.'],
      ['{n}','Kita ambil sedikit. Sisanya kembalikan ke desa.'],
      ['Raja Iblis','Kau mulai punya kebiasaan merepotkan.'],
      ['{n}','Kalau tidak suka, kau boleh pergi.'],
      ['Raja Iblis','Sayangnya, aku terjebak di sini.']]]
  ]},
  [null,'Gua ini akan jadi basismu. Setiap lorong ada penghuninya. Kalahkan mereka satu per satu.'],
  [null,'Selagi kau pergi, gua tetap mengumpulkan sesuatu untukmu: hadiah AFK, sampai delapan jam. Ambil dari menu utama setelah stage pertama selesai.']
];

/* ---------- cerita sebelum stage (hanya saat pertama kali dilawan) ---------- */
export const PRE={
  kelelawar:[
    [null,'Debu beterbangan saat kelelawar gua menyerang dari langit-langit.'],
    ['Raja Iblis','Musuh pertama. Jangan bilang kau mau bernegosiasi dengan kelelawar.'],
    ['{n}','Tidak. Aku cuma berharap mereka tidak terlalu alot.'],
    ['Raja Iblis','Selera makanmu benar-benar turun.','happy']
  ],
  penjaga:[
    [null,'Ruang batu di bagian dalam gua. Sesosok penjaga berzirah tua menghalangi jalan.'],
    ['Penjaga Gua Sunyi','Manusia yang dibuang tidak punya hak masuk. Pergi atau mati.','atk'],
    ['{n}','Ini guaku sekarang.'],
    ['Penjaga Gua Sunyi','Perintah tetap perintah.'],
    ['{n}','Siapa yang memberimu perintah?'],
    ['Penjaga Gua Sunyi','Orang yang tidak perlu kau ketahui.'],
    ['{n}','Kalau begitu, aku akan bertanya setelah kau kalah.','atk']
  ],
  lendir:[
    [null,'Semakin dalam {n} menjelajah, semakin aneh isi gua. Ada danau yang dipenuhi lendir hidup, terowongan laba-laba, dan sisa-sisa peralatan penjelajah.'],
    ['Raja Iblis','Tempat ini dulunya mungkin bukan gua biasa.'],
    ['{n}','Menurutmu ada apa di bawah sini?'],
    ['Raja Iblis','Kalau beruntung, harta. Kalau tidak, sesuatu yang ingin memakan kita.'],
    ['{n}','Optimis sekali.'],
    ['Raja Iblis','Aku berusaha menjaga suasana.','happy']
  ],
  kerangka:[
    [null,'Di dalam makam, terdapat kerangka prajurit yang masih memegang pedang. Saat {n} mendekat, tulang-tulang itu bergerak.'],
    ['Raja Iblis','Sepertinya pemiliknya belum selesai beristirahat.'],
    ['{n}','Kalau begitu, kita bantu.','atk']
  ],
  golem:[
    [null,'Gerbang Batu. Sesosok golem raksasa berdiri diam, lalu membuka mata batunya.'],
    ['Golem Penjaga Gerbang','...Dilarang... lewat...'],
    ['{n}','Aku tidak meminta izin.','atk'],
    ['Raja Iblis','Kalimat yang bagus. Pendek dan tidak sopan.','happy']
  ]
};

/* ---------- stage 10: Raja Iblis terbangun (setelah sinematik) ---------- */
export const AWAKEN=[
  [null,'Debu hitam bekas Golem itu masih melayang. {n} terbangun perlahan di lantai batu, tubuhnya hampir tak bisa digerakkan. Aula kembali sunyi.'],
  ['{n}','Apa... yang barusan terjadi? Golem itu tadi sudah mengangkat tinjunya...','hurt'],
  ['Raja Iblis','Itu aku. Kau pingsan dengan nyawa tinggal satu, dan di ambang mati batas di antara kita menipis. Aku menahan pukulannya, lalu menghabisinya.','happy'],
  ['{n}','Kau bisa melakukan itu sejak awal?'],
  ['Raja Iblis','Tidak. Pintunya baru terbuka karena kau sudah terdesak. Kau terlalu keras kepala untuk mati, dan terlalu kecil untuk menang sendirian.'],
  ['Raja Iblis','Dengarkan baik-baik. Setiap kartu yang kau mainkan mengisi tenagaku, satu petak untuk setiap energi yang kau pakai.'],
  ['Raja Iblis','Kalau sembilan petak penuh, ketuk. Seranganku menembus blok dan tidak memakai energimu.'],
  ['{n}','Jadi itu hotbar yang menyala tadi.'],
  ['Raja Iblis','Namanya tidak penting. Pakailah dengan bijak, karena tiap kali aku keluar, kau memberiku sedikit lebih banyak dari dirimu.'],
  ['{n}','...Aku akan mengingatnya.','atk']
];

/* ---------- cerita setelah stage (hanya saat pertama menang) ---------- */
export const POST={
  kelelawar:[
    ['{n}','Tidak terlalu sulit.'],
    ['Raja Iblis','Jangan sombong. Itu baru kelelawar.']
  ],
  tikus:[
    [null,'Setelah mengalahkan tikus raksasa, {n} menemukan sebuah bungkusan di dekat pintu gua.'],
    ['{n}','Aku tidak meninggalkan ini di sini.'],
    ['Raja Iblis','Kalau begitu, ada orang yang masuk.'],
    ['{n}','Isinya makanan.'],
    [null,'Di dalamnya terdapat roti, keju, dan kain wol yang masih hangat. Tidak ada nama pengirim.'],
    ['Raja Iblis','Bisa saja racun.'],
    ['{n}','Kalau memang mau membunuhku, mereka tidak perlu repot membungkus roti.'],
    ['Raja Iblis','Poin bagus.'],
    [null,'Ada secarik kertas kecil. "Makan selagi hangat. Jangan bilang siapa-siapa."'],
    ['{n}','...'],
    ['Raja Iblis','Kau mengenali tulisannya?'],
    ['{n}','Belum.'],
    ['Raja Iblis','Kalau begitu, simpan saja. Siapa tahu kita punya penggemar.','happy'],
    {gift:{gold:40,batu:1}}
  ],
  penjaga:[
    [null,'Penjaga Gua Sunyi berlutut. Zirahnya retak, dan di baliknya tersulam lambang Aldervane.'],
    ['Penjaga Gua Sunyi','...Kau benar-benar anak Aldervane.','hurt'],
    ['{n}','Kau mengenal keluargaku?'],
    ['Penjaga Gua Sunyi','Perintahku datang setelah upacara. Dari seseorang bercincin Aldervane.'],
    ['{n}','Ayah?'],
    ['Penjaga Gua Sunyi','Aku tidak tahu. Katanya, jaga pintu ini. Jangan biarkan kau keluar sebelum waktunya. Jangan biarkan siapa pun masuk.'],
    ['Raja Iblis','Menarik. Ayahmu mengurungmu di sini, tapi juga memastikan tidak ada yang bisa mendekat.'],
    ['{n}','Bisa jadi dia ingin aku tetap hidup.'],
    ['Raja Iblis','Atau ingin sesuatu tetap terkunci di dalam gua.'],
    {bg:'crest',cap:'Lambang Aldervane, tersulam di balik zirah Penjaga Gua.',ico:['crest','wave'],choice:[
      ['Simpan lambang Aldervane',{ayah:1,sh:-1,fate:['b2_lambang','Menyimpan lambang Aldervane dari zirah Penjaga Gua.']},[
        {bg:'simpan'},
        [null,'{n} melepas lambang itu dari zirah, membersihkannya dengan ujung lengan, lalu membungkusnya dengan kain. Hangat, seperti masih ada yang menunggu di baliknya.'],
        ['{n}','Aku akan menyimpannya. Ini tetap bagian dari keluargaku.'],
        ['Raja Iblis','Sentimental. Aku tidak ingat kau punya bagian itu dulu.']]],
      ['Buang lambang ke danau',{ayah:-1,sh:1,fate:['b2_lambang','Membuang lambang Aldervane ke danau.']},[
        {bg:'danau'},
        [null,'Lambang itu terlepas dari tangan {n}, jatuh ke danau. Riak melebar, kilau emasnya tenggelam pelan-pelan sampai tidak terlihat lagi.'],
        ['{n}','Aku tidak butuh lambang keluarga yang membuangku.','atk'],
        ['Raja Iblis','Akhirnya. Satu beban lebih ringan.','happy']]]
    ]},
    [null,'Penjaga itu menghilang menjadi debu. Lorong menuju danau terbuka.']
  ],
  laba:[
    [null,'Di salah satu dinding, {n} menemukan ukiran kuno: sebuah lingkaran dengan garis yang menjulur ke arah langit.'],
    ['{n}','Aku pernah melihat lambang ini.'],
    ['Raja Iblis','Di mana?'],
    ['{n}','Dalam ingatan lama.'],
    ['Raja Iblis','Jangan buru-buru percaya pada ingatan itu.']
  ],
  kerangka:[
    [null,'Di balik makam, {n} menemukan pecahan prasasti yang menyebut nama Aurelian Vance.'],
    ['{n}','Pahlawan itu...'],
    ['Raja Iblis','Kau ingat dia?'],
    ['{n}','Aku ingat pedangnya. Aku ingat cahaya itu.'],
    ['Raja Iblis','Bagus. Sekarang ingat satu hal lagi: cahaya yang mengalahkan kita dulu bukan cuma berasal dari pedangnya.']
  ],
  goblin2:[
    [null,'Beberapa goblin pemburu ternyata menggunakan jalur gua untuk menyergap para pengungsi. Setelah mereka dikalahkan, {n} menemukan peta kasar menuju Gerbang Batu.'],
    ['{n}','Jalur ini mengarah ke luar.'],
    ['Raja Iblis','Berarti ada sesuatu yang menjaga gerbangnya.'],
    ['{n}','Seperti penjaga sebelumnya?'],
    ['Raja Iblis','Semoga yang ini lebih menarik.']
  ],
  golem:[
    [null,'Golem runtuh. Gerbang batu pecah menjadi kerikil. Dari luar terdengar langkah kaki manusia.'],
    ['Lucien','Jadi benar. Kau masih hidup.'],
    ['{n}','Kau kecewa?'],
    ['Lucien','Sedikit. Aku sudah menyiapkan pidato panjang.','happy'],
    ['{n}','Simpan saja. Aku tidak datang untuk mendengarnya.'],
    ['Lucien','Ayah menyuruhku mengecek. Katanya, pastikan saja.'],
    ['{n}','Dia bisa datang sendiri kalau penasaran.'],
    ['Lucien','Kau tahu Ayah tidak akan melakukan itu.'],
    ['{n}','Ya. Aku tahu.'],
    [null,'Lucien menatap gerbang yang sudah hancur.'],
    ['Lucien','Kau yang melakukan ini?'],
    ['{n}','Menurutmu?'],
    ['Lucien','...Kau berubah.'],
    ['{n}','Kau juga.'],
    ['Lucien','Rahmat Pedang Cahayaku terasa aneh sejak kau pergi. Seperti ada sesuatu yang menarik dari dalam tubuhku.','hurt'],
    ['Raja Iblis','Benang itu mulai terasa, ya?'],
    ['{n}','Benang?'],
    ['Raja Iblis','Nanti saja.'],
    {bg:'gerbang',cap:'Gerbang Batu yang runtuh. Lucien berdiri di antara puing.',who:'lucien',side:'r',obj:['cup'],ico:['cup','swords'],choice:[
      ['Tawarkan air dan ajak duduk',{sh:-1,kakak:1,fate:['b2_lucien','Mengajak Lucien duduk saat ia datang ke Gua Sunyi.']},[
        {bg:'duduk'},
        [null,'{n} menyalakan api kecil di depan gua dan menuang air ke dua cangkir. Untuk pertama kalinya sejak upacara, mereka duduk berhadapan tanpa saling membentak.'],
        ['{n}','Kau sudah jauh-jauh datang. Duduk dulu. Ada air.'],
        ['Lucien','Kau tidak takut aku membawa perintah untuk menangkapmu?'],
        ['{n}','Kalau begitu, kau tidak akan sempat minum.'],
        ['Lucien','...Kau masih menyebalkan.','happy']]],
      ['Tantang Lucien',{sh:1,kakak:-1,fate:['b2_lucien','Menantang Lucien di depan Gua Sunyi.']},[
        {bg:'duel'},
        [null,'Dua bilah beradu di tengah debu reruntuhan. Percikan menyambar, dan untuk sesaat dunia terasa sesempit jarak antara kedua pedang itu.'],
        ['{n}','Kalau mau memastikan aku masih hidup, coba sendiri.','atk'],
        ['Lucien','Kau pikir aku takut?','atk'],
        ['{n}','Aku tidak bilang begitu.']]],
      ['Diam dan pergi',{sh:1,kakak:-1,fate:['b2_lucien','Mengabaikan Lucien dan pergi tanpa sepatah kata.']},[
        {bg:'pergi'},
        [null,'{n} berbalik dan berjalan masuk ke kabut. Lentera di tiang jalan menyala sendirian, dan langkah Lucien tertinggal di belakang.'],
        ['Lucien','Kau bahkan tidak mau bicara?'],
        ['{n}','Tidak ada yang perlu dibicarakan.'],
        ['Lucien','Baiklah.','hurt']]]
    ]},
    [null,'Lucien akhirnya pergi. Sebelum menghilang di balik kabut, {n} melihat cahaya tipis di bahunya. Seperti benang yang terikat pada sesuatu di langit.'],
    ['Raja Iblis','Catat itu. Kita pernah melihat tali seperti itu pada tubuh Aurelian.'],
    ['{n}','Jadi Rahmat mereka...'],
    ['Raja Iblis','Belum waktunya menyimpulkan. Tapi sepertinya kita tidak dibuang hanya karena dianggap lemah.'],
    ['{n}','Kalau begitu, kita cari tahu.'],
    {bg:'desa'},
    [null,'Gerbang batu runtuh. Untuk pertama kalinya sejak diasingkan, {n} melihat dunia luar terbentang di hadapannya. Di kejauhan, asap tipis terlihat dari sebuah desa.'],
    ['{n}','Kita ke sana.'],
    ['Raja Iblis','Kau yakin? Bisa saja mereka tidak menyambut kita dengan baik.'],
    ['{n}','Setidaknya di luar sini ada makanan yang bukan tikus.'],
    ['Raja Iblis','Alasan yang sangat mulia.','happy'],
    [null,'Wilayah 1 selesai. Chapter 2: Desa yang Terlupakan.']
  ]
};

/* ---------- quest ---------- */
export const DAILY=[
  {id:'win',n:'Menangkan 3 pertarungan',k:'win',v:3,r:{gold:120,exp:15}},
  {id:'afk',n:'Klaim hadiah AFK',k:'afk',v:1,r:{dia:5}},
  {id:'gacha',n:'Buka 1 peti di Gacha',k:'gacha',v:1,r:{gold:80}},
  {id:'enh',n:'Perkuat 1 perlengkapan',k:'enh',v:1,r:{batu:2}}
];
// Pengganti quest harian lewat iklan (1 per hari). Pengganti memakai id slot quest yang diganti.
export const DAILY_ALT=[
  {n:'Masuk Dungeon 1 kali',k:'dgn',v:1,r:{gold:100,batu:1},id:'dgn'},
  {n:'Menangkan 1 pertarungan',k:'win',v:1,r:{gold:60,exp:10},id:'win1'}
];
export const DAILY_ALL={dia:10,batu:2};
export const MAINQ=[
  {id:'m1',n:'Bersihkan Lorong Berdebu',k:'stage',v:1,r:{gold:50,dia:5}},
  {id:'m2',n:'Capai Level 3',k:'lv',v:3,r:{gold:80,dia:5}},
  {id:'m3',n:'Kumpulkan 6 bintang',k:'stars',v:6,r:{dia:10,batu:2}},
  {id:'m4',n:'Taklukkan Penjaga Gua Sunyi',k:'stage',v:5,r:{gold:150,dia:10,batu:3}},
  {id:'m5',n:'Perkuat satu item sampai +3',k:'gear',v:3,r:{gold:200,batu:3}},
  {id:'m6',n:'Capai Level 8',k:'lv',v:8,r:{gold:250,dia:10}},
  {id:'m7',n:'Kumpulkan 18 bintang',k:'stars',v:18,r:{dia:20,batu:4}},
  {id:'m8',n:'Kalahkan Golem Penjaga Gerbang',k:'stage',v:10,r:{gold:400,dia:30,batu:5}},
  {id:'m9',n:'Raih semua 30 bintang',k:'stars',v:30,r:{dia:50,batu:8}},
  {id:'m10',n:'Pertahankan Pagar Desa',k:'stage',v:16,r:{gold:300,dia:15,batu:3}},
  {id:'m11',n:'Kalahkan Pemimpin Penjarah',k:'stage',v:20,r:{gold:500,dia:30,batu:5}},
  {id:'m12',n:'Raih semua 30 bintang Wilayah 2',k:'stars2',v:30,r:{dia:50,batu:8}}
];
export const ensureQ=(S,d)=>{if(!S.q||S.q.d!==d)S.q={d,win:0,afk:0,gacha:0,enh:0,cl:[],bonus:0};return S.q};
const R2=['serigala','gagak','ular','babi','sawah','penjarah','anjing','pemanah','perisai','ketua'];   // stage Wilayah 2 (Chapter 2)
const R3=['rusa','kunang','akar','beruang','bayangan','serkabut','burhan','panbay','pohon','rimba'];   // stage Wilayah 3 (Chapter 3)
const R5=['pemecah','perayap','penombak','elang','pelontar','anjingbatu','apiroh','boneka','pengikut','ksatria'];   // stage Wilayah 5 (Chapter 5)
const R4=['kalajeng','gargoyle','bisik','lentera','kitab','jasad','kristal','pemuja','cermin','prasasti'];   // stage Wilayah 4 (Chapter 4)
const cnt=(S,f)=>Object.entries(S.stars||{}).filter(([k])=>f(k)).reduce((a,[,v])=>a+v.filter(Boolean).length,0);
export const starsOf=S=>cnt(S,k=>!R2.includes(k)&&!R3.includes(k)&&!R4.includes(k)&&!R5.includes(k));   // v2.1: misi bintang Wilayah 1 hanya menghitung Wilayah 1
export const starsOf2=S=>cnt(S,k=>R2.includes(k));
export const starsOf3=S=>cnt(S,k=>R3.includes(k));
export const starsOf4=S=>cnt(S,k=>R4.includes(k));
export const starsOf5=S=>cnt(S,k=>R5.includes(k));
export const qVal=(S,k)=>k==='stage'?S.stage||0:k==='lv'?S.lv||1:k==='stars'?starsOf(S):k==='stars2'?starsOf2(S):k==='stars3'?starsOf3(S):k==='stars4'?starsOf4(S):k==='stars5'?starsOf5(S):k==='gear'?Math.max(0,...(S.bag||[]).map(i=>i.lv||0)):0;

/* ---------- AFK ---------- */
export const AFK_MAX=8*3600*1000,AFK_MIN=60*1000,AFK_MAX2=12*3600*1000;
export const afkCap=S=>S&&S.afkX?AFK_MAX2:AFK_MAX;   // iklan perpanjang: 12 jam sampai klaim berikutnya
export const afkRate=S=>{const st=S.stage||0,lv=S.lv||1;return{gold:Math.round((15+12*st+2*lv)*.7*.6),exp:Math.round((4+3*st)*.8*.85),batu:(.3+.05*st)*.8}};
export const afkEl=(S,now)=>Math.max(0,Math.min(now-S.afk.t,afkCap(S)));
export const fmtT=(ms,short)=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);if(short)return `${h}j ${m}m`;const z=n=>String(n).padStart(2,'0');return `${z(h)}:${z(m)}:${z(s%60)}`};
export function afkRoll(S,hrs,mult=1,rng=Math.random){
  const r=afkRate(S),b=r.batu*hrs;let batu=Math.floor(b);if(rng()<b-batu)batu++;
  let cards=0;for(let i=0;i<Math.floor(hrs);i++)if(rng()<.08)cards++;
  return{gold:Math.round(r.gold*hrs)*mult,exp:Math.round(r.exp*hrs)*mult,batu:batu*mult,cards};
}
const EV=[
  ['Tetesan air di dinding gua berhenti saat malam. Kau tidur nyenyak untuk pertama kalinya.','Seekor kelelawar menggantung di atas perapianmu, lalu pergi tanpa menyerang.','Kau menemukan sisa pecahan tembikar di sudut gua. Entah milik siapa.','Angin dari lorong membawa bau jamur. Tidak ada yang berani mendekat.','Suara langkah kecil di luar, lalu hening. Kau tidak keluar mengecek.'],
  ['Gua terasa lebih sunyi sejak penjaga itu hilang. Seolah ada yang berhenti mengawasi.','Pengungsi dari desa mengintip dari kejauhan, lalu cepat pergi saat kau menoleh.','Danau di bawah sana tenang. Terlalu tenang untuk danau yang berisi lendir.','Kau mengasah pedang tumpulmu sampai fajar. Bilahnya tetap tumpul.'],
  ['Gerbang Batu sudah roboh. Dari celahnya angin dingin membawa kabar dari dunia luar.','Kau memandang kerajaan di kejauhan. Bahkan dari sini kau bisa melihat menara kuil Dewa Solenne.','Debu di gerbang masih menempel di sepatumu. Tidak ada yang menyapu.','Malam ini langit tampak retak sebentar, lalu pulih. Kau tidak yakin kau melihatnya.']
];
export const afkText=(S,rng=Math.random)=>{const st=S.stage||0,ph=st>=10?2:st>=5?1:0;return{ev:pick(EV[ph],rng),bay:pick(BAY[shTier(S.shadow||0)],rng)}};
const KIRIM={
  ibu:{lines:['Makan yang benar. Jangan cuma mengandalkan ramuan. Ibu tahu kau sering lupa makan kalau sedang sibuk.','Makan selagi hangat. Jangan bilang siapa-siapa.','Kain ini kutenun sendiri. Pakai kalau malam turun.','Maaf. Hanya ini yang bisa kutitipkan.'],r:{gold:60,dia:2},what:'Roti, kain wol, dan sebotol madu.'},
  ayah:{lines:['Besi ini bisa dipakai untuk menempa. Jangan gunakan sebelum tahu apa yang sedang kau buat.','Jaga lukamu. Jangan buka pintu pada siapa pun yang membawa cahaya.','Besi ini cukup untuk menempa. Jangan kembali sebelum selesai.'],r:{batu:3,gold:40},what:'Sebongkah besi tempa, dibungkus tanpa lambang.'},
  kakak:{lines:['Jangan mati dulu. Aku belum menang.','Kudengar gerbangmu hampir runtuh. Jangan kecewakan aku.'],r:{gold:120},what:'Sekantong koin, diikat kaku dan rapi.'}
};
// Kiriman Tanpa Nama: pengirim tersembunyi sampai Babak 3, ditentukan hubungan keluarga.
export function afkLetter(S,hrs,rng=Math.random){
  if(hrs<1||(S.stage||0)<2||rng()>=.3)return null;
  const w={ibu:70,ayah:(S.ayah||0)>=2?30:0,kakak:(S.kakak||0)>=2?25:0},tot=w.ibu+w.ayah+w.kakak;let x=rng()*tot,from='ibu';
  for(const k of ['ibu','ayah','kakak']){x-=w[k];if(x<0){from=k;break}}
  const K=KIRIM[from];return{from,line:pick(K.lines,rng),r:K.r,what:K.what};
}


/* ---------- Chapter 2: Desa yang Terlupakan (naskah bab 6). Wilayah 2, stage 11-20. ---------- */
Object.assign(PRE,{
  serigala:[
    {bg:'jalan'},
    [null,'Gerbang batu sudah jauh di belakang. Jalan perbatasan berdebu, sepi, dan lebih luas dari apa pun yang pernah {n} lihat dari balik tembok istana.'],
    ['Raja Iblis','Udara bebas. Bau tanah, bau rumput, dan sedikit bau bangkai. Aku hampir lupa rasanya.'],
    ['{n}','Kau bahkan tidak punya hidung.'],
    ['Raja Iblis','Kenangan tidak butuh hidung. Awas, ada yang mengikuti kita.','happy'],
    [null,'Seekor serigala kurus keluar dari semak. Tulang rusuknya terlihat jelas, matanya kosong oleh lapar.']
  ],
  gagak:[
    {bg:'ladang'},
    [null,'Ladang di kiri-kanan jalan sudah lama tidak dipanen. Batang gandum mengering, pagar kayu miring, dan burung-burung hitam berputar di atasnya.'],
    ['Raja Iblis','Ladang tanpa petani. Desa itu sedang tidak baik-baik saja.'],
    ['{n}','Atau petaninya terlalu takut untuk keluar.'],
    [null,'Gagak-gagak turun serempak, mematuk ke arah wajah {n}.']
  ],
  ular:[
    {bg:'sungai'},
    [null,'Jalan setapak turun ke tepi sungai. Airnya jernih, tapi alang-alang di pinggirnya tumbuh setinggi pinggang dan tidak ada jejak kaki manusia sama sekali.'],
    ['Raja Iblis','Sungai tanpa tukang cuci, ladang tanpa petani. Desa ini menyembunyikan diri.'],
    ['{n}','Atau sesuatu membuat mereka berhenti datang ke sini.'],
    [null,'Alang-alang bergoyang padahal angin diam. Sepasang mata kuning muncul di antara batangnya.'],
    ['Raja Iblis','Itu jawabannya. Jangan biarkan taringnya menyentuhmu.','happy']
  ],
  babi:[
    {bg:'sungai'},
    [null,'Di hulu berdiri kincir air tua. Rodanya masih berputar pelan, tetapi pintu gudangnya jebol dan karung-karung gandum tercabik di lantai.'],
    ['{n}','Ini lumbung cadangan desa. Seseorang menghabisinya.'],
    ['Raja Iblis','Bukan seseorang. Lihat bekas taring di kayu itu.'],
    [null,'Dengusan berat terdengar dari balik roda. Seekor babi hutan sebesar kereta dorong keluar, gandum masih menempel di taringnya.'],
    ['{n}','Pantas desa itu kelaparan.']
  ],
  sawah:[
    {bg:'ladang'},
    [null,'Di ujung ladang berdiri orang-orangan sawah yang tampak tidak lagi menjaga apa-apa. Kepalanya miring ke arah {n}.'],
    ['Raja Iblis','Tadi dia menghadap ke arah lain.'],
    ['{n}','Mungkin anginnya.'],
    ['Raja Iblis','Angin tidak menyalakan mata hijau.'],
    [null,'Jerami berdesir. Tiang kayunya mencabut diri dari tanah.']
  ],
  penjarah:[
    {bg:'desarusak'},
    [null,'Setelah keluar dari Gua Sunyi, {n} menemukan sebuah desa kecil. Beberapa rumah rusak, ladang terbengkalai, dan penduduk tampak takut kepada siapa pun yang membawa senjata.'],
    ['Warga','Jangan mendekat! Kami tidak punya apa-apa lagi!'],
    {when:['b2_karung','mengembalikan'],yes:[
      ['Warga','Tunggu... bukankah dia yang menaruh karung di depan pintu desa waktu itu?'],
      ['Warga','Kalau benar, jangan dulu diusir. Dengarkan dulu.']
    ],no:[
      ['Warga','Karung kami hilang di jalan gua. Kalau kau salah satu dari mereka, pergi!']
    ]},
    ['{n}','Aku tidak mencari masalah.'],
    ['Eira','Kalau begitu, kenapa kau datang membawa senjata?'],
    ['{n}','Karena jalan di luar desa penuh monster.'],
    ['Eira','Alasan yang bagus. Tapi aku belum percaya.'],
    ['Raja Iblis','Dia punya mata yang tajam. Aku suka.','happy'],
    ['{n}','Jangan mulai.'],
    ['Eira','Kau bicara denganku?'],
    ['{n}','Bukan. Ada urusan lain.'],
    ['Eira','Baik. Itu justru membuatku makin curiga.'],
    [null,'Masa lalu yang tidak bisa dihapus.'],
    ['Eira','Aku melihat cara bertarungmu. Gerakan itu mirip pasukan yang menyerang desa kami bertahun-tahun lalu.'],
    ['{n}','Pasukan siapa?'],
    ['Eira','Pasukan Raja Iblis.'],
    ['{n}','...'],
    ['Eira','Keluargaku tidak pernah pulang sejak hari itu. Jadi jawab satu hal. Apa kau menyesal?'],
    {bg:'desarusak',cap:'Eira menunggu jawabanmu. Tangannya tidak lepas dari busur.',who:'eira',side:'r',obj:['bow'],ico:['ruin','crown','qmark'],choice:[
      ['Mengakui akibat perang',{eira:1,sh:-1,fate:['b3_eira','Mengakui akibat perang kepada Eira tanpa berbohong.']},[
        ['{n}','Aku tidak akan bilang semuanya baik-baik saja. Banyak orang terluka karena perang itu.'],
        ['Eira','Setidaknya kau tidak berbohong.']]],
      ['Memisahkan diri dari Malzereth',{eira:-1,fate:['b3_eira','Mengatakan kepada Eira bahwa dirinya bukan lagi orang yang sama dengan Malzereth.']},[
        ['{n}','Itu masa lalu. Aku bukan orang yang sama.'],
        ['Eira','Mungkin. Tapi akibatnya masih ada di sini.']]],
      ['Mengakui belum memahami semuanya',{fate:['b3_eira','Mengaku kepada Eira bahwa dirinya belum memahami semua yang terjadi.']},[
        ['{n}','Aku tidak menyesal menang atau kalah. Aku menyesal tidak tahu semuanya.'],
        ['Eira','Jawaban yang aneh.'],
        ['{n}','Aku juga belum sepenuhnya mengerti.'],
        ['Eira','Pasukan itu berhenti di perbatasan hutan, lalu tidak pernah kembali ke ibu kota. Aku tidak pernah mengerti kenapa.'],
        ['Raja Iblis','Pasukan yang berhenti tanpa perintah mundur. Catat itu.'],
        ['{n}','Ada yang menahan mereka. Atau memanggil mereka.']]]
    ]},
    {bg:'gerbangdesa'},
    [null,'Sebelum percakapan selesai, teriakan terdengar dari gerbang desa. Sekelompok penjarah datang untuk mengambil sisa persediaan.'],
    ['Penjarah','Cepat kumpulkan semua makanan! Tidak ada yang boleh menyisakan apa pun!'],
    ['Eira','Mereka datang lagi!'],
    ['{n}','Kau kenal mereka?'],
    ['Eira','Mereka sudah beberapa kali merampas persediaan warga. Kali ini aku tidak akan membiarkan mereka.'],
    ['Raja Iblis','Beri aku alasan untuk menghancurkan mereka.'],
    ['{n}','Tidak perlu alasan. Mereka sudah cukup.']
  ],
  anjing:[
    {bg:'desarusak'},
    [null,'Penjarah yang tersisa mundur melewati sumur desa sambil menyeret karung. Salah satunya bersiul panjang.'],
    ['Eira','Anjing mereka! Jangan biarkan dia sampai ke rumah warga!'],
    [null,'Seekor anjing besar berkalung duri melompat dari balik gerobak. Liurnya menetes, matanya merah oleh perintah tuannya.'],
    ['Raja Iblis','Anjing yang dilatih untuk menggigit orang lemah. Tunjukkan bahwa kau bukan salah satunya.']
  ],
  pemanah:[
    {bg:'gerbangdesa'},
    [null,'Anak buah penjarah mundur ke lumbung desa. Dari atap, seorang pemanah sudah menarik busur.'],
    ['Eira','Pemanah di atap! Aku yang urus yang itu kalau kau bisa menarik perhatiannya!'],
    ['{n}','Dia mengincarmu, bukan aku.'],
    ['Raja Iblis','Kalau begitu jadilah tameng yang berguna.']
  ],
  perisai:[
    {bg:'balai'},
    [null,'Pemanah di atap jatuh bersama busurnya. Dari arah balai desa, para penjarah memanggul sisa persediaan menuju gerbang.'],
    [null,'Seorang penjarah bertubuh besar berdiri di tangga balai, perisai bundar terangkat, menutup jalan.'],
    ['Penjarah','Satu langkah lagi dan kepalamu kupecahkan.'],
    ['Eira','Perisainya terlalu tebal untuk panahku.'],
    ['Raja Iblis','Besi tahan pedang. Tidak ada besi yang tahan api.'],
    ['{n}','Kau selalu punya jawaban yang membakar sesuatu.'],
    ['Raja Iblis','Karena jawaban itu selalu benar.','happy']
  ],
  ketua:[
    {bg:'gerbangdesa'},
    [null,'Debu mengendap. Seorang pria bertanduk topi dan satu mata tertutup melangkah ke depan, memanggul parang besar di bahu.'],
    ['Penjarah','Jadi kau yang menghabisi anak buahku. Kau punya nyali, orang asing. Sayang sekali kau memilih desa miskin ini.'],
    ['{n}','Aku tidak memilih. Aku cuma lewat.'],
    ['Penjarah','Orang lewat tidak membawa mata sedingin itu. Habisi dia!'],
    ['Raja Iblis','Sekarang ada alasan yang cukup.','happy']
  ]
});
Object.assign(POST,{
  sawah:[
    {bg:'desarusak'},
    [null,'Jerami berserakan di tanah. Di kejauhan tampak atap-atap rumah, sebagian runtuh, dengan asap tipis dari satu cerobong.'],
    ['Raja Iblis','Desa itu. Siapkan wajah ramahmu.'],
    ['{n}','Aku tidak punya.']
  ],
  ketua:[
    {bg:'desarusak'},
    [null,'Para penjarah kabur membawa yang terluka. Gerbang desa kembali sunyi, hanya terdengar napas {n} dan Eira.'],
    ['Eira','Kau bisa saja pergi tadi. Kenapa membantu?'],
    ['{n}','Karena aku juga tahu rasanya ditinggalkan.'],
    ['Eira','...Aku belum percaya sepenuhnya.'],
    ['{n}','Aku tidak memintamu percaya.'],
    ['Eira','Kalau begitu, aku akan mengawasimu. Setidaknya sampai tahu kau sebenarnya siapa.'],
    ['Raja Iblis','Selamat. Kita mendapat pengawal.'],
    ['{n}','Dia bukan pengawal.'],
    ['Eira','Aku masih bisa mendengarmu.'],
    {when:['b2_karung','mengembalikan'],yes:[
      [null,'Beberapa warga keluar dari rumah. Salah satunya menyodorkan roti hangat kepada {n} tanpa berkata apa-apa. Mereka ingat siapa yang mengembalikan persediaan.']
    ],no:[
      [null,'Beberapa warga mengintip dari balik pintu. Mereka berterima kasih, tetapi tidak ada yang berani mendekat. Mereka belum lupa karung yang hilang.']
    ]},
    ['Eira','Aku ikut denganmu sampai hutan. Ada sesuatu yang harus kucari di sana.'],
    ['{n}','Apa?'],
    ['Eira','Jejak orang-orang yang membawa keluargaku pergi. Aku pernah melihat lambang yang sama di jalur hutan.'],
    ['{n}','Baik. Tapi jangan menghalangi saat bertarung.'],
    ['Eira','Kau yang jangan tertinggal.'],
    {join:1},
    [null,'Chapter 2 selesai. Eira bergabung sebagai rekan perjalanan.']
  ]
});

/* ---------- Chapter 3: Hutan Tanpa Arah (naskah bab 7). Wilayah 3, stage 21-30. ----------
   Benda yang disebut di teks (busur, kuda, obor, jerat, anak panah, lambang pasukan, zirah, kompas, bulu, pintu, peta)
   otomatis tampil sebagai gambar lewat objFx di cine.js. Langkah {ifname:'Kael'} = cabang bila nama pemain sama dengan Kael. */
Object.assign(PRE,{
  rusa:[
    {bg:'hutan'},
    [null,'Chapter 3: Hutan Tanpa Arah.'],
    [null,'Desa perbatasan sudah jauh di belakang. Di pinggir Hutan Kabut, seorang pemburu duduk di atas tunggul pohon, sedang memperbaiki busurnya.'],
    ['Kael','Kau yang mengalahkan penjarah di desa?'],
    ['{n}','Kalau mereka yang kau maksud, iya.'],
    ['Kael','Gerakanmu terlalu rapi untuk petualang biasa.'],
    ['{n}','Kau juga terlalu banyak bertanya untuk orang yang belum memperkenalkan diri.'],
    ['Kael','Kael. Pemburu. Dan aku tidak suka orang yang menyimpan terlalu banyak rahasia.'],
    {ifname:'Kael',yes:[
      ['{n}','...Namaku juga Kael.'],
      ['Kael','Serius? Dunia ini memang sempit. Kalau begitu panggil aku si pemburu saja, biar tidak repot.']
    ]},
    ['{n}','Kalau begitu, kita punya masalah yang sama.'],
    ['Kael','...Aku mulai paham kenapa Eira tidak percaya padamu.'],
    ['Eira','Jangan bawa-bawa namaku.'],
    ['Raja Iblis','Dia lumayan. Sedikit kasar, tapi bisa dipakai.','happy'],
    ['{n}','Kau tidak sedang memilih kuda.'],
    [null,'Semak di belakang tunggul berderak. Seekor rusa melangkah keluar. Tanduknya dipenuhi duri dan lumut, matanya merah seperti bara.'],
    ['Kael','Rusa tidak seharusnya punya mata seperti itu. Sejak kabut turun, binatang di hutan ini jadi gila.'],
    ['Eira','Awas tanduknya!']
  ],
  kunang:[
    {bg:'kabut'},
    [null,'Kabut tebal menutupi jalan. Pepohonan terlihat berpindah tempat setiap kali mereka menoleh.'],
    ['Kael','Jangan pisah. Kabut ini membuat jarak terasa aneh.'],
    ['Eira','Aku mendengar suara dari sebelah kiri.'],
    ['{n}','Tidak ada siapa-siapa.'],
    ['Raja Iblis','Ada. Tapi bukan di tempat yang kau kira.'],
    [null,'Titik-titik cahaya pucat melayang di antara batang pohon, seolah memanggil mereka keluar dari jalan setapak.'],
    ['Kael','Jangan ikuti cahaya itu. Pegang obor ini. Kabut di sini tidak suka api.'],
    [null,'Salah satu cahaya membesar. Kunang-kunang sebesar kepala manusia berdengung tepat di depan wajah {n}.']
  ],
  akar:[
    {bg:'kabut'},
    [null,'Jalan setapak berakhir di hamparan akar raksasa yang saling membelit. Kael berjongkok di dekat sebuah jerat tali yang sudah putus.'],
    ['Kael','Ini jeratku. Kupasang tiga hari lalu. Tadinya ada di sisi lain sungai.'],
    ['Eira','Jerat tidak bisa pindah sendiri.'],
    ['Kael','Jerat tidak. Tapi akar bisa.'],
    [null,'Tanah bergetar. Akar-akar di bawah kaki mereka menggeliat, lalu bangkit membentuk sosok dengan mulut penuh serpihan kayu.'],
    ['Raja Iblis','Hutan yang lapar. Aku hampir merasa kasihan padanya.','happy']
  ],
  beruang:[
    {bg:'kabut'},
    [null,'Hujan gerimis turun dari balik kabut. Mereka menemukan mulut gua yang tertutup lumut tebal.'],
    ['Eira','Lihat ini. Ada anak panah lama tertancap di batu.'],
    ['Kael','Bulunya hitam. Itu panah pasukan, bukan panah pemburu.'],
    ['Eira','Pasukan yang menyerang desa kami juga memakai panah seperti ini.'],
    ['{n}','Mereka pernah lewat sini.'],
    [null,'Dengusan berat terdengar dari dalam gua. Seekor beruang dengan punggung ditumbuhi lumut dan bunga merangkak keluar.'],
    ['Kael','Itu pemilik guanya. Dan dia tidak suka tamu.'],
    ['Raja Iblis','Kalau begitu kita jadi tamu yang tidak sopan.']
  ],
  bayangan:[
    {bg:'kabut'},
    [null,'Kabut makin tebal. Suara langkah berzirah terdengar dari balik pepohonan, berat dan teratur seperti barisan prajurit.'],
    [null,'Sosok hitam muncul dari balik pepohonan. Bentuknya menyerupai prajurit berzirah, dengan lambang lama pasukan Malzereth di dadanya.'],
    ['Eira','Itu lambang pasukan Raja Iblis...'],
    {bg:'kabut',cap:'Eira menatapmu. Prajurit berlambang lama itu mulai mengangkat pedangnya.',who:'eira',side:'r',obj:['dcrest'],ico:['mist','dcrest','swords'],choice:[
      ['Itu hanya sisa sihir',{kael:1,fate:['c3_lambang','Menyebut prajurit berlambang lama itu hanya sisa sihir, lalu bersiap bertarung.']},[
        ['{n}','Bukan. Itu hanya sisa sihir.'],
        ['Eira','Kau yakin?'],
        ['{n}','Tidak. Tapi kalau kita diam saja, benda itu akan menyerang.'],
        ['Kael','Jawaban jujur. Aku suka.']]],
      ['Mengakui lambang itu',{eira:1,sh:1,fate:['c3_lambang','Mengakui di depan Eira bahwa dirinya mengenali lambang pasukan Malzereth.']},[
        ['{n}','Benar. Itu lambang pasukan Malzereth. Aku mengenalnya.'],
        ['Eira','...Dari mana kau tahu?'],
        ['{n}','Nanti. Kalau kita masih hidup.'],
        ['Raja Iblis','Lihat, mereka masih memakai lambang kita. Setia sekali.','happy']]],
      ['Suruh mereka mundur',{kael:1,eira:-1,sh:-1,fate:['c3_lambang','Menyuruh Eira dan Kael mundur, lalu menghadapi prajurit berlambang lama itu sendirian.']},[
        ['{n}','Mundur. Biar aku yang hadapi.'],
        ['Eira','Jangan seenaknya memerintahku!'],
        ['Kael','Dia benar, Eira. Lindungi punggungnya saja.']]]
    ]}
  ],
  serkabut:[
    {bg:'kabut'},
    [null,'Jalan menurun ke lembah sempit. Setiap suara dipantulkan berkali-kali oleh dinding kabut.'],
    ['Kael','Kompasku berputar terus. Utara ada di mana-mana dan tidak di mana-mana.'],
    ['Eira','Tolong... ke sini...'],
    ['Eira','Itu bukan aku! Aku tidak bicara apa-apa!'],
    ['Raja Iblis','Gema yang meniru suara. Pemburu yang pintar memanggil mangsanya dengan suara temannya sendiri.'],
    [null,'Seekor serigala putih keluar dari kabut. Separuh tubuhnya seperti asap, dan suaranya masih meniru suara Eira.']
  ],
  burhan:[
    {bg:'kabut'},
    [null,'Di ujung lembah berdiri sebatang pohon tua dengan lubang-lubang seperti mata. Bulu-bulu kelabu berserakan di akarnya.'],
    ['Eira','Bulu ini lebih besar dari tanganku.'],
    ['Kael','Burung hantu kelabu. Dia sudah mengawasi kita sejak tepi hutan.'],
    ['{n}','Kenapa tidak menyerang dari tadi?'],
    ['Raja Iblis','Karena dia menunggu kita lelah. Seperti semua penjaga yang baik.'],
    [null,'Dua mata kuning terbuka di salah satu lubang pohon. Sayap selebar gerobak membentang tanpa suara.']
  ],
  panbay:[
    {bg:'posjaga'},
    [null,'Kabut menipis di sebuah tanah lapang. Menara kayu yang runtuh, tembok batu yang retak, dan sebuah panji sobek masih berkibar di tiangnya.'],
    ['Kael','Pos jaga perbatasan. Dulu aku bertugas di jalur ini, sebelum semua orang ditarik ke ibu kota.'],
    ['Eira','Panji itu... lambang pasukan Raja Iblis lagi.'],
    {when:['b3_eira','belum memahami'],yes:[
      ['Eira','Kau ingat yang kubilang di desa? Pasukan itu berhenti di perbatasan hutan. Di sini tempatnya.'],
      ['{n}','Dan tidak pernah kembali ke ibu kota.']
    ],no:[
      ['Eira','Pasukan yang menyerang desa kami berhenti di perbatasan hutan, lalu tidak pernah kembali. Aku tidak pernah tahu kenapa.'],
      ['{n}','Mungkin jawabannya ada di sini.']
    ]},
    ['Raja Iblis','Pasukan yang berhenti tanpa perintah mundur. Kau mulai mendengarkanku rupanya.'],
    [null,'Dari puncak menara yang tersisa, sesosok bayangan menarik busur. Sebuah anak panah hitam menancap tepat di antara kaki {n}.'],
    ['Kael','Pemanah! Cari perlindungan!']
  ],
  pohon:[
    {bg:'kabut'},
    [null,'Semakin dalam, pohon-pohon semakin besar. Cahaya hijau berdenyut dari arah jantung hutan.'],
    ['Kael','Jalan keluar ada di balik cahaya itu. Aku yakin.'],
    ['Eira','Tadi kau juga yakin. Dua kali.'],
    ['Kael','Dan dua kali aku hampir benar.'],
    [null,'Sebatang pohon raksasa menutup jalan. Kulit kayunya retak, lalu dua mata hijau menyala di tengah batangnya.'],
    ['Raja Iblis','Kayu tahan pedang. Tidak ada kayu yang tahan api.','happy'],
    ['{n}','Kau selalu punya jawaban yang membakar sesuatu.']
  ],
  rimba:[
    {bg:'altar'},
    [null,'Di jantung Hutan Kabut berdiri lingkaran batu berlumut. Di atas altarnya, sesosok ksatria dari kayu dan batu memegang tombak bercabang.'],
    ['Penjaga Hutan','Darah lama kembali berjalan di tanah ini.'],
    ['{n}','Kau mengenalku?'],
    ['Penjaga Hutan','Aku mengenali sesuatu yang ada di dalam dirimu.'],
    ['Raja Iblis','Jangan dengarkan. Dia cuma penjaga yang terlalu lama berdiri sendirian.'],
    ['Penjaga Hutan','Pahlawan telah menutup pintu. Tiran akan membuka semuanya.'],
    ['{n}','Pahlawan siapa?'],
    ['Penjaga Hutan','Yang dipuja manusia.'],
    [null,'Penjaga Hutan mengangkat tombaknya. Kabut di sekeliling altar berputar seperti badai.']
  ]
});
Object.assign(POST,{
  bayangan:[
    {bg:'kabut'},
    [null,'Prajurit itu runtuh. Zirahnya jatuh berdentang ke tanah, lalu asap hitam keluar dari celah-celahnya.'],
    ['Kael','Zirah kosong. Tidak ada orang di dalamnya.'],
    ['Eira','Lalu siapa yang menggerakkannya?'],
    ['Raja Iblis','Sisa perintah lama. Mereka masih menjaga sesuatu di hutan ini.']
  ],
  rimba:[
    {bg:'altar'},
    [null,'Penjaga Hutan berlutut. Tubuh kayunya retak, dan lumut di bahunya layu. Kabut di sekitar altar perlahan menipis.'],
    ['Penjaga Hutan','Cari... yang dikubur di bawah batu tua... sebelum pahlawan menemukannya lebih dulu...'],
    [null,'Penjaga Hutan diam untuk selamanya. Di bawah altar, {n} menemukan peta kulit tua dengan tanda reruntuhan kuno di baliknya.'],
    ['Eira','Reruntuhan? Di peta perbatasan tidak ada tempat seperti ini.'],
    ['Kael','Aku ikut sampai keluar hutan. Ada sesuatu yang tidak beres di tempat ini.'],
    ['{n}','Kenapa ikut denganku?'],
    ['Kael','Karena kau lebih kuat daripada penjaga desa. Jangan besar kepala. Itu saja.'],
    ['Eira','Dia memang selalu bicara seperti itu.'],
    ['Kael','Aku masih bisa mendengarmu.'],
    {when:['c3_lambang','mengenali'],yes:[
      ['Eira','Dan kau masih berutang penjelasan soal lambang itu.'],
      ['{n}','Aku tahu.']
    ]},
    ['{n}','Sepertinya perjalanan ini akan ramai.'],
    ['Raja Iblis','Dan berisik.'],
    {join:'kael'},
    [null,'Chapter 3 selesai. Kael bergabung. Kelompok menemukan peta menuju reruntuhan kuno.']
  ]
});
MAINQ.push(
  {id:'m13',n:'Lewati Pohon yang Berpindah',k:'stage',v:25,r:{gold:400,dia:20,batu:4}},
  {id:'m14',n:'Kalahkan Penjaga Hutan',k:'stage',v:30,r:{gold:650,dia:40,batu:6}},
  {id:'m15',n:'Raih semua 30 bintang Wilayah 3',k:'stars3',v:30,r:{dia:60,batu:10}}
);

/* ---------- Chapter 4: Reruntuhan yang Berbisik (naskah bab 8). Wilayah 4, stage 31-40. ----------
   Mira muncul di Gerbang Reruntuhan sebagai peneliti dan bergabung setelah Ruang Ritual (stage 38).
   Pilihan: stage 33 (fate c4_ukiran, saat ukiran menampilkan sosok Malzereth) dan stage 37 (fate c4_ingatan, setelah ingatan di kristal).
   Efek pilihan memakai kunci mira: (hubungan dengan Mira). Simbol kuno (lingkaran bergaris silang) sama dengan yang muncul di ruang pribadi Aurelian di Prolog. */
Object.assign(PRE,{
  kalajeng:[
    {bg:'ruin'},
    [null,'Chapter 4: Reruntuhan yang Berbisik.'],
    [null,'Peta kulit dari bawah altar membawa mereka keluar dari Hutan Kabut, melewati bukit gersang, sampai ke sebuah lembah berpasir. Di sana berdiri gerbang batu setengah terkubur, tiangnya dililit akar dan lumut.'],
    ['Kael','Kubilang aku ikut sampai keluar hutan. Hutannya sudah lewat. ...Tapi peta ini membuatku penasaran.'],
    ['Eira','Aku juga. Jangan salah paham, aku masih mengawasimu.'],
    ['{n}','Aku tidak minta dikawal.'],
    ['Raja Iblis','Tapi kau juga tidak mengusir mereka. Mulai kelihatan siapa yang butuh teman.','happy'],
    [null,'Di tiang gerbang terukir lingkaran dengan garis silang, berpendar teal samar. Simbol kuno itu terasa akrab dengan cara yang tidak menyenangkan. Tangan {n} terulur untuk menyentuhnya.'],
    ['Mira','Jangan sentuh ukiran itu!'],
    ['{n}','Biasanya orang memperkenalkan diri sebelum berteriak.'],
    ['Mira','Dan biasanya orang tidak menyentuh benda kuno yang bisa meledak.'],
    ['Kael','Dia memang selalu begini?'],
    ['Eira','Jangan tanya aku. Aku baru kenal dia beberapa detik.'],
    ['Mira','Namaku Mira. Aku meneliti reruntuhan ini. Dan kalian baru saja mengaktifkan sesuatu.'],
    ['{n}','Kami belum menyentuh apa-apa.'],
    ['Mira','Kalian melangkah di atas lantai bertanda. Itu sudah cukup.'],
    [null,'Pasir di kaki gerbang bergetar. Sesuatu bergerak di bawahnya, lalu muncul: kalajengking sebesar gerobak, kulitnya batu bergurat cahaya teal.'],
    ['Mira','Itu penjaga lantai. Jangan biarkan ekornya menyentuh kulit kalian!'],
    ['Raja Iblis','Akhirnya, sambutan yang jujur.']
  ],
  gargoyle:[
    {bg:'ukiran'},
    [null,'Di balik gerbang, lorong sempit berdinding relief membentang ke dalam gelap. Setiap panel dipenuhi lingkaran, garis, dan sosok bertanduk.'],
    ['Mira','Jalan ini dibuat sebelum perang terakhir. Hampir semua panelnya sudah dihapus dengan paku dan palu. Seseorang tidak ingin ada yang membacanya.'],
    ['Eira','Dihapus? Siapa yang repot menghapus dinding di tempat sesepi ini?'],
    ['Mira','Itu pertanyaan yang kubawa sejak tiga tahun lalu.'],
    ['Kael','Tiga tahun sendirian di tempat seperti ini? Kau kuat juga. Atau gila.'],
    ['Mira','Kadang-kadang dua-duanya.'],
    ['Raja Iblis','Simbol di gerbang tadi. Aku pernah melihatnya. Aku hanya tidak ingat di mana.'],
    [null,'Dua patung bersayap di ujung lorong retak, lalu bergerak. Debu batu berjatuhan dari sayap mereka.'],
    ['Raja Iblis','Patung penjaga. Mereka selalu hidup di saat yang paling tidak sopan.']
  ],
  bisik:[
    {bg:'ukiran'},
    [null,'Lorong membuka ke aula bundar. Udaranya dingin, dan dari dinding terdengar suara tanpa sumber, seperti banyak orang berbisik dalam bahasa yang hampir dimengerti.'],
    ['Eira','Kalian dengar itu? Mereka menyebut sesuatu.'],
    ['Kael','Aku tidak dengar apa-apa. ...Tidak, aku dengar. Dan aku benci ini.'],
    ['Mira','Jangan jawab bisikannya. Dan jangan sentuh—'],
    [null,'Terlambat. Ukiran di dinding aula menyala satu per satu, membentuk sosok pria bertahta, bertanduk, bermahkota. Sosok itu seolah menatap tepat ke arah {n}.'],
    ['{n}','Itu... aku?'],
    ['Raja Iblis','Jangan cepat menyimpulkan.'],
    ['Mira','Kau mengenali sosok itu?'],
    {bg:'ukiran',cap:'Mira menatapmu. Sosok bertanduk di dinding seolah ikut menunggu jawabanmu.',who:'mira',side:'r',obj:['tablet'],ico:['crown','qmark','tablet'],choice:[
      ['Sedikit',{mira:1,sh:1,fate:['c4_ukiran','Mengaku pada Mira bahwa dirinya sedikit mengenali sosok Malzereth di ukiran.']},[
        ['{n}','Sedikit.'],
        ['Mira','Sedikit seperti apa?'],
        ['{n}','Seperti mimpi yang tidak mau pergi.'],
        ['Mira','...Itu jawaban paling jujur yang pernah kudengar dari orang yang baru kutemui.']]],
      ['Tidak. Aku tidak kenal',{mira:-1,sh:-1,fate:['c4_ukiran','Menyangkal mengenali sosok Malzereth di ukiran.']},[
        ['{n}','Tidak. Aku tidak mengenalnya.'],
        ['Mira','Wajahmu bilang lain.'],
        ['{n}','Wajahku memang begini sejak lahir.'],
        ['Eira','Dia berbohong. Atau dia sendiri belum tahu.']]],
      ['Siapa yang menyembunyikannya?',{mira:1,fate:['c4_ukiran','Membalas pertanyaan Mira dengan bertanya siapa yang menghapus sejarah sosok itu.']},[
        ['{n}','Lebih menarik lagi siapa yang menghapus sisanya.'],
        ['Mira','...Kau ternyata mengajukan pertanyaan yang sama denganku.'],
        ['Kael','Dua orang yang suka curiga bertemu di satu tempat. Kasihan kami.']]]
    ]},
    [null,'Bisikan di aula makin keras. Dari kabut tipis di tengah ruangan, jubah tanpa wajah terbentuk dan mengulurkan tangan-tangan kurus.'],
    ['Raja Iblis','Aku bilang jangan cepat menyimpulkan. Sepertinya ada yang sudah menyimpulkan kita.']
  ],
  lentera:[
    {bg:'lentera'},
    [null,'Aula berikutnya luas dan berlangit-langit tinggi. Puluhan lentera besi menggantung dari rantai berkarat, apinya menyala sendiri tanpa ada yang menyulut.'],
    ['Kael','Siapa yang menyalakan lentera di tempat yang sudah kosong bertahun-tahun?'],
    ['Mira','Tidak ada. Apinya bukan api biasa. Itu sisa penjaga yang menolak padam.'],
    ['Eira','Setiap tempat di sini punya penjaga yang tidak mau pensiun, ya.'],
    ['Mira','Itu alasan aku butuh orang yang bisa bertarung.'],
    ['{n}','Kau tidak bilang begitu tadi.'],
    ['Mira','Aku bilang jangan sentuh ukirannya. Itu juga petunjuk.'],
    [null,'Satu lentera turun perlahan. Api di dalamnya membentuk wajah kecil yang menyeringai.'],
    ['Raja Iblis','Api yang punya wajah. Selalu lebih menyebalkan daripada api biasa.']
  ],
  kitab:[
    {bg:'perpus'},
    [null,'Di balik pintu patah, mereka menemukan perpustakaan yang atapnya runtuh. Rak-rak miring, dan halaman berserakan seperti salju kuning di lantai.'],
    ['Mira','Ini bagian yang tidak pernah bisa kumasuki sendirian. Pintunya baru terbuka setelah kalian melewati aula lentera.'],
    ['Eira','Jadi kami semacam kunci?'],
    ['Mira','Kurang lebih. Sekarang jangan sentuh buku apa pun sebelum kuperiksa.'],
    [null,'Sebuah buku di meja baca terangkat sendiri. Sampulnya terbuka seperti mulut, halaman-halamannya mengepak seperti sayap.'],
    ['Raja Iblis','Perpustakaan yang menggigit. Dia pasti betah di sini.','happy']
  ],
  jasad:[
    {bg:'makam'},
    [null,'Lorong menurun ke aula makam. Peti-peti batu berjajar, penutupnya bergeser, dan di setiap peti tergeletak tongkat peziarah yang patah.'],
    ['Mira','Ini para peziarah. Mereka datang mencari catatan yang sama denganku, lalu tidak pernah pulang.'],
    ['Eira','Aku sudah terbiasa menunggu orang yang tidak kembali.'],
    ['{n}','Kita cari tahu kenapa mereka tidak kembali.'],
    ['Kael','Itu pertama kalinya kau bicara tanpa nada sinis.'],
    ['{n}','Jangan dibiasakan.'],
    [null,'Satu penutup peti bergeser dengan gesekan panjang. Sosok berbalut kain dan bertopi lebar duduk tegak, tongkatnya digenggam erat.'],
    ['Raja Iblis','Peziarah yang tidak mau berhenti berjalan.']
  ],
  kristal:[
    {bg:'kristal'},
    [null,'Pintu makam terbuka ke gua kristal. Ribuan pecahan ungu memantulkan cahaya obor, dan di tengahnya berdiri pecahan raksasa setinggi pohon.'],
    ['Mira','Kristal ini menyimpan ingatan. Tidak ada yang berhasil membacanya. Yang menyentuhnya hanya melihat gelap.'],
    [null,'Tanpa sadar, {n} melangkah mendekat. Pecahan raksasa itu berdenyut pelan, seperti jantung yang menunggu.'],
    ['Raja Iblis','Jangan.'],
    ['{n}','Kenapa tiba-tiba kau yang melarang?'],
    ['Raja Iblis','Karena kali ini aku tidak tahu apa yang akan kau lihat.'],
    [null,'{n} menyentuh kristal. Dunia memutih, lalu berganti menjadi puncak gunung yang retak. Di hadapan batu takhta, Aurelian berdiri sendirian.'],
    {bg:'puncak'},
    ['Aurelian','Ini pilihanku sendiri, Malzereth.'],
    ['Malzereth','Tidak. Kau sedang dikendalikan.'],
    [null,'Ingatan itu pecah seperti kaca. Ada suara lain yang tidak pernah muncul sebelumnya, dingin dan datar, datang dari tempat yang tidak punya arah.'],
    ['Suara Solenne','Pahlawan tidak membutuhkan alasan. Ia hanya perlu menjalankan tugasnya.'],
    {bg:'kristal'},
    [null,'Kristal melepas tangan {n}. Lutut {n} menyentuh lantai, napasnya berat.'],
    ['Mira','Apa yang kau lihat?'],
    {bg:'kristal',cap:'Semua menunggumu bicara. Kristal di belakangmu masih berdenyut pelan.',who:'mira',side:'r',obj:['crystal'],ico:['book','tablet','qmark'],choice:[
      ['Ceritakan semuanya',{mira:1,eira:1,sh:-1,fate:['c4_ingatan','Menceritakan ingatan di kristal kepada semua rekannya: Aurelian, Malzereth, dan suara yang mengendalikan sang pahlawan.']},[
        ['{n}','Aurelian, di hadapan Malzereth. Dia bilang itu pilihannya sendiri. Malzereth bilang dia dikendalikan. Lalu ada suara ketiga: Solenne.'],
        ['Eira','...Kau melihat itu dari sisi Malzereth?'],
        ['{n}','Dari tempat yang cukup dekat untuk mendengar semuanya.'],
        ['Mira','Itu bukan jawaban. Tapi itu cukup berani untuk kuanggap jawaban.']]],
      ['Sejarah kita mungkin salah',{mira:1,fate:['c4_ingatan','Hanya mengatakan bahwa sejarah yang mereka kenal mungkin bukan yang sebenarnya, tanpa menyebut apa yang dilihatnya.']},[
        ['{n}','Bahwa sejarah yang kita tahu mungkin bukan sejarah yang sebenarnya.'],
        ['Mira','Kesimpulan itu butuh berbulan-bulan untuk kucapai.'],
        ['Kael','Dan dia dapat dalam sepuluh detik. Menyebalkan.']]],
      ['Bukan apa-apa',{mira:-1,sh:1,fate:['c4_ingatan','Menyembunyikan apa yang dilihatnya dari ingatan kristal.']},[
        ['{n}','Bukan apa-apa. Hanya gelap, seperti yang kau bilang.'],
        ['Mira','...Matamu tidak melihat gelap tadi.'],
        ['{n}','Kita lanjut saja.'],
        ['Raja Iblis','Bagus. Simpan yang berharga untuk dirimu sendiri.','happy']]]
    ]},
    [null,'Kristal raksasa itu retak. Dari serpihan di kaki {n}, sosok balok kristal bangkit dengan inti putih berdenyut di dadanya.'],
    ['Raja Iblis','Ingatan itu dijaga. Berarti ada yang tidak ingin kita melihatnya.']
  ],
  pemuja:[
    {bg:'ukiran'},
    [null,'Lorong di belakang gua kristal berujung di ruang melingkar. Di lantainya terukir lingkaran sihir besar, dan lilin hitam masih menyala di tiap sudut.'],
    ['Mira','Lingkaran ini baru. Lilinnya masih menyala. Seseorang ada di sini belum lama ini.'],
    ['Kael','Kalau begitu orangnya mungkin masih di sini.'],
    [null,'Sosok-sosok berjubah hitam keluar dari balik pilar. Tudung mereka rendah, dada mereka bersulam simbol kuno yang sama dengan di gerbang.'],
    ['Eira','Pemuja. Lambang itu di jubah mereka...'],
    ['Pemuja','Sang pahlawan sudah menyiapkan panggungnya. Tugas kami hanya menjaga agar tidak ada yang mengintip ke belakang layar.'],
    ['{n}','Pahlawan siapa?'],
    ['Pemuja','Kau akan tahu pada waktunya, Darah Lama.'],
    ['Raja Iblis','Mereka tahu siapa kita. Itu bukan pertanda baik.']
  ],
  cermin:[
    {bg:'kristal'},
    [null,'Di balik ruang ritual, lorong menyempit dan dindingnya berlapis serpihan cermin. Setiap pantulan menunjukkan rombongan mereka, tapi satu pantulan selalu terlambat menoleh.'],
    ['Kael','Pantulanku barusan mengedip tanpa aku mengedip.'],
    ['Mira','Ini lorong terakhir sebelum ruang prasasti. Cermin di sini menunjukkan apa yang paling ingin kita sembunyikan.'],
    ['{n}','Pantulanku... memakai mahkota.'],
    ['Raja Iblis','Wah. Cermin yang punya selera.','happy'],
    ['{n}','Diam.'],
    [null,'Pantulan itu melangkah keluar dari kaca, siluet hitam dengan mata biru pucat dan tangan yang terjulur.'],
    ['Eira','Jangan lihat matanya!']
  ],
  prasasti:[
    {bg:'prasasti'},
    [null,'Pintu besar terbuka perlahan. Di dalamnya, ruang bundar dengan lingkaran sihir raksasa di lantai, dan prasasti setinggi menara berdiri di tengahnya.'],
    ['Mira','Ini dia. Prasasti yang namanya hanya muncul di catatan yang dirobek.'],
    ['Penjaga Prasasti','Prasasti ini hanya boleh dibaca oleh satu orang. Dan orang itu bukan kalian.'],
    ['{n}','Aku tidak minta izin dari batu.'],
    ['Penjaga Prasasti','Panggung ini disiapkan untuk satu pemeran.'],
    ['Raja Iblis','Satu pemeran? Menarik. Aku ingin tahu siapa.'],
    [null,'Lingkaran di lantai menyala. Prasasti itu bergetar, lalu dua mata teal terbuka di puncaknya.']
  ]
});
Object.assign(POST,{
  bisik:[
    {bg:'ukiran'},
    [null,'Bisikan mereda. Ukiran di dinding masih menyala, menampakkan sosok bertanduk itu.'],
    ['Mira','Catatan kuno menyebutnya Raja Iblis Malzereth. Tapi ada bagian yang hilang. Seolah seseorang sengaja menghapus sejarahnya.'],
    ['{n}','Siapa yang menulis catatan ini?'],
    ['Mira','Orang-orang yang hidup sebelum perang terakhir. Aku belum menemukan namanya. Mungkin di tempat lain di reruntuhan ini.'],
    {when:['c3_lambang','mengenali'],yes:[
      ['Eira','Lambang pasukan di hutan, wajah ini di dinding. Kau masih berutang penjelasan.'],
      ['{n}','Aku tahu. Sebentar lagi.']
    ]}
  ],
  kitab:[
    {bg:'perpus'},
    [null,'Buku itu jatuh diam. Dari halamannya yang robek, Mira memungut selembar tulisan tangan yang rapi.'],
    ['Mira','Ini catatan para penulis sebelum perang terakhir. Mereka menyebut Malzereth, tapi bukan hanya dia. Ada satu nama lain di setiap halaman yang tidak dirobek: Solenne.'],
    ['Eira','Dewa Solenne? Dewa pemberi Rahmat?'],
    ['Kael','Dewa yang didoakan semua orang, disebut di catatan tentang Raja Iblis?'],
    ['Raja Iblis','Nah. Akhirnya kita sampai ke nama itu.'],
    ['Mira','Bagian yang menjelaskan hubungan mereka sudah dirobek. Seseorang merobeknya dengan sangat rapi.']
  ],
  jasad:[
    {bg:'makam'},
    [null,'Peziarah itu rebah. Tangannya terbuka, dan di dalamnya terlipat sehelai kain bersulam lingkaran bergaris silang.'],
    ['Mira','Simbol itu muncul di semua tempat yang berhubungan dengan perang terakhir. Kupikir itu lambang penjaga. Sekarang aku tidak yakin.'],
    ['Kael','Penjaga yang menjaga siapa dari siapa?'],
    ['Mira','Itu yang ingin kuketahui.']
  ],
  kristal:[
    {bg:'kristal'},
    [null,'Golem itu runtuh menjadi serpihan. Kristal raksasa di belakangnya padam, dan ingatan di dalamnya tidak lagi bisa dibaca.'],
    ['Raja Iblis','Ingatan kita dipotong. Ada yang membuat kita percaya bahwa Aurelian bertindak sendiri.'],
    ['{n}','Dan suara yang satu lagi?'],
    ['Raja Iblis','Itu bagian yang paling tidak ingin kuketahui.']
  ],
  pemuja:[
    {bg:'ukiran'},
    [null,'Pemuja itu rebah, jubahnya terbakar dari dalam dan lenyap menjadi abu hitam. Lilin-lilin padam serentak.'],
    ['Mira','Aku ikut dengan kalian. Reruntuhan ini terhubung dengan beberapa tempat lain. Kalau ada catatan yang tersisa, kita bisa menemukannya.'],
    ['Kael','Jadi sekarang kita membawa peneliti juga?'],
    ['Mira','Aku bisa membaca tulisan kuno.'],
    ['Kael','Aku bisa memastikan kita tidak mati sebelum sampai.'],
    ['Eira','Dan aku bisa memastikan kalian berhenti berdebat.'],
    ['{n}','Bagus. Kita sudah punya pembagian tugas.'],
    ['Raja Iblis','Dan tidak ada yang bertugas memasak. Menyedihkan.','happy'],
    {when:['c4_ingatan','Menyembunyikan'],yes:[
      ['Mira','Satu syaratku: cepat atau lambat, kau ceritakan apa yang kau lihat di kristal itu.'],
      ['{n}','...Cepat atau lambat.']
    ]},
    {join:'mira'}
  ],
  cermin:[
    {bg:'kristal'},
    [null,'Cermin pecah berkeping-keping. Pecahan terakhir memantulkan pintu besar di ujung lorong, ukirannya menyala teal.'],
    ['Mira','Itu ruang prasasti. Aku belum pernah sampai sejauh ini.'],
    ['Kael','Berarti sekarang kau punya pengawal yang sungguhan.'],
    ['Mira','Aku tidak pernah bilang itu hal yang buruk.']
  ],
  prasasti:[
    {bg:'prasasti'},
    [null,'Penjaga Prasasti runtuh menjadi tumpukan batu. Cahaya di lingkaran lantai meredup, dan ukiran di lempeng utama terlihat jelas untuk pertama kalinya.'],
    [null,'Prasasti itu menggambarkan seorang pahlawan berdiri di depan lingkaran besar. Di balik tubuhnya tampak bayangan bertanduk dengan mahkota berlapis.'],
    ['Mira','Ini aneh. Sosok pahlawan dan sosok Raja Iblis digambarkan dalam satu tubuh.'],
    ['{n}','Bisa jadi itu simbol.'],
    ['Raja Iblis','Atau bukan.'],
    ['Mira','Di bawahnya ada tulisan yang sudah rusak. Aku hanya bisa membaca beberapa kata: “Raja dari segala...”'],
    ['{n}','Raja dari segala apa?'],
    ['Mira','Bagian sisanya hilang.'],
    ['Eira','Lingkaran di depan sang pahlawan sama dengan lingkaran di jubah para pemuja.'],
    ['Kael','Pahlawan yang membawa bayangan Raja Iblis di punggungnya. Kalau itu simbol, aku tidak suka artinya.'],
    [null,'Mira menggoreskan salinan prasasti ke buku catatannya, huruf demi huruf, tanpa berkedip.'],
    ['Mira','Aku akan menyalin semuanya. Kalau ada yang bisa mengisi bagian yang hilang, kita akan menemukannya.'],
    ['Raja Iblis','Pahlawan dan Raja Iblis dalam satu tubuh. ...Aku tidak suka pikiran yang baru saja muncul di kepalaku.'],
    ['{n}','Kau punya pikiran?'],
    ['Raja Iblis','Hanya satu. Dan itu mengganggu.'],
    [null,'Chapter 4 selesai. Mira menyimpan salinan prasasti. Nama Aurelian dan Solenne kini terhubung dengan simbol yang sama.']
  ]
});
MAINQ.push(
  {id:'m16',n:'Lewati Aula Berbisik',k:'stage',v:33,r:{gold:480,dia:24,batu:5}},
  {id:'m17',n:'Kalahkan Penjaga Prasasti',k:'stage',v:40,r:{gold:800,dia:50,batu:8}},
  {id:'m18',n:'Raih semua 30 bintang Wilayah 4',k:'stars4',v:30,r:{dia:70,batu:12}}
);

/* ---------- Chapter 5: Benteng Terakhir (naskah bab 9). Wilayah 5, stage 41-50. ----------
   Kelompok (MC, Eira, Kael, Mira) tiba di benteng perbatasan yang diserang makhluk dari reruntuhan. Tidak ada rekan baru.
   Pilihan: stage 41 (fate c5_komandan, jawaban kepada Komandan) dan stage 48 (fate c5_benang, setelah Mira menemukan Benang Rahmat).
   Bos: Ksatria Rahmat dari Ordo Solenne, pemburu pembawa Rahmat Kosong. Penutup: kelompok kini diburu sebagian Ordo Solenne. */
Object.assign(PRE,{
  pemecah:[
    {bg:'btgerbang'},
    [null,'Chapter 5: Benteng Terakhir.'],
    [null,'Salinan prasasti di tas Mira membawa kelompok keluar dari reruntuhan, melewati dataran berbatu, sampai ke benteng perbatasan. Panji birunya robek, asap hitam naik dari balik tembok, dan makhluk-makhluk batu bergurat teal merayap keluar dari arah reruntuhan.'],
    ['Mira','Itu penjaga-penjaga reruntuhan. Mereka tidak seharusnya bisa keluar sejauh ini.'],
    ['Eira','Mereka mengikuti kita?'],
    ['Mira','Atau kita membangunkan sesuatu yang lebih besar dari perkiraanku.'],
    [null,'Di atas parapet, prajurit kerajaan berjuang menahan serangan. Seorang pria berzirah baja dengan bekas luka di pipi turun dari tembok dan menghadang jalan kelompok.'],
    ['Komandan','Siapa kalian?'],
    ['{n}','Orang yang bisa membantu.'],
    ['Komandan','Kami tidak menerima bantuan dari orang tak dikenal.'],
    {bg:'btgerbang',cap:'Komandan menatapmu. Di belakangnya, gerbang benteng berderak diterpa hantaman.',who:'komandan',side:'r',obj:['crest'],ico:['swords','crest','qmark'],choice:[
      ['Kami tidak minta izin',{kael:1,sh:1,fate:['c5_komandan','Menolak menunggu izin Komandan dan langsung maju membantu benteng.']},[
        ['{n}','Kami tidak minta izin. Kami hanya tidak mau menonton kalian mati.'],
        ['Komandan','Berani sekali bicara begitu di bawah serangan.'],
        ['Kael','Dia memang begitu. Biasakan saja.']]],
      ['Kami tidak minta imbalan',{eira:1,fate:['c5_komandan','Menawarkan bantuan tanpa imbalan kepada Komandan.']},[
        ['{n}','Kami tidak menuntut apa pun. Hanya izin berdiri di sisi tembok.'],
        ['Eira','Kami cuma ingin membantu, Komandan. Itu saja.'],
        ['Komandan','Kata-kata manis tidak menahan gerbang.']]],
      ['Biarkan tindakanku yang menjawab',{mira:1,fate:['c5_komandan','Menjawab keraguan Komandan dengan janji untuk membuktikannya lewat tindakan.']},[
        ['{n}','Kalau begitu biarkan tindakanku yang menjawab.'],
        ['Komandan','Bukti? Di tengah serangan?'],
        ['Mira','Tidak ada waktu yang lebih jujur untuk membuktikan sesuatu.']]]
    ]},
    ['Kael','Kalau begitu, nikmati saja serangannya.'],
    ['Eira','Kael!'],
    [null,'Dentum keras mengguncang gerbang. Daun gerbang retak, dan seekor pendobrak batu bertanduk menyeruduk masuk.'],
    ['Raja Iblis','Perdebatan yang indah. Sayang gerbangnya tidak ikut mendengarkan.','happy'],
    [null,'Gerbang benteng mulai runtuh. {n} dan kelompoknya maju membantu para prajurit.']
  ],
  perayap:[
    {bg:'bttembok'},
    [null,'Pendobrak gerbang jatuh, tetapi serangan belum selesai. Di sepanjang tembok utara, makhluk berkaki banyak merayap naik, cakarnya mencengkeram celah batu.'],
    ['Eira','Mereka memanjat! Prajurit di atas sana tidak melihatnya!'],
    ['Kael','Aku naik duluan. Kalian jaga bawah.'],
    ['Komandan','Kau! Panah di dinding utara habis. Ada persediaan di menara jaga.'],
    ['Kael','Kau baru saja memberiku perintah?'],
    ['Komandan','Ya. Kau keberatan?'],
    ['Kael','...Tidak. Hanya belum terbiasa.']
  ],
  penombak:[
    {bg:'bttembok'},
    [null,'Menara jaga di sudut tembok dikuasai patung-patung prajurit batu bertombak. Mata mereka menyala teal, bergerak serempak seperti satu pikiran.'],
    ['Mira','Ukirannya sama dengan di reruntuhan. Lingkaran dengan garis silang.'],
    ['{n}','Seseorang mengirim mereka ke sini.'],
    ['Raja Iblis','Atau sesuatu yang sangat ingin kau berhenti di tempat ini.'],
    ['Eira','Lebih baik jangan berhenti. Mereka sudah menombak ke arah kita!']
  ],
  elang:[
    {bg:'btbarak'},
    [null,'Atap barak berguncang. Dari balik cerobong asap, makhluk bersayap batu menukik, cakarnya merobek genting merah.'],
    ['Komandan','Prajuritku masih di dalam barak! Jangan sampai atapnya runtuh!'],
    ['Eira','Aku urus yang terbang. Kau urus yang di bawah.'],
    ['{n}','Aku tidak biasa dikasih perintah.'],
    ['Eira','Biasakan saja.'],
    ['Raja Iblis','Dua orang bossy di satu kelompok. Menyenangkan melihatnya.','happy']
  ],
  pelontar:[
    {bg:'bthalaman'},
    [null,'Halaman latihan sudah berubah jadi medan perang. Golem retak dengan lengan sebesar balok melontarkan bongkahan batu ke arah barak dan gudang.'],
    ['Komandan','Pelontar itu menyerang dari dalam benteng! Bagaimana bisa mereka masuk sejauh ini?'],
    ['Mira','Mereka tidak masuk lewat gerbang. Mereka muncul dari bawah tanah.'],
    ['Kael','Jadi ada jalan dari reruntuhan sampai ke jantung benteng?'],
    ['Mira','Lebih tepatnya, ada sesuatu yang menghubungkan keduanya.']
  ],
  anjingbatu:[
    {bg:'bthalaman'},
    [null,'Gudang senjata menyala teal dari celah pintu. Dari dalamnya terdengar geraman dan benturan logam.'],
    ['Eira','Aku dengar sesuatu yang bukan prajurit.'],
    [null,'Pintu gudang terpental. Sekawanan anjing batu bergigi retak melompat keluar, cakarnya meninggalkan goresan di tanah.'],
    ['Kael','Mereka berburu dalam kelompok. Aku kenal cara bergerak seperti itu.'],
    ['{n}','Kau berburu dengan cara yang sama?'],
    ['Kael','Aku tidak pernah secerewet itu.']
  ],
  apiroh:[
    {bg:'btkomando'},
    [null,'Ruang komando di tengah benteng hampir hancur. Meja peta terbalik, panji robek, dan di tengah ruangan melayang roh api teal di dalam helm ksatria yang kosong.'],
    ['Komandan','Itu... helm kapten pertamaku. Dia gugur sepuluh tahun lalu.'],
    ['Mira','Roh penjaga. Sisa penghuni lama yang menolak padam. Biasanya mereka tenang.'],
    ['Komandan','Biasanya. Tapi malam ini ada yang membangunkan semuanya.'],
    ['{n}','Siapa yang membangunkan mereka?'],
    ['Raja Iblis','Pertanyaan itu pasti dijawab sebentar lagi. Atau setelah kita memadamkan ini.']
  ],
  boneka:[
    {bg:'btkomando'},
    [null,'Di ruang catatan di belakang ruang komando, rak-rak berisi gulungan perintah berserakan. Boneka kayu setinggi manusia berdiri di antaranya, benang-benang cahaya keemasan tergantung dari langit-langit yang tidak ada.'],
    ['Mira','Benang. Benang cahaya. Aku pernah membaca tentang ini di catatan yang dirobek.'],
    ['Kael','Itu boneka. Siapa yang menggerakkan boneka sebesar itu?'],
    ['Mira','Bukan siapa. Apa.'],
    [null,'Boneka itu menoleh. Benang di punggungnya menegang, dan tangannya terangkat seperti ditarik dari atas.']
  ],
  pengikut:[
    {bg:'btgerbang'},
    [null,'Pertempuran mereda. Kelompok bersiap meninggalkan benteng lewat gerbang selatan ketika sekelompok orang berjubah putih berbaris keluar dari kabut, gada bercahaya di tangan mereka.'],
    ['Mira','Jubah putih dengan sulaman emas. Itu pengikut Ordo Solenne.'],
    ['Eira','Mereka datang membantu benteng?'],
    ['Pengikut','Kami datang menjemput yang terhubung tanpa benang.'],
    ['{n}','Tanpa benang?'],
    ['Raja Iblis','Dia membicarakanmu, Yang Mulia. Dan kurasa dia tidak sendiri.']
  ],
  ksatria:[
    {bg:'btlapangan'},
    [null,'Sebelum kelompok meninggalkan benteng, lonceng berbunyi tiga kali. Prajurit yang tersisa mundur ke tepi lapangan. Seorang ksatria berzirah putih dan emas berjalan di tengah barisan Ordo, pedang besarnya menyeret garis cahaya di tanah.'],
    ['Ksatria','Atas nama Ordo Solenne, serahkan orang yang membawa Rahmat Kosong.'],
    ['{n}','Kalau aku menolak?'],
    ['Ksatria','Kalau begitu, kami akan mengambilnya.'],
    ['Eira','Dia bahkan belum melakukan apa pun!'],
    ['Ksatria','Keberadaan tanpa Rahmat adalah penyimpangan.'],
    ['Komandan','Kalian membawa orang yang menyelamatkan bentengku. Aku tidak akan menyerahkannya.'],
    ['Ksatria','Komandan, surat perintah ini bertanda kuil. Jangan membuat bentengmu jadi musuh Ordo.'],
    ['{n}','Kalau begitu, datang dan ambil sendiri.'],
    ['Raja Iblis','Dan akhirnya mereka menyebut alasannya. Bagus. Aku suka musuh yang jujur.']
  ]
});
Object.assign(POST,{
  pemecah:[
    {bg:'btgerbang'},
    [null,'Pendobrak gerbang runtuh menjadi tumpukan batu bergurat teal yang meredup. Daun gerbang yang retak bertahan, hanya sedikit tergores.'],
    {when:['c5_komandan','Menolak'],yes:[
      ['Komandan','Kau tidak menunggu izinku. ...Lain kali, setidaknya beri aba-aba.'],
      ['{n}','Lain kali, jawab lebih cepat.']
    ]},
    {when:['c5_komandan','tanpa imbalan'],yes:[
      ['Komandan','Tanpa imbalan. Aku sudah lama tidak mendengar kata itu dari orang asing.'],
      ['Eira','Kami memang tidak meminta apa-apa.']
    ]},
    {when:['c5_komandan','tindakan'],yes:[
      ['Komandan','Kau bilang tindakanmu yang menjawab. Baiklah, jawabanmu baru separuh. Lanjutkan.'],
      ['Mira','Kami bahkan belum selesai.']
    ]}
  ],
  anjingbatu:[
    {bg:'bthalaman'},
    [null,'Anjing batu terakhir tumbang. Di halaman, para prajurit yang tersisa berdiri tegak, napas terengah, menatap kelompok itu dengan pandangan yang berbeda dari sebelumnya.'],
    ['Komandan','Kalian menyelamatkan benteng ini. Aku berutang pada kalian.'],
    ['{n}','Kalau begitu, beri tahu siapa yang memerintahkan pengiriman monster ke wilayah ini.'],
    ['Komandan','Aku tidak tahu. Tapi perintah penyerangan yang kami terima memakai lambang kuil.'],
    ['Mira','Kuil Solenne?'],
    ['Komandan','Ya.'],
    ['Raja Iblis','Sepertinya dewa kita tidak sesuci yang mereka ceritakan.'],
    ['Kael','Dewa kita? Kau bicara seolah-olah kau pernah berdoa kepadanya.'],
    ['Raja Iblis','Pernah. Lama sekali. Dan jawabannya selalu sama: diam.']
  ],
  boneka:[
    {bg:'btkomando'},
    [null,'Boneka kayu itu jatuh. Benang-benang cahayanya putus satu per satu, lalu padam seperti debu yang tertiup angin.'],
    ['Mira','Aku menemukan catatan pada perlengkapan para prajurit. Ada simbol yang sama dengan ukiran reruntuhan.'],
    ['{n}','Simbol yang mengarah ke langit?'],
    ['Mira','Benar. Sepertinya setiap orang yang menerima Rahmat terhubung dengan sumber yang sama.'],
    ['Kael','Jadi kekuatan mereka bukan sepenuhnya milik sendiri?'],
    ['Mira','Belum bisa kupastikan. Tapi ada sesuatu yang mengalir masuk dan keluar dari tubuh mereka.'],
    ['Eira','Kalau begitu, siapa yang mengendalikan aliran itu?'],
    ['Raja Iblis','Kau sudah tahu jawabannya.'],
    ['{n}','Solenne.'],
    {bg:'btkomando',cap:'Mira menunjukkan gulungan dengan benang emas yang ditarik ke arah langit. Semua menoleh padamu.',who:'mira',side:'r',obj:['sigil'],ico:['crest','crown','qmark'],choice:[
      ['Berarti aku justru bebas',{mira:1,sh:-1,fate:['c5_benang','Menyimpulkan bahwa Rahmat Kosong berarti dirinya tidak terikat benang Solenne.']},[
        ['{n}','Kalau semua orang tersambung ke benang itu, berarti aku satu-satunya yang tidak.'],
        ['Mira','...Dan itu mungkin alasan Ordo memburumu. Kau tidak bisa ditarik.'],
        ['Eira','Atau tidak bisa dikendalikan.']]],
      ['Aku ingin tahu ujungnya',{mira:1,eira:1,fate:['c5_benang','Ingin menelusuri ke mana benang Rahmat itu berujung.']},[
        ['{n}','Aku ingin tahu ke mana benang itu berujung.'],
        ['Mira','Aku juga. Dan itu tidak akan tenang.'],
        ['Eira','Kita ikuti saja. Bersama.']]],
      ['Siapa pun yang memegangnya, kupotong',{kael:1,sh:1,fate:['c5_benang','Bersumpah akan memotong benang Rahmat dari siapa pun yang memegangnya.']},[
        ['{n}','Siapa pun yang memegang benang itu, aku potong.'],
        ['Kael','Itu baru rencana yang aku bisa ikuti.'],
        ['Raja Iblis','Akhirnya. Seseorang bicara bahasaku.','happy']]]
    ]},
    ['Raja Iblis','Satu hal yang pasti: benang sebanyak itu tidak mungkin dipegang satu tangan. Atau satu dewa saja.']
  ],
  ksatria:[
    {bg:'btlapangan'},
    [null,'Ksatria Rahmat berlutut, pedang besarnya menancap di tanah. Cahaya emas di zirahnya meredup, dan benang-benang tipis di punggungnya putus satu demi satu.'],
    ['Ksatria','Tidak... mungkin. Benangku... tidak bisa ditarik kembali.'],
    ['Eira','Dia... tidak apa-apa?'],
    ['Mira','Benangnya terputus. Rahmat di tubuhnya ikut hilang.'],
    ['Ksatria','Kalian tidak mengerti. Tanpa benang, kami tidak punya apa-apa.'],
    ['{n}','Kalian punya diri sendiri.'],
    ['Ksatria','Itu... bukan apa-apa.'],
    {when:['c5_benang','bebas'],yes:[
      ['Ksatria','Kau yang tidak punya benang. Kau yang tidak bisa ditarik. Mereka akan menganggapmu ancaman, bukan manusia.'],
      ['{n}','Mereka sudah menganggapku begitu sejak aku lahir.']
    ]},
    {when:['c5_benang','ujungnya'],yes:[
      ['Mira','Katakan, ke mana benang itu berujung?'],
      ['Ksatria','Langit. Hanya itu yang kutahu. Dan di sana... ada seseorang yang tersenyum.']
    ]},
    {when:['c5_benang','potong'],yes:[
      ['Kael','Dia bilang ada yang memegang ujungnya. Berarti kita punya sasaran.'],
      ['Ksatria','Memotongnya tidak akan semudah mematahkan pedangku.']
    ]},
    [null,'Ordo menarik mundur sisa pasukannya, membawa ksatria mereka yang goyah. Komandan menutup gerbang selatan dan menatap kelompok itu dengan pandangan yang lebih berat dari sebelumnya.'],
    ['Komandan','Kalian aman di sini malam ini. Tapi besok, kabar ini akan sampai ke setiap benteng dan kota di perbatasan.'],
    ['Eira','Kita sudah diburu, bukan?'],
    ['Raja Iblis','Resmi. Kau sekarang punya pemburu pertama, Yang Mulia.','happy'],
    [null,'Chapter 5 selesai. Kelompok kini diburu sebagian Ordo Solenne. Kabar tentang pembawa Rahmat Kosong mulai menyebar.']
  ]
});
MAINQ.push(
  {id:'m19',n:'Lewati Ruang Komando',k:'stage',v:47,r:{gold:560,dia:30,batu:6}},
  {id:'m20',n:'Kalahkan Ksatria Rahmat',k:'stage',v:50,r:{gold:900,dia:60,batu:10}},
  {id:'m21',n:'Raih semua 30 bintang Wilayah 5',k:'stars5',v:30,r:{dia:80,batu:14}}
);
