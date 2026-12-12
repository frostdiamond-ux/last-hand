# Aset tambahan Chapter 2 (v2.2): 4 musuh baru, 2 latar baru, peta Wilayah 2 dengan kincir air dan sumur.
# python3 tools/gen_ch2b.py [foes|bg|all]  (butuh Pillow + playwright + chromium; memakai penggambar di gen_ch2.py)
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_ch2 import P,E,L,R,wrap,shadow,sky,house,bg_map2,render,OUT,INK

def ular():
    G='#4f8a5a'; GD='#2f5a3a'; GL='#8cc27a'; BEL='#e3d9a0'
    b=shadow(640,640,600,200)
    # lilitan badan (belakang ke depan)
    b+=P('M120 560 C100 470 230 440 330 470 C450 505 560 470 540 560 C530 610 150 615 120 560 Z',G)
    b+=P('M170 548 C180 500 290 500 340 520 C400 545 480 530 488 556 C470 586 190 588 170 548 Z',BEL,4)
    for x in range(200,480,40):b+=L(f'M{x} 520 q10 18 0 52',GD,3)
    b+=P('M210 470 C200 400 300 380 360 410 C420 440 460 430 450 480 C430 510 340 470 300 470 C260 470 230 490 210 470 Z',G)
    for x,y in ((250,430),(300,412),(352,425),(402,446)):b+=E(x,y,12,8,GD,0)
    # leher tegak
    b+=P('M330 440 C300 360 300 260 350 200 L410 214 C380 280 380 360 400 440 Z',G)
    b+=P('M346 430 C330 360 330 280 362 226 L386 232 C366 290 364 360 378 430 Z',BEL,4)
    for y in range(260,430,28):b+=L(f'M350 {y} l30 4',GD,3)
    # tudung kepala
    b+=P('M300 250 C230 220 250 130 320 120 C340 70 420 70 440 120 C510 130 530 220 460 250 Z',GD)+P('M290 210 C280 120 330 70 380 72 C440 74 480 120 470 200 C450 250 410 260 380 258 C340 256 300 250 290 210 Z',G)
    b+=P('M318 150 C340 120 420 120 440 150 C430 170 330 170 318 150 Z',GL,3)
    for x,s in ((340,1),(420,-1)):
        b+=E(x,182,20,14,'#f2e23a',3)+E(x,183,4,11,'#1a0a0a',0)
    b+=L('M312 166 L360 178',INK,6)+L('M448 166 L400 178',INK,6)
    b+=P('M344 220 Q380 246 416 220 Q380 262 344 220 Z','#5a1020',3)
    b+=P('M356 224 l6 26 l6 -24 Z','#fff',2)+P('M392 224 l6 26 l6 -26 Z','#fff',2)
    b+=L('M380 250 l0 30 l-12 14 M380 280 l12 14','#d8304a',4)
    # tetes racun
    for x,y in ((364,262),(396,268)):b+=P(f'M{x} {y} q-8 14 0 20 q8 -6 0 -20 Z','#8af06a',2)
    # ekor dengan derik
    b+=P('M520 520 C570 500 600 440 590 390 C610 430 600 500 548 548 Z',G)
    b+=E(592,382,12,16,'#c9b070',3)+E(596,360,10,12,'#c9b070',3)
    return wrap(b,640,640)

