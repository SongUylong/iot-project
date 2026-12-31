"""Makes fonts.h: the Lumen font (Cascadia Code Bold, SIL Open Font License) as small grey pictures for the robot's screen. python3 make_fonts.py"""
import os
from PIL import Image, ImageDraw, ImageFont
F = os.path.expanduser('~/Library/Fonts/CaskaydiaCoveKhmerMono-Bold.ttf'); out = ['/* made by make_fonts.py: Cascadia Code Bold, SIL Open Font License. 4 bits per dot, characters 32 to 126 */', '#pragma once', '#include <Arduino.h>', 'struct Font { uint8_t w, h; const uint8_t *d; };']
for n, s in (('S', 14), ('M', 21), ('L', 46)):
    f = ImageFont.truetype(F, s); w = round(f.getlength('M')); a, d = f.getmetrics(); box = [f.getbbox(chr(c)) for c in range(33, 127)]; top = min(b[1] for b in box); h = max(b[3] for b in box) - top; b = []
    for c in range(32, 127):
        im = Image.new('L', (w + w % 2, h), 0); ImageDraw.Draw(im).text((0, -top), chr(c), 255, font=f); p = list(im.getdata()); b += [(p[i] >> 4) << 4 | p[i + 1] >> 4 for i in range(0, len(p), 2)]
    out += [f'static const uint8_t F{n}_[] PROGMEM = {{{",".join(map(str, b))}}};', f'static const Font F{n} = {{{w + w % 2}, {h}, F{n}_}};']; print(n, w, h, len(b))
open('fonts.h', 'w').write('\n'.join(out) + '\n')
