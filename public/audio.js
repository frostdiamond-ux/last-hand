/* Audio sintetis (WebAudio): tanpa file suara. SFX dan musik dibuat lewat kode.
   Pengaturan disimpan di key terpisah (lhset) supaya tidak ikut terhapus saat hapus progres. */
const KEY='lhset';
export const cfg={music:true,sfx:true,mv:.5,sv:.8};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
export const saveCfg=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}};

let ac=null,mg=null,sg=null,nb=null,want='calm',cur=null,bus=null,timer=null,step=0,nextT=0;
const now=()=>ac.currentTime;
const midi=m=>440*Math.pow(2,(m-69)/12);
const rnd=(a,b)=>a+Math.random()*(b-a);

export function apply(){
  if(!ac)return;
  mg.gain.setTargetAtTime(cfg.music?Math.pow(cfg.mv,1.6)*.55:0,now(),.05);
  sg.gain.setTargetAtTime(cfg.sfx?Math.pow(cfg.sv,1.4):0,now(),.02);
  if(cfg.music&&want){if(!timer)startTrack()}else stopTrack();
}
export function unlock(){
  if(ac&&ac.state==='running')return;
  if(!ac){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    ac=new C();const master=ac.createGain();master.gain.value=.9;master.connect(ac.destination);
    mg=ac.createGain();sg=ac.createGain();mg.connect(master);sg.connect(master);
    nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});
  }
  if(ac.state==='suspended')ac.resume();
  apply();
}

