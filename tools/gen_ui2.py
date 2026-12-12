# v0.1g: ikon gear (pengaturan), gacha, dan kartu baru tier Epic-Immortal. Jalankan dari root proyek: python3 tools/gen_ui2.py (butuh Pillow)
import math
from PIL import Image,ImageDraw,ImageFilter
exec(open('tools/gen_icons.py').read().split('CARDS={')[0])
GD=(250,206,80);GD2=(190,130,30)
def star_pts(cx,cy,ro,ri,n=5,rot0=-math.pi/2):
    return [(cx+(ro if i%2==0 else ri)*math.cos(rot0+i*math.pi/n),cy+(ro if i%2==0 else ri)*math.sin(rot0+i*math.pi/n)) for i in range(n*2)]
def save(base,gl,path,bd=True):
    im=shadowed(base,gl) if bd else shadowed(Image.new('RGBA',(R,R),(0,0,0,0)),gl)
    im.resize((OUT,OUT),Image.LANCZOS).save(path,optimize=True)
# ---- gear ----
def u_gear(d):
    cx=cy=256;pts=[]
    for i in range(16):
        a0=i*math.pi/8;r=205 if i%2==0 else 150
        for da,rr in((-.16,r),(.16,r)):pts.append((cx+rr*math.cos(a0+da),cy+rr*math.sin(a0+da)))
    d.polygon(pts,fill=ST);d.ellipse([cx-150,cy-150,cx+150,cy+150],fill=ST);d.ellipse([cx-120,cy-120,cx+120,cy+120],fill=ST2)
    d.ellipse([cx-62,cy-62,cx+62,cy+62],fill=(20,12,28));d.arc([cx-150,cy-150,cx+150,cy+150],200,260,fill=(235,240,250),width=12)
# ---- gacha (tile) ----
def u_gacha(d):
    d.rounded_rectangle([90,250,422,440],26,fill=(110,60,40));d.rounded_rectangle([110,268,402,430],18,fill=(160,100,60))
    for x in(150,362):d.rectangle([x-12,250,x+12,440],fill=(230,205,120))
    d.polygon([(100,250),(130,150),(382,150),(412,250)],fill=(190,125,70));d.rectangle([100,240,412,262],fill=(110,60,40))
    d.rounded_rectangle([226,262,286,336],10,fill=GD);d.ellipse([244,282,268,306],fill=GD2)
    d.polygon(chaikin(star_pts(256,100,70,28),1),fill=(255,244,170))
    for x,y,s in((150,90,26),(366,100,30),(420,190,18),(92,190,18)):d.polygon(star_pts(x,y,s,s*.42,4),fill=(255,236,150))
save(badge((190,110,250),(60,24,100),(230,170,255)),drw(u_gacha),f'{O}/ui/gacha.png')
save(None,drw(u_gear),f'{O}/ui/gear.png',bd=False)
# ---- kartu baru: glyph + badge warna tier ----
TC=[((200,200,210),(60,60,70),(230,230,240)),((120,190,130),(30,70,40),(160,230,170)),((110,140,240),(30,40,110),(150,180,255)),((190,110,250),(60,20,100),(220,150,255)),
    ((250,200,80),(110,70,20),(255,225,130)),((240,90,90),(100,20,30),(255,140,140)),((255,255,255),(90,30,130),(255,200,255))]
def g_moon(d):
    d.ellipse([90,90,422,422],fill=(235,240,255));d.ellipse([160,70,470,380],fill=(0,0,0,0));d.ellipse([150,90,450,390],fill=(0,0,0,0))
    # potong bulan sabit: gambar ulang dengan mask
def moon_img():
    im=Image.new('RGBA',(R,R),(0,0,0,0));d=ImageDraw.Draw(im);d.ellipse([80,80,430,430],fill=(235,240,255,255))
    cut=Image.new('L',(R,R),0);ImageDraw.Draw(cut).ellipse([170,60,500,390],fill=255)
    a=im.split()[3];a=Image.eval(a,lambda p:p);from PIL import ImageChops
    im.putalpha(ImageChops.subtract(a,cut));d=ImageDraw.Draw(im);sword(d,-math.pi/3,ST,G,.7,18);return im
def g_petir(d):
    d.polygon([(300,50),(150,280),(250,280),(200,460),(380,210),(280,210)],fill=(150,220,255));d.polygon([(290,90),(190,260),(270,260),(240,380),(340,220),(260,220)],fill=W)
def g_benteng(d):
    for r,y in enumerate(range(150,400,62)):
        off=0 if r%2==0 else 45
        for x in range(90-off,430,90):d.rounded_rectangle([x+4,y+4,x+86,y+58],8,fill=(170,180,200),outline=(80,90,110),width=5)
    d.polygon([(90,150),(90,110),(130,110),(130,150)],fill=ST);d.polygon([(190,150),(190,110),(230,110),(230,150)],fill=ST);d.polygon([(290,150),(290,110),(330,110),(330,150)],fill=ST);d.polygon([(380,150),(380,110),(420,110),(420,150)],fill=ST)
