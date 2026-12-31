#!/bin/bash
# Makes the Arcade 3D wiring page in site/dist/arcade-3d. Needs bun, python3, ImageMagick and the original photos.
set -e
cd "$(dirname "$0")"
O=../../site/dist/arcade-3d
mkdir -p "$O"
[ -d node_modules ] || bun install >/dev/null
bun build main.js --minify --target=browser --format=iife --outfile="$O/app.js" >/dev/null
S=../../arcade-board/source/img/k3101.src
# the real screen, flat, turned so its pins point left
magick "png:$S" -background white -flatten -crop 416x690+291+364 +repage -rotate 90 -quality 86 "$O/screen-back.jpg"
magick "png:$S" -background white -flatten -crop 425x692+734+362 +repage -rotate 90 -quality 86 "$O/screen-front.jpg"
python3 - "$O" <<'P'
import json, re, sys
src = open('../../site/build.py').read()
ns = {}
exec(src[src.index('KH = ['):src.index('tot = lambda')], ns)
where = {98: 'esp', 3101: 'screen', 2724: 'amp', 1103: 'knob', 1818: 'led', 2561: 'red', 2559: 'blue', 1864: 'sw', 3393: 'usb', 515: 'caps', 686: 'led', 187: 'esp', 184: 'esp', 'mic': 'mic', 'spk': 'speaker', 'board': 'esp'}
main, small, tools = [], [], []
for G in (ns['KH'], ns['LS']):
    for name, g in G:
        for x in g:
            if not x[3] or x[0] == 'pen':
                continue
            row = [x[0], x[1], x[7], where.get(x[0], '')]
            (tools if name.startswith('Tools') else main if x[0] in where and x[0] not in (187, 184, 686) else small).append(row)
D = [['On the table', main], ['Small parts', small], ['Tools', tools]]
open(sys.argv[1] + '/index.html', 'w').write(open('page.html').read().replace('/*DATA*/', json.dumps(D, ensure_ascii=False)))
print('done', [len(g) for _, g in D])
P
# The whole Arcade plan, with a parts check
Z=../../site/dist/arcade-plan
mkdir -p "$Z"
python3 - "$Z" <<'P'
import json, sys
src = open('../../site/build.py').read()
ns = {}
exec(src[src.index('KH = ['):src.index('tot = lambda')], ns)
main, small, tools = [], [], []
for shop, G in (('KHMERES', ns['KH']), ('LetStore', ns['LS'])):
    for name, g in G:
        for x in g:
            if not x[3] or x[0] == 'pen':
                continue
            n = 1 if x[0] == 686 else x[3]
            row = [str(x[0]), x[1], n, x[8], f"{shop} {x[2]}, ${x[5] * x[3] / 100:.2f}".replace(' ,', ','), x[0]]
            (tools if name.startswith('Tools') else main if name in ('Main parts',) or x[0] in ('mic', 'spk', 'board') else small).append(row)
tools += [['iron', 'Soldering iron and stand', 1, 'With a clean tip.', '', 0], ['shrink', 'Heat shrink tubes', 1, '5 mm and 2.5 mm.', 'KHMERES es0385 for 2.5 mm, $0.10', 0], ['charger', 'Charger, 5V 2A', 1, 'With the wide USB port.', '', 0], ['cable', 'USB cable to USB-C', 1, 'It must carry data, not only charge.', '', 0]]
D = [['Main parts', main], ['Small parts', small], ['Tools', tools]]
page = open('arcade-plan.html').read(); assert page.count('/*PARTS*/[]') == 1
open(sys.argv[1] + '/index.html', 'w').write(page.replace('/*PARTS*/[]', json.dumps(D, ensure_ascii=False)))
print('done: arcade-plan,', sum(len(g) for _, g in D), 'parts')
P
# The plan for the microphone and the voice
mkdir -p ../../site/dist/arcade-voice; cp arcade-voice.html ../../site/dist/arcade-voice/index.html
mkdir -p ../../site/dist/arcade-voice/test-6; cp arcade-test6.html ../../site/dist/arcade-voice/test-6/index.html
mkdir -p ../../site/dist/arcade-voice/robot; cp arcade-robot.html ../../site/dist/arcade-voice/robot/index.html
# Arcade from zero, part 1: only the solder board
Z=../../site/dist/arcade-build
mkdir -p "$Z"
bun checkarcade.mjs
bun build arcade1.js --minify --target=browser --format=iife --outfile="$Z/arcade1.js" >/dev/null
cp arcade1.html "$Z/index.html"
cp checker.js parts.js "$Z/"
# Arcade, parts 2 to 5: power, screen, sound, controls, and the last check of everything
bun build arcade2.js --minify --target=browser --format=iife --outfile="$Z/arcade2.js" >/dev/null
for p in 2:power 3:screen 4:sound 5:controls 7:final; do mkdir -p "$Z/${p#*:}"; sed "s|data-part=\"A0\"|data-part=\"A${p%%:*}\"|;s|SCRIPT|arcade2.js|" arcade-part.html > "$Z/${p#*:}/index.html"; done
# Arcade, part 6: the case, with the printed pieces of arcade/source
mkdir -p "$Z/case"; sed 's/^const PRINT=/window.PRINT=/;s/,PVOL=/;window.PVOL=/' ../../arcade/source/print_data.js > "$Z/case/pieces.js"
bun build arcade6.js --minify --target=browser --format=iife --outfile="$Z/case/arcade6.js" >/dev/null
sed 's|data-part="A0"|data-part="A6"|;s|<script src="../SCRIPT">|<script src="pieces.js"></script><script src="arcade6.js">|' arcade-part.html > "$Z/case/index.html"
echo "done: arcade-build"
# Car from zero, part 1: the solder board
Z=../../site/dist/racer-build
mkdir -p "$Z"
bun build car1.js --minify --target=browser --format=iife --outfile="$Z/car1.js" >/dev/null
cp car1.html "$Z/index.html"
cp checker.js "$Z/checker.js"
echo "done: racer-build"
# Car, parts 2 to 4: power, motors, lights
bun checkwires.mjs
bun build car2.js --minify --target=browser --format=iife --outfile="$Z/car2.js" >/dev/null
for p in 2:power 3:motors 4:lights; do mkdir -p "$Z/${p#*:}"; cp "car-part${p%%:*}.html" "$Z/${p#*:}/index.html"; done
echo "done: racer-build parts 2 to 4"
# Car, the new board for the 38-pin ESP32 on the black 5 x 7 cm board. The 2 photos in img/ are Eric's, made by hand
Z=../../site/dist/racer-38
mkdir -p "$Z/img"
bun checkcar38.mjs
bun build car38.js --minify --target=browser --format=iife --outfile="$Z/car38.js" >/dev/null
cp car38.html "$Z/index.html"
cp checker.js "$Z/checker.js"
echo "done: racer-38"
