# Aset Chapter 5 (Benteng Terakhir): Komandan, 10 musuh (bos Ksatria Rahmat), latar cerita, latar battle/peta Wilayah 5.
# PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/gen_ch5.py [komandan|foes|bg|all]
# Musuh menghadap KIRI (ke arah MC) atau menghadap depan (humanoid). Gaya sama dengan gen_ch2/3/4 (SVG dirender lewat Chromium).
import sys, os, random, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_ch2 import P,E,L,R,wrap,shadow,sky,render,OUT,INK
from gen_ch4 import glow,ring,pillar,sigil,stars,dust,TEAL,TEALD,VIO,STN,STND,STNL,SAND,SANDD

GOLD='#e8c25a'; GOLDD='#a8842a'; WHT='#f4f0e6'; WHTD='#c9c2b0'; STEEL='#9aa6b8'; STEELD='#5c6678'; STEELL='#cfd8e6'
BANNER='#2e4a8a'; BANNERD='#1e3260'

def cracks(g=''):return g
def teal_line(d,w=4):return L(d,TEAL,w)

# ---------------- Komandan benteng (640x640, humanoid menghadap depan) ----------------
def komandan():
    SK='#d9a37e'; CAPE='#2e4a8a'; CAPED='#1e3260'
    b=shadow(640,640,602,185)
    b+=P('M232 270 C196 360 190 500 196 590 L444 590 C450 500 444 360 408 270 Z',CAPED)           # jubah belakang
    b+=P('M246 450 L310 450 L306 580 L240 580 Z','#3b3f4c')+P('M330 450 L394 450 L400 580 L334 580 Z','#3b3f4c')
    b+=P('M226 566 L312 566 L316 598 L222 598 Z','#1f2230')+P('M328 566 L414 566 L418 598 L324 598 Z','#1f2230')
    b+=P('M222 270 L418 270 L430 470 L210 470 Z',STEEL)                                            # zirah dada
    b+=P('M262 272 L378 272 L388 468 L252 468 Z',STEELL,4)
    b+=L('M320 276 L320 466',STEELD,4)+L('M262 340 L378 340 M258 400 L382 400',STEELD,4)
    b+=P('M300 300 L340 300 L346 340 L320 362 L294 340 Z',GOLD,3)+E(320,326,8,8,BANNER,2)         # lambang benteng
    b+=R(208,440,224,34,'#2a1c14',5,6)+R(300,446,40,22,GOLD,4,4)
    b+=P('M222 280 C176 300 164 400 176 456 L226 456 C226 400 232 340 250 310 Z',STEELD)
    b+=P('M418 280 C464 300 476 400 464 456 L414 456 C414 400 408 340 390 310 Z',STEELD)
    b+=E(198,466,24,22,SK,4)+E(442,466,24,22,SK,4)
    b+=P('M206 262 C190 240 214 214 250 226 L254 280 Z',STEELL)+P('M434 262 C450 240 426 214 390 226 L386 280 Z',STEELL)   # pelindung bahu
    # kepala (tanpa helm, rambut pendek beruban) + bekas luka + alis tebal
    b+=P('M228 190 C228 110 412 110 412 190 C412 262 372 308 320 308 C268 308 228 262 228 190 Z',SK)
    b+=P('M226 190 C214 96 426 96 414 190 C400 150 372 128 320 128 C268 128 240 150 226 190 Z','#8a8a92',4)
    b+=P('M236 240 C262 288 378 288 404 240 L398 280 C360 310 280 310 242 280 Z','#8a8a92',4)      # jenggot pendek
    for x in (278,362):b+=E(x,224,14,15,'#f6eee8',3)+E(x+2,226,8,9,'#2a4a8a',0)
    b+=L('M256 204 L300 216 M384 204 L340 216',INK,9)
    b+=L('M300 226 L340 226',INK,0)+L('M376 196 L352 262',"#b0443c",6)
    b+=L('M292 268 Q320 276 348 268',INK,5)
    # pedang di pinggang kiri
    b+=P('M178 430 L214 420 L232 520 L196 532 Z','#6b4527')+P('M184 520 L226 508 L230 540 L190 552 Z',GOLD,3)
    # panji kecil di bahu kanan
    b+=P('M470 210 L520 190 L526 330 L490 316 L476 330 Z',BANNER)+E(500,250,12,12,GOLD,3)
    return wrap(b,640,640)

