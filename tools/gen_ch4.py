# Aset Chapter 4 (Reruntuhan yang Berbisik): Mira, 10 musuh, latar cerita, latar layar peta, peta Wilayah 4.
# PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/gen_ch4.py [mira|foes|bg|all]
# Musuh menghadap KIRI (ke arah MC). Gaya sama dengan gen_ch2/gen_ch3 (SVG dirender lewat Chromium).
import sys, os, random, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_ch2 import P,E,L,R,wrap,shadow,sky,render,OUT,INK

TEAL='#6ae8d0'; TEALD='#2fa890'; VIO='#b45cff'
def glow(id,cx,cy,r,col,op=.5):
    return (f'<defs><radialGradient id="{id}"><stop offset="0" stop-color="{col}" stop-opacity="{op}"/><stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient></defs>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{id})"/>')
def ring(x,y,rx,ry,col,w=3,op=1):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="none" stroke="{col}" stroke-width="{w}" opacity="{op}"/>'

# ---------------- Mira (800x1120): peneliti reruntuhan ----------------
def mira(arms=False):
    # Kerangka sama dengan Eira (bahu, torso, kaki) supaya rig lengan di rig.js cocok. arms=False: tanpa lengan, tangan digambar rig.
    SK='#f6d6bd'; SKS='#e6b99c'; HAIR='#2b3566'; HAIRD='#1a2146'; HAIRL='#5a6cb0'
    COAT='#5a3f7a'; COATD='#3e2a58'; COATL='#7e5ea6'; BLS='#efe4cf'; LEA='#6b4527'; LEAD='#4a2f1a'
    BOOT='#33252c'; PANT='#3a3350'; GLD='#d9a441'; PAP='#e8d9b0'
    b=shadow(800,1120,1090,200)
    # rambut belakang (bob sebahu)
    b+=P('M298 200 C282 330 292 410 330 440 L470 440 C508 410 518 330 502 200 Z',HAIRD)
    # mantel belakang
    b+=P('M292 360 C252 490 236 650 226 800 C300 826 360 814 400 796 C440 814 500 826 574 800 C564 650 548 490 508 360 Z',COATD)
    b+=L('M300 430 C286 570 272 690 262 790',COAT,4)+L('M500 430 C514 570 528 690 538 790',COAT,4)
    # kaki + sepatu
    b+=P('M340 700 L392 700 L388 985 L336 985 Z',PANT)+P('M408 700 L460 700 L464 985 L412 985 Z',PANT)
    b+=P('M320 940 L396 940 L402 1060 C402 1082 392 1090 372 1090 L320 1090 C302 1090 298 1070 314 1062 Z',BOOT)
    b+=P('M404 940 L480 940 L486 1062 C502 1070 498 1090 480 1090 L428 1090 C408 1090 398 1082 398 1060 Z',BOOT)
    b+=R(320,940,76,22,LEA,4,5)+R(404,940,76,22,LEA,4,5)+E(358,1000,8,8,GLD,3)+E(442,1000,8,8,GLD,3)
    # blus + rompi dalam
    b+=P('M318 360 L482 360 L492 620 L308 620 Z',BLS)
    b+=P('M352 366 L400 430 L448 366 L440 470 L400 520 L360 470 Z','#f8f0de',3)
    # panel mantel depan (terbuka), melebar ke bawah
    b+=P('M318 366 L378 382 L366 744 C336 764 296 760 280 746 L308 620 Z',COAT)
    b+=P('M482 366 L422 382 L434 744 C464 764 504 760 520 746 L492 620 Z',COAT)
    b+=L('M378 382 L366 744',COATL,4)+L('M422 382 L434 744',COATL,4)
    for y in (452,500,548):b+=E(370,y,5,5,GLD,2)+E(430,y,5,5,GLD,2)
    # ikat pinggang + kantong
    b+=R(306,590,188,30,LEAD,5,8)+R(382,592,36,26,GLD,4,5)
    # tali tas selempang + tas di pinggul kanan
    b+=P('M312 366 L492 600 L470 620 L292 388 Z',LEA,4)
    b+=P('M466 590 L556 596 L560 704 L474 712 Z','#8a5a34')+P('M466 590 L556 596 L554 624 L470 622 Z',LEA,4)+E(512,636,8,8,GLD,3)
    b+=P('M486 706 C500 730 540 732 560 706 L556 750 C540 760 500 758 488 748 Z',PAP,3)   # gulungan menyembul
    # tabung gulungan di pinggang kiri
    b+=P('M290 600 L330 592 L346 720 L306 730 Z',LEA)+E(310,596,20,8,LEAD,3)+L('M306 640 L338 634 M308 680 L340 674',GLD,4)
    if arms:
        b+=P('M310 372 C262 400 250 520 262 610 L318 614 C318 540 322 450 336 396 Z',COAT)
        b+=P('M490 372 C538 400 550 520 538 610 L482 614 C482 540 478 450 464 396 Z',COAT)
        b+=E(290,650,26,24,SK,4)+E(510,650,26,24,SK,4)
    else:
        b+=P('M262 414 C262 380 290 372 292 372 C294 372 322 380 322 414 Z',COAT)+P('M478 414 C478 380 506 372 508 372 C510 372 538 380 538 414 Z',COAT)
    # kerah + liontin rune
    b+=P('M300 350 C320 316 480 316 500 350 C480 386 320 386 300 350 Z',COATL)
    b+=L('M316 354 C350 374 450 374 484 354',COATD,4)
    b+=P('M392 378 L408 378 L414 410 L400 428 L386 410 Z',TEAL,3)+L('M400 384 L400 418',TEALD,3)
    # leher + kepala
    b+=P('M378 296 L422 296 L426 352 C410 372 390 372 374 352 Z',SKS,4)
    b+=P('M308 205 C308 120 350 96 400 96 C450 96 492 120 492 205 C492 262 456 316 400 318 C344 316 308 262 308 205 Z',SK)
    b+=P('M308 215 C288 205 282 232 306 246 Z',SK,4)+P('M492 215 C512 205 518 232 494 246 Z',SK,4)
    # mata besar (iris ungu) + kacamata bulat berbingkai emas
    for x,s in ((356,-1),(444,1)):
        b+=P(f'M{x-30} 216 C{x-12} 196 {x+12} 196 {x+30} 216 C{x+14} 236 {x-14} 236 {x-30} 216 Z','#fbf4ee',3)
        b+=E(x,216,16,19,'#7a5ad0',3)+E(x,218,8,11,'#1c1038',0)+E(x-5,210,5,6,'#fff',0)
        b+=L(f'M{x-32} 214 C{x-12} 192 {x+12} 192 {x+32} 214','#1c1038',6)
        b+=L(f'M{x-28} 188 C{x-8} 176 {x+12} 178 {x+28} 188',HAIRD,5)
        b+=f'<ellipse cx="{x}" cy="218" rx="40" ry="36" fill="#bfe8ff" opacity=".18" stroke="{GLD}" stroke-width="6"/>'
    b+=L('M396 216 Q400 210 404 216',GLD,5)+L('M316 210 L318 206 M484 210 L482 206',GLD,5)
    b+=L('M393 262 Q400 267 407 262','#d19a84',4)+P('M384 286 Q400 298 416 286 Q400 292 384 286 Z','#c4605a',3)
    b+=E(334,264,16,9,'#f5a5a0',0,'opacity=".5"')+E(466,264,16,9,'#f5a5a0',0,'opacity=".5"')
    # poni bob + sisi rambut + jepit rune
    b+=P('M302 216 C294 118 346 80 400 80 C456 80 506 118 498 216 C492 160 472 134 440 130 C430 152 380 160 350 150 C330 172 314 194 302 216 Z',HAIR)
    b+=P('M394 88 C390 106 384 120 372 130 C392 122 404 108 410 92 Z',HAIRL,3)
    # v2.7.2: dua helai rambut depan di sisi wajah dihapus (menutupi pipi dan kacamata); rambut sisi tetap ada di belakang kepala
    b+=P('M440 124 L462 112 L470 132 L448 142 Z',TEAL,3)
    return wrap(b,800,1120)

