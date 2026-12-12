# Logo judul dan ikon game: python3 tools/gen_logo.py  (butuh Pillow)
# Hasil: public/assets/logo.png (judul, transparan), public/icons/icon-{192,512}.png, icon-maskable-512.png, favicon-64.png
import math, os, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(f'{ROOT}/public/icons', exist_ok=True)
INK = (22, 18, 48, 255)
NAVY = (30, 42, 110, 255)
NAVY2 = (54, 74, 160, 255)
GOLD = (228, 189, 94, 255)
GOLD2 = (252, 232, 160, 255)
GOLD3 = (170, 124, 46, 255)
WHITE = (255, 255, 255, 255)
RED = (214, 52, 70, 255)
F_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
F_BI = '/usr/share/fonts/truetype/dejavu/DejaVuSerifCondensed-BoldItalic.ttf'


def vgrad(w, h, stops):
    im = Image.new('RGBA', (w, h))
    px = im.load()
    for y in range(h):
        t = y / max(1, h - 1)
        for i in range(len(stops) - 1):
            if stops[i][0] <= t <= stops[i + 1][0]:
                u = (t - stops[i][0]) / (stops[i + 1][0] - stops[i][0] + 1e-9)
                c = tuple(int(stops[i][1][k] + (stops[i + 1][1][k] - stops[i][1][k]) * u) for k in range(4))
                break
        for x in range(w):
            px[x, y] = c
    return im


def text_layer(txt, font, size, spacing=0):
    f = ImageFont.truetype(font, size)
    widths = [f.getlength(ch) for ch in txt]
    W = int(sum(widths) + spacing * (len(txt) - 1)) + 40
    H = int(size * 1.5)
    m = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(m)
    x = 20
    for ch, w in zip(txt, widths):
        d.text((x, size * .15), ch, font=f, fill=255)
        x += w + spacing
    return m


def stroke(mask, r):
    return mask.filter(ImageFilter.MaxFilter(r * 2 + 1)) if r else mask


def metal_title(txt, size, spacing, grad, outline=10, inner=4):
    """Huruf emas berlapis: kontur navy tebal, kontur emas tipis, isi gradasi, sorot putih."""
    m = text_layer(txt, F_BOLD, size, spacing)
    W, H = m.size
    pad = outline + 14
    canvas = Image.new('RGBA', (W + pad * 2, H + pad * 2 + 16), (0, 0, 0, 0))
    mm = Image.new('L', canvas.size, 0)
    mm.paste(m, (pad, pad))
    # bayangan jatuh
    sh = stroke(mm, outline + 2).filter(ImageFilter.GaussianBlur(5))
    shadow = Image.new('RGBA', canvas.size, (8, 6, 30, 200))
    shadow.putalpha(sh.point(lambda v: int(v * .8)))
    canvas.alpha_composite(shadow, (0, 12))
    # kontur navy
    o = stroke(mm, outline)
    canvas.paste(Image.new('RGBA', canvas.size, INK), (0, 0), o)
    o2 = stroke(mm, outline - 4)
    canvas.paste(Image.new('RGBA', canvas.size, NAVY2), (0, 0), o2)
    o3 = stroke(mm, inner)
    canvas.paste(Image.new('RGBA', canvas.size, GOLD3), (0, 0), o3)
    # isi gradasi
    g = vgrad(canvas.size[0], canvas.size[1], grad)
    canvas.paste(g, (0, 0), mm)
    # sorot atas
    top = ImageChops.subtract(mm, mm.transform(mm.size, Image.AFFINE, (1, 0, 0, 0, 1, -5)))
    top = top.point(lambda v: min(255, v * 2))
    canvas.paste(Image.new('RGBA', canvas.size, (255, 255, 255, 235)), (0, 0), top)
    # bayangan bawah huruf
    bot = ImageChops.subtract(mm, mm.transform(mm.size, Image.AFFINE, (1, 0, 0, 0, 1, 7)))
    canvas.paste(Image.new('RGBA', canvas.size, (120, 80, 20, 160)), (0, 0), bot.point(lambda v: min(255, v * 2)))
    return canvas


