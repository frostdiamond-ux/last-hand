# v2.2.1: latar peta Wilayah 2 dibuat baru (siang hari, ladang emas, sungai, desa) supaya beda dari peta Wilayah 1 (malam, gua).
# Juga latar layar peta Wilayah 2 (bg_padang.png) menggantikan latar gua.
# python3 tools/gen_map2v3.py   (butuh Pillow + playwright + chromium; memakai penggambar di gen_ch2.py)
import math, random, os
from gen_ch2 import P, E, L, R, wrap, render, OUT, INK

W, H = 1280, 720
# posisi node stage Wilayah 2 (persen, sama dengan data.js) -> piksel
NODES = [(8,70),(17,36),(27,72),(36,40),(45,66),(54,32),(63,70),(72,38),(81,72),(91,38)]
MW, MH = 1600, 500   # peta dipasang background-size:100% 100% (style.css .map.rg1), jadi gambar dibuat sepanjang kotak peta (sekitar 3,2:1) supaya node sejajar dengan landmark
PX = [(x*MW/100, y*MH/100) for x, y in NODES]
K = .8   # skala landmark
def sc(i, body):
    x, y = PX[i]
    return f'<g transform="translate({x:.1f} {y:.1f}) scale({K}) translate({-x:.1f} {-y:.1f})">{body}</g>'

def tree(x, y, s=1.0, c='#3f8a45'):
    return (E(x+4*s, y+22*s, 20*s, 6*s, '#000', 0, 'opacity=".18"') + R(x-4*s, y+4*s, 8*s, 18*s, '#6a4526', 2, 2) +
            E(x, y-6*s, 22*s, 24*s, c, 3) + E(x-6*s, y-14*s, 9*s, 8*s, '#7cc06a', 0, 'opacity=".55"'))

def pine(x, y, s=1.0):
    return (E(x+3*s, y+24*s, 16*s, 5*s, '#000', 0, 'opacity=".18"') + R(x-3*s, y+10*s, 6*s, 14*s, '#6a4526', 2, 1) +
            P(f'M{x} {y-34*s} L{x+18*s} {y+4*s} L{x-18*s} {y+4*s} Z', '#2f7a4c', 3) +
            P(f'M{x} {y-18*s} L{x+22*s} {y+16*s} L{x-22*s} {y+16*s} Z', '#38905a', 3))

def field(x, y, w, h, col, rows, rot=0, rowc='#00000030', crop=False):
    b = f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x+4}" y="{y+6}" width="{w}" height="{h}" rx="10" fill="#000" opacity=".16"/>'
    b += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{col}" stroke="{INK}" stroke-width="3"/>'
    for k in range(1, rows):
        yy = y + k*h/rows
        b += f'<line x1="{x+8}" y1="{yy:.0f}" x2="{x+w-8}" y2="{yy:.0f}" stroke="{rowc}" stroke-width="3" stroke-linecap="round"/>'
    if crop:
        for k in range(0, int(w//18)):
            b += f'<circle cx="{x+12+k*18}" cy="{y+h*.3:.0f}" r="3" fill="#fff6c0" opacity=".7"/>'
    return b + '</g>'

def hay(x, y, s=1.0):
    return (E(x+3, y+16*s, 22*s, 6*s, '#000', 0, 'opacity=".2"') + E(x, y, 22*s, 16*s, '#e8c565', 3) +
            L(f'M{x-14*s} {y-4*s} q{14*s} {-8*s} {28*s} 0M{x-16*s} {y+4*s} q{16*s} {-8*s} {32*s} 0', '#b8923a', 3))

def house(x, y, w=70, h=50, roof='#b04a3a', wall='#f0dcb0'):
    return (E(x+w/2+4, y+6, w*.62, 7, '#000', 0, 'opacity=".2"') + R(x, y-h, w, h, wall, 3, 3) +
            P(f'M{x-9} {y-h} L{x+w/2} {y-h-w*.5} L{x+w+9} {y-h} Z', roof, 3) + R(x+w*.38, y-h*.62, w*.24, h*.6, '#6a4526', 2, 2) +
            R(x+w*.1, y-h*.8, w*.18, h*.28, '#7ec6e8', 2, 2) + R(x+w*.72, y-h*.8, w*.18, h*.28, '#7ec6e8', 2, 2))

RIV=[(610,-20),(545,190),(500,280),(415,450),(370,520),(310,650),(340,740)]
RIV=[(x*1.25,y*.6944) for x,y in RIV]
def rvd(x, y):
    best=1e9
    for (ax,ay),(bx,by) in zip(RIV,RIV[1:]):
        dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy))); best=min(best,math.hypot(x-ax-t*dx,y-ay-t*dy))
    return best

