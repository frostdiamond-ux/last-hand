# v2.7.3: pose "mengeluarkan skill" untuk splash art rekan (chars/eira_cast.png, kael_cast.png, mira_cast.png).
# Lengan digambar di atas potret asli (lengan asli tersembunyi di bawah jubah), pauldron ditempel ulang di atasnya.
# Jalankan dari akar proyek: python3 tools/gen_pose.py (butuh Pillow)
import math
from PIL import Image,ImageDraw
A='public/assets/chars';S=2;OL=(32,22,64)
def P(pts):return [(x*S,y*S) for x,y in pts]
def arm(d,pts,sleeve,cuff,skin,w=46):
    pp=P(pts);W=w*S
    for col,ww in((OL,W+14*S),(sleeve,W)):
        d.line(pp,fill=col,width=int(ww),joint='curve')
        for x,y in pp:d.ellipse([x-ww/2,y-ww/2,x+ww/2,y+ww/2],fill=col)
    # manset di dekat tangan
    (x0,y0),(x1,y1)=pp[-2],pp[-1];a=math.atan2(y1-y0,x1-x0);cx,cy=x1-34*S*math.cos(a),y1-34*S*math.sin(a)
    d.line([(cx-math.sin(a)*W/2,cy+math.cos(a)*W/2),(cx+math.sin(a)*W/2,cy-math.cos(a)*W/2)],fill=cuff,width=int(12*S))
    hr=30*S
    d.ellipse([x1-hr-4*S,y1-hr-4*S,x1+hr+4*S,y1+hr+4*S],fill=OL);d.ellipse([x1-hr,y1-hr,x1+hr,y1+hr],fill=skin)
def build(name,sleeve,cuff,skin,paint):
    base=Image.open(f'{A}/{name}.png').convert('RGBA');W,H=base.size
    L=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(L);paint(d,L)
    L=L.resize((W,H),Image.LANCZOS);out=Image.alpha_composite(base,L)
    for box in((255,360,340,425),(478,360,545,425)):   # pauldron di atas lengan
        out.paste(base.crop(box),box[:2],base.crop(box))
    out.save(f'{A}/{name}_cast.png',optimize=True);print('ok',name)
def glow(L,x,y,r,col):
    g=Image.new('RGBA',L.size,(0,0,0,0));gd=ImageDraw.Draw(g)
    for i in range(10,0,-1):
        rr=r*S*i/10;gd.ellipse([x*S-rr,y*S-rr,x*S+rr,y*S+rr],fill=col+(int(26*(11-i)/10),))
    L.alpha_composite(g)
def star(d,cx,cy,ro,ri,n,fill,out=None):
    pts=[(cx*S+(ro if i%2==0 else ri)*S*math.cos(-math.pi/2+i*math.pi/n),cy*S+(ro if i%2==0 else ri)*S*math.sin(-math.pi/2+i*math.pi/n)) for i in range(n*2)]
    d.polygon(pts,fill=fill,outline=out)

# ---- Eira: menarik busur ----
def eira(d,L):
    glow(L,700,410,150,(150,255,120))
    d.line(P([(672,262),(722,410),(672,558)]),fill=OL,width=22*S,joint='curve');d.line(P([(672,262),(722,410),(672,558)]),fill=(176,122,64),width=12*S,joint='curve')
    d.line(P([(672,262),(452,414),(672,558)]),fill=(250,250,240),width=4*S)   # tali ditarik
    d.line(P([(452,414),(742,410)]),fill=OL,width=14*S);d.line(P([(452,414),(742,410)]),fill=(200,170,120),width=7*S)
    d.polygon(P([(770,410),(738,394),(738,426)]),fill=(230,236,246),outline=OL)
    for dx in(0,22):d.polygon(P([(452+dx,414),(430+dx,392),(450+dx,414)]),fill=(120,210,100));d.polygon(P([(452+dx,414),(430+dx,436),(450+dx,414)]),fill=(120,210,100))
    arm(d,[(512,402),(600,430),(690,414)],(50,108,90),(226,210,160),(252,222,200))   # lengan busur
    arm(d,[(290,402),(340,480),(448,420)],(50,108,90),(226,210,160),(252,222,200))   # lengan menarik
# ---- Kael: melempar jerat ----
def kael(d,L):
    glow(L,640,150,140,(255,170,70))
    for r,c in((64,OL),(52,(214,160,92))):d.ellipse([(640-r)*S,(130-r)*S,(640+r)*S,(130+r)*S],outline=c,width=int(26*S if c==OL else 12*S))
    for i in range(10):a=i*math.pi/5;x,y=640+58*math.cos(a),130+58*math.sin(a);d.line(P([(x-9*math.sin(a),y+9*math.cos(a)),(x+9*math.sin(a),y-9*math.cos(a))]),fill=(104,66,32),width=5*S)
    d.line(P([(640,194),(600,230)]),fill=(214,160,92),width=12*S)
    arm(d,[(512,402),(590,330),(612,222)],(82,60,40),(214,160,92),(232,184,140))
    d.line(P([(264,560),(200,640),(230,740),(330,760)]),fill=OL,width=18*S,joint='curve');d.line(P([(264,560),(200,640),(230,740),(330,760)]),fill=(214,160,92),width=9*S,joint='curve')
    arm(d,[(290,402),(244,500),(268,560)],(82,60,40),(214,160,92),(232,184,140))
# ---- Mira: merapal ----
def mira(d,L):
    glow(L,660,280,190,(170,130,255))
    for r,w in((120,10),(88,6)):d.ellipse([(660-r)*S,(280-r)*S,(660+r)*S,(280+r)*S],outline=(190,160,255),width=w*S)
    star(d,660,280,112,36,8,(255,240,170,235));star(d,660,280,70,24,4,(120,230,255,220))
    # buku terbuka di tangan kiri
    d.polygon(P([(250,540),(340,560),(340,640),(250,620)]),fill=(246,236,208),outline=OL);d.polygon(P([(340,560),(430,540),(430,620),(340,640)]),fill=(236,224,194),outline=OL)
    for k in range(3):y=570+k*16;d.line(P([(264,y),(326,y+10)]),fill=(150,120,90),width=3*S);d.line(P([(354,y+10),(416,y)]),fill=(150,120,90),width=3*S)
    arm(d,[(290,402),(250,490),(300,590)],(92,60,130),(190,160,255),(245,215,190))
    arm(d,[(510,402),(600,380),(650,300)],(92,60,130),(190,160,255),(245,215,190))
build('eira',0,0,0,eira);build('kael',0,0,0,kael);build('mira',0,0,0,mira)
