# v2.6: ikon tiket (ui/tiket.png) dan 6 ikon kartu Combine baru (cards/ev_*.png). Jalankan dari root proyek: python3 tools/gen_v26.py (butuh Pillow)
import math,random
from PIL import Image,ImageDraw,ImageFilter,ImageChops
exec(open('tools/gen_icons.py').read().split('CARDS={')[0])
OL=(26,14,44)   # warna garis tepi gelap, sama dengan ikon ev_api / ev_petir
def star_pts(cx,cy,ro,ri,n=5,rot0=-math.pi/2):
    return [(cx+(ro if i%2==0 else ri)*math.cos(rot0+i*math.pi/n),cy+(ro if i%2==0 else ri)*math.sin(rot0+i*math.pi/n)) for i in range(n*2)]
def layer():return Image.new('RGBA',(R,R),(0,0,0,0))
def finish(gl,glow,path,w=15):
    """garis tepi gelap + cahaya lembut di belakang glyph, lalu kecilkan ke 128px"""
    a=gl.split()[3]
    ol=Image.new('RGBA',(R,R),OL+(255,));ol.putalpha(a.filter(ImageFilter.MaxFilter(w)))
    ha=a.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(28))
    halo=Image.new('RGBA',(R,R),glow+(255,));halo.putalpha(ha.point(lambda p:int(p*.7)))
    sh=Image.new('RGBA',(R,R),(0,0,0,0));sh.putalpha(ol.split()[3].filter(ImageFilter.GaussianBlur(6)).point(lambda p:int(p*.45)));sh=ImageChops.offset(sh,0,7)
    out=Image.alpha_composite(Image.alpha_composite(Image.alpha_composite(halo,sh),ol),gl)
    out.resize((OUT,OUT),Image.LANCZOS).save(path,optimize=True)
def poly(d,pts,fill,smooth=0):
    d.polygon(chaikin(pts,smooth) if smooth else pts,fill=fill)
def lerp(a,b,t):return tuple(int(a[i]*(1-t)+b[i]*t) for i in range(3))
def vgrad(box,c1,c2,mask_draw):
    """isi bentuk (digambar di mask_draw pada layer L) dengan gradien vertikal c1 -> c2"""
    x0,y0,x1,y1=box;m=Image.new('L',(R,R),0);mask_draw(ImageDraw.Draw(m))
    g=Image.new('RGBA',(R,R),(0,0,0,0));gd=ImageDraw.Draw(g)
    for y in range(int(y0),int(y1)+1):gd.line([(0,y),(R,y)],fill=lerp(c1,c2,(y-y0)/max(1,y1-y0))+(255,))
    g.putalpha(ImageChops.multiply(g.split()[3],m));return g
def comp(base,*ims):
    for i in ims:base=Image.alpha_composite(base,i)
    return base

# ---------------- tiket (ikon UI, gaya lencana bulat seperti hadiah/ransel) ----------------
def ticket_layer():
    L=layer();d=ImageDraw.Draw(L)
    GOLD=(250,206,80);GOLD2=(214,150,40);DEEP=(120,64,24)
    d.rounded_rectangle([74,162,438,350],34,fill=DEEP)
    d.rounded_rectangle([84,170,428,340],28,fill=GOLD2)
    d.rounded_rectangle([88,172,424,326],26,fill=GOLD)
    d.rounded_rectangle([108,192,404,306],14,outline=GOLD2,width=6)
    for x in(74+8,438-8):   # takik tiket di kiri dan kanan
        d.ellipse([x-30,256-30,x+30,256+30],fill=(0,0,0,0))
    for y in range(196,318,22):d.rounded_rectangle([326,y,340,y+11],4,fill=GOLD2)   # garis sobekan
    d.polygon(chaikin(star_pts(214,250,66,28),1),fill=(255,248,200));d.polygon(chaikin(star_pts(214,250,66,28),1),outline=GOLD2)
    for i,(w,y) in enumerate(((52,226),(40,252),(48,278))):d.rounded_rectangle([356,y,356+w,y+10],5,fill=DEEP)
    d.arc([100,176,420,330],200,262,fill=(255,255,255),width=7)
    return L.rotate(11,Image.BICUBIC,center=(256,256))