def map2():
    rnd = random.Random(7)
    b = ('<defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3cf72"/><stop offset=".55" stop-color="#9dbb62"/><stop offset="1" stop-color="#7fa856"/></linearGradient>'
         '<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2a10" stop-opacity=".45"/></radialGradient>'
         '<linearGradient id="rv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f9ec8"/><stop offset="1" stop-color="#6ac4de"/></linearGradient>'
         '<filter id="bl"><feGaussianBlur stdDeviation="14"/></filter></defs>')
    b += f'<rect width="{MW}" height="{MH}" fill="url(#gr)"/>'
    b += '<g transform="scale(1.25 0.6944)">'
    # bercak rumput
    for i in range(34):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        b += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(40,110):.0f}" ry="{rnd.uniform(20,50):.0f}" fill="{rnd.choice(["#b7cc6a","#8cb458","#a8c564"])}" opacity=".45"/>'
    # bukit di atas
    b += P('M-20 120 C120 30 260 60 360 110 C470 40 600 40 700 100 C820 30 980 50 1100 110 C1190 60 1260 80 1320 120 L1320 -20 L-20 -20 Z', '#6fa04e', 4)
    b += P('M-20 70 C140 10 300 30 420 70 C560 10 720 20 820 60 C960 10 1120 30 1320 70 L1320 -20 L-20 -20 Z', '#5a8f46', 0)
    # sungai: atas -> kincir (babi) -> tepi sungai (ular) -> keluar bawah
    rv = 'M610 -20 C585 90 545 190 500 280 C445 380 415 450 370 520 C330 585 310 650 340 740'
    b += f'<path d="{rv}" stroke="#d8c58a" stroke-width="86" fill="none" stroke-linecap="round" opacity=".95"/>'
    b += f'<path d="{rv}" stroke="{INK}" stroke-width="76" fill="none" stroke-linecap="round" opacity=".35"/>'
    b += f'<path d="{rv}" stroke="url(#rv)" stroke-width="64" fill="none" stroke-linecap="round"/>'
    b += f'<path d="{rv}" stroke="#d6f3ff" stroke-width="5" fill="none" stroke-dasharray="26 38" stroke-linecap="round" opacity=".7" transform="translate(-10 0)"/>'
    # ladang (petak emas)
    fl = [(150,130,170,100,'#e6bd52',6,-4),(330,40,140,90,'#c9a24a',5,3),(640,60,160,100,'#e9c75f',6,-3),(760,350,150,100,'#8a6238',6,2),
          (210,590,170,100,'#7da048',6,3),(470,560,150,100,'#e6bd52',5,-2),(930,590,170,100,'#d9b04c',6,2),(1060,150,160,90,'#8fae4e',5,-3),(880,60,120,80,'#c9a24a',4,4),(40,330,120,100,'#e6bd52',5,2)]
    for x, y, w, h, c, r, rot in fl:
        b += field(x, y, w, h, c, r, rot, crop=(c in ('#7da048','#8fae4e')))
    b += '</g>'
    # jalan tanah: menyambung semua node
    pts = PX   # kurva Catmull-Rom yang sama dengan pth() di game.js, jadi jalan tepat di bawah garis putus-putus peta
    d = f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for i in range(len(pts)-1):
        p0 = pts[i-1] if i > 0 else pts[i]; p1 = pts[i]; p2 = pts[i+1]; p3 = pts[i+2] if i+2 < len(pts) else p2
        d += f' C{p1[0]+(p2[0]-p0[0])/6:.1f} {p1[1]+(p2[1]-p0[1])/6:.1f},{p2[0]-(p3[0]-p1[0])/6:.1f} {p2[1]-(p3[1]-p1[1])/6:.1f},{p2[0]:.1f} {p2[1]:.1f}'
    b += f'<path d="{d}" stroke="#7a5a30" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>'
    b += f'<path d="{d}" stroke="#e2c78e" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<path d="{d}" stroke="#f4e2b0" stroke-width="4" fill="none" stroke-dasharray="3 14" stroke-linecap="round" opacity=".9"/>'
    # jembatan kayu kecil di sungai dekat Tepi Sungai
    b += '<g transform="scale(1.25 0.6944)">' + R(300, 548, 130, 34, '#9a6a3a', 3, 4) + ''.join(L(f'M{312+k*20} 550 L{312+k*20} 580', '#6a4526', 3) for k in range(6)) + '</g>'
    # 1 Jalan Perbatasan: tiang penunjuk + pohon pinus
    t = ''
    x, y = PX[0]
    t += R(x+34, y-78, 8, 70, '#6a4526', 3, 2) + P(f'M{x+42} {y-76} h54 l12 10 l-12 10 h-54 Z', '#c99a5a', 3) + P(f'M{x+34} {y-52} h-44 l-12 9 l12 9 h44 Z', '#b88646', 3)
    for dx, dy, s in ((-70, -50, 1.1), (-60, 10, 1.0), (60, 56, 1.0)): t += pine(x+dx, y+dy, s)
    b += sc(0, t)
    # 2 Ladang Terbengkalai: orang-orangan sawah
    t = ''
    x, y = PX[1]
    t += R(x+44, y-100, 7, 78, '#6a4526', 3, 2) + L(f'M{x+22} {y-72} L{x+74} {y-72}', '#6a4526', 6) + E(x+47, y-108, 13, 13, '#e8c27a', 3) + P(f'M{x+26} {y-70} L{x+68} {y-70} L{x+62} {y-34} L{x+32} {y-34} Z', '#8a5a9a', 3)
    for k, (dx, dy) in enumerate(((-60, -70), (-34, -90), (-82, -46))):
        t += P(f'M{x+dx} {y+dy} q10 -9 20 0 q-10 -3 -20 0 Z', '#2a2438', 2)
    b += sc(1, t)
    # 3 Tepi Sungai: alang-alang
    t = ''
    x, y = PX[2]
    for k in range(8): t += L(f'M{x-90+k*13} {y+58} q3 -28 {(-1)**k*6} -46', '#4f8a3a', 4)
    t += E(x-40, y-50, 20, 9, '#b0e0f0', 2, 'opacity=".7"')
    b += sc(2, t)
    # 4 Kincir Air Tua (di tepi sungai, di atas node)
    t = ''
    x, y = PX[3]
    cx, cy = x-46, y-78
    t += P(f'M{cx+30} {cy+34} L{cx+30} {cy-30} L{cx+110} {cy-30} L{cx+110} {cy+34} Z', '#d9c08a', 3) + P(f'M{cx+20} {cy-30} L{cx+70} {cy-64} L{cx+120} {cy-30} Z', '#a8503c', 3) + R(cx+60, cy, 22, 34, '#6a4526', 2, 2)
    t += f'<circle cx="{cx}" cy="{cy}" r="38" fill="none" stroke="#6a4526" stroke-width="8"/><circle cx="{cx}" cy="{cy}" r="38" fill="none" stroke="{INK}" stroke-width="2"/>'
    for a in range(8):
        px_, py_ = cx+38*math.cos(a*math.pi/4), cy+38*math.sin(a*math.pi/4)
        t += L(f'M{cx} {cy} L{px_:.0f} {py_:.0f}', '#6a4526', 5) + R(px_-7, py_-4, 14, 8, '#8a5e34', 2, 1)
    b += sc(3, t)
    # 5 Kebun Jerami: tumpukan jerami dan orang-orangan
    t = ''
    x, y = PX[4]
    for dx, dy, s in ((-70, -52, 1.1), (60, -56, 1.0), (-20, 62, .9), (80, 30, 1.0)): t += hay(x+dx, y+dy, s)
    b += sc(4, t)
    # 6 Pagar Desa: pagar kayu
    t = ''
    x, y = PX[5]
    for k in range(7):
        t += R(x-78+k*24, y-86, 10, 44, '#c9985a', 3, 2) + P(f'M{x-78+k*24} {y-86} l5 -9 l5 9 Z', '#c9985a', 2)
    t += R(x-84, y-70, 170, 8, '#a8743a', 2, 2) + R(x-84, y-54, 170, 8, '#a8743a', 2, 2)
    b += sc(5, t)
    # 7 Sumur Desa
    t = ''
    x, y = PX[6]
    t += E(x+2, y-52, 30, 12, '#8e8a8a', 3) + R(x-28, y-82, 60, 30, '#b4aeb0', 3, 3) + E(x+2, y-82, 30, 11, '#2c5a78', 3)
    t += R(x-26, y-124, 6, 44, '#6a4526', 2, 1) + R(x+28, y-124, 6, 44, '#6a4526', 2, 1) + P(f'M{x-38} {y-124} L{x+4} {y-148} L{x+46} {y-124} Z', '#a8503c', 3)
    b += sc(6, t)
    # 8 Lumbung Desa
    t = ''
    x, y = PX[7]
    t += R(x-56, y-114, 112, 70, '#c26a4a', 3, 3) + P(f'M{x-66} {y-114} L{x} {y-166} L{x+66} {y-114} Z', '#8a4a34', 3) + R(x-20, y-90, 40, 46, '#5a3a22', 3, 2) + L(f'M{x-20} {y-90} L{x+20} {y-44}M{x+20} {y-90} L{x-20} {y-44}', '#e8c070', 3)
    b += sc(7, t)
    # 9 Balai Desa
    t = ''
    x, y = PX[8]
    t += R(x-70, y-100, 140, 62, '#e6cf9c', 3, 3) + P(f'M{x-82} {y-100} L{x} {y-156} L{x+82} {y-100} Z', '#6a4a8a', 3) + R(x-14, y-80, 28, 42, '#6a4526', 3, 2) + R(x-56, y-86, 26, 22, '#ffd36b', 2, 2) + R(x+30, y-86, 26, 22, '#ffd36b', 2, 2)
    t += R(x-90, y-70, 8, 38, '#6a4526', 2, 1) + E(x-86, y-76, 9, 9, '#ffb12e', 2) + R(x+82, y-70, 8, 38, '#6a4526', 2, 1) + E(x+86, y-76, 9, 9, '#ffb12e', 2)
    b += sc(8, t)
    # 10 Gerbang Desa + rumah
    t = ''
    x, y = PX[9]
    t += house(x-120, y-34, 60, 44) + house(x+66, y-30, 56, 40, '#8a4a34')
    t += R(x-56, y-122, 12, 84, '#7a5230', 3, 2) + R(x+44, y-122, 12, 84, '#7a5230', 3, 2) + R(x-64, y-134, 128, 18, '#8a5e34', 3, 3) + P(f'M{x-8} {y-134} l8 -18 l8 18 Z', '#c8372a', 2)
    for sx, sy, r in ((x-100, y-108, 9), (x-92, y-132, 12), (x-84, y-162, 15)): t += f'<circle cx="{sx:.0f}" cy="{sy:.0f}" r="{r}" fill="#fff" opacity=".55"/>'
    b += sc(9, t)
    # pohon sebar (hindari node dan jalan)
    for i in range(60):
        x, y = rnd.uniform(10, MW-10), rnd.uniform(20, MH-20)
        if any((x-px)**2 + (y-py)**2 < 70**2 for px, py in PX): continue
        if any(rvd(x, y) < 50 for _ in (0,)): continue
        if y < 70: continue
        b += (pine if i % 3 == 0 else tree)(x, y, rnd.uniform(.55, .85))
    # bayangan awan lembut dan sorot matahari
    for cx, cy, rx, ry in ((320,210,250,60),(1000,150,280,60),(1250,430,240,50)):
        b += f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#2a3a20" opacity=".12" filter="url(#bl)"/>'
    b += '<polygon points="0,0 420,0 0,260" fill="#fff6c0" opacity=".16"/>'
    b += f'<rect width="{MW}" height="{MH}" fill="url(#vg)"/>'
    return wrap(b, MW, MH)