# ---------------- musuh Reruntuhan (640x640, menghadap kiri) ----------------
SAND='#c9b48a'; SANDD='#8a7650'; SANDL='#e6d4a8'; STN='#8a8a92'; STND='#56565e'; STNL='#b9b9c4'; MOSS='#6a9a4a'

def kalajeng():
    """Kalajengking Batu: capit di kiri, ekor melengkung di kanan dengan sengat bercahaya."""
    b=shadow(640,640,596,220)
    for i,x in enumerate((250,300,350,400)):   # kaki
        b+=L(f'M{x} 470 L{x-40} 540 L{x-50} 596',STND,12)+L(f'M{x} 470 L{x+30} 540 L{x+34} 596',STND,12)
    # ekor (ruas batu)
    for i,(x,y,r) in enumerate(((470,420,36),(530,370,32),(560,300,28),(550,230,26),(510,180,24))):b+=E(x,y,r,r*.85,STN if i%2 else STNL,5)
    b+=P('M510 160 C490 120 450 110 440 140 C470 140 490 156 500 176 Z',VIO,4)+glow('sg',470,140,70,VIO,.6)
    # badan
    b+=P('M190 400 C190 330 300 300 400 310 C480 316 520 380 500 450 C480 500 240 510 200 470 Z',STN)
    for x in (270,330,390,450):b+=L(f'M{x} 318 C{x-6} 380 {x-6} 440 {x} 492',STND,6)
    b+=E(330,350,50,16,MOSS,3,'opacity=".8"')+L('M250 420 L280 396 L312 430',TEAL,5)+L('M400 396 L430 430 L462 400',TEAL,5)
    # capit besar
    for y,s in ((330,1),(450,1)):
        b+=P(f'M200 {y} C150 {y-10} 90 {y-50} 70 {y-30} C60 {y-10} 100 {y+30} 150 {y+30} L210 {y+20} Z',STNL)
        b+=P(f'M70 {y-30} C110 {y-60} 150 {y-50} 160 {y-30} C130 {y-30} 100 {y-20} 80 {y}',STND,4)
    # kepala + mata
    b+=P('M170 380 C170 350 250 350 262 390 C262 420 180 430 170 380 Z',STND)
    b+=E(220,378,10,10,'#ffb04a',3)+E(190,384,7,7,'#ffb04a',3)
    return wrap(b,640,640)

def gargoyle():
    """Gargoyle Retak: patung bersayap jongkok, retakan bercahaya teal."""
    b=shadow(640,640,600,210)+glow('gg',320,320,300,TEAL,.22)
    # sayap
    b+=P('M380 260 C440 120 560 90 610 120 C590 170 570 200 580 250 C550 230 520 250 510 290 C490 260 450 270 440 310 Z',STND)
    b+=P('M380 260 C380 200 410 150 440 130',STNL,5)
    for p in ((470,160),(520,150),(560,150)):b+=L(f'M{p[0]} {p[1]} L{p[0]-40} {p[1]+120}',STNL,4)
    # badan jongkok
    b+=P('M200 330 C200 280 360 260 420 330 L470 500 C470 560 230 570 210 520 Z',STN)
    b+=P('M250 360 C300 340 380 350 410 380 L420 470 C380 510 280 510 250 470 Z',STNL,4)
    b+=L('M300 380 L330 420 L310 470',TEAL,5)+L('M360 372 L376 410',TEAL,4)
    b+=E(290,572,60,18,STND,4)+E(420,568,60,18,STND,4)
    for x in (260,300):b+=L(f'M{x} 572 l-8 18M{x+30} 572 l0 20',STND,8)
    # lengan depan bercakar
    b+=P('M230 380 C180 400 140 450 120 520 L170 530 C190 480 220 450 262 440 Z',STN)+P('M100 520 L120 590 L160 560 L180 592 L190 530 Z',STNL,4)
    # kepala bertanduk
    b+=P('M170 250 C150 170 230 120 290 160 C330 200 320 270 280 300 C230 320 180 300 170 250 Z',STN)
    b+=P('M190 168 C170 110 190 70 220 56 C216 100 226 130 240 150 Z',STNL)+P('M270 156 C290 110 330 90 350 90 C330 130 320 150 310 176 Z',STNL)
    b+=P('M170 250 L120 262 L150 290 L190 296 Z',STND)+L('M142 270 L170 276',INK,4)+P('M180 288 l6 16 l8-14 Z','#fff',3)
    b+=E(218,214,13,10,TEAL,3)+E(270,222,10,8,TEAL,3)+L('M196 190 L238 204',INK,6)
    b+=L('M240 130 L222 176',TEAL,4)
    return wrap(b,640,640)

