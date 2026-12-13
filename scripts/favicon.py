# Favicon Anji Collection: lambang emas dari logo (img/logo-lambang.png)
# di kotak hitam bersudut bulat.  python scripts/favicon.py img
import sys
from PIL import Image, ImageDraw
out = sys.argv[1]
mark = Image.open(f'{out}/logo-lambang.png').convert('RGBA')

def icon(size, pad):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=255)
    im.paste(Image.new('RGBA', (S, S), (14, 11, 8, 255)), (0, 0), mask)
    m = int(S * pad); w = S - 2 * m
    im.alpha_composite(mark.resize((w, w), Image.LANCZOS), (m, m))
    return im.resize((size, size), Image.LANCZOS)

icon(32, .04).save(f'{out}/favicon-32.png')
for s in (180, 192, 512):
    icon(s, .1).save(f'{out}/favicon-{s}.png')
icon(64, .04).save(f'{out}/../favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
