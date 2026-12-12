# Ikon UI, equipment, kartu baru (PNG): jalankan dari root proyek: python3 tools/gen_ui.py (butuh Pillow)
import math,os
from PIL import Image,ImageDraw,ImageFilter
exec(open('tools/gen_icons.py').read().split('CARDS={')[0])   # pakai helper badge/shadowed/sword/flame
for sub in('ui','items','cards'):os.makedirs(f'{O}/{sub}',exist_ok=True)
GD=(250,206,80);GD2=(190,130,30);DI=(110,225,255);DI2=(40,130,200);GR=(120,230,150);BR=(150,100,60);BR2=(100,64,40)
def save(base,gl,path,bd=True):
    im=shadowed(base,gl) if bd else shadowed(Image.new('RGBA',(R,R),(0,0,0,0)),gl)
    im.resize((OUT,OUT),Image.LANCZOS).save(path,optimize=True)
def star_pts(cx,cy,ro,ri,n=5,rot0=-math.pi/2):
    return [(cx+(ro if i%2==0 else ri)*math.cos(rot0+i*math.pi/n),cy+(ro if i%2==0 else ri)*math.sin(rot0+i*math.pi/n)) for i in range(n*2)]
# ---------- UI ----------
def u_gold(d):
    d.ellipse([70,70,442,442],fill=GD2);d.ellipse([92,92,420,420],fill=GD);d.ellipse([140,140,372,372],outline=GD2,width=14)
    d.rounded_rectangle([236,180,276,332],10,fill=GD2);d.rectangle([200,200,312,222],fill=GD2);d.rectangle([200,290,312,312],fill=GD2)
    d.arc([100,100,412,412],200,260,fill=(255,245,200),width=14)
def u_diamond(d):
    p=[(256,70),(410,190),(256,450),(102,190)];d.polygon(p,fill=DI2)
    d.polygon([(256,70),(410,190),(256,210),(102,190)],fill=DI);d.polygon([(102,190),(256,210),(256,450)],fill=(70,170,230))
    d.line([(256,70),(256,210)],fill=(230,250,255),width=6);d.polygon([(190,130),(256,90),(230,190)],fill=(235,252,255))
def u_exp(d):
    d.polygon(chaikin(star_pts(256,256,200,100,8),1),fill=GR);d.polygon(chaikin(star_pts(256,256,130,70,8),1),fill=(200,255,210))
    d.ellipse([216,216,296,296],fill=(60,150,90))
def u_star(on=True):
    def f(d):
        c,c2=((255,214,72),(214,150,24)) if on else ((70,60,86),(44,36,58))
        d.polygon(chaikin(star_pts(256,276,215,100),1),fill=c2);d.polygon(chaikin(star_pts(256,276,180,84),1),fill=c)
        if on:d.polygon([(256,120),(290,230),(220,230)],fill=(255,240,170))
    return f
def chest(tier,opened=False,gift=False):
    cols=[((150,100,60),(100,64,40),(200,200,210)),((150,100,60),(100,64,40),(120,200,255)),((130,110,170),(80,60,120),(230,200,110)),
          ((200,70,70),(130,30,40),(255,220,120)),((250,200,80),(190,130,30),(255,255,255))][tier]
    def f(d):
        a,b,m=cols
        d.rounded_rectangle([90,230,422,430],26,fill=b);d.rounded_rectangle([110,250,402,420],18,fill=a)
        for x in(150,362):d.rectangle([x-12,230,x+12,430],fill=m)
        if opened:
            d.polygon([(100,230),(130,110),(382,110),(412,230)],fill=b);d.polygon([(130,230),(150,140),(362,140),(382,230)],fill=(255,230,140))
            for x,y in((190,90),(256,60),(330,95),(130,130),(390,140)):d.polygon(star_pts(x,y,26,11),fill=(255,245,180))
        else:
            d.pieslice([90,100,422,360],180,360,fill=a,outline=b,width=10);d.rectangle([90,230,422,250],fill=b)
            for x in(150,362):d.rectangle([x-12,170,x+12,236],fill=m)
        d.rounded_rectangle([226,250,286,320],10,fill=m);d.ellipse([244,268,268,292],fill=b)
    return f