# ---------------- musuh Benteng (640x640) ----------------
def pemecah():
    """Pemecah Gerbang: domba jantan batu raksasa bertanduk, menghadap kiri."""
    b=shadow(640,640,602,230)
    for x in (214,276,396,458):b+=P(f'M{x-22} 430 L{x+22} 430 L{x+18} 580 L{x-18} 580 Z',STND)+P(f'M{x-28} 570 L{x+28} 570 L{x+30} 598 L{x-30} 598 Z',STND)
    b+=E(360,370,170,110,STN)+E(360,338,150,70,STNL,0,'opacity=".5"')
    b+=teal_line('M300 300 L330 340 L316 380 M400 310 L420 350',4)+teal_line('M260 400 L290 430',3)
    b+=P('M170 330 C130 300 110 360 130 400 C150 440 210 440 230 400 Z',STN)                       # kepala
    b+=P('M170 330 C150 240 230 200 270 250 C250 250 226 280 214 310 Z',STNL,5)                   # tanduk atas
    b+=P('M176 336 C110 300 90 230 150 196 C130 240 160 280 190 302 Z',STNL,5)
    b+=E(142,372,14,12,TEAL,3)+P('M120 410 L170 416 L166 440 L122 436 Z',STND,4)+L('M130 424 L160 426',TEAL,3)
    b+=P('M500 340 C560 330 580 380 560 420 C540 380 520 360 500 360 Z',STND)                        # ekor
    b+=glow('pg',360,360,230,TEAL,.14)
    return wrap(b,640,640)

def perayap():
    """Perayap Tembok: kadal batu bergerigi, kaki membentang, ekor melingkar. Menghadap kiri."""
    b=shadow(640,640,602,200)
    b+=P('M440 420 C540 410 600 440 590 500 C580 540 520 540 500 500 C520 480 540 470 500 460 Z',STND)   # ekor
    b+=E(340,420,150,64,STN)+E(340,400,130,36,STNL,0,'opacity=".5"')
    for x,y,s in ((250,380,-1),(250,470,1),(430,380,-1),(430,470,1)):
        b+=P(f'M{x} {y} L{x-50} {y+s*60} L{x-80} {y+s*52} L{x-76} {y+s*82} L{x-30} {y+s*96}',STND,5)
        b+=L(f'M{x-80} {y+s*52} l-18 {s*6} M{x-76} {y+s*82} l-16 {s*12}',STND,5)
    b+=P('M210 400 C170 380 130 392 118 424 C112 452 150 462 196 450 Z',STN)                       # kepala
    b+=E(160,408,12,12,TEAL,3)+L('M126 442 L190 440',STND,4)+P('M130 446 l8 12 l8 -12 M154 446 l8 12 l8 -12',WHT,2)
    for i in range(7):b+=P(f'M{260+i*30} {362-abs(i-3)*3} l10 -22 l14 22 Z',STNL,3)                 # duri punggung
    b+=teal_line('M280 410 L320 430 L360 410 L400 430',3)+glow('pe',340,420,200,TEAL,.14)
    return wrap(b,640,640)

def penombak():
    """Penombak Batu: patung prajurit batu bertombak dan perisai."""
    b=shadow(640,640,602,170)
    b+=P('M246 450 L310 450 L306 580 L240 580 Z',STND)+P('M330 450 L394 450 L400 580 L334 580 Z',STND)
    b+=P('M226 566 L312 566 L316 598 L222 598 Z','#3a3a42')+P('M328 566 L414 566 L418 598 L324 598 Z','#3a3a42')
    b+=P('M226 270 L414 270 L424 470 L216 470 Z',STN)+P('M262 276 L378 276 L386 466 L254 466 Z',STNL,4)
    b+=teal_line('M320 290 L320 450 M280 340 L360 340',4)+R(212,440,216,30,STND,5,6)
    b+=P('M226 280 C180 300 170 400 180 456 L226 456 C226 400 232 340 250 310 Z',STND)
    b+=P('M414 280 C460 300 470 400 460 456 L414 456 C414 400 408 340 390 310 Z',STND)
    b+=P('M230 190 C230 110 410 110 410 190 L410 250 C390 290 250 290 230 250 Z',STN)                # helm
    b+=P('M270 200 L370 200 L366 236 L274 236 Z',STND,4)+E(298,218,9,7,TEAL,2)+E(342,218,9,7,TEAL,2)
    b+=P('M320 96 L336 130 L304 130 Z',STNL,4)
    b+=R(480,130,16,440,'#6b4527',5,6)+P('M488 56 L520 130 L456 130 Z',STEELL)                      # tombak
    b+=P('M130 330 C130 300 210 300 210 330 L210 410 C210 470 130 470 130 410 Z',STND)+ring(170,380,22,22,TEAL,3)   # perisai
    return wrap(b,640,640)

def elang():
    """Elang Batu: burung batu, sayap terbentang. Menghadap kiri."""
    b=shadow(640,640,602,160)
    b+=P('M330 330 C220 200 120 170 40 200 C100 250 150 280 210 300 C150 320 120 350 100 400 C190 390 260 380 330 400 Z',STND)   # sayap kiri
    b+=P('M330 330 C440 190 540 160 620 196 C560 250 510 280 450 300 C510 320 540 350 560 400 C470 390 400 380 330 400 Z',STND)
    for i in range(5):b+=L(f'M{330-i*46} {350-i*10} L{120+i*10} {260+i*30}',STNL,4)+L(f'M{330+i*46} {350-i*10} L{540-i*10} {260+i*30}',STNL,4)
    b+=E(330,430,70,110,STN)+E(330,440,44,70,STNL,0,'opacity=".5"')
    b+=P('M290 450 L270 560 L250 570 L286 580 L296 560 Z',STND)+P('M370 450 L390 560 L410 570 L374 580 L364 560 Z',STND)
    b+=E(330,330,52,48,STN)+P('M300 330 L236 360 L296 366 Z','#c9a04a',4)
    b+=E(312,318,10,10,TEAL,3)+E(350,318,10,10,TEAL,3)+P('M296 284 l-12 -26 l30 14 Z',STNL,3)
    b+=teal_line('M330 420 L330 500',3)+glow('el',330,420,220,TEAL,.13)
    return wrap(b,640,640)

