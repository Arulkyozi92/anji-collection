"""Logo Anji Collection: medali renda bunga emas (simetris) di atas nama toko.
Menulis logo/logo-anji.html (sumber, huruf dari Google Fonts); gambar PNG dibuat
dengan Chrome tanpa layar (lihat README)."""
import math, pathlib

W, CX = 1000, 500
out = []

def f(v): return f'{v:.1f}'

def smooth(pts):
    """Garis halus lewat titik-titik (Catmull-Rom ke kurva Bezier)."""
    d = f'M{f(pts[0][0])},{f(pts[0][1])}'
    for i in range(len(pts) - 1):
        p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, len(pts) - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f' C{f(c1[0])},{f(c1[1])} {f(c2[0])},{f(c2[1])} {f(p2[0])},{f(p2[1])}'
    return d

def vine(start, mid, c, r0, a0, turns, sgn, n=40):
    """Sulur: dari start lewat mid lalu menggulung (spiral) di sekitar c."""
    sp = []
    for i in range(n + 1):
        t = i / n
        a = a0 + sgn * t * turns * 2 * math.pi
        r = r0 * (1 - .82 * t)
        sp.append((c[0] + r * math.cos(a), c[1] + r * math.sin(a)))
    return [start, mid] + sp

def leaf(x, y, ang, L, w=.34):
    a = math.radians(ang)
    return (f'<path class="leaf" transform="translate({f(x)} {f(y)}) rotate({f(math.degrees(a))})" '
            f'd="M0,0 C{f(L*.25)},{f(-L*w)} {f(L*.75)},{f(-L*w*.8)} {f(L)},0 C{f(L*.75)},{f(L*w*.8)} {f(L*.25)},{f(L*w)} 0,0Z"/>'
            f'<path class="vein" transform="translate({f(x)} {f(y)}) rotate({f(math.degrees(a))})" d="M{f(L*.12)},0 L{f(L*.82)},0"/>')

def leaves_along(pts, idxs, L, side=1):
    s = ''
    for k, i in enumerate(idxs):
        p, q = pts[i], pts[i + 1]
        ang = math.degrees(math.atan2(q[1] - p[1], q[0] - p[0]))
        s += leaf(p[0], p[1], ang + side * (-55 if k % 2 == 0 else 55), L * (1 - .08 * k))
    return s

def petal(x, y, ang, L, w=.42, cls='petal'):
    return (f'<path class="{cls}" transform="translate({f(x)} {f(y)}) rotate({f(ang)})" '
            f'd="M0,0 C{f(-L*w)},{f(-L*.35)} {f(-L*w*.55)},{f(-L*.85)} 0,{f(-L)} C{f(L*w*.55)},{f(-L*.85)} {f(L*w)},{f(-L*.35)} 0,0Z"/>')

def flower(x, y, s, ang=0):
    """Bunga kecil mekar: tiga kelopak dan kelopak dalam."""
    g = f'<g transform="translate({f(x)} {f(y)}) rotate({f(ang)}) scale({s})">'
    g += petal(0, 0, 0, 46) + petal(0, 0, -42, 38) + petal(0, 0, 42, 38)
    g += petal(0, 0, -78, 26) + petal(0, 0, 78, 26)
    g += petal(0, -4, 0, 28, .4, 'inner') + '<circle class="dot" cx="0" cy="4" r="5"/></g>'
    return g

half = ''
# sulur besar: dari tengah bawah, naik ke kanan dan menggulung
v1 = vine((512, 470), (600, 470), (700, 330), 92, math.radians(100), 1.15, -1)
half += f'<path class="stem" d="{smooth(v1)}"/>' + leaves_along(v1, [3, 8, 14], 42)
# sulur bawah: ke kanan lalu menggulung ke bawah
v2 = vine((520, 488), (640, 505), (772, 452), 62, math.radians(200), 1.2, 1)
half += f'<path class="stem thin" d="{smooth(v2)}"/>' + leaves_along(v2, [2, 9], 32, -1)
# sulur atas: dari kelopak tengah naik melengkung ke kanan atas
v3 = vine((520, 362), (578, 318), (628, 238), 52, math.radians(185), 1.2, 1)
half += f'<path class="stem thin" d="{smooth(v3)}"/>' + leaves_along(v3, [1, 7], 28)
# bunga di ujung dan cabang
half += flower(800, 330, .95, 62) + flower(690, 520, .7, 128) + flower(712, 196, .55, 48)
# sulur kecil tambahan di sela-sela
v4 = vine((600, 470), (640, 430), (612, 398), 26, math.radians(20), 1.1, -1, 24)
half += f'<path class="stem thin" d="{smooth(v4)}"/>'
half += leaf(546, 268, -120, 30) + leaf(560, 330, -20, 26) + leaf(650, 300, 30, 24)
# butiran
for (x, y, r) in [(588, 300, 4), (742, 262, 5), (836, 400, 4), (612, 455, 3.5), (565, 180, 3.5), (760, 545, 4)]:
    half += f'<circle class="dot" cx="{x}" cy="{y}" r="{r}"/>'

