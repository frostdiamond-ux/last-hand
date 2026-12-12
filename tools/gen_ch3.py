# Aset Chapter 3 (Hutan Tanpa Arah): Kael, 10 musuh Hutan Kabut, latar cerita, peta Wilayah 3, latar layar peta.
# PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/gen_ch3.py [kael|foes|bg|all]
import sys, os, random, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_ch2 import P,E,L,R,wrap,shadow,sky,render,OUT,INK

# ---------------- Kael (800x1120): pemburu perbatasan ----------------
def kael(arms=True):
    # arms=False: tanpa lengan dan tanpa busur (busur jadi prop terpisah, lihat kael_bow). Tangan digambar rig.js lewat cfg.idle.
    SK='#e9b98f'; SKS='#d59c72'; HAIR='#4a3424'; HAIRD='#2e1f15'
    LEA='#7a5434'; LEAD='#4e331f'; GRN='#4f6a3a'; GRND='#34482a'; PANT='#5a4a36'; BOOT='#2f2218'; SCF='#a8743a'
    b=shadow(800,1120,1090,220)
    # busur panjang (arms=False: lepas, dipegang tangan kanan lewat prop kael_bow)
    if arms:b+=L('M560 140 C660 330 660 620 540 860','#6b4426',14)+L('M560 140 C660 330 660 620 540 860','#9a6a3a',7)+L('M560 140 L540 860','#e8dcc0',3)
    # jubah pendek
    b+=P('M282 350 C240 480 236 640 236 760 C330 790 470 790 564 760 C564 640 560 480 518 350 Z',GRND)
    # kaki
    b+=P('M330 700 L392 700 L390 980 L330 980 Z',PANT)+P('M408 700 L470 700 L472 980 L410 980 Z',PANT)
    b+=P('M312 930 L398 930 L402 1062 C402 1084 390 1090 370 1090 L312 1090 C292 1090 290 1066 308 1060 Z',BOOT)
    b+=P('M402 930 L488 930 L492 1060 C510 1066 508 1090 488 1090 L430 1090 C410 1090 398 1084 398 1062 Z',BOOT)
    b+=R(312,930,86,24,LEA,4,5)+R(402,930,86,24,LEA,4,5)
    # tunik + rompi kulit
    b+=P('M312 360 L488 360 L500 720 L300 720 Z',GRN)
    b+=P('M318 372 L400 396 L482 372 L490 610 L310 610 Z',LEA)
    b+=L('M400 396 L400 610',LEAD,4)
    for y in (430,470,510,550):b+=E(380,y,5,5,'#d9a441',2)+E(420,y,5,5,'#d9a441',2)
    b+=R(300,596,200,34,LEAD,5,8)+R(382,598,36,30,'#b8b8c4',4,4)
    # tali tabung panah + pisau di pinggang
    b+=P('M480 360 L330 590 L310 574 L462 344 Z',LEAD,4)
    b+=P('M450 630 L470 630 L478 720 L460 740 L444 720 Z','#c9ccd8',4)+R(446,618,28,18,LEAD,3,3)
    if arms:
        # lengan
        b+=P('M306 372 C258 404 246 520 258 612 L316 616 C316 540 320 452 334 398 Z',GRN)
        b+=P('M494 372 C542 404 554 520 542 612 L484 616 C484 540 480 452 466 398 Z',GRN)
        b+=P('M256 560 L318 566 L320 662 C320 684 258 686 254 662 Z',LEA)+P('M544 560 L482 566 L480 662 C480 684 542 686 546 662 Z',LEA)
        b+=E(288,684,28,25,SK,4)+E(512,684,28,25,SK,4)
    else:
        b+=P('M262 416 C262 382 290 374 292 374 C294 374 322 382 322 416 Z',GRN)+P('M478 416 C478 382 506 374 508 374 C510 374 538 382 538 416 Z',GRN)
    # syal
    b+=P('M318 330 C350 300 450 300 482 330 C470 380 330 380 318 330 Z',SCF)
    b+=P('M340 350 L320 470 L356 462 L372 366 Z',SCF,4)
    # leher, kepala
    b+=P('M374 290 L426 290 L430 340 C412 356 388 356 370 340 Z',SKS,4)
    b+=P('M304 200 C304 116 348 92 400 92 C452 92 496 116 496 200 C496 262 458 318 400 320 C342 318 304 262 304 200 Z',SK)
    b+=P('M304 212 C284 202 278 232 302 246 Z',SK,4)+P('M496 212 C516 202 522 232 498 246 Z',SK,4)
    # janggut tipis
    b+=P('M330 252 C350 312 450 312 470 252 C460 300 430 322 400 322 C370 322 340 300 330 252 Z',HAIRD,3,'opacity=".55"')
    for x in (352,448):
        b+=P(f'M{x-30} 212 C{x-12} 196 {x+12} 196 {x+30} 212 C{x+12} 226 {x-12} 226 {x-30} 212 Z','#fbf4ee',4)
        b+=E(x,212,13,15,'#5a7a3a',3)+E(x,213,7,9,'#1a1208',0)+E(x-4,207,3,4,'#fff',0)
        b+=L(f'M{x-34} 190 L{x+30} {184 if x<400 else 196}',HAIRD,9)
    b+=L('M430 160 L452 236','#c98f78',4)   # bekas luka
    b+=L('M392 258 Q400 264 408 258','#b07a60',4)+L('M378 284 Q400 292 422 282','#7a3a30',5)
    # rambut pendek acak
    b+=P('M298 196 C290 110 340 70 400 70 C470 70 512 110 502 196 C488 160 470 140 448 132 C440 150 420 158 400 150 C380 160 352 156 340 138 C320 150 306 170 298 196 Z',HAIR)
    for x in (330,360,400,440,470):b+=P(f'M{x} 80 l14 -26 l10 30 Z',HAIR,4)
    b+=L('M340 100 C370 90 430 90 460 104',HAIRD,4)
    return wrap(b,800,1120)

