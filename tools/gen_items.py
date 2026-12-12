# Pembuat ikon equipment: python3 tools/gen_items.py  (butuh Pillow)
# Hasil: public/assets/items/{slot}_{tier}.png (10 slot x 7 tier, contoh helm_0 = Helm Usang, panah_3 = Busur Naga)
# dan satu ikon untuk tiap item khusus (nama file = kunci item di items.js, lihat SPECIAL di bawah).
# Ikon lama (helm.png, zirah.png, dst.) tidak diubah. Dipakai sebagai gambar slot kosong.
# Pilihan lain: python3 tools/gen_items.py helm_0 busur_3  -> hanya gambar yang disebut.
import math, os, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f'{ROOT}/public/assets/items'
os.makedirs(OUT, exist_ok=True)
SS = 4
N = 128
S = N * SS


def mix(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def shade(c, f):
    # f < 0 menggelapkan, f > 0 mencerahkan
    return mix(c[:3], (0, 0, 0), -f) if f < 0 else mix(c[:3], (255, 255, 255), f)


# ---------- latar bulat (meniru ikon lama) ----------
def make_bg():
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    px = im.load()
    cx, cy = 64 * SS, 61 * SS
    for y in range(S):
        for x in range(S):
            r = math.hypot(x - 64 * SS, y - 64 * SS) / SS
            if r > 61.6:
                continue
            if r > 58:
                col = (152, 132, 172)
            elif r > 56:
                col = (72, 58, 88)
            elif r > 54.5:
                col = (92, 76, 108)
            else:
                rr = math.hypot(x - cx, y - cy) / SS
                t = max(0, 1 - rr / 54) ** 1.25
                col = (int(24 + 52 * t), int(14 + 40 * t), int(36 + 64 * t))
            px[x, y] = col + (255,)
    return im


BG = None
CIRC = None


def circ_mask():
    m = Image.new('L', (S, S), 0)
    ImageDraw.Draw(m).ellipse([(64 - 55) * SS, (64 - 55) * SS, (64 + 55) * SS, (64 + 55) * SS], fill=255)
    return m


# ---------- kanvas gambar ----------
class Dr:
    def __init__(s, d, rot, sc=1.0):
        s.d = d
        s.rot = rot
        s.sc = sc

    def T(s, x, y):
        if s.sc != 1.0:
            x, y = 64 + (x - 64) * s.sc, 64 + (y - 64) * s.sc
        if s.rot:
            a = math.radians(s.rot)
            dx, dy = x - 64, y - 64
            x, y = 64 + dx * math.cos(a) - dy * math.sin(a), 64 + dx * math.sin(a) + dy * math.cos(a)
        return (x * SS, y * SS)

    def poly(s, pts, v=255):
        s.d.polygon([s.T(*p) for p in pts], fill=v)

    def ell(s, x0, y0, x1, y1, v=255, n=44, a0=0, a1=360):
        cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
        pts = [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
        s.poly(pts, v)

    def circ(s, x, y, r, v=255):
        s.ell(x - r, y - r, x + r, y + r, v)

    def rect(s, x0, y0, x1, y1, v=255):
        s.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], v)

    def rr(s, x0, y0, x1, y1, r, v=255):
        pts = []
        for (cx, cy, a) in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
            for i in range(9):
                an = math.radians(a + 90 * i / 8)
                pts.append((cx + r * math.cos(an), cy + r * math.sin(an)))
        s.poly(pts, v)

    def line(s, pts, w, v=255):
        q = [s.T(*p) for p in pts]
        s.d.line(q, fill=v, width=max(1, int(w * SS)), joint='curve')
        r = w * SS / 2
        for x, y in q:
            s.d.ellipse([x - r, y - r, x + r, y + r], fill=v)

    def arc(s, cx, cy, rx, ry, a0, a1, w, n=28, v=255):
        pts = [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
        s.line(pts, w, v)

    def ring(s, cx, cy, rx, ry, w, v=255):
        s.ell(cx - rx, cy - ry, cx + rx, cy + ry, v)
        s.ell(cx - rx + w, cy - ry + w, cx + rx - w, cy + ry - w, 0)


class Canvas:
    def __init__(s, rot=0, sc=1.0):
        s.sc = sc
        s.layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        s.mask = Image.new('L', (S, S), 0)
        s.rot = rot

    def _m(s, fn, rot=None):
        m = Image.new('L', (S, S), 0)
        fn(Dr(ImageDraw.Draw(m), s.rot if rot is None else rot, s.sc))
        return m

    def _paint(s, m, col):
        a = col[3] if len(col) == 4 else 255
        if a < 255:
            m = m.point(lambda v: v * a // 255)
        cl = Image.new('RGBA', (S, S), tuple(col[:3]) + (255,))
        cl.putalpha(m)
        s.layer = Image.alpha_composite(s.layer, cl)

    def _bevel(s, m, col):
        k = int(1.5 * SS) * 2 + 1
        er = m.filter(ImageFilter.MinFilter(k))
        rim = ImageChops.subtract(m, er)
        s._paint(rim, shade(col, -0.42) + (190,))
        d = int(1.7 * SS)
        hl = ImageChops.subtract(m, ImageChops.offset(m, d, d))
        hl = ImageChops.multiply(hl, er)
        s._paint(hl, shade(col, 0.5) + (190,))

    def part(s, col, fn, bevel=True, rot=None, acc=True):
        m = s._m(fn, rot)
        s._paint(m, col)
        if bevel:
            s._bevel(m, col)
        if acc:
            s.mask = ImageChops.lighter(s.mask, m)
        return m

    def deco(s, col, fn, clip=True, alpha=255, rot=None):
        m = s._m(fn, rot)
        if clip:
            m = ImageChops.multiply(m, s.mask)
        s._paint(m, tuple(col[:3]) + (alpha,))

    def cut(s, fn, rot=None):
        m = s._m(fn, rot)
        a = ImageChops.subtract(s.layer.getchannel('A'), m)
        s.layer.putalpha(a)
        s.mask = ImageChops.subtract(s.mask, m)

    def glow(s, cx, cy, r, col, alpha=150):
        m = Image.new('L', (S, S), 0)
        ImageDraw.Draw(m).ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=255)
        m = m.filter(ImageFilter.GaussianBlur(r * SS * 0.38))
        s._paint(m, tuple(col[:3]) + (alpha,))

    def finish(s, path):
        global BG, CIRC
        if BG is None:
            BG = make_bg()
            CIRC = circ_mask()
        lay = s.layer.copy()
        lay.putalpha(ImageChops.multiply(lay.getchannel('A'), CIRC))
        full = Image.alpha_composite(BG, lay).resize((N, N), Image.LANCZOS)
        full.save(path, optimize=True)
        return full


# ---------- bentuk bantu ----------
def feather(d, x, y, ang, L, w):
    a = math.radians(ang)
    ca, sa = math.cos(a), math.sin(a)
    px, py = -sa, ca

    def at(f, k):
        return (x + L * f * ca + px * w * k, y + L * f * sa + py * w * k)
    d.poly([(x, y), at(.3, .75), at(.7, 1.0), at(1.0, .35), at(1.04, 0), at(1.0, -.35), at(.7, -1.0), at(.3, -.75)])


def wing(c, cx, cy, side, s, col, col2, rot=None, angs=None, lens=None):
    # sayap berbulu: deret bulu belakang (gelap) lalu depan (terang)
    angs = angs or [-100, -78, -56, -34, -12, 10]
    lens = lens or [22, 28, 32, 31, 27, 20]
    for colr, k in ((col2, 1.0), (col, .76)):
        def fn(d, k=k):
            for a, L in zip(angs, lens):
                aa = a if side > 0 else 180 - a
                feather(d, cx, cy, aa, L * s * k, 4.2 * s * k)
        c.part(colr, fn, rot=rot, acc=False)


def star4(d, x, y, r, k=.22):
    d.poly([(x, y - r), (x + r * k, y - r * k), (x + r, y), (x + r * k, y + r * k), (x, y + r), (x - r * k, y + r * k), (x - r, y), (x - r * k, y - r * k)])


def sparkles(c, pts, col=(255, 255, 255)):
    for (x, y, r) in pts:
        c.part(col, lambda d, x=x, y=y, r=r: star4(d, x, y, r), bevel=False, rot=0, acc=False)


def rays(c, cx, cy, r0, r1, n, col, alpha=110, rot0=0):
    def fn(d):
        for i in range(n):
            a = math.radians(rot0 + 360 * i / n)
            b = math.radians(180 / n * .55)
            d.poly([(cx + r0 * math.cos(a - b), cy + r0 * math.sin(a - b)), (cx + r1 * math.cos(a), cy + r1 * math.sin(a)), (cx + r0 * math.cos(a + b), cy + r0 * math.sin(a + b))])
    c.deco(col, fn, clip=False, alpha=alpha, rot=0)


def cracks(c, P, lines, w=1.1, col=None):
    col = col or shade(P['dk'], -.55)
    c.deco(col, lambda d: [d.line(l, w) for l in lines])


def rust(c, P, seed, n=7, area=(30, 30, 98, 98), col=None):
    rg = random.Random(seed)
    col = col or P.get('rust', (150, 80, 42))

    def fn(d):
        for _ in range(n):
            x = rg.uniform(area[0], area[2])
            y = rg.uniform(area[1], area[3])
            rx = rg.uniform(2.5, 6)
            d.ell(x - rx, y - rx * rg.uniform(.6, 1), x + rx, y + rx * rg.uniform(.6, 1))
    c.deco(col, fn, alpha=210)
    c.deco(shade(col, -.35), fn, alpha=0)


def aura(c, P, t, cx=64, cy=62, r=44):
    # lingkaran cahaya di belakang item tier tinggi
    if t == 4:
        c.glow(cx, cy, r, (255, 226, 120), 170)
        rays(c, cx, cy, 14, 52, 14, (255, 236, 150), 70)
    elif t == 5:
        c.glow(cx, cy, r, (120, 200, 255), 160)
    elif t == 6:
        c.glow(cx, cy, r, (255, 130, 230), 175)
        c.glow(cx, cy, r * .6, (190, 140, 255), 90)
    elif t == 3:
        c.glow(cx, cy, r * .85, (255, 90, 40), 70)


# ---------- palet per tier ----------
PAL = [
    dict(nm='Usang', base=(128, 112, 100), lt=(176, 156, 134), dk=(78, 66, 58), tr=(150, 104, 58), gem=(120, 108, 100), lea=(98, 74, 54), lea2=(72, 54, 42), rust=(164, 86, 44)),
    dict(nm='Besi', base=(136, 146, 164), lt=(196, 204, 218), dk=(86, 94, 112), tr=(150, 112, 70), gem=(108, 150, 210), lea=(132, 92, 56), lea2=(98, 66, 40)),
    dict(nm='Perak', base=(214, 222, 238), lt=(250, 252, 255), dk=(136, 150, 180), tr=(96, 146, 232), gem=(80, 210, 244), lea=(72, 94, 150), lea2=(48, 66, 112)),
    dict(nm='Naga', base=(166, 38, 44), lt=(230, 90, 76), dk=(88, 18, 30), tr=(240, 188, 72), gem=(255, 130, 40), lea=(96, 26, 30), lea2=(62, 16, 22)),
    dict(nm='Cahaya', base=(246, 214, 108), lt=(255, 248, 206), dk=(204, 150, 52), tr=(255, 255, 238), gem=(255, 255, 255), lea=(250, 236, 196), lea2=(214, 180, 110)),
    dict(nm='Langit', base=(98, 172, 242), lt=(196, 230, 255), dk=(46, 102, 194), tr=(255, 255, 255), gem=(120, 255, 238), lea=(236, 246, 255), lea2=(160, 196, 240)),
    dict(nm='Keabadian', base=(208, 112, 232), lt=(255, 176, 242), dk=(122, 52, 164), tr=(255, 228, 152), gem=(255, 255, 255), lea=(96, 44, 128), lea2=(66, 28, 94)),
]
for _p in PAL:
    _p.setdefault('rust', (164, 86, 44))
GOLD = (236, 190, 76)
WHITE = (255, 255, 255)
INKC = (30, 24, 54)


# =====================================================================
# SLOT: PEDANG (digambar tegak, lalu diputar 40 derajat)
# =====================================================================
def draw_sword(c, P, t, kind=None):
    aura(c, P, t)
    B = {
        0: [(57, 84), (56, 68), (58, 63), (56, 53), (58, 47), (57, 33), (61, 25), (63, 29), (66, 19), (70, 31), (70, 43), (72, 49), (70, 61), (71, 69), (71, 84)],
        1: [(57, 84), (57, 22), (64, 6), (71, 22), (71, 84)],
        2: [(56, 84), (56, 19), (64, 3), (72, 19), (72, 84)],
        3: [(57, 86), (57, 38), (51, 33), (58, 30), (57, 17), (64, 3), (71, 17), (70, 30), (77, 33), (71, 38), (71, 86)],
        4: [(54, 86), (54, 24), (64, 2), (74, 24), (74, 86)],
        5: [(58, 86), (58, 28), (61, 13), (64, 2), (67, 13), (70, 28), (70, 86)],
        6: [(55, 86), (55, 28), (64, 1), (73, 28), (73, 86)],
    }
    if kind == 'tumpul':
        pts = [(55, 86), (55, 30), (58, 22), (70, 22), (73, 30), (73, 86)]
        base = (140, 138, 142)
    elif kind == 'belati':
        pts = [(57, 70), (55, 52), (58, 40), (63, 28), (66, 16), (68, 34), (72, 48), (71, 70)]
        base = (126, 168, 98)
    elif kind == 'makam':
        pts = [(56, 86), (55, 60), (57, 44), (56, 26), (64, 3), (72, 26), (71, 44), (73, 60), (72, 86)]
        base = (86, 112, 120)
    elif kind == 'gerbang':
        pts = [(50, 88), (50, 24), (56, 12), (72, 12), (78, 24), (78, 88)]
        base = (132, 124, 112)
    else:
        pts = B[t]
        base = P['base']
    wing_t = (t == 5 and not kind)
    if wing_t:
        wing(c, 70, 84, 1, .8, WHITE, P['lt'], angs=[-110, -92, -74, -56, -38], lens=[20, 26, 28, 26, 20])
        wing(c, 58, 84, -1, .8, WHITE, P['lt'], angs=[-110, -92, -74, -56, -38], lens=[20, 26, 28, 26, 20])
    if t == 6 and not kind:
        c.part(GOLD, lambda d: d.ring(64, 86, 24, 9, 2.6), rot=40, acc=False)
    c.part(base, lambda d: d.poly(pts))
    c.deco(shade(base, -.3), lambda d: d.rect(64, 0, 80, 120), alpha=120)
    mid = (pts[0][0] + pts[-1][0]) / 2
    # alur tengah
    if kind == 'tumpul':
        c.deco(shade(base, -.4), lambda d: d.line([(64, 34), (64, 80)], 1.8))
        c.deco(shade(base, .5), lambda d: d.line([(58, 30), (58, 82)], 1.2), alpha=150)
        c.cut(lambda d: d.poly([(70, 22), (73, 30), (71, 31), (68, 22)]))
        c.deco((92, 90, 96), lambda d: d.poly([(55, 24), (73, 24), (73, 30), (70, 22), (58, 22), (55, 30)]), alpha=0)
    elif kind == 'belati':
        c.deco(shade(base, -.45), lambda d: d.line([(63, 24), (63, 66)], 1.4))
        c.deco((200, 230, 150), lambda d: d.line([(58, 56), (60, 40), (64, 28)], 1.2), alpha=190)
        c.cut(lambda d: d.poly([(55, 52), (58, 49), (56, 46)]))
        c.cut(lambda d: d.poly([(72, 48), (68, 46), (70, 42)]))
    elif kind == 'makam':
        c.deco((150, 200, 190), lambda d: [d.line([(64, 14), (64, 40)], 1.3), d.line([(64, 52), (60, 58), (68, 64), (62, 70), (66, 78)], 1.3)], alpha=230)
        c.deco((70, 120, 70), lambda d: [d.circ(57, 70, 3), d.circ(68, 54, 2.4), d.circ(60, 36, 2)], alpha=200)
    elif kind == 'gerbang':
        c.deco((80, 74, 66), lambda d: [d.line([(54, 36), (74, 36)], 1.4), d.line([(54, 60), (74, 60)], 1.4)], alpha=200)
        c.deco((250, 190, 70), lambda d: [d.line([(64, 20), (64, 30)], 2), d.line([(58, 46), (64, 52), (70, 46)], 1.8), d.line([(64, 52), (64, 72)], 1.8)], alpha=240)
        c.deco((96, 140, 70), lambda d: [d.circ(52, 84, 4), d.circ(76, 16 + 70, 3), d.circ(54, 30, 3)], alpha=190)
        cracks(c, dict(dk=(130, 120, 108)), [[(72, 14), (68, 28), (72, 34)], [(52, 62), (56, 70), (52, 78)]])
    elif t == 0:
        rust(c, P, 11, 8, (54, 30, 74, 86))
        cracks(c, P, [[(61, 52), (64, 60), (62, 70)], [(68, 36), (65, 44), (68, 50)]])
    elif t == 1:
        c.deco(P['dk'], lambda d: d.line([(64, 22), (64, 78)], 2))
        c.deco(P['lt'], lambda d: d.line([(59, 24), (59, 80)], 1.3), alpha=170)
    elif t == 2:
        c.deco(P['tr'], lambda d: d.line([(64, 18), (64, 78)], 2.4))
        c.deco(P['lt'], lambda d: d.line([(59, 20), (59, 80)], 1.4))
    elif t == 3:
        c.deco(P['tr'], lambda d: [d.line([(57, 38), (57, 84)], 1.8), d.line([(71, 38), (71, 84)], 1.8)])
        c.deco((255, 150, 60), lambda d: d.line([(64, 14), (64, 80)], 2.6))
        c.deco(P['lt'], lambda d: d.line([(60, 20), (60, 80)], 1.1), alpha=150)
    elif t == 4:
        c.deco(WHITE, lambda d: d.line([(64, 10), (64, 80)], 3))
        c.deco(P['dk'], lambda d: [d.line([(54, 26), (54, 86)], 1.4), d.line([(74, 26), (74, 86)], 1.4)], alpha=200)
    elif t == 5:
        c.deco(P['lt'], lambda d: d.line([(64, 10), (64, 80)], 2.2))
        c.deco(WHITE, lambda d: d.arc(64, 54, 3, 6, -90, 270, 1.3), alpha=230)
    elif t == 6:
        c.deco(P['lt'], lambda d: [d.poly([(55, 28), (64, 1), (64, 86), (55, 86)])], alpha=150)
        c.deco(WHITE, lambda d: [d.line([(64, 8), (64, 80)], 1.6), d.line([(59, 40), (64, 30), (69, 40)], 1.3)], alpha=230)
    # --- pangkal / guard ---
    if kind == 'tumpul':
        c.part((96, 72, 50), lambda d: d.rr(46, 86, 82, 93, 3))
    elif kind == 'belati':
        c.part((92, 70, 50), lambda d: d.poly([(50, 71), (78, 71), (76, 78), (52, 78)]))
    elif kind == 'makam':
        c.part((176, 170, 150), lambda d: d.poly([(42, 90), (50, 84), (64, 88), (78, 84), (86, 90), (78, 94), (64, 92), (50, 94)]))
    elif kind == 'gerbang':
        c.part((100, 94, 84), lambda d: d.rr(44, 88, 84, 97, 3))
    elif t == 0:
        c.part(P['tr'], lambda d: d.poly([(45, 86), (82, 84), (84, 91), (66, 92), (62, 90), (46, 92)]))
        c.deco(P['rust'], lambda d: d.circ(52, 89, 3), alpha=220)
    elif t == 1:
        c.part(P['dk'], lambda d: d.rr(44, 85, 84, 93, 3))
        c.deco(P['tr'], lambda d: [d.circ(49, 89, 1.5), d.circ(79, 89, 1.5)])
    elif t == 2:
        c.part(P['base'], lambda d: d.poly([(40, 82), (50, 86), (64, 84), (78, 86), (88, 82), (84, 92), (64, 94), (44, 92)]))
        c.part(P['gem'], lambda d: d.circ(64, 89, 3.6))
    elif t == 3:
        c.part(P['dk'], lambda d: d.poly([(36, 76), (46, 84), (58, 86), (64, 90), (70, 86), (82, 84), (92, 76), (88, 90), (74, 94), (64, 96), (54, 94), (40, 90)]))
        c.deco(P['tr'], lambda d: [d.line([(40, 82), (52, 90)], 1.6), d.line([(88, 82), (76, 90)], 1.6)])
        c.part(P['gem'], lambda d: d.circ(64, 90, 3.8))
    elif t == 4:
        c.part(P['base'], lambda d: d.poly([(44, 86), (52, 82), (64, 86), (76, 82), (84, 86), (78, 94), (64, 96), (50, 94)]))
        c.part(WHITE, lambda d: d.circ(64, 90, 4.4))
    elif t == 5:
        c.part(P['dk'], lambda d: d.rr(50, 85, 78, 93, 3))
        c.part(P['gem'], lambda d: d.circ(64, 89, 3.6))
    elif t == 6:
        c.part(P['dk'], lambda d: d.rr(48, 85, 80, 93, 3))
        c.part(WHITE, lambda d: d.circ(64, 89, 3.8))
    # --- gagang dan ujung ---
    gy0 = 93 if kind != 'belati' else 78
    gy1 = 108 if kind != 'belati' else 98
    if kind == 'belati':
        gy0, gy1 = 78, 100
    gcol = P['lea']
    if kind == 'tumpul':
        gcol = (126, 92, 58)
    if kind == 'belati':
        gcol = (170, 160, 130)
    if kind == 'makam':
        gcol = (70, 52, 46)
    if kind == 'gerbang':
        gcol = (86, 72, 58)
    c.part(gcol, lambda d: d.rr(60, gy0, 68, gy1, 2))
    c.deco(shade(gcol, -.45), lambda d: [d.line([(58, y), (70, y + 4)], 1.2) for y in range(gy0, gy1, 5)])
    if t == 0 and not kind:
        c.cut(lambda d: d.poly([(60, 103), (64, 101), (68, 104), (68, 108), (60, 108)]))
    if kind == 'makam':
        c.part((220, 214, 196), lambda d: d.circ(64, 112, 7))
        c.deco((60, 50, 56), lambda d: [d.circ(61, 111, 1.8), d.circ(67, 111, 1.8), d.rect(62, 114.5, 66, 117)])
    elif kind == 'belati':
        c.part((120, 100, 70), lambda d: d.circ(64, 103, 3.6))
    elif kind == 'gerbang':
        c.part((100, 94, 84), lambda d: d.circ(64, 112, 6.5))
    elif kind == 'tumpul':
        c.part((100, 96, 100), lambda d: d.circ(64, 112, 5.5))
    else:
        pc = {0: P['rust'], 1: P['dk'], 2: P['gem'], 3: GOLD, 4: WHITE, 5: P['gem'], 6: GOLD}[t]
        c.part(pc, lambda d: d.circ(64, 112, 5.6))
    if t >= 4 and not kind:
        sparkles(c, [(30, 30, 5), (100, 88, 4), (96, 24, 3)] if t == 6 else [(34, 90, 4), (96, 30, 4)], WHITE)
    if t == 3 and not kind:
        c.part((255, 170, 70), lambda d: [d.circ(64, 60, 0.1)], bevel=False, acc=False)


# =====================================================================
# SLOT: HELM
# =====================================================================
def draw_helm(c, P, t, kind=None):
    aura(c, P, t, 64, 60, 46)
    base = P['base']
    if kind == 'topi':
        draw_topi(c, P)
        return
    if t == 5:
        wing(c, 36, 56, -1, 1.0, WHITE, P['lt'])
        wing(c, 92, 56, 1, 1.0, WHITE, P['lt'])
    if t == 3:
        # tanduk naga
        c.part(P['tr'], lambda d: d.poly([(36, 48), (26, 36), (22, 18), (30, 28), (38, 34), (46, 40)]))
        c.part(P['tr'], lambda d: d.poly([(92, 48), (102, 36), (106, 18), (98, 28), (90, 34), (82, 40)]))
    if t == 6:
        # mahkota kristal
        for (x, y, h) in ((46, 30, 22), (64, 22, 32), (82, 30, 22)):
            c.part(P['lt'], lambda d, x=x, y=y, h=h: d.poly([(x - 6, y + 14), (x, y - h + 18), (x + 6, y + 14)]))
    if kind == 'karat':
        base = (122, 120, 126)
    dome = lambda d: (d.ell(34, 22, 94, 82), d.poly([(34, 52), (94, 52), (92, 90), (78, 100), (50, 100), (36, 90)]))
    c.part(base, dome)
    c.deco(shade(base, -.3), lambda d: d.rect(64, 0, 100, 120), alpha=110)
    # alis dan punggungan
    ridge = P['dk'] if t < 4 else P['tr']
    c.part(shade(base, .12), lambda d: d.poly([(60, 22), (68, 22), (68, 54), (60, 54)]), bevel=False)
    # celah pandang
    c.part((26, 20, 40), lambda d: d.poly([(38, 58), (90, 58), (88, 70), (74, 70), (70, 76), (58, 76), (54, 70), (40, 70)]), bevel=False)
    if t == 3:
        c.part((255, 150, 50), lambda d: [d.poly([(42, 62), (56, 62), (54, 67), (44, 67)]), d.poly([(72, 62), (86, 62), (84, 67), (74, 67)])], bevel=False)
    c.part(shade(base, -.1), lambda d: d.poly([(60, 70), (68, 70), (68, 96), (60, 96)]), bevel=True)
    c.deco(P['dk'], lambda d: [d.circ(x, 88, 1.3) for x in (44, 50, 78, 84)])
    # rim
    c.deco(P['tr'] if t > 1 else P['dk'], lambda d: d.line([(36, 52), (92, 52)], 2.2))
    if kind == 'karat':
        rust(c, P, 5, 12, (36, 28, 92, 98), (150, 78, 38))
        rust(c, P, 6, 6, (36, 28, 92, 98), (116, 58, 30))
        c.deco(P['tr'], lambda d: [d.circ(x, 56, 1.6) for x in (40, 52, 76, 88)], alpha=0)
    elif t == 0:
        # rusak: penyok, retak, bolong, rusak sebagian
        c.cut(lambda d: d.poly([(78, 24), (90, 34), (84, 40), (88, 50), (76, 46), (72, 36)]))
        c.cut(lambda d: d.poly([(34, 78), (40, 86), (36, 94), (44, 100), (34, 100)]))
        c.cut(lambda d: d.poly([(94, 76), (88, 84), (94, 96), (98, 90)]))
        rust(c, P, 3, 9, (36, 28, 92, 98))
        cracks(c, P, [[(50, 26), (46, 38), (52, 46), (48, 56)], [(84, 56), (80, 64), (86, 74)]], 1.3)
        c.deco(P['dk'], lambda d: d.ell(40, 34, 54, 48), alpha=110)
    elif t == 1:
        c.deco(P['lt'], lambda d: d.line([(42, 36), (50, 30)], 1.8), alpha=190)
        c.deco(P['tr'], lambda d: [d.circ(x, 56, 1.4) for x in (42, 54, 74, 86)])
    elif t == 2:
        c.part((70, 120, 230), lambda d: d.poly([(60, 16), (68, 16), (72, 6), (66, 2), (58, 8)]), bevel=True)
        c.part(P['gem'], lambda d: d.circ(64, 44, 4.4))
        c.deco(P['tr'], lambda d: [d.line([(40, 36), (52, 28)], 1.6), d.line([(88, 36), (76, 28)], 1.6)])
    elif t == 3:
        # sirip naga di atas helm + sisik
        c.part(P['dk'], lambda d: d.poly([(56, 24), (60, 8), (64, 18), (68, 4), (72, 18), (76, 8), (80, 26)]))
        c.deco(P['tr'], lambda d: [d.arc(64, 34 + 8 * i, 8 + 6 * i, 6, 0, 180, 1.1) for i in range(3)], alpha=180)
        c.part(P['gem'], lambda d: d.circ(64, 44, 3.6))
    elif t == 4:
        c.part(WHITE, lambda d: d.poly([(60, 18), (68, 18), (72, 6), (64, 0), (56, 6)]))
        c.deco(P['tr'], lambda d: [d.line([(38, 38), (50, 28)], 1.8), d.line([(90, 38), (78, 28)], 1.8)])
        c.part(WHITE, lambda d: d.circ(64, 44, 4))
        c.part((255, 236, 150), lambda d: d.ring(64, 12, 18, 5, 2.2), rot=0, acc=False)
    elif t == 5:
        c.part(WHITE, lambda d: d.poly([(60, 20), (64, 6), (68, 20)]))
        c.part(P['gem'], lambda d: d.circ(64, 44, 4))
        c.deco(P['tr'], lambda d: d.line([(40, 36), (52, 28)], 1.6))
    elif t == 6:
        c.part(GOLD, lambda d: d.ring(64, 8, 22, 6, 2.4), rot=0, acc=False)
        c.part(WHITE, lambda d: d.circ(64, 44, 4.4))
        c.deco(P['tr'], lambda d: [d.line([(40, 38), (52, 30)], 1.6), d.line([(88, 38), (76, 30)], 1.6)])
        sparkles(c, [(28, 30, 5), (102, 44, 4), (96, 90, 3)])
    if t == 3:
        sparkles(c, [], WHITE)


def draw_topi(c, P):
    # Topi Kulit Tikus: topi kulit dengan telinga bulat dan jahitan
    L = (128, 90, 56)
    c.part(L, lambda d: (d.ell(32, 36, 96, 100), d.poly([(32, 70), (96, 70), (98, 92), (86, 100), (42, 100), (30, 92)])))
    c.deco(shade(L, -.3), lambda d: d.rect(64, 0, 100, 120), alpha=110)
    c.part(shade(L, .05), lambda d: d.circ(40, 40, 11))
    c.part(shade(L, .05), lambda d: d.circ(88, 40, 11))
    c.part((214, 150, 140), lambda d: d.circ(40, 41, 6), bevel=False)
    c.part((214, 150, 140), lambda d: d.circ(88, 41, 6), bevel=False)
    c.deco(shade(L, -.5), lambda d: [d.line([(64, 40), (64, 70)], 1.2)])
    c.deco((236, 210, 160), lambda d: [d.line([(64, 40 + 5 * i), (64, 43 + 5 * i)], 1.4) for i in range(6)], alpha=230)
    c.part((88, 60, 38), lambda d: d.rr(30, 70, 98, 82, 5))
    c.deco((236, 210, 160), lambda d: [d.circ(x, 76, 1.4) for x in range(38, 96, 9)], alpha=230)
    c.part((88, 60, 38), lambda d: d.poly([(32, 82), (50, 82), (50, 104), (40, 108), (34, 100)]))
    c.part((88, 60, 38), lambda d: d.poly([(96, 82), (78, 82), (78, 104), (88, 108), (94, 100)]))
    c.deco((230, 190, 150), lambda d: [d.circ(60, 62, 1.5), d.circ(68, 62, 1.5)], alpha=0)
    cracks(c, dict(dk=L), [[(52, 52), (56, 60)]], 1.0)




def orb(c, x, y, r, col, rot=None):
    c.part(col, lambda d: d.circ(x, y, r), rot=rot)
    c.deco(shade(col, -.35), lambda d: d.ell(x - r, y, x + r, y + r * 1.3), alpha=110, rot=rot)
    c.deco(WHITE, lambda d: d.circ(x - r * .35, y - r * .35, r * .28), alpha=230, rot=rot)


# =====================================================================
# SLOT: BUSUR (tegak, diputar -15 derajat)
# =====================================================================
def bow_curve(y0=17, y1=111, amp=44, x0=38):
    return [(x0 + amp * ((y - 64) / 56) ** 2, y) for y in [y0 + (y1 - y0) * i / 28 for i in range(29)]]


def draw_bow(c, P, t, kind=None):
    aura(c, P, t)
    cur = bow_curve()
    wood = {0: (128, 94, 58), 1: (132, 92, 56), 2: P['base'], 3: P['base'], 4: P['base'], 5: P['base'], 6: P['base']}[t]
    strc = {0: (210, 196, 170), 1: (236, 230, 214), 2: (200, 236, 255), 3: GOLD, 4: WHITE, 5: WHITE, 6: (255, 240, 200)}[t]
    if t == 5:
        wing(c, 40, 64, -1, .9, WHITE, P['lt'], angs=[-150, -130, -110, -90, -70, -50], lens=[20, 26, 28, 28, 24, 18])
    if t == 6:
        c.part(GOLD, lambda d: d.ring(40, 64, 13, 26, 2.4), acc=False)
    # tali
    top, bot = cur[0], cur[-1]
    if t == 0:
        c.part(strc, lambda d: [d.line([(bot[0], bot[1]), (80, 96), (74, 84)], 1.4), d.line([(cur[4][0], cur[4][1]), (82, 36), (78, 44)], 1.4)], bevel=False, acc=False)
    else:
        if t == 4:
            c.glow(86, 64, 14, (255, 250, 200), 120)
        c.part(strc, lambda d: d.line([top, bot], 1.5 if t != 4 else 2.2), bevel=False, acc=False)
    # lengan busur
    seg = cur if t != 0 else cur[5:]
    c.part(wood, lambda d: d.line(seg, 6.4))
    c.deco(shade(wood, .35), lambda d: d.line([(x - 1.6, y) for x, y in seg], 1.5), alpha=190)
    if t == 0:
        # lengan atas patah: serpihan
        c.part(wood, lambda d: d.poly([(cur[5][0] - 3, cur[5][1]), (cur[5][0] + 4, cur[5][1] - 2), (cur[5][0] + 1, cur[5][1] - 9), (cur[5][0] - 4, cur[5][1] - 4)]), bevel=False)
        cracks(c, P, [[(40, 56), (44, 62), (40, 68)], [(48, 92), (52, 98), (50, 104)]], 1.1, (70, 48, 30))
        c.deco((90, 62, 38), lambda d: d.line([(cur[20][0], cur[20][1]), (cur[24][0], cur[24][1])], 3), alpha=140)
    # pegangan
    gcol = {0: P['lea2'], 1: P['lea'], 2: P['lea'], 3: P['lea2'], 4: P['dk'], 5: P['dk'], 6: P['dk']}[t]
    c.part(gcol, lambda d: d.rr(33, 52, 47, 76, 3))
    c.deco(shade(gcol, -.45), lambda d: [d.line([(33, y), (47, y + 3)], 1.2) for y in range(54, 76, 5)])
    if t == 1:
        for tp in (cur[2], cur[-3]):
            c.part(P['base'], lambda d, tp=tp: d.rr(tp[0] - 5, tp[1] - 3, tp[0] + 5, tp[1] + 3, 2))
        c.part(P['base'], lambda d: d.rr(33, 49, 47, 54, 2))
        c.part(P['base'], lambda d: d.rr(33, 74, 47, 79, 2))
    elif t == 2:
        c.part(P['gem'], lambda d: d.circ(40, 64, 3.6))
        c.deco(P['tr'], lambda d: [d.arc(40 + 0, 64, 0.1, 0.1, 0, 1, 1)], alpha=0)
        c.part(P['base'], lambda d: [d.poly([(cur[0][0] - 6, cur[0][1] + 2), (cur[0][0] + 8, cur[0][1] - 6), (cur[0][0] + 4, cur[0][1] + 6)]), d.poly([(cur[-1][0] - 6, cur[-1][1] - 2), (cur[-1][0] + 8, cur[-1][1] + 6), (cur[-1][0] + 4, cur[-1][1] - 6)])])
    elif t == 3:
        for sgn, tip in ((1, cur[0]), (-1, cur[-1])):
            def H(d, pts, sgn=sgn, tip=tip):
                d.poly([(tip[0] + x, tip[1] + sgn * y) for x, y in pts])
            c.part(P['dk'], lambda d: H(d, [(-6, 9), (-4, -2), (6, -9), (17, -4), (13, 2), (7, 4), (3, 11)]))
            c.part(P['tr'], lambda d: H(d, [(-3, -1), (-9, -11), (5, -6)]))
            c.part(P['gem'], lambda d: d.circ(tip[0] + 6, tip[1] - sgn * 3, 1.9), bevel=False)
        c.deco(P['tr'], lambda d: [d.arc(39, 64 + k, 6, 4, 0, 180, 1.1) for k in (-6, 0, 6)], alpha=0)
    elif t == 4:
        c.part(WHITE, lambda d: d.circ(40, 64, 3.8))
        c.deco(P['tr'], lambda d: d.line([(x + 1.5, y) for x, y in cur], 1.2), alpha=200)
        c.part(P['base'], lambda d: [d.poly([(cur[0][0] - 6, cur[0][1] + 2), (cur[0][0] + 8, cur[0][1] - 6), (cur[0][0] + 4, cur[0][1] + 6)]), d.poly([(cur[-1][0] - 6, cur[-1][1] - 2), (cur[-1][0] + 8, cur[-1][1] + 6), (cur[-1][0] + 4, cur[-1][1] - 6)])])
    elif t == 5:
        c.part(P['gem'], lambda d: d.circ(40, 64, 3.6))
    elif t == 6:
        c.part(WHITE, lambda d: d.circ(40, 64, 4))
        c.deco(P['lt'], lambda d: d.line([(x + 1.8, y) for x, y in cur], 1.4), alpha=210)
        sparkles(c, [(104, 30, 5), (100, 100, 4), (22, 90, 4), (16, 30, 3)])
    if t in (4, 5):
        sparkles(c, [(100, 100, 4), (20, 36, 4)])


# =====================================================================
# SLOT: TONGKAT SIHIR (tegak, diputar 30 derajat)
# =====================================================================
def draw_staff(c, P, t, kind=None):
    aura(c, P, t)
    sh_col = {0: (112, 84, 56), 1: (128, 90, 56), 2: P['base'], 3: P['dk'], 4: P['base'], 5: P['lt'], 6: P['tr']}[t]
    if kind == 'jamur':
        sh_col = (126, 92, 62)
    if t == 5 and not kind:
        wing(c, 70, 34, 1, .78, WHITE, P['lt'], angs=[-120, -98, -76, -54, -32], lens=[16, 22, 26, 24, 18])
        wing(c, 58, 34, -1, .78, WHITE, P['lt'], angs=[-120, -98, -76, -54, -32], lens=[16, 22, 26, 24, 18])
    if t == 6 and not kind:
        c.part(GOLD, lambda d: d.ring(64, 28, 26, 9, 2.4), acc=False)
    # batang
    if t == 0 and not kind:
        c.part(sh_col, lambda d: d.line([(64, 120), (62, 96), (66, 80), (62, 62), (64, 50)], 5.4))
        cracks(c, P, [[(64, 90), (62, 98)], [(65, 70), (63, 76)]], 1.0, (64, 44, 28))
        c.cut(lambda d: d.poly([(60, 100), (64, 96), (63, 104)]))
    else:
        c.part(sh_col, lambda d: d.rr(61, 44, 67, 122, 3))
        c.deco(shade(sh_col, .35), lambda d: d.line([(62.4, 48), (62.4, 120)], 1.1), alpha=190)
    if kind == 'jamur':
        c.deco((170, 130, 90), lambda d: [d.line([(60, y), (68, y + 4)], 1.2) for y in range(70, 118, 8)], alpha=160)
        # topi jamur
        c.part((200, 70, 90), lambda d: (d.ell(36, 12, 92, 54), d.poly([(36, 33), (92, 33), (88, 46), (40, 46)])))
        c.deco((236, 220, 230), lambda d: [d.circ(50, 26, 4), d.circ(70, 20, 3.4), d.circ(80, 34, 3), d.circ(58, 38, 2.6)])
        c.deco((120, 30, 60), lambda d: d.rect(64, 0, 100, 60), alpha=90)
        c.part((232, 220, 196), lambda d: d.poly([(54, 44), (74, 44), (70, 58), (58, 58)]))
        c.deco((150, 240, 170), lambda d: [d.circ(40, 62, 2), d.circ(86, 56, 2.4), d.circ(30, 44, 1.8), d.circ(96, 40, 1.8)], clip=False, alpha=220)
        return
    # kepala
    if t == 0:
        c.part((126, 116, 112), lambda d: d.poly([(54, 48), (60, 40), (72, 36), (74, 48), (66, 52)]))
        c.part((132, 126, 132), lambda d: d.poly([(58, 22), (70, 18), (76, 32), (70, 40), (60, 38)]))
        c.deco(shade((132, 126, 132), -.4), lambda d: d.rect(66, 0, 100, 60), alpha=110)
        cracks(c, P, [[(62, 22), (66, 30), (62, 36)], [(70, 30), (74, 26)]], 1.1, (60, 52, 60))
        c.part((84, 60, 40), lambda d: [d.poly([(52, 46), (58, 36), (60, 48)]), d.poly([(72, 48), (78, 34), (74, 50)])])
    elif t == 1:
        c.part(P['dk'], lambda d: [d.poly([(52, 52), (50, 30), (56, 14), (58, 36)]), d.poly([(76, 52), (78, 30), (72, 14), (70, 36)]), d.rr(56, 46, 72, 54, 2)])
        orb(c, 64, 30, 11, P['gem'])
        c.part(P['dk'], lambda d: d.rr(60, 118, 68, 124, 2))
    elif t == 2:
        c.part(P['base'], lambda d: d.arc(64, 30, 17, 17, 20, 160, 4.4))
        c.part(P['base'], lambda d: d.poly([(54, 52), (74, 52), (70, 44), (58, 44)]))
        orb(c, 64, 28, 11, P['gem'])
        c.part(P['base'], lambda d: [d.poly([(46, 16), (54, 22), (50, 30)]), d.poly([(82, 16), (74, 22), (78, 30)])])
    elif t == 3:
        # cakar naga memegang bola api
        for dx, ang in ((-1, 0), (1, 0)):
            c.part(P['tr'], lambda d, dx=dx: d.poly([(64 + dx * 5, 52), (64 + dx * 17, 36), (64 + dx * 14, 14), (64 + dx * 8, 4), (64 + dx * 8, 20), (64 + dx * 10, 36), (64 + dx * 2, 48)]))
        c.part(P['tr'], lambda d: d.poly([(60, 46), (64, 8), (68, 46)]), bevel=False)
        orb(c, 64, 28, 10, (255, 120, 40))
        c.part(P['base'], lambda d: [d.poly([(58, 70), (50, 64), (58, 60)]), d.poly([(70, 90), (78, 84), (70, 80)])])
    elif t == 4:
        orb(c, 64, 28, 12, WHITE)
        c.part(P['base'], lambda d: [d.poly([(64, 4), (68, 16), (60, 16)]), d.poly([(64, 52), (68, 42), (60, 42)]), d.poly([(36, 28), (50, 24), (50, 32)]), d.poly([(92, 28), (78, 24), (78, 32)])])
        c.part(P['dk'], lambda d: d.rr(56, 44, 72, 52, 2))
    elif t == 5:
        orb(c, 64, 28, 11, P['gem'])
        c.part(WHITE, lambda d: d.rr(56, 44, 72, 52, 2))
    elif t == 6:
        orb(c, 64, 28, 13, WHITE)
        c.glow(64, 28, 15, (255, 190, 250), 140)
        c.part(P['base'], lambda d: [d.poly([(64, 48), (70, 56), (64, 62), (58, 56)])])
        sparkles(c, [(30, 20, 5), (98, 40, 4), (36, 94, 3)])
    if t in (4, 5):
        sparkles(c, [(98, 94, 4), (30, 60, 3)] if t == 4 else [(98, 94, 4)])


# =====================================================================
# SLOT: CINCIN
# =====================================================================
def draw_ring(c, P, t, kind=None):
    aura(c, P, t, 64, 62, 44)
    band = {0: P['tr'], 1: P['dk'], 2: P['base'], 3: P['tr'], 4: P['base'], 5: P['lt'], 6: P['tr']}[t]
    gem = P['gem']
    if kind == 'aldervane':
        band = GOLD
    if kind == 'laba':
        band = (66, 64, 78)
    if t == 5 and not kind:
        wing(c, 74, 50, 1, .7, WHITE, P['lt'], angs=[-100, -80, -60, -40, -20], lens=[14, 20, 22, 20, 15])
        wing(c, 54, 50, -1, .7, WHITE, P['lt'], angs=[-100, -80, -60, -40, -20], lens=[14, 20, 22, 20, 15])
    if t == 6 and not kind:
        c.part(GOLD, lambda d: d.ring(64, 26, 17, 5, 2.2), rot=0, acc=False)
    c.part(band, lambda d: d.ring(64, 82, 29, 27, 9))
    c.deco(shade(band, .5), lambda d: d.arc(64, 82, 24, 22, 190, 250, 1.8), alpha=200)
    if kind == 'aldervane':
        c.part(shade(GOLD, -.1), lambda d: d.rr(40, 28, 88, 66, 7))
        c.part((54, 76, 170), lambda d: d.rr(45, 33, 83, 61, 5))
        c.deco(WHITE, lambda d: [d.poly([(64, 38), (66.6, 45), (74, 45), (68, 49.4), (70.4, 56), (64, 52), (57.6, 56), (59.8, 49.4), (54, 45), (61.4, 45)])], alpha=240)
        c.deco(GOLD, lambda d: d.line([(48, 36), (80, 36)], 1.0), alpha=200)
        return
    if kind == 'laba':
        c.deco((200, 206, 226), lambda d: [d.arc(64, 82, 24 + 0, 22, 0, 360, 0.9, 40)], alpha=0)
        c.deco((210, 214, 234), lambda d: [d.line([(40, 66), (88, 98)], .9), d.line([(88, 66), (40, 98)], .9), d.line([(64, 55), (64, 109)], .9), d.line([(35, 82), (93, 82)], .9)], alpha=220)
        c.deco((210, 214, 234), lambda d: [d.arc(64, 82, 24, 22, 0, 360, .9, 40), d.arc(64, 82, 31, 29, 0, 360, .8, 40)], alpha=200, clip=False)
        # laba-laba kecil di atas
        c.part((28, 24, 36), lambda d: (d.ell(53, 34, 75, 56), d.circ(64, 30, 6)))
        for sgn in (-1, 1):
            c.part((28, 24, 36), lambda d, s=sgn: [d.line([(64 + s * 8, 44), (64 + s * 20, 34), (64 + s * 26, 46)], 2.2), d.line([(64 + s * 8, 48), (64 + s * 22, 48), (64 + s * 28, 60)], 2.2), d.line([(64 + s * 6, 38), (64 + s * 16, 26), (64 + s * 22, 24)], 2.2)], bevel=False, acc=False)
        c.deco((255, 70, 70), lambda d: [d.circ(61.5, 29, 1.6), d.circ(66.5, 29, 1.6)], clip=False)
        c.deco((190, 50, 60), lambda d: d.poly([(64, 42), (67, 47), (64, 52), (61, 47)]), clip=False, alpha=220)
        return
    if t == 0:
        c.cut(lambda d: d.poly([(32, 94), (42, 84), (50, 100), (38, 108)]))
        rust(c, P, 2, 7, (36, 56, 92, 108))
        cracks(c, P, [[(88, 76), (84, 84), (88, 90)]], 1.0)
    elif t == 1:
        c.deco(P['tr'], lambda d: [d.circ(40, 82, 1.6), d.circ(88, 82, 1.6)])
    elif t == 2:
        c.deco(P['gem'], lambda d: [d.circ(40, 86, 1.6), d.circ(88, 86, 1.6)], alpha=220)
    elif t == 3:
        c.part(P['dk'], lambda d: [d.poly([(34, 70), (28, 58), (40, 64)]), d.poly([(94, 70), (100, 58), (88, 64)]), d.poly([(46, 104), (44, 114), (54, 108)]), d.poly([(82, 104), (84, 114), (74, 108)])])
        c.deco(P['dk'], lambda d: [d.arc(64, 82, 29 - 4.5, 27 - 4.5, 200 + 20 * i, 240 + 20 * i, 1.8) for i in range(3)], alpha=210)
    elif t == 4:
        c.deco(WHITE, lambda d: [d.circ(38, 88, 1.8), d.circ(90, 88, 1.8)], alpha=240)
    elif t == 5:
        c.deco(P['gem'], lambda d: [d.circ(38, 88, 1.8), d.circ(90, 88, 1.8)], alpha=240)
    elif t == 6:
        c.deco(WHITE, lambda d: [d.circ(38, 88, 1.8), d.circ(90, 88, 1.8)], alpha=240)
    # pengait dan batu
    if t == 0:
        c.part(P['dk'], lambda d: d.poly([(54, 62), (62, 38), (70, 40), (74, 62)]))
        c.part((124, 120, 126), lambda d: d.poly([(56, 56), (60, 42), (68, 42), (72, 54), (66, 60)]))
        c.cut(lambda d: d.poly([(66, 42), (72, 46), (70, 52)]))
        cracks(c, P, [[(61, 44), (63, 52), (60, 58)]], 1.1, (70, 64, 70))
    elif t == 1:
        c.part(P['dk'], lambda d: d.rr(52, 44, 76, 66, 3))
        c.part(gem, lambda d: d.rr(56, 40, 72, 58, 3))
        c.deco(WHITE, lambda d: d.circ(60, 45, 2), alpha=200)
    elif t == 2:
        c.part(P['dk'], lambda d: d.poly([(50, 64), (56, 52), (72, 52), (78, 64)]))
        c.part(gem, lambda d: d.poly([(64, 24), (80, 38), (72, 56), (56, 56), (48, 38)]))
        c.deco(shade(gem, .6), lambda d: d.poly([(64, 24), (80, 38), (64, 38)]), alpha=200)
        c.deco(shade(gem, -.3), lambda d: d.poly([(48, 38), (64, 38), (64, 56), (56, 56)]), alpha=150)
    elif t == 3:
        c.part(P['dk'], lambda d: [d.poly([(52, 64), (46, 40), (54, 50), (56, 60)]), d.poly([(76, 64), (82, 40), (74, 50), (72, 60)])])
        orb(c, 64, 46, 12, gem)
    elif t == 4:
        c.part(P['dk'], lambda d: d.poly([(50, 64), (56, 52), (72, 52), (78, 64)]))
        c.part(WHITE, lambda d: d.poly([(64, 22), (82, 38), (72, 58), (56, 58), (46, 38)]))
        c.deco(P['lt'], lambda d: d.poly([(64, 22), (82, 38), (64, 40)]), alpha=230)
        c.deco((255, 226, 130), lambda d: d.poly([(46, 38), (64, 40), (56, 58)]), alpha=190)
        sparkles(c, [(26, 40, 5), (100, 34, 4), (100, 100, 3)])
    elif t == 5:
        c.part(P['dk'], lambda d: d.poly([(50, 64), (56, 52), (72, 52), (78, 64)]))
        c.part(gem, lambda d: d.poly([(64, 26), (78, 40), (72, 56), (56, 56), (50, 40)]))
        c.deco(WHITE, lambda d: d.poly([(64, 26), (78, 40), (64, 40)]), alpha=190)
        sparkles(c, [(98, 96, 4), (30, 100, 3)])
    elif t == 6:
        c.part(P['dk'], lambda d: d.poly([(48, 64), (54, 52), (74, 52), (80, 64)]))
        c.part(WHITE, lambda d: d.poly([(64, 24), (84, 40), (74, 58), (54, 58), (44, 40)]))
        c.deco((255, 160, 240), lambda d: d.poly([(64, 24), (84, 40), (64, 42)]), alpha=210)
        c.deco((190, 140, 255), lambda d: d.poly([(44, 40), (64, 42), (54, 58)]), alpha=190)
        sparkles(c, [(24, 44, 5), (104, 62, 4), (96, 104, 4)])


# =====================================================================
# SLOT: SARUNG TANGAN
# =====================================================================
def draw_glove(c, P, t, kind=None):
    aura(c, P, t, 64, 62, 44)
    mat = {0: P['lea'], 1: P['lea'], 2: P['base'], 3: P['base'], 4: P['base'], 5: P['base'], 6: P['base']}[t]
    cuff = {0: P['lea2'], 1: P['base'], 2: P['dk'], 3: P['dk'], 4: P['tr'], 5: P['dk'], 6: P['dk']}[t]
    if t == 5:
        wing(c, 36, 96, -1, .62, WHITE, P['lt'], angs=[-150, -130, -110, -90, -70], lens=[16, 22, 24, 22, 16])
        wing(c, 92, 96, 1, .62, WHITE, P['lt'], angs=[-150, -130, -110, -90, -70], lens=[16, 22, 24, 22, 16])
    tops = [(40, 26), (53, 19), (66, 17), (79, 22)]
    # jempol
    c.part(mat, lambda d: d.poly([(40, 74), (26, 66), (22, 54), (28, 50), (36, 58), (46, 62)]))
    # jari-jari
    for i, (x, y) in enumerate(tops):
        if t == 3:
            c.part(mat, lambda d, x=x, y=y: d.poly([(x, y + 6), (x + 5.5, y - 14), (x + 11, y + 6), (x + 11, 56), (x, 56)]))
        else:
            c.part(mat, lambda d, x=x, y=y: d.rr(x, y, x + 11.5, 58, 5))
    c.part(mat, lambda d: d.rr(38, 48, 92, 92, 8))
    c.part(cuff, lambda d: d.poly([(36, 88), (94, 88), (98, 114), (32, 114)]))
    c.deco(shade(mat, -.3), lambda d: d.rect(76, 0, 100, 120), alpha=100)
    c.deco(shade(cuff, -.4), lambda d: [d.line([(34, 100), (96, 100)], 1.4)], alpha=200)
    if t == 0:
        # sarung tangan kulit sobek
        c.cut(lambda d: d.poly([(40, 24), (48, 30), (44, 38), (38, 34)]))
        c.cut(lambda d: d.poly([(64, 66), (72, 62), (76, 72), (68, 78)]))
        c.cut(lambda d: d.poly([(34, 114), (40, 106), (46, 114)]))
        c.cut(lambda d: d.poly([(78, 114), (84, 108), (90, 114)]))
        c.deco((226, 206, 160), lambda d: [d.line([(52, 52), (52, 56)], 1.1), d.line([(54, 62), (60, 62)], 1.1), d.line([(46, 70), (56, 74)], 1.1)], alpha=240)
        cracks(c, P, [[(82, 60), (86, 70)]], 1.0, (50, 34, 24))
    elif t == 1:
        c.part(P['base'], lambda d: d.rr(40, 46, 90, 58, 4))
        c.deco(P['dk'], lambda d: [d.circ(x, 52, 1.3) for x in (46, 58, 70, 82)])
        c.deco(P['tr'], lambda d: d.rr(36, 106, 94, 109, 1), alpha=220)
    elif t == 2:
        c.part(P['tr'], lambda d: d.rr(40, 60, 90, 66, 2))
        c.deco(P['dk'], lambda d: [d.line([(x, 20), (x, 58)], 1.0) for x in (51.5, 64.5, 77.5)], alpha=160)
        c.part(P['gem'], lambda d: d.circ(64, 78, 4.4))
    elif t == 3:
        c.part(P['tr'], lambda d: [d.poly([(40, 56), (50, 56), (45, 64)]), d.poly([(53, 56), (63, 56), (58, 64)]), d.poly([(66, 56), (76, 56), (71, 64)]), d.poly([(79, 56), (89, 56), (84, 64)])])
        c.deco(P['dk'], lambda d: [d.arc(64, 70 + 5 * k, 12 + 8 * k, 4, 0, 180, 1.1) for k in range(3)], alpha=200)
        c.part(P['dk'], lambda d: [d.poly([(32, 112), (24, 100), (38, 104)]), d.poly([(98, 112), (106, 100), (92, 104)])])
        c.part(P['gem'], lambda d: d.circ(64, 100, 3.6), bevel=False)
    elif t == 4:
        c.part(WHITE, lambda d: d.circ(64, 72, 6.5))
        c.deco(P['dk'], lambda d: [d.line([(x, 22), (x, 58)], 1.0) for x in (51.5, 64.5, 77.5)], alpha=170)
        sparkles(c, [(98, 36, 5), (24, 90, 4)])
    elif t == 5:
        c.part(P['gem'], lambda d: d.circ(64, 72, 5))
        c.deco(P['dk'], lambda d: [d.line([(x, 22), (x, 58)], 1.0) for x in (51.5, 64.5, 77.5)], alpha=170)
    elif t == 6:
        for (x, y) in tops:
            c.part(P['lt'], lambda d, x=x, y=y: d.poly([(x + 1, y + 8), (x + 5.8, y - 2), (x + 10.5, y + 8)]), bevel=False)
        c.part(WHITE, lambda d: d.circ(64, 72, 6))
        c.part(GOLD, lambda d: d.ring(64, 14, 22, 5, 2.2), rot=0, acc=False)
        sparkles(c, [(100, 52, 5), (22, 96, 4), (100, 100, 3)])


# =====================================================================
# SLOT: SEPATU (profil menghadap kanan)
# =====================================================================
def draw_boot(c, P, t, kind=None):
    aura(c, P, t, 64, 62, 44)
    mat = {0: P['lea'], 1: P['lea'], 2: P['base'], 3: P['base'], 4: P['base'], 5: P['base'], 6: P['base']}[t]
    sole = {0: P['lea2'], 1: P['lea2'], 2: P['dk'], 3: P['dk'], 4: P['dk'], 5: P['dk'], 6: P['dk']}[t]
    if t == 5:
        wing(c, 42, 74, -1, .72, WHITE, P['lt'], angs=[-160, -140, -120, -100, -80], lens=[16, 22, 26, 24, 18])
    body = [(40, 16), (72, 16), (73, 66), (90, 74), (106, 88), (108, 100), (38, 100), (38, 78)]
    c.part(mat, lambda d: d.poly(body))
    c.deco(shade(mat, -.3), lambda d: d.rect(56, 0, 120, 120), alpha=70)
    c.part(sole, lambda d: d.poly([(36, 98), (108, 98), (108, 108), (92, 110), (56, 110), (50, 116), (34, 116), (34, 106)]))
    c.part(shade(mat, -.15), lambda d: d.rr(38, 16, 74, 28, 4))
    c.deco(shade(mat, .35), lambda d: d.line([(44, 34), (44, 76)], 1.4), alpha=170)
    if t == 0:
        c.cut(lambda d: d.poly([(92, 80), (104, 88), (108, 96), (98, 98), (90, 90)]))
        c.cut(lambda d: d.poly([(38, 16), (46, 16), (42, 24), (38, 22)]))
        c.cut(lambda d: d.poly([(66, 16), (74, 16), (72, 22), (68, 28)]))
        c.cut(lambda d: d.poly([(56, 106), (74, 100), (80, 110), (64, 114)]))
        c.part(shade(P['lea'], .25), lambda d: d.rr(46, 44, 64, 60, 2), bevel=True)
        c.deco((226, 206, 160), lambda d: [d.line([(46, 44), (64, 44)], 1.0), d.line([(46, 60), (64, 60)], 1.0), d.line([(46, 44), (46, 60)], 1.0), d.line([(64, 44), (64, 60)], 1.0)], clip=False, alpha=230)
        cracks(c, P, [[(60, 74), (66, 84), (62, 92)]], 1.0, (50, 34, 24))
    elif t == 1:
        c.part(P['base'], lambda d: d.poly([(86, 76), (92, 74), (108, 88), (108, 100), (88, 100)]))
        c.part(P['lea2'], lambda d: [d.rr(38, 38, 74, 44, 2), d.rr(38, 56, 74, 62, 2)])
        c.deco(P['tr'], lambda d: [d.circ(46, 41, 1.5), d.circ(46, 59, 1.5)])
    elif t == 2:
        c.part(P['tr'], lambda d: d.rr(38, 20, 74, 26, 2))
        c.part(P['base'], lambda d: d.poly([(84, 74), (92, 72), (108, 88), (108, 100), (86, 100)]))
        c.part(P['gem'], lambda d: d.circ(56, 52, 4.2))
    elif t == 3:
        c.part(P['tr'], lambda d: [d.poly([(100, 90), (116, 96), (104, 102)]), d.poly([(34, 56), (22, 50), (36, 46)]), d.poly([(34, 74), (22, 74), (36, 66)])])
        c.part(P['dk'], lambda d: d.poly([(40, 16), (46, 4), (52, 16)]))
        c.deco(P['dk'], lambda d: [d.arc(56, 46 + 12 * k, 10, 4, 0, 180, 1.1) for k in range(3)], alpha=200)
        c.part(P['gem'], lambda d: d.circ(56, 40, 3.6), bevel=False)
    elif t == 4:
        c.part(WHITE, lambda d: d.circ(56, 44, 4.6))
        c.deco(P['tr'], lambda d: d.line([(40, 30), (72, 30)], 1.6), alpha=220)
        sparkles(c, [(98, 38, 5), (24, 90, 4)])
    elif t == 5:
        c.part(P['gem'], lambda d: d.circ(56, 44, 4))
        c.part(WHITE, lambda d: d.rr(38, 20, 74, 25, 2))
    elif t == 6:
        c.part(WHITE, lambda d: d.circ(56, 46, 5))
        c.part(GOLD, lambda d: d.ring(56, 8, 22, 5, 2.2), rot=0, acc=False)
        sparkles(c, [(100, 40, 5), (24, 40, 4), (100, 104, 3)])


# =====================================================================
# SLOT: SABUK
# =====================================================================
def draw_belt(c, P, t, kind=None):
    aura(c, P, t, 64, 64, 44)
    mat = {0: P['lea'], 1: P['lea'], 2: P['lea'], 3: P['lea'], 4: P['lea'], 5: P['lea'], 6: P['lea']}[t]
    bk = {0: P['rust'], 1: P['base'], 2: P['base'], 3: GOLD, 4: GOLD, 5: P['base'], 6: GOLD}[t]
    if t == 5:
        wing(c, 46, 64, -1, .62, WHITE, P['lt'], angs=[-170, -150, -130, -110, -90], lens=[14, 20, 24, 22, 16], rot=0)
        wing(c, 82, 64, 1, .62, WHITE, P['lt'], angs=[-170, -150, -130, -110, -90], lens=[14, 20, 24, 22, 16], rot=0)
    if t == 0:
        c.part(mat, lambda d: d.poly([(10, 52), (60, 52), (60, 76), (10, 76)]))
        c.part(mat, lambda d: d.poly([(72, 52), (92, 52), (94, 58), (90, 62), (96, 68), (92, 76), (72, 76)]))
        c.part(mat, lambda d: d.poly([(92, 58), (112, 74), (118, 96), (110, 98), (104, 82), (90, 70)]))
        c.cut(lambda d: d.poly([(10, 52), (16, 52), (12, 56), (10, 62)]))
        c.deco((226, 206, 160), lambda d: [d.line([(14, 56), (56, 56)], 1.0), d.line([(14, 72), (56, 72)], 1.0)], alpha=220)
        c.deco((226, 206, 160), lambda d: [d.line([(74, 56), (88, 56)], 1.0), d.line([(74, 72), (88, 72)], 1.0)], alpha=220)
        c.cut(lambda d: [d.circ(22, 64, 1.8), d.circ(30, 64, 1.8), d.circ(38, 64, 1.8)])
        c.part(bk, lambda d: (d.rr(44, 40, 76, 88, 4), d.rr(50, 48, 70, 80, 2, 0)))
        c.cut(lambda d: d.poly([(60, 40), (70, 44), (66, 52)]))
        rust(c, P, 9, 6, (44, 40, 76, 88))
        cracks(c, P, [[(48, 44), (52, 54)]], 1.0)
        return
    c.part(mat, lambda d: d.rr(8, 52, 120, 76, 5))
    c.deco(shade(mat, -.3), lambda d: d.rect(0, 70, 128, 80), alpha=100)
    stitch = (236, 214, 164) if t < 4 else shade(mat, -.4)
    c.deco(stitch, lambda d: [d.line([(x, 56), (x + 4, 56)], 1.0) for x in range(10, 118, 8)] + [d.line([(x, 72), (x + 4, 72)], 1.0) for x in range(10, 118, 8)], alpha=220)
    stud = {1: P['base'], 2: P['base'], 3: GOLD, 4: GOLD, 5: P['gem'], 6: WHITE}[t]
    c.deco(stud, lambda d: [d.circ(x, 64, 2.1) for x in (16, 28, 100, 112)])
    if t == 3:
        c.deco(P['dk'], lambda d: [d.arc(x, 62, 6, 5, 0, 180, 1.1) for x in (20, 100)], alpha=200)
    # gesper
    if t == 1:
        c.part(bk, lambda d: (d.rr(46, 42, 82, 86, 4), d.rr(54, 50, 74, 78, 2, 0)))
        c.part(P['dk'], lambda d: d.rr(60, 56, 68, 84, 2))
    elif t == 2:
        c.part(bk, lambda d: (d.rr(44, 42, 84, 86, 5), d.rr(54, 50, 74, 78, 2, 0)))
        c.part(P['gem'], lambda d: d.circ(64, 64, 6.5))
        c.part(P['tr'], lambda d: d.rr(60, 78, 68, 86, 2))
    elif t == 3:
        # gesper kepala naga
        c.part(P['dk'], lambda d: d.poly([(40, 44), (50, 40), (78, 40), (88, 44), (86, 62), (80, 80), (64, 90), (48, 80), (42, 62)]))
        c.part(GOLD, lambda d: [d.poly([(46, 46), (38, 34), (56, 42)]), d.poly([(82, 46), (90, 34), (72, 42)])])
        c.part(P['gem'], lambda d: [d.circ(54, 60, 3.2), d.circ(74, 60, 3.2)], bevel=False)
        c.part(GOLD, lambda d: d.poly([(58, 72), (70, 72), (66, 82), (62, 82)]))
        c.deco(GOLD, lambda d: d.line([(64, 44), (64, 56)], 1.4))
    elif t == 4:
        c.part(GOLD, lambda d: d.circ(64, 64, 20))
        c.part(WHITE, lambda d: d.circ(64, 64, 11))
        c.deco(P['dk'], lambda d: [d.line([(64 + 15 * math.cos(math.radians(a)), 64 + 15 * math.sin(math.radians(a))), (64 + 24 * math.cos(math.radians(a)), 64 + 24 * math.sin(math.radians(a)))], 2.2) for a in range(0, 360, 45)], clip=False)
        sparkles(c, [(100, 38, 5), (24, 92, 4)])
    elif t == 5:
        c.part(P['dk'], lambda d: d.rr(46, 44, 82, 84, 6))
        c.part(WHITE, lambda d: d.rr(52, 50, 76, 78, 4))
        c.part(P['gem'], lambda d: d.circ(64, 64, 5))
    elif t == 6:
        # gesper tak terhingga (angka delapan rebah)
        c.part(GOLD, lambda d: (d.ring(52, 64, 15, 12, 5), d.ring(76, 64, 15, 12, 5)))
        c.part(WHITE, lambda d: d.circ(64, 64, 5))
        sparkles(c, [(100, 38, 5), (22, 88, 4), (104, 92, 3)])


# =====================================================================
# SLOT: CELANA
# =====================================================================
def draw_pants(c, P, t, kind=None):
    aura(c, P, t, 64, 62, 44)
    mat = {0: (112, 92, 76), 1: P['base'], 2: P['base'], 3: P['base'], 4: P['base'], 5: P['base'], 6: P['base']}[t]
    belt = {0: P['lea2'], 1: P['lea'], 2: P['dk'], 3: GOLD, 4: P['tr'], 5: P['dk'], 6: GOLD}[t]
    if t == 5:
        wing(c, 30, 30, -1, .6, WHITE, P['lt'], angs=[-160, -140, -120, -100, -80], lens=[14, 20, 24, 22, 16])
        wing(c, 98, 30, 1, .6, WHITE, P['lt'], angs=[-160, -140, -120, -100, -80], lens=[14, 20, 24, 22, 16])
    L = [(32, 34), (65, 34), (63, 62), (58, 108), (36, 108)]
    R = [(63, 34), (96, 34), (92, 108), (70, 108), (65, 62)]
    if t == 0:
        L = [(32, 34), (65, 34), (63, 62), (58, 100), (54, 108), (50, 102), (46, 110), (40, 102), (36, 108)]
        R = [(63, 34), (96, 34), (92, 100), (86, 108), (80, 100), (74, 106), (70, 98), (65, 62)]
    c.part(mat, lambda d: d.poly(L))
    c.part(shade(mat, -.1), lambda d: d.poly(R))
    c.deco(shade(mat, -.3), lambda d: d.rect(78, 0, 100, 128), alpha=80)
    c.deco(shade(mat, -.5), lambda d: d.line([(64, 40), (64, 62)], 1.4), alpha=220)
    c.part(belt, lambda d: d.rr(30, 22, 98, 38, 4))
    c.deco(shade(belt, .35), lambda d: d.line([(34, 26), (94, 26)], 1.3), alpha=190)
    if t == 0:
        c.cut(lambda d: d.poly([(40, 56), (50, 52), (52, 62), (44, 68)]))
        c.part((86, 112, 150), lambda d: d.rr(78, 66, 92, 80, 2), bevel=True)
        c.deco((236, 214, 160), lambda d: [d.line([(78, 66), (92, 66)], 1.0), d.line([(78, 80), (92, 80)], 1.0), d.line([(78, 66), (78, 80)], 1.0), d.line([(92, 66), (92, 80)], 1.0)], clip=False, alpha=230)
        c.cut(lambda d: d.poly([(32, 22), (38, 22), (34, 28)]))
        cracks(c, P, [[(44, 82), (48, 92)]], 1.0, (60, 44, 34))
    elif t == 1:
        c.part(P['dk'], lambda d: [d.rr(36, 66, 60, 80, 4), d.rr(68, 66, 92, 80, 4)])
        c.deco(P['tr'], lambda d: [d.circ(x, 73, 1.4) for x in (42, 54, 74, 86)])
        c.deco(P['lt'], lambda d: [d.line([(38, 94), (58, 94)], 1.0), d.line([(70, 94), (90, 94)], 1.0)], alpha=160)
    elif t == 2:
        c.deco(P['tr'], lambda d: [d.line([(46, 40), (42, 106)], 2.4), d.line([(84, 40), (86, 106)], 2.4)])
        c.part(P['gem'], lambda d: d.circ(64, 30, 3.4), bevel=False)
    elif t == 3:
        c.deco(P['dk'], lambda d: [d.arc(x, y, 7, 6, 0, 180, 1.1) for x in (44, 56, 72, 84) for y in (50, 64, 78, 92)], alpha=190)
        c.part(GOLD, lambda d: d.rr(36, 98, 58, 104, 2))
        c.part(GOLD, lambda d: d.rr(70, 98, 92, 104, 2))
        c.part(P['dk'], lambda d: [d.poly([(32, 76), (24, 70), (34, 68)]), d.poly([(96, 76), (104, 70), (94, 68)])])
        c.part(P['gem'], lambda d: d.circ(64, 30, 3.4), bevel=False)
    elif t == 4:
        c.deco(WHITE, lambda d: [d.line([(64, 40), (64, 62)], 2), d.line([(48, 40), (44, 106)], 1.6), d.line([(80, 40), (84, 106)], 1.6)], alpha=230)
        c.part(WHITE, lambda d: d.circ(64, 30, 3.6))
        sparkles(c, [(100, 52, 5), (22, 80, 4)])
    elif t == 5:
        c.part(WHITE, lambda d: [d.circ(x, 106, 6) for x in (40, 50, 60)] + [d.circ(x, 106, 6) for x in (72, 82, 92)])
        c.part(P['gem'], lambda d: d.circ(64, 30, 3.4), bevel=False)
    elif t == 6:
        c.deco(P['lt'], lambda d: [d.line([(48, 40), (44, 106)], 1.6), d.line([(80, 40), (84, 106)], 1.6)], alpha=210)
        c.part(WHITE, lambda d: d.circ(64, 30, 3.8))
        sparkles(c, [(100, 46, 5), (24, 70, 4), (96, 100, 3)])


# =====================================================================
# SLOT: ZIRAH
# =====================================================================
def draw_armor(c, P, t, kind=None):
    aura(c, P, t, 64, 62, 46)
    mat = P['base']
    if kind == 'penjaga':
        mat = (112, 118, 112)
    if kind == 'pemburu':
        mat = (82, 120, 72)
    if kind == 'jubah':
        draw_cloak(c, P)
        return
    if t == 5 and not kind:
        wing(c, 28, 40, -1, .78, WHITE, P['lt'], angs=[-120, -100, -80, -60, -40, -20], lens=[16, 22, 26, 26, 22, 16])
        wing(c, 100, 40, 1, .78, WHITE, P['lt'], angs=[-120, -100, -80, -60, -40, -20], lens=[16, 22, 26, 26, 22, 16])
    torso = [(34, 36), (48, 26), (80, 26), (94, 36), (90, 62), (86, 100), (76, 110), (52, 110), (42, 100), (38, 62)]
    if kind == 'pemburu':
        c.part((122, 84, 52), lambda d: d.poly([(36, 100), (92, 100), (98, 116), (30, 116)]))
    if t == 3 and not kind:
        for sgn in (-1, 1):
            c.part(P['dk'], lambda d, s=sgn: d.poly([(64 + s * 32, 40), (64 + s * 52, 36), (64 + s * 50, 14), (64 + s * 40, 28), (64 + s * 34, 24)]))
    c.part(mat, lambda d: d.poly(torso))
    c.deco(shade(mat, -.3), lambda d: d.rect(66, 0, 110, 128), alpha=90)
    # bahu
    sh = P['dk'] if t not in (4, 6) else P['base']
    if kind == 'pemburu':
        sh = (112, 80, 50)
    if kind == 'penjaga':
        sh = (84, 88, 86)
    left = lambda d: d.ell(18, 28, 50, 58)
    right = lambda d: d.ell(78, 28, 110, 58)
    if t == 0 and not kind:
        c.part(sh, lambda d: d.poly([(78, 34), (90, 26), (106, 30), (112, 42), (108, 52), (96, 58), (82, 54)]))
    else:
        c.part(sh, left)
        c.part(sh, right)
    # leher
    c.part((24, 18, 38), lambda d: d.ell(54, 20, 74, 38, a0=0, a1=180), bevel=False)
    # garis pelat
    c.deco(shade(mat, -.45), lambda d: [d.line([(40, 70), (88, 70)], 1.4), d.line([(42, 88), (86, 88)], 1.4)], alpha=210)
    c.deco(shade(mat, .4), lambda d: [d.line([(44, 40), (42, 62)], 1.4)], alpha=180)
    if kind == 'penjaga':
        c.deco((90, 130, 82), lambda d: [d.circ(44, 96, 5), d.circ(84, 64, 4), d.circ(70, 104, 3.4), d.circ(48, 52, 3)], alpha=200)
        c.part((150, 96, 60), lambda d: d.rr(48, 44, 80, 64, 3))
        c.part((100, 220, 190), lambda d: d.poly([(64, 46), (70, 54), (64, 62), (58, 54)]))
        c.deco((66, 40, 30), lambda d: [d.line([(40, 82), (88, 82)], 1.4)])
        c.deco(P['dk'], lambda d: [d.circ(x, 54, 1.3) for x in (51, 77)], alpha=0)
        cracks(c, dict(dk=mat), [[(60, 76), (66, 86), (62, 98)]], 1.1)
        return
    if kind == 'pemburu':
        c.part((122, 84, 52), lambda d: d.poly([(50, 26), (60, 60), (70, 60), (80, 26), (74, 26), (65, 50), (56, 26)]))
        c.part((236, 232, 220), lambda d: [d.poly([(36, 30), (50, 24), (56, 34), (46, 40)]), d.poly([(92, 30), (78, 24), (72, 34), (82, 40)])])
        c.deco((236, 214, 160), lambda d: [d.line([(40, 94), (88, 94)], 1.2)], alpha=220)
        c.part((122, 84, 52), lambda d: d.rr(40, 72, 88, 82, 2))
        c.part((236, 214, 160), lambda d: d.rr(60, 70, 68, 84, 1.5))
        # panah di dada
        c.deco((236, 232, 210), lambda d: [d.line([(54, 94), (76, 78)], 1.8), d.poly([(76, 78), (74, 84), (70, 78)])], alpha=0)
        return
    if t == 0:
        c.cut(lambda d: d.poly([(54, 56), (64, 50), (72, 58), (66, 68), (56, 66)]))
        c.cut(lambda d: d.poly([(86, 100), (92, 110), (84, 112)]))
        c.cut(lambda d: d.poly([(36, 40), (34, 36), (40, 32)]))
        rust(c, P, 4, 10, (36, 28, 92, 108))
        cracks(c, P, [[(48, 30), (44, 44), (50, 54)], [(70, 74), (76, 84), (72, 96)]], 1.3)
        c.deco(P['lea'], lambda d: [d.line([(46, 108), (44, 118)], 2), d.line([(58, 110), (60, 120)], 2)], clip=False)
    elif t == 1:
        c.deco(P['tr'], lambda d: [d.circ(x, 38, 1.6) for x in (44, 84)] + [d.circ(x, 80, 1.4) for x in (46, 82)])
        c.part(P['lea'], lambda d: d.rr(40, 60, 88, 68, 2), bevel=True)
        c.part(P['base'], lambda d: d.rr(61, 58, 67, 70, 1))
    elif t == 2:
        c.part(P['tr'], lambda d: d.poly([(64, 44), (70, 56), (64, 66), (58, 56)]))
        c.deco(P['tr'], lambda d: [d.line([(38, 36), (50, 28)], 1.6), d.line([(90, 36), (78, 28)], 1.6)])
        c.deco(P['dk'], lambda d: d.circ(64, 96, 2), alpha=0)
    elif t == 3:
        c.deco(P['dk'], lambda d: [d.arc(x, y, 7, 6, 0, 180, 1.1) for x in (46, 58, 70, 82) for y in (80, 94)], alpha=200)
        # kepala naga di dada
        c.part(GOLD, lambda d: d.poly([(48, 42), (56, 46), (64, 44), (72, 46), (80, 42), (76, 56), (68, 66), (64, 70), (60, 66), (52, 56)]))
        c.part(P['dk'], lambda d: [d.poly([(54, 52), (60, 54), (56, 58)]), d.poly([(74, 52), (68, 54), (72, 58)])], bevel=False)
        c.part(P['gem'], lambda d: d.circ(64, 60, 2.6), bevel=False)
    elif t == 4:
        c.part(WHITE, lambda d: d.circ(64, 54, 9))
        c.deco(P['dk'], lambda d: [d.line([(64 + 12 * math.cos(math.radians(a)), 54 + 12 * math.sin(math.radians(a))), (64 + 18 * math.cos(math.radians(a)), 54 + 18 * math.sin(math.radians(a)))], 2) for a in range(0, 360, 45)], clip=False)
        sparkles(c, [(104, 22, 5), (24, 102, 4)])
    elif t == 5:
        c.part(P['gem'], lambda d: d.poly([(64, 42), (72, 54), (64, 68), (56, 54)]))
        c.deco(WHITE, lambda d: d.poly([(64, 42), (72, 54), (64, 54)]), alpha=190)
    elif t == 6:
        c.part(GOLD, lambda d: (d.ring(56, 56, 9, 7, 3), d.ring(72, 56, 9, 7, 3)))
        c.part(GOLD, lambda d: d.ring(64, 8, 22, 5, 2.2), rot=0, acc=False)
        sparkles(c, [(104, 56, 5), (24, 90, 4), (102, 100, 3)])


def draw_cloak(c, P):
    # Jubah Bangsawan Lusuh: jubah ungu pudar, sobek, ada tambalan dan jepit emas pudar
    col = (96, 78, 128)
    c.part(col, lambda d: d.poly([(40, 24), (88, 24), (100, 52), (108, 100), (100, 112), (92, 104), (84, 114), (74, 104), (64, 114), (54, 104), (44, 114), (36, 104), (28, 112), (20, 100), (28, 52)]))
    c.deco(shade(col, -.3), lambda d: d.rect(66, 0, 120, 128), alpha=90)
    c.part(shade(col, -.2), lambda d: d.poly([(50, 24), (78, 24), (64, 60)]))
    c.deco((196, 160, 70), lambda d: [d.line([(52, 28), (64, 56), (76, 28)], 2)], alpha=220)
    c.deco(shade(col, -.5), lambda d: [d.line([(64, 62), (62, 108)], 1.4)], alpha=200)
    c.part((76, 100, 140), lambda d: d.rr(34, 74, 50, 90, 2))
    c.deco((236, 214, 160), lambda d: [d.line([(34, 74), (50, 74)], 1.0), d.line([(34, 90), (50, 90)], 1.0), d.line([(34, 74), (34, 90)], 1.0), d.line([(50, 74), (50, 90)], 1.0)], clip=False, alpha=230)
    c.cut(lambda d: d.poly([(80, 62), (88, 70), (82, 80), (76, 72)]))
    c.part((176, 146, 70), lambda d: d.circ(64, 58, 5), bevel=True)
    c.deco((120, 94, 40), lambda d: d.circ(64, 58, 2.2))
    cracks(c, dict(dk=col), [[(94, 60), (90, 70)]], 1.0)


# =====================================================================
# TABEL
# =====================================================================
SLOT_SC = {'helm': .92, 'sarung': .88, 'sepatu': .88, 'sabuk': .86, 'zirah': .93, 'celana': .95}


def build(name, fn, rot, P, t, kind=None, sc=1.0):
    c = Canvas(rot, sc)
    fn(c, P, t, kind)
    c.finish(f'{OUT}/{name}.png')


JOBS = {}
SLOT_FN = {'pedang': (draw_sword, 40), 'helm': (draw_helm, 0), 'panah': (draw_bow, -15), 'tongkat': (draw_staff, 30), 'cincin': (draw_ring, 0), 'sarung': (draw_glove, 0), 'sepatu': (draw_boot, 0), 'sabuk': (draw_belt, 0), 'celana': (draw_pants, 0), 'zirah': (draw_armor, 0)}
SPECIAL = {}


def register():
    for s, (fn, rot) in SLOT_FN.items():
        for t in range(7):
            JOBS[f'{s}_{t}'] = (fn, rot, t, None, SLOT_SC.get(s, 1.0))
    for k, (slot, t, kind) in SPECIAL.items():
        fn, rot = SLOT_FN[slot]
        JOBS[k] = (fn, rot, t, kind, SLOT_SC.get(slot, 1.0))


SPECIAL.update({
    'pedang_tumpul': ('pedang', 1, 'tumpul'), 'belati_goblin': ('pedang', 1, 'belati'),
    'bilah_makam': ('pedang', 2, 'makam'), 'kapak_golem': ('pedang', 2, 'gerbang'),
    'helm_karat': ('helm', 1, 'karat'), 'topi_kulit': ('helm', 0, 'topi'),
    'tongkat_jamur': ('tongkat', 1, 'jamur'),
    'cincin_aldervane': ('cincin', 1, 'aldervane'), 'cincin_laba': ('cincin', 1, 'laba'),
    'jubah_lusuh': ('zirah', 0, 'jubah'), 'zirah_penjaga': ('zirah', 2, 'penjaga'), 'zirah_pemburu': ('zirah', 2, 'pemburu'),
})

if __name__ == '__main__':
    register()
    want = sys.argv[1:] or list(JOBS)
    for k in want:
        fn, rot, t, kind, sc = JOBS[k]
        build(k, fn, rot, PAL[t], t, kind, sc)
        print('ok', k)
