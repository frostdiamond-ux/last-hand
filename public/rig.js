/* Rig tubuh karakter manusia (v0.9, percobaan).
   Sprite tetap satu gambar utuh. Gambar itu dipasang pada jaring (mesh) 40x56 di WebGL2, lalu titik-titiknya digeser tiap frame:
   - rambut (poni samping, ahoge) dan jenggot mengayun dengan jeda
   - jubah dan lengan seperti bandul: tertinggal saat karakter bergerak, lalu berayun balik
   - ujung jubah/rok berombak
   - kaki melangkah / menekuk saat karakter berpindah atau melompat
   Gerakan diambil dari posisi sprite di layar tiap frame (jadi lunge, hop, terpental, ikut semua tanpa kode tambahan),
   ditambah dorongan dari aksi (kick): tebas, rapal, bertahan, kena pukul, dll.
   Satu konteks WebGL dipakai bersama, hasilnya disalin ke canvas kecil tiap sprite.
   Kalau WebGL2 tidak ada, gambar gagal dimuat ke tekstur, atau konteks hilang: otomatis kembali ke gambar biasa. */
import {limbKick,BODY} from './limbs.js';
import {FACE} from './faces.js';
import {lvl,onGfx} from './gfx.js';

const W=800,H=1120,NX=40,NY=56,GW=640,GH=896;
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dz=v=>Math.abs(v)<.04?0:v-Math.sign(v)*.04;

/* cape = punya lapisan jubah (assets/chars/<k>_cape.png) yang dipasang di atas lengan penahan senjata, jadi lengan tampak keluar dari bawah jubah.
   bare = sprite tanpa lengan bawaan (assets/chars/<bare>.png), dipakai selama memegang senjata. ay = tinggi bahu tempat lengan menempel.
   idle = PNG-nya tanpa lengan; lengan idle digambar rig (ia = [bahu x, bahu y, tangan x, tangan y] dalam piksel sprite 800x1120, iaR = sisi kanan bila beda; hands = hanya telapak, lengan kain tetap di PNG; hk/ak = skala telapak/lengan).
   cs = pengali gerak napas jubah saat diam (default 1).
   eq = perlengkapan bawaan (tombak, perisai) yang dipisah dari PNG badan: gambar props/<k>.png dipasang di telapak tangan sisi sd, ox/oy = sudut kiri-atas gambar di sprite 800x1120, gx/gy = titik genggam di gambar, rot = pengali miring mengikuti lengan.
   stf = tongkat masih menyatu dengan PNG (ikut jaring lengan); gerak lengannya diperkuat saat bicara.
   core = setengah lebar badan (di luar itu dianggap jubah/lengan), legs = kaki terlihat, ahoge/beard/tail = bagian khusus */