/* ---------- primitif ---------- */
function tone(f,dur,o={}){
  if(!ac)return;const t=(o.t||now())+(o.at||0),osc=ac.createOscillator(),g=ac.createGain(),v=o.v==null?.3:o.v;
  osc.type=o.type||'sine';osc.frequency.setValueAtTime(f,t);if(o.to)osc.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+dur);
  const att=o.att||.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  osc.connect(g);g.connect(o.dest||sg);osc.start(t);osc.stop(t+dur+.05);
}
function noise(dur,o={}){
  if(!ac)return;const t=(o.t||now())+(o.at||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=nb;s.loop=true;fl.type=o.type||'lowpass';fl.frequency.setValueAtTime(o.f||1000,t);if(o.to)fl.frequency.exponentialRampToValueAtTime(Math.max(40,o.to),t+dur);fl.Q.value=o.q||1;
  g.gain.setValueAtTime(o.v==null?.3:o.v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(fl);fl.connect(g);g.connect(o.dest||sg);s.start(t,Math.random()*.4);s.stop(t+dur+.05);
}

/* ---------- SFX ---------- */
const arp=(fs,dur,o={},gap=.08)=>fs.forEach((f,i)=>tone(f,dur,{...o,at:(o.at||0)+i*gap}));
const SFX={
  click:()=>tone(660,.05,{type:'square',v:.07}),
  back:()=>tone(440,.08,{type:'triangle',v:.12,to:300}),
  ok:()=>arp([520,780],.12,{type:'triangle',v:.15}),
  err:()=>tone(160,.2,{type:'sawtooth',v:.12,to:110}),
  coin:()=>{tone(988,.08,{type:'square',v:.09});tone(1319,.26,{type:'square',v:.09,at:.07})},
  dia:()=>arp([1568,2093,2637],.3,{v:.12},.06),
  star:()=>arp([784,1175],.25,{type:'triangle',v:.16},.09),
  lvup:()=>arp([523,659,784,1047,1319],.3,{type:'triangle',v:.18},.09),
  win:()=>{arp([523,659,784],.24,{type:'triangle',v:.2},.12);tone(1047,.7,{type:'triangle',v:.22,at:.36});tone(784,.7,{v:.12,at:.36})},
  lose:()=>arp([392,349,311,262],.42,{type:'sawtooth',v:.09},.22),
  hurt:()=>{tone(130,.22,{type:'sawtooth',v:.28,to:55});noise(.1,{f:1200,v:.3})},
  /* serangan */
  punch:()=>{tone(180,.16,{v:.55,to:45});noise(.08,{f:1800,v:.3})},
  smash:()=>{tone(120,.32,{v:.65,to:28});noise(.28,{f:900,to:200,v:.5})},
  slash:()=>{noise(.18,{type:'bandpass',f:3500,to:700,q:2,v:.35});tone(220,.1,{type:'sawtooth',v:.08,to:110})},
  heavy:()=>{noise(.3,{type:'bandpass',f:2200,to:300,q:1.5,v:.45});tone(100,.3,{type:'sawtooth',v:.2,to:50})},
  stab:()=>{noise(.09,{type:'highpass',f:2500,v:.3});tone(900,.07,{type:'square',v:.08,to:400})},
  bite:()=>{noise(.07,{type:'highpass',f:3000,v:.3});tone(700,.06,{type:'square',v:.08,to:300});noise(.07,{type:'highpass',f:3000,v:.3,at:.1})},
  claw:()=>{for(let i=0;i<3;i++)noise(.11,{type:'bandpass',f:3200,to:1000,q:2,v:.28,at:i*.06})},
  arrow:()=>{noise(.25,{type:'bandpass',f:600,to:3200,q:3,v:.25});tone(280,.2,{type:'triangle',v:.2,to:180})},
  arrowhit:()=>{tone(150,.1,{v:.4,to:60});noise(.05,{type:'highpass',f:2000,v:.2})},
  fire:()=>{noise(.5,{f:2600,to:350,v:.4});for(let i=0;i<5;i++)noise(.04,{type:'highpass',f:2500,v:.2,at:.08+i*.07+rnd(0,.03)})},
  blast:()=>{tone(90,.55,{v:.7,to:24});noise(.55,{f:1600,to:90,v:.6})},
  ice:()=>{arp([1800,2400,3100,2700,3500],.25,{v:.1},.05);noise(.2,{type:'highpass',f:5000,v:.14})},
  dark:()=>{tone(90,.8,{type:'sawtooth',v:.22,to:38});tone(96,.8,{type:'sawtooth',v:.18,to:42});noise(.7,{f:320,v:.25})},
  puff:()=>{noise(.35,{f:700,to:250,v:.35});tone(200,.3,{type:'triangle',v:.1,to:120})},
  slime:()=>{tone(300,.25,{type:'sine',v:.3,to:90});noise(.15,{f:600,v:.25})},
  zap:()=>{for(let i=0;i<5;i++)noise(.05,{type:'highpass',f:2000+Math.random()*3000,v:.25,at:i*.045});tone(2000,.28,{type:'sawtooth',v:.07,to:200})},
  nova:()=>{tone(100,.9,{type:'sawtooth',v:.2,to:1400});noise(.9,{f:300,to:6000,v:.35});tone(60,.9,{v:.6,to:20,at:.8})},
  whoosh:()=>noise(.35,{type:'bandpass',f:400,to:2500,q:1,v:.3}),
  /* bertahan, pulih */
  shield:()=>{tone(1200,.22,{type:'square',v:.09,to:900});tone(1800,.26,{type:'triangle',v:.1,at:.03});noise(.06,{type:'highpass',f:3000,v:.2})},
  wall:()=>{noise(.55,{f:500,to:100,v:.6});tone(70,.5,{v:.6,to:34})},
  heal:()=>arp([523,659,784,1047],.38,{v:.16},.08),
  holy:()=>{arp([659,880,1175,1568],.5,{type:'triangle',v:.13},.09);noise(.5,{type:'highpass',f:4000,v:.06})},
  draw:()=>noise(.2,{type:'bandpass',f:900,to:2400,q:1.5,v:.2}),
  /* gacha */
  shake:()=>{tone(80,.12,{v:.5,to:48});noise(.08,{f:500,v:.25})},
  open:()=>{noise(.6,{type:'bandpass',f:500,to:5000,q:1,v:.3});arp([784,988,1319,1568,2093],.5,{v:.12},.07)}
};
export function sfx(n,a){if(!ac||!cfg.sfx)return;try{n==='rev'?reveal(a):SFX[n]&&SFX[n]()}catch(e){}}
function reveal(t){  // t = tier 0..6, makin tinggi makin megah; -1 = koin
  if(t<0)return SFX.coin();
  const base=[523,587,659,740,784,880,988][t];
  arp([base,base*1.25,base*1.5,base*2].slice(0,2+Math.min(2,t>>1)),.3,{type:t>=3?'triangle':'sine',v:.14+t*.012},.07);
  if(t>=4)tone(base*3,.7,{v:.1,at:.25});
  if(t>=5)noise(.5,{type:'highpass',f:5000,v:.08,at:.1});
  if(t>=6)arp([base,base*1.5,base*2,base*3],.8,{type:'triangle',v:.12,at:.35},.1);
}

/* ---------- musik prosedural ---------- */
// akor per bar (midi): Am, F, C, G (minor gelap)
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],ROOT=[45,41,48,43];
const PENT=[57,60,62,64,67,69,72];
function playStep(tr,s,t){
  const bar=(s>>3)&3,st=s&7,ch=CH[bar],o={t,dest:bus};
  if(tr==='calm'){
    const bl=60/58/2;   // durasi 8th (bpm 58)
    if(st===0){ch.forEach(m=>tone(midi(m),bl*8.2,{...o,type:'triangle',v:.07,att:1.2}));tone(midi(ROOT[bar]-12),bl*8,{...o,v:.16,att:.3})}
    if(st%2===0&&Math.random()<.7)tone(midi(ch[(Math.random()*3)|0]+12*((Math.random()*2|0)+1)),bl*3,{...o,type:'sine',v:.07,att:.01});
    if(st===4&&Math.random()<.5)tone(midi(PENT[(Math.random()*PENT.length)|0]+12),bl*4,{...o,v:.05,type:'triangle'});
  }else{
    const bl=60/124/2;
    if(st%2===0){tone(130,.18,{...o,v:.5,to:42});}                       // kick
    if(st%2===1)noise(.05,{...o,type:'highpass',f:7000,v:.08});           // hat
    if(st===4)noise(.14,{...o,type:'bandpass',f:1800,q:.8,v:.14});        // snare
    const r=midi(ROOT[bar]),oct=[0,0,12,0,0,0,12,7][st];
    tone(r*Math.pow(2,oct/12),bl*.9,{...o,type:'sawtooth',v:.09,to:r*Math.pow(2,oct/12)*.97});
    if(st===0)ch.forEach(m=>tone(midi(m),bl*7,{...o,type:'triangle',v:.045,att:.05}));
    if((st===3||st===7)&&Math.random()<.65)tone(midi(PENT[(Math.random()*PENT.length)|0]+12),bl*1.6,{...o,type:'square',v:.035});
  }
}
function tick(){
  if(!ac||ac.state!=='running'||!cur)return;
  const bl=60/(cur==='calm'?58:124)/2;
  if(nextT<now())nextT=now()+.05;
  while(nextT<now()+.35){playStep(cur,step,nextT);nextT+=bl;step++}
}
function startTrack(){
  if(!ac||!want)return;
  if(cur!==want){
    if(bus){const old=bus;old.gain.setTargetAtTime(0,now(),.25);setTimeout(()=>{try{old.disconnect()}catch(e){}},1500)}
    bus=ac.createGain();bus.gain.value=1;bus.connect(mg);cur=want;step=0;nextT=now()+.1;
  }
  if(!timer)timer=setInterval(tick,90);
}
function stopTrack(){if(timer){clearInterval(timer);timer=null}if(bus){const old=bus;old.gain.setTargetAtTime(0,now(),.15);setTimeout(()=>{try{old.disconnect()}catch(e){}},800);bus=null}cur=null}
export function music(name){
  want=name;if(!ac||!cfg.music)return;
  if(cur===name&&timer)return;startTrack();
}

export function silence(){want=null;stopTrack()}