im=shadowed(badge((190,110,250),(54,22,92),(250,206,80)),ticket_layer())
im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/ui/tiket.png',optimize=True)

# ---------------- ev_racun: Hujan Racun ----------------
def g_racun():
    L=layer();d=ImageDraw.Draw(L)
    cl=[(120,250),(116,200),(158,164),(206,176),(236,132),(300,128),(338,170),(396,166),(430,206),(420,262),(380,282),(150,282)]
    cloud=chaikin(cl,3)
    L=comp(L,vgrad((100,120,440,290),(150,200,110),(70,110,70),lambda m:m.polygon(cloud,fill=255)));d=ImageDraw.Draw(L)
    d.arc([150,150,300,250],200,290,fill=(210,245,170),width=9)   # kilau awan
    for x,y,s in((192,330,1.0),(262,372,1.25),(332,326,1.0),(222,420,.85),(380,388,.8)):
        dp=[(x,y-52*s),(x+26*s,y-4*s),(x+30*s,y+16*s),(x+18*s,y+40*s),(x,y+48*s),(x-18*s,y+40*s),(x-30*s,y+16*s),(x-26*s,y-4*s)]
        d.polygon(chaikin(dp,2),fill=(110,220,70));d.ellipse([x-14*s,y+2*s,x-2*s,y+22*s],fill=(210,255,170))
        d.polygon(chaikin([(x+4*s,y+18*s),(x+22*s,y+14*s),(x+14*s,y+36*s),(x,y+40*s)],1),fill=(60,150,40))
    # tengkorak kecil di awan
    d.ellipse([228,196,286,252],fill=(232,238,220));d.rounded_rectangle([240,240,274,266],8,fill=(232,238,220))
    d.ellipse([240,214,254,232],fill=(40,70,40));d.ellipse([260,214,274,232],fill=(40,70,40))
    for x in(250,257,264):d.line([(x,248),(x,262)],fill=(40,70,40),width=3)
    return L
finish(g_racun(),(110,230,80),f'{O}/cards/ev_racun.png')

# ---------------- ev_bara: Badai Bara ----------------
def g_bara():
    L=layer();d=ImageDraw.Draw(L)
    # corong api: tumpukan elips yang menyempit ke bawah, makin ke atas makin terang
    rows=[(130,206,36,(255,86,40)),(172,188,32,(255,106,40)),(214,168,28,(255,128,44)),(254,146,25,(255,150,50)),(292,124,22,(255,176,60)),(328,100,19,(255,200,80)),(360,76,16,(255,224,110)),(388,54,13,(255,240,150))]
    for i,(y,w,h,c) in enumerate(rows):
        off=math.sin(i*.9)*18
        d.ellipse([256+off-w,y-h,256+off+w,y+h],fill=c)
    # pusaran gelap di tepi
    for i,(y,w,h,c) in enumerate(rows):
        off=math.sin(i*.9)*18
        d.arc([256+off-w+6,y-h+4,256+off+w-6,y+h-4],20,160,fill=(190,40,20),width=7)
    # bara melayang
    rnd=random.Random(7)
    for x,y,s in((120,150,13),(392,120,15),(430,230,11),(86,260,11),(350,60,10),(160,70,12),(402,330,10),(110,350,9),(300,430,10)):
        d.polygon(chaikin(star_pts(x,y,s,s*.45,4),1),fill=(255,214,90))
    # bara besar menyala di dasar
    d.ellipse([228,396,284,452],fill=(255,170,50));d.ellipse([242,410,270,438],fill=(255,240,160))
    return L
finish(g_bara(),(255,120,40),f'{O}/cards/ev_bara.png')