# busur Kael sebagai prop terpisah (100x700). Titik genggam di tengah lengkung: (82,350). Tali ada di sisi badan.
def kael_bow():
    b=L('M30 10 C100 200 100 500 30 690','#6b4426',14)+L('M30 10 C100 200 100 500 30 690','#9a6a3a',7)+L('M30 10 L30 690','#e8dcc0',3)
    b+=P('M72 318 L94 318 L94 382 L72 382 Z','#4e331f',3)
    return wrap(b,100,700)

# ---------------- musuh Hutan Kabut (640x640) ----------------
def rusa():
    F='#8a6a4a'; FD='#5a4230'; FL='#c9a47a'; HN='#d8cfc0'
    b=shadow(640,640,596,190)
    b+=P('M190 320 C220 270 420 270 460 320 L470 460 C470 500 200 500 190 460 Z',F)
    b+=P('M240 400 C300 430 380 430 430 400 L430 470 C380 490 300 490 240 470 Z',FL,0)
    for x in (206,266,392,446):b+=P(f'M{x} 450 L{x+30} 450 L{x+26} 590 L{x+4} 590 Z',FD)+R(x,574,30,18,'#2a1c14',3,3)
    b+=P('M440 300 C450 230 470 190 500 170 L540 190 C520 220 500 270 480 320 Z',F)
    b+=P('M470 150 C470 110 560 110 570 150 C580 200 550 220 520 220 C490 220 470 190 470 150 Z',F)
    b+=E(560,178,16,12,'#2a1b20',3)
    b+=E(500,150,9,10,'#f04a2a',3)+E(502,151,3,6,'#1a0a0a',0)
    # tanduk berduri
    for s in (-1,1):
        x0=505+s*18
        b+=L(f'M{x0} 120 C{x0+s*20} 70 {x0+s*10} 30 {x0+s*40} 10',HN,12)
        for t in (0,1,2):b+=L(f'M{x0+s*(8+t*10)} {96-t*28} l{s*30} -10','#d8cfc0',8)
        for t in (0,1,2):b+=P(f'M{x0+s*(16+t*10)} {90-t*28} l{s*14} -4 l{-s*6} 12 Z','#7aa04a',2)
    b+=P('M180 320 C150 300 140 340 170 350 Z',FL,4)
    b+=L('M230 330 q20 -16 40 0 M300 320 q20 -16 40 0','#7aa04a',5)  # lumut di punggung
    return wrap(b,640,640)

def kunang():
    b=shadow(640,640,600,120)
    b+='<defs><radialGradient id="gw"><stop offset="0" stop-color="#d8ff7a" stop-opacity=".9"/><stop offset="1" stop-color="#7aff9a" stop-opacity="0"/></radialGradient></defs>'
    b+='<circle cx="320" cy="360" r="230" fill="url(#gw)"/>'
    for s in (-1,1):
        b+=P(f'M320 300 C{320+s*160} 180 {320+s*250} 230 {320+s*220} 320 C{320+s*200} 380 {320+s*100} 360 320 330 Z','#cfe8ff',4,'opacity=".75"')
        b+=P(f'M320 340 C{320+s*140} 380 {320+s*190} 460 {320+s*140} 490 C{320+s*90} 500 {320+s*40} 420 320 360 Z','#b8d8f0',4,'opacity=".7"')
    b+=E(320,420,50,90,'#f2ff7a',5)+E(320,420,30,60,'#ffffff',0,'opacity=".6"')
    for y in (380,410,440,470):b+=L(f'M276 {y} q44 10 88 0','#b8c43a',4)
    b+=E(320,290,62,58,'#3a3a5a')
    for x in (296,344):b+=E(x,286,18,22,'#e8fff0',3)+E(x,290,7,10,'#0a2a1a',0)
    b+=L('M296 240 C280 190 250 180 240 160 M344 240 C360 190 390 180 400 160','#3a3a5a',5)
    b+=E(240,158,10,10,'#f2ff7a',3)+E(400,158,10,10,'#f2ff7a',3)
    b+=P('M300 320 Q320 334 340 320','none',4)
    return wrap(b,640,640)

