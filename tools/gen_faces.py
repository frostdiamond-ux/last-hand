# Pembuat ekspresi wajah karakter Last Hand.
# Jalankan dari folder proyek: python3 tools/gen_faces.py   (butuh Pillow dan numpy)
# Tiap karakter punya sprite dasar (public/assets/chars/<k>.png). Skrip ini menggambar ulang HANYA area wajah
# untuk tiap ekspresi, lalu menyimpan tambalan kecil (hanya piksel yang berubah) ke public/assets/faces/<k>_<state>.png
# beserta posisinya di public/faces.js. Game menempelkan tambalan itu di atas sprite dasar.
import json, os, math
import numpy as np
import cv2
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = f'{ROOT}/public/assets/chars'
OUT = f'{ROOT}/public/assets/faces'
os.makedirs(OUT, exist_ok=True)
SS = 4
INK = (36, 26, 56, 255)


def _ell_mask(h, w, cx, cy, rx, ry):
    ys, xs = np.mgrid[0:h, 0:w]
    return ((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2


def ring_colors(img, cx, cy, rx, ry, k0=1.0, k1=1.5, n=3, dark_ok=False, minshare=.06):
    """Warna dominan di cincin sekitar elips = warna kulit/latar tempat mata atau mulut berada."""
    a = np.array(img)
    h, w = a.shape[:2]
    d = _ell_mask(h, w, cx, cy, rx * k1 + 4, ry * k1 + 4)
    d0 = _ell_mask(h, w, cx, cy, rx * k0, ry * k0)
    m = (d <= 1) & (d0 >= 1) & (a[..., 3] == 255)
    px = a[m][:, :3].astype(int)
    if not dark_ok:
        luma = px @ np.array([.3, .59, .11])
        px = px[luma > 110]
    if len(px) == 0:
        return [(200, 180, 170)]
    q = px // 14
    key = q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2]
    vals, cnt = np.unique(key, return_counts=True)
    out = []
    for i in np.argsort(-cnt)[:n]:
        if cnt[i] >= len(px) * minshare:
            out.append(tuple(px[key == vals[i]].mean(0)))
    return out or [tuple(px.mean(0))]


def feature_mask(img, cx, cy, rx, ry, tol=34, dark_ok=False, grow=3, bg=None):
    """Mask piksel mata/mulut: semua yang beda dari warna kulit sekitar di dalam elips."""
    a = np.array(img)
    h, w = a.shape[:2]
    cols = [tuple(bg[:3])] if bg else ring_colors(img, cx, cy, rx, ry, dark_ok=dark_ok)
    inside = _ell_mask(h, w, cx, cy, rx, ry) <= 1
    dist = np.min([np.sqrt(((a[..., :3].astype(int) - np.array(c)) ** 2).sum(2)) for c in cols], axis=0)
    m = inside & (dist > tol)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * grow + 1, 2 * grow + 1))
    m = cv2.dilate(m.astype(np.uint8), k).astype(bool) & (_ell_mask(h, w, cx, cy, rx * 1.12, ry * 1.12) <= 1)
    return m & (a[..., 3] == 255), cols[0]


def eye_mask(img, cx, cy, rx, ry, tol=34, dark_ok=False, grow=2, maxarea=5200):
    """Mask satu mata utuh (bola mata, kelopak, bulu mata) lewat komponen terhubung dari titik tengah mata."""
    a = np.array(img)
    h, w = a.shape[:2]
    cols = ring_colors(img, cx, cy, rx, ry, k0=.85, k1=1.3, dark_ok=dark_ok)
    inside = _ell_mask(h, w, cx, cy, rx, ry) <= 1
    dist = np.min([np.sqrt(((a[..., :3].astype(int) - np.array(c)) ** 2).sum(2)) for c in cols], axis=0)
    m = inside & (dist > tol) & (a[..., 3] == 255)
    lab = cv2.connectedComponents(m.astype(np.uint8), connectivity=8)[1]
    ids = set()
    for dy in range(-6, 7, 3):
        for dx in range(-6, 7, 3):
            v = lab[int(cy) + dy, int(cx) + dx]
            if v:
                ids.add(v)
    sel = np.isin(lab, list(ids)) if ids else m
    if sel.sum() > maxarea:
        sel = m & (_ell_mask(h, w, cx, cy, rx * .7, ry * .8) <= 1)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * grow + 1, 2 * grow + 1))
    return cv2.dilate(sel.astype(np.uint8), k).astype(bool) & (a[..., 3] == 255)


