# Favicon Anji Collection: monogram AC emas di kotak gelap bersudut bulat;
# ukuran besar (layar utama HP) diberi tulisan ANJI di bawahnya.
import sys
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]
DIDOT = '/System/Library/Fonts/Supplemental/Didot.ttc'
BOLD = 2
GOLD, GOLD_HI, BG, SOGA = (201,164,92), (230,201,138), (14,11,8), (43,26,15)

def icon(size, words):
    S = size * 4  # gambar besar lalu diperkecil supaya halus
    im = Image.new('RGBA', (S, S), (0,0,0,0))
    # latar: gradasi soga ke hitam di kotak bulat
    grad = Image.new('RGBA', (S, S))
    gd = ImageDraw.Draw(grad)
    for y in range(S):
        t = y / S
        gd.line([(0,y),(S,y)], fill=tuple(int(SOGA[i]*(1-t)+BG[i]*t) for i in range(3))+(255,))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0,0,S-1,S-1], radius=int(S*.22), fill=255)
    im.paste(grad, (0,0), mask)
    d = ImageDraw.Draw(im)
    # bingkai emas tipis
    m = int(S*.075)
    d.rounded_rectangle([m,m,S-1-m,S-1-m], radius=int(S*.16), outline=GOLD+(255,), width=max(4, int(S*.018)))
    # monogram AC
    f = ImageFont.truetype(DIDOT, int(S*(.46 if words else .58)), index=0 if words else BOLD)
    text = 'AC'
    box = d.textbbox((0,0), text, font=f)
    w, h = box[2]-box[0], box[3]-box[1]
    cy = S*(.43 if words else .5)
    d.text(((S-w)/2-box[0], cy-h/2-box[1]), text, font=f, fill=GOLD_HI+(255,))
    if words:
        g = ImageFont.truetype(DIDOT, int(S*.105), index=0)
        word = ' '.join('ANJI')
        b = d.textbbox((0,0), word, font=g)
        d.text(((S-(b[2]-b[0]))/2-b[0], S*.70-b[1]), word, font=g, fill=GOLD+(255,))
    return im.resize((size, size), Image.LANCZOS)

icon(32, False).save(f'{out}/favicon-32.png')
icon(180, True).save(f'{out}/favicon-180.png')
icon(192, True).save(f'{out}/favicon-192.png')
icon(512, True).save(f'{out}/favicon-512.png')
icon(64, False).save(f'{out}/../favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64)])
