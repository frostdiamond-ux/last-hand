# v2.7.3: pose dramatis tokoh utama untuk splash kartu Immortal: chars/<mc>_takdir.png, _surga.png, _akhir.png (4 pakaian x 3 kartu).
# Jalankan dari akar proyek: python3 tools/gen_pose_mc.py (butuh Pillow)
import math
from PIL import Image,ImageDraw
A='public/assets/chars';S=2;OL=(32,22,64);OY=0   # OY = ruang tambahan di atas kanvas (dipakai pose takdir supaya pedang besar tidak terpotong)
def P(pts):return [(x*S,(y+OY)*S) for x,y in pts]
def arm(d,pts,sleeve,cuff,skin,w=44):
    pp=P(pts);W=w*S
    for col,ww in((OL,W+14*S),(sleeve,W)):
        d.line(pp,fill=col,width=int(ww),joint='curve')
        for x,y in pp:d.ellipse([x-ww/2,y-ww/2,x+ww/2,y+ww/2],fill=col)
    (x0,y0),(x1,y1)=pp[-2],pp[-1];a=math.atan2(y1-y0,x1-x0);cx,cy=x1-32*S*math.cos(a),y1-32*S*math.sin(a)
    d.line([(cx-math.sin(a)*W/2,cy+math.cos(a)*W/2),(cx+math.sin(a)*W/2,cy-math.cos(a)*W/2)],fill=cuff,width=int(11*S))
    hr=28*S;d.ellipse([x1-hr-4*S,y1-hr-4*S,x1+hr+4*S,y1+hr+4*S],fill=OL);d.ellipse([x1-hr,y1-hr,x1+hr,y1+hr],fill=skin)
def glow(L,x,y,r,col,a=30):
    g=Image.new('RGBA',L.size,(0,0,0,0));gd=ImageDraw.Draw(g)
    for i in range(12,0,-1):
        rr=r*S*i/12;gd.ellipse([x*S-rr,(y+OY)*S-rr,x*S+rr,(y+OY)*S+rr],fill=col+(int(a*(13-i)/12),))
    L.alpha_composite(g)
def star(d,cx,cy,ro,ri,n,fill,rot=-math.pi/2,out=None):
    pts=[(cx*S+(ro if i%2==0 else ri)*S*math.cos(rot+i*math.pi/n),(cy+OY)*S+(ro if i%2==0 else ri)*S*math.sin(rot+i*math.pi/n)) for i in range(n*2)]
    d.polygon(pts,fill=fill,outline=out)
def sword(d,x,y,ang,ln,col=(240,246,255),glowc=(255,220,100)):
    c,s=math.cos(ang),math.sin(ang);nx,ny=-s,c
    d.polygon(P([(x+nx*10,y+ny*10),(x+c*ln+nx*10,y+s*ln+ny*10),(x+c*(ln+34),y+s*(ln+34)),(x+c*ln-nx*10,y+s*ln-ny*10),(x-nx*10,y-ny*10)]),fill=col,outline=OL)
    d.line(P([(x+c*8,y+s*8),(x+c*(ln-6),y+s*(ln-6))]),fill=glowc,width=3*S)
    d.line(P([(x-nx*30+c*2,y-ny*30+s*2),(x+nx*30+c*2,y+ny*30+s*2)]),fill=OL,width=14*S);d.line(P([(x-nx*30,y-ny*30),(x+nx*30,y+ny*30)]),fill=(228,186,80),width=8*S)
V={ # nama: (bahu kiri, bahu kanan, warna lengan, manset)
 'mc_f':((338,392),(470,392),(242,238,250),(40,52,140)),
 'mc_f2':((338,392),(470,392),(224,208,180),(110,78,50)),
 'mc_m':((312,352),(496,352),(36,30,70),(232,190,90)),
 'mc_m2':((318,340),(486,340),(112,92,70),(214,196,150))}
SK=(252,217,191)
def bigsword(d,x,y,ang,ln,hw=19):
    # pedang besar: bilah lebar meruncing, alur tengah menyala, pelindung emas besar, gagang panjang. (x,y) = titik genggam
    c,s=math.cos(ang),math.sin(ang);nx,ny=-s,c
    def q(a,b):return (x+c*a+nx*b,y+s*a+ny*b)
    d.polygon(P([q(-90,-9),q(-90,9),q(24,9),q(24,-9)]),fill=(92,60,34),outline=OL)          # gagang
    d.polygon(P([q(-84,-8),q(-100,0),q(-84,8),q(-72,0)]),fill=(228,186,80),outline=OL)       # pommel
    d.polygon(P([q(18,-58),q(34,-58),q(40,0),q(34,58),q(18,58),q(12,0)]),fill=(228,186,80),outline=OL)   # pelindung
    d.polygon(P([q(34,-hw),q(ln*.72,-hw),q(ln,0),q(ln*.72,hw),q(34,hw)]),fill=(238,246,255),outline=OL)   # bilah
    d.polygon(P([q(34,-hw),q(ln*.72,-hw),q(ln,0),q(34,0)]),fill=(206,222,244))                 # sisi gelap bilah
    d.line(P([q(44,0),q(ln*.9,0)]),fill=(255,214,90),width=5*S)                               # alur menyala
    d.line(P([q(34,-hw),q(ln*.72,-hw),q(ln,0)]),fill=(255,255,255),width=3*S)
