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
# Arcade from zero, part 1: only the solder board
Z=../../site/dist/arcade-build
mkdir -p "$Z"
bun checkarcade.mjs
bun build arcade1.js --minify --target=browser --format=iife --outfile="$Z/arcade1.js" >/dev/null
cp arcade1.html "$Z/index.html"
cp checker.js "$Z/checker.js"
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