def pelontar():
    """Pelontar Retak: golem pelontar, satu lengan besar memanggul bongkahan batu."""
    b=shadow(640,640,602,210)
    b+=P('M232 460 L320 460 L316 586 L224 586 Z',STND)+P('M340 460 L428 460 L436 586 L344 586 Z',STND)
    b+=P('M200 290 L440 290 L460 480 L180 480 Z',STN)+P('M250 296 L390 296 L404 474 L236 474 Z',STNL,4)
    b+=teal_line('M300 320 L330 380 L300 430 M350 330 L370 400',4)+R(180,452,280,36,STND,5,6)
    b+=E(320,236,80,66,STN)+P('M270 220 L370 220 L366 250 L274 250 Z',STND,4)+E(296,236,10,8,TEAL,2)+E(344,236,10,8,TEAL,2)
    b+=P('M204 296 C130 280 90 340 96 410 L170 410 C166 360 190 330 226 330 Z',STND)                 # lengan kiri
    b+=P('M436 296 C504 250 530 190 540 120 L600 130 C590 220 560 300 470 340 Z',STND)              # lengan melontar
    b+=E(570,92,64,56,STN)+L('M530 80 L580 70 L560 110',STND,4)+teal_line('M544 106 L590 90',3)    # batu
    b+=E(110,420,34,30,STNL,5)
    return wrap(b,640,640)

def anjingbatu():
    """Anjing Pecahan: anjing batu retak, menghadap kiri."""
    b=shadow(640,640,602,200)
    for x in (250,300,420,470):b+=P(f'M{x-18} 440 L{x+18} 440 L{x+14} 580 L{x-16} 580 Z',STND)+P(f'M{x-24} 572 L{x+22} 572 L{x+26} 598 L{x-28} 598 Z',STND)
    b+=E(360,400,150,80,STN)+E(360,380,130,40,STNL,0,'opacity=".5"')
    b+=P('M490 380 C550 340 600 360 610 410 C570 390 540 400 500 420 Z',STND)                       # ekor
    b+=P('M236 380 C200 330 180 330 150 360 L120 392 C112 420 140 440 180 440 L236 436 Z',STN)     # kepala
    b+=P('M168 340 L158 290 L202 330 Z',STND,4)+P('M206 332 L212 284 L238 340 Z',STND,4)           # telinga
    b+=E(176,372,10,10,TEAL,3)+P('M124 410 L170 418 L168 436 L126 430 Z',STND,4)+P('M138 434 l6 12 l6 -12 M158 436 l6 12 l6 -12',WHT,2)
    b+=P('M236 360 L260 350 L270 410 L240 420 Z',STND,4)+R(236,384,40,12,TEAL,2,4)
    b+=teal_line('M300 360 L330 400 L310 430 M400 350 L420 390',4)+glow('an',360,400,220,TEAL,.13)
    return wrap(b,640,640)

def apiroh():
    """Api Penjaga: roh api teal dalam helm ksatria kosong."""
    b=shadow(640,640,602,150)
    b+=glow('ap',320,330,260,TEAL,.28)
    b+=P('M320 560 C230 560 190 480 220 400 C240 340 210 300 250 240 C260 290 290 280 300 220 C320 260 340 290 360 250 C380 290 400 330 420 400 C450 480 410 560 320 560 Z','#2fb8a0')
    b+=P('M320 540 C260 540 236 490 254 430 C270 390 262 360 290 320 C300 350 320 340 330 310 C360 350 370 400 384 440 C400 490 380 540 320 540 Z','#9ff6e4',4)
    b+=P('M232 200 C232 110 408 110 408 200 L408 270 C390 300 250 300 232 270 Z',STEEL)                # helm
    b+=P('M262 210 L378 210 L372 250 L268 250 Z','#0c1c2a',4)+E(298,230,11,8,TEAL,2)+E(342,230,11,8,TEAL,2)
    b+=P('M320 84 C300 60 340 40 320 20 C360 50 350 70 320 84 Z','#9ff6e4',3)
    b+=P('M170 330 C130 300 140 250 170 240 C176 270 196 290 210 296 Z','#2fb8a0')+P('M470 330 C510 300 500 250 470 240 C464 270 444 290 430 296 Z','#2fb8a0')
    for x,y in ((190,420),(450,400),(210,300),(430,290)):b+=E(x,y,6,6,'#d8fff6',0,'opacity=".8"')
    return wrap(b,640,640)

