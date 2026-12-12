# v2.7.3: ikon kartu rekan: eira_hujan, kael_jerat, mira_catatan. Jalankan dari root proyek: python3 tools/gen_v273.py (butuh Pillow)
import math
from PIL import Image,ImageDraw
src=open('tools/gen_v26.py').read()
exec(src.split('# ---------------- tiket')[0])
def arrow(d,x0,y0,x1,y1,col,hd,sh=(150,110,60)):
    a=math.atan2(y1-y0,x1-x0)
    d.line([(x0,y0),(x1,y1)],fill=sh,width=16)
    d.polygon([(x1+34*math.cos(a),y1+34*math.sin(a)),(x1+14*math.cos(a+1.55),y1+14*math.sin(a+1.55)),(x1+14*math.cos(a-1.55),y1+14*math.sin(a-1.55))],fill=hd,outline=(70,84,96))
    for k in(0,26):   # bulu
        bx,by=x0+k*math.cos(a),y0+k*math.sin(a)
        d.polygon([(bx,by),(bx-28*math.cos(a)+22*math.cos(a+1.57),by-28*math.sin(a)+22*math.sin(a+1.57)),(bx-12*math.cos(a)+22*math.cos(a+1.57),by-12*math.sin(a)+22*math.sin(a+1.57))],fill=col)
        d.polygon([(bx,by),(bx-28*math.cos(a)-22*math.cos(a+1.57),by-28*math.sin(a)-22*math.sin(a+1.57)),(bx-12*math.cos(a)-22*math.cos(a+1.57),by-12*math.sin(a)-22*math.sin(a+1.57))],fill=col)
def g_eira():
    L=layer();d=ImageDraw.Draw(L)
    for i in range(14):   # kilau hijau di belakang
        a=i*math.pi/7;d.polygon([(256+120*math.cos(a-.08),256+120*math.sin(a-.08)),(256+(214 if i%2==0 else 176)*math.cos(a),256+(214 if i%2==0 else 176)*math.sin(a)),(256+120*math.cos(a+.08),256+120*math.sin(a+.08))],fill=(150,230,130))
    for x0,y0,x1,y1 in((120,60,230,300),(230,40,300,330),(340,70,390,320)):
        arrow(d,x0,y0,x1,y1,(120,210,100),(226,236,246))
    # busur di bawah
    d.arc([70,330,442,520],200,340,fill=(140,92,50),width=26);d.arc([70,330,442,520],200,340,fill=(196,140,80),width=12)
    d.line([(100,414),(412,414)],fill=(250,250,240),width=6)
    return L
finish(g_eira(),(130,230,120),f'{O}/cards/eira_hujan.png')
def g_kael():
    L=layer();d=ImageDraw.Draw(L)
    for i in range(12):   # duri jerat
        a=i*math.pi/6;d.polygon([(256+112*math.cos(a-.12),262+112*math.sin(a-.12)),(256+196*math.cos(a),262+196*math.sin(a)),(256+112*math.cos(a+.12),262+112*math.sin(a+.12))],fill=(210,214,226),outline=(80,86,106))
    d.ellipse([86,92,426,432],outline=(150,100,52),width=44);d.ellipse([86,92,426,432],outline=(214,160,92),width=22)
    for i in range(24):   # tekstur tali
        a=i*math.pi/12;x=256+170*math.cos(a);y=262+170*math.sin(a);d.line([(x-12*math.sin(a)-6*math.cos(a),y+12*math.cos(a)-6*math.sin(a)),(x+12*math.sin(a)+6*math.cos(a),y-12*math.cos(a)+6*math.sin(a))],fill=(104,66,32),width=5)
    d.polygon(chaikin([(226,404),(286,404),(330,500),(256,470),(184,500)],2),fill=(176,120,64),outline=(104,66,32))   # ujung tali
    d.ellipse([222,388,290,456],fill=(214,160,92),outline=(104,66,32),width=7)   # simpul
    d.ellipse([236,262,276,302],fill=(255,206,90),outline=(104,66,32),width=6)   # umpan di tengah
    return L
finish(g_kael(),(255,170,70),f'{O}/cards/kael_jerat.png')
def g_mira():
    L=layer();d=ImageDraw.Draw(L)
    L=comp(L,vgrad((40,230,472,470),(86,60,150),(46,30,96),lambda m:(m.polygon(chaikin([(40,250),(256,300),(472,250),(472,440),(256,480),(40,440)],2),fill=255))));d=ImageDraw.Draw(L)
    d.polygon(chaikin([(60,250),(256,292),(256,462),(60,426)],1),fill=(246,236,208),outline=(110,80,50));d.polygon(chaikin([(452,250),(256,292),(256,462),(452,426)],1),fill=(236,224,194),outline=(110,80,50))
    d.line([(256,292),(256,462)],fill=(110,80,50),width=8)
    for k in range(4):   # baris tulisan
        y=316+k*28;d.line([(84,y-2*k+2),(228,y+10)],fill=(150,120,90),width=6);d.line([(284,y+10),(430,y-2*k+2)],fill=(150,120,90),width=6)
    for i in range(16):   # cahaya rune
        a=i*math.pi/8;d.polygon([(256+60*math.cos(a-.09),170+60*math.sin(a-.09)),(256+(150 if i%2==0 else 112)*math.cos(a),170+(150 if i%2==0 else 112)*math.sin(a)),(256+60*math.cos(a+.09),170+60*math.sin(a+.09))],fill=(190,160,255))
    d.polygon(star_pts(256,170,88,34,4,-math.pi/2),fill=(255,244,170),outline=(150,100,220))
    d.ellipse([232,146,280,194],fill=(120,230,255),outline=(60,130,200),width=6)
    return L
finish(g_mira(),(170,130,255),f'{O}/cards/mira_catatan.png')
print('ok')
