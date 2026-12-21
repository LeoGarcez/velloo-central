#!/usr/bin/env python3
"""Batidas de uma faixa (licenciada, mandada pelo José) para cortar o vídeo em cima delas.

  $PY batida.py faixa.mp3                       BPM, primeira batida, regularidade; grava faixa.batidas.json
  $PY batida.py faixa.mp3 --de 12 --ate 42      só o trecho que vai no vídeo (tempos contados a partir de --de)
  $PY batida.py faixa.mp3 --encaixa 1.9,4.1,7.3 leva cada tempo (s) para a batida mais perto e diz quanto andou

Com a faixa no vídeo, a grade do kit muda: `bpm: <BPM>` no cenas.js e a 1ª cena começando na 1ª batida
(`antes` = primeira batida). Sem pulso claro (regularidade < 0,01) não há grade: corte pela fala ou pelo movimento.
"""
import argparse, json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ritmo  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('faixa')
    ap.add_argument('--de', type=float)
    ap.add_argument('--ate', type=float)
    ap.add_argument('--encaixa', help='tempos em segundos, separados por vírgula')
    a = ap.parse_args()
    r = ritmo.analisa(a.faixa, a.de, a.ate)
    if not r.get('tem_som'):
        sys.exit('sem som nesse arquivo/trecho')
    bt = r['batidas']
    saida = Path(a.faixa).with_suffix('.batidas.json')
    saida.write_text(json.dumps({'faixa': a.faixa, 'de': a.de, 'ate': a.ate, **r}, ensure_ascii=False, indent=0))
    if not bt:
        print(f'sem pulso claro (regularidade {r["confianca"]}; precisa ≥ 0,01). BPM provável {r["bpm"]}. {saida}')
        return
    seg = 60 / r['bpm']
    print(f'{r["bpm"]} BPM (1 batida = {seg:.3f} s = {seg * 30:.2f} quadros a 30 qps) · regularidade {r["confianca"]}'
          f'{" (forte)" if r["confianca"] >= 0.1 else ""} · 1ª batida em {bt[0]:.3f} s · {len(bt)} batidas · {saida}')
    print('primeiras: ' + ', '.join(f'{t:.2f}' for t in bt[:16]))
    if a.encaixa:
        for t in (float(x) for x in a.encaixa.split(',')):
            b = min(bt, key=lambda x: abs(x - t))
            print(f'  {t:.2f} → {b:.3f} ({b - t:+.3f} s, quadro {round(b * 30)})')


if __name__ == '__main__':
    main()
