#!/bin/bash
# Makes the print files and the web page. Needs python3 and bun.
set -e
cd "$(dirname "$0")"
[ -d .venv ] || { python3 -m venv .venv; .venv/bin/pip -q install -r requirements.txt; }
[ -d node_modules ] || bun install >/dev/null
.venv/bin/python arcade_print.py ../print-files      # checks the pieces, then writes the 3MF files
.venv/bin/python export.py > /dev/null                # the same pieces for the web page
python3 mk.py
bun build main.js --minify --target=browser --format=iife --outfile=out.js > /dev/null
python3 - <<'P'
import base64
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
h=open('page.html').read()
for k,f in [('PIX','pix.woff2'),('CR','cr.woff2'),('CB','cb.woff2'),('WORLD','world.png')]: h=h.replace('/*'+k+'*/',b(f))
open('../index.html','w').write(h.replace('/*BUNDLE*/',open('out.js').read().replace('</script','<\\/script')))
P
echo "done: index.html and print-files/"