def babi():
    F='#7a5236'; FD='#4e3322'; FL='#a87a52'; SN='#d99a8a'
    b=shadow(640,640,600,220)
    # badan
    b+=P('M150 330 C170 250 330 230 450 260 C540 280 580 340 570 420 C560 500 500 540 400 540 L230 540 C160 530 120 470 130 400 Z',F)
    # bulu punggung
    for i in range(12):
        x=190+i*30;y=258+abs(6-i)*4
        b+=P(f'M{x} {y+10} l10 -44 l14 40 Z',FD,3)
    b+=P('M240 420 C300 450 420 450 500 420 L500 470 C420 500 300 500 240 470 Z',FL,0)
    # kaki
    for x in (190,260,420,490):b+=P(f'M{x} 500 L{x+44} 500 L{x+40} 590 L{x+4} 590 Z',FD)+R(x,578,44,18,'#2a1c14',4,4)
    # ekor
    b+=L('M570 380 c30 -10 40 20 24 34 c-16 14 -30 -10 -10 -18',FD,7)
    # kepala
    b+=P('M90 330 C80 260 140 210 220 220 C290 230 320 300 300 380 C290 430 240 460 180 450 C120 440 96 390 90 330 Z',F)
    b+=P('M140 220 L118 170 L170 206 Z',FD,4)+P('M240 220 L262 168 L270 230 Z',FD,4)
    b+=P('M70 360 C64 330 90 316 130 320 C160 324 170 350 160 380 C150 410 110 414 86 400 C74 392 72 376 70 360 Z',SN)
    b+=E(104,354,8,12,'#3a1a1a',0)+E(136,358,8,12,'#3a1a1a',0)
    # taring melengkung
    b+=P('M96 396 C70 380 52 340 60 300 C74 336 96 364 118 380 Z','#f4ecd8',4)
    b+=P('M156 402 C176 380 196 340 190 304 C208 340 200 384 172 414 Z','#f4ecd8',4)
    # mata marah
    for x in (170,236):b+=E(x,282,13,11,'#ffd24a',3)+E(x,284,5,8,'#2a0a0a',0)
    b+=L('M150 262 L192 276',INK,8)+L('M256 262 L214 276',INK,8)
    # napas uap
    for x,y,r in ((46,300,12),(26,280,16),(14,252,20)):b+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity=".35"/>'
    return wrap(b,640,640)

def anjing():
    F='#6a5a4c'; FD='#3f342c'; FL='#9a8878'; CL='#8a4a34'
    b=shadow(640,640,600,200)
    b+=P('M470 360 C540 330 580 270 560 220 C590 270 570 350 490 400 Z',F)   # ekor
    b+=P('M220 330 L460 320 C500 330 510 400 490 470 L460 540 L250 540 L210 470 C190 410 196 350 220 330 Z',F)
    b+=P('M240 400 C300 430 420 430 470 400 L470 450 C410 480 300 480 240 450 Z',FL,0)
    for x in (230,300,400,460):b+=P(f'M{x-10} 470 L{x+30} 470 L{x+26} 590 L{x-6} 590 Z',FD)+E(x+10,592,24,12,FL,4)
    # luka pertarungan
    b+=L('M380 350 l20 40 M396 346 l20 40','#b0443c',5)
    # kepala
    b+=P('M150 200 L170 92 L226 160 L282 156 L322 86 L350 196 C360 270 316 320 250 324 C186 324 146 274 150 200 Z',F)
    b+=P('M120 260 C120 230 180 220 210 240 L230 300 C200 322 140 318 120 296 Z',FL)
    b+=E(126,252,16,13,'#2a1a1a',3)
    b+=P('M130 296 L230 300 L214 316 L142 316 Z','#5a1020',3)
    for x in range(140,226,16):b+=P(f'M{x} 298 l6 14 l6 -14 Z','#fff',2)
    for x in (220,290):b+=E(x,214,12,10,'#ff5a3a',3)+E(x,215,4,7,'#1a0a0a',0)
    b+=L('M198 196 L236 206',INK,7)+L('M312 196 L276 206',INK,7)
    # kalung berduri dan syal penjarah
    b+=P('M196 312 C230 336 310 336 344 306 L352 336 C310 370 226 370 190 344 Z','#2a1c14',4)
    for x in (214,250,290,326):b+=P(f'M{x} 340 l8 22 l8 -20 Z','#c8ced9',3)
    b+=P('M300 350 L392 330 L380 380 L330 400 Z',CL,4)+P('M380 330 L430 350 L400 380 Z',CL,4)
    return wrap(b,640,640)

