# Pisahkan Pengawal menjadi badan tanpa lengan + tombak + perisai (v1.4).
# Sumber asli: tools/orig/pengawal.png. Jalankan dari akar proyek: python3 tools/gen_guard.py
# Keluaran: public/assets/chars/pengawal.png (tanpa lengan, tombak, perisai), public/assets/props/spear.png, public/assets/props/shield_g.png
import numpy as np
from PIL import Image, ImageDraw
src=Image.open('tools/orig/pengawal.png').convert('RGBA')
a=np.array(src);H,W=a.shape[:2];al=a[...,3]>0
def poly_mask(pts):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon(pts,fill=255);return np.array(m)>0
def ell_mask(cx,cy,rx,ry):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).ellipse([cx-rx,cy-ry,cx+rx,cy+ry],fill=255);return np.array(m)>0
def rect(x0,y0,x1,y1):
    m=np.zeros((H,W),bool);m[y0:y1+1,x0:x1+1]=True;return m
# cincin tombak: cari piksel abu cincin di sekitar (583,705)
ring=np.zeros((H,W),bool)
ys,xs=np.mgrid[0:H,0:W]
near=(xs-583)**2+(ys-705)**2<40**2
col=(a[...,:3].astype(int)==np.array([106,115,136])).all(axis=2)
rc=near&col
yy,xx=np.where(rc);print('cincin bbox',xx.min(),xx.max(),yy.min(),yy.max())
cx=(xx.min()+xx.max())/2;cy=(yy.min()+yy.max())/2;r=max(xx.max()-xx.min(),yy.max()-yy.min())/2+7
cx,cy,r=583,705,33
ringm=((xs-cx)**2+(ys-cy)**2<=r*r)
for c in ((170,180,196),(27,42,92),(36,58,122),(135,146,168)):
    ringm&=~(a[...,:3].astype(int)==np.array(c)).all(axis=2)
# tombak = tiang + mata + kerah + cincin
spear=(rect(572,160,594,1090)|poly_mask([(583,14),(615,150),(583,172),(551,150)])|rect(567,164,599,190)|ringm)&al
# perisai
shield=poly_mask([(130,520),(160,509),(205,503),(250,506),(299,516),(299,693),(285,716),(270,735),(250,754),(230,766),(213,773),(190,768),(160,745),(140,712),(131,690)])&al
shield&=~rect(0,0,W,502)
print('spear px',spear.sum(),'shield px',shield.sum())
def save_prop(mask,path):
    ys_,xs_=np.where(mask);x0,x1,y0,y1=xs_.min(),xs_.max(),ys_.min(),ys_.max()
    p=a.copy();p[~mask]=0
    Image.fromarray(p[y0:y1+1,x0:x1+1]).save(path,optimize=True)
    print(path,'origin',x0,y0,'size',x1-x0+1,y1-y0+1)
save_prop(spear,'public/assets/props/spear.png')
save_prop(shield,'public/assets/props/shield_g.png')
# badan tanpa lengan
b=a.copy()
clear=spear|shield|rect(224,443,296,700)|rect(507,443,571,700)
from scipy.ndimage import binary_dilation
clear=binary_dilation(clear|binary_dilation(shield,iterations=3),iterations=3)|rect(546,0,625,321)|rect(546,446,625,1100)
b[clear]=0
# bahu kanan tergigit tiang: salin cermin dari bahu kiri (setelah penghapusan)
for y in range(322,446):
    for x in range(564,600):
        b[y,x]=a[y,800-x]
# sisakan: bahu kanan hasil salinan tidak boleh terhapus
body=Image.fromarray(b)
# jubah di belakang lengan: terlihat saat lengan bergerak
INK=(36,26,72,255);CAPE=(27,42,92,255)
cape=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(cape)
L=[(232,395),(308,395),(308,842),(199,842)];R=[(492,395),(568,395),(601,842),(492,842)]
for P in (L,R):
    d.polygon(P,fill=CAPE)
d.line([(232,395),(199,842),(300,842)],fill=INK,width=6,joint='curve')
d.line([(568,395),(601,842),(500,842)],fill=INK,width=6,joint='curve')
out=Image.new('RGBA',(W,H),(0,0,0,0));out.alpha_composite(cape);out.alpha_composite(body)
# garis tepi badan di sisi kiri tempat perisai dan lengan dihapus
d2=ImageDraw.Draw(out);d2.line([(296,443),(296,696)],fill=INK,width=5)
out.save('public/assets/chars/pengawal.png',optimize=True)
print('ok')