def bisik():
    """Bisikan Tanpa Wajah: jubah arwah tanpa wajah, tangan-tangan kurus."""
    b=shadow(640,640,610,150)+glow('bg',320,300,300,VIO,.3)
    b+=P('M220 200 C220 100 420 100 420 200 L470 560 C440 600 400 560 380 600 C350 560 320 610 290 570 C260 600 220 570 190 560 Z','#d8d2f0')
    b+=P('M236 210 C236 130 404 130 404 210 L440 540 C410 570 380 540 360 574 C340 540 310 580 280 548 C250 570 230 550 210 540 Z','#a79cd8',0,'opacity=".7"')
    # tudung + wajah kosong
    b+=P('M230 220 C220 100 420 100 410 220 C410 300 360 330 320 330 C280 330 230 300 230 220 Z','#6a5a9a')
    b+=P('M262 200 C262 150 378 150 378 200 C378 270 346 300 320 300 C294 300 262 270 262 200 Z','#efeaff',4)
    b+=E(300,226,12,16,'#1a1030',0)+E(340,226,12,16,'#1a1030',0)
    # mulut-mulut kecil berbisik di jubah
    for x,y,r in ((270,380,12),(360,420,10),(310,470,14),(390,350,9)):b+=E(x,y,r,r*.7,'#1a1030',3)
    # tangan kurus
    for s in (-1,1):
        x=320+s*130
        b+=P(f'M{x} 330 C{x+s*50} 360 {x+s*70} 420 {x+s*40} 470 L{x+s*20} 450 C{x+s*40} 410 {x+s*26} 380 {x-s*10} 360 Z','#d8d2f0')
        for k in range(4):b+=L(f'M{x+s*40} 470 l{s*(8+k*8)-s*20} {30-k*3}','#d8d2f0',6)
    b+=L('M250 180 L292 196M388 180 L348 196',INK,5)
    return wrap(b,640,640)

def lentera():
    """Lentera Melayang: lentera besi berisi api roh bermata, rantai menjuntai."""
    b=shadow(640,640,610,140)+glow('lg',320,300,260,'#ffb04a',.4)
    b+=L('M320 0 L320 110',STND,10)+E(320,116,16,16,STN,4)
    b+=P('M240 150 L400 150 L370 110 L270 110 Z',STND)+P('M260 112 L380 112 L320 76 Z',STN)
    b+=R(250,150,140,12,STN,4,3)
    b+=P('M250 162 L390 162 L400 420 L240 420 Z','#ffd36b',4)+glow('lf',320,300,130,'#fff2a8',.9)
    # api roh + wajah
    b+=P('M320 190 C380 250 400 320 360 380 C340 410 300 410 280 380 C240 320 270 260 320 190 Z','#ff8a2a',4)
    b+=P('M320 250 C350 290 360 330 340 370 C330 390 308 390 300 370 C284 330 300 290 320 250 Z','#ffe07a',0)
    b+=E(302,330,8,11,'#2a1608',0)+E(338,330,8,11,'#2a1608',0)+L('M300 362 Q320 376 340 362',INK,5)
    # jeruji besi
    for x in (250,290,350,390):b+=L(f'M{x} 162 L{x+(x-320)*.06} 420',STND,8)
    b+=R(236,416,168,18,STN,4,4)+P('M250 434 L390 434 L350 470 L290 470 Z',STND)
    # rantai + kait di bawah
    for i in range(5):b+=E(320+(i%2)*8-4,490+i*28,9,13,STNL,4)
    b+=P('M300 630 L320 590 L340 630 Z',STNL,4)
    # rantai samping menjuntai
    b+=L('M240 200 C170 260 160 340 190 410',STND,8)+L('M400 200 C470 260 480 340 450 410',STND,8)
    return wrap(b,640,640)

def kitab():
    """Kitab Terbang: buku besar bermata dengan halaman-halaman sebagai sayap."""
    b=shadow(640,640,610,150)+glow('kg',320,300,280,TEAL,.25)
    # halaman sayap
    for s in (-1,1):
        for k in range(5):
            y=190+k*20
            b+=P(f'M{320+s*50} {300} C{320+s*130} {y-60+k*8} {320+s*250} {y-90+k*10} {320+s*270} {y-30+k*14} C{320+s*220} {y+10+k*8} {320+s*130} {y+70} {320+s*50} {330} Z','#f4ead0' if k%2==0 else '#e2d4b0',4)
    for s in (-1,1):
        for k in range(4):b+=L(f'M{320+s*90} {300-k*14} L{320+s*210} {250-k*8+k*10}','#8a7650',3,)
    # sampul
    b+=R(240,200,160,210,'#6a2a4a',6,10)+R(256,216,128,178,'#8a3a5a',4,6)
    b+=R(236,200,16,210,'#4a1a34',4,4)
    # mata + rune di sampul
    b+=P('M262 280 C282 250 358 250 378 280 C358 316 282 316 262 280 Z','#fff6e0',4)+E(320,282,20,22,TEAL,4)+E(320,284,9,14,'#0a2a24',0)+E(312,276,4,5,'#fff',0)
    b+=P('M320 330 l14 24 l-14 24 l-14 -24 Z','#e8c05a',3)
    b+=P('M262 380 L378 380 L378 396 L262 396 Z','#e8c05a',2)
    # taring pada tepi buku
    for x in (262,290,318,346):b+=P(f'M{x} 396 l10 22 l10 -22 Z','#fff',3)
    # tinta menetes
    b+=P('M330 420 C326 450 336 470 334 490 C322 480 316 450 322 420 Z','#2a1a5a',3)
    return wrap(b,640,640)

def jasad():
    """Jasad Peziarah: mumi berbalut kain, topi lebar, tongkat; mata menyala."""
    CL='#d8caa6'; CLD='#a89870'
    b=shadow(640,640,600,180)+glow('jg',250,260,220,'#ffb04a',.18)
    # tongkat peziarah (kiri depan)
    b+=L('M120 600 L170 120',SANDD,14)+E(176,110,22,22,'#7a5a34',4)
    # badan berbalut
    b+=P('M230 250 C210 360 220 500 240 590 L400 590 C420 500 420 360 400 250 Z',CL)
    for y in range(280,590,28):b+=L(f'M{222+(y-280)*.05:.0f} {y} L{410-(y-280)*.04:.0f} {y+16}',CLD,5)
    b+=P('M240 590 L226 628 L286 628 L290 590 Z',CLD,4)+P('M350 590 L350 628 L414 628 L402 590 Z',CLD,4)
    # jubah peziarah compang-camping
    b+=P('M210 270 C190 380 190 500 170 580 L230 560 L250 600 L290 560 L330 600 L380 560 L430 600 L450 540 C440 420 440 350 420 270 C380 300 250 300 210 270 Z','#6a5a46',4,'opacity=".92"')
    # lengan terulur ke kiri
    b+=P('M236 330 C190 340 150 330 120 300 L112 336 C150 370 200 380 240 372 Z',CL)
    for x in (110,124,138):b+=L(f'M{x} 308 l-16 -6',CLD,6)
    # kepala + topi
    b+=P('M262 250 C262 180 380 180 380 250 C380 296 344 310 320 310 C296 310 262 296 262 250 Z',CL)
    for y in (220,244,268):b+=L(f'M266 {y} L378 {y+10}',CLD,5)
    b+=E(300,242,11,9,'#ffb04a',3)+E(342,242,11,9,'#ffb04a',3)+E(300,242,4,4,'#fff',0)+E(342,242,4,4,'#fff',0)
    b+=P('M170 178 C200 150 440 150 470 178 C440 196 200 196 170 178 Z','#7a5a34',5)+P('M246 170 C250 100 390 100 394 170 Z','#8a6a44',5)
    b+=L('M250 150 L394 150','#4a3420',6)
    return wrap(b,640,640)

