#!/bin/bash
# Render de UMA peça com a trava (um render por vez na máquina), conferência e folha de revisão 1 fps.
#   kit/render.sh <slug> [draft|high]
#   draft (padrão) → export/<slug>-previa.mp4 + export/<slug>-previa-folha.jpg
#   high           → export/<slug>.mp4        + export/<slug>-folha.jpg
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="${1:-}"; Q="${2:-draft}"
if [ -z "$SLUG" ] || [ ! -d "$RAIZ/videos/$SLUG" ]; then echo "uso: kit/render.sh <slug> [draft|high]   (slug = pasta em videos/)"; exit 1; fi
if [ "$Q" != "draft" ] && [ "$Q" != "high" ]; then echo "qualidade: draft ou high (veio: $Q)"; exit 1; fi
HFV="0.10.20"                              # a versão fixada do HyperFrames (a mesma do LEIA)
hf() { npx --yes --offline "hyperframes@$HFV" "$@"; }
SUF=""; [ "$Q" = "draft" ] && SUF="-previa"
SAIDA="$RAIZ/export/$SLUG$SUF.mp4"; FOLHA="$RAIZ/export/$SLUG$SUF-folha.jpg"
TRAVA="$RAIZ/.render.lock"
mkdir -p "$RAIZ/export/quadros"
cd "$RAIZ/videos/$SLUG"
ESPERADO=$(node kit/montar.mjs | sed -n 's/.* \([0-9][0-9]*\) quadros.*/\1/p' | head -1)
hf lint | tail -3

n=0
until mkdir "$TRAVA" 2>/dev/null; do
  n=$((n + 1))
  if [ "$n" -gt 40 ]; then echo "a trava está ocupada há 20 min ($TRAVA). Não apaguei: veja quem está renderizando."; exit 1; fi
  echo "outro render em andamento; esperando 30 s ($n)…"; sleep 30
done
trap 'rmdir "$TRAVA" 2>/dev/null || true' EXIT
# --include-outside-files: o kit é um atalho para fora da pasta da peça; sem isso o render deixa kit.js e gsap de fora
hf render -q "$Q" -w 2 --include-outside-files -o "$SAIDA" | grep -v 'hf-progress' | tail -6
rmdir "$TRAVA"; trap - EXIT

LIDO=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 "$SAIDA")
echo "arquivo: $SAIDA"
echo "medido:  $LIDO   (esperado: 1080,1920,30/1,$ESPERADO)"
case "$LIDO" in "1080,1920,30/1,$ESPERADO") ;; *) echo "ATENÇÃO: o render não bate com a tabela de batidas." ;; esac
SEG=$(( (ESPERADO + 29) / 30 )); LIN=$(( (SEG + 10) / 11 ))
ffmpeg -v error -y -i "$SAIDA" -vf "fps=1:start_time=0.5,scale=270:-1,tile=11x${LIN}:padding=4:color=0x333333" -frames:v 1 -q:v 3 "$FOLHA"
echo "folha:   $FOLHA  (1 quadro por segundo, do meio de cada segundo, 11 por linha)"
echo "quadro-chave:  ffmpeg -y -i \"$SAIDA\" -vf \"select=eq(n\\,QUADRO)\" -frames:v 1 \"$RAIZ/export/quadros/$SLUG-<cena>.png\""
