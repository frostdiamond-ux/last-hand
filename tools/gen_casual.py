# Sprite MC tanpa jubah kerajaan (pakaian santai, setelah diasingkan): python3 tools/gen_casual.py
import numpy as np, colorsys
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
A='public/assets/chars'
def recolor(a,sel,fn):
    px=a[...,:3].astype(float)/255
    idx=np.argwhere(sel)
    for y,x in idx:
        h,l,s=colorsys.rgb_to_hls(*px[y,x]);r,g,b=fn(h,l,s);a[y,x,:3]=(np.array([r,g,b])*255).astype(np.uint8)
def casual_tone(a):
    rgb=a[...,:3].astype(int);al=a[...,3]
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
    gold=(al>0)&(r>180)&(g>140)&(b<140)&(r-b>70)
    blue=(al>0)&(b>r+35)&(b>g+15)
    white=(al>0)&(rgb.min(axis=2)>190)
    return gold,blue,white
# ---- cowok: kepala/kerah dari sprite asli, badan digambar ulang (jaket santai, celana, sepatu kulit)
a=np.array(Image.open(f'{A}/mc_m.png').convert('RGBA'));H,W=a.shape[:2]
yy,xx=np.mgrid[0:H,0:W]
a[yy>=335,3]=0
a[(yy>=290)&((xx<312)|(xx>488)),3]=0
a[(yy>=300)&((xx<335)|(xx>465)),3]=0
_r=a[...,:3].astype(int)
cw=(a[...,3]>0)&(_r.min(axis=2)>205)&((_r[...,0]-_r[...,2])<12)&(yy>=262)
recolor(a,cw,lambda h,l,s:colorsys.hls_to_rgb(.09,min(.8,l*.85),.3))
gold,blue,white=casual_tone(a)
recolor(a,gold&(yy>=262),lambda h,l,s:colorsys.hls_to_rgb(.08,max(.28,l*.7),.35))
recolor(a,blue&(yy>=262),lambda h,l,s:colorsys.hls_to_rgb(.08,max(.22,l*.55),.3))
head=Image.fromarray(a)
S=3;cx=400
big=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(big)
OL=(34,28,44,255);SK=(252,217,191,255)
def P(pts,fill,w=6):
    q=[(x*S,y*S) for x,y in pts]
    d.polygon(q,fill=fill);d.line(q+[q[0]],fill=OL,width=w*S//2,joint='curve')
def mir(pts):return [(2*cx-x,y) for x,y in pts]
SL=(112,92,70,255);SL2=(92,74,56,255);JK=(62,56,84,255);JK2=(48,42,68,255);SH=(228,212,186,255);TR=(78,64,56,255);BT=(98,70,50,255);BT2=(70,50,38,255);TAN=(170,134,92,255)
# kaki + sepatu
for m in (lambda p:p,mir):
    P(m([(326,730),(394,730),(392,880),(330,880)]),TR)
    P(m([(322,868),(396,868),(394,1010),(404-8,1034),(300,1034),(296,1010),(322,990)]),BT)
    P(m([(322,868),(396,868),(396,894),(322,894)]),TAN)
    P(m([(296,1010),(404-8,1010),(396,1038),(292,1038)]),BT2)
# lengan (digambar oleh rig.js sebagai lengan dua ruas yang bergerak; tidak di PNG)
for m in ():
    P(m([(306,338),(332,334),(340,430),(332,560),(318,664),(274,656),(284,560),(290,430)]),SL)
    P(m([(268,626),(322,634),(318,664),(274,656)]),SL2)
    dd=ImageDraw.Draw(big)
for m in ():
    q=[(x*S,y*S) for x,y in m([(296,678)])]
    d.ellipse([q[0][0]-24*S,q[0][1]-26*S,q[0][0]+24*S,q[0][1]+26*S],fill=SK,outline=OL,width=3*S)
# badan/jaket
P([(300,336),(400-40,326),(400+40,326),(500,336),(496,440),(484,600),(492,770),(400,790),(308,770),(316,600),(304,440)],JK)
P([(400-42,327),(400,420),(400+42,327),(400+26,500),(400-26,500)],SH,5)
d.line([(400*S,420*S),(400*S,780*S)],fill=JK2,width=5*S)
for k in range(4):
    yk=470+k*52;d.ellipse([(394)*S,(yk)*S,(406)*S,(yk+12)*S],fill=(176,142,96,255),outline=OL,width=3)
# ikat pinggang
P([(312,640),(488,640),(490,676),(310,676)],(96,66,44,255),5)
P([(382,642),(418,642),(418,674),(382,674)],(200,170,100,255),5)
big=big.resize((W,H),Image.LANCZOS)
out=Image.new('RGBA',(W,H),(0,0,0,0));out.alpha_composite(big);out.alpha_composite(head)
out.save(f'{A}/mc_m2.png')
# ---- cewek (badan penuh dan versi tanpa lengan bawaan 'mc_f_h')
for src,dst in [('mc_f','mc_f2'),('mc_f_h','mc_f2_h')]:
 a=np.array(Image.open(f'{A}/{src}.png').convert('RGBA'));H,W=a.shape[:2];yy,xx=np.mgrid[0:H,0:W]
 rem=(xx<228)&(yy>385)&(a[...,3]>0)
 _q=a[...,:3].astype(int);_cape=((_q.min(axis=2)>140)|((_q[...,0]>170)&(_q[...,2]<130)&(xx<335))|((_q[...,2]>_q[...,0]+15)&(_q.min(axis=2)>100)))
 rem|=(xx<350)&(yy>660)&(a[...,3]>0)&_cape
 hand=(xx-240)**2+(yy-665)**2<36**2
 a[rem&~hand,3]=0
 orig=np.array(Image.open(f'{A}/{src}.png').convert('RGBA'));h2=(xx-240)**2+(yy-665)**2<30**2
 _o=orig[...,:3].astype(int);_sk=h2&(_o[...,0]>235)&(_o[...,1]>195)&(_o[...,2]>165)&((_o[...,0]-_o[...,2])>35)
 a[_sk]=orig[_sk]
 _a=a[...,:3].astype(int);_skin=(_a[...,0]>235)&(_a[...,1]>195)&(_a[...,2]>165)&((_a[...,0]-_a[...,2])>35)
 _box=(xx>=195)&(xx<=292)&(yy>=630)&(yy<=705)&(a[...,3]>0)&~_skin&(_a.max(axis=2)>90)
 a[_box,3]=0
 a[(xx<292)&(yy>=700),3]=0
 a[(xx>=272)&(xx<=305)&(yy>=642)&(yy<=705)&(a[...,3]>0)&(_a.max(axis=2)<140),3]=0
 a[(xx<240)&(yy>=700),3]=0
 a[(xx>=268)&(xx<=304)&(yy>=640)&(yy<=700)&(((xx-240)**2+(yy-667)**2)>=33**2),3]=0
 _al=a[...,3]>0;_op=ndi.binary_opening(_al,structure=np.ones((9,9)));_reg=(xx<340)&(yy>=640)&~(((xx-240)**2+(yy-667)**2)<34**2)
 a[_reg&_al&~_op,3]=0
 gold,blue,white=casual_tone(a)
 white&=(yy>330)
 recolor(a,white,lambda h,l,s:colorsys.hls_to_rgb(.09,min(.84,l*.9),.35))
 recolor(a,gold,lambda h,l,s:colorsys.hls_to_rgb(.08,max(.3,l*.7),.35))
 recolor(a,blue,lambda h,l,s:colorsys.hls_to_rgb(.07,max(.2,l*.5),.35))
 Image.fromarray(a).save(f'{A}/{dst}.png')
# kepala tetap sama: kunci wajah/rambut diganti alias di faces.js
 print('ok')
