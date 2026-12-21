#!/bin/bash
# Conferência de um vídeo pronto (prévia ou final), antes de mandar para o Leo/José.
#   bash conferir.sh <video.mp4> [-o pasta] [--fala] [--fecho [y1-y2]]
#     -o       onde gravar a folha (padrão: _revisao/ ao lado do vídeo; numa pasta de ENTREGA, passe -o para fora dela)
#     --fala   vídeo de gente falando: lista buracos sem som > 0,1 s (GUIA 13/10) e confere −14 LUFS
#     --fecho  mede se o logo do último quadro está no centro exato (tinta, ±2 px). Com @vellooapp ou frase embaixo,
#              meça só a faixa do logo: --fecho 700-1100 (y no quadro)
# Grava a folha <nome>-folha.jpg: 1 quadro por segundo com a régua da zona segura do Reels
# (linhas em y 230 e 1520 no 9:16; nada essencial fora delas). OLHE a folha inteira.
set -euo pipefail
V="${1:?uso: bash conferir.sh <video.mp4> [--fala] [--fecho]}"; shift || true
FALA=0; FECHO=0; FAIXA=""; DIR=""
while [ $# -gt 0 ]; do case "$1" in
  --fala) FALA=1 ;; -o) DIR="$2"; shift ;;
  --fecho) FECHO=1; if [[ "${2:-}" =~ ^[0-9]+-[0-9]+$ ]]; then FAIXA="$2"; shift; fi ;;
esac; shift; done
read -r W H FPS NF < <(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=width,height,r_frame_rate,nb_read_frames -of csv=p=0 "$V" | tr ',' ' ')
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); MB=$(du -m "$V" | cut -f1)
AUD=$(ffprobe -v error -select_streams a -show_entries stream=codec_type -of csv=p=0 "$V" | head -1)
echo "arquivo: ${W}×${H} · ${FPS} qps · ${NF} quadros · ${D%.*}s · ${MB} MB · áudio: ${AUD:-não}"
[ "$W" = 1080 ] || echo "  ATENÇÃO: largura $W (Reels/story/feed = 1080)"
[ "$FPS" = "30/1" ] || echo "  ATENÇÃO: $FPS qps (o padrão é 30)"
[ "$MB" -le 50 ] || echo "  PASSA DE 50 MB (Telegram): ffmpeg -i \"$V\" -c:v libx264 -crf 23 -preset slow -c:a copy -movflags +faststart <menor>.mp4"
# tempo quase parado (mesma medida do kit/parado.sh, meta ≤ 15%)
ffmpeg -v error -i "$V" -vf "scale=270:-2,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - 2>/dev/null \
 | awk '/pts_time/{split($0,a,"pts_time:"); t=a[2]+0} /YAVG=/{split($0,b,"="); v=b[2]+0; n++; if(v<0.12){p++; if(!r){r=1; t0=t}} else { if(r && t-t0>=1.0) printf("  parado %.2f–%.2f s (%.2f s)\n", t0, t, t-t0); r=0 } }
   END{ if(r && t-t0>=1.0) printf("  parado %.2f–%.2f s (%.2f s, o fecho pode)\n", t0, t, t-t0); printf("quase parado: %.0f%% (meta ≤ 15%%; trechos ≥ 1 s acima)\n", 100*p/n) }'
if [ -n "$AUD" ]; then
  ffmpeg -nostats -i "$V" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2 | tr -s ' ' | sed 's/^/volume:/'
  if [ $FALA = 1 ]; then
    G=$(ffmpeg -v info -i "$V" -af silencedetect=noise=-40dB:d=0.1 -f null - 2>&1 | grep -c silence_end || true)
    echo "buracos sem som > 0,1 s: $G (fala: o certo é 0, salvo pausa natural pedida)"
  fi
fi
[ -n "$DIR" ] || DIR="$(cd "$(dirname "$V")" && pwd)/_revisao"; mkdir -p "$DIR"; NOME="$(basename "${V%.*}")"
if [ "$H" -gt "$W" ]; then RG="drawbox=y=ih*230/1920:w=iw:h=3:color=red@0.9:t=fill,drawbox=y=ih*1520/1920:w=iw:h=3:color=red@0.9:t=fill,"; else RG=""; fi
LIN=$(( (${D%.*} + 8) / 8 ))     # 8 quadros por linha = 8 s por linha (o ffmpeg do brew não tem drawtext para carimbar o tempo)
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=270:-2,${RG}tile=8x$LIN" -frames:v 1 "$DIR/$NOME-folha.jpg"
echo "folha: $DIR/$NOME-folha.jpg (1 quadro/s, 8 por linha; régua vermelha = zona segura do Reels, nada essencial fora)"
if [ $FECHO = 1 ]; then
  Y0=0; CROP=""; if [ -n "$FAIXA" ]; then Y0=${FAIXA%-*}; Y1=${FAIXA#*-}; CROP="crop=iw:$((Y1-Y0)):0:$Y0,"; fi
  B=$(ffmpeg -v info -sseof -0.3 -i "$V" -frames:v 1 -vf "${CROP}bbox=min_val=60" -f null - 2>&1 | grep -o "x1:[0-9]* x2:[0-9]* y1:[0-9]* y2:[0-9]*" | tail -1)
  echo "$B" | awk -v W="$W" -v H="$H" -v Y0="$Y0" '{split($1,a,":");split($2,b,":");split($3,c,":");split($4,d,":"); cx=(a[2]+b[2])/2; cy=(c[2]+d[2])/2+Y0;
    printf("logo no último quadro: centro %.1f · %.1f (o meio é %d · %d) %s\n", cx, cy, W/2, H/2, ((cx-W/2)^2<=4 && (cy-H/2)^2<=4)?"OK":"FORA DO CENTRO") }'
fi
