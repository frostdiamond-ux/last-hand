# Pembuat aset Last Hand: python3 tools/gen.py (butuh Pillow)
import os,random
from PIL import Image,ImageDraw,ImageFilter,ImageChops
O='public/assets';random.seed(7);W,H=1280,720
def grad(a,b):
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):d.line([(0,y),(W,y)],fill=tuple(int(a[i]+(b[i]-a[i])*y/H) for i in range(3)))
    return im
def glow(im,cx,cy,r,c):
    l=Image.new('RGB',(W,H));ImageDraw.Draw(l).ellipse([cx-r,cy-r,cx+r,cy+r],fill=c)
    return ImageChops.add(im,l.filter(ImageFilter.GaussianBlur(r/2)))
def fog(im,c):
    l=Image.new('RGB',(W,H));d=ImageDraw.Draw(l)
    for _ in range(14):
        x=random.randint(-100,W);y=random.randint(H//2,H-40);d.ellipse([x,y,x+random.randint(300,600),y+random.randint(40,90)],fill=c)
    return ImageChops.add(im,l.filter(ImageFilter.GaussianBlur(40)))
def save(im,n):
    v=Image.new('L',(W,H));ImageDraw.Draw(v).ellipse([-W*.2,-H*.3,W*1.2,H*1.3],fill=255)
    v=v.filter(ImageFilter.GaussianBlur(120)).point(lambda p:int(80+p*.7))
    ImageChops.multiply(im,Image.merge('RGB',[v]*3)).save(f'{O}/{n}.png',optimize=True)
K=(5,3,9)
def title():
    im=glow(grad((14,6,24),(58,10,28)),900,240,200,(170,30,45));d=ImageDraw.Draw(im)
    d.ellipse([840,180,960,300],fill=(150,28,40));x=0
    while x<W:
        h=random.randint(140,300);d.rectangle([x,H-h,x+60,H],fill=K);d.polygon([(x-6,H-h),(x+66,H-h),(x+30,H-h-70)],fill=K);x+=random.randint(60,110)
    save(fog(im,(40,22,50)),'bg_title')
def hall():
    im=glow(grad((16,8,28),(40,14,34)),640,300,260,(120,20,40));d=ImageDraw.Draw(im)
    for x in range(60,W,200):
        d.rectangle([x,0,x+60,H],fill=(10,6,16));d.rounded_rectangle([x+80,160,x+130,420],20,fill=(150,40,50))
    d.rectangle([0,560,W,H],fill=(22,12,28));d.polygon([(560,560),(580,300),(700,300),(720,560)],fill=K)
    save(fog(im,(36,18,44)),'bg_hall')
def manor():
    im=glow(grad((30,22,40),(78,48,44)),640,260,300,(120,90,40));d=ImageDraw.Draw(im)
    for x in range(100,W,260):d.rounded_rectangle([x,120,x+110,460],55,fill=(220,185,110))
    for x in range(0,W,260):d.rectangle([x,0,x+50,H],fill=(18,12,22))
    d.rectangle([0,560,W,H],fill=(30,20,28));save(fog(im,(40,30,30)),'bg_manor')
def cave():
    im=glow(grad((8,10,18),(26,20,36)),700,380,230,(40,70,130));d=ImageDraw.Draw(im)
    for x in range(-40,W,70):
        h=random.randint(70,220);d.polygon([(x,0),(x+80,0),(x+40,h)],fill=K)
    for x in range(-40,W,90):
        h=random.randint(40,150);d.polygon([(x,H),(x+100,H),(x+50,H-h)],fill=K)
    save(fog(im,(24,26,46)),'bg_cave')
for f in(title,hall,manor,cave):f()
S=lambda b,vb='0 0 400 560':f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><defs><filter id="b"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".65" stop-opacity="0"/><stop offset="1" stop-opacity=".6"/></linearGradient></defs>{b}<rect width="400" height="560" fill="url(#f)"/></svg>'
def char(p):
    s,hr,st,rb,tr,ey,ex=p['skin'],p['hair'],p['st'],p['robe'],p['trim'],p['eye'],p['ex'];o=''
    for e in ex:
        if e.startswith('aura'):o+=f'<circle cx="200" cy="240" r="170" fill="{e[5:]}" opacity=".28" filter="url(#b)"/>'
    if st=='hood':o+=f'<path d="M105 330 Q95 90 200 85 Q305 90 295 330Z" fill="{rb}"/>'
    if st=='long':o+=f'<path d="M118 200 Q104 420 140 470 L260 470 Q296 420 282 200Z" fill="{hr}"/>'
    o+=f'<path d="M10 560 L45 400 Q110 345 200 350 Q290 345 355 400 L390 560Z" fill="{rb}"/><path d="M150 352 L200 440 L250 352 L225 346 L200 380 L175 346Z" fill="{tr}"/>'
    if'pauldron'in ex:o+=f'<ellipse cx="78" cy="410" rx="58" ry="34" fill="#9aa0ae"/><ellipse cx="322" cy="410" rx="58" ry="34" fill="#9aa0ae"/>'
    o+=f'<rect x="176" y="290" width="48" height="70" fill="{s}"/><ellipse cx="200" cy="222" rx="72" ry="88" fill="{s}"/>'
    if st=='short':o+=f'<path d="M124 220 Q112 108 200 104 Q288 108 276 220 Q252 160 200 164 Q150 160 124 220Z" fill="{hr}"/>'
    if st=='long':o+=f'<path d="M124 220 Q112 108 200 104 Q288 108 276 220 Q250 150 200 156 Q150 150 124 220Z" fill="{hr}"/>'
    if st=='hood':o+=f'<path d="M122 232 Q116 108 200 100 Q284 108 278 232 Q262 160 200 162 Q138 160 122 232Z" fill="{rb}" stroke="{tr}" stroke-width="3"/>'
    if'horns'in ex:o+=f'<path d="M136 150 Q92 70 116 14 Q150 70 168 124Z M264 150 Q308 70 284 14 Q250 70 232 124Z" fill="#2a2030"/>'
    if'crown'in ex:o+=f'<path d="M150 118 L160 78 L180 106 L200 70 L220 106 L240 78 L250 118Z" fill="#d4a24c"/>'
    if'halo'in ex:o+='<ellipse cx="200" cy="88" rx="70" ry="14" fill="none" stroke="#f2e6b0" stroke-width="5" opacity=".9"/>'
    for x in(168,232):o+=f'<ellipse cx="{x}" cy="232" rx="14" ry="7" fill="{ey}" filter="url(#b)"/><ellipse cx="{x}" cy="232" rx="10" ry="5" fill="{ey}"/>'
    o+='<path d="M150 214 L186 222 M250 214 L214 222" stroke="#0006" stroke-width="5"/><path d="M182 276 Q200 284 218 276" stroke="#0008" stroke-width="4" fill="none"/>'
    if'scar'in ex:o+='<path d="M226 200 L246 262" stroke="#8a2a3a" stroke-width="4"/>'
    return S(o)
def mon(c,k):
    o=f'<ellipse cx="200" cy="260" rx="150" ry="120" fill="{c}"/>'
    if k=='bat':o+=f'<path d="M60 220 L0 120 L120 190Z M340 220 L400 120 L280 190Z" fill="{c}"/>'
    if k=='rat':o+=f'<circle cx="90" cy="150" r="48" fill="{c}"/><circle cx="310" cy="150" r="48" fill="{c}"/>'
    if k=='goblin':o+=f'<path d="M60 230 L0 190 L70 280Z M340 230 L400 190 L330 280Z" fill="{c}"/>'
    if k=='mush':o+=f'<ellipse cx="200" cy="170" rx="190" ry="110" fill="#8a2a6a"/><circle cx="120" cy="140" r="22" fill="#e8dfd0"/><circle cx="270" cy="120" r="28" fill="#e8dfd0"/>'
    if k=='boss':o+=f'<path d="M90 190 Q30 80 60 10 Q120 70 150 160Z M310 190 Q370 80 340 10 Q280 70 250 160Z" fill="#2a2030"/>'
    for x in(150,250):o+=f'<circle cx="{x}" cy="240" r="22" fill="#ffb030" filter="url(#b)"/><circle cx="{x}" cy="240" r="13" fill="#ffd060"/>'
    o+='<path d="M120 320 L145 360 L170 320 L200 362 L230 320 L255 360 L280 320Z" fill="#e8dfd0"/>'
    return S(o,'0 0 400 400').replace('height','h')
P=dict(
malzereth=dict(skin='#b9b2c4',hair='#15101c',st='long',robe='#1a0f26',trim='#c1272d',eye='#ff3040',ex=['horns','crown','aura:#7a1020']),
aurelian=dict(skin='#e8c9a8',hair='#e8c46a',st='short',robe='#aab4c4',trim='#f2e6b0',eye='#5aa0ff',ex=['pauldron','halo','aura:#f2e6b0']),
dorian=dict(skin='#d9b894',hair='#8a8a94',st='short',robe='#1d2a44',trim='#b9975b',eye='#8090a0',ex=['pauldron']),
seraphine=dict(skin='#ecd0b8',hair='#6a4636',st='long',robe='#4a2a5c',trim='#b9975b',eye='#a080c0',ex=[]),
lucien=dict(skin='#e8c9a8',hair='#9a6a3a',st='short',robe='#d8d2c0',trim='#d4a24c',eye='#e0b040',ex=['pauldron','aura:#f2e6b0']),
pendeta=dict(skin='#d9b894',hair='#e8e8e8',st='hood',robe='#e8e4dc',trim='#d4a24c',eye='#403830',ex=[]),
bayangan=dict(skin='#2a1838',hair='#0c0810',st='long',robe='#120a1a',trim='#5a1a3a',eye='#ff2040',ex=['horns','aura:#601030']),
penjaga=dict(skin='#7a8a70',hair='#000',st='none',robe='#3a3a44',trim='#6a6a74',eye='#ffaa30',ex=['horns','pauldron']))
for k,v in P.items():open(f'{O}/chars/{k}.svg','w').write(char(v))
for k,c,t in(('kelelawar','#3a2a4a','bat'),('tikus','#6a5a52','rat'),('goblin','#4a7a3a','goblin'),('jamur','#6a5a7a','mush')):open(f'{O}/chars/{k}.svg','w').write(mon(c,t))
open(f'{O}/chars/penjaga.svg','w').write(char(P['penjaga']))
open(f'{O}/fiqstudio.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><path d="M200 20 L250 70 L200 120 L150 70Z" fill="none" stroke="#b9975b" stroke-width="6"/><path d="M185 55 H220 M185 55 V95 M185 75 H215" stroke="#e8dfd0" stroke-width="7" fill="none"/><text x="200" y="165" text-anchor="middle" font-family="Georgia,serif" font-size="40" font-style="italic" fill="#e8dfd0">fiqstudio</text></svg>')
