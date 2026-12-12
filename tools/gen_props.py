# Pembuat prop senjata dan lingkaran sihir: python3 tools/gen_props.py  (butuh Pillow)
# Hasil: public/assets/props/{sword,bow,bowdraw,wand,shield,rune}.png
import math, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f'{ROOT}/public/assets/props'
os.makedirs(OUT, exist_ok=True)
SS = 4
INK = (30, 24, 54, 255)
NAVY = (36, 52, 130, 255)
NAVY2 = (60, 82, 170, 255)
GOLD = (228, 189, 94, 255)
GOLD2 = (250, 226, 150, 255)
GOLD3 = (172, 130, 52, 255)
STEEL = (226, 232, 246, 255)
STEEL2 = (160, 172, 204, 255)
WHITE = (255, 255, 255, 255)


class C:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.im = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.im)

    def P(self, p):
        return [(x * SS, y * SS) for x, y in p]

    def poly(self, p, fill, out=None, ow=3):
        self.d.polygon(self.P(p), fill=fill)
        if out:
            self.line(p + [p[0]], ow, out)

    def line(self, p, w, col=INK):
        q = self.P(p)
        self.d.line(q, fill=col, width=int(w * SS), joint='curve')
        r = w * SS / 2
        for x, y in (q[0], q[-1]):
            self.d.ellipse([x - r, y - r, x + r, y + r], fill=col)

    def ell(self, cx, cy, rx, ry, fill, out=None, ow=3):
        if out:
            self.d.ellipse([(cx - rx - ow) * SS, (cy - ry - ow) * SS, (cx + rx + ow) * SS, (cy + ry + ow) * SS], fill=out)
        self.d.ellipse([(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS], fill=fill)

    def save(self, name, glow=None):
        im = self.im.resize((self.w, self.h), Image.LANCZOS)
        if glow:
            g = Image.new('RGBA', im.size, glow)
            g.putalpha(im.split()[3].filter(ImageFilter.GaussianBlur(7)).point(lambda v: min(150, v)))
            g.alpha_composite(im)
            im = g
        im.save(f'{OUT}/{name}.png', optimize=True)


def sword():
    c = C(120, 440)
    cx = 60
    # bilah
    c.poly([(cx - 17, 300), (cx - 17, 70), (cx, 14), (cx + 17, 70), (cx + 17, 300)], STEEL, INK, 5)
    c.poly([(cx, 24), (cx + 17, 70), (cx + 17, 300), (cx, 300)], STEEL2)
    c.poly([(cx - 17, 300), (cx - 17, 70), (cx, 14), (cx + 17, 70), (cx + 17, 300)], None, INK, 5)
    c.line([(cx, 44), (cx, 290)], 3, (190, 200, 226, 255))
    c.line([(cx - 9, 80), (cx - 9, 280)], 2.5, WHITE)
    # pelindung emas
    c.poly([(cx - 52, 300), (cx + 52, 300), (cx + 44, 322), (cx - 44, 322)], GOLD, INK, 5)
    c.ell(cx - 54, 311, 8, 8, GOLD2, INK, 3)
    c.ell(cx + 54, 311, 8, 8, GOLD2, INK, 3)
    c.ell(cx, 311, 9, 9, (90, 140, 255, 255), INK, 3)
    # gagang
    c.poly([(cx - 9, 322), (cx + 9, 322), (cx + 9, 392), (cx - 9, 392)], NAVY, INK, 5)
    for y in (338, 356, 374):
        c.line([(cx - 9, y), (cx + 9, y + 8)], 3, GOLD)
    c.ell(cx, 404, 14, 14, GOLD, INK, 4)
    c.save('sword')


def bow(draw=False):
    W, H = 280, 440
    c = C(W, H)
    # busur: lengkung ")" di sisi kanan; tali di kiri
    pts = []
    top, bot, midx = (200, 30), (200, 410), 262
    for i in range(41):
        t = i / 40
        y = top[1] + (bot[1] - top[1]) * t
        x = 200 + (midx - 200) * math.sin(math.pi * t) ** 0.8
        pts.append((x, y))
    c.line(pts, 20, INK)
    c.line(pts, 12, NAVY2)
    c.line([(x - 2, y) for x, y in pts[6:-6]], 3, (150, 175, 255, 255))
    # pegangan emas
    c.line([(262, 190), (262, 250)], 24, INK)
    c.line([(262, 192), (262, 248)], 16, GOLD)
    # ujung emas
    for (x, y) in (top, bot):
        c.ell(x, y, 11, 11, GOLD, INK, 4)
    if not draw:
        c.line([top, bot], 3.5, (240, 240, 250, 255))
    else:
        # tali ditarik, anak panah terpasang
        c.line([top, (95, 220), bot], 3.5, (240, 240, 250, 255))
        c.line([(95, 220), (290 - 20, 220)], 6, INK)
        c.line([(100, 220), (270, 220)], 3.5, (170, 120, 70, 255))
        c.poly([(266, 208), (292, 220), (266, 232)], STEEL, INK, 3)
        for dy in (-9, 9):
            c.poly([(96, 220), (118, 220 + dy), (126, 220 + dy), (108, 220)], (240, 240, 250, 255), INK, 2.5)
    c.save('bowdraw' if draw else 'bow')


def wand():
    c = C(120, 440)
    cx = 60
    # batang
    c.poly([(cx - 7, 130), (cx + 7, 130), (cx + 10, 420), (cx - 10, 420)], NAVY, INK, 5)
    c.line([(cx - 3, 140), (cx - 5, 410)], 3, NAVY2)
    for y in (200, 270, 340):
        c.poly([(cx - 12, y), (cx + 12, y), (cx + 12, y + 9), (cx - 12, y + 9)], GOLD, INK, 3)
    c.ell(cx, 424, 14, 10, GOLD, INK, 4)
    # sayap emas dan kristal
    c.poly([(cx, 128), (cx - 44, 70), (cx - 30, 108), (cx - 18, 118)], GOLD, INK, 4)
    c.poly([(cx, 128), (cx + 44, 70), (cx + 30, 108), (cx + 18, 118)], GOLD, INK, 4)
    c.poly([(cx - 20, 124), (cx + 20, 124), (cx + 14, 142), (cx - 14, 142)], GOLD2, INK, 4)
    c.ell(cx, 78, 28, 34, (140, 205, 255, 255), INK, 5)
    c.ell(cx, 84, 18, 24, (210, 240, 255, 255))
    c.ell(cx - 8, 66, 7, 11, WHITE)
    c.save('wand', glow=(120, 190, 255, 255))


def shield():
    c = C(300, 360)
    cx = 150
    body = [(cx - 118, 40), (cx + 118, 40), (cx + 118, 200), (cx + 70, 290), (cx, 345), (cx - 70, 290), (cx - 118, 200)]
    c.poly(body, GOLD, INK, 7)
    inner = [(cx - 100, 58), (cx + 100, 58), (cx + 100, 196), (cx + 58, 276), (cx, 324), (cx - 58, 276), (cx - 100, 196)]
    c.poly(inner, NAVY, INK, 5)
    c.poly([(cx, 58), (cx + 100, 58), (cx + 100, 196), (cx + 58, 276), (cx, 324)], NAVY2)
    c.poly(inner, None, INK, 5)
    # lambang bintang matahari
    for i in range(8):
        a = i * math.pi / 4
        c.poly([(cx + 14 * math.cos(a - .3), 170 + 14 * math.sin(a - .3)), (cx + 62 * math.cos(a), 170 + 62 * math.sin(a)),
                (cx + 14 * math.cos(a + .3), 170 + 14 * math.sin(a + .3))], GOLD2, INK, 3)
    c.ell(cx, 170, 22, 22, WHITE, INK, 4)
    c.ell(cx, 170, 11, 11, (90, 140, 255, 255))
    c.line([(cx - 96, 70), (cx - 96, 190)], 4, (170, 190, 255, 160))
    c.save('shield')


def rune():
    S = 512
    c = C(S, S)
    cx = cy = S / 2
    W = (255, 255, 255, 255)
    def circ(r, w, col=W):
        pts = [(cx + r * math.cos(i * math.pi / 90), cy + r * math.sin(i * math.pi / 90)) for i in range(181)]
        c.line(pts, w, col)
    circ(242, 7)
    circ(226, 3)
    circ(170, 5)
    circ(150, 2.5)
    # tanda rune di antara cincin
    for i in range(24):
        a = i * math.pi / 12
        r0, r1 = 176, 218
        if i % 2 == 0:
            c.line([(cx + r0 * math.cos(a), cy + r0 * math.sin(a)), (cx + r1 * math.cos(a), cy + r1 * math.sin(a))], 4, W)
        else:
            m = (r0 + r1) / 2
            p = (cx + m * math.cos(a), cy + m * math.sin(a))
            c.line([(p[0] - 8 * math.sin(a), p[1] + 8 * math.cos(a)), (p[0] + 8 * math.sin(a), p[1] - 8 * math.cos(a))], 4, W)
            c.ell(p[0], p[1], 4.5, 4.5, W)
    # bintang segi enam ganda
    for rot in (0, math.pi / 6):
        tri = lambda off: [(cx + 150 * math.cos(off + rot + k * 2 * math.pi / 3 - math.pi / 2),
                            cy + 150 * math.sin(off + rot + k * 2 * math.pi / 3 - math.pi / 2)) for k in range(3)]
        t = tri(0)
        c.line(t + [t[0]], 4, W)
        t = tri(math.pi)
        c.line(t + [t[0]], 4, W)
    circ(70, 4)
    c.ell(cx, cy, 16, 16, W)
    for i in range(8):
        a = i * math.pi / 4 + math.pi / 8
        c.line([(cx + 74 * math.cos(a), cy + 74 * math.sin(a)), (cx + 112 * math.cos(a), cy + 112 * math.sin(a))], 3, W)
    im = c.im.resize((S, S), Image.LANCZOS)
    g = Image.new('RGBA', im.size, (255, 255, 255, 255))
    g.putalpha(im.split()[3].filter(ImageFilter.GaussianBlur(5)).point(lambda v: min(120, v)))
    g.alpha_composite(im)
    g.save(f'{OUT}/rune.png', optimize=True)


if __name__ == '__main__':
    sword(); bow(); bow(True); wand(); shield(); rune()
    print(sorted(os.listdir(OUT)))
