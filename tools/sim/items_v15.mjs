// Template item. stat: hp, atk (tambah damage tiap kartu serang), blk (tambah blok tiap kartu bertahan). up = tambahan per level penguatan.
// card = kartu khusus yang otomatis masuk dek saat item (senjata) dipakai. en = energi tambahan tiap giliran, lim = batas kartu per giliran sebagai harganya (hanya cincin Legend ke atas).
export const SLOTS=[['helm','Helm'],['zirah','Zirah'],['celana','Celana'],['sepatu','Sepatu'],['sabuk','Sabuk'],['pedang','Pedang'],['panah','Busur'],['tongkat','Tongkat Sihir'],['cincin','Cincin'],['sarung','Sarung Tangan']];
export const SIC={helm:'helm',zirah:'zirah',celana:'celana',sepatu:'sepatu',sabuk:'sabuk',pedang:'pedang',panah:'busur',tongkat:'tongkat',cincin:'cincin',sarung:'sarung'};
export const RAR=[['Common','#a79bb3'],['Basic','#6fa56f'],['Rare','#6a7ae0'],['Epic','#b86fe0'],['Legend','#e0b84a'],['Mythic','#e05a5a'],['Immortal','#ff9be8']];
export const MAXLV=5;
export const gid=(s,t)=>`g_${s}_${t}`;
export const TPL={
  pedang_tumpul:{n:'Pedang Tumpul Pengasingan',slot:'pedang',ic:'pedang',r:0,atk:1,up:{atk:1}},
  belati_goblin:{n:'Belati Goblin',slot:'pedang',ic:'belati',r:1,atk:2,up:{atk:1},card:'colong'},
  tongkat_jamur:{n:'Tongkat Jamur',slot:'tongkat',ic:'tongkat',r:1,atk:2,hp:3,up:{atk:1},card:'spora'},
  bilah_makam:{n:'Bilah Makam Tua',slot:'pedang',ic:'pedang',r:2,atk:4,up:{atk:1},card:'tebas_makam'},
  kapak_golem:{n:'Bilah Gerbang Batu',slot:'pedang',ic:'pedang',r:3,atk:6,up:{atk:2},card:'hantam'},
  topi_kulit:{n:'Topi Kulit Tikus',slot:'helm',ic:'helm',r:0,hp:6,up:{hp:2}},
  helm_karat:{n:'Helm Besi Karat',slot:'helm',ic:'helm',r:1,hp:10,up:{hp:3}},
  jubah_lusuh:{n:'Jubah Bangsawan Lusuh',slot:'zirah',ic:'jubah',r:0,hp:4,blk:1,up:{hp:2}},
  zirah_penjaga:{n:'Zirah Penjaga Gua',slot:'zirah',ic:'zirah',r:2,hp:10,blk:2,up:{hp:2,blk:1}},
  zirah_pemburu:{n:'Zirah Pemburu',slot:'zirah',ic:'zirah',r:2,hp:14,blk:3,up:{hp:3}},
  cincin_aldervane:{n:'Cincin Keluarga Aldervane',slot:'cincin',ic:'cincin',r:0,hp:5,up:{hp:2}},
  cincin_laba:{n:'Cincin Benang Laba-laba',slot:'cincin',ic:'cincin',r:1,atk:2,blk:1,up:{atk:1}}
};
// Item otomatis: 10 slot x 7 tier (Common..Immortal). Senjata (pedang/busur/tongkat) tier Rare ke atas membawa kartu khusus unik.
const B={helm:{hp:6},zirah:{hp:8,blk:1},celana:{hp:5,blk:1},sepatu:{hp:4},sabuk:{hp:5},pedang:{atk:1},panah:{atk:1,hp:2},tongkat:{atk:1,hp:3},cincin:{atk:1,hp:2},sarung:{atk:1,blk:1}};
const HM=[1,1.6,2.4,3.4,4.8,6.5,9],AM=[1,1.5,2,3,4,5,6.5];
const NOUN={helm:'Helm',zirah:'Zirah',celana:'Celana',sepatu:'Sepatu',sabuk:'Sabuk',pedang:'Pedang',panah:'Busur',tongkat:'Tongkat',cincin:'Cincin',sarung:'Sarung Tangan'};
const ADJ=['Usang','Besi','Perak','Naga','Cahaya','Langit','Keabadian'];
SLOTS.forEach(([s])=>RAR.forEach((_,t)=>{
  const b=B[s],o={n:`${NOUN[s]} ${ADJ[t]}`,slot:s,ic:SIC[s],r:t,up:{}};
  for(const k in b){const v=Math.max(1,Math.round(b[k]*(k==='hp'?HM[t]:AM[t])));o[k]=v;o.up[k]=Math.max(1,Math.round(v*.2))}
  if(['pedang','panah','tongkat'].includes(s)&&t>=2)o.card=`sp_${s}_${t}`;
  if(s==='cincin'&&t>=4){o.en=1;o.lim=[3,4,5][t-4]}   // v0.9w: Legend ke atas: +1 energi, tapi maksimal lim kartu per giliran (Legend 3, Mythic 4, Immortal 5)
  TPL[gid(s,t)]=o;
}));
// v1.5 statistik tambahan (RPG). Nilai dasar tier Common, dikali AM[tier] lalu dibulatkan 1 desimal; tiap level penguatan +25% nilai dasar (minimal 0,1).
// crit = peluang kritis (%), cdm = tambahan damage kritis (%, dasar 150%), dmg = bonus damage tiap serangan, pres/fres = tahan racun/api (kurangi damage status tiap giliran),
// dr = bonus defense (% damage yang diterima berkurang, maks 50%), eva = peluang menghindar serangan musuh (%, maks 40%), reg = pemulihan HP tiap giliran.
export const SEC={crit:['Peluang Kritis','%'],cdm:['Damage Kritis','%'],dmg:['Bonus Damage',''],pres:['Tahan Racun',''],fres:['Tahan Api',''],dr:['Bonus Defense','%'],eva:['Elak','%'],reg:['Pulih HP/giliran','']};
export const SK=Object.keys(SEC);
const SB={helm:{crit:.2,fres:.2},zirah:{dr:.2,pres:.2,fres:.2},celana:{eva:.2,dr:.1},sepatu:{eva:.2,reg:.1},sabuk:{reg:.2,pres:.2},pedang:{crit:.3,dmg:.2},panah:{crit:.3,dmg:.2},tongkat:{crit:.2,dmg:.3,fres:.2},cincin:{crit:.2,dmg:.2,cdm:.5},sarung:{dmg:.2,cdm:.5,crit:.1}};
const r1=v=>Math.round(v*10)/10;
SLOTS.forEach(([s])=>RAR.forEach((_,t)=>{const o=TPL[gid(s,t)];for(const k in SB[s]){const v=Math.max(.1,r1(SB[s][k]*AM[t]));o[k]=v;o.up[k]=Math.max(.1,r1(v*.25))}}));
export const START_ITEMS=['pedang_tumpul','jubah_lusuh','cincin_aldervane'];
