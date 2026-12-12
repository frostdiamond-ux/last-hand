# Pembuat latar adegan pilihan: python3 tools/gen_bg_choice.py  (butuh rsvg-convert)
# Hasil: public/assets/bg_{karung,rebut,desa,crest,simpan,danau,gerbang,duduk,duel,pergi}.png
import math, os, base64, subprocess, random
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f'{ROOT}/public/assets'
W, H = 1280, 720
GOLD, GOLD2, NAVY = '#e4bd5e', '#f6dc8e', '#23307f'

def b64(n):
    return 'data:image/png;base64,' + base64.b64encode(open(f'{A}/{n}.png', 'rb').read()).decode()

DEFS = '''<defs>
<filter id="b4"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10"><feGaussianBlur stdDeviation="10"/></filter><filter id="b24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
<radialGradient id="warm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".45" stop-color="#ff9a3a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="cold"><stop offset="0" stop-color="#bfe6ff" stop-opacity=".9"/><stop offset=".5" stop-color="#6aa8ff" stop-opacity=".35"/><stop offset="1" stop-color="#6aa8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="gold"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset=".5" stop-color="#e4bd5e" stop-opacity=".4"/><stop offset="1" stop-color="#e4bd5e" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></linearGradient>
<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d4ff" stop-opacity="0"/><stop offset="1" stop-color="#c9d4ff" stop-opacity=".35"/></linearGradient>
</defs>'''

def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}{body}</svg>'

def base(n):
    return f'<image href="{b64(n)}" x="0" y="0" width="{W}" height="{H}"/>'

def crest(cx, cy, s=1.0, op=1):
    pts = []
    for i in range(16):
        r = 34 if i % 2 == 0 else 13
        a = math.pi * i / 8 - math.pi / 2
        pts.append(f'{r*math.cos(a):.1f},{r*math.sin(a)-2:.1f}')
    return (f'<g transform="translate({cx},{cy}) scale({s})" opacity="{op}">'
            f'<path d="M0-62 L50-46 V8 Q50 48 0 72 Q-50 48 -50 8 V-46Z" fill="{NAVY}" stroke="{GOLD}" stroke-width="6" stroke-linejoin="round"/>'
            f'<path d="M0-52 L41-39 V8 Q41 40 0 61 Q-41 40 -41 8 V-39Z" fill="none" stroke="#5a6cd0" stroke-width="2"/>'
            f'<polygon points="{" ".join(pts)}" fill="#f2cf72" stroke="#a8802f" stroke-width="2.5" stroke-linejoin="round"/>'
            f'<circle cx="0" cy="-2" r="5.5" fill="#8fd0ff"/></g>')

def sack(cx, cy, s=1.0, col='#8a6a44', full=True):
    return (f'<g transform="translate({cx},{cy}) scale({s})">'
            f'<ellipse cx="0" cy="62" rx="62" ry="12" fill="#000" opacity=".35"/>'
            f'<path d="M-44 60 Q-66 6 -30 -28 L-14 -46 L14 -46 L30 -28 Q66 6 44 60 Z" fill="{col}" stroke="#2f2014" stroke-width="4" stroke-linejoin="round"/>'
            f'<path d="M-20 -28 Q0 -18 20 -28" stroke="#2f2014" stroke-width="4" fill="none"/>'
            f'<path d="M-16 -44 L-22 -62 Q0 -52 22 -62 L16 -44 Z" fill="{col}" stroke="#2f2014" stroke-width="4" stroke-linejoin="round"/>'
            f'<rect x="-18" y="-36" width="36" height="8" rx="4" fill="#5a3e22" stroke="#2f2014" stroke-width="3"/>'
            f'<ellipse cx="-18" cy="14" rx="9" ry="24" fill="#fff" opacity=".13"/></g>')

def coin(x, y, r=11):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e4bd5e" stroke="#8a6420" stroke-width="3"/>'
            f'<circle cx="{x}" cy="{y}" r="{r*0.55:.1f}" fill="none" stroke="#f9e19a" stroke-width="2"/>')