def perisai():
    CL=('#4a5a7a','#2f3a52'); SK='#e8b894'
    b=shadow(640,640,602,190)
    g='<g>'
    g+=P('M246 450 L310 450 L306 580 L240 580 Z','#3b2d28')+P('M330 450 L394 450 L400 580 L334 580 Z','#3b2d28')
    g+=P('M226 566 L312 566 L316 598 L222 598 Z','#241a1a')+P('M328 566 L414 566 L418 598 L324 598 Z','#241a1a')
    g+=P('M212 270 L428 270 L442 470 L198 470 Z',CL[0])
    g+=P('M252 270 L388 270 L400 470 L240 470 Z','#8a8f9c',4)   # zirah rantai
    for y in range(290,470,22):g+=L(f'M256 {y} L396 {y}','#5d6070',3)
    g+=R(196,430,248,34,'#2a1c14',5,6)+R(300,436,40,22,'#d9a441',4,4)
    g+=P('M424 280 C472 300 484 400 472 456 L422 456 C422 400 416 340 398 310 Z',CL[1])
    g+=E(450,466,24,22,SK,4)
    # gada di tangan kanan
    g+=R(440,250,20,230,'#6b4527',5,6)+E(450,236,40,40,'#6a6a78',5)
    for a,c in ((0,(450,186)),(1,(500,236)),(2,(450,286)),(3,(400,236))):g+=P(f'M{c[0]-8} {c[1]} l8 {-14 if a in(0,) else 14 if a==2 else 0} l8 {14 if a==0 else -14 if a==2 else 0} Z','#c8ced9',3) if a in(0,2) else P(f'M{c[0]} {c[1]-8} l{14 if a==1 else -14} 8 l{-14 if a==1 else 14} 8 Z','#c8ced9',3)
    # kepala + helm besi
    g+=P('M228 190 C228 110 412 110 412 190 C412 262 372 308 320 308 C268 308 228 262 228 190 Z',SK)
    g+=P('M216 196 C210 80 430 80 424 196 L404 196 L404 168 L236 168 L236 196 Z','#8a8f9c',5)
    g+=R(310,168,20,90,'#8a8f9c',4,4)+L('M240 120 C300 96 340 96 400 120','#c8ced9',4)
    g+=P('M236 240 C260 274 380 274 404 240 L398 300 C360 322 280 322 242 300 Z',CL[1],4)
    for x in (282,358):g+=E(x,218,11,11,'#fbefe0',3)+E(x,220,6,7,'#2a1608',0)
    g+=L('M258 200 L298 212',INK,8)+L('M382 200 L342 212',INK,8)
    # perisai bundar besar di tangan kiri (paling depan)
    g+=E(196,380,130,140,'#7a5230',6)
    for k in range(-3,4):g+=L(f'M{196+k*34} {250+abs(k)*10} L{196+k*34} {510-abs(k)*10}','#5a3a22',4)
    g+=E(196,380,130,140,'none',10).replace('stroke="'+INK+'"','stroke="#6a6a78"')
    g+=E(196,380,34,34,'#c8ced9',5)+E(196,380,12,12,'#8a8f9c',3)
    g+=L('M120 300 l30 26 M250 440 l30 30','#3d2616',5)
    g+=P('M150 420 l40 -16 l-10 36 Z','#a33b3b',3)
    g+='</g>'
    return wrap(b+g,640,640)

def bg_sungai():
    b=f'<defs>{sky("s","#4a6fa8","#f2c48a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 330 C200 300 400 320 640 300 C880 280 1060 320 1280 296 L1280 720 L0 720 Z','#5a6a7a',0)
    b+=P('M0 400 C260 380 520 400 760 386 C1000 372 1160 392 1280 384 L1280 720 L0 720 Z','#4e6a44',0)
    # sungai
    b+=P('M0 500 C300 470 520 520 760 492 C980 466 1140 500 1280 488 L1280 620 C1100 640 900 600 700 630 C480 662 240 610 0 640 Z','#3a62b8',0)
    for i in range(14):b+=L(f'M{60+i*90} {540+(i%3)*24} q20 -8 40 0','#9ec0f0',4)
    # kincir air tua
    b+=house(860,470,200,150,'#5a3a36','#8a7358',False,True)
    b+=E(830,440,110,110,'none',12).replace('stroke="'+INK+'"','stroke="#5a3a22"')
    b+=E(830,440,110,110,'none',4)
    for a in range(8):
        import math
        x=830+110*math.cos(a*math.pi/4);y=440+110*math.sin(a*math.pi/4)
        b+=L(f'M830 440 L{x:.0f} {y:.0f}','#5a3a22',8)+R(x-16,y-10,32,20,'#6b4527',3,3)
    b+=E(830,440,20,20,'#3d2616',4)
    # alang-alang tepi sungai
    for x in range(20,1280,46):b+=L(f'M{x} 680 l-10 -60 M{x} 680 l4 -70 M{x} 680 l16 -52','#2f5a3a',5)+E(x+4,612,5,14,'#7a5230',2)
    for x in range(30,600,70):b+=L(f'M{x} 500 l-6 -40 M{x} 500 l6 -46','#2f5a3a',4)
    # batu sungai
    for x,y in ((300,590),(520,560),(1100,600)):b+=E(x,y,40,16,'#6a6a88',4)
    b+=f'<rect width="1280" height="720" fill="#1a1030" opacity=".1"/>'
    return wrap(b,1280,720)