def akar():
    W='#6a4a2e'; WD='#422c1a'; WL='#94704a'; M='#5a8a3a'
    b=shadow(640,640,600,230)
    for i,x in enumerate((110,190,450,530)):
        s=-1 if x<320 else 1
        b+=P(f'M{x} 600 C{x-s*30} 500 {x+s*40} 400 {x-s*10} 300 C{x+s*20} 260 {x+s*40} 270 {x+s*30} 310 C{x+s*60} 420 {x+s*10} 500 {x+40} 600 Z',W)
        b+=L(f'M{x+10} 560 C{x} 480 {x+s*20} 400 {x+5} 330',WD,4)
    # batang inti
    b+=P('M230 600 C210 460 220 320 260 220 C290 160 350 160 380 220 C420 320 430 460 410 600 Z',W)
    for y in (300,380,460,540):b+=L(f'M250 {y} q70 -20 140 0',WD,4)
    b+=P('M230 230 C200 180 210 130 250 120 C300 100 360 100 400 130 C440 160 430 210 400 240 Z',M,4)
    for x,y in ((250,140),(300,120),(360,124),(410,170)):b+=E(x,y,18,10,'#7aaa4a',3)
    # mata kuning di celah kulit kayu
    for x in (288,352):b+=P(f'M{x-26} 300 Q{x} 278 {x+26} 300 Q{x} 316 {x-26} 300 Z','#f2d23a',4)+E(x,300,5,9,'#1a0a0a',0)
    b+=P('M280 360 Q320 340 360 360 Q350 400 320 402 Q290 400 280 360 Z','#1a1008',4)
    for x in (296,320,344):b+=P(f'M{x-6} 362 l6 14 l6 -14 Z','#d8cfa0',2)
    return wrap(b,640,640)

def beruang():
    F='#5a4636'; FD='#3a2c22'; M='#6aa04a'; MD='#4a7a32'
    b=shadow(640,640,600,230)
    b+=P('M140 360 C140 250 500 250 500 360 L510 520 C510 590 130 590 130 520 Z',F)
    for x in (140,220,350,430):b+=P(f'M{x} 500 L{x+70} 500 L{x+66} 590 L{x+4} 590 Z',FD)+''.join(L(f'M{x+12+k*16} 590 l0 12','#e8e0d0',5) for k in range(4))
    # lumut di punggung
    b+=P('M160 300 C200 250 440 250 480 300 C470 330 420 320 380 330 C330 310 290 330 250 320 C210 330 170 330 160 300 Z',M,4)
    for x,y in ((210,280),(280,266),(350,270),(420,284)):b+=E(x,y,14,8,'#8ac85a',0)+L(f'M{x} {y} l0 -18','#c8e88a',3)+E(x,y-20,6,6,'#f2a0d0',2)
    b+=P('M220 400 C280 430 360 430 420 400 L420 480 C360 500 280 500 220 480 Z',MD,0,'opacity=".25"')
    # kepala
    b+=P('M220 220 C220 140 420 140 420 220 C430 300 380 340 320 340 C260 340 210 300 220 220 Z',F)
    b+=E(230,150,30,30,F)+E(410,150,30,30,F)+E(230,150,14,14,'#8a6a52',0)+E(410,150,14,14,'#8a6a52',0)
    b+=E(320,270,54,40,'#9a7a5a',4)+E(320,250,18,12,'#1a1010',3)
    b+=P('M290 290 Q320 312 350 290','none',5)
    for x in (276,364):b+=E(x,214,12,10,'#ff5a3a',3)+E(x,215,4,7,'#1a0a0a',0)
    b+=L('M252 192 L294 206',INK,7)+L('M388 192 L346 206',INK,7)
    return wrap(b,640,640)

CRESTD=lambda x,y,s=1:(P(f'M{x-30*s} {y-34*s} h{60*s} v{36*s} c0 {24*s} -{18*s} {36*s} -{30*s} {42*s} c-{12*s} -{6*s} -{30*s} -{18*s} -{30*s} -{42*s} Z','#3a1a4a',3)+
    P(f'M{x} {y-24*s} l{12*s} {18*s} l-{12*s} {24*s} l-{12*s} -{24*s} Z','#c03a5a',2))