# renda: lengkung bergigi mengelilingi bagian atas
lace = ''
R, cy = 365, 520
for i in range(25):
    a0 = math.pi + i * math.pi / 25; a1 = a0 + math.pi / 25
    x0, y0 = CX + R * math.cos(a0), cy + R * math.sin(a0)
    x1, y1 = CX + R * math.cos(a1), cy + R * math.sin(a1)
    am = (a0 + a1) / 2
    xm, ym = CX + (R + 24) * math.cos(am), cy + (R + 24) * math.sin(am)
    lace += f'M{f(x0)},{f(y0)} Q{f(xm)},{f(ym)} {f(x1)},{f(y1)} '
    xi, yi = CX + (R + 12) * math.cos(am), cy + (R + 12) * math.sin(am)
    lace += f'M{f(CX + R * math.cos(a0 + .02))},{f(cy + R * math.sin(a0 + .02))} Q{f(xi)},{f(yi)} {f(CX + R * math.cos(a1 - .02))},{f(cy + R * math.sin(a1 - .02))} '
    xt, yt = CX + (R + 34) * math.cos(am), cy + (R + 34) * math.sin(am)
    out.append(f'<circle class="dot" cx="{f(xt)}" cy="{f(yt)}" r="4"/>')
    xd, yd = CX + (R + 9) * math.cos(am), cy + (R + 9) * math.sin(am)
ring = ''.join(petal(CX + (R - 30) * math.cos(math.pi + i * math.pi / 36), cy + (R - 30) * math.sin(math.pi + i * math.pi / 36),
                     math.degrees(math.pi + i * math.pi / 36) + 90, 16, .45) for i in range(2, 35))
beads = ''.join(f'<circle class="dot" cx="{f(CX + (R - 16) * math.cos(math.pi + i * math.pi / 60))}" '
                f'cy="{f(cy + (R - 16) * math.sin(math.pi + i * math.pi / 60))}" r="2"/>' for i in range(1, 60))

center = ''
# bunga teratai di tengah
for ang, L in [(0, 150), (-30, 118), (30, 118), (-62, 86), (62, 86)]:
    center += petal(CX, 488, ang, L)
center += petal(CX, 480, 0, 96, .38, 'inner') + petal(CX, 476, 0, 52, .36, 'petal')
center += f'<circle class="dot" cx="{CX}" cy="492" r="9"/>'
# tetes di puncak
center += f'<path class="petal" d="M{CX},300 C{CX-10},284 {CX-6},268 {CX},258 C{CX+6},268 {CX+10},284 {CX},300Z"/>'
center += f'<circle class="dot" cx="{CX}" cy="244" r="5"/>'

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 1000" width="{W}" height="1000">
  <defs>
    <linearGradient id="emas" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f3dfab"/><stop offset=".45" stop-color="#e6c98a"/>
      <stop offset="1" stop-color="#b8904a"/>
    </linearGradient>
    <linearGradient id="emas-teks" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f5e3b5"/><stop offset=".55" stop-color="#e0bf7c"/><stop offset="1" stop-color="#b38a45"/>
    </linearGradient>
    <g id="separuh">{half}</g>
  </defs>
  <style>
    .stem {{ fill: none; stroke: url(#emas); stroke-width: 7; stroke-linecap: round; }}
    .stem.thin {{ stroke-width: 4.5; }}
    .leaf, .petal, .dot {{ fill: url(#emas); }}
    .inner {{ fill: var(--bg, #0e0b08); stroke: url(#emas); stroke-width: 3; }}
    .vein {{ stroke: var(--bg, #0e0b08); stroke-width: 2; stroke-linecap: round; }}
    .lace {{ fill: none; stroke: url(#emas); stroke-width: 3.5; }}
    .brand {{ font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 200px; letter-spacing: 6px; fill: url(#emas-teks); }}
    .sub {{ font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 30px; letter-spacing: 10px; fill: url(#emas-teks); }}
    .rule {{ stroke: #c9a45c; stroke-width: 2; }}
  </style>
  <path class="lace" d="{lace}"/>{''.join(out)}{beads}{ring}
  <use href="#separuh"/><use href="#separuh" transform="translate({2*CX} 0) scale(-1 1)"/>
  {center}
  <text class="brand" id="anji" x="{CX}" y="742" text-anchor="middle">Anji</text>
  <text class="sub" id="col" x="{CX}" y="826" text-anchor="end">COLLECTION</text>
  <path class="rule" d="M300,880 H470 M530,880 H700"/>
  <path class="petal" d="M{CX},869 L{CX+11},880 L{CX},891 L{CX-11},880Z"/>
</svg>'''

page = f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Logo Anji Collection</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&display=block">
<link rel="stylesheet" href="logo.css">
</head><body>{svg}<script>if (location.search.includes('bening')) document.body.className = 'bening';
// COLLECTION berakhir di ujung kanan huruf Anji, diukur setelah huruf termuat
document.fonts.ready.then(() => {{ const b = document.getElementById('anji').getBBox(); document.getElementById('col').setAttribute('x', b.x + b.width - 4); }});</script></body></html>
'''
root = pathlib.Path(__file__).resolve().parent.parent / 'logo'
(root / 'logo-anji.html').write_text(page)
(root / 'logo.css').write_text('''html, body { margin: 0; }
body { --bg: #0e0b08; background: radial-gradient(circle at 50% 38%, #2b1a0f, #0e0b08 70%); }
body.bening { background: transparent; }
svg { display: block; width: 1000px; height: 1000px; }
''')
