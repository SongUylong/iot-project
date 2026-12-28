#!/bin/bash
# Makes the RC car page. Needs python3, bun and ImageMagick, and the shop photos in img/ (not in Git).
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || bun install >/dev/null
bun build main.js --minify --target=browser --format=iife --outfile=out.js >/dev/null
python3 build.py