def boneka():
    """Boneka Benang: boneka kayu setinggi manusia, digerakkan benang cahaya dari atas."""
    b=shadow(640,640,602,160)
    for x in (240,290,320,350,400,200,440):b+=L(f'M{x} 0 L{x+(x-320)//6} 220',GOLD,3)
    b+=glow('bn',320,300,230,GOLD,.14)
    WD='#b8814a'; WDD='#7a4f28'; WDL='#d9a86a'
    b+=P('M258 440 L310 440 L304 580 L252 580 Z',WD)+P('M330 440 L382 440 L388 580 L336 580 Z',WD)
    b+=E(282,442,24,16,WDD,4)+E(358,442,24,16,WDD,4)+P('M236 574 L308 574 L312 600 L232 600 Z',WDD)+P('M332 574 L404 574 L408 600 L328 600 Z',WDD)
    b+=P('M236 280 L404 280 L392 450 L248 450 Z',WD)+P('M268 290 L372 290 L366 440 L274 440 Z',WDL,4)
    b+=P('M300 320 L340 320 L346 360 L320 382 L294 360 Z',GOLD,3)+E(320,344,7,7,WHT,2)
    b+=P('M236 290 L180 380 L196 420 L240 360 Z',WD)+E(190,418,20,20,WDL,4)                        # lengan kiri terangkat
    b+=P('M404 290 L470 330 L474 380 L420 350 Z',WD)+E(472,388,20,20,WDL,4)
    b+=E(214,360,15,15,WDD,4)+E(440,326,15,15,WDD,4)
    b+=E(320,206,76,78,WD)+P('M262 198 C262 140 378 140 378 198 Z',WDD,4)
    b+=E(294,214,16,18,WHT,3)+E(346,214,16,18,WHT,3)+E(294,216,8,10,GOLD,0)+E(346,216,8,10,GOLD,0)
    b+=L('M290 258 L350 258',INK,5)+L('M300 250 L300 266 M320 250 L320 266 M340 250 L340 266',INK,4)
    b+=E(320,296,14,12,WDD,4)
    return wrap(b,640,640)

def pengikut():
    """Pengikut Ordo: pendeta bertudung putih-emas membawa gada bercahaya."""
    b=shadow(640,640,602,180)
    b+=P('M222 280 C186 400 172 520 168 600 L472 600 C468 520 454 400 418 280 Z',WHT)
    b+=P('M262 290 L378 290 L392 600 L248 600 Z',WHTD,4)+L('M320 290 L320 600',GOLDD,4)
    b+=P('M168 560 L472 560 L476 600 L164 600 Z',GOLD,4)
    b+=P('M232 270 L408 270 L420 330 L220 330 Z',GOLD,4)
    b+=ring(320,420,26,26,GOLDD,5)+L('M320 392 L320 448 M292 420 L348 420',GOLDD,4)
    b+=P('M226 284 C176 320 170 420 186 480 L232 474 C226 420 236 350 256 320 Z',WHT)
    b+=P('M414 284 C464 320 470 420 454 480 L408 474 C414 420 404 350 384 320 Z',WHT)
    b+=E(208,486,22,20,'#e8b894',4)+E(432,486,22,20,'#e8b894',4)
    b+=P('M232 200 C232 100 408 100 408 200 C408 280 370 310 320 310 C270 310 232 280 232 200 Z',WHT)   # tudung
    b+=P('M266 190 C266 150 374 150 374 190 C374 250 350 270 320 270 C290 270 266 250 266 190 Z','#241a48',4)
    b+=E(298,212,8,8,GOLD,0)+E(342,212,8,8,GOLD,0)
    b+=P('M320 100 L336 128 L304 128 Z',GOLD,3)
    b+=R(480,150,16,380,'#6b4527',5,6)+E(488,126,38,38,GOLD)+E(488,126,18,18,WHT,3)+glow('pk',488,126,80,GOLD,.5)   # gada
    return wrap(b,640,640)

# Ksatria Rahmat: dipecah jadi lapisan agar lengan dan pedang bisa bergerak (limbs.js, fungsi knight).
# Titik putar (px pada kanvas 640): bahu kiri (204,300), siku kiri (150,402), pergelangan kiri (112,520); bahu kanan (436,300), siku kanan (490,402).
KS_L=((204,300),(150,402),(112,520)); KS_R=((436,300),(490,402),(528,486))
def _seg(p,q,w,fill=STEELL):
    return L(f'M{p[0]} {p[1]} L{q[0]} {q[1]}',INK,w+10)+L(f'M{p[0]} {p[1]} L{q[0]} {q[1]}',fill,w)
