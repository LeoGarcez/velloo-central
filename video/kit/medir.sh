#!/bin/bash
# Mede a caixa (bbox) da tinta num quadro renderizado e diz o centro. Serve para provar que o logo está no meio.
#   kit/medir.sh <quadro.png|video.mp4> [y0 y1] [quadro]
# y0 y1 = faixa vertical a medir (padrão 0 1920; use para deixar a linha de apoio de fora). quadro = nº do quadro (vídeo).
set -euo pipefail
ARQ="$1"; Y0="${2:-0}"; Y1="${3:-1920}"; N="${4:-0}"
H=$((Y1 - Y0))
OUT=$(ffmpeg -hide_banner -nostats -i "$ARQ" -vf "select=eq(n\,$N),crop=iw:$H:0:$Y0,bbox=min_val=48" -frames:v 1 -f null - 2>&1 | grep -o 'x1:[0-9]* x2:[0-9]* y1:[0-9]* y2:[0-9]*' | tail -1)
if [ -z "$OUT" ]; then echo "nada medido (quadro preto nessa faixa?)"; exit 1; fi
X1=$(echo "$OUT" | sed -E 's/x1:([0-9]+).*/\1/'); X2=$(echo "$OUT" | sed -E 's/.*x2:([0-9]+).*/\1/')
YA=$(echo "$OUT" | sed -E 's/.*y1:([0-9]+).*/\1/'); YB=$(echo "$OUT" | sed -E 's/.*y2:([0-9]+).*/\1/')
YA=$((YA + Y0)); YB=$((YB + Y0))
echo "caixa: x ${X1}–${X2} · y ${YA}–${YB} · tamanho $((X2 - X1 + 1))×$((YB - YA + 1))"
echo "centro: x $(echo "scale=1; ($X1 + $X2 + 1) / 2" | bc) · y $(echo "scale=1; ($YA + $YB + 1) / 2" | bc)   (meio do quadro 1080×1920 = 540 · 960)"
