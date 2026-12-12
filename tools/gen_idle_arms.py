# Hapus lengan dari gambar badan (aurelian, dorian, seraphine, penjaga, pendeta) dan pakai badan tanpa lengan untuk mc_f, mc_f2.
# Lengan idle digambar rig.js (cfg.idle). Jalankan dari akar proyek: python3 tools/gen_idle_arms.py
# Sumber asli disimpan di tools/orig/. Koordinat poligon: (x,y) pada lembar uji; asli = (x-off+100, y+250).
import numpy as np, shutil
from PIL import Image, ImageDraw
from scipy.signal import medfilt
A='public/assets/chars'; O='tools/orig'
# tiap entri: (poligon, kolom sampel sx, baris sampel y0, y1)  -> piksel poligon diisi warna kolom sx pada baris yang sama (dijepit y0..y1)
CH={
 'aurelian':dict(off=0,cx=300,mir=True,items=[
   ([(157,198),(238,148),(240,384),(192,384),(188,428),(160,430),(158,300)],140,215,360),
   ([(188,386),(240,386),(240,428),(188,428)],232,390,420)]),
 'dorian':dict(off=0,cx=300,mir=False,items=[
   ([(95,140),(200,140),(200,300),(200,430),(135,430),(95,330)],88,250,420),
   ([(408,140),(502,140),(502,322),(480,322),(480,430),(425,430),(408,330)],500,200,310)]),
 'seraphine':dict(off=600,cx=900,mir=True,items=[
   ([(758,192),(836,192),(836,350),(850,360),(850,527),(760,527),(756,300)],(207,200,234),200,527)]),
 'penjaga':dict(off=600,cx=900,mir=True,items=[
   ([(748,232),(836,232),(836,436),(755,436),(748,400)],735,260,390)]),
 'pendeta':dict(off=1200,cx=1500,mir=False,items=[
   ([(1303,480),(1356,480),(1356,541),(1303,541)],1366,490,530),
   ([(1645,480),(1696,480),(1696,541),(1645,541)],1636,490,530)]),
}
def conv(p,off):return (p[0]-off+100,p[1]+250)
for k,c in CH.items():
    a=np.array(Image.open(f'{O}/{k}.png').convert('RGBA'));H,W=a.shape[:2];src=a.copy()
    off=c['off'];items=list(c['items'])
    if c['mir']:
        cx=c['cx']
        items+= [([(2*cx-x,y) for x,y in p],(sx if (sx is None or isinstance(sx,tuple)) else 2*cx-sx),y0,y1) for p,sx,y0,y1 in c['items']]
    for poly,sx,y0,y1 in items:
        pts=[conv(p,off) for p in poly];sxo=None if (sx is None or isinstance(sx,tuple)) else sx-off+100;Y0=y0+250;Y1=y1+250
        m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon(pts,fill=255);m=(np.array(m)>0)&(src[...,3]>128)
        ys=np.arange(Y0,Y1+1)
        if isinstance(sx,tuple):
            col=np.tile(np.array(list(sx)+[255],dtype=float),(len(ys),1))
        elif sx is None:
            # sampel dinamis: warna terang di luar tepi poligon (menjauh dari badan), menghindari garis tepi gelap
            left=(sum(p[0] for p in pts)/len(pts))<(c['cx']-off+100)
            col=[]
            for y in ys:
                xs=np.where(m[y])[0]
                if not len(xs):col.append(col[-1] if col else np.array([200,200,230,255.]));continue
                e=xs.min() if left else xs.max()
                rng=range(e-1,e-20,-1) if left else range(e+1,e+20)
                px=[src[y,x] for x in rng if 0<=x<W and src[y,x,3]>250 and src[y,x,:3].astype(int).sum()>420]
                col.append(np.median(px,axis=0) if px else (col[-1] if col else np.array([200,200,230,255.])))
            col=np.array(col,dtype=float)
        else:
            col=src[ys,sxo].astype(float)
        col=np.stack([medfilt(col[:,i],9) for i in range(4)],axis=1)
        for y in np.where(m.any(axis=1))[0]:
            v=col[min(max(y,Y0),Y1)-Y0].astype(np.uint8);v[3]=255
            xs=np.where(m[y])[0];a[y,xs]=v
    Image.fromarray(a).save(f'{A}/{k}.png',optimize=True)
    print(k,'ok')
# badan tanpa lengan sudah ada: mc_f_h, mc_f2_h
for k in ('mc_f','mc_f2'):
    shutil.copy(f'{A}/{k}_h.png',f'{A}/{k}.png');print(k,'<- bare')