def u_pack(d):
    d.rounded_rectangle([130,130,382,440],70,fill=(120,80,60));d.rounded_rectangle([160,200,352,420],34,fill=(160,110,80))
    d.rounded_rectangle([190,300,322,396],18,fill=(110,70,50));d.rectangle([190,330,322,346],fill=GD);d.rounded_rectangle([210,60,302,150],40,outline=(90,56,40),width=22)
    d.rounded_rectangle([112,250,140,380],12,fill=(100,64,40));d.rounded_rectangle([372,250,400,380],12,fill=(100,64,40))
def u_char(d):
    d.ellipse([196,70,316,190],fill=(240,205,170));d.pieslice([186,60,326,190],180,360,fill=ST)
    d.polygon([(130,440),(150,260),(210,210),(302,210),(362,260),(382,440)],fill=(80,110,170));d.polygon([(226,210),(286,210),(256,300)],fill=GD)
    d.rectangle([236,300,276,440],fill=(60,86,140))
def u_shop(d):
    d.polygon([(90,170),(130,90),(382,90),(422,170)],fill=RD);
    for i in range(4):d.polygon([(90+i*83,170),(130+i*63,90),(193+i*63,90),(173+i*83,170)],fill=W if i%2 else RD)
    d.rectangle([110,170,402,430],fill=(130,90,60));d.rectangle([150,230,362,300],fill=(80,50,40));d.rectangle([110,300,402,330],fill=GD)
    d.ellipse([200,340,260,400],fill=GD);d.ellipse([270,350,320,400],fill=DI)
def u_forge(d):
    d.polygon([(110,200),(400,200),(440,160),(440,120),(150,120),(120,150)],fill=ST);d.rectangle([200,200,312,330],fill=ST2);d.polygon([(150,330),(362,330),(400,430),(112,430)],fill=(80,84,100))
    d.polygon(flame_pts(256,110,.5),fill=(255,150,50));d.polygon(flame_pts(256,120,.3),fill=(255,220,100))
def flame_pts(cx,cy,sc):
    p=[(0,-200),(50,-110),(110,-40),(120,40),(70,120),(0,150),(-70,120),(-120,40),(-90,-20),(-60,30),(-40,-60),(-10,-120)]
    return chaikin([(cx+x*sc,cy+y*sc) for x,y in p])
def u_deck(d):
    for ox,ang,col in((-70,-.35,(150,70,70)),(0,0,(90,110,200)),(70,.35,(220,190,90))):
        pts=rot([(206+ox,110),(306+ox,110),(306+ox,380),(206+ox,380)],ang,256+ox,400);d.polygon(pts,fill=col,outline=W)
    d.ellipse([226,220,286,280],fill=W)
def u_play(d):
    d.polygon([(170,110),(170,402),(410,256)],fill=W)
def u_back(d):
    d.polygon([(130,256),(270,120),(270,200),(400,200),(400,312),(270,312),(270,392)],fill=W)
def u_ad(d):
    d.rounded_rectangle([60,120,452,380],36,fill=W);d.rounded_rectangle([84,144,428,356],22,fill=(60,40,90));d.polygon([(220,200),(220,300),(310,250)],fill=GD)
    d.rounded_rectangle([340,86,420,126],10,fill=RD)
def u_lock(d):
    d.arc([160,60,352,260],180,360,fill=ST,width=34);d.rounded_rectangle([130,220,382,440],34,fill=GD2);d.ellipse([232,290,280,338],fill=DK);d.rectangle([248,320,264,390],fill=DK)
def u_check(d):
    d.line([(110,270),(220,380),(410,150)],fill=GR,width=56,joint='curve')
def u_cross(d):
    d.line([(130,130),(382,382)],fill=(210,100,100),width=48);d.line([(382,130),(130,382)],fill=(210,100,100),width=48)
def u_maze(d):
    d.rounded_rectangle([110,90,402,440],60,fill=(90,70,120));d.rounded_rectangle([160,150,352,440],50,fill=(20,10,30));d.ellipse([300,280,330,310],fill=GD)
def u_quest(d):
    d.rounded_rectangle([120,100,392,420],20,fill=(230,215,175));
    for y in(170,230,290,350):d.line([(160,y),(352,y)],fill=BR,width=12)
    d.ellipse([90,80,170,160],fill=BR);d.ellipse([342,360,422,440],fill=BR)
def u_trash(d):
    d.rounded_rectangle([140,170,372,440],24,fill=ST);d.rectangle([110,130,402,170],fill=ST2);d.rounded_rectangle([210,90,302,140],14,fill=ST2)
    for x in(200,256,312):d.rectangle([x-8,210,x+8,400],fill=ST2)
