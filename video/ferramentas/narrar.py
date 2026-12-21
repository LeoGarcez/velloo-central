#!/usr/bin/env python3
"""Narração grátis, no Mac (Kokoro, a mesma voz do "Como entrar no Velloo Club"), com o tempo de cada palavra.

  PY=~/velloo-pecas/dez07/voz/.venv/bin/python
  $PY narrar.py "Sua arena já aparece no Velloo. Veja como assumir ela." -o narracao.wav
  $PY narrar.py roteiro.txt -o narracao.wav --voz pm_alex --vel 0.84 --pausa 0.45

Uma frase por linha (ou separadas por . ! ?); entre frases fica --pausa s. Grava narracao.wav (48 kHz) e
narracao.palavras.json ([{text,start,end}], para a legenda seguir a fala e os toques caírem na palavra).
"Velloo" vira "Vélo" na fala (o Kokoro lê "Velú" se não). Vozes: pf_dora (feminina, padrão), pm_alex, pm_santa.
Paga (só com chave e pedido do Leo): eleven.sh.
"""
import argparse, json, re, subprocess, sys, tempfile
import os
from pathlib import Path

import numpy as np
import soundfile as sf

MOD = Path(os.environ.get('VELLOO_KOKORO_MODELOS', Path.home() / 'velloo-pecas/dez07/voz/modelos'))
WHISPER = Path(os.environ.get('VELLOO_WHISPER_MODELO', Path.home() / '.cache/whisper-models/ggml-large-v3-turbo-q5_0.bin'))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('texto', help='o texto, ou um arquivo .txt')
    ap.add_argument('-o', '--saida', default='narracao.wav')
    ap.add_argument('--voz', default='pf_dora', choices=['pf_dora', 'pm_alex', 'pm_santa'])
    ap.add_argument('--vel', type=float, default=0.82, help='velocidade (0,80 = calma de tutorial)')
    ap.add_argument('--pausa', type=float, default=0.4)
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    txt = Path(a.texto).read_text() if a.texto.endswith('.txt') and Path(a.texto).exists() else a.texto
    frases = [f.strip() for f in re.split(r'(?<=[.!?])\s+|\n+', txt) if f.strip()]
    k = Kokoro(str(MOD / 'kokoro-v1.0.onnx'), str(MOD / 'voices-v1.0.bin'))
    partes, sr = [], 24000
    for f in frases:
        fala = re.sub(r'\bVelloo\b', 'Vélo', f)
        y, sr = k.create(fala, voice=a.voz, speed=a.vel, lang='pt-br')
        partes += [y, np.zeros(int(a.pausa * sr), dtype=y.dtype)]
    y = np.concatenate(partes[:-1]) if partes else np.zeros(1)
    saida = Path(a.saida).resolve()
    with tempfile.TemporaryDirectory() as tmp:
        bruto = Path(tmp) / 'b.wav'
        sf.write(bruto, y, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(bruto), '-ar', '48000', '-ac', '2', str(saida)], check=True)
        w16 = Path(tmp) / 'w.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(bruto), '-ar', '16000', '-ac', '1', str(w16)], check=True)
        subprocess.run(['whisper-cli', '-m', str(WHISPER), '-l', 'pt', '-ml', '1', '-sow', '-ojf', '-np', '-dtw', 'large.v3.turbo',
                        '-of', str(Path(tmp) / 'w'), '-f', str(w16)], check=True, capture_output=True)
        pal = [{'text': s['text'].strip(), 'start': s['offsets']['from'] / 1000, 'end': s['offsets']['to'] / 1000}
               for s in json.loads((Path(tmp) / 'w.json').read_text())['transcription'] if re.search(r'\w', s['text'])]
    for p in pal:
        p['text'] = re.sub(r'^[Vv][eé]l+o+', 'Velloo', p['text'])
    saida.with_suffix('.palavras.json').write_text(json.dumps(pal, ensure_ascii=False, indent=0))
    print(f'{saida} · {len(y) / sr:.1f} s · {len(frases)} frases · {len(pal)} palavras com tempo em {saida.with_suffix(".palavras.json")}')


if __name__ == '__main__':
    sys.exit(main())
