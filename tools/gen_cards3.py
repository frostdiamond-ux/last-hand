# Ikon 17 kartu yang sebelumnya memakai ikon kartu lain (v0.9y): python3 tools/gen_cards3.py (butuh Pillow, jalankan dari folder proyek)
import math,re
src=open('tools/gen_icons.py',encoding='utf-8').read().split('# ---------- glyph ----------')[0]
exec(src)
GR=(120,220,110);GR2=(60,150,70)
def star_pts(cx,cy,r1,r2,n=8):
    return [(cx+(r1 if i%2==0 else r2)*math.cos(math.pi*i/n-math.pi/2),cy+(r1 if i%2==0 else r2)*math.sin(math.pi*i/n-math.pi/2)) for i in range(2*n)]
def g_tebas_makam(d):
    for x,y,r in((150,380,40),(360,150,36),(120,150,30)):d.ellipse([x-r,y-r,x+r,y+r],fill=(120,255,170,120))
    sword(d,-math.pi/4,(190,240,215),(90,200,140))
    d.ellipse([330,300,410,380],fill=W);d.rectangle([348,370,392,400],fill=W)
    for x in(352,388):d.ellipse([x-9,324,x+9,344],fill=DK)
def g_kulit_baja(d):
    d.polygon([(150,130),(210,110),(256,150),(302,110),(362,130),(410,240),(350,270),(350,410),(162,410),(162,270),(102,240)],fill=ST2)
    d.polygon([(200,160),(312,160),(300,390),(212,390)],fill=ST)
    for y in(210,260,310,360):d.line([(214,y),(298,y)],fill=ST2,width=8)
    for x,y in((256,140),(120,240),(392,240)):d.ellipse([x-12,y-12,x+12,y+12],fill=G)
def g_percikan(d):
    for cx,cy,sc,col in((256,300,.6,(255,120,40)),(150,250,.34,(255,170,60)),(362,240,.4,(255,150,50))):flame(d,sc,col,cx,cy)
    for x,y,r in((110,130,12),(400,120,10),(256,100,14),(70,300,9),(440,320,9)):d.polygon([(x,y-r*2),(x+r*.6,y),(x,y+r*2),(x-r*.6,y)],fill=(255,230,120))
def g_colong(d):
    sword(d,-math.pi/5,(200,205,220),(150,100,60),.62,20)
    d.ellipse([290,290,420,420],fill=G,outline=(150,110,40),width=8);d.ellipse([312,312,398,398],outline=(150,110,40),width=6)
    d.line([(355,326),(355,384)],fill=(150,110,40),width=8)
    for y in(150,200,250):d.line([(60,y+40),(140,y+40)],fill=W,width=8)
def g_hantam(d):
    for r,y in enumerate(range(300,430,64)):
        for x in range(90+(r%2)*40,430,110):d.rounded_rectangle([x,y,x+96,y+56],10,fill=(150,142,160),outline=(90,84,100),width=5)
    d.rounded_rectangle([170,90,342,260],36,fill=(176,168,184),outline=(90,84,100),width=7)
    for x in(190,236,282):d.rounded_rectangle([x,66,x+46,150],20,fill=(176,168,184),outline=(90,84,100),width=6)
    d.line([(256,270),(230,330),(270,380),(244,430)],fill=(255,240,160),width=9)
def g_duri(d):
    p=chaikin([(256,110),(390,150),(386,270),(320,380),(256,430),(192,380),(126,270),(122,150)],2);d.polygon(p,fill=ST)
    q=chaikin([(256,160),(350,186),(346,266),(300,350),(256,380),(212,350),(166,266),(162,186)],2);d.polygon(q,fill=(70,110,140))
    for a in range(12):
        ang=a*math.pi/6;x,y=256+170*math.cos(ang),270+170*math.sin(ang)
        d.polygon(rot([(256-14,270-150),(256,270-215),(256+14,270-150)],ang,256,270),fill=W)
def g_wabah(d):
    d.polygon(chaikin([(232,150),(280,150),(380,360),(340,420),(172,420),(132,360)],1),fill=(215,235,215))
    d.polygon(chaikin([(170,300),(342,300),(380,360),(340,414),(172,414),(134,360)],1),fill=GR)
    d.rounded_rectangle([228,100,284,160],10,fill=(150,100,60))
    for x,y,r in((220,350,16),(290,330,12),(260,380,10)):d.ellipse([x-r,y-r,x+r,y+r],fill=(200,255,190))
    for x,y,r in((120,150,30),(390,130,24),(100,260,18),(420,250,20)):d.ellipse([x-r,y-r,x+r,y+r],fill=GR)
def g_lemahkan(d):
    sword(d,-math.pi/2.6,ST,G,.9)
    d.line([(190,170),(250,230),(222,262),(290,330)],fill=DK,width=9)
    for k,y in enumerate((330,380,430)):d.polygon([(256-70,y),(256,y+40),(256+70,y),(256+70,y-18),(256,y+18),(256-70,y-18)],fill=(200,140,255,255-k*50))
def g_tembus(d):
    p=chaikin([(256,120),(390,160),(386,270),(320,380),(256,430),(192,380),(126,270),(122,160)],2);d.polygon(p,fill=ST)
    d.polygon(rot([(256-26,256-190),(256,256-262),(256+26,256-190),(256+9,256+190),(256-9,256+190)],math.pi/2.8),fill=(235,240,250))
    d.line(rot([(256,256-240),(256,256+180)],math.pi/2.8),fill=(255,90,90),width=6)
    d.line([(170,200),(210,240),(190,280),(240,330)],fill=DK,width=8)
