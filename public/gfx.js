/* Pengaturan grafis: Otomatis, Rendah, Sedang, Tinggi. Disimpan di cfg.gfx (key lhset, ikut audio.js).
   lvl() = 0 rendah, 1 sedang, 2 tinggi. Otomatis memilih dari memori dan jumlah inti CPU perangkat (bila browser memberi tahu). */
import {cfg,saveCfg} from './audio.js';
export const GFX=[['auto','Otomatis'],['rendah','Rendah'],['sedang','Sedang'],['tinggi','Tinggi']];
const detect=()=>{try{const m=navigator.deviceMemory||4,c=navigator.hardwareConcurrency||4;if(m<=2||c<=2)return 0;if(m<=4||c<=4)return 1}catch(e){}return 2};
const AUTO=detect();
export const lvl=()=>{const v=cfg.gfx;return v==='rendah'?0:v==='sedang'?1:v==='tinggi'?2:AUTO};
export const applyGfx=()=>{document.documentElement.dataset.gfx=String(lvl())};
const H=[];
export const onGfx=f=>H.push(f);
export function setGfx(v){cfg.gfx=v;saveCfg();applyGfx();H.forEach(f=>{try{f()}catch(e){}})}
applyGfx();