def ks_body():
    b=glow('kr',320,320,300,GOLD,.22)+shadow(640,640,604,200)
    for x in (230,270,320,370,410):b+=L(f'M{x} 0 L{x+(x-320)//4} 120',GOLD,2)
    b+=P('M214 250 C160 380 150 520 150 598 L490 598 C490 520 480 380 426 250 Z',WHT)
    b+=P('M260 270 L380 270 L396 598 L244 598 Z',WHTD,4)
    b+=P('M246 452 L312 452 L308 582 L242 582 Z',STEELL)+P('M328 452 L394 452 L400 582 L334 582 Z',STEELL)
    b+=P('M226 570 L314 570 L318 600 L222 600 Z',GOLD)+P('M326 570 L416 570 L420 600 L322 600 Z',GOLD)
    b+=P('M220 264 L420 264 L430 466 L210 466 Z',STEELL)+P('M262 270 L378 270 L388 462 L252 462 Z',WHT,4)
    b+=P('M300 296 L340 296 L350 340 L320 372 L290 340 Z',GOLD,3)+L('M320 300 L320 366 M298 330 L342 330',GOLDD,3)
    b+=R(206,436,228,34,GOLDD,5,6)+R(298,442,44,22,GOLD,4,4)
    b+=P('M236 190 C236 96 404 96 404 190 L404 262 C390 306 250 306 236 262 Z',STEELL)
    b+=P('M262 196 L378 196 L372 232 L268 232 Z','#241a48',4)+L('M268 214 L372 214',GOLD,6)
    b+=L('M320 100 L320 196 M268 250 L372 250',GOLD,4)
    b+=P('M320 40 C296 70 296 90 320 110 C344 90 344 70 320 40 Z',GOLD,4)+P('M246 130 L226 70 L270 108 Z',WHT,3)+P('M394 130 L414 70 L370 108 Z',WHT,3)
    return b
def ks_up(side):
    S,E_=(KS_L if side=='L' else KS_R)[:2]
    b=_seg(S,E_,44)+E(E_[0],E_[1],27,27,GOLD,4)
    sd=-1 if side=='L' else 1
    b+=P(f'M{S[0]-sd*52} {S[1]+4} C{S[0]-sd*58} {S[1]-52} {S[0]+sd*30} {S[1]-56} {S[0]+sd*40} {S[1]-6} L{S[0]+sd*30} {S[1]+30} L{S[0]-sd*44} {S[1]+34} Z',GOLD,5)
    return b
def ks_fore(side):
    E_,H=(KS_L[1:] if side=='L' else KS_R[1:])[0],(KS_L[2] if side=='L' else KS_R[2])
    return _seg(E_,H,38)+E(E_[0],E_[1],20,20,GOLDD,3)
def ks_sword():
    hx,hy=KS_L[2]
    b=glow('sw',hx,300,150,GOLD,.45)
    b+=P(f'M{hx-22} 130 L{hx+22} 130 L{hx+26} 470 L{hx-26} 470 Z',STEELL)+L(f'M{hx} 142 L{hx} 460','#fff',3)+P(f'M{hx} 76 L{hx+22} 130 L{hx-22} 130 Z',STEELL)
    b+=P(f'M{hx-52} 468 L{hx+52} 468 L{hx+52} 494 L{hx-52} 494 Z',GOLD,4)+R(hx-11,494,22,74,GOLDD,4,5)+E(hx,578,16,12,GOLD,3)
    b+=E(hx,hy,28,26,GOLD,4)+R(hx-22,hy-14,44,14,GOLDD,3,3)
    return b
def ks_hand_r():
    H=KS_R[2];return E(H[0],H[1],26,24,GOLD,4)
def ksatria_parts():
    return {'ksatria_body':ks_body(),'ksatria_upL':ks_up('L'),'ksatria_foreL':ks_fore('L'),'ksatria_sword':ks_sword(),'ksatria_upR':ks_up('R'),'ksatria_foreR':ks_fore('R')+ks_hand_r()}
def ksatria():
    """Ksatria Rahmat (bos), pose diam: gabungan semua lapisan."""
    P_=ksatria_parts()
    return wrap(P_['ksatria_body']+P_['ksatria_upR']+P_['ksatria_foreR']+P_['ksatria_upL']+P_['ksatria_foreL']+P_['ksatria_sword'],640,640)

# ---------------- latar (1280x720) ----------------
def battlement(x,y,w,c='#6a6a7a',n=6):
    s=''
    for i in range(n):s+=R(x+i*w/n,y,w/n*.62,30,c,0,2)
    return s
def banner(x,y,h=120,c=BANNER):
    return P(f'M{x} {y} L{x+46} {y} L{x+46} {y+h} L{x+23} {y+h-24} L{x} {y+h} Z',c,3)+E(x+23,y+40,9,9,GOLD,2)