def hull_mask(img, cx, cy, rx=52, ry=34, tol=34, gx=8, gy=6):
    """Mata anime: cari bola mata (putih + iris), ambil cangkang cembungnya, lalu perluas sedikit untuk bulu mata."""
    a = np.array(img)
    h, w = a.shape[:2]
    R, G, B = (a[..., i].astype(int) for i in range(3))
    inside = _ell_mask(h, w, cx, cy, rx, ry) <= 1
    core = inside & (((np.minimum(np.minimum(R, G), B) > 226)) | ((B > R + 25) & (B > 140))) & (a[..., 3] == 255)
    lab = cv2.connectedComponents(core.astype(np.uint8), connectivity=8)[1]
    ids = [i for i in np.unique(lab[int(cy) - 14:int(cy) + 14, int(cx) - 14:int(cx) + 14]) if i]
    core = np.isin(lab, ids) if ids else core
    ys, xs = np.where(core)
    if len(ys) < 20:
        return np.zeros((h, w), bool)
    hull = cv2.convexHull(np.stack([xs, ys], 1).astype(np.int32))
    m = np.zeros((h, w), np.uint8)
    cv2.fillConvexPoly(m, hull, 1)
    m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * gx + 1, 2 * gy + 1)))
    cols = ring_colors(img, cx, cy, rx, ry, k0=1.0, k1=1.5)
    dist = np.min([np.sqrt(((a[..., :3].astype(int) - np.array(c)) ** 2).sum(2)) for c in cols], axis=0)
    out = m.astype(bool) & (dist > tol) & (a[..., 3] == 255)
    return cv2.dilate(out.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & m.astype(bool)


def inpaint(img, mask, fill=None):
    a = np.array(img)
    if fill is not None:
        a[mask] = (*fill[:3], 255)
        return Image.fromarray(a, 'RGBA')
    rgb = cv2.inpaint(a[..., :3].copy(), mask.astype(np.uint8) * 255, 6, cv2.INPAINT_TELEA)
    a[..., :3] = np.where(mask[..., None], rgb, a[..., :3])
    return Image.fromarray(a, 'RGBA')


class Canvas:
    """Kanvas supersample di atas sprite supaya garis halus."""
    def __init__(self, base):
        self.base = base.convert('RGBA')
        self.W, self.H = self.base.size
        self.ov = Image.new('RGBA', (self.W * SS, self.H * SS), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.ov)

    def P(self, pts):
        return [(x * SS, y * SS) for x, y in pts]

    def ell(self, cx, cy, rx, ry, fill):
        self.d.ellipse([(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS], fill=fill)

    def poly(self, pts, fill):
        self.d.polygon(self.P(pts), fill=fill)

    def line(self, pts, w, col=INK):
        """Garis tebal dengan ujung bulat."""
        p = self.P(pts)
        self.d.line(p, fill=col, width=int(w * SS), joint='curve')
        r = w * SS / 2
        for x, y in (p[0], p[-1]):
            self.d.ellipse([x - r, y - r, x + r, y + r], fill=col)

    def done(self):
        ov = self.ov.resize((self.W, self.H), Image.LANCZOS)
        out = self.base.copy()
        out.alpha_composite(ov)
        return out


def arc(cx, cy, rx, sag, n=14):
    """Lengkung mata tertutup. sag>0 cembung ke bawah (tidur), sag<0 cembung ke atas (senang)."""
    return [(cx - rx + 2 * rx * i / n, cy + sag * math.sin(math.pi * i / n) ** .9) for i in range(n + 1)]


class Face:
    def __init__(self, key, eyes, er=(40, 26), mouth=None, mr=(30, 14), kind='skin', glow=None, bg=None, dark_ok=False,
                 mdark=False, hw=34, hh=22, lw=5.5, mouth_w=34, mouth_in=(74, 21, 34, 255), tongue=(217, 96, 106, 255),
                 teeth=(250, 246, 240, 255), ink=INK, sweat=None, states=None, brow=True, ey=4, mfill=None, tol=34, hull=False):
        self.__dict__.update(locals())
        del self.__dict__['self']
        self.states = states or ['blink', 'talk', 'hurt', 'guard', 'atk', 'cast', 'happy']


def side_of(i, n):
    return -1 if i < n / 2 else 1


def mouth_shape(cv, F, kind):
    x, y = F.mouth
    w = F.mouth_w
    ink, mi, tg, th = F.ink, F.mouth_in, F.tongue, F.teeth
    if kind == 'talk':
        cv.ell(x, y + 3, w * .30, w * .26, ink)
        cv.ell(x, y + 5, w * .22, w * .17, mi)
        cv.ell(x, y + 8, w * .13, w * .07, tg)
    elif kind == 'chant':
        cv.ell(x, y + 3, w * .22, w * .27, ink)
        cv.ell(x, y + 4, w * .15, w * .2, mi)
    elif kind == 'big':
        cv.poly([(x - w * .55, y - 4), (x + w * .55, y - 4), (x + w * .42, y + w * .55), (x, y + w * .72), (x - w * .42, y + w * .55)], ink)
        cv.poly([(x - w * .48, y - 1), (x + w * .48, y - 1), (x + w * .36, y + w * .48), (x, y + w * .62), (x - w * .36, y + w * .48)], mi)
        cv.poly([(x - w * .4, y - 1), (x + w * .4, y - 1), (x + w * .38, y + w * .1), (x - w * .38, y + w * .1)], th)
        cv.ell(x, y + w * .42, w * .27, w * .13, tg)
    elif kind == 'grit':
        cv.poly([(x - w * .5, y - 2), (x + w * .5, y - 2), (x + w * .42, y + w * .26), (x - w * .42, y + w * .26)], ink)
        cv.poly([(x - w * .43, y), (x + w * .43, y), (x + w * .36, y + w * .2), (x - w * .36, y + w * .2)], th)
        cv.line([(x - w * .43, y + w * .1), (x + w * .43, y + w * .1)], 2.2, ink)
        for i in (-.2, 0, .2):
            cv.line([(x + w * i, y), (x + w * i, y + w * .2)], 1.6, ink)
    elif kind == 'smile':
        cv.line([(x - w * .5 + w * t / 12, y - 2 + w * .22 * math.sin(math.pi * t / 12)) for t in range(13)], 4.2, ink)
    elif kind == 'smileopen':
        cv.poly([(x - w * .5, y - 3), (x + w * .5, y - 3), (x + w * .3, y + w * .38), (x, y + w * .46), (x - w * .3, y + w * .38)], ink)
        cv.poly([(x - w * .43, y), (x + w * .43, y), (x + w * .27, y + w * .33), (x, y + w * .4), (x - w * .27, y + w * .33)], mi)
        cv.ell(x, y + w * .3, w * .2, w * .1, tg)
    elif kind == 'pain':
        cv.line([(x - w * .45 + w * .9 * t / 8, y + 6 + (3 if t % 2 else -3)) for t in range(9)], 3.8, ink)


MK = {'talk': 'talk', 'hurt': 'pain', 'guard': 'grit', 'atk': 'big', 'cast': 'chant', 'happy': 'smile'}


def lid_y(F, st, i, n, x, y):
    s = side_of(i, n)
    hh = F.hh
    yo, yi = (y - hh * .75, y - hh * .05) if st == 'atk' else (y - hh * .45, y - hh * .12)
    return yo, yi, x + s * F.hw, x - s * F.hw


def paint_state(F, st):
    orig = Image.open(f'{CH}/{F.key}.png').convert('RGBA')
    work = orig.copy()
    H, W = orig.size[1], orig.size[0]
    n = len(F.eyes)
    glowkind = F.kind == 'glow'
    # ---------- mata
    if st != 'talk' or glowkind:
        for i, (x, y) in enumerate(F.eyes):
            if glowkind:
                if st == 'talk':
                    continue
                m, _ = feature_mask(orig, x, y, F.er[0], F.er[1], tol=F.tol, bg=F.bg)
                work = inpaint(work, m, fill=F.bg)
            else:
                m = hull_mask(orig, x, y, tol=F.tol) if F.kind == 'skin' and F.hull else feature_mask(orig, x, y, F.er[0], F.er[1], tol=F.tol, dark_ok=F.dark_ok)[0]
                if st in ('guard', 'atk'):
                    yo, yi, xo, xi = lid_y(F, st, i, n, x, y)
                    ys, xs = np.mgrid[0:H, 0:W]
                    t = (xs - xo) / (xi - xo)
                    line = yo + (yi - yo) * t
                    m = m & (ys < line + 1)
                work = inpaint(work, m, fill=ring_colors(orig, x, y, 40, 28, k0=1.0, k1=1.4, dark_ok=F.dark_ok)[0])
    cv = Canvas(work)
    lc = F.glow or F.ink
    for i, (x, y) in enumerate(F.eyes):
        s = side_of(i, n)
        hw, hh = F.hw, F.hh
        if st in ('blink', 'cast'):
            if F.kind == 'glow':
                cv.line([(x - hw, y), (x + hw, y)], F.lw, lc)
            else:
                cv.line(arc(x, y + F.ey, hw * .95, 6), F.lw, lc)
        elif st == 'happy':
            cv.line(arc(x, y + F.ey + 2, hw * .85, -10), F.lw + .5, lc)
        elif st == 'hurt':
            a, b = hw * .62, hh * .6
            pts = [(x - s * -a * -1, y - b)]
            if s < 0:
                cv.line([(x - a, y - b), (x + a * .6, y), (x - a, y + b)], F.lw + .5, lc)
            else:
                cv.line([(x + a, y - b), (x - a * .6, y), (x + a, y + b)], F.lw + .5, lc)
            if glowkind:
                pass
        elif st in ('guard', 'atk'):
            yo, yi, xo, xi = lid_y(F, st, i, n, x, y)
            cv.line([(xo, yo), (x, (yo + yi) / 2 + 1), (xi, yi)], F.lw + 1, lc if not glowkind else F.glow)
            if st == 'atk' and F.brow and not glowkind:
                cv.line([(xo + s * 2, yo - 12), (xi + s, yi - 10)], 5, F.ink)
        elif st == 'talk' and glowkind:
            cv.ell(x, y, hw * 1.1, hh * 1.1, (*F.glow[:3], 150))
    # ---------- mulut
    if F.mouth and st in MK:
        mk = MK[st]
        if st == 'happy' and F.__dict__.get('happy_open'):
            mk = 'smileopen'
        mx, my = F.mouth
        m, _ = feature_mask(orig, mx, my, F.mr[0], F.mr[1], tol=F.tol, dark_ok=F.mdark, bg=F.mfill)
        cv.base = inpaint(cv.base, m, fill=F.mfill) if F.mfill else inpaint(cv.base, m)
        mouth_shape(cv, F, mk)
    # ---------- keringat
    if st == 'hurt' and F.sweat:
        x, y = F.sweat
        cv.poly([(x, y - 13), (x + 8, y + 3), (x - 8, y + 3)], (150, 215, 255, 255))
        cv.ell(x, y + 4, 8, 8, (150, 215, 255, 255))
        cv.ell(x - 3, y + 2, 2.4, 3.4, (255, 255, 255, 230))
    return cv.done(), orig


def diff_patch(new, base):
    a = np.array(new).astype(int)
    b = np.array(base).astype(int)
    m = np.abs(a - b).sum(2) > 0
    ys, xs = np.where(m)
    if len(ys) == 0:
        return None
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    sub = np.array(new)[y0:y1, x0:x1].copy()
    sub[~m[y0:y1, x0:x1]] = (0, 0, 0, 0)
    return Image.fromarray(sub, 'RGBA'), [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]


# ---------------- konfigurasi tiap karakter ----------------
def human(key, **kw):
    d = dict(hull=True, eyes=[(356, 211), (443, 211)], er=(52, 34), mouth=(400, 266), mr=(30, 12), hw=34, hh=24, mouth_w=34, sweat=(478, 170))
    d.update(kw)
    return Face(key, **d)


FACES = {}
for k in ['mc_m', 'mc_f', 'aurelian', 'lucien']:
    FACES[k] = human(k)
FACES['seraphine'] = human('seraphine', eyes=[(355, 209), (443, 209)])
FACES['malzereth'] = human('malzereth', eyes=[(354, 212), (444, 213)], mouth=(400, 269), mr=(26, 9), mdark=True, mouth_w=28)
FACES['dorian'] = human('dorian', eyes=[(354, 212), (444, 213)], mouth=(400, 268), mr=(26, 9), mdark=True, mouth_w=28)
FACES['pendeta'] = human('pendeta', eyes=[(357, 206), (441, 206)], er=(38, 16), hw=30, hh=14, mouth=(400, 284), mr=(1, 1), mouth_w=24,
                         states=['talk', 'hurt', 'guard', 'atk', 'cast', 'happy'])
FACES['bayangan'] = Face('bayangan', eyes=[(355, 202), (445, 202)], er=(44, 24), kind='glow', glow=(255, 96, 150, 255), bg=(14, 8, 26, 255),
                         hw=38, hh=22, mouth=(400, 266), mr=(50, 20), mfill=(14, 8, 26, 255), mouth_w=70, mouth_in=(14, 8, 26, 255),
                         tongue=(255, 96, 150, 255), ink=(255, 96, 150, 255), tol=60)
FACES['penjaga'] = Face('penjaga', eyes=[(365, 200), (435, 200)], er=(26, 11), kind='glow', glow=(255, 170, 110, 255), bg=(24, 18, 40, 255),
                        hw=24, hh=9, lw=5, tol=70)
FACES['golem'] = Face('golem', eyes=[(282, 182), (355, 182)], er=(24, 10), kind='glow', glow=(120, 220, 255, 255), bg=(26, 30, 60, 255),
                      hw=19, hh=8, lw=4, tol=70)
MST = ['blink', 'hurt', 'atk', 'guard']
FACES['kelelawar'] = Face('kelelawar', eyes=[(288, 275), (354, 275)], er=(24, 20), dark_ok=True, hw=18, hh=15, lw=4.5, mouth=(322, 331), mr=(32, 12),
                          mdark=True, mouth_w=40, sweat=(392, 250), states=MST)
FACES['tikus'] = Face('tikus', eyes=[(241, 259), (322, 259)], er=(24, 20), hw=18, hh=15, lw=4.5, sweat=(380, 220), states=MST)
FACES['goblin'] = Face('goblin', eyes=[(274, 259), (364, 259)], er=(28, 20), hw=22, hh=17, lw=4.5, mouth=(320, 337), mr=(42, 14), mdark=True,
                       mouth_w=52, sweat=(430, 200), states=MST)
FACES['jamur'] = Face('jamur', eyes=[(272, 479), (366, 476)], er=(24, 19), hw=19, hh=15, lw=4.5, mouth=(321, 522), mr=(34, 12), mouth_w=40,
                      sweat=(420, 440), states=MST)
FACES['lendir'] = Face('lendir', eyes=[(256, 420), (385, 420)], er=(34, 30), dark_ok=True, hw=26, hh=22, lw=5, mouth=(320, 495), mr=(38, 12),
                       mouth_w=44, sweat=(470, 380), states=MST)
FACES['laba'] = Face('laba', eyes=[(282, 275), (358, 275)], er=(24, 22), dark_ok=True, hw=18, hh=15, lw=4.5, sweat=(430, 250), states=MST)
FACES['goblin2'] = Face('goblin2', eyes=[(276, 255), (364, 255)], er=(28, 20), hw=22, hh=17, lw=4.5, mouth=(320, 335), mr=(42, 14), mdark=True,
                        mouth_w=52, sweat=(430, 200), states=MST)
FACES['kerangka'] = Face('kerangka', eyes=[(277, 176), (365, 176)], er=(22, 22), kind='glow', glow=(120, 255, 170, 255), bg=(14, 10, 22, 255),
                         hw=13, hh=10, lw=4, tol=60, states=MST + ['talk'])


def main():
    only = os.environ.get('ONLY')
    try:
        txt = open(f'{ROOT}/public/faces.js').read()
        js = json.loads(txt[txt.index('=') + 1:].strip().rstrip(';'))
    except Exception:
        js = {}
    for key, F in FACES.items():
        if only and key not in only.split(','):
            continue
        js[key] = {}
        for st in F.states:
            fp = f'{OUT}/{key}_{st}.png'
            if os.path.exists(fp):
                os.remove(fp)
            img, base = paint_state(F, st)
            r = diff_patch(img, base)
            if not r:
                continue
            patch, box = r
            patch.save(fp, optimize=True)
            js[key][st] = box
        print(key, js[key])
    with open(f'{ROOT}/public/faces.js', 'w') as f:
        f.write('// dibuat oleh tools/gen_faces.py. [x,y,lebar,tinggi] tambalan wajah di atas sprite dasar (piksel sprite).\n')
        f.write('export const FACE=' + json.dumps(js, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    main()