def prajurit(kind='pedang'):
    A='#2a2a3e'; AD='#16162a'; AL='#4a4a66'; G='#b45cff'
    b=shadow(640,640,600,170)
    b+='<defs><radialGradient id="sm"><stop offset="0" stop-color="#5a2a8a" stop-opacity=".6"/><stop offset="1" stop-color="#1a0a2a" stop-opacity="0"/></radialGradient></defs><ellipse cx="320" cy="400" rx="260" ry="240" fill="url(#sm)"/>'
    # kaki berupa asap
    b+=P('M230 440 L410 440 L430 560 C400 600 380 560 360 600 C340 560 300 600 280 560 C260 600 230 590 210 560 Z',AD)
    b+=P('M220 250 L420 250 L440 460 L200 460 Z',A)
    b+=P('M240 270 L400 270 L410 440 L230 440 Z',AL,4)
    b+=CRESTD(320,350,1.3)
    b+=E(200,262,46,34,AL)+E(440,262,46,34,AL)
    # helm bertanduk
    b+=P('M250 160 C250 90 390 90 390 160 L396 240 L244 240 Z',A)
    b+=P('M256 140 C220 120 210 80 230 50 C240 100 260 110 270 120 Z',AL,4)+P('M384 140 C420 120 430 80 410 50 C400 100 380 110 370 120 Z',AL,4)
    b+=R(270,170,100,16,AD,3,4)
    for x in (296,344):b+=E(x,178,12,5,G,0)
    if kind=='pedang':
        b+=P('M450 300 L470 300 L476 140 L460 110 L444 140 Z','#6a6a8a',4)+R(430,300,60,14,AD,3,4)+R(452,312,16,50,AD,3,3)
        b+=E(456,330,26,24,AL,4)+P('M150 300 C120 360 130 420 170 450 L200 430 C180 400 180 360 200 320 Z',AL,4)+CRESTD(170,380,.7)
    else:
        b+=L('M470 180 C530 280 530 420 470 520','#3a2a4a',12)+L('M470 180 L470 520','#c8a0ff',3)
        b+=E(470,350,24,24,AL,4)+L('M180 350 L460 350','#e8d0ff',5)+P('M170 350 l24 -12 l0 24 Z',G,3)
        b+=P('M170 300 L230 300 L240 360 L180 360 Z',AL,4)
    return wrap(b,640,640)

def serkabut():
    F='#a8b4c8'; FD='#6a7890'; FL='#e0e8f4'
    b=shadow(640,640,596,200)
    b+='<defs><linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0e8f4" stop-opacity="0"/><stop offset=".4" stop-color="#e0e8f4" stop-opacity=".9"/></linearGradient></defs>'
    b+=P('M40 420 C120 380 180 400 220 390 L230 470 C160 480 100 470 40 420 Z','url(#fd)',0)
    b+=P('M200 340 C220 300 420 290 460 340 L480 500 C470 540 210 540 200 500 Z',F)
    b+=P('M120 380 C100 320 150 300 210 330',F)
    for x in (214,276,392,446):b+=P(f'M{x} 480 L{x+34} 480 L{x+30} 590 L{x+4} 590 Z',FD)
    for x,y in ((260,360),(330,350),(400,360)):b+=L(f'M{x} {y} q12 30 0 60',FD,4)
    b+=P('M420 240 L440 140 L486 200 L530 200 L570 140 L580 250 C590 320 550 370 500 372 C450 370 414 320 420 240 Z',F)
    b+=P('M470 300 C480 280 540 280 550 300 C556 350 530 372 510 372 C490 372 462 350 470 300 Z',FL)
    b+=P('M494 312 L528 312 L516 338 L506 338 Z','#2a2a40',3)
    for x in (468,548):b+=E(x,250,14,9,'#8af0ff',3)+E(x,250,4,7,'#0a2a3a',0)
    b+=P('M490 350 l8 18 l8 -16 Z','#fff',2)+P('M518 350 l8 16 l8 -18 Z','#fff',2)
    return wrap(b,640,640)

def burhan():
    F='#6e6a7e'; FD='#46425a'; FL='#b6b0c6'; BR='#5a3a22'
    b=shadow(640,640,600,170)
    b+=P('M60 580 C200 560 440 560 600 580 L600 600 L60 600 Z',BR)
    for s in (-1,1):b+=P(f'M320 300 C{320+s*180} 260 {320+s*270} 340 {320+s*290} 460 C{320+s*220} 420 {320+s*180} 450 {320+s*140} 480 Z',FD)
    for s in (-1,1):
        for k in range(4):b+=L(f'M{320+s*(160+k*30)} {420+k*8} l{s*10} 40',FL,4)
    b+=P('M220 260 C220 160 420 160 420 260 L430 480 C430 560 210 560 210 480 Z',F)
    b+=P('M250 340 C280 320 360 320 390 340 L392 500 C360 540 280 540 248 500 Z',FL,4)
    for y in (370,410,450,490):
        for x in (280,320,360):b+=P(f'M{x-10} {y} l10 12 l10 -12','none',3)
    b+=P('M230 170 L210 110 L270 150 Z',FD,4)+P('M410 170 L430 110 L370 150 Z',FD,4)
    for x in (276,364):b+=E(x,230,40,40,'#f4e8c0',4)+E(x,230,26,26,'#f2a020',3)+E(x,230,12,14,'#1a0a0a',0)+E(x-8,220,5,5,'#fff',0)
    b+=P('M306 260 L334 260 L320 300 Z','#d8a03a',4)
    for x in (290,350):b+=L(f'M{x} 550 l-14 26 M{x} 550 l0 30 M{x} 550 l14 26','#d8a03a',7)
    return wrap(b,640,640)