def sparks(n, x0, x1, y0, y1, col='#fff6c0', seed=1, r=(1.5, 4)):
    R = random.Random(seed); o = ''
    for _ in range(n):
        o += f'<circle cx="{R.uniform(x0,x1):.0f}" cy="{R.uniform(y0,y1):.0f}" r="{R.uniform(*r):.1f}" fill="{col}" opacity="{R.uniform(.4,1):.2f}"/>'
    return o

def stars(n, seed=3, y1=300):
    return sparks(n, 0, W, 0, y1, '#ffffff', seed, (1, 2.4))

def tree(x, y, s, col):
    return f'<g transform="translate({x},{y}) scale({s})" fill="{col}"><rect x="-4" y="0" width="8" height="40"/><polygon points="0,-90 34,-20 -34,-20"/><polygon points="0,-60 44,10 -44,10"/><polygon points="0,-30 52,40 -52,40"/></g>'

def house(x, y, s=1.0):
    return (f'<g transform="translate({x},{y}) scale({s})"><rect x="-50" y="-40" width="100" height="60" fill="#3b2f63"/>'
            f'<polygon points="-62,-40 0,-92 62,-40" fill="#251b47"/><rect x="-34" y="-22" width="22" height="22" fill="#ffd27a"/><rect x="10" y="-22" width="22" height="22" fill="#ffd27a"/>'
            f'<rect x="-34" y="-22" width="22" height="22" fill="url(#warm)" opacity=".6" filter="url(#b4)"/><rect x="30" y="-90" width="14" height="30" fill="#251b47"/></g>')

def sword_(cx, cy, rot):
    return (f'<g transform="translate({cx},{cy}) rotate({rot})"><polygon points="-9,-250 9,-250 14,70 -14,70" fill="#e9eefb" stroke="#1e1836" stroke-width="4"/>'
            f'<polygon points="-1,-246 1,-246 2,66 -2,66" fill="#9aa8d0"/><rect x="-46" y="66" width="92" height="14" rx="6" fill="{GOLD}" stroke="#7a5a18" stroke-width="4"/>'
            f'<rect x="-8" y="80" width="16" height="54" rx="6" fill="#5a2a2a" stroke="#1e1836" stroke-width="4"/><circle cx="0" cy="142" r="11" fill="{GOLD}" stroke="#7a5a18" stroke-width="4"/></g>')

def flame(cx, cy, s):
    return (f'<g transform="translate({cx},{cy}) scale({s})"><path d="M0-130 C40-70 64-40 56 10 C50 46 -50 46 -56 10 C-64-40 -30-70 0-130Z" fill="#ff8a2a"/>'
            f'<path d="M0-90 C26-52 40-26 34 8 C30 32 -30 32 -34 8 C-40-26 -20-52 0-90Z" fill="#ffc94a"/><path d="M0-48 C14-26 20-10 16 8 C12 20 -12 20 -16 8 C-20-10-10-26 0-48Z" fill="#fff3b0"/></g>')

S = {}
# ---- karung: persediaan pengungsi di gua ----
S['karung'] = (base('bg_cave') + '<circle cx="1010" cy="380" r="260" fill="url(#warm)" opacity=".5"/>'
    + sack(470, 440, .95) + sack(820, 445, .95, '#7d6140') + sack(640, 410, 1.25, '#947550')
    + '<ellipse cx="520" cy="540" rx="30" ry="14" fill="#d9a35c" stroke="#5a3e22" stroke-width="4"/><ellipse cx="780" cy="546" rx="26" ry="12" fill="#e6b872" stroke="#5a3e22" stroke-width="4"/>'
    + coin(600, 550) + coin(690, 556, 10) + sparks(14, 360, 920, 330, 600, '#ffe9a0', 4))
