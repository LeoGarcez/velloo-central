#!/bin/bash
# Prévia de uma peça da rodada 6: embute o movimento, renderiza em rascunho (com a trava), mede o tempo parado e faz a folha de 1 quadro/s.
#   kit/previa5.sh <slug>   →  export/<slug>-previa.mp4 + export/<slug>-previa-folha.jpg
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"; SLUG="${1:-}"
[ -d "$RAIZ/videos/$SLUG" ] || { echo "uso: kit/previa5.sh <slug>"; exit 1; }
(cd "$RAIZ/videos/$SLUG" && python3 junta.py)
"$RAIZ/kit/carga.sh" --espera
"$RAIZ/kit/render.sh" "$SLUG" draft
"$RAIZ/kit/parado.sh" "$RAIZ/export/$SLUG-previa.mp4"
