"""Memisahkan foto kolase (celana, rok) jadi potongan satu-satu.
Cara: memotong di garis putih yang membelah gambar (XY-cut), lalu membuang
kotak tulisan (hampir putih) dan potongan yang terlalu kecil.
Pakai: python scripts/pisah-kolase.py foto/foto-19.jpg ... -> potong/foto-19-1.jpg ...
"""
import sys, os
import numpy as np
from PIL import Image

WHITE = 232      # batas terang dianggap putih
MIN_GAP = 3      # lebar garis putih minimal
MIN_SIDE = 160   # sisi potongan minimal (px)


def gaps(white_line, min_gap):
    """Rentang isi di antara garis putih sepanjang satu sumbu."""
    spans, start, run = [], None, 0
    for i, w in enumerate(white_line):
        if w:
            run += 1
            if start is not None and run >= min_gap:
                spans.append((start, i - run + 1)); start = None
        else:
            if start is None: start = i
            run = 0
    if start is not None: spans.append((start, len(white_line)))
    return spans


def cut(white, box, depth=0):
    y0, y1, x0, x1 = box
    sub = white[y0:y1, x0:x1]
    for axis in (1, 0) if depth % 2 == 0 else (0, 1):
        line = sub.mean(axis=axis) > 0.985
        spans = gaps(line, MIN_GAP)
        if len(spans) > 1:
            out = []
            for a, b in spans:
                nb = (y0 + a, y0 + b, x0, x1) if axis == 1 else (y0, y1, x0 + a, x0 + b)
                out += cut(white, nb, depth + 1)
            return out
    return [box]


def pieces(path):
    im = Image.open(path).convert('RGB')
    a = np.asarray(im)
    white = (a.min(axis=2) > WHITE)
    out = []
    for y0, y1, x0, x1 in cut(white, (0, a.shape[0], 0, a.shape[1])):
        h, w = y1 - y0, x1 - x0
        if h < MIN_SIDE or w < MIN_SIDE * 0.6: continue
        if white[y0:y1, x0:x1].mean() > 0.6: continue   # kotak tulisan
        out.append(im.crop((x0, y0, x1, y1)))
    return out


if __name__ == '__main__':
    os.makedirs('potong', exist_ok=True)
    for p in sys.argv[1:]:
        base = os.path.splitext(os.path.basename(p))[0]
        ps = pieces(p)
        for k, pc in enumerate(ps, 1):
            pc.save(f'potong/{base}-{k}.jpg', quality=92)
        print(base, len(ps), [pc.size for pc in ps])