# ---- rebut: dibawa pergi, cahaya emas serakan koin ----
S['rebut'] = (base('bg_cave') + '<rect width="1280" height="720" fill="#7a1020" opacity=".22"/><circle cx="640" cy="400" r="330" fill="url(#gold)" opacity=".8"/>'
    + sack(640, 440, 1.7, '#a07a4a') + ''.join(coin(x, y, r) for x, y, r in [(470,330,13),(540,250,11),(770,270,12),(840,340,13),(430,470,10),(880,470,11),(600,200,9),(700,190,10)])
    + sparks(40, 300, 980, 150, 600, '#fff2b0', 7))
# ---- desa: sisa persediaan dikembalikan ----
S['desa'] = (f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1650"/><stop offset=".55" stop-color="#7a4a8a"/><stop offset="1" stop-color="#f0955e"/></linearGradient></defs>'
    '<rect width="1280" height="720" fill="url(#sky)"/>' + stars(40, 5, 260) + '<circle cx="900" cy="470" r="90" fill="#ffd9a0" opacity=".9"/><circle cx="900" cy="470" r="210" fill="url(#warm)" opacity=".6"/>'
    '<path d="M0 520 Q200 440 420 500 T860 480 T1280 500 V720 H0Z" fill="#3a2a62"/><path d="M0 580 Q300 520 640 570 T1280 560 V720 H0Z" fill="#241a45"/>'
    + house(330, 540, 1.2) + house(640, 520, 1.5) + house(960, 550, 1.1)
    + '<path d="M560 720 Q620 620 650 560 L690 560 Q700 640 800 720Z" fill="#4c3a73" opacity=".8"/>'
    + sack(560, 620, .55) + sack(740, 630, .5, '#7d6140') + '<path d="M650 440 q-10-30 6-50 q14-18 0-40" stroke="#c9b8e8" stroke-width="10" fill="none" opacity=".35" filter="url(#b4)"/>')
# ---- crest: lambang Aldervane di zirah Penjaga ----
S['crest'] = (base('bg_cave') + '<polygon points="540,0 740,0 900,700 380,700" fill="url(#beam)" opacity=".5"/><circle cx="640" cy="300" r="260" fill="url(#gold)" opacity=".8"/>'
    '<ellipse cx="640" cy="560" rx="330" ry="46" fill="#000" opacity=".4"/>'
    '<path d="M440 560 L490 480 L600 450 L700 456 L800 486 L850 560 L760 590 L520 590Z" fill="#8a94b4" stroke="#1e2240" stroke-width="5" stroke-linejoin="round"/>'
    '<path d="M600 450 L585 505 L615 540 M720 458 L740 515 L710 560" stroke="#1e2240" stroke-width="4" fill="none"/>'
    + crest(640, 300, 2.3) + sparks(34, 380, 900, 120, 540, '#fff6c0', 9))
# ---- simpan: lambang dilipat di kain, cahaya hangat ----
S['simpan'] = (base('bg_cave') + '<rect width="1280" height="720" fill="#ff9a3a" opacity=".12"/><circle cx="640" cy="440" r="320" fill="url(#warm)" opacity=".75"/>'
    '<ellipse cx="640" cy="580" rx="260" ry="40" fill="#000" opacity=".35"/>'
    '<path d="M400 560 Q640 500 880 560 L860 600 Q640 650 420 600Z" fill="#cfd8f2" stroke="#2c3468" stroke-width="5"/><path d="M470 560 Q640 520 810 560" stroke="#8a98cc" stroke-width="3" fill="none"/>'
    '<path d="M540 580 Q640 560 740 580" stroke="#8a98cc" stroke-width="3" fill="none"/>'
    + crest(640, 420, 1.9) + sparks(26, 400, 880, 220, 560, '#ffe9a0', 11, (1.5, 3.5)))
