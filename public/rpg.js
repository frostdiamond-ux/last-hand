// v1.6 Sistem atribut dan statistik tempur. Dipakai game (items.js, game.js) dan simulator keseimbangan (tools/sim).
// Atribut dibeli dengan Poin Stat dan juga datang dari perlengkapan. Tiap poin atribut memberi efek tetap (FX) ke statistik turunan.
// Kartu punya jenis damage: FISIK (kartu serang) atau SIHIR (kartu sihir, gelap, terang). Fisik memakai Serangan Fisik dan DEF Fisik,
// Sihir memakai Serangan Sihir dan DEF Sihir. Aturan yang sama berlaku untuk musuh (lihat pd, md di FOES, m:1 di aksi musuh).
export const AT=[
  {id:'str',n:'STR',full:'Kekuatan',d:'Serangan Fisik +1, Bonus Blok +0,4'},
  {id:'int',n:'INT',full:'Kecerdasan',d:'Serangan Sihir +1, DEF Sihir +0,8%'},
  {id:'vit',n:'VIT',full:'Vitalitas',d:'HP maks +6, DEF Fisik +0,8%'},
  {id:'agi',n:'AGI',full:'Kelincahan',d:'Elak +0,5%, Pulih HP +0,1 tiap giliran'},
  {id:'dex',n:'DEX',full:'Ketangkasan',d:'Peluang Kritis +0,6%, Damage Kritis +1,5%'}
];
export const FX={str:{patk:1,blk:.4},int:{matk:1,mdef:.8},vit:{hp:6,pdef:.8},agi:{eva:.5,reg:.1},dex:{crit:.6,cdm:1.5}};
// batas statistik persen (keseimbangan: tidak ada yang bisa membuat pemain kebal atau selalu kritis)
export const CAP={pdef:60,mdef:60,eva:40,crit:75,pen:60,lif:25};
export const isMagic=c=>!!c&&(c.t==='sihir'||c.t==='gelap'||c.t==='terang');
export const ATTR_MAX=10;      // level maksimum tiap atribut yang dibeli dengan Poin Stat
export const BASE_HP=40,HP_PER_LV=4;
// total statistik turunan dari atribut total (investasi + perlengkapan) dan bonus langsung perlengkapan
export function derive(attr,gear,lv){
  const s={hp:BASE_HP+HP_PER_LV*(lv-1),patk:0,matk:0,pdef:0,mdef:0,blk:0,crit:0,cdm:0,eva:0,pen:0,lif:0,reg:0,pres:0,fres:0};
  for(const a in FX)for(const k in FX[a])s[k]+=FX[a][k]*(attr[a]||0);
  for(const k in s)s[k]+=gear[k]||0;
  for(const k in CAP)s[k]=Math.min(CAP[k],s[k]);
  return s;
}
// pengali damage setelah DEF. def dalam % (boleh negatif = kelemahan), pen = Tembus penyerang (% DEF musuh yang diabaikan, hanya untuk DEF positif)
export const defMul=(def,pen=0)=>{const d=def>0?def*(1-Math.min(CAP.pen,pen)/100):def;return 1-Math.max(-50,Math.min(CAP.pdef,d))/100};

/* ===== v2.0: perk atribut =====
   Atribut TOTAL (Poin Stat + perlengkapan) yang melewati ambang membuka perk. Dua perk pertama aktif otomatis.
   Perk ketiga (sp) adalah perk Spesialis (ambang 18). Sejak v2.7.6 aktif untuk tiap atribut yang mencapai ambang (SP_EXCL=true mengembalikan aturan lama: hanya atribut tertinggi). Perk "Seimbang" sebaliknya: aktif bila kelima atribut tinggi dan hampir sama.
   Kunci stat (pen, matk, hp, eva, reg, crit, cdm) masuk ke statistik, kunci lain adalah efek battle (EFD di items.js). */
export const PERK_AT=[6,12,18];
export const SP_EXCL=false;   // v2.7.6: true = perk Spesialis (bintang) hanya untuk atribut tertinggi. Kini semua atribut yang mencapai ambang 18 mendapat perk-nya.
export const PERKS={
  str:[{ef:{pf:10}},{ef:{buka:20}},{ef:{pf:15},st:{pen:10},sp:1}],
  int:[{ef:{pm:10}},{ef:{napas:1}},{ef:{pm:15},st:{matk:3},sp:1}],
  vit:[{ef:{tiap:3}},{ef:{balas:4}},{ef:{tekad:25},st:{hp:15},sp:1}],
  agi:[{st:{eva:4}},{ef:{tarik:1}},{st:{eva:6,reg:1},sp:1}],
  dex:[{st:{crit:5}},{ef:{buru:20}},{st:{crit:8,cdm:25},sp:1}]
};
export const BAL={min:8,gap:4,b:{st:{hp:20,pdef:4,mdef:4},ef:{pf:5,pm:5}}};
const AK=['str','int','vit','agi','dex'];
/* attr = atribut total. Mengembalikan {st,ef,list}. list dipakai tampilan: tiap perk dengan status aktif dan alasan belum aktif. */
export function perkOf(attr){
  const st={},ef={},list=[],v=AK.map(k=>attr[k]||0),hi=Math.max(...v),lo=Math.min(...v);
  const put=(o)=>{for(const k in (o.st||{}))st[k]=(st[k]||0)+o.st[k];for(const k in (o.ef||{}))ef[k]=k==='tekad'?Math.max(ef[k]||0,o.ef[k]):(ef[k]||0)+o.ef[k]};
  for(const a of AK){const x=attr[a]||0,others=AK.filter(k=>k!==a).map(k=>attr[k]||0);
    PERKS[a].forEach((p,i)=>{const need=PERK_AT[i];let on=x>=need,why='';
      if(!on)why=`butuh ${need}`;
      else if(SP_EXCL&&p.sp&&!others.every(o=>x>o)){on=false;why='harus atribut tertinggi'}
      if(on)put(p);list.push({a,i,need,on,why,p})})}
  const bal=lo>=BAL.min&&hi-lo<=BAL.gap;if(bal)put(BAL.b);
  return {st,ef,list,bal,balWhy:bal?'':(lo<BAL.min?`semua atribut min ${BAL.min}`:`selisih tertinggi-terendah maks ${BAL.gap}`)}}