def kristal():
    """Golem Kristal: tubuh balok dan pecahan kristal ungu-biru, inti bercahaya."""
    CR='#7a6af0'; CRL='#bfb8ff'; CRD='#40348a'
    b=shadow(640,640,606,220)+glow('cg',320,320,300,'#9a8aff',.35)
    # kaki
    b+=P('M220 440 L300 440 L290 590 L210 590 Z',CRD)+P('M340 440 L420 440 L430 590 L350 590 Z',CRD)
    b+=R(200,570,110,32,STN,4,5)+R(340,570,110,32,STN,4,5)
    # badan
    b+=P('M190 230 L450 230 L470 450 L170 450 Z',STND)+P('M220 250 L420 250 L436 430 L204 430 Z',CR)
    b+=P('M220 250 L320 250 L300 340 L204 430 Z',CRL,0,'opacity=".55"')
    b+=P('M320 290 L366 340 L320 400 L274 340 Z','#fff',4)+glow('cc',320,340,70,'#ffffff',.9)
    # bahu kristal runcing
    for s,x in ((-1,190),(1,450)):
        b+=P(f'M{x} 250 L{x+s*40} 130 L{x+s*10} 120 L{x-s*30} 230 Z',CRL)+P(f'M{x+s*30} 270 L{x+s*90} 190 L{x+s*70} 170 L{x+s*10} 240 Z',CR)
    # lengan balok
    b+=P('M130 250 C90 330 90 420 100 480 L170 490 C170 420 180 340 200 280 Z',STND)+R(80,470,110,100,CR,5,8)
    b+=P('M510 250 C550 320 550 380 540 420 L474 410 C480 360 470 320 450 280 Z',STND)+R(470,400,100,90,CR,5,8)
    # kepala
    b+=P('M270 120 L370 120 L388 230 L252 230 Z',STND)+P('M284 134 L356 134 L368 216 L272 216 Z',CRL,0,'opacity=".5"')
    b+=R(280,168,80,22,'#1a1040',3,5)+E(304,179,9,6,TEAL,0)+E(336,179,9,6,TEAL,0)
    b+=P('M300 120 L320 60 L340 120 Z',CRL)+P('M262 130 L250 84 L290 124 Z',CR)+P('M378 130 L392 84 L350 124 Z',CR)
    b+=L('M230 330 L250 360 L226 400M410 330 L394 366 L418 404',TEAL,4)
    return wrap(b,640,640)

def pemuja():
    """Pemuja Bertudung: jubah hitam-ungu dengan simbol kuno di dada, belati dan bola ritual."""
    RB='#2a1a40'; RBL='#4a2f6a'; RBD='#140a24'
    b=shadow(640,640,606,190)+glow('pg',250,300,240,VIO,.28)
    b+=P('M220 230 C190 380 180 520 150 610 L470 610 C450 520 440 380 420 230 C380 200 260 200 220 230 Z',RB)
    b+=P('M250 260 C240 390 240 520 230 610 L330 610 C320 520 320 390 316 260 Z',RBL,0,'opacity=".6"')
    b+=L('M170 590 L470 590',VIO,4)+L('M180 560 L460 560',VIO,3)
    # simbol kuno di dada
    b+=E(320,380,38,38,'none',4)+ring(320,380,38,38,VIO,4)+P('M320 346 L338 380 L320 414 L302 380 Z',VIO,3)+L('M290 380 L350 380',VIO,3)
    # lengan terulur ke kiri memegang bola ritual
    b+=P('M236 300 C190 310 150 320 122 350 L146 388 C176 366 210 360 244 366 Z',RB)
    b+=E(110,372,52,52,'#1a0a30',5)+glow('po',110,372,70,VIO,.85)+E(110,372,30,30,VIO,4)+E(100,362,9,9,'#fff',0,'opacity=".7"')
    b+=P('M400 300 C446 330 480 380 484 440 L450 452 C440 400 420 370 392 350 Z',RB)+P('M484 430 L520 400 L526 470 L496 470 Z','#c9ccd8',4)   # belati
    # tudung + wajah gelap bermata
    b+=P('M250 250 C230 110 410 110 390 250 C390 300 350 330 320 330 C290 330 250 300 250 250 Z',RBD)
    b+=P('M270 240 C270 180 370 180 370 240 C370 290 340 310 320 310 C300 310 270 290 270 240 Z','#0a0414')
    b+=E(300,244,9,6,VIO,0)+E(340,244,9,6,VIO,0)+E(300,244,3,3,'#fff',0)+E(340,244,3,3,'#fff',0)
    b+=P('M290 120 C310 40 330 40 350 120 Z',RBL,4)
    return wrap(b,640,640)

def cermin():
    """Cermin Hantu: bingkai cermin kuno retak, siluet hitam mengulurkan tangan dari dalam."""
    FR='#c9a04a'; FRD='#7a5a22'
    b=shadow(640,640,610,170)+glow('mg',320,320,300,'#9fd0ff',.3)
    b+=P('M190 600 L190 150 C190 60 450 60 450 150 L450 600 Z',FRD,6)
    b+=P('M208 590 L208 156 C208 90 432 90 432 156 L432 590 Z',FR,4)
    b+=P('M226 580 L226 162 C226 112 414 112 414 162 L414 580 Z','#0e1a30',4)
    b+=P('M226 162 C226 112 414 112 414 162 L414 300 L226 420 Z','#bfe0ff',0,'opacity=".28"')
    # retakan
    b+=L('M320 120 L300 220 L350 280 L310 380 L340 470',INK,5)+L('M300 220 L250 250M350 280 L396 260',INK,3)
    # siluet di dalam
    b+=P('M290 230 C290 190 350 190 350 230 C350 270 330 280 320 280 C310 280 290 270 290 230 Z','#05060e')+P('M270 580 C270 400 280 320 320 300 C360 320 370 400 370 580 Z','#05060e')
    b+=E(306,232,7,5,'#9fd0ff',0)+E(334,232,7,5,'#9fd0ff',0)
    # tangan menjulur keluar kaca ke kiri
    b+=P('M280 350 C200 350 130 380 80 440 L108 468 C150 430 210 420 280 420 Z','#05060e',4)
    for k in range(4):b+=L(f'M84 444 l-{20+k*6} {-4+k*14}','#05060e',9)
    # hiasan puncak bingkai
    b+=P('M280 74 L320 20 L360 74 Z',FR,5)+E(320,60,12,12,'#9fd0ff',3)
    b+=P('M170 610 L470 610 L486 628 L154 628 Z',FRD,5)
    return wrap(b,640,640)

