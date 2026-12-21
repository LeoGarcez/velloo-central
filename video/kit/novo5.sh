#!/bin/bash
# Cria uma peça nova na linguagem da rodada 6:  kit/novo5.sh <slug>   →  videos/<slug>/
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="${1:-}"
if [ -z "$SLUG" ]; then echo "uso: kit/novo5.sh <slug>   (ex.: kit/novo5.sh e5-matchmaking)"; exit 1; fi
DEST="$RAIZ/videos/$SLUG"
if [ -e "$DEST" ]; then echo "já existe: $DEST (nada foi mexido)"; exit 1; fi
cp -R "$RAIZ/kit/molde5" "$DEST"
ln -s ../../kit "$DEST/kit"; ln -s ../../shots "$DEST/shots"; ln -s ../../fotos "$DEST/fotos"
sed -i '' "s/slug: 'molde5'/slug: '$SLUG'/" "$DEST/cenas.js"
(cd "$DEST" && python3 junta.py && node kit/montar.mjs)
echo "pronto: $DEST  (HTML em compositions/corpo.html, movimento em movimento.js → python3 junta.py; duração em cenas.js → node kit/montar.mjs)"
