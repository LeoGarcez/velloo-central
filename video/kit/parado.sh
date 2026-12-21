#!/bin/bash
# Quanto do vídeo fica QUASE PARADO (nada se mexe de um quadro para o outro). Meta da rodada 5/6: perto de 10%.
#   kit/parado.sh <video.mp4> [limiar]      (limiar padrão 0.12 = diferença média de luz entre quadros, em 0–255, medida em 270×480)
# Também lista os trechos parados de 0,5 s ou mais (onde olhar primeiro). Use na PRÉVIA (sem grão); o grão do final mascara.
set -euo pipefail
V="$1"; L="${2:-0.12}"
ffmpeg -v error -i "$V" -vf "scale=270:480,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - 2>/dev/null \
 | awk -v L="$L" '/pts_time/{split($0,a,"pts_time:"); t=a[2]+0} /YAVG=/{split($0,b,"="); v=b[2]+0; n++; if(v<L){p++; if(!run){run=1; t0=t}} else { if(run && t-t0>=0.5) printf("  parado %.2f–%.2f s (%.2f s)\n", t0, t, t-t0); run=0 } }
   END{ if(run && t-t0>=0.5) printf("  parado %.2f–%.2f s (%.2f s)\n", t0, t, t-t0); printf("quase parado: %.0f%% (%d de %d quadros, limiar %s)\n", 100*p/n, p, n, L) }'