# ---------------- ev_kutuk: Kutukan Zirah ----------------
def g_kutuk():
    L=layer();d=ImageDraw.Draw(L)
    for sx in(1,-1):   # bahu zirah (pauldron): pelat miring ke luar
        P=[(256+sx*66,104),(256+sx*140,116),(256+sx*178,170),(256+sx*164,216),(256+sx*104,204),(256+sx*74,160)]
        pl=chaikin(P,2)
        L=comp(L,vgrad((60,96,452,224),(176,188,214),(80,92,126),lambda m,pl=pl:m.polygon(pl,fill=255)));d=ImageDraw.Draw(L)
        d.line(chaikin([(256+sx*96,128),(256+sx*140,136),(256+sx*156,176)],2),fill=(236,242,252),width=8)
        d.line([(256+sx*92,172),(256+sx*150,190)],fill=(60,70,104),width=6)
    body=chaikin([(184,112),(226,104),(256,136),(286,104),(328,112),(364,190),(350,300),(380,410),(256,448),(132,410),(162,300),(148,190)],2)
    L=comp(L,vgrad((130,100,382,450),(166,178,206),(70,82,116),lambda m:m.polygon(body,fill=255)));d=ImageDraw.Draw(L)
    d.polygon(chaikin([(204,170),(256,196),(308,170),(326,300),(256,330),(186,300)],2),outline=(46,54,86),width=7)   # lekuk dada
    d.line([(256,196),(256,430)],fill=(52,60,92),width=6)
    for y,w in((372,92),(404,104)):d.line([(256-w,y),(256+w,y)],fill=(52,60,92),width=6)   # pelat pinggul
    d.arc([176,120,300,260],200,262,fill=(232,238,252),width=9)
    # retakan terkutuk: ungu menyala
    crack=[(256,112),(240,176),(280,222),(236,284),(276,334),(248,430)]
    d.line(crack,fill=(176,90,255),width=18,joint='curve');d.line(crack,fill=(238,200,255),width=6,joint='curve')
    for a,b in(((280,222),(338,208)),((236,284),(184,302)),((276,334),(326,356))):
        d.line([a,b],fill=(176,90,255),width=12);d.line([a,b],fill=(238,200,255),width=4)
    # segel kutukan di dada
    d.ellipse([204,236,308,340],outline=(176,90,255),width=8)
    for x,y in((256,236),(308,288),(256,340),(204,288)):d.ellipse([x-8,y-8,x+8,y+8],fill=(238,200,255))
    return L
finish(g_kutuk(),(170,90,255),f'{O}/cards/ev_kutuk.png')

# ---------------- ev_bastion: Bastion Baja ----------------
def g_bastion():
    L=layer();d=ImageDraw.Draw(L)
    ST1=(190,204,226);ST3=(96,112,144)
    # tembok + dua menara dengan gerigi
    wall=[(84,430),(84,230),(120,230),(120,196),(160,196),(160,230),(200,230),(200,196),(240,196),(240,230),(272,230),(272,196),(312,196),(312,230),(352,230),(352,196),(392,196),(392,230),(428,230),(428,430)]
    L=comp(L,vgrad((80,190,430,432),ST1,ST3,lambda m:m.polygon(wall,fill=255)));d=ImageDraw.Draw(L)
    for x0,x1 in((70,170),(342,442)):   # menara
        tw=[(x0,430),(x0,150),(x0+16,150),(x0+16,112),(x0+42,112),(x0+42,150),(x0+58,150),(x0+58,112),(x0+84,112),(x0+84,150),(x1-0,150),(x1,430)]
        tw=[(x0,430),(x0,142),(x0+14,142),(x0+14,108),(x0+38,108),(x0+38,142),(x0+62,142),(x0+62,108),(x0+86,108),(x0+86,142),(x1,142),(x1,430)]
        L=comp(L,vgrad((x0,100,x1,432),(206,218,238),(86,102,136),lambda m,tw=tw:m.polygon(tw,fill=255)));d=ImageDraw.Draw(L)
        d.rounded_rectangle([(x0+x1)/2-12,200,(x0+x1)/2+12,262],12,fill=(40,48,76))   # celah panah
    for y in(300,360):   # garis batu
        d.line([(170,y),(342,y)],fill=(120,136,170),width=5)
    # gerbang
    d.pieslice([196,300,316,420],180,360,fill=(40,48,76));d.rectangle([196,360,316,432],fill=(40,48,76))
    for x in(214,236,256,276,298):d.line([(x,322 if x not in(214,298) else 346),(x,432)],fill=(150,166,196),width=5)
    # lambang perisai di atas gerbang
    sp=chaikin([(256,246),(296,258),(292,300),(256,330),(220,300),(216,258)],2);d.polygon(sp,fill=(122,200,232));d.polygon(sp,outline=(230,246,255))
    d.line([(256,262),(256,316)],fill=(230,246,255),width=7);d.line([(232,282),(280,282)],fill=(230,246,255),width=7)
    return L