def u_gift(d):
    d.rounded_rectangle([110,230,402,440],20,fill=RD);d.rounded_rectangle([90,170,422,240],16,fill=(240,90,90));d.rectangle([232,170,280,440],fill=GD)
    d.ellipse([160,90,260,180],outline=GD,width=22);d.ellipse([252,90,352,180],outline=GD,width=22)
def u_anvil_up(d):
    d.polygon([(256,70),(380,210),(310,210),(310,420),(202,420),(202,210),(132,210)],fill=GR)
def u_bolt(d):
    d.polygon([(290,60),(150,280),(240,280),(210,450),(370,210),(280,210)],fill=GD)
def u_heart(d):
    d.polygon(chaikin([(256,440),(90,260),(110,130),(200,110),(256,170),(312,110),(402,130),(422,260)],3),fill=(230,70,90))
def u_sword(d):sword(d,-math.pi/4,ST,G)
def u_shield(d):
    p=chaikin([(256,90),(400,130),(396,270),(330,390),(256,440),(182,390),(116,270),(112,130)],2);d.polygon(p,fill=ST);d.polygon(chaikin([(256,130),(366,160),(362,266),(310,360),(256,396),(202,360),(150,266),(146,160)],2),fill=(70,110,140))
UI={'gold':(u_gold,0),'diamond':(u_diamond,0),'exp':(u_exp,0),'star':(u_star(True),0),'star_off':(u_star(False),0),
 'chest0':(chest(0),0),'chest1':(chest(1),0),'chest2':(chest(2),0),'chest3':(chest(3),0),'chest4':(chest(4),0),
 'chest0o':(chest(0,True),0),'chest1o':(chest(1,True),0),'chest2o':(chest(2,True),0),'chest3o':(chest(3,True),0),'chest4o':(chest(4,True),0),
 'lock':(u_lock,0),'check':(u_check,0),'cross':(u_cross,0),'play':(u_play,0),'back':(u_back,0),'hp':(u_heart,0),'atk':(u_sword,0),'blk':(u_shield,0)}
TILE={'pack':(u_pack,(150,110,70),(60,36,24),(200,160,110)),'char':(u_char,(100,130,210),(30,40,90),(150,180,250)),
 'shop':(u_shop,(220,150,70),(100,50,24),(250,190,110)),'forge':(u_forge,(230,110,60),(90,30,24),(250,150,100)),
 'deck':(u_deck,(150,90,200),(50,24,90),(190,130,240)),'maze':(u_maze,(100,80,140),(30,20,50),(140,120,180)),
 'quest':(u_quest,(190,160,90),(70,50,24),(220,195,130)),'ad':(u_ad,(200,80,120),(80,24,50),(240,120,160)),
 'gift':(u_gift,(220,90,90),(90,24,40),(250,130,130)),'play':(u_play,(220,60,60),(100,20,30),(250,110,110)),
 'up':(u_anvil_up,(80,170,110),(24,70,40),(120,210,150)),'bolt':(u_bolt,(230,190,70),(100,70,20),(250,220,120)),'trash':(u_trash,(120,120,140),(40,40,56),(160,160,180))}
for k,(fn,_) in UI.items():save(None,drw(fn),f'{O}/ui/{k}.png',bd=False)
for k,(fn,c1,c2,rg) in TILE.items():save(badge(c1,c2,rg),drw(fn),f'{O}/ui/{k}.png')
# ---------- item baru ----------
def i_celana(d):
    d.polygon([(150,110),(362,110),(380,260),(330,430),(268,430),(256,250),(244,430),(182,430),(132,260)],fill=(90,110,170));d.rectangle([150,110,362,150],fill=BR);d.rectangle([236,110,276,150],fill=GD)
def i_sepatu(d):
    d.polygon([(170,110),(290,110),(300,300),(420,340),(430,420),(120,420),(120,300)],fill=BR);d.rectangle([120,390,430,430],fill=BR2);d.rectangle([170,110,290,160],fill=(200,170,130))
    for y in(210,250):d.line([(180,y),(280,y)],fill=W,width=8)
def i_busur(d):
    d.arc([60,70,400,440],270,90,fill=BR,width=26);d.line([(230,70),(230,440)],fill=W,width=6);d.line([(150,255),(430,255)],fill=(150,100,60),width=12);d.polygon([(430,255),(380,225),(380,285)],fill=ST)