def pohon():
    W='#5a3e26'; WD='#3a2616'; L1='#3f7a3a'; L2='#5aa04a'
    b=shadow(640,640,600,240)
    for x,y,r in ((180,170,110),(460,170,110),(320,110,130),(240,90,80),(410,90,80)):b+=E(x,y,r,r*.8,L1)
    for x,y in ((200,140),(320,80),(440,140),(280,180),(380,190)):b+=E(x,y,40,26,L2,0)
    b+=P('M230 600 C250 480 230 380 240 260 C270 230 370 230 400 260 C410 380 390 480 410 600 C380 580 350 600 320 580 C290 600 260 580 230 600 Z',W)
    for x in (160,480):
        s=-1 if x<320 else 1
        b+=P(f'M{320+s*70} 330 C{x} 320 {x-s*10} 400 {x+s*20} 470 L{x+s*50} 460 C{x+s*20} 410 {x+s*30} 370 {320+s*80} 370 Z',W)
        b+=L(f'M{x+s*20} 470 l{-s*16} 20 M{x+s*34} 468 l0 26 M{x+s*48} 462 l{s*14} 22',WD,6)
    for y in (420,480,540):b+=L(f'M256 {y} q64 -18 128 0',WD,4)
    for x in (286,354):b+=E(x,320,20,14,'#1a0a04',4)+E(x,320,8,8,'#9aff6a',0)
    b+=P('M282 380 C300 360 340 360 358 380 C350 410 290 410 282 380 Z','#1a0a04',4)
    return wrap(b,640,640)

def rimba():
    """Bos: Penjaga Hutan, ksatria kayu dan batu berbalut lumut dengan tombak cabang."""
    S='#7a8a7a'; SD='#4a5a4a'; W='#6a4a2e'; M='#5a9a3a'; G='#a8ff8a'
    b=shadow(640,640,600,210)
    b+='<defs><radialGradient id="ra"><stop offset="0" stop-color="#a8ff8a" stop-opacity=".45"/><stop offset="1" stop-color="#a8ff8a" stop-opacity="0"/></radialGradient></defs><circle cx="320" cy="300" r="280" fill="url(#ra)"/>'
    # tombak cabang
    b+=L('M500 600 L520 40',W,16)+P('M520 40 l-22 -10 l26 -30 l20 34 Z','#cfe8c0',4)
    for y,s in ((140,1),(220,-1),(300,1)):b+=L(f'M{512+0} {y} l{s*40} -30',W,8)+E(512+s*44,y-34,12,8,M,3)
    # kaki batu
    b+=P('M230 440 L300 440 L290 590 L220 590 Z',SD)+P('M340 440 L410 440 L420 590 L350 590 Z',SD)
    b+=R(210,570,90,26,S,4,6)+R(340,570,90,26,S,4,6)
    # badan kayu dengan zirah batu
    b+=P('M200 220 L440 220 L460 460 L180 460 Z',W)
    b+=P('M230 230 L410 230 L420 400 C380 430 260 430 220 400 Z',S)
    b+=P('M320 260 L350 310 L320 370 L290 310 Z',G,4)+P('M320 280 L336 310 L320 346 L304 310 Z','#fff',0,'opacity=".6"')
    for x,y in ((230,232),(390,240),(240,420),(400,420)):b+=E(x,y,30,12,M,3)
    # bahu batu
    b+=E(180,240,60,46,S)+E(460,240,60,46,S)+E(170,222,26,10,M,3)+E(470,222,26,10,M,3)
    # lengan
    b+=P('M140 270 C120 340 130 420 160 470 L200 450 C180 400 180 340 196 290 Z',W)+E(176,470,30,26,S,4)
    b+=P('M500 270 C520 330 514 380 510 400 L472 384 C480 350 470 310 450 290 Z',W)+E(500,400,30,26,S,4)
    # kepala: topeng batu bertanduk cabang
    b+=P('M262 90 C262 40 378 40 378 90 L384 200 C360 226 280 226 256 200 Z',S)
    for s in (-1,1):b+=L(f'M{320+s*50} 70 C{320+s*90} 30 {320+s*100} 0 {320+s*140} -10',W,12)+L(f'M{320+s*96} 30 l{s*30} 10',W,8)
    b+=R(278,120,84,22,SD,3,6)
    for x in (300,340):b+=E(x,131,10,6,G,0)
    b+=L('M290 170 L350 170 M300 186 L340 186',SD,4)
    for x,y in ((270,70),(360,60)):b+=E(x,y,18,8,M,3)
    return wrap(f'<g transform="translate(0 26) scale(.96) translate(13 0)">{b}</g>',640,640)