def prasasti():
    """Bos: Penjaga Prasasti, lempeng batu raksasa dengan ukiran pahlawan dan bayangan bertanduk, tinju batu."""
    S='#8a8a96'; SD='#4e4e5c'; SL='#b4b4c4'
    b=shadow(640,640,612,230)+glow('ag',320,300,300,TEAL,.3)
    # kaki batu
    b+=P('M220 470 L300 470 L294 596 L210 596 Z',SD)+P('M340 470 L420 470 L430 596 L346 596 Z',SD)
    b+=R(196,578,118,30,S,4,5)+R(336,578,118,30,S,4,5)
    # lempeng badan
    b+=P('M170 110 L470 110 L490 480 L150 480 Z',SD)
    b+=P('M192 128 L448 128 L466 464 L174 464 Z',S)
    b+=P('M192 128 L300 128 L262 464 L174 464 Z',SL,0,'opacity=".35"')
    # ukiran lingkaran, pahlawan, bayangan bertanduk
    b+=ring(320,300,100,100,TEAL,5)+ring(320,300,76,76,TEAL,3,.8)
    b+=P('M320 232 l8 20 l22 2 -17 14 6 22 -19 -12 -19 12 6 -22 -17 -14 22 -2 Z',TEAL,3)   # bintang kecil di tengah atas
    b+=P('M300 360 L340 360 L336 330 L324 300 L316 300 L304 330 Z',TEAL,2)+E(320,286,12,12,TEAL,2)   # sosok pahlawan
    b+=P('M290 300 C280 250 300 220 320 210 C340 220 360 250 350 300 C340 280 300 280 290 300 Z',VIO,3,'opacity=".8"')   # bayangan
    b+=L('M300 214 L290 180M340 214 L350 180',VIO,6)
    for k in range(6):
        a=k*math.pi/3;b+=L(f'M{320+math.cos(a)*100:.0f} {300+math.sin(a)*100:.0f} l{math.cos(a)*18:.0f} {math.sin(a)*18:.0f}',TEAL,4)
    b+=L('M210 160 L260 160M210 180 L240 180M380 430 L430 430M390 410 L430 410',TEAL,4)
    # bahu batu + lengan + tinju
    b+=E(150,150,52,40,SD,5)+E(490,150,52,40,SD,5)
    b+=P('M110 170 C70 260 70 360 88 430 L160 440 C150 370 150 290 170 210 Z',SD)+R(60,420,120,110,S,5,10)+L('M80 470 L160 470',TEAL,4)
    b+=P('M530 170 C566 250 566 330 552 380 L482 372 C490 320 486 260 466 210 Z',SD)+R(480,364,110,100,S,5,10)+L('M498 410 L574 410',TEAL,4)
    # kepala: puncak lempeng dengan dua mata
    b+=P('M230 110 L410 110 L400 40 C380 10 260 10 240 40 Z',SD)+P('M248 104 L392 104 L384 48 C370 28 270 28 256 48 Z',S)
    b+=R(264,60,112,24,'#0a1a18',3,6)+E(296,72,11,8,TEAL,0)+E(344,72,11,8,TEAL,0)
    b+=L('M250 36 L240 4M390 36 L400 4',SL,8)
    return wrap(b,640,640)

# ---------------- latar (1280x720) ----------------
def pillar(x,y,h,w,c1=SAND,c2=SANDD,broken=False,ink=INK):
    b=R(x-w/2,y-h,w,h,c1,4,3)+R(x-w/2-10,y-h-14,w+20,18,c2,4,3)+R(x-w/2-10,y-10,w+20,16,c2,4,3)
    for k in range(3):b+=L(f'M{x-w/4+k*w/4} {y-h+8} L{x-w/4+k*w/4} {y-14}',c2,3)
    if broken:b+=P(f'M{x-w/2} {y-h} l{w*.3} -16 l{w*.2} 22 l{w*.3} -18 l{w*.2} 12 Z',c1,4)
    return b
def sigil(x,y,r,col=TEAL,op=.9):
    b=f'<g opacity="{op}">'+ring(x,y,r,r,col,4)+ring(x,y,r*.7,r*.7,col,3)
    b+=L(f'M{x} {y-r*.55} L{x+r*.4} {y} L{x} {y+r*.55} L{x-r*.4} {y} Z',col,3)
    b+=L(f'M{x-r} {y} L{x+r} {y}',col,3)+L(f'M{x} {y-r} L{x} {y+r}',col,3)
    return b+'</g>'
def stars(r,n=50,ymax=300):
    return ''.join(f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(0,ymax):.0f}" r="{r.uniform(.8,2):.1f}" fill="#fff" opacity="{r.uniform(.3,.8):.2f}"/>' for _ in range(n))
def dust(r,n=40,y0=100,y1=640,col='#e8dcb0'):
    return ''.join(f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(y0,y1):.0f}" r="{r.uniform(1.2,3.5):.1f}" fill="{col}" opacity="{r.uniform(.3,.8):.2f}"/>' for _ in range(n))
def vine(x,y,l,r):
    d=f'M{x} {y}';cx=x
    for i in range(4):cx+=r.uniform(-20,20);d+=f' Q{cx+r.uniform(-18,18):.0f} {y+l*(i+.5)/4:.0f} {cx:.0f} {y+l*(i+1)/4:.0f}'
    return L(d,'#4a7a3a',6)+''.join(E(x+r.uniform(-14,14),y+r.uniform(10,l),9,6,MOSS,0) for _ in range(5))

