# v2.7.4: gambar ulang rambut MC cewek versi setelah diasingkan (mc_f2, mc_f2_h).
# - pita coklat lama di kiri kepala dihapus
# - blok persegi di sisi kanan wajah (ujung atas helai) diganti helai yang meruncing dari mahkota
# - rambut diberi gradasi, kilau mahkota, kilau helai, dan bayangan lembut di dekat wajah
# Jalankan dari akar proyek: python3 tools/gen_hair_f2.py (Pillow, numpy, scipy). Idempoten: selalu mulai dari tools/orig/<nama>_prehair.png
import numpy as np, os, shutil
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
A='public/assets/chars';S=4
def near(rgb,al,c,t=16):return (np.abs(rgb-np.array(c)).sum(axis=2)<t)&(al>200)
def crv(pts,k=14):
    P=[pts[0]]+list(pts)+[pts[-1]];o=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=[np.array(p,float) for p in P[i-1:i+3]]
        for t in np.linspace(0,1,k,endpoint=False):o.append(tuple(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3)))
    o.append(tuple(pts[-1]));return o
def run(name):
    img=np.array(Image.open(f'{A}/{name}.png').convert('RGBA')).astype(int);H,W=img.shape[:2]
    rgb=img[...,:3];al=img[...,3];yy,xx=np.mgrid[0:H,0:W]
    cA=near(rgb,al,(82,50,47),20);cB=near(rgb,al,(57,31,38),20)
    out=img.copy()
    # 1) pita coklat kiri: isi dengan warna rambut dan hapus garis tepinya
    strip=near(rgb,al,(98,68,47),30)&(xx<330)&(yy<330)&(yy>140)
    strip=ndi.binary_dilation(strip,iterations=4)&(al>0)&(xx<330)&(yy<330)&(yy>140)&(rgb.min(axis=2)<200)&~cA
    # 2) blok persegi kanan: kotak pada (470..520, 150..215) di dalam rambut
    box=(xx>=487)&(xx<=522)&(yy>=150)&(yy<=214)&(al>0)&(rgb.min(axis=2)<200)&~((rgb[...,0]>225)&(rgb[...,1]>180))
    fillA=strip|box
    out[fillA,0:3]=(82,50,47);out[fillA,3]=255
    # helai kanan baru: meruncing dari mahkota ke garis tepi lama di (492,215)
    ov=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(ov)
    def L(pts,w,col):
        q=[(x*S,y*S) for x,y in crv(pts)];d.line(q,fill=col,width=int(w*S),joint='curve')
        for x,y in (q[0],q[-1]):d.ellipse([x-w*S/2,y-w*S/2,x+w*S/2,y+w*S/2],fill=col)
    OL=(26,20,48,255)
    L([(478,128),(494,160),(497,190),(494,222)],3.4,OL)
    # 3) region rambut baru (setelah perbaikan) untuk shading
    R=(cA|cB|fillA)&(al>200)
    R=ndi.binary_opening(R,structure=np.ones((2,2)))|R&ndi.binary_erosion(R,iterations=1)
    R&=(al>200)
    t=np.clip((yy-70)/560.,0,1);sheen=.5+.5*np.sin(xx/34.+yy/130.)
    skin=(al>200)&(rgb[...,0]>225)&(rgb[...,1]>180)&(rgb[...,2]>150)
    ns=np.clip(ndi.gaussian_filter(skin.astype(float),8)*1.5,0,.38)
    isB=ndi.binary_dilation(cB,iterations=2)&R&~ndi.binary_erosion(cA,iterations=2)
    base=np.where(isB[...,None],np.array([58,31,38]),np.array([84,50,47])).astype(float)
    mod=(1.18-.34*t)+.06*sheen
    new=base*mod[...,None]*(1-ns[...,None])
    out[...,:3]=np.where(R[...,None],np.clip(new,0,255),out[...,:3]).astype(int)
    # 4) kilau (hanya di atas rambut kelas A)
    hv=Image.new('RGBA',(W*S,H*S),(0,0,0,0));h=ImageDraw.Draw(hv)
    def HLn(pts,w,col):
        q=[(x*S,y*S) for x,y in crv(pts)];h.line(q,fill=col,width=int(w*S),joint='curve')
    HL=(158,102,92,255);HL2=(124,76,70,255)
    HLn([(360,84),(404,74),(452,80),(492,104),(514,146)],5.5,HL2);HLn([(380,88),(420,80),(458,86),(486,104)],2.6,HL)
    HLn([(320,110),(296,170),(286,240),(283,330),(290,430),(297,520)],3.4,HL2);HLn([(326,150),(304,210),(296,290)],1.8,HL)
    HLn([(500,150),(514,200),(520,280),(522,380),(520,470)],3.2,HL2);HLn([(508,200),(515,260),(517,330)],1.6,HL)
    HLn([(520,450),(534,560),(546,660)],3.2,(92,52,60,255))   # kilau ekor belakang (gelap)
    ov=ov.resize((W,H),Image.LANCZOS);hv=hv.resize((W,H),Image.LANCZOS)
    for lay,mask in ((hv,cA|fillA),(ov,(cA|cB|fillA)|(al>0)&(yy<260)&(xx>470)&(xx<530))):
        la=np.array(lay);a=la[...,3:4].astype(float)/255*(ndi.binary_dilation(mask,iterations=1)&(al>0))[...,None]
        out[...,:3]=(out[...,:3]*(1-a)+la[...,:3]*a).astype(int)
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(f'{A}/{name}.png',optimize=True);print('ok',name)
if __name__=='__main__':
    os.makedirs('tools/orig',exist_ok=True)
    for n in('mc_f2','mc_f2_h'):
        b=f'tools/orig/{n}_prehair.png'
        if not os.path.exists(b):shutil.copy(f'{A}/{n}.png',b)
        shutil.copy(b,f'{A}/{n}.png');run(n)