const CFG={
  mc_m:{cs:2.4,core:100,legs:1,ahoge:1,sh:115,ay:385,cape:1,sl:'#f2eefa',sk:'#fcd9bf'},lucien:{cs:2.4,core:100,legs:1,ahoge:1,sh:115,ay:385,cape:1,sl:'#f2eefa',sk:'#fcd9bf'},
  mc_m2:{core:100,legs:1,ahoge:1,sh:100,ay:340,idle:1,ia:[100,340,110,668],sl:'#705c46',sk:'#fcd9bf'},mc_f2:{core:90,legs:1,sh:105,ay:395,idle:1,ia:[105,395,150,668],sl:'#e0d0b4',sk:'#fcd9bf'},
  mc_f:{core:90,legs:1,sh:105,ay:395,idle:1,ia:[105,395,150,668],sl:'#f2eefa',sk:'#fcd9bf'},aurelian:{cs:2.2,core:130,legs:1,sh:105,ay:450,idle:1,ia:[105,450,108,645],hk:.75,sl:'#27338a',sk:'#fcd9bf'},
  dorian:{cs:2.2,core:120,legs:1,sh:135,ay:400,idle:1,ia:[135,400,120,630],iaR:[135,400,160,642],hk:.75,sl:'#1b2056',sk:'#fcd9bf'},malzereth:{cs:2.2,core:110,sh:135,sl:'#7a1620',sk:'#b9a9b8'},
  seraphine:{cs:1.5,core:85,tail:1,sh:95,ay:445,idle:1,ia:[95,445,108,743],hk:.72,sl:'#ece9f8',sk:'#fcd9bf'},pendeta:{cs:2,stf:1,core:100,beard:1,tail:1,sh:115,idle:1,hands:1,ia:[0,0,171,760],hk:.62,sl:'#ebe7f7',sk:'#fcd9bf'},
  rajaiblis:{cs:2,core:110,tail:1,sh:125,sl:'#2a1a40',sk:'#8a62b0'},gurusihir:{cs:2,stf:1,core:100,beard:1,tail:1,sh:115,sl:'#7656c2',sk:'#e7d4bd'},
  pengawal:{cs:1.6,core:115,legs:1,sh:138,ay:400,idle:1,ia:[138,400,160,612],iaR:[138,400,183,600],hk:.85,sl:'#aab4c8',sk:'#6a7388',
    eq:[{k:'shield_g',sd:-1,ox:132,oy:504,w:168,h:270,gx:108,gy:106,z:6,rot:-.5},{k:'spear',sd:1,ox:550,oy:17,w:67,h:1074,gx:33,gy:583,z:4,rot:1}]},penjaga:{core:115,legs:1,sh:105,ay:485,idle:1,ia:[105,485,107,652],hk:.75,sl:'#8e97b8',sk:'#8e97b8'},
  /* v2.7.1: bos Penjaga Hutan (stage 30). PNG tanpa lengan dan tombak; tombak cabang (rspear) digenggam tangan kiri layar (menghadap Pemain) dan ikut gerak lengan. */
  rimba:{cs:.35,core:270,sh:228,ay:560,idle:1,ia:[228,560,270,770],iaR:[228,560,235,878],hk:1.05,sl:'#6a4a2e',sk:'#7a8a7a',
    eq:[{k:'rspear',sd:-1,ox:0,oy:0,w:140,h:970,gx:70,gy:640,z:4,rot:1}]},
  /* v2.3.1: tokoh Chapter 2 dan 3. PNG tanpa lengan (tools/gen_ch2.py eira, tools/gen_ch3.py kael), lengan digambar rig. Busur Kael = prop terpisah di tangan kanan. */
  eira:{cs:1.8,core:100,legs:1,sh:110,ay:414,idle:1,ia:[110,414,110,680],hk:.78,sl:'#e4d3a6',sk:'#fcd9bf'},
  mira:{cs:1.7,core:100,legs:1,sh:110,ay:414,idle:1,ia:[110,414,110,680],hk:.78,sl:'#5a3f7a',sk:'#f6d6bd'},   // v2.7: Chapter 4 (tools/gen_ch4.py mira, tanpa lengan)
  kael:{cs:1.6,core:105,legs:1,sh:112,ay:416,idle:1,ia:[112,416,112,684],hk:.8,sl:'#4f6a3a',sk:'#e9b98f',
    eq:[{k:'kael_bow',sd:1,ox:0,oy:0,w:100,h:700,gx:82,gy:350,z:2,rot:.5}]}
};