def bg_ruin():
    """Gerbang Reruntuhan: senja, lengkung batu setengah terkubur pasir, tiang patah, ukiran bercahaya."""
    r=random.Random(31)
    b=f'<defs>{sky("s","#3a2a5a","#e8a070")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,40,220)
    b+='<circle cx="980" cy="170" r="56" fill="#ffe8c0" opacity=".85"/>'
    b+=P('M0 430 C200 380 320 440 520 400 C760 350 940 420 1280 380 L1280 720 L0 720 Z','#5a4a6a',0)
    for x,h in ((120,170),(260,110),(1040,150),(1180,200)):b+=pillar(x,520,h,56,'#b8a07a','#7a6644',broken=True)
    b+=P('M0 520 C260 500 520 540 800 520 C1000 510 1160 530 1280 520 L1280 720 L0 720 Z','#c9a56a',0)
    b+=P('M0 600 C300 580 700 620 1280 590 L1280 720 L0 720 Z','#b8925a',0)
    # lengkung gerbang besar
    b+=R(380,240,90,300,'#b8a07a',5,4)+R(810,240,90,300,'#b8a07a',5,4)
    b+=P('M370 250 C370 80 910 80 910 250 L820 250 C820 170 460 170 460 250 Z','#a8906a',5)
    b+=P('M600 120 L640 90 L680 120 L670 170 L610 170 Z','#7a6644',4)
    b+=sigil(640,140,26)
    for x in (415,855):
        for y in (300,360,420):b+=L(f'M{x-20} {y} l40 0 M{x} {y-14} l0 28',TEAL,4)
    b+=glow('rg',640,420,300,TEAL,.18)
    b+=vine(480,250,120,r)+vine(800,250,150,r)+vine(560,170,90,r)
    b+=P('M0 640 C200 620 420 650 640 640 C860 630 1060 650 1280 630 L1280 720 L0 720 Z','#a07a46',0)
    b+=dust(r,40,200,640)
    return wrap(b,1280,720)

def bg_ukiran():
    """Lorong Ukiran: dinding batu penuh relief bercahaya teal, lantai retak."""
    r=random.Random(32)
    b=f'<defs>{sky("s","#14182a","#2a3040")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 0 L1280 0 L1280 720 L0 720 Z','#2a2a3a',0)
    # dinding kiri dan kanan dengan perspektif
    b+=P('M0 0 L300 140 L300 520 L0 720 Z','#4a4658',0)+P('M1280 0 L980 140 L980 520 L1280 720 Z','#4a4658',0)
    b+=P('M300 140 L980 140 L980 520 L300 520 Z','#1c1e30',0)
    b+=P('M0 720 L300 520 L980 520 L1280 720 Z','#6a6070',0)
    for i in range(4):b+=L(f'M{300+i*170} 520 L{80+i*370} 720','#3a3444',4)
    # relief di dinding samping
    for side in (0,1):
        for k in range(5):
            y=170+k*60;x0=40+k*52
            x=(x0 if side==0 else 1240-x0-110+k*0)
            b+=R(x,y,110-k*14,28,'#5a566a',3,4)+L(f'M{x+10} {y+14} L{x+90-k*14} {y+14}',TEAL,3)
    # panel relief besar di dinding belakang
    b+=R(470,200,340,260,'#3a3a50',5,8)+sigil(640,330,88,TEAL,.95)
    b+=L('M600 410 L680 410 L664 360 L640 300 L616 360 Z',TEAL,4)
    b+=glow('ug',640,330,320,TEAL,.28)
    for x in (380,900):b+=R(x-14,200,28,320,'#6a6478',4,4)+E(x,196,26,10,'#8a849a',3)+L(f'M{x} 230 l0 40M{x} 300 l0 40',TEAL,4)
    b+=dust(r,40,140,620,'#9fe8dc')
    return wrap(b,1280,720)

def bg_lentera():
    """Ruang Lentera: aula luas, deretan lentera besi menggantung dengan api oranye."""
    r=random.Random(34)
    b=f'<defs>{sky("s","#1a1230","#3a2a3a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 560 L1280 560 L1280 720 L0 720 Z','#4a3e4a',0)
    for i in range(7):b+=L(f'M{i*213} 560 L{i*213} 720','#33283a',4)
    for x in (100,300,980,1180):b+=pillar(x,560,330,64,'#8a7a8a','#5a4a5a')
    b+=P('M0 90 L1280 90 L1280 160 L0 160 Z','#2a2036',0)
    for i,x in enumerate((180,340,500,660,820,980,1140)):
        h=140+(i%3)*70
        b+=glow(f'l{i}',x,h+120,150,'#ffb04a',.55)
        b+=L(f'M{x} 160 L{x} {h+40}',STND,5)+P(f'M{x-22} {h+40} L{x+22} {h+40} L{x+30} {h+130} L{x-30} {h+130} Z','#ffd36b',4)
        b+=P(f'M{x-28} {h+40} L{x+28} {h+40} L{x} {h+14} Z',STND,4)+R(x-32,h+128,64,12,STND,3,3)
        b+=P(f'M{x} {h+60} C{x+14} {h+80} {x+14} {h+110} {x} {h+120} C{x-14} {h+110} {x-14} {h+80} {x} {h+60} Z','#ff8a2a',0)
    b+=P('M440 560 L840 560 L900 720 L380 720 Z','#6a3a5a',0)+L('M470 580 L810 580','#e8c05a',3)
    b+=dust(r,50,100,640,'#ffcf80')
    return wrap(b,1280,720)

def bg_perpus():
    """Perpustakaan Runtuh: rak buku miring, halaman berserakan, berkas cahaya dari atap bolong."""
    r=random.Random(35)
    b=f'<defs>{sky("s","#2a2038","#5a4a50")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 560 L1280 560 L1280 720 L0 720 Z','#4a3a30',0)
    for i in range(8):b+=L(f'M{i*170} 560 L{i*170-60} 720','#33281e',4)
    # rak
    for x,w,h in ((20,220,430),(260,180,360),(950,200,400),(1160,140,440)):
        b+=R(x,560-h,w,h,'#5a3e28',5,3)
        for k in range(int(h/70)):
            y=560-h+14+k*70;b+=R(x+6,y+60,w-12,8,'#3e2a1a',2,1)
            xx=x+10
            while xx<x+w-24:
                bw=r.uniform(14,28);bh=r.uniform(36,56)
                b+=R(xx,y+60-bh,bw,bh,r.choice(['#8a3a4a','#3a5a8a','#6a8a4a','#a8803f','#5a3a7a']),2,2);xx+=bw+2
    # lubang atap dan berkas cahaya
    b+=P('M520 0 L760 0 L860 560 L420 560 Z','#fff4c0',0,'opacity=".16"')+P('M590 0 L690 0 L740 560 L540 560 Z','#fff4c0',0,'opacity=".14"')
    b+=glow('pg2',640,500,260,'#ffe8a0',.35)
    # meja baca miring + halaman berserakan
    b+=P('M470 520 L810 520 L840 580 L440 580 Z','#7a5a3a',4)+R(470,580,20,70,'#4a3220',3,2)+R(790,580,20,70,'#4a3220',3,2)
    b+=P('M560 500 L720 500 L730 520 L550 520 Z','#efe4cf',3)+L('M600 504 L690 504 M600 512 L680 512','#8a7650',2)
    for _ in range(26):
        x,y=r.uniform(120,1160),r.uniform(580,700);a=r.uniform(-40,40)
        b+=f'<rect x="{x:.0f}" y="{y:.0f}" width="34" height="24" fill="#efe4cf" stroke="{INK}" stroke-width="2" transform="rotate({a:.0f} {x:.0f} {y:.0f})"/>'
    b+=dust(r,40,100,600,'#fff0c0')
    return wrap(b,1280,720)