# ---- v2.7.4b: rambut belakang kiri disamakan dengan kanan (massa gelap tebal di belakang badan, sampai bawah) ----
def mirror_left(name):
    img=np.array(Image.open(f'{A}/{name}.png').convert('RGBA')).astype(int);H,W=img.shape[:2]
    rgb=img[...,:3];al=img[...,3];yy,xx=np.mgrid[0:H,0:W]
    # massa kanan: semua piksel rambut (kelas A/B atau garis tepinya) di x>=462, y>=330, bukan kulit/kain
    hairc=near(rgb,al,(57,31,38),30)|near(rgb,al,(82,50,47),30)|((al>200)&(rgb[...,0]<52)&(rgb[...,2]<85))
    right=hairc&(xx>=462)&(yy>=330)
    right=ndi.binary_closing(right,iterations=4)&(xx>=462)&(yy>=330)
    # target kiri: bayangan cermin (x' = 800 - x), cermin pada sumbu x=400
    src=np.zeros((H,W),bool);src[:,:]=False
    mir=right[:,::-1]                                   # kolom x -> W-1-x (W=800 sumbu 400)
    mirc=img[:,::-1].copy()
    # blok krem sisa jubah dan emas tepinya di kiri
    cream=(al>0)&(xx<336)&(yy>=330)&(rgb.min(axis=2)>120)&(rgb[...,0]-rgb[...,2]<70)
    gold=(al>0)&(xx<336)&(yy>=330)&(rgb[...,0]>130)&(rgb[...,0]-rgb[...,2]>45)&(rgb[...,1]>90)
    blk=ndi.binary_dilation(cream|gold,iterations=2)&(xx<336)&(al>0)
    keep=(al>0)&~blk&(xx<336)       # piksel kiri yang dipertahankan (kunci rambut depan, bahu, tangan)
    tgt=mir&(xx<=338)&~keep
    for ch in range(4):img[...,ch]=np.where(tgt,mirc[...,ch],img[...,ch])
    # blok krem yang tidak tertutup massa: hapus
    left_over=blk&~tgt;img[left_over,3]=0
    Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(f'{A}/{name}.png',optimize=True);print('mirror',name,int(tgt.sum()))
if __name__=='__main__':
    for n in('mc_f2','mc_f2_h'):mirror_left(n)

def fill_gaps(name):
    img=np.array(Image.open(f'{A}/{name}.png').convert('RGBA')).astype(int);H,W=img.shape[:2]
    yy,xx=np.mgrid[0:H,0:W];al=img[...,3]>0
    cl=ndi.binary_closing(al,structure=np.ones((3,3)),iterations=14)
    gap=cl&~al&(xx<340)&(yy>300)&(yy<700)
    gap=ndi.binary_dilation(gap,iterations=1)&~al|gap
    img[gap,0:3]=(52,29,36);img[gap,3]=255
    Image.fromarray(img.astype(np.uint8)).save(f'{A}/{name}.png',optimize=True);print('gaps',name,int(gap.sum()))
if __name__=='__main__':
    for n in('mc_f2','mc_f2_h'):fill_gaps(n)