const VS=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_uv;
uniform vec2 u_size;
uniform float u_cx,u_core,u_t,u_wave;
uniform vec2 u_cape,u_hair,u_arm,u_leg;
uniform vec4 u_cfg;
out vec2 v_uv;
float ss(float a,float b,float x){return smoothstep(a,b,x);}
void main(){
  vec2 p=a_uv*u_size;
  float dx=p.x-u_cx,ax=abs(dx),sd=dx<0.?-1.:1.;
  vec2 d=vec2(0.);
  float wx=ss(u_core,u_core+110.,ax);
  float wy=ss(315.,420.,p.y);
  float wb=1.-ss(980.,1060.,p.y);
  float L=max(p.y-335.,0.);
  float phi=dx<0.?u_arm.x:u_arm.y;
  /* jubah + lengan: bandul dari bahu */
  d.x+=(u_cape.x*L/600.+sd*phi*.45*min(L,320.))*wx*wy*wb;
  d.y+=u_cape.y*(L/600.)*(L/600.)*wx*wy*wb;
  d.x+=sin(p.y*.012+u_t*2.3+sd*1.6)*u_wave*ss(480.,950.,p.y)*wx*wb;
  /* poni samping */
  float wh=ss(95.,135.,ax)*ss(150.,210.,p.y)*(1.-ss(320.,380.,p.y));
  d+=u_hair*clamp((p.y-150.)/200.,0.,1.)*wh;
  /* ahoge */
  d+=u_hair*1.1*u_cfg.x*(1.-ss(8.,80.,p.y))*(1.-ss(50.,85.,ax));
  /* jenggot */
  d+=u_hair*.9*u_cfg.y*exp(-dx*dx/6050.)*ss(300.,430.,p.y)*(1.-ss(520.,720.,p.y));
  /* ujung jubah panjang / ekor */
  d.x+=sin(p.y*.014-u_t*2.6+dx*.012)*u_wave*.8*u_cfg.z*ss(760.,1000.,p.y)*wb;
  /* kaki */
  d.y-=(dx<0.?u_leg.x:u_leg.y)*u_cfg.w*ss(860.,1060.,p.y)*(1.-ss(u_core*.9,u_core*1.6,ax));
  vec2 q=p+d;
  gl_Position=vec4(q.x/u_size.x*2.-1.,1.-q.y/u_size.y*2.,0.,1.);
  v_uv=a_uv;
}`;
const FS=`#version 300 es
precision mediump float;
uniform sampler2D u_tex;
in vec2 v_uv;
out vec4 o;
void main(){o=texture(u_tex,v_uv);}`;

let gl=null,gcv=null,dead=false,prog=null,vao=null,nIdx=0,U={};
const TX=new Map(),R=new Set();
let raf=0,last=0;

function sh(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
  return s;
}
function init(){
  if(gl)return true;if(dead)return false;
  try{
    gcv=document.createElement('canvas');gcv.width=GW;gcv.height=GH;
    gl=gcv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true});
    if(!gl)throw new Error('no webgl2');
    gcv.addEventListener('webglcontextlost',e=>{e.preventDefault();kill()});
    prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
    ['u_size','u_cx','u_core','u_t','u_wave','u_cape','u_hair','u_arm','u_leg','u_cfg','u_tex'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
    const uv=new Float32Array((NX+1)*(NY+1)*2);let n=0;
    for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){uv[n++]=i/NX;uv[n++]=j/NY}
    const ix=new Uint16Array(NX*NY*6);n=0;
    for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;ix[n++]=a;ix[n++]=b;ix[n++]=c;ix[n++]=b;ix[n++]=d;ix[n++]=c}
    nIdx=ix.length;
    vao=gl.createVertexArray();gl.bindVertexArray(vao);
    const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,uv,gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
    return true;
  }catch(err){console.warn('rig: WebGL tidak dipakai',err);dead=true;gl=null;return false}
}
function kill(){
  dead=true;
  R.forEach(r=>off(r));R.clear();TX.clear();
  if(raf){cancelAnimationFrame(raf);raf=0}
}
/* kembali ke gambar biasa */
function off(r){
  r.off=true;
  if(r.img)r.img.style.visibility='';
  if(r.cv&&r.cv.parentNode)r.cv.remove();
  if(r.cv2&&r.cv2.parentNode)r.cv2.remove();r.cv2=null;
  if(r.e&&r.e._rig===r)r.e._rig=null;
}
const imgKey=img=>{const m=/\/([^\/]+)\.png/.exec(img.currentSrc||img.src||'');return m?m[1]:''};
const LD=new Set();
/* muat gambar lain (sprite tanpa lengan, lapisan jubah) menjadi tekstur; hasilnya diambil lewat TX.get tiap frame */
function loadTex(key){
  if(TX.has(key)||LD.has(key)||!gl)return;
  LD.add(key);
  const im=new Image();
  im.onload=()=>{LD.delete(key);if(dead||!gl)return;try{texOf(key,im)}catch(err){console.warn('rig: tekstur gagal',key,err)}};
  im.onerror=()=>LD.delete(key);
  im.src=`assets/chars/${key}.png`;
}
function pick(r){
  let t=TX.get(r.key);
  if(!t&&r.img.complete&&r.img.naturalWidth&&imgKey(r.img)===r.key)t=texOf(r.key,r.img);
  if(!t)loadTex(r.key);
  if(t)r.tex=t;
  return r.tex;
}
function texOf(k,img){
  let t=TX.get(k);if(t)return t;
  t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  TX.set(k,t);return t;
}

/* ---------- pegas ---------- */
const S=()=>({x:0,v:0});
function spr(s,tg,k,c,dt){
  const n=Math.max(1,Math.ceil(dt/.0167)),h=dt/n;
  for(let i=0;i<n;i++){s.v+=(-k*(s.x-tg)-c*s.v)*h;s.x+=s.v*h}
}

export function attach(e){
  if(e&&!e._idle&&CFG[e._k]&&CFG[e._k].idle)idleArms(e);
  if(!e||e._rig||dead||reduce()||lvl()===0)return;
  const b=e.querySelector('.bw'),img=b&&b.querySelector('img.b');if(!img)return;
  const k=e._k,f=FACE[k]||{},bb=f.blink||f.hurt;
  const r={e,b,img,k,key:BODY[k]||k,capeWant:false,cv2:null,ctx2:null,cfg:CFG[k]||{core:100},cx:bb?bb[0]+bb[2]/2:400,cv:null,ctx:null,tex:null,off:false,miss:0,age:0,
    ph:Math.random()*6.28,lx:null,ly:null,vx:0,vy:0,step:0,wv:2.2,
    cpx:S(),cpy:S(),hx:S(),hy:S(),aL:S(),aR:S(),lL:S(),lR:S(),ov:{aL:0,aR:0,wv:0,hy:0,cy:0}};
  e._rig=r;R.add(r);
  if(!raf){last=0;raf=requestAnimationFrame(tick)}
}

/* pasang canvas setelah gambar dasar selesai dimuat */
function setup(r){
  if(!r.img.complete||!r.img.naturalWidth)return false;
  if(!init()){off(r);R.delete(r);return false}
  try{pick(r);if(r.cfg.cape)loadTex(r.k+'_cape');if(r.cfg.bare)loadTex(r.cfg.bare)}catch(err){console.warn('rig: tekstur gagal',r.k,err);off(r);R.delete(r);return false}
  const c=document.createElement('canvas');c.className='rg';
  r.img.after(c);r.cv=c;r.ctx=c.getContext('2d');
  return !!r.ctx;
}

function dyn(r,dt,now){
  const t=now/1000+r.ph,ow=r.b.offsetWidth||1,bb=r.b.getBoundingClientRect();
  const x=bb.left+bb.width/2,y=bb.bottom;
  if(r.lx==null||!bb.width){r.lx=x;r.ly=y;r.age=0}
  else{
    let vx=(x-r.lx)/ow/dt,vy=(y-r.ly)/ow/dt;
    r.lx=x;r.ly=y;
    if(r.age++<3){vx=0;vy=0}
    r.vx+=(clamp(vx,-4,4)-r.vx)*.45;r.vy+=(clamp(vy,-4,4)-r.vy)*.45;
  }
  const vx=dz(r.vx),vy=dz(r.vy),ov=r.ov,sp=Math.hypot(vx,vy*.5);
  /* jubah, rambut */
  const cs=r.cfg.cs||1;
  spr(r.cpx,clamp(-vx*70,-38,38)+(2.6*Math.sin(t*.9)+1.4*Math.sin(t*1.9+1.3))*cs,34,4.6,dt);
  spr(r.cpy,clamp(-vy*28,-14,14)+ov.cy+1.2*cs*Math.sin(t*1.3+.5),40,6,dt);
  spr(r.hx,clamp(-vx*42,-26,26)+1.3*Math.sin(t*1.7+1),70,6,dt);
  spr(r.hy,clamp(-vy*20,-10,10)+ov.hy,70,6,dt);
  /* lengan (positif = keluar) */
  const idle=.018*cs*Math.sin(t*1.1),fl=clamp(Math.abs(vy)*.05,0,.15),sw=clamp(vx*.16,-.35,.35);
  spr(r.aL,clamp(idle+sw+fl+ov.aL,-.3,.9),55,6.5,dt);
  const tk=r.cfg.stf&&r.e._f==='talk'?.07*Math.sin(t*6.5):0;
  spr(r.aR,clamp(.018*cs*Math.sin(t*1.1+.9)-sw+fl+ov.aR+tk,-.3,.9),55,6.5,dt);
  /* kaki: melangkah saat bergeser, menekuk saat naik */
  const act=clamp((sp-.12)*2.2,0,1);
  r.step+=dt*(7+sp*6)*act;
  const tuck=clamp(-vy*18,0,13);
  let a=0,c=0;
  if(act>0){a=Math.max(0,Math.sin(r.step))*9*act;c=Math.max(0,-Math.sin(r.step))*9*act}
  spr(r.lL,Math.max(a,tuck),260,22,dt);spr(r.lR,Math.max(c,tuck),260,22,dt);
  r.wv+=(2.2+(cs-1)*1.6+clamp(Math.abs(vx)*14+Math.abs(vy)*7,0,9)+ov.wv-r.wv)*Math.min(1,dt*6);
  return t%1000;
}

function pass(tex,cv,ctx,tw,th){
  gl.viewport(0,0,tw,th);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.drawElements(gl.TRIANGLES,nIdx,gl.UNSIGNED_SHORT,0);
  if(cv.width!==tw||cv.height!==th){cv.width=tw;cv.height=th}
  ctx.clearRect(0,0,tw,th);ctx.drawImage(gcv,0,GH-th,tw,th,0,0,tw,th);
}
/* kanvas lapisan jubah: ditaruh tepat di atas kanvas badan (di bawah senjata dan telapak) */
function capeCanvas(r){
  if(r.cv2||!r.cv)return;
  const c=document.createElement('canvas');c.className='rg cape';
  r.cv.after(c);r.cv2=c;r.ctx2=c.getContext('2d');
}
function draw(r,t){
  const ow=r.b.offsetWidth;if(!ow||!r.isConn)return;
  if(!pick(r))return;
  const dpr=Math.min(devicePixelRatio||1,[1,1.5,2][lvl()]),tw=clamp(Math.round(ow*dpr),64,GW),th=Math.round(tw*H/W);
  const cf=r.cfg;
  gl.useProgram(prog);gl.bindVertexArray(vao);
  gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.u_tex,0);
  gl.uniform2f(U.u_size,W,H);gl.uniform1f(U.u_cx,r.cx);gl.uniform1f(U.u_core,cf.core||100);gl.uniform1f(U.u_t,t);gl.uniform1f(U.u_wave,r.wv);
  gl.uniform2f(U.u_cape,r.cpx.x,r.cpy.x);gl.uniform2f(U.u_hair,r.hx.x,r.hy.x);
  gl.uniform2f(U.u_arm,r.aL.x,r.aR.x);gl.uniform2f(U.u_leg,r.lL.x,r.lR.x);
  gl.uniform4f(U.u_cfg,cf.ahoge?1:0,cf.beard?1:0,cf.tail?1:0,cf.legs?1:0);
  pass(r.tex,r.cv,r.ctx,tw,th);
  /* lapisan jubah di atas lengan: ikut digeser jaring yang sama */
  const ct=cf.cape&&r.capeWant?TX.get(r.k+'_cape'):null;
  if(ct){capeCanvas(r);pass(ct,r.cv2,r.ctx2,tw,th)}
  else if(r.cv2&&!r.capeWant){r.cv2.remove();r.cv2=null}
  if(r.img.style.visibility!=='hidden')r.img.style.visibility='hidden';
}

function tick(now){
  raf=0;if(dead||!R.size)return;
  raf=requestAnimationFrame(tick);
  if(document.hidden){last=now;return}
  if(now-last<[60,40,28][lvl()])return;
  const dt=clamp((now-last)/1000,.001,.066);last=now;
  for(const r of [...R]){
    if(r.off){R.delete(r);continue}
    r.isConn=r.e.isConnected;
    if(!r.isConn){if(++r.miss>1200){off(r);R.delete(r)}continue}
    r.miss=0;
    if(!r.cv&&!setup(r))continue;
    try{draw(r,dyn(r,dt,now))}catch(err){console.warn('rig: gagal menggambar',err);off(r);R.delete(r)}
  }
}

/* ---------- dorongan dari aksi ---------- */
const seq=(r,key,arr)=>arr.forEach(([ms,v])=>setTimeout(()=>{if(!r.off)r.ov[key]=v},ms));
const KICK={
  windup:r=>{seq(r,'aR',[[0,-.3],[900,0]]);seq(r,'aL',[[0,.1],[900,0]])},
  swing:r=>{seq(r,'aR',[[0,.5],[320,.15],[700,0]]);seq(r,'aL',[[0,-.12],[320,0]]);seq(r,'wv',[[0,6],[600,0]])},
  draw:r=>{seq(r,'aR',[[0,-.45],[1200,0]]);seq(r,'aL',[[0,.12],[1200,0]])},
  shoot:r=>{seq(r,'aR',[[0,.3],[200,0]]);seq(r,'hy',[[0,-6],[300,0]])},
  cast:r=>{seq(r,'aL',[[0,.3],[1000,0]]);seq(r,'aR',[[0,.3],[1000,0]]);seq(r,'wv',[[0,9],[1200,0]]);seq(r,'hy',[[0,-12],[1000,0]]);seq(r,'cy',[[0,-10],[1000,0]])},
  release:r=>{seq(r,'aR',[[0,.6],[250,.2],[600,0]]);seq(r,'wv',[[0,8],[600,0]])},
  guard:r=>{seq(r,'aL',[[0,-.25],[900,0]]);seq(r,'aR',[[0,-.25],[900,0]])},
  hurt:r=>{seq(r,'aL',[[0,.35],[260,0]]);seq(r,'aR',[[0,.35],[260,0]]);seq(r,'wv',[[0,8],[500,0]])},
  cheer:r=>{seq(r,'aL',[[0,.4],[600,0]]);seq(r,'aR',[[0,.4],[600,0]]);seq(r,'wv',[[0,6],[700,0]])},
  punch:r=>{seq(r,'aR',[[0,-.5],[170,.7],[420,0]]);seq(r,'aL',[[0,.2],[170,-.2],[420,0]]);seq(r,'wv',[[0,-4],[170,7],[420,0]])},
  stab:r=>{seq(r,'aR',[[0,-.4],[150,.55],[480,0]]);seq(r,'wv',[[0,-3],[150,6],[480,0]])},
  bite:r=>{seq(r,'hy',[[0,8],[140,-14],[360,0]]);seq(r,'wv',[[0,-4],[140,8],[420,0]]);seq(r,'aL',[[0,.2],[200,0]]);seq(r,'aR',[[0,.2],[200,0]])}
};
/* gestur lengan idle: [durasi ms, [dx,dy,putar] kiri, [dx,dy,putar] kanan]; dx positif = keluar dari badan, dy negatif = naik (piksel sprite 800x1120) */
const GEST={
  swing:[620,[0,0,0],[-40,-80,-16]],windup:[800,[0,0,0],[24,-60,10]],draw:[900,[0,0,0],[10,-40,6]],shoot:[300,[0,0,0],[0,-20,0]],
  guard:[900,[28,-100,0],[0,-20,0]],hurt:[340,[-12,28,0],[12,28,0]],cheer:[700,[10,-120,0],[10,-150,0]],
  cast:[950,[10,-70,0],[10,-70,0]],release:[520,[0,-30,0],[0,-90,0]],
  punch:[460,[10,-50,0],[-60,-110,-24]],stab:[520,[0,-20,0],[-50,-70,-18]],bite:[460,[20,-20,0],[20,-20,0]]
};
export function kick(e,name){
  if(e&&e._idle&&GEST[name])e._gest={n:name,t:performance.now()};
  limbKick(e,name);
  const r=e&&e._rig;if(!r||r.off||!KICK[name])return;
  KICK[name](r);
}

/* ---------- tangan + lengan pemegang senjata ----------
   Prop (pedang, tongkat, busur) hanyalah gambar yang menempel di sprite. Di sini dipasang telapak tangan di titik genggamnya
   dan lengan lurus dari bahu ke telapak, dihitung ulang tiap frame dari posisi prop (jadi ikut berayun, menebas, ditarik, dan memudar bersama prop).
   Busur punya dua tangan: satu memegang busur, satu lagi menarik tali/anak panah (bergeser halus saat busur ditarik atau dilepas). */
const GRIP={shield:[.5,.5],spear:[.5,.62],rspear:[.5,.66],sword:[.5,.8],sword2:[.5,.8],wand:[.5,.72],bow:[.935,.5]};
const HOLD=new Set();let hraf=0;
const mk=(c)=>{
  const arm=document.createElement('i'),hand=document.createElement('i');
  arm.className='arm';hand.className='hand';arm.style.visibility=hand.style.visibility='hidden';
  arm.style.setProperty('--c',c.sl||'#e8e4f4');hand.style.setProperty('--c',c.sk||'#fcd9bf');
  /* lengan dua ruas: lengan atas (arm), lengan bawah (arm._f) dan sendi siku (arm._e) */
  const f=document.createElement('i'),e=document.createElement('i');
  f.className='arm fore';e.className='elbow';f.style.visibility=e.style.visibility='hidden';
  f.style.setProperty('--c',c.sl||'#e8e4f4');e.style.setProperty('--c',c.sl||'#e8e4f4');
  arm._f=f;arm._e=e;
  return [arm,hand];
};
/* ganti gambar badan (mis. cewek tanpa lengan bawaan) dan nyalakan/matikan lapisan jubah selama senjata dipegang */
function swapBody(sp,key){
  const img=sp.querySelector('img.b');if(!img)return;
  img.src=`assets/chars/${key}.png`;
  const r=sp._rig;if(r&&!r.off){r.key=key;if(gl)pick(r)}
}
function capeLayer(sp,on){
  const r=sp._rig;
  if(r&&!r.off){r.capeWant=on;return}
  const b=sp.querySelector('.bw');if(!b)return;
  let im=b.querySelector('img.cape');
  if(on&&!im){im=new Image();im.className='cape';im.alt='';im.src=`assets/chars/${sp._k}_cape.png`;const w=b.querySelector('.wp');w?b.insertBefore(im,w):b.appendChild(im)}
  else if(!on&&im)im.remove();
}
function release(h){
  if(!h.sp||[...HOLD].some(o=>o.sp===h.sp))return;
  h.sp._hold=null;
  if(h.c.cape)capeLayer(h.sp,false);
  if(h.c.bare&&h.sp.isConnected)swapBody(h.sp,h.sp._k);
}
export function holdProp(sp,prop,name){
  const g=GRIP[name],c=sp&&CFG[sp._k];if(!g||!c||!prop)return;
  const b=sp.querySelector('.bw');if(!b)return;
  const [arm,hand]=mk(c);b.append(arm,arm._f,arm._e,hand);
  const h={b,prop,g,c,arm,hand,two:null,sp,name};
  if(name==='bow'){const [a2,h2]=mk(c);b.append(a2,a2._f,a2._e,h2);h.two={arm:a2,hand:h2,gx:.71}}
  if(name==='sword2'){const [a2,h2]=mk(c);b.append(a2,a2._f,a2._e,h2);h.two={arm:a2,hand:h2,gx:.5,gy:.62}}   // pegang gagang dengan dua tangan, tangan kedua sedikit di atas
  HOLD.add(h);
  if(c.bare)swapBody(sp,c.bare);
  if(c.cape)capeLayer(sp,true);
  if(!hraf)hraf=requestAnimationFrame(htick);
}
function place(h,arm,hand,px,py,side,cs,W,Hh,lk=.54,mn=W*.15){
  const ax=W/2+side*(h.c.sh||115)/800*W,ay=(h.c.ay||340)/1120*Hh;
  const dx=px-ax,dy=py-ay,L=Math.hypot(dx,dy)||1,aw=W*.075*(h.c.ak||1),hs=W*.085*(h.c.hk||1);
  /* IK dua ruas: siku selalu menekuk ke bawah/luar, lengan meregang lurus bila target di luar jangkauan */
  const l=Math.max(mn,L*lk),hh=l*l-L*L/4,bend=hh>0?Math.sqrt(hh):0;
  let nx=-dy/L,ny=dx/L;if(ny+.8*nx*side<0){nx=-nx;ny=-ny}
  const ex=ax+dx/2+nx*bend,ey=ay+dy/2+ny*bend;
  const seg=(el,x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0);el.style.width=d+'px';el.style.height=aw+'px';el.style.left=x0+'px';el.style.top=(y0-aw/2)+'px';el.style.transform=`rotate(${Math.atan2(y1-y0,x1-x0)}rad)`;el.style.opacity=cs.opacity;el.style.visibility='visible'};
  seg(arm,ax,ay,ex,ey);if(arm._f)seg(arm._f,ex,ey,px,py);
  if(arm._e){const e=arm._e,s=aw*1.02;e.style.width=e.style.height=s+'px';e.style.left=(ex-s/2)+'px';e.style.top=(ey-s/2)+'px';e.style.opacity=cs.opacity;e.style.visibility='visible'}
  hand.style.width=hand.style.height=hs+'px';hand.style.left=(px-hs/2)+'px';hand.style.top=(py-hs/2)+'px';
  hand.style.opacity=cs.opacity;hand.style.visibility='visible';
}
function htick(){
  hraf=0;if(!HOLD.size)return;
  hraf=requestAnimationFrame(htick);
  const seen=new Set();
  for(const h of [...HOLD]){
    const {b,prop,arm,hand,two}=h;
    if(!prop.isConnected||!b.isConnected){const rm=a=>{a.remove();a._f&&a._f.remove();a._e&&a._e.remove()};rm(arm);hand.remove();if(two){rm(two.arm);two.hand.remove()}HOLD.delete(h);release(h);continue}
    const W=b.offsetWidth,Hh=b.offsetHeight,pw=prop.offsetWidth,ph=prop.offsetHeight;
    if(!W||!pw||!ph)continue;
    const cs=getComputedStyle(prop);
    const m=cs.transform&&cs.transform!=='none'?new DOMMatrix(cs.transform):new DOMMatrix();
    const to=cs.transformOrigin.split(' ').map(parseFloat);
    const sc=cs.scale&&cs.scale!=='none'?cs.scale.split(' ').map(parseFloat):[1,1];
    const sx=sc[0],sy=sc.length>1?sc[1]:sc[0];
    const pt=(gx,gy)=>{
      const q=m.transformPoint(new DOMPoint(gx*pw-to[0],gy*ph-to[1]));
      return [prop.offsetLeft+to[0]+q.x*sx,prop.offsetTop+to[1]+q.y*sy];
    };
    const [px,py]=pt(h.g[0],h.g[1]);
    if(!isFinite(px)||!isFinite(py))continue;
    const side=px>W/2?1:-1;
    if(!seen.has(h.sp)){h.sp._hold={};seen.add(h.sp)}h.sp._hold[side]=1;if(two)h.sp._hold[-side]=1;
    place(h,arm,hand,px,py,side,cs,W,Hh);
    if(two){
      if(h.name==='bow'){const drawn=/bowdraw/.test(prop.src||'');two.gx+=((drawn?.34:.71)-two.gx)*.3}
      const [qx,qy]=pt(two.gx,two.gy||.5);
      if(isFinite(qx)&&isFinite(qy))place(h,two.arm,two.hand,qx,qy,-side,cs,W,Hh);
    }
  }
}

/* ---- lengan idle (tanpa senjata): dua ruas dengan siku yang menekuk, bergerak halus mengikuti napas.
   Dipakai sprite yang PNG-nya tidak memuat lengan (cfg.idle). Sisi yang sedang memegang senjata disembunyikan. ---- */
const IDLE=new Set();let iraf=0,ilast=0;
/* grafis rendah: matikan jaring WebGL (jubah, rambut, kaki) dan kembali ke gambar biasa */
onGfx(()=>{if(lvl()===0){R.forEach(off);R.clear();if(raf){cancelAnimationFrame(raf);raf=0}}});
function idleArms(e){
  const b=e.querySelector('.bw'),c=CFG[e._k];if(!b||!c)return;
  e._idle=1;
  const arms=[-1,1].map(sd=>{const [arm,hand]=mk(c);b.append(arm,arm._f,arm._e,hand);return{sd,arm,hand,ph:Math.random()*6.28}});
  const eq=(c.eq||[]).map(q=>{const im=new Image();im.className='eqp';im.alt='';im.src=`assets/props/${q.k}.png`;im.style.zIndex=q.z||4;b.append(im);return{q,im}});
  IDLE.add({e,b,c,arms,eq});
  if(!iraf)iraf=requestAnimationFrame(itick);
}
function itick(t){
  iraf=0;if(!IDLE.size)return;
  iraf=requestAnimationFrame(itick);
  if(t-ilast<[220,50,0][lvl()])return;ilast=t;
  const still=reduce()||lvl()===0,s=t/1000;
  for(const o of [...IDLE]){
    const {e,b,c,arms,eq}=o;
    if(!b.isConnected||!e.isConnected){for(const a of arms){a.arm.remove();a.arm._f.remove();a.arm._e.remove();a.hand.remove()}eq.forEach(x=>x.im.remove());IDLE.delete(o);continue}
    const W=b.offsetWidth,Hh=b.offsetHeight;if(!W)continue;
    const k=W/800;
    for(const a of arms){
      const held=e._hold&&e._hold[a.sd];
      const q=eq.find(x=>x.q.sd===a.sd);
      if(held){a.arm.style.visibility=a.arm._f.style.visibility=a.arm._e.style.visibility=a.hand.style.visibility='hidden';if(q)q.im.style.visibility='hidden';continue}
      const w=still?0:Math.sin(s*1.6+a.ph),w2=still?0:Math.sin(s*2.3+a.ph*1.7);
      const ia=(a.sd>0&&c.iaR)||c.ia||[100,340,110,668];
      /* gestur: dari aksi (kick) dan bicara */
      let gx=0,gy=0,gr=0;
      if(!still){
        const g=e._gest;
        if(g){const G=GEST[g.n],u=(t-g.t)/G[0];if(u>=1)e._gest=null;else{const v=a.sd<0?G[1]:G[2],env=Math.sin(Math.PI*Math.min(1,u));gx=v[0]*env;gy=v[1]*env;gr=v[2]*env}}
        if(e._f==='talk'){gy+=7*Math.sin(s*7+a.ph);gx+=3*Math.cos(s*5+a.ph)}
      }
      const px=W/2+a.sd*(ia[2]+w*5+gx)*k,py=(ia[3]+w2*4+gy)/1120*Hh;
      if(q){
        const im=q.im,Q=q.q;
        im.style.width=Q.w*k+'px';im.style.height=Q.h*k+'px';im.style.left=(px-Q.gx*k)+'px';im.style.top=(py-Q.gy*k)+'px';
        im.style.transformOrigin=`${Q.gx*k}px ${Q.gy*k}px`;
        im.style.transform=`rotate(${((Q.rot||0)*(w*1.6+w2*.8)+gr*(Q.rot>0?1:-.5)).toFixed(2)}deg)`;
        im.style.visibility='visible';
      }
      if(c.hands){a.arm.style.visibility=a.arm._f.style.visibility=a.arm._e.style.visibility='hidden';const hs=W*.085*(c.hk||1);Object.assign(a.hand.style,{width:hs+'px',height:hs+'px',left:(px-hs/2)+'px',top:(py-hs/2)+'px',opacity:1,visibility:'visible'});continue}
      place({c:{...c,sh:ia[0],ay:ia[1]}},a.arm,a.hand,px,py,a.sd,{opacity:1},W,Hh,.506+.01*(w+1),0);
    }
  }
}