def bg_makam():
    """Makam Peziarah: aula makam dengan peti batu, kabut tipis, obor biru."""
    r=random.Random(36)
    b=f'<defs>{sky("s","#101828","#2a3a44")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 540 L1280 540 L1280 720 L0 720 Z','#3a4650',0)
    for i in range(8):b+=L(f'M{i*190} 540 L{i*190-70} 720','#27323a',4)
    b+=P('M120 540 C120 200 520 200 520 540 Z','#222c36',5)+P('M760 540 C760 200 1160 200 1160 540 Z','#222c36',5)
    b+=P('M170 540 C170 260 470 260 470 540 Z','#0a1018',0)+P('M810 540 C810 260 1110 260 1110 540 Z','#0a1018',0)
    # peti batu
    for x in (230,330,860,960):b+=R(x,470,80,70,'#6a7684',4,5)+R(x-6,456,92,20,'#8a96a4',4,5)+L(f'M{x+14} 500 l52 0',TEAL,3)
    b+=R(520,440,240,100,'#7a8694',5,6)+R(506,420,268,28,'#9aa6b4',5,6)+sigil(640,490,26)
    for x in (80,1200):
        b+=R(x-6,280,12,160,'#4a5662',3,3)+P(f'M{x-18} 280 L{x+18} 280 L{x+10} 250 L{x-10} 250 Z','#4a5662',3)
        b+=glow(f'tg{x}',x,230,130,'#7ad0ff',.6)+P(f'M{x} 210 C{x+14} 230 {x+14} 250 {x} 262 C{x-14} 250 {x-14} 230 {x} 210 Z','#9fe0ff',0)
    for k in range(7):
        y=520+r.uniform(-30,150);b+=f'<ellipse cx="{r.uniform(0,1280):.0f}" cy="{y:.0f}" rx="{r.uniform(160,320):.0f}" ry="{r.uniform(18,40):.0f}" fill="#d8e8f0" opacity="{r.uniform(.12,.3):.2f}"/>'
    b+=dust(r,30,150,600,'#9fe0ff')
    return wrap(b,1280,720)

def crystal(x,y,h,w,c='#7a6af0',cl='#bfb8ff'):
    return P(f'M{x-w/2} {y} L{x-w*.3} {y-h*.7} L{x} {y-h} L{x+w*.3} {y-h*.75} L{x+w/2} {y} Z',c,4)+P(f'M{x-w*.3} {y-h*.7} L{x} {y-h} L{x+w*.05} {y} L{x-w/2} {y} Z',cl,0,'opacity=".5"')
def bg_kristal():
    """Ruang Kristal: gua batu penuh kristal ungu bercahaya, kristal besar di tengah menyimpan ingatan."""
    r=random.Random(37)
    b=f'<defs>{sky("s","#0e0a24","#2a1a4a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 0 L1280 0 L1280 200 C1000 260 800 180 640 220 C440 180 260 260 0 200 Z','#1a1236',0)
    for i in range(14):
        x=i*100+r.uniform(-30,30);b+=P(f'M{x} 0 L{x+24} {r.uniform(60,160):.0f} L{x+48} 0 Z','#2a1e50',3)
    b+=P('M0 540 C300 520 700 560 1280 530 L1280 720 L0 720 Z','#2a2250',0)
    b+=glow('kg2',640,420,420,'#9a8aff',.5)
    for x,y,h,w in ((140,560,180,70),(260,580,120,50),(1000,570,200,80),(1140,590,130,56),(380,600,90,40),(900,600,100,44)):b+=crystal(x,y,h,w)
    b+=crystal(640,560,360,150,'#8a7af8','#d8d0ff')+sigil(640,420,40,'#ffffff',.7)
    for _ in range(40):b+=f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(150,620):.0f}" r="{r.uniform(1.5,4):.1f}" fill="#d8d0ff" opacity="{r.uniform(.4,.9):.2f}"/>'
    return wrap(b,1280,720)

def bg_prasasti():
    """Ruang Prasasti: ruang terdalam, lingkaran sihir besar di lantai, lempeng prasasti raksasa di tengah."""
    r=random.Random(40)
    b=f'<defs>{sky("s","#080c18","#16283a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 560 L1280 560 L1280 720 L0 720 Z','#26303e',0)
    for x in (120,300,980,1160):b+=pillar(x,560,360,60,'#5a6676','#38424e')
    b+=glow('pr',640,420,460,TEAL,.4)
    b+=ring(640,640,420,90,TEAL,5,.9)+ring(640,640,320,66,TEAL,4,.8)+ring(640,640,220,44,TEAL,3,.7)
    for k in range(12):
        a=k*math.pi/6;b+=L(f'M{640+math.cos(a)*220:.0f} {640+math.sin(a)*44:.0f} L{640+math.cos(a)*420:.0f} {640+math.sin(a)*90:.0f}',TEAL,3)
    # lempeng raksasa
    b+=P('M500 560 L780 560 L760 120 L520 120 Z','#4e5a6a',6)+P('M520 540 L760 540 L744 140 L536 140 Z','#6a7888',4)
    b+=ring(640,300,86,86,TEAL,5)+ring(640,300,64,64,TEAL,3)
    b+=L('M600 420 L680 420 L664 360 L640 320 L616 360 Z',TEAL,4)+L('M590 300 C580 250 610 220 640 210 C670 220 700 250 690 300 C680 280 600 280 590 300 Z',VIO,4)
    b+=L('M610 216 L598 180M670 216 L682 180',VIO,6)+L('M560 170 L610 170M570 190 L600 190M680 480 L730 480',TEAL,4)
    for x,y in ((500,560),(780,560)):b+=E(x,y,40,12,'#38424e',4)
    for _ in range(50):b+=f'<circle cx="{r.uniform(0,1280):.0f}" cy="{r.uniform(120,640):.0f}" r="{r.uniform(1.5,4):.1f}" fill="#9fffe8" opacity="{r.uniform(.4,.9):.2f}"/>'
    return wrap(b,1280,720)