def bg_benteng():
    """Latar layar peta dan battle Wilayah 5: benteng batu di senja berasap, panji biru robek, kobaran jauh."""
    r=random.Random(51)
    b=f'<defs>{sky("s","#1a1a3a","#d88a6a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,40,200)
    b+='<circle cx="980" cy="190" r="46" fill="#ffe0b8" opacity=".85"/>'
    b+=P('M0 470 C220 420 420 480 640 440 C860 400 1060 470 1280 430 L1280 720 L0 720 Z','#3a3550',0)
    for i,(x,w,h) in enumerate(((90,160,230),(430,200,280),(840,180,250),(1100,200,300))):
        b+=R(x,470-h,w,h+40,'#5a5a72',5,2)+battlement(x-6,470-h-24,w+12)+R(x+w/2-18,470-h*.55,36,70,'#1a1a30',3,16)
        if i%2==0:b+=banner(x+w-60,470-h+20)
    b+=R(0,470,1280,250,'#4a4a60',0)
    for y in range(500,720,36):b+=L(f'M0 {y} L1280 {y}','#3a3a50',2)
    b+=P('M0 640 C300 620 700 650 1280 625 L1280 720 L0 720 Z','#26263c',0)
    for x in (180,700,1060):b+=f'<path d="M{x} 470 C{x-20} 400 {x+30} 360 {x} 300 C{x+40} 360 {x+50} 410 {x+20} 470 Z" fill="#ff8a3a" opacity=".5"/>'
    b+=f'<rect width="1280" height="140" fill="#0b0a1e" opacity=".3"/>'
    return wrap(b,1280,720)

def bg_btgerbang():
    """Gerbang Benteng: gerbang kayu besar retak, batu berjatuhan, bayangan monster di luar."""
    r=random.Random(52)
    b=f'<defs>{sky("s","#2a1e40","#d8806a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,30,160)
    b+=P('M0 470 C300 430 640 470 1280 440 L1280 720 L0 720 Z','#4a3a50',0)
    b+=R(0,150,330,420,'#66668a',5,2)+R(950,150,330,420,'#66668a',5,2)+battlement(-10,120,350)+battlement(940,120,350)
    b+=P('M330 230 C330 60 950 60 950 230 L950 570 L330 570 Z','#2a2036',5)
    b+=P('M370 250 C370 110 910 110 910 250 L910 570 L370 570 Z','#7a5a3a',5)
    for x in (480,640,800):b+=L(f'M{x} 120 L{x} 570','#4a3220',6)
    b+=L('M370 330 L910 330 M370 460 L910 460','#4a3220',8)+P('M610 330 L670 330 L700 470 L580 470 Z','#2a1c14',0,'opacity=".6"')
    b+=P('M450 330 L520 360 L480 470 L440 440 Z','#1a1020',0,'opacity=".8"')
    b+=banner(130,200)+banner(1100,200)
    b+=P('M0 600 C300 580 700 620 1280 590 L1280 720 L0 720 Z','#3a2c3c',0)
    for x,y in ((420,590),(700,610),(920,598)):b+=E(x,y,30,16,'#6a6a80',4)
    b+=dust(r,40,200,640,'#d8c8a0')
    return wrap(b,1280,720)

def bg_bttembok():
    """Tembok Utara: jalan tembok benteng, parapet, malam berbintang, panah menancap."""
    r=random.Random(53)
    b=f'<defs>{sky("s","#0e1230","#5a4a70")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,70,320)
    b+='<circle cx="220" cy="150" r="52" fill="#f0e8d0" opacity=".9"/>'
    b+=P('M0 380 C300 340 640 390 1280 350 L1280 720 L0 720 Z','#2a2a44',0)
    b+=R(0,420,1280,60,'#5a5a76',5,2)+battlement(0,390,1280,'#5a5a76',16)
    b+=R(0,480,1280,240,'#44445e',0)
    for y in range(500,720,40):b+=L(f'M0 {y} L1280 {y}','#34344e',3)
    for x in range(0,1280,160):b+=L(f'M{x} 480 L{x} 720','#34344e',3)
    for x,y in ((300,420),(760,430),(1010,414)):b+=L(f'M{x} {y} L{x-26} {y-70}','#6b4527',6)+P(f'M{x-26} {y-70} l-8 -4 l2 14 Z','#cc4040',2)
    b+=banner(540,250,150)
    b+=glow('tb',640,360,300,TEAL,.1)
    return wrap(b,1280,720)

def bg_btbarak():
    """Atap Barak: atap genting barak prajurit, cerobong, asap, langit merah."""
    r=random.Random(54)
    b=f'<defs>{sky("s","#2a1a38","#e0805a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,24,160)
    for x,w,h in ((60,300,170),(420,340,220),(840,360,190)):
        b+=P(f'M{x} 560 L{x+w/2} {560-h} L{x+w} 560 Z','#7a3a3a',5)+R(x+20,560,w-40,160,'#6a5a6a',5,2)
        for i in range(5):b+=L(f'M{x+w/2-i*12} {560-h+i*28} L{x+w/2+i*12-30} {560-h+i*28}','#4a2428',3)
    b+=R(520,330,44,110,'#5a4a5a',4,2)
    for i in range(4):b+=E(542+i*10,300-i*46,20+i*8,16+i*5,'#8a7a8a',0,'opacity=".45"')
    b+=P('M0 640 C300 620 700 650 1280 630 L1280 720 L0 720 Z','#241a30',0)
    b+=glow('ba',300,520,200,'#ff8a3a',.3)
    return wrap(b,1280,720)

