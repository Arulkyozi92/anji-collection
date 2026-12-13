# Memotong logo Anji Collection (kiriman WA Najib) jadi PNG berlatar bening:
# python scripts/logo-wa.py asal/logo-wa-najib.webp img

import sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB').crop((52, 594, 700, 1204))

def bening(img):
    img = img.convert('RGB'); W, H = img.size
    o = Image.new('RGBA', (W, H)); s = img.load(); d = o.load()
    for y in range(H):
        for x in range(W):
            r, g, b = s[x, y]; m = max(r, g, b)
            a = max(0, min(255, int((m - 28) * 1.7)))
            if a == 0: d[x, y] = (0, 0, 0, 0); continue
            k = 255 / max(a, 1)
            d[x, y] = (min(255, int(r * k * 0.9)), min(255, int(g * k * 0.9)), min(255, int(b * k * 0.9)), a)
    return o

def trim(o, pad=4):
    x0, y0, x1, y1 = o.getbbox()
    return o.crop((max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad))

full = trim(bening(im))
emblem = trim(bening(im.crop((0, 95, im.width, 445))))
full.save(f'{out}/logo-anji.png')
emblem.save(f'{out}/logo-lambang.png')
print(full.size, emblem.size)
