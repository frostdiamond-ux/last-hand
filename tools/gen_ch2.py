# Aset Chapter 2 (Desa yang Terlupakan): Eira, 6 musuh, latar peta dan adegan.
# python3 gen_ch2.py [eira|foes|bg|all]  (butuh Pillow + playwright + chromium; SVG dirender lewat Chromium, tanpa rsvg)
import sys, os, io
from playwright.sync_api import sync_playwright
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(HERE,'..','public','assets')
INK='#241a48'
def P(d,f,sw=5,extra=''):return f'<path d="{d}" fill="{f}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def E(cx,cy,rx,ry,f,sw=5,extra=''):return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{INK}" stroke-width="{sw}" {extra}/>'
def L(d,c=INK,sw=5):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
def R(x,y,w,h,f,sw=5,rx=6,extra=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" stroke="{INK}" stroke-width="{sw}" {extra}/>'
def wrap(b,w,h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>{b}</svg>'
def shadow(w,h,cy,rx): return f'<ellipse cx="{w/2}" cy="{cy}" rx="{rx}" ry="{rx*.11}" fill="#000" opacity=".32"/>'

# ---------------- Eira (800x1120) ----------------
def eira(arms=True):
    # arms=False: badan tanpa lengan (tangan digambar rig.js lewat cfg.idle). Bahu diberi tutup bulat supaya lengan rig menyambung rapi.
    SK='#fcd9bf'; SKS='#eebfa0'; HAIR='#b4492b'; HAIRD='#8a3320'; HAIRL='#d9683f'
    CLK='#2f6b5a'; CLKD='#1f4a3f'; TUN='#e4d3a6'; LEA='#6b4527'; LEAD='#4a2f1a'; BOOT='#3b2a1c'; PANT='#4e4a3c'
    b=shadow(800,1120,1090,210)
    # ekor kuda (belakang)
    b+=P('M455 150 C560 120 640 190 628 330 C620 450 650 560 600 700 C585 640 570 560 560 470 C545 380 500 300 440 240 Z',HAIR)
    b+=L('M560 190 C600 300 590 460 604 640',HAIRD,4)
    b+=P('M438 138 C470 108 520 118 540 150 C515 150 470 160 438 178 Z',HAIRL,4)
    # tabung panah di punggung
    b+=P('M250 330 L300 300 L340 600 L282 628 Z',LEA)
    b+=P('M246 332 L296 302 L304 340 L252 366 Z',LEAD,4)
    for i,(x,y) in enumerate([(262,296),(284,284),(306,290)]):
        b+=L(f'M{x} {y+30} L{x+8} {y-30}',INK,5)+P(f'M{x+8} {y-30} l-12 -22 l24 4 Z','#d8d0c0',3)
    # jubah belakang
    b+=P('M290 360 C250 480 230 640 215 790 C300 820 360 808 400 790 C440 808 500 820 585 790 C570 640 550 480 510 360 Z',CLK)
    b+=L('M300 420 C285 560 270 680 262 780',CLKD,4)+L('M500 420 C515 560 530 680 538 780',CLKD,4)
    # kaki
    b+=P('M338 700 L392 700 L388 985 L334 985 Z',PANT)+P('M408 700 L462 700 L466 985 L412 985 Z',PANT)
    b+=L('M345 840 L384 846',LEAD,4)+L('M416 846 L455 840',LEAD,4)
    # sepatu bot
    b+=P('M318 930 L396 930 L402 1060 C402 1082 392 1090 372 1090 L318 1090 C300 1090 296 1070 312 1062 Z',BOOT)
    b+=P('M404 930 L482 930 L488 1062 C504 1070 500 1090 482 1090 L428 1090 C408 1090 398 1082 398 1060 Z',BOOT)
    b+=R(318,930,78,26,LEA,4,5)+R(404,930,78,26,LEA,4,5)
    b+=E(358,1002,9,9,'#d9a441',3)+E(442,1002,9,9,'#d9a441',3)
    # tunik panjang
    b+=P('M318 600 L482 600 L520 740 C470 770 330 770 280 740 Z',TUN)
    b+=L('M350 640 L335 740',SKS.replace('eebfa0','c9b886'),3)+L('M450 640 L465 740',SKS.replace('eebfa0','c9b886'),3)
    b+=P('M292 745 C340 772 460 772 508 745 L520 740 C470 770 330 770 280 740 Z',LEA,4)
    # torso + rompi kulit
    b+=P('M318 360 L482 360 L492 610 L308 610 Z',TUN)
    b+=P('M322 372 L400 400 L478 372 L486 600 L314 600 Z',LEA)
    b+=L('M400 400 L400 600',LEAD,4)
    for y in (430,480,530):
        b+=L(f'M372 {y} L428 {y+10}',TUN,5)+L(f'M428 {y} L372 {y+10}',TUN,5)
    b+=R(306,586,188,34,LEAD,5,8)+R(380,590,40,26,'#d9a441',4,6)
    # tali tabung panah
    b+=P('M300 332 L480 520 L462 540 L282 352 Z',LEAD,4)
    if arms:
        # lengan (kain tunik pendek, sarung tangan kulit)
        b+=P('M310 372 C262 400 250 520 262 610 L318 614 C318 540 322 450 336 396 Z',TUN)
        b+=P('M490 372 C538 400 550 520 538 610 L482 614 C482 540 478 450 464 396 Z',TUN)
        b+=P('M262 560 L318 566 L322 660 C322 682 262 684 258 660 Z',LEA)
        b+=P('M538 560 L482 566 L478 660 C478 682 538 684 542 660 Z',LEA)
        b+=E(290,680,26,24,SK,4)+E(510,680,26,24,SK,4)
        b+=L('M262 585 L318 590',LEAD,4)+L('M538 585 L482 590',LEAD,4)
    else:
        b+=P('M262 414 C262 380 290 372 292 372 C294 372 322 380 322 414 Z',TUN)+P('M478 414 C478 380 506 372 508 372 C510 372 538 380 538 414 Z',TUN)
    # tudung jubah di bahu (sudah diturunkan)
    b+=P('M300 350 C320 300 480 300 500 350 C480 392 320 392 300 350 Z',CLK)
    b+=L('M316 352 C350 372 450 372 484 352',CLKD,4)
    # leher
    b+=P('M378 296 L422 296 L426 352 C410 372 390 372 374 352 Z',SKS,4)
    # kepala
    b+=P('M308 205 C308 120 350 96 400 96 C450 96 492 120 492 205 C492 262 456 316 400 318 C344 316 308 262 308 205 Z',SK)
    # telinga
    b+=P('M308 215 C288 205 282 232 306 246 Z',SK,4)+P('M492 215 C512 205 518 232 494 246 Z',SK,4)
    # mata tajam, iris amber
    for x,s in ((356,-1),(444,1)):
        b+=P(f'M{x-34} 214 C{x-14} 190 {x+14} 190 {x+34} 214 C{x+16} 238 {x-16} 238 {x-34} 214 Z','#fbf4ee',4)
        b+=E(x,214,17,22,'#d99a2b',3)+E(x,216,9,13,'#2a1608',0)+E(x-6,206,5,6,'#fff',0)
        b+=L(f'M{x-38} {212-2*s} C{x-14} {182} {x+14} {182} {x+38} {212+2*s}','#2a1608',7)
        b+=L(f'M{x-30} 186 C{x-8} 168 {x+16} 170 {x+34} 184',HAIRD,5)
    b+=L('M392 262 Q400 268 408 262','#c98f78',4)
    b+=P('M382 288 Q400 302 418 288 Q400 296 382 288 Z','#b4504a',3)
    b+=E(336,262,18,10,'#f5a5a0',0,'opacity=".45"')+E(464,262,18,10,'#f5a5a0',0,'opacity=".45"')
    # poni dan rambut depan
    b+=P('M304 214 C298 120 346 82 400 82 C456 82 502 120 496 214 C490 160 470 130 440 128 C430 150 380 160 350 150 C330 170 316 192 304 214 Z',HAIR)
    b+=P('M392 90 C382 130 372 160 340 188 C380 170 400 140 408 94 Z',HAIRL,3)
    b+=P('M300 230 C284 330 300 410 330 446 C326 380 322 300 336 232 Z',HAIR,4)
    # pita pengikat ekor kuda
    b+=P('M436 128 L470 104 L478 138 L444 150 Z','#d9a441',4)
    return wrap(b,800,1120)

# ---------------- musuh (640x640) ----------------
def serigala():
    FUR='#8a8f9c'; FURD='#5d6070'; FURL='#b9bdc9'; BEL='#d7d3dc'
    b=shadow(640,640,590,190)
    b+=P('M470 470 C560 440 600 360 572 290 C560 340 520 390 460 410 Z',FUR)     # ekor
    b+=P('M200 330 L440 330 L470 520 C460 560 420 580 400 580 L240 580 C220 580 180 560 170 520 Z',FUR)  # badan
    b+=P('M250 380 C280 360 360 360 390 380 L400 560 L240 560 Z',BEL,4)
    for y in (405,440,475,510):b+=L(f'M262 {y} Q320 {y-14} 378 {y}',FURD,4)           # tulang rusuk
    b+=P('M190 470 L252 470 L246 590 L180 590 Z',FURD)+P('M388 470 L450 470 L460 590 L394 590 Z',FURD)
    b+=E(212,592,40,16,FURL,4)+E(426,592,40,16,FURL,4)
    # kepala
    b+=P('M198 190 L226 70 L284 138 L356 138 L414 70 L442 190 C446 268 400 330 320 336 C240 330 194 268 198 190 Z',FUR)
    b+=P('M232 100 L262 150 L226 168 Z',FURD,3)+P('M408 100 L378 150 L414 168 Z',FURD,3)
    b+=P('M260 240 C270 210 370 210 380 240 C392 300 350 336 320 336 C290 336 248 300 260 240 Z',BEL)
    b+=P('M296 252 L344 252 L330 288 L310 288 Z','#2a1b30',3)
    b+=L('M320 288 L320 312',INK,4)+L('M286 312 Q320 330 354 312',INK,5)
    b+=P('M292 314 L302 340 L312 316 Z','#fff',3)+P('M328 316 L338 340 L348 314 Z','#fff',3)
    for x,s in ((268,1),(372,-1)):
        b+=P(f'M{x-30} 205 L{x+30*s} 188 L{x+26*s} 232 Z','#e8d26a',3)+E(x,212,6,9,'#8b1a1a',0)
        b+=L(f'M{x-34} 186 L{x+34*s} 196',INK,7)
    b+=L('M216 230 L240 250',FURD,4)+L('M424 230 L400 250',FURD,4)
    return wrap(b,640,640)

def gagak():
    BK='#2c2a40'; BKL='#4a4766'; BKD='#17152a'; BEAK='#e8b23a'
    b=shadow(640,640,590,170)
    # sayap
    b+=P('M300 300 C200 230 90 230 40 330 C100 320 120 350 130 380 C170 340 210 350 230 390 C250 350 290 360 310 400 Z',BK)
    b+=P('M340 300 C440 230 550 230 600 330 C540 320 520 350 510 380 C470 340 430 350 410 390 C390 350 350 360 330 400 Z',BK)
    for x,y in ((120,340),(170,345),(222,360),(520,340),(470,345),(418,360)):b+=L(f'M{x} {y} l-4 30',BKL,4)
    # ekor + badan
    b+=P('M270 470 L250 590 L320 540 L390 590 L370 470 Z',BKD)
    b+=P('M230 300 C230 240 410 240 410 300 L420 480 C420 540 220 540 220 480 Z',BK)
    b+=P('M268 380 C290 360 350 360 372 380 L376 480 C350 520 290 520 264 480 Z',BKL,4)
    for y in (400,430,460):b+=L(f'M284 {y} q36 12 72 0',BK,4)
    # kaki + cakar
    b+=L('M290 520 L284 580 M350 520 L356 580',BEAK,9)
    for x in (284,356):b+=L(f'M{x} 580 l-24 14 M{x} 580 l0 22 M{x} 580 l24 14',INK,6)
    # kepala
    b+=P('M236 190 C236 110 404 110 404 190 C404 250 370 290 320 290 C270 290 236 250 236 190 Z',BK)
    b+=P('M300 230 L400 250 L316 292 Z',BEAK,4)+L('M300 236 L388 252',INK,4)
    for x in (276,364):
        b+=E(x,184,22,22,'#fbefe0',4)+E(x+(-2 if x<320 else 2),186,11,13,'#c01818',0)+E(x-3,180,4,4,'#fff',0)
    b+=L('M240 156 L296 176',INK,8)+L('M400 156 L346 176',INK,8)
    b+=P('M300 108 C310 70 330 70 340 108 Z',BKL,3)
    return wrap(b,640,640)

def sawah():
    STR='#e3c45c'; STRD='#b8922c'; WD='#7a5230'; WDD='#4d321c'; SH='#8e6a8f'; SHD='#5d4262'; BUR='#cdb38a'
    b=shadow(640,640,600,170)
    b+=R(298,330,44,270,WD,5,6)                                    # tiang
    b+=R(86,240,468,40,WD,5,10)                                   # palang tangan
    # lengan baju
    b+=P('M96 232 L330 220 L330 292 L96 292 Z',SH)+P('M544 232 L310 220 L310 292 L544 292 Z',SH)
    b+=P('M126 240 l52 0 l0 42 l-52 0 Z','#c4673c',3)
    # jerami di tangan dan kaki
    for x,y,dx in ((86,252,-1),(554,252,1)):
        for k in range(6):b+=L(f'M{x} {y-10+k*8} l{dx*52} {-10+k*7}',STRD,6)+L(f'M{x} {y-10+k*8} l{dx*52} {-10+k*7}',STR,3)
    for k in range(9):b+=L(f'M{300+k*5} 585 l{-20+k*5} 40',STRD,6)+L(f'M{300+k*5} 585 l{-20+k*5} 40',STR,3)
    # badan
    b+=P('M236 280 L404 280 L424 500 C420 560 220 560 216 500 Z',SH)
    b+=P('M256 340 L300 320 L330 380 L282 396 Z','#c4673c',3)
    b+=L('M250 460 L390 470',SHD,5)+L('M240 520 L400 520',SHD,5)
    for x,y in ((236,330),(384,420),(300,500)):b+=L(f'M{x} {y} l16 0 M{x+8} {y-6} l0 12',INK,4)
    b+=R(256,470,128,22,WDD,4,4)
    # kepala karung
    b+=P('M232 170 C232 120 408 120 408 170 C420 240 404 300 320 304 C236 300 220 240 232 170 Z',BUR)
    b+=L('M248 230 q36 14 70 0 M326 250 q36 14 64 -6',STRD,4)
    b+=P('M262 196 l36 12 l-6 28 l-34 -10 Z','#fff6d0',4)+P('M378 196 l-36 12 l6 28 l34 -10 Z','#fff6d0',4)
    b+=E(282,214,7,9,'#33e6a0',0)+E(358,214,7,9,'#33e6a0',0)
    b+=L('M262 188 L300 202',INK,7)+L('M378 188 L340 202',INK,7)
    b+=P('M270 268 Q320 296 370 268 Q320 282 270 268 Z','#2a1230',3)
    for x in range(278,372,16):b+=L(f'M{x} 266 l0 18',INK,4)
    # topi jerami
    b+=P('M150 138 C190 120 450 120 490 138 C470 156 170 156 150 138 Z',STR)
    b+=P('M232 138 C236 60 404 60 408 138 Z',STR)
    b+=R(232,118,176,20,'#a33b3b',4,4)+L('M180 140 l-10 20 M470 140 l10 20 M260 150 l-4 16',STRD,4)
    # burung/jerami keluar dari topi
    b+=L('M300 66 l-18 -34 M330 62 l12 -36',STRD,5)
    return wrap(b,640,640)

def bandit(kind):
    # kind: kapak | pemanah | ketua
    big=kind=='ketua'
    CL={'kapak':('#8a4a34','#5d3022'),'pemanah':('#3d6b4a','#274530'),'ketua':('#6a2030','#431320')}[kind]
    SK='#e8b894' if kind!='ketua' else '#d9a37e'
    b=shadow(640,640,602,200 if big else 175)
    s=1.05 if big else 1.0
    g=f'<g transform="translate({320*(1-s)} {598*(1-s)}) scale({s})">'
    # kaki
    g+=P('M246 450 L310 450 L306 580 L240 580 Z','#3b2d28')+P('M330 450 L394 450 L400 580 L334 580 Z','#3b2d28')
    g+=P('M226 566 L312 566 L316 598 L222 598 Z','#241a1a')+P('M328 566 L414 566 L418 598 L324 598 Z','#241a1a')
    # badan
    wd=0 if not big else 18
    g+=P(f'M{222-wd} 270 L{418+wd} 270 L{432+wd} 470 L{208-wd} 470 Z',CL[0])
    g+=P(f'M{262-wd} 270 L{378+wd} 270 L{390+wd} 470 L{250-wd} 470 Z','#5a4630',4)
    g+=L('M270 300 L370 440 M370 300 L270 440','#3a2d1e',5)
    g+=R(206-wd,430,228+2*wd,34,'#2a1c14',5,6)+R(300,436,40,22,'#d9a441',4,4)
    # lengan
    g+=P(f'M{224-wd} 280 C176 300 164 400 176 456 L226 456 C226 400 232 340 250 310 Z',CL[1])
    g+=P(f'M{416+wd} 280 C464 300 476 400 464 456 L414 456 C414 400 408 340 390 310 Z',CL[1])
    g+=E(198-wd,466,24,22,SK,4)+E(442+wd,466,24,22,SK,4)
    # kepala + tudung + masker
    g+=P('M228 190 C228 110 412 110 412 190 C412 262 372 308 320 308 C268 308 228 262 228 190 Z',SK)
    if kind=='ketua':
        g+=P('M226 196 C220 100 420 100 414 196 L430 150 C440 70 200 70 210 150 Z','#2a1c14',4)
        g+=P('M232 150 L408 150 L412 176 L228 176 Z','#b02838',4)
        g+=P('M262 218 C284 206 308 210 316 222 L312 246 C290 250 270 244 262 218 Z','#241a1a',4)   # penutup mata
        g+=L('M236 192 L330 214',INK,4)
        g+=E(366,222,15,17,'#f6eee8',3)+E(368,224,9,11,'#c43a1a',0)+L('M338 200 L394 212',INK,8)
        g+=L('M372 190 L352 280',"#b0443c",6)+L('M384 200 L364 290',"#b0443c",5)  # bekas luka
        g+=P('M270 280 Q320 316 372 282 Q322 298 270 280 Z','#fff',3)+P('M318 288 l10 0 l-5 14 Z','#e5b933',2)
        g+=P('M230 226 L410 226 L404 306 C360 336 280 336 236 306 Z','#3a2630',4)    # janggut
        g+=L('M270 262 Q320 290 370 262',INK,4)
        # tanduk topi
        g+=P('M222 130 C190 100 184 60 206 40 C206 80 228 100 250 112 Z','#efe6d2',4)+P('M418 130 C450 100 456 60 434 40 C434 80 412 100 390 112 Z','#efe6d2',4)
    else:
        g+=P('M222 200 C214 90 426 90 418 200 L400 150 C380 120 260 120 240 150 Z',CL[1],4)
        g+=P('M236 240 C260 274 380 274 404 240 L398 300 C360 322 280 322 242 300 Z',CL[0],4)   # masker kain
        g+=L('M264 220 L296 228 M376 220 L344 228',INK,8)
        for x in (280,360):g+=E(x,232,12,12,'#fbefe0',3)+E(x,234,7,8,'#2a1608',0)
        g+=L('M262 206 L300 222',INK,8)+L('M378 206 L340 222',INK,8)
        if kind=='pemanah':g+=L('M262 258 L300 292',"#b0443c",5)
    # senjata
    if kind=='kapak':
        g+=R(450,160,18,320,'#6b4527',5,6)
        g+=P('M468 170 C560 150 600 200 580 270 C560 300 520 300 468 290 Z','#c8ced9')+L('M486 188 C540 180 568 210 556 262','#fff',4)
    elif kind=='pemanah':
        g+=L('M470 150 C540 260 540 400 470 520',"#6b4527",10)+L('M470 150 L470 520','#e8e0cc',3)
        g+=P('M500 230 L528 214 L524 250 Z','#d8d0c0',3)
        g+=P('M176 250 L226 236 L262 470 L212 484 Z','#6b4527')
        for x in (196,216):g+=L(f'M{x} 250 L{x+4} 208',INK,5)+P(f'M{x+4} 208 l-8 -16 l18 3 Z','#cc4040',3)
    else:
        g+=R(472,120,22,360,'#6b4527',5,6)
        g+=P('M494 110 L590 90 L598 260 L494 300 Z','#bfc7d6')+L('M520 130 L572 120','#fff',4)+L('M494 110 L494 300',INK,5)
        g+=P('M222 280 C190 270 170 300 180 330 L224 322 Z','#6a6a78',4)+P('M418 280 C450 270 470 300 460 330 L416 322 Z','#6a6a78',4)  # pelindung bahu
    g+='</g>'
    return wrap(b+g,640,640)

# ---------------- latar (1280x720) ----------------
def sky(id,c1,c2,h=720):return f'<linearGradient id="{id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
def house(x,y,w,h,roof,wall,lit=True,broken=False):
    b=P(f'M{x} {y} L{x} {y-h} L{x+w} {y-h} L{x+w} {y} Z',wall,4)
    b+=P(f'M{x-12} {y-h} L{x+w/2} {y-h-w*.5} L{x+w+12} {y-h} Z',roof,4)
    b+=R(x+w*.18,y-h*.62,w*.2,h*.26,'#ffd36b' if lit else '#1a1428',3,2)+R(x+w*.62,y-h*.62,w*.2,h*.26,'#ffd36b' if lit else '#1a1428',3,2)
    b+=R(x+w*.4,y-h*.4,w*.2,h*.4,'#3a2530',3,3)
    if broken:b+=P(f'M{x+w*.5} {y-h-w*.28} l{w*.18} {w*.2} l-{w*.1} {w*.08} l{w*.12} {w*.14} l-{w*.3} -{w*.1} Z','#1a1428',3)
    return b
def bg_ladang():
    b=f'<defs>{sky("s","#3a2a5c","#d98a5a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+='<circle cx="980" cy="330" r="70" fill="#ffb66a" opacity=".9"/><circle cx="980" cy="330" r="120" fill="#ffb66a" opacity=".15"/>'
    b+=P('M0 380 C200 330 360 360 520 340 C760 310 1000 360 1280 330 L1280 720 L0 720 Z','#4a3a52',0)
    b+=P('M0 430 C240 400 520 430 760 410 C1000 390 1160 420 1280 408 L1280 720 L0 720 Z','#5e4a3a',0)
    # petak ladang mati
    for i,(y,c) in enumerate(((470,'#6f5a3a'),(540,'#7c643c'),(620,'#8a6c40'))):
        b+=f'<path d="M0 {y} L1280 {y-14} L1280 {y+50} L0 {y+64} Z" fill="{c}"/>'
        for x in range(30+i*20,1280,44):
            b+=L(f'M{x} {y+20} l-6 -28 M{x} {y+20} l4 -34 M{x} {y+20} l12 -24','#3a2a1c',4)
    # pagar miring
    for x in range(120,1200,110):
        b+=R(x,430,14,80,'#4a3220',3,3,f'transform="rotate({(x%5)-2} {x} 510)"')
    b+=L('M110 456 L1190 440 M110 488 L1190 474','#4a3220',6)
    # orang-orangan sawah kecil di kejauhan
    b+=R(1010,380,8,100,'#4a3220',3,2)+R(980,396,70,8,'#4a3220',3,2)+P('M996 380 l40 0 l-8 -26 l-24 0 Z','#e3c45c',3)
    # gagak
    for x,y in ((250,210),(330,170),(420,230),(560,150)):
        b+=P(f'M{x} {y} q18 -22 36 0 q-18 -8 -36 0 Z','#17152a',2)
    b+=f'<rect width="1280" height="720" fill="#1a1030" opacity=".12"/>'
    return wrap(b,1280,720)
def bg_desarusak():
    b=f'<defs>{sky("s","#7d8fb8","#f0d7b0")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+=P('M0 360 C220 320 420 350 640 330 C880 310 1060 350 1280 322 L1280 720 L0 720 Z','#6a6a88',0)
    b+=P('M0 470 L1280 470 L1280 720 L0 720 Z','#8a7a5a',0)
    b+=P('M420 470 L860 470 L1100 720 L180 720 Z','#a8946a',0)
    b+=house(90,470,200,130,'#5a3a36','#8a7358',False,True)+house(330,452,170,110,'#5a3a36','#97805f',False,True)
    b+=house(760,452,180,120,'#6a4a3a','#8e7757',False)+house(990,474,210,140,'#5a3a36','#85705a',False,True)
    # gerobak patah, pagar roboh
    b+=R(560,520,110,36,'#6b4527',4,4)+E(580,566,22,22,'#4d321c',4)+L('M650 566 l26 -40','#4d321c',6)
    for x in (220,260,300):b+=R(x,520,12,60,'#6b4527',3,2,f'transform="rotate({(x%7)-3} {x} 580)"')
    # asap tipis
    for x,y,r in ((190,330,26),(205,290,34),(230,240,40),(1040,320,24),(1060,276,32)):
        b+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#d8d4e0" opacity=".45"/>'
    # tanaman kering di tepi
    for x in range(30,1280,90):b+=L(f'M{x} 640 l-8 -36 M{x} 640 l6 -42 M{x} 640 l16 -30','#4a3a20',5)
    return wrap(b,1280,720)
def bg_gerbangdesa():
    b=f'<defs>{sky("s","#2a1a3a","#e8793a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    b+='<circle cx="640" cy="360" r="190" fill="#ff9a4a" opacity=".22"/>'
    b+=P('M0 420 L1280 420 L1280 720 L0 720 Z','#4a3524',0)+P('M380 420 L900 420 L1120 720 L160 720 Z','#7a5a38',0)
    # pagar kayu kiri-kanan
    for x in list(range(0,360,48))+list(range(920,1280,48)):
        b+=P(f'M{x} 470 L{x} 390 L{x+18} 366 L{x+36} 390 L{x+36} 470 Z','#5a3a22',4)
    b+=R(0,420,360,14,'#4a2e1a',4,3)+R(920,420,360,14,'#4a2e1a',4,3)
    # gerbang kayu rusak
    b+=R(360,240,60,260,'#5a3a22',5,4)+R(860,240,60,260,'#5a3a22',5,4)+R(340,220,600,50,'#6b4527',5,6)
    b+=P('M420 270 L640 270 L640 470 L420 470 Z','#3d2616',4)+P('M860 270 L690 270 L700 470 L860 470 Z','#3d2616',4)
    b+=L('M450 290 L610 450 M610 290 L450 450','#2a190e',5)
    b+=P('M600 240 l30 -60 l30 60 Z','#a33b3b',4)
    # obor
    for x in (330,950):
        b+=R(x-6,330,12,90,'#4a2e1a',3,3)+P(f'M{x-22} 332 q22 -70 44 0 q-22 -18 -44 0 Z','#ffb12e',3)+P(f'M{x-12} 330 q12 -38 24 0 Z','#fff1a0',0)
    # siluet penjarah di jalan
    for x,y,s in ((520,600,1.2),(640,560,1),(760,610,1.3),(470,540,.8),(820,540,.8)):
        b+=f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="12" rx="34" ry="8" fill="#000" opacity=".3"/><path d="M-22 0 L-18 -70 L18 -70 L22 0 Z" fill="#17101f"/><circle cx="0" cy="-86" r="18" fill="#17101f"/><path d="M26 -90 L26 -20" stroke="#17101f" stroke-width="6"/><path d="M26 -96 l24 12 l-24 14 Z" fill="#17101f"/></g>'
    # percikan abu
    for i in range(40):
        b+=f'<circle cx="{(i*97)%1280}" cy="{120+(i*53)%380}" r="{2+i%3}" fill="#ffcf8a" opacity=".6"/>'
    return wrap(b,1280,720)
def bg_map2():
    b=f'<defs>{sky("s","#1c1a3e","#2e2858")}</defs><rect width="1280" height="720" fill="url(#s)"/>'
    for i in range(70):b+=f'<circle cx="{(i*173)%1280}" cy="{(i*89)%720}" r="{1+i%2}" fill="#8f86d8" opacity=".5"/>'
    # sungai
    b+='<path d="M0 560 C200 520 380 600 560 560 C760 520 900 600 1280 540" stroke="#3a62b8" stroke-width="40" fill="none" stroke-linecap="round" opacity=".85"/>'
    # petak ladang
    cols=['#4a5a3a','#5c6a3e','#6a5a38','#54623a']
    for i,(x,y,w,h) in enumerate(((380,120,170,110),(560,140,150,120),(220,420,170,100),(740,380,140,100),(900,120,160,110),(1060,300,150,110))):
        b+=f'<g transform="rotate({(i*7)%10-5} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{cols[i%4]}" stroke="#241a48" stroke-width="3" opacity=".9"/>'
        for k in range(1,6):b+=f'<line x1="{x+8}" y1="{y+k*h/6}" x2="{x+w-8}" y2="{y+k*h/6}" stroke="#2a2a1c" stroke-width="3" opacity=".5"/>'
        b+='</g>'
    # pohon
    for i in range(46):
        x=(i*211)%1280;y=(i*137)%700
        if 120<y<420 and 360<x<1200 and i%3: continue
        b+=E(x,y,16,20,'#2e6a4a',3)
    # gua (titik mulai, kiri bawah)
    b+=P('M50 560 L50 470 L130 410 L210 470 L210 560 Z','#5a5278',4)+P('M95 560 C95 520 165 520 165 560 Z','#120c24',3)
    # desa (kanan)
    for x,y,w,h in ((1000,520,70,50),(1090,500,80,60),(1000,430,60,44),(1110,420,70,50)):
        b+=P(f'M{x} {y} L{x} {y-h} L{x+w} {y-h} L{x+w} {y} Z','#8a6a52',3)+P(f'M{x-8} {y-h} L{x+w/2} {y-h-w*.5} L{x+w+8} {y-h} Z','#6a3a3a',3)
        b+=R(x+w*.4,y-h*.55,w*.2,h*.3,'#ffd36b',2,2)
    # asap
    for x,y,r in ((1050,380,10),(1062,352,14),(1080,318,18)):b+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#d0c8f0" opacity=".4"/>'
    # gunung kecil
    for x,y,s in ((600,40,1),(700,70,1.3),(300,60,1.1)):b+=P(f'M{x} {y+60*s} L{x+40*s} {y} L{x+80*s} {y+60*s} Z','#6a62a0',3)
    return wrap(b,1280,720)

def render(items):
    with sync_playwright() as p:
        br=p.chromium.launch();pg=br.new_page()
        for path,svg,w,h,trans in items:
            pg.set_viewport_size({'width':w,'height':h})
            pg.set_content(f'<html><body style="margin:0;background:transparent">{svg}</body></html>')
            png=pg.screenshot(omit_background=trans,clip={'x':0,'y':0,'width':w,'height':h})
            im=Image.open(io.BytesIO(png))
            os.makedirs(os.path.dirname(path),exist_ok=True)
            im.save(path,optimize=True);print(path,im.size,os.path.getsize(path)//1024,'KB')
        br.close()

if __name__=='__main__':
    what=sys.argv[1] if len(sys.argv)>1 else 'all'
    items=[]
    if what in('eira','all'):items.append((f'{OUT}/chars/eira.png',eira(False),800,1120,True))
    if what in('foes','all'):
        items+= [(f'{OUT}/chars/serigala.png',serigala(),640,640,True),(f'{OUT}/chars/gagak.png',gagak(),640,640,True),
                 (f'{OUT}/chars/sawah.png',sawah(),640,640,True),(f'{OUT}/chars/penjarah.png',bandit('kapak'),640,640,True),
                 (f'{OUT}/chars/pemanah.png',bandit('pemanah'),640,640,True),(f'{OUT}/chars/ketua.png',bandit('ketua'),640,640,True)]
    if what in('bg','all'):
        items+= [(f'{OUT}/bg_map2.png',bg_map2(),1280,720,False),(f'{OUT}/bg_ladang.png',bg_ladang(),1280,720,False),
                 (f'{OUT}/bg_desarusak.png',bg_desarusak(),1280,720,False),(f'{OUT}/bg_gerbangdesa.png',bg_gerbangdesa(),1280,720,False)]
    render(items)