def bg_btkomando():
    """Ruang Komando: ruang kayu, meja peta lebar, panji, jendela berlubang."""
    r=random.Random(55)
    b='<rect width="1280" height="720" fill="#2a2030"/>'
    b+=R(0,0,1280,430,'#3a2c3a',0)
    for x in range(0,1280,120):b+=L(f'M{x} 0 L{x} 430','#2e2230',4)
    b+=R(120,60,200,230,'#12182a',6,6)+P('M120 290 L320 290 L320 60 Z',"#1a2240",0,'opacity=".3"')+glow('bk',220,170,160,'#ffb060',.18)
    b+=banner(560,70,260)+banner(1000,70,260)
    b+=R(0,430,1280,290,'#4a3a3c',0)
    for y in range(450,720,48):b+=L(f'M0 {y} L1280 {y}','#3a2c2e',3)
    b+=R(250,440,780,60,'#6b4a2e',5,6)+P('M280 440 L1000 440 L1040 330 L240 330 Z','#d8c48a',5)       # meja peta
    b+=L('M320 360 C420 340 480 400 580 370 S760 340 940 380','#8a7a4a',3)+E(520,380,10,10,'#cc4040',2)+E(760,360,10,10,'#2e4a8a',2)+E(900,390,10,10,'#cc4040',2)
    b+=R(280,500,34,200,'#5a3a22',5,4)+R(966,500,34,200,'#5a3a22',5,4)
    b+=glow('kd',640,380,320,'#ffb060',.16)
    return wrap(b,1280,720)

def bg_bthalaman():
    """Halaman Latihan: halaman batu benteng, boneka latihan, rak senjata, bayangan menara."""
    r=random.Random(56)
    b=f'<defs>{sky("s","#2a2848","#c88a7a")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,24,160)
    b+=R(0,200,260,340,'#5a5a76',5,2)+battlement(-6,170,272)+R(1020,160,260,380,'#5a5a76',5,2)+battlement(1014,130,272)
    b+=banner(100,230)+banner(1120,200)
    b+=P('M0 520 C300 500 700 540 1280 510 L1280 720 L0 720 Z','#6a5a58',0)
    for x in range(0,1280,128):b+=L(f'M{x} 520 L{x-30} 720','#524440',3)
    for x in (380,560,740,900):
        b+=R(x-8,440,16,120,'#6b4527',4,3)+R(x-50,460,100,14,'#6b4527',4,3)+E(x,420,30,34,'#c9a56a',4)+P(f'M{x-30} 430 L{x+30} 410',INK,0)
    b+=R(250,420,16,160,'#6b4527',4,3)+R(220,430,76,12,'#6b4527',4,3)+L('M230 460 L300 460 M236 500 L292 500',STEEL,6)
    b+=P('M0 640 C300 620 700 650 1280 630 L1280 720 L0 720 Z','#3a2c30',0)
    b+=dust(r,30,300,640,'#d8c8a0')
    return wrap(b,1280,720)

def bg_btlapangan():
    """Lapangan Benteng (bos): lapangan luas dikelilingi tembok, cahaya putih-emas dari langit, benang cahaya turun."""
    r=random.Random(57)
    b=f'<defs>{sky("s","#2a2a50","#f0d8a0")}</defs><rect width="1280" height="720" fill="url(#s)"/>'+stars(r,36,200)
    b+=glow('lp',640,120,520,'#fff2c0',.55)
    for x in (260,400,540,640,740,880,1020):b+=f'<line x1="{x}" y1="0" x2="{x+(x-640)//5}" y2="420" stroke="{GOLD}" stroke-width="3" opacity=".55"/>'
    b+=R(0,300,200,320,'#5a5a76',5,2)+R(1080,300,200,320,'#5a5a76',5,2)+battlement(-6,270,212)+battlement(1074,270,212)
    b+=banner(80,330)+banner(1150,330)
    b+=P('M0 520 C300 500 700 540 1280 510 L1280 720 L0 720 Z','#5a5a6c',0)
    for x in range(0,1280,128):b+=L(f'M{x} 520 L{x-40} 720','#44445a',3)
    b+=ring(640,600,300,60,GOLD,4,.6)+ring(640,600,200,40,GOLD,3,.5)
    b+=P('M0 650 C300 630 700 660 1280 640 L1280 720 L0 720 Z','#2e2e44',0)
    return wrap(b,1280,720)