def takdir(bg,fg,L,R,sl,cf):
    cx,cy=400,-150;glow(bg,cx,cy,380,(255,210,80),40);d=ImageDraw.Draw(bg)
    for i in range(20):a=i*math.pi/10;d.polygon(P([(cx+70*math.cos(a-.06),cy+70*math.sin(a-.06)),(cx+(520 if i%2==0 else 380)*math.cos(a),cy+(520 if i%2==0 else 380)*math.sin(a)),(cx+70*math.cos(a+.06),cy+70*math.sin(a+.06))]),fill=(255,226,120,140))
    d=ImageDraw.Draw(fg)
    hl=(L[0]-55,L[1]-300);hr=(R[0]+55,R[1]-300)   # tangan terangkat tinggi, pedang bersilang di atas kepala
    bigsword(d,hl[0],hl[1],-math.radians(58),330);bigsword(d,hr[0],hr[1],-math.radians(122),330)
    glow(fg,cx,cy-20,110,(255,236,150),60);d=ImageDraw.Draw(fg)
    arm(d,[L,(L[0]-45,L[1]-150),hl],sl,cf,SK);arm(d,[R,(R[0]+45,R[1]-150),hr],sl,cf,SK)
def surga(bg,fg,L,R,sl,cf):
    glow(bg,400,420,360,(150,230,255),36);d=ImageDraw.Draw(bg)
    for s in(-1,1):   # sayap cahaya
        for k in range(6):
            a=math.radians(-95+k*22);rr=180+k*30
            pts=[(400+s*40,380),(400+s*(70+rr*math.cos(a+math.pi/2)*-0+rr*.9),380-rr*.9*math.sin(math.radians(60-k*15))-40),(400+s*(110+rr*.75),380+k*10+20)]
            d.polygon(P(pts),fill=(236,250,255,200-k*16),outline=(120,200,240,255))
    d.ellipse(P([(318,2),(482,26)])[0]+P([(318,2),(482,26)])[1],outline=(255,236,140,255),width=9*S)   # halo
    d=ImageDraw.Draw(fg)
    arm(d,[L,(L[0]-110,L[1]-10),(L[0]-210,L[1]-70)],sl,cf,SK);arm(d,[R,(R[0]+110,R[1]-10),(R[0]+210,R[1]-70)],sl,cf,SK)
    for x,y in((L[0]-210,L[1]-100),(R[0]+210,R[1]-100)):glow(fg,x,y,70,(200,245,255),60);star(d,x,y,38,12,4,(255,255,255,235))
def akhir(bg,fg,L,R,sl,cf):
    glow(bg,420,500,380,(200,30,120),34);d=ImageDraw.Draw(bg)
    for i in range(12):a=i*math.pi/6+.2;d.polygon(P([(400+60*math.cos(a-.1),480+60*math.sin(a-.1)),(400+(360 if i%2==0 else 260)*math.cos(a),480+(360 if i%2==0 else 260)*math.sin(a)),(400+60*math.cos(a+.1),480+60*math.sin(a+.1))]),fill=(150,20,90,120))
    d=ImageDraw.Draw(fg);ox,oy=R[0]+250,R[1]-20
    glow(fg,ox,oy,120,(220,40,140),70);d=ImageDraw.Draw(fg)
    d.ellipse(P([(ox-58,oy-58),(ox+58,oy+58)])[0]+P([(ox-58,oy-58),(ox+58,oy+58)])[1],fill=(30,6,40,255),outline=(255,90,170,255),width=8*S)
    star(d,ox,oy,40,13,4,(255,120,190,255),math.pi/4);d.ellipse(P([(ox-14,oy-14),(ox+14,oy+14)])[0]+P([(ox-14,oy-14),(ox+14,oy+14)])[1],fill=(255,240,250,255))
    arm(d,[R,(R[0]+120,R[1]+10),(R[0]+205,R[1]-10)],sl,cf,SK)
    arm(d,[L,(L[0]-70,L[1]+90),(L[0]-120,L[1]+200)],sl,cf,SK)   # tangan kiri mengepal ke belakang
import sys
ONLY=[a for a in sys.argv[1:] if not a.startswith('--')]   # contoh: python3 tools/gen_pose_mc.py mc_f2 --pose=takdir
POSES=[a[7:] for a in sys.argv[1:] if a.startswith('--pose=')]
for name,(L,R,sl,cf) in V.items():
    if ONLY and name not in ONLY:continue
    base=Image.open(f'{A}/{name}.png').convert('RGBA');W,H=base.size
    for pose,fn in(('takdir',takdir),('surga',surga),('akhir',akhir)):
        if POSES and pose not in POSES:continue
        OY=270 if pose=='takdir' else 0
        bg=Image.new('RGBA',(W*S,(H+OY)*S),(0,0,0,0));fg=Image.new('RGBA',(W*S,(H+OY)*S),(0,0,0,0))
        fn(bg,fg,L,R,sl,cf)
        bg=bg.resize((W,H+OY),Image.LANCZOS);fg=fg.resize((W,H+OY),Image.LANCZOS)
        b2=Image.new('RGBA',(W,H+OY),(0,0,0,0));b2.paste(base,(0,OY))
        out=Image.alpha_composite(Image.alpha_composite(bg,b2),fg)
        if OY:   # kecilkan supaya tinggi tetap 1120 (dasar rata bawah), tokoh tampak sedikit lebih kecil tapi pedang utuh
            k=H/(H+OY);o2=out.resize((round(W*k),H),Image.LANCZOS);out=Image.new('RGBA',(W,H),(0,0,0,0));out.paste(o2,((W-o2.width)//2,0))
        out.save(f'{A}/{name}_{pose}.png',optimize=True)
    print('ok',name)
