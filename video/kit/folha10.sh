#!/bin/bash
# Folha de 10 quadros por segundo de um trecho (para olhar uma transição quadro a quadro).
#   kit/folha10.sh <video.mp4> <t0> <t1> <saida.jpg>     ex.: kit/folha10.sh export/e5-previa.mp4 6.5 9.5 /tmp/t.jpg   (10 por linha)
set -euo pipefail
V="$1"; A="$2"; B="$3"; O="$4"; D=$(echo "$B - $A" | bc -l); N=$(printf "%.0f" "$(echo "$D * 10" | bc -l)"); L=$(( (N + 9) / 10 ))
ffmpeg -v error -y -ss "$A" -t "$D" -i "$V" -vf "fps=10,scale=216:-1,tile=10x${L}:padding=3:color=0x333333" -frames:v 1 -q:v 3 "$O"; echo "$O  (${N} quadros, ${A} a ${B} s)"
