"""Menyusun foto produk yang latarnya sudah dibuang (PNG transparan) di atas latar batik berkilau.
  atasan  : latar hitam-cokelat, kawung emas berkilau, sorot cahaya, bingkai emas.
  bawahan : latar soga tradisional, parang krem, gapura berbingkai emas yang bercahaya.
Tepi potongan dirapikan (sisa latar dan bercak kecil dibuang, tepi dihaluskan),
ukuran dan letak produk disamakan, dan ada pantulan tipis di lantai.
Pakai: python scripts/susun-foto.py atasan|bawahan masuk.png keluar.jpg [masuk2.png keluar2.jpg ...]
"""
import math, random, sys
from collections import deque
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

W, H = 900, 1125
GOLD = (214, 176, 98)
LIGHT = (255, 236, 190)

# letak produk: tinggi tetap, lebar paling besar, dan garis lantai
LAYOUT = {
    'atasan': dict(height=810, width=640, floor=1010),
    'bawahan': dict(height=770, width=560, floor=975),
}


# ---------- alat gambar ----------

def gradient(top, bottom, w=W, h=H):
    g = Image.new('RGB', (1, h))
    for y in range(h):
        t = y / (h - 1)
        g.putpixel((0, y), tuple(int(a + (b - a) * t) for a, b in zip(top, bottom)))
    return g.resize((w, h))


def soft_ellipse(box, alpha, blur):
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).ellipse(box, fill=alpha)
    return m.filter(ImageFilter.GaussianBlur(blur))


def add_light(img, mask, color=LIGHT):
    """Menambah cahaya (screen) dengan warna dan peta alfa."""
    layer = Image.new('RGB', (W, H), color)
    lit = ImageChops.screen(img.convert('RGB'), layer)
    out = Image.composite(lit, img.convert('RGB'), mask)
    return out.convert(img.mode)


def sheen(angle=-35, width=.28, strength=255):
    """Pita kilau miring yang melintas di latar."""
    y, x = np.mgrid[0:H, 0:W]
    c, s = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    d = (x - W * .35) * c + (y - H * .3) * s
    band = np.exp(-(d / (W * width)) ** 2)
    return Image.fromarray((band * strength).astype('uint8'))


def ellipse_pts(cx, cy, rx, ry, rot, n=48):
    c, s = math.cos(rot), math.sin(rot)
    return [(cx + rx * math.cos(t) * c - ry * math.sin(t) * s,
             cy + rx * math.cos(t) * s + ry * math.sin(t) * c)
            for t in (2 * math.pi * k / n for k in range(n))]


def kawung(tile=72, width=2):
    m = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(m)
    q = tile / 4
    for y in range(-tile, H + tile, tile):
        for x in range(-tile, W + tile, tile):
            for dx, dy, rot in ((q, q, -45), (3 * q, q, 45), (q, 3 * q, 45), (3 * q, 3 * q, -45)):
                pts = ellipse_pts(x + dx, y + dy, tile * .125, tile * .31, math.radians(rot))
                d.line(pts + pts[:1], fill=255, width=width)
            d.ellipse((x + 2 * q - 3, y + 2 * q - 3, x + 2 * q + 3, y + 2 * q + 3), fill=255)
    return m


def parang(band=56, width=2):
    size = int(math.hypot(W, H)) + band * 2
    m = Image.new('L', (size, size), 0)
    d = ImageDraw.Draw(m)
    step = band * .8
    for x0 in range(0, size, band):
        d.line((x0, 0, x0, size), fill=255, width=width)
        y = 0.0
        while y < size:
            pts = [(x0 + band / 2 + math.sin(k / 16 * 2 * math.pi) * band * .3, y + k / 16 * step) for k in range(17)]
            d.line(pts, fill=255, width=width)
            d.ellipse((x0 + band * .78 - 3, y + step * .5 - 3, x0 + band * .78 + 3, y + step * .5 + 3), fill=255)
            y += step
    m = m.rotate(45, resample=Image.BICUBIC)
    l, t = (size - W) // 2, (size - H) // 2
    return m.crop((l, t, l + W, t + H))