finish(g_bastion(),(126,200,232),f'{O}/cards/ev_bastion.png')

# ---------------- ev_fokus: Fokus Sempurna ----------------
def g_fokus():
    L=layer();d=ImageDraw.Draw(L)
    # sinar di belakang
    for i in range(16):
        a=i*math.pi/8;r0,r1=150,(224 if i%2==0 else 190)
        d.polygon([(256+r0*math.cos(a-.07),256+r0*math.sin(a-.07)),(256+r1*math.cos(a),256+r1*math.sin(a)),(256+r0*math.cos(a+.07),256+r0*math.sin(a+.07))],fill=(150,232,255))
    # mata almond
    eye=[(66,256),(140,192),(256,160),(372,192),(446,256),(372,320),(256,352),(140,320)]
    L=comp(L,vgrad((60,156,450,356),(250,252,255),(176,214,236),lambda m:m.polygon(chaikin(eye,3),fill=255)));d=ImageDraw.Draw(L)
    d.ellipse([172,172,340,340],fill=(40,168,226));d.ellipse([186,186,326,326],fill=(70,206,255))
    d.ellipse([172,172,340,340],outline=(14,96,160),width=8)
    # pupil bintang empat sudut
    d.polygon(chaikin(star_pts(256,256,92,16,4,-math.pi/2),0),fill=(255,255,255))
    d.polygon(star_pts(256,256,92,16,4,-math.pi/2),outline=(14,96,160))
    d.ellipse([240,240,272,272],fill=(14,70,130))
    d.arc([96,176,416,336],200,250,fill=(255,255,255),width=7)
    return L
finish(g_fokus(),(106,208,255),f'{O}/cards/ev_fokus.png')

# ---------------- ev_hancur: Hantaman Baja ----------------
def g_hancur():
    L=layer();d=ImageDraw.Draw(L)
    # ledakan benturan di belakang
    d.polygon(chaikin(star_pts(256,250,236,120,12,-math.pi/2+.1),0),fill=(255,176,60))
    d.polygon(chaikin(star_pts(256,250,196,104,12,-math.pi/2+.1),0),fill=(255,226,110))
    # lengan baja
    arm=[(300,470),(236,440),(214,360),(250,350),(322,382),(350,430)]
    L=comp(L,vgrad((200,340,360,480),(176,190,214),(96,112,144),lambda m:m.polygon(arm,fill=255)));d=ImageDraw.Draw(L)
    # kepalan
    fist=chaikin([(176,238),(196,170),(262,150),(342,168),(376,214),(368,292),(330,350),(238,360),(190,320)],2)
    L=comp(L,vgrad((170,146,380,362),(214,224,242),(110,126,160),lambda m:m.polygon(fist,fill=255)));d=ImageDraw.Draw(L)
    for x in(208,250,292,334):   # buku jari: pelat baja
        d.rounded_rectangle([x-20,166+(0 if x in(250,292) else 14),x+22,244],14,fill=(228,236,250),outline=(70,84,116),width=6)
        d.line([(x-8,184+(0 if x in(250,292) else 14)),(x+8,184+(0 if x in(250,292) else 14))],fill=(255,255,255),width=5)
    d.rounded_rectangle([176,244,372,306],18,fill=(150,166,196),outline=(70,84,116),width=6)   # punggung kepalan
    d.rounded_rectangle([180,248,260,262],6,fill=(236,242,252))
    d.polygon(chaikin([(190,300),(176,260),(150,252),(138,290),(160,330),(220,350)],2),fill=(176,190,214),outline=(70,84,116))   # ibu jari
    d.rounded_rectangle([210,330,350,366],12,fill=(120,136,170),outline=(70,84,116),width=6)   # pergelangan
    for x,y in((236,350),(262,350),(288,350),(314,350)):d.ellipse([x-5,y-5,x+5,y+5],fill=(236,242,252))
    return L
finish(g_hancur(),(255,176,80),f'{O}/cards/ev_hancur.png')
print('ok')