# v2.7.1: Penjaga Hutan (bos stage 30) versi rig, 800x1120. Tanpa lengan dan tanpa tombak: lengan digambar rig.js (cfg.idle),
# tombak cabang jadi prop terpisah (rspear) yang digenggam telapak tangan kanan dan ikut bergerak dengan lengan.
def rimba_bare():
    S='#7a8a7a'; SD='#4a5a4a'; W='#6a4a2e'; M='#5a9a3a'; G='#a8ff8a'
    b=shadow(640,640,600,210)
    b+='<defs><radialGradient id="ra"><stop offset="0" stop-color="#a8ff8a" stop-opacity=".45"/><stop offset="1" stop-color="#a8ff8a" stop-opacity="0"/></radialGradient></defs><circle cx="320" cy="300" r="280" fill="url(#ra)"/>'
    b+=P('M230 440 L300 440 L290 590 L220 590 Z',SD)+P('M340 440 L410 440 L420 590 L350 590 Z',SD)
    b+=R(210,570,90,26,S,4,6)+R(340,570,90,26,S,4,6)
    b+=P('M200 220 L440 220 L460 460 L180 460 Z',W)
    b+=P('M230 230 L410 230 L420 400 C380 430 260 430 220 400 Z',S)
    b+=P('M320 260 L350 310 L320 370 L290 310 Z',G,4)+P('M320 280 L336 310 L320 346 L304 310 Z','#fff',0,'opacity=".6"')
    for x,y in ((230,232),(390,240),(240,420),(400,420)):b+=E(x,y,30,12,M,3)
    b+=E(180,240,60,46,S)+E(460,240,60,46,S)+E(170,222,26,10,M,3)+E(470,222,26,10,M,3)
    b+=P('M262 90 C262 40 378 40 378 90 L384 200 C360 226 280 226 256 200 Z',S)
    for s in (-1,1):b+=L(f'M{320+s*50} 70 C{320+s*90} 30 {320+s*100} 0 {320+s*140} -10',W,12)+L(f'M{320+s*96} 30 l{s*30} 10',W,8)
    b+=R(278,120,84,22,SD,3,6)
    for x in (300,340):b+=E(x,131,10,6,G,0)
    b+=L('M290 170 L350 170 M300 186 L340 186',SD,4)
    for x,y in ((270,70),(360,60)):b+=E(x,y,18,8,M,3)
    # pindah ke kanvas 800x1120: skala 1.7, tengah badan di x=400, telapak kaki di y=1090
    return wrap(f'<g transform="translate(-143.5 66.6) scale(1.7)"><g transform="translate(0 26) scale(.96) translate(13 0)">{b}</g></g>',800,1120)

# tombak cabang (140x970). Poros di x=70, titik genggam di (70,640).
def rimba_spear():
    W='#6a4a2e'; M='#5a9a3a'
    b=L('M70 955 L70 62',W,16)+P('M70 54 l-22 -6 l22 -44 l22 44 Z','#cfe8c0',4)
    for y,s in ((170,1),(270,-1),(370,1)):b+=L(f'M70 {y} l{s*44} -34',W,8)+E(70+s*50,y-38,13,9,M,3)
    return wrap(b,140,970)

# ---------------- latar ----------------
def tree(x,y,s,c1,c2,trunk='#3a2a1c',ink=INK):
    return (R(x-10*s,y-20*s,20*s,140*s,trunk,3,4).replace(INK,ink)+E(x,y-60*s,70*s,80*s,c1,4).replace(INK,ink)+
            E(x-24*s,y-90*s,40*s,40*s,c2,0)+E(x+30*s,y-40*s,40*s,34*s,c2,0,'opacity=".7"'))
def fog(y,op=.45,seed=1,w=1280):
    r=random.Random(seed);b=''
    for i in range(10):
        cx=r.uniform(-100,w+100);b+=f'<ellipse cx="{cx:.0f}" cy="{y+r.uniform(-30,30):.0f}" rx="{r.uniform(180,360):.0f}" ry="{r.uniform(30,60):.0f}" fill="#e8eef4" opacity="{op*r.uniform(.5,1):.2f}"/>'
    return b
def bg_hutan():
    """Tepi Hutan Kabut: pagi, padang berbatas tembok pohon, tunggul tempat Kael memperbaiki busur."""
    b=f'<defs>{sky("s","#8fb0c8","#e8e0c8")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 380 C200 360 400 380 640 370 C880 360 1080 380 1280 370 L1280 720 L0 720 Z','#7a9a7a',0)
    r=random.Random(3)
    for i in range(30):
        x=i*44+r.uniform(-10,10);b+=tree(x,400+r.uniform(-10,10),r.uniform(.9,1.3),'#2f5a3a','#3f7a4a','#2a2018')
    b+=fog(380,.6,4)
    b+=P('M0 470 C300 450 600 480 900 460 C1060 450 1180 460 1280 456 L1280 720 L0 720 Z','#6a8a4a',0)
    b+=P('M0 560 C300 540 640 570 1280 540 L1280 720 L0 720 Z','#5a7a3e',0)
    b+=P('M120 720 C260 600 360 520 520 470 L620 470 C520 540 440 620 400 720 Z','#a89068',0,'opacity=".85"')   # jalan setapak
    b+=E(1010,560,90,30,'#6a4a2e',4)+R(920,500,180,60,'#7a5634',4,10)+E(1010,500,90,26,'#c9a06a',4)   # tunggul
    for k in range(3):b+=E(1010,500,30+k*24,8+k*6,'none',3)
    b+=L('M960 490 C1000 420 1050 420 1080 480','#6b4426',8)+L('M960 490 L1080 480','#e8dcc0',2)   # busur di atas tunggul
    for i in range(30):b+=L(f'M{r.uniform(0,1280):.0f} {r.uniform(580,710):.0f} l-4 -14 l4 6 l4 -14','#3a5a2a',3)
    return wrap(b,1280,720)