def g_amarah(d):
    d.rounded_rectangle([150,210,356,380],40,fill=W)
    for x in(170,214,258,302):d.rounded_rectangle([x-4,150,x+40,240],20,fill=W,outline=(190,180,164),width=3)
    d.ellipse([112,250,200,340],fill=W,outline=(190,180,164),width=3)
    flame(d,.72,(255,80,50),256,250);d.rounded_rectangle([150,210,356,380],40,fill=W)
    for x in(170,214,258,302):d.rounded_rectangle([x-4,160,x+40,240],20,fill=W,outline=(190,180,164),width=3)
    for x in(210,300):d.line([(x-30,190),(x+10,175)],fill=RD,width=10)
def g_napas(d):
    for k,(y,l) in enumerate(((190,170),(256,210),(322,170))):
        d.arc([100,y-50,100+l*1.8,y+50],200,20,fill=(210,240,255),width=20)
    d.ellipse([340,150,420,230],fill=(255,150,170));d.ellipse([380,150,460,230],fill=(255,150,170));d.polygon([(348,210),(452,210),(400,290)],fill=(255,150,170))
    for x,y in((120,120),(400,380),(150,400)):d.polygon([(x,y-20),(x+7,y-7),(x+20,y),(x+7,y+7),(x,y+20),(x-7,y+7),(x-20,y),(x-7,y-7)],fill=(255,240,170))
def g_persiapan(d):
    for k,y in enumerate((300,220,140)):d.polygon([(256-110,y+60),(256,y-10),(256+110,y+60),(256+110,y+10),(256,y-60),(256-110,y+10)],fill=(255,200,100,255-k*50))
    d.polygon(star_pts(256,100,44,18),fill=(255,240,170));d.ellipse([234,78,278,122],fill=W)
    d.rounded_rectangle([160,390,352,420],12,fill=G)
def g_fokus_penuh(d):
    for r in(190,140,90):d.ellipse([256-r,256-r,256+r,256+r],outline=(200,225,255),width=12)
    d.ellipse([226,226,286,286],fill=RD)
    for a in range(4):d.line(rot([(256,60),(256,150)],a*math.pi/2),fill=W,width=12)
    d.polygon(star_pts(380,140,52,20),fill=(255,240,170));d.ellipse([362,122,398,158],fill=W)
def g_panah_racun(d):
    d.line([(120,392),(380,132)],fill=(150,100,60),width=16);d.polygon(rot([(256-34,256-170),(256,256-250),(256+34,256-170)],math.pi/4),fill=GR)
    for k in(0,28,56):d.polygon(rot([(256,256+150+k),(256-30,256+210+k),(256,256+190+k),(256+30,256+210+k)],math.pi/4),fill=GR2)
    for x,y,r in((340,260,16),(380,300,12),(300,320,13),(410,210,11)):d.polygon([(x,y-r*1.8),(x+r,y+r*.4),(x,y+r*1.2),(x-r,y+r*.4)],fill=(170,255,120))
def g_kabut(d):
    for x,y,r,c in((170,300,90,(150,200,150)),(330,290,100,(130,190,140)),(250,220,110,(170,225,160)),(200,360,80,(120,180,130)),(340,370,80,(120,180,130))):d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    for x,y in((200,230),(300,260),(250,330)):
        d.ellipse([x-26,y-26,x+26,y+26],fill=DK);d.ellipse([x-8,y-8,x+8,y+8],fill=(170,255,120))
def g_badai_penuh(d):
    d.ellipse([60,60,452,452],outline=(150,200,255),width=14)
    for dx,s in((-110,.8),(0,1.1),(110,.8)):
        x=256+dx;pts=[(x+30*s,110),(x-30*s,250*s+40),(x+6,250*s+40),(x-40*s,400)]
        d.polygon([(x+40*s,100),(x-34*s,250),(x+4*s,250),(x-48*s,420),(x+60*s,220),(x+16*s,220)],fill=(232,244,255),outline=(130,200,255))
def g_pinjam(d):
    d.polygon([(130,180),(250,180),(250,130),(370,220),(250,310),(250,260),(130,260)],fill=(255,210,110))
    d.polygon([(382,330),(262,330),(262,380),(142,290),(262,200),(262,250),(382,250)][:0] or [(382,350),(262,350),(262,400),(142,310),(262,220),(262,270),(382,270)],fill=(150,200,255))
    d.polygon([(280,80),(215,200),(262,200),(232,300),(330,170),(282,170)],fill=(255,240,160),outline=(255,200,60))
PAL={'s':((220,90,70),(100,24,30),(235,120,110)),'m':((110,130,230),(36,40,110),(140,160,245)),'b':((90,170,180),(24,60,80),(120,200,205)),
     'g':((160,70,190),(60,16,80),(190,100,215)),'k':((240,160,64),(110,60,16),(250,190,100))}
CARD={'tebas_makam':(g_tebas_makam,'s'),'kulit_baja':(g_kulit_baja,'k'),'percikan':(g_percikan,'m'),'colong':(g_colong,'s'),'hantam':(g_hantam,'s'),'duri':(g_duri,'k'),
 'wabah':(g_wabah,'g'),'lemahkan':(g_lemahkan,'g'),'tembus':(g_tembus,'s'),'amarah':(g_amarah,'k'),'napas':(g_napas,'k'),'persiapan':(g_persiapan,'k'),
 'fokus_penuh':(g_fokus_penuh,'m'),'panah_racun':(g_panah_racun,'s'),'kabut':(g_kabut,'m'),'badai_penuh':(g_badai_penuh,'m'),'pinjam':(g_pinjam,'k')}
for k,(fn,t) in CARD.items():
    c1,c2,rg=PAL[t];im=shadowed(badge(c1,c2,rg),drw(fn));im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/cards/{k}.png',optimize=True)
print('ok',len(CARD))
