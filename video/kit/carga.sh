#!/bin/bash
# Diz se a máquina aguenta um passo pesado agora (snapshot, captura, render).  kit/carga.sh  → OK | ESPERE ;  kit/carga.sh --espera  → só volta quando der
# ESPERE = carga de 1 min acima de 11 (8 núcleos; outra sessão já ocupa ~6) ou memória livre abaixo de 18%.
ver() { L=$(sysctl -n vm.loadavg | awk '{print $2}'); M=$(memory_pressure 2>/dev/null | awk -F': ' '/free percentage/{print $2+0}'); M=${M:-50}
  if awk -v l="$L" -v m="$M" 'BEGIN{exit !(l>11 || m<18)}'; then echo "ESPERE (carga $L, memória livre $M%)"; return 1; else echo "OK (carga $L, memória livre $M%)"; return 0; fi; }
if [ "${1:-}" = "--espera" ]; then n=0; until ver; do n=$((n+1)); [ $n -gt 60 ] && { echo "30 min esperando: siga, mas avise no relatório"; exit 0; }; sleep 30; done; else ver || true; fi