def bg_kabut():
    """Bagian dalam Hutan Kabut: pohon raksasa samar, kabut tebal, cahaya pucat."""
    b=f'<defs>{sky("s","#5a6a7a","#a8b4b8")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    r=random.Random(7)
    for layer,(op,s,y) in enumerate(((.35,1.6,420),(.6,2.0,470),(.95,2.6,540))):
        for i in range(9):
            x=r.uniform(-40,1320);c='#3a4a4a' if layer<2 else '#22302a'
            b+=f'<g opacity="{op}">'+tree(x,y,s*r.uniform(.8,1.1),c,'#4a5a52',c,'#1a2420')+'</g>'
        b+=fog(y-40,.5,10+layer)
    b+=P('M0 600 C320 580 960 610 1280 590 L1280 720 L0 720 Z','#2a3a30',0)
    b+=fog(640,.7,20)
    for x in (200,700,1100):b+=f'<path d="M{x} 0 L{x+80} 0 L{x+220} 720 L{x+60} 720 Z" fill="#f4f8e8" opacity=".08"/>'
    return wrap(b,1280,720)
def bg_posjaga():
    """Pos jaga runtuh dengan panji sobek berlambang lama pasukan Malzereth."""
    b=f'<defs>{sky("s","#4a4a6a","#9a8aa0")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    r=random.Random(9)
    for i in range(14):b+='<g opacity=".7">'+tree(r.uniform(0,1280),440,r.uniform(1.4,2),'#2f3a3a','#3a4a46','#20282a','#141a1c')+'</g>'
    b+=fog(430,.5,5)
    b+=P('M0 500 L1280 500 L1280 720 L0 720 Z','#3e4a3a',0)
    # menara kayu runtuh + tembok batu
    b+=P('M420 520 L460 220 L500 220 L540 520 Z','#5a4430',4)+P('M600 520 L640 260 L680 250 L700 520 Z','#5a4430',4)
    b+=P('M400 230 L720 210 L700 250 L430 270 Z','#6a5038',4)+L('M440 400 L680 300 M450 330 L690 420','#4a3420',8)
    for x in range(160,1100,90):h=r.uniform(40,120);b+=R(x,520-h,80,h,'#7a7a82',4,3)
    b+=L('M900 520 L900 260','#3a2a1c',10)
    b+=P('M904 270 L1040 286 L1020 330 L1044 380 L904 360 Z','#3a1a4a',4)+CRESTD(970,330,1)
    b+=fog(600,.45,6)
    return wrap(b,1280,720)
def bg_altar():
    """Altar Kabut: lingkaran batu berlumut di jantung hutan, cahaya hijau."""
    b=f'<defs>{sky("s","#1a2a2a","#3a5a4a")}<radialGradient id="g"><stop offset="0" stop-color="#b8ff9a" stop-opacity=".55"/><stop offset="1" stop-color="#b8ff9a" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="720" fill="url(#s)"/>'
    r=random.Random(12)
    for i in range(12):b+='<g opacity=".8">'+tree(r.uniform(0,1280),420,r.uniform(1.6,2.2),'#1f3a2a','#2a4a34','#18221a','#0a140e')+'</g>'
    b+='<ellipse cx="640" cy="470" rx="420" ry="260" fill="url(#g)"/>'
    b+=P('M0 520 L1280 520 L1280 720 L0 720 Z','#2a3e2a',0)
    b+=E(640,560,300,60,'#5a6a5a',4)+E(640,550,240,44,'#7a8a7a',4)
    for k,x in enumerate((300,420,860,980)):
        h=200 if k in (1,2) else 150
        b+=R(x-30,520-h,60,h,'#6a7a6a',4,6)+E(x,520-h,34,12,'#5a9a3a',3)+L(f'M{x-14} {520-h*.6} l28 0 M{x} {520-h*.75} l0 30','#b8ff9a',4)
    b+=R(590,440,100,90,'#6a7a6a',4,8)+E(640,440,56,14,'#5a9a3a',3)+P('M640 456 l14 24 l-14 24 l-14 -24 Z','#b8ff9a',3)
    b+=fog(560,.35,13)
    for i in range(40):b+=f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(200,620):.0f}" r="{r.uniform(1.5,4):.1f}" fill="#d8ff9a" opacity="{r.uniform(.4,.9):.2f}"/>'
    return wrap(b,1280,720)