def bg_balai():
    b=f'<defs>{sky("s","#1c1a3e","#6a4a7a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+='<circle cx="1040" cy="140" r="54" fill="#f4ecd0"/><circle cx="1040" cy="140" r="96" fill="#f4ecd0" opacity=".12"/>'
    b+=P('M0 450 L1280 450 L1280 720 L0 720 Z','#4a3a44',0)+P('M300 450 L980 450 L1180 720 L100 720 Z','#6a5a52',0)
    # balai desa (bangunan besar tengah)
    b+=P('M420 450 L420 250 L860 250 L860 450 Z','#7a6248',5)
    b+=P('M390 254 L640 140 L890 254 Z','#5a3a36',5)
    b+=R(580,330,120,120,'#3a2530',4,4)+L('M640 330 L640 450','#1a1428',4)
    for x in (460,760):b+=R(x,300,64,56,'#ffd36b',4,3)+L(f'M{x+32} 300 l0 56 M{x} 328 l64 0','#3a2530',3)
    b+=R(560,200,160,34,'#8a6a42',4,4)
    for x in (430,850):b+=R(x-8,250,16,200,'#5a3a22',4,3)
    # rumah samping
    b+=house(60,470,220,140,'#5a3a36','#85705a',True)+house(1010,470,220,140,'#6a4a3a','#8e7757',False,True)
    # sumur
    b+=E(300,600,70,24,'#6a6a78',5)+P('M230 600 L230 560 C230 540 370 540 370 560 L370 600 Z','#8a8f9c',5)
    b+=R(232,470,10,90,'#5a3a22',3,2)+R(358,470,10,90,'#5a3a22',3,2)+P('M218 476 L300 436 L382 476 Z','#5a3a36',4)
    # tong dan karung
    for x in (930,990):b+=R(x,560,50,70,'#6b4527',4,8)+L(f'M{x} 580 l50 0 M{x} 610 l50 0','#3d2616',4)
    b+=P('M1050 630 C1040 580 1100 570 1110 630 Z','#cdb38a',4)
    # obor
    for x in (400,880):
        b+=R(x-6,330,12,100,'#4a2e1a',3,3)+P(f'M{x-22} 332 q22 -70 44 0 q-22 -18 -44 0 Z','#ffb12e',3)+P(f'M{x-12} 330 q12 -38 24 0 Z','#fff1a0',0)
        b+=f'<circle cx="{x}" cy="310" r="80" fill="#ffb12e" opacity=".12"/>'
    for i in range(50):b+=f'<circle cx="{(i*173)%1280}" cy="{(i*61)%300}" r="{1+i%2}" fill="#d8d0ff" opacity=".6"/>'
    return wrap(b,1280,720)

def map2b():
    import math
    s=bg_map2()
    add=''
    # kincir air di sungai (tengah kiri)
    cx,cy=470,520
    add+=P(f'M{cx+20} {cy+10} L{cx+20} {cy-56} L{cx+96} {cy-56} L{cx+96} {cy+10} Z','#8a6a52',3)+P(f'M{cx+12} {cy-56} L{cx+58} {cy-88} L{cx+104} {cy-56} Z','#6a3a3a',3)
    add+=f'<circle cx="{cx}" cy="{cy-10}" r="40" fill="none" stroke="#5a3a22" stroke-width="8"/>'
    for a in range(8):x=cx+40*math.cos(a*math.pi/4);y=cy-10+40*math.sin(a*math.pi/4);add+=L(f'M{cx} {cy-10} L{x:.0f} {y:.0f}','#5a3a22',5)
    # balai desa
    add+=P('M840 470 L840 410 L940 410 L940 470 Z','#7a6248',3)+P('M828 412 L890 372 L952 412 Z','#5a3a36',3)+R(878,440,24,30,'#ffd36b',2,2)
    return s.replace('</svg>',add+'</svg>')

if __name__=='__main__':
    what=sys.argv[1] if len(sys.argv)>1 else 'all'
    items=[]
    if what in('foes','all'):
        items+=[(f'{OUT}/chars/{k}.png',f(),640,640,True) for k,f in (('ular',ular),('babi',babi),('anjing',anjing),('perisai',perisai))]
    if what in('bg','all'):
        items+=[(f'{OUT}/bg_sungai.png',bg_sungai(),1280,720,False),(f'{OUT}/bg_balai.png',bg_balai(),1280,720,False),(f'{OUT}/bg_map2.png',map2b(),1280,720,False)]
    render(items)
