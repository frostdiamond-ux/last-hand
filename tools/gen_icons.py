# Ikon kartu dan item (PNG), monster baru, peta: python3 tools/gen_icons.py (butuh Pillow)
import math,random
from PIL import Image,ImageDraw,ImageFilter,ImageChops
O='public/assets';R=512;OUT=128
def chaikin(p,n=3):
    for _ in range(n):
        q=[]
        for i in range(len(p)):
            a=p[i];b=p[(i+1)%len(p)]
            q+= [(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]
        p=q
    return p
def badge(c1,c2,ring):
    im=Image.new('RGBA',(R,R),(0,0,0,0));d=ImageDraw.Draw(im)
    for i in range(240,0,-3):
        t=i/240;col=tuple(int(c1[k]*(1-t)+c2[k]*t) for k in range(3))
        d.ellipse([R/2-i-8*(1-t),R/2-i-14*(1-t),R/2+i-8*(1-t),R/2+i-14*(1-t)],fill=col+(255,)) if False else None
    d.ellipse([16,16,R-16,R-16],fill=c2+(255,))
    g=Image.new('RGBA',(R,R),(0,0,0,0));gd=ImageDraw.Draw(g)
    gd.ellipse([70,50,R-110,R-170],fill=c1+(170,));g=g.filter(ImageFilter.GaussianBlur(50))
    m=Image.new('L',(R,R),0);ImageDraw.Draw(m).ellipse([16,16,R-16,R-16],fill=255)
    im=Image.alpha_composite(im,Image.composite(g,Image.new('RGBA',(R,R),(0,0,0,0)),m))
    d=ImageDraw.Draw(im);d.ellipse([16,16,R-16,R-16],outline=ring+(255,),width=14);d.ellipse([34,34,R-34,R-34],outline=ring+(110,),width=4)
    return im
def glyph_layer():
    return Image.new('RGBA',(R,R),(0,0,0,0))
def shadowed(base,gl):
    sh=Image.new('RGBA',(R,R),(0,0,0,0));a=gl.split()[3].filter(ImageFilter.GaussianBlur(8))
    sh.putalpha(a.point(lambda p:int(p*.55)));sh=ImageChops.offset(sh,0,8)
    return Image.alpha_composite(Image.alpha_composite(base,sh),gl)
W=(240,232,216);G=(232,190,96);RD=(220,70,70);BL=(130,170,255);DK=(40,24,50);PU=(190,120,240);ST=(170,178,196);ST2=(120,128,148)
def rot(pts,ang,cx=256,cy=256):
    c,s=math.cos(ang),math.sin(ang);return [(cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c) for x,y in pts]
def sword(d,ang=-math.pi/4,blade=ST,hilt=G,scale=1.0,w=26):
    L=190*scale
    b=[(256-w,256+L*.1),(256-w,256-L),(256,256-L-50*scale),(256+w,256-L),(256+w,256+L*.1)]
    d.polygon(rot(b,ang),fill=blade);d.line(rot([(256,256+L*.1),(256,256-L)],ang),fill=(255,255,255),width=5)
    d.polygon(rot([(256-70*scale,256+L*.1),(256+70*scale,256+L*.1),(256+70*scale,256+L*.1+22),(256-70*scale,256+L*.1+22)],ang),fill=hilt)
    d.polygon(rot([(256-12,256+L*.1+22),(256+12,256+L*.1+22),(256+12,256+L*.1+90*scale),(256-12,256+L*.1+90*scale)],ang),fill=(110,70,50))
    ox,oy=rot([(256,256+L*.1+104*scale)],ang)[0];d.ellipse([ox-18,oy-18,ox+18,oy+18],fill=hilt)
def flame(d,sc=1.0,col=(255,150,50),cx=256,cy=270,wide=1.0):
    p=[(0,-200),(50,-110),(110,-40),(120,40),(70,120),(0,150),(-70,120),(-120,40),(-90,-20),(-60,30),(-40,-60),(-10,-120)]
    pts=chaikin([(cx+x*sc*wide,cy+y*sc) for x,y in p]);d.polygon(pts,fill=col)
    return pts
def drw(fn):
    base=glyph_layer();d=ImageDraw.Draw(base);fn(d);return base
# ---------- glyph ----------
def g_pukul(d):
    d.rounded_rectangle([150,200,356,370],40,fill=W)
    for i,x in enumerate((170,214,258,302)):d.rounded_rectangle([x-4,140+ (6 if i in(0,3) else 0),x+40,230],20,fill=W,outline=(190,180,164),width=3)
    d.ellipse([112,240,200,330],fill=W,outline=(190,180,164),width=3);d.rounded_rectangle([160,340,350,390],14,fill=G)
def g_tebas(d):
    sword(d,-math.pi/4,ST,G)
    d.arc([70,70,440,440],200,290,fill=(255,255,255),width=10)
def g_panah(d):
    d.line([(120,392),(380,132)],fill=(150,100,60),width=16);d.polygon(rot([(256-34,256-170),(256,256-250),(256+34,256-170)],math.pi/4),fill=ST)
    for k in(0,28,56):d.polygon(rot([(256,256+150+k),(256-30,256+210+k),(256,256+190+k),(256+30,256+210+k)],math.pi/4),fill=W)
def g_tameng(d):
    p=chaikin([(256,90),(400,130),(396,270),(330,390),(256,440),(182,390),(116,270),(112,130)],2);d.polygon(p,fill=ST);
    q=chaikin([(256,130),(366,160),(362,266),(310,360),(256,396),(202,360),(150,266),(146,160)],2);d.polygon(q,fill=(70,110,140))
    d.rectangle([240,150,272,380],fill=G);d.rectangle([170,214,342,244],fill=G)
def g_api(d):
    flame(d,1.0,(255,120,40));flame(d,.62,(255,200,70),256,300)
def g_tusuk(d):
    sword(d,-math.pi/5,ST,G,.7,22)
    for y in(150,200,250):d.line([(70,y+30),(150,y+30)],fill=W,width=8)
def g_dinding(d):
    for r,y in enumerate(range(130,400,70)):
        off=0 if r%2==0 else 50
        for x in range(90-off,430,100):d.rounded_rectangle([x+4,y+4,x+96,y+66],10,fill=(150,142,160),outline=(90,84,100),width=5)
def g_badai(d):
    for a in range(6):
        ang=a*math.pi/3;pts=[(256,256),(256,90)];d.line(rot(pts,ang),fill=(200,235,255),width=18)
        for y in(150,200):d.line(rot([(256,y),(256-42,y-38)],ang),fill=(200,235,255),width=12);d.line(rot([(256,y),(256+42,y-38)],ang),fill=(200,235,255),width=12)
    d.ellipse([226,226,286,286],fill=W)
def g_kutuk(d):
    d.ellipse([140,100,372,320],fill=W);d.rounded_rectangle([190,280,322,380],18,fill=W)
    for x in(200,256,312):d.rectangle([x-5,330,x+5,380],fill=DK)
    for x in(204,308):d.ellipse([x-38,190,x+38,266],fill=DK);d.ellipse([x-10,214,x+10,236],fill=(255,70,110))
    d.polygon([(256,270),(238,308),(274,308)],fill=DK)
def g_pulih(d):
    for r in(150,120):d.ellipse([256-r,256-r,256+r,256+r],outline=(255,240,170),width=6)
    d.rounded_rectangle([222,120,290,392],16,fill=W);d.rounded_rectangle([120,222,392,290],16,fill=W)
    for x,y in((120,120),(392,130),(380,392),(130,380)):d.polygon([(x,y-26),(x+8,y-8),(x+26,y),(x+8,y+8),(x,y+26),(x-8,y+8),(x-26,y),(x-8,y-8)],fill=(255,240,170))
def g_neraka(d):
    flame(d,1.12,(130,20,160),256,290,1.15);flame(d,.9,(220,50,60),256,300,1.0);flame(d,.52,(255,170,90),256,320)
    for x,y in((120,150),(392,170),(90,300),(420,320)):d.polygon([(x,y-24),(x+10,y),(x,y+24),(x-10,y)],fill=(255,120,170))
def g_gelap(d):
    d.ellipse([90,90,422,422],fill=(60,20,90));d.ellipse([150,60,462,372],fill=(0,0,0,0))
    for i,(r,w) in enumerate(((150,22),(108,20),(66,18))):
        d.arc([256-r,256-r,256+r,256+r],30+i*50,330-i*10,fill=(200,140,255),width=w)
    d.ellipse([226,226,286,286],fill=(255,70,130))
def g_item(kind):
    def f(d):
        if kind=='pedang':sword(d,-math.pi/4,ST,G)
        if kind=='belati':sword(d,-math.pi/5,(200,205,220),(150,100,60),.6,20)
        if kind=='tongkat':
            d.line([(150,420),(350,120)],fill=(130,86,56),width=24);d.ellipse([310,70,400,160],fill=(120,230,160));d.ellipse([330,90,360,120],fill=W)
        if kind=='helm':
            d.pieslice([120,120,392,392],180,360,fill=ST);d.rectangle([120,256,392,340],fill=ST2);d.rectangle([236,256,276,340],fill=DK);d.rectangle([236,110,276,170],fill=RD)
        if kind=='zirah':
            d.polygon([(150,130),(210,110),(256,150),(302,110),(362,130),(400,230),(350,260),(350,400),(162,400),(162,260),(112,230)],fill=ST2);d.polygon([(200,170),(312,170),(300,380),(212,380)],fill=ST);d.line([(256,150),(256,390)],fill=G,width=10)
        if kind=='jubah':
            d.polygon([(160,110),(352,110),(420,420),(92,420)],fill=(80,60,110));d.polygon([(210,110),(302,110),(256,250)],fill=G);d.line([(256,250),(256,420)],fill=G,width=8)
        if kind=='cincin':
            d.ellipse([140,170,372,400],outline=G,width=34);d.polygon([(256,90),(310,150),(256,210),(202,150)],fill=BL);d.polygon([(256,110),(290,150),(256,190),(222,150)],fill=(200,225,255))
        if kind=='batu':
            d.polygon(chaikin([(150,250),(210,130),(330,120),(390,230),(340,380),(190,390)],1),fill=ST2);d.polygon([(210,130),(330,120),(300,240),(190,250)],fill=ST);d.line([(180,330),(340,300)],fill=W,width=8)
        if kind=='ramuan':
            d.rounded_rectangle([228,110,284,180],10,fill=(150,100,60));d.polygon(chaikin([(232,180),(280,180),(380,350),(340,410),(172,410),(132,350)],1),fill=(230,230,245));d.polygon(chaikin([(180,300),(332,300),(376,360),(340,404),(172,404),(136,360)],1),fill=RD)
    return f
CARDS={ # kunci: (fungsi, warna terang, warna gelap, cincin)
 'pukul':(g_pukul,(200,90,70),(90,24,30),(220,110,100)),'tebas':(g_tebas,(220,90,70),(100,24,30),(235,120,110)),
 'panah':(g_panah,(220,110,80),(100,30,30),(235,140,110)),'tusuk':(g_tusuk,(220,90,90),(90,24,40),(235,130,140)),
 'tameng':(g_tameng,(90,170,180),(24,60,80),(120,200,205)),'dinding':(g_dinding,(90,150,170),(24,50,70),(120,190,205)),
 'api':(g_api,(110,130,230),(36,40,110),(140,160,245)),'badai':(g_badai,(110,150,240),(30,50,120),(150,190,250)),
 'kutuk':(g_kutuk,(160,70,190),(60,16,80),(190,100,215)),'kegelapan':(g_gelap,(150,60,200),(44,12,70),(180,100,230)),
 'pulih':(g_pulih,(240,210,110),(110,80,24),(250,225,140)),'neraka':(g_neraka,(130,100,250),(50,24,110),(170,140,255))}
for k,(fn,c1,c2,ring) in CARDS.items():
    im=shadowed(badge(c1,c2,ring),drw(fn));im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/cards/{k}.png',optimize=True)
ITEMS={'pedang':'pedang','belati':'belati','tongkat':'tongkat','helm':'helm','zirah':'zirah','jubah':'jubah','cincin':'cincin','batu':'batu','ramuan':'ramuan'}
for k in ITEMS:
    im=shadowed(badge((90,70,120),(28,18,40),(150,130,170)),drw(g_item(k)));im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/items/{k}.png',optimize=True)
# ---------- monster baru ----------
S=lambda b,vb='0 0 400 400':f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><defs><filter id="b"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".65" stop-opacity="0"/><stop offset="1" stop-opacity=".6"/></linearGradient></defs>{b}<rect width="400" height="400" fill="url(#f)"/></svg>'
def eyes(xs,y,r=20):return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffb030" filter="url(#b)"/><circle cx="{x}" cy="{y}" r="{r*.6}" fill="#ffd060"/>' for x in xs)
def slime():
    return S('<path d="M40 330 Q20 200 120 150 Q200 100 280 150 Q380 200 360 330Z" fill="#4a9a6a"/><path d="M70 330 Q60 360 80 380 Q100 360 96 330Z M300 330 Q290 366 312 384 Q330 360 322 330Z" fill="#4a9a6a"/><ellipse cx="150" cy="190" rx="40" ry="20" fill="#fff" opacity=".25"/>'+eyes((150,250),250,24)+'<path d="M170 300 Q200 322 230 300" stroke="#1c3a2a" stroke-width="8" fill="none"/>')
def spider():
    o='<ellipse cx="200" cy="250" rx="90" ry="76" fill="#2a2234"/><ellipse cx="200" cy="170" rx="56" ry="46" fill="#3a2e48"/><path d="M180 240 L200 290 L220 240Z" fill="#b02a40"/>'
    for s in(-1,1):
        for i,(dx,dy) in enumerate(((70,-40),(90,0),(90,50),(70,100))):
            x=200+s*dx;y=190+dy;o+=f'<path d="M{200+s*40} {200+i*22} L{200+s*(dx+60)} {y-60} L{200+s*(dx+80)} {y+60}" stroke="#2a2234" stroke-width="14" fill="none" stroke-linejoin="round"/>'
    return S(o+eyes((176,224),170,12)+eyes((190,210),150,7),'0 0 400 400')
def skull():
    o='<ellipse cx="200" cy="170" rx="120" ry="110" fill="#e8dfd0"/><rect x="140" y="250" width="120" height="90" rx="20" fill="#e8dfd0"/>'
    for x in(165,200,235):o+=f'<rect x="{x-4}" y="290" width="8" height="50" fill="#3a2e40"/>'
    o+='<ellipse cx="156" cy="170" rx="34" ry="40" fill="#1c1424"/><ellipse cx="244" cy="170" rx="34" ry="40" fill="#1c1424"/><circle cx="156" cy="176" r="10" fill="#5ad0ff" filter="url(#b)"/><circle cx="244" cy="176" r="10" fill="#5ad0ff" filter="url(#b)"/><path d="M200 210 L184 250 L216 250Z" fill="#1c1424"/><path d="M130 100 L150 130 M270 90 L252 124" stroke="#a89a88" stroke-width="5"/>'
    return S(o)
def golem():
    o='<rect x="60" y="120" width="280" height="250" rx="40" fill="#6a6470"/><rect x="20" y="170" width="70" height="150" rx="24" fill="#5a545e"/><rect x="310" y="170" width="70" height="150" rx="24" fill="#5a545e"/><rect x="130" y="40" width="140" height="110" rx="26" fill="#7a7480"/>'
    o+='<path d="M90 160 L130 220 L110 280 M300 150 L270 210 L296 290" stroke="#3a3440" stroke-width="6" fill="none"/><rect x="150" y="80" width="100" height="22" rx="8" fill="#1c1424"/><circle cx="178" cy="91" r="9" fill="#ff7a30" filter="url(#b)"/><circle cx="222" cy="91" r="9" fill="#ff7a30" filter="url(#b)"/><path d="M160 300 H240" stroke="#ff7a30" stroke-width="8" opacity=".8"/>'
    return S(o)
def goblin_red():
    c='#8a3a2a';o=f'<ellipse cx="200" cy="260" rx="150" ry="120" fill="{c}"/><path d="M60 230 L0 190 L70 280Z M340 230 L400 190 L330 280Z" fill="{c}"/><path d="M120 150 L170 90 L180 160Z M280 150 L230 90 L220 160Z" fill="#5a2418"/>'
    return S(o+eyes((150,250),240,22)+'<path d="M120 320 L145 360 L170 320 L200 362 L230 320 L255 360 L280 320Z" fill="#e8dfd0"/>')
for k,f in(('lendir',slime),('laba',spider),('kerangka',skull),('golem',golem),('goblin2',goblin_red)):open(f'{O}/chars/{k}.svg','w').write(f())
# ---------- peta ----------
random.seed(11);W_,H_=1280,720
im=Image.new('RGB',(W_,H_));d=ImageDraw.Draw(im)
for y in range(H_):d.line([(0,y),(W_,y)],fill=(int(14+10*y/H_),int(14+6*y/H_),int(28+14*y/H_)))
ln=Image.new('RGB',(W_,H_));ld=ImageDraw.Draw(ln)
for cx,cy in((220,520),(640,200),(1020,520),(820,640)):
    for r in range(40,420,38):ld.ellipse([cx-r*1.5,cy-r,cx+r*1.5,cy+r],outline=(34,38,66),width=2)
im=ImageChops.add(im,ln.filter(ImageFilter.GaussianBlur(1)))
for _ in range(900):
    x=random.randint(0,W_);y=random.randint(0,H_);v=random.randint(8,26);d.point((x,y),fill=(v,v,v+10))
sp=Image.new('RGB',(W_,H_));sd=ImageDraw.Draw(sp)
for x in range(-40,W_,90):h=random.randint(30,110);sd.polygon([(x,0),(x+90,0),(x+45,h)],fill=(5,3,9));h=random.randint(20,90);sd.polygon([(x,H_),(x+100,H_),(x+50,H_-h)],fill=(5,3,9))
im=ImageChops.add(ImageChops.subtract(im,Image.new('RGB',(W_,H_),(0,0,0))),Image.new('RGB',(W_,H_),(0,0,0)))
a=im.copy();m=sp.convert('L').point(lambda p:255 if p>2 else 0);a.paste((5,3,9),mask=m)
v=Image.new('L',(W_,H_));ImageDraw.Draw(v).ellipse([-W_*.15,-H_*.3,W_*1.15,H_*1.3],fill=255);v=v.filter(ImageFilter.GaussianBlur(110)).point(lambda p:int(90+p*.65))
ImageChops.multiply(a,Image.merge('RGB',[v]*3)).save(f'{O}/bg_map.png',optimize=True)