def i_sabuk(d):
    d.rounded_rectangle([60,200,452,310],20,fill=BR);d.rounded_rectangle([200,170,312,340],18,fill=GD);d.rounded_rectangle([225,200,287,310],10,fill=DK)
    for x in(100,140,380,420):d.ellipse([x-8,247,x+8,263],fill=GD)
def i_sarung(d):
    d.rounded_rectangle([150,230,340,430],40,fill=(120,90,70));d.rounded_rectangle([130,330,360,400],20,fill=ST)
    for i,x in enumerate((156,206,256,306)):d.rounded_rectangle([x-4,110+abs(i-1.5)*14,x+42,260],22,fill=(140,104,80))
    d.rounded_rectangle([320,230,420,290],26,fill=(140,104,80))
ITM={'celana':i_celana,'sepatu':i_sepatu,'busur':i_busur,'sabuk':i_sabuk,'sarung':i_sarung}
for k,fn in ITM.items():save(badge((90,70,120),(28,18,40),(150,130,170)),drw(fn),f'{O}/items/{k}.png')
# ---------- kartu baru ----------
def g_sayat(d):
    for i,o in enumerate((0,70)):d.arc([60+o,60,420+o,420],200,280,fill=(255,255,255),width=26-i*8)
    sword(d,-math.pi/4,ST,G,.8)
def g_tinju(d):
    g_pukul(d);d.polygon(chaikin([(256,60),(300,150),(400,160),(330,230),(350,330),(256,280),(160,330),(180,230),(110,160),(212,150)],1),fill=(255,200,90,0))
    d.rounded_rectangle([320,330,420,400],14,fill=ST)
def g_doa(d):
    p=chaikin([(256,90),(400,130),(396,270),(330,390),(256,440),(182,390),(116,270),(112,130)],2);d.polygon(p,fill=(250,235,160))
    d.rounded_rectangle([232,150,280,380],12,fill=W);d.rounded_rectangle([160,220,352,268],12,fill=W)
def g_ledak(d):
    d.polygon(chaikin(star_pts(256,256,215,110,10),1),fill=(255,120,60));d.polygon(chaikin(star_pts(256,256,150,80,10),1),fill=(255,200,90));d.ellipse([196,196,316,316],fill=W)
def g_fokus(d):
    for r in(190,130,70):d.ellipse([256-r,256-r,256+r,256+r],outline=(200,225,255),width=14)
    d.ellipse([236,236,276,276],fill=RD);d.line([(256,40),(256,120)],fill=W,width=12);d.line([(256,392),(256,472)],fill=W,width=12)
NEWC={'sayat':(g_sayat,(220,90,70),(100,24,30),(235,120,110)),'tinju':(g_tinju,(220,110,80),(100,30,30),(235,140,110)),
 'doa':(g_doa,(240,210,110),(110,80,24),(250,225,140)),'ledakan':(g_ledak,(240,120,70),(110,40,30),(250,160,110)),'fokus':(g_fokus,(110,150,240),(30,50,120),(150,190,250))}
for k,(fn,c1,c2,rg) in NEWC.items():save(badge(c1,c2,rg),drw(fn),f'{O}/cards/{k}.png')
# kartu khusus senjata: ikon senjata di badge warna tier (pedang/panah/tongkat x tier 2..6)
TC=[((200,200,210),(60,60,70),(230,230,240)),((120,190,130),(30,70,40),(160,230,170)),((110,140,240),(30,40,110),(150,180,255)),((190,110,250),(60,20,100),(220,150,255)),
    ((250,200,80),(110,70,20),(255,225,130)),((240,90,90),(100,20,30),(255,140,140)),((255,255,255),(90,30,130),(255,200,255))]
def g_w(kind):
    return lambda d:(sword(d,-math.pi/4,ST,G) if kind=='pedang' else i_busur(d) if kind=='panah' else g_item('tongkat')(d))
for kind in('pedang','panah','tongkat'):
    for t in range(2,7):
        c1,c2,rg=TC[t];im=shadowed(badge(c1,c2,rg),drw(g_w(kind)));
        d2=ImageDraw.Draw(im);
        for i in range(t-1):d2.polygon(star_pts(100+i*58,452,26,12),fill=(255,236,150))
        im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/cards/sp_{kind}_{t}.png',optimize=True)
# ikon equipment per slot (item generik) sudah ada: helm, zirah, pedang, tongkat, cincin; panah=busur
print('ok')
