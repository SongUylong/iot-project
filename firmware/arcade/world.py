"""The Lumen pixel world for all 320 x 240 dots: smooth edges (scale2x), a soft sky, a moon with light and shadow. Used by make_art.py. python3 world.py out.png shows it."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../arcade/source/')
def scale2x(a):
    p = np.pad(a, ((1, 1), (1, 1), (0, 0)), 'edge'); c, u, d, l, r = p[1:-1, 1:-1], p[:-2, 1:-1], p[2:, 1:-1], p[1:-1, :-2], p[1:-1, 2:]; eq = lambda x, y: (x == y).all(-1)[..., None]; o = np.repeat(np.repeat(a, 2, 0), 2, 1)
    ok = ~eq(u, d) & ~eq(l, r); o[0::2, 0::2] = np.where(ok & eq(l, u), l, c); o[0::2, 1::2] = np.where(ok & eq(u, r), r, c); o[1::2, 0::2] = np.where(ok & eq(l, d), l, c); o[1::2, 1::2] = np.where(ok & eq(d, r), r, c); return o
def world():
    im = Image.open(A + 'world.png').convert('RGB').crop((88, 13, 248, 133)); a = np.asarray(im).astype(int); R, G, B = a[..., 0], a[..., 1], a[..., 2]; H, W = a.shape[:2]; yy, xx = np.mgrid[0:H, 0:W]
    # the sky is every dark violet dot above the mountains. Its dots of 2 colours become one soft colour
    has = lambda *C: np.any([(a == c).all(-1) for c in C], 0); snow = has((207, 196, 255)) & (yy > 44); hill = has((42, 26, 85)); top = np.full(W, 74)
    for x in range(W):
        s = np.where((snow | (hill & (yy > 57)))[:, x])[0]; top[x] = s[0] if len(s) else 74
    under = yy < top[None, :]; sky = has((46, 26, 99), (29, 18, 70), (74, 36, 120), (116, 48, 127), (18, 11, 46), (81, 52, 134)) & under; rock = has((42, 26, 85), (29, 18, 70)) & ~under
    def smooth(mask, times):
      w = mask.astype(float); big = a.astype(float) * w[..., None]
      for _ in range(times):
        k = np.array([1, 4, 6, 4, 1]) / 16; f = lambda m: np.apply_along_axis(lambda v: np.convolve(np.pad(v, 2, 'edge'), k, 'valid'), 0, np.apply_along_axis(lambda v: np.convolve(np.pad(v, 2, 'edge'), k, 'valid'), 1, m)); big = np.stack([f(big[..., i]) for i in range(3)], -1); w = f(w)
      s = np.where(w[..., None] > .02, big / np.maximum(w, .02)[..., None], a); return np.asarray(Image.fromarray(s.clip(0, 255).astype('uint8')).resize((W * 2, H * 2), Image.BICUBIC)).astype(float)
    soft, stone = smooth(sky, 3), smooth(rock, 4); hi = scale2x(a.astype('uint8')); g = np.stack([sky, rock, ~(sky | rock)], -1).astype('uint8') * 255; g = scale2x(g); m, m2 = g[..., 0] > 0, g[..., 1] > 0; Y, X = np.mgrid[0:H * 2, 0:W * 2]
    # the light of the moon, softly around it
    mx, my, mr = 192, 29.5, 28.5; d = np.hypot(X + .5 - mx, Y + .5 - my); glow = np.clip(1 - (d - mr) / 95, 0, 1) ** 2 * (d > mr); soft = soft + glow[..., None] * np.array([46, 30, 62]); o = hi.astype(float); o = np.where(m[..., None], soft, np.where(m2[..., None], stone, o))
    # a round moon with soft craters and a shadow side
    t = np.clip(mr + .5 - d, 0, 1)[..., None]; nx, ny = (X - mx) / mr, (Y - my) / mr; sh = np.clip(.5 + .62 * (-nx * .6 - ny * .55 + np.sqrt(np.clip(1 - nx**2 - ny**2, 0, 1)) * .75), 0, 1)[..., None]; moon = np.array([196, 170, 140]) * (1 - sh) + np.array([255, 246, 214]) * sh
    for cx, cy, r, s in [(177.5, 18, 5, .17), (194, 25.5, 4.5, .15), (186, 38, 6.5, .2), (204, 44.5, 7.5, .22), (201, 13, 3, .12), (211, 27, 3.5, .13), (174, 31, 2.5, .1), (194, 53, 3, .12)]:
        q = np.hypot(X - cx, Y - cy); c = np.clip(r + .5 - q, 0, 1)[..., None]; rim = np.clip(1 - np.abs(np.hypot(X - cx - .8, Y - cy - .8) - r), 0, 1)[..., None]; moon = moon * (1 - c * s) + c * s * np.array([150, 116, 96]); moon = moon + rim * 13 * (1 - c * .5)
    old = (np.hypot(X + .5 - mx, Y + .5 - my) < mr + 3)[..., None]; o = np.where(old & (t < 1), soft, o); o = o * (1 - t) + moon * t; return o.clip(0, 255)
def to565(o):
    """16 bit colours as numbers, with fine ordered dots (8 x 8) so the soft sky has no steps. Gives the numbers for the screen (blue first) and a picture to look at"""
    b = np.array([[0]])
    for _ in range(3): b = np.block([[4 * b, 4 * b + 2], [4 * b + 3, 4 * b + 1]])
    H, W = o.shape[:2]; d = (np.tile(b, (H // 8, W // 8)) + .5) / 64; q = lambda c, n: np.floor(o[..., c] / 255 * n + d).clip(0, n).astype(int); r, g, u = q(0, 31), q(1, 63), q(2, 31); return u << 11 | g << 5 | r, np.stack([r * 255 // 31, g * 255 // 63, u * 255 // 31], -1).astype('uint8')
if __name__ == '__main__': Image.fromarray(to565(world())[1]).resize((960, 720), 0).save(sys.argv[1])
