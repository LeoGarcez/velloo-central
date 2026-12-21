#!/bin/bash
# Render de cinema (rodada 5): 240 fps → 30 fps com obturador (~225°: média de 5 de cada 8 quadros) + grão leve. Uma peça por vez.
#   kit/cinema.sh <slug>   → export/<slug>.mp4 (sem som; depois node kit/som.mjs --junta, de dentro da pasta da peça)
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"; SLUG="${1:?uso: kit/cinema.sh <slug>}"; cd "$RAIZ/videos/$SLUG"
TRAVA="$RAIZ/.render.lock"; BRUTO="$RAIZ/export/.$SLUG-240.mp4"; SAIDA="$RAIZ/export/$SLUG.mp4"
[ -f junta.py ] && python3 junta.py
Q=$(node kit/montar.mjs | sed -n 's/.* \([0-9][0-9]*\) quadros.*/\1/p' | head -1)
until mkdir "$TRAVA" 2>/dev/null; do echo "outro render em andamento; esperando 20 s"; sleep 20; done
trap 'rmdir "$TRAVA" 2>/dev/null || true' EXIT
npx --yes --offline hyperframes@0.10.20 render -f 240 --crf 12 -w 3 --include-outside-files -o "$BRUTO" | grep -E "rendered|◇|rror" || true
rmdir "$TRAVA"; trap - EXIT
ffmpeg -v error -y -i "$BRUTO" -vf "tmix=frames=5:weights='1 1 1 1 1',select='eq(mod(n,8),4)',setpts=N/30/TB,noise=c0s=3:c0f=t+u,format=yuv420p" -r 30 -frames:v "$Q" -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$SAIDA"
rm -f -- "${BRUTO:?}"
ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 "$SAIDA"; echo "esperado: 1080,1920,30/1,$Q"; ls -la "$SAIDA"