def bg_reruntuhan():
    """Latar layar peta dan battle Wilayah 4: kota kuno runtuh di bawah langit senja, menara patah, kubah retak."""
    r=random.Random(41)
    b=f'<defs>{sky("s","#1a1238","#c8786a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,50,240)
    b+='<circle cx="320" cy="170" r="50" fill="#ffe0b8" opacity=".9"/>'
    for layer,(y,c,op) in enumerate(((430,'#4a3a6a',.7),(500,'#3a2c54',.9),(600,'#241a3a',1))):
        x=-40
        while x<1300:
            w=r.uniform(60,130);h=r.uniform(60,200)+(2-layer)*20
            b+=f'<g opacity="{op}">'+R(x,y-h,w,h+200,c,0,2)+(P(f'M{x} {y-h} L{x+w*.3} {y-h-20} L{x+w*.5} {y-h+10} L{x+w*.8} {y-h-26} L{x+w} {y-h} Z',c,0) if r.random()<.6 else '')+'</g>'
            if r.random()<.5:b+=f'<g opacity="{op}">'+E(x+w/2,y-h-16,w*.4,26,c,0)+'</g>'
            x+=w+r.uniform(-10,24)
    b+=P('M0 640 C300 610 700 650 1280 620 L1280 720 L0 720 Z','#14102a',0)
    for x in (240,640,1040):b+=sigil(x,300,34,TEAL,.55)
    b+=f'<rect width="1280" height="140" fill="#0b0a1e" opacity=".3"/>'
    return wrap(b,1280,720)

NODES=[(8,66),(17,34),(26,68),(35,36),(44,66),(53,32),(62,68),(71,34),(80,66),(91,40)]
MW,MH=1600,500
def bg_map4():
    PX=[(x*MW/100,y*MH/100) for x,y in NODES]
    r=random.Random(9)
    b=f'<defs>{sky("ms","#2a2038","#5a4458",MH)}</defs><rect width="{MW}" height="{MH}" fill="url(#ms)"/>'
    b+=P(f'M0 {MH*.4} C300 {MH*.3} 600 {MH*.5} 900 {MH*.4} S1400 {MH*.3} {MW} {MH*.42} L{MW} {MH} L0 {MH} Z','#6a5a4a',0)
    # reruntuhan latar
    for i in range(70):
        x,y=r.uniform(0,MW),r.uniform(MH*.2,MH*.95)
        if any(abs(x-px)<80 and abs(y-py)<70 for px,py in PX):continue
        s=r.uniform(.4,.8);b+=pillar(x,y,60*s*r.uniform(.6,1.6),16*s,'#9a8a6a','#6a5a40',broken=r.random()<.6)
    b+=f'<path d="M0 {MH*.62} C300 {MH*.7} 600 {MH*.5} 900 {MH*.62} S1400 {MH*.7} {MW} {MH*.6}" stroke="#7ad0c0" stroke-width="10" fill="none" opacity=".5"/>'
    lm=[lambda x,y:R(x-40,y-30,18,60,SAND,3,2)+R(x+22,y-30,18,60,SAND,3,2)+P(f'M{x-48} {y-30} C{x-40} {y-70} {x+40} {y-70} {x+48} {y-30} Z',SANDD,3),   # gerbang
        lambda x,y:R(x-50,y-24,100,48,'#5a566a',3,4)+L(f'M{x-36} {y} L{x+36} {y}',TEAL,4)+L(f'M{x-20} {y-12} L{x+20} {y+12}',TEAL,3),            # lorong ukiran
        lambda x,y:E(x,y,50,30,'#9a9aa8',0,'opacity=".5"')+E(x-20,y,18,22,'#d8d2f0',3)+E(x+20,y+6,16,20,'#d8d2f0',3),                          # bisikan
        lambda x,y:L(f'M{x} {y-50} L{x} {y-16}',STND,4)+P(f'M{x-14} {y-16} L{x+14} {y-16} L{x+18} {y+22} L{x-18} {y+22} Z','#ffd36b',3)+glow('ml',x,y,60,'#ffb04a',.6),   # lentera
        lambda x,y:R(x-34,y-28,68,56,'#8a3a5a',3,5)+R(x-28,y-22,56,44,'#efe4cf',2,3)+L(f'M{x} {y-22} L{x} {y+22}',SANDD,2),                      # buku
        lambda x,y:R(x-44,y-8,88,34,'#7a8694',3,5)+R(x-50,y-20,100,16,'#9aa6b4',3,5),                                                              # peti makam
        lambda x,y:crystal(x-14,y+26,70,34)+crystal(x+18,y+26,50,28,'#6a5ad8','#a8a0f0'),                                                          # kristal
        lambda x,y:sigil(x,y,40,VIO,.9)+E(x,y,12,12,'#1a0a30',3),                                                                                    # ritual
        lambda x,y:R(x-24,y-40,48,72,'#c9a04a',3,6)+R(x-18,y-34,36,60,'#0e1a30',2,4)+L(f'M{x} {y-30} L{x-6} {y+10}',INK,2),                          # cermin
        lambda x,y:P(f'M{x-34} {y+30} L{x-26} {y-50} L{x+26} {y-50} L{x+34} {y+30} Z','#6a7888',3)+ring(x,y-8,18,18,TEAL,3)+glow('mp',x,y,90,TEAL,.4)]  # prasasti
    for i,(x,y) in enumerate(PX):b+=lm[i](x,y-34 if y>MH*.5 else y+40)
    return wrap(b,MW,MH)

if __name__=='__main__':
    what=sys.argv[1] if len(sys.argv)>1 else 'all';it=[]
    C=f'{OUT}/chars'
    if what in('mira','all'):it.append((f'{C}/mira.png',mira(False),800,1120,True))
    if what in('foes','all'):
        it+=[(f'{C}/{k}.png',f(),640,640,True) for k,f in (('kalajeng',kalajeng),('gargoyle',gargoyle),('bisik',bisik),('lentera',lentera),('kitab',kitab),
             ('jasad',jasad),('kristal',kristal),('pemuja',pemuja),('cermin',cermin),('prasasti',prasasti))]
    if what in('bg','all'):
        it+=[(f'{OUT}/bg_{k}.png',f(),1280,720,False) for k,f in (('ruin',bg_ruin),('ukiran',bg_ukiran),('lentera',bg_lentera),('perpus',bg_perpus),('makam',bg_makam),
             ('kristal',bg_kristal),('prasasti',bg_prasasti),('reruntuhan',bg_reruntuhan))]
        it.append((f'{OUT}/bg_map4.png',bg_map4(),MW,MH,False))
    if what=='sheet':   # pratinjau: tools/_sheet (tidak masuk rilis)
        pass
    render(it)
