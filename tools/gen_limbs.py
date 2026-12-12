# Lapisan lengan Golem & Raja Iblis (v0.9z). Jalankan dari folder proyek: python3 tools/gen_limbs.py
import base64,io,re
from PIL import Image,ImageDraw,ImageChops
from playwright.sync_api import sync_playwright
C='public/assets/chars/'
# --- golem: potong lengan dari PNG asli (koordinat 640x640)
g=Image.open(C+'golem.png').convert('RGBA');a=g.getchannel('A')
def mask(pts):
    m=Image.new('L',g.size);ImageDraw.Draw(m).polygon(pts,fill=255);return m
L=[(112,262),(215,262),(196,330),(194,425),(168,455),(163,525),(181,525),(167,614),(38,600),(51,524),(68,522),(84,420),(100,300)]
body=g.copy()
for side,n in((1,'L'),(-1,'R')):
    fx=lambda p:[(x if side==1 else 640-x,y) for x,y in p]
    from PIL import ImageFilter
    m=mask(fx(L)).filter(ImageFilter.MaxFilter(21))
    keep=mask(fx([(198,276),(270,250),(270,530),(221,518),(172,400)]))
    d=ImageDraw.Draw(keep);cx=170 if side==1 else 470;d.ellipse([cx-56,238,cx+56,331],fill=255)
    m=ImageChops.subtract(m,keep)
    body.putalpha(ImageChops.subtract(body.getchannel('A'),m))
    arm=g.copy();arm.putalpha(ImageChops.multiply(a,m))
    up=Image.new('RGBA',g.size);d=ImageDraw.Draw(up)
    x=156 if side==1 else 484
    d.ellipse([x-28,270,x+28,326],fill=(110,105,140,255),outline=(27,22,52,255),width=4)
    up.alpha_composite(Image.composite(arm,Image.new('RGBA',g.size),mask([(0,0),(640,0),(640,432),(0,432)])))
    fore=Image.composite(arm,Image.new('RGBA',g.size),mask([(0,424),(640,424),(640,640),(0,640)]))
    x=122 if side==1 else 518;d=ImageDraw.Draw(fore)
    d.ellipse([x-42,396,x+42,456],fill=(139,133,167,255),outline=(27,22,52,255),width=4)
    d.arc([x-30,404,x+30,446],200,300,fill=(180,174,205,255),width=5)
    up.save(C+f'golem_up{n}.png',optimize=True);fore.save(C+f'golem_fore{n}.png',optimize=True)
body.save(C+'golem_body.png',optimize=True)
# --- raja iblis: gambar ulang dari sumber SVG tanpa lengan; bahu + kepala jadi lapisan depan
src=open('tools/gen_new_chars.py').read()
ns={'__file__':'tools/gen_new_chars.py'}
exec(src[:src.index("CH={'pengawal'")].replace('import numpy as np',''),ns)
f=src[src.index('def rajaiblis(e):'):src.index("CH={'pengawal'")]
a0,a1,a2,a3=(f.index('    # '+s) for s in('bahu berduri','lengan kiri','rambut belakang','leher'))
head=f[:f.index("    o=f'<ellipse")]
exec(head.replace('rajaiblis','body')+f[len(head):a0]+'    return wrap(o)\n',ns)
exec(head.replace('rajaiblis','front')+"    o=''\n"+f[a0:a1]+f[a2:],ns)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':800,'height':1120})
    for n in('body','front'):
        pg.set_content('<style>body{margin:0}svg{display:block;width:800px;height:1120px}</style>'+ns[n]('idle'))
        pg.screenshot(path=C+f'rajaiblis_{n}.png',omit_background=True)
    b.close()