def horn_crown(w, h):
    """Lambang: mahkota raja iblis bertanduk di atas kipas tiga kartu."""
    S = 4
    im = Image.new('RGBA', (w * S, h * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    P = lambda p: [(x * S, y * S) for x, y in p]

    def poly(p, fill, out=INK, ow=5):
        d.polygon(P(p), fill=fill)
        q = P(p + [p[0]])
        d.line(q, fill=out, width=int(ow * S), joint='curve')

    cx = w / 2
    # kartu (kipas)
    for ang, col in ((-26, NAVY2), (26, NAVY2), (0, NAVY)):
        card = Image.new('RGBA', (w * S, h * S), (0, 0, 0, 0))
        cd = ImageDraw.Draw(card)
        cw, ch = 118, 168
        x0, y0 = cx - cw / 2, h - ch - 46
        cd.rounded_rectangle([x0 * S, y0 * S, (x0 + cw) * S, (y0 + ch) * S], 16 * S, fill=col, outline=INK, width=5 * S)
        cd.rounded_rectangle([(x0 + 9) * S, (y0 + 9) * S, (x0 + cw - 9) * S, (y0 + ch - 9) * S], 10 * S, outline=GOLD, width=3 * S)
        cd.polygon([(cx * S, (y0 + ch * .5 - 30) * S), ((cx + 20) * S, (y0 + ch * .5) * S), (cx * S, (y0 + ch * .5 + 30) * S), ((cx - 20) * S, (y0 + ch * .5) * S)], fill=GOLD)
        card = card.rotate(-ang, center=(cx * S, (h - 46) * S), resample=Image.BICUBIC)
        im.alpha_composite(card)
    # mahkota tanduk
    base_y = h - 150
    # tanduk
    for s in (-1, 1):
        poly([(cx + s * 40, base_y), (cx + s * 118, base_y - 36), (cx + s * 148, base_y - 118), (cx + s * 96, base_y - 70),
              (cx + s * 62, base_y - 34)], (60, 30, 80, 255), INK, 5)
        poly([(cx + s * 92, base_y - 8), (cx + s * 126, base_y - 54), (cx + s * 140, base_y - 104), (cx + s * 112, base_y - 62)], (112, 60, 140, 255), INK, 0)
    # tubuh mahkota
    poly([(cx - 62, base_y + 40), (cx - 70, base_y - 26), (cx - 34, base_y + 2), (cx, base_y - 50), (cx + 34, base_y + 2), (cx + 70, base_y - 26), (cx + 62, base_y + 40)], GOLD, INK, 6)
    poly([(cx, base_y - 50), (cx + 34, base_y + 2), (cx + 70, base_y - 26), (cx + 62, base_y + 40), (cx, base_y + 40)], GOLD3, INK, 0)
    d.line(P([(cx - 62, base_y + 40), (cx - 70, base_y - 26), (cx - 34, base_y + 2), (cx, base_y - 50), (cx + 34, base_y + 2), (cx + 70, base_y - 26), (cx + 62, base_y + 40), (cx - 62, base_y + 40)]), fill=INK, width=6 * S, joint='curve')
    d.rounded_rectangle([(cx - 66) * S, (base_y + 30) * S, (cx + 66) * S, (base_y + 52) * S], 8 * S, fill=GOLD2, outline=INK, width=5 * S)
    for x, col in ((cx - 36, RED), (cx, (90, 150, 255, 255)), (cx + 36, RED)):
        r = 11 if x == cx else 8
        d.ellipse([(x - r) * S, (base_y + 41 - r) * S, (x + r) * S, (base_y + 41 + r) * S], fill=col, outline=INK, width=3 * S)
    for x, y in ((cx - 70, base_y - 30), (cx, base_y - 54), (cx + 70, base_y - 30)):
        d.ellipse([(x - 8) * S, (y - 8) * S, (x + 8) * S, (y + 8) * S], fill=GOLD2, outline=INK, width=3 * S)
    return im.resize((w, h), Image.LANCZOS)


def title_logo():
    W, H = 1500, 900
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    emb = horn_crown(520, 380)
    L.alpha_composite(emb, ((W - 520) // 2, 0))
    gold = [(0, (255, 244, 196, 255)), (.45, (244, 205, 100, 255)), (.55, (218, 160, 56, 255)), (1, (160, 104, 34, 255))]
    a = metal_title('LAST HAND', 190, 6, gold)
    a.thumbnail((W - 40, 400), Image.LANCZOS)
    L.alpha_composite(a, ((W - a.width) // 2, 290))
    # pita judul kecil
    rib_y = 290 + a.height - 24
    rw, rh = 1080, 118
    rib = Image.new('RGBA', (rw, rh), (0, 0, 0, 0))
    d = ImageDraw.Draw(rib)
    d.polygon([(0, 18), (80, 18), (80, rh - 18), (0, rh - 18), (34, rh / 2)], fill=NAVY, outline=INK)
    d.polygon([(rw, 18), (rw - 80, 18), (rw - 80, rh - 18), (rw, rh - 18), (rw - 34, rh / 2)], fill=NAVY, outline=INK)
    d.polygon([(70, 6), (rw - 70, 6), (rw - 70, rh - 6), (70, rh - 6)], fill=NAVY, outline=INK, width=7)
    d.line([(78, 16), (rw - 78, 16)], fill=GOLD, width=4)
    d.line([(78, rh - 16), (rw - 78, rh - 16)], fill=GOLD, width=4)
    rib = rib.filter(ImageFilter.SMOOTH)
    t = metal_title('OF THE DEMON KING', 66, 8, [(0, (255, 255, 255, 255)), (1, (206, 214, 246, 255))], outline=6, inner=2)
    t.thumbnail((rw - 190, rh), Image.LANCZOS)
    rib.alpha_composite(t, ((rw - t.width) // 2, (rh - t.height) // 2 + 4))
    L.alpha_composite(rib, ((W - rw) // 2, rib_y))
    # kilau
    d = ImageDraw.Draw(L)
    for (x, y, r) in ((300, 380, 22), (1230, 560, 18), (760, 330, 14)):
        d.polygon([(x, y - r), (x + r * .28, y - r * .28), (x + r, y), (x + r * .28, y + r * .28), (x, y + r), (x - r * .28, y + r * .28), (x - r, y), (x - r * .28, y - r * .28)], fill=WHITE)
    bb = L.getbbox()
    L = L.crop(bb)
    L.save(f'{ROOT}/public/assets/logo.png', optimize=True)
    print('logo', L.size)


def icon(size, maskable=False):
    S = 1024
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    bg = vgrad(S, S, [(0, (40, 56, 140, 255)), (.6, (22, 28, 84, 255)), (1, (10, 12, 40, 255))])
    # cahaya di tengah
    glow = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([180, 120, 844, 784], fill=(120, 150, 255, 90))
    glow = glow.filter(ImageFilter.GaussianBlur(70))
    bg.alpha_composite(glow)
    # sinar halus
    ray = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ray)
    for i in range(14):
        a = i * math.pi / 7
        rd.polygon([(S / 2, S * .46), (S / 2 + 900 * math.cos(a - .05), S * .46 + 900 * math.sin(a - .05)), (S / 2 + 900 * math.cos(a + .05), S * .46 + 900 * math.sin(a + .05))], fill=(255, 255, 255, 16))
    bg.alpha_composite(ray)
    mask = Image.new('L', (S, S), 0)
    if maskable:
        mask.paste(255, (0, 0, S, S))
    else:
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S, S], 220, fill=255)
    im.paste(bg, (0, 0), mask)
    em = horn_crown(520, 380)
    k = 1.0 if not maskable else .86
    em = em.resize((int(em.width * 1.8 * k), int(em.height * 1.8 * k)), Image.LANCZOS)
    im.alpha_composite(em, ((S - em.width) // 2, int(S * .06)))
    d = ImageDraw.Draw(im)
    # tulisan LH
    t = metal_title('LH', 250, 14, [(0, (255, 244, 196, 255)), (.45, (244, 205, 100, 255)), (.55, (218, 160, 56, 255)), (1, (160, 104, 34, 255))], outline=10, inner=4)
    t.thumbnail((int(S * .62 * k), int(S * .3 * k)), Image.LANCZOS)
    im.alpha_composite(t, ((S - t.width) // 2, int(S * (.69 if not maskable else .66))))
    if not maskable:
        ring = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(ring).rounded_rectangle([14, 14, S - 14, S - 14], 210, outline=GOLD, width=16)
        im.alpha_composite(ring)
    return im.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    title_logo()
    icon(512).save(f'{ROOT}/public/icons/icon-512.png', optimize=True)
    icon(192).save(f'{ROOT}/public/icons/icon-192.png', optimize=True)
    icon(512, True).save(f'{ROOT}/public/icons/icon-maskable-512.png', optimize=True)
    icon(180).save(f'{ROOT}/public/icons/apple-touch-icon.png', optimize=True)
    icon(64).save(f'{ROOT}/public/icons/favicon-64.png', optimize=True)
    print('ok')