def g_hisap(d):
    d.ellipse([140,100,372,320],fill=W);d.rounded_rectangle([190,280,322,380],18,fill=W)
    for x in(204,308):d.ellipse([x-38,190,x+38,266],fill=DK);d.ellipse([x-10,214,x+10,236],fill=(120,255,160))
    d.polygon([(256,270),(238,308),(274,308)],fill=DK)
    for x,y in((90,420),(420,430),(256,450)):d.polygon([(x,y-30),(x+10,y),(x,y+14),(x-10,y)],fill=(190,90,230))
def g_naga(d):
    flame(d,1.1,(255,90,40),256,290,1.1);flame(d,.8,(255,170,60),256,300);flame(d,.45,(255,240,160),256,320)
    d.polygon([(130,120),(190,190),(150,200)],fill=W);d.polygon([(382,120),(322,190),(362,200)],fill=W)
def g_hujan(d):
    for a in(-.5,0,.5):sword(d,math.pi+a*1.0 if False else -math.pi/4+a,ST,G,.8,20)
def g_aegis(d):
    p=chaikin([(256,70),(410,120),(406,280),(336,400),(256,450),(176,400),(106,280),(102,120)],2);d.polygon(p,fill=(250,235,160))
    q=chaikin([(256,110),(376,150),(372,272),(316,368),(256,404),(196,368),(140,272),(136,150)],2);d.polygon(q,fill=(240,200,90))
    d.rounded_rectangle([232,140,280,380],12,fill=W);d.rounded_rectangle([160,210,352,258],12,fill=W)
def g_waktu(d):
    d.polygon([(150,90),(362,90),(362,130),(290,256),(362,382),(362,422),(150,422),(150,382),(222,256),(150,130)],fill=(230,225,250))
    d.polygon([(190,130),(322,130),(256,236)],fill=(255,200,90));d.polygon([(256,290),(330,400),(182,400)],fill=(255,200,90))
    d.rectangle([130,70,382,92],fill=GD2);d.rectangle([130,420,382,442],fill=GD2)
def g_meteor(d):
    d.polygon([(420,70),(260,240),(300,290)],fill=(255,150,50));d.polygon([(400,110),(290,230),(310,260)],fill=(255,220,120))
    d.ellipse([130,230,330,430],fill=(110,80,70));d.ellipse([160,250,230,320],fill=(80,56,50));d.ellipse([240,330,290,380],fill=(80,56,50))
def g_ratu(d):
    d.ellipse([130,90,382,320],fill=(235,225,250));d.rounded_rectangle([190,280,322,390],18,fill=(235,225,250))
    for x in(204,308):d.ellipse([x-40,180,x+40,262],fill=DK);d.ellipse([x-12,206,x+12,232],fill=(255,70,110))
    d.polygon([(256,270),(236,312),(276,312)],fill=DK)
    d.polygon([(150,110),(180,40),(220,100),(256,30),(292,100),(332,40),(362,110)],fill=GD)
def g_kubah(d):
    d.pieslice([70,90,442,460],180,360,fill=(110,170,230));d.pieslice([110,130,402,420],180,360,fill=(190,225,255))
    d.rectangle([70,275,442,310],fill=ST);d.rectangle([236,130,276,276],fill=W)
    d.polygon(star_pts(256,380,48,20),fill=(255,240,170))
def g_akhir(d):
    d.ellipse([90,90,422,422],fill=(50,10,80))
    for i,(r,w) in enumerate(((160,24),(112,22),(64,20))):d.arc([256-r,256-r,256+r,256+r],30+i*60,340-i*10,fill=(230,170,255),width=w)
    d.polygon(chaikin(star_pts(256,256,70,28,8),1),fill=(255,90,150));d.ellipse([226,226,286,286],fill=W)
def g_surga(d):
    for r in(190,150):d.ellipse([256-r,256-r,256+r,256+r],outline=(255,245,190),width=8)
    d.rounded_rectangle([222,100,290,412],16,fill=W);d.rounded_rectangle([100,222,412,290],16,fill=W)
    for i in range(8):
        a=i*math.pi/4;d.polygon([(256+230*math.cos(a),256+230*math.sin(a)),(256+190*math.cos(a+.08),256+190*math.sin(a+.08)),(256+190*math.cos(a-.08),256+190*math.sin(a-.08))],fill=(255,236,150))
def g_takdir(d):
    sword(d,-math.pi/4,ST,G);sword(d,math.pi/4,ST,G)
    d.polygon(chaikin(star_pts(256,256,60,24,8),1),fill=(255,120,200))
NEW={'bulan':(None,3),'petir':(g_petir,3),'benteng':(g_benteng,3),'hisap':(g_hisap,3),'naga':(g_naga,4),'hujan':(g_hujan,4),'aegis':(g_aegis,4),'waktu':(g_waktu,4),
     'meteor_m':(g_meteor,5),'ratu':(g_ratu,5),'kubah':(g_kubah,5),'akhir':(g_akhir,6),'surga':(g_surga,6),'takdir':(g_takdir,6)}
for k,(fn,t) in NEW.items():
    c1,c2,rg=TC[t];gl=moon_img() if fn is None else drw(fn);im=shadowed(badge(c1,c2,rg),gl);d2=ImageDraw.Draw(im)
    for i in range(t-1):d2.polygon(star_pts(100+i*58,452,26,12),fill=(255,236,150))
    im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/cards/{k}.png',optimize=True)
print('ok')