def sparkles(img, seed, count, area, size=(2, 6)):
    """Butiran cahaya (bokeh) dan kilau bintang kecil."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = area
    dots = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(dots)
    for _ in range(count):
        x, y, r = rnd.uniform(x0, x1), rnd.uniform(y0, y1), rnd.uniform(*size)
        d.ellipse((x - r, y - r, x + r, y + r), fill=rnd.randint(60, 170))
    img = add_light(img, dots.filter(ImageFilter.GaussianBlur(2.2)), GOLD)
    stars = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(stars)
    for _ in range(max(3, count // 6)):
        x, y, r = rnd.uniform(x0, x1), rnd.uniform(y0, y1), rnd.uniform(9, 20)
        d.line((x - r, y, x + r, y), fill=230, width=1)
        d.line((x, y - r, x, y + r), fill=230, width=1)
        d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=255)
    return add_light(img, stars.filter(ImageFilter.GaussianBlur(.8)))


def gold_frame(img, inset, alpha, width=2, radius=0):
    """Bingkai emas yang lebih terang di kiri atas (seperti terkena cahaya)."""
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).rounded_rectangle((inset, inset, W - inset, H - inset), radius=radius, outline=alpha, width=width)
    shine = gradient((255, 255, 255), (150, 150, 150)).convert('L')
    m = ImageChops.multiply(m, shine)
    gold = Image.new('RGB', (W, H), GOLD)
    return Image.composite(gold, img.convert('RGB'), m).convert(img.mode)


# ---------- latar ----------

def background(kind):
    if kind == 'atasan':
        bg = gradient((30, 20, 12), (8, 6, 4))
        pat = ImageChops.multiply(kawung(), sheen(strength=255))
        base = ImageChops.add(kawung().point(lambda v: v * .09), pat.point(lambda v: v * .32))
        bg = Image.composite(Image.new('RGB', (W, H), GOLD), bg, base)
        # sorot cahaya dari atas dan cahaya hangat di belakang produk
        bg = add_light(bg, soft_ellipse((W * .14, H * .12, W * .86, H * .86), 135, 150), (120, 82, 38))
        beam = Image.new('L', (W, H), 0)
        ImageDraw.Draw(beam).polygon([(W * .38, 0), (W * .62, 0), (W * .86, H * .9), (W * .14, H * .9)], fill=55)
        bg = add_light(bg, beam.filter(ImageFilter.GaussianBlur(60)), (150, 112, 60))
        bg = add_light(bg, soft_ellipse((W * .3, H * .2, W * .7, H * .55), 70, 90), LIGHT)
        bg = sparkles(bg, 7, 70, (50, 50, W - 50, H - 60))
        bg = gold_frame(bg, 24, 230, 2)
        bg = gold_frame(bg, 34, 120, 1)
    else:
        bg = gradient((122, 78, 40), (46, 28, 15))
        pat = parang()
        base = ImageChops.add(pat.point(lambda v: v * .1), ImageChops.multiply(pat, sheen(25, .3)).point(lambda v: v * .25))
        bg = Image.composite(Image.new('RGB', (W, H), (245, 228, 196)), bg, base)
        x0, x1, top, bot = 130, W - 130, 110, LAYOUT['bawahan']['floor'] - 10
        arch = Image.new('L', (W, H), 0)
        ImageDraw.Draw(arch).rounded_rectangle((x0, top, x1, bot + 300), radius=(x1 - x0) // 2, fill=255)
        ImageDraw.Draw(arch).rectangle((0, bot, W, H), fill=0)
        inner = gradient((176, 124, 72), (104, 64, 32))
        inner = add_light(inner, soft_ellipse((W * .22, top - 40, W * .78, H * .62), 190, 110), LIGHT)
        bg = Image.composite(inner, bg, arch)
        # bingkai gapura emas dengan kilau
        rim = Image.new('L', (W, H), 0)
        ImageDraw.Draw(rim).rounded_rectangle((x0 - 14, top - 14, x1 + 14, bot + 314), radius=(x1 - x0) // 2 + 14, outline=255, width=4)
        ImageDraw.Draw(rim).rounded_rectangle((x0 - 24, top - 24, x1 + 24, bot + 324), radius=(x1 - x0) // 2 + 24, outline=110, width=1)
        ImageDraw.Draw(rim).rectangle((0, bot, W, H), fill=0)
        bg = Image.composite(Image.new('RGB', (W, H), GOLD), bg, rim)
        bg = add_light(bg, ImageChops.multiply(rim.filter(ImageFilter.GaussianBlur(5)), sheen(-30, .2)), LIGHT)
        bg = sparkles(bg, 11, 45, (x0 - 60, top - 60, x1 + 60, bot - 40), (1.5, 4.5))
        # lantai mengilap
        floor = gradient((58, 36, 19), (22, 13, 7), W, H - bot)
        bg.paste(floor, (0, bot))
        line = Image.new('L', (W, H), 0)
        ImageDraw.Draw(line).line((50, bot, W - 50, bot), fill=230, width=2)
        bg = Image.composite(Image.new('RGB', (W, H), GOLD), bg, ImageChops.multiply(line, sheen(0, .45)))
        bg = gold_frame(bg, 24, 200, 2)
    return bg.convert('RGBA')


# ---------- potongan ----------

def keep_main(mask):
    """Membuang bercak kecil yang terpisah dari produk (sisa latar atau potongan tetangga)."""
    small = mask.resize((max(1, mask.width // 4), max(1, mask.height // 4)))
    a = np.asarray(small) > 127
    h, w = a.shape
    label = np.zeros((h, w), int)
    sizes = [0]
    for sy in range(h):
        for sx in range(w):
            if a[sy, sx] and not label[sy, sx]:
                n = len(sizes)
                label[sy, sx] = n
                q, count = deque([(sy, sx)]), 0
                while q:
                    y, x = q.popleft(); count += 1
                    for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= ny < h and 0 <= nx < w and a[ny, nx] and not label[ny, nx]:
                            label[ny, nx] = n; q.append((ny, nx))
                sizes.append(count)
    if len(sizes) <= 2:
        return mask
    big = max(sizes)
    keep = np.isin(label, [i for i, s in enumerate(sizes) if i and s >= big * .08])
    keep = Image.fromarray((keep * 255).astype('uint8')).resize(mask.size).filter(ImageFilter.MaxFilter(9))
    return ImageChops.multiply(mask, keep)


def clean(piece):
    piece = piece.convert('RGBA')
    a = piece.getchannel('A')
    a = a.point(lambda v: 255 if v > 140 else 0)            # tepi tegas, buang pinggiran samar
    a = keep_main(a)
    a = a.filter(ImageFilter.MinFilter(3))                    # kikis 1 px sisa latar
    piece.putalpha(a)
    return piece.crop(a.getbbox())


def place(bg, piece, kind):
    L = LAYOUT[kind]
    piece = clean(piece)
    k = min(L['height'] / piece.height, L['width'] / piece.width)
    size = (max(1, round(piece.width * k)), max(1, round(piece.height * k)))
    rgb = piece.convert('RGB').resize(size, Image.LANCZOS)
    if k > 1.2:
        rgb = rgb.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
    a = piece.getchannel('A').resize(size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.9))
    # ujung bawah foto asli terpotong: pudarkan sedikit
    fade = int(size[1] * .05)
    ramp = np.ones(size[1]); ramp[-fade:] = np.linspace(1, .15, fade)
    a = ImageChops.multiply(a, Image.fromarray((ramp[:, None] * np.ones((1, size[0])) * 255).astype('uint8')))
    piece = rgb.convert('RGBA'); piece.putalpha(a)

    x = (W - size[0]) // 2
    y = L['floor'] - size[1]
    # bayangan lembut di lantai
    sh = soft_ellipse((x + size[0] * .1, L['floor'] - 16, x + size[0] * .9, L['floor'] + 20), 170, 16)
    bg = Image.composite(Image.new('RGBA', (W, H), (0, 0, 0, 255)), bg, sh)
    # pantulan tipis di lantai
    refl = piece.transpose(Image.FLIP_TOP_BOTTOM)
    ra = np.asarray(refl.getchannel('A')).astype(float)
    ra *= np.linspace(.22, 0, ra.shape[0])[:, None] ** 1.4
    refl.putalpha(Image.fromarray(ra.astype('uint8')))
    bg.alpha_composite(refl, (x, L['floor']))
    bg.alpha_composite(piece, (x, y))
    return bg


if __name__ == '__main__':
    kind, rest = sys.argv[1], sys.argv[2:]
    base = background(kind)
    for src, dst in zip(rest[::2], rest[1::2]):
        out = place(base.copy(), Image.open(src), kind)
        out.convert('RGB').save(dst, quality=84, optimize=True, progressive=True)
        print('ok', dst)
