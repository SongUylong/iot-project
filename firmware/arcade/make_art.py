"""Makes art.h for the robot's screen: the Lumen pixel world and two fonts (Pixelify Sans and Cascadia Code, both SIL Open Font License). python3 make_art.py"""
import io, os
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../arcade/source/'); out = ['/* made by make_art.py. Fonts: Pixelify Sans and Cascadia Code, SIL Open Font License. 4 bits per dot */', '#pragma once', '#include <Arduino.h>', '/* one letter: where its picture starts, its width in dots (even), its left edge, and how far the next letter is */', 'struct Glyph { uint32_t at; uint8_t w; int8_t x; uint8_t adv; };', 'struct Font { uint8_t h; const Glyph *g; const uint8_t *d; };']
def ttf(name):
    f = TTFont(A + name); f.flavor = None; b = io.BytesIO(); f.save(b); return b
def font(n, src, size, weight=None, chars=range(32, 127), hard=False):
    b = ttf(src); b.seek(0); f = ImageFont.truetype(b, size)
    if weight:
        try: f.set_variation_by_axes([weight])
        except OSError: pass
    box = {c: f.getbbox(chr(c)) for c in range(32, 127)}; top = min(box[c][1] for c in chars if c > 32); h = max(box[c][3] for c in chars if c > 32) - top; g, d = [], []
    for c in range(32, 127):
        x0, _, x1, _ = box[c]; w = max(0, x1 - x0); w += w % 2; adv = round(f.getlength(chr(c)))
        if c not in chars or c == 32 or not w: g.append((len(d), 0, 0, adv)); continue
        im = Image.new('L', (w, h), 0); ImageDraw.Draw(im).text((-x0, -top), chr(c), 255, font=f); p = list(im.tobytes()); p = [255 if v > 110 else 0 for v in p] if hard else p
        g.append((len(d), w, x0, adv)); d += [(p[i] >> 4) << 4 | p[i + 1] >> 4 for i in range(0, len(p), 2)]
    out.extend([f'static const uint8_t {n}_d[] = {{{",".join(map(str, d))}}};', f'static const Glyph {n}_g[] = {{{",".join("{%d,%d,%d,%d}" % q for q in g)}}};', f'static const Font {n} = {{{h}, {n}_g, {n}_d}};']); print(n, 'height', h, 'bytes', len(d))
font('S', 'cb.woff2', 13); font('R', 'cr.woff2', 13); font('M', 'cb.woff2', 18); font('T', 'pix.woff2', 26, 600); font('C', 'pix.woff2', 58, 600, [ord(c) for c in '0123456789:-LUMENGOl '])
im = Image.open(A + 'world.png').convert('RGB').crop((88, 13, 248, 133)); pal = sorted(set(im.getdata())); ix = {c: i for i, c in enumerate(pal)}; q = lambda c: (c[0] >> 3) << 11 | (c[1] >> 2) << 5 | c[2] >> 3
out += [f'static const uint16_t WORLD_PAL[] = {{{",".join(map(str, map(q, pal)))}}};', f'static const uint8_t WORLD_N = {len(pal)};', f'static const uint8_t WORLD[160 * 120] = {{{",".join(str(ix[c]) for c in im.getdata())}}};']; print('world', len(pal), 'colours')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'art.h'), 'w').write('\n'.join(out) + '\n')