def padang():
    """Latar layar peta Wilayah 2: lembah desa saat fajar (pengganti latar gua)."""
    rnd = random.Random(11)
    b = ('<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a5e"/><stop offset=".5" stop-color="#7a6a9a"/><stop offset=".78" stop-color="#f0a46a"/><stop offset="1" stop-color="#ffd48a"/></linearGradient>'
         '<radialGradient id="sn"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs>')
    b += f'<rect width="{W}" height="{H}" fill="url(#sk)"/>'
    for i in range(40): b += f'<circle cx="{rnd.uniform(0,W):.0f}" cy="{rnd.uniform(0,260):.0f}" r="{rnd.uniform(.8,2):.1f}" fill="#fff" opacity="{rnd.uniform(.3,.8):.2f}"/>'
    b += f'<circle cx="940" cy="470" r="230" fill="url(#sn)"/><circle cx="940" cy="480" r="48" fill="#fff0b0"/>'
    for cx, cy, w in ((200,170,200),(560,120,260),(1020,200,220)):
        b += f'<ellipse cx="{cx}" cy="{cy}" rx="{w}" ry="22" fill="#ffd0a8" opacity=".45"/><ellipse cx="{cx+60}" cy="{cy+18}" rx="{w*.7:.0f}" ry="16" fill="#ffc090" opacity=".35"/>'
    b += P('M-20 470 L120 360 L240 440 L380 330 L520 450 L640 380 L760 470 L900 350 L1040 440 L1180 360 L1300 450 L1300 740 L-20 740 Z', '#5a5a8a', 0, 'opacity=".75"')
    b += P('M-20 540 C140 470 300 520 460 500 C640 470 780 540 960 500 C1100 470 1220 520 1300 500 L1300 740 L-20 740 Z', '#4a7a52', 0)
    # kincir angin siluet
    for x, y, s in ((300, 500, 1.0), (1090, 510, .8)):
        b += R(x-8*s, y-60*s, 16*s, 70*s, '#2a3a3a', 0, 2) + ''.join(L(f'M{x} {y-64*s} L{x+(math.cos(a)*58*s):.0f} {y-64*s+(math.sin(a)*58*s):.0f}', '#2a3a3a', 6*s) for a in (0.6, 2.17, 3.74, 5.31))
    b += P('M-20 620 C180 560 360 620 560 590 C760 560 960 630 1300 580 L1300 740 L-20 740 Z', '#2f5a3a', 0)
    for i in range(40):
        x = rnd.uniform(0, W); y = rnd.uniform(580, 700)
        b += pine(x, y, rnd.uniform(.9, 1.6)).replace(INK, '#1a2a22')
    b += f'<rect y="0" width="{W}" height="140" fill="#0b1630" opacity=".35"/>'
    return wrap(b, W, H)

if __name__ == '__main__':
    render([(f'{OUT}/bg_map2.png', map2(), MW, MH, False), (f'{OUT}/bg_padang.png', padang(), W, H, False)])