# ---- danau: lambang tenggelam ----
S['danau'] = ('<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060820"/><stop offset="1" stop-color="#2a3a86"/></linearGradient>'
    '<linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c4592"/><stop offset="1" stop-color="#0a1038"/></linearGradient></defs>'
    '<rect width="1280" height="720" fill="url(#nsky)"/>' + stars(60, 8, 330) + '<circle cx="900" cy="150" r="60" fill="#eef4ff"/><circle cx="900" cy="150" r="190" fill="url(#cold)" opacity=".55"/>'
    '<path d="M0 360 L120 300 L250 350 L420 270 L560 350 L720 300 L900 360 L1080 290 L1280 350 V400 H0Z" fill="#10153c"/>'
    '<rect y="380" width="1280" height="340" fill="url(#lk)"/><path d="M850 400 L900 700 M880 400 L900 700 M920 400 L900 700" stroke="#eef4ff" stroke-width="10" opacity=".18" filter="url(#b4)"/>'
    + ''.join(f'<ellipse cx="560" cy="470" rx="{70+i*55}" ry="{16+i*11}" fill="none" stroke="#bfe6ff" stroke-width="{4-i*.7}" opacity="{.7-i*.17:.2f}"/>' for i in range(4))
    + crest(560, 505, .62, .75) + '<circle cx="560" cy="505" r="80" fill="url(#gold)" opacity=".35"/>'
    + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#dff2ff" stroke-width="3" opacity=".7"/>' for x, y, r in [(540,430,7),(580,400,5),(520,380,4),(600,350,6)]))
# ---- gerbang: reruntuhan Gerbang Batu saat Lucien datang ----
S['gerbang'] = ('<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1a52"/><stop offset=".6" stop-color="#8a5a9a"/><stop offset="1" stop-color="#f0a070"/></linearGradient></defs>'
    '<rect width="1280" height="720" fill="url(#gs)"/>' + stars(30, 12, 220)
    + '<path d="M0 470 Q300 410 640 460 T1280 450 V720 H0Z" fill="#2c2250"/><rect y="560" width="1280" height="160" fill="#1b1538"/>'
    '<polygon points="360,600 360,260 400,230 440,262 470,240 500,290 500,600" fill="#6a6f98" stroke="#1e2240" stroke-width="6" stroke-linejoin="round"/>'
    '<polygon points="780,600 780,300 820,270 850,320 890,280 920,330 920,600" fill="#5f6490" stroke="#1e2240" stroke-width="6" stroke-linejoin="round"/>'
    '<path d="M380 330 H480 M380 410 H480 M380 490 H480 M800 360 H900 M800 440 H900 M800 520 H900" stroke="#1e2240" stroke-width="3" opacity=".6"/>'
    '<polygon points="520,610 600,560 690,600 740,570 780,620 700,640 560,640" fill="#767ba4" stroke="#1e2240" stroke-width="5" stroke-linejoin="round"/>'
    '<polygon points="560,500 640,470 700,520 620,540" fill="#8a8fb8" stroke="#1e2240" stroke-width="5" transform="rotate(-18 620 500)"/>'
    '<rect y="470" width="1280" height="250" fill="url(#fog)"/><ellipse cx="300" cy="640" rx="320" ry="30" fill="#c9d4ff" opacity=".18" filter="url(#b10)"/><ellipse cx="1000" cy="650" rx="360" ry="30" fill="#c9d4ff" opacity=".16" filter="url(#b10)"/>')
# ---- duduk: api unggun, air minum ----
S['duduk'] = (base('bg_cave') + '<rect width="1280" height="720" fill="#12081c" opacity=".25"/><circle cx="640" cy="470" r="340" fill="url(#warm)" opacity=".85"/>'
    '<ellipse cx="640" cy="540" rx="200" ry="26" fill="#000" opacity=".4"/>'
    '<rect x="540" y="500" width="200" height="26" rx="12" fill="#5a3a22" stroke="#24150b" stroke-width="5" transform="rotate(-8 640 513)"/><rect x="540" y="500" width="200" height="26" rx="12" fill="#6e4829" stroke="#24150b" stroke-width="5" transform="rotate(8 640 513)"/>'
    + flame(640, 500, 1.3) + sparks(24, 560, 720, 150, 460, '#ffd27a', 14, (1.5, 3.5))
    + '<g transform="translate(430,520)"><path d="M-26-40 L26-40 L20 8 L-20 8Z" fill="#c9b79a" stroke="#3a2a1c" stroke-width="4"/><ellipse cx="0" cy="-40" rx="26" ry="7" fill="#8fd0ff" stroke="#3a2a1c" stroke-width="3"/></g>'
    '<g transform="translate(850,526)"><path d="M-26-40 L26-40 L20 8 L-20 8Z" fill="#c9b79a" stroke="#3a2a1c" stroke-width="4"/><ellipse cx="0" cy="-40" rx="26" ry="7" fill="#8fd0ff" stroke="#3a2a1c" stroke-width="3"/></g>')
# ---- duel: tantangan, percikan pedang ----
S['duel'] = ('<defs><linearGradient id="ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0c26"/><stop offset=".6" stop-color="#7a2a3a"/><stop offset="1" stop-color="#e0703c"/></linearGradient></defs>'
    '<rect width="1280" height="720" fill="url(#ds)"/><rect y="520" width="1280" height="200" fill="#2a1424"/>'
    '<ellipse cx="300" cy="560" rx="360" ry="40" fill="#d9a07a" opacity=".22" filter="url(#b10)"/><ellipse cx="1000" cy="570" rx="380" ry="40" fill="#d9a07a" opacity=".2" filter="url(#b10)"/>'
    + sword_(640, 330, 34) + sword_(640, 330, -34) + '<circle cx="640" cy="250" r="150" fill="url(#gold)" opacity=".7"/>'
    + ''.join(f'<line x1="640" y1="250" x2="{640+170*math.cos(a):.0f}" y2="{250+170*math.sin(a):.0f}" stroke="#fff6c0" stroke-width="5" stroke-linecap="round"/>' for a in [i*math.pi/6 for i in range(12)])
    + sparks(40, 400, 880, 80, 420, '#ffe9a0', 16))
# ---- pergi: jalan berkabut, lentera ----
S['pergi'] = ('<defs><linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0c26"/><stop offset="1" stop-color="#3a4a8a"/></linearGradient></defs>'
    '<rect width="1280" height="720" fill="url(#ps)"/>' + stars(40, 19, 260)
    + '<path d="M0 430 Q320 380 640 420 T1280 410 V720 H0Z" fill="#141a44"/>'
    + tree(120, 380, 1.2, '#0b1030') + tree(260, 410, .8, '#0b1030') + tree(1120, 380, 1.3, '#0b1030') + tree(980, 410, .8, '#0b1030')
    + '<path d="M520 720 Q600 560 630 430 L660 430 Q690 570 840 720Z" fill="#5a6aa8" opacity=".55"/><path d="M590 720 Q620 590 640 440 L650 440 Q665 590 730 720Z" fill="#7684c0" opacity=".35"/>'
    '<g transform="translate(470,430)"><rect x="-4" y="0" width="8" height="150" fill="#0b1030"/><rect x="-14" y="-30" width="28" height="34" rx="6" fill="#ffd27a" stroke="#0b1030" stroke-width="4"/><circle cx="0" cy="-12" r="110" fill="url(#warm)" opacity=".75"/></g>'
    '<rect y="400" width="1280" height="320" fill="url(#fog)"/><ellipse cx="400" cy="560" rx="420" ry="34" fill="#c9d4ff" opacity=".2" filter="url(#b10)"/><ellipse cx="900" cy="600" rx="420" ry="34" fill="#c9d4ff" opacity=".18" filter="url(#b10)"/>')

# jalankan: karung dan crest memakai dasar bg_cave (sudah ada)
for n, body in S.items():
    p = f'/tmp/bgc_{n}.svg'
    open(p, 'w').write(svg(body))
    subprocess.run(['rsvg-convert', '-w', str(W), '-h', str(H), '-o', f'{A}/bg_{n}.png', p], check=True)
    print('ok', n, os.path.getsize(f'{A}/bg_{n}.png') // 1024, 'KB')