NODES=[(8,66),(17,34),(26,68),(35,36),(44,66),(53,32),(62,68),(71,34),(80,66),(91,40)]
MW,MH=1600,500
def bg_map5():
    PX=[(x*MW/100,y*MH/100) for x,y in NODES]
    r=random.Random(10)
    b=f'<defs>{sky("ms","#2a2a44","#a86a5a",MH)}</defs><rect width="{MW}" height="{MH}" fill="url(#ms)"/>'
    b+=P(f'M0 {MH*.45} C300 {MH*.35} 600 {MH*.52} 900 {MH*.44} S1400 {MH*.36} {MW} {MH*.46} L{MW} {MH} L0 {MH} Z','#4a4658',0)
    # tembok benteng panjang di latar
    b+=R(0,MH*.36,MW,50,'#6a6a84',4,2)+battlement(0,MH*.36-22,MW,'#6a6a84',44)
    for x in (140,520,900,1280):b+=R(x,MH*.2,70,MH*.2,'#7a7a94',4,2)+battlement(x-4,MH*.2-22,78,'#7a7a94',4)+banner(x+12,MH*.1,70)
    b+=f'<path d="M0 {MH*.66} C300 {MH*.74} 600 {MH*.54} 900 {MH*.66} S1400 {MH*.72} {MW} {MH*.64}" stroke="#d8b878" stroke-width="12" fill="none" opacity=".45"/>'
    for i in range(40):
        x,y=r.uniform(0,MW),r.uniform(MH*.55,MH*.97)
        if any(abs(x-px)<80 and abs(y-py)<70 for px,py in PX):continue
        s=r.uniform(.5,1);b+=R(x,y,22*s,16*s,'#6a6a7a',3,2)
    lm=[lambda x,y:R(x-40,y-34,80,68,'#7a5a3a',3,4)+L(f'M{x} {y-34} L{x} {y+34}','#4a3220',3)+P(f'M{x-46} {y-34} L{x+46} {y-34} L{x} {y-64} Z','#6a6a84',3),   # gerbang
        lambda x,y:R(x-60,y-14,120,28,'#6a6a84',3,3)+battlement(x-60,y-30,120,'#6a6a84',5),                                                       # tembok
        lambda x,y:R(x-18,y-50,36,90,'#7a7a94',3,3)+battlement(x-22,y-70,44,'#7a7a94',3)+P(f'M{x-6} {y-50} l26 -26',STEEL,3),                      # menara
        lambda x,y:P(f'M{x-48} {y+20} L{x} {y-30} L{x+48} {y+20} Z','#7a3a3a',3)+R(x-38,y+20,76,26,'#6a5a6a',3,2),                                 # barak
        lambda x,y:R(x-50,y-24,100,48,'#7a6a5a',3,4)+E(x-20,y,10,12,'#c9a56a',2)+E(x+20,y,10,12,'#c9a56a',2),                                      # halaman
        lambda x,y:R(x-34,y-14,68,34,'#5a5a6c',3,4)+L(f'M{x-28} {y-14} L{x-14} {y-30} M{x+4} {y-14} L{x+18} {y-30}',STEEL,3),                    # gudang senjata
        lambda x,y:R(x-40,y-30,80,60,'#5a3a3c',3,4)+R(x-28,y-18,56,34,'#d8c48a',2,2)+E(x,y,6,6,'#cc4040',2),                                      # ruang komando
        lambda x,y:R(x-30,y-34,60,68,'#6a5a3a',3,4)+L(f'M{x-18} {y-20} L{x+18} {y+20} M{x+18} {y-20} L{x-18} {y+20}',GOLD,3),                    # ruang catatan
        lambda x,y:R(x-34,y-30,68,60,'#7a7a94',3,4)+E(x,y,14,14,GOLD,3)+glow('mg',x,y,80,GOLD,.4),                                                # gerbang selatan
        lambda x,y:E(x,y+10,60,22,'#d8d4c0',3)+P(f'M{x-8} {y-40} L{x+8} {y-40} L{x+10} {y+10} L{x-10} {y+10} Z',STEELL,3)+glow('ml',x,y,110,GOLD,.5)]  # lapangan
    for i,(x,y) in enumerate(PX):b+=lm[i](x,y-34 if y>MH*.5 else y+40)
    return wrap(b,MW,MH)

FOES5=(('pemecah',pemecah),('perayap',perayap),('penombak',penombak),('elang',elang),('pelontar',pelontar),
       ('anjingbatu',anjingbatu),('apiroh',apiroh),('boneka',boneka),('pengikut',pengikut),('ksatria',ksatria))
BGS5=(('benteng',bg_benteng),('btgerbang',bg_btgerbang),('bttembok',bg_bttembok),('btbarak',bg_btbarak),
      ('btkomando',bg_btkomando),('bthalaman',bg_bthalaman),('btlapangan',bg_btlapangan))
if __name__=='__main__':
    what=sys.argv[1] if len(sys.argv)>1 else 'all';it=[]
    C=f'{OUT}/chars'
    if what in('komandan','all'):it.append((f'{C}/komandan.png',komandan(),640,640,True))
    if what in('foes','all'):it+=[(f'{C}/{k}.png',f(),640,640,True) for k,f in FOES5]
    if what in('ksatria','foes','all'):it+=[(f'{C}/{k}.png',wrap(v,640,640),640,640,True) for k,v in ksatria_parts().items()]
    if what in('bg','all'):
        it+=[(f'{OUT}/bg_{k}.png',f(),1280,720,False) for k,f in BGS5]
        it.append((f'{OUT}/bg_map5.png',bg_map5(),MW,MH,False))
    render(it)