def bg_rimba():
    """Latar layar peta Wilayah 3: kanopi hutan senja berkabut."""
    b=f'<defs>{sky("s","#14202e","#5a7a6a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    r=random.Random(21)
    for i in range(60):b+=f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(0,260):.0f}" r="{r.uniform(.8,2):.1f}" fill="#fff" opacity="{r.uniform(.3,.8):.2f}"/>'
    b+='<circle cx="300" cy="160" r="46" fill="#e8f0d8" opacity=".9"/>'
    for layer,(y,c,op) in enumerate(((420,'#2a4a44',.6),(520,'#1f3a30',.85),(640,'#12241c',1))):
        for i in range(26):b+=f'<g opacity="{op}">'+tree(i*52+r.uniform(-20,20),y,r.uniform(.9,1.5),c,c,'#0a1410','#0a1410')+'</g>'
        b+=fog(y-50,.35,30+layer)
    b+=f'<rect y="0" width="1280" height="140" fill="#0b1630" opacity=".35"/>'
    return wrap(b,1280,720)

NODES=[(8,68),(17,34),(26,70),(35,36),(44,68),(53,30),(62,66),(71,34),(80,70),(91,40)]
MW,MH=1600,500
def bg_map3():
    PX=[(x*MW/100,y*MH/100) for x,y in NODES]
    r=random.Random(5)
    b=f'<rect width="{MW}" height="{MH}" fill="#3a5a44"/>'
    for i in range(240):
        x,y=r.uniform(0,MW),r.uniform(0,MH)
        if any(abs(x-px)<70 and abs(y-py)<60 for px,py in PX):continue
        s=r.uniform(.35,.6);b+=tree(x,y+30*s,s,r.choice(['#2a5a3a','#2f6a40','#245034']),'#3f7a4a','#2a1e14','#14241a')
    b+=f'<path d="M0 {MH*.55} C300 {MH*.45} 500 {MH*.75} 800 {MH*.55} S1300 {MH*.4} {MW} {MH*.6}" stroke="#4a8ab0" stroke-width="18" fill="none" opacity=".8"/>'
    b+=fog(MH*.5,.35,40,MW)+fog(MH*.2,.25,41,MW)
    # landmark tiap stage
    lm=[lambda x,y:E(x,y+10,40,14,'#6a4a2e',3)+E(x,y,40,12,'#c9a06a',3),   # tunggul
        lambda x,y:''.join(E(x+dx,y+dy,5,5,'#e8ff7a',0) for dx,dy in ((-30,-10),(20,-24),(30,10),(-10,20))),
        lambda x,y:L(f'M{x-40} {y+20} C{x-20} {y-30} {x+10} {y+30} {x+40} {y-10}','#6a4a2e',8),
        lambda x,y:P(f'M{x-50} {y+20} C{x-40} {y-30} {x+40} {y-30} {x+50} {y+20} Z','#4a4a4a',3)+E(x,y+14,18,14,'#1a1a1a',0),
        lambda x,y:tree(x-40,y,.5,'#1a2a2a','#2a3a3a')+tree(x+40,y,.5,'#1a2a2a','#2a3a3a'),
        lambda x,y:E(x-30,y,70,18,'#e8eef4',0,'opacity=".75"')+E(x+30,y+14,60,14,'#e8eef4',0,'opacity=".6"'),
        lambda x,y:tree(x,y+20,.8,'#2a4a3a','#3a5a4a'),
        lambda x,y:P(f'M{x-20} {y+30} L{x-10} {y-40} L{x+10} {y-40} L{x+20} {y+30} Z','#5a4430',3)+R(x-30,y-46,60,10,'#6a5038',3,2),
        lambda x,y:E(x,y,60,40,'#3f8a3a',3)+E(x,y-10,30,20,'#6ac05a',0),
        lambda x,y:E(x,y+20,70,20,'#7a8a7a',3)+R(x-14,y-20,28,40,'#6a7a6a',3,4)+E(x,y,90,60,'#b8ff9a',0,'opacity=".25"')]
    for i,(x,y) in enumerate(PX):b+=lm[i](x,y-40 if y>MH*.5 else y+44)
    return wrap(b,MW,MH)

if __name__=='__main__':
    what=sys.argv[1] if len(sys.argv)>1 else 'all';it=[]
    C=f'{OUT}/chars'
    if what in('kael','all'):it.append((f'{C}/kael.png',kael(False),800,1120,True));it.append((f'{OUT}/props/kael_bow.png',kael_bow(),100,700,True))
    if what in('rimba','all'):it.append((f'{C}/rimba.png',rimba_bare(),800,1120,True));it.append((f'{OUT}/props/rspear.png',rimba_spear(),140,970,True))
    if what in('foes','all'):
        it+=[(f'{C}/{k}.png',f(),640,640,True) for k,f in (('rusa',rusa),('kunang',kunang),('akar',akar),('beruang',beruang),('bayangan',lambda:prajurit('pedang')),
             ('serkabut',serkabut),('burhan',burhan),('panbay',lambda:prajurit('panah')),('pohon',pohon))]
    if what in('bg','all'):
        it+=[(f'{OUT}/bg_{k}.png',f(),1280,720,False) for k,f in (('hutan',bg_hutan),('kabut',bg_kabut),('posjaga',bg_posjaga),('altar',bg_altar),('rimba',bg_rimba))]
        it.append((f'{OUT}/bg_map3.png',bg_map3(),MW,MH,False))
    render(it)
