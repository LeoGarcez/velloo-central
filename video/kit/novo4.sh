#!/bin/bash
# Cria uma peça nova a partir do molde:  kit/novo4.sh <slug>   →  videos/<slug>/
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="${1:-}"
if [ -z "$SLUG" ]; then echo "uso: kit/novo4.sh <slug>   (ex.: kit/novo4.sh short-reset)"; exit 1; fi
DEST="$RAIZ/videos/$SLUG"
if [ -e "$DEST" ]; then echo "já existe: $DEST (nada foi mexido)"; exit 1; fi
mkdir -p "$RAIZ/videos"
cp -R "$RAIZ/kit/molde4" "$DEST"
ln -s ../../kit "$DEST/kit"       # o kit é um só: atalho, não cópia
ln -s ../../shots "$DEST/shots"   # capturas: src="shots/<bloco>/<nome>.png"
ln -s ../../fotos "$DEST/fotos"
sed -i '' "s/slug: 'molde4'/slug: '$SLUG'/" "$DEST/cenas.js"
(cd "$DEST" && node kit/montar.mjs)
echo "pronto: $DEST  (edite cenas.js e compositions/, depois: node kit/montar.mjs)"
