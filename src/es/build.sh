#!/bin/bash
# uso: ./build.sh nombre  -> dist/nombre/index.html   (meta: 1 título, 2 descripción, 3 familias de Google Fonts)
set -e
n=$1; mkdir -p dist/$n
title=$(sed -n 1p $n.meta); desc=$(sed -n 2p $n.meta); fonts=$(sed -n 3p $n.meta)
{
printf '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
printf '<title>%s</title>\n<meta name="claude:search" content="%s">\n' "$title" "$desc"
printf '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?%s&display=swap" rel="stylesheet">\n<style>\n' "$fonts"
cat ../$n.css ../base.css ../$n.page.css 2>/dev/null || true
printf '</style>\n</head>\n<body>\n'
cat $n.body.html
printf '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script>\n{\n'
cat lib.js $n.js
printf '\nreveal();\n}\n</script>\n</body>\n</html>\n'
} > dist/$n/index.html
echo "built dist/$n/index.html $(wc -c < dist/$n/index.html) bytes"
