# MC cewek tanpa selongsong lengan dan telapak bawaan (dipakai saat memegang senjata): python3 tools/gen_bare.py
# Lengan diganti lengan gambar rig.js, jadi lengan bawaan dihapus supaya tidak dobel.
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
A='public/assets/chars'
im=Image.open(f'{A}/mc_f.png').convert('RGBA');a=np.array(im);H,W=a.shape[:2]
rgb=a[...,:3].astype(int)
def poly(pts):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon(pts,fill=255);return np.array(m)>0
# rambut (cokelat) yang melintas di depan lengan: dilindungi
brown=(rgb[...,0]>45)&(rgb[...,0]<135)&(rgb[...,0]>rgb[...,2]+12)&(rgb[...,1]<rgb[...,0]*.66)&(a[...,3]>200)
# ---- kiri: jubah lavender di belakang lengan
PL=poly([(270,420),(300,411),(357,437),(347,470),(342,580),(330,596),(332,628),(326,650),(300,650),(268,682),(262,720),(215,720),(215,640),(232,600),(250,540),(266,470)])
# ---- kanan: rambut cokelat di belakang lengan
PR=poly([(497,376),(526,410),(545,500),(560,590),(575,628),(580,692),(538,692),(538,648),(470,646),(466,650),(462,560),(462,470),(445,440),(445,437),(494,418)])
def row_fill(P,prot,colfn):
    out=a.copy()
    ys=np.where(P.any(axis=1))[0]
    for y in ys:
        xs=np.where(P[y]&~prot[y])[0]
        if not len(xs):continue
        out[y,xs]=colfn(y,xs)
    return out
prot=ndi.binary_dilation(brown&(PL|PR),iterations=4)
# kiri: sampel warna jubah tepat di sisi kiri tepi poligon tiap baris
def left_col(y,xs):
    x0=np.where(PL[y])[0].min()
    c=None
    for x in range(x0-1,x0-40,-1):
        p=a[y,x]
        if p[3]>250 and p[:3].min()>195:c=p.copy();break
    if c is None:c=np.array([219,217,236,255],dtype=np.uint8)
    return np.tile(c,(len(xs),1))
from scipy.signal import medfilt
LC={}
for y in np.where(PL.any(axis=1))[0]:
    LC[y]=left_col(y,[0])[0].astype(float)
ys=sorted(LC);arr=np.array([LC[y] for y in ys])
arr=np.stack([medfilt(arr[:,i],41) for i in range(4)],axis=1)
LS={y:arr[i].astype(np.uint8) for i,y in enumerate(ys)}
left_col2=lambda y,xs:np.tile(LS[y],(len(xs),1))
out=row_fill(PL,prot,left_col2)
a=out
# kanan: rambut. Warna dasar dari rambut di atas lengan; tepi kanan diinterpolasi
def edge(y):
    xs=np.where(a[y,:,3]>40)[0];xs=xs[xs>470];return xs.max() if len(xs) else None
base=a[400,545].copy()
print('warna rambut',base,'tepi y=395',edge(395),'tepi y=700',edge(700))
y0,y1=395,700;x0,x1=edge(y0),edge(y1)
oc=a[395,x0-1].copy();print('tepi',oc)
def right_col(y,xs):
    xr=x0+(x1-x0)*(y-y0)/(y1-y0)
    c=np.tile(base,(len(xs),1))
    keep=xs<xr
    res=a[y,xs].copy()
    res[keep]=base
    ol=(xs>=xr-3)&(xs<xr)
    res[ol]=oc
    res[xs>=xr]=(0,0,0,0)
    return res
out=row_fill(PR,prot,right_col)
a=out
for (xa,xb) in ((262,340),(455,540)):
    for y in range(626,676):
        for x in range(xa,xb):
            p=a[y,x]
            if p[0]>150 and p[1]>110 and p[2]<150 and p[3]>200 and (p[0]-p[2])>60:
                a[y,x]=a[678,x]
for y in range(628,646):
    for x in range(498,548):
        p=a[y,x]
        if p[3]>40 and p[0]>90 and (int(p[0])-int(p[2]))>35:a[y,x]=base
Image.fromarray(a).save(f'{A}/mc_f_h.png')
bg=Image.new('RGBA',(W,H),(40,40,70,255));bg.alpha_composite(Image.fromarray(a));bg.crop((150,280,700,900)).save('/home/claude/f_bare.png')
