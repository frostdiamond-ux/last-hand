# Pembuat sprite baru: rajaiblis, gurusihir, pengawal + tambalan wajah + prop target/panah.
# python3 gen_new_chars.py  (butuh rsvg-convert, Pillow, numpy)
import subprocess, json, os, io
import numpy as np
from PIL import Image
OUT=os.path.dirname(os.path.abspath(__file__))
INK='#241a48'
W,H=800,1120
def rsvg(svg,w=W,h=H):
    p=subprocess.run(['rsvg-convert','-w',str(w),'-h',str(h)],input=svg.encode(),capture_output=True)
    if p.returncode:raise Exception(p.stderr.decode())
    return Image.open(io.BytesIO(p.stdout)).convert('RGBA')
def wrap(b,vb=f'0 0 {W} {H}'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><defs><filter id="bl"><feGaussianBlur stdDeviation="14"/></filter><filter id="bs"><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="au" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8a3cf0" stop-opacity=".45"/><stop offset="1" stop-color="#8a3cf0" stop-opacity="0"/></radialGradient></defs>{b}</svg>'
def P(d,f,sw=5,extra=''):return f'<path d="{d}" fill="{f}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def E(cx,cy,rx,ry,f,sw=5,extra=''):return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{INK}" stroke-width="{sw}" {extra}/>'
def L(d,c=INK,sw=5):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
def star(cx,cy,r,f,rot=0):
    import math
    pts=[]
    for i in range(16):
        a=math.pi/8*i+rot;rr=r if i%2==0 else r*.45
        pts.append(f'{cx+rr*math.sin(a):.1f},{cy-rr*math.cos(a):.1f}')
    return f'<polygon points="{" ".join(pts)}" fill="{f}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
SHADOW='<ellipse cx="400" cy="1088" rx="200" ry="22" fill="#000" opacity=".32"/>'
XS=(360,440)

# ---------- wajah ----------
def human_eyes(e,iris,lash=INK):
    o=''
    for k,x in enumerate(XS):
        s=-1 if k==0 else 1
        if e=='blink':o+=L(f'M{x-20} 214 Q{x} 224 {x+20} 214',lash,5)
        elif e=='hurt':
            o+=L(f'M{x-18} 200 L{x+14*s*-1} 212 L{x-18} 224' if k==0 else f'M{x+18} 200 L{x-14} 212 L{x+18} 224',lash,6)
        elif e=='happy':o+=L(f'M{x-20} 216 Q{x} 196 {x+20} 216',lash,6)
        else:
            ry={'guard':11,'atk':16,'cast':9}.get(e,20)
            o+=E(x,212,20,ry,'#f6eee8',4)
            o+=f'<ellipse cx="{x}" cy="{212+(2 if e!="cast" else 0)}" rx="12" ry="{min(ry-1,14)}" fill="{iris}"/><ellipse cx="{x}" cy="{213}" rx="6" ry="{min(ry-3,8)}" fill="#120a1c"/>'
            if ry>10:o+=f'<circle cx="{x-s*4+0}" cy="{206}" r="4" fill="#fff"/>'
            o+=L(f'M{x-22} 210 Q{x} {212-ry-4} {x+22} 210',lash,5)
            if e=='cast':o+=f'<path d="M{x-21} 205 Q{x} 196 {x+21} 205 L{x+21} 211 Q{x} 202 {x-21} 211Z" fill="#c9a285"/>'
    return o
def human_brows(e,c):
    y={'blink':186,'happy':182,'hurt':180,'guard':190,'atk':184,'cast':188}.get(e,186)
    if e in('atk','guard'):return L(f'M326 {y-8} L384 {y+8}',c,8)+L(f'M474 {y-8} L416 {y+8}',c,8)
    if e=='hurt':return L(f'M328 {y+8} Q356 {y-8} 386 {y+4}',c,7)+L(f'M472 {y+8} Q444 {y-8} 414 {y+4}',c,7)
    return L(f'M328 {y} Q356 {y-10} 386 {y}',c,7)+L(f'M472 {y} Q444 {y-10} 414 {y}',c,7)
def human_mouth(e,lip='#a85a4a'):
    if e=='talk':return E(400,266,13,10,'#6a2a34',4)
    if e=='atk':return f'<path d="M376 258 Q400 296 424 258Z" fill="#6a2a34" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><path d="M386 262 H414" stroke="#fff" stroke-width="5"/>'
    if e=='hurt':return L('M382 270 Q391 260 400 270 Q409 260 418 270',lip,5)
    if e=='guard':return L('M384 268 H416',lip,6)
    if e=='cast':return E(400,268,6,5,'#6a2a34',3)
    if e=='happy':return f'<path d="M378 258 Q400 288 422 258Z" fill="#8a3040" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
    return L('M384 266 Q400 273 416 266',lip,5)
def blush(e):
    return '<ellipse cx="338" cy="244" rx="16" ry="9" fill="#e07a7a" opacity=".3"/><ellipse cx="462" cy="244" rx="16" ry="9" fill="#e07a7a" opacity=".3"/>'+('<path d="M470 150 q-8 18 0 24 q8 -6 0 -24z" fill="#8fd8ff" stroke="#2a5a8a" stroke-width="3"/>' if e=='hurt' else '')

def demon_eyes(e):
    o=''
    for k,x in enumerate(XS):
        s=-1 if k==0 else 1
        glow=f'<ellipse cx="{x}" cy="212" rx="34" ry="24" fill="#ff2a48" opacity="{.55 if e in("cast","atk") else .28}" filter="url(#bs)"/>'
        if e=='blink':o+=L(f'M{x-22} 214 Q{x} 222 {x+22} 214','#ff4a60',6)
        elif e=='hurt':o+=L(f'M{x-18} 200 L{x-s*-1*14} 212 L{x-18} 224' if k==0 else f'M{x+18} 200 L{x-14} 212 L{x+18} 224','#ff4a60',7)
        elif e=='happy':o+=L(f'M{x-22} 218 Q{x} 196 {x+22} 218','#ff4a60',7)
        else:
            ry={'guard':9,'atk':15,'cast':10}.get(e,13)
            o+=glow+E(x,212,23,ry,'#1a0f28',4)
            o+=f'<ellipse cx="{x}" cy="212" rx="12" ry="{ry-2}" fill="#ff2a48"/><ellipse cx="{x}" cy="212" rx="3.5" ry="{ry-2}" fill="#2a0010"/><circle cx="{x-3}" cy="207" r="3" fill="#fff"/>'
    return o
def demon_brows(e):
    if e=='hurt':return L('M326 196 Q356 176 386 194','#120a1c',9)+L('M474 196 Q444 176 414 194','#120a1c',9)
    if e=='happy':return L('M326 184 Q356 170 386 184','#120a1c',9)+L('M474 184 Q444 170 414 184','#120a1c',9)
    a=-14 if e in('atk','guard') else -6
    return L(f'M322 {188+a} L388 {196}','#120a1c',10)+L(f'M478 {188+a} L412 {196}','#120a1c',10)
FANG='<path d="M{a} {y} l6 14 l6 -14z M{b} {y} l6 14 l6 -14z" fill="#fff" stroke="#241a48" stroke-width="2"/>'
def demon_mouth(e):
    if e=='talk':return E(400,268,17,13,'#3a0a22',4)+f'<path d="M386 258 l5 11 l5 -11z M404 258 l5 11 l5 -11z" fill="#fff"/>'
    if e=='atk':return f'<path d="M370 254 Q400 304 430 254Z" fill="#3a0a22" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><path d="M380 256 l6 14 l6 -14z M408 256 l6 14 l6 -14z" fill="#fff"/>'
    if e=='hurt':return L('M380 272 Q390 262 400 272 Q410 262 420 272','#3a0a22',5)
    if e=='guard':return L('M384 268 H416','#3a0a22',6)
    if e=='cast':return E(400,268,8,6,'#3a0a22',3)
    if e=='happy':return f'<path d="M368 254 Q400 304 432 254Z" fill="#3a0a22" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><path d="M378 256 l7 15 l7 -15z M408 256 l7 15 l7 -15z" fill="#fff"/>'
    return L('M378 262 Q400 276 424 258','#3a0a22',5)+'<path d="M412 264 l5 10 l5 -12z" fill="#fff" stroke="#241a48" stroke-width="2"/>'

# ---------- PENGAWAL ----------
def pengawal(e):
    STEEL='#aab4c4';STEEL2='#8792a8';NAVY='#243a7a';NAVY2='#1b2a5c';GOLD='#e4bd5e';SK='#efc9a4'
    o=SHADOW
    o+=P('M285 350 L515 350 L600 840 L200 840Z',NAVY2)
    o+=P('M300 780 L390 780 L388 1040 L296 1040Z',STEEL2)+P('M410 780 L500 780 L504 1040 L412 1040Z',STEEL2)
    o+=P('M280 1040 L392 1040 L400 1086 L270 1086Z','#2a2f48')+P('M408 1040 L520 1040 L530 1086 L400 1086Z','#2a2f48')
    o+=P('M290 700 L510 700 L545 930 L255 930Z',NAVY)+L('M255 930 L545 930',GOLD,8)+star(400,830,34,GOLD)
    o+=P('M285 350 L515 350 L505 720 L295 720Z',STEEL)+P('M345 358 L455 358 L468 722 L332 722Z',NAVY)+star(400,520,56,GOLD)
    o+=P('M296 716 L504 716 L504 748 L296 748Z','#6a4a2a')+P('M382 712 L418 712 L418 752 L382 752Z',GOLD,4)
    o+=P('M268 730 l-16 -10 l12 -34 l26 12z','#7a8196',4)+L('M262 722 l-26 28',GOLD,8)
    for x,s in((262,-1),(538,1)):
        o+=P(f'M{x-34} 400 L{x+34} 400 L{x+30} 690 L{x-30} 690Z',STEEL)
    o+=E(262,385,56,50,STEEL2)+L('M214 395 Q262 360 310 395',GOLD,6)
    o+=E(538,385,56,50,STEEL2)+L('M490 395 Q538 360 586 395',GOLD,6)
    # tombak kanan
    o+=P('M574 150 H592 V1086 H574Z','#7a4a2a',4)+P('M583 20 L610 150 L583 172 L556 150Z','#e8ecf6')+L('M583 40 V150','#aab4c4',3)
    o+=P('M570 168 H596 V186 H570Z',GOLD,3)
    o+=E(583,706,32,30,STEEL2)+E(583,706,16,14,'#6a7388',3)
    # perisai kiri
    o+=E(228,704,32,30,STEEL2)
    o+=P('M135 520 Q215 495 295 520 L290 700 Q215 840 140 700Z',NAVY,6)+L('M150 535 Q215 515 280 535 L276 695 Q215 805 154 695Z',GOLD,3)+star(215,640,48,GOLD)
    # leher + kepala
    o+=P('M370 280 H430 V350 H370Z',SK,4)+P('M350 336 Q400 362 450 336 L460 360 Q400 392 340 360Z',STEEL2,4)
    o+=E(326,222,14,22,SK,4)+E(474,222,14,22,SK,4)
    o+=E(400,222,76,72,SK,5)
    o+=human_eyes(e,'#d08a2a')+human_mouth(e)+blush(e)
    o+=P('M316 215 Q304 80 400 74 Q496 80 484 215 Q470 156 400 150 Q330 156 316 215Z',STEEL,6)
    o+=L('M316 200 Q400 150 484 200',GOLD,10)
    o+=P('M392 76 Q380 20 440 6 Q430 40 424 76Z','#d02a3a',4)
    o+=P('M312 205 H340 V290 Q322 292 312 270Z',STEEL2,4)+P('M488 205 H460 V290 Q478 292 488 270Z',STEEL2,4)
    o+=P('M340 200 Q336 232 346 244 Q340 210 352 190Z','#5a3a24',3)+P('M460 200 Q464 232 454 244 Q460 210 448 190Z','#5a3a24',3)
    o+=human_brows(e,'#4a3020')
    return wrap(o)

# ---------- GURU SIHIR ----------
def gurusihir(e):
    V='#4b2f86';V2='#7656c2';V3='#3a2470';GOLD='#e4bd5e';SK='#f0cfae';WH='#f3f0ff'
    o=SHADOW
    o+=P('M270 350 L530 350 Q610 700 655 1078 L145 1078 Q190 700 270 350Z',V)
    o+=P('M350 360 L450 360 L488 1078 L312 1078Z',V2)+L('M350 360 L312 1078',GOLD,6)+L('M450 360 L488 1078',GOLD,6)
    for x,y,r in((395,560,14),(430,700,12),(372,810,13),(418,930,12),(250,900,12),(560,880,13),(205,1000,10),(600,1000,11)):o+=star(x,y,r,GOLD)
    o+=P('M240 385 Q400 318 560 385 L610 540 Q400 470 190 540Z',V2)+L('M200 536 Q400 470 600 536',GOLD,7)
    # lengan kiri (penonton) tangan terbuka + percikan
    o+=P('M250 400 L296 470 L250 740 L120 700Z',V)+L('M120 700 L250 740',GOLD,7)
    o+=E(185,736,30,28,SK,5)+star(188,640,26,'#bff4ff')+f'<circle cx="188" cy="640" r="40" fill="#8fe8ff" opacity=".25" filter="url(#bs)"/>'
    # tongkat kanan
    o+=P('M612 190 H632 V1086 H612Z','#7a4a2a',4)
    o+=f'<circle cx="622" cy="140" r="52" fill="#8fd8ff" opacity=".35" filter="url(#bs)"/>'+P('M622 80 L652 140 L622 200 L592 140Z','#a8e8ff',5)+P('M596 190 Q622 160 648 190 L640 206 H604Z',GOLD,4)
    o+=P('M550 400 L504 470 L560 720 L690 690Z',V)+L('M560 720 L690 690',GOLD,7)
    o+=E(622,704,30,28,SK,5)
    o+=P('M350 290 H450 V350 H350Z',SK,4)
    o+=P('M322 214 Q316 300 334 330 Q330 260 350 230Z',WH,4)+P('M478 214 Q484 300 466 330 Q470 260 450 230Z',WH,4)
    o+=E(400,218,70,66,SK,5)
    o+=E(400,242,16,14,'#e2b894',4)
    # beard
    o+=P('M326 250 Q320 400 400 600 Q480 400 474 250 Q440 300 400 296 Q360 300 326 250Z',WH,5)
    o+=L('M360 330 Q380 420 400 540 M440 330 Q420 420 400 540 M400 330 V560','#cfc8ea',3)
    if e=='talk':o+=E(400,290,15,11,'#5a2230',4)
    if e=='atk':o+=E(400,292,22,16,'#5a2230',4)
    if e=='happy':o+=P('M376 284 Q400 316 424 284Z','#7a2a3a',4)
    if e=='cast':o+=E(400,290,8,6,'#5a2230',3)
    if e=='hurt':o+=L('M380 292 Q390 284 400 292 Q410 284 420 292','#5a2230',5)
    my=-6 if e in('talk','atk','happy') else 0
    o+=P(f'M338 {262+my} Q372 {240+my} 400 {262+my} Q428 {240+my} 462 {262+my} Q440 {288+my} 400 {274+my} Q360 {288+my} 338 {262+my}Z',WH,5)
    # mata + kacamata
    ey=human_eyes(e,'#3a78d8').replace('rx="20"','rx="13"')
    o+=ey
    for x in XS:o+=f'<circle cx="{x}" cy="212" r="32" fill="#bfe8ff" opacity=".18" stroke="{GOLD}" stroke-width="5"/>'
    o+=L('M392 210 H408',GOLD,5)+L('M328 208 L318 204 M472 208 L482 204',GOLD,4)
    o+=blush(e)
    # topi
    o+=P('M285 160 Q310 70 380 56 Q430 46 470 10 Q500 80 515 160Z',V3,6)
    o+=P('M285 150 Q400 176 515 150 L520 170 Q400 196 280 170Z',GOLD,4)+star(400,118,22,GOLD)
    o+=P('M200 168 Q400 215 600 168 Q560 132 400 134 Q240 132 200 168Z',V3,6)+P('M280 150 Q400 176 520 150 L524 164 Q400 190 276 164Z',GOLD,4)
    brow={'atk':(-10,True),'guard':(-6,True)}.get(e)
    by={'hurt':176,'happy':176}.get(e,180)
    if e in('atk','guard'):o+=L('M322 176 L388 190','#fff',12)+L('M478 176 L412 190','#fff',12)+L('M322 176 L388 190',INK,2)
    else:o+=L(f'M326 {by+4} Q356 {by-12} 388 {by+2}','#fff',12)+L(f'M474 {by+4} Q444 {by-12} 412 {by+2}','#fff',12)
    return wrap(o)

# ---------- RAJA IBLIS ----------
def rajaiblis(e):
    SK='#8d6bb8';SK2='#6e4f9a';GOLD='#c9a14a';SILV='#d9d4ec'
    o=f'<ellipse cx="400" cy="560" rx="340" ry="520" fill="url(#au)"/>'
    o+='<ellipse cx="400" cy="1086" rx="120" ry="14" fill="#8a3cf0" opacity=".25"/>'
    # ekor asap
    o+=P('M300 760 Q250 880 330 960 Q300 1030 400 1086 Q470 1020 470 960 Q560 900 500 760Z','#3b1d6a',5)
    o+=P('M330 800 Q300 900 372 960 Q380 1020 400 1070 Q430 1000 440 950 Q500 890 470 800Z','#5a2e9a',3)
    for x,y,r in((250,900,7),(560,980,6),(330,1040,5),(520,1040,7),(290,990,4),(610,880,5)):o+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ff6ad0" opacity=".8"/>'
    # jubah belakang
    o+=P('M250 360 L140 820 L270 780 L340 870 L400 800 L460 870 L530 780 L660 820 L550 360Z','#17102a',6)
    o+=P('M300 380 L240 800 L330 760 L400 800 L470 760 L560 800 L500 380Z','#8e1a3a',4)
    # kerah tinggi
    o+=P('M300 340 L232 220 L338 290Z','#17102a',5)+P('M500 340 L568 220 L462 290Z','#17102a',5)
    o+=P('M300 340 L252 250 L330 296Z','#8e1a3a',3)+P('M500 340 L548 250 L470 296Z','#8e1a3a',3)
    # badan
    o+=P('M290 350 L510 350 L490 790 Q400 820 310 790Z','#231640',6)
    o+=L('M345 380 L400 520 L455 380 M360 600 H440 M372 680 H428',GOLD,4)
    o+=f'<circle cx="400" cy="470" r="44" fill="#c04bff" opacity=".4" filter="url(#bs)"/>'+E(400,470,24,24,'#d070ff',5)+f'<circle cx="394" cy="462" r="7" fill="#fff" opacity=".8"/>'
    # bahu berduri
    for x,s in((270,-1),(530,1)):
        o+=P(f'M{x-70*-s} 395 Q{x} 330 {x+70*-s} 395 L{x+60*-s} 440 L{x-60*-s} 440Z','#3a2a50',5)
        o+=P(f'M{x+s*10} 350 L{x+s*40} 270 L{x+s*70} 360Z',GOLD,4)+P(f'M{x+s*50} 372 L{x+s*100} 300 L{x+s*100} 392Z',GOLD,4)
    # lengan kiri (penonton): bola api
    o+=P('M240 410 L190 560 L240 600 L300 440Z','#231640',5)
    o+=f'<circle cx="150" cy="470" r="70" fill="#c04bff" opacity=".35" filter="url(#bl)"/>'+E(150,472,40,40,'#a030f0',5)+E(150,472,22,22,'#f0a0ff',0)+'<path d="M126 436 Q150 392 160 438 Q184 410 176 446Z" fill="#e070ff"/>'
    o+=E(196,582,26,24,SK,5)+L('M178 596 l-8 14 M196 604 l-2 16 M214 596 l8 14','#e8e0f8',5)
    # lengan kanan turun
    o+=P('M560 410 L610 640 L560 690 L500 440Z','#231640',5)+E(584,712,26,24,SK,5)+L('M566 726 l-8 16 M584 734 l-2 18 M602 726 l8 16','#e8e0f8',5)
    # rambut belakang
    o+=P('M316 200 Q290 330 330 420 Q320 330 350 260Z',SILV,4)+P('M484 200 Q510 330 470 420 Q480 330 450 260Z',SILV,4)
    o+=P('M336 160 Q240 260 290 470 Q330 330 350 250Z',SILV,5)+P('M464 160 Q560 260 510 470 Q470 330 450 250Z',SILV,5)
    # leher, telinga, wajah
    o+=P('M366 290 H434 V350 H366Z',SK2,4)
    o+=P('M328 206 L284 174 L322 252Z',SK,4)+P('M472 206 L516 174 L478 252Z',SK,4)
    o+=E(400,222,76,72,SK,5)
    o+=demon_eyes(e)+demon_mouth(e)
    # poni perak
    o+=P('M322 214 Q312 112 400 100 Q488 112 478 214 L462 150 L440 196 L420 140 L400 200 L380 140 L360 196 L338 150Z',SILV,5)
    # tanduk
    o+=P('M342 150 C268 146 212 78 246 8 C262 72 312 104 380 122Z','#15101f',5)+L('M252 22 C262 72 312 104 372 118','#ff4ad0',3)
    o+=P('M458 150 C532 146 588 78 554 8 C538 72 488 104 420 122Z','#15101f',5)+L('M548 22 C538 72 488 104 428 118','#ff4ad0',3)
    # mahkota melayang
    o+=P('M358 96 L366 44 L384 76 L400 34 L416 76 L434 44 L442 96Z','#2a2036',5)+L('M358 96 H442',GOLD,6)
    o+=f'<ellipse cx="400" cy="30" rx="46" ry="26" fill="#c04bff" opacity=".35" filter="url(#bs)"/>'+'<path d="M386 40 Q400 -4 414 40 Q400 28 386 40Z" fill="#e070ff"/>'
    o+=demon_brows(e)
    return wrap(o)

CH={'pengawal':pengawal,'gurusihir':gurusihir,'rajaiblis':rajaiblis}
STATES=['blink','talk','hurt','guard','atk','cast','happy']
faces={}
for k,fn in CH.items():
    base=rsvg(fn('idle'))
    base.save(f'{OUT}/chars/{k}.png',optimize=True)
    a0=np.array(base).astype(int);faces[k]={}
    for s in STATES:
        im=rsvg(fn(s));a=np.array(im).astype(int)
        m=(np.abs(a-a0).sum(2)>6)
        ys,xs=np.where(m)
        x0,x1,y0,y1=max(0,xs.min()-2),min(W,xs.max()+3),max(0,ys.min()-2),min(H,ys.max()+3)
        crop=np.array(im)[y0:y1,x0:x1].copy()
        mm=m[y0:y1,x0:x1]
        # perluas sedikit supaya tepi halus ikut
        import cv2
        mm=cv2.dilate(mm.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
        crop[...,3]=np.where(mm,crop[...,3],0)
        Image.fromarray(crop).save(f'{OUT}/faces/{k}_{s}.png',optimize=True)
        faces[k][s]=[int(x0),int(y0),int(x1-x0),int(y1-y0)]
json.dump(faces,open(f'{OUT}/faces_new.json','w'))

# ---------- prop ----------
tg=wrap(f'''<g>{P("M70 520 L170 250",'#7a4a2a',6)}{P("M290 520 L190 250",'#7a4a2a',6)}{P("M180 560 L180 250",'#7a4a2a',6)}
<circle cx="180" cy="170" r="150" fill="#e8d9a8" stroke="{INK}" stroke-width="6"/><circle cx="180" cy="170" r="118" fill="#d02a3a" stroke="{INK}" stroke-width="4"/>
<circle cx="180" cy="170" r="84" fill="#f6f0e0" stroke="{INK}" stroke-width="4"/><circle cx="180" cy="170" r="52" fill="#2a4aa8" stroke="{INK}" stroke-width="4"/><circle cx="180" cy="170" r="22" fill="#e4bd5e" stroke="{INK}" stroke-width="4"/></g>''','0 0 360 580')
rsvg(tg,360,580).save(f'{OUT}/props/target.png',optimize=True)
ar=wrap(f'''<path d="M20 24 H270" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M262 8 L312 24 L262 40Z" fill="#e8ecf6" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M18 24 L44 6 L56 6 L44 24 L56 42 L44 42Z" fill="#e8d8d8" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>''','0 0 320 48')
rsvg(ar,320,48).save(f'{OUT}/props/arrow.png',optimize=True)

# ---------- pratinjau ----------
sheet=Image.new('RGBA',(1500,1120+260),(70,78,120,255))
for i,k in enumerate(CH):
    im=Image.open(f'{OUT}/chars/{k}.png');sheet.alpha_composite(im.resize((400,560)),(i*500,0))
    base=im.copy()
    for j,s in enumerate(STATES):
        p=Image.open(f'{OUT}/faces/{k}_{s}.png');b=base.copy();b.alpha_composite(p,tuple(faces[k][s][:2]))
        sheet.alpha_composite(b.crop((250,60,550,320)).resize((150,130)),(i*500+(j%4)*120,570+(j//4)*135)) if False else None
sheet=sheet.convert('RGB');sheet.save(f'{OUT}/preview.png')
row=Image.new('RGBA',(7*220,3*200),(70,78,120,255))
for i,k in enumerate(CH):
    base=Image.open(f'{OUT}/chars/{k}.png')
    for j,s in enumerate(['idle']+STATES[:6]):
        b=base.copy()
        if s!='idle':b.alpha_composite(Image.open(f'{OUT}/faces/{k}_{s}.png'),tuple(faces[k][s][:2]))
        row.alpha_composite(b.crop((260,0,540,330)).resize((220,200)),(j*220,i*200))
row.convert('RGB').save(f'{OUT}/preview_faces.png')
print(json.dumps(faces))
