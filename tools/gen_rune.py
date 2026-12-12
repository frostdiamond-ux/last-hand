# Ikon Serpihan Rune (material upgrade kartu senjata): python3 tools/gen_rune.py (butuh Pillow). Gaya sama dengan batu.png (lencana + simbol).
import math
from PIL import Image,ImageDraw,ImageFilter,ImageChops
O='public/assets/items';R=512;OUT=128
def badge(c1,c2,ring):
    im=Image.new('RGBA',(R,R),(0,0,0,0));d=ImageDraw.Draw(im)
    d.ellipse([16,16,R-16,R-16],fill=c2+(255,))
    g=Image.new('RGBA',(R,R),(0,0,0,0));gd=ImageDraw.Draw(g)
    gd.ellipse([70,50,R-110,R-170],fill=c1+(170,));g=g.filter(ImageFilter.GaussianBlur(50))
    m=Image.new('L',(R,R),0);ImageDraw.Draw(m).ellipse([16,16,R-16,R-16],fill=255)
    im=Image.alpha_composite(im,Image.composite(g,Image.new('RGBA',(R,R),(0,0,0,0)),m))
    d=ImageDraw.Draw(im);d.ellipse([16,16,R-16,R-16],outline=ring+(255,),width=14);d.ellipse([34,34,R-34,R-34],outline=ring+(110,),width=4)
    return im
def shadowed(base,gl):
    sh=Image.new('RGBA',(R,R),(0,0,0,0));a=gl.split()[3].filter(ImageFilter.GaussianBlur(8))
    sh.putalpha(a.point(lambda p:int(p*.55)));sh=ImageChops.offset(sh,0,8)
    return Image.alpha_composite(Image.alpha_composite(base,sh),gl)
gl=Image.new('RGBA',(R,R),(0,0,0,0));d=ImageDraw.Draw(gl)
# aura
au=Image.new('RGBA',(R,R),(0,0,0,0));ImageDraw.Draw(au).ellipse([120,100,392,412],fill=(190,120,255,150));au=au.filter(ImageFilter.GaussianBlur(40));gl=Image.alpha_composite(gl,au);d=ImageDraw.Draw(gl)
# kristal heksagonal memanjang
body=[(256,70),(352,150),(336,340),(256,442),(176,340),(160,150)]
d.polygon(body,fill=(150,90,230))
d.polygon([(256,70),(352,150),(256,200)],fill=(205,160,255))      # sisi atas terang
d.polygon([(256,70),(160,150),(256,200)],fill=(176,120,245))
d.polygon([(256,200),(352,150),(336,340),(256,442)],fill=(110,60,190))  # sisi kanan gelap
d.polygon([(256,200),(160,150),(176,340),(256,442)],fill=(135,80,215))
d.line(body+[body[0]],fill=(235,215,255),width=8,joint='curve')
# rune bercahaya di tengah
c=(255,236,160)
d.line([(256,235),(256,385)],fill=c,width=16)
d.line([(256,270),(212,236)],fill=c,width=14);d.line([(256,270),(300,236)],fill=c,width=14)
d.line([(256,330),(214,368)],fill=c,width=14);d.line([(256,330),(298,368)],fill=c,width=14)
# kilau
d.polygon([(206,120),(216,150),(246,160),(216,170),(206,200),(196,170),(166,160),(196,150)],fill=(255,255,255))
im=shadowed(badge((140,90,220),(30,16,52),(170,130,230)),gl)
im.resize((OUT,OUT),Image.LANCZOS).save(f'{O}/rune.png',optimize=True)
print('ok')
